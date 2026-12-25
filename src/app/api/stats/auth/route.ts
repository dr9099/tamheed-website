import { NextRequest, NextResponse } from "next/server";
import {
  createStatsSessionToken,
  getStatsPassword,
  STATS_SESSION_COOKIE,
  STATS_SESSION_MAX_AGE,
  verifyStatsPassword,
} from "@/lib/stats-auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest): Promise<NextResponse> {
  const configuredPassword = getStatsPassword();
  if (!configuredPassword) {
    return NextResponse.json(
      { error: "لم يتم ضبط متغير STATS_PASSWORD على الخادم بعد." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: { password?: unknown } = {};
  try {
    body = (await request.json()) as { password?: unknown };
  } catch {
    return NextResponse.json(
      { error: "صيغة الطلب غير صالحة." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const candidate = typeof body.password === "string" ? body.password : "";
  if (!verifyStatsPassword(candidate)) {
    return NextResponse.json(
      { error: "كلمة المرور غير صحيحة." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const token = createStatsSessionToken(configuredPassword);
  const response = NextResponse.json(
    { ok: true },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );

  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.nextUrl.protocol === "https:";
  response.cookies.set(STATS_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: STATS_SESSION_MAX_AGE,
    secure: isHttps,
  });

  return response;
}

export async function DELETE(request: NextRequest): Promise<NextResponse> {
  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.nextUrl.protocol === "https:";
  const response = NextResponse.json(
    { ok: true },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );

  response.cookies.set(STATS_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    secure: isHttps,
  });

  return response;
}
