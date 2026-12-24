export interface AppConfig {
  desktopAppUrl: string;
  androidAppUrl: string;
  desktopFilename: string;
  androidFilename: string;
  githubToken: string;
  siteUrl: string;
  socials: {
    instagram: string;
    tiktok: string;
    facebook: string;
    youtube: string;
  };
  contactEmail: string;
}

function cleanString(value?: string): string {
  if (!value) return "";
  return value.trim();
}

function cleanUrl(value?: string): string {
  const trimmed = cleanString(value);
  if (!trimmed || trimmed === "#") return "";
  return trimmed;
}

export function isValidHttpUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getAppConfig(): AppConfig {
  const desktopRaw = cleanUrl(
    process.env.DESKTOP_APP_URL || process.env.NEXT_PUBLIC_DESKTOP_APP_URL
  );
  const androidRaw = cleanUrl(
    process.env.ANDROID_APP_URL ||
      process.env.NEXT_PUBLIC_ANDROID_APP_URL ||
      process.env.ANDROID_APK_URL ||
      process.env.NEXT_PUBLIC_ANDROID_APK_URL ||
      process.env.APK_DOWNLOAD_URL ||
      process.env.GITHUB_APK_URL
  );
  const siteRaw = cleanUrl(
    process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL
  );

  return {
    desktopAppUrl: isValidHttpUrl(desktopRaw) ? desktopRaw : "",
    androidAppUrl: isValidHttpUrl(androidRaw) ? androidRaw : "",
    desktopFilename: cleanString(process.env.DESKTOP_APP_FILENAME),
    androidFilename: cleanString(
      process.env.ANDROID_APP_FILENAME || process.env.APK_FILENAME
    ),
    githubToken: cleanString(process.env.GITHUB_TOKEN),
    siteUrl: isValidHttpUrl(siteRaw) ? siteRaw.replace(/\/+$/, "") : "",
    socials: {
      instagram: cleanUrl(process.env.SOCIAL_INSTAGRAM_URL),
      tiktok: cleanUrl(process.env.SOCIAL_TIKTOK_URL),
      facebook: cleanUrl(process.env.SOCIAL_FACEBOOK_URL),
      youtube: cleanUrl(process.env.SOCIAL_YOUTUBE_URL),
    },
    contactEmail: cleanUrl(process.env.CONTACT_EMAIL),
  };
}
