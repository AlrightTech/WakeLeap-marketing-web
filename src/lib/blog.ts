export type Post = {
  slug: string;
  title: string;
  description: string;
  /** Derived in normalizePost: <title> text, kept within ~48 chars. */
  seoTitle?: string;
  /** Derived in normalizePost: meta description, kept within 155 chars. */
  seoDescription?: string;
  datePublished: string;
  dateModified: string;
  author: string;
  content: string | string[];
  faqs: { q: string; a: string }[];
};

import { missionPosts } from "./blog-cluster-mission";
import { snoozePosts } from "./blog-cluster-snooze";
import { routinePosts } from "./blog-cluster-routine";
import { appsPosts } from "./blog-cluster-apps";
import { troublePosts } from "./blog-cluster-trouble";
import { noSnoozePosts } from "./blog-cluster-nosnooze";
import { vibratePosts } from "./blog-cluster-vibrate";
import { mathPosts } from "./blog-cluster-math";
import { circadianPosts } from "./blog-cluster-circadian";
import { adhdPosts } from "./blog-cluster-adhd";
import { smartPosts } from "./blog-cluster-smart";
import { miraclePosts } from "./blog-cluster-miracle";
import { teenPosts } from "./blog-cluster-teen";
import { stretchPosts } from "./blog-cluster-stretch";
import { prayerPosts } from "./blog-cluster-prayer";
import { sunrisePosts } from "./blog-cluster-sunrise";
import { loudPosts } from "./blog-cluster-loud";
import { bestPosts } from "./blog-cluster-best";
import { travelPosts } from "./blog-cluster-travel";
import { studentPosts } from "./blog-cluster-student";
import { onlinePosts } from "./blog-cluster-online";
import { multipleAlarmsPosts } from "./blog-cluster-multiple-alarms";
import { nightShiftAlarmPosts } from "./blog-cluster-alarm-for-night-shift";
import { focusTimerAlarmPosts } from "./blog-cluster-focus-timer-alarm";
import { backupAlarmStrategyPosts } from "./blog-cluster-backup-alarm-strategy";
import { gentleWakeAlarmsPosts } from "./blog-cluster-gentle-wake-alarms";
import { heavySleeperVibrationPosts } from "./blog-cluster-heavy-sleeper-vibration";
import { weekendAlarmHabitsPosts } from "./blog-cluster-weekend-alarm-habits";
import { travelTimezoneAlarmPosts } from "./blog-cluster-travel-timezone-alarms";
import { alarmSoundPsychologyPosts } from "./blog-cluster-alarm-sound-psychology";

const rawPosts: Post[] = [
  ...missionPosts,
  ...snoozePosts,
  ...routinePosts,
  ...appsPosts,
  ...troublePosts,
  ...noSnoozePosts,
  ...vibratePosts,
  ...mathPosts,
  ...circadianPosts,
  ...adhdPosts,
  ...smartPosts,
  ...miraclePosts,
  ...teenPosts,
  ...stretchPosts,
  ...prayerPosts,
  ...sunrisePosts,
  ...loudPosts,
  ...bestPosts,
  ...travelPosts,
  ...studentPosts,
  ...onlinePosts,
  ...multipleAlarmsPosts,
  ...nightShiftAlarmPosts,
  ...focusTimerAlarmPosts,
  ...backupAlarmStrategyPosts,
  ...gentleWakeAlarmsPosts,
  ...heavySleeperVibrationPosts,
  ...weekendAlarmHabitsPosts,
  ...travelTimezoneAlarmPosts,
  ...alarmSoundPsychologyPosts,
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

const SEO_TITLE_MAX = 48;
const SEO_DESC_MAX = 155;

/** Shorten a title for <title> tags. The on-page H1 keeps the full title. */
export function toSeoTitle(title: string): string {
  if (title.length <= SEO_TITLE_MAX) return title;
  const prefix = title.split(/[:—–]/)[0].trim();
  if (prefix.length >= 25 && prefix.length <= SEO_TITLE_MAX) return prefix;
  let out = "";
  for (const word of title.split(/\s+/)) {
    const next = out ? `${out} ${word}` : word;
    if (next.length > SEO_TITLE_MAX) break;
    out = next;
  }
  return out;
}

/** Cut a description at the last sentence end that fits, else the last word. */
export function toSeoDescription(desc: string): string {
  const d = desc.trim();
  if (d.length <= SEO_DESC_MAX) return d;
  const window = d.slice(0, SEO_DESC_MAX + 1);
  const sentence = Math.max(window.lastIndexOf(". "), window.lastIndexOf("! "), window.lastIndexOf("? "));
  if (sentence >= 80) return window.slice(0, sentence + 1).trim();
  const cut = d.slice(0, SEO_DESC_MAX - 1).lastIndexOf(" ");
  return d.slice(0, cut).replace(/[,;:\-–—]+$/, "").trim() + ".";
}

function normalizePost(p: Post): Post {
  return {
    ...p,
    seoTitle: toSeoTitle(p.title),
    seoDescription: toSeoDescription(p.description),
  };
}

export const posts: Post[] = rawPosts.map(normalizePost);
