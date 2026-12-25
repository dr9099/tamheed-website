import { after, NextRequest, NextResponse } from "next/server";
import { recordVisit } from "@/lib/analytics";

export const dynamic = "force-dynamic";

const VISITOR_COOKIE_NAME = "tmheed_vid";
const VISITOR_COOKIE_MAX_AGE = 365 * 24 * 60 * 60; // 1 year

export async function POST(request: NextRequest): Promise<NextResponse> {
  const existingCookie = request.cookies.get(VISITOR_COOKIE_NAME)?.value;
  const isNewVisitor = !existingCookie;

  after(async () => {
    await recordVisit(isNewVisitor);
  });

  const response = new NextResponse(null, {
    status: 204,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });

  if (isNewVisitor) {
    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.nextUrl.protocol === "https:";
    response.cookies.set(VISITOR_COOKIE_NAME, "1", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: VISITOR_COOKIE_MAX_AGE,
      secure: isHttps,
    });
  }

  return response;
}
