(function(){
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  function motionEnabled(){
    return !(reduce && reduce.matches) && root.getAttribute('data-motion') !== 'off';
  }

  /* --- маленькие нарисованные звёздочки при клике по важным кнопкам --- */
  var COLORS = ['--hd-gold','--hd-coral','--hd-teal','--hd-pink'];
  function sparkColor(i){
    try { return getComputedStyle(root).getPropertyValue(COLORS[i % COLORS.length]).trim() || '#e9b44c'; }
    catch(e){ return '#e9b44c'; }
  }
  document.addEventListener('pointerdown', function(e){
    if(!motionEnabled()) return;
    var t = e.target;
    if(!t || typeof t.closest !== 'function') return;
    if(!t.closest('button,.btn,a.hcard,.hub-v2-card,[role="button"]')) return;
    var frag = document.createDocumentFragment();
    for(var i=0;i<7;i++){
      var s = document.createElement('span');
      s.className = 'gh-spark';
      var ang = (Math.PI*2*i/7) + Math.random()*0.5;
      var dist = 26 + Math.random()*30;
      s.style.left = e.clientX + 'px';
      s.style.top = e.clientY + 'px';
      s.style.background = sparkColor(i);
      s.style.setProperty('--gh-dx', Math.round(Math.cos(ang)*dist) + 'px');
      s.style.setProperty('--gh-dy', Math.round(Math.sin(ang)*dist) + 'px');
      s.style.setProperty('--gh-rot', Math.round(120 + Math.random()*180) + 'deg');
      frag.appendChild(s);
    }
    document.body.appendChild(frag);
    window.setTimeout(function(){
      var nodes = document.querySelectorAll('.gh-spark');
      for(var j=0;j<nodes.length;j++) nodes[j].remove();
    }, 650);
  }, {passive:true});

  /* --- заполнение ползунков-линеек (--gh-fill) --- */
  function paintRange(el){
    var min = parseFloat(el.min), max = parseFloat(el.max), val = parseFloat(el.value);
    if(isNaN(min)) min = 0;
    if(isNaN(max)) max = 100;
    if(isNaN(val)) val = min;
    var p = max > min ? ((val-min)/(max-min)*100) : 0;
    el.style.setProperty('--gh-fill', Math.max(0, Math.min(100, p)) + '%');
    el.setAttribute('data-value', el.value);
  }
  function paintAllRanges(scope){
    var list = (scope || document).querySelectorAll('input[type=range]');
    for(var i=0;i<list.length;i++) paintRange(list[i]);
  }
  /* --- пузырь значения над бегунком (12f): виден при перетаскивании/фокусе, fixed в body как списки --- */
  var bubble = null, bubbleFor = null, bubbleHideT = 0;
  function bubbleEl(){
    if(!bubble){
      bubble = document.createElement('div');
      bubble.className = 'gh-bubble';
      bubble.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bubble);
    }
    return bubble;
  }
  function bubbleText(el){
    var u = el.getAttribute('data-unit') || (el.id === 'sound-volume' ? '%' : '');
    return el.value + u;
  }
  function bubblePos(el){
    var b = bubbleEl(), r = el.getBoundingClientRect();
    var min = parseFloat(el.min), max = parseFloat(el.max), val = parseFloat(el.value);
    if(isNaN(min)) min = 0;
    if(isNaN(max)) max = 100;
    if(isNaN(val)) val = min;
    var ratio = max > min ? (val - min) / (max - min) : 0;
    var x = r.left + 12 + ratio * Math.max(0, r.width - 24);
    b.style.left = x + 'px';
    b.style.top = (r.top - 10) + 'px';
  }
  function showBubble(el){
    if(el.classList.contains('crop-range')) return; /* в кадрировании масштаб и так виден по картинке */
    clearTimeout(bubbleHideT);
    bubbleFor = el;
    var b = bubbleEl();
    b.textContent = bubbleText(el);
    bubblePos(el);
    b.classList.add('on');
  }
  function hideBubble(){
    if(bubble) bubble.classList.remove('on');
    bubbleFor = null;
  }
  function hideBubbleSoon(){
    clearTimeout(bubbleHideT);
    bubbleHideT = setTimeout(hideBubble, 450);
  }
  document.addEventListener('input', function(e){
    var t = e.target;
    if(t && t.matches && t.matches('input[type=range]')){
      paintRange(t);
      if(bubbleFor === t){ clearTimeout(bubbleHideT); bubble.textContent = bubbleText(t); bubblePos(t); }
    }
  }, true);
  document.addEventListener('pointerdown', function(e){
    var t = e.target;
    if(t && t.type === 'range') showBubble(t);
  }, true);
  document.addEventListener('pointerup', function(){ if(bubbleFor) hideBubbleSoon(); }, true);
  document.addEventListener('focusin', function(e){
    var t = e.target;
    if(t && t.type === 'range') showBubble(t);
  }, true);
  document.addEventListener('focusout', function(e){
    var t = e.target;
    if(t && t.type === 'range' && bubbleFor === t) hideBubbleSoon();
  }, true);
  window.addEventListener('scroll', function(){ if(bubbleFor) bubblePos(bubbleFor); }, true);
  window.addEventListener('resize', function(){ if(bubbleFor) bubblePos(bubbleFor); });
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ paintAllRanges(); });
  } else {
    paintAllRanges();
  }
  /* ползунки, созданные динамически после загрузки (кадрирование, модалки), красим при появлении */
  if(window.MutationObserver && document.body){
    var rangeMo = new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var nodes = muts[i].addedNodes;
        for(var j=0;j<nodes.length;j++){
          var n = nodes[j];
          if(n.nodeType !== 1) continue;
          if(n.matches && n.matches('input[type=range]')) paintRange(n);
          else if(n.querySelectorAll) paintAllRanges(n);
        }
      }
    });
    rangeMo.observe(document.body, {childList:true, subtree:true});
  }
})();
