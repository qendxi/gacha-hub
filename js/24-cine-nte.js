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
      x.fillStyle = '#2e2450'; x.fillRect(0, 0, w, h);
      var seed = 31;
      function rnd() { seed = (seed * 48271) % 2147483647; return seed / 2147483647; }
      /* крупные пятна износа асфальта */
      for (var p = 0; p < 26; p++) {
        x.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.045)' : 'rgba(0,0,0,.16)';
        x.beginPath();
        x.ellipse(rnd() * w, rnd() * h, 30 + rnd() * 90, 16 + rnd() * 44, rnd() * 3, 0, Math.PI * 2);
        x.fill();
      }
      /* зерно */
      for (var i = 0; i < 4200; i++) {
        x.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.28)';
        x.fillRect(rnd() * w, rnd() * h, 2, 2);
      }
      /* трещины */
      x.strokeStyle = 'rgba(0,0,0,.4)'; x.lineWidth = 1.4;
      for (var c = 0; c < 26; c++) {
        var cx = rnd() * w, cy = rnd() * h;
        x.beginPath(); x.moveTo(cx, cy);
        for (var s2 = 0; s2 < 6; s2++) { cx += (rnd() - 0.5) * 46; cy += (rnd() - 0.5) * 46; x.lineTo(cx, cy); }
        x.stroke();
      }
      /* швы плит */
      x.strokeStyle = 'rgba(0,0,0,.22)'; x.lineWidth = 3;
      for (var gy = 0; gy <= h; gy += 128) { x.beginPath(); x.moveTo(0, gy); x.lineTo(w, gy); x.stroke(); }
      for (var gx = 0; gx <= w; gx += 128) { x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, h); x.stroke(); }
      x.strokeStyle = 'rgba(255,255,255,.05)'; x.lineWidth = 1;
      for (var gy2 = 3; gy2 <= h; gy2 += 128) { x.beginPath(); x.moveTo(0, gy2); x.lineTo(w, gy2); x.stroke(); }
      /* люк */
      var mx = 90 + rnd() * 300, my = 90 + rnd() * 300;
      x.strokeStyle = 'rgba(10,8,22,.85)'; x.lineWidth = 5;
      x.beginPath(); x.arc(mx, my, 26, 0, Math.PI * 2); x.stroke();
      x.lineWidth = 2; x.beginPath(); x.arc(mx, my, 17, 0, Math.PI * 2); x.stroke();
      /* разметка: стершаяся жёлтая пунктирная полоса */
      for (var y = 8; y < h; y += 56) {
        x.fillStyle = 'rgba(255,231,74,' + (0.35 + rnd() * 0.4).toFixed(2) + ')';
        x.fillRect(w / 2 - 4, y, 8, 30);
      }
      /* неоновые лужи с вертикальными потёками */
      var cols = ['0,229,255', '255,61,166', '138,92,255'];
      for (var p2 = 0; p2 < 10; p2++) {
        var px2 = rnd() * w, py2 = rnd() * h, col = cols[p2 % 3];
        x.fillStyle = 'rgba(' + col + ',.10)';
        x.beginPath();
        x.ellipse(px2, py2, 12 + rnd() * 30, 5 + rnd() * 9, 0, 0, Math.PI * 2);
        x.fill();
        var g2 = x.createLinearGradient(px2, py2, px2, py2 + 46);
        g2.addColorStop(0, 'rgba(' + col + ',.15)'); g2.addColorStop(1, 'rgba(' + col + ',0)');
        x.fillStyle = g2;
        x.fillRect(px2 - 3, py2 - 3, 6, 34);
      }
    });
  }
  function facadeTex(base, seedBase) {
    return cnv(256, 256, function (x, w, h) {
      var seed = seedBase;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      x.fillStyle = base; x.fillRect(0, 0, w, h);
      /* потёки и грязь внизу, тёмный карниз сверху */
      var gr = x.createLinearGradient(0, h * 0.55, 0, h);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.5)');
      x.fillStyle = gr; x.fillRect(0, h * 0.55, w, h * 0.45);
      x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, 0, w, 12);
      for (var ry = 0; ry < 9; ry++) for (var rx = 0; rx < 7; rx++) {
        var wx = 14 + rx * 34, wy = 20 + ry * 22;
        var lit = rnd();
        /* рама */
        x.fillStyle = '#0a0a18'; x.fillRect(wx - 1, wy - 1, 22, 15);
        if (lit > 0.58) {
          var t2 = rnd();
          x.fillStyle = t2 > 0.8 ? '#9beaff' : (t2 > 0.68 ? '#ffb7e6' : '#ffd39a');
          x.globalAlpha = 0.5 + rnd() * 0.5;
          x.fillRect(wx, wy, 20, 13);
          x.globalAlpha = 1;
          if (rnd() > 0.55) { /* жалюзи */
            x.fillStyle = 'rgba(10,10,24,.55)';
            for (var bl = 1; bl < 4; bl++) x.fillRect(wx, wy + bl * 3, 20, 1.4);
          }
        } else {
          x.fillStyle = 'rgba(8,10,22,.95)'; x.fillRect(wx, wy, 20, 13);
          x.fillStyle = 'rgba(160,190,255,.10)'; x.fillRect(wx, wy, 20, 4);
        }
      }
      /* витрина первого этажа */
      var shopY = h - 46;
      x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(10, shopY - 6, w - 20, 5);
      for (var sx = 0; sx < 3; sx++) {
        var sw2 = 62 + rnd() * 18, sx0 = 12 + sx * 80;
        var warm = rnd() > 0.4;
        x.fillStyle = warm ? 'rgba(255,205,130,.85)' : 'rgba(140,220,255,.8)';
        x.fillRect(sx0, shopY, sw2, 38);
        x.fillStyle = 'rgba(8,8,20,.9)';
        for (var mull = 1; mull < 3; mull++) x.fillRect(sx0 + mull * (sw2 / 3) - 1, shopY, 2, 38);
        x.fillRect(sx0, shopY + 30, sw2, 2);
        x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(sx0 + 4, shopY + 3, sw2 * 0.4, 6);
      }
      x.fillStyle = 'rgba(6,6,16,.92)'; x.fillRect(w - 34, shopY, 20, 44);
      x.fillStyle = '#ffd39a'; x.fillRect(w - 28, shopY + 20, 3, 5);
    });
  }
  function woodTex() {
    return cnv(256, 256, function (x, w, h) {
      x.fillStyle = '#5a3d22'; x.fillRect(0, 0, w, h);
      var seed = 77;
      function rnd() { seed = (seed * 48271) % 2147483647; return seed / 2147483647; }
      for (var p = 0; p < 4; p++) {
        x.fillStyle = 'rgba(' + (30 + rnd() * 40 | 0) + ',' + (16 + rnd() * 22 | 0) + ',6,.35)';
        x.fillRect(0, p * 64, w, 64);
        x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(0, p * 64, w, 3);
        for (var g = 0; g < 9; g++) {
          x.strokeStyle = 'rgba(30,16,4,.4)'; x.lineWidth = 1;
          x.beginPath();
          var gy2 = p * 64 + 8 + rnd() * 48;
          x.moveTo(0, gy2); x.bezierCurveTo(w * 0.3, gy2 + (rnd() - 0.5) * 8, w * 0.7, gy2 + (rnd() - 0.5) * 8, w, gy2);
          x.stroke();
        }
        x.fillStyle = 'rgba(210,190,160,.8)';
        x.beginPath(); x.arc(10, p * 64 + 10, 2.4, 0, 7); x.arc(w - 10, p * 64 + 10, 2.4, 0, 7);
        x.arc(10, p * 64 + 54, 2.4, 0, 7); x.arc(w - 10, p * 64 + 54, 2.4, 0, 7); x.fill();
      }
      x.strokeStyle = 'rgba(24,12,2,.75)'; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14);
      x.lineWidth = 10; x.beginPath(); x.moveTo(10, h - 10); x.lineTo(w - 10, 10); x.stroke();
    });
  }
  function awningTex(c1, c2) {
    return cnv(256, 64, function (x, w, h) {
      for (var i = 0; i < 8; i++) { x.fillStyle = i % 2 ? c1 : c2; x.fillRect(i * 32, 0, 32, h); }
      var g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(0,0,0,.3)');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
    });
  }
  function posterTex(text, color) {
    return cnv(256, 340, function (x, w, h) {
      x.fillStyle = '#151020'; x.fillRect(0, 0, w, h);
      x.strokeStyle = color; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20);
      x.font = '900 44px system-ui, sans-serif'; x.textAlign = 'center';
      x.shadowColor = color; x.shadowBlur = 18; x.fillStyle = color;
      x.fillText(text, w / 2, 110);
      x.shadowBlur = 0; x.font = '700 17px system-ui, sans-serif'; x.fillStyle = 'rgba(255,255,255,.75)';
      x.fillText('SCARBOROUGH FAIR', w / 2, 160);
      x.fillText('HETERREAU', w / 2, 190);
      x.fillStyle = color; x.beginPath();
      x.arc(w / 2, 256, 30, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#151020'; x.font = '900 34px system-ui, sans-serif';
      x.fillText('✦', w / 2, 268);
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
    scene.add(new THREE.AmbientLight(0xa890d8, 1.0));

    /* небо */
    var sky = new THREE.Mesh(new THREE.PlaneGeometry(170, 62),
      new THREE.MeshBasicMaterial({ map: skyTex(), fog: false }));
    sky.position.set(0, 10, -58);
    scene.add(sky);

    /* улица */
    var gTex = groundTex();
    gTex.wrapS = gTex.wrapT = THREE.RepeatWrapping; gTex.repeat.set(7, 5);
    var ground = new THREE.Mesh(new THREE.PlaneGeometry(150, 95),
      new THREE.MeshLambertMaterial({ map: gTex, color: 0xfff4e2 }));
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
          new THREE.MeshBasicMaterial({ map: tex, color: 0xbfb4ea }));
        b.position.set(side * (7.5 + rnd() * 2.5), -2.4 + h2 / 2, z - d2 / 2);
        scene.add(b);
        if (bIdx % 3 === 0) {
          var sg = signs[(bIdx / 3 | 0) % signs.length];
          var sign = new THREE.Mesh(new THREE.PlaneGeometry(w2 * 0.95, w2 * 0.95 * 0.32),
            new THREE.MeshBasicMaterial({ map: signTex(sg[0], sg[1], sg[0].length > 6 ? 44 : 60), transparent: true, depthWrite: false }));
          (eng._nteSigns = eng._nteSigns || []).push(sign.material);
          sign.position.set(b.position.x - side * (w2 / 2 + 0.06), b.position.y + h2 * 0.04, b.position.z);
          sign.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
          scene.add(sign);
          var signF = new THREE.Mesh(new THREE.PlaneGeometry(w2 * 0.8, w2 * 0.8 * 0.32),
            new THREE.MeshBasicMaterial({ map: signTex(sg[0], sg[1], sg[0].length > 6 ? 44 : 60), transparent: true, depthWrite: false }));
          (eng._nteSigns = eng._nteSigns || []).push(signF.material);
          signF.position.set(b.position.x, b.position.y + h2 * 0.22, b.position.z + d2 / 2 + 0.06);
          scene.add(signF);
          var refl = new THREE.Mesh(new THREE.PlaneGeometry(sign.geometry.parameters.width, 3.2),
            new THREE.MeshBasicMaterial({ color: sg[1] === '#00E5FF' ? 0x00E5FF : 0xFF3DA6, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }));
          refl.rotation.x = -Math.PI / 2;
          refl.position.set(b.position.x - side * (w2 / 2 + 1.6), -2.36, b.position.z);
          scene.add(refl);
        }
        if (bIdx % 2 === 0) {
          var awn = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.07, Math.min(3.4, w2 * 0.85)), new THREE.MeshLambertMaterial({ map: awningTex('#a8324e', '#f0e3c8') }));
          awn.position.set(b.position.x - side * (w2 / 2 + 0.5), 0.15, b.position.z);
          awn.rotation.z = side * 0.42;
          scene.add(awn);
        }
        if (bIdx % 4 === 1) {
          var pst = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.0), new THREE.MeshBasicMaterial({ map: posterTex(['ANOMALY', 'FAIR', 'OPEN 24H'][bIdx % 3], ['#00E5FF', '#FFD93D', '#FF3DA6'][bIdx % 3]) }));
          pst.position.set(b.position.x - side * (w2 / 2 + 0.05), -0.9, b.position.z + 1.2);
          pst.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
          scene.add(pst);
          var pstF = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.55), pst.material);
          pstF.position.set(b.position.x - side * (w2 * 0.22), -1.15, b.position.z + d2 / 2 + 0.06);
          scene.add(pstF);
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


    /* реквизит улицы: авто, конусы, ящики, бочки */
    var wood = woodTex();
    function crate(x2, y2, z2, ry) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.72), new THREE.MeshLambertMaterial({ map: wood, color: 0xbfae9d }));
      m.position.set(x2, y2, z2); m.rotation.y = ry || 0; scene.add(m); return m;
    }
    crate(-4.8, -2.02, -7.5, 0.3); crate(-4.8, -1.3, -7.5, 0.75); crate(-4.05, -2.02, -7.3, 0.1);
    crate(-4.9, -2.02, 1.6, 0.4); crate(-4.9, -1.3, 1.6, 0.9); crate(4.95, -2.02, 2.4, 0.2);
    crate(4.9, -2.02, -17.5, 0.5); crate(4.95, -1.3, -17.4, 0.2);
    crate(4.7, -2.02, -6.2, 0.9);
    [[-4.7, -12.5], [4.8, -11], [4.85, -21], [-4.6, -20], [5.0, 0.6], [-5.0, 3.2]].forEach(function (bp) {
      var bar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.88, 12), new THREE.MeshLambertMaterial({ color: 0x36455a }));
      bar.position.set(bp[0], -1.96, bp[1]); scene.add(bar);
      var rim = new THREE.Mesh(new THREE.CylinderGeometry(0.335, 0.335, 0.09, 12), new THREE.MeshLambertMaterial({ color: 0x232f42 }));
      rim.position.set(bp[0], -1.7, bp[1]); scene.add(rim);
    });
    [[-3.3, -6.5], [3.3, -6.5], [-3.4, -15], [3.4, -15], [-3.1, 2.4], [3.5, 1.4]].forEach(function (cp) {
      var grp = new THREE.Group();
      var cone = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.44, 12), new THREE.MeshLambertMaterial({ color: 0xd8632a }));
      cone.position.y = 0.24; grp.add(cone);
      var band = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.135, 0.1, 12), new THREE.MeshLambertMaterial({ color: 0xe8e2d4 }));
      band.position.y = 0.26; grp.add(band);
      var cbase = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.3), new THREE.MeshLambertMaterial({ color: 0xb34d20 }));
      cbase.position.y = 0.02; grp.add(cbase);
      grp.position.set(cp[0], -2.4, cp[1]); scene.add(grp);
    });
    /* авто у левой стены */
    var car = new THREE.Group();
    var carBody = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.52, 1.18), new THREE.MeshLambertMaterial({ color: 0x35304e, emissive: 0x0d0a1c }));
    carBody.position.y = 0.48; car.add(carBody);
    var carTop = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.46, 1.06), new THREE.MeshLambertMaterial({ color: 0x101828, emissive: 0x14435e }));
    carTop.position.set(-0.18, 0.95, 0); car.add(carTop);
    var carTrim = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.07, 1.2), new THREE.MeshBasicMaterial({ color: 0x35E6FF }));
    carTrim.position.y = 0.34; car.add(carTrim);
    [[-0.95, 0.58], [0.95, 0.58], [-0.95, -0.58], [0.95, -0.58]].forEach(function (wp) {
      var wh = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.14, 14), new THREE.MeshLambertMaterial({ color: 0x0c0c12 }));
      wh.rotation.x = Math.PI / 2; wh.position.set(wp[0], 0.27, wp[1]); car.add(wh);
    });
    var hl = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshBasicMaterial({ color: 0xFFE2B0 }));
    hl.position.set(1.36, 0.52, 0.34); car.add(hl);
    var hl2 = hl.clone(); hl2.position.z = -0.34; car.add(hl2);
    car.position.set(3.85, -2.4, -16.5); car.rotation.y = -Math.PI / 2 + 0.06;
    scene.add(car);

    /* голографические стойки периметра портала */
    var postMat = new THREE.MeshLambertMaterial({ color: 0x1a2233 });
    var orbMat = new THREE.MeshBasicMaterial({ color: 0x35E6FF });
    var postTops = [];
    [[-2.7, -4.6], [2.7, -4.6], [2.7, -9.4], [-2.7, -9.4]].forEach(function (pp) {
      var post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.1, 8), postMat);
      post.position.set(pp[0], -1.85, pp[1]); scene.add(post);
      var orb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), orbMat);
      orb.position.set(pp[0], -1.24, pp[1]); scene.add(orb);
      postTops.push(new THREE.Vector3(pp[0], -1.2, pp[1]));
    });
    var perGeo = new THREE.BufferGeometry().setFromPoints(postTops);
    var perimeter = new THREE.LineLoop(perGeo, new THREE.LineBasicMaterial({ color: 0x35E6FF, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(perimeter);
    eng._ntePerimeter = perimeter;

    /* провода над улицей */
    var wireMat = new THREE.MeshBasicMaterial({ color: 0x0a0a16 });
    [[-7.4, 4.6, -9, 7.4, 5.1, -11.5], [-7.2, 5.6, -16, 7.5, 4.8, -18.5], [-7.6, 3.8, -22, 7.3, 4.4, -24], [-7.3, 6.2, -27, 7.4, 5.8, -29]].forEach(function (wp2) {
      var curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(wp2[0], wp2[1], wp2[2]),
        new THREE.Vector3(0, Math.min(wp2[1], wp2[4]) - 1.3, (wp2[2] + wp2[5]) / 2),
        new THREE.Vector3(wp2[3], wp2[4], wp2[5]));
      var wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.022, 5), wireMat);
      scene.add(wire);
    });

    /* билборд в конце улицы */
    var board2 = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.65),
      new THREE.MeshBasicMaterial({ map: signTex('SCARBOROUGH FAIR', '#FFD93D', 38), transparent: true, depthWrite: false }));
    board2.position.set(0, 6.1, -34); scene.add(board2);
    var boardGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xFFD93D, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }));
    boardGlow.scale.set(9.5, 2.8, 1); boardGlow.position.copy(board2.position); scene.add(boardGlow);

    /* тлеющие частицы в воздухе улицы */
    var eGeo = new THREE.BufferGeometry();
    var ePos = [];
    for (var ei = 0; ei < 170; ei++) ePos.push((Math.random() * 2 - 1) * 6.5, -2.3 + Math.random() * 5.2, -3 - Math.random() * 24);
    eGeo.setAttribute('position', new THREE.Float32BufferAttribute(ePos, 3));
    var embers = new THREE.Points(eGeo, new THREE.PointsMaterial({ map: glow, color: 0xFFB37A, size: 0.13, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(embers);
    eng._nteEmbers = embers;

    /* световая дорожка портала на асфальте */
    var streak = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 8),
      new THREE.MeshBasicMaterial({ map: glow, color: 0x8A5CFF, transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending }));
    streak.rotation.x = -Math.PI / 2; streak.position.set(0, -2.36, -7);
    scene.add(streak);
    eng._nteStreak = streak;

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
    var ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.98, 0.045, 8, 48),
      new THREE.MeshBasicMaterial({ color: 0x35E6FF }));
    portal.add(ring2);
    var pGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0x8A5CFF, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    pGlow.scale.set(7.2, 7.2, 1);
    portal.add(pGlow);
    var spGeo = new THREE.BufferGeometry();
    var spPos = [];
    for (var spi = 0; spi < 70; spi++) {
      var sa = Math.random() * Math.PI * 2, sr2 = Math.sqrt(Math.random()) * 2.05;
      spPos.push(Math.cos(sa) * sr2, Math.sin(sa) * sr2, (Math.random() - 0.5) * 0.5);
    }
    spGeo.setAttribute('position', new THREE.Float32BufferAttribute(spPos, 3));
    var sparks = new THREE.Points(spGeo, new THREE.PointsMaterial({ map: glow, color: 0xC9A7FF, size: 0.1, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
    portal.add(sparks);
    portal.scale.setScalar(0.01);
    scene.add(portal);
    eng._ntePortal = { grp: portal, torus: torus, ring2: ring2, glow: pGlow, sparks: sparks, mat: pMat, light: pLight, shards: shards };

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
      var P = eng._ntePortal;
      if (P) {
        if (P.ring2) P.ring2.rotation.z -= dt * 0.9;
        if (P.glow) { var gs = 7.2 + Math.sin(t * 1.7) * 0.7; P.glow.scale.set(gs, gs, 1); }
        if (P.sparks) P.sparks.rotation.z += dt * 0.55;
      }
      if (eng._nteStreak) eng._nteStreak.material.opacity = 0.16 + Math.sin(t * 2.3) * 0.06;
      if (eng._ntePerimeter) eng._ntePerimeter.material.opacity = 0.34 + Math.sin(t * 2.6) * 0.14;
      if (eng._nteSigns) eng._nteSigns.forEach(function (m2, i2) { m2.opacity = Math.sin(t * 11 + i2 * 7.3) > 0.97 ? 0.35 : 1; });
      if (eng._nteEmbers) { eng._nteEmbers.rotation.y = t * 0.016; eng._nteEmbers.position.y = Math.sin(t * 0.4) * 0.18; }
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
