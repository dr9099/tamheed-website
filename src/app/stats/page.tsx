import React from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Database,
  Lock,
  Users,
} from "lucide-react";
import { getStatsSnapshot } from "@/lib/analytics";
import {
  isStatsPasswordConfigured,
  STATS_SESSION_COOKIE,
  verifyStatsSessionCookie,
} from "@/lib/stats-auth";
import { TamheedLogo } from "@/components/TamheedLogo";
import { AndroidIcon, DesktopIcon } from "@/components/StoreIcons";
import { StatsLoginForm } from "@/components/StatsLoginForm";
import { StatsToolbar } from "@/components/StatsToolbar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "إحصائيات تمهيد | TMHEED AUTO",
  robots: {
    index: false,
    follow: false,
  },
};

function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

export default async function StatsPage() {
  const passwordConfigured = isStatsPasswordConfigured();
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(STATS_SESSION_COOKIE)?.value;
  const isAuthenticated = verifyStatsSessionCookie(sessionToken);

  const snapshot = isAuthenticated ? await getStatsSnapshot() : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#f4fbfb] text-ink">
      {/* Minimal Brand Header */}
      <header className="border-b border-brand/10 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
          <a href="/" aria-label="العودة إلى صفحة تمهيد الرئيسية">
            <TamheedLogo variant="brand" size="sm" />
          </a>

          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand-surface px-4 py-2 text-xs sm:text-sm font-display font-bold text-brand-deep transition-colors hover:bg-brand hover:text-white"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للموقع</span>
          </a>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {!passwordConfigured ? (
          <div className="mx-auto max-w-lg rounded-3xl bg-white p-7 sm:p-8 border border-amber-200 shadow-lg shadow-amber-900/5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="mt-4 text-center font-display font-extrabold text-2xl text-brand-petrol">
              لم يتم تفعيل حماية صفحة الإحصائيات بعد
            </h1>
            <p className="mt-3 text-sm text-ink-muted leading-relaxed text-center">
              أضف متغير البيئة التالي في إعدادات مشروعك على{" "}
              <strong className="text-brand-deep">Vercel</strong> (أو في{" "}
              <code dir="ltr" className="text-xs bg-brand-surface px-1.5 py-0.5 rounded">
                .env.local
              </code>
              ) ثم أعد النشر (<bdi dir="ltr">Redeploy</bdi>):
            </p>
            <div
              dir="ltr"
              className="mt-5 rounded-2xl bg-brand-petrol px-4 py-3 text-xs sm:text-sm font-mono text-brand-mint text-left overflow-x-auto"
            >
              STATS_PASSWORD=your-strong-password
            </div>
          </div>
        ) : !isAuthenticated ? (
          <StatsLoginForm />
        ) : (
          <div className="space-y-8">
            {/* Title + Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-display font-bold text-brand border border-brand/20">
                  <BarChart3 className="w-3.5 h-3.5" />
                  إحصائيات مباشرة
                </span>
                <h1 className="mt-3 font-display font-extrabold text-2xl sm:text-3xl text-brand-petrol">
                  ملخص زيارات وتحميلات تمهيد
                </h1>
                <p className="mt-1 text-sm text-ink-muted">
                  التوقيت المستخدم للحساب اليومي: <bdi dir="ltr">UTC+3</bdi>
                </p>
              </div>
              <StatsToolbar />
            </div>

            {snapshot && !snapshot.configured ? (
              <div className="rounded-3xl bg-white p-7 border border-brand/20 shadow-sm">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/12 text-brand">
                    <Database className="w-6 h-6" />
                  </span>
                  <div>
                    <h2 className="font-display font-bold text-xl text-brand-petrol">
                      اربط قاعدة عدادات مجانية (Upstash Redis) لتفعيل الأرقام
                    </h2>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      صفحة الإحصائيات والكود جاهزان بالكامل. لحفظ الأرقام بشكل
                      دائم على Vercel اتّبع هذه الخطوات الثلاث فقط:
                    </p>
                    <ol className="mt-4 space-y-2 text-sm text-brand-deep list-decimal list-inside">
                      <li>
                        افتح مشروعك في <strong>Vercel</strong> ←{" "}
                        <strong>Storage</strong> ←{" "}
                        <strong>Create Database</strong>.
                      </li>
                      <li>
                        اختر <strong>Upstash Redis</strong> (الخطة المجانية) ثم
                        اضغط <strong>Connect</strong>.
                      </li>
                      <li>
                        أعد النشر (<strong>Redeploy</strong>) — وستبدأ العدادات
                        بالعمل تلقائياً.
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            ) : snapshot?.error ? (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4 flex items-center gap-3 text-sm text-amber-800">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>
                  تعذّر الاتصال بخدمة الإحصائيات حالياً. تحقق من متغيرات{" "}
                  <bdi dir="ltr">UPSTASH_REDIS_REST_URL</bdi> و{" "}
                  <bdi dir="ltr">UPSTASH_REDIS_REST_TOKEN</bdi>.
                </span>
              </div>
            ) : null}

            {/* KPI Cards */}
            {snapshot && (
              <>
                <div className="grid gap-5 md:grid-cols-3">
                  {/* Visitors Card */}
                  <article className="rounded-3xl bg-white p-6 border border-brand/15 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/12 text-brand">
                        <Users className="w-5 h-5" />
                      </span>
                      <span className="rounded-full bg-brand-surface px-3 py-1 text-xs font-display font-bold text-brand-deep">
                        اليوم: +{formatNumber(snapshot.today.visitors)}
                      </span>
                    </div>
                    <p className="mt-5 text-sm font-medium text-ink-muted">
                      عدد الزوار
                    </p>
                    <p
                      dir="ltr"
                      className="mt-1 font-display font-extrabold text-4xl text-brand-petrol text-right"
                    >
                      {formatNumber(snapshot.totals.visitors)}
                    </p>
                    <p className="mt-2 text-xs text-ink-muted">
                      إجمالي الجلسات والزيارات:{" "}
                      <strong className="text-brand-deep">
                        {formatNumber(snapshot.totals.visits)}
                      </strong>{" "}
                      (اليوم: +{formatNumber(snapshot.today.visits)})
                    </p>
                  </article>

                  {/* Android Downloads Card */}
                  <article className="rounded-3xl bg-white p-6 border border-brand/15 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600">
                        <AndroidIcon className="w-5 h-5" />
                      </span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-display font-bold text-emerald-700">
                        اليوم: +{formatNumber(snapshot.today.androidDownloads)}
                      </span>
                    </div>
                    <p className="mt-5 text-sm font-medium text-ink-muted">
                      تحميلات الأندرويد (<bdi dir="ltr">APK</bdi>)
                    </p>
                    <p
                      dir="ltr"
                      className="mt-1 font-display font-extrabold text-4xl text-brand-petrol text-right"
                    >
                      {formatNumber(snapshot.totals.androidDownloads)}
                    </p>
                    <p className="mt-2 text-xs text-ink-muted">
                      يشمل التحميل المباشر من الزر ورمز QR
                    </p>
                  </article>

                  {/* Desktop Downloads Card */}
                  <article className="rounded-3xl bg-white p-6 border border-brand/15 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-petrol/10 text-brand-petrol">
                        <DesktopIcon className="w-5 h-5" />
                      </span>
                      <span className="rounded-full bg-brand-surface px-3 py-1 text-xs font-display font-bold text-brand-deep">
                        اليوم: +{formatNumber(snapshot.today.desktopDownloads)}
                      </span>
                    </div>
                    <p className="mt-5 text-sm font-medium text-ink-muted">
                      تحميلات الديسكتوب (<bdi dir="ltr">Desktop</bdi>)
                    </p>
                    <p
                      dir="ltr"
                      className="mt-1 font-display font-extrabold text-4xl text-brand-petrol text-right"
                    >
                      {formatNumber(snapshot.totals.desktopDownloads)}
                    </p>
                    <p className="mt-2 text-xs text-ink-muted">
                      نسخة سطح المكتب لأجهزة الكمبيوتر
                    </p>
                  </article>
                </div>

                {/* Last 7 Days Table */}
                {snapshot.daily.length > 0 && (
                  <div className="overflow-hidden rounded-3xl bg-white border border-brand/15 shadow-sm">
                    <div className="border-b border-brand/10 px-6 py-4">
                      <h2 className="font-display font-bold text-lg text-brand-petrol">
                        إحصائيات آخر 7 أيام
                      </h2>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-right text-sm">
                        <thead className="bg-brand-surface text-brand-deep font-display text-xs">
                          <tr>
                            <th className="px-6 py-3.5 font-bold">التاريخ</th>
                            <th className="px-6 py-3.5 font-bold">الزوار</th>
                            <th className="px-6 py-3.5 font-bold">الزيارات</th>
                            <th className="px-6 py-3.5 font-bold">الأندرويد</th>
                            <th className="px-6 py-3.5 font-bold">الديسكتوب</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-brand/10 text-ink">
                          {snapshot.daily.map((row) => (
                            <tr
                              key={row.date}
                              className="hover:bg-brand-surface/50 transition-colors"
                            >
                              <td
                                dir="ltr"
                                className="px-6 py-3.5 font-medium text-right text-brand-deep whitespace-nowrap"
                              >
                                {row.date}
                              </td>
                              <td className="px-6 py-3.5 font-display font-bold">
                                {formatNumber(row.visitors)}
                              </td>
                              <td className="px-6 py-3.5 text-ink-muted">
                                {formatNumber(row.visits)}
                              </td>
                              <td className="px-6 py-3.5 font-display font-bold text-emerald-700">
                                {formatNumber(row.androidDownloads)}
                              </td>
                              <td className="px-6 py-3.5 font-display font-bold text-brand-petrol">
                                {formatNumber(row.desktopDownloads)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
