// sw.js (network-first to avoid stale cache / white screen)

const CACHE_NAME = "dt-trainer-v6";

// ここに cards.json を必ず入れる
const ASSETS = [
  "./",
  "./index.html",
  "./app.js",
  "./style.css",
  "./cards.json",
  "./data/cards2.json",
  "./data/cards3.json",
  "./data/cards4.json",
  "./appendix.html",
  "./manifest.webmanifest",
  "./icons/icon-192.svg",
  "./icons/icon-512.svg",
  "./icons/apple-touch-icon.svg",
  "./sw.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => (k === CACHE_NAME ? null : caches.delete(k))));
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;

  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // ✅ network-first
  event.respondWith(
    (async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE_NAME);
        cache.put(req, fresh.clone());
        return fresh;
      } catch (e) {
        const cached = await caches.match(req);
        if (cached) return cached;

        const fallback = await caches.match("./index.html");
        return fallback || Response.error();
      }
    })()
  );
});