/* GACHA-HUB-FILE: Gacha Cinematic Engine — ядро + сцена Genshin «Celestial Wish».
   Изолированный полноэкранный модуль поверх сайта: Three.js (EffectComposer + UnrealBloom)
   + GSAP-таймлайны + процедурный звук (js/17). ZZZ-сцена — js/19-cine-zzz.js.
   Данные награды: {name, art, rarity:'low|mid|top', isNew, feat, meta}. При закрытии —
   полный dispose() (рендер, текстуры, геометрии, ноды аудио, rAF, слушатели). */
(function () {
  'use strict';
  if (window.__gcine18) return; window.__gcine18 = true;
  var RAR = {
    low: { stars: 3, letter: 'B', c: '#4DA6FF', c2: '#A8E1FF', hex: 0x4DA6FF, label: { ru: '3★', en: '3★' } },
    mid: { stars: 4, letter: 'A', c: '#A259FF', c2: '#E6B8FF', hex: 0xA259FF, label: { ru: '4★', en: '4★' } },
    top: { stars: 5, letter: 'S', c: '#FFB800', c2: '#FFF4B8', hex: 0xFFB800, label: { ru: '5★', en: '5★' } }
  };
  function normRar(r) { if (r === 'top' || r === 5 || r === '5' || r === 'S') return 'top'; if (r === 'mid' || r === 4 || r === '4' || r === 'A') return 'mid'; return 'low'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function bestOf(rewards) { var b = rewards[0]; for (var i = 1; i < rewards.length; i++) if (RAR[normRar(rewards[i].rarity)].stars > RAR[normRar(b.rarity)].stars) b = rewards[i]; return b; }
  function glowTexture() {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    var t = new THREE.CanvasTexture(c); return t;
  }
  /* Пул частиц: один Points с кастомным шейдером, ноль аллокаций в кадре. */
  function ParticlePool(scene, max) {
    this.max = max || 1100; this.cursor = 0;
    this.pos = new Float32Array(this.max * 3); this.col = new Float32Array(this.max * 3);
    this.size = new Float32Array(this.max); this.alpha = new Float32Array(this.max);
    this.vel = new Float32Array(this.max * 3); this.life = new Float32Array(this.max);
    this.ttl = new Float32Array(this.max); this.s0 = new Float32Array(this.max); this.a0 = new Float32Array(this.max);
    this.s1 = new Float32Array(this.max); this.drag = new Float32Array(this.max);
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));
    var mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec3 aColor; attribute float aSize; attribute float aAlpha; varying vec3 vC; varying float vA;' +
        'void main(){ vC=aColor; vA=aAlpha; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=aSize*(320.0/max(1.0,-mv.z)); gl_Position=projectionMatrix*mv; }',
      fragmentShader: 'varying vec3 vC; varying float vA; void main(){ vec2 uv=gl_PointCoord-0.5; float d=length(uv); float a=smoothstep(0.5,0.0,d); gl_FragColor=vec4(vC, a*vA); }'
    });
    this.points = new THREE.Points(geo, mat); this.points.frustumCulled = false;
    this.geo = geo; this.mat = mat; scene.add(this.points);
    this._tmp = new THREE.Color();
  }
  ParticlePool.prototype.spawn = function (x, y, z, vx, vy, vz, ttl, size, sizeEnd, hex, alpha, drag) {
    var i = this.cursor; this.cursor = (this.cursor + 1) % this.max;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this._tmp.setHex(hex);
    this.col[i * 3] = this._tmp.r; this.col[i * 3 + 1] = this._tmp.g; this.col[i * 3 + 2] = this._tmp.b;
    this.life[i] = ttl; this.ttl[i] = ttl; this.s0[i] = size; this.s1[i] = (sizeEnd == null ? size * 0.2 : sizeEnd);
    this.a0[i] = alpha == null ? 1 : alpha; this.drag[i] = drag == null ? 0.6 : drag;
  };
  ParticlePool.prototype.burst = function (x, y, z, hex, n, speed, ttl, size, up) {
    for (var k = 0; k < n; k++) {
      var a = Math.random() * Math.PI * 2, sp = speed * (0.25 + Math.random() * 0.95);
      var vx = Math.cos(a) * sp, vz = Math.sin(a) * sp * 0.55, vy = Math.sin(a * 3.1) * sp * 0.5 + (up || 0);
      this.spawn(x, y, z, vx, vy, vz, ttl * (0.6 + Math.random() * 0.8), size * (0.6 + Math.random() * 0.9), 0.05, hex, 0.95, 1.1);
    }
  };
  ParticlePool.prototype.update = function (dt) {
    for (var i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) { if (this.alpha[i] !== 0) this.alpha[i] = 0; continue; }
      this.life[i] -= dt;
      var dr = Math.max(0, 1 - this.drag[i] * dt);
      this.vel[i * 3] *= dr; this.vel[i * 3 + 1] *= dr; this.vel[i * 3 + 2] *= dr;
      this.pos[i * 3] += this.vel[i * 3] * dt; this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt; this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      var u = Math.max(0, this.life[i] / this.ttl[i]);
      this.alpha[i] = this.a0[i] * u * u;
      this.size[i] = this.s1[i] + (this.s0[i] - this.s1[i]) * u;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
  };
  ParticlePool.prototype.dispose = function () { try { this.geo.dispose(); this.mat.dispose(); } catch (e) { } };

  function Cine(opts) {
    this.mode = opts.mode === 'zzz' ? 'zzz' : (opts.mode === 'nte' ? 'nte' : 'genshin');
    this.rewards = (opts.rewards || []).map(function (r) {
      return { name: r.name || r.n || '?', art: r.art || '', rarity: normRar(r.rarity || r.r), isNew: !!r.isNew, feat: !!r.feat, meta: r.meta || '' };
    });
    this.lang = opts.lang === 'en' ? 'en' : 'ru';
    this.onDone = opts.onDone || null; this.forceAudio = !!opts.forceAudio;
    this.skipLevel = 0; this.zone = 'init'; this.disposed = false; this.handled = false;
    this._tweens = new Set(); this._ticks = []; this._raf = 0; this._mx = 0; this._my = 0;
    this._shakeT = 0; this._shakeDur = 0; this._shakeAmp = 0; this._sumRes = null; this._endRes = null;
    this._timeouts = []; this._timers = [];
    this._onKey = this._onKey.bind(this); this._onResize = this._onResize.bind(this);
    this._onPointer = this._onPointer.bind(this); this._onSkip = this._onSkip.bind(this);
  }
  Cine.prototype._t = function (key) {
    var d = {
      skip: { ru: 'ПРОПУСТИТЬ', en: 'SKIP' },
      wish: { ru: 'ЖЕЛАНИЕ ИСПОЛНЕНО', en: 'WISH GRANTED' },
      signal: { ru: 'СИГНАЛ ПОЛУЧЕН', en: 'SIGNAL ACQUIRED' },
      rewards: { ru: 'Наград', en: 'Rewards' }, news: { ru: 'новых', en: 'new' },
      cont: { ru: 'Продолжить', en: 'Continue' },
      tap: { ru: 'нажмите, чтобы продолжить', en: 'click to continue' },
      searching: { ru: 'ПОИСК СИГНАЛА', en: 'SEARCHING' },
      golden: { ru: 'ЗОЛОТОЙ СИГНАЛ!', en: 'GOLDEN SIGNAL!' },
      srank: { ru: 'S-РАНГ!', en: 'S-RANK!' },
      freq: { ru: 'ЧАСТОТА', en: 'FREQUENCY' },
      master: { ru: 'МАСТЕР-КАССЕТА', en: 'MASTER TAPE' },
      field: { ru: 'АНОМАЛИЯ ВСКРЫТА', en: 'ANOMALY BREACHED' },
      anomaly: { ru: 'АНОМАЛИЯ!', en: 'ANOMALY!' },
      surge: { ru: 'ВСПЛЕСК АНОМАЛИИ', en: 'ANOMALY SURGE' },
      scan: { ru: 'СКАНИРОВАНИЕ ПОЛЯ', en: 'SCANNING FIELD' }
    };
    return (d[key] && d[key][this.lang]) || key;
  };
  /* --- твины с реестром: skip убивает их всех, промисы не висят --- */
  Cine.prototype.tw = function (target, vars) {
    var self = this;
    return new Promise(function (res) {
      var done = false;
      var kill = function () { if (done) return; done = true; try { tw.kill(); } catch (e) { } self._tweens.delete(kill); res(); };
      var tw = gsap.to(target, Object.assign({}, vars, { onComplete: function () { if (done) return; done = true; self._tweens.delete(kill); res(); } }));
      self._tweens.add(kill);
    });
  };
  Cine.prototype.wait = function (ms) { if (ms <= 0) return Promise.resolve(); return this.tw({}, { duration: ms / 1000 }); };
  Cine.prototype.killTweens = function () { var ks = Array.from(this._tweens); ks.forEach(function (k) { try { k(); } catch (e) { } }); };
  Cine.prototype.after = function (ms, fn) { var id = setTimeout(fn, ms); this._timeouts.push(id); return id; };
  Cine.prototype.every = function (ms, fn) { var id = setInterval(fn, ms); this._timers.push(id); return id; };
  Cine.prototype.flash = function (color, peak, durMs) {
    var f = this.elFlash; if (!f) return;
    f.style.background = color || '#ffffff';
    gsap.killTweensOf(f);
    gsap.fromTo(f, { opacity: 0 }, { opacity: peak == null ? 0.9 : peak, duration: (durMs || 500) / 1000 * 0.25, ease: 'power1.out', yoyo: true, repeat: 1, onComplete: function () { gsap.set(f, { opacity: 0 }); } });
  };
  Cine.prototype.shake = function (amp, durMs) { this._shakeAmp = amp; this._shakeT = durMs / 1000; this._shakeDur = durMs / 1000; };
  Cine.prototype.hint = function (txt) { if (this.elHint) this.elHint.textContent = txt || ''; };
  /* --- DOM --- */
  Cine.prototype.buildDOM = function () {
    var best = bestOf(this.rewards);
    var root = document.createElement('div');
    root.className = 'gcine'; root.dataset.mode = this.mode; root.dataset.best = normRar(best.rarity);
    root.setAttribute('aria-label', this.mode === 'zzz' ? 'Signal Search' : (this.mode === 'nte' ? 'Anomaly Field' : 'Celestial Wish'));
    root.innerHTML =
      '<div class="gc-gl"></div>' +
      '<div class="gc-portal-ring" hidden></div><div class="gc-rays"></div>' +
      '<div class="gcine-vig"></div><div class="gcine-flash"></div>' +
      '<div class="gcine-title">' + (this.mode === 'zzz' ? 'SIGNAL SEARCH' : (this.mode === 'nte' ? 'ANOMALY FIELD' : 'CELESTIAL WISH')) + '</div>' +
      '<button type="button" class="gcine-skip">' + this._t('skip') + ' »<small>Space / Esc</small></button>' +
      '<div class="gcine-hint"></div>';
    document.body.appendChild(root);
    this.root = root;
    this.elGL = root.querySelector('.gc-gl');
    this.elFlash = root.querySelector('.gcine-flash');
    this.elHint = root.querySelector('.gcine-hint');
    this.elRays = root.querySelector('.gc-rays');
    this.elPortalRing = root.querySelector('.gc-portal-ring');
    this.elSkip = root.querySelector('.gcine-skip');
    this._addedOvOpen = !document.documentElement.classList.contains('ov-open');
    if (this._addedOvOpen) document.documentElement.classList.add('ov-open');
    this.elSkip.addEventListener('click', this._onSkip);
    root.addEventListener('pointermove', this._onPointer);
    root.addEventListener('pointerdown', this._onPointer);
    document.addEventListener('keydown', this._onKey, true);
    window.addEventListener('resize', this._onResize);
  };
  Cine.prototype._onPointer = function (e) {
    this._mx = (e.clientX / Math.max(1, innerWidth)) * 2 - 1;
    this._my = (e.clientY / Math.max(1, innerHeight)) * 2 - 1;
    if (this.zone === 'reveal1x' && this._endRes) { var r = this._endRes; this._endRes = null; r(); }
  };
  Cine.prototype._onKey = function (e) {
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape') { e.preventDefault(); this.requestSkip(); }
  };
  Cine.prototype._onSkip = function () { this.requestSkip(); };
  Cine.prototype.requestSkip = function () {
    if (this.disposed || this.zone === 'done') return;
    try { window.GachaAudio && window.GachaAudio.skipBlip(); } catch (e) { }
    if (this.zone === 'summary') { if (this._sumRes) { var r = this._sumRes; this._sumRes = null; r(); } return; }
    if (this.zone === 'reveal1x' && this._endRes) { this.skipLevel = 2; var r2 = this._endRes; this._endRes = null; r2(); return; }
    this.skipLevel = Math.min(2, this.skipLevel + 1);
    this.killTweens();
  };
  /* --- WebGL --- */
  Cine.prototype.initGL = function () {
    var W = this.elGL.clientWidth || innerWidth, H = this.elGL.clientHeight || innerHeight;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    this.renderer.setSize(W, H, false);
    this.elGL.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 300);
    this.camera.position.set(0, 0.4, 16);
    this.camera.lookAt(0, 0.3, -6);
    this.pool = new ParticlePool(this.scene, 1100);
    this.composer = null; this.bloom = null;
    try {
      if (THREE.EffectComposer && THREE.RenderPass && THREE.UnrealBloomPass) {
        this.composer = new THREE.EffectComposer(this.renderer);
        this.composer.addPass(new THREE.RenderPass(this.scene, this.camera));
        var st = this.mode === 'zzz' ? 0.55 : 0.9;
        this.bloom = new THREE.UnrealBloomPass(new THREE.Vector2(W, H), st, this.mode === 'zzz' ? 0.4 : 0.55, this.mode === 'zzz' ? 0.72 : 0.55);
        this.composer.addPass(this.bloom);
      }
    } catch (e) { this.composer = null; }
    this._camBase = this.camera.position.clone();
  };
  Cine.prototype._onResize = function () {
    if (!this.renderer || this.disposed) return;
    var W = this.elGL.clientWidth || innerWidth, H = this.elGL.clientHeight || innerHeight;
    this.camera.aspect = W / H; this.camera.updateProjectionMatrix();
    this.renderer.setSize(W, H, false);
    if (this.composer) this.composer.setSize(W, H);
  };
  Cine.prototype.startLoop = function () {
    var self = this, last = performance.now(), frames = 0, acc = 0, downgraded = false;
    var step = function (now) {
      if (self.disposed) return;
      self._raf = requestAnimationFrame(step);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var t = now / 1000;
      if (!downgraded) { frames++; acc += dt * 1000; if (frames >= 80) { if (acc / frames > 36 && self.composer) { self.composer = null; } downgraded = true; } }
      for (var i = 0; i < self._ticks.length; i++) { try { self._ticks[i](dt, t); } catch (e) { } }
      if (self.pool) self.pool.update(dt);
      /* параллакс камеры + тряска */
      var shx = 0, shy = 0;
      if (self._shakeT > 0) { self._shakeT -= dt; var k = Math.max(0, self._shakeT / self._shakeDur); shx = (Math.random() * 2 - 1) * self._shakeAmp * k; shy = (Math.random() * 2 - 1) * self._shakeAmp * k; }
      self.camera.position.x += ((self._camBase.x + self._mx * 0.7 + shx) - self.camera.position.x) * Math.min(1, dt * 5);
      self.camera.position.y += ((self._camBase.y - self._my * 0.45 + shy) - self.camera.position.y) * Math.min(1, dt * 5);
      self.camera.lookAt(0, 0.3, -6);
      if (self.composer) self.composer.render(); else self.renderer.render(self.scene, self.camera);
    };
    this._raf = requestAnimationFrame(step);
  };
  /* --- summary (общий для обоих режимов) --- */
  Cine.prototype.showSummary = function () {
    var self = this, ten = this.rewards.length > 1;
    var wrap = document.createElement('div');
    wrap.className = 'gc-sumwrap';
    var fresh = this.rewards.filter(function (r) { return r.isNew; }).length;
    var title = this.mode === 'zzz' ? this._t('signal') : (this.mode === 'nte' ? this._t('field') : this._t('wish'));
    var cards = this.rewards.map(function (r) {
      var R = RAR[r.rarity];
      var badge = self.mode === 'zzz' ? R.letter + '-РАНГ' : (self.mode === 'nte' ? R.letter + '-КЛАСС' : '★'.repeat(R.stars));
      var badgeEn = self.mode === 'zzz' ? R.letter + '-RANK' : (self.mode === 'nte' ? R.letter + '-CLASS' : '★'.repeat(R.stars));
      return '<div class="gc-card r-' + r.rarity + (r.rarity === 'top' ? ' holo' : '') + '">' +
        '<div class="cart">' + (r.art ? '<img src="' + esc(r.art) + '" alt="" onerror="this.remove()">' : '<div class="cph">✦</div>') + '</div>' +
        '<div class="cbadges"><span class="rar">' + esc(self.lang === 'ru' ? badge : badgeEn) + '</span>' + (r.feat ? '<span class="up">UP</span>' : '') + '</div>' +
        (r.isNew ? '<span class="cnew">NEW</span>' : '') +
        '<div class="cbody"><div class="cname">' + esc(r.name) + '</div><div class="cmeta">' + esc(r.meta || R.label[self.lang]) + '</div></div></div>';
    }).join('');
    wrap.innerHTML = '<div class="gc-suminner"><div class="gc-sumtitle">' + esc(title) + '</div>' +
      '<div class="gc-grid ' + (ten ? 'n10' : 'n1') + '">' + cards + '</div>' +
      '<div style="opacity:.8;font-size:13px;letter-spacing:.14em;text-transform:uppercase">' + this._t('rewards') + ': ' + this.rewards.length + ' · ' + this._t('news') + ': ' + fresh + '</div>' +
      '<button type="button" class="gc-cont">' + this._t('cont') + ' »</button></div>';
    this.root.appendChild(wrap);
    this.root.classList.add('dim');
    this._sumWrap = wrap;
    gsap.fromTo(wrap, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
    gsap.fromTo(wrap.querySelectorAll('.gc-card'), { opacity: 0, y: 30, rotationX: -14 }, { opacity: 1, y: 0, rotationX: 0, duration: 0.5, stagger: 0.055, ease: 'back.out(1.4)' });
    /* 3D-наклон карточек за указателем */
    var grid = wrap.querySelector('.gc-grid');
    this._tiltFn = function (e) {
      var rect = grid.getBoundingClientRect();
      var card = e.target.closest ? e.target.closest('.gc-card') : null;
      if (!card) return;
      var cr = card.getBoundingClientRect();
      var px = (e.clientX - cr.left) / cr.width - 0.5, py = (e.clientY - cr.top) / cr.height - 0.5;
      gsap.to(card, { rotationY: px * 18, rotationX: -py * 14, scale: 1.03, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
    };
    this._tiltOut = function (e) { var card = e.target.closest ? e.target.closest('.gc-card') : null; if (card) gsap.to(card, { rotationY: 0, rotationX: 0, scale: 1, duration: 0.45, ease: 'power2.out', overwrite: 'auto' }); };
    grid.addEventListener('pointermove', this._tiltFn);
    grid.addEventListener('pointerout', this._tiltOut);
    var btn = wrap.querySelector('.gc-cont');
    return new Promise(function (res) {
      self._sumRes = res;
      btn.addEventListener('click', function () { if (self._sumRes) { var r = self._sumRes; self._sumRes = null; r(); } });
    });
  };
  Cine.prototype.holdEnd = function () {
    var self = this;
    this.hint(this._t('tap'));
    return new Promise(function (res) {
      self._endRes = res;
      self.after(2600, function () { if (self._endRes) { var r = self._endRes; self._endRes = null; r(); } });
    });
  };
  /* --- сцена Genshin --- */
  Cine.prototype.buildGenshin = function () {
    var scene = this.scene;
    var glow = glowTexture(); this._glowTex = glow;
    /* звёздное небо */
    var N = 650, pos = new Float32Array(N * 3);
    for (var i = 0; i < N; i++) {
      var r = 45 + Math.random() * 55, th = Math.random() * Math.PI * 2, ph = Math.acos(Math.random() * 1.6 - 0.8);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th); pos[i * 3 + 1] = Math.abs(r * Math.cos(ph)) * 0.7 - 6; pos[i * 3 + 2] = -Math.abs(r * Math.sin(ph) * Math.sin(th)) - 12;
    }
    var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var sm = new THREE.PointsMaterial({ color: 0xcfe4ff, size: 0.7, map: glow, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending });
    var stars = new THREE.Points(sg, sm); stars.frustumCulled = false; scene.add(stars);
    this._starfield = stars;
    /* облака: мягкие спрайты по кольцу */
    this._clouds = [];
    for (var c = 0; c < 12; c++) {
      var cm = new THREE.SpriteMaterial({ map: glow, color: c % 3 ? 0x24407e : 0x3a2a6e, transparent: true, opacity: 0.15 + Math.random() * 0.1, depthWrite: false });
      var sp = new THREE.Sprite(cm);
      var a = (c / 12) * Math.PI * 2 + Math.random() * 0.5, rr = 17 + Math.random() * 13;
      sp.position.set(Math.cos(a) * rr, -3 + Math.random() * 9, -14 - Math.random() * 10);
      sp.scale.set(22 + Math.random() * 22, 8 + Math.random() * 8, 1);
      scene.add(sp); this._clouds.push(sp);
    }
    /* портал */
    var portal = new THREE.Group(); portal.position.set(0, 3.2, -13);
    var ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.13, 10, 72), new THREE.MeshBasicMaterial({ color: 0x9fd8ff }));
    var ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.05, 8, 72), new THREE.MeshBasicMaterial({ color: 0x6fb7ff, transparent: true, opacity: 0.75 }));
    var disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0x5f9fe8, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    disc.scale.set(11, 11, 1);
    portal.add(ring1, ring2, disc); portal.scale.setScalar(0.001); portal.visible = false;
    scene.add(portal); this._portal = portal; this._portalDisc = disc;
    /* комета */
    var comet = new THREE.Group();
    var halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xeaf4ff, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.set(3.4, 3.4, 1);
    var core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffffff, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending }));
    core.scale.set(0.95, 0.95, 1);
    comet.add(halo, core); comet.visible = false; scene.add(comet);
    this._comet = comet; this._cometHalo = halo; this._cometCore = core;
    this._curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-16, 7, -3), new THREE.Vector3(-8, 5.2, -5), new THREE.Vector3(-1, 3.1, -7.5),
      new THREE.Vector3(4.6, 1.4, -8), new THREE.Vector3(1.4, -0.4, -9), new THREE.Vector3(0, 0.1, -9.5)
    ]);
    this._cometPos = new THREE.Vector3();
    this._flying = false; this._pinged = false; this._bulleted = false;
    this._cometColor = new THREE.Color(0xeaf4ff);
    var self = this;
    this._ticks.push(function (dt, t) {
      if (self._starfield) self._starfield.rotation.y += dt * 0.004;
      if (self._clouds) self._clouds.forEach(function (cl, idx) { cl.position.x += dt * (0.14 + (idx % 4) * 0.05); if (cl.position.x > 34) cl.position.x = -34; });
      if (self._portal && self._portal.visible) { self._portal.rotation.z += dt * 0.5; self._portalDisc.material.opacity = 0.42 + Math.sin(t * 2.2) * 0.1; }
      if (self._flying && self._comet.visible) {
        var p = self._curveP || 0;
        for (var k = 0; k < 2; k++) {
          self.pool.spawn(self._cometPos.x + (Math.random() - 0.5) * 0.5, self._cometPos.y + (Math.random() - 0.5) * 0.5, self._cometPos.z,
            -self._cometVel.x * 0.06 + (Math.random() - 0.5) * 0.6, -self._cometVel.y * 0.06 + (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.6,
            0.55 + Math.random() * 0.5, 1.5 + p * 1.2, 0.05, self._cometColor.getHex(), 0.85, 1.6);
        }
        var pulse = 1 + Math.sin(t * 26) * 0.07;
        self._cometHalo.scale.set(4.4 * pulse, 4.4 * pulse, 1);
      }
    });
  };
  Cine.prototype._cometAt = function (p) {
    this._curveP = p;
    var pos = this._curve.getPoint(Math.min(1, Math.max(0, p)));
    var prev = this._cometPos.clone();
    this._cometPos.copy(pos);
    this._cometVel = pos.clone().sub(prev);
    this._comet.position.copy(pos);
    var best = bestOf(this.rewards), R = RAR[normRar(best.rarity)];
    var warm = Math.max(0, Math.min(1, (p - 0.52) / 0.26));
    this._cometColor.setHex(0xeaf4ff).lerp(new THREE.Color(R.hex), warm);
    this._cometHalo.material.color.copy(this._cometColor);
    this._cometCore.material.color.copy(this._cometColor).lerp(new THREE.Color(0xffffff), 0.55);
    if (p > 0.58 && !this._pinged) { this._pinged = true; try { window.GachaAudio.cometPing(normRar(best.rarity)); } catch (e) { } }
    if (p > 0.6 && !this._bulleted && this.skipLevel === 0) {
      this._bulleted = true;
      gsap.globalTimeline.timeScale(0.55);
      var cam = this.camera;
      gsap.to(cam, { fov: 47, duration: 0.22, ease: 'power2.out', onUpdate: function () { cam.updateProjectionMatrix(); } });
      var self = this;
      this.after(480, function () {
        gsap.globalTimeline.timeScale(1);
        gsap.to(cam, { fov: 55, duration: 0.4, ease: 'power2.out', onUpdate: function () { cam.updateProjectionMatrix(); } });
      });
    }
  };
  Cine.prototype._impactFx = function (rarKey) {
    var R = RAR[rarKey], p = this._cometPos;
    this.pool.burst(p.x, p.y, p.z, R.hex, rarKey === 'top' ? 130 : 80, rarKey === 'top' ? 11 : 8, 1.1, 1.7, 1.2);
    this.pool.burst(p.x, p.y, p.z, 0xffffff, 36, 6, 0.7, 1.3, 0.6);
    this.flash(R.c, rarKey === 'top' ? 0.95 : 0.75, rarKey === 'top' ? 620 : 460);
    this.shake(rarKey === 'top' ? 0.5 : 0.3, rarKey === 'top' ? 520 : 380);
    try { window.GachaAudio.impact(rarKey === 'top'); } catch (e) { }
    gsap.to(this.elRays, { opacity: 1, rotation: 24, duration: 0.5 });
    gsap.to(this.elRays, { opacity: 0, duration: 1.1, delay: 0.5 });
    if (this._comet) { var sc = this._comet.scale; gsap.to(sc, { x: 2.4, y: 2.4, z: 2.4, duration: 0.28, ease: 'power2.out' }); gsap.to(this._cometHalo.material, { opacity: 0, duration: 0.4 }); }
  };
  Cine.prototype.splash = function (rec, opts) {
    var self = this, R = RAR[rec.rarity];
    return (async function () {
      var old = self.root.querySelector('.gc-splash'); if (old) old.remove();
      var el = document.createElement('div');
      el.className = 'gc-splash';
      el.style.setProperty('--gc-glow', R.c2); el.style.setProperty('--gc-star', R.c);
      var stars = '';
      for (var i = 0; i < R.stars; i++) stars += '<span>★</span>';
      el.innerHTML =
        '<div class="gc-stars">' + stars + '</div>' +
        '<div class="gc-splash-art silh" style="transform:scale(1.35)">' + (rec.art ? '<img src="' + esc(rec.art) + '" alt="" onerror="this.remove()">' : '') +
        (rec.isNew ? '<div class="gc-new" style="opacity:0">NEW</div>' : '') + '</div>' +
        '<div class="gc-name">' + esc(rec.name) + '</div>' +
        '<div class="gc-meta">' + esc(rec.meta || '') + '</div>';
      self.root.appendChild(el);
      var art = el.querySelector('.gc-splash-art'), img = el.querySelector('img'), name = el.querySelector('.gc-name'), meta = el.querySelector('.gc-meta');
      if (img) img.style.transition = 'filter .45s ease';
      var silhMs = opts && opts.silhMs != null ? opts.silhMs : 520;
      gsap.to(art, { scale: 1.12, duration: silhMs / 1000, ease: 'power1.out' });
      if (silhMs > 60) await self.wait(silhMs);
      /* импакт reveal */
      self.flash(R.c, 0.55, 380);
      self.pool.burst(0, 0.4, -4, R.hex, rec.rarity === 'top' ? 90 : 50, 7, 1.0, 1.4, 0.8);
      try { window.GachaAudio.revealPop(rec.rarity); } catch (e) { }
      art.classList.remove('silh');
      gsap.to(art, { scale: 1, duration: 0.55, ease: 'expo.out' });
      var starEls = el.querySelectorAll('.gc-stars span');
      gsap.fromTo(starEls, { opacity: 0, scale: 0.2, rotation: -40 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.32, stagger: 0.095, ease: 'back.out(2.2)' });
      var newEl = el.querySelector('.gc-new');
      if (newEl) gsap.fromTo(newEl, { opacity: 0, x: -36 }, { opacity: 1, x: 0, duration: 0.4, delay: 0.25, ease: 'back.out(2)' });
      requestAnimationFrame(function () { name.classList.add('show'); meta.classList.add('show'); });
      await self.wait(opts && opts.quick ? 780 : 1350);
      if (opts && opts.hold) { self.zone = 'reveal1x'; await self.holdEnd(); }
      gsap.to(el, { opacity: 0, duration: 0.3, onComplete: function () { el.remove(); } });
      await self.wait(280);
    })();
  };
  Cine.prototype.playGenshin = async function () {
    var rewards = this.rewards, ten = rewards.length > 1;
    var best = bestOf(rewards), bestRar = normRar(best.rarity);
    this.hint(this._t('tap'));
    /* портал и облака */
    this.zone = 'portal';
    this.elPortalRing.hidden = false;
    gsap.fromTo(this.elPortalRing, { opacity: 0 }, { opacity: 0.9, duration: 0.6 });
    if (this._portal) { this._portal.visible = true; gsap.to(this._portal.scale, { x: 1, y: 1, z: 1, duration: 0.8, ease: 'back.out(1.5)' }); }
    try { window.GachaAudio.charge(0.9); window.GachaAudio.whoosh(0.8); } catch (e) { }
    await this.wait(this.skipLevel ? 60 : 760);
    /* полёт кометы */
    this.zone = 'flight';
    var dur = bestRar === 'top' ? 2.3 : (bestRar === 'mid' ? 1.85 : 1.6);
    if (this._comet) { this._comet.visible = true; this._flying = true; this._cometAt(0); }
    if (this.skipLevel > 0) { this._cometAt(1); }
    else {
      var self = this, proxy = { p: 0 };
      await this.tw(proxy, { p: 1, duration: dur, ease: 'power1.inOut', onUpdate: function () { self._cometAt(proxy.p); } });
      this._cometAt(1);
    }
    this._flying = false;
    /* импакт */
    this.zone = 'impact';
    this._impactFx(bestRar);
    if (this._portal) gsap.to(this._portal.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.5 });
    gsap.to(this.elPortalRing, { opacity: 0, duration: 0.5 });
    await this.wait(this.skipLevel ? 120 : 440);
    /* reveal */
    this.zone = 'reveal';
    if (ten) {
      var topR = null, midR = null;
      for (var i = 0; i < rewards.length; i++) { if (!topR && rewards[i].rarity === 'top') topR = rewards[i]; if (!midR && rewards[i].rarity === 'mid') midR = rewards[i]; }
      if (topR) await this.splash(topR, { silhMs: this.skipLevel ? 0 : 540 });
      else if (midR && this.skipLevel === 0) await this.splash(midR, { silhMs: 420, quick: true });
    } else {
      await this.splash(rewards[0], { silhMs: this.skipLevel ? 0 : 560, hold: true });
      this.zone = 'done'; return;
    }
    this.hint('');
    this.zone = 'summary';
    await this.showSummary();
    this.zone = 'done';
  };
  /* --- жизненный цикл --- */
  Cine.prototype.play = async function () {
    var self = this;
    if (!window.THREE || !window.gsap || !this.rewards.length) return false;
    if (window.__gcineActive && window.__gcineActive !== this) { try { window.__gcineActive.dispose(); } catch (e) { } }
    window.__gcineActive = this;
    try {
      this.buildDOM();
      this.initGL();
      if (this.mode === 'zzz' && window.__gcineZZZ) window.__gcineZZZ.build(this);
      else if (this.mode === 'nte' && window.__gcineNTE) window.__gcineNTE.build(this);
      else this.buildGenshin();
    } catch (e) { try { this.dispose(); } catch (e2) { } return false; }
    this.handled = true;
    try {
      if (window.GachaAudio) {
        window.GachaAudio.begin();
        if (this.forceAudio && window.GachaAudio.master) window.GachaAudio.master.gain.value = Math.max(0.01, window.GachaAudio._settingsVol() || 0.5);
      }
    } catch (e) { }
    this.startLoop();
    try {
      if (this.mode === 'zzz' && window.__gcineZZZ) await window.__gcineZZZ.play(this);
      else if (this.mode === 'nte' && window.__gcineNTE) await window.__gcineNTE.play(this);
      else await this.playGenshin();
    } catch (e) { /* ошибка хореографии не должна ломать крутку */ }
    await this.wait(180);
    this.dispose();
    if (this.onDone) { try { this.onDone(); } catch (e) { } }
    return true;
  };
  Cine.prototype.dispose = function () {
    if (this.disposed) return; this.disposed = true;
    this.zone = 'done';
    try { gsap.globalTimeline.timeScale(1); } catch (e) { }
    this._timeouts.forEach(function (id) { clearTimeout(id); }); this._timeouts = [];
    this._timers.forEach(function (id) { clearInterval(id); }); this._timers = [];
    var ks = Array.from(this._tweens); ks.forEach(function (k) { try { k(); } catch (e) { } });
    if (this._sumRes) { var r = this._sumRes; this._sumRes = null; try { r(); } catch (e) { } }
    if (this._endRes) { var r2 = this._endRes; this._endRes = null; try { r2(); } catch (e) { } }
    cancelAnimationFrame(this._raf);
    document.removeEventListener('keydown', this._onKey, true);
    window.removeEventListener('resize', this._onResize);
    try { window.GachaAudio && window.GachaAudio.end(); } catch (e) { }
    if (this.pool) this.pool.dispose();
    if (this.scene) {
      this.scene.traverse(function (o) {
        if (o.geometry) { try { o.geometry.dispose(); } catch (e) { } }
        var mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
        mats.forEach(function (m) {
          ['map', 'alphaMap', 'emissiveMap'].forEach(function (k) { try { if (m[k]) m[k].dispose(); } catch (e) { } });
          try { m.dispose(); } catch (e) { }
        });
      });
    }
    if (this.composer) {
      try { if (this.composer.renderTarget1) this.composer.renderTarget1.dispose(); } catch (e) { }
      try { if (this.composer.renderTarget2) this.composer.renderTarget2.dispose(); } catch (e) { }
      this.composer = null;
    }
    if (this.renderer) { try { this.renderer.dispose(); } catch (e) { } if (this.renderer.domElement && this.renderer.domElement.parentElement) this.renderer.domElement.parentElement.removeChild(this.renderer.domElement); this.renderer = null; }
    if (this.root) { try { this.root.remove(); } catch (e) { } this.root = null; }
    if (this._addedOvOpen) { document.documentElement.classList.remove('ov-open'); this._addedOvOpen = false; }
    if (window.__gcineActive === this) window.__gcineActive = null;
    this._ticks = [];
  };
  window.GachaCinematicEngine = Cine;
  /* --- доступность / интеграция с сайтом --- */
  function webglOK() { try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); } catch (e) { return false; } }
  function cineAvailable() { return !!(window.THREE && window.gsap && window.GachaAudio && window.GachaAudioEngine && webglOK()); }
  function rewardsFromSite(g, res) {
    return res.map(function (r) {
      var im = {}; try { im = (typeof imgOf === 'function') ? imgOf(g, r) : {}; } catch (e) { }
      var name = r.n; try { if (typeof nm === 'function') name = nm(r); } catch (e) { }
      var meta = ''; try { if (typeof metaOf === 'function') meta = metaOf(r); } catch (e) { }
      return { name: name, art: (im && (im.hero || im.card)) || '', rarity: r.r, isNew: !!r.isNew, feat: !!r.feat, meta: meta };
    });
  }
  window.playCinematicPull = async function (g, res) {
    if (!cineAvailable()) return false;
    var mode = (g && (g.tpl || g.key)) || '';
    if (mode !== 'genshin' && mode !== 'zzz' && mode !== 'nte') return false;
    var eng = new Cine({ mode: mode, rewards: rewardsFromSite(g, res), lang: (typeof G !== 'undefined' && G ? G.lang : 'ru') });
    return eng.play();
  };
  /* --- демо-данные из настоящих вырезок сайта --- */
  function demoPool(mode, rarKey) {
    var pref = (mode === 'genshin' ? 'GI:' : (mode === 'nte' ? 'NTE:' : 'ZZ:'));
    var prefer = mode === 'genshin'
      ? { top: ['Furina', 'Nahida', 'Mavuika', 'Xiao', 'Venti', 'Zhongli', 'Yelan', 'Citlali'], mid: ['Mona', 'Jean', 'Keqing', 'Diluc', 'Tighnari', 'Dehya', 'Mizuki'], low: [] }
      : { top: ['Ellen Joe', 'Von Lycaon', 'Miyabi', 'Yixuan', 'Yanagi', 'Trigger', 'Jane Doe'], mid: ['Anby Demara', 'Soukaku', 'Grace Howard', 'Anton Ivanov', 'Koleda Belobog', 'Nekomata'], low: [] };
    if (mode === 'nte') prefer = { top: ['Zero','Nanally','Sakiri','Hotori','Lacrimosa'], mid: ['Mint','Adler','Fadia','Skia','Haniel'], low: [] };
    var all = [];
    try {
      Object.keys(typeof CUTOUTS !== 'undefined' ? CUTOUTS : {}).forEach(function (k) { if (k.indexOf(pref) === 0) all.push({ name: k.slice(k.indexOf(':') + 1), art: CUTOUTS[k] }); });
    } catch (e) { }
    var used = [];
    function pick(list) {
      for (var i = 0; i < list.length; i++) {
        var w = list[i].toLowerCase();
        for (var j = 0; j < all.length; j++) {
          if (used.indexOf(all[j].name) < 0 && all[j].name.toLowerCase().indexOf(w) >= 0) { used.push(all[j].name); return all[j]; }
        }
      }
      for (var j2 = 0; j2 < all.length; j2++) if (used.indexOf(all[j2].name) < 0) { used.push(all[j2].name); return all[j2]; }
      return { name: '★', art: '' };
    }
    var i2, out = [];
    (prefer[rarKey] || []).forEach(function (n) { if (out.length < 2) { var c = pick([n]); if (c) out.push(c); } });
    while (out.length < 2) { var c2 = pick([]); if (!c2) break; out.push(c2); }
    return out.map(function (c) { return { name: c.name, art: c.art, rarity: rarKey, isNew: false, feat: rarKey === 'top', meta: '' }; });
  }
  function demoRewards(mode, kind) {
    if (kind === 'one3') { var a = demoPool(mode, 'low')[0]; a.isNew = true; return [a]; }
    if (kind === 'one4') { var b = demoPool(mode, 'mid')[0]; b.isNew = true; return [b]; }
    if (kind === 'one5') { var c = demoPool(mode, 'top')[0]; c.isNew = true; return [c]; }
    var top = demoPool(mode, 'top')[0], mids = demoPool(mode, 'mid'), lows = [];
    var usedNames = {}; usedNames[top.name] = 1; mids.forEach(function (m) { usedNames[m.name] = 1; });
    var pref = (mode === 'genshin' ? 'GI:' : (mode === 'nte' ? 'NTE:' : 'ZZ:')), li = 0;
    try {
      Object.keys(CUTOUTS).forEach(function (k) {
        if (k.indexOf(pref) !== 0) return;
        var nm2 = k.slice(k.indexOf(':') + 1);
        if (!usedNames[nm2] && lows.length < 7) { lows.push({ name: nm2, art: CUTOUTS[k], rarity: 'low', isNew: false, feat: false, meta: '' }); usedNames[nm2] = 1; }
      });
    } catch (e) { }
    while (lows.length < 7) lows.push(demoPool(mode, 'low')[li++ % 2]);
    top.isNew = true; mids[0].isNew = true;
    var arr = [top].concat(mids.slice(0, 2), lows.slice(0, 7));
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; }
    return arr;
  }
  window.GachaCinematic = {
    Engine: Cine,
    available: cineAvailable,
    play: function (opts) { return new Cine(opts).play(); },
    demo: function (mode, kind) { return new Cine({ mode: mode, rewards: demoRewards(mode, kind), lang: 'ru', forceAudio: true }).play(); },
    demoRewards: demoRewards
  };
  /* демо-панель по ?cinedemo */
  function mountDemoBar() {
    if (document.querySelector('.gc-demo')) return;
    var bar = document.createElement('div');
    bar.className = 'gc-demo';
    bar.innerHTML = '<h4>🎬 Демо круток</h4>' +
      '<div class="row"><button data-m="genshin" data-k="one3">GI 3★</button><button data-m="genshin" data-k="one4">GI 4★</button><button data-m="genshin" data-k="one5">GI 5★</button><button data-m="genshin" data-k="ten">GI 10x</button></div>' +
      '<div class="row"><button data-m="zzz" data-k="one3">ZZZ B</button><button data-m="zzz" data-k="one4">ZZZ A</button><button data-m="zzz" data-k="one5">ZZZ S</button><button data-m="zzz" data-k="ten">ZZZ 10x</button></div>' +
      '<div class="dim">Esc/Space — пропуск. После закрытия: консоль GachaCinematic.demo(m,k).</div>';
    document.body.appendChild(bar);
    bar.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-m]') : null;
      if (!b) return;
      window.GachaCinematic.demo(b.dataset.m, b.dataset.k);
    });
  }
  if (/cinedemo/.test(location.search)) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountDemoBar); else mountDemoBar();
  }
})();
