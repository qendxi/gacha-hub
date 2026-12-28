/* GACHA-HUB-FILE: FieldPage — страница «Поле» (Heterra Field Hub).
   Контроллер + HUD (FieldUI) + партия. Сцену рисует FieldScene (js/20).
   Партия: ручной выбор (field_party_v1) → последние персонажи из историй круток → демо NTE.
   Крутки не трогаем: связь — только window.__fieldOnPull(g, results), вызываемый из playOverlay/doPull.
   При уходе с маршрута — полный dispose сцены и аудио. */
(function () {
  'use strict';
  if (window.__fld21) return; window.__fld21 = true;
  function L() { return (typeof G !== 'undefined' && G && G.lang === 'en') ? 'en' : 'ru'; }
  function T(ru, en) { return L() === 'ru' ? ru : en; }
  var CFG = {
    drinks: ['Heterra Cola', 'Anomaly Soda', 'Yuzu Fizz', 'Melon Milk', 'Peach Tea ★', 'Sky Energy', 'Mystery Can'],
    graffiti: ['HETERRA CREW — подпись уличного художника', 'Аномалия? Нет, просто стиль.', 'Скетч Киё у старой кофейни'],
    events: [
      ['HETERRA FEST', 'ANOMALY ZONE — OPEN 24H'],
      ['NEW BANNER', 'СОБЕРИ СВОЮ ПАРТИЮ'],
      ['ANOMALY ALERT', 'НЕ ПОДХОДИТЕ К ФИОЛЕТОВОМУ ПУЗЫРЮ'],
      ['GRAB A DRINK', 'ВЕНДИНГ У КАФЕ']
    ],
    phrases: {
      nanally: { ru: ['Антигравитация — это просто удобнее!', 'Поле сегодня особенно светлое.'], en: ['Anti-gravity is just more convenient!', 'The field feels extra bright today.'] },
      hotori: { ru: ['Время замерло… на секунду-другую.', 'Цветы из Lebensstamm снова расцвели.'], en: ['Time froze… for a second or two.', 'The Lebensstamm flowers bloomed again.'] },
      zero: { ru: ['Фиксирую аномалию рядом. Осторожно.', 'Сигнал нестабилен, но мы справимся.'], en: ['Anomaly detected nearby. Careful.', 'The signal is unstable, but we will manage.'] },
      default: { ru: ['Город сегодня живой.', 'Опять аномалия у правого угла…', 'Кофе бы. Или энергетики.', 'Heterra прекрасна на закате.'], en: ['The city feels alive today.', 'Another anomaly by the right corner…', 'Coffee would be nice. Or an energy drink.', 'Heterra is beautiful at sunset.'] }
    }
  };
  function phraseFor(item) {
    if (!item) return '';
    var key = String(item.name || item.n || '').toLowerCase();
    for (var k in CFG.phrases) {
      if (k === 'default') continue;
      if (key.indexOf(k) >= 0) { var a = CFG.phrases[k][L()] || CFG.phrases[k].ru; return a[Math.floor(Math.random() * a.length)]; }
    }
    var d = CFG.phrases.default[L()];
    return d[Math.floor(Math.random() * d.length)];
  }
  function toast2safe(m) { try { if (typeof toast === 'function') { toast(m); return; } } catch (e) { } try { if (window.toast2) window.toast2(m); } catch (e) { } }

  /* ===== PartyStore ===== */
  var MANUAL_KEY = 'field_party_v1';
  var PREFIX = { genshin: 'GI:', zzz: 'ZZ:', nte: 'NTE:' };
  function metaOfSafe(rec) { try { return typeof metaOf === 'function' ? metaOf(rec) : ''; } catch (e) { return ''; } }
  function toPartyItem(gkey, g, rec) {
    var art = '';
    try { var im = imgOf(g, { n: rec.n, img: rec.img || '' }); art = (im && (im.hero || im.card)) || ''; } catch (e) { }
    if (!art && typeof CUTOUTS !== 'undefined' && PREFIX[gkey]) art = CUTOUTS[PREFIX[gkey] + rec.n] || '';
    var name = rec.n;
    try { if (typeof nm === 'function') name = nm(rec); } catch (e) { }
    return { g: gkey, n: rec.n, name: name, art: art, rarity: rec.r || 'mid', meta: metaOfSafe(rec) };
  }
  function histRecs() {
    var out = [];
    ['nte', 'genshin', 'zzz'].forEach(function (key) {
      try {
        var S = getS(key); if (!S || !S.hist || typeof GAMES === 'undefined') return;
        var g = GAMES[key]; if (!g) return;
        S.hist.forEach(function (r) { if (r && (r.t === 'char' || r.t === 'agent')) out.push({ g: key, game: g, rec: r, ts: r.ts || 0 }); });
      } catch (e) { }
    });
    out.sort(function (a, b) { return b.ts - a.ts; });
    return out;
  }
  function deriveParty() {
    var seen = {}, res = [];
    histRecs().forEach(function (h) {
      if (res.length >= 3) return;
      var id = h.g + ':' + h.rec.n;
      if (seen[id]) return; seen[id] = 1;
      res.push(toPartyItem(h.g, h.game, h.rec));
    });
    return res;
  }
  function ownedPool() {
    var rank = { top: 0, mid: 1, low: 2 }, seen = {}, res = [];
    histRecs().forEach(function (h) {
      var id = h.g + ':' + h.rec.n;
      if (seen[id]) return; seen[id] = 1;
      res.push({ item: toPartyItem(h.g, h.game, h.rec), ts: h.ts });
    });
    res.sort(function (a, b) { return (rank[a.item.rarity] - rank[b.item.rarity]) || (b.ts - a.ts); });
    return res.slice(0, 9).map(function (r) { return r.item; });
  }
  function demoParty() {
    var names = ['Nanally', 'Hotori', 'Sakiri'];
    return names.map(function (n) {
      var rec = null;
      try { rec = (GAMES.nte.items || []).filter(function (it) { return it.n === n; })[0] || null; } catch (e) { }
      return { g: 'nte', n: n, name: n, art: (typeof CUTOUTS !== 'undefined' ? CUTOUTS['NTE:' + n] || '' : ''), rarity: rec ? rec.r : 'mid', meta: rec ? metaOfSafe(rec) : '' };
    });
  }
  function revive(m) {
    if (m.art) return { g: m.g || 'ext', n: m.n || m.name || '?', name: m.name || m.n || '?', art: m.art, rarity: m.rarity || 'mid', meta: m.meta || '' };
    var g = (typeof GAMES !== 'undefined' && GAMES[m.g]) || null;
    if (!g) return { g: m.g, n: m.n, name: m.n, art: '', rarity: 'mid', meta: '' };
    var rec = { n: m.n, img: '' };
    try { var S = getS(m.g); if (S && S.hist) { var h = S.hist.filter(function (r) { return r.n === m.n; })[0]; if (h) rec = h; } } catch (e) { }
    return toPartyItem(m.g, g, rec);
  }
  function loadParty() {
    try {
      var m = JSON.parse(localStorage.getItem(MANUAL_KEY) || 'null');
      if (Array.isArray(m) && m.length) return { list: m.map(revive), manual: true };
    } catch (e) { }
    var d = deriveParty();
    if (d.length) return { list: d, manual: false };
    return { list: demoParty(), manual: false };
  }
  function saveManual(list) {
    try { localStorage.setItem(MANUAL_KEY, JSON.stringify(list.map(function (p) { return { g: p.g, n: p.n, art: p.g === 'ext' ? p.art : undefined, name: p.name, rarity: p.rarity }; }))); } catch (e) { }
  }
  function rarLabel(it) {
    if (!it) return '—';
    if (it.g === 'zzz') return { low: 'B-RANK', mid: 'A-RANK', top: 'S-RANK' }[it.rarity] || it.rarity;
    return { low: '3★', mid: '4★', top: '5★' }[it.rarity] || it.rarity;
  }

  /* ===== FieldPage ===== */
  var FieldPage = {
    scene: null, mounted: false, built: false, fallbackMode: false,
    party: [], manual: false, preset: 'golden', rain: false, quality: 'auto', _qOverride: null,
    _bbTimer: null, _hintTimer: null, _stressTimer: null, _fpsTimer: null,
    _bubbleAnchor: null, _bubbleTimer: null, _hoverType: null, _popSlot: -1,
    onRoute: function (active) { if (active) this.mount(); else this.unmount(); },
    _reduced: function () {
      try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return true; } catch (e) { }
      try { if (typeof effectsDisabled === 'function' && effectsDisabled()) return true; } catch (e) { }
      return false;
    },
    _resolveQuality: function () {
      if (this._qOverride) return this._qOverride;
      try { if (typeof effectsDisabled === 'function' && effectsDisabled()) return 'low'; } catch (e) { }
      try { if (typeof G !== 'undefined' && G && G.fastResult) return 'low'; } catch (e) { }
      return 'auto';
    },
    _webglOK: function () {
      if (!window.THREE) return false;
      try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); } catch (e) { return false; }
    },
    _storedPreset: function () {
      try { var p = localStorage.getItem('field_preset'); if (p && window.FLD_PRESETS && FLD_PRESETS[p]) return p; } catch (e) { }
      var h = new Date().getHours();
      return (h >= 7 && h < 18) ? 'day' : (h >= 18 && h < 21) ? 'golden' : 'night';
    },
    mount: function () {
      var root = document.getElementById('field-root');
      if (!root) return;
      if (!this.built) { this._buildDOM(root); this.built = true; }
      var loaded = loadParty();
      this.party = loaded.list; this.manual = loaded.manual;
      this.preset = this._storedPreset();
      this.quality = this._resolveQuality();
      this.mounted = true;
      root.hidden = false;
      this._syncPresetButtons();
      this.fallbackMode = this.quality === 'off' || !this._webglOK();
      if (!this.fallbackMode) {
        this._startScene();
      } else {
        this.el.fb.hidden = false; this.el.gl.hidden = true;
        this.el.fb.dataset.preset = this.preset;
        this._renderFallbackChars();
      }
      this._refreshMini();
      this._updateRainBtn();
      this._showHint();
      var self = this;
      this._audioKick = function () { try { window.fieldAudio && window.fieldAudio.start(); } catch (e) { } };
      root.addEventListener('pointerdown', this._audioKick);
      if (/debug=1/.test(location.search)) { this.el.debug.hidden = false; this._startFps(); }
    },
    unmount: function () {
      if (!this.mounted) return;
      this.mounted = false;
      var root = document.getElementById('field-root');
      if (this._audioKick && root) root.removeEventListener('pointerdown', this._audioKick);
      if (this._bbTimer) { clearInterval(this._bbTimer); this._bbTimer = null; }
      if (this._hintTimer) { clearTimeout(this._hintTimer); this._hintTimer = null; }
      if (this._stressTimer) { clearInterval(this._stressTimer); this._stressTimer = null; }
      if (this._fpsTimer) { clearInterval(this._fpsTimer); this._fpsTimer = null; }
      if (this._bubbleTimer) { clearTimeout(this._bubbleTimer); this._bubbleTimer = null; }
      try { if (this.scene) { this.scene.dispose(); } } catch (e) { }
      this.scene = null;
      try { window.fieldAudio && window.fieldAudio.stop(); } catch (e) { }
      if (this.el) { this.el.bubble.classList.remove('show'); this.el.label.classList.remove('show'); this.hidePop(); this.el.glitchbars.style.opacity = '0'; }
    },
    /* ---------- DOM ---------- */
    _buildDOM: function (root) {
      var self = this;
      var skyline = '<svg class="skyline" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">' +
        '<g fill="#241E48"><rect x="0" y="150" width="150" height="270"/><rect x="170" y="90" width="120" height="330"/><rect x="310" y="190" width="180" height="230"/><rect x="520" y="60" width="140" height="360"/><rect x="690" y="170" width="170" height="250"/><rect x="890" y="110" width="130" height="310"/><rect x="1040" y="200" width="160" height="220"/></g>' +
        '<g fill="#FFD39A" opacity="0.85">' + Array.from({ length: 60 }, function (_, i) { var x = 20 + (i * 173) % 1160, y = 120 + (i * 97) % 280; return '<rect x="' + x + '" y="' + y + '" width="7" height="10"/>'; }).join('') + '</g>' +
        '<g font-family="system-ui" font-weight="900" font-size="30"><text x="205" y="140" fill="#00E5FF">HETERRA</text><text x="730" y="150" fill="#FF3DA6">カフェ</text><text x="540" y="110" fill="#8A5CFF">ANOMALY</text></g></svg>';
      root.innerHTML =
        '<div class="fld-gl"></div>' +
        '<div class="fld-fallback" hidden><div class="sun"></div>' + skyline + '<div class="street"></div><div class="fb-chars"></div></div>' +
        '<div class="fld-glitchbars"><i style="top:20%"></i><i style="top:44%"></i><i style="top:68%"></i></div>' +
        '<div class="fld-title fld-sticker"><span><span class="big">HETERRA — FIELD</span><span class="small">' + T('поле · партия · аномалии', 'field · party · anomalies') + '</span></span></div>' +
        '<div class="fld-time" role="group" aria-label="' + T('Время суток', 'Time of day') + '">' +
        '<button type="button" class="fld-btn" data-preset="golden" aria-label="Golden Hour">☀ ' + T('Закат', 'Golden') + '</button>' +
        '<button type="button" class="fld-btn" data-preset="day" aria-label="Clean Day">☁ ' + T('День', 'Day') + '</button>' +
        '<button type="button" class="fld-btn" data-preset="night" aria-label="Neon Night">☾ ' + T('Ночь', 'Night') + '</button></div>' +
        '<button type="button" class="fld-btn fld-rain" aria-label="' + T('Дождь', 'Rain') + '">☔ ' + T('Дождь', 'Rain') + '</button>' +
        '<div class="fld-party-label">' + T('Партия', 'Party') + '</div>' +
        '<div class="fld-party"></div>' +
        '<button type="button" class="fld-btn fld-burger" aria-label="Меню">☰</button>' +
        '<div class="fld-navbtns">' +
        '<button type="button" class="fld-btn" data-nav="gacha">🎲 ' + T('Гача', 'Gacha') + '</button>' +
        '<button type="button" class="fld-btn" data-nav="games">' + T('Выбор игры', 'Games') + '</button>' +
        '<button type="button" class="fld-btn" data-nav="custom">' + T('Мастерская', 'Workshop') + '</button>' +
        '<button type="button" class="fld-btn" data-nav="settings">⚙ ' + T('Настройки', 'Settings') + '</button>' +
        '<button type="button" class="fld-btn" data-nav="home">⌂ ' + T('На главную', 'Home') + '</button></div>' +
        '<div class="fld-hint">' + T('Тащи — повернуть • Колесо — зум • Клик по точкам — взаимодействие', 'Drag — orbit • Wheel — zoom • Click points — interact') + '</div>' +
        '<div class="fld-bubble" role="status"></div><div class="fld-label"></div>' +
        '<div class="fld-pop" hidden></div>' +
        '<div class="fld-debug" hidden><h4>Field Debug</h4>' +
        '<div class="row"><button type="button" data-dbg="golden">Golden</button><button type="button" data-dbg="day">Day</button><button type="button" data-dbg="night">Night</button></div>' +
        '<div class="row"><button type="button" data-dbg="rain">Rain on/off</button><button type="button" data-dbg="glitch">Trigger Glitch</button></div>' +
        '<div class="row"><button type="button" data-dbg="party">Set Party (demo)</button><button type="button" data-dbg="quality">Quality: <span class="qv">auto</span></button><button type="button" data-dbg="stress">Stress test 100</button></div>' +
        '<div class="fps">FPS: <span class="fv">—</span></div></div>';
      this.el = {
        gl: root.querySelector('.fld-gl'), fb: root.querySelector('.fld-fallback'),
        bubble: root.querySelector('.fld-bubble'), label: root.querySelector('.fld-label'),
        pop: root.querySelector('.fld-pop'), party: root.querySelector('.fld-party'),
        hint: root.querySelector('.fld-hint'), debug: root.querySelector('.fld-debug'),
        rainBtn: root.querySelector('.fld-rain'), glitchbars: root.querySelector('.fld-glitchbars'),
        navbtns: root.querySelector('.fld-navbtns')
      };
      root.querySelectorAll('[data-preset]').forEach(function (b) {
        b.addEventListener('click', function () { self.setPreset(b.dataset.preset); });
      });
      this.el.rainBtn.addEventListener('click', function () { self.toggleRain(); });
      root.querySelector('.fld-burger').addEventListener('click', function () { self.el.navbtns.classList.toggle('open'); });
      root.querySelectorAll('[data-nav]').forEach(function (b) {
        b.addEventListener('click', function () {
          var n = b.dataset.nav;
          if (n === 'settings') {
            var sb = document.querySelector('[data-quick="settings"]');
            if (sb) { sb.click(); return; }
            location.hash = '#/home';
            setTimeout(function () { var s2 = document.querySelector('[data-quick="settings"]'); if (s2) s2.click(); }, 350);
            return;
          }
          location.hash = n === 'gacha' || n === 'home' ? '#/home' : ('#/' + n);
        });
      });
      this.el.debug.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('button[data-dbg]') : null;
        if (!b) return;
        self._debugAction(b.dataset.dbg);
      });
      document.addEventListener('keydown', this._onKeyBound = function (e) {
        if (!FieldPage.mounted) return;
        if (e.key === 'Escape') { FieldPage.hidePop(); FieldPage.el.bubble.classList.remove('show'); FieldPage._bubbleAnchor = null; }
      });
    },
    _startScene: function () {
      var self = this;
      this.el.fb.hidden = true; this.el.gl.hidden = false;
      this.scene = new window.FieldScene({
        container: this.el.gl, quality: this.quality === 'off' ? 'auto' : this.quality,
        reduced: this._reduced(), preset: this.preset,
        callbacks: {
          onInteract: function (type, point) { self._onInteract(type, point); },
          onHover: function (type) { self._hoverType = type; self._paintLabel(type); },
          onFrame: function () { self._positionOverlays(); },
          onGlitch: function (on) { self.el.glitchbars.style.opacity = on ? '0.85' : '0'; }
        }
      });
      this.scene.init();
      this.scene.setParty(this.party);
      this.scene.setRain(this.rain);
      /* цикл билборда */
      var idx = 0;
      var show = function () { if (self.scene) self.scene.setBillboard(CFG.events[idx % CFG.events.length]); idx++; };
      show();
      if (!this._reduced()) this._bbTimer = setInterval(show, 4200);
      try { window.fieldAudio && window.fieldAudio.applySettings(); } catch (e) { }
    },
    _teardownScene: function () {
      if (this._bbTimer) { clearInterval(this._bbTimer); this._bbTimer = null; }
      try { if (this.scene) this.scene.dispose(); } catch (e) { }
      this.scene = null;
    },
    /* ---------- HUD ---------- */
    _syncPresetButtons: function () {
      var root = document.getElementById('field-root'); if (!root) return;
      root.querySelectorAll('[data-preset]').forEach(function (b) { b.classList.toggle('on', b.dataset.preset === FieldPage.preset); });
      if (this.el && this.el.fb) this.el.fb.dataset.preset = this.preset;
    },
    setPreset: function (name) {
      this.preset = name;
      try { localStorage.setItem('field_preset', name); } catch (e) { }
      this._syncPresetButtons();
      if (this.scene) this.scene.setPreset(name);
    },
    _rainAvailable: function () {
      if (this.fallbackMode) return false;
      if (this.quality === 'low') return false;
      if (this.scene && this.scene.qLevel >= 2) return false;
      return true;
    },
    _updateRainBtn: function () {
      var ok = this._rainAvailable();
      this.el.rainBtn.classList.toggle('on', this.rain);
      this.el.rainBtn.disabled = !ok;
      this.el.rainBtn.title = ok ? '' : T('Дождь доступен на качестве High/Auto', 'Rain needs High/Auto quality');
    },
    toggleRain: function () {
      if (!this._rainAvailable()) { toast2safe(T('Дождь доступен на качестве High/Auto', 'Rain needs High/Auto quality')); return; }
      this.rain = !this.rain;
      if (this.scene) this.scene.setRain(this.rain);
      this._updateRainBtn();
      toast2safe(this.rain ? T('Пошёл дождь', 'It is raining') : T('Дождь закончился', 'Rain stopped'));
    },
    _showHint: function () {
      if (!this.el) return;
      this.el.hint.classList.remove('hide');
      clearTimeout(this._hintTimer);
      this._hintTimer = setTimeout(function () { FieldPage.el.hint.classList.add('hide'); }, 5000);
    },
    _refreshMini: function () {
      var self = this;
      this.el.party.innerHTML = '';
      for (var i = 0; i < 3; i++) {
        var it = this.party[i] || null;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'fld-mini r-' + (it ? it.rarity : 'low');
        b.setAttribute('aria-label', (it ? it.name : T('Пустой слот', 'Empty slot')));
        b.innerHTML = '<span class="thumb">' + (it && it.art ? '<img src="' + it.art.replace(/"/g, '&quot;') + '" alt="" onerror="this.remove()">' : '<span class="empty">?</span>') + '</span>' +
          '<span class="meta"><span class="nm">' + (it ? it.name.replace(/</g, '&lt;') : T('Пусто', 'Empty')) + '</span><span class="rl">' + (it ? rarLabel(it) : '—') + '</span></span>';
        (function (idx) { b.addEventListener('click', function () { self._openPop(idx); }); })(i);
        this.el.party.appendChild(b);
      }
    },
    hidePop: function () { if (this.el) this.el.pop.hidden = true; this._popSlot = -1; },
    _openPop: function (idx) {
      var self = this, it = this.party[idx] || null;
      this._popSlot = idx;
      var pool = ownedPool().filter(function (p) { return this._partyKey(p) !== this._partyKey(it); }, this);
      var chips = pool.slice(0, 8).map(function (p, ci) {
        return '<button type="button" class="fld-chip" data-chip="' + ci + '">' + p.name.replace(/</g, '&lt;') + '</button>';
      }).join('');
      this.el.pop.innerHTML =
        '<h3>' + (it ? it.name.replace(/</g, '&lt;') : T('Пустой слот', 'Empty slot')) + '</h3>' +
        '<div class="sub">' + (it ? (it.meta || rarLabel(it)) : T('Выберите персонажа', 'Pick a character')) + '</div>' +
        '<div class="row">' +
        (it ? '<button type="button" class="fld-btn" data-pop="show">' + T('Показать на поле', 'Show on field') + '</button>' +
          '<button type="button" class="fld-btn" data-pop="remove">' + T('Убрать', 'Remove') + '</button>' : '') +
        '<button type="button" class="fld-btn" data-pop="close">' + T('Закрыть', 'Close') + '</button></div>' +
        (chips ? '<div class="fld-pop-mini">' + T('Сменить на:', 'Swap to:') + '</div><div class="chips">' + chips + '</div>' : '<div class="fld-pop-mini">' + T('В истории круток пока нет персонажей', 'No characters in pull history yet') + '</div>') +
        (it ? '' : '<div class="row"><button type="button" class="fld-btn" data-pop="games">' + T('К выбору наборов', 'To banners') + '</button></div>');
      this.el.pop.hidden = false;
      this.el.pop.querySelectorAll('[data-chip]').forEach(function (cb) {
        cb.addEventListener('click', function () {
          var p = pool[Number(cb.dataset.chip)];
          self._assignSlot(idx, p);
          self.hidePop();
        });
      });
      this.el.pop.querySelectorAll('[data-pop]').forEach(function (b) {
        b.addEventListener('click', function () {
          var a = b.dataset.pop;
          if (a === 'close') self.hidePop();
          else if (a === 'games') { self.hidePop(); location.hash = '#/games'; }
          else if (a === 'remove') { self._assignSlot(idx, null); self.hidePop(); }
          else if (a === 'show') { self.hidePop(); self._triggerChar(idx, true); }
        });
      });
    },
    _partyKey: function (p) { return p ? (p.g + ':' + p.n) : ''; },
    _assignSlot: function (idx, item) {
      this.party[idx] = item || undefined;
      while (this.party.length && !this.party[this.party.length - 1]) this.party.pop();
      this.manual = true;
      saveManual(this.party);
      this._refreshMini();
      if (this.scene) {
        this.scene.setParty(this.party);
        var slot = this.scene.chars[idx];
        if (slot && !slot.empty) {
          slot._gs = 0.01;
          var o = { v: 0.01 };
          gsap.to(o, { v: 1, duration: 0.6, ease: 'back.out(1.8)', onUpdate: function () { slot._gs = o.v; } });
          this.scene.charJump(idx);
        }
      } else this._renderFallbackChars();
      toast2safe(item ? (item.name + ' — ' + T('в партии', 'in party')) : T('Слот освобождён', 'Slot cleared'));
    },
    /* ---------- взаимодействия сцены ---------- */
    _triggerChar: function (idx, fromCard) {
      var it = this.party[idx] || null;
      if (!it) { location.hash = '#/games'; return; }
      if (this.scene) this.scene.charJump(idx);
      try { window.fieldAudio && window.fieldAudio.pop(); } catch (e) { }
      this._bubble('char' + idx, phraseFor(it));
      this._fxAt('char' + idx);
      if (this.scene) this.scene.burst(this.scene.charWorldPos(idx).x, 2.4, this.scene.charWorldPos(idx).z, 0xFFD93D, 16, 2.6, 0.8, 1.1);
    },
    _onInteract: function (type, point) {
      if (!type) return;
      if (type.indexOf('char') === 0) { this._triggerChar(Number(type.slice(4)), false); return; }
      if (type === 'vending') {
        var drink = CFG.drinks[Math.floor(Math.random() * CFG.drinks.length)];
        if (this.scene) this.scene.burst(-5.1, 1.5, -4.2, 0x9FE8FF, 30, 3.6, 0.7, 1.1);
        try { window.fieldAudio && window.fieldAudio.vending(); } catch (e) { }
        this._bubble('vending', '🥤 ' + drink);
        toast2safe(T('Выпал напиток: ', 'You got a drink: ') + drink);
      } else if (type === 'graffiti') {
        this._bubble('graffiti', '🎨 ' + CFG.graffiti[Math.floor(Math.random() * CFG.graffiti.length)]);
        try { window.fieldAudio && window.fieldAudio.pop(); } catch (e) { }
      } else if (type === 'billboard') {
        if (this.scene) {
          var ev = CFG.events[Math.floor(Math.random() * CFG.events.length)];
          this.scene.setBillboard(ev);
        }
        this._bubble('billboard', '📣 ' + T('Анонсы листаются сами — клик для нового', 'Announcements cycle — click for a new one'));
      } else if (type === 'anomaly') {
        if (this.scene) this.scene.anomalyBoost();
        try { window.fieldAudio && window.fieldAudio.portal(); } catch (e) { }
        this._bubble('anomaly', '🌀 ' + T('Аномалия активна! Осторожно.', 'Anomaly is active! Careful.'));
        toast2safe(T('Аномалия усилилась на 2 секунды', 'Anomaly surged for 2 seconds'));
      }
    },
    _paintLabel: function (type) {
      if (!type) { this.el.label.classList.remove('show'); return; }
      var txt = '';
      if (type === 'vending') txt = T('Вендинг', 'Vending machine');
      else if (type === 'graffiti') txt = T('Граффити', 'Graffiti');
      else if (type === 'billboard') txt = T('Билборд', 'Billboard');
      else if (type === 'anomaly') txt = T('Портал аномалии', 'Anomaly portal');
      else if (type.indexOf('char') === 0) { var it = this.party[Number(type.slice(4))]; txt = it ? it.name : T('Пустой слот', 'Empty slot'); }
      this.el.label.textContent = txt;
      this.el.label.classList.add('show');
    },
    _bubble: function (anchor, text) {
      this._bubbleAnchor = anchor;
      this.el.bubble.textContent = text;
      this.el.bubble.classList.add('show');
      clearTimeout(this._bubbleTimer);
      var self = this;
      this._bubbleTimer = setTimeout(function () { self.el.bubble.classList.remove('show'); self._bubbleAnchor = null; }, 2700);
      this._positionOverlays();
    },
    _fxAt: function (anchor) {
      if (!this.scene) return;
      var p = this.scene.projectNamed(anchor);
      if (!p) return;
      for (var i = 0; i < 3; i++) {
        var s = document.createElement('span');
        s.className = 'fld-fx';
        s.textContent = Math.random() < 0.5 ? '★' : '♥';
        s.style.left = (p.x + (Math.random() - 0.5) * 60) + 'px';
        s.style.top = (p.y - 20) + 'px';
        s.style.animationDelay = (i * 0.09) + 's';
        this.el.gl.appendChild(s);
        (function (el) { setTimeout(function () { el.remove(); }, 1100 + i * 90); })(s);
      }
    },
    _positionOverlays: function () {
      if (!this.scene || !this.mounted) return;
      if (this._bubbleAnchor && this.el.bubble.classList.contains('show')) {
        var p = this.scene.projectNamed(this._bubbleAnchor);
        if (p && !p.behind) { this.el.bubble.style.left = p.x + 'px'; this.el.bubble.style.top = (p.y - 14) + 'px'; }
      }
      if (this._hoverType && this.el.label.classList.contains('show')) {
        var p2 = this.scene.projectNamed(this._hoverType);
        if (p2 && !p2.behind) { this.el.label.style.left = p2.x + 'px'; this.el.label.style.top = p2.y + 'px'; }
      }
    },
    /* ---------- фолбэк ---------- */
    _renderFallbackChars: function () {
      var host = this.el.fb.querySelector('.fb-chars');
      if (!host) return;
      host.innerHTML = '';
      var self = this;
      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var it = self.party[idx] || null;
          var d = document.createElement('div');
          d.className = 'fb-char';
          d.innerHTML = (it && it.art)
            ? '<img src="' + it.art.replace(/"/g, '&quot;') + '" alt="" onerror="this.remove()"><div class="fb-pod"></div>'
            : '<div class="fb-empty">?</div><div class="fb-pod"></div>';
          d.style.cursor = 'pointer';
          d.addEventListener('click', function () {
            if (!it) { location.hash = '#/games'; return; }
            self._bubbleElement(d, phraseFor(it));
          });
          host.appendChild(d);
        })(i);
      }
    },
    _bubbleElement: function (el, text) {
      this._bubbleAnchor = null;
      var r = el.getBoundingClientRect(), rootR = document.getElementById('field-root').getBoundingClientRect();
      this.el.bubble.textContent = text;
      this.el.bubble.style.left = (r.left - rootR.left + r.width / 2) + 'px';
      this.el.bubble.style.top = (r.top - rootR.top - 6) + 'px';
      this.el.bubble.classList.add('show');
      clearTimeout(this._bubbleTimer);
      var self = this;
      this._bubbleTimer = setTimeout(function () { self.el.bubble.classList.remove('show'); }, 2700);
    },
    /* ---------- quality / debug ---------- */
    applyQualityMode: function (mode) {
      this._qOverride = mode === 'auto' ? null : mode;
      this.quality = mode;
      if (mode === 'off') {
        this._teardownScene();
        this.fallbackMode = true;
        this.el.fb.hidden = false; this.el.gl.hidden = true;
        this.el.fb.dataset.preset = this.preset;
        this._renderFallbackChars();
      } else {
        if (this.fallbackMode || !this.scene) {
          this.fallbackMode = false;
          if (!this._webglOK()) { this.fallbackMode = true; }
          else this._startScene();
        }
        if (this.scene) this.scene.setQualityMode(mode);
      }
      this._updateRainBtn();
      var qv = this.el.debug.querySelector('.qv');
      if (qv) qv.textContent = mode;
    },
    _debugAction: function (a) {
      if (a === 'golden' || a === 'day' || a === 'night') this.setPreset(a);
      else if (a === 'rain') this.toggleRain();
      else if (a === 'glitch') { if (this.scene) this.scene.triggerGlitch(false); }
      else if (a === 'party') {
        this.party = demoParty(); this.manual = false;
        this._refreshMini();
        if (this.scene) this.scene.setParty(this.party); else this._renderFallbackChars();
        toast2safe(T('Демо-партия установлена', 'Demo party set'));
      } else if (a === 'quality') {
        var order = ['auto', 'high', 'low', 'off'];
        var nx = order[(order.indexOf(this.quality) + 1) % order.length];
        this.applyQualityMode(nx);
      } else if (a === 'stress') {
        if (this._stressTimer) { clearInterval(this._stressTimer); this._stressTimer = null; return; }
        if (!this.scene) return;
        var self = this;
        this._stressTimer = setInterval(function () {
          if (!self.scene) return;
          for (var i = 0; i < 8; i++) self.scene.burst((Math.random() - 0.5) * 14, 1 + Math.random() * 4, -3 - Math.random() * 18, [0x00E5FF, 0xFF3DA6, 0xC6FF4A, 0xFFE74A][i % 4], 13, 5, 0.9, 1.2);
        }, 110);
      }
    },
    _startFps: function () {
      var self = this;
      clearInterval(this._fpsTimer);
      this._fpsTimer = setInterval(function () {
        if (!self.mounted) return;
        var fv = self.el.debug.querySelector('.fv');
        if (fv) fv.textContent = self.scene ? self.scene.fps() : 'fallback';
      }, 500);
    },
    /* ---------- урок от круток ---------- */
    onPull: function (g, res) {
      if (!res || !res.length) return;
      if (!this.manual) {
        var d = deriveParty();
        if (d.length) this.party = d;
      }
      if (!this.mounted) return;
      this._refreshMini();
      if (this.scene) {
        this.scene.setParty(this.party);
        this.party.forEach(function (p, i) {
          if (p) setTimeout(function () { }, 0);
        });
      } else this._renderFallbackChars();
    },
    setPartyExternal: function (list) {
      this.party = (list || []).map(function (p) {
        return { g: p.g || 'ext', n: p.id || p.n || p.name || '?', name: p.name || p.n || '?', art: p.artUrl || p.art || '', rarity: p.rarity || 'mid', meta: p.meta || '' };
      }).slice(0, 3);
      this.manual = true;
      saveManual(this.party);
      if (this.mounted) {
        this._refreshMini();
        if (this.scene) this.scene.setParty(this.party); else this._renderFallbackChars();
      }
      return this.party;
    }
  };
  window.FieldPage = FieldPage;
  window.FieldAPI = {
    setParty: function (list) { return FieldPage.setPartyExternal(list); },
    getParty: function () { return FieldPage.party; },
    onPullComplete: function (g, res) { FieldPage.onPull(g, res); }
  };
  window.__fieldOnPull = function (g, res) { try { FieldPage.onPull(g, res); } catch (e) { } };
  /* прямая загрузка по #/field: route() в js06 срабатывает раньше этого скрипта */
  if (((location.hash || '').replace(/^#\/?/, '') === 'field')) { try { FieldPage.mount(); } catch (e) { } }
})();
