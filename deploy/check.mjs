// Checks a running copy of the site: node --env-file=<env> check.mjs http://127.0.0.1:<port>
// Refreshes the CMS post list, then requires every blog post in the sitemap to be
// indexable. Loading each post also stores its page, so visitors get it from cache.
const base = process.argv[2];

async function waitUntilUp() {
  for (let i = 0; i < 40; i++) {
    try {
      if ((await fetch(base)).ok) return;
    } catch {
      // Not listening yet.
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("the site did not start within 20 seconds");
}

async function page(path) {
  const res = await fetch(base + path);
  if (res.status !== 200) throw new Error(`${path} returned ${res.status}`);
  return res.text();
}

try {
  await waitUntilUp();

  const refresh = await fetch(`${base}/api/revalidate`, {
    method: "POST",
    headers: { "x-revalidate-secret": process.env.REVALIDATE_SECRET ?? "" },
    body: JSON.stringify({ paths: ["/", "/blog", "/sitemap.xml"] }),
  });
  if (!refresh.ok) throw new Error(`refreshing the post list returned ${refresh.status}`);

  await page("/");
  await page("/blog");
  const sitemap = await page("/sitemap.xml");
  if (/localhost|127\.0\.0\.1/.test(sitemap)) throw new Error("the sitemap has local addresses");

  const posts = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+(\/blog\/[^<]+)<\/loc>/g)].map((m) => m[1]);
  if (posts.length === 0) throw new Error("the sitemap lists no blog posts");
  for (const path of posts) {
    const html = await page(path);
    if (/<meta name="robots" content="[^"]*noindex/.test(html)) throw new Error(`${path} has noindex`);
    if (!html.includes(`${path}"/>`)) throw new Error(`${path} has the wrong canonical link`);
  }
  console.log(`OK: ${posts.length} blog posts are live and indexable`);
} catch (err) {
  console.error(`Check failed: ${err.message}`);
  process.exit(1);
}
