/* Gacha Hub service worker — многофайловая сборка.
   Стратегии:
   - навигации (сама страница) — network-first, офлайн → кэш;
   - картинки — cache-first (имена файлов содержат хэш контента, они не меняются);
   - css/js/manifest — network-first, офлайн → кэш (иначе после деплоя новый HTML встречался
     со старым JS: роуты/кнопки не работали до второго обновления). */
const CACHE = 'gacha-hub-v84';

self.addEventListener('install', () => { /* 10f: без skipWaiting — новый SW ждёт, пока страница не покажет «Обновить» */ });
self.addEventListener('message', (e) => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });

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
        const res = await fetch(r.url, { cache: 'no-cache' });
        if (res && res.status === 200) c.put(r, res.clone());
        return res;
      } catch (err) {
        const hit = await c.match(r, { ignoreSearch: true }) || await c.match('./');
        if (hit) return hit;
        throw err;
      }
    }

    // Картинки и видео: кэш первичен (файлы с хэшем в имени неизменяемы).
    if (r.destination === 'image' || r.destination === 'video') {
      const hit = await c.match(r, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(r);
      if (res && res.status === 200) c.put(r, res.clone());
      return res;
    }

    // css/js/manifest: сеть первична, кэш — только без интернета (версии файлов не хэшируются,
    // stale-while-revalidate давал новому HTML старый JS — см. этап 4а).
    try {
      const res = await fetch(r.url, { cache: 'no-cache' });
      if (res && res.status === 200) c.put(r, res.clone());
      return res;
    } catch (err) {
      const hit = await c.match(r, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
