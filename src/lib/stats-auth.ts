import { createHmac, timingSafeEqual } from "node:crypto";

export const STATS_SESSION_COOKIE = "tmheed_stats_session";
export const STATS_SESSION_MAX_AGE = 7 * 24 * 60 * 60; // 7 days

export function getStatsPassword(): string {
  return (process.env.STATS_PASSWORD || "").trim();
}

export function isStatsPasswordConfigured(): boolean {
  return getStatsPassword().length > 0;
}

export function createStatsSessionToken(password: string): string {
  return createHmac("sha256", password)
    .update("tamheed-stats-session-v1")
    .digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function verifyStatsPassword(candidate: string): boolean {
  const expected = getStatsPassword();
  if (!expected || !candidate) return false;
  return safeEqual(candidate, expected);
}

export function verifyStatsSessionCookie(token?: string): boolean {
  const expectedPassword = getStatsPassword();
  if (!expectedPassword || !token) return false;
  const expectedToken = createStatsSessionToken(expectedPassword);
  return safeEqual(token, expectedToken);
}
