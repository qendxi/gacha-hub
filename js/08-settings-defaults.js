/* GACHA-HUB-FILE: настройки по умолчанию и их сохранение | вынесено split_site.py из монолита; правьте этот файл */

(function(){
  var D=document.documentElement;
  function def(k,v){if(G[k]==null)G[k]=v;}
  def('animSpeed','normal');def('bgs',true);def('fastResult',false);def('cine',true);def('uiSound',false);def('sig5',true);def('confirmReset',true);def('nteVideo',true);
  function applyNewLook(){D.dataset.animSpeed=G.animSpeed;D.dataset.bgs=G.bgs?'on':'off';}
  applyNewLook();
  var _sfx=sfx;
  sfx=function(kind){var f=sfx._force;sfx._force=false;if(kind==='top'&&G.sig5===false&&!f)return;return _sfx.apply(this,arguments);};
  function bind(id,ev,fn){var el=document.getElementById(id);if(el)el.addEventListener(ev,fn);}
  bind('sel-anim','change',function(e){G.animSpeed=e.target.value;saveG();});
  bind('tgl-bgs','change',function(e){G.bgs=e.target.checked;saveG();applyNewLook();});
  bind('tgl-fastresult','change',function(e){G.fastResult=e.target.checked;saveG();});
  bind('tgl-cine','change',function(e){G.cine=e.target.checked;saveG();});
  bind('tgl-uisound','change',function(e){G.uiSound=e.target.checked;saveG();});
  bind('tgl-sig5','change',function(e){G.sig5=e.target.checked;saveG();});
  bind('tgl-confirm','change',function(e){G.confirmReset=e.target.checked;saveG();});
  bind('tgl-ntevideo','change',function(e){G.nteVideo=e.target.checked;saveG();});
  var sa=document.getElementById('sel-anim');if(sa)sa.value=G.animSpeed;
  [['tgl-bgs','bgs'],['tgl-fastresult','fastResult'],['tgl-cine','cine'],['tgl-uisound','uiSound'],['tgl-sig5','sig5'],['tgl-confirm','confirmReset'],['tgl-ntevideo','nteVideo']].forEach(function(p){var el=document.getElementById(p[0]);if(el)el.checked=!!G[p[1]];});
  document.addEventListener('click',function(e){
    var p=e.target.closest('.qo-pill');if(!p)return;
    var n=p.getAttribute('data-spage');
    Array.prototype.forEach.call(document.querySelectorAll('.qo-pill'),function(x){x.classList.toggle('on',x===p);x.setAttribute('aria-pressed',x===p?'true':'false');});
    Array.prototype.forEach.call(document.querySelectorAll('.qo-spage'),function(x){x.hidden=x.getAttribute('data-spage')!==n;});
  });
  var rp=document.getElementById('qo-pv-replay'),sc=document.getElementById('qo-pv-scene');
  if(rp&&sc)rp.addEventListener('click',function(){sc.classList.remove('qo-pv-go');void sc.offsetWidth;sc.classList.add('qo-pv-go');});
  document.addEventListener('click',function(e){
    if(!G.uiSound)return;
    var b=e.target.closest('button');if(!b||b.id==='sound-test'||b.id==='fx-audio-preview')return;
    try{sfx('low');}catch(err){ /* звук клика недоступен (политика автоплея) — не критично */ }
  });
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-reset]');if(!b)return;
    var name=b.getAttribute('data-reset');
    var label={genshin:'Genshin Impact',zzz:'Zenless Zone Zero',nte:'Neverness to Everness',custom:'Мастерская'}[name]||name;
    if(G.confirmReset!==false&&!confirm(G.lang==='ru'?('Сбросить прогресс: '+label+'?'):('Reset progress: '+label+'?')))return;
    var keys=Object.keys(localStorage).filter(function(k){
      if(k.indexOf('gacha_')!==0)return false;
      if(name==='custom')return k.indexOf('gacha_custom')===0;
      return k==='gacha_'+name;
    });
    /* Залогиненным свежее состояние сначала уходит в облако (хук аккаунта ждёт отправку):
       иначе после перезагрузки fullSync поднимал старый прогресс из облака обратно. */
    var fresh={};
    keys.forEach(function(k){
      if(k==='gacha_genshin'||k==='gacha_zzz'||k==='gacha_nte'){try{if(typeof newState==='function')fresh[k]=JSON.stringify(newState());}catch(err){ /* свежее состояние ключа не собралось — при сбросе ключ будет удалён */ }}
      else if(k==='gacha_custom')fresh[k]=JSON.stringify({list:[]});
      else if(k.indexOf('gacha_custom')===0)fresh[k]='{}';
    });
    var logged=false;try{logged=!!(window.__acc&&__acc.loggedIn&&__acc.loggedIn());}catch(err){ /* статус входа не узнали — считаем гостем и сбрасываем локально */ }
    var done=(function(){var tries=0;function attempt(){if(window.__acc&&__acc.applyReset&&logged)return __acc.applyReset(fresh,[]);if(tries++<25)return new Promise(function(r){setTimeout(r,100);}).then(attempt);return Promise.resolve(false);}return attempt();})();
    Promise.resolve(done).catch(function(){ /* цепочка облачного сброса упала — ok останется undefined, ниже локальный фолбэк по ключам */ }).then(function(ok){
      if(!ok)keys.forEach(function(k){if(!(k in fresh))localStorage.removeItem(k);else try{localStorage.setItem(k,fresh[k]);}catch(err){ /* localStorage недоступен при сбросе настроек — применится только в памяти */ }});
      location.reload();
    });
  });
var _h=document.getElementById('sound-test-hint'),_u=function(){if(_h)_h.hidden=!!G.sound};var _c=document.getElementById('chk-sound');if(_c)_c.addEventListener('change',_u);_u();
})();
