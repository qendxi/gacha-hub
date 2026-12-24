/* Gacha Hub service worker — network-first с офлайн-фолбэком в кэш */
const CACHE = 'gacha-hub-v20';
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      try {
        const res = await fetch(r);
        if (res && res.status === 200) c.put(r, res.clone());
        return res;
      } catch (err) {
        const hit = await c.match(r, { ignoreSearch: true });
        if (hit) return hit;
        if (r.mode === 'navigate') {
          const home = await c.match('./');
          if (home) return home;
        }
        throw err;
      }
    })
  );
});
