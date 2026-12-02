/* The production build injects the version and the exact, hashed asset paths. */
const name = 'zeta-academy-' + self.registration.scope.replace(self.location.origin, '') + '-954ef3ed5e8b'
const files = ["./","./index-CbyfHD2c.css","./index-Dpf7RTN5.js","./index.html"]
const scope = new URL(self.registration.scope)
self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll(files)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('zeta-academy-' + scope.pathname + '-') && key !== name).map(key => caches.delete(key)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.open(name).then(cache => cache.match('./'))))
  } else {
    event.respondWith(caches.open(name).then(cache => cache.match(event.request)).then(hit => hit || fetch(event.request)))
  }
})
