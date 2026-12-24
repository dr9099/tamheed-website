import React from "react";
import {
  Building2,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { TamheedMascot } from "./TamheedLogo";

export function PhoneShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[390px] flex items-center justify-center py-6 select-none">
      {/* Soft organic turquoise glow backdrop */}
      <div
        className="absolute inset-0 -z-10 rounded-[48px] bg-gradient-to-br from-brand/25 via-brand-mint/45 to-transparent blur-2xl scale-105"
        aria-hidden="true"
      />
      <div
        className="absolute -top-3 -right-4 w-40 h-40 rounded-full bg-brand/15 blur-xl -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-4 -left-4 w-44 h-44 rounded-full bg-brand-mint/70 blur-xl -z-10"
        aria-hidden="true"
      />

      {/* Floating top chip */}
      <div className="animate-float-slow hidden sm:flex absolute -right-10 lg:-right-14 top-24 z-20 items-center gap-2 rounded-2xl bg-white/95 backdrop-blur-md px-3.5 py-2.5 shadow-xl shadow-brand-petrol/12 border border-brand/15">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand/12 text-brand">
          <Clock3 className="w-4 h-4" />
        </span>
        <div className="leading-tight">
          <p className="font-display font-bold text-xs text-brand-petrol">
            كل ثانية بتفرق
          </p>
          <p className="text-[11px] text-ink-muted">أتمتة قسم العمرة</p>
        </div>
      </div>

      {/* Floating bottom chip */}
      <div className="animate-float-gentle hidden sm:flex absolute -left-10 lg:-left-12 bottom-6 z-20 items-center gap-2 rounded-2xl bg-brand-petrol px-3.5 py-2.5 shadow-xl shadow-brand-petrol/25 text-white border border-white/10">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-white">
          <CheckCircle2 className="w-4 h-4" />
        </span>
        <div className="leading-tight">
          <p className="font-display font-bold text-xs">
            تمت أتمتة المعاملة بنجاح
          </p>
          <p className="text-[11px] text-brand-mint">بلمسة زر واحدة</p>
        </div>
      </div>

      {/* Modern Android phone frame */}
      <div className="relative w-[276px] sm:w-[292px] rounded-[42px] bg-brand-petrol p-[10px] shadow-[0_32px_70px_-18px_rgba(8,58,65,0.45)] ring-1 ring-white/20">
        {/* Side buttons */}
        <span
          className="absolute -right-[3px] top-24 h-12 w-[3px] rounded-r bg-brand-deep"
          aria-hidden="true"
        />
        <span
          className="absolute -right-[3px] top-40 h-9 w-[3px] rounded-r bg-brand-deep"
          aria-hidden="true"
        />

        {/* Inner screen matching brand identity */}
        <div className="relative flex flex-col justify-between h-[556px] sm:h-[580px] rounded-[32px] overflow-hidden bg-gradient-to-b from-[#1AC2C2] via-[#08BBB7] to-[#069E9D] px-5 pt-4 pb-5 text-white">
          {/* Organic wave shapes inside phone screen */}
          <svg
            viewBox="0 0 300 600"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
            aria-hidden="true"
          >
            <path
              d="M-20 90C50 40 160 150 320 75V-20H-20V90Z"
              fill="#FFFFFF"
            />
            <path
              d="M-20 430C70 360 190 480 320 410V620H-20V430Z"
              fill="#B9F3EC"
            />
            <circle cx="275" cy="240" r="80" fill="#FFFFFF" fillOpacity="0.18" />
          </svg>

          {/* Android status bar + centered punch-hole camera */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold text-white/95 px-1">
            <span dir="ltr">9:41</span>
            <span
              className="h-3.5 w-3.5 rounded-full bg-brand-petrol ring-2 ring-white/15"
              aria-hidden="true"
            />
            <div className="flex items-center gap-1" dir="ltr">
              <span className="inline-block w-3 h-2 rounded-[2px] border border-white/80 relative">
                <span className="absolute inset-[1px] bg-white rounded-[1px]" />
              </span>
            </div>
          </div>

          {/* Center brand showcase */}
          <div className="relative z-10 flex flex-col items-center text-center mt-2">
            <div className="rounded-3xl bg-white/18 backdrop-blur-sm p-4 shadow-inner ring-1 ring-white/25">
              <TamheedMascot
                className="w-20 h-[54px]"
                bodyColor="#FFFFFF"
                faceColor="#08BBB7"
              />
            </div>

            <span className="mt-4 font-display font-extrabold text-3xl leading-none tracking-tight">
              تمهيد
            </span>
            <span
              dir="ltr"
              className="mt-1.5 font-display font-bold text-xs tracking-[0.22em] text-white/95"
            >
              TMHEED AUTO
            </span>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[11px] font-medium backdrop-blur-sm">
              <Sparkles className="w-3 h-3" />
              أتمتة قسم العمرة بلمسة زر
            </span>
          </div>

          {/* Travel agency operations card inside screen */}
          <div className="relative z-10 rounded-3xl bg-white text-brand-petrol p-4 shadow-xl shadow-brand-petrol/20">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-brand-surface text-brand">
                  <Building2 className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-xs text-brand-petrol">
                    لوحة قسم العمرة
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    مزامنة Desktop و Android
                  </p>
                </div>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-surface px-2.5 py-1 text-[10px] font-bold text-brand-deep">
                مُفعّل ✓
              </span>
            </div>

            <div className="mt-3.5 h-2 w-full rounded-full bg-brand-surface overflow-hidden">
              <div className="h-full w-full rounded-full bg-gradient-to-l from-brand to-brand-deep" />
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-ink-muted">
              <span className="inline-flex items-center gap-1 font-medium text-brand-deep">
                <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                إنجاز تلقائي لمعاملات العمرة
              </span>
              <span className="font-display font-bold text-brand-petrol">
                100%
              </span>
            </div>
          </div>

          {/* Android gesture navigation bar */}
          <div className="relative z-10 flex justify-center mt-2">
            <span className="h-1 w-24 rounded-full bg-white/75" />
          </div>
        </div>
      </div>
    </div>
  );
}
