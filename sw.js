const CACHE_NAME = 'panchtattva-v1.3.7';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/panchangam-engine.js',
  './js/temples-transit.js',
  './js/app.js',
  './js/astronomy.js',
  './js/temples-geo.js',
  './data/temples.json',
  './data/festivals.json',
  './data/deity-mantras-library.json',
  './data/india-divisions.json',
  './data/corridor-buses.json',
  './data/corridor-trains.json',
  './manifest.json',
  './icon.svg',
  './bg-panchtattva.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const action = event.action || '';
  const targetTab = action === 'open_festivals'
    ? 'festivals'
    : action === 'open_panchangam'
      ? 'panchangam'
      : (event.notification.data && event.notification.data.tab) || 'panchangam';

  const targetUrl = new URL(`index.html?tab=${encodeURIComponent(targetTab)}#${encodeURIComponent(targetTab)}`, self.registration.scope).href;

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          await client.focus();
          client.postMessage({ type: 'OPEN_TAB', tab: targetTab });
          return;
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
