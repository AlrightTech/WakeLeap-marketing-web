import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";

function secretMatches(given: string | null, expected: string): boolean {
  if (!given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Called by the CMS when a blog post is published or edited. */
export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_SECRET;
  if (!expected || !secretMatches(request.headers.get("x-revalidate-secret"), expected)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { tags?: unknown; paths?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    // Empty or invalid body: still revalidate the blog tag.
  }

  const tags = Array.isArray(body.tags)
    ? body.tags.filter((t): t is string => typeof t === "string" && t.length > 0)
    : [];
  const paths = Array.isArray(body.paths)
    ? body.paths.filter((p): p is string => typeof p === "string" && p.startsWith("/"))
    : [];

  for (const tag of tags.length ? tags : ["cms-blog"]) revalidateTag(tag, "max");
  for (const path of paths) revalidatePath(path);

  return Response.json({ revalidated: true });
}
