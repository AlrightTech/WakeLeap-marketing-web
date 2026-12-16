import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Serve markdown to AI agents that send `Accept: text/markdown`; browsers get HTML as before. */
export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";
  if (!accept.includes("text/markdown")) return NextResponse.next();

  const url = request.nextUrl.clone();
  const originalPath = url.pathname;
  url.pathname = "/api/markdown";
  url.search = "";

  const headers = new Headers(request.headers);
  headers.set("x-markdown-path", originalPath);

  const res = NextResponse.rewrite(url, { request: { headers } });
  res.headers.set("Vary", "Accept");
  return res;
}

// Must match the paths handled by src/app/api/markdown/route.ts.
export const config = {
  matcher: ["/", "/blog", "/blog/:slug*", "/features", "/features/:slug*", "/compare", "/compare/:slug*"],
};
