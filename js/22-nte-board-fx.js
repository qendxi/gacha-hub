/* GACHA-HUB-FILE: NteBoardFX — кинематографичные эффекты экрана поля NTE.
   Только презентация (вызывается из renderBoard/animateRoll/nteCharDrop/doNTEv2 в js02).
   Механика доски, кубики и результаты здесь не меняются. При skip/reduced-motion — тишина. */
(function () {
  'use strict';
  if (window.__fx22) return; window.__fx22 = true;
  function lang() { return (typeof G !== 'undefined' && G && G.lang === 'en') ? 'en' : 'ru'; }
  function reduced() {
    try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return true; } catch (e) { }
    try { if (typeof effectsDisabled === 'function' && effectsDisabled()) return true; } catch (e) { }
    return false;
  }
  function enabled(ov) {
    if (!ov) return false;
    if (ov.dataset && ov.dataset.skip === '1') return false;
    if (reduced()) return false;
    return true;
  }
  function ovOf(el) { try { return el.closest ? el.closest('.ov') : null; } catch (e) { return null; } }
  function skyHTML() {
    var wins = '', seed = 987654321;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    for (var i = 0; i < 90; i++) {
      var x = Math.round(16 + rnd() * 1168), y = Math.round(230 + rnd() * 340), w = (i % 5 === 0) ? '#35E6FF' : '#FFD39A';
      wins += '<rect x="' + x + '" y="' + y + '" width="7" height="10" fill="' + w + '" opacity="0.85"/>';
    }
    return '<svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      '<g fill="#0D0A20"><rect x="-10" y="300" width="180" height="300"/><rect x="200" y="210" width="140" height="390"/><rect x="360" y="330" width="200" height="270"/><rect x="580" y="170" width="150" height="430"/><rect x="750" y="320" width="190" height="280"/><rect x="960" y="240" width="140" height="360"/><rect x="1120" y="350" width="120" height="250"/></g>' +
      '<g>' + wins + '</g>' +
      '<g font-family="system-ui" font-weight="900" font-size="34"><text x="215" y="200" fill="#35E6FF">HETERRA</text><text x="770" y="300" fill="#FF2BD6">カフェ</text><text x="590" y="160" fill="#8A5CFF">ANOMALY</text></g></svg>';
  }
  function burst(stage, anchorEl, color, n) {
    if (!stage || !anchorEl || !stage.getBoundingClientRect) return;
    var sr = stage.getBoundingClientRect(), r = anchorEl.getBoundingClientRect();
    if (!r.width && !r.height) return;
    var cx = r.left + r.width / 2 - sr.left, cy = r.top + r.height / 2 - sr.top;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'fx-spark';
      var a = Math.random() * Math.PI * 2, d = 34 + Math.random() * 74;
      s.style.left = cx + 'px'; s.style.top = cy + 'px';
      s.style.setProperty('--c', color);
      s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px');
      s.style.setProperty('--dy', (Math.sin(a) * d - 18).toFixed(0) + 'px');
      s.style.setProperty('--rot', Math.floor(Math.random() * 320 - 160) + 'deg');
      var sz = 3 + Math.random() * 5;
      s.style.width = sz + 'px'; s.style.height = sz + 'px';
      s.style.animationDelay = (Math.random() * 0.06) + 's';
      stage.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 780); })(s);
    }
  }
  function popName(stage, tile, text, rar) {
    if (!stage || !tile || !text) return;
    var sr = stage.getBoundingClientRect(), r = tile.getBoundingClientRect();
    var d = document.createElement('div');
    d.className = 'fx-pop r-' + rar;
    d.textContent = text;
    d.style.left = (r.left + r.width / 2 - sr.left) + 'px';
    d.style.top = (r.top - sr.top) + 'px';
    stage.appendChild(d);
    setTimeout(function () { d.remove(); }, 1200);
  }
  var FX = {
    cineOn: function (ov) {
      if (!ov) return;
      ov.classList.add('nte-cine');
      if (ov._nteFxEls) return;
      var sky = document.createElement('div');
      sky.className = 'nte-sky';
      sky.innerHTML = skyHTML();
      var bt = document.createElement('div');
      bt.className = 'nte-bar t'; bt.innerHTML = '<span class="bt">SCARBOROUGH FAIR</span>';
      var bb = document.createElement('div');
      bb.className = 'nte-bar b';
      bb.innerHTML = '<span class="bt">' + (lang() === 'ru' ? 'АНОМАЛИЯ РЯДОМ' : 'ANOMALY NEARBY') + '</span>';
      ov.appendChild(sky); ov.appendChild(bt); ov.appendChild(bb);
      ov._nteFxEls = { sky: sky, bt: bt, bb: bb };
      if (enabled(ov)) {
        requestAnimationFrame(function () { bt.classList.add('on'); bb.classList.add('on'); });
      }
    },
    cineOff: function (ov) {
      if (!ov) return;
      ov.classList.remove('nte-cine');
      var els = ov._nteFxEls;
      if (els) {
        try { els.sky.remove(); els.bt.remove(); els.bb.remove(); } catch (e) { }
        ov._nteFxEls = null;
      }
    },
    decorate: function (stage) {
      if (!stage || !stage.querySelector) return;
      var ch = stage.querySelector('.chuppa');
      if (ch) {
        ch.classList.add('fx-token');
        if ((ch.textContent || '').trim() === 'C') ch.textContent = '★';
      }
      var dice = stage.querySelector('.dice');
      if (dice) dice.classList.add('fx-dice');
      var t0 = stage.querySelector('.btile[data-t="0"]');
      if (t0) t0.classList.add('is-start');
    },
    step: function (ch, stage, idx) {
      if (!ch) return;
      var ov = ovOf(ch);
      if (!enabled(ov)) return;
      ch.classList.remove('hop'); void ch.offsetWidth; ch.classList.add('hop');
      var tile = stage ? stage.querySelector('.btile[data-t="' + idx + '"]') : null;
      if (tile) tile.classList.add('trail');
    },
    diceLand: function (dice, rar) {
      if (!dice) return;
      dice.classList.remove('land', 'r-top', 'r-mid', 'r-low');
      void dice.offsetWidth;
      if (rar) dice.classList.add('r-' + rar);
      if (enabled(ovOf(dice))) dice.classList.add('land');
    },
    popEl: function (el) {
      if (!el || !enabled(ovOf(el))) return;
      el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    },
    land: function (stage, tile, roll) {
      if (!stage || !tile) return;
      var ov = ovOf(stage);
      if (!enabled(ov)) return;
      var rec = roll && roll.rec;
      var color = '#35E6FF', rar = (rec && rec.r) || 'low';
      if (rec && rec.t === 'skin') { color = '#FF2BD6'; rar = 'skin'; }
      else if (rar === 'top') color = '#FFD93D';
      else if (rar === 'mid') color = '#B26BFF';
      tile.classList.add('boom');
      setTimeout(function () { tile.classList.remove('boom'); }, 500);
      burst(stage, tile, color, rar === 'top' ? 24 : 14);
      var isC = false;
      try { isC = rec && typeof isChar === 'function' && isChar(rec); } catch (e) { }
      if (rec && (isC || rar === 'top' || rar === 'skin')) {
        var label = '';
        try { label = typeof nm === 'function' ? nm(rec) : (rec.n || ''); } catch (e) { label = rec.n || ''; }
        popName(stage, tile, label, rar);
      }
    },
    wipe: function (ov, stage, idx) {
      if (!ov || !enabled(ov) || !idx || idx <= 1) return;
      var wrap = document.createElement('div');
      wrap.className = 'nte-wipe';
      [20, 46, 72].forEach(function (top, i) {
        var bar = document.createElement('i');
        bar.style.top = top + '%';
        bar.style.animationDelay = (i * 0.04) + 's';
        wrap.appendChild(bar);
      });
      ov.appendChild(wrap);
      var board = stage ? stage.querySelector('.board') : null;
      if (board) {
        board.classList.add('rgb');
        setTimeout(function () { board.classList.remove('rgb'); }, 200);
      }
      setTimeout(function () { wrap.remove(); }, 360);
    },
    dropFx: function (ov, stage, rec) {
      if (!stage || !stage.querySelector) return;
      var hero = stage.querySelector('.hero');
      if (!hero) return;
      hero.classList.add('nte-drop', 'r-' + ((rec && rec.r) || 'low'));
      if (!enabled(ov)) return;
      var ring = document.createElement('div');
      ring.className = 'nte-ring';
      hero.appendChild(ring);
      var img = hero.querySelector('.hero-img') || hero;
      burst(stage, img, (rec && rec.r === 'top') ? '#FFD93D' : (rec && rec.r === 'mid' ? '#B26BFF' : '#35E6FF'), 26);
      setTimeout(function () { try { ring.remove(); } catch (e) { } }, 2600);
    }
  };
  window.NteBoardFX = FX;
})();
