// Service worker: versioned offline cache for the site shell.
// Bump CACHE_VERSION whenever any precached file changes.
const CACHE_VERSION = 'egypt-pharaohs-v4';
const PRECACHE = [
  './',
  'index.html',
  'tailwind.css?v=4',
  'adventure.css?v=7',
  'adventure.js?v=8',
  'pharaoh-depth.js?v=3',
  'pharaoh-extras.js?v=2',
  'pharaoh-b3.js?v=2',
  'manifest.webmanifest',
  'assets/nile-region.json',
  'assets/nile-geo.json',
  'assets/noto-egyptian-subset.woff2',
  'assets/favicon-48.png',
  'assets/apple-touch-icon-180.png',
  'assets/logo-128.webp',
  'assets/desert-terrain.webp',
  'assets/desert-cinematic.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('egypt-pharaohs-') && key !== CACHE_VERSION).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Wikimedia photos and external links go straight to the network

  if (request.mode === 'navigate') {
    // Network first so a new deployment shows up immediately; cached page when offline
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then(cache => cache.put('index.html', copy));
          return response;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  // Cache first for static files; store same-origin images on first use
  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE_VERSION).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
