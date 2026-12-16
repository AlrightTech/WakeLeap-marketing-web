export type Post = {
  slug: string;
  title: string;
  description: string;
  /** <title> text (without the brand). Set by hand to override; else derived in normalizePost. */
  seoTitle?: string;
  /** Meta description. Set by hand to override; else derived in normalizePost (≤158 chars). */
  seoDescription?: string;
  datePublished: string;
  dateModified: string;
  author: string;
  content: string | string[];
  faqs: { q: string; a: string }[];
};

import { getCmsPosts } from "./cms-blog";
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

// Google shows ~60 characters of a title; " — WakeLeap" is appended after this and may be cut.
const SEO_TITLE_MAX = 60;
const SEO_DESC_MAX = 158;
// Words a shortened title must never end on ("Hardware, Apps, and").
const DANGLING = /\s+(and|or|for|to|the|a|an|of|in|on|with|by|vs\.?|&|—|–|-)$/i;

/** Shorten a title for <title> tags without leaving a fragment. The on-page H1 keeps the full title. */
export function toSeoTitle(title: string): string {
  const t = title.trim();
  if (t.length <= SEO_TITLE_MAX) return t;
  // A complete leading clause ("Best Alarm Clock in 2026") beats a chopped long title.
  const prefix = t.split(/\s*[:—–|]\s*/)[0].trim();
  if (prefix.length >= 20 && prefix.length <= SEO_TITLE_MAX) return prefix;
  let out = "";
  for (const word of t.split(/\s+/)) {
    const next = out ? `${out} ${word}` : word;
    if (next.length > SEO_TITLE_MAX) break;
    out = next;
  }
  out = out.replace(/[,;:]+$/, "");
  while (DANGLING.test(out)) out = out.replace(DANGLING, "").replace(/[,;:]+$/, "");
  return out;
}

/** Keep whole sentences that fit; otherwise cut at a word and show an ellipsis, never a fake full stop. */
export function toSeoDescription(desc: string): string {
  const d = desc.trim();
  if (d.length <= SEO_DESC_MAX) return d;
  const window = d.slice(0, SEO_DESC_MAX + 1);
  const sentence = Math.max(window.lastIndexOf(". "), window.lastIndexOf("! "), window.lastIndexOf("? "));
  if (sentence >= 90) return window.slice(0, sentence + 1).trim();
  let out = d.slice(0, d.slice(0, SEO_DESC_MAX).lastIndexOf(" ")).replace(/[,;:\-–—]+$/, "");
  while (DANGLING.test(out)) out = out.replace(DANGLING, "").replace(/[,;:]+$/, "");
  return `${out}…`;
}

/** Hand-written overrides on a post (seoTitle/seoDescription) win over the derived ones. */
function normalizePost(p: Post): Post {
  return {
    ...p,
    seoTitle: p.seoTitle ?? toSeoTitle(p.title),
    seoDescription: p.seoDescription ?? toSeoDescription(p.description),
  };
}

export const posts: Post[] = rawPosts.map(normalizePost);

/** CMS posts whose slug is not already a static post (static wins), newest first. */
export async function getExtraCmsPosts(): Promise<Post[]> {
  const staticSlugs = new Set(posts.map((p) => p.slug));
  const cms = await getCmsPosts();
  return cms
    .filter((p) => !staticSlugs.has(p.slug))
    .map(normalizePost)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

/** Static posts plus CMS posts, newest first (stable, so static order holds within a date). */
export async function getAllPosts(): Promise<Post[]> {
  const extra = await getExtraCmsPosts();
  return [...posts, ...extra].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

/** Static post, else the CMS post with this slug. */
export async function getPostWithCms(slug: string): Promise<Post | undefined> {
  const local = getPost(slug);
  if (local) return local;
  const extra = await getExtraCmsPosts();
  return extra.find((p) => p.slug === slug);
}
