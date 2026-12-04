/**
 * Audit every blog post's title and meta description.
 *
 * Usage: tsx scripts/audit-meta.ts [--strict]
 *   Default: prints the source values that get shortened or need attention.
 *     Shortening is automatic (lib/blog.ts), so these are warnings only.
 *   --strict: also checks the normalized values that are actually rendered
 *     and exits 1 if any post would still break the limits.
 */
import { posts } from "../src/lib/blog";

const STRICT = process.argv.includes("--strict");
const SEO_TITLE_MAX = 48; // + " — WakeLeap" stays under ~60
const DESC_MIN = 120;
const DESC_MAX = 155;

let warnings = 0;
let failures = 0;
const titles = new Map<string, string>();

for (const p of posts) {
  const src: string[] = [];
  if (p.title.length > SEO_TITLE_MAX) src.push(`title ${p.title.length} chars → auto-shortened`);
  if (p.description.trim().length > DESC_MAX) src.push(`description ${p.description.trim().length} chars → auto-trimmed`);
  if (p.description.trim().length < DESC_MIN) src.push(`description ${p.description.trim().length} chars (below ${DESC_MIN})`);
  if (!/WakeLeap/i.test(p.description)) src.push("description does not mention WakeLeap");
  if (src.length) {
    warnings++;
    console.log(`• ${p.slug}\n    ${src.join("\n    ")}`);
  }

  const key = (p.seoTitle ?? p.title).toLowerCase();
  const prev = titles.get(key);
  if (prev) {
    failures++;
    console.log(`✗ duplicate SEO title on ${p.slug} and ${prev}`);
  }
  titles.set(key, p.slug);

  const rendered = [p.seoTitle ?? p.title, p.seoDescription ?? p.description];
  if ((rendered[0] + " — WakeLeap").length > 60) failures++, console.log(`✗ ${p.slug}: rendered title too long`);
  if ((rendered[1]).length > DESC_MAX) failures++, console.log(`✗ ${p.slug}: rendered description too long`);
}

console.log(`\n${posts.length} posts checked. ${warnings} source warnings, ${failures} rendered failures.`);
process.exit(STRICT && failures ? 1 : 0);
