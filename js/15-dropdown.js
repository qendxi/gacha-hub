(function(){
  'use strict';
  var CHEVRON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9l8 8 8-8"/></svg>';

  function closeAll(except){
    var open = document.querySelectorAll('.gh-dd.open');
    for(var i=0;i<open.length;i++){
      if(open[i] === except) continue;
      open[i].classList.remove('open');
      open[i].classList.remove('up');
      var b = open[i].querySelector('.gh-dd-btn');
      if(b) b.setAttribute('aria-expanded','false');
      var l = open[i].querySelector('.gh-dd-list');
      if(l) l.hidden = true;
    }
  }

  function enhance(sel){
    if(!sel || sel.dataset.ghDd || sel.multiple || sel.size > 1 || sel.disabled) return;
    try{
      var wrap = document.createElement('span');
      wrap.className = 'gh-dd';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gh-dd-btn';
      btn.setAttribute('aria-haspopup','listbox');
      btn.setAttribute('aria-expanded','false');
      var lab = document.createElement('span');
      lab.className = 'gh-dd-label';
      var arr = document.createElement('span');
      arr.className = 'gh-dd-arrow';
      arr.innerHTML = CHEVRON;
      btn.appendChild(lab); btn.appendChild(arr);
      var list = document.createElement('ul');
      list.className = 'gh-dd-list';
      list.setAttribute('role','listbox');
      list.hidden = true;

      function syncLabel(){
        var o = sel.options[sel.selectedIndex];
        lab.textContent = o ? o.text : '';
      }
      function buildItems(){
        list.innerHTML = '';
        for(var i=0;i<sel.options.length;i++){
          (function(idx){
            var opt = sel.options[idx];
            var li = document.createElement('li');
            var it = document.createElement('button');
            it.type = 'button';
            it.className = 'gh-dd-item';
            it.setAttribute('role','option');
            it.setAttribute('aria-selected', idx === sel.selectedIndex ? 'true' : 'false');
            it.style.setProperty('--i', idx);
            it.textContent = opt.text;
            if(opt.disabled){ it.disabled = true; }
            it.addEventListener('click', function(ev){
              ev.preventDefault();
              choose(idx);
            });
            li.appendChild(it);
            list.appendChild(li);
          })(i);
        }
      }
      function open(){
        buildItems();
        syncLabel();
        closeAll(wrap);
        wrap.classList.remove('up');
        wrap.classList.add('open');
        btn.setAttribute('aria-expanded','true');
        list.hidden = false;
        try{
          var host = wrap, box = null;
          while(host && host !== document.body){
            var cs = getComputedStyle(host);
            if(/(auto|scroll)/.test(cs.overflowY)){ box = host.getBoundingClientRect(); break; }
            host = host.parentElement;
          }
          var wr = wrap.getBoundingClientRect();
          var topLim = box ? box.top : 0, botLim = box ? box.bottom : window.innerHeight;
          var lh = list.offsetHeight || 272;
          if(lh > (botLim - wr.bottom) && (wr.top - topLim) > (botLim - wr.bottom)) wrap.classList.add('up');
        }catch(e){}
        var selIt = list.querySelector('[aria-selected="true"]') || list.querySelector('.gh-dd-item');
        if(selIt){ try{ selIt.scrollIntoView({block:'nearest'}); }catch(e){} }
      }
      function close(focusBtn){
        wrap.classList.remove('open');
        wrap.classList.remove('up');
        btn.setAttribute('aria-expanded','false');
        list.hidden = true;
        if(focusBtn){ try{ btn.focus(); }catch(e){} }
      }
      function toggle(){ wrap.classList.contains('open') ? close(false) : open(); }
      function choose(idx){
        var opt = sel.options[idx];
        if(!opt || opt.disabled) return;
        sel.selectedIndex = idx;
        syncLabel();
        close(true);
        sel.dispatchEvent(new Event('change', {bubbles:true}));
      }
      function focusItem(dir){
        var items = list.querySelectorAll('.gh-dd-item:not([disabled])');
        if(!items.length) return;
        var cur = document.activeElement;
        var pos = -1;
        for(var i=0;i<items.length;i++) if(items[i] === cur) pos = i;
        var next = pos < 0 ? (dir > 0 ? 0 : items.length-1)
          : Math.max(0, Math.min(items.length-1, pos + dir));
        items[next].focus();
      }

      btn.addEventListener('click', function(e){ e.preventDefault(); toggle(); });
      btn.addEventListener('keydown', function(e){
        if(e.key === 'ArrowDown' || e.key === 'ArrowUp'){
          e.preventDefault();
          if(!wrap.classList.contains('open')) open();
          focusItem(e.key === 'ArrowDown' ? 1 : -1);
        }
      });
      list.addEventListener('keydown', function(e){
        if(e.key === 'ArrowDown'){ e.preventDefault(); focusItem(1); }
        else if(e.key === 'ArrowUp'){ e.preventDefault(); focusItem(-1); }
        else if(e.key === 'Escape'){ e.preventDefault(); close(true); }
        else if(e.key === 'Tab'){ close(false); }
      });

      var labelEl = sel.closest('label');
      if(labelEl){
        labelEl.addEventListener('click', function(e){
          if(e.target.closest('.gh-dd')){
            e.preventDefault();
          } else {
            e.preventDefault();
            toggle();
          }
        }, true);
      }

      sel.after(wrap);
      wrap.appendChild(sel);
      wrap.appendChild(btn);
      wrap.appendChild(list);
      sel.classList.add('gh-dd-native');
      sel.tabIndex = -1;
      sel.setAttribute('aria-hidden','true');
      sel.dataset.ghDd = '1';
      wrap._ghSync = syncLabel;
      syncLabel();
    }catch(err){
      /* если что-то пошло не так — оставляем родной select как есть */
    }
  }

  function enhanceAll(root){
    var list = (root || document).querySelectorAll('select:not([data-gh-dd])');
    for(var i=0;i<list.length;i++) enhance(list[i]);
  }

  document.addEventListener('pointerdown', function(e){
    if(!e.target.closest || !e.target.closest('.gh-dd')) closeAll(null);
  }, true);
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeAll(null);
  }, true);
  document.addEventListener('change', function(e){
    var t = e.target;
    if(t && t.matches && t.matches('select.gh-dd-native')){
      var w = t.closest('.gh-dd');
      if(w && w._ghSync) w._ghSync();
    }
  }, true);

  var queued = false;
  function queueEnhance(){
    if(queued) return;
    queued = true;
    Promise.resolve().then(function(){ queued = false; enhanceAll(document); });
  }
  if(window.MutationObserver){
    var mo = new MutationObserver(queueEnhance);
    if(document.body) mo.observe(document.body, {childList:true, subtree:true});
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ enhanceAll(document); });
  } else {
    enhanceAll(document);
  }
})();
