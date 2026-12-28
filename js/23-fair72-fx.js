/* GACHA-HUB-FILE: Fair72FX — кинематографичная подача экрана поля NTE (FAIR72).
   Вызывается из fair72Run/fair72Char (js02). Только презентация:
   тамбл кубика с лендингом, фоллоу-камера за фишкой, искры/флэш при лендинге, сплеш персонажа.
   Механика бросков (fair72Resolve) и тайминги (pause/speed) не меняются.
   При skip / reduced-motion / data-motion=off — тишина, работает штатная анимация. */
(function () {
  'use strict';
  if (window.__fx23) return; window.__fx23 = true;
  var FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  function speed() { try { return Number(G.fairSpeed) || 1; } catch (e) { return 1; } }
  function reduced() {
    try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return true; } catch (e) { }
    try { if (typeof effectsDisabled === 'function' && effectsDisabled()) return true; } catch (e) { }
    try { if (document.documentElement.dataset.motion === 'off') return true; } catch (e) { }
    return false;
  }
  function enabled(root) {
    if (!root) return false;
    if (root.dataset && root.dataset.skip === '1') return false;
    return !reduced();
  }
  function burst(container, anchorEl, color, n) {
    if (!container || !anchorEl || !container.getBoundingClientRect || !anchorEl.getBoundingClientRect) return;
    var sr = container.getBoundingClientRect(), r = anchorEl.getBoundingClientRect();
    if (!r.width && !r.height) return;
    var cx = r.left + r.width / 2 - sr.left;
    var cy = r.top + r.height / 2 - sr.top + (container.scrollTop || 0);
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'fx-spark';
      var a = Math.random() * Math.PI * 2, d = 36 + Math.random() * 80;
      s.style.left = cx + 'px'; s.style.top = cy + 'px';
      s.style.setProperty('--c', color);
      s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * d - 16).toFixed(0) + 'px');
      s.style.setProperty('--rot', Math.floor(Math.random() * 320 - 160) + 'deg');
      var sz = 3 + Math.random() * 5;
      s.style.width = sz + 'px'; s.style.height = sz + 'px';
      s.style.animationDelay = (Math.random() * 0.06) + 's';
      container.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 800); })(s);
    }
  }
  function flash(root, color) {
    var d = document.createElement('div');
    d.className = 'fx-flash';
    d.style.setProperty('--fxc', color);
    root.appendChild(d);
    setTimeout(function () { d.remove(); }, 600);
  }
  function follow(root, force) {
    var zoom = 1;
    try { zoom = Number(G.fairZoom) || 1; } catch (e) { }
    if (zoom <= 1.05 && !force) return;
    var vp = root.querySelector('.f72-viewport');
    var tile = root.querySelector('.f72-tile.is-current');
    if (!vp || !tile) return;
    var tr = tile.getBoundingClientRect(), vr = vp.getBoundingClientRect();
    if (!vr.width) return;
    var diff = (tr.left + tr.width / 2) - (vr.left + vr.width / 2);
    if (!force && Math.abs(diff) < vr.width * 0.27) return;
    try { vp.scrollTo({ left: vp.scrollLeft + diff, behavior: (speed() <= 1.5 && !force) ? 'smooth' : 'auto' }); } catch (e) { }
  }
  function popAt(root, tile, text, rar) {
    if (!root || !tile || !text || !root.getBoundingClientRect) return;
    var sr = root.getBoundingClientRect(), r = tile.getBoundingClientRect();
    var d = document.createElement('div');
    d.className = 'fx-pop r-' + rar;
    d.textContent = text;
    d.style.left = (r.left + r.width / 2 - sr.left) + 'px';
    d.style.top = (r.top - sr.top + (root.scrollTop || 0)) + 'px';
    root.appendChild(d);
    setTimeout(function () { d.remove(); }, 1200);
  }
  var FX = {
    diceShow: function (root, steps, hard) {
      var die = root && (root.querySelector('#f72-die') || root.querySelector('#cb-die'));
      if (!die) return;
      function finalize(animate) {
        die.textContent = hard ? 'S' : (FACES[steps - 1] || '⚄');
        die.setAttribute('aria-label', hard ? 'Гарант' : ('Кубик: ' + steps));
        die.classList.remove('fair-rolling', 'fx-tumbling');
        if (hard) die.classList.add('fx-die-top'); else die.classList.remove('fx-die-top');
        if (animate && enabled(root)) {
          die.classList.remove('fx-dice-land'); void die.offsetWidth; die.classList.add('fx-dice-land');
        }
      }
      if (!enabled(root)) { finalize(false); return; }
      var dur = 620 / speed();
      die.classList.add('fair-rolling', 'fx-tumbling');
      die.classList.remove('fx-die-top');
      if (dur < 170) { setTimeout(function () { finalize(true); }, Math.max(60, dur)); return; }
      var iv = setInterval(function () {
        if (root.dataset.skip === '1') { clearInterval(iv); finalize(false); return; }
        die.textContent = FACES[Math.floor(Math.random() * 6)];
      }, 65);
      setTimeout(function () { clearInterval(iv); finalize(true); }, dur);
    },
    open: function (root) {
      if (!root) return;
      root.classList.remove('fx-cine', 'fx-open');
      void root.offsetWidth;
      root.classList.add('fx-open');
      clearTimeout(root._fxOpenTimer);
      root._fxOpenTimer = setTimeout(function () { root.classList.remove('fx-open'); }, 1800);
      if (reduced()) return;
      if (!root.querySelector('.fx-water')) {
        var water = document.createElement('div');
        water.className = 'fx-water';
        water.setAttribute('aria-hidden', 'true');
        root.appendChild(water);
      }
      var stage0 = root.querySelector('.f72-stage');
      if (stage0 && !stage0.querySelector('.fx-clouds')) {
        var layer = document.createElement('div');
        layer.className = 'fx-clouds';
        layer.setAttribute('aria-hidden', 'true');
        for (var i = 0; i < 4; i++) {
          var cl = document.createElement('div');
          cl.className = 'fx-cloud';
          cl.style.top = (1 + i * 5) + '%';
          cl.style.animationDuration = (64 + i * 18) + 's';
          cl.style.animationDelay = (-(i * 26)) + 's';
          cl.style.width = Math.round(240 + (i % 3) * 110) + 'px';
          layer.appendChild(cl);
        }
        stage0.appendChild(layer);
      }
      var stage = root.querySelector('.f72-stage');
      if (stage && !stage.querySelector('.fx-bush')) {
        var spots = [['1.5%', '0%'], ['92%', '1%'], ['1%', '82%'], ['91%', '80%'], ['44%', '90%']];
        spots.forEach(function (sp, i) {
          var b = document.createElement('div');
          b.className = 'fx-bush fx-decor';
          b.style.left = sp[0]; b.style.top = sp[1];
          b.style.width = (78 + (i % 3) * 34) + 'px';
          b.style.height = (42 + (i % 2) * 14) + 'px';
          stage.appendChild(b);
        });
        [[5, 7], [95, 6], [3, 64], [97, 62]].forEach(function (p) {
          var l = document.createElement('div');
          l.className = 'fx-lamp fx-decor';
          l.style.left = p[0] + '%'; l.style.top = p[1] + '%';
          stage.appendChild(l);
        });
      }
    },
    step: function (root, frame) {
      if (!root) return;
      root.classList.add('fx-cine');
      if (!enabled(root)) return;
      if (speed() <= 2) follow(root, false);
    },
    land: function (root, view, ev) {
      if (!root || !view) return;
      root.classList.add('fx-cine');
      if (!enabled(root)) return;
      var tile = root.querySelector('.f72-tile[data-route="' + view.route + '"][data-index="' + view.index + '"]');
      if (!tile) return;
      var type = (ev && ev.type) || '';
      var color = '#F5CE8B';
      if (type === 'charS') color = '#FFD93D';
      else if (type === 'charA') color = '#B26BFF';
      else if (type === 'chest' || type === 'hero') color = '#FFD93D';
      else if (type === 'dice' || type === 'dice5') color = '#7CF2A0';
      else if (type === 'warp' || type === 'lost') color = '#35E6FF';
      else if (ev && ev.results && ev.results[0] && ev.results[0].r === 'top') color = '#FFD93D';
      else if (ev && ev.results && ev.results[0] && ev.results[0].r === 'mid') color = '#B26BFF';
      tile.style.setProperty('--fxc', color);
      tile.classList.remove('fx-land'); void tile.offsetWidth; tile.classList.add('fx-land');
      setTimeout(function () { tile.classList.remove('fx-land'); }, 640);
      burst(root, tile, color, type === 'charS' ? 34 : 20);
      var rec0 = ev && ev.results && ev.results[0];
      if (rec0) {
        var lbl = '';
        try { lbl = (typeof nm === 'function') ? nm(rec0) : (rec0.n || ''); } catch (e) { lbl = rec0.n || ''; }
        if (lbl) popAt(root, tile, lbl, (rec0.t === 'skin' ? 'skin' : rec0.r) || 'low');
      }
      if (type === 'charS' || type === 'chest' || type === 'hero') flash(root, color);
      if (speed() <= 2) follow(root, true);
    },
    charFx: function (root, rec) {
      if (!root) return;
      var modal = root.querySelector('#f72-character');
      if (!modal) return;
      modal.classList.remove('fx-char');
      void modal.offsetWidth;
      modal.classList.add('fx-char', 'r-' + ((rec && rec.r) || 'low'));
      if (!enabled(root)) return;
      var art = modal.querySelector('#f72-char-art');
      if (art) burst(modal, art, (rec && rec.r === 'top') ? '#FFD93D' : '#B26BFF', 22);
      flash(root, (rec && rec.r === 'top') ? '#FFD93D' : '#B26BFF');
    }
  };
  window.Fair72FX = FX;
})();
