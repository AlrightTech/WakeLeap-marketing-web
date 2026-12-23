export const SITE_NAME = "WakeLeap";
export const SITE_TAGLINE = "The Alarm Clock With Wake-Up Challenges";
export const SITE_DESCRIPTION =
  "WakeLeap is an alarm clock app for heavy sleepers on iPhone and Android. Finish a wake-up challenge, like a math problem, a photo or a daily verse, to switch the alarm off. Free to download, with optional Premium.";
// Prefer NEXT_PUBLIC_SITE_URL in deploy env. Canonical live host is wakeleap.com
// (wakeleap.app currently has no public DNS; nginx redirects .app → .com when set).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://wakeleap.com";
export const DEVELOPER = "Dialed Labs Inc.";
/** Google Play listing title */
export const PLAY_STORE_LISTING_NAME = "WakeLeap: Mission Alarm Clock";
/** App Store listing title */
export const APP_STORE_LISTING_NAME = "WakeLeap Alarm Clock Missions";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.alrighttech.wayk";
export const APP_STORE_URL =
  "https://apps.apple.com/us/app/wakeleap-alarm-clock-missions/id6817215800";
export const SUPPORT_EMAIL = "support@alrighttech.com";
export const SITE_LOGO_URL = `${SITE_URL}/logo.png`;
export const MIN_ANDROID = "Android 8.0+";
export const MIN_IOS = "iOS 15+";
export const KEYWORDS = [
  "mission alarm",
  "alarm clock",
  "wake up",
  "morning routine",
  "alarm app",
  "wakeup app",
  "heavy sleeper",
  "alarm snooze",
  "morning alarm",
  "no snooze",
  "morning habits",
  "motivational alarm",
  "morning schedule",
  "healthy morning",
  "daily routine",
  "alarm clock app",
  "WakeLeap",
  "Dialed Labs",
];

/** WakeLeap Premium, US store prices. Other countries are priced locally by the stores. */
export const PREMIUM = {
  monthly: "$3.99",
  yearly: "$19.99",
  yearlyPerMonth: "$1.67",
  yearlySaving: "58%",
  trialDays: 3,
} as const;
