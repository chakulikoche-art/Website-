// Basic service worker: cache static assets and use network-first for navigation.
const CACHE = 'site-cache-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/styles.css',
  '/manifest.json',
  '/favicon.ico'
];

// Install
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activate
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

// Fetch
self.addEventListener('fetch', event => {
  const request = event.request;
  // navigation requests: try network first, fallback to cache
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => caches.match('/index.html'))
    );
    return;
  }

  // other requests: cache first
  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(r => {
      return caches.open(CACHE).then(cache => {
        // cache fetched copy (avoid opaque requests risk in production)
        try { cache.put(request, r.clone()); } catch (e) {}
        return r;
      });
    }))
  );
});
