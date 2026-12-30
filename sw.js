const CACHE_NAME = 'panchtattva-v1.3.117';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './js/features.js',
  './js/grantham.js',
  './js/astronomy-engine.js',
  './js/i18n.js',
  './js/money.js',
  './js/icons.js',
  './assets/icons/bank.svg',
  './assets/icons/bell.svg',
  './assets/icons/bike.svg',
  './assets/icons/block.svg',
  './assets/icons/book.svg',
  './assets/icons/bus.svg',
  './assets/icons/cake.svg',
  './assets/icons/calendar.svg',
  './assets/icons/car.svg',
  './assets/icons/card.svg',
  './assets/icons/cash.svg',
  './assets/icons/celebrate.svg',
  './assets/icons/chart.svg',
  './assets/icons/check.svg',
  './assets/icons/clock.svg',
  './assets/icons/cloud.svg',
  './assets/icons/crystal.svg',
  './assets/icons/deity-ayyappa.svg',
  './assets/icons/deity-dattatreya.svg',
  './assets/icons/deity-durga.svg',
  './assets/icons/deity-ganesha.svg',
  './assets/icons/deity-gramadevata.svg',
  './assets/icons/deity-hanuman.svg',
  './assets/icons/deity-krishna.svg',
  './assets/icons/deity-lakshmi.svg',
  './assets/icons/deity-rivers-tulasi.svg',
  './assets/icons/deity-saibaba.svg',
  './assets/icons/deity-narasimha.svg',
  './assets/icons/deity-rama.svg',
  './assets/icons/deity-saraswati.svg',
  './assets/icons/deity-shiva.svg',
  './assets/icons/deity-subrahmanya.svg',
  './assets/icons/deity-surya.svg',
  './assets/icons/deity-vishnu.svg',
  './assets/icons/diya.svg',
  './assets/icons/edit.svg',
  './assets/icons/export.svg',
  './assets/icons/fire.svg',
  './assets/icons/fog.svg',
  './assets/icons/fuel.svg',
  './assets/icons/fullmoon.svg',
  './assets/icons/globe.svg',
  './assets/icons/handshake.svg',
  './assets/icons/home.svg',
  './assets/icons/info.svg',
  './assets/icons/logout.svg',
  './assets/icons/mala.svg',
  './assets/icons/megaphone.svg',
  './assets/icons/moon.svg',
  './assets/icons/namaste.svg',
  './assets/icons/newmoon.svg',
  './assets/icons/partly-cloudy.svg',
  './assets/icons/pin.svg',
  './assets/icons/rain.svg',
  './assets/icons/ring.svg',
  './assets/icons/rocket.svg',
  './assets/icons/satellite.svg',
  './assets/icons/scale.svg',
  './assets/icons/scooter.svg',
  './assets/icons/settings.svg',
  './assets/icons/shield.svg',
  './assets/icons/sparkles.svg',
  './assets/icons/storm.svg',
  './assets/icons/sun.svg',
  './assets/icons/sunrise.svg',
  './assets/icons/sunset.svg',
  './assets/icons/temple.svg',
  './assets/icons/thermometer.svg',
  './assets/icons/ticket.svg',
  './assets/icons/tools.svg',
  './assets/icons/train.svg',
  './assets/icons/trend.svg',
  './assets/icons/users.svg',
  './assets/icons/warning.svg',
  './assets/icons/zap.svg',
  './locales/en.json',
  './locales/te.json',
  './locales/hi.json',
  './js/astronomy.js',
  './js/temples-geo.js',
  './data/temples.json',
  './data/festivals.json',
  './data/grantham/venkateswara.json',
  './data/grantham/hanuman.json',
  './data/grantham/shiva.json',
  './data/grantham/ganesha.json',
  './data/grantham/rama.json',
  './data/grantham/krishna.json',
  './data/grantham/narasimha.json',
  './data/grantham/kanaka_durga_lalitha.json',
  './data/grantham/mahalakshmi_padmavathi.json',
  './data/grantham/saraswati.json',
  './data/grantham/subramanya.json',
  './data/grantham/ayyappa.json',
  './data/grantham/navagrahas.json',
  './data/grantham/raghavendra_datta.json',
  './data/grantham/sai_baba.json',
  './data/grantham/grama_devatas.json',
  './data/grantham/sacred_rivers_tulasi.json',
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
