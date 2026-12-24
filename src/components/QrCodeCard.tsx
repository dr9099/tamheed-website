"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Smartphone } from "lucide-react";

interface QrCodeCardProps {
  siteUrl?: string;
}

export function QrCodeCard({ siteUrl = "" }: QrCodeCardProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>("");

  useEffect(() => {
    let active = true;
    const baseUrl = siteUrl || window.location.origin;
    const targetUrl = `${baseUrl.replace(/\/+$/, "")}/download?platform=android`;

    QRCode.toString(targetUrl, {
      type: "svg",
      margin: 1,
      width: 180,
      color: {
        dark: "#083A41",
        light: "#FFFFFF",
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        // Fallback silently; card copy still visible
      });

    return () => {
      active = false;
    };
  }, [siteUrl]);

  return (
    <div className="flex flex-col items-center rounded-[28px] bg-white p-5 sm:p-6 shadow-2xl shadow-brand-petrol/25 border border-white/80 max-w-[260px] w-full">
      <div className="w-[172px] h-[172px] rounded-2xl bg-brand-ice border border-brand/15 p-2 flex items-center justify-center overflow-hidden">
        {svgMarkup ? (
          <div
            className="qr-svg-container w-full h-full"
            aria-label="رمز QR لتحميل تطبيق تمهيد للأندرويد"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <div className="w-full h-full rounded-xl bg-brand-surface animate-pulse flex items-center justify-center text-brand">
            <Smartphone className="w-8 h-8 opacity-60" />
          </div>
        )}
      </div>

      <p className="mt-4 font-display font-bold text-sm text-brand-petrol text-center">
        امسح الكود لتحميل تطبيق الأندرويد
      </p>
      <p className="mt-1 text-xs text-ink-muted text-center">
        تحميل مباشر لهاتفك الأندرويد
      </p>
      <span
        dir="ltr"
        className="mt-2.5 inline-flex items-center rounded-full bg-brand-surface px-3 py-1 text-xs font-display font-bold text-brand-deep tracking-wide"
      >
        tmheed.auto
      </span>
    </div>
  );
}
