const CACHE_NAME = 'panchtattva-v1.3.94';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './js/astronomy-engine.js',
  './js/i18n.js',
  './js/money.js',
  './locales/en.json',
  './locales/te.json',
  './locales/hi.json',
  './js/astronomy.js',
  './js/temples-geo.js',
  './data/temples.json',
  './data/festivals.json',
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

self.addEventListener('push', (event) => {
  let payload = {
    title: 'PanchTattva Reminder',
    body: 'You have an upcoming Panchangam / event reminder.',
    tab: 'events',
    url: './?tab=events#events'
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      const notif = parsed.notification || parsed;
      const resolvedTab = (parsed.data && parsed.data.tab) || parsed.tab || payload.tab;
      const rawUrl = (parsed.data && parsed.data.url) || (parsed.fcmOptions && parsed.fcmOptions.link) || parsed.url;
      const resolvedUrl =
        rawUrl && rawUrl !== './'
          ? rawUrl
          : `./?tab=${encodeURIComponent(resolvedTab)}#${encodeURIComponent(resolvedTab)}`;

      payload = {
        title: notif.title || payload.title,
        body: notif.body || payload.body,
        tab: resolvedTab,
        url: resolvedUrl
      };
    } catch (e) {
      payload.body = event.data.text() || payload.body;
    }
  }

  const iconUrl = new URL('./icon.svg', self.registration.scope).href;

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: iconUrl,
      badge: iconUrl,
      tag: payload.tab === 'panchangam' ? 'panchtattva-broadcast' : 'panchtattva-event-reminder',
      renotify: true,
      actions: [{ action: 'open_panchangam', title: 'Open Panchangam' }],
      data: { tab: payload.tab, url: payload.url }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const action = event.action || '';
  const data = event.notification.data || {};
  const targetTab =
    action === 'open_festivals'
      ? 'festivals'
      : action === 'open_panchangam'
        ? 'panchangam'
        : action === 'open_events'
          ? 'events'
          : data.tab || 'events';

  const targetUrl = new URL(
    data.url || `./?tab=${encodeURIComponent(targetTab)}#${encodeURIComponent(targetTab)}`,
    self.registration.scope
  ).href;

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          await client.focus();
          client.postMessage({ type: 'OPEN_TAB', tab: targetTab });
          client.postMessage({ type: 'PT_OPEN_TAB', tab: targetTab });
          return;
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
