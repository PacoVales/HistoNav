const CACHE_NAME = "fog-gps-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Deja pasar la red con normalidad (ideal para tiles del mapa y GPS)
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});
