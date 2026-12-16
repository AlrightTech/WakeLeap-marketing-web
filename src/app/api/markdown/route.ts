import { getAllPosts, getPostWithCms } from "@/lib/blog";
import { features, getFeature } from "@/lib/features";
import { comparisons, getComparison } from "@/lib/compare";
import {
  blogIndexToMarkdown,
  blogPostToMarkdown,
  homeToMarkdown,
  featuresIndexToMarkdown,
  featureToMarkdown,
  compareIndexToMarkdown,
  comparisonToMarkdown,
} from "@/lib/markdown";

/**
 * Markdown versions of public pages for AI agents. src/proxy.ts rewrites requests with
 * `Accept: text/markdown` here and passes the original pathname in `x-markdown-path`.
 */

function notFound(): Response {
  return new Response("Not found\n", {
    status: 404,
    headers: { "Content-Type": "text/plain; charset=utf-8", Vary: "Accept" },
  });
}

async function render(path: string): Promise<string | null> {
  if (path === "/") return homeToMarkdown(features);
  if (path === "/blog") return blogIndexToMarkdown(await getAllPosts());
  if (path === "/features") return featuresIndexToMarkdown(features);
  if (path === "/compare") return compareIndexToMarkdown(comparisons);

  const m = path.match(/^\/(blog|features|compare)\/([^/]+)$/);
  if (!m) return null;
  const slug = decodeURIComponent(m[2]);
  if (m[1] === "blog") {
    const post = await getPostWithCms(slug);
    return post ? blogPostToMarkdown(post) : null;
  }
  if (m[1] === "features") {
    const f = getFeature(slug);
    return f ? featureToMarkdown(f) : null;
  }
  const c = getComparison(slug);
  return c ? comparisonToMarkdown(c) : null;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  let path = request.headers.get("x-markdown-path") || url.searchParams.get("path") || "/";
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, "") || "/";

  let md: string | null;
  try {
    md = await render(path);
  } catch {
    md = null;
  }
  if (md === null) return notFound();

  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
      "x-markdown-tokens": String(Math.ceil(md.length / 4)),
    },
  });
}
