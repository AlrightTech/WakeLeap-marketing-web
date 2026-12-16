import { getAllPosts } from "@/lib/blog";
import { features } from "@/lib/features";
import { comparisons } from "@/lib/compare";
import { SITE_URL } from "@/lib/site";

/** Free public search over blog posts (static + CMS), features and comparisons. */

type Doc = {
  title: string;
  type: "blog" | "feature" | "comparison";
  description: string;
  url: string;
  date: string | null;
  category: string;
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function score(doc: Doc, query: string, terms: string[]): number {
  const title = doc.title.toLowerCase();
  const desc = doc.description.toLowerCase();
  const cat = doc.category.toLowerCase();
  let s = title.includes(query) ? 5 : 0;
  for (const t of terms) {
    if (title.includes(t)) s += 3;
    if (desc.includes(t)) s += 2;
    if (cat.includes(t)) s += 1;
  }
  return s;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = (params.get("q") ?? "").trim().toLowerCase();
  if (!query) {
    return Response.json({ error: "Missing q" }, { status: 400, headers: CORS_HEADERS });
  }
  const rawLimit = Number.parseInt(params.get("limit") ?? "", 10);
  const limit = Number.isNaN(rawLimit) ? 10 : Math.min(25, Math.max(1, rawLimit));
  const terms = query.split(/\s+/).filter(Boolean);

  const posts = await getAllPosts();
  const docs: Doc[] = [
    ...posts.map((p) => ({
      title: p.title,
      type: "blog" as const,
      description: p.description,
      url: `${SITE_URL}/blog/${p.slug}`,
      date: p.datePublished || null,
      category: "blog",
    })),
    ...features.map((f) => ({
      title: f.title,
      type: "feature" as const,
      description: f.description,
      url: `${SITE_URL}/features/${f.slug}`,
      date: null,
      category: `feature ${f.h1}`,
    })),
    ...comparisons.map((c) => ({
      title: c.title,
      type: "comparison" as const,
      description: c.description,
      url: `${SITE_URL}/compare/${c.slug}`,
      date: null,
      category: `comparison ${c.h1}`,
    })),
  ];

  const results = docs
    .map((d) => ({ d, s: score(d, query, terms) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || (b.d.date ?? "").localeCompare(a.d.date ?? ""))
    .slice(0, limit)
    .map(({ d }) => ({ title: d.title, type: d.type, description: d.description, url: d.url, date: d.date }));

  return Response.json(
    { query, count: results.length, results },
    {
      headers: {
        ...CORS_HEADERS,
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=86400",
      },
    },
  );
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
