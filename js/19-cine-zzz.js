/* GACHA-HUB-FILE: Gacha Cinematic Engine — сцена ZZZ «Neon Signal Search».
   Кассета Master Tape → стена CRT-телевизоров (Three.js, кастомный GLSL:
   barrel-дисторсия, сканлайны, RGB-сдвиг, VHS-шум, глитч-срезы, инверсия кадра) →
   поиск по буквам B→A→S → S-событие (чёрный экран опасности, глитч, гигантская
   типографика GOLDEN SIGNAL!) → reveal-флипы → summary. */
(function () {
  'use strict';
  if (window.__gcine19) return; window.__gcine19 = true;
  var RARC = {
    low: { letter: 'B', c: '#4DA6FF' },
    mid: { letter: 'A', c: '#C98BFF' },
    top: { letter: 'S', c: '#FFB800' }
  };
  var CRT_VERT = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
  var CRT_FRAG = [
    'uniform sampler2D uMap; uniform float uTime; uniform float uOn; uniform float uGlitch; uniform float uInvert; uniform vec2 uRes; uniform vec4 uUv;',
    'varying vec2 vUv;',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }',
    'void main(){',
    ' vec2 uv = vUv;',
    ' vec2 c = uv - 0.5;',
    ' float r2 = dot(c,c);',
    ' vec2 duv = uv + c * r2 * 0.38;',
    ' float band = step(0.965, hash(vec2(floor(uv.y*26.0), floor(uTime*18.0))));',
    ' duv.x += band * uGlitch * 0.22 * (hash(vec2(floor(uv.y*26.0)+7.0, floor(uTime*18.0)))-0.5) * 2.0;',
    ' duv += (vec2(hash(uv*vec2(30.0)+floor(uTime*9.0)), hash(uv*vec2(30.0)-floor(uTime*9.0)))-0.5) * uGlitch * 0.012;',
    ' vec3 col = vec3(0.008, 0.010, 0.020);',
    ' if(duv.x>0.0 && duv.x<1.0 && duv.y>0.0 && duv.y<1.0){',
    '   float sh = 0.0016 + uGlitch*0.016;',
    '   vec2 tuv = duv * uUv.xy + uUv.zw;',
    '   col.r = texture2D(uMap, tuv + vec2(sh,0.0)).r;',
    '   col.g = texture2D(uMap, tuv).g;',
    '   col.b = texture2D(uMap, tuv - vec2(sh,0.0)).b;',
    ' }',
    ' float scan = 0.93 + 0.07*sin(duv.y*90.0);',
    ' float grille = 0.994 + 0.006*sin(duv.x*200.0);',
    ' float flick = 0.97 + 0.03*sin(uTime*97.0 + duv.y*42.0);',
    ' float vig = smoothstep(1.25, 0.30, r2*2.4);',
    ' col *= scan * grille * flick * (0.55 + 0.45*vig) * 1.25;',
    ' col += (hash(uv*uRes + floor(uTime*24.0))-0.5) * (0.028 + uGlitch*0.10);',
    ' col = mix(vec3(0.008,0.010,0.020), col, uOn);',
    ' col = mix(col, 1.0-col, uInvert);',
    ' gl_FragColor = vec4(col, 1.0);',
    '}'
  ].join('\n');
  function noiseTiles() {
    var tiles = [];
    for (var t = 0; t < 3; t++) {
      var c = document.createElement('canvas'); c.width = c.height = 128;
      var x = c.getContext('2d'), id = x.createImageData(128, 128);
      for (var i = 0; i < id.data.length; i += 4) { var v = 150 + Math.random() * 105; id.data[i] = v * 0.75; id.data[i + 1] = v * 0.88; id.data[i + 2] = v; id.data[i + 3] = 255; }
      x.putImageData(id, 0, 0); tiles.push(c);
    }
    return tiles;
  }
  function drawStatic(x, W, H, tiles, alpha) {
    x.fillStyle = '#0b0e1a'; x.fillRect(0, 0, W, H);
    x.save(); x.globalAlpha = alpha == null ? 1 : alpha;
    var tile = tiles[Math.floor(Math.random() * tiles.length)];
    x.drawImage(tile, 0, 0, W, H);
    x.globalAlpha *= 0.55;
    x.drawImage(tile, (Math.random() * 48 - 24) | 0, (Math.random() * 48 - 24) | 0, W, H);
    x.restore();
  }
  function drawOff(tv) {
    var x = tv.ctx; x.fillStyle = '#04050a'; x.fillRect(0, 0, tv.W, tv.H); tv.tex.needsUpdate = true;
  }
  function drawLetter(tv, letter) {
    var x = tv.ctx, W = tv.W, H = tv.H;
    x.fillStyle = '#05060e'; x.fillRect(0, 0, W, H);
    drawStatic(x, W, H, tv.tiles, 0.30);
    var col = letter === 'S' ? '#FFB800' : letter === 'A' ? '#C98BFF' : '#4DA6FF';
    x.save();
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.shadowColor = col; x.shadowBlur = letter === 'S' ? 34 : 20;
    x.fillStyle = col;
    x.font = '900 italic 118px system-ui, sans-serif';
    x.fillText(letter, W / 2, H / 2 + 4);
    x.restore();
    x.save(); x.fillStyle = 'rgba(168,225,255,0.55)'; x.font = '700 13px system-ui, sans-serif'; x.textAlign = 'left';
    x.fillText('CH-' + ('0' + (tv.idx + 1)).slice(-2), 12, H - 14);
    x.textAlign = 'right'; x.fillText('SIGNAL', W - 12, H - 14);
    x.restore();
    tv.state = 'letter'; tv.letter = letter; tv.tex.needsUpdate = true;
  }
  function drawArt(tv, rec) {
    var x = tv.ctx, W = tv.W, H = tv.H, R = RARC[rec.rarity];
    var g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, rec.rarity === 'top' ? '#8a6a1c' : rec.rarity === 'mid' ? '#4d2f82' : '#26509c');
    g.addColorStop(1, '#141126');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (tv.imgReady && tv.img) {
      var im = tv.img, sc = Math.max(W / im.width, H / im.height);
      var dw = im.width * sc, dh = im.height * sc;
      x.drawImage(im, (W - dw) / 2, (H - dh) * 0.1, dw, dh);
      x.fillStyle = 'rgba(255,255,255,0.07)'; x.fillRect(0, 0, W, H);
    }
    /* диагональный блик */
    x.save(); x.globalAlpha = 0.10; x.fillStyle = '#ffffff';
    x.beginPath(); x.moveTo(W * 0.1, H); x.lineTo(W * 0.55, 0); x.lineTo(W * 0.72, 0); x.lineTo(W * 0.27, H); x.closePath(); x.fill(); x.restore();
    /* нижняя плашка с именем */
    x.fillStyle = 'rgba(8,6,16,0.85)'; x.fillRect(0, H - 36, W, 36);
    x.fillStyle = '#FFB800'; x.fillRect(0, H - 36, W, 2);
    x.textAlign = 'left'; x.textBaseline = 'middle';
    x.font = '700 17px system-ui, sans-serif'; x.fillStyle = '#f7ead0';
    var nm = rec.name.length > 22 ? rec.name.slice(0, 21) + '…' : rec.name;
    x.fillText(nm, 12, H - 17);
    x.textAlign = 'right'; x.font = '900 italic 24px system-ui, sans-serif'; x.fillStyle = R.c;
    x.fillText(R.letter, W - 12, H - 18);
    tv.state = 'art'; tv.tex.needsUpdate = true;
  }
  function makeTV(eng, idx, w, h) {
    var W = 256, H = 192;
    var canvas = document.createElement('canvas'); canvas.width = W; canvas.height = 256;
    canvas.getContext('2d').setTransform(1, 0, 0, 0.75, 0, 0); /* POT-текстура: рисуем в логические 256x192 */
    var tex = new THREE.CanvasTexture(canvas);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: tex }, uTime: { value: 0 }, uOn: { value: 0 },
        uGlitch: { value: 0 }, uInvert: { value: 0 }, uRes: { value: new THREE.Vector2(W, H) }, uUv: { value: new THREE.Vector4(1, 0.5625, 0, 0.4375) }
      },
      vertexShader: CRT_VERT, fragmentShader: CRT_FRAG
    });
    var grp = new THREE.Group();
    var bezel = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.14, h * 1.22), new THREE.MeshBasicMaterial({ color: 0x0b0b13 }));
    bezel.position.z = -0.06;
    var screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    grp.add(bezel, screen);
    var tv = { idx: idx, grp: grp, mat: mat, tex: tex, canvas: canvas, ctx: canvas.getContext('2d'), W: W, H: H, tiles: eng._zzTiles, state: 'off', letter: '', img: null, imgReady: false, w: w, h: h };
    drawOff(tv);
    return tv;
  }
  function build(eng) {
    eng._zzTiles = noiseTiles();
    var n = eng.rewards.length;
    var wall = new THREE.Group();
    var narrow = eng.camera.aspect < 1.15;
    var tvs = [];
    if (n === 1) {
      var tv1 = makeTV(eng, 0, 14.5, 10.9);
      tv1.grp.position.set(0, 0.2, -9.5);
      wall.add(tv1.grp); tvs.push(tv1);
      if (narrow) { wall.scale.setScalar(0.8); wall.position.z = -3; }
    } else {
      var cols = 5, rows = Math.ceil(n / cols);
      for (var i = 0; i < n; i++) {
        var c = i % cols, r = Math.floor(i / cols);
        var tv = makeTV(eng, i, 5.3, 4.0);
        var x = (c - (cols - 1) / 2) * 6.0;
        var y = ((rows - 1) / 2 - r) * 4.6;
        tv.grp.position.set(x, y, -Math.abs(x) * 0.34 - 10.5);
        tv.grp.rotation.y = -x * 0.04;
        wall.add(tv.grp); tvs.push(tv);
      }
      if (narrow) { wall.scale.setScalar(0.68); wall.position.z = -4; }
    }
    eng.scene.add(wall);
    eng._zzzTvs = tvs; eng._zzzWall = wall;
    var acc = 0;
    eng._ticks.push(function (dt, t) {
      tvs.forEach(function (tv) { tv.mat.uniforms.uTime.value = t; });
      acc += dt;
      if (acc > 0.14) {
        acc = 0;
        tvs.forEach(function (tv) { if (tv.state === 'static') { drawStatic(tv.ctx, tv.W, tv.H, tv.tiles, 0.95); tv.tex.needsUpdate = true; } });
      }
    });
    /* preload артов */
    tvs.forEach(function (tv, i) {
      var rec = eng.rewards[i]; if (!rec.art) return;
      var im = new Image();
      if (/^https?:/.test(rec.art)) { try { im.crossOrigin = 'anonymous'; } catch (e) { } }
      im.onload = function () { tv.img = im; tv.imgReady = true; if (tv.state === 'art') drawArt(tv, rec); };
      im.onerror = function () { tv.img = null; };
      im.src = rec.art;
      tv.img = im;
    });
    /* DOM: строка поиска, опасность, гигантская типографика */
    var sl = document.createElement('div');
    sl.className = 'gc-searchline'; sl.style.opacity = '0';
    sl.innerHTML = eng._t('freq') + ' <b class="f">124.7</b> MHz · ' + eng._t('searching') + '…';
    eng.root.appendChild(sl); eng._zzSearch = sl;
    var dg = document.createElement('div'); dg.className = 'gc-danger'; eng.root.appendChild(dg); eng._zzDanger = dg;
    var bw = document.createElement('div');
    bw.className = 'gc-bigword';
    bw.innerHTML = '<div class="w1">' + eng._t('golden') + '</div><div class="w2">' + eng._t('srank') + '</div>';
    eng.root.appendChild(bw); eng._zzBig = bw;
    [0, 1].forEach(function (k) {
      var bar = document.createElement('div');
      bar.className = 'gc-glitchbar'; bar.style.top = (18 + k * 62) + '%';
      eng.root.appendChild(bar);
    });
    eng._zzBars = eng.root.querySelectorAll('.gc-glitchbar');
  }
  function tvWorldPos(tv) {
    var v = new THREE.Vector3();
    tv.grp.getWorldPosition(v);
    return v;
  }
  async function play(eng) {
    var A = window.GachaAudio, rewards = eng.rewards, tvs = eng._zzzTvs, ten = rewards.length > 1;
    /* 1. кассета */
    eng.zone = 'tape';
    var tapeWrap = document.createElement('div');
    tapeWrap.className = 'gc-tapewrap';
    tapeWrap.innerHTML = '<div class="gc-tape"><div class="gc-tlabel">' + eng._t('master') + '</div>' +
      '<div class="gc-reels"><div class="gc-reel"></div><div class="gc-reel"></div></div>' +
      '<div class="gc-tsub">Signal Search · ' + (ten ? '×10' : '×1') + '</div></div>';
    eng.root.appendChild(tapeWrap);
    var tape = tapeWrap.querySelector('.gc-tape');
    try { A && A.tapeClick(); } catch (e) { }
    await eng.tw(tape, { scale: 1, rotation: -1.5, opacity: 1, duration: 0.45, ease: 'back.out(1.6)', startAt: { scale: 0.55, rotation: -7, opacity: 0 } });
    await eng.wait(eng.skipLevel ? 40 : 780);
    try { A && A.whoosh(0.5); } catch (e) { }
    await eng.tw(tapeWrap, { scale: 1.7, opacity: 0, duration: 0.32, ease: 'power2.in' });
    tapeWrap.remove();
    /* 2. стена включается */
    eng.zone = 'wall';
    gsap.to(eng._zzSearch, { opacity: 1, duration: 0.4 });
    var freqEl = eng._zzSearch.querySelector('.f');
    var freqTimer = eng.every(90, function () { if (freqEl) freqEl.textContent = (118 + Math.random() * 14).toFixed(1); });
    var onJobs = tvs.map(function (tv, i) {
      return eng.tw(tv.mat.uniforms.uOn, { value: 1, duration: 0.3, delay: (eng.skipLevel ? 0 : i * 0.07) }).then(function () {
        tv.state = 'static'; drawStatic(tv.ctx, tv.W, tv.H, tv.tiles, 0.95); tv.tex.needsUpdate = true;
        try { A && A.tvOn(); } catch (e) { }
      });
    });
    await Promise.all(onJobs);
    await eng.wait(eng.skipLevel ? 40 : 420);
    /* 3. поиск по буквам */
    eng.zone = 'letters';
    var sIdx = -1;
    rewards.forEach(function (r, i) { if (r.rarity === 'top' && sIdx < 0) sIdx = i; });
    if (eng.skipLevel > 0) {
      tvs.forEach(function (tv, i) { drawLetter(tv, RARC[rewards[i].rarity].letter); });
    } else {
      for (var i2 = 0; i2 < tvs.length; i2++) {
        if (eng.skipLevel > 0) { tvs.forEach(function (tv, j) { drawLetter(tv, RARC[rewards[j].rarity].letter); }); break; }
        var tv2 = tvs[i2], fin = RARC[rewards[i2].rarity].letter;
        var seq = fin === 'S' ? ['B', 'A', 'S'] : fin === 'A' ? ['B', 'A'] : ['B'];
        for (var s = 0; s < seq.length; s++) {
          drawLetter(tv2, seq[s]);
          try { A && A.tvBeep(s); } catch (e) { }
          var gl = seq[s] === 'S' ? 1.6 : (seq[s] === 'A' ? 0.7 : 0.25);
          gsap.fromTo(tv2.mat.uniforms.uGlitch, { value: gl }, { value: 0, duration: 0.3, ease: 'power1.out' });
          await eng.wait(fin === 'S' ? 300 : 195);
          if (eng.skipLevel > 0) break;
        }
        tv2.grp.scale.setScalar(1.03);
        gsap.to(tv2.grp.scale, { x: 1, y: 1, z: 1, duration: 0.25 });
        await eng.wait(70);
      }
    }
    clearInterval(freqTimer);
    gsap.to(eng._zzSearch, { opacity: 0, duration: 0.35 });
    /* 4. S-событие */
    if (sIdx >= 0 && eng.skipLevel < 2) {
      eng.zone = 's-event';
      var stv = tvs[sIdx], sp = tvWorldPos(stv);
      eng.pool.burst(sp.x, sp.y, sp.z + 1.5, 0xFFB800, 70, 7, 1.2, 1.6, 1.4);
      gsap.to(eng._zzDanger, { opacity: 1, duration: 0.09, ease: 'power1.in' });
      try { A && A.dangerDown(); } catch (e) { }
      await eng.wait(340);
      try { A && A.glitchBurst(0.55); A && A.stingTop(); A && A.goldShine(); } catch (e) { }
      tvs.forEach(function (tv) { gsap.fromTo(tv.mat.uniforms.uGlitch, { value: 2.4 }, { value: 0, duration: 0.85, ease: 'power2.out' }); });
      eng._zzBars.forEach(function (b, k) { gsap.fromTo(b, { opacity: 0.9, x: k ? 60 : -60 }, { opacity: 0, x: 0, duration: 0.5 }); });
      gsap.fromTo(eng._zzBig, { opacity: 0, scale: 2.4, rotation: -8 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.3, ease: 'expo.out' });
      eng.flash('#FFB800', 0.5, 320);
      eng.shake(0.55, 480);
      eng.pool.burst(sp.x, sp.y, sp.z + 1.5, 0xFFB800, 120, 12, 1.5, 1.9, 2.0);
      eng.pool.burst(0, 0.4, -6, 0xFFF4B8, 60, 10, 1.2, 1.5, 1.2);
      await eng.wait(980);
      gsap.to(eng._zzBig, { opacity: 0, scale: 0.85, duration: 0.35 });
      gsap.to(eng._zzDanger, { opacity: 0, duration: 0.4 });
    }
    /* 5. reveal-флипы */
    eng.zone = 'reveal';
    var order = tvs.map(function (tv, i) { return i; });
    if (ten) order.sort(function (a, b) { return RARC[rewards[a].rarity].letter === 'S' ? 1 : RARC[rewards[b].rarity].letter === 'S' ? -1 : a - b; });
    for (var oi = 0; oi < order.length; oi++) {
      var idx = order[oi], tv3 = tvs[idx], rec = rewards[idx];
      drawArt(tv3, rec);
      gsap.fromTo(tv3.mat.uniforms.uInvert, { value: 1 }, { value: 0, duration: 0.16, ease: 'power1.out' });
      gsap.fromTo(tv3.grp.scale, { x: 1.07, y: 1.07, z: 1.07 }, { x: 1, y: 1, z: 1, duration: 0.4, ease: 'back.out(2)' });
      var wp = tvWorldPos(tv3);
      eng.pool.burst(wp.x, wp.y, wp.z + 1.2, rec.rarity === 'top' ? 0xFFB800 : rec.rarity === 'mid' ? 0xA259FF : 0x4DA6FF, 26, 4.5, 0.8, 1.2, 0.7);
      try {
        if (rec.rarity === 'top') { if (sIdx >= 0 && eng.skipLevel < 2) { A && A.impact(true); A && A.sparkle(); } else { A && A.revealPop('top'); } }
        else A && A.revealPop(rec.rarity);
      } catch (e) { }
      await eng.wait(eng.skipLevel ? 30 : (rec.rarity === 'top' ? 380 : 160));
    }
    if (!ten) {
      /* 1x: плашка с именем */
      var rec1 = rewards[0], R1 = RARC[rec1.rarity];
      var plate = document.createElement('div');
      plate.className = 'gc-plate';
      plate.innerHTML = (rec1.isNew ? '<span class="pnew">NEW</span>' : '') +
        '<span class="pr">' + R1.letter + ' ★</span>' +
        '<div class="pn">' + rec1.name.replace(/[<>&"]/g, '') + '</div>' +
        '<div class="pm">' + (rec1.meta || '') + '</div>';
      eng.root.appendChild(plate);
      gsap.to(plate, { opacity: 1, y: -30, duration: 0.45, ease: 'back.out(1.6)' });
      eng.zone = 'reveal1x';
      await eng.holdEnd();
      gsap.to(plate, { opacity: 0, duration: 0.3 });
      eng.zone = 'done';
      return;
    }
    await eng.wait(eng.skipLevel ? 40 : 520);
    eng.zone = 'summary';
    await eng.showSummary();
    eng.zone = 'done';
  }
  window.__gcineZZZ = { build: build, play: play };
})();
