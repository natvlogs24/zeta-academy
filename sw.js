const prefix = 'zeta-academy-standalone-' + new URL(self.registration.scope).pathname;
const cacheName = prefix + '-1';
const home = new URL('./', self.registration.scope).href;
self.addEventListener('install', event => event.waitUntil(caches.open(cacheName).then(cache => cache.add(home)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(event.request).then(async response => {
    if (response.ok) await (await caches.open(cacheName)).put(home, response.clone());
    return response;
  }).catch(async () => (await caches.open(cacheName)).match(home)));
});
