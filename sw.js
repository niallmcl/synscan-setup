// Keeps a copy of the page on the device so it opens without a connection.
const CACHE = "synscan-setup-3";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add(new Request("./", { cache: "reload" }))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("synscan-setup-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  // Open the saved copy at once, and refresh it for next time when online.
  const fresh = fetch(e.request).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put("./", r.clone());
    return r;
  });
  e.respondWith(caches.match("./").then(hit => hit || fresh));
  e.waitUntil(fresh.catch(() => {}));
});
