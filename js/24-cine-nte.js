/* GACHA-HUB-FILE: Gacha Cinematic Engine — сцена NTE «Anomaly Field».
   Третий режим движка (наряду с Genshin Celestial Wish и ZZZ Signal Search):
   закатная улица Heterra (Three.js), портал аномалии с fresnel-диском и осколками,
   глитч-всплеск для топа, reveal через общий splash движка, summary в конце.
   Подключается тем же тумблером «3D крутка» (G.cine), что и GI/ZZZ. */
(function () {
  'use strict';
  if (window.__gcine24) return; window.__gcine24 = true;
  var RANKS = { low: 0, mid: 1, top: 2 };

  function cnv(w, h, draw) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    return t;
  }
  function glowTex() {
    return cnv(128, 128, function (x) {
      var g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    });
  }
  function skyTex() {
    return cnv(512, 256, function (x, w, h) {
      var g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0d0620'); g.addColorStop(0.42, '#2b1150'); g.addColorStop(0.68, '#6d1f52');
      g.addColorStop(0.86, '#c65b4e'); g.addColorStop(1, '#ff9e7d');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      var seed = 7;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      x.fillStyle = 'rgba(255,255,255,.8)';
      for (var i = 0; i < 70; i++) { x.globalAlpha = 0.25 + rnd() * 0.6; x.fillRect(rnd() * w, rnd() * h * 0.4, 1.6, 1.6); }
      x.globalAlpha = 1;
      var m = x.createRadialGradient(w * 0.78, h * 0.3, 4, w * 0.78, h * 0.3, 90);
      m.addColorStop(0, 'rgba(255,224,170,.95)'); m.addColorStop(0.25, 'rgba(255,180,120,.5)'); m.addColorStop(1, 'rgba(255,160,110,0)');
      x.fillStyle = m; x.fillRect(w * 0.55, 0, w * 0.45, h * 0.7);
    });
  }
  function groundTex() {
    return cnv(512, 512, function (x, w, h) {
      x.fillStyle = '#221a40'; x.fillRect(0, 0, w, h);
      var seed = 31;
      function rnd() { seed = (seed * 48271) % 2147483647; return seed / 2147483647; }
      for (var i = 0; i < 2600; i++) {
        x.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.25)';
        x.fillRect(rnd() * w, rnd() * h, 2, 2);
      }
      x.fillStyle = 'rgba(255,231,74,.75)';
      for (var y = 8; y < h; y += 56) x.fillRect(w / 2 - 4, y, 8, 30);
      var cols = ['rgba(0,229,255,.20)', 'rgba(255,61,166,.18)', 'rgba(138,92,255,.20)'];
      for (var p = 0; p < 14; p++) {
        x.fillStyle = cols[p % 3];
        x.beginPath();
        x.ellipse(rnd() * w, rnd() * h, 18 + rnd() * 46, 7 + rnd() * 14, 0, 0, Math.PI * 2);
        x.fill();
      }
    });
  }
  function facadeTex(base, seedBase) {
    return cnv(256, 256, function (x, w, h) {
      x.fillStyle = base; x.fillRect(0, 0, w, h);
      var seed = seedBase;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      for (var ry = 0; ry < 11; ry++) for (var rx = 0; rx < 7; rx++) {
        var lit = rnd();
        x.fillStyle = lit > 0.62 ? (rnd() > 0.75 ? '#9beaff' : '#ffd39a') : 'rgba(6,8,20,.9)';
        x.globalAlpha = lit > 0.62 ? (0.55 + rnd() * 0.45) : 1;
        x.fillRect(14 + rx * 34, 16 + ry * 22, 20, 13);
      }
      x.globalAlpha = 1;
    });
  }
  function signTex(text, color, fontPx) {
    return cnv(512, 128, function (x, w, h) {
      x.clearRect(0, 0, w, h);
      x.font = '900 ' + (fontPx || 56) + 'px system-ui, sans-serif';
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.shadowColor = color; x.shadowBlur = 26;
      x.fillStyle = color;
      x.fillText(text, w / 2, h / 2);
      x.shadowBlur = 8; x.fillStyle = '#ffffff';
      x.globalAlpha = 0.85; x.fillText(text, w / 2, h / 2);
    });
  }

  var PORTAL_VERT = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }';
  var PORTAL_FRAG = [
    'uniform float uTime; uniform float uGlitch; uniform vec3 uColor; varying vec2 vUv;',
    'void main(){',
    ' vec2 c = vUv - 0.5;',
    ' c.x += uGlitch * 0.05 * sin(uTime * 91.0 + vUv.y * 46.0);',
    ' float r = length(c) * 2.0;',
    ' float ang = atan(c.y, c.x);',
    ' float sw = sin(ang * 3.0 - uTime * 2.2 + r * 7.0) * 0.5 + 0.5;',
    ' float a = smoothstep(1.0, 0.12, r) * (0.3 + 0.7 * sw);',
    ' a *= 0.8 + 0.2 * sin(uTime * 7.0);',
    ' vec3 col = uColor * (0.5 + 0.55 * sw) + vec3(uGlitch * 0.22, 0.0, uGlitch * 0.18);',
    ' gl_FragColor = vec4(col, a * 0.72);',
    '}'
  ].join('\n');

  function build(eng) {
    var scene = eng.scene;
    scene.fog = new THREE.Fog(0x1c1033, 16, 68);
    eng._camBase = { x: 0, y: 0.7, z: 9.5 };
    var glow = glowTex();
    scene.add(new THREE.AmbientLight(0x8a76c0, 0.7));

    /* небо */
    var sky = new THREE.Mesh(new THREE.PlaneGeometry(170, 62),
      new THREE.MeshBasicMaterial({ map: skyTex(), fog: false }));
    sky.position.set(0, 10, -58);
    scene.add(sky);

    /* улица */
    var ground = new THREE.Mesh(new THREE.PlaneGeometry(150, 95),
      new THREE.MeshLambertMaterial({ map: groundTex(), color: 0xe2dbff }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -2.4, -20);
    scene.add(ground);

    /* здания и вывески */
    var bases = ['#241a3e', '#1c2438', '#2c1e3a', '#182034', '#261a30'];
    var signs = [
      ['HETERRA', '#00E5FF'], ['カフェ', '#FF3DA6'], ['ANOMALY', '#8A5CFF'],
      ['NO SIGNAL', '#FF3DA6'], ['24H', '#C6FF4A'], ['FAIR', '#FFE74A']
    ];
    var seed = 12345;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var bIdx = 0;
    [-1, 1].forEach(function (side) {
      var z = -5;
      while (z > -50) {
        var w2 = 4 + rnd() * 3.5, h2 = 6 + rnd() * 13, d2 = 4 + rnd() * 3;
        var tex = facadeTex(bases[bIdx % bases.length], 1000 + bIdx * 37);
        var b = new THREE.Mesh(new THREE.BoxGeometry(w2, h2, d2),
          new THREE.MeshBasicMaterial({ map: tex, color: 0x9a93c8 }));
        b.position.set(side * (7.5 + rnd() * 2.5), -2.4 + h2 / 2, z - d2 / 2);
        scene.add(b);
        if (bIdx % 3 === 0) {
          var sg = signs[(bIdx / 3 | 0) % signs.length];
          var sign = new THREE.Mesh(new THREE.PlaneGeometry(w2 * 0.95, w2 * 0.95 * 0.32),
            new THREE.MeshBasicMaterial({ map: signTex(sg[0], sg[1], sg[0].length > 6 ? 44 : 60), transparent: true, depthWrite: false }));
          sign.position.set(b.position.x - side * (w2 / 2 + 0.06), b.position.y + h2 * 0.04, b.position.z);
          sign.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
          scene.add(sign);
          var refl = new THREE.Mesh(new THREE.PlaneGeometry(sign.geometry.parameters.width, 3.2),
            new THREE.MeshBasicMaterial({ color: sg[1] === '#00E5FF' ? 0x00E5FF : 0xFF3DA6, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }));
          refl.rotation.x = -Math.PI / 2;
          refl.position.set(b.position.x - side * (w2 / 2 + 1.6), -2.36, b.position.z);
          scene.add(refl);
        }
        z -= d2 + 0.6 + rnd() * 1.4;
        bIdx++;
      }
    });

    /* фонари */
    var lampGlowMat = new THREE.SpriteMaterial({ map: glow, color: 0xFFD39A, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
    [[-4.6, -3.5], [4.6, -3.5], [-4.8, -13], [4.8, -13], [-5, -24], [5, -24]].forEach(function (p, i) {
      var pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 3.6, 6),
        new THREE.MeshBasicMaterial({ color: 0x141126 }));
      pole.position.set(p[0], -0.6, p[1]);
      scene.add(pole);
      var head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xFFE2B0 }));
      head.position.set(p[0], 1.25, p[1]);
      scene.add(head);
      var gl = new THREE.Sprite(lampGlowMat);
      gl.scale.set(2.3, 2.3, 1);
      gl.position.copy(head.position);
      scene.add(gl);
      if (i < 2) {
        var pl = new THREE.PointLight(0xFFD39A, 1.15, 19, 1.8);
        pl.position.set(p[0], 1.3, p[1]);
        scene.add(pl);
      }
    });

    /* портал аномалии */
    var portal = new THREE.Group();
    portal.position.set(0, 0.15, -7);
    var torus = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.08, 10, 48),
      new THREE.MeshBasicMaterial({ color: 0xB26BFF }));
    portal.add(torus);
    var pMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uGlitch: { value: 0 }, uColor: { value: new THREE.Color(0x8A5CFF) } },
      vertexShader: PORTAL_VERT, fragmentShader: PORTAL_FRAG,
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending
    });
    var disc = new THREE.Mesh(new THREE.CircleGeometry(1.66, 48), pMat);
    portal.add(disc);
    var pLight = new THREE.PointLight(0x8A5CFF, 1.1, 22, 1.6);
    portal.add(pLight);
    var shards = [];
    var shardCols = [0xB26BFF, 0x35E6FF, 0xFFD93D, 0xFF3DA6];
    for (var si = 0; si < 10; si++) {
      var sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.13 + (si % 3) * 0.05),
        new THREE.MeshBasicMaterial({ color: shardCols[si % 4] }));
      portal.add(sh);
      shards.push({ m: sh, a: (si / 10) * Math.PI * 2, r: 2.1 + (si % 3) * 0.45, sp: 0.5 + (si % 4) * 0.22, bob: si * 1.7 });
    }
    portal.scale.setScalar(0.01);
    scene.add(portal);
    eng._ntePortal = { grp: portal, torus: torus, mat: pMat, light: pLight, shards: shards };

    /* дымка над улицей */
    var mists = [];
    for (var mi = 0; mi < 6; mi++) {
      var mist = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0x8A5CFF, transparent: true, opacity: 0.05 + (mi % 3) * 0.02, depthWrite: false }));
      mist.scale.set(11 + mi * 1.5, 3.2, 1);
      mist.position.set((mi % 2 ? 1 : -1) * (2 + mi * 0.7), -1.5, -5 - mi * 3.4);
      scene.add(mist);
      mists.push(mist);
    }

    /* DOM: глитч-бары и крупный текст события */
    var glitch = document.createElement('div');
    glitch.className = 'gc-nte-glitch';
    glitch.innerHTML = '<i style="top:22%"></i><i style="top:47%"></i><i style="top:71%"></i>';
    eng.root.appendChild(glitch);
    eng._nteGlitchEl = glitch;
    var big = document.createElement('div');
    big.className = 'gc-nte-big';
    big.hidden = true;
    eng.root.appendChild(big);
    eng._nteBigEl = big;

    eng._ticks.push(function (dt, t) {
      pMat.uniforms.uTime.value = t;
      pMat.uniforms.uGlitch.value = Math.max(0, pMat.uniforms.uGlitch.value - dt * 3.2);
      var s = 1 + Math.sin(t * 2.1) * 0.045 + Math.sin(t * 5.7) * 0.015;
      if (portal.scale.x > 0.05) { torus.scale.setScalar(s); }
      pLight.intensity = 1.05 + Math.sin(t * 3.3) * 0.25 + pMat.uniforms.uGlitch.value * 1.4;
      shards.forEach(function (sh) {
        var a = sh.a + t * sh.sp;
        sh.m.position.set(Math.cos(a) * sh.r, Math.sin(t * 1.3 + sh.bob) * 0.35, Math.sin(a) * sh.r * 0.55);
        sh.m.rotation.x = t * sh.sp * 1.7; sh.m.rotation.y = t * sh.sp * 2.3;
      });
      mists.forEach(function (m, i) {
        m.position.x += Math.sin(t * 0.22 + i * 1.9) * dt * 0.35;
      });
    });
  }

  function glitchFx(eng, strong) {
    if (eng._ntePortal) eng._ntePortal.mat.uniforms.uGlitch.value = strong ? 1 : 0.55;
    var el = eng._nteGlitchEl;
    if (el) {
      el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
      clearTimeout(eng._nteGlitchTimer);
      eng._nteGlitchTimer = setTimeout(function () { el.classList.remove('on'); }, strong ? 420 : 300);
    }
    try { window.GachaAudio && window.GachaAudio.nteGlitch(); } catch (e) { }
  }
  function bigText(eng, txt, color) {
    var el = eng._nteBigEl;
    if (!el) return;
    el.textContent = txt;
    el.style.setProperty('--nte-big-c', color || '#FFD93D');
    el.hidden = false;
    gsap.killTweensOf(el);
    gsap.fromTo(el, { opacity: 0, scale: 1.6, letterSpacing: '0.7em' },
      { opacity: 1, scale: 1, letterSpacing: '0.22em', duration: 0.38, ease: 'power3.out' });
  }
  function bigHide(eng) {
    var el = eng._nteBigEl;
    if (!el || el.hidden) return;
    gsap.to(el, { opacity: 0, scale: 0.92, duration: 0.28, ease: 'power2.in', onComplete: function () { el.hidden = true; } });
  }
  function bestRarity(rewards) {
    var b = 'low';
    rewards.forEach(function (r) { if (RANKS[r.rarity] > RANKS[b]) b = r.rarity; });
    return b;
  }

  async function play(eng) {
    var rewards = eng.rewards, ten = rewards.length > 1;
    var best = bestRarity(rewards);
    var skip = function () { return eng.skipLevel > 0; };

    eng.zone = 'nte-portal';
    eng.hint(eng._t('scan'));
    if (eng._ntePortal) {
      eng._ntePortal.grp.visible = true;
      gsap.to(eng._ntePortal.grp.scale, { x: 1, y: 1, z: 1, duration: 0.85, ease: 'back.out(1.4)' });
    }
    try { window.GachaAudio && window.GachaAudio.ntePortal(1.15); } catch (e) { }
    gsap.to(eng._camBase, { z: 7.7, y: 0.95, duration: 1.7, ease: 'power1.inOut' });
    if (eng.pool) eng.pool.burst(0, 0.2, -7, 0x8A5CFF, 40, 3.4, 0.9, 1.2, 0.5);
    await eng.wait(skip() ? 80 : 1150);

    eng.zone = 'nte-scan';
    try { window.GachaAudio && window.GachaAudio.nteSteps(5); } catch (e) { }
    glitchFx(eng, false);
    if (eng.pool) eng.pool.burst(0, 0.2, -7, 0x35E6FF, 24, 2.4, 0.7, 1.0, 0.4);
    await eng.wait(skip() ? 60 : 650);

    if (best === 'top' && !skip()) {
      eng.zone = 'nte-surge';
      bigText(eng, eng._t('anomaly'), '#FFD93D');
      glitchFx(eng, true);
      eng.shake(0.45, 620);
      eng.flash('#FFD93D', 0.75, 520);
      try { window.GachaAudio && window.GachaAudio.stingTop(); } catch (e) { }
      if (eng.pool) {
        eng.pool.burst(0, 0.2, -7, 0xFFD93D, 90, 6.5, 1.1, 1.5, 1.0);
        eng.pool.burst(0, 0.2, -7, 0xB26BFF, 60, 4.5, 0.9, 1.2, 0.8);
      }
      await eng.wait(skip() ? 60 : 1000);
      bigHide(eng);
      await eng.wait(240);
    } else if (best === 'mid' && !skip()) {
      glitchFx(eng, false);
      await eng.wait(220);
    }

    eng.zone = 'nte-reveal';
    if (!ten) {
      eng.hint('');
      await eng.splash(rewards[0], { silhMs: skip() ? 0 : 560, hold: true });
      eng.zone = 'done';
      return;
    }
    var topR = null, midR = null;
    for (var i = 0; i < rewards.length; i++) {
      if (!topR && rewards[i].rarity === 'top') topR = rewards[i];
      if (!midR && rewards[i].rarity === 'mid' && (rewards[i].art || !midR)) midR = rewards[i];
    }
    if (topR) await eng.splash(topR, { silhMs: skip() ? 0 : 540 });
    else if (midR && !skip()) await eng.splash(midR, { silhMs: 420, quick: true });
    eng.hint('');
    eng.zone = 'summary';
    await eng.showSummary();
    eng.zone = 'done';
  }

  /* одиночный reveal для экрана поля FAIR72 (без summary) */
  function mapRec(g, rec) {
    var im = {};
    try { im = (typeof imgOf === 'function' && g) ? imgOf(g, rec) : {}; } catch (e) { }
    var name = rec.n;
    try { if (typeof nm === 'function') name = nm(rec); } catch (e) { }
    var meta = '';
    try { if (typeof metaOf === 'function') meta = metaOf(rec); } catch (e) { }
    return { name: name, art: (im && (im.hero || im.card)) || rec.img || '', rarity: rec.r, isNew: !!rec.isNew, feat: !!rec.feat, meta: meta };
  }
  window.__nteCineReveal = async function (rec) {
    try {
      if (!window.GachaCinematic || !window.GachaCinematic.available()) return false;
      if (window.__gcineActive) return false;
      var g = (typeof GAMES !== 'undefined' && GAMES.nte) || null;
      var eng = new window.GachaCinematicEngine({
        mode: 'nte', rewards: [mapRec(g, rec)],
        lang: (typeof G !== 'undefined' && G ? G.lang : 'ru')
      });
      return !!(await eng.play());
    } catch (e) { return false; }
  };

  window.__gcineNTE = { build: build, play: play };
})();
