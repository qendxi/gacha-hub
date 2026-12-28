/* GACHA-HUB-FILE: FieldScene — Three.js-сцена улицы Heterra для страницы «Поле».
   Toon-шейдинг + Canvas-текстуры, кастомные GLSL (небо, fresnel-аномалия, bend здания),
   фейк-отражения неона, пресеты времени суток, дождь, глитчи, пул частиц, auto-quality.
   Полный dispose() при уходе со страницы. FieldAudio — процедурный амбиент (Web Audio). */
(function () {
  'use strict';
  if (window.__fld20) return; window.__fld20 = true;
  function mulberry(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function cnv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function ctex(c, srgb) { var t = new THREE.CanvasTexture(c); if (srgb !== false) t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t; }
  var RARCOL = { low: 0x4DA6FF, mid: 0xA259FF, top: 0xFFB800 };

  /* ================= FieldAudio ================= */
  function FieldAudio() { this.ctx = null; this.master = null; this.nodes = []; this.timers = []; this.running = false; }
  FieldAudio.prototype._vol = function () { try { if (typeof G !== 'undefined' && G) return G.sound ? (G.volume == null ? 0.5 : G.volume) : 0; } catch (e) { } return 0.5; };
  FieldAudio.prototype._noiseBuf = function () {
    if (this._nb) return this._nb;
    var len = Math.floor(this.ctx.sampleRate * 2), b = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this._nb = b; return b;
  };
  FieldAudio.prototype.start = function () {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || this.running) return;
    try {
      var c = this.ctx = new AC();
      this.master = c.createGain(); this.master.gain.value = this._vol() * 0.9; this.master.connect(c.destination);
      var bus = c.createGain(); bus.connect(this.master); this.bus = bus;
      /* далёкий трафик: шум через lowpass + медленный LFO */
      var src = c.createBufferSource(); src.buffer = this._noiseBuf(); src.loop = true;
      var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420;
      var g1 = c.createGain(); g1.gain.value = 0.055;
      src.connect(lp); lp.connect(g1); g1.connect(bus); src.start();
      var lfo = c.createOscillator(); lfo.frequency.value = 0.07;
      var lg = c.createGain(); lg.gain.value = 0.025;
      lfo.connect(lg); lg.connect(g1.gain); lfo.start();
      /* гул сети */
      var hum = c.createOscillator(); hum.type = 'sawtooth'; hum.frequency.value = 55;
      var hf = c.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 180;
      var hg = c.createGain(); hg.gain.value = 0.012;
      hum.connect(hf); hf.connect(hg); hg.connect(bus); hum.start();
      this.nodes.push(src, lfo, hum);
      this.running = true;
      var self = this;
      var blip = function () {
        if (!self.running || !self.ctx) return;
        var t = self.ctx.currentTime, o = self.ctx.createOscillator(), g = self.ctx.createGain();
        o.type = 'sine'; var f = 1100 + Math.random() * 700;
        o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.4, t + 0.18);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        o.connect(g); g.connect(self.bus); o.start(t); o.stop(t + 0.45);
        self.timers.push(setTimeout(blip, 7000 + Math.random() * 9000));
      };
      this.timers.push(setTimeout(blip, 3500));
    } catch (e) { }
  };
  FieldAudio.prototype.applySettings = function () { if (this.master && this.ctx) this.master.gain.setTargetAtTime(this._vol() * 0.9, this.ctx.currentTime, 0.05); };
  FieldAudio.prototype._tone = function (type, f0, f1, dur, peak) {
    if (!this.ctx || !this.running) return;
    var c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.bus); o.start(t); o.stop(t + dur + 0.05); this.nodes.push(o);
  };
  FieldAudio.prototype._burst = function (dur, freq, peak) {
    if (!this.ctx || !this.running) return;
    var c = this.ctx, t = c.currentTime, s = c.createBufferSource(); s.buffer = this._noiseBuf(); s.loop = true;
    var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
    var g = c.createGain(); g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.bus); s.start(t); s.stop(t + dur + 0.05); this.nodes.push(s);
  };
  FieldAudio.prototype.vending = function () { this._tone('square', 1600, 700, 0.07, 0.12); this._burst(0.25, 900, 0.18); this._tone('sine', 220, 90, 0.3, 0.2); };
  FieldAudio.prototype.pop = function () { this._tone('sine', 700, 1150, 0.16, 0.16); };
  FieldAudio.prototype.portal = function () { this._tone('sawtooth', 900, 140, 0.7, 0.12); this._burst(0.8, 2400, 0.14); };
  FieldAudio.prototype.glitch = function () { for (var i = 0; i < 4; i++) this._burst(0.06, 800 + Math.random() * 3200, 0.12); };
  FieldAudio.prototype.stop = function () {
    this.running = false;
    this.timers.forEach(function (t) { clearTimeout(t); }); this.timers = [];
    this.nodes.forEach(function (n) { try { n.stop(); } catch (e) { } try { n.disconnect(); } catch (e) { } }); this.nodes = [];
    if (this.bus) { try { this.bus.disconnect(); } catch (e) { } }
    if (this.master) { try { this.master.disconnect(); } catch (e) { } }
    if (this.ctx) { var c = this.ctx; this.ctx = null; this.master = null; this.bus = null; try { c.close(); } catch (e) { } }
  };
  window.FieldAudioEngine = FieldAudio;
  window.fieldAudio = new FieldAudio();

  /* ================= пресеты света ================= */
  var PRESETS = {
    golden: { skyTop: '#7DD8FF', skyMid: '#FFD3B8', skyBot: '#FF9E7D', sun: '#FFB37D', sunPos: [-24, 11, -46], sunI: 1.15, hemiSky: '#FFE3C2', hemiGround: '#2A2350', hemiI: 0.85, dir: '#FFD9A8', dirI: 1.15, fog: '#F2A983', fogD: 0.011, neon: 1.0, lamps: 0.65, cloud: '#FFC9BC', cloudO: 0.55, stars: 0 },
    day: { skyTop: '#5FB8FF', skyMid: '#AEE3FF', skyBot: '#E8F7FF', sun: '#FFF3D6', sunPos: [16, 30, -34], sunI: 0.9, hemiSky: '#DFF3FF', hemiGround: '#3A4A63', hemiI: 1.05, dir: '#FFFFFF', dirI: 1.3, fog: '#CFE9FF', fogD: 0.007, neon: 0.5, lamps: 0.12, cloud: '#FFFFFF', cloudO: 0.5, stars: 0 },
    night: { skyTop: '#0B1030', skyMid: '#1B2450', skyBot: '#46326E', sun: '#C9D8FF', sunPos: [14, 26, -44], sunI: 0.8, hemiSky: '#33406E', hemiGround: '#141033', hemiI: 0.55, dir: '#8FA8FF', dirI: 0.45, fog: '#1B1B38', fogD: 0.015, neon: 1.9, lamps: 1.7, cloud: '#5A6BA8', cloudO: 0.26, stars: 1 }
  };

  /* ================= FieldScene ================= */
  function FieldScene(opts) {
    this.container = opts.container;
    this.cb = opts.callbacks || {};
    this.reduced = !!opts.reduced;
    this.qualityMode = opts.quality || 'auto';
    this.qLevel = 0; this.disposed = false;
    this.preset = opts.preset && PRESETS[opts.preset] ? opts.preset : 'golden';
    this.rain = false;
    this._mx = 0; this._my = 0; this.yaw = 0; this.pitch = 0; this.yawT = 0; this.pitchT = 0;
    this.dist = 15.5; this.distT = 15.5;
    this._ticks = []; this._timers = []; this._disposables = [];
    this._nextGlitch = 9 + Math.random() * 6; this._glitchT = 0;
    this._fpsEma = 60; this._fpsCheckAt = 0; this._downStreak = 0; this._upStreak = 0;
    this._onResize = this._onResize.bind(this);
    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);
    this._onWheel = this._onWheel.bind(this);
    this._drag = null;
    this.chars = [];
    this.interactives = [];
    this.signs = [];
    this._anomalyBoost = 0;
  }
  FieldScene.prototype._track = function (d) { if (d && d.dispose) this._disposables.push(d); return d; };
  FieldScene.prototype._glowTex = function () {
    if (this._glow) return this._glow;
    var c = cnv(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    this._glow = this._track(ctex(c, false)); return this._glow;
  };
  FieldScene.prototype._toonGrad = function () {
    var data = new Uint8Array([110, 165, 215, 255]);
    var t = new THREE.DataTexture(data, 4, 1, THREE.LuminanceFormat);
    t.minFilter = THREE.NearestFilter; t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
    return this._track(t);
  };
  /* ---------- текстуры ---------- */
  FieldScene.prototype._facadeTex = function (base, seed) {
    var rnd = mulberry(seed), W = 256, H = 256, c = cnv(W, H), x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, base); g.addColorStop(1, '#141126');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(0,0,0,0.16)';
    for (var n = 0; n < 240; n++) x.fillRect(rnd() * W, rnd() * H, 2, 2);
    var cols = 4, rows = 5, mx = 22, my = 18, ww = (W - mx * 2) / cols, wh = (H - 70 - my * 2) / rows;
    for (var i2 = 0; i2 < cols; i2++) for (var j = 0; j < rows; j++) {
      var lit = rnd() < 0.42;
      x.fillStyle = lit ? (rnd() < 0.75 ? '#FFD39A' : '#A8E1FF') : '#1B2338';
      x.fillRect(mx + i2 * ww + 5, my + j * wh + 5, ww - 10, wh - 10);
      x.fillStyle = 'rgba(255,255,255,0.10)'; x.fillRect(mx + i2 * ww + 5, my + j * wh + 5, ww - 10, 4);
    }
    /* наземный магазин */
    x.fillStyle = 'rgba(8,8,20,0.85)'; x.fillRect(0, H - 56, W, 56);
    x.fillStyle = ['#FF3DA6', '#00E5FF', '#C6FF4A', '#FFE74A'][Math.floor(rnd() * 4)];
    x.fillRect(0, H - 56, W, 6);
    x.fillStyle = 'rgba(168,225,255,0.8)';
    for (var k2 = 0; k2 < 3; k2++) x.fillRect(18 + k2 * 82, H - 42, 62, 32);
    return this._track(ctex(c));
  };
  FieldScene.prototype._groundTex = function () {
    var S = 1024, c = cnv(S, S), x = c.getContext('2d'), rnd = mulberry(77);
    var px = function (wx) { return (wx + 35) / 70 * S; }, pz = function (wz) { return (35 - wz) / 70 * S; };
    x.fillStyle = '#1B2338'; x.fillRect(0, 0, S, S);
    for (var i = 0; i < 5200; i++) { x.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.16)'; x.fillRect(rnd() * S, rnd() * S, 2.4, 2.4); }
    x.fillStyle = 'rgba(70,80,110,0.55)';
    x.fillRect(px(-11), 0, px(-6.2) - px(-11), S); x.fillRect(px(6.2), 0, px(11) - px(6.2), S);
    x.strokeStyle = 'rgba(255,231,74,0.5)'; x.lineWidth = 4; x.setLineDash([26, 22]);
    x.beginPath(); x.moveTo(px(0), 0); x.lineTo(px(0), S); x.stroke(); x.setLineDash([]);
    x.fillStyle = 'rgba(245,245,245,0.75)';
    for (var z = 0; z < 6; z++) x.fillRect(px(-2.8), pz(3.4) + z * 13, px(2.8) - px(-2.8), 7);
    this._puddles = [];
    var pud = [[-3.6, -3.4, 1.7, 1.0], [3.1, -6.2, 2.1, 1.2], [-1.4, -10.5, 1.5, 0.9], [4.6, -1.2, 1.3, 0.8], [-5.0, -13, 1.9, 1.1], [0.6, -17, 2.3, 1.3]];
    var grd;
    pud.forEach(function (p) {
      grd = x.createRadialGradient(px(p[0]), pz(p[1]), 2, px(p[0]), pz(p[1]), p[2] / 70 * S);
      grd.addColorStop(0, 'rgba(120,160,230,0.5)'); grd.addColorStop(0.75, 'rgba(80,110,180,0.28)'); grd.addColorStop(1, 'rgba(80,110,180,0)');
      x.fillStyle = grd; x.save(); x.translate(px(p[0]), pz(p[1])); x.scale(1, p[3] / p[2]); x.translate(-px(p[0]), -pz(p[1]));
      x.beginPath(); x.arc(px(p[0]), pz(p[1]), p[2] / 70 * S, 0, 7); x.fill(); x.restore();
    });
    this._puddles = pud;
    return this._track(ctex(c));
  };
  FieldScene.prototype._signTex = function (text, fg, vertical) {
    var fs = vertical ? 52 : 54;
    var c = cnv(vertical ? 128 : 512, vertical ? 512 : 128), x = c.getContext('2d');
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '900 ' + fs + 'px system-ui, sans-serif';
    x.shadowColor = fg; x.shadowBlur = 22; x.fillStyle = fg;
    if (vertical) { var chars = text.split(''); chars.forEach(function (ch, i) { x.fillText(ch, 64, 52 + i * 62); x.fillText(ch, 64, 52 + i * 62); }); }
    else { x.fillText(text, 256, 66); x.fillText(text, 256, 66); }
    x.shadowBlur = 0; x.fillStyle = 'rgba(255,255,255,0.85)';
    if (vertical) chars.forEach(function (ch, i) { x.fillText(ch, 64, 52 + i * 62); }); else x.fillText(text, 256, 66);
    return this._track(ctex(c));
  };
  FieldScene.prototype._vendingTex = function () {
    var c = cnv(256, 384), x = c.getContext('2d'), rnd = mulberry(9);
    x.fillStyle = '#123a5e'; x.fillRect(0, 0, 256, 384);
    x.fillStyle = '#00E5FF'; x.fillRect(14, 12, 228, 16);
    x.fillStyle = '#EAFBFF'; x.fillRect(18, 40, 220, 210);
    var cols = ['#FF3DA6', '#C6FF4A', '#FFE74A', '#4DA6FF', '#FF9E7D', '#8A5CFF'];
    for (var r = 0; r < 4; r++) for (var col = 0; col < 4; col++) {
      x.fillStyle = cols[Math.floor(rnd() * cols.length)];
      rr(x, 26 + col * 52, 52 + r * 50, 36, 42, 6); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.75)'; x.fillRect(30 + col * 52, 56 + r * 50, 28, 8);
    }
    x.fillStyle = '#0A1A2E'; x.fillRect(18, 262, 220, 100);
    x.fillStyle = '#FFD39A'; x.font = '700 17px system-ui'; x.textAlign = 'center';
    x.fillText('HETERRA DRINK', 128, 290);
    x.fillStyle = '#8ce8ff'; x.font = '600 13px system-ui';
    x.fillText('つめた〜い', 128, 314);
    return this._track(ctex(c));
  };
  FieldScene.prototype._graffitiTex = function () {
    var c = cnv(512, 256), x = c.getContext('2d'), rnd = mulberry(31);
    x.fillStyle = '#232040'; x.fillRect(0, 0, 512, 256);
    x.fillStyle = 'rgba(0,0,0,0.25)';
    for (var i = 0; i < 500; i++) x.fillRect(rnd() * 512, rnd() * 256, 3, 3);
    var cols = ['#FF3DA6', '#00E5FF', '#C6FF4A', '#FFE74A', '#FF9E7D'];
    for (var s = 0; s < 26; s++) {
      x.strokeStyle = cols[Math.floor(rnd() * cols.length)]; x.lineWidth = 3 + rnd() * 7; x.lineCap = 'round';
      x.beginPath(); var sx = rnd() * 512, sy = 60 + rnd() * 150;
      x.moveTo(sx, sy);
      x.bezierCurveTo(sx + 40 - rnd() * 80, sy + 30 - rnd() * 60, sx + 80 - rnd() * 160, sy + 60 - rnd() * 120, sx + 120 - rnd() * 240, sy + 40 - rnd() * 80);
      x.stroke();
    }
    x.font = '900 italic 64px system-ui'; x.textAlign = 'center';
    x.fillStyle = '#16101f'; x.fillText('HETERRA', 259, 139);
    x.fillStyle = '#FF3DA6'; x.fillText('HETERRA', 256, 136);
    x.font = '700 26px system-ui'; x.fillStyle = '#00E5FF'; x.fillText('★ CREW ★', 256, 196);
    for (var s2 = 0; s2 < 8; s2++) { x.fillStyle = cols[Math.floor(rnd() * cols.length)]; x.save(); x.translate(rnd() * 512, rnd() * 230); x.rotate(rnd() * 6); x.fillRect(-14, -5, 28, 10); x.restore(); }
    return this._track(ctex(c));
  };
  FieldScene.prototype._billboardTex = function (lines) {
    var c = cnv(1024, 320), x = c.getContext('2d');
    x.fillStyle = 'rgba(10,14,34,0.92)'; x.fillRect(0, 0, 1024, 320);
    x.strokeStyle = '#00E5FF'; x.lineWidth = 6; x.strokeRect(10, 10, 1004, 300);
    x.textAlign = 'center';
    x.shadowColor = '#00E5FF'; x.shadowBlur = 26; x.fillStyle = '#BFF4FF';
    x.font = '900 84px system-ui';
    x.fillText(lines[0] || '', 512, 140);
    x.shadowBlur = 12; x.fillStyle = '#FFC7E8'; x.font = '700 46px system-ui';
    x.fillText(lines[1] || '', 512, 228);
    return c;
  };
  FieldScene.prototype._ghostTex = function () {
    var c = cnv(256, 384), x = c.getContext('2d');
    x.fillStyle = 'rgba(159,180,232,0.55)';
    x.beginPath(); x.arc(128, 92, 42, 0, 7); x.fill();
    x.beginPath(); x.moveTo(72, 360); x.quadraticCurveTo(76, 170, 128, 158); x.quadraticCurveTo(180, 170, 184, 360); x.closePath(); x.fill();
    x.fillStyle = 'rgba(13,10,28,0.9)'; x.font = '900 54px system-ui'; x.textAlign = 'center';
    x.fillText('?', 128, 112);
    x.fillStyle = '#fbf3df'; x.font = '700 30px system-ui';
    x.fillText('ПУСТО', 128, 332);
    return this._track(ctex(c));
  };
  /* ---------- построение мира ---------- */
  FieldScene.prototype._toon = function (color, opts) {
    var m = new THREE.MeshToonMaterial(Object.assign({ color: color, gradientMap: this._grad }, opts || {}));
    this._track(m); return m;
  };
  FieldScene.prototype._box = function (w, h, d, mat, x, y, z, parent) {
    var geo = this._track(new THREE.BoxGeometry(w, h, d));
    var m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
    (parent || this.scene).add(m); return m;
  };
  FieldScene.prototype._outline = function (mesh, scaleK) {
    var m = new THREE.Mesh(mesh.geometry, this._outlineMat || (this._outlineMat = this._track(new THREE.MeshBasicMaterial({ color: 0x14101f, side: THREE.BackSide }))));
    m.scale.setScalar(scaleK || 1.045); mesh.add(m); return m;
  };
  FieldScene.prototype._sign = function (text, fg, x, y, z, ry, w, vertical, glitchy) {
    var tex = this._signTex(text, fg, vertical);
    var h = vertical ? w * 2.2 : w * 0.26;
    var geo = this._track(new THREE.PlaneGeometry(w, h));
    var mat = this._track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    var m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry || 0;
    this.scene.add(m);
    var s = { mesh: m, mat: mat, base: 1, glitchy: !!glitchy, seed: Math.random() * 100 };
    this.signs.push(s); return s;
  };
  FieldScene.prototype._reflection = function (signMesh, w, h, x, z) {
    var tex = signMesh.material.map.clone(); tex.needsUpdate = true;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    var mat = this._track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.20, depthWrite: false, blending: THREE.AdditiveBlending }));
    var m = new THREE.Mesh(this._track(new THREE.PlaneGeometry(w, h * 0.85)), mat);
    m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI;
    m.position.set(x, 0.03, z); m.renderOrder = 2;
    this.scene.add(m);
    (this._reflections = this._reflections || []).push({ mat: mat, tex: tex, seed: Math.random() * 10 });
    return m;
  };
  FieldScene.prototype.init = function () {
    var cont = this.container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.domElement.className = 'fld-canvas';
    cont.appendChild(this.renderer.domElement);
    this.canvas = this.renderer.domElement;
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xF2A983, 0.011);
    this.camera = new THREE.PerspectiveCamera(55, 1.6, 0.1, 400);
    this._grad = this._toonGrad();
    this._target = new THREE.Vector3(0, 1.7, -2.5);
    /* свет */
    this.hemi = new THREE.HemisphereLight(0xFFE3C2, 0x2A2350, 0.85); this.scene.add(this.hemi);
    this.dir = new THREE.DirectionalLight(0xFFD9A8, 1.15); this.dir.position.set(-24, 11, -20); this.scene.add(this.dir);
    this.lampLights = [];
    /* небо */
    this._skyU = {
      cTop: { value: new THREE.Color('#7DD8FF') }, cMid: { value: new THREE.Color('#FFD3B8') }, cBot: { value: new THREE.Color('#FF9E7D') },
      sunDir: { value: new THREE.Vector3(-24, 11, -46).normalize() }, sunColor: { value: new THREE.Color('#FFB37D') }, uSunI: { value: 1.15 }
    };
    var skyMat = this._track(new THREE.ShaderMaterial({
      uniforms: this._skyU, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vW; void main(){ vW=(modelMatrix*vec4(position,1.0)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: [
        'uniform vec3 cTop; uniform vec3 cMid; uniform vec3 cBot; uniform vec3 sunDir; uniform vec3 sunColor; uniform float uSunI; varying vec3 vW;',
        'void main(){ vec3 d=normalize(vW); float h=d.y;',
        ' vec3 col=mix(cBot,cMid,smoothstep(-0.08,0.22,h)); col=mix(col,cTop,smoothstep(0.18,0.62,h));',
        ' float s=max(dot(d,sunDir),0.0); col+=sunColor*(pow(s,160.0)*1.3+pow(s,7.0)*0.32)*uSunI;',
        ' gl_FragColor=vec4(col,1.0); }'
      ].join('\n')
    }));
    var sky = new THREE.Mesh(this._track(new THREE.SphereGeometry(160, 24, 14)), skyMat);
    sky.renderOrder = -10; this.scene.add(sky); this._sky = sky;
    /* звёзды */
    var starGeo = this._track(new THREE.BufferGeometry());
    var sp = new Float32Array(420 * 3);
    for (var si = 0; si < 420; si++) {
      var th = Math.random() * Math.PI * 2, ph = Math.random() * 1.1, r = 140;
      sp[si * 3] = r * Math.sin(ph) * Math.cos(th); sp[si * 3 + 1] = r * Math.cos(ph) + 6; sp[si * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 10;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    this._starMat = this._track(new THREE.PointsMaterial({ color: 0xDCE8FF, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    var stars = new THREE.Points(starGeo, this._starMat); stars.frustumCulled = false; this.scene.add(stars);
    /* облака */
    this._clouds = [];
    for (var ci = 0; ci < 8; ci++) {
      var cm = this._track(new THREE.SpriteMaterial({ map: this._glowTex(), color: 0xFFC9BC, transparent: true, opacity: 0.5, depthWrite: false, fog: false }));
      var spr = new THREE.Sprite(cm);
      spr.position.set(-70 + ci * 19 + Math.random() * 8, 22 + Math.random() * 16, -70 - Math.random() * 30);
      spr.scale.set(34 + Math.random() * 26, 8 + Math.random() * 6, 1);
      this.scene.add(spr); this._clouds.push(spr);
    }
    /* земля */
    var groundMat = this._track(new THREE.MeshBasicMaterial({ map: this._groundTex() }));
    var ground = new THREE.Mesh(this._track(new THREE.PlaneGeometry(70, 70)), groundMat);
    ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -8); this.scene.add(ground);
    /* дальние башни */
    this._farMats = [];
    var farCols = [0x2A2350, 0x332A5E, 0x241E48];
    for (var fi = 0; fi < 9; fi++) {
      var fh = 16 + ((fi * 37) % 22), fm = this._track(new THREE.MeshBasicMaterial({ color: farCols[fi % 3] }));
      this._farMats.push(fm);
      var fw = 6 + (fi % 3) * 2.4;
      var tower = new THREE.Mesh(this._track(new THREE.BoxGeometry(fw, fh, fw)), fm);
      tower.position.set(-34 + fi * 8.5, fh / 2 - 1, -52 - (fi % 3) * 7);
      this.scene.add(tower);
    }
    /* здания улицы */
    var wallTones = ['#6E5A8E', '#4E5E8E', '#7A5E6E', '#54628A', '#63548A', '#7A6A8E'];
    var mkBuilding = function (self, x, z, h, seed, ry) {
      var tex = self._facadeTex(wallTones[seed % wallTones.length], seed * 131 + 7);
      var mat = self._toon(0xffffff, { map: tex });
      var b = new THREE.Mesh(self._track(new THREE.BoxGeometry(5.2, h, 6.5)), mat);
      b.position.set(x, h / 2, z); b.rotation.y = ry || 0; self.scene.add(b);
      return b;
    };
    var L = [[-10.5, 1, 11], [-10.5, -7.5, 14], [-10.5, -16, 10], [-10.5, -24.5, 15]];
    L.forEach(function (b, i) { mkBuilding(this, b[0], b[1], b[2], i + 1, 0); }, this);
    var R = [[10.5, 2.5, 12], [10.5, -5.5, 10], [10.5, -22.5, 12], [10.5, -31, 16]];
    R.forEach(function (b, i) { mkBuilding(this, b[0], b[1], b[2], i + 11, 0); }, this);
    /* кондиционеры и трубы */
    var acMat = this._toon(0x9AA3B8);
    [[-7.8, 3.4, -3], [-7.8, 5.2, -11], [7.8, 4.2, -8], [7.8, 6.0, -20]].forEach(function (p) {
      this._box(0.9, 0.65, 0.45, acMat, p[0], p[1], p[2], this.scene);
    }, this);
    var pipeMat = this._toon(0x6E7690);
    [[-7.6, -6], [7.6, -17]].forEach(function (p) {
      var pipe = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.14, 0.14, 9, 8)), pipeMat);
      pipe.position.set(p[0], 4.5, p[1]); this.scene.add(pipe);
    }, this);
    /* вывески */
    this._sign('HETERRA', '#00E5FF', -7.6, 6.4, -1.5, Math.PI / 2, 5.2, false);
    this._sign('カフェ・モモ', '#FF3DA6', -7.6, 5.2, -8.5, Math.PI / 2, 4.6, false);
    this._sign('24H', '#C6FF4A', -7.6, 4.4, -15, Math.PI / 2, 2.4, false);
    this._sign('NO SIGNAL', '#8A5CFF', 7.6, 5.6, -4, -Math.PI / 2, 4.4, false, true);
    this._sign('RAMEN', '#FFE74A', 7.6, 4.6, -19, -Math.PI / 2, 3.4, false);
    this._sign('BAR', '#FF3DA6', -6.4, 3.4, -20.5, Math.PI / 2, 1.1, true);
    var upSign = this._sign('ANOMALY', '#8A5CFF', 6.0, 1.6, -8.2, -Math.PI / 2 + 0.4, 3.6, false);
    upSign.mesh.rotation.z = Math.PI;
    /* отражения-фейки под главными вывесками */
    this._reflection(this.signs[0].mesh, 5.2, 1.35, -5.6, 0.6);
    this._reflection(this.signs[3].mesh, 4.4, 1.15, 5.4, -3.4);
    /* голографический билборд */
    this._bbCanvas = this._billboardTex(['HETERRA', 'ANOMALY ZONE — 24H']);
    this._bbTex = this._track(ctex(this._bbCanvas));
    this._bbMat = this._track(new THREE.MeshBasicMaterial({ map: this._bbTex, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    var bb = new THREE.Mesh(this._track(new THREE.PlaneGeometry(12, 3.75)), this._bbMat);
    bb.position.set(0, 10.2, -40); bb.userData.fldType = 'billboard';
    this.scene.add(bb); this.interactives.push(bb); this._billboard = bb;
    var bbFrame = this._box(12.5, 0.18, 0.18, this._toon(0x2A2350), 0, 12.15, -40, this.scene);
    bbFrame.userData.noRay = true;
    /* фонари */
    this._lampHeads = [];
    var lampPos = [[-6.6, -2], [6.6, -7], [-6.6, -13], [6.6, -20]];
    lampPos.forEach(function (p, i) {
      var g = new THREE.Group(); g.position.set(p[0], 0, p[1]);
      var pole = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.09, 0.13, 4.4, 8)), this._toon(0x2A3049));
      pole.position.y = 2.2; g.add(pole);
      var headMat = this._track(new THREE.MeshBasicMaterial({ color: 0xFFD39A }));
      var head = new THREE.Mesh(this._track(new THREE.SphereGeometry(0.3, 12, 10)), headMat);
      head.position.y = 4.55; g.add(head); this._lampHeads.push(headMat);
      var glow = new THREE.Sprite(this._track(new THREE.SpriteMaterial({ map: this._glowTex(), color: 0xFFD39A, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })));
      glow.scale.set(2.4, 2.4, 1); glow.position.y = 4.55; g.add(glow);
      this.scene.add(g);
      if (i < 2) { var pl = new THREE.PointLight(0xFFD39A, 0.65, 13, 1.6); pl.position.set(p[0], 4.4, p[1]); this.scene.add(pl); this.lampLights.push(pl); }
    }, this);
    /* вендинг-автомат */
    var vend = new THREE.Group(); vend.position.set(-5.3, 0, -4.6); vend.rotation.y = 0.55;
    var vBody = new THREE.Mesh(this._track(new THREE.BoxGeometry(1.35, 2.15, 0.85)), this._toon(0x1E6FA8));
    vBody.position.y = 1.08; vend.add(vBody); this._outline(vBody, 1.05);
    var vFront = new THREE.Mesh(this._track(new THREE.PlaneGeometry(1.2, 1.95)), this._track(new THREE.MeshBasicMaterial({ map: this._vendingTex() })));
    vFront.position.set(0, 1.1, 0.44); vend.add(vFront);
    vend.userData.fldType = 'vending';
    vBody.userData.fldType = 'vending'; vFront.userData.fldType = 'vending';
    this.scene.add(vend); this._vending = vend;
    this.interactives.push(vBody, vFront);
    var vLight = new THREE.PointLight(0x9FE8FF, 0.25, 5, 2); vLight.position.set(-4.4, 1.6, -3.6); this.scene.add(vLight); this._vLight = vLight;
    /* граффити-стена */
    var graf = new THREE.Mesh(this._track(new THREE.PlaneGeometry(5.4, 2.7)), this._track(new THREE.MeshBasicMaterial({ map: this._graffitiTex() })));
    graf.position.set(-7.85, 1.7, -8.5); graf.rotation.y = Math.PI / 2; graf.userData.fldType = 'graffiti';
    this.scene.add(graf); this.interactives.push(graf); this._graffiti = graf;
    /* скамейка, мусорка, ящики */
    var wood = this._toon(0xB07A4A);
    var bench = new THREE.Group(); bench.position.set(6.9, 0, -4.2); bench.rotation.y = -Math.PI / 2;
    this._box(2.2, 0.1, 0.55, wood, 0, 0.55, 0, bench);
    this._box(2.2, 0.5, 0.09, wood, 0, 0.95, -0.26, bench);
    this._box(0.12, 0.55, 0.5, this._toon(0x2A3049), -0.95, 0.27, 0, bench);
    this._box(0.12, 0.55, 0.5, this._toon(0x2A3049), 0.95, 0.27, 0, bench);
    this.scene.add(bench);
    var bin = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.34, 0.3, 0.85, 10)), this._toon(0x3E7A5E));
    bin.position.set(-6.1, 0.43, -6.4); this.scene.add(bin);
    var crateMat = this._toon(0xC79A63);
    [[5.2, -8.6, 0.4], [5.2, -8.6, 1], [6.1, -9.3, 0.2]].forEach(function (p, i) {
      var cr = this._box(0.8, 0.8, 0.8, crateMat, p[0], 0.4 + (i === 1 ? 0.8 : 0), p[1], this.scene);
      cr.rotation.y = p[2];
    }, this);
    /* мотоцикл (stylized) */
    var moto = new THREE.Group(); moto.position.set(-4.4, 0, -1.3); moto.rotation.y = 0.35;
    var wheelMat = this._track(new THREE.MeshBasicMaterial({ color: 0x14101F }));
    [0.62, -0.62].forEach(function (wx) {
      var wgeo = this._track(new THREE.TorusGeometry(0.34, 0.11, 8, 18));
      var wm = new THREE.Mesh(wgeo, wheelMat); wm.position.set(wx, 0.36, 0); wm.rotation.y = Math.PI / 2; moto.add(wm);
      var hub = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 10)), this._toon(0xC6FF4A));
      hub.rotation.x = Math.PI / 2; hub.position.set(wx, 0.36, 0); moto.add(hub);
    }, this);
    var mBody = this._box(1.15, 0.34, 0.3, this._toon(0xFF5E5E), 0, 0.62, 0, moto); mBody.rotation.z = 0.1;
    this._box(0.5, 0.14, 0.3, this._toon(0x2A2350), -0.28, 0.82, 0, moto);
    var handle = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.035, 0.035, 0.55, 6)), this._toon(0x9AA3B8));
    handle.rotation.x = Math.PI / 2; handle.position.set(0.58, 0.95, 0); moto.add(handle);
    this._outline(mBody, 1.12);
    this.scene.add(moto);
    /* авто: припаркованные + проезжающая */
    var mkCar = function (self, color) {
      var g = new THREE.Group();
      var body = self._box(1.8, 0.55, 4.1, self._toon(color), 0, 0.55, 0, g);
      var cab = self._box(1.55, 0.5, 2.0, self._toon(0x22304F), 0, 1.05, -0.2, g);
      self._outline(body, 1.03);
      [[-0.8, 1.3], [0.8, 1.3], [-0.8, -1.3], [0.8, -1.3]].forEach(function (p) {
        var w = new THREE.Mesh(self._track(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 10)), self._toon(0x14101F));
        w.rotation.z = Math.PI / 2; w.position.set(p[0], 0.34, p[1]); g.add(w);
      });
      var hl = self._track(new THREE.MeshBasicMaterial({ color: 0xFFE9A8 }));
      self._box(0.34, 0.14, 0.06, hl, -0.55, 0.62, 2.06, g); self._box(0.34, 0.14, 0.06, hl, 0.55, 0.62, 2.06, g);
      g.userData.cab = cab;
      return g;
    };
    var car1 = mkCar(this, 0x4DA6FF); car1.position.set(6.1, 0, -17); car1.rotation.y = Math.PI; this.scene.add(car1);
    var car2 = mkCar(this, 0xFF3DA6); car2.position.set(6.1, 0, -27); car2.rotation.y = Math.PI + 0.04; this.scene.add(car2);
    this._trafficCar = mkCar(this, 0xFFE74A); this._trafficCar.position.set(2.9, 0, -42); this.scene.add(this._trafficCar);
    /* люк с паром */
    var manhole = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 16)), this._toon(0x141A2E));
    manhole.position.set(-4.2, 0.03, -7.6); this.scene.add(manhole);
    this._steam = [];
    for (var sti = 0; sti < 4; sti++) {
      var stm = this._track(new THREE.SpriteMaterial({ map: this._glowTex(), color: 0xDCE8FF, transparent: true, opacity: 0.3, depthWrite: false }));
      var st = new THREE.Sprite(stm); st.position.set(-4.2, 0.4, -7.6); st.userData.ph = sti / 4;
      this.scene.add(st); this._steam.push(st);
    }
    /* птицы */
    this._birds = [];
    for (var bi = 0; bi < 3; bi++) {
      var bg2 = new THREE.Group();
      var wgeo2 = this._track(new THREE.PlaneGeometry(1.1, 0.28));
      var wmat = this._track(new THREE.MeshBasicMaterial({ color: 0x1B1533, side: THREE.DoubleSide }));
      var wl = new THREE.Mesh(wgeo2, wmat); wl.position.x = -0.55;
      var wr = new THREE.Mesh(wgeo2, wmat); wr.position.x = 0.55;
      var pl2 = new THREE.Group(); pl2.add(wl, wr); bg2.add(pl2);
      bg2.position.set(-40 + bi * 16, 17 + bi * 2, -36 - bi * 4);
      bg2.userData = { wl: wl, wr: wr, ph: bi * 1.7 };
      this.scene.add(bg2); this._birds.push(bg2);
    }
    /* ===== ANOMALY-зона ===== */
    this._bendU = { value: 0.55 }; this._bendT = { value: 0 };
    var bentMat = this._toon(0xffffff, { map: this._facadeTex('#5A4A8E', 401) });
    var self2 = this;
    bentMat.onBeforeCompile = function (shader) {
      shader.uniforms.uBend = self2._bendU; shader.uniforms.uTime = self2._bendT;
      shader.vertexShader = 'uniform float uBend; uniform float uTime;\n' + shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n float bk = clamp((position.y + 7.0) / 14.0, 0.0, 1.0);\n transformed.x += sin(position.y * 0.42 + uTime * 0.6) * uBend * bk * bk * 2.1;');
    };
    var bent = new THREE.Mesh(this._track(new THREE.BoxGeometry(5.2, 14, 6.5)), bentMat);
    bent.position.set(11.2, 7, -14); bent.rotation.z = -0.07; bent.userData.fldType = 'anomaly';
    this.scene.add(bent); this.interactives.push(bent); this._bent = bent;
    /* fresnel-пузырь */
    this._bubbleU = {
      uColor: { value: new THREE.Color(0x8A5CFF) }, uIntensity: { value: 1 }, uTime: { value: 0 }, uGlitch: { value: 0 }
    };
    var bubMat = this._track(new THREE.ShaderMaterial({
      uniforms: this._bubbleU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      vertexShader: 'varying vec3 vN; varying vec3 vWp; void main(){ vN=normalize(mat3(modelMatrix)*normal); vec4 wp=modelMatrix*vec4(position,1.0); vWp=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }',
      fragmentShader: [
        'uniform vec3 uColor; uniform float uIntensity; uniform float uTime; uniform float uGlitch; varying vec3 vN; varying vec3 vWp;',
        'float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }',
        'void main(){ vec3 V=normalize(cameraPosition-vWp); vec3 N=normalize(vN);',
        ' float f=pow(1.0-abs(dot(N,V)),2.3)*1.45;',
        ' float tear=step(0.965,hash(vec2(floor(vWp.y*7.0),floor(uTime*16.0))))*uGlitch;',
        ' float pulse=0.9+0.1*sin(uTime*1.7+vWp.x*0.8);',
        ' vec3 col=uColor*(f*1.7+0.055)*(uIntensity*pulse)+vec3(1.0,0.4,0.9)*tear*1.6;',
        ' float a=clamp(f*1.15+0.05+tear*0.8,0.0,1.0);',
        ' gl_FragColor=vec4(col,a*0.92); }'
      ].join('\n')
    }));
    var bubble = new THREE.Mesh(this._track(new THREE.SphereGeometry(5.2, 28, 20)), bubMat);
    bubble.position.set(8.4, 3.6, -10.5); bubble.userData.fldType = 'anomaly';
    this.scene.add(bubble); this._bubble = bubble; this.interactives.push(bubble);
    /* содержимое пузыря: парящие ящики, перевёрнутый фонарь, бумага */
    this._anomFloaters = [];
    var fl1 = this._box(0.85, 0.85, 0.85, crateMat, 7.4, 2.6, -9.2, this.scene); fl1.rotation.set(0.4, 0.7, 0.2);
    var fl2 = this._box(0.6, 0.6, 0.6, this._toon(0x8A5CFF), 9.6, 4.6, -11.6, this.scene); fl2.rotation.set(1.1, 0.3, 0.5);
    var lampUp = new THREE.Group(); lampUp.position.set(9.2, 5.2, -8.6); lampUp.rotation.z = Math.PI - 0.3;
    var lpMesh = new THREE.Mesh(this._track(new THREE.CylinderGeometry(0.08, 0.12, 4.0, 8)), this._toon(0x2A3049)); lpMesh.position.y = 2; lampUp.add(lpMesh);
    var lhMesh = new THREE.Mesh(this._track(new THREE.SphereGeometry(0.28, 10, 8)), this._track(new THREE.MeshBasicMaterial({ color: 0xC9A8FF }))); lhMesh.position.y = 4.1; lampUp.add(lhMesh);
    this.scene.add(lampUp);
    this._anomFloaters.push({ o: fl1, y0: 2.6, ph: 0.4, rs: 0.25 }, { o: fl2, y0: 4.6, ph: 2.1, rs: -0.35 }, { o: lampUp, y0: 5.2, ph: 4.0, rs: 0.08 });
    var paperMat = this._track(new THREE.MeshBasicMaterial({ color: 0xF3ECD8, side: THREE.DoubleSide }));
    this._papers = [];
    for (var pai = 0; pai < 6; pai++) {
      var pp = new THREE.Mesh(this._track(new THREE.PlaneGeometry(0.42, 0.58)), paperMat);
      pp.userData = { ph: pai * 1.3, cx: 8.2 + (Math.random() - 0.5) * 3, cy: 3 + Math.random() * 2.4, cz: -10.5 + (Math.random() - 0.5) * 3, r: 1 + Math.random() * 1.6 };
      this.scene.add(pp); this._papers.push(pp);
    }
    /* пыль аномалии */
    var dustGeo = this._track(new THREE.BufferGeometry());
    var dp = new Float32Array(70 * 3);
    for (var di = 0; di < 70; di++) { dp[di * 3] = 8.4 + (Math.random() - 0.5) * 8; dp[di * 3 + 1] = Math.random() * 7 + 0.3; dp[di * 3 + 2] = -10.5 + (Math.random() - 0.5) * 8; }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    this._dustMat = this._track(new THREE.PointsMaterial({ color: 0xC9A8FF, size: 0.14, map: this._glowTex(), transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
    var dust = new THREE.Points(dustGeo, this._dustMat); dust.frustumCulled = false; this.scene.add(dust); this._dust = dust;
    /* подиумы и слоты партии */
    this._podiumPos = [[-2.7, -1.6], [0, -0.7], [2.7, -1.6]];
    this._podiumRings = [];
    this._podiumPos.forEach(function (p) {
      var base = new THREE.Mesh(this._track(new THREE.CylinderGeometry(1.05, 1.15, 0.14, 24)), this._toon(0x232038));
      base.position.set(p[0], 0.07, p[1]); this.scene.add(base);
      var ringMat = this._track(new THREE.MeshBasicMaterial({ color: 0x55607E }));
      var ring = new THREE.Mesh(this._track(new THREE.TorusGeometry(1.02, 0.045, 8, 40)), ringMat);
      ring.rotation.x = Math.PI / 2; ring.position.set(p[0], 0.16, p[1]); this.scene.add(ring);
      this._podiumRings.push(ringMat);
      var blob = new THREE.Mesh(this._track(new THREE.CircleGeometry(0.95, 24)), this._track(new THREE.MeshBasicMaterial({ color: 0x0A0818, transparent: true, opacity: 0.42, depthWrite: false })));
      blob.rotation.x = -Math.PI / 2; blob.position.set(p[0], 0.02, p[1]); blob.renderOrder = 1; this.scene.add(blob);
    }, this);
    /* облако частиц-пул */
    this._initParticles();
    /* дождь и рябь */
    this._initRain();
    /* камера-вход и зажигание вывесок */
    this._applyPreset(this.preset, true);
    this._resize();
    this._bindPointer();
    this._startLoop();
    this._entryAnim();
  };
  FieldScene.prototype._initParticles = function () {
    var MAX = 500;
    this._pMax = MAX; this._pCur = 0;
    this._pPos = new Float32Array(MAX * 3); this._pCol = new Float32Array(MAX * 3);
    this._pSize = new Float32Array(MAX); this._pAlpha = new Float32Array(MAX);
    this._pVel = new Float32Array(MAX * 3); this._pLife = new Float32Array(MAX); this._pTtl = new Float32Array(MAX);
    var geo = this._track(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(this._pPos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this._pCol, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this._pSize, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this._pAlpha, 1));
    var mat = this._track(new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec3 aColor; attribute float aSize; attribute float aAlpha; varying vec3 vC; varying float vA; void main(){ vC=aColor; vA=aAlpha; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=aSize*(300.0/max(1.0,-mv.z)); gl_Position=projectionMatrix*mv; }',
      fragmentShader: 'varying vec3 vC; varying float vA; void main(){ vec2 q=gl_PointCoord-0.5; float d=length(q); float a=smoothstep(0.5,0.05,d); gl_FragColor=vec4(vC,a*vA); }'
    }));
    this._points = new THREE.Points(geo, mat); this._points.frustumCulled = false; this._points.renderOrder = 6;
    this._pGeo = geo;
    this.scene.add(this._points);
    this._tmpC = new THREE.Color();
  };
  FieldScene.prototype.burst = function (x, y, z, hex, n, speed, ttl, size) {
    if (this.qLevel >= 2 && n > 30) n = 30;
    this._tmpC = this._tmpC || new THREE.Color();
    for (var k = 0; k < n; k++) {
      var i = this._pCur; this._pCur = (this._pCur + 1) % this._pMax;
      var a = Math.random() * Math.PI * 2, sp = speed * (0.3 + Math.random() * 0.9);
      this._pPos[i * 3] = x; this._pPos[i * 3 + 1] = y; this._pPos[i * 3 + 2] = z;
      this._pVel[i * 3] = Math.cos(a) * sp; this._pVel[i * 3 + 1] = Math.abs(Math.sin(a * 2.3)) * sp * 0.9 + 1.2; this._pVel[i * 3 + 2] = Math.sin(a) * sp;
      this._tmpC.setHex(hex);
      this._pCol[i * 3] = this._tmpC.r; this._pCol[i * 3 + 1] = this._tmpC.g; this._pCol[i * 3 + 2] = this._tmpC.b;
      this._pLife[i] = this._pTtl[i] = ttl * (0.6 + Math.random() * 0.8);
      this._pSize[i] = size * (0.7 + Math.random() * 0.8);
    }
  };
  FieldScene.prototype._updateParticles = function (dt) {
    if (!this._points) return;
    for (var i = 0; i < this._pMax; i++) {
      if (this._pLife[i] <= 0) { if (this._pAlpha[i] !== 0) this._pAlpha[i] = 0; continue; }
      this._pLife[i] -= dt;
      var dr = Math.max(0, 1 - 1.8 * dt);
      this._pVel[i * 3] *= dr; this._pVel[i * 3 + 2] *= dr;
      this._pVel[i * 3 + 1] = this._pVel[i * 3 + 1] * dr - dt * 2.2;
      this._pPos[i * 3] += this._pVel[i * 3] * dt;
      this._pPos[i * 3 + 1] += this._pVel[i * 3 + 1] * dt;
      this._pPos[i * 3 + 2] += this._pVel[i * 3 + 2] * dt;
      var u = Math.max(0, this._pLife[i] / this._pTtl[i]);
      this._pAlpha[i] = u * u;
    }
    this._pGeo.attributes.position.needsUpdate = true;
    this._pGeo.attributes.aColor.needsUpdate = true;
    this._pGeo.attributes.aSize.needsUpdate = true;
    this._pGeo.attributes.aAlpha.needsUpdate = true;
  };
  FieldScene.prototype._initRain = function () {
    var N = 520;
    this._rainN = N;
    this._rainPos = new Float32Array(N * 3);
    for (var i = 0; i < N; i++) { this._rainPos[i * 3] = -18 + Math.random() * 36; this._rainPos[i * 3 + 1] = Math.random() * 22; this._rainPos[i * 3 + 2] = -30 + Math.random() * 40; }
    var geo = this._track(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(this._rainPos, 3));
    var c = cnv(8, 32), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 32);
    g.addColorStop(0, 'rgba(190,230,255,0)'); g.addColorStop(0.5, 'rgba(190,230,255,0.9)'); g.addColorStop(1, 'rgba(190,230,255,0)');
    x.fillStyle = g; x.fillRect(3, 0, 2, 32);
    var tex = this._track(ctex(c, false));
    this._rainMat = this._track(new THREE.PointsMaterial({ color: 0xBFE3FF, size: 0.85, map: tex, transparent: true, opacity: 0.55, depthWrite: false }));
    this._rain = new THREE.Points(geo, this._rainMat);
    this._rain.frustumCulled = false; this._rain.visible = false;
    this.scene.add(this._rain); this._rainGeo = geo;
    /* рябь на лужах */
    this._ripples = [];
    var rgeo = this._track(new THREE.RingGeometry(0.42, 0.5, 20));
    for (var r2 = 0; r2 < 12; r2++) {
      var rm = this._track(new THREE.MeshBasicMaterial({ color: 0xBFE3FF, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
      var ring = new THREE.Mesh(rgeo, rm);
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.045; ring.renderOrder = 3;
      ring.userData = { ph: Math.random(), pd: this._puddles[r2 % this._puddles.length] };
      ring.visible = false;
      this.scene.add(ring); this._ripples.push(ring);
    }
  };
  /* ---------- пресеты ---------- */
  FieldScene.prototype._snapshotPreset = function (name) {
    var P = PRESETS[name];
    return {
      skyTop: this._skyU.cTop.value.clone(), skyMid: this._skyU.cMid.value.clone(), skyBot: this._skyU.cBot.value.clone(),
      sunColor: this._skyU.sunColor.value.clone(), sunI: this._skyU.uSunI.value,
      sunDir: this._skyU.sunDir.value.clone(),
      hemiSky: this.hemi.color.clone(), hemiGround: this.hemi.groundColor.clone(), hemiI: this.hemi.intensity,
      dir: this.dir.color.clone(), dirI: this.dir.intensity, dirPos: this.dir.position.clone(),
      fog: this.scene.fog.color.clone(), fogD: this.scene.fog.density,
      neon: this._neonCur || 1, lamps: this._lampCur == null ? P.lamps : this._lampCur,
      cloud: this._clouds && this._clouds[0] ? this._clouds[0].material.color.clone() : new THREE.Color(P.cloud),
      cloudO: this._clouds && this._clouds[0] ? this._clouds[0].material.opacity : P.cloudO,
      stars: this._starMat ? this._starMat.opacity : 0,
      far: this._farMats && this._farMats[0] ? this._farMats[0].color.clone() : new THREE.Color(0x2A2350)
    };
  };
  FieldScene.prototype._applyPreset = function (name, instant) {
    var P = PRESETS[name]; if (!P) return;
    this.preset = name;
    var from = this._snapshotPreset(name);
    var to = {
      skyTop: new THREE.Color(P.skyTop), skyMid: new THREE.Color(P.skyMid), skyBot: new THREE.Color(P.skyBot),
      sunColor: new THREE.Color(P.sun), sunI: P.sunI, sunDir: new THREE.Vector3(P.sunPos[0], P.sunPos[1], P.sunPos[2]).normalize(),
      hemiSky: new THREE.Color(P.hemiSky), hemiGround: new THREE.Color(P.hemiGround), hemiI: P.hemiI,
      dir: new THREE.Color(P.dir), dirI: P.dirI, dirPos: new THREE.Vector3(P.sunPos[0] * 0.8, P.sunPos[1], P.sunPos[2] * 0.5),
      fog: new THREE.Color(P.fog), fogD: P.fogD, neon: P.neon, lamps: P.lamps,
      cloud: new THREE.Color(P.cloud), cloudO: P.cloudO, stars: P.stars,
      far: new THREE.Color(P.skyTop).multiplyScalar(0.32).lerp(new THREE.Color('#141126'), 0.55)
    };
    var self = this;
    var render = function (k) {
      var e = k;
      self._skyU.cTop.value.lerpColors(from.skyTop, to.skyTop, e);
      self._skyU.cMid.value.lerpColors(from.skyMid, to.skyMid, e);
      self._skyU.cBot.value.lerpColors(from.skyBot, to.skyBot, e);
      self._skyU.sunColor.value.lerpColors(from.sunColor, to.sunColor, e);
      self._skyU.uSunI.value = from.sunI + (to.sunI - from.sunI) * e;
      self._skyU.sunDir.value.lerpVectors(from.sunDir, to.sunDir, e).normalize();
      self.hemi.color.lerpColors(from.hemiSky, to.hemiSky, e);
      self.hemi.groundColor.lerpColors(from.hemiGround, to.hemiGround, e);
      self.hemi.intensity = from.hemiI + (to.hemiI - from.hemiI) * e;
      self.dir.color.lerpColors(from.dir, to.dir, e);
      self.dir.intensity = from.dirI + (to.dirI - from.dirI) * e;
      self.dir.position.lerpVectors(from.dirPos, to.dirPos, e);
      self.scene.fog.color.lerpColors(from.fog, to.fog, e);
      self.scene.fog.density = from.fogD + (to.fogD - from.fogD) * e;
      var neon = from.neon + (to.neon - from.neon) * e;
      self._neonCur = neon;
      self.signs.forEach(function (s) { var m = neon * s.base; s.mat.color.setRGB(m, m, m); });
      var lamps = from.lamps + (to.lamps - from.lamps) * e;
      self._lampCur = lamps;
      self._lampHeads.forEach(function (hm) { hm.color.setHex(0xFFD39A).multiplyScalar(0.35 + lamps); });
      self.lampLights.forEach(function (pl) { pl.intensity = lamps * 0.65; });
      if (self._vLight) self._vLight.intensity = 0.12 + (to.neon > 1 ? 0.3 : 0.08);
      self._clouds.forEach(function (cl) { cl.material.color.lerpColors(from.cloud, to.cloud, e); cl.material.opacity = from.cloudO + (to.cloudO - from.cloudO) * e; });
      if (self._starMat) self._starMat.opacity = (from.stars + (to.stars - from.stars) * e) * 0.95;
      self._farMats.forEach(function (fm, i) { fm.color.lerpColors(from.far, to.far, e).multiplyScalar(i % 3 === 1 ? 1.25 : 1); });
      if (self._bbMat) self._bbMat.opacity = 0.55 + neon * 0.3;
    };
    if (instant) { render(1); return; }
    if (this._presetTween) { try { this._presetTween.kill(); } catch (e) { } }
    var proxy = { k: 0 };
    this._presetTween = gsap.to(proxy, { k: 1, duration: 1.2, ease: 'power2.inOut', onUpdate: function () { render(proxy.k); } });
    if (this.cb.onPresetChange) { /* страница узнаёт сама */ }
  };
  FieldScene.prototype.setPreset = function (name) { this._applyPreset(name, false); };
  FieldScene.prototype.setRain = function (on) {
    this.rain = !!on;
    if (this._rain) this._rain.visible = on && this.qLevel < 2 && !this.reduced;
    if (this._ripples) this._ripples.forEach(function (r) { r.visible = on; });
    if (this._reflections) this._reflections.forEach(function (r) { r.mat.opacity = on ? 0.34 : 0.20; });
    if (this._steam) this._steam.forEach(function (s) { s.visible = !on; });
  };
  /* ---------- партия ---------- */
  FieldScene.prototype.setParty = function (party) {
    var self = this;
    this._party = (party || []).slice(0, 3);
    for (var i = 0; i < 3; i++) {
      var slot = this.chars[i];
      if (slot) { this.scene.remove(slot.group); slot.group.traverse(function (o) { if (o.geometry && o.geometry !== self._slotGeo) { try { o.geometry.dispose(); } catch (e) { } } if (o.material && o.userData.ownMat) { try { o.material.map && o.material.map.dispose(); } catch (e) { } try { o.material.dispose(); } catch (e) { } } }); }
      var rec = this._party[i] || null;
      this.chars[i] = this._buildChar(i, rec);
      if (this._podiumRings[i]) this._podiumRings[i].color.setHex(rec ? (RARCOL[rec.rarity] || 0x4DA6FF) : 0x55607E);
    }
  };
  FieldScene.prototype._buildChar = function (idx, rec) {
    var pos = this._podiumPos[idx];
    var group = new THREE.Group(); group.position.set(pos[0], 0.14, pos[1]);
    group.userData = { slot: idx, phase: idx * 1.7, baseY: 0.14, rec: rec };
    var H = 3.15;
    if (!rec || !rec.art) {
      var gtex = this._ghostTex();
      var gm = this._track(new THREE.MeshBasicMaterial({ map: gtex, transparent: true, depthWrite: false }));
      gm.userData = {};
      var gp = new THREE.Mesh(this._track(new THREE.PlaneGeometry(H * 0.66, H)), gm);
      gp.position.y = H / 2; gp.userData.fldType = 'char' + idx; gp.userData.ownMat = true;
      group.add(gp);
      var slotGhost = { group: group, plane: gp, rec: null, empty: true };
      this.scene.add(group);
      return slotGhost;
    }
    var tex = this._track(ctex(cnv(4, 4))); /* заглушка до загрузки */
    var mat = this._track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    var plane = new THREE.Mesh(this._track(new THREE.PlaneGeometry(H * 0.8, H)), mat);
    plane.position.y = H / 2; plane.renderOrder = 4;
    plane.userData.fldType = 'char' + idx; plane.userData.ownMat = true;
    var omat = this._track(new THREE.MeshBasicMaterial({ map: tex, color: 0x14101F, transparent: true, depthWrite: false }));
    var outline = new THREE.Mesh(plane.geometry, omat);
    outline.scale.set(1.05, 1.05, 1); outline.position.set(0, H / 2, -0.045); outline.renderOrder = 3;
    outline.userData.ownMat = true;
    group.add(outline, plane);
    var slot = { group: group, plane: plane, outline: outline, rec: rec, empty: false, tex: tex };
    var img = new Image();
    if (/^https?:/.test(rec.art)) { try { img.crossOrigin = 'anonymous'; } catch (e) { } }
    img.onload = function () {
      if (self_disposed(slot)) return;
      var c = cnv(Math.max(2, img.naturalWidth), Math.max(2, img.naturalHeight));
      c.getContext('2d').drawImage(img, 0, 0);
      tex.image = c; tex.needsUpdate = true;
      var asp = img.naturalWidth / Math.max(1, img.naturalHeight);
      plane.geometry.dispose();
      plane.geometry = new THREE.PlaneGeometry(H * asp, H);
      outline.geometry = plane.geometry;
    };
    img.onerror = function () { };
    img.src = rec.art;
    function self_disposed(s) { return !s.group.parent; }
    this.scene.add(group);
    this.interactives = this.interactives.filter(function (o) { return !(o.userData && o.userData.fldType === 'char' + idx); });
    this.interactives.push(plane);
    return slot;
  };
  FieldScene.prototype.charJump = function (idx) {
    var slot = this.chars[idx]; if (!slot || slot.empty) return;
    var g = slot.group;
    gsap.killTweensOf(g.position);
    gsap.timeline()
      .to(g.position, { y: g.userData.baseY + 0.55, duration: 0.26, ease: 'power2.out' })
      .to(g.position, { y: g.userData.baseY, duration: 0.5, ease: 'bounce.out' });
    var s = { x: 1, y: 1 };
    gsap.timeline()
      .to(s, { y: 0.9, x: 1.08, duration: 0.12, onUpdate: function () { slot.plane.scale.y = s.y; } })
      .to(s, { y: 1, x: 1, duration: 0.35, ease: 'elastic.out(1,0.45)', onUpdate: function () { slot.plane.scale.y = s.y; slot.plane.scale.x = s.x; } });
  };
  FieldScene.prototype.charWorldPos = function (idx) {
    var slot = this.chars[idx]; if (!slot) return null;
    var v = new THREE.Vector3();
    slot.group.getWorldPosition(v); v.y += 3.1; return v;
  };
  FieldScene.prototype.project = function (v3) {
    var rect = this.container.getBoundingClientRect();
    var v = v3.clone().project(this.camera);
    return { x: (v.x * 0.5 + 0.5) * rect.width, y: (-v.y * 0.5 + 0.5) * rect.height, behind: v.z > 1 };
  };
  FieldScene.prototype.projectNamed = function (name) {
    var o = null;
    if (name === 'vending') o = this._vending;
    else if (name === 'graffiti') o = this._graffiti;
    else if (name === 'billboard') o = this._billboard;
    else if (name === 'anomaly') o = this._bubble;
    else if (name.indexOf('char') === 0) { var c = this.charWorldPos(Number(name.slice(4))); return c ? this.project(c) : null; }
    if (!o) return null;
    var v = new THREE.Vector3(); o.getWorldPosition(v);
    if (name === 'vending') v.y += 1.35; else if (name === 'anomaly') v.y += 3.4; else if (name === 'billboard') v.y += 1.2;
    return this.project(v);
  };
  /* ---------- камера и ввод ---------- */
  FieldScene.prototype._bindPointer = function () {
    var el = this.canvas;
    el.addEventListener('pointerdown', this._onPointerDown);
    el.addEventListener('pointermove', this._onPointerMove);
    el.addEventListener('pointerup', this._onPointerUp);
    el.addEventListener('pointercancel', this._onPointerUp);
    el.addEventListener('wheel', this._onWheel, { passive: false });
    this._ro = ('ResizeObserver' in window) ? new ResizeObserver(this._onResize) : null;
    if (this._ro) this._ro.observe(this.container);
    window.addEventListener('resize', this._onResize);
  };
  FieldScene.prototype._onPointerDown = function (e) {
    this._drag = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
    try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { }
  };
  FieldScene.prototype._onPointerMove = function (e) {
    var rect = this.container.getBoundingClientRect();
    this._mx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    this._my = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    if (this._drag) {
      var dx = e.clientX - this._drag.x, dy = e.clientY - this._drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) this._drag.moved = true;
      if (this._drag.moved) {
        this.yawT = Math.max(-0.21, Math.min(0.21, this.yawT - dx * 0.00045));
        this.pitchT = Math.max(-0.07, Math.min(0.07, this.pitchT - dy * 0.0003));
        this._drag.x = e.clientX; this._drag.y = e.clientY;
      }
      return;
    }
    /* hover-подсветка (троттлинг) */
    var now = performance.now();
    if (!this._hoverAt || now - this._hoverAt > 70) {
      this._hoverAt = now;
      var hit = this._raycast(e);
      this.canvas.classList.toggle('fld-hover', !!hit);
      if (this.cb.onHover) this.cb.onHover(hit ? hit.type : null, hit ? hit.point : null);
    }
  };
  FieldScene.prototype._onPointerUp = function (e) {
    if (!this._drag) return;
    var d = this._drag; this._drag = null;
    if (!d.moved && performance.now() - d.t < 600) {
      var hit = this._raycast(e);
      if (hit && this.cb.onInteract) this.cb.onInteract(hit.type, hit.point);
    }
  };
  FieldScene.prototype._onWheel = function (e) {
    e.preventDefault();
    var f = e.deltaY > 0 ? 1.09 : 0.92;
    this.distT = Math.max(9.5, Math.min(23, this.distT * f));
  };
  FieldScene.prototype._raycast = function (e) {
    var rect = this.container.getBoundingClientRect();
    var nd = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -(((e.clientY - rect.top) / rect.height) * 2 - 1));
    this._ray = this._ray || new THREE.Raycaster();
    this._ray.setFromCamera(nd, this.camera);
    var hits = this._ray.intersectObjects(this.interactives, false);
    if (!hits.length) return null;
    var o = hits[0].object, type = o.userData.fldType;
    if (!type && o.parent) type = (o.parent.userData || {}).fldType;
    return type ? { type: type, point: hits[0].point } : null;
  };
  FieldScene.prototype._resize = function () {
    if (!this.renderer || this.disposed) return;
    var w = this.container.clientWidth || innerWidth, h = this.container.clientHeight || innerHeight;
    this.camera.aspect = w / h;
    this.camera.fov = this.camera.aspect < 0.85 ? 66 : 55;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    var baseDist = this.camera.aspect < 0.85 ? 20.5 : 15.5;
    if (!this._distInit) { this.dist = this.distT = baseDist; this._distInit = true; }
    else {
      var ratio = (this.camera.aspect < 0.85 ? 20.5 : 15.5) / 15.5;
      this.distT = Math.max(9.5, Math.min(23, 15.5 * ratio * (this.distT / 15.5)));
    }
  };
  FieldScene.prototype._onResize = function () { this._resize(); };
  /* ---------- качество ---------- */
  FieldScene.prototype.applyQuality = function (level) {
    this.qLevel = Math.max(0, Math.min(2, level|0));
    if (!this.renderer) return;
    var dpr = Math.min(devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(this.qLevel === 0 ? dpr : (this.qLevel === 1 ? Math.min(dpr, 1.5) : 1));
    if (this._rain) this._rain.visible = this.rain && this.qLevel < 2 && !this.reduced;
    if (this._reflections) this._reflections.forEach(function (r) { r.mat.opacity = this.qLevel >= 2 ? 0 : (this.rain ? 0.34 : 0.20); }, this);
    if (this._points) this._points.visible = this.qLevel < 2;
    this._resize();
  };
  FieldScene.prototype.setQualityMode = function (mode) {
    this.qualityMode = mode;
    if (mode === 'high') this.applyQuality(0);
    else if (mode === 'low') this.applyQuality(2);
    else this.applyQuality(0);
  };
  /* ---------- глитч ---------- */
  FieldScene.prototype.triggerGlitch = function (soft) {
    if (this.reduced || this.disposed) return;
    this._glitchT = soft ? 0.9 : 0.42;
    this._glitchSoft = !!soft;
    if (this.cb.onGlitch) this.cb.onGlitch(!soft);
    try { window.fieldAudio && window.fieldAudio.glitch(); } catch (e) { }
  };
  FieldScene.prototype.anomalyBoost = function () {
    var self = this;
    this._boostVal = this._boostVal || { v: 0 };
    gsap.killTweensOf(this._boostVal);
    gsap.timeline()
      .to(this._boostVal, { v: 1, duration: 0.35, ease: 'power2.out' })
      .to(this._boostVal, { v: 0, duration: 1.6, ease: 'power2.inOut' });
    var p = this._bubble ? this._bubble.position : null;
    if (p) this.burst(p.x, p.y, p.z, 0x8A5CFF, 70, 9, 1.1, 1.4);
    this.triggerGlitch(false);
  };
  /* ---------- вход ---------- */
  FieldScene.prototype._entryAnim = function () {
    var self = this;
    this._ignitionUntil = performance.now() + (this.reduced ? 50 : 2400);
    this.signs.forEach(function (s) { s.mat.color.setRGB(0, 0, 0); });
    this._entryDist = { d: this.distT + 9 };
    var baseDist = this.distT;
    this.dist = baseDist + 9; this.distT = baseDist;
    gsap.to(this, { dist: baseDist, duration: this.reduced ? 0.01 : 1.5, ease: 'power2.out' });
    this.signs.forEach(function (s, i) {
      var target = (self._neonCur || 1) * s.base;
      gsap.to(s.mat.color, { r: target, g: target, b: target, duration: 0.35, delay: this.reduced ? 0 : 0.35 + i * 0.13, ease: 'power1.out' });
    }, this);
    this.chars.forEach(function (slot, i) {
      if (!slot || slot.empty) return;
      slot._gs = 0.01; slot.group.scale.setScalar(0.01);
      var sc = { v: 0.01 };
      gsap.to(sc, { v: 1, duration: 0.7, delay: this.reduced ? 0 : 1.0 + i * 0.18, ease: 'back.out(1.8)', onUpdate: function () { slot._gs = Math.max(0.01, sc.v); } });
    }, this);
    if (this._billboardCycle && !this.reduced) { /* цикл задаёт страница */ }
  };
  /* ---------- главный цикл ---------- */
  FieldScene.prototype._startLoop = function () {
    var self = this, last = performance.now();
    var step = function (now) {
      if (self.disposed) return;
      self._raf = requestAnimationFrame(step);
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var t = now / 1000;
      /* fps и auto-quality */
      if (dt > 0) {
        self._fpsEma = self._fpsEma * 0.92 + (1 / Math.max(dt, 0.001)) * 0.08;
        if (now > self._fpsCheckAt) {
          self._fpsCheckAt = now + 2000;
          if (self.qualityMode === 'auto') {
            if (self._fpsEma < 45) { self._downStreak++; self._upStreak = 0; if (self._downStreak >= 2 && self.qLevel < 2) { self.applyQuality(self.qLevel + 1); self._downStreak = 0; } }
            else if (self._fpsEma > 57) { self._upStreak++; self._downStreak = 0; if (self._upStreak >= 4 && self.qLevel > 0) { self.applyQuality(self.qLevel - 1); self._upStreak = 0; } }
            else { self._downStreak = 0; self._upStreak = 0; }
          }
        }
      }
      self._tick(dt, t, now);
      self.renderer.render(self.scene, self.camera);
      if (self.cb.onFrame) { try { self.cb.onFrame(dt, t); } catch (e) { } }
    };
    this._raf = requestAnimationFrame(step);
  };
  FieldScene.prototype._tick = function (dt, t, now) {
    var self = this;
    /* камера */
    var idleYaw = this.reduced ? 0 : Math.sin(t * 0.22) * 0.035;
    var parYaw = this.reduced ? 0 : this._mx * 0.052;
    var parPitch = this.reduced ? 0 : -this._my * 0.035;
    this.yaw += (this.yawT + idleYaw + parYaw - this.yaw) * Math.min(1, dt * 6);
    this.pitch += (this.pitchT + parPitch - this.pitch) * Math.min(1, dt * 6);
    this.dist += (this.distT - this.dist) * Math.min(1, dt * 5);
    var jit = this._glitchT > 0 && !this._glitchSoft ? (Math.random() - 0.5) * 0.004 : 0;
    var cx = this._target.x + Math.sin(this.yaw + jit) * Math.cos(this.pitch) * this.dist;
    var cz = this._target.z + Math.cos(this.yaw + jit) * Math.cos(this.pitch) * this.dist;
    var cy = this._target.y + Math.sin(this.pitch) * this.dist + 1.6;
    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(this._target.x, this._target.y + 0.4, this._target.z);
    /* небо и облака */
    this._clouds.forEach(function (cl, i) {
      cl.position.x += dt * (0.35 + (i % 3) * 0.12);
      if (cl.position.x > 95) cl.position.x = -95;
    });
    /* вывески: мерцание и глитч-вывеска */
    this.signs.forEach(function (s) {
      if (performance.now() < (self._ignitionUntil || 0)) return;
      var m = (self._neonCur || 1) * s.base;
      if (s.glitchy) {
        var n = Math.sin(t * 31 + s.seed) * Math.sin(t * 7.3 + s.seed * 2);
        var drop = (Math.sin(t * 2.7 + s.seed) > 0.93) ? 0.15 : 1;
        var v = m * drop * (0.82 + 0.18 * Math.max(0, n));
      } else {
        var v = m * (0.96 + 0.04 * Math.sin(t * 2.2 + s.seed));
      }
      s.mat.color.setRGB(v, v, v);
    });
    /* отражения: лёгкая рябь офсетом */
    if (this._reflections && this.qLevel < 2) this._reflections.forEach(function (r) {
      r.tex.offset.x = Math.sin(t * 1.3 + r.seed) * 0.012;
      r.tex.offset.y = Math.cos(t * 1.7 + r.seed) * 0.008;
    });
    /* пар из люка */
    if (this._steam && !this.rain && !this.reduced && this.qLevel < 2) this._steam.forEach(function (st) {
      var u = ((t * 0.22 + st.userData.ph) % 1);
      st.position.y = 0.4 + u * 2.1;
      st.material.opacity = 0.30 * (1 - u);
      var sc = 1 + u * 2.4; st.scale.set(sc, sc * 0.8, 1);
    });
    /* проезжающая машина */
    if (this._trafficCar) {
      var tc = this._trafficCar;
      tc.position.z += dt * 7.5;
      if (tc.position.z > 10) tc.position.z = -44;
    }
    /* птицы */
    if (this._birds && !this.reduced) this._birds.forEach(function (b) {
      b.position.x += dt * 2.2;
      if (b.position.x > 48) b.position.x = -48;
      var flap = Math.sin(t * 9 + b.userData.ph) * 0.55;
      b.userData.wl.rotation.z = flap; b.userData.wr.rotation.z = -flap;
    });
    /* аномалия */
    var boost = this._boostVal ? this._boostVal.v : 0;
    this._bubbleU.uTime.value = t;
    this._bubbleU.uIntensity.value = 1 + boost * 1.5;
    this._bendT.value = t;
    this._bendU.value = 0.55 + boost * 1.1;
    if (this._glitchT > 0) {
      this._glitchT -= dt;
      var gl = this._glitchSoft ? 0.35 : 1;
      this._bubbleU.uGlitch.value = gl * Math.random();
      if (!this._glitchSoft) this._bendU.value += (Math.random() - 0.5) * 0.5;
      if (this._glitchT <= 0) { this._bubbleU.uGlitch.value = 0; if (this.cb.onGlitch) this.cb.onGlitch(false); }
    } else if (!this.reduced && t > this._nextGlitch) {
      this._nextGlitch = t + 8 + Math.random() * 7;
      this.triggerGlitch(Math.random() < 0.3);
    }
    this._anomFloaters.forEach(function (f) {
      f.o.position.y = f.y0 + Math.sin(t * 0.7 + f.ph) * 0.22;
      f.o.rotation.y += dt * f.rs * (1 + boost * 2);
      f.o.rotation.x += dt * f.rs * 0.4;
    });
    this._papers.forEach(function (pp) {
      var u = pp.userData, a = t * 0.35 * u.r + u.ph;
      pp.position.set(u.cx + Math.cos(a) * 1.5, u.cy + Math.sin(t * 0.9 + u.ph) * 0.5, u.cz + Math.sin(a) * 1.5);
      pp.rotation.set(t * 1.3 + u.ph, a, t * 0.7);
    });
    if (this._dust) { this._dust.rotation.y = t * 0.02 * (1 + boost * 3); this._dust.position.y = Math.sin(t * 0.4) * 0.15; }
    /* персонажи: billboard-yaw, дыхание, покачивание */
    var breathe = this.reduced ? 0.3 : 1;
    this.chars.forEach(function (slot, i) {
      if (!slot || !slot.group) return;
      var g = slot.group;
      g.rotation.y = Math.atan2(self.camera.position.x - g.position.x, self.camera.position.z - g.position.z);
      if (!slot.empty) {
        var ph = g.userData.phase;
        var sy = 1 + Math.sin(t * 1.55 + ph) * 0.018 * breathe;
        var gs = slot._gs == null ? 1 : slot._gs;
        g.scale.set(gs, sy * gs, gs);
        g.rotation.z = Math.sin(t * 0.8 + ph) * 0.012 * breathe;
      }
    });
    /* частицы */
    this._updateParticles(dt);
    /* дождь */
    if (this.rain && this._rain && this._rain.visible) {
      var pos = this._rainPos;
      var lim = this.qLevel >= 1 ? this._rainN : this._rainN;
      for (var ri = 0; ri < lim; ri++) {
        pos[ri * 3 + 1] -= dt * 17;
        pos[ri * 3] -= dt * 1.6;
        if (pos[ri * 3 + 1] < 0) { pos[ri * 3 + 1] = 20 + Math.random() * 3; pos[ri * 3] = -18 + Math.random() * 36; pos[ri * 3 + 2] = -30 + Math.random() * 40; }
      }
      this._rainGeo.attributes.position.needsUpdate = true;
      this._rainGeo.setDrawRange(0, this.qLevel >= 1 ? 300 : this._rainN);
    }
    if (this.rain && this._ripples) this._ripples.forEach(function (ring) {
      ring.userData.ph += dt * 0.55;
      if (ring.userData.ph > 1) { ring.userData.ph = 0; var pd = ring.userData.pd; ring.position.x = pd[0] + (Math.random() - 0.5) * pd[2] * 0.9; ring.position.z = pd[1] + (Math.random() - 0.5) * pd[3] * 0.9; }
      var u2 = ring.userData.ph;
      var sc = 0.4 + u2 * 1.5; ring.scale.set(sc, sc, 1);
      ring.material.opacity = 0.5 * (1 - u2);
    });
  };
  /* ---------- билборд ---------- */
  FieldScene.prototype.setBillboard = function (lines) {
    if (!this._bbCanvas) return;
    var x = this._bbCanvas.getContext('2d');
    var keep = x.getTransform();
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, 1024, 320);
    x.fillStyle = 'rgba(10,14,34,0.92)'; x.fillRect(0, 0, 1024, 320);
    x.strokeStyle = '#00E5FF'; x.lineWidth = 6; x.strokeRect(10, 10, 1004, 300);
    x.textAlign = 'center';
    x.shadowColor = '#00E5FF'; x.shadowBlur = 26; x.fillStyle = '#BFF4FF';
    x.font = '900 84px system-ui'; x.fillText(lines[0] || '', 512, 140);
    x.shadowBlur = 12; x.fillStyle = '#FFC7E8'; x.font = '700 46px system-ui';
    x.fillText(lines[1] || '', 512, 228);
    x.setTransform(keep);
    if (this._bbTex) this._bbTex.needsUpdate = true;
  };
  FieldScene.prototype.fps = function () { return Math.round(this._fpsEma || 0); };
  /* ---------- dispose ---------- */
  FieldScene.prototype.dispose = function () {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this._raf);
    this._timers.forEach(function (t) { clearTimeout(t); }); this._timers = [];
    try { if (this._presetTween) this._presetTween.kill(); } catch (e) { }
    try { gsap.killTweensOf(this); if (this._boostVal) gsap.killTweensOf(this._boostVal); } catch (e) { }
    if (this.scene) this.scene.traverse(function (o) { try { gsap.killTweensOf(o); if (o.material && o.material.color) gsap.killTweensOf(o.material.color); if (o.scale) gsap.killTweensOf(o.scale); } catch (e) { } });
    if (this._ro) { try { this._ro.disconnect(); } catch (e) { } }
    window.removeEventListener('resize', this._onResize);
    if (this.canvas) {
      this.canvas.removeEventListener('pointerdown', this._onPointerDown);
      this.canvas.removeEventListener('pointermove', this._onPointerMove);
      this.canvas.removeEventListener('pointerup', this._onPointerUp);
      this.canvas.removeEventListener('pointercancel', this._onPointerUp);
      this.canvas.removeEventListener('wheel', this._onWheel);
    }
    if (this._composer) { /* composer не используем на поле (bloom даёт эмулированная яркость) — защита на будущее */ }
    if (this.scene) {
      this.scene.traverse(function (o) {
        if (o.geometry) { try { o.geometry.dispose(); } catch (e) { } }
      });
    }
    this._disposables.forEach(function (d) { try { d.dispose && d.dispose(); } catch (e) { } });
    this._disposables = [];
    if (this.renderer) {
      try { this.renderer.dispose(); } catch (e) { }
      try { this.renderer.forceContextLoss(); } catch (e) { }
      if (this.renderer.domElement.parentElement) this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
      this.renderer = null;
    }
    this.chars = []; this.interactives = []; this.signs = [];
  };
  window.FieldScene = FieldScene;
  window.FLD_PRESETS = PRESETS;
})();
