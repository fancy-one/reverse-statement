// Service Worker for 反转记账
const CACHE = 'reverse-ledger-v1';
const FILES = [
  './index.html',
  './manifest.json',
  './coin.wav',
  './coins_many.wav',
  './chaching.wav'
];

// Install — cache all files for offline use
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES).catch(() => {}))
  );
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch — serve from cache, fallback to network
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() => new Response('离线模式')))
  );
});
