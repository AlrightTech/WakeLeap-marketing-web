import { cacheLife, cacheTag } from "next/cache";
import type { Post } from "./blog";

/**
 * Posts published for this site in the central CMS (see the CMS docs/site-integration).
 * Every failure is soft: no CMS_API_URL, a timeout, an error or a non-200 means no CMS posts.
 */

type CmsPost = {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  clusterSlug: string | null;
  keyword: string | null;
  publishedAt: string;
  updatedAt: string;
  bodyMarkdown: string;
  faq: { question: string; answer: string }[];
};

export const CMS_BLOG_TAG = "cms-blog";

function toPost(p: CmsPost): Post {
  const datePublished = p.publishedAt.slice(0, 10);
  return {
    slug: p.slug,
    title: p.title,
    description: p.metaDescription || p.excerpt,
    datePublished,
    dateModified: p.updatedAt ? p.updatedAt.slice(0, 10) : datePublished,
    author: "WakeLeap Editorial Team",
    content: p.bodyMarkdown,
    faqs: (p.faq ?? []).map((f) => ({ q: f.question, a: f.answer })),
  };
}

function isCmsPost(v: unknown): v is CmsPost {
  const p = v as CmsPost;
  return (
    !!p &&
    typeof p.slug === "string" &&
    typeof p.title === "string" &&
    typeof p.publishedAt === "string" &&
    typeof p.bodyMarkdown === "string"
  );
}

/** All published CMS posts for this site, newest first, mapped to the site's Post type. */
export async function getCmsPosts(): Promise<Post[]> {
  "use cache";
  cacheTag(CMS_BLOG_TAG);

  const base = process.env.CMS_API_URL?.replace(/\/+$/, "");
  const site = process.env.CMS_SITE;
  if (!base || !site) {
    cacheLife("hours");
    return [];
  }

  try {
    const res = await fetch(`${base}/api/public/blog/${encodeURIComponent(site)}/posts?full=1`, {
      headers: { Authorization: `Bearer ${process.env.CMS_API_KEY ?? ""}` },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`CMS responded ${res.status}`);
    const data = (await res.json()) as { posts?: unknown };
    const list = Array.isArray(data.posts) ? data.posts.filter(isCmsPost) : [];
    cacheLife("hours");
    return list.map(toPost);
  } catch (err) {
    console.warn("[cms-blog] using static posts only:", err instanceof Error ? err.message : err);
    // Retry sooner than a successful fetch would.
    cacheLife("minutes");
    return [];
  }
}
