const CACHE_NAME = 'shotflow-v1';
const STATIC_ASSETS = ['/', '/index.html'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(STATIC_ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).catch(() => caches.match('/index.html'))); return; }
  if (e.request.url.includes('/assets/')) { e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).then(r => { caches.open(CACHE_NAME).then(cache => cache.put(e.request, r.clone())); return r; }))); return; }
  if (e.request.url.includes('api.anthropic.com')) { e.respondWith(fetch(e.request)); return; }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});