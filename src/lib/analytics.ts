export type DownloadPlatform = "android" | "desktop";

export interface StatsCounters {
  visitors: number;
  visits: number;
  androidDownloads: number;
  desktopDownloads: number;
}

export interface DailyStatsEntry extends StatsCounters {
  date: string;
}

export interface StatsSnapshot {
  configured: boolean;
  error?: boolean;
  totals: StatsCounters;
  today: StatsCounters;
  daily: DailyStatsEntry[];
}

const DAILY_TTL_SECONDS = 90 * 24 * 60 * 60; // 90 days
const ARABIA_OFFSET_MS = 3 * 60 * 60 * 1000; // UTC+3 (Asia/Riyadh)

const TOTAL_KEYS = {
  visitors: "tamheed:stats:visitors",
  visits: "tamheed:stats:visits",
  androidDownloads: "tamheed:stats:downloads:android",
  desktopDownloads: "tamheed:stats:downloads:desktop",
} as const;

function getRedisCredentials(): { url: string; token: string } | null {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    ""
  )
    .trim()
    .replace(/\/+$/, "");
  const token = (
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    ""
  ).trim();

  if (!url || !token) return null;
  return { url, token };
}

export function isAnalyticsConfigured(): boolean {
  return getRedisCredentials() !== null;
}

export function getTodayKey(now: Date = new Date()): string {
  const arabiaDate = new Date(now.getTime() + ARABIA_OFFSET_MS);
  return arabiaDate.toISOString().slice(0, 10);
}

export function getLastNDays(days: number, now: Date = new Date()): string[] {
  const result: string[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    result.push(getTodayKey(d));
  }
  return result;
}

function dailyKey(
  date: string,
  metric: "visitors" | "visits" | "downloads:android" | "downloads:desktop"
): string {
  return `tamheed:daily:${date}:${metric}`;
}

interface PipelineResultItem {
  result?: unknown;
  error?: string;
}

async function runPipeline(
  commands: Array<Array<string | number>>
): Promise<PipelineResultItem[] | null> {
  const creds = getRedisCredentials();
  if (!creds) return null;

  try {
    const response = await fetch(`${creds.url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${creds.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(commands),
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });

    if (!response.ok) {
      console.error(
        `[analytics] Redis pipeline returned HTTP ${response.status}`
      );
      return null;
    }

    const data = (await response.json()) as PipelineResultItem[];
    return Array.isArray(data) ? data : null;
  } catch (error) {
    console.error(
      "[analytics] Redis pipeline request failed:",
      error instanceof Error ? error.message : String(error)
    );
    return null;
  }
}

function toCount(value: unknown): number {
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? Math.floor(num) : 0;
}

export async function recordVisit(isNewVisitor: boolean): Promise<void> {
  if (!isAnalyticsConfigured()) return;

  const today = getTodayKey();
  const dailyVisitsKey = dailyKey(today, "visits");
  const commands: Array<Array<string | number>> = [
    ["INCR", TOTAL_KEYS.visits],
    ["INCR", dailyVisitsKey],
    ["EXPIRE", dailyVisitsKey, DAILY_TTL_SECONDS],
  ];

  if (isNewVisitor) {
    const dailyVisitorsKey = dailyKey(today, "visitors");
    commands.push(
      ["INCR", TOTAL_KEYS.visitors],
      ["INCR", dailyVisitorsKey],
      ["EXPIRE", dailyVisitorsKey, DAILY_TTL_SECONDS]
    );
  }

  await runPipeline(commands);
}

export async function recordDownload(platform: DownloadPlatform): Promise<void> {
  if (!isAnalyticsConfigured()) return;

  const today = getTodayKey();
  const totalKey =
    platform === "android"
      ? TOTAL_KEYS.androidDownloads
      : TOTAL_KEYS.desktopDownloads;
  const metricName =
    platform === "android" ? "downloads:android" : "downloads:desktop";
  const dayKey = dailyKey(today, metricName);

  await runPipeline([
    ["INCR", totalKey],
    ["INCR", dayKey],
    ["EXPIRE", dayKey, DAILY_TTL_SECONDS],
  ]);
}

export async function getStatsSnapshot(): Promise<StatsSnapshot> {
  const emptyCounters: StatsCounters = {
    visitors: 0,
    visits: 0,
    androidDownloads: 0,
    desktopDownloads: 0,
  };

  if (!isAnalyticsConfigured()) {
    return {
      configured: false,
      totals: { ...emptyCounters },
      today: { ...emptyCounters },
      daily: [],
    };
  }

  const dates = getLastNDays(7);
  const keys: string[] = [
    TOTAL_KEYS.visitors,
    TOTAL_KEYS.visits,
    TOTAL_KEYS.androidDownloads,
    TOTAL_KEYS.desktopDownloads,
  ];

  for (const date of dates) {
    keys.push(
      dailyKey(date, "visitors"),
      dailyKey(date, "visits"),
      dailyKey(date, "downloads:android"),
      dailyKey(date, "downloads:desktop")
    );
  }

  const results = await runPipeline([["MGET", ...keys]]);
  const values = results?.[0]?.result;

  if (!Array.isArray(values)) {
    return {
      configured: true,
      error: true,
      totals: { ...emptyCounters },
      today: { ...emptyCounters },
      daily: dates.map((date) => ({ date, ...emptyCounters })),
    };
  }

  const totals: StatsCounters = {
    visitors: toCount(values[0]),
    visits: toCount(values[1]),
    androidDownloads: toCount(values[2]),
    desktopDownloads: toCount(values[3]),
  };

  const daily: DailyStatsEntry[] = dates.map((date, idx) => {
    const offset = 4 + idx * 4;
    return {
      date,
      visitors: toCount(values[offset]),
      visits: toCount(values[offset + 1]),
      androidDownloads: toCount(values[offset + 2]),
      desktopDownloads: toCount(values[offset + 3]),
    };
  });

  const todayEntry = daily[0];
  const today: StatsCounters = todayEntry
    ? {
        visitors: todayEntry.visitors,
        visits: todayEntry.visits,
        androidDownloads: todayEntry.androidDownloads,
        desktopDownloads: todayEntry.desktopDownloads,
      }
    : { ...emptyCounters };

  return {
    configured: true,
    totals,
    today,
    daily,
  };
}
