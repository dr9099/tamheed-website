import { NextRequest, NextResponse } from "next/server";
import { getAppConfig } from "@/lib/env";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const config = getAppConfig();
  const platformParam = request.nextUrl.searchParams
    .get("platform")
    ?.trim()
    .toLowerCase();

  if (platformParam === "android") {
    if (config.androidAppUrl) {
      return NextResponse.redirect(config.androidAppUrl, { status: 302 });
    }
    const fallbackOrigin = config.siteUrl || request.nextUrl.origin;
    return NextResponse.redirect(new URL("/#download", fallbackOrigin), {
      status: 302,
    });
  }

  if (platformParam === "desktop") {
    if (config.desktopAppUrl) {
      return NextResponse.redirect(config.desktopAppUrl, { status: 302 });
    }
    const fallbackOrigin = config.siteUrl || request.nextUrl.origin;
    return NextResponse.redirect(new URL("/#download", fallbackOrigin), {
      status: 302,
    });
  }

  const userAgent = request.headers.get("user-agent") ?? "";
  const isAndroid = /Android/i.test(userAgent);
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent);
  const isDesktop = /Windows|Macintosh|Linux/i.test(userAgent) && !isMobile;

  if (isAndroid && config.androidAppUrl) {
    return NextResponse.redirect(config.androidAppUrl, { status: 302 });
  }

  if (isDesktop && config.desktopAppUrl) {
    return NextResponse.redirect(config.desktopAppUrl, { status: 302 });
  }

  const fallbackOrigin = config.siteUrl || request.nextUrl.origin;
  return NextResponse.redirect(new URL("/#download", fallbackOrigin), {
    status: 302,
  });
}
