/* GACHA-HUB-FILE: аккаунт (вход/регистрация) + синхронизация данных через Supabase
   Как устроено:
   - вход по «ник + пароль»: ник превращается в скрытый адрес почты {ник}@users.gacha-hub.app,
     уникальность ника обеспечивается самой почтой (два одинаковых ника = один адрес = отказ);
   - почту можно привязать позже — тогда вход возможен и по ней;
   - синхронизация: ВСЕ записи localStorage (кроме служебных ключей sb-… и supabase.…) держатся
     и в облаке (таблица saves: ключ → текстовое значение → время изменения);
   - при входе: грязное отправляется наверх, потом приходит облако; где время новее — то и выигрывает;
     если применились чужие изменения — страница перезагружается с обновлёнными данными;
   - офлайн: всё локально работает как раньше, отправка отложится до сети.
   Любая ошибка здесь НИКОГДА не ломает приложение — только показывает статус. */
(function () {
  'use strict';
  const REF = 'xrqzabsrlglwxzctnydt';
  const URL_ = 'https://' + REF + '.supabase.co';
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhycXphYnNybGdsd3h6Y3RueWR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgxMzIzNjMsImV4cCI6MjExMzcwODM2M30.rgAzlSpObnCDMAjY3j7RhJtYpnqLt-p2o5Ix44nW3FU';
  const EMAIL_DOMAIN = 'users.gacha-hub.app';
  const SKIP = k => k.startsWith('sb-') || k.startsWith('supabase.');
  const SYNC_STATE = 'sb-sync-state'; // метки «когда последний раз отправляли» (сами не синхронизируются)

  let sb = null, user = null, accessToken = null;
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
  const localSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  function loadState() { try { return JSON.parse(localGet(SYNC_STATE) || '{}'); } catch (e) { return {}; } }
  function saveState(s) { localSet(SYNC_STATE, JSON.stringify(s)); }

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
  } catch (e) {}

  function schedule(ms) {
    if (timer) clearTimeout(timer);
    if (user) setSync('изменения ждут отправки…');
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
        rows.push({ key: k, value: raw, updated_at: now });
        st[k] = now;
      }
      if (rows.length) {
        const ok = await pushRows(rows);
        if (ok) { rows.forEach(r => dirty.delete(r.key)); saveState(st); }
      }
      setSync(dirty.size ? 'ждёт отправки: ' + dirty.size : 'синхронизировано ✓');
    } catch (e) { setSync('ошибка отправки — повторим позже'); }
  }

  /* Сохранение при закрытии страницы: keepalive-запрос (если влезает в лимит) */
  function flushOnExit() {
    if (!sb || !user || (!dirty.size && !dead.size)) return;
    const now = new Date().toISOString();
    try {
      const rows = [];
      for (const k of dirty) { const raw = localGet(k); if (raw != null) rows.push({ key: k, value: raw, updated_at: now }); }
      if (rows.length) {
        fetch(URL_ + '/rest/v1/saves?on_conflict=user_id,key', {
          method: 'POST', keepalive: true,
          headers: {
            apikey: KEY, Authorization: 'Bearer ' + accessToken,
            'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates'
          },
          body: JSON.stringify(rows)
        }).catch(() => {});
      }
      if (dead.size) {
        fetch(URL_ + '/rest/v1/saves?key=in.' + encodeURIComponent('(' + [...dead].join(',') + ')'), {
          method: 'DELETE', keepalive: true,
          headers: { apikey: KEY, Authorization: 'Bearer ' + accessToken }
        }).catch(() => {});
      }
    } catch (e) {}
  }
  addEventListener('pagehide', flushOnExit);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { flushOnExit(); } });

  /* ---------- слияние при входе ---------- */
  let syncing = false;
  async function fullSync(seed) {
    if (!sb || !user || syncing) return;
    syncing = true;
    setSync('синхронизация…');
    try { await fullSyncInner(seed); } finally { syncing = false; }
  }
  async function fullSyncInner(seed) {
    try {
      await flush(); // сначала — всё локальное
      const { data: rows, error } = await sb.from('saves').select('key,value,updated_at');
      if (error) { setSync('ошибка связи — отправим при следующем входе'); return; }
      const st = loadState();
      const cloud = new Map((rows || []).map(r => [r.key, r]));
      if (seed || cloud.size === 0) {
        // нового пользователя/пустое облако — засеиваем текущим состоянием
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && !SKIP(k)) dirty.add(k);
        }
        await flush();
        setSync(dirty.size ? 'ждёт отправки: ' + dirty.size : 'синхронизировано ✓');
        return;
      }
      let applied = 0;
      for (const r of cloud.values()) {
        if (SKIP(r.key)) continue;
        const local = localGet(r.key);
        const cloudRaw = typeof r.value === 'string' ? r.value : JSON.stringify(r.value);
        if (local === cloudRaw) continue;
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
      if (applied) { setSync('данные обновлены из облака ✓'); setTimeout(() => location.reload(), 700); }
      else setSync('синхронизировано ✓');
    } catch (e) { setSync('синхронизация отложена — повторим позже'); }
  }

  /* ---------- статусы и вид ---------- */
  function setSync(t) { const el = $('acc-sync'); if (el) el.textContent = t; }
  function setHint(t) { const el = $('acc-hint'); if (el) el.innerHTML = '<small>' + t + '</small>'; }
  function setStatus(t) { const el = $('acc-status'); if (el) el.innerHTML = '<small>' + t + '</small>'; }

  function render() {
    const guest = $('acc-guest'), member = $('acc-member');
    if (!guest || !member) return;
    if (!sb) { setStatus('аккаунт недоступен (нет модуля)'); return; }
    if (user) {
      guest.hidden = true; member.hidden = false;
      const nick = (user.user_metadata && user.user_metadata.username) || user.email || '—';
      const nameEl = $('acc-name');
      if (nameEl) nameEl.textContent = nick + (String(user.email || '').endsWith('gacha-hub.app') ? '' : ' · почта привязана');
      setSync('синхронизировано ✓');
    } else {
      guest.hidden = false; member.hidden = true;
    }
  }

  function errText(e) {
    const m = String((e && e.message) || e || '');
    if (/Invalid login credentials/i.test(m)) return 'Неверный ник или пароль. Если привязана почта — войди по ней.';
    if (/already registered/i.test(m)) return 'Такой ник уже занят.';
    if (/Password should be/i.test(m)) return 'Пароль слишком простой (минимум 6 символов).';
    if (/rate limit/i.test(m)) return 'Слишком много попыток — подожди минуту.';
    if (/fetch|network|Failed to fetch/i.test(m)) return 'Нет сети — проверь подключение.';
    return m.slice(0, 120) || 'Неизвестная ошибка.';
  }

  /* ---------- действия ---------- */
  async function doLogin(register) {
    const nick = $('acc-nick') ? $('acc-nick').value : '';
    const pass = $('acc-pass') ? $('acc-pass').value : '';
    if (!validNick(nick)) { setStatus('Ник: буквы/цифры/_/-, длина 3–20 (без пробелов и кириллицы).'); return; }
    if (!pass || pass.length < 6) { setStatus('Пароль — минимум 6 символов.'); return; }
    setStatus(register ? 'создаём аккаунт…' : 'входим…');
    try {
      if (register) {
        const { data, error } = await sb.auth.signUp({
          email: emailOf(nick), password: pass, options: { data: { username: slug(nick) } }
        });
        if (error) { setStatus(errText(error)); return; }
        if (!data.session) { setStatus('Аккаунт создан — подтверди почту и войди.'); return; }
        setStatus('аккаунт создан ✓');
        await fullSync(true); // засеиваем облако текущим прогрессом
      } else {
        const { error } = await sb.auth.signInWithPassword({ email: emailOf(nick), password: pass });
        if (error) { setStatus(errText(error)); return; }
        setStatus('вы вошли ✓');
      }
    } catch (e) { setStatus(errText(e)); }
  }

  async function doLogout() {
    try { flushOnExit(); await sb.auth.signOut(); } catch (e) {}
    dirty.clear(); dead.clear();
    render(); setHint('Пока не вошли — данные локальные.');
  }

  async function doBindEmail() {
    const v = $('acc-email') ? $('acc-email').value.trim() : '';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { setHint('Похоже, это не почта.'); return; }
    setHint('отправляем письмо…');
    try {
      const { error } = await sb.auth.updateUser({ email: v });
      if (error) { setHint(errText(error)); return; }
      setHint('Письмо отправлено на ' + v + ' — перейди по ссылке. После подтверждения вход возможен по этой почте.');
    } catch (e) { setHint(errText(e)); }
  }

  /* ---------- запуск ---------- */
  function wire() {
    if (!$('acc-login')) return;
    $('acc-login').addEventListener('click', () => doLogin(false));
    $('acc-register').addEventListener('click', () => doLogin(true));
    $('acc-logout').addEventListener('click', doLogout);
    $('acc-email-btn').addEventListener('click', doBindEmail);
    ['acc-nick', 'acc-pass'].forEach(id => {
      const el = $(id);
      if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(false); });
    });
  }

  /* отладочный доступ (не мешает работе) */
  try { window.__acc = { get dirty() { return [...dirty]; }, get dead() { return [...dead]; }, flush, fullSync: () => fullSync(false) }; } catch (e) {}

  if (sb) {
    wire();
    sb.auth.onAuthStateChange((event, session) => {
      user = (session && session.user) || null;
      accessToken = (session && session.access_token) || null;
      render();
      if (event === 'SIGNED_IN' && user) fullSync(false);
    });
    // вернулись на страницу с сохранённым входом — тихо сверяемся с облаком
    sb.auth.getSession().then(({ data }) => {
      if (data && data.session) {
        user = data.session.user; accessToken = data.session.access_token;
        render(); fullSync(false);
      }
    }).catch(() => {});
  } else {
    wire();
    setStatus('модуль аккаунта не загрузился');
  }
})();
