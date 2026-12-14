// Bei Änderungen am Offline-Inhalt die Versionsnummer erhöhen.
const CACHE = 'jd-portfolio-html-v3';
const ASSETS = ['/', '/index.html', '/style.css', '/jd-design-tokens.css', '/assets/images/profile-BnW.jpg', '/script.js', '/manifest.webmanifest', '/assets/icons/jd-180.png', '/assets/icons/jd-192.png', '/assets/icons/jd-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('jd-portfolio-html-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || url.search || !ASSETS.includes(url.pathname)) return;
  // Network-first: online stets aktuelle Inhalte; nur erlaubte Pfade offline.
  event.respondWith(fetch(event.request).then(async response => {
    if (response.ok && response.type === 'basic') { const cache = await caches.open(CACHE); await cache.put(event.request, response.clone()); }
    return response;
  }).catch(async () => (await caches.match(event.request, {cacheName: CACHE})) || Response.error()));
});
