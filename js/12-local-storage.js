/* GACHA-HUB-FILE: локальное хранилище (этап 4б) — картинки мастерской в IndexedDB, WebP при загрузке,
   миграция старых dataURL, ZIP-бэкап целиком. Определения баннеров (gacha_custom) хранят ссылки
   вида "idb:<ключ>", сами байты лежат в IndexedDB (база gacha_hub_storage, хранилище images).
   Синхронизация с облаком для gacha_custom работает как раньше: перед отправкой ссылки
   разворачиваются обратно в dataURL (js/11-account.js), при приёме — сворачиваются в IDB.
   Без IndexedDB всё тихо откатывается на старые dataURL в localStorage. */
(function () {
  'use strict';
  const DB_NAME = 'gacha_hub_storage';
  const STORE = 'images';
  const VSTORE = 'versions'; // этап 6: версии баннеров (только локально, картинки дедуплицируются по хэшу)
  const idbBroken = !window.indexedDB;
  const urls = new Map(); // key -> objectURL
  let dbPromise = null, preloadPromise = null, preloadDoneAt = 0, lastForcedPreload = 0, idbBusy = false; // импорт идёт: GC в это время не трогает хранилище (картинки ещё не привязаны к баннерам)

  const $id = id => document.getElementById(id);
  const ruText = () => !(typeof G !== 'undefined' && G && G.lang === 'en');

  function idbOpen() {
    if (idbBroken) return Promise.reject(new Error('IndexedDB unavailable'));
    if (!dbPromise) dbPromise = new Promise((resolve, reject) => {
      const q = indexedDB.open(DB_NAME, 2);
      q.onupgradeneeded = () => { if (!q.result.objectStoreNames.contains(STORE)) q.result.createObjectStore(STORE, { keyPath: 'key' }); if (!q.result.objectStoreNames.contains(VSTORE)) q.result.createObjectStore(VSTORE, { keyPath: 'key' }); };
      q.onsuccess = () => resolve(q.result);
      q.onerror = () => reject(q.error);
    });
    return dbPromise;
  }
  function idbTx(mode, fn) {
    return idbOpen().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      let req; try { req = fn(tx.objectStore(STORE)); } catch (e) { reject(e); return; }
      tx.oncomplete = () => resolve(req && req.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('idb abort'));
    }));
  }
  function idbTxS(store, mode, fn) {
    return idbOpen().then(db => new Promise((resolve, reject) => {
      const tx = db.transaction(store, mode);
      let req; try { req = fn(tx.objectStore(store)); } catch (e) { reject(e); return; }
      tx.oncomplete = () => resolve(req && req.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('idb abort'));
    }));
  }
  async function idbHash(buf) {
    try {
      const h = await crypto.subtle.digest('SHA-256', buf);
      return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 32);
    } catch (e) {
      let x = 0x811c9dc5; const b = new Uint8Array(buf);
      const step = Math.max(1, (b.length / 4096) | 0);
      for (let i = 0; i < b.length; i += step) { x ^= b[i]; x = Math.imul(x, 0x01000193) >>> 0; }
      return 'fnv' + x.toString(16) + 'x' + b.length;
    }
  }
  async function idbPutRaw(key, blob) {
    const old = urls.get(key); if (old) URL.revokeObjectURL(old);
    urls.set(key, URL.createObjectURL(blob));
    await idbTx('readwrite', os => os.put({ key, blob, mime: blob.type || '', ts: Date.now() }));
    return key;
  }
  async function idbPutBlob(blob) {
    const key = await idbHash(await blob.arrayBuffer());
    if (!urls.has(key)) await idbPutRaw(key, blob);
    else { const existing = await idbGetBlobObj(key); if (!existing) await idbPutRaw(key, blob); } // этап 7: кэш objectURL мог пережить потерю записи в базе — проверяем саму базу
    return key;
  }
  async function idbGetBlobObj(key) {
    try { const rec = await idbTx('readonly', os => os.get(key)); return rec && rec.blob ? rec.blob : null; }
    catch (e) { return null; }
  }
  async function idbDeleteKey(key) {
    const old = urls.get(key); if (old) { URL.revokeObjectURL(old); urls.delete(key); }
    try { await idbTx('readwrite', os => os.delete(key)); } catch (e) { /* удаление записи из IDB не удалось — запись осиротеет, GC разберётся позже */ }
  }
  async function idbKeys() {
    try { return (await idbTx('readonly', os => os.getAllKeys())) || []; }
    catch (e) { return []; }
  }
  function idbUrl(ref) {
    if (typeof ref !== 'string' || !ref.startsWith('idb:')) return '';
    const u = urls.get(ref.slice(4));
    if (!u && !preloadPromise) idbPreload().catch(() => { /* прелоад IDB не удался — картинки подтянутся при следующем показе */ });
    else if (!u && preloadDoneAt && Date.now() - preloadDoneAt > 3000 && Date.now() - lastForcedPreload > 5000) { lastForcedPreload = Date.now(); idbPreload(true).catch(() => { /* форсированный прелоад IDB не удался — картинки подтянутся при следующем показе */ }); } // этап 7: промах после завершённого прелоада — перечитать хранилище (блобы могли появиться позже)
    return u || '';
  }
  function idbAfterLoad() {
    try { if (typeof refreshCustom === 'function') refreshCustom(); } catch (e) { /* перерисовка своей мастерской после загрузки IDB не удалась — применится при следующем открытии */ }
    try { if (typeof workshopRender === 'function') workshopRender(); } catch (e) { /* перерисовка каталога после загрузки IDB не удалась — применится при следующем открытии */ }
    try { document.dispatchEvent(new CustomEvent('idb-images-ready')); } catch (e) { /* ивент idb-images-ready не ушёл — подписчики обновятся при следующем рендере */ }
  }
  function idbPreload(force) {
    if (idbBroken) return Promise.resolve();
    if (preloadPromise && !force) return preloadPromise;
    preloadPromise = (async () => {
      try {
        const recs = (await idbTx('readonly', os => os.getAll())) || [];
        for (const r of recs) { if (r && r.key && r.blob && !urls.has(r.key)) urls.set(r.key, URL.createObjectURL(r.blob)); }
        idbAfterLoad();
      } catch (e) { /* хранилище недоступно — картинки останутся пустыми, приложение работает */ }
      preloadDoneAt = Date.now();
    })();
    return preloadPromise;
  }
  function loadImageEl(src) {
    return new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = src; });
  }
  async function idbToWebPBlob(source, maxSide, quality) {
    maxSide = maxSide || 720; quality = quality == null ? 0.82 : quality;
    let objUrl = null;
    try {
      const src = typeof source === 'string' ? source : (objUrl = URL.createObjectURL(source));
      const img = await loadImageEl(src);
      const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      if (!w || !h) throw new Error('empty image');
      const scale = Math.min(1, maxSide / Math.max(w, h));
      const cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round(w * scale)); cv.height = Math.max(1, Math.round(h * scale));
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      let blob = await new Promise(r => cv.toBlob(r, 'image/webp', quality));
      if (!blob) blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', quality));
      if (!blob) throw new Error('canvas encode failed');
      return blob;
    } finally { if (objUrl) URL.revokeObjectURL(objUrl); }
  }
  async function idbStoreImage(source) {
    if (idbBroken) return null;
    try { const blob = await idbToWebPBlob(source); return 'idb:' + await idbPutBlob(blob); }
    catch (e) { return null; }
  }
  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(blob); });
  }
  function clonePlain(v) { return JSON.parse(JSON.stringify(v == null ? v : v)); }
  /* Развернуть idb-ссылки обратно в dataURL (для облака и экспорта баннеров) */
  async function idbExpandList(list) {
    const out = clonePlain(list || []);
    for (const b of out) {
      for (const it of (b.items || [])) {
        if (it && typeof it.img === 'string' && it.img.startsWith('idb:')) {
          const blob = await idbGetBlobObj(it.img.slice(4));
          if (blob) { try { it.img = await blobToDataUrl(blob); } catch (e) { console.error('[idb] expand item image failed', e); } }
        }
      }
      if (b && typeof b.bg === 'string' && b.bg.startsWith('idb:')) { // этап 6: фон баннера
        const blob = await idbGetBlobObj(b.bg.slice(4));
        if (blob) { try { b.bg = await blobToDataUrl(blob); } catch (e) { console.error('[idb] expand bg image failed', e); } }
      }
    }
    return out;
  }
  /* Свернуть dataURL в IDB-ссылки (приём из облака, импорт, миграция) */
  async function idbContractList(list) {
    const out = clonePlain(list || []);
    for (const b of out) {
      for (const it of (b.items || [])) {
        if (it && typeof it.img === 'string' && it.img.startsWith('data:')) {
          const ref = await idbStoreImage(it.img);
          if (ref) it.img = ref;
        }
      }
      if (b && typeof b.bg === 'string' && b.bg.startsWith('data:')) { // этап 6: фон баннера
        const ref = await idbStoreImage(b.bg);
        if (ref) b.bg = ref;
      }
    }
    return out;
  }
  /* Миграция уже сохранённых dataURL (предметы баннеров и записи истории мастерской) в IDB + WebP */
  async function idbMigrateExisting() {
    if (idbBroken || typeof CUSTOMS === 'undefined') return false;
    const cache = new Map();
    let changedC = false, changedS = false;
    async function conv(obj) {
      if (!obj || typeof obj.img !== 'string' || !obj.img.startsWith('data:')) return false;
      let ref = cache.get(obj.img);
      if (!ref) { ref = await idbStoreImage(obj.img); if (ref) cache.set(obj.img, ref); }
      if (ref) { obj.img = ref; return true; }
      return false;
    }
    const jobs = [];
    try { for (const b of CUSTOMS) for (const it of (b.items || [])) jobs.push(['c', it]); } catch (e) { /* список картинок для миграции не собрался — миграция пропущена в этом заходе */ }
    try {
      if (typeof CUSTATES === 'object' && CUSTATES) for (const id of Object.keys(CUSTATES)) {
        const st = CUSTATES[id];
        if (st && Array.isArray(st.hist)) for (const r of st.hist) if (r && typeof r.img === 'string' && r.img.startsWith('data:')) jobs.push(['s', r]);
      }
    } catch (e) { /* история картинок для миграции не собрана — повторится при следующей загрузке */ }
    for (let i = 0; i < jobs.length; i++) {
      const kind = jobs[i][0], obj = jobs[i][1];
      if (await conv(obj)) { if (kind === 'c') changedC = true; else changedS = true; }
      if (i % 5 === 4) await new Promise(r => setTimeout(r, 0));
    }
    try { // этап 6: фон баннера — тоже в IDB
      for (const b of CUSTOMS) {
        if (b && typeof b.bg === 'string' && b.bg.startsWith('data:')) {
          let ref = cache.get(b.bg);
          if (!ref) { ref = await idbStoreImage(b.bg); if (ref) cache.set(b.bg, ref); }
          if (ref) { b.bg = ref; changedC = true; }
        }
      }
    } catch (e) { /* миграция фонов оборвалась — сконвертированные применит код ниже, хвост доберётся при следующей загрузке */ }
    try { // этап 7: висячие idb:-ссылки (блоб потерян, напр. GC-гонка при первом входе) — синк перетянет облако и контракт запишет блобы заново
      if (!idbBusy && typeof CUSTOMS !== 'undefined' && Array.isArray(CUSTOMS)) {
        const have = new Set(await idbKeys());
        let dangling = false;
        const chkRef = v => { if (typeof v === 'string' && v.startsWith('idb:') && !have.has(v.slice(4))) dangling = true; };
        for (const b of CUSTOMS) { chkRef(b.bg); for (const it of (b.items || [])) chkRef(it && it.img); }
        if (dangling && window.__acc && __acc.fullSync && __acc.loggedIn && __acc.loggedIn()) setTimeout(() => { try { __acc.fullSync(); } catch (e) { /* синк после миграции не запустился — запланируется обычным путём */ } }, 2000);
      }
    } catch (e) { /* синк после миграции не запустился — запланируется обычным путём */ }
    if (changedC && typeof saveCustoms === 'function') saveCustoms();
    if (changedS && typeof saveCUState === 'function') saveCUState();
    if (changedC || changedS) {
      try { if (typeof refreshCustom === 'function') refreshCustom(); } catch (e) { /* перерисовка после миграции не удалась — состояние уже применено */ }
      try { if (typeof workshopRender === 'function') workshopRender(); } catch (e) { /* перерисовка каталога после миграции не удалась — состояние уже применено */ }
    }
    return changedC || changedS;
  }
  /* Сборка мусора: удаляем картинки, на которые больше никто не ссылается (после удалений и сбросов) */
  async function idbGC() {
    if (idbBroken || idbBusy) return;
    try {
      const keep = new Set();
      const addRef = v => { if (typeof v === 'string' && v.startsWith('idb:')) keep.add(v.slice(4)); };
      try { for (const b of CUSTOMS) { for (const it of (b.items || [])) addRef(it.img); addRef(b.bg); } } catch (e) { /* источник keep для GC не дочитан — GC опирается на остальные источники и grace-период */ }
      try { // этап 7: сырой localStorage — синк мог обновить его раньше in-memory CUSTOMS, иначе GC сносит свежие блобы
        const rawG = (typeof localGet === 'function' ? localGet('gacha_custom') : (function () { try { return localStorage.getItem('gacha_custom'); } catch (e) { return ''; } })()) || '';
        const parsedG = JSON.parse(rawG);
        const lstG = parsedG && parsedG.list ? parsedG.list : parsedG;
        if (Array.isArray(lstG)) for (const b of lstG) { if (!b) continue; for (const it of (b.items || [])) addRef(it && it.img); addRef(b.bg); }
      } catch (e) { /* источник keep для GC не дочитан — GC опирается на остальные источники и grace-период */ }
      try { const vs = await idbTxS(VSTORE, 'readonly', st2 => st2.getAll()) || []; for (const v of vs) { const d = v && v.def; if (d) { for (const it of (d.items || [])) addRef(it.img); addRef(d.bg); } } } catch (e) { /* источник keep для GC не дочитан — GC опирается на остальные источники и grace-период */ } // этап 6: картинки версий тоже живые
      try {
        if (typeof CUSTATES === 'object' && CUSTATES) for (const id of Object.keys(CUSTATES)) {
          const st = CUSTATES[id];
          if (st && Array.isArray(st.hist)) for (const r of st.hist) addRef(r && r.img);
        }
      } catch (e) { /* источник keep для GC не дочитан — GC опирается на остальные источники и grace-период */ }
      try { document.querySelectorAll('#ce-items .citem').forEach(row => { const ii = row.querySelector('.ci-img'); if (ii) { addRef(ii.value); addRef(ii.dataset && ii.dataset.ref); } const th = row.querySelector('.thumb'); if (th && th.dataset) addRef(th.dataset.ref); }); } catch (e) { /* DOM редактора не дочитан для GC — несохранённые картинки защищены grace-периодом */ } // этап 7: несохранённые картинки открытого редактора (data-ref)
      const nowTs = Date.now();
      const recs = (await idbTx('readonly', os => os.getAll())) || [];
      for (const r of recs) {
        if (!r || !r.key || keep.has(r.key)) continue;
        if (r.ts && nowTs - r.ts < 120000) continue; // этап 7: свежезаписанное не трогаем — защита от гонок с синком/применением облака
        await idbDeleteKey(r.key);
      }
    } catch (e) { /* удаление одной осиротевшей записи не удалось — GC повторит позже */ }
  }

  /* ---------- Этап 6: версии баннеров (IndexedDB, на сервер не уезжают) ---------- */
  async function idbListVersions(bannerId) {
    try {
      const all = await idbTxS(VSTORE, 'readonly', st2 => st2.getAll()) || [];
      return all.filter(v => v && v.bannerId === bannerId).sort((a, b) => b.ts - a.ts);
    } catch (e) { return []; }
  }
  async function idbGetVersion(key) {
    try { return (await idbTxS(VSTORE, 'readonly', st2 => st2.get(key))) || null; } catch (e) { return null; }
  }
  async function idbPutVersion(def) {
    if (idbBroken || !def || !def.id) return null;
    try {
      const ts = Date.now();
      let clean = clonePlain(def);
      try { clean = (await idbContractList([clean]))[0] || clean; } catch (e) { /* контракт в IDB не удался — dataURL останется в localStorage, синк повторит */ } // картинки — в IDB по хэшу, не dataURL-копиями
      const rec = { key: def.id + ':' + ts, bannerId: def.id, ts, def: clean };
      await idbTxS(VSTORE, 'readwrite', st2 => st2.put(rec));
      const all = await idbListVersions(def.id); // максимум 5 версий на баннер
      for (let i = 5; i < all.length; i++) await idbTxS(VSTORE, 'readwrite', st2 => st2.delete(all[i].key));
      return rec.key;
    } catch (e) { return null; }
  }

  /* ---------- ZIP (store; чтение понимает store и deflate) ---------- */
  const crcTable = (() => {
    const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; }
    return t;
  })();
  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function zipStore(entries) {
    const enc = new TextEncoder();
    const chunks = [], central = [];
    let offset = 0;
    const u16 = v => new Uint8Array([v & 0xFF, (v >> 8) & 0xFF]);
    const u32 = v => new Uint8Array([v & 0xFF, (v >> 8) & 0xFF, (v >> 16) & 0xFF, (v >> 24) & 0xFF]);
    const cat = arr => { const o = new Uint8Array(arr.reduce((n, a) => n + a.length, 0)); let p = 0; for (const a of arr) { o.set(a, p); p += a.length; } return o; }
    for (const e of entries) {
      const nameB = enc.encode(e.name), data = e.data, crc = crc32(data);
      const local = cat([u32(0x04034b50), u16(20), u16(0x800), u16(0), u16(0), u16(0), u32(crc), u32(data.length), u32(data.length), u16(nameB.length), u16(0), nameB, data]);
      chunks.push(local);
      central.push(cat([u32(0x02014b50), u16(20), u16(20), u16(0x800), u16(0), u16(0), u16(0), u32(crc), u32(data.length), u32(data.length), u16(nameB.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset), nameB]));
      offset += local.length;
    }
    const cen = cat(central);
    const end = cat([u32(0x06054b50), u16(0), u16(0), u16(entries.length), u16(entries.length), u32(cen.length), u32(offset), u16(0)]);
    return cat([...chunks, cen, end]);
  }
  async function unzipStore(bytes) {
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const dec = new TextDecoder();
    const out = new Map();
    let off = 0;
    while (off + 30 <= bytes.length && dv.getUint32(off, true) === 0x04034b50) {
      const flags = dv.getUint16(off + 6, true);
      const method = dv.getUint16(off + 8, true);
      const compSize = dv.getUint32(off + 18, true);
      const nameLen = dv.getUint16(off + 26, true);
      const extraLen = dv.getUint16(off + 28, true);
      const name = dec.decode(bytes.subarray(off + 30, off + 30 + nameLen));
      const dataStart = off + 30 + nameLen + extraLen;
      if ((flags & 0x08) || compSize === 0xFFFFFFFF) throw new Error('unsupported zip entry (sizes in descriptor)');
      const raw = bytes.subarray(dataStart, dataStart + compSize);
      let data;
      if (method === 0) data = raw;
      else if (method === 8) {
        if (typeof DecompressionStream === 'undefined') throw new Error('deflate unsupported in this browser');
        const buf = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
        data = new Uint8Array(buf);
      } else throw new Error('unsupported zip method ' + method);
      out.set(name, data);
      off = dataStart + compSize;
    }
    if (!out.size) throw new Error('no zip entries found');
    return out;
  }
  function downloadBlob(name, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  function collectRefs(keep) {
    try { for (const b of CUSTOMS) for (const it of (b.items || [])) if (it && typeof it.img === 'string' && it.img.startsWith('idb:')) keep.add(it.img.slice(4)); } catch (e) { /* источник keep для GC не дочитан — GC опирается на остальные источники и grace-период */ }
    try { for (const b of CUSTOMS) if (b && typeof b.bg === 'string' && b.bg.startsWith('idb:')) keep.add(b.bg.slice(4)); } catch (e) { /* источник keep для GC не дочитан — GC опирается на остальные источники и grace-период */ } // этап 6: фон
    return keep;
  }
  async function idbExportZip() {
    const backup = {
      format: 'gacha-hub-backup-v2', exportedAt: new Date().toISOString(),
      global: (typeof G !== 'undefined' ? G : {}),
      custom: (typeof CUSTOMS !== 'undefined' ? CUSTOMS : []),
      customState: (typeof CUSTATES !== 'undefined' ? CUSTATES : {})
    };
    for (const k of ['genshin', 'zzz', 'nte']) { try { backup[k] = eventRoot(k); } catch (e) { /* стейт игры не снялся в бэкап — в итоговом ZIP этой игры не будет */ } }
    const entries = [{ name: 'backup.json', data: new TextEncoder().encode(JSON.stringify(backup)) }];
    for (const key of collectRefs(new Set())) {
      const blob = await idbGetBlobObj(key);
      if (blob) entries.push({ name: 'images/' + key, data: new Uint8Array(await blob.arrayBuffer()) });
    }
    try {
      if (typeof audioDatabase === 'function') {
        const db = await audioDatabase();
        for (const kind of ['dice', 'low', 'mid', 'top']) {
          const blob = await new Promise(res => {
            const tx = db.transaction('effects', 'readonly'), q = tx.objectStore('effects').get(kind);
            q.onsuccess = () => res(q.result || null); q.onerror = () => res(null);
          });
          if (blob) entries.push({ name: 'audio/' + kind, data: new Uint8Array(await blob.arrayBuffer()) });
        }
      }
    } catch (e) { /* аудио не прочиталось — бэкап уйдёт без аудио-файлов */ }
    downloadBlob('gacha-hub-backup.zip', new Blob([zipStore(entries)], { type: 'application/zip' }));
  }
  async function idbImportZipBytes(bytes) {
    idbBusy = true;
    try { return await idbImportZipBytesInner(bytes); }
    finally { idbBusy = false; }
  }
  async function idbImportZipBytesInner(bytes) {
    const map = await unzipStore(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes));
    const bj = map.get('backup.json');
    if (!bj) throw new Error(ruText() ? 'В архиве нет backup.json' : 'backup.json missing in archive');
    const obj = JSON.parse(new TextDecoder().decode(bj));
    for (const [name, data] of map) {
      if (name.startsWith('images/')) { try { await idbPutRaw(name.slice(7), new Blob([data], { type: 'image/webp' })); } catch (e) { console.error('[idb] import image put failed', e); } }
    }
    if (typeof audioSet === 'function') {
      for (const [name, data] of map) {
        if (name.startsWith('audio/')) { try { await audioSet(name.slice(6), new Blob([data])); } catch (e) { console.error('[idb] import audio put failed', e); } }
      }
    }
    if (Array.isArray(obj.custom)) obj.custom = await idbContractList(obj.custom);
    if (typeof safeBackupCheck === 'function') safeBackupCheck(obj);
    if (typeof importWholeBackup !== 'function') throw new Error('import unavailable');
    const ok = await importWholeBackup(obj);
    if (ok) await idbPreload(true);
    return ok;
  }
  function pickZipFile() {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = '.zip,application/zip';
    input.onchange = async () => {
      const f = input.files && input.files[0]; if (!f) return;
      try {
        const ok = await idbImportZipBytes(new Uint8Array(await f.arrayBuffer()));
        if (ok && typeof toast === 'function') toast(ruText() ? 'ZIP-бэкап импортирован ✓' : 'ZIP backup imported ✓');
      } catch (e) {
        if (typeof toast === 'function') toast((ruText() ? 'Не удалось импортировать ZIP: ' : 'ZIP import failed: ') + (e && e.message || e));
      }
    };
    input.click();
  }

  /* ---------- публичный API ---------- */
  window.idbUrl = idbUrl;
  window.idbStoreImage = idbStoreImage;
  window.idbExpandList = idbExpandList;
  window.idbContractList = idbContractList;
  window.idbMigrateExisting = idbMigrateExisting;
  window.idbGC = idbGC;
  window.__storage4b = {
    storeImage: idbStoreImage, url: idbUrl, preload: idbPreload, migrate: idbMigrateExisting, gc: idbGC,
    expand: idbExpandList, contract: idbContractList, keys: idbKeys,
    exportZip: idbExportZip, importZipBytes: idbImportZipBytes, zipStore, unzipStore,
    versions: { put: idbPutVersion, list: idbListVersions, get: idbGetVersion },
    toWebP: idbToWebPBlob, putBlob: idbPutBlob, getBlob: idbGetBlobObj
  };

  const ez = $id('b-expzip'), iz = $id('b-impzip');
  if (ez) ez.addEventListener('click', () => { idbExportZip().catch(e => { if (typeof toast === 'function') toast((ruText() ? 'Экспорт ZIP не удался: ' : 'ZIP export failed: ') + (e && e.message || e)); }); });
  if (iz) iz.addEventListener('click', pickZipFile);

  function idbBoot() {
    idbPreload().then(async () => {
      try { await idbMigrateExisting(); } catch (e) { /* миграция в IDB при старте не удалась — повторится при следующей загрузке */ }
      setTimeout(() => { try { idbGC(); } catch (e) { /* GC при старте не удался — повторится позже */ } }, 4000);
    }).catch(() => { /* GC не удался — повторится при следующем заходе */ });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', idbBoot);
  else idbBoot();
})();
