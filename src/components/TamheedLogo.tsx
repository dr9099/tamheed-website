import React from "react";

interface TamheedMascotProps {
  className?: string;
  bodyColor?: string;
  faceColor?: string;
}

export function TamheedMascot({
  className = "w-11 h-7",
  bodyColor = "#08BBB7",
  faceColor = "#FFFFFF",
}: TamheedMascotProps) {
  return (
    <svg
      viewBox="0 0 112 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 10H80C94.359 10 106 21.641 106 36V40C106 56.569 92.569 70 76 70H42C25.431 70 12 56.569 12 40V23H8C4.686 23 2 20.314 2 17C2 13.686 4.686 11 8 11H16V10Z"
        fill={bodyColor}
      />
      <path
        d="M32 38C32 31.373 37.373 26 44 26C50.627 26 56 31.373 56 38"
        stroke={faceColor}
        strokeWidth="6.2"
        strokeLinecap="round"
      />
      <path
        d="M66 38C66 31.373 71.373 26 78 26C84.627 26 90 31.373 90 38"
        stroke={faceColor}
        strokeWidth="6.2"
        strokeLinecap="round"
      />
      <rect x="46" y="47" width="28" height="7.5" rx="3.75" fill={faceColor} />
    </svg>
  );
}

interface TamheedLogoProps {
  variant?: "brand" | "white" | "dark";
  size?: "sm" | "md" | "lg";
  layout?: "horizontal" | "stacked";
  showTagline?: boolean;
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    mascot: "w-10 h-[27px]",
    arabic: "text-xl leading-none",
    english: "text-[10px] tracking-[0.14em]",
    tagline: "text-[11px]",
    gap: "gap-2.5",
  },
  md: {
    mascot: "w-12 h-[33px]",
    arabic: "text-2xl leading-none",
    english: "text-[11px] tracking-[0.16em]",
    tagline: "text-xs",
    gap: "gap-3",
  },
  lg: {
    mascot: "w-20 h-[54px]",
    arabic: "text-4xl leading-none",
    english: "text-sm tracking-[0.2em]",
    tagline: "text-sm",
    gap: "gap-3.5",
  },
};

export function TamheedLogo({
  variant = "brand",
  size = "md",
  layout = "horizontal",
  showTagline = false,
  className = "",
}: TamheedLogoProps) {
  const styles = SIZE_STYLES[size];

  const bodyColor =
    variant === "white" ? "#FFFFFF" : variant === "dark" ? "#083A41" : "#08BBB7";
  const faceColor =
    variant === "white" ? "#08BBB7" : "#FFFFFF";
  const textColor =
    variant === "white"
      ? "text-white"
      : variant === "dark"
      ? "text-brand-petrol"
      : "text-brand-petrol";
  const subTextColor =
    variant === "white"
      ? "text-white/90"
      : variant === "dark"
      ? "text-brand-deep"
      : "text-brand";

  return (
    <div
      className={`inline-flex ${
        layout === "stacked"
          ? "flex-col items-center text-center"
          : "flex-row items-center"
      } ${styles.gap} ${className}`}
    >
      <TamheedMascot
        className={styles.mascot}
        bodyColor={bodyColor}
        faceColor={faceColor}
      />
      <div
        className={`flex flex-col ${
          layout === "stacked" ? "items-center" : "items-start"
        }`}
      >
        <span
          className={`font-display font-extrabold tracking-tight ${styles.arabic} ${textColor}`}
        >
          تمهيد
        </span>
        <span
          dir="ltr"
          className={`font-display font-bold uppercase mt-1 ${styles.english} ${subTextColor}`}
        >
          TMHEED AUTO
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 font-medium ${styles.tagline} ${
              variant === "white" ? "text-white/85" : "text-ink-muted"
            }`}
          >
            أتمتة السفر بلمسة زر
          </span>
        )}
      </div>
    </div>
  );
}
