/* GACHA-HUB-FILE: аккаунт (вход/регистрация) + синхронизация данных через Supabase
   Как устроено:
   - вход по «ник + пароль»: ник превращается в скрытый адрес почты {ник}@users.gacha-hub.app,
     уникальность ника обеспечивается самой почтой (два одинаковых ника = один адрес = отказ);
   - почту можно привязать позже — тогда вход возможен и по ней;
   - синхронизация: ВСЕ записи localStorage (кроме служебных ключей sb-… и supabase.…) держатся
     и в облаке (таблица saves: ключ → текстовое значение → время изменения);
   - при входе: грязное отправляется наверх, потом приходит облако; где время новее — то и выигрывает;
     если применились чужие изменения — страница перезагружается с обновлёнными данными;
   - офлайн: всё локально работает как раньше, отправка отложится до сети;
   - этап 4а: аккаунт живёт на отдельной странице #/account; ник в шапке сайта берётся из кэша
     этого устройства (sb-last-nick, в облако не уходит), а сессия Supabase сверяется в фоне —
     поэтому после F5 вход и ник на устройстве не сбрасываются, даже без сети;
   - этап 4б-фикс: вход также по привязанной почте + настройка рассылки в интерфейсе аккаунта;
     гость всегда с 100 000 валюты, гостевой прогресс при входе/выходе не сохраняется,
     выход не ждёт сеть (UI отпускает сразу, signOut — с таймаутом).
   Любая ошибка здесь НИКОГДА не ломает приложение — только показывает статус. */
(function () {
  'use strict';
  const REF = 'xrqzabsrlglwxzctnydt';
  const URL_ = 'https://' + REF + '.supabase.co';
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhycXphYnNybGdsd3h6Y3RueWR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgxMzIzNjMsImV4cCI6MjExMzcwODM2M30.rgAzlSpObnCDMAjY3j7RhJtYpnqLt-p2o5Ix44nW3FU';
  const EMAIL_DOMAIN = 'users.gacha-hub.app';
  const EPOCH_KEY = '__reset_epoch'; // метка сброса в облаке: устройство со старой эпохой не должно пушить своё состояние поверх сброса с другого устройства
  const SKIP = k => k.startsWith('sb-') || k.startsWith('supabase.') || k === EPOCH_KEY || k === 'acc-epoch-debug' || k === 'acc-reset-debug' || k === 'acc-sync-reload'; // служебные sessionStorage-ключи не синкаются (ловушка Storage их иначе утащит в облако)
  const SYNC_STATE = 'sb-sync-state'; // метки «когда последний раз отправляли» (сами не синхронизируются)

  let sb = null, user = null, accessToken = null;
  let lastLoginState = null; // чтобы render() не дёргал refreshCustom на каждое событие авторизации
  const dirty = new Set();      // ключи, изменённые локально и ещё не отправленные
  const dead = new Set();       // ключи, удалённые локально — удалить и в облаке
  let timer = null;

  try {
    if (window.supabase && window.supabase.createClient) {
      sb = window.supabase.createClient(URL_, KEY, {
        auth: { persistSession: true, autoRefreshToken: true }
      });
    }
  } catch (e) { /* нет библиотеки — аккаунт просто недоступен */ }

  const $ = id => document.getElementById(id);
  const slug = v => (v || '').trim().toLowerCase();
  const validNick = v => /^[a-z0-9_-]{3,20}$/.test(slug(v));
  const emailOf = n => slug(n) + '@' + EMAIL_DOMAIN;
  const localGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const localSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* localStorage недоступен или переполнен (приватный режим/квота) — запись пропущена */ } };

  /* Этап 4а: последний ник + факт входа кэшируются на этом устройстве, чтобы шапка сразу после
     перезагрузки показывала ник, не дожидаясь сервера. Ключи sb-… синхронизация пропускает. */
  const LAST_NICK = 'sb-last-nick';
  const SESSION_FLAG = 'sb-session-cached';
  let cachedNick = localGet(LAST_NICK) || '';
  function nickOf(u) {
    if (!u) return '';
    const meta = u.user_metadata && u.user_metadata.username;
    if (meta) return String(meta);
    const em = String(u.email || '');
    if (em.endsWith('@' + EMAIL_DOMAIN)) return em.slice(0, -(EMAIL_DOMAIN.length + 1));
    return em.split('@')[0] || em;
  }
  function rememberSession(u) {
    const n = nickOf(u);
    if (n) { cachedNick = n; localSet(LAST_NICK, n); localSet(SESSION_FLAG, '1'); }
  }
  function forgetSession() {
    cachedNick = '';
    try { localStorage.removeItem(LAST_NICK); localStorage.removeItem(SESSION_FLAG); } catch (e) { /* localStorage не почистился — ник забыт в памяти, на диске след может остаться */ }
  }
  /* Доступ к своей мастерской: подтверждённая сессия ИЛИ сохранённый вход этого устройства (офлайн). */
  function hasLocalLogin() { return !!user || !!(cachedNick && localGet(SESSION_FLAG) === '1'); }

  let guestResetDone = false; // гостевой прогресс сбрасываем один раз при явном входе, не при тихом восстановлении сессии
  function putLocal(k, obj) { try { localSet(k, JSON.stringify(obj)); } catch (e) { /* localStorage недоступен или переполнен — значение не записано на диск */ } }
  /* Гость: валюты всегда 100 000 — при каждом открытии без аккаунта доводятся до 100к
     (история и пити внутри сессии не трогаем). */
  function guestTopUp() {
    if (hasLocalLogin()) return;
    for (const k of ['genshin', 'zzz', 'nte']) {
      try {
        if (typeof STATES !== 'undefined' && STATES && STATES[k]) { STATES[k].bal = 100000; putLocal('gacha_' + k, STATES[k]); }
        else { const o = JSON.parse(localGet('gacha_' + k) || 'null'); if (o && typeof o === 'object') { o.bal = 100000; putLocal('gacha_' + k, o); } }
      } catch (e) { /* битый или недоступный стейт игры — гостевой добор баланса этой игры пропущен, повторится при следующем открытии */ }
    }
    try {
      if (typeof CUSTATES !== 'undefined' && CUSTATES && typeof CUSTATES === 'object') {
        let changed = false;
        Object.values(CUSTATES).forEach(st => { if (st && typeof st === 'object') { st.bal = 100000; changed = true; } });
        if (changed) putLocal('gacha_custom_state', CUSTATES);
      }
    } catch (e) { /* гостевой добор балансов кастомных не записался — повторится при следующем открытии гостем */ }
  }
  /* Сброс прогресса до исходного: валюты/истории/пити игр и мастерской. Определения баннеров
     (gacha_custom) и настройки (gacha_global) сохраняются. Метки времени синка сбрасываем,
     чтобы при следующем входе облако безусловно выигрывало у локального свежего состояния. */
  function wipeLocalProgress() {
    for (const k of ['genshin', 'zzz', 'nte']) {
      try { localStorage.removeItem('gacha_' + k); } catch (e) { /* localStorage недоступен — ключ не удалён */ }
      try { if (typeof STATES !== 'undefined' && STATES && typeof newState === 'function') { STATES[k] = newState(); putLocal('gacha_' + k, STATES[k]); } } catch (e) { /* не удалось пересоздать стейт игры после wipe — при загрузке поднимется дефолт */ }
    }
    try { localStorage.removeItem('gacha_custom_state'); } catch (e) { /* localStorage недоступен — ключ не удалён */ }
    try { if (typeof CUSTATES !== 'undefined') CUSTATES = {}; } catch (e) { /* CUSTATES мог отсутствовать — пустой объект уже не нужен */ }
    try { if (typeof saveCUState === 'function') saveCUState(); } catch (e) { /* saveCUState недоступен — состояние останется только в памяти */ }
    try {
      const st = loadState();
      ['gacha_genshin', 'gacha_zzz', 'gacha_nte', 'gacha_custom_state'].forEach(k => { delete st[k]; dirty.delete(k); dead.delete(k); });
      saveState(st);
    } catch (e) { /* метки синка не обновились — при следующем синке сверимся по эпохе в облаке */ }
  }
  function discardGuestProgress() { wipeLocalProgress(); }

  function loadState() { try { return JSON.parse(localGet(SYNC_STATE) || '{}'); } catch (e) { return {}; } }
  /* Стабильная сериализация для сравнения локального и облачного JSON: порядок ключей не в счёт,
     иначе после перезаписи порядок «плавает» и fullSync бесконечно видит облако новее → reload-цикл. */
  function stableStringify(v) {
    if (Array.isArray(v)) return '[' + v.map(stableStringify).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + stableStringify(v[k])).join(',') + '}';
    return JSON.stringify(v);
  }
  function sameData(a, b) {
    if (a === b) return true;
    try { return stableStringify(JSON.parse(a)) === stableStringify(JSON.parse(b)); } catch (e) { return false; }
  }
  function saveState(s) { localSet(SYNC_STATE, JSON.stringify(s)); }
  function localEpochAt() { try { const v = JSON.parse(localGet(EPOCH_KEY) || 'null'); return v && v.at ? (Date.parse(v.at) || 0) : 0; } catch (e) { return 0; } }
  function parseEpochValue(v, updatedAt) { try { const o = typeof v === 'string' ? JSON.parse(v) : v; if (o && o.at) return Date.parse(o.at) || 0; } catch (e) { /* невалидный JSON эпохи — возвращаем 0 (старая линия) */ } return Date.parse(updatedAt) || 0; }
  async function fetchEpochAt() {
    if (!sb || !user) return 0;
    try {
      const { data, error } = await sb.from('saves').select('value,updated_at').eq('key', EPOCH_KEY).maybeSingle();
      if (error) return -1; // неизвестно (сеть/ошибка) — страж перед отправкой в этом случае НЕ пушит
      if (!data) return 0;
      return parseEpochValue(data.value, data.updated_at);
    } catch (e) { return -1; }
  }
  function setLocalEpoch(atIso) { try { localSet(EPOCH_KEY, JSON.stringify({ at: atIso })); } catch (e) { /* локальная эпоха не записалась — страж при следующем входе сверится с облаком */ } }
  function dbgEpoch(stage, extra) { try { const arr = JSON.parse(sessionStorage.getItem('acc-epoch-debug') || '[]'); arr.push({ stage, t: new Date().toISOString().slice(11, 19), ...(extra || {}) }); sessionStorage.setItem('acc-epoch-debug', JSON.stringify(arr.slice(-12))); } catch (e) { /* дебаг-лог эпохи не должен ломать синк — молчим */ } }
  function reloadSoon() {
    try {
      const lastReload = Number(sessionStorage.getItem('acc-sync-reload') || 0);
      if (Date.now() - lastReload > 10000) { sessionStorage.setItem('acc-sync-reload', String(Date.now())); setTimeout(() => location.reload(), 700); }
    } catch (e) { setTimeout(() => location.reload(), 700); }
  }
  /* Облако пережило сброс позже, чем живёт это устройство: НЕ пушим своё старое, а целиком принимаем облачное. */
  async function adoptCloud(epochAt) {
    try {
      const { data: rows, error } = await sb.from('saves').select('key,value,updated_at');
      if (error) return false;
      const st = loadState();
      for (const r of (rows || [])) {
        if (SKIP(r.key)) continue;
        let cloudRaw = typeof r.value === 'string' ? r.value : JSON.stringify(r.value);
        if (r.key === 'gacha_custom' && typeof idbContractList === 'function') { try { const parsed = JSON.parse(cloudRaw); cloudRaw = JSON.stringify({ list: await idbContractList(parsed.list || parsed) }); } catch (e) { console.error('[acc] adopt: idb-contract failed', e); } }
        try { localStorage.setItem(r.key, cloudRaw); } catch (e) { /* localStorage недоступен/переполнен — ключ облака пропущен при adopt */ }
        st[r.key] = r.updated_at;
      }
      saveState(st);
      dirty.clear(); dead.clear();
      setLocalEpoch(new Date(epochAt).toISOString());
      dbgEpoch('adopt-done', { rows: (rows || []).length, genshin: (() => { try { return JSON.parse(localGet('gacha_genshin') || 'null')?.bal; } catch (e) { return 'err'; } })() });
      setSync(accT('данные обновлены из облака ✓','Data updated from the cloud ✓'));
      reloadSoon();
      return true;
    } catch (e) { return false; }
  }

  /* ---------- ловушка на все записи в localStorage ---------- */
  try {
    const origSet = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      const r = origSet.call(this, k, v);
      if (user && !SKIP(String(k))) { dirty.add(String(k)); schedule(8000); }
      return r;
    };
    const origDel = Storage.prototype.removeItem;
    Storage.prototype.removeItem = function (k) {
      const r = origDel.call(this, k);
      if (user && !SKIP(String(k))) { dead.add(String(k)); dirty.delete(String(k)); schedule(4000); }
      return r;
    };
  } catch (e) { /* ловушки записи в localStorage не установлены — автосинк грязных ключей не подхватит */ }

  function schedule(ms) {
    if (timer) clearTimeout(timer);
    if (user) setSync(accT('изменения ждут отправки…','Changes waiting to send…'));
    timer = setTimeout(flush, ms);
  }

  /* ---------- отправка в облако ---------- */
  async function pushRows(rows) {
    if (!sb || !user || !rows.length) return false;
    const { error } = await sb.from('saves').upsert(rows, { onConflict: 'user_id,key' });
    return !error;
  }

  async function flush() {
    timer = null;
    if (!sb || !user) return;
    /* Сценарий «ПК сделал сброс, а телефон уже открыт и крутит со старого состояния»:
       перед отправкой смотрим эпоху сброса в облаке — если она новее нашей, не пушим, а принимаем облако. */
    if (dirty.size || dead.size) {
      const ep = await fetchEpochAt();
      dbgEpoch('flush-guard', { ep, local: localEpochAt(), dirty: [...dirty] });
      if (ep < 0) { dbgEpoch('flush-abort-unknown', {}); schedule(15000); return; } // эпоху не узнали — старую линию поверх возможного сброса не пушим, повторим позже
      if (ep && ep > localEpochAt()) { await adoptCloud(ep); return; }
    }
    const st = loadState();
    const now = new Date().toISOString();
    try {
      if (dead.size) {
        for (const k of dead) await sb.from('saves').delete().eq('key', k);
        dead.clear();
      }
      const rows = [];
      for (const k of dirty) {
        const raw = localGet(k);
        if (raw == null) continue;
        let val = raw;
        /* Этап 4б: в облаке определения баннеров хранятся со встроенными картинками (dataURL),
           локально — короткими idb-ссылками. Перед отправкой разворачиваем. */
        if (k === 'gacha_custom' && typeof idbExpandList === 'function') { try { const parsed = JSON.parse(raw); val = JSON.stringify({ list: await idbExpandList(parsed.list || parsed) }); } catch (e) { console.error('[acc] flush: idb-expand failed', e); } }
        if (k === 'gacha_custom' && val.includes('"idb:')) continue; // этап 7: блоб потерян локально — не затираем облачную копию висячей ссылкой; синк перетянет её обратно
        rows.push({ key: k, value: val, updated_at: now });
        st[k] = now;
      }
      if (rows.length) {
        const ok = await pushRows(rows);
        if (ok) { rows.forEach(r => dirty.delete(r.key)); saveState(st); }
      }
      setSync(dirty.size ? accT('ждёт отправки: ','Waiting to send: ') + dirty.size : accT('синхронизировано ✓','Synced ✓'));
    } catch (e) { setSync(accT('ошибка отправки: повторим позже','Send failed: will retry later')); }
  }

  /* Сохранение при закрытии страницы: keepalive-запрос (если влезает в лимит) */
  function flushOnExit() {
    if (!sb || !user || (!dirty.size && !dead.size)) return;
    const now = new Date().toISOString();
    try {
      const rows = [];
      for (const k of dirty) { const raw = localGet(k); if (raw == null) continue; if (k === 'gacha_custom' && raw.includes('"idb:')) continue; // этап 7: keepalive-flush не умеет разворачивать IDB — не отравляем облако
        rows.push({ key: k, value: raw, updated_at: now }); }
      if (rows.length) {
        fetch(URL_ + '/rest/v1/saves?on_conflict=user_id,key', {
          method: 'POST', keepalive: true,
          headers: {
            apikey: KEY, Authorization: 'Bearer ' + accessToken,
            'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates'
          },
          body: JSON.stringify(rows)
        }).catch(e => { console.error('[acc] keepalive upsert failed', e); });
      }
      if (dead.size) {
        fetch(URL_ + '/rest/v1/saves?key=in.' + encodeURIComponent('(' + [...dead].join(',') + ')'), {
          method: 'DELETE', keepalive: true,
          headers: { apikey: KEY, Authorization: 'Bearer ' + accessToken }
        }).catch(() => { /* keepalive-удаление ключей из облака не ушло — dead повторит обычный синк */ });
      }
    } catch (e) { /* keepalive-flush на выходе не удался — обычный синк повторит при следующем входе */ }
  }
  addEventListener('pagehide', flushOnExit);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { flushOnExit(); } });

  /* ---------- слияние при входе ---------- */
  let syncing = false;
  async function fullSync(seed) {
    if (!sb || !user || syncing) return;
    syncing = true;
    setSync(accT('синхронизация…','Syncing…'));
    try { await fullSyncInner(seed); } finally { syncing = false; }
  }
  async function fullSyncInner(seed) {
    try {
      const ep0 = await fetchEpochAt(); // сброс с другого устройства новее нашего состояния — принимаем облако целиком, без пуша своего
      if (ep0 && ep0 > localEpochAt()) { await adoptCloud(ep0); return; }
      await flush(); // сначала — всё локальное
      const { data: rows, error } = await sb.from('saves').select('key,value,updated_at');
      if (error) { setSync(accT('ошибка связи: отправим при следующем входе','Connection error: will send at next sign-in')); return; }
      const st = loadState();
      const cloud = new Map((rows || []).map(r => [r.key, r]));
      if (seed || cloud.size === 0) {
        // нового пользователя/пустое облако — засеиваем текущим состоянием
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && !SKIP(k)) dirty.add(k);
        }
        await flush();
        setSync(dirty.size ? accT('ждёт отправки: ','Waiting to send: ') + dirty.size : accT('синхронизировано ✓','Synced ✓'));
        return;
      }
      let applied = 0;
      for (const r of cloud.values()) {
        if (SKIP(r.key)) continue;
        const local = localGet(r.key);
        let cloudRaw = typeof r.value === 'string' ? r.value : JSON.stringify(r.value);
        if (r.key === 'gacha_custom' && typeof idbContractList === 'function') { try { const parsed = JSON.parse(cloudRaw); cloudRaw = JSON.stringify({ list: await idbContractList(parsed.list || parsed) }); } catch (e) { console.error('[acc] sync: idb-contract failed', e); } } // этап 4б: облачные dataURL сворачиваем в локальные idb-ссылки
        if (local === cloudRaw) continue;
        if (local != null && sameData(local, cloudRaw)) continue; // те же данные, другой порядок ключей
        const pushedAt = st[r.key] ? Date.parse(st[r.key]) : 0;
        const cloudAt = Date.parse(r.updated_at) || 0;
        if (local == null || cloudAt > pushedAt) { localSet(r.key, cloudRaw); applied++; }
        else dirty.add(r.key); // локальное новее — отправим
      }
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && !SKIP(k) && !cloud.has(k) && !dirty.has(k)) dirty.add(k);
      }
      await flush();
      if (applied) {
        setSync(accT('данные обновлены из облака ✓','Data updated from the cloud ✓'));
        reloadSoon();
      }
      else setSync(accT('синхронизировано ✓','Synced ✓'));
    } catch (e) { setSync(accT('синхронизация отложена: повторим позже','Sync postponed: will retry later')); }
  }

  /* ---------- статусы и вид ---------- */
  function setSync(t) { const el = $('acc-sync'); if (el) el.textContent = t; }
  function accT(r, e) { return !(typeof G !== 'undefined' && G.lang === 'en') ? r : e; }
  function setHint(t) { const el = $('acc-hint'); if (el) el.innerHTML = '<small>' + t + '</small>'; }
  function setStatus(t) { const el = $('acc-status'); if (el) el.innerHTML = '<small>' + t + '</small>'; }

  /* Чип аккаунта в шапках сайта (главная + внутренняя навигация): ник виден сразу из кэша устройства. */
  function paintNav() {
    const ru = !(typeof G !== 'undefined' && G.lang === 'en'); // G объявлена let-ом в 02, window.G не существует
    const nick = user ? nickOf(user) : cachedNick;
    document.querySelectorAll('.acc-nav-label').forEach(el => { el.textContent = nick || (ru ? 'Войти' : 'Sign in'); });
    document.querySelectorAll('.acc-nav-avatar').forEach(el => {
      if (nick) el.textContent = nick.charAt(0).toUpperCase();
      else el.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>';
    });
    document.querySelectorAll('.acc-nav-link').forEach(el => {
      el.classList.toggle('is-logged', !!nick);
      el.title = nick ? (ru ? 'Аккаунт: ' : 'Account: ') + nick : (ru ? 'Войти в аккаунт' : 'Sign in');
      el.setAttribute('aria-label', el.title);
    });
    const h = $('accountHeading'), intro = $('accountIntro');
    if (h) h.textContent = ru ? 'Аккаунт' : 'Account';
    if (intro) intro.textContent = ru
      ? 'Вход по нику и паролю. Ник и сессия сохраняются на этом устройстве: после обновления страницы вы останетесь в аккаунте, а прогресс продолжит синхронизироваться.'
      : 'Sign in with a nickname and password. Your nickname and session stay on this device: refreshing the page keeps you signed in while your progress keeps syncing.';
    const pl = $('acc-pass-label'); if (pl) pl.textContent = ru ? 'Пароль' : 'Password';
    const ml = $('acc-method-label'); if (ml) ml.textContent = ru ? 'Способ входа' : 'Sign-in method';
    const elab = $('acc-email-label'); if (elab) elab.textContent = ru ? 'Привязать почту' : 'Link email';
    const nwl = $('acc-news-label');
    const dacc = $('acc-delete'); if (dacc) dacc.textContent = ru ? 'Удалить аккаунт' : 'Delete account'; if (nwl) nwl.textContent = ru ? 'Рассылка новостей' : 'News newsletter';
    const an = $('acc-access-note'); if (an && an.firstElementChild) an.firstElementChild.textContent = ru ? 'С этого устройства доступна ваша мастерская: создание, изменение, установка и скачивание баннеров. В офлайне локальная мастерская продолжит работать с сохранённым входом на этом устройстве.' : 'From this device your workshop is available: creating, editing, installing and downloading banners. Offline, the local workshop keeps working with your saved sign-in on this device.';
    const ml2 = $('acc-mode-login'); if (ml2) ml2.textContent = ru ? 'Вход' : 'Sign in';
    const mr2 = $('acc-mode-register'); if (mr2) mr2.textContent = ru ? 'Регистрация' : 'Register';
    const eb2 = $('acc-email-btn'); if (eb2) eb2.textContent = ru ? 'Привязать' : 'Link';
    document.querySelectorAll('.acc-logout-btn').forEach(b => { b.textContent = ru ? 'Выйти' : 'Sign out'; });
    const pe2 = $('acc-pass'); if (pe2) pe2.placeholder = ru ? 'минимум 6 символов' : 'at least 6 characters';
    const sy2 = $('acc-sync'); if (sy2 && (sy2.textContent === 'синхронизация…' || sy2.textContent === 'Syncing…')) sy2.textContent = ru ? 'синхронизация…' : 'Syncing…';
    const gn2 = $('acc-guest-note'); if (gn2) gn2.textContent = ru ? 'Без входа можно смотреть общий каталог мастерской. Установка и скачивание баннеров, создание и изменение своих: после входа.' : 'Without signing in you can browse the shared workshop catalog. Installing and downloading banners and editing your own require sign-in.';
    const en3 = $('acc-email-note'); if (en3) en3.textContent = ru ? 'Привязанная почта станет вторым способом входа: можно будет заходить не только «ник + пароль», но и «почта + пароль». Подтверждается по ссылке из письма.' : 'A linked email becomes a second sign-in method: you can sign in with nickname + password or email + password. Confirmed via the link in the email.';
  }

  function render() {
    const guest = $('acc-guest'), member = $('acc-member');
    paintNav();
    if (!guest || !member) return;
    if (!sb) { setStatus(accT('аккаунт недоступен (нет модуля)','account unavailable (module missing)')); return; }
    if (user) {
      guest.hidden = true; member.hidden = false;
      const nick = nickOf(user) || '—';
      const nameEl = $('acc-name');
      if (nameEl) nameEl.textContent = nick + (String(user.email || '').endsWith('gacha-hub.app') ? '' : accT(' · почта привязана',' · email linked'));
      setSync(navigator.onLine === false ? accT('на устройстве выполнен вход: синк продолжится при появлении сети','Signed in on this device: sync will continue when back online') : accT('синхронизировано ✓','Synced ✓'));
      const boundEmail = String(user.email || '').endsWith('@' + EMAIL_DOMAIN) ? '' : String(user.email || '');
      const methodEl = $('acc-login-method');
      if (methodEl) methodEl.textContent = boundEmail
        ? accT('ник «' + nick + '» или почта ' + boundEmail + ' + пароль', 'nick “' + nick + '” or email ' + boundEmail + ' + password')
        : accT('только ник «' + nick + '» + пароль : привяжите почту ниже, чтобы заходить и по почте', 'nick “' + nick + '” + password only: link your email below to sign in with it too');
      const nl = $('acc-newsletter');
      if (nl) { nl.disabled = false; nl.checked = !!(user.user_metadata && user.user_metadata.newsletter); localSet('sb-newsletter', nl.checked ? '1' : '0'); }
      const emEl = $('acc-email');
      if (emEl && boundEmail && !emEl.value) emEl.value = boundEmail; // привязанная почта видна сразу, а не пустое поле
    } else if (cachedNick && localGet(SESSION_FLAG) === '1') {
      /* Сессия ещё не подтверждена (загрузка или офлайн) — показываем сохранённый вход этого устройства. */
      guest.hidden = true; member.hidden = false;
      const nameEl = $('acc-name');
      if (nameEl) nameEl.textContent = cachedNick;
      setSync(accT('вход на этом устройстве сохранён: проверяем сессию…','Sign-in saved on this device: checking session…'));
      const methodEl2 = $('acc-login-method');
      if (methodEl2) methodEl2.textContent = accT('сохранённый вход на этом устройстве (ник «' + cachedNick + '»)', 'Saved sign-in on this device (nick “' + cachedNick + '”)');
      const nl2 = $('acc-newsletter');
      if (nl2) { nl2.disabled = true; nl2.checked = localGet('sb-newsletter') === '1'; }
    } else {
      guest.hidden = false; member.hidden = true;
      const stSm = $('acc-status') && $('acc-status').firstElementChild;
      if (stSm && (stSm.textContent.indexOf('Не вошли') === 0 || stSm.textContent.indexOf('Not signed in') === 0)) stSm.textContent = accT('Не вошли. Гостевой прогресс не сохраняется: валюты всегда 100 000, после входа подгрузится ваш облачный прогресс', 'Not signed in. Guest progress is not saved: currencies are always 100,000; your cloud progress loads after sign-in.');
    }
    /* После входа/выхода своя мастерская сразу меняет доступ, без перезагрузки страницы —
       но только когда состояние входа реально изменилось. */
    const loginState = hasLocalLogin();
    if (loginState !== lastLoginState) {
      lastLoginState = loginState;
      try { if (typeof refreshCustom === 'function' && document.querySelector('#local-workshop')) refreshCustom(); } catch (e) { /* перерисовка мастерской при смене сессии не удалась — применится при следующем открытии */ }
    }
  }

  function errText(e) {
    const m = String((e && e.message) || e || '');
    if (/Invalid login credentials/i.test(m)) return accT('Неверный ник или пароль. Если привязана почта: войди по ней.','Wrong nickname or password. If you linked an email, sign in with it.');
    if (/already registered/i.test(m)) return accT('Такой ник уже занят.','This nickname is taken.');
    if (/Password should be/i.test(m)) return accT('Пароль слишком простой (минимум 6 символов).','Password is too weak (minimum 6 characters).');
    if (/rate limit/i.test(m)) return accT('Слишком много попыток. Подожди минуту.','Too many attempts. Wait a minute.');
    if (/fetch|network|Failed to fetch/i.test(m)) return accT('Нет сети. Проверь подключение.','No network. Check your connection.');
    return m.slice(0, 120) || accT('Неизвестная ошибка.','Unknown error.');
  }

  /* ---------- действия ---------- */
  async function doLogin(register) {
    const raw = ($('acc-nick') ? $('acc-nick').value : '').trim();
    const pass = $('acc-pass') ? $('acc-pass').value : '';
    const asEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(raw);
    if (register && asEmail) { setStatus(accT('Аккаунт создаётся по нику (3–20: латиница/цифры/_/-). Почту можно привязать после входа.','Accounts are created with a nickname (3–20: latin letters/digits/_/-). You can link an email after signing in.')); return; }
    if (!asEmail && !validNick(raw)) { setStatus(accT('Введи ник (3–20: латиница/цифры/_/-) или привязанную почту целиком.','Enter a nickname (3–20: latin letters/digits/_/-) or your linked email.')); return; }
    if (!pass || pass.length < 6) { setStatus(accT('Пароль: минимум 6 символов.','Password: at least 6 characters.')); return; }
    setStatus(register ? accT('создаём аккаунт…','creating account…') : accT('входим…','signing in…'));
    try {
      if (!register && asEmail) {
        const { error } = await sb.auth.signInWithPassword({ email: raw.toLowerCase(), password: pass });
        if (error) { setStatus(errText(error)); return; }
        setStatus(accT('вы вошли по почте ✓','Signed in by email ✓'));
        return;
      }
      const nick = raw;
      if (register) {
        const { data, error } = await sb.auth.signUp({
          email: emailOf(nick), password: pass, options: { data: { username: slug(nick) } }
        });
        if (error) { setStatus(errText(error)); return; }
        if (!data.session) { setStatus(accT('Аккаунт создан. Подтверди почту и войди.','Account created. Confirm your email and sign in.')); return; }
        setStatus(accT('аккаунт создан ✓','Account created ✓'));
        await fullSync(true); // засеиваем облако текущим прогрессом
      } else {
        const { error } = await sb.auth.signInWithPassword({ email: emailOf(nick), password: pass });
        if (error) { setStatus(errText(error)); return; }
        setStatus(accT('вы вошли ✓','Signed in ✓'));
      }
    } catch (e) { setStatus(errText(e)); }
  }

  async function doDeleteAccount() {
    const ru = G.lang === 'ru';
    if (!sb || !user) { toast(ru ? 'Сначала войдите в аккаунт' : 'Sign in first'); return; }
    let ok = false;
    if (typeof transferConfirm === 'function') {
      ok = await transferConfirm(ru
        ? 'Удалить аккаунт навсегда? Будут удалены ваш прогресс, опубликованные баннеры и оценки. Действие нельзя отменить.'
        : 'Delete your account permanently? Your progress, published banners and ratings will be removed. This cannot be undone.');
    } else {
      ok = window.confirm(ru ? 'Удалить аккаунт навсегда?' : 'Delete your account permanently?');
    }
    if (!ok) return;
    const btn = $('acc-delete');
    if (btn) btn.disabled = true;
    try {
      const { error } = await sb.rpc('delete_my_account');
      if (error) throw error;
      try {
        const ks = [];
        for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('gh:acc:') === 0) ks.push(k); }
        ks.forEach(k => localStorage.removeItem(k));
      } catch (e) { /* локальный кэш не очистился: серверные данные уже удалены */ }
      try { await sb.auth.signOut({ scope: 'local' }); } catch (e) { /* сессия уже недействительна после удаления пользователя */ }
      toast(ru ? 'Аккаунт удалён' : 'Account deleted');
      setTimeout(() => location.reload(), 600);
    } catch (e) {
      console.error('[acc-delete] rpc failed', e);
      toast(ru ? 'Не удалось удалить аккаунт. Попробуйте ещё раз.' : 'Could not delete the account. Please try again.');
      if (btn) btn.disabled = false;
    }
  }

  async function doLogout() {
    try { flushOnExit(); } catch (e) { /* flushOnExit при выходе не успел — локально всё сохранено, облако доберёт при входе */ }
    dirty.clear(); dead.clear();
    /* UI отпускаем сразу, не дожидаясь сети: раньше ожидание signOut выглядело как «выйти нельзя».
       Дальше signOut с таймаутом; при таймауте токен сносим локально, чтобы вход не воскрес после перезагрузки. */
    forgetSession(); user = null; accessToken = null;
    wipeLocalProgress(); // гостевой прогресс не сохраняется: после выхода валюты снова 100 000
    render(); setHint(accT('Вы вышли. Гостевой прогресс не сохраняется: валюты снова 100 000.','You signed out. Guest progress is not saved: currencies are back to 100,000.'));
    let signedOut = false;
    try {
      if (sb && sb.auth) await Promise.race([
        sb.auth.signOut().then(() => { signedOut = true; }),
        new Promise(r => setTimeout(r, 2500))
      ]);
    } catch (e) { /* signOut не ответил за 2.5 с или упал — ниже чистим токены вручную */ }
    if (!signedOut) {
      try { Object.keys(localStorage).filter(k => /^sb-.*auth-token/.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) { /* токены из localStorage не вычистились — сессия может подняться при следующем входе */ }
    }
    setTimeout(() => location.reload(), 350);
  }

  async function doBindEmail() {
    if (!user) { setHint(accT('Сначала дождитесь подтверждённого входа (нужна сеть): сохранённый вход этого устройства покажет настройки, но привязать почту можно только с живой сессией.','Wait for a confirmed sign-in (network needed): a saved device sign-in shows settings, but linking email requires a live session.')); return; }
    const v = $('acc-email') ? $('acc-email').value.trim() : '';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { setHint(accT('Похоже, это не почта.','That does not look like an email.')); return; }
    setHint(accT('отправляем письмо…','Sending the email…'));
    try {
      const { error } = await sb.auth.updateUser({ email: v });
      if (error) { setHint(errText(error)); return; }
      setHint(accT('Письмо отправлено на ' + v + '. Перейди по ссылке. После подтверждения вход возможен по этой почте.','Email sent to ' + v + '. Follow the link. After confirming, you can sign in with this email.'));
    } catch (e) { setHint(errText(e)); }
  }

  /* ---------- запуск ---------- */
  let accMode = 'login'; // 'login' | 'register' — у формы два разных состояния (см. setAccMode)
  function setAccMode(m) {
    accMode = m === 'register' ? 'register' : 'login';
    const reg = accMode === 'register';
    const t = $('acc-mode-title'), sub = $('acc-mode-sub'), lab = $('acc-mode-nick-label'), submit = $('acc-submit'), bl = $('acc-mode-login'), br = $('acc-mode-register');
    if (t) t.textContent = accT(reg ? 'Регистрация' : 'Вход в аккаунт', reg ? 'Register' : 'Sign in');
    if (sub) sub.textContent = reg
      ? accT('Придумайте ник и пароль. Почту можно привязать позже в настройках аккаунта: для входа по почте', 'Choose a nickname and password. You can link an email later in account settings: to sign in by email')
      : accT('Войдите по нику или привязанной почте: прогресс подгрузится из облака', 'Sign in with a nickname or linked email: your progress loads from the cloud');
    if (lab) lab.textContent = accT(reg ? 'Ник для нового аккаунта' : 'Ник или почта', reg ? 'Nickname for the new account' : 'Nickname or email');
    if (submit) submit.textContent = accT(reg ? 'Создать аккаунт' : 'Войти', reg ? 'Create account' : 'Sign in');
    if (bl) { bl.classList.toggle('primary', !reg); bl.classList.toggle('ghost', reg); }
    if (br) { br.classList.toggle('primary', reg); br.classList.toggle('ghost', !reg); }
    const nickEl = $('acc-nick'); if (nickEl) nickEl.placeholder = reg ? accT('например, arow (латиница, 3–20)','e.g. arow (latin, 3–20)') : accT('ник или you@mail.com','nickname or you@mail.com');
    const passEl = $('acc-pass'); if (passEl) passEl.autocomplete = reg ? 'new-password' : 'current-password';
  }
  function wire() {
    if (!$('acc-submit')) return;
    $('acc-submit').addEventListener('click', () => doLogin(accMode === 'register'));
    if ($('acc-mode-login')) $('acc-mode-login').addEventListener('click', () => setAccMode('login'));
    if ($('acc-mode-register')) $('acc-mode-register').addEventListener('click', () => setAccMode('register'));
    document.querySelectorAll('.acc-logout-btn').forEach(b => b.addEventListener('click', doLogout));
    const delBtn = $('acc-delete'); if (delBtn) delBtn.addEventListener('click', doDeleteAccount);
    setAccMode('login');
    $('acc-email-btn').addEventListener('click', doBindEmail);
    const nl = $('acc-newsletter');
    if (nl) nl.addEventListener('change', async () => {
      const on = !!nl.checked;
      localSet('sb-newsletter', on ? '1' : '0');
      setHint(on ? accT('включаем рассылку…','enabling newsletter…') : accT('выключаем рассылку…','disabling newsletter…'));
      try {
        const { error } = await sb.auth.updateUser({ data: { newsletter: on } });
        if (error) { setHint(accT('Не удалось сохранить настройку рассылки: ','Could not save the newsletter setting: ') + errText(error)); return; }
        setHint(on ? accT('Рассылка новостей включена ✓. Отписаться можно здесь же в любой момент.','Newsletter enabled ✓. Unsubscribe here anytime.') : accT('Рассылка выключена ✓','Newsletter disabled ✓'));
      } catch (e) { setHint(errText(e)); }
    });
    ['acc-nick', 'acc-pass'].forEach(id => {
      const el = $(id);
      if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(accMode === 'register'); });
    });
  }

  /* отладочный доступ (не мешает работе) + ворота этапа 4а для мастерской */
  try {
    window.__acc = {
      get dirty() { return [...dirty]; }, get dead() { return [...dead]; }, flush, fullSync: () => fullSync(false),
      nick: () => (user ? nickOf(user) : cachedNick),
      loggedIn: () => hasLocalLogin(),
      /* Сброс из настроек: свежее состояние пишется локально, метки времени обновляются СРАЗУ
         (локальное свежее обязано выигрывать у облака при следующем синке), затем отправка в облако
         ВЫЖИДАЕТСЯ с проверкой результата. Раньше ключи просто удалялись и страница перезагружалась
         раньше DELETE-запроса: облако хранило старое, второй девайс при входе поднимал его обратно,
         а первый после обновления получал воскрешённые данные. Если живой сессии нет (кэш устройства
         без сети / протух токен) — сначала пробуем восстановить сессию через getSession. */
      applyReset: async (fresh, delKeys) => {
        const dbg = d => { try { sessionStorage.setItem('acc-reset-debug', JSON.stringify(d)); } catch (e) { /* дебаг сброса в sessionStorage не записался — молчим */ } };
        if (!sb) { dbg({ stage: 'no-sb' }); return false; }
        try {
          if (!user) {
            try {
              let sess = (await sb.auth.getSession()).data?.session || null;
              if (!sess) sess = (await sb.auth.refreshSession()).data?.session || null; // протухший токен ещё мог не подтянуться после перезагрузки
              if (sess) { user = sess.user; accessToken = sess.access_token; rememberSession(user); }
            } catch (e) { /* сессию в applyReset не восстановили — ниже ветка работы без неё */ }
          }
          const now = new Date().toISOString();
          Object.keys(fresh || {}).forEach(k => { try { localStorage.setItem(k, fresh[k]); } catch (e) { /* localStorage недоступен/переполнен — ключ при сбросе пропущен */ } });
          (delKeys || []).forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* localStorage недоступен — ключ не удалён при сбросе */ } });
          const st = loadState();
          Object.keys(fresh || {}).forEach(k => { st[k] = now; dirty.delete(k); dead.delete(k); });
          (delKeys || []).forEach(k => { delete st[k]; dirty.delete(k); dead.delete(k); });
          saveState(st);
          setLocalEpoch(now);
          if (!user) { dbg({ stage: 'no-user', freshKeys: Object.keys(fresh || {}), delKeys: delKeys || [] }); return false; } // живой сессии нет — облако не обновим; метки уже стоят, локальное свежее не проиграет облаку при следующем входе
          const rows = Object.keys(fresh || {}).map(k => ({ key: k, value: fresh[k], updated_at: now }));
          rows.push({ key: EPOCH_KEY, value: JSON.stringify({ at: now }), updated_at: now }); // эпоха сброса: другие устройства примут это состояние и не затрут его своим старым
          let ok = true;
          if (rows.length) {
            const res = await Promise.race([
              sb.from('saves').upsert(rows, { onConflict: 'user_id,key' }),
              new Promise(r => setTimeout(() => r({ error: new Error('timeout') }), 8000))
            ]);
            if (!res || res.error) { ok = false; dbg({ stage: 'upsert-error', err: String((res && res.error && (res.error.message || res.error.code)) || 'no-result'), rows: rows.length }); }
          }
          if (ok) {
            for (const k of (delKeys || [])) {
              const res = await Promise.race([
                sb.from('saves').delete().eq('key', k),
                new Promise(r => setTimeout(() => r({ error: new Error('timeout') }), 8000))
              ]);
              if (!res || res.error) ok = false;
            }
          }
          dbg({ stage: 'done', ok, rows: Object.keys(fresh || {}).length, del: (delKeys || []).length });
          return ok;
        } catch (e) { dbg({ stage: 'exception', err: String(e && e.message || e).slice(0, 200) }); return false; }
      },
      /* true — действие разрешено; false — подсказали и увели на страницу аккаунта */
      require: () => {
        if (hasLocalLogin()) return true;
        const ru = !(typeof G !== 'undefined' && G.lang === 'en'); // G объявлена let-ом в 02, window.G не существует
        try {
          if (typeof toast === 'function') toast(ru
            ? 'Сначала войдите в аккаунт: установка, скачивание и своя мастерская: после входа. Каталог можно смотреть без входа.'
            : 'Sign in first: installing, downloading and your workshop require an account. The catalog stays browsable without signing in.');
        } catch (e) { /* тост о входе не показался — редирект на #/account уже задан */ }
        location.hash = '#/account';
        return false;
      },
      /* этап 5: доступ к клиенту и сессии для онлайн-мастерской */
      sb: () => sb,
      uid: () => (user ? user.id : null),
      token: () => accessToken
    };
  } catch (e) { /* инициализация модуля аккаунта не завершилась — работаем гостем без синка */ }

  if (sb) {
    wire();
    guestTopUp();
    render(); // сразу показываем ник из кэша
  let _accLang = (typeof G !== 'undefined' && G.lang) || 'ru';
  setInterval(() => { const cur = (typeof G !== 'undefined' && G.lang) || 'ru'; if (cur !== _accLang) { _accLang = cur; paintNav(); setAccMode(accMode); render(); } }, 900); // хвост этого устройства, серверную проверку делаем в фоне ниже
    sb.auth.onAuthStateChange((event, session) => {
      user = (session && session.user) || null;
      accessToken = (session && session.access_token) || null;
      /* Только первый явный вход с этого устройства (флага сессии ещё нет): при обычном восстановлении
         сессии SIGNED_IN может прилетать после каждого F5 — без флага-проверки wipe+fullSync давал бесконечный reload-цикл. */
      if (user && event === 'SIGNED_IN' && !guestResetDone && !localGet(SESSION_FLAG)) { discardGuestProgress(); guestResetDone = true; }
      if (user) rememberSession(user);
      if (event === 'SIGNED_OUT') forgetSession();
      render();
      if (event === 'SIGNED_IN' && user) fullSync(false);
    });
    // вернулись на страницу с сохранённым входом — тихо сверяемся с облаком
    sb.auth.getSession().then(({ data }) => {
      if (data && data.session) {
        user = data.session.user; accessToken = data.session.access_token;
        rememberSession(user);
        render(); fullSync(false);
      } else {
        render(); // сессии нет — кэш устройства сохраняет ник и локальный доступ (офлайн-режим)
      }
    }).catch(() => { render(); });
    /* Уже открытое устройство должно узнавать о сбросах с других девайсов: тихий опрос облака
       раз в 2 минуты на видимой странице + сразу при возврате на экран. fullSync сам проверит эпоху
       сброса и при необходимости примет облако целиком, не затёртое локальным старым состоянием. */
    setInterval(() => { if (user && !dirty.size && document.visibilityState === 'visible') { try { fullSync(false); } catch (e) { /* полный синк по таймеру не удался — повторит следующий интервал */ } } }, 120000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && user) { try { fullSync(false); } catch (e) { /* полный синк при возврате на вкладку не удался — повторит следующий интервал */ } } });
  } else {
    wire();
    guestTopUp();
    render();
    setStatus(accT('модуль аккаунта не загрузился','Account module failed to load'));
  }
})();
