const CACHE_NAME = "tesla-delivery-assistant-v12";
const ASSETS = ["./", "./index.html", "./styles.css?v=12", "./app.js?v=12",
  "./juniper.js?v=12", "./fleet.js?v=12", "./quick-check.js?v=12", "./photo-store.js?v=12", "./manifest.webmanifest?v=12"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith("tesla-delivery-assistant-") && key !== CACHE_NAME)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match("./index.html")));
    return;
  }
  if (/\/assets\/[^/]+\.glb$/.test(new URL(request.url).pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) {
        try { await cache.put(request,response.clone()); } catch { /* still usable online */ }
      }
      return response;
    })());
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
