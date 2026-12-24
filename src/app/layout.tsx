import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-alexandria",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08BBB7",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "تمهيد | أتمتة قسم العمرة في مكاتب السفريات بلمسة زر — TMHEED AUTO",
  description:
    "تطبيق تمهيد (TMHEED AUTO) المصمم خصيصاً لأصحاب مكاتب السفريات — قسم العمرة. أتمت إجراءات ومعاملات العمرة واختصر وقت فريقك بدقة عالية عبر نسخة سطح المكتب (Desktop) وتطبيق الأندرويد.",
  keywords: [
    "تمهيد",
    "TMHEED AUTO",
    "قسم العمرة",
    "أتمتة العمرة",
    "مكاتب العمرة",
    "أتمتة مكاتب السفريات",
    "تطبيق مكاتب السياحة",
    "تحميل تمهيد للكمبيوتر",
    "تحميل تمهيد للأندرويد",
  ],
  openGraph: {
    title: "تمهيد | أتمتة قسم العمرة في مكاتب السفريات بلمسة زر — TMHEED AUTO",
    description:
      "مخصص لأصحاب مكاتب السفريات — قسم العمرة. حمّل نسخة سطح المكتب (Desktop) أو تطبيق الأندرويد (Android APK) مع دليل تثبيت سهل.",
    type: "website",
    locale: "ar_AR",
    siteName: "تمهيد — TMHEED AUTO",
  },
  twitter: {
    card: "summary_large_image",
    title: "تمهيد | أتمتة قسم العمرة في مكاتب السفريات — TMHEED AUTO",
    description:
      "كل ثانية بتفرق في موسم العمرة — متوفر الآن لأقسام العمرة على سطح المكتب والأندرويد.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${alexandria.variable} ${ibmPlexArabic.variable}`}
    >
      <body className="min-h-screen bg-[#f9fdfd] text-ink antialiased selection:bg-brand/25 selection:text-brand-petrol">
        {children}
      </body>
    </html>
  );
}
