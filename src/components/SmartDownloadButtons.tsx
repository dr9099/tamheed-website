"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, Info, ShieldAlert, Sparkles } from "lucide-react";
import { AndroidIcon, DesktopIcon } from "./StoreIcons";

type DetectedOS = "android" | "desktop" | "other";

interface SmartDownloadButtonsProps {
  hasDesktopApp: boolean;
  hasAndroidApp: boolean;
  theme?: "light" | "dark";
  align?: "start" | "center";
  showPlayProtectHint?: boolean;
}

export function SmartDownloadButtons({
  hasDesktopApp,
  hasAndroidApp,
  theme = "light",
  align = "start",
  showPlayProtectHint = false,
}: SmartDownloadButtonsProps) {
  const [detectedOs, setDetectedOs] = useState<DetectedOS>("other");
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent || "";
    const isAndroid = /Android/i.test(ua);
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
    const isDesktop = /Windows|Macintosh|Linux/i.test(ua) && !isMobile;

    if (isAndroid) {
      setDetectedOs("android");
    } else if (isDesktop) {
      setDetectedOs("desktop");
    } else {
      setDetectedOs("other");
    }
  }, []);

  const handleUnconfiguredClick = (platformLabel: string) => {
    setNotice(`رابط تحميل ${platformLabel} سيتوفر قريباً — ترقّبوا التحديث.`);
  };

  const primaryBtnClass =
    theme === "dark"
      ? "bg-white text-brand-petrol hover:bg-brand-ice shadow-xl shadow-black/15 border border-white/80"
      : "bg-brand-petrol text-white hover:bg-brand-deep shadow-lg shadow-brand-petrol/20 border border-brand-petrol";

  const secondaryBtnClass =
    theme === "dark"
      ? "bg-brand-petrol/55 text-white hover:bg-brand-petrol/80 border border-white/25 backdrop-blur-sm"
      : "bg-white text-brand-petrol hover:bg-brand-surface border border-brand/30 shadow-md shadow-brand/10";

  const isDesktopRecommended = detectedOs === "desktop";
  const isAndroidRecommended = detectedOs === "android";

  const platforms = [
    {
      key: "desktop" as const,
      available: hasDesktopApp,
      href: "/download?platform=desktop",
      topCaption: "نسخة الكمبيوتر • Desktop",
      mainTitle: "تحميل للكمبيوتر",
      platformLabel: "نسخة سطح المكتب (Desktop)",
      icon: <DesktopIcon className="w-6 h-6 shrink-0" />,
      recommended: isDesktopRecommended,
      buttonClass: isAndroidRecommended ? secondaryBtnClass : primaryBtnClass,
    },
    {
      key: "android" as const,
      available: hasAndroidApp,
      href: "/download",
      topCaption: "تحميل مباشر • Android APK",
      mainTitle: "تحميل للأندرويد",
      platformLabel: "تطبيق الأندرويد (APK)",
      icon: <AndroidIcon className="w-6 h-6 shrink-0" />,
      recommended: isAndroidRecommended,
      buttonClass: isAndroidRecommended ? primaryBtnClass : secondaryBtnClass,
    },
  ];

  // Smart ordering: on Android devices, show Android button first
  const orderedPlatforms = isAndroidRecommended
    ? [platforms[1], platforms[0]]
    : platforms;

  return (
    <div
      className={`flex flex-col gap-3 ${
        align === "center" ? "items-center" : "items-stretch sm:items-start"
      }`}
    >
      <div
        className={`flex flex-col sm:flex-row flex-wrap gap-3.5 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        {orderedPlatforms.map((platform) => {
          const content = (
            <>
              {platform.recommended && (
                <span
                  className={`absolute -top-2.5 right-4 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-sm ${
                    theme === "dark"
                      ? "bg-brand-mint text-brand-petrol"
                      : "bg-brand text-white"
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  موصى به لجهازك
                </span>
              )}
              <span className="flex items-center justify-center w-9 h-9">
                {platform.icon}
              </span>
              <span className="flex flex-col items-start text-right leading-tight">
                <span className="text-[11px] opacity-80 font-medium">
                  {platform.topCaption}
                </span>
                <span className="font-display font-bold text-base sm:text-[17px] tracking-tight">
                  {platform.mainTitle}
                </span>
              </span>
            </>
          );

          const baseClass = `group relative inline-flex items-center justify-center sm:justify-start gap-3 rounded-2xl px-5 py-3.5 min-w-[236px] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${platform.buttonClass}`;

          if (platform.available) {
            return (
              <a
                key={platform.key}
                href={platform.href}
                download
                className={baseClass}
              >
                {content}
              </a>
            );
          }

          return (
            <button
              key={platform.key}
              type="button"
              onClick={() => handleUnconfiguredClick(platform.platformLabel)}
              className={baseClass}
            >
              {content}
            </button>
          );
        })}
      </div>

      {showPlayProtectHint && (
        <a
          href="#install-guide"
          className={`inline-flex items-center justify-center sm:justify-start gap-1.5 text-xs sm:text-sm font-medium transition-colors ${
            theme === "dark"
              ? "text-brand-mint hover:text-white"
              : "text-brand-deep hover:text-brand"
          }`}
        >
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>تواجه رسالة حظر من حماية Google Play؟ شاهد خطوات التثبيت السريعة</span>
          <ArrowDown className="w-3.5 h-3.5 shrink-0" />
        </a>
      )}

      {notice && (
        <div
          role="status"
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium max-w-md ${
            theme === "dark"
              ? "bg-white/15 text-white border border-white/25 backdrop-blur-sm"
              : "bg-brand-surface text-brand-deep border border-brand/30"
          }`}
        >
          <Info className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
}
