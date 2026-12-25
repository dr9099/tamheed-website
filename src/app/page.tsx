import React from "react";
import Image from "next/image";
import {
  ArrowLeft,
  Building2,
  Clock3,
  MonitorSmartphone,
  QrCode,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { getAppConfig } from "@/lib/env";
import { TamheedLogo } from "@/components/TamheedLogo";
import { SmartDownloadButtons } from "@/components/SmartDownloadButtons";
import { QrCodeCard } from "@/components/QrCodeCard";
import { PhoneShowcase } from "@/components/PhoneShowcase";
import { AndroidInstallGuide } from "@/components/AndroidInstallGuide";
import { VisitTracker } from "@/components/VisitTracker";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/components/StoreIcons";

export const dynamic = "force-dynamic";

const FEATURES = [
  {
    icon: Zap,
    title: "أتمتة معاملات العمرة بلمسة زر",
    description:
      "وداعاً للإدخال اليدوي المتكرر في مواسم الضغط. أنجز إجراءات وطلبات قسم العمرة بسرعة وانسيابية من واجهة واحدة بسيطة وذكية.",
  },
  {
    icon: Clock3,
    title: "كل ثانية بتفرق في مواسم العمرة",
    description:
      "مصمم ليختصر وقتك ووقت موظفيك، ويرفع سرعة إنجاز معاملات العمرة بدقة عالية دون أخطاء يدوية أو تأخير.",
  },
  {
    icon: MonitorSmartphone,
    title: "مرونة Desktop في المكتب و Android معك",
    description:
      "أدر عمليات قسم العمرة بكفاءة كاملة من كمبيوتر المكتب، وتابع شغلك بكل سلاسة من هاتف الأندرويد أينما كنت.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "حمّل النسخة المناسبة لمكتبك",
    description:
      "اختر نسخة الكمبيوتر (Desktop) لمكتبك أو ملف تطبيق الأندرويد (APK) لهاتفك، أو امسح رمز QR للتحميل المباشر.",
  },
  {
    number: "02",
    title: "ثبّت التطبيق خلال ثوانٍ",
    description:
      "لتثبيت نسخة الأندرويد بسهولة دون حظر من حماية Google Play، اتّبع خطوات دليل التثبيت السريع الموضح بالأسفل.",
  },
  {
    number: "03",
    title: "أتمت معاملات العمرة بلمسة واحدة",
    description:
      "ابدأ فوراً في تسريع إجراءات قسم العمرة وتوفير وقت فريقك بتجربة عربية سلسة وموثوقة.",
  },
];

export default function HomePage() {
  const config = getAppConfig();

  const socialItems = [
    {
      name: "Instagram",
      url: config.socials.instagram,
      icon: InstagramIcon,
    },
    {
      name: "TikTok",
      url: config.socials.tiktok,
      icon: TikTokIcon,
    },
    {
      name: "Facebook",
      url: config.socials.facebook,
      icon: FacebookIcon,
    },
    {
      name: "YouTube",
      url: config.socials.youtube,
      icon: YouTubeIcon,
    },
  ].filter((item) => Boolean(item.url));

  return (
    <div className="min-h-screen flex flex-col bg-[#f9fdfd] text-ink">
      <VisitTracker />
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-brand/10 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-18 py-3">
          <a
            href="#top"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand rounded-xl"
            aria-label="تمهيد — الصفحة الرئيسية"
          >
            <TamheedLogo variant="brand" size="sm" />
          </a>

          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
          >
            <a
              href="#features"
              className="hover:text-brand-petrol transition-colors"
            >
              المميزات
            </a>
            <a
              href="#how-it-works"
              className="hover:text-brand-petrol transition-colors"
            >
              كيف يعمل
            </a>
            <a
              href="#install-guide"
              className="hover:text-brand-petrol transition-colors"
            >
              دليل التثبيت
            </a>
            <a
              href="#download"
              className="hover:text-brand-petrol transition-colors"
            >
              تحميل التطبيق
            </a>
          </nav>

          <a
            href="#download"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 sm:px-5 py-2.5 text-sm font-display font-bold text-white shadow-md shadow-brand/25 transition-all hover:bg-brand-hover hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>حمّل التطبيق</span>
            <ArrowLeft className="w-4 h-4 hidden sm:inline" />
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
          {/* Soft brand wave backdrop */}
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
          >
            <div className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-brand/10 blur-3xl" />
            <div className="absolute top-12 -right-24 h-[380px] w-[380px] rounded-full bg-brand-mint/55 blur-3xl" />
            <svg
              viewBox="0 0 1440 260"
              fill="none"
              className="absolute bottom-0 inset-x-0 w-full h-36 sm:h-48 text-brand-surface"
              preserveAspectRatio="none"
            >
              <path
                d="M0 130C240 220 480 30 760 110C1040 190 1240 90 1440 140V260H0V130Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Hero Content */}
              <div className="lg:col-span-7 animate-fade-up text-center lg:text-right flex flex-col items-center lg:items-start">
                <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand-surface px-4 py-1.5 text-sm font-display font-bold text-brand-deep shadow-sm">
                  <Building2 className="w-4 h-4 text-brand" />
                  <span>مخصص لمكاتب السفريات — قسم العمرة</span>
                </span>

                <h1 className="mt-6 font-display font-extrabold text-3xl sm:text-[2.75rem] lg:text-[3.05rem] leading-[1.24] tracking-tight text-brand-petrol">
                  تمهيد.. أتمتة قسم العمرة
                  <span className="block mt-2.5">
                    <span className="relative inline-block px-4 py-1 rounded-2xl bg-brand/15 text-brand-deep ring-1 ring-brand/25">
                      بلمسة زر
                    </span>
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink-muted">
                  كل ثانية بتفرق في موسم العمرة. أتمت إجراءات ومعاملات قسم
                  العمرة في مكتبك، اختصر الجهد والوقت على فريقك، وأنجز طلباتك
                  بدقة وسرعة من تطبيق سطح المكتب أو هاتف الأندرويد.
                </p>

                <div className="mt-8 w-full flex flex-col items-center lg:items-start gap-4">
                  <SmartDownloadButtons
                    hasDesktopApp={Boolean(config.desktopAppUrl)}
                    hasAndroidApp={Boolean(config.androidAppUrl)}
                    theme="light"
                    align="start"
                    showPlayProtectHint
                  />

                  <a
                    href="#download"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-brand-deep transition-colors"
                  >
                    <QrCode className="w-4 h-4 text-brand" />
                    <span>تتصفح من كمبيوتر المكتب؟ امسح رمز QR لتحميل الأندرويد</span>
                  </a>
                </div>

                {/* Minimal trust pills */}
                <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm font-medium text-brand-deep">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 border border-brand/15 shadow-sm">
                    <Building2 className="w-3.5 h-3.5 text-brand" />
                    مخصص لقسم العمرة
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 border border-brand/15 shadow-sm">
                    <MonitorSmartphone className="w-3.5 h-3.5 text-brand" />
                    نسخة Desktop و Android
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 border border-brand/15 shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                    سرعة ودقة عالية
                  </span>
                </div>
              </div>

              {/* Hero Phone Visual */}
              <div className="lg:col-span-5 animate-fade-up-delay">
                <PhoneShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="bg-brand-surface py-18 sm:py-24 border-y border-brand/10"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-display font-bold text-brand border border-brand/20">
                لماذا تمهيد؟
              </span>
              <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl text-brand-petrol tracking-tight">
                مصمم خصيصاً لسرعة ودقة قسم العمرة
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                ببساطة، أناقة، وذكاء — أداة عملية تضع أتمتة معاملات العمرة بين
                يدي فريق مكتبك بدون أي خطوات معقدة.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="group rounded-3xl bg-white p-7 border border-brand/12 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 hover:border-brand/30"
                  >
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-brand/12 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="mt-5 font-display font-bold text-xl text-brand-petrol leading-snug">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works + Brand Editorial Visual */}
        <section id="how-it-works" className="py-18 sm:py-24 bg-[#f9fdfd]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Steps Column */}
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-brand-surface px-3.5 py-1 text-xs font-display font-bold text-brand-deep border border-brand/20">
                  كيف يعمل تمهيد؟
                </span>
                <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl text-brand-petrol tracking-tight">
                  ثلاث خطوات وتبدأ أتمتة قسم العمرة
                </h2>
                <p className="mt-3 text-base text-ink-muted leading-relaxed max-w-xl">
                  سواء كنت تعمل من جهاز الكمبيوتر في مكتب السفريات أو من هاتف
                  الأندرويد، تمهيد يختصر عليك الوقت والجهد في كل معاملة عمرة.
                </p>

                <ol className="mt-9 space-y-5">
                  {STEPS.map((step) => (
                    <li
                      key={step.number}
                      className="flex items-start gap-4 rounded-2xl bg-white p-5 border border-brand/12 shadow-sm"
                    >
                      <span
                        dir="ltr"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-deep font-display font-extrabold text-base text-white shadow-md shadow-brand/20"
                      >
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-lg text-brand-petrol">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Authentic Brand Photo Card */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-md">
                  <div
                    className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-brand/20 via-brand-mint/40 to-transparent blur-xl -z-10"
                    aria-hidden="true"
                  />
                  <div className="relative overflow-hidden rounded-[32px] border border-brand/20 bg-white p-2.5 shadow-2xl shadow-brand-petrol/12">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
                      <Image
                        src="/images/tamheed-pocket.jpg"
                        alt="تطبيق تمهيد TMHEED AUTO لأصحاب مكاتب السفريات — قسم العمرة"
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        className="object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-petrol/90 via-brand-petrol/45 to-transparent p-6 pt-16 text-white">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-display font-bold text-white shadow-sm">
                          تمهيد معك في المكتب والهاتف
                        </span>
                        <p className="mt-2.5 font-display font-bold text-sm sm:text-[15px] leading-snug">
                          أتمتة قسم العمرة لمكاتب السفريات بلمسة زر
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Smart Download CTA + Scannable Android QR Card */}
        <section id="download" className="pb-18 sm:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-gradient-to-l from-brand-petrol via-[#0a6e75] to-brand px-6 py-12 sm:px-12 sm:py-16 shadow-2xl shadow-brand-petrol/20">
            {/* Decorative organic waves */}
            <svg
              viewBox="0 0 1200 400"
              fill="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-15"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M-50 280C180 180 420 360 720 230C960 125 1120 210 1260 150V420H-50V280Z"
                fill="#FFFFFF"
              />
              <circle cx="140" cy="70" r="140" fill="#B9F3EC" />
              <circle cx="1080" cy="360" r="180" fill="#FFFFFF" />
            </svg>

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 text-center lg:text-right flex flex-col items-center lg:items-start text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-display font-bold text-brand-mint backdrop-blur-sm border border-white/20">
                  <Sparkles className="w-4 h-4" />
                  <span>جاهز لتطوير قسم العمرة في مكتبك؟</span>
                </span>

                <h2 className="mt-5 font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight">
                  حمّل تمهيد الآن
                  <span className="block text-brand-mint mt-1">
                    لسطح المكتب أو الأندرويد
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90">
                  اختر نسخة الكمبيوتر لمكتب السفريات أو ملف تطبيق الأندرويد
                  المباشر لتشغيل أتمتة قسم العمرة، أو امسح رمز QR بكاميرا هاتفك
                  للتحميل السريع.
                </p>

                <div className="mt-8 w-full flex justify-center lg:justify-start">
                  <SmartDownloadButtons
                    hasDesktopApp={Boolean(config.desktopAppUrl)}
                    hasAndroidApp={Boolean(config.androidAppUrl)}
                    theme="dark"
                    align="start"
                    showPlayProtectHint
                  />
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <QrCodeCard siteUrl={config.siteUrl} />
              </div>
            </div>
          </div>
        </section>

        {/* Google Play Protect Install Guide */}
        <AndroidInstallGuide />
      </main>

      {/* Footer */}
      <footer className="border-t border-brand/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-start gap-1.5">
              <TamheedLogo variant="brand" size="sm" />
              <p className="text-xs font-medium text-ink-muted">
                أتمتة قسم العمرة في مكاتب السفريات بلمسة زر
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-3">
              {socialItems.length > 0 && (
                <div className="flex items-center gap-2.5">
                  {socialItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.name}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-surface text-brand-deep border border-brand/15 transition-colors hover:bg-brand hover:text-white"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-1 text-xs sm:text-sm text-ink-muted">
                {config.contactEmail && (
                  <a
                    href={`mailto:${config.contactEmail}`}
                    className="hover:text-brand-deep transition-colors"
                  >
                    {config.contactEmail}
                  </a>
                )}
                <span
                  dir="ltr"
                  className="font-display font-semibold text-brand-deep"
                >
                  tmheed.auto
                </span>
                <span>© {new Date().getFullYear()} تمهيد — جميع الحقوق محفوظة</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
