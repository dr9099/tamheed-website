"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  MoreVertical,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  ToggleLeft,
} from "lucide-react";

type GuideTab = "quick" | "advanced";

const QUICK_STEPS = [
  {
    number: "01",
    icon: Settings,
    title: "السماح بالتثبيت من المتصفح",
    description: (
      <>
        بعد تحميل ملف التطبيق (<bdi dir="ltr">APK</bdi>) وفتحه، إن ظهرت رسالة
        الأمان اضغط على{" "}
        <strong className="text-brand-petrol">الإعدادات</strong> (
        <bdi dir="ltr">Settings</bdi>) ثم فعّل خيار{" "}
        <strong className="text-brand-petrol">السماح من هذا المصدر</strong> (
        <bdi dir="ltr">Allow from this source</bdi>).
      </>
    ),
  },
  {
    number: "02",
    icon: MoreVertical,
    title: "فتح خيارات التثبيت في تنبيه الحماية",
    description: (
      <>
        عند ظهور نافذة{" "}
        <strong className="text-brand-petrol">«تم حظر التطبيق غير الآمن»</strong>،
        لا تضغط حسناً — اضغط بدلاً من ذلك على{" "}
        <strong className="text-brand-petrol">المزيد من التفاصيل</strong> (
        <bdi dir="ltr">More details</bdi>).
      </>
    ),
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "تأكيد التثبيت والبدء فوراً",
    description: (
      <>
        اضغط على{" "}
        <strong className="text-brand-petrol">التثبيت على أي حال</strong> (
        <bdi dir="ltr">Install anyway</bdi>) وانتظر ثوانٍ معدودة حتى يكتمل
        التثبيت ويصبح تطبيق تمهيد جاهزاً للعمل في مكتبك.
      </>
    ),
  },
];

const ADVANCED_STEPS = [
  {
    number: "01",
    icon: Smartphone,
    title: "افتح متجر Google Play",
    description: (
      <>
        من هاتف الأندرويد، افتح متجر{" "}
        <strong className="text-brand-petrol">
          <bdi dir="ltr">Google Play</bdi>
        </strong>{" "}
        واضغط على <strong className="text-brand-petrol">صورة حسابك</strong> في
        الزاوية العلوية للتطبيق.
      </>
    ),
  },
  {
    number: "02",
    icon: ShieldAlert,
    title: "ادخل إلى حماية Play",
    description: (
      <>
        اختر{" "}
        <strong className="text-brand-petrol">
          حماية <bdi dir="ltr">Play</bdi>
        </strong>{" "}
        (<bdi dir="ltr">Play Protect</bdi>) من القائمة، ثم اضغط على أيقونة{" "}
        <strong className="text-brand-petrol">الإعدادات (⚙️)</strong> في أعلى
        الشاشة.
      </>
    ),
  },
  {
    number: "03",
    icon: ToggleLeft,
    title: "إيقاف الفحص مؤقتاً",
    description: (
      <>
        أوقف خيار{" "}
        <strong className="text-brand-petrol">
          فحص التطبيقات باستخدام <bdi dir="ltr">Play Protect</bdi>
        </strong>{" "}
        مؤقتاً، ثم ارجع إلى ملف تطبيق{" "}
        <strong className="text-brand-petrol">تمهيد</strong> وقم بتثبيته بسلاسة.
      </>
    ),
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "إعادة التفعيل بعد التثبيت",
    description: (
      <>
        بعد اكتمال التثبيت بنجاح، يمكنك إعادة تفعيل{" "}
        <strong className="text-brand-petrol">
          حماية <bdi dir="ltr">Play</bdi>
        </strong>{" "}
        مرة أخرى — وسيستمر تطبيق تمهيد بالعمل بشكل طبيعي تماماً.
      </>
    ),
  },
];

export function AndroidInstallGuide() {
  const [activeTab, setActiveTab] = useState<GuideTab>("quick");

  const steps = activeTab === "quick" ? QUICK_STEPS : ADVANCED_STEPS;

  return (
    <section
      id="install-guide"
      className="py-18 sm:py-24 bg-brand-surface border-t border-brand/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-display font-bold text-brand-deep border border-brand/20 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-brand" />
            دليل التثبيت السريع للأندرويد
          </span>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl text-brand-petrol tracking-tight leading-snug">
            كيف تتفادى حظر التثبيت من{" "}
            <span className="whitespace-nowrap">
              حماية <bdi dir="ltr">Google Play</bdi>؟
            </span>
          </h2>
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            لأن تطبيق تمهيد يُحمّل مباشرة خارج متجر{" "}
            <bdi dir="ltr" className="font-medium text-brand-deep">
              Google Play
            </bdi>{" "}
            كنسخة مخصصة لمكاتب السفريات (قسم العمرة)، قد يُظهر نظام أندرويد تنبيه
            حماية تلقائي. اتّبع هذه الخطوات السريعة لإتمام التثبيت بسلاسة وأمان:
          </p>
        </div>

        {/* Clean 2-tab switcher */}
        <div className="mt-9 flex justify-center">
          <div
            role="tablist"
            aria-label="طرق تثبيت تطبيق تمهيد على الأندرويد"
            className="inline-flex flex-col sm:flex-row gap-1.5 rounded-2xl bg-white p-1.5 border border-brand/15 shadow-sm w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "quick"}
              onClick={() => setActiveTab("quick")}
              className={`rounded-xl px-5 py-2.5 text-sm font-display font-bold sm:whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "quick"
                  ? "bg-brand-petrol text-white shadow-md shadow-brand-petrol/15"
                  : "text-ink-muted hover:text-brand-petrol hover:bg-brand-surface"
              }`}
            >
              الطريقة السريعة (أثناء التثبيت)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "advanced"}
              onClick={() => setActiveTab("advanced")}
              className={`rounded-xl px-5 py-2.5 text-sm font-display font-bold sm:whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "advanced"
                  ? "bg-brand-petrol text-white shadow-md shadow-brand-petrol/15"
                  : "text-ink-muted hover:text-brand-petrol hover:bg-brand-surface"
              }`}
            >
              إذا استمر الحظر (إيقاف مؤقت لحماية <bdi dir="ltr">Play</bdi>)
            </button>
          </div>
        </div>

        {/* Steps Grid */}
        <div
          role="tabpanel"
          className={`mt-9 grid gap-5 ${
            activeTab === "quick"
              ? "md:grid-cols-3"
              : "md:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article
                key={`${activeTab}-${step.number}`}
                className="flex flex-col rounded-3xl bg-white p-6 border border-brand/12 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/10 hover:border-brand/30"
              >
                <div className="flex items-center justify-between">
                  <span
                    dir="ltr"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-deep font-display font-extrabold text-sm text-white shadow-sm shadow-brand/20"
                  >
                    {step.number}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-surface text-brand">
                    <Icon className="w-5 h-5" />
                  </span>
                </div>
                <h3 className="mt-5 font-display font-bold text-lg text-brand-petrol leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Reassuring trust note */}
        <div className="mt-8 mx-auto max-w-4xl flex items-start sm:items-center gap-3.5 rounded-2xl bg-white px-5 py-4 border border-brand/20 shadow-sm">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand">
            <ShieldCheck className="w-5 h-5" />
          </span>
          <p className="text-sm leading-relaxed text-brand-deep font-medium">
            تطبيق تمهيد رسمي وآمن ومخصص لأصحاب مكاتب السفريات (قسم العمرة) — هذا
            التنبيه إجراء روتيني من أندرويد لأي تطبيق يُثبّت مباشرة خارج المتجر.
          </p>
        </div>
      </div>
    </section>
  );
}
