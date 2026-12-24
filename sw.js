/* Gacha Hub service worker — многофайловая сборка.
   Стратегии:
   - навигации (сама страница) — network-first, офлайн → кэш;
   - картинки — cache-first (имена файлов содержат хэш контента, они не меняются);
   - css/js/manifest — stale-while-revalidate: показ из кэша сразу, обновление в фоне. */
const CACHE = 'gacha-hub-v22';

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

  e.respondWith((async () => {
    const c = await caches.open(CACHE);

    // Страница: сеть первична, из кэша — только без интернета.
    if (r.mode === 'navigate') {
      try {
        const res = await fetch(r);
        if (res && res.status === 200) c.put(r, res.clone());
        return res;
      } catch (err) {
        const hit = await c.match(r, { ignoreSearch: true }) || await c.match('./');
        if (hit) return hit;
        throw err;
      }
    }

    // Картинки: кэш первичен (файлы с хэшем в имени неизменяемы).
    if (r.destination === 'image') {
      const hit = await c.match(r, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(r);
      if (res && res.status === 200) c.put(r, res.clone());
      return res;
    }

    // css/js/manifest: сразу из кэша, параллельно — обновление.
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => {
      if (res && res.status === 200) c.put(r, res.clone());
      return res;
    }).catch(() => null);
    if (hit) { net.catch(() => {}); return hit; }
    const res = await net;
    if (res) return res;
    throw new Error('offline');
  })());
});
