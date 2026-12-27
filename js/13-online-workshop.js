/* Этап 5: общая (онлайн) мастерская.
   - Каталог опубликованных баннеров (Supabase pub_banners, approved+public), гость смотрит.
   - Публикация: автор выбирает «для всех» или «только по ссылке»; оба режима — после модерации.
     Картинки уходят файлами на Discord (Edge Function dsc-upload от имени бота), в баннере
     остаются ссылки вида dsc:<message_id>:<attachment_id>:<filename>; свежие CDN-ссылки
     выдаёт dsc-url (подписанные ссылки Discord короткоживущие, в базу не пишутся).
   - Установка/скачивание — только после входа (requireAccount), картинки скачиваются
     в IndexedDB тем же путём, что импорт JSON-баннера.
   Никогда не ломает страницу: все сетевые ветки в try/catch. */
(function () {
  'use strict';

  function ru() { return !(typeof G !== 'undefined' && G.lang === 'en'); }
  function acc() { return window.__acc || null; }
  function sb() { var a = acc(); return a && a.sb ? a.sb() : null; }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (ch) {
      var r = Math.random() * 16 | 0, v = ch === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  /* --- кэш свежих discord-ссылок; dscUrl() использует imgOf (js/02) --- */
  var urlCache = new Map();
  window.dscUrl = function (ref) { return urlCache.get(ref) || ''; };

  function fnHeaders(json) {
    var c = sb(), a = acc(), h = { apikey: c ? c.supabaseKey : '' };
    var tok = a && a.token ? a.token() : null;
    h.Authorization = 'Bearer ' + (tok || (c ? c.supabaseKey : ''));
    if (json) h['Content-Type'] = 'application/json';
    return h;
  }
  function fnBase() { var c = sb(); return c ? c.supabaseUrl : ''; }

  async function resolveRefs(refs) {
    var need = [...new Set((refs || []).filter(function (r) {
      return typeof r === 'string' && r.indexOf('dsc:') === 0 && !urlCache.has(r);
    }))];
    if (!need.length || !fnBase()) return;
    for (var i = 0; i < need.length; i += 200) {
      try {
        var r = await fetch(fnBase() + '/functions/v1/dsc-url', {
          method: 'POST', headers: fnHeaders(true), body: JSON.stringify({ refs: need.slice(i, i + 200) })
        });
        var j = await r.json().catch(function () { return {}; });
        if (j && j.urls) for (var k in j.urls) urlCache.set(k, j.urls[k]);
      } catch (e) { /* картинки просто не покажутся */ }
    }
  }

  async function uploadFiles(files) {
    var fd = new FormData();
    files.forEach(function (f) { fd.append('file', f, f.name); });
    var r = await fetch(fnBase() + '/functions/v1/dsc-upload', { method: 'POST', headers: fnHeaders(false), body: fd });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) throw new Error(j.error || ('upload ' + r.status));
    return j.refs || {};
  }

  function collectRefs(def) {
    var s = new Set();
    ((def && def.items) || []).forEach(function (it) {
      if (it && typeof it.img === 'string' && it.img.indexOf('dsc:') === 0) s.add(it.img);
    });
    if (def && typeof def.bg === 'string' && def.bg.indexOf('dsc:') === 0) s.add(def.bg); // этап 6: фон
    return [...s];
  }
  function imgSrcOf(img) {
    if (!img) return '';
    return img.indexOf('dsc:') === 0 ? (urlCache.get(img) || '') : img;
  }
  function coverItem(def) {
    var items = (def && def.items) || [];
    return items.find(function (x) { return x.feat && x.r === 'top'; }) || items.find(function (x) { return x.r === 'top'; }) || items[0] || null;
  }
  function blobToDataUrl(blob) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { res(fr.result); };
      fr.onerror = function () { rej(new Error('read')); };
      fr.readAsDataURL(blob);
    });
  }
  async function expandDsc(def) {
    var copy = boardClone(def || {});
    var refs = collectRefs(copy);
    await resolveRefs(refs);
    for (var ref of refs) {
      var url = urlCache.get(ref);
      if (!url) throw new Error(ru() ? 'Ссылка на картинку недоступна' : 'Image link unavailable');
      var r = await fetch(url);
      if (!r.ok) throw new Error('image ' + r.status);
      var du = await blobToDataUrl(await r.blob());
      (copy.items || []).forEach(function (it) { if (it.img === ref) it.img = du; });
    }
    return copy;
  }
  async function dataUrlToFile(u, name) {
    var r = await fetch(u);
    var b = await r.blob();
    return new File([b], name, { type: b.type || 'image/webp' });
  }
  function extOf(dataUrl) {
    var m = String(dataUrl).match(/^data:(image\/[\w+.-]+);/);
    var t = m ? m[1] : 'image/webp';
    return t === 'image/png' ? '.png' : t === 'image/jpeg' ? '.jpg' : t === 'image/gif' ? '.gif' : '.webp';
  }
  function statusText(s) {
    return s === 'approved' ? (ru() ? 'Опубликован' : 'Published')
      : s === 'rejected' ? (ru() ? 'Отклонён' : 'Rejected')
      : (ru() ? 'На модерации' : 'Pending moderation');
  }
  function statusCls(s) { return s === 'approved' ? 'ok' : s === 'rejected' ? 'bad' : 'wait'; }
  function gameTitle(tpl) { return (typeof GAMES !== 'undefined' && GAMES[tpl] && GAMES[tpl].title) || tpl; }
  function bgStyleOf(b) { // этап 6, 10e: единственный источник фона баннера — bannerBgCSS (js/04)
    if (typeof bannerBgCSS === 'function') { try { return bannerBgCSS(b || {}); } catch (e) { /* битый вход: фолбэк ниже = bannerBgCSS({}) */ } }
    return 'background-image:linear-gradient(120deg,#c8972b,#2b1d05)';
  }
  function starsText(row) { // этап 6: компактная строка рейтинга для карточек
    var cnt = row.rating_count || 0, sum = row.rating_sum || 0;
    if (!cnt) return '★ —';
    var avg = sum / cnt;
    var full = Math.round(avg);
    var st = '';
    for (var i = 1; i <= 5; i++) st += (i <= full ? '★' : '☆');
    return st + ' ' + avg.toFixed(1) + ' (' + cnt + ')';
  }
  function dateOf(x) { try { return new Date(x).toLocaleDateString(ru() ? 'ru-RU' : 'en-US'); } catch (e) { return ''; } }
  function linkUrlOf(row) {
    return location.origin + location.pathname + '#/custom/shared/' + row.link_token;
  }
  function rememberToken(row) {
    var tk = row && row.link_token;
    if (!tk) { try { tk = sessionStorage.getItem('gh-pub-token'); } catch (e) { /* sessionStorage недоступен (приватный режим) — токен публичной ссылки не сохранился */ } }
    if (tk) { try { sessionStorage.setItem('gh-pub-token', tk); } catch (e) { /* sessionStorage недоступен (приватный режим) — токен публичной ссылки не записан */ } }
    // гейт входа: после логина превью должно открыться повторно — снимаем флаг «уже открыто»
    if (tk && typeof tokenHandled !== 'undefined') delete tokenHandled[tk];
  }
  async function copyText(txt) {
    try { await navigator.clipboard.writeText(txt); return true; } catch (e) { /* Clipboard API отказал (нет HTTPS/фокуса) — ниже фолбэк через textarea */ }
    try {
      var ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta); ta.select();
      var ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
  }
  async function confirmDlg(msg) {
    if (typeof transferConfirm === 'function') return transferConfirm(msg);
    return window.confirm(msg);
  }

  /* --- модалки в стилистике ws-preview --- */
  function openModal(html) {
    var v = document.createElement('div');
    v.className = 'ws-preview'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true');
    v.innerHTML = '<div class="ws-preview-box">' + html + '</div>';
    document.body.appendChild(v);
    var old = document.activeElement;
    var close = function () {
      if (v.classList.contains('closing')) return;
      v.classList.add('closing');
      setTimeout(function () {
        v.remove();
        if (old && old.isConnected) { try { old.focus({ preventScroll: true }); } catch (e) { /* возврат фокуса из модалки не удался — не критично */ } }
      }, 180);
    };
    v.addEventListener('click', function (e) {
      if (e.target === v || e.target.closest('[data-pwclose]')) close();
    });
    v.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
    });
    var f = v.querySelector('button, input');
    if (f) { try { f.focus({ preventScroll: true }); } catch (e) { /* фокус первого элемента модалки не встал — не критично */ } }
    return { el: v, close: close };
  }

  /* --- состояние общей мастерской --- */
  var rowsById = new Map();
  var state = { q: '', tpl: 'all', tag: 'all', sort: 'new', shown: 24, booted: false, admin: false, adminChecked: false, tagsLoaded: false, author: null, authorNick: '' };
  var tokenHandled = {};

  function rootEl() { return document.getElementById('shared-workshop'); }

  function boot() {
    var root = rootEl();
    if (!root || state.booted) return;
    state.booted = true;
    root.innerHTML =
      '<header class="unified-intro"><div><small>GACHA HUB / SHARED WORKSHOP</small><h2>' + (ru() ? 'Общая мастерская' : 'Shared workshop') + '</h2><p>' +
      (ru() ? 'Баннеры других игроков. Смотреть можно без входа; установка и скачивание: после входа. Публичные баннеры проходят модерацию и доступны только SFW.'
            : 'Other players\u2019 banners. Browsing is free; installing and downloading require sign-in. Public banners are moderated and must be SFW.') +
      '</p></div><span class="local-badge">' + (ru() ? 'ОНЛАЙН' : 'ONLINE') + '</span></header>' +
      '<div id="pw-mod-wrap"></div><div id="pw-mine-wrap"></div>' +
      '<div class="ws-toolbar">' +
      '<input id="pw-search" type="search" placeholder="' + (ru() ? 'Поиск баннера, автора или тега' : 'Search banner, author or tag') + '" aria-label="' + (ru() ? 'Поиск' : 'Search') + '">' +
      '<select id="pw-game" aria-label="' + (ru() ? 'Игра' : 'Game') + '">' +
      '<option value="all">' + (ru() ? 'Все игры' : 'All games') + '</option><option value="genshin">Genshin Impact</option><option value="zzz">Zenless Zone Zero</option><option value="nte">Neverness to Everness</option></select>' +
      '<select id="pw-tag" aria-label="' + (ru() ? 'Тег' : 'Tag') + '"><option value="all">' + (ru() ? 'Все теги' : 'All tags') + '</option></select>' +
      '<select id="pw-sort" aria-label="' + (ru() ? 'Сортировка' : 'Sort') + '">' +
      '<option value="new">' + (ru() ? 'Сначала новые' : 'Newest first') + '</option><option value="pop">' + (ru() ? 'Популярные' : 'Most installed') + '</option><option value="best">' + (ru() ? 'Лучшие (по оценкам)' : 'Best rated') + '</option></select>' +
      '<button type="button" class="ws-tool" id="pw-refresh">' + (ru() ? 'Обновить' : 'Refresh') + '</button></div>' +
      '<div class="ws-intro"><h3>' + (ru() ? 'Каталог' : 'Catalog') + '</h3><small id="pw-count"></small><span id="pw-author-chip"></span></div>' +
      '<div id="pw-grid" class="ws-grid"></div>' +
      '<button type="button" class="ws-tool" id="pw-more" hidden>' + (ru() ? 'Показать ещё' : 'Show more') + '</button>';

    var search = root.querySelector('#pw-search');
    search.addEventListener('input', function () { state.q = search.value.trim(); state.shown = 24; loadCatalog(); });
    root.querySelector('#pw-game').addEventListener('change', function (e) { state.tpl = e.target.value; state.shown = 24; loadCatalog(); });
    root.querySelector('#pw-tag').addEventListener('change', function (e) { state.tag = e.target.value; state.shown = 24; loadCatalog(); });
    root.querySelector('#pw-sort').addEventListener('change', function (e) { state.sort = e.target.value; state.shown = 24; loadCatalog(); });
    root.querySelector('#pw-refresh').addEventListener('click', function () { loadAll(); });
    root.querySelector('#pw-more').addEventListener('click', function () { state.shown += 24; loadCatalog(); });
    root.addEventListener('click', onSharedClick);
  }

  function ensureSkeleton() {
    var root = rootEl();
    if (!root) return null;
    if (!root.querySelector('#pw-grid')) { state.booted = false; boot(); }
    return rootEl();
  }

  function cardHtml(row) {
    var b = row.banner || {};
    var item = coverItem(b);
    var img = item ? imgSrcOf(item.img) : '';
    var tags = (row.tags && row.tags.length)
      ? '<div class="ws-tags">' + row.tags.map(function (x) { return '<button type="button" class="ws-tagchip" data-pw="tag" data-tag="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>'
      : '';
    return '<article class="ws-card"><div class="ws-cover" style="' + esc(bgStyleOf(b)) + '">' +
      (img ? '<img src="' + esc(img) + '" alt="" onerror="this.remove()">' : '') +
      '<span class="ws-stamp">' + (ru() ? 'ГОТОВО' : 'READY') + '</span>' +
      '<span>' + esc(gameTitle(row.tpl)) + (b.board72 ? ' · 72' : '') + '</span></div>' +
      '<div class="ws-card-body"><h4>' + esc(row.name) + '</h4>' +
      '<p>' + (row.owner_nick ? '<button type="button" class="pw-author" data-pw="author" data-id="' + esc(row.owner_id || '') + '" data-nick="' + esc(row.owner_nick) + '">' + esc(row.owner_nick) + '</button>' : '') + '<br>' + ((b.items || []).length) + ' ' + (ru() ? 'наград' : 'items') + ' · ' + (ru() ? 'установок' : 'installs') + ': ' + (row.installs || 0) + ' · ★ ' + esc(starsText(row)) + '</p>' +
      tags +
      '<div class="ws-actions">' +
      '<button type="button" data-pw="preview" data-id="' + esc(row.id) + '">' + (ru() ? 'Подробнее' : 'Details') + '</button>' +
      '<button type="button" class="primary" data-pw="install" data-id="' + esc(row.id) + '">' + (ru() ? 'Установить' : 'Install') + '</button>' +
      '<button type="button" data-pw="download" data-id="' + esc(row.id) + '">' + (ru() ? 'Скачать JSON' : 'Download JSON') + '</button>' +
      '</div></div></article>';
  }

  async function loadCatalog() {
    var root = ensureSkeleton(); if (!root) return;
    var grid = root.querySelector('#pw-grid'), count = root.querySelector('#pw-count'), more = root.querySelector('#pw-more');
    var c = sb();
    if (!c) {
      grid.innerHTML = '<div class="ws-empty"><h3>' + (ru() ? 'Онлайн недоступен' : 'Online unavailable') + '</h3></div>';
      if (more) more.hidden = true;
      return;
    }
    try {
      var cleanQ = state.q ? state.q.replace(/[%(),{}]/g, '').trim() : '';
      var rpcRes = await c.rpc('pub_catalog', {
        p_sort: state.sort || 'new',
        p_tpl: state.tpl !== 'all' ? state.tpl : null,
        p_tag: state.tag !== 'all' ? state.tag : null,
        p_author: state.author || null,
        p_q: cleanQ || null,
        p_limit: state.shown + 1,
        p_offset: 0
      });
      if (rpcRes.error) throw rpcRes.error;
      var res = { data: rpcRes.data || [] };
      if (res.error) throw res.error;
      var rows = res.data || [];
      var hasMore = rows.length > state.shown;
      rows = rows.slice(0, state.shown);
      rows.forEach(function (r) { if (!r.status) r.status = 'approved'; rowsById.set(r.id, r); }); // RPC-каталог: только approved
      var refs = [];
      rows.forEach(function (r) { var it = coverItem(r.banner); if (it) refs.push(it.img); if (r.banner && r.banner.bg && r.banner.bg.indexOf('dsc:') === 0) refs.push(r.banner.bg); });
      await resolveRefs(refs);
      grid.innerHTML = rows.length ? rows.map(cardHtml).join('')
        : '<div class="ws-empty"><h3>' + (ru() ? 'Каталог пуст' : 'Catalog is empty') + '</h3><p>' + (ru() ? 'Опубликованных баннеров здесь пока нет. Загляните позже или опубликуйте свой из «Моих баннеров».' : 'No published banners yet. Check back later or publish yours from My banners.') + '</p></div>';
      if (count) count.textContent = (ru() ? 'Показано: ' : 'Showing: ') + rows.length + (hasMore ? '+' : '');
      var chip = root.querySelector('#pw-author-chip');
      if (chip) chip.innerHTML = state.author ? ' · <button type="button" class="ws-tagchip" data-pw="authorclear">✕ ' + esc(state.authorNick || (ru() ? 'автор' : 'author')) + '</button>' : '';
      if (more) more.hidden = !hasMore;
    } catch (e) {
      console.error(e);
      grid.innerHTML = '<div class="ws-empty"><h3>' + (ru() ? 'Не удалось загрузить каталог' : 'Could not load catalog') + '</h3><p>' + esc(e && e.message || e) + '</p></div>';
      if (more) more.hidden = true;
    }
  }

  async function loadTagsOnce() {
    if (state.tagsLoaded) return;
    var c = sb(); var sel = rootEl() && rootEl().querySelector('#pw-tag');
    if (!c || !sel) return;
    try {
      var res = await c.from('pub_banners').select('tags').eq('status', 'approved').eq('visibility', 'public').limit(500);
      if (res.error) return;
      var all = [...new Set((res.data || []).flatMap(function (r) { return r.tags || []; }))].sort();
      var cur = sel.value;
      sel.innerHTML = '<option value="all">' + (ru() ? 'Все теги' : 'All tags') + '</option>' +
        all.map(function (x) { return '<option value="' + esc(x) + '">' + esc(x) + '</option>'; }).join('');
      sel.value = all.includes(cur) ? cur : 'all';
      state.tagsLoaded = true;
    } catch (e) { /* теги каталога не подгрузились — фильтр тегов останется пустым, каталог работает */ }
  }

  function mineRowHtml(row) {
    var acts = '<button type="button" data-pw="preview" data-id="' + esc(row.id) + '">' + (ru() ? 'Подробнее' : 'Details') + '</button>';
    if (row.visibility === 'link' && row.link_token) acts += '<button type="button" data-pw="copylink" data-id="' + esc(row.id) + '">' + (ru() ? 'Копировать ссылку' : 'Copy link') + '</button>';
    if (row.status === 'rejected') acts += '<button type="button" class="primary" data-pw="republish" data-id="' + esc(row.id) + '">' + (ru() ? '↩ Переопубликовать' : '↩ Republish') + '</button>';
    acts += '<button type="button" class="ws-danger" data-pw="unpublish" data-id="' + esc(row.id) + '">' + (ru() ? 'Снять' : 'Unpublish') + '</button>';
    return '<div class="pw-row"><div><strong>' + esc(row.name) + '</strong> ' +
      '<span class="pw-status ' + statusCls(row.status) + '">' + statusText(row.status) + '</span> ' +
      '<small>' + (row.visibility === 'link' ? (ru() ? 'только по ссылке' : 'link only') : (ru() ? 'для всех' : 'public')) +
      ' · ' + esc(gameTitle(row.tpl)) + ' · ' + dateOf(row.created_at) + '</small>' +
      (row.status === 'rejected' && row.reject_reason ? '<div class="pw-reject">' + (ru() ? 'Причина отклонения: ' : 'Rejection reason: ') + esc(row.reject_reason) + '</div>' : '') +
      '</div>' +
      '<div class="ws-actions">' + acts + '</div></div>';
  }

  async function loadMine() {
    var r0 = ensureSkeleton();
    var wrap = r0 && r0.querySelector('#pw-mine-wrap');
    if (!wrap) return;
    var a = acc(), c = sb();
    if (!c || !a || !a.loggedIn() || !a.uid()) { wrap.innerHTML = ''; return; }
    try {
      var res = await c.from('pub_banners')
        .select('id,owner_id,owner_nick,name,tpl,tags,visibility,link_token,status,installs,created_at,reject_reason,rating_sum,rating_count,banner')
        .eq('owner_id', a.uid()).order('created_at', { ascending: false });
      if (res.error) throw res.error;
      var rows = res.data || [];
      rows.forEach(function (r) { if (!r.status) r.status = 'approved'; rowsById.set(r.id, r); }); // RPC-каталог: только approved
      wrap.innerHTML = rows.length
        ? '<div class="ws-intro"><h3>' + (ru() ? 'Мои публикации' : 'My publications') + '</h3></div>' + rows.map(mineRowHtml).join('')
        : '';
    } catch (e) { wrap.innerHTML = ''; }
  }

  async function loadMod() {
    var r0 = ensureSkeleton();
    var wrap = r0 && r0.querySelector('#pw-mod-wrap');
    if (!wrap) return;
    var c = sb();
    if (!c) { wrap.innerHTML = ''; return; }
    try {
      if (!state.adminChecked) {
        var r = await c.rpc('is_admin');
        state.admin = !!(r && r.data === true);
        state.adminChecked = true;
      }
      if (!state.admin) { wrap.innerHTML = ''; return; }
      var res = await c.from('pub_banners')
        .select('id,owner_id,owner_nick,name,tpl,tags,visibility,link_token,status,installs,created_at,reject_reason,rating_sum,rating_count,banner')
        .eq('status', 'pending').order('created_at', { ascending: true });
      if (res.error) throw res.error;
      var rows = res.data || [];
      rows.forEach(function (x) { rowsById.set(x.id, x); });
      wrap.innerHTML = '<div class="ws-intro"><h3>' + (ru() ? 'Модерация: очередь' : 'Moderation queue') + '</h3><small>' + rows.length + '</small></div>' +
        (rows.length ? rows.map(function (row) {
          return '<div class="pw-row"><div><strong>' + esc(row.name) + '</strong> <small>' +
            esc(row.owner_nick || '') + ' · ' + (row.visibility === 'link' ? (ru() ? 'только по ссылке' : 'link only') : (ru() ? 'для всех' : 'public')) +
            ' · ' + esc(gameTitle(row.tpl)) + ' · ' + dateOf(row.created_at) +
            '<br>SFW · ' + (ru() ? 'нет несовершеннолетних' : 'no minors') + '</small></div>' +
            '<div class="ws-actions">' +
            '<button type="button" data-pw="preview" data-id="' + esc(row.id) + '">' + (ru() ? 'Подробнее' : 'Details') + '</button>' +
            '<button type="button" class="primary" data-pw="approve" data-id="' + esc(row.id) + '">' + (ru() ? 'Одобрить' : 'Approve') + '</button>' +
            '<button type="button" class="ws-danger" data-pw="reject" data-id="' + esc(row.id) + '">' + (ru() ? 'Отклонить' : 'Reject') + '</button></div></div>';
        }).join('') : '<div class="ws-empty"><p>' + (ru() ? 'Очередь пуста' : 'Queue is empty') + '</p></div>');
    } catch (e) { wrap.innerHTML = ''; }
  }

  function loadAll() {
    state.tagsLoaded = false;
    loadTagsOnce(); loadMine(); loadMod(); loadCatalog();
  }

  /* --- действия с опубликованным баннером --- */
  async function installPub(row) {
    try {
      if (typeof requireAccount === 'function' && !requireAccount()) { rememberToken(row); return; }
      var def = await expandDsc(row.banner);
      if (typeof importBannerSafe !== 'function') throw new Error('import unavailable');
      var ok = importBannerSafe({ format: 'gacha-banner-v1', banner: def });
      if (ok) {
        var c = sb();
        if (c) { try { c.rpc('inc_installs', { p_id: row.id }).then(function () {}, function () { /* счётчик установок: отказ rpc игнорируем */ }); } catch (e) { /* счётчик установок не инкрементнулся — баннер и каталог не страдают */ } }
        toast(ru() ? 'Баннер установлен в вашу мастерскую' : 'Banner installed to your workshop');
      }
    } catch (e) {
      toast((ru() ? 'Не удалось установить баннер: ' : 'Could not install banner: ') + (e && e.message || e));
    }
  }

  async function downloadPub(row) {
    try {
      if (typeof requireAccount === 'function' && !requireAccount()) { rememberToken(row); return; }
      var def = await expandDsc(row.banner);
      if (typeof download === 'function') download('gacha_banner_' + row.id + '.json', { format: 'gacha-banner-v1', banner: def });
    } catch (e) {
      toast((ru() ? 'Не удалось скачать баннер: ' : 'Could not download banner: ') + (e && e.message || e));
    }
  }

  async function openPreview(row) {
    if (!row) return;
    var b = row.banner || {};
    await resolveRefs(collectRefs(b));
    var item = coverItem(b);
    var cover = item ? imgSrcOf(item.img) : '';
    var itemsHtml = (typeof rewardsGalleryHTML === 'function')
      ? rewardsGalleryHTML(b)
      : ((b.items || []).map(function (it) { var src = imgSrcOf(it.img); return '<span>' + (src ? '<img class="pw-thumb" src="' + esc(src) + '" alt="" onerror="this.remove()">' : '') + esc(it.ru || it.n || '') + '</span>'; }).join('') || '—');
    var meta = [];
    if (row.owner_nick) meta.push((ru() ? 'Автор' : 'Author') + ': ' + esc(row.owner_nick));
    meta.push((ru() ? 'Игра' : 'Game') + ': ' + esc(gameTitle(row.tpl)));
    if (typeof fmt === 'function' && b.cost != null) meta.push((ru() ? 'Цена' : 'Cost') + ': ' + fmt(b.cost));
    if (b.hard != null) meta.push((ru() ? 'Гарант' : 'Pity') + ': ' + b.hard);
    meta.push((ru() ? 'Установок' : 'Installs') + ': ' + (row.installs || 0));
    if (row.status && row.status !== 'approved') meta.push('' + statusText(row.status));
    var m = openModal(
      '<div class="ws-preview-top"><div><small>SHARED WORKSHOP / ' + esc(String(row.tpl || '').toUpperCase()) + '</small><h2>' + esc(row.name) + '</h2></div>' +
      '<button class="workshop-x" data-pwclose aria-label="' + (ru() ? 'Закрыть' : 'Close') + '">×</button></div>' +
      (cover ? '<div class="ws-cover" style="' + esc(bgStyleOf(b)) + '"><img src="' + esc(cover) + '" alt="" onerror="this.remove()"></div>' : '') +
      '<p>' + meta.join(' · ') + '</p>' +
      '<div id="pw-rate" class="pw-rate"></div>' +
      (row.visibility === 'link' ? '<p><small>' + (ru() ? 'Этот баннер не в общем каталоге: доступ только по ссылке.' : 'This banner is not in the public catalog: link access only.') + '</small></p>' : '') +
      '<h3>' + (ru() ? 'Награды' : 'Rewards') + '</h3>' + itemsHtml +
      '<div id="pw-sim"></div>' +
      '<div class="ws-actions" style="margin-top:14px">' +
      '<button type="button" data-pv="sim">' + (ru() ? 'Проверить как игрок (×90)' : 'Test as player (×90)') + '</button>' +
      '<button type="button" class="primary" data-pv="install">' + (ru() ? 'Установить' : 'Install') + '</button>' +
      '<button type="button" data-pv="download">' + (ru() ? 'Скачать JSON' : 'Download JSON') + '</button>' +
      '<button type="button" data-pwclose>' + (ru() ? 'Закрыть' : 'Close') + '</button></div>'
    );
    m.el.addEventListener('click', function (e) {
      var starBtn = e.target.closest('[data-star]');
      if (starBtn) {
        var stars = Number(starBtn.dataset.star), a3 = acc(), c3 = sb();
        if (!a3 || !a3.uid() || !c3) return;
        c3.from('pub_ratings').upsert({ banner_id: row.id, user_id: a3.uid(), stars: stars }, { onConflict: 'banner_id,user_id' }).then(function (r2) {
          if (r2.error) { toast((ru() ? 'Не удалось оценить: ' : 'Could not rate: ') + r2.error.message); return; }
          toast(ru() ? 'Оценка сохранена' : 'Rating saved');
          c3.from('pub_banners').select('rating_sum,rating_count').eq('id', row.id).single().then(function (fr) {
            if (fr.data) { row.rating_sum = fr.data.rating_sum; row.rating_count = fr.data.rating_count; }
            m.close(); openPreview(row); loadCatalog();
          });
        });
        return;
      }
      var btn = e.target.closest('[data-pv]');
      if (!btn) return;
      if (btn.dataset.pv === 'install') { installPub(row).then(function () { m.close(); }); }
      if (btn.dataset.pv === 'download') { downloadPub(row); }
      if (btn.dataset.pv === 'sim') {
        var host2 = m.el.querySelector('#pw-sim');
        if (host2 && typeof simulateBanner === 'function' && typeof normalizeCustom === 'function' && typeof simResultHTML === 'function') {
          var def2 = normalizeCustom(JSON.parse(JSON.stringify(b)));
          host2.innerHTML = simResultHTML(simulateBanner(def2, 90), def2);
          host2.scrollIntoView({ block: 'nearest' });
        }
      }
    });
    (async function () { // этап 6 (п.17): виджет оценки в превью
      var host = m.el.querySelector('#pw-rate'); if (!host) return;
      var sum = row.rating_sum || 0, cnt = row.rating_count || 0;
      var head = '<strong>★ ' + (cnt ? (sum / cnt).toFixed(1) + ' · ' + cnt + ' ' + (ru() ? 'оценок' : 'ratings') : '—') + '</strong>';
      var a = acc();
      var canRate = a && a.loggedIn() && a.uid() && row.status === 'approved' && row.visibility === 'public' && a.uid() !== row.owner_id;
      if (!canRate) { host.innerHTML = head + (cnt ? '' : ' <small>' + (ru() ? 'оценок пока нет' : 'no ratings yet') + '</small>'); return; }
      var mine = 0;
      try { var rr = await sb().from('pub_ratings').select('stars').eq('banner_id', row.id).eq('user_id', a.uid()).maybeSingle(); if (rr && rr.data) mine = rr.data.stars || 0; } catch (e) { /* моя оценка не подтянулась — звёзды покажем без моей подсветки */ }
      host.innerHTML = head + ' <span class="pw-stars">' + [1, 2, 3, 4, 5].map(function (sv) { return '<button type="button" data-star="' + sv + '" class="' + (sv <= mine ? 'on' : '') + '" aria-label="' + sv + '">★</button>'; }).join('') + '</span> <small>' + (ru() ? 'оцените баннер' : 'rate this banner') + '</small>';
    })();
  }

  async function setStatus(row, status, reason) {
    var c = sb(); if (!c) return;
    var patch = { status: status };
    if (status === 'rejected') patch.reject_reason = reason || null;
    if (status === 'approved') patch.reject_reason = null;
    var res = await c.from('pub_banners').update(patch).eq('id', row.id);
    if (res.error) throw res.error;
    toast(status === 'approved' ? (ru() ? 'Баннер одобрен' : 'Banner approved') : (ru() ? 'Баннер отклонён' : 'Banner rejected'));
    loadAll();
  }

  async function rejectWithReason(row) { // этап 6 (п.11): причина обязательна и видна автору
    var reason = window.prompt(ru() ? 'Причина отклонения (автор её увидит):' : 'Rejection reason (the author will see it):', '');
    if (reason === null) return;
    reason = reason.trim();
    if (!reason) { toast(ru() ? 'Укажите причину: автор должен понять, что исправить' : 'Give a reason: the author needs to know what to fix'); return; }
    await setStatus(row, 'rejected', reason);
  }

  async function republish(row) { // этап 6 (п.16): снова в очередь; link_token не трогаем — ссылка сохраняется
    var c = sb(); if (!c) return;
    var res = await c.from('pub_banners').update({ status: 'pending', reject_reason: null }).eq('id', row.id);
    if (res.error) { toast((ru() ? 'Не удалось переопубликовать: ' : 'Could not republish: ') + res.error.message); return; }
    toast(ru() ? 'Отправлено на модерацию снова' : 'Sent to moderation again');
    loadAll();
  }

  async function unpublish(row) {
    if (!await confirmDlg(ru() ? 'Снять баннер с публикации? Ссылка перестанет работать.' : 'Unpublish this banner? The link will stop working.')) return;
    var c = sb(); if (!c) return;
    var res = await c.from('pub_banners').delete().eq('id', row.id);
    if (res.error) { toast((ru() ? 'Не удалось снять: ' : 'Could not unpublish: ') + res.error.message); return; }
    rowsById.delete(row.id);
    toast(ru() ? 'Публикация снята' : 'Unpublished');
    loadAll();
  }

  async function onSharedClick(e) {
    var btn = e.target.closest('[data-pw]');
    if (!btn) return;
    var act = btn.dataset.pw, id = btn.dataset.id;
    try {
      if (act === 'tag') {
        state.tag = btn.dataset.tag || 'all';
        var sel = rootEl().querySelector('#pw-tag');
        if (sel) sel.value = state.tag;
        state.shown = 24; loadCatalog(); return;
      }
      if (act === 'author') { state.author = btn.dataset.id; state.authorNick = btn.dataset.nick || ''; state.shown = 24; loadCatalog(); return; }
      if (act === 'authorclear') { state.author = null; state.authorNick = ''; state.shown = 24; loadCatalog(); return; }
      var row = rowsById.get(id);
      if (!row) return;
      if (act === 'preview') openPreview(row);
      else if (act === 'install') installPub(row);
      else if (act === 'download') downloadPub(row);
      else if (act === 'copylink') {
        if (await copyText(linkUrlOf(row))) toast(ru() ? 'Ссылка скопирована' : 'Link copied');
      } else if (act === 'unpublish') unpublish(row);
      else if (act === 'republish') republish(row);
      else if (act === 'approve') setStatus(row, 'approved');
      else if (act === 'reject') rejectWithReason(row);
    } catch (err) {
      toast((ru() ? 'Ошибка: ' : 'Error: ') + (err && err.message || err));
    }
  }

  /* --- публикация своего баннера --- */
  function publishDialog(b) {
    return new Promise(function (resolve) {
      var m = openModal(
        '<div class="ws-preview-top"><div><small>' + (ru() ? 'ПУБЛИКАЦИЯ' : 'PUBLISHING') + '</small><h2>' + esc(b.name) + '</h2></div>' +
        '<button class="workshop-x" data-pwclose aria-label="' + (ru() ? 'Закрыть' : 'Close') + '">×</button></div>' +
        '<p>' + (ru() ? 'Кто увидит баннер?' : 'Who will see this banner?') + '</p>' +
        '<label class="pw-vis-opt"><input type="radio" name="pvw" value="public" checked><span><strong>' + (ru() ? 'Для всех' : 'Public') + '</strong><br><small>' +
        (ru() ? 'В общем каталоге после одобрения модератором.' : 'In the shared catalog after moderation approval.') + '</small></span></label>' +
        '<label class="pw-vis-opt"><input type="radio" name="pvw" value="link"><span><strong>' + (ru() ? 'Только по ссылке' : 'Link only') + '</strong><br><small>' +
        (ru() ? 'Не в каталоге; ссылку откроет тот, у кого она есть. Тоже после одобрения.' : 'Not in the catalog; only people with the link can open it. Also after approval.') + '</small></span></label>' +
        '<p><small>' + (ru()
          ? 'Публикуются только баннеры для всех возрастов (SFW). Контент с несовершеннолетними запрещён в любом виде. Изменения этого баннера после публикации не подтягиваются автоматически: чтобы обновить опубликованную копию, снимите публикацию и опубликуйте заново.'
          : 'Only all-ages (SFW) banners may be published. Content involving minors is strictly forbidden in any form. Later edits do not update the published copy automatically: unpublish and publish again to refresh it.') + '</small></p>' +
        '<div class="ws-actions" style="margin-top:14px">' +
        '<button type="button" data-pv="cancel">' + (ru() ? 'Отмена' : 'Cancel') + '</button>' +
        '<button type="button" class="primary" data-pv="ok">' + (ru() ? 'Опубликовать' : 'Publish') + '</button></div>'
      );
      var done = false;
      var finish = function (v) { if (done) return; done = true; resolve(v); m.close(); };
      m.el.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-pv]');
        if (btn) {
          if (btn.dataset.pv === 'ok') {
            var sel = m.el.querySelector('input[name="pvw"]:checked');
            finish(sel ? sel.value : 'public');
          } else finish(null);
          return;
        }
        if (e.target === m.el || e.target.closest('[data-pwclose]')) finish(null);
      });
    });
  }

  function manageDialog(b, row) {
    return new Promise(function (resolve) {
      var m = openModal(
        '<div class="ws-preview-top"><div><small>' + (ru() ? 'ПУБЛИКАЦИЯ' : 'PUBLISHING') + '</small><h2>' + esc(b.name) + '</h2></div>' +
        '<button class="workshop-x" data-pwclose aria-label="' + (ru() ? 'Закрыть' : 'Close') + '">×</button></div>' +
        '<p><span class="pw-status ' + statusCls(row.status) + '">' + statusText(row.status) + '</span> ' +
        '<small>' + (row.visibility === 'link' ? (ru() ? 'только по ссылке' : 'link only') : (ru() ? 'для всех' : 'public')) + '</small></p>' +
        '<p><small>' + (ru()
          ? 'Опубликованная копия не обновляется при редактировании этого баннера. Чтобы обновить, снимите публикацию и опубликуйте заново.'
          : 'The published copy does not update when you edit this banner. To refresh it, unpublish and publish again.') + '</small></p>' +
        '<div class="ws-actions" style="margin-top:14px">' +
        (row.visibility === 'link' && row.link_token ? '<button type="button" data-pv="copy">' + (ru() ? 'Копировать ссылку' : 'Copy link') + '</button>' : '') +
        '<button type="button" class="ws-danger" data-pv="unpublish">' + (ru() ? 'Снять с публикации' : 'Unpublish') + '</button>' +
        '<button type="button" data-pwclose>' + (ru() ? 'Закрыть' : 'Close') + '</button></div>'
      );
      var done = false;
      var finish = function (v) { if (done) return; done = true; resolve(v); m.close(); };
      m.el.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-pv]');
        if (btn) { finish(btn.dataset.pv); return; }
        if (e.target === m.el || e.target.closest('[data-pwclose]')) finish(null);
      });
    });
  }

  async function doPublish(b, vis, uid) {
    var c = sb();
    var def = boardClone(b || {});
    if (typeof idbExpandList === 'function') {
      try { var lst = await idbExpandList([def]); if (lst && lst[0]) def = lst[0]; } catch (e) { console.error('[pub] idb-expand before publish failed', e); }
    }
    var items = def.items || [];
    var uniq = [], seen = {};
    items.forEach(function (it) {
      var im = it.img;
      if (typeof im === 'string' && im.indexOf('data:') === 0 && !seen[im]) { seen[im] = 1; uniq.push(im); }
    });
    if (typeof def.bg === 'string' && def.bg.indexOf('data:') === 0 && !seen[def.bg]) { seen[def.bg] = 1; uniq.push(def.bg); } // этап 8: фон баннера — тоже файл в Discord, а не dataURL в JSON
    var refsByData = {}, allRefs = [];
    if (uniq.length) {
      var prefix = 'p' + Math.random().toString(36).slice(2, 9) + '_';
      var files = [];
      for (var i = 0; i < uniq.length; i++) files.push(await dataUrlToFile(uniq[i], prefix + i + extOf(uniq[i])));
      var up = await uploadFiles(files);
      uniq.forEach(function (u, i) {
        var r = up[files[i].name];
        if (!r) throw new Error(ru() ? 'Discord не принял файл картинки' : 'Discord rejected an image file');
        refsByData[u] = r;
        allRefs.push(r);
      });
      items.forEach(function (it) { if (refsByData[it.img]) it.img = refsByData[it.img]; });
      if (typeof def.bg === 'string' && refsByData[def.bg]) def.bg = refsByData[def.bg]; // этап 8
    }
    var a = acc();
    var row = {
      owner_id: uid,
      owner_nick: a && a.nick ? a.nick() : '',
      name: def.name || b.name,
      tpl: def.tpl || b.tpl,
      tags: def.tags || [],
      visibility: vis,
      link_token: vis === 'link' ? uuid() : null,
      img_refs: [...new Set(allRefs)],
      banner: def,
      status: 'pending'
    };
    var ins = await c.from('pub_banners').insert(row).select('id').single();
    if (ins.error) throw ins.error;
    toast(vis === 'link'
      ? (ru() ? 'Отправлено на модерацию. Ссылка заработает после одобрения (скопировать можно в «Моих публикациях» в общей мастерской)' : 'Sent for moderation. The link works after approval (copy it later from My publications)')
      : (ru() ? 'Отправлено на модерацию. В каталоге появится после одобрения' : 'Sent for moderation. It will appear in the catalog after approval'));
    if (rootEl()) loadMine();
  }

  window.__pubPublish = async function (b) {
    try {
      if (typeof requireAccount === 'function' && !requireAccount()) return;
      var a = acc(), c = sb();
      var uid = a && a.uid ? a.uid() : null;
      if (!c || !uid) { toast(ru() ? 'Онлайн недоступен или вы не вошли в аккаунт' : 'Online unavailable or not signed in'); return; }
      var res = await c.from('pub_banners')
        .select('id,name,tpl,tags,visibility,link_token,status,installs,created_at,banner')
        .eq('owner_id', uid).order('created_at', { ascending: false }).limit(50);
      var mine = (res && res.data) || [];
      mine.forEach(function (r) { rowsById.set(r.id, r); });
      var existing = mine.find(function (r) { return r.banner && r.banner.id === b.id; });
      if (existing) {
        var act = await manageDialog(b, existing);
        if (act === 'copy' && await copyText(linkUrlOf(existing))) toast(ru() ? 'Ссылка скопирована' : 'Link copied');
        if (act === 'unpublish') await unpublish(existing);
        return;
      }
      var vis = await publishDialog(b);
      if (!vis) return;
      await doPublish(b, vis, uid);
    } catch (e) {
      toast((ru() ? 'Ошибка публикации: ' : 'Publish failed: ') + (e && e.message || e));
    }
  };

  /* --- открытие баннера по ссылке (#/custom/shared/<token>) --- */
  async function openByToken(token) {
    if (!token || tokenHandled[token]) return;
    tokenHandled[token] = true;
    var c = sb(); if (!c) { delete tokenHandled[token]; return; }
    try {
      var res = await c.rpc('get_pub_by_token', { p_token: token });
      if (res && res.error) { delete tokenHandled[token]; return; } // временная auth/сетевая ошибка — поллер повторит позже
      var row = res && res.data && res.data[0];
      if (!row) {
        toast(ru() ? 'Баннер по этой ссылке не найден (ещё на модерации или ссылка неверна)' : 'Banner not found for this link (pending moderation or invalid link)');
        return;
      }
      rowsById.set(row.id, row);
      await openPreview(row);
    } catch (e) {
      delete tokenHandled[token];
      toast((ru() ? 'Не удалось открыть баннер по ссылке' : 'Could not open linked banner'));
    }
  }

  window.__pubOpenToken = function (token) {
    boot();
    if (typeof customSetTab === 'function') { try { customSetTab('shared'); } catch (e) { /* переход на вкладку shared не применился — применится при следующем открытии мастерской */ } }
    openByToken(token);
  };

  function handleTokenFromStorage() {
    var tk = null;
    try { tk = sessionStorage.getItem('gh-pub-token'); } catch (e) { /* sessionStorage недоступен (приватный режим) — токен публичной ссылки не сохранился */ }
    if (tk && !tokenHandled[tk]) openByToken(tk);
  }

  var lastFullShow = 0;
  window.__pubWsShow = function () {
    ensureSkeleton();
    // refreshCustom дёргает customSetTab('shared') на каждое обновление страницы —
    // не перезагружаем списки чаще раза в 3 секунды (иначе кнопки «уезжают» из-под курсора)
    var now = Date.now();
    if (now - lastFullShow > 3000) {
      lastFullShow = now;
      loadTagsOnce(); loadMine(); loadMod(); loadCatalog();
    }
    handleTokenFromStorage();
  };

  /* Первичное восстановление: вкладка могла быть установлена до загрузки этого скрипта
     (CU.tab из localStorage/облака при старте страницы), а прямая ссылка по баннеру —
     первым заходом. Проверяем оба случая при инициализации. */
  try {
    if (typeof CU !== 'undefined' && CU && CU.tab === 'shared') window.__pubWsShow();
  } catch (e) { /* перерисовка общей мастерской не удалась — применится при следующем открытии вкладки */ }
  try {
    var hm = String(location.hash || '').match(/^#\/custom\/shared\/([0-9a-fA-F-]{36})$/);
    if (hm) {
      try { sessionStorage.setItem('gh-pub-token', hm[1]); } catch (e) { /* sessionStorage недоступен (приватный режим) — токен публичной ссылки не записан */ }
      if (typeof customSetTab === 'function') { try { customSetTab('shared'); } catch (e) { /* переход на вкладку shared не применился — применится при следующем открытии мастерской */ } }
      openByToken(hm[1]);
    }
  } catch (e) { /* переход на вкладку shared не применился — применится при следующем открытии мастерской */ }

  /* после входа по ссылке «установить» должно дооткрыть — следим за логином */
  setInterval(function () {
    try {
      var a = acc();
      if (a && a.loggedIn && a.loggedIn()) handleTokenFromStorage();
    } catch (e) { /* токен по ссылке после входа не применился — превью откроется при повторном переходе по ссылке */ }
  }, 2000);
})();
