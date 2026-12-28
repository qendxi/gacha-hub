/* GACHA-HUB-FILE: процедурный звук кинематографичных круток (Web Audio API).
   Синтез без файлов: свисты кометы, импакты, арпеджио редкости, кассетные клики,
   глитч и «золотой» стинг. Громкость и мут берутся из настроек сайта (G.sound/G.volume),
   топ-сигнал уважает G.sig5. При желании URL-оверрайды: GachaAudio.URLS = {whoosh:'...'}.
   Все источники трекаются и останавливаются в stopAll() — утечек нод нет. */
(function () {
  'use strict';
  var AC = window.AudioContext || window.webkitAudioContext;
  function AudioEngine() {
    this.ctx = null; this.master = null; this.bus = null; this.live = new Set(); this._nb = null;
    this.URLS = {};
  }
  AudioEngine.prototype._settingsVol = function () {
    try {
      if (typeof G !== 'undefined' && G) {
        if (!G.sound) return 0;
        var v = (G.volume == null ? 0.5 : G.volume);
        return Math.max(0, Math.min(1, v));
      }
    } catch (e) { }
    return 0.5;
  };
  AudioEngine.prototype.ensure = function () {
    if (!AC) return null;
    if (!this.ctx) {
      var Ctx = AC;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.connect(this.ctx.destination);
      this.bus = this.ctx.createGain();
      this.bus.connect(this.master);
    }
    if (this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) { } }
    this.applySettings();
    return this.ctx;
  };
  AudioEngine.prototype.applySettings = function () {
    if (!this.master || !this.ctx) return;
    this.master.gain.setTargetAtTime(this._settingsVol() * 0.9, this.ctx.currentTime, 0.03);
  };
  AudioEngine.prototype.begin = function () { /* новый сеанс: свежий gain-узел на крутку */ this.ensure(); if (!this.ctx) return false; this.stopAll(true); this.bus = this.ctx.createGain(); this.bus.connect(this.master); this.applySettings(); return true; };
  AudioEngine.prototype.end = function () { this.stopAll(); };
  AudioEngine.prototype._noiseBuf = function () {
    if (this._nb) return this._nb;
    var len = Math.floor(this.ctx.sampleRate * 1.5), b = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this._nb = b; return b;
  };
  AudioEngine.prototype._track = function (src) {
    var self = this; this.live.add(src);
    src.onended = function () { self.live.delete(src); };
    return src;
  };
  AudioEngine.prototype._file = function (key) {
    var url = this.URLS && this.URLS[key]; if (!url) return false;
    try { var a = new Audio(url); a.volume = Math.max(0, Math.min(1, this._settingsVol())); a.play().catch(function () { }); return true; } catch (e) { return false; }
  };
  AudioEngine.prototype.stopAll = function (keepBus) {
    var self = this;
    this.live.forEach(function (s) { try { s.stop(); } catch (e) { } try { s.disconnect(); } catch (e) { } });
    this.live.clear();
    if (this.bus && !keepBus) { try { this.bus.disconnect(); } catch (e) { } this.bus = null; }
    else if (this.bus && keepBus) { try { this.bus.disconnect(); } catch (e) { } this.bus = null; }
    if (!keepBus && this.master) { /* master живёт между крутками (синглтон), просто опускаем шину */ }
  };
  function now(c) { return c.currentTime; }
  AudioEngine.prototype._tone = function (o) {
    if (!this.ensure() || !this.bus) return;
    var c = this.ctx, t0 = now(c) + (o.delay || 0);
    var osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f0, t0);
    if (o.f1 != null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f1), t0 + o.dur);
    var peak = o.peak == null ? 0.2 : o.peak;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + (o.a || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
    osc.connect(g); g.connect(o.dest || this.bus);
    osc.start(t0); osc.stop(t0 + o.dur + 0.05);
    this._track(osc);
    return osc;
  };
  AudioEngine.prototype._noise = function (o) {
    if (!this.ensure() || !this.bus) return;
    var c = this.ctx, t0 = now(c) + (o.delay || 0);
    var src = c.createBufferSource(); src.buffer = this._noiseBuf(); src.loop = true;
    var f = c.createBiquadFilter(); f.type = o.ftype || 'bandpass'; f.Q.value = o.q || 1;
    f.frequency.setValueAtTime(o.f0 || 800, t0);
    if (o.f1 != null) f.frequency.exponentialRampToValueAtTime(Math.max(30, o.f1), t0 + o.dur);
    var g = c.createGain(), peak = o.peak == null ? 0.2 : o.peak;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + (o.a || 0.05));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
    src.connect(f); f.connect(g); g.connect(this.bus);
    src.start(t0); src.stop(t0 + o.dur + 0.05);
    this._track(src);
    return src;
  };
  /* ------- кинематографичные эффекты ------- */
  AudioEngine.prototype.whoosh = function (dur) { if (this._file('whoosh')) return; dur = dur || 0.85; this._noise({ f0: 380, f1: 2600, dur: dur, peak: 0.32, q: 1.6, a: dur * 0.45 }); this._noise({ f0: 2400, f1: 500, dur: dur * 0.8, peak: 0.12, q: 2, delay: 0.05 }); };
  AudioEngine.prototype.charge = function (dur) { dur = dur || 1.1; this._tone({ type: 'triangle', f0: 196, f1: 880, dur: dur, peak: 0.16, a: dur * 0.6 }); this._tone({ type: 'sine', f0: 392, f1: 1760, dur: dur, peak: 0.08, a: dur * 0.7 }); };
  AudioEngine.prototype.cometPing = function (rar) {
    var base = rar === 'top' ? [1318, 1568, 2093, 2637] : rar === 'mid' ? [1046, 1318, 1568] : [880, 1108];
    var self = this; base.forEach(function (f, i) { self._tone({ type: 'sine', f0: f, dur: 0.5, peak: 0.12, delay: i * 0.07 }); });
  };
  AudioEngine.prototype.impact = function (big) {
    this._tone({ type: 'sine', f0: big ? 150 : 110, f1: 32, dur: big ? 0.7 : 0.45, peak: big ? 0.55 : 0.38, a: 0.008 });
    this._noise({ ftype: 'lowpass', f0: 3200, f1: 180, dur: big ? 0.5 : 0.3, peak: big ? 0.4 : 0.26, a: 0.006 });
    if (big) this._tone({ type: 'triangle', f0: 523, f1: 78, dur: 0.5, peak: 0.2, a: 0.01 });
  };
  AudioEngine.prototype.sparkle = function () { var self = this; [1975, 2349, 2637, 3136, 3951].forEach(function (f, i) { self._tone({ type: 'sine', f0: f, dur: 0.7, peak: 0.07, delay: i * 0.055 }); }); };
  AudioEngine.prototype.stingTop = function () {
    var off = false; try { off = (typeof G !== 'undefined' && G && G.sig5 === false); } catch (e) { }
    if (off) { this.sparkle(); return; }
    if (this._file('stingTop')) return;
    var self = this, notes = [523, 659, 784, 1046, 1318];
    notes.forEach(function (f, i) {
      self._tone({ type: 'sawtooth', f0: f, dur: 0.85, peak: 0.10, delay: i * 0.09, a: 0.02 });
      self._tone({ type: 'triangle', f0: f * 2, dur: 0.6, peak: 0.06, delay: i * 0.09 });
    });
    this._noise({ f0: 3000, f1: 7000, dur: 1.1, peak: 0.10, q: 0.7, a: 0.25 }); /* шиммер */
    this._tone({ type: 'sine', f0: 130, f1: 65, dur: 1.0, peak: 0.22, a: 0.01 });
  };
  AudioEngine.prototype.stingMid = function () { var self = this; [659, 830, 988, 1318].forEach(function (f, i) { self._tone({ type: 'triangle', f0: f, dur: 0.55, peak: 0.13, delay: i * 0.07 }); }); };
  AudioEngine.prototype.blipLow = function () { if (this._custom('low')) return; this._tone({ type: 'triangle', f0: 440, f1: 330, dur: 0.22, peak: 0.10 }); };
  AudioEngine.prototype.revealPop = function (rar) {
    if (rar === 'top') this.stingTop(); else if (rar === 'mid') this.stingMid(); else this.blipLow();
    this._noise({ ftype: 'highpass', f0: 2000, dur: 0.25, peak: 0.10, a: 0.01 });
  };
  AudioEngine.prototype.tapeClick = function () { this._tone({ type: 'square', f0: 1800, f1: 900, dur: 0.06, peak: 0.10 }); this._noise({ ftype: 'highpass', f0: 3000, dur: 0.08, peak: 0.08, a: 0.004 }); };
  AudioEngine.prototype.tvBeep = function (step) { var f = [520, 780, 1180][Math.min(2, step || 0)]; this._tone({ type: 'square', f0: f, dur: 0.11, peak: 0.07 }); };
  AudioEngine.prototype.tvOn = function () { this._noise({ ftype: 'bandpass', f0: 900, f1: 2400, dur: 0.22, peak: 0.10, q: 3 }); this._tone({ type: 'sine', f0: 1200, dur: 0.18, peak: 0.05, a: 0.02 }); };
  AudioEngine.prototype.glitchBurst = function (dur) {
    dur = dur || 0.4; var self = this;
    for (var i = 0; i < 5; i++) {
      (function (k) { self._noise({ ftype: 'bandpass', f0: 300 + Math.random() * 4000, dur: 0.05 + Math.random() * 0.06, peak: 0.16, q: 4, delay: k * dur / 5 }); })(i);
    }
    this._tone({ type: 'square', f0: 220, f1: 55, dur: dur, peak: 0.10, a: 0.01 });
  };
  AudioEngine.prototype.dangerDown = function () { this._tone({ type: 'sawtooth', f0: 320, f1: 80, dur: 0.55, peak: 0.16, a: 0.03 }); this._noise({ ftype: 'lowpass', f0: 900, dur: 0.5, peak: 0.12, a: 0.03 }); };
  AudioEngine.prototype.goldShine = function () { var self = this; [1046, 1318, 1568, 2093, 2637, 3136].forEach(function (f, i) { self._tone({ type: 'sine', f0: f, dur: 0.9, peak: 0.09, delay: i * 0.06 }); }); this._noise({ f0: 2000, f1: 8000, dur: 0.9, peak: 0.08, q: 0.8, a: 0.2 }); };
  AudioEngine.prototype.skipBlip = function () { this._tone({ type: 'sine', f0: 900, f1: 1400, dur: 0.1, peak: 0.08 }); };
  AudioEngine.prototype.ntePortal = function (dur) { dur = dur || 1.1; this._noise({ ftype: 'bandpass', f0: 220, f1: 1900, dur: dur, peak: 0.26, q: 2.2, a: 0.12 }); this._tone({ type: 'sine', f0: 98, f1: 392, dur: dur, peak: 0.13, a: 0.25 }); this._tone({ type: 'triangle', f0: 587, f1: 1175, dur: dur * 0.8, peak: 0.07, delay: 0.08 }); };
  AudioEngine.prototype.nteGlitch = function () { var self = this; [0, 0.07, 0.16].forEach(function (d, i) { self._tone({ type: 'square', f0: 1400 - i * 320, f1: 300, dur: 0.07, peak: 0.09, delay: d }); self._noise({ ftype: 'highpass', f0: 2600, dur: 0.05, peak: 0.07, delay: d }); }); };
  AudioEngine.prototype.nteSteps = function (n) { for (var i = 0; i < (n || 6); i++) this._tone({ type: 'triangle', f0: 520 + i * 70, dur: 0.08, peak: 0.06, delay: i * 0.11 }); };
  window.GachaAudio = new AudioEngine();
  window.GachaAudioEngine = AudioEngine;
})();
