// SaMiRa Minimal Service Worker (PWA Kurulum Desteği)
// API isteklerini ve güncel HTML/JS dosyalarını önbelleğe kitlemez (network-first).
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request));
});
