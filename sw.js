const CACHE_NAME = 'xcargo-track-v3';

const APP_SHELL = [
  './',
  './index.html',
  './2.html',
  './datos.json',
  './manifest.webmanifest',
  './manifest-index.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );

  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  // Los datos de rastreo siempre se solicitan primero a Internet.
  if (url.pathname.endsWith('/datos.json')) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' })
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // No guardar ni servir desde caché la página Priceboard
  if (url.pathname.startsWith('/ax/C1/')) {
    return;
  }

  // Para documentos HTML, intentar primero la red
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();

          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, copy);
          });

          return response;
        })
        .catch(() => caches.match(event.request))
    );

    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});

// Preparado para notificaciones Web Push cuando exista un emisor Push/VAPID.
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_) {}
  const title = data.title || 'X-Cargo: nuevo movimiento';
  const options = {
    body: data.body || 'Se detectó una actualización en una guía de rastreo.',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: data.tag || 'xcargo-tracking-update',
    data: { url: data.url || './2.html' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    // Resolver rutas relativas contra el ámbito real del SW (/ax/), no contra
    // la raíz del dominio, para evitar abrir anx-co.github.io/index.html.
    const target = new URL(event.notification.data?.url || './2.html', self.registration.scope).href;
    for (const client of list) {
      if ('focus' in client) { client.navigate(target); return client.focus(); }
    }
    return clients.openWindow(target);
  }));
});
