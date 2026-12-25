import { after, NextRequest, NextResponse } from "next/server";
import { recordDownload } from "@/lib/analytics";
import { getAppConfig } from "@/lib/env";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

type Platform = "android" | "desktop";

const UPSTREAM_CONNECT_TIMEOUT_MS = 20_000;
const RANGE_HEADER_REGEX = /^\s*bytes=\d*-\d*(,\s*\d*-\d*)*\s*$/i;
const DOWNLOAD_CACHE_CONTROL =
  "public, max-age=300, s-maxage=0, must-revalidate, no-transform";

function jsonError(message: string, status: number): NextResponse {
  return NextResponse.json(
    { error: message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}

function sanitizeFilename(raw: string, fallback: string): string {
  const withoutPath = raw.split(/[\\/]/).pop() ?? "";
  let decoded = withoutPath;
  try {
    decoded = decodeURIComponent(withoutPath);
  } catch {
    decoded = withoutPath;
  }
  const cleaned = decoded
    .replace(/[^A-Za-z0-9._-]/g, "_")
    .replace(/\.{2,}/g, ".")
    .replace(/^[._-]+|[._-]+$/g, "");

  return cleaned || fallback;
}

function getBasenameFromUrl(sourceUrl: string): string {
  try {
    const pathname = new URL(sourceUrl).pathname;
    const segments = pathname.split("/").filter(Boolean);
    return segments[segments.length - 1] ?? "";
  } catch {
    return "";
  }
}

function resolveFilename(
  platform: Platform,
  configuredName: string,
  sourceUrl: string
): string {
  if (platform === "android") {
    const urlBase = getBasenameFromUrl(sourceUrl);
    const preferred =
      configuredName ||
      (urlBase.toLowerCase().endsWith(".apk") ? urlBase : "Tamheed.apk");
    const safe = sanitizeFilename(preferred, "Tamheed.apk");
    return safe.toLowerCase().endsWith(".apk") ? safe : `${safe}.apk`;
  }

  const urlBase = getBasenameFromUrl(sourceUrl);
  const preferred = configuredName || urlBase || "Tamheed-Desktop.zip";
  return sanitizeFilename(preferred, "Tamheed-Desktop.zip");
}

function resolveContentType(platform: Platform, filename: string): string {
  if (platform === "android") {
    return "application/vnd.android.package-archive";
  }

  const lower = filename.toLowerCase();
  if (lower.endsWith(".zip")) return "application/zip";
  if (lower.endsWith(".exe")) return "application/vnd.microsoft.portable-executable";
  if (lower.endsWith(".msi")) return "application/x-msi";
  if (lower.endsWith(".dmg")) return "application/x-apple-diskimage";
  if (lower.endsWith(".apk")) return "application/vnd.android.package-archive";
  return "application/octet-stream";
}

function isGitHubApiOrWebHost(sourceUrl: string): boolean {
  try {
    const host = new URL(sourceUrl).hostname.toLowerCase();
    return host === "github.com" || host === "api.github.com";
  } catch {
    return false;
  }
}

function shouldCountDownload(
  method: "GET" | "HEAD",
  status: number,
  rangeHeader: string | null
): boolean {
  if (method !== "GET") return false;
  if (status === 200) return true;
  if (status === 206 && rangeHeader && /^\s*bytes=0-/i.test(rangeHeader)) {
    return true;
  }
  return false;
}

async function cancelUpstreamBody(response: Response): Promise<void> {
  if (response.body) {
    try {
      await response.body.cancel();
    } catch {
      // Ignore cancel errors while cleaning up upstream responses
    }
  }
}

async function handleDownload(
  request: NextRequest,
  method: "GET" | "HEAD"
): Promise<Response> {
  const rawPlatform = request.nextUrl.searchParams
    .get("platform")
    ?.trim()
    .toLowerCase();

  let platform: Platform;
  if (!rawPlatform || rawPlatform === "android") {
    platform = "android";
  } else if (rawPlatform === "desktop") {
    platform = "desktop";
  } else {
    return jsonError("Unsupported download platform.", 400);
  }

  const config = getAppConfig();
  const sourceUrl =
    platform === "android" ? config.androidAppUrl : config.desktopAppUrl;

  if (!sourceUrl) {
    console.error(
      `[download-proxy] Missing source URL env var for platform="${platform}"`
    );
    return jsonError("Download source is not configured.", 503);
  }

  const filename = resolveFilename(
    platform,
    platform === "android" ? config.androidFilename : config.desktopFilename,
    sourceUrl
  );
  const contentType = resolveContentType(platform, filename);

  const upstreamHeaders = new Headers({
    "User-Agent": "Tamheed-Download-Proxy/1.0",
    Accept: "application/octet-stream, */*",
    "Accept-Encoding": "identity",
  });

  const rangeHeader = request.headers.get("range");
  if (rangeHeader && RANGE_HEADER_REGEX.test(rangeHeader)) {
    upstreamHeaders.set("Range", rangeHeader);
  }

  for (const headerName of [
    "if-range",
    "if-none-match",
    "if-modified-since",
  ]) {
    const value = request.headers.get(headerName);
    if (value) {
      upstreamHeaders.set(headerName, value);
    }
  }

  if (config.githubToken && isGitHubApiOrWebHost(sourceUrl)) {
    upstreamHeaders.set("Authorization", `Bearer ${config.githubToken}`);
  }

  const controller = new AbortController();
  let timedOut = false;

  const onClientAbort = () => {
    controller.abort(request.signal.reason);
  };

  if (request.signal.aborted) {
    return new Response(null, { status: 499 });
  }
  request.signal.addEventListener("abort", onClientAbort, { once: true });

  const connectTimer = setTimeout(() => {
    timedOut = true;
    controller.abort(new Error("Upstream connection timeout"));
  }, UPSTREAM_CONNECT_TIMEOUT_MS);

  let upstream: Response;
  try {
    upstream = await fetch(sourceUrl, {
      method,
      headers: upstreamHeaders,
      redirect: "follow",
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (error) {
    clearTimeout(connectTimer);
    request.signal.removeEventListener("abort", onClientAbort);

    if (request.signal.aborted && !timedOut) {
      return new Response(null, { status: 499 });
    }

    if (timedOut) {
      console.error(
        `[download-proxy] Connection timeout for platform="${platform}"`
      );
      return jsonError("Download server timed out.", 504);
    }

    console.error(
      `[download-proxy] Upstream fetch failed for platform="${platform}":`,
      error instanceof Error ? error.message : String(error)
    );
    return jsonError("Unable to reach download source.", 502);
  } finally {
    // Clear connection-only timeout immediately once response headers arrive
    // so multi-minute large file streams are never aborted mid-transfer.
    clearTimeout(connectTimer);
    request.signal.removeEventListener("abort", onClientAbort);
  }

  if (upstream.status === 304) {
    await cancelUpstreamBody(upstream);
    const headers = new Headers({
      "Cache-Control": DOWNLOAD_CACHE_CONTROL,
      "X-Content-Type-Options": "nosniff",
    });
    const etag = upstream.headers.get("etag");
    const lastModified = upstream.headers.get("last-modified");
    if (etag) headers.set("ETag", etag);
    if (lastModified) headers.set("Last-Modified", lastModified);
    return new Response(null, { status: 304, headers });
  }

  if (upstream.status === 416) {
    await cancelUpstreamBody(upstream);
    const headers = new Headers({
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    const contentRange = upstream.headers.get("content-range");
    if (contentRange) headers.set("Content-Range", contentRange);
    return new Response(null, { status: 416, headers });
  }

  if (upstream.status === 404 || upstream.status === 410) {
    await cancelUpstreamBody(upstream);
    console.error(
      `[download-proxy] Upstream file missing (${upstream.status}) for platform="${platform}"`
    );
    return jsonError("Requested file was not found.", 404);
  }

  if (upstream.status !== 200 && upstream.status !== 206) {
    await cancelUpstreamBody(upstream);
    console.error(
      `[download-proxy] Unexpected upstream status (${upstream.status}) for platform="${platform}"`
    );
    return jsonError("Download source returned an error.", 502);
  }

  const upstreamContentType = (
    upstream.headers.get("content-type") ?? ""
  ).toLowerCase();
  if (upstreamContentType.includes("text/html")) {
    await cancelUpstreamBody(upstream);
    console.error(
      `[download-proxy] Upstream returned text/html instead of binary for platform="${platform}"`
    );
    return jsonError("Download source returned an invalid response.", 502);
  }

  const responseHeaders = new Headers({
    "Content-Type": contentType,
    "Content-Disposition": `attachment; filename="${filename}"`,
    "Accept-Ranges": upstream.headers.get("accept-ranges") || "bytes",
    "Cache-Control": DOWNLOAD_CACHE_CONTROL,
    "X-Content-Type-Options": "nosniff",
  });

  const contentLength = upstream.headers.get("content-length");
  if (contentLength) {
    responseHeaders.set("Content-Length", contentLength);
  }

  const contentRange = upstream.headers.get("content-range");
  if (upstream.status === 206 && contentRange) {
    responseHeaders.set("Content-Range", contentRange);
  }

  const etag = upstream.headers.get("etag");
  if (etag) {
    responseHeaders.set("ETag", etag);
  }

  const lastModified = upstream.headers.get("last-modified");
  if (lastModified) {
    responseHeaders.set("Last-Modified", lastModified);
  }

  if (method === "HEAD") {
    await cancelUpstreamBody(upstream);
    return new Response(null, {
      status: upstream.status,
      headers: responseHeaders,
    });
  }

  if (shouldCountDownload(method, upstream.status, rangeHeader)) {
    after(async () => {
      await recordDownload(platform);
    });
  }

  return new Response(upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

export async function GET(request: NextRequest): Promise<Response> {
  return handleDownload(request, "GET");
}

export async function HEAD(request: NextRequest): Promise<Response> {
  return handleDownload(request, "HEAD");
}
