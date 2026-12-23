import type { Post } from "@/lib/blog";
import type { Feature } from "@/lib/features";
import type { Comparison } from "@/lib/compare";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  SITE_URL,
  DEVELOPER,
  PLAY_STORE_LISTING_NAME,
  APP_STORE_LISTING_NAME,
  PLAY_STORE_URL,
  APP_STORE_URL,
  MIN_ANDROID,
  MIN_IOS,
  PREMIUM,
} from "@/lib/site";
import { challenges } from "@/lib/challenges";

/** Rewrite root-relative markdown links and images (`](/path`) to absolute URLs on the site. */
export function absolutizeLinks(md: string): string {
  return md.replace(/\]\(\//g, `](${SITE_URL}/`);
}

function faqSection(faqs: { q: string; a: string }[] | undefined): string {
  if (!faqs?.length) return "";
  const items = faqs.map((f) => `### ${f.q}\n\n${absolutizeLinks(f.a)}`).join("\n\n");
  return `\n\n## FAQ\n\n${items}`;
}

function escapeCell(s: string): string {
  return s.replace(/\|/g, "\\|").replace(/\n/g, " ");
}

/** One blog post (static or CMS). Static post content is already markdown (string or string[]). */
export function blogPostToMarkdown(post: Post): string {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const body = Array.isArray(post.content) ? post.content.join("\n\n") : post.content;
  return (
    `# ${post.title}\n\n` +
    `> ${post.description}\n\n` +
    `Published: ${post.datePublished} · Updated: ${post.dateModified} · URL: ${url}\n\n` +
    absolutizeLinks(body.trim()) +
    faqSection(post.faqs) +
    "\n"
  );
}

export function blogIndexToMarkdown(posts: Post[]): string {
  const lines = posts.map(
    (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}) (${p.datePublished}): ${p.description}`,
  );
  return `# ${SITE_NAME} Blog\n\nURL: ${SITE_URL}/blog\n\n${posts.length} posts, newest first.\n\n${lines.join("\n")}\n`;
}

export function homeToMarkdown(features: Feature[]): string {
  const missions = features.map((f) => `- [${f.title}](${SITE_URL}/features/${f.slug}) (${f.premium ? "Premium" : "free"}): ${f.description}`);
  return (
    `# ${SITE_NAME}: ${SITE_TAGLINE}\n\n` +
    `> ${SITE_DESCRIPTION}\n\n` +
    `URL: ${SITE_URL}/\n\n` +
    `## Key facts\n\n` +
    `- Developer: ${DEVELOPER}\n` +
    `- Android: ${MIN_ANDROID}. Google Play listing: ${PLAY_STORE_LISTING_NAME}\n` +
    `- iOS: ${MIN_IOS}. App Store listing: ${APP_STORE_LISTING_NAME}\n` +
    `- Price: free, no ads. Optional Premium in the US: ${PREMIUM.yearly}/year with a ${PREMIUM.trialDays}-day free trial, or ${PREMIUM.monthly}/month\n` +
    `- Privacy: no account; photos are checked on the phone and never uploaded\n\n` +
    `## Challenges\n\n${challenges.map((c) => `- ${c.name} (${c.premium ? "Premium" : "free"}): ${c.desc}`).join("\n")}\n\n` +
    `## Features\n\n${missions.join("\n")}\n\n` +
    `## Links\n\n` +
    `- Blog: ${SITE_URL}/blog\n` +
    `- Features: ${SITE_URL}/features\n` +
    `- Comparisons: ${SITE_URL}/compare\n` +
    `- Download: ${SITE_URL}/download\n` +
    `- Google Play: ${PLAY_STORE_URL}\n` +
    `- App Store: ${APP_STORE_URL}\n` +
    `- Search API: ${SITE_URL}/api/search?q=<terms>\n` +
    `- LLM guide: ${SITE_URL}/llms.txt\n`
  );
}

export function featuresIndexToMarkdown(features: Feature[]): string {
  const lines = features.map((f) => `- [${f.title}](${SITE_URL}/features/${f.slug}) (${f.premium ? "Premium" : "free"}): ${f.description}`);
  return `# ${SITE_NAME} Features\n\nURL: ${SITE_URL}/features\n\n${lines.join("\n")}\n`;
}

export function featureToMarkdown(f: Feature): string {
  return (
    `# ${f.h1}\n\n` +
    `> ${f.description}\n\n` +
    `URL: ${SITE_URL}/features/${f.slug}\n\n` +
    f.body.map(absolutizeLinks).join("\n\n") +
    (f.bullets.length ? `\n\n## Highlights\n\n${f.bullets.map((b) => `- ${b}`).join("\n")}` : "") +
    faqSection(f.faqs) +
    "\n"
  );
}

export function compareIndexToMarkdown(comparisons: Comparison[]): string {
  const lines = comparisons.map((c) => `- [${c.title}](${SITE_URL}/compare/${c.slug}): ${c.description}`);
  return `# ${SITE_NAME} Comparisons\n\nURL: ${SITE_URL}/compare\n\n${lines.join("\n")}\n`;
}

export function comparisonToMarkdown(c: Comparison): string {
  const [, other] = c.title.split(/\s+vs\.?\s+/i);
  const table =
    `| Feature | ${SITE_NAME} | ${escapeCell(other ?? "Other")} |\n|---|---|---|\n` +
    c.rows.map((r) => `| ${r.map(escapeCell).join(" | ")} |`).join("\n");
  return (
    `# ${c.h1}\n\n` +
    `> ${c.description}\n\n` +
    `URL: ${SITE_URL}/compare/${c.slug}\n\n` +
    c.intro.map(absolutizeLinks).join("\n\n") +
    `\n\n## Comparison\n\n${table}\n\n## Verdict\n\n${absolutizeLinks(c.verdict)}` +
    faqSection(c.faqs) +
    "\n"
  );
}
