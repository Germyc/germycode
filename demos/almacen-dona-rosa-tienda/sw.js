const CACHE_NAME = 'dona-rosa-tienda-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './estilos.css?v=1.0.0',
  './app.js?v=1.0.0',
  './assets/hero-almacen.webp',
  './assets/yerba-mate.webp',
  './assets/fideos-salsa.webp',
  './assets/harinas-reposteria.webp',
  './assets/leche-lacteos.webp',
  './assets/frutas-verduras.webp',
  './assets/cortes-frescos.webp',
  './assets/gaseosa-agua.webp',
  './assets/galletitas-dulce.webp',
  './assets/frutos-secos.webp',
  './assets/productos-limpieza.webp'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        PRECACHE_URLS.map((url) =>
          fetch(url, { cache: 'reload' })
            .then((res) => (res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
