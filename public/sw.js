// Cache only public menu HTML, catalog and hashed static files. A cached
// response is a fallback for browsing, never an authority for submission.
const cacheName = "bnc-menu-v1";
self.addEventListener("activate", event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith("bnc-menu-") && k !== cacheName).map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || request.method !== "GET" || url.search ||
      request.headers.has("rsc") || request.headers.has("authorization")) return;
  const page = request.mode === "navigate" && /^\/(en|ur)(\/menu)?$/.test(url.pathname);
  const asset = url.pathname.startsWith("/_next/static/") || /^\/menu\/[a-z0-9-]+\.webp$/.test(url.pathname) ||
    /^\/fonts\/NotoSansArabic-(Regular|Bold)\.woff2$/.test(url.pathname);
  if (!page && !asset && url.pathname !== "/api/menu") return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    try {
      const result = await fetch(request);
      if (result.ok && !result.redirected && !/private|no-store/.test(result.headers.get("cache-control") || "")) {
        await cache.put(request, result.clone()).catch(() => undefined);
      }
      return result;
    } catch {
      return (await cache.match(request)) || Response.error();
    }
  })());
});
