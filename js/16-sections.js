/* ============================================================
   Этап 13 — разделы без круток: #/play, #/tiers, #/arena, #/wallpapers
   ============================================================ */
(function(){
'use strict';
var NEW=['play','tiers','arena','wallpapers'];
var RU=function(){return typeof G==='undefined' || G.lang!=='en';};
var L=function(ru,en){return RU()?ru:en;};
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function toast2(m){if(typeof toast==='function'){try{toast(m);}catch(e){}}}
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function rnd(a){return a[Math.floor(Math.random()*a.length)];}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function acc(){return window.__acc||null;}
function sbClient(){var a=acc();return a&&a.sb?a.sb():null;}

/* ---------- каталог персонажей трёх игр ---------- */
var GTITLE={genshin:'Genshin Impact',zzz:'Zenless Zone Zero',nte:'Neverness to Everness'};
var GCOLOR={genshin:'#7ab8e8',zzz:'#ffe600',nte:'#ff7ad9'};
var CAT=[];
function addCat(game,en,ru,el,extra,r){CAT.push({id:game+':'+en,game:game,en:en,ru:ru||en,el:el||'',extra:extra||'',r:r||'top'});}
if(typeof GI_CH5!=='undefined'){GI_CH5.forEach(function(a){addCat('genshin',a[0],a[1],a[2],a[3],'top');});}
if(typeof GI_CH4!=='undefined'){GI_CH4.forEach(function(a){addCat('genshin',a[0],a[1],a[2],a[3],'mid');});}
if(typeof ZZ_S!=='undefined'){ZZ_S.forEach(function(a){addCat('zzz',a[0],a[0],a[1],a[2],'top');});}
if(typeof ZZ_A!=='undefined'){ZZ_A.forEach(function(a){addCat('zzz',a[0],a[0],a[1],a[2],'mid');});}
if(typeof NT_S!=='undefined'){NT_S.forEach(function(a){addCat('nte',a[0],a[0],a[1],a[2],'top');});}
if(typeof NT_A!=='undefined'){NT_A.forEach(function(a){addCat('nte',a[0],a[0],a[1],a[2],'mid');});}
var CATBY={};CAT.forEach(function(c){CATBY[c.id]=c;});
function catName(c){return RU()?c.ru:c.en;}
function gameObj(k){return (typeof GAMES!=='undefined'&&GAMES[k])||null;}
function imgOfCat(c,hero){
  var g=gameObj(c.game);if(!g||typeof imgOf!=='function')return '';
  try{var o=imgOf(g,{n:c.en})||{};return hero?(o.hero||o.card||''):(o.card||o.hero||'');}catch(e){return '';}
}
var _ensPromise=null;
function ensureCatImages(){
  if(_ensPromise)return _ensPromise;
  _ensPromise=(async function(){
    var gs=['genshin','zzz','nte'];
    for(var i=0;i<gs.length;i++){var g=gameObj(gs[i]);if(g&&typeof ensureImages==='function'){try{await ensureImages(g);}catch(e){}}}
  })();
  return _ensPromise;
}
function withImg(list,hero){return list.filter(function(c){return !!imgOfCat(c,hero);});}
var _pp={},_hiP={},_hiMap={};
function hiResGame(game){
  if(_hiP[game])return _hiP[game];
  _hiP[game]=(async function(){
    var g=gameObj(game);var map={};_hiMap[game]=map;if(!g||typeof fetch!=='function')return map;
    var names=CAT.filter(function(c){return c.game===game;}).map(function(c){return c.en;});
    for(var i=0;i<names.length;i+=40){
      var chunk=names.slice(i,i+40);
      try{
        var titles=chunk.map(function(n){return (typeof titleOf==='function')?titleOf(g,n):n;});
        var url=g.wiki+'?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Coriginal&pithumbsize=1000&titles='+encodeURIComponent(titles.join('|'));
        var data=await (await fetch(url)).json();
        var q=data.query||{},pages=q.pages||{},byTitle={};
        Object.values(pages).forEach(function(pg){if(pg.title)byTitle[pg.title]=pg;});
        var norm={},red={};
        (q.normalized||[]).forEach(function(x){norm[x.from]=x.to;});
        (q.redirects||[]).forEach(function(x){red[x.from]=x.to;});
        chunk.forEach(function(n){
          var t0=(typeof titleOf==='function')?titleOf(g,n):n,t1=norm[t0]||t0,t2=red[t1]||t1;
          var pg=byTitle[t2]||byTitle[t1];
          if(pg&&pg.thumbnail&&pg.thumbnail.source){
            var th=pg.thumbnail.source;
            var big=(pg.original&&pg.original.source)?pg.original.source:th.replace(/scale-to-width-down\/\d+/,'scale-to-width-down/1000');
            map[n]={t:th,o:/scale-to-width-down\//.test(big)?big:th};
          }
        });
      }catch(e){}
    }
    return map;
  })();
  return _hiP[game];
}
function ensureHiRes(){return Promise.all(['genshin','zzz','nte'].map(hiResGame));}
function hiHero(c){var l=imgOfCat(c,true);if(l)return l;var m=_hiMap[c.game];if(m&&m[c.en])return m[c.en].o||m[c.en].t||'';return ''; /* 13а: локальная вырезка прежде всего — вики-хостлинг ломал арену/квиз при недоступности CDN */}
function playablePool(hero){
  var key=hero?'h':'c';if(_pp[key])return _pp[key];
  _pp[key]=(async function(){
    if(hero&&CAT.some(function(c){return !imgOfCat(c,true);})){try{await ensureHiRes();}catch(e){}}
    var cands=CAT.filter(function(c){return !!(hero?hiHero(c):imgOfCat(c,false));});
    var loaded=[],B=14;
    function isStub(im){return !im||(im.naturalWidth===300&&im.naturalHeight===171);}
    for(var i=0;i<cands.length;i+=B){
      var batch=cands.slice(i,i+B);
      var res=await Promise.all(batch.map(function(c){return loadImgEl(hero?hiHero(c):imgOfCat(c,false),false);}));
      batch.forEach(function(c,idx){var im=res[idx];if(!isStub(im)&&im.naturalWidth>=200)loaded.push({c:c,w:im.naturalWidth});});
    }
    if(!loaded.length)return withImg(CAT,hero);
    loaded.sort(function(x,y){return y.w-x.w;});
    var tiers=hero?[800,500,300,0]:[280,200,0];
    var thr=0;
    for(var t=0;t<tiers.length;t++){if(loaded.filter(function(x){return x.w>=tiers[t];}).length>=25){thr=tiers[t];break;}thr=tiers[t];}
    var pool=loaded.filter(function(x){return x.w>=thr;}).slice(0,80).map(function(x){return x.c;});
    if(pool.length<15)pool=loaded.slice(0,Math.min(30,loaded.length)).map(function(x){return x.c;});
    return shuffle(pool);
  })();
  return _pp[key];
}

function secHead(host,eyebrow,title,sub){
  host.innerHTML='<div class="nx-head"><p class="nx-eyebrow">'+esc(eyebrow)+'</p><h1>'+esc(title)+'</h1>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div><div class="nx-body"></div>';
  return $('.nx-body',host);
}
function backBtn(){return '<button type="button" class="nx-btn ghost small" data-nav-back>← '+esc(L('К разделам игр','Back to games'))+'</button>';}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-nav-back]');
  if(!b)return;
  if(curRoute()==='play'){P.view='menu';P.target=null;P.mem=null;renderPlay();}
  else location.hash='#/play';
});

/* ============================================================
   МИНИ-ИГРЫ (#/play)
   ============================================================ */
var P={view:'menu',mode:'art',score:0,streak:0,best:lsGet('gh_play_best',0),round:0,target:null,opts:[],locked:false,
       mem:null,persStep:0,persScores:{}};
var ARCH=['Furina','Hu Tao','Ellen Joe','Astra Yao','Nanally','Sakiri'];
function findCat(en,game){var f=CAT.filter(function(c){return c.en===en&&(!game||c.game===game);});return f[0]||null;}
var ARC_INFO={
 'Furina':{ru:'Вы — Фурина: блистаете, любите аплодисменты и умеете превращать драму в шоу. Сердце у вас доброе, просто публика должна это видеть.',en:'You are Furina: radiant, applause-loving, turning drama into theatre. A kind heart — it just needs an audience.'},
 'Hu Tao':{ru:'Вы — Ху Тао: озорная, бесстрашная и вечно на шаг впереди. Секреты, загадки и шутки на грани — ваш родной язык.',en:'You are Hu Tao: mischievous, fearless and always a step ahead. Riddles and razor-edge jokes are your native tongue.'},
 'Ellen Joe':{ru:'Вы — Эллен Джо: спокойны снаружи, а внутри — целый океан мыслей. Работаете в своём темпе и делаете всё идеально.',en:'You are Ellen Joe: calm outside, an ocean within. You work at your own pace and do everything perfectly.'},
 'Astra Yao':{ru:'Вы — Астра Яо: голос, который слышит весь город. Тёплая, щедрая и умеете поддержать любого одним своим присутствием.',en:'You are Astra Yao: a voice the whole city hears. Warm, generous, and able to lift anyone just by showing up.'},
 'Nanally':{ru:'Вы — Нанали: яркая шоу-звезда с добрым сердцем. Любите сцену, но настоящая магия для вас — улыбки друзей.',en:'You are Nanally: a bright star performer with a kind heart. You love the stage, but real magic is your friends’ smiles.'},
 'Sakiri':{ru:'Вы — Сакири: тихая, вдумчивая и удивительно надёжная. Сначала наблюдаете, потом действуете — и всегда попадаете в точку.',en:'You are Sakiri: quiet, thoughtful and remarkably reliable. You watch first, act second — and never miss.'}
};
var QUESTIONS=[
 {t:'Что вы выберете на вечер?',e:'What will you pick for the evening?',o:[
   {t:'Театр и аплодисменты',e:'Theatre and applause',c:'Furina'},
   {t:'Весёлую компанию и шутки',e:'A fun crowd and jokes',c:'Hu Tao'},
   {t:'Тихий уголок и наушники',e:'A quiet corner and headphones',c:'Ellen Joe'},
   {t:'Концерт под открытым небом',e:'An open-air concert',c:'Astra Yao'},
   {t:'Сцену и софиты',e:'A stage and spotlights',c:'Nanally'},
   {t:'Спокойную прогулку и размышления',e:'A calm walk and quiet thoughts',c:'Sakiri'}]},
 {t:'Ваш идеальный выходной:',e:'Your perfect day off:',o:[
   {t:'Навести порядок и выспаться',e:'Tidy up and catch up on sleep',c:'Ellen Joe'},
   {t:'Устроить сюрприз друзьям',e:'Surprise your friends',c:'Hu Tao'},
   {t:'Петь, пока не устану',e:'Sing until I drop',c:'Astra Yao'},
   {t:'Прогулка по знакомым улочкам',e:'A stroll down familiar streets',c:'Sakiri'},
   {t:'Шоу-программа на весь день',e:'An all-day show programme',c:'Nanally'},
   {t:'Фотосессия и комплименты',e:'A photoshoot and compliments',c:'Furina'}]},
 {t:'Друзья говорят, что вы:',e:'Friends say you are:',o:[
   {t:'Душа компании',e:'The life of the party',c:'Hu Tao'},
   {t:'Самый надёжный человек',e:'The most reliable person',c:'Sakiri'},
   {t:'Звезда, каких поискать',e:'A star like no other',c:'Furina'},
   {t:'Спокойствие и порядок',e:'Calm and order',c:'Ellen Joe'},
   {t:'Сердце команды',e:'The heart of the team',c:'Astra Yao'},
   {t:'Человек-праздник',e:'A walking celebration',c:'Nanally'}]},
 {t:'Если бы у вас была суперсила:',e:'If you had a superpower:',o:[
   {t:'Завораживать толпы',e:'Mesmerise crowds',c:'Astra Yao'},
   {t:'Мгновенно менять настроение комнаты',e:'Instantly change a room’s mood',c:'Nanally'},
   {t:'Исчезать и появляться, где хочу',e:'Vanish and appear anywhere',c:'Hu Tao'},
   {t:'Видеть чувства людей',e:'Sense people’s feelings',c:'Sakiri'},
   {t:'Превращать обыденное в спектакль',e:'Turn the mundane into theatre',c:'Furina'},
   {t:'Идеально выполнять любую задачу',e:'Perfectly complete any task',c:'Ellen Joe'}]},
 {t:'Опишите себя одним словом:',e:'Describe yourself in one word:',o:[
   {t:'Яркий',e:'Bright',c:'Nanally'},
   {t:'Дерзкий',e:'Daring',c:'Hu Tao'},
   {t:'Тёплый',e:'Warm',c:'Astra Yao'},
   {t:'Вдумчивый',e:'Thoughtful',c:'Sakiri'},
   {t:'Величественный',e:'Regal',c:'Furina'},
   {t:'Собранный',e:'Collected',c:'Ellen Joe'}]},
 {t:'Ваш подарок другу:',e:'Your gift for a friend:',o:[
   {t:'Билеты на представление',e:'Show tickets',c:'Furina'},
   {t:'Песня, написанная для него',e:'A song written just for them',c:'Astra Yao'},
   {t:'Загадочная шкатулка с шуткой внутри',e:'A riddle box with a joke inside',c:'Hu Tao'},
   {t:'Вещь, которую он давно хотел',e:'The thing they always wanted',c:'Ellen Joe'},
   {t:'Общий день впечатлений',e:'A day of shared experiences',c:'Nanally'},
   {t:'Письмо от руки',e:'A handwritten letter',c:'Sakiri'}]},
 {t:'Что для вас важнее всего?',e:'What matters most to you?',o:[
   {t:'Признание',e:'Recognition',c:'Furina'},
   {t:'Свобода',e:'Freedom',c:'Hu Tao'},
   {t:'Гармония',e:'Harmony',c:'Ellen Joe'},
   {t:'Забота о близких',e:'Caring for loved ones',c:'Astra Yao'},
   {t:'Радость моментов',e:'The joy of the moment',c:'Nanally'},
   {t:'Честность',e:'Honesty',c:'Sakiri'}]},
 {t:'В грозу вы скорее:',e:'In a thunderstorm you would:',o:[
   {t:'Танцевать под дождём',e:'Dance in the rain',c:'Nanally'},
   {t:'Прятаться и наблюдать',e:'Hide and watch',c:'Sakiri'},
   {t:'Смеяться громче грома',e:'Laugh louder than thunder',c:'Hu Tao'},
   {t:'Смотреть из окна с какао',e:'Watch from the window with cocoa',c:'Ellen Joe'},
   {t:'Драматично смотреть на небо',e:'Dramatically gaze at the sky',c:'Furina'},
   {t:'Петь, чтобы перекричать стихию',e:'Sing to out-sing the storm',c:'Astra Yao'}]}
];
function qText(q){return RU()?q.t:q.e;}

function renderPlay(){
  var host=document.getElementById('play-host');if(!host)return;
  return (P.view==='menu'?Promise.resolve():ensureCatImages()).then(function(){
    if(P.view==='menu'){
      var body=secHead(host,L('Игровая комната','Game room'),L('Мини-игры и квизы','Mini-games & quizzes'),
        L('Три занятия без единого примогема: угадывайте героев по артам, собирайте пары и узнайте, кто вы из трёх миров.','Three activities without a single primogem: guess heroes by their art, match pairs, and find out who you are among three worlds.'));
      body.innerHTML='<div class="pg-menu">'
        +pgCard('art','🎨',L('Угадай героя по арту','Guess the hero by art'),L('Показываем маленький кусочек арта — называете персонажа. Серия правильных ответов растит счёт и рекорд.','We show a tiny crop of the art — you name the character. Streaks build your score and best.'))
        +pgCard('memory','🃏',L('Мемори «Найди пару»','Memory: match the pairs'),L('Шесть героев, двенадцать карт. Переворачивайте и собирайте пары за меньшее число ходов.','Six heroes, twelve cards. Flip and match pairs in as few moves as you can.'))
        +pgCard('persona','🎭',L('Кто ты из трёх миров?','Who are you in three worlds?'),L('Восемь коротких вопросов — и мы скажем, на какого героя вы похожи.','Eight short questions — and we will tell you which hero you resemble.'))
        +'</div>';
    }else if(P.view==='guess'){playablePool(P.mode==='art').then(function(pool){P._pool=pool;if(!P.target)newGuessRound(pool);renderGuess();});}
    else if(P.view==='memory'){renderMemory(true);}
    else if(P.view==='persona'){renderPersona();}
    if(window.__ghBubbles)window.__ghBubbles();
  });
}
function pgCard(act,ic,t,d){
  return '<button type="button" class="nx-panel pg-card" data-pg="'+act+'"><span class="pg-ic">'+ic+'</span><h3>'+esc(t)+'</h3><p>'+esc(d)+'</p></button>';
}
function pgHud(extra){
  return '<div class="pg-hud">'+backBtn()
    +'<span class="pg-stat">'+esc(L('Счёт','Score'))+': <b>'+P.score+'</b></span>'
    +'<span class="pg-stat">'+esc(L('Серия','Streak'))+': <b>🔥 '+P.streak+'</b></span>'
    +'<span class="pg-stat">'+esc(L('Рекорд','Best'))+': <b>'+P.best+'</b></span>'
    +(extra||'')+'</div>';
}
function distractors(target,n){
  var same=CAT.filter(function(c){return c.game===target.game&&c.id!==target.id;});
  var other=CAT.filter(function(c){return c.game!==target.game&&c.id!==target.id;});
  var out=shuffle(same).slice(0,Math.min(2,n));var i=0;
  while(out.length<n&&i<other.length){out.push(other[i++]);}
  var rest=shuffle(same);var j=0;
  while(out.length<n&&j<rest.length){if(out.indexOf(rest[j])<0)out.push(rest[j]);j++;}
  return out;
}
function guessPool(){return withImg(CAT,true);}
function newGuessRound(pool){
  P.locked=false;P.round++;
  pool=pool||guessPool();P.target=rnd(pool);
  P.opts=shuffle([P.target].concat(distractors(P.target,3)));
  P.origin={x:25+Math.floor(Math.random()*50),y:5+Math.floor(Math.random()*30)};
}
function renderGuess(){
  var host=document.getElementById('play-host');
  if(!P.target)newGuessRound();
  var title=P.mode==='art'?L('Угадай героя по арту','Guess the hero by art'):L('Угадай игру','Guess the game');
  var body=secHead(host,L('Мини-игры','Mini-games'),title,null);
  var isArt=P.mode==='art';
  var img=isArt?hiHero(P.target):imgOfCat(P.target,false);
  var origin=isArt&&P.origin?('style="transform-origin:'+P.origin.x+'% '+P.origin.y+'%"'):'';
  var q=isArt?L('Кто это на арте?','Who is this in the art?'):L('Из какой игры этот герой?','Which game is this hero from?');
  body.innerHTML=pgHud()
    +'<p class="pg-q">'+esc(q)+'</p>'
    +'<div class="pg-art '+(isArt?'crop':'full')+'"><img src="'+esc(img)+'" alt="" '+origin+' onload="if(this.naturalWidth===300&&this.naturalHeight===171)window.__ghGuessRetry&&window.__ghGuessRetry()" onerror="window.__ghGuessRetry&&window.__ghGuessRetry()"></div>'
    +'<div class="pg-opts">'+P.opts.map(function(o,i){
        var lab=isArt?catName(o):GTITLE[o];
        return '<button type="button" class="pg-opt" data-pg-opt="'+i+'">'+esc(lab)+'</button>';
      }).join('')+'</div>';
}
window.__ghGuessRetry=function(){
  if(P.view!=='guess'||P.locked)return;
  P._retry=(P._retry||0)+1;if(P._retry>8)return;
  if(P._pool)P._pool=P._pool.filter(function(c){return !P.target||c.id!==P.target.id;});
  newGuessRound(P._pool);renderGuess();
};
function answerGuess(i){
  P._retry=0;
  if(P.locked||!P.target)return;P.locked=true;
  var isArt=P.mode==='art';
  var correct=isArt?P.opts[i]===P.target:P.opts[i]===P.target.game;
  if(correct){P.score++;P.streak++;if(P.streak>P.best){P.best=P.streak;lsSet('gh_play_best',P.best);}}
  else P.streak=0;
  $$('[data-pg-opt]').forEach(function(b,idx){
    b.disabled=true;
    var ok=isArt?P.opts[idx]===P.target:P.opts[idx]===P.target.game;
    if(ok)b.classList.add('right');else if(idx===i)b.classList.add('wrong');
  });
  var hud=$('.pg-hud');if(hud){hud.outerHTML=pgHud('<span class="pg-stat">'+(correct?esc(L('Верно! +1','Correct! +1')):esc(L('Мимо! Это ','No — it was ')+esc(isArt?catName(P.target):GTITLE[P.target.game])))+'</span>').trim();}
  setTimeout(function(){if(P.view==='guess'){playablePool(P.mode==='art').then(function(pool){newGuessRound(pool);renderGuess();});}},1050);
}
/* мемори */
function startMemoryDeck(givenPool){
  var pool=givenPool&&givenPool.length?givenPool:withImg(CAT,false);
  var picks=shuffle(pool).slice(0,6);
  var deck=shuffle(picks.map(function(c){return {cid:c.id,uid:c.id+'#1'};}).concat(picks.map(function(c){return {cid:c.id,uid:c.id+'#2'};})));
  return {deck:deck,open:[],done:{},moves:0,lock:false,won:false};
}
function renderMemory(fresh){
  var host=document.getElementById('play-host');if(!host)return;
  if((fresh||!P.mem)&&!P._memLoading){P._memLoading=true;playablePool(false).then(function(pool){P._memLoading=false;P.mem=startMemoryDeck(pool);renderMemory(false);});return;}
  var body=secHead(host,L('Мини-игры','Mini-games'),L('Мемори «Найди пару»','Memory: match the pairs'),null);
  body.innerHTML=pgHud('<span class="pg-stat">'+esc(L('Ходы','Moves'))+': <b data-mem-moves>'+P.mem.moves+'</b></span><button type="button" class="nx-btn small" data-pg="memory-restart">'+esc(L('Заново','Restart'))+'</button>')
    +'<div class="pg-mem">'+P.mem.deck.map(function(d){
        var c=CATBY[d.cid];
        return '<button type="button" class="pg-mcard" data-uid="'+esc(d.uid)+'" aria-label="'+esc(catName(c))+'"><span class="pg-mcard-in"><span class="pg-face back">★</span><span class="pg-face front"><img src="'+esc(imgOfCat(c,false))+'" alt="" onerror="this.remove()"></span></span></button>';
      }).join('')+'</div>'
    +'<div data-mem-result></div>';
  if(P.mem.won)memWin();
}
function memWin(){
  var r=$('[data-mem-result]');if(!r)return;
  r.innerHTML='<div class="pg-result"><h3>'+esc(L('Все пары собраны!','All pairs matched!'))+'</h3><p>'+esc(L('Ходов: ','Moves: ')+P.mem.moves+'. '+L('Загляните в тайное комбо ещё разок?','Fancy another round?'))+'</p><p style="margin-top:12px"><button type="button" class="nx-btn primary" data-pg="memory-restart">'+esc(L('Играть ещё','Play again'))+'</button></p></div>';
}
function memFlip(uid){
  var m=P.mem;if(!m||m.lock||m.won||m.done[uid]||m.open.indexOf(uid)>=0)return;
  var el=$('.pg-mcard[data-uid="'+CSS.escape(uid)+'"]');if(!el)return;
  el.classList.add('open');m.open.push(uid);
  if(m.open.length<2)return;
  m.moves++;var mv=$('[data-mem-moves]');if(mv)mv.textContent=m.moves;
  var a=m.open[0],b=m.open[1];
  var ca=m.deck.filter(function(d){return d.uid===a;})[0].cid;
  var cb=m.deck.filter(function(d){return d.uid===b;})[0].cid;
  if(ca===cb){
    m.done[a]=m.done[b]=true;m.open=[];
    [a,b].forEach(function(u){var e2=$('.pg-mcard[data-uid="'+CSS.escape(u)+'"]');if(e2)e2.classList.add('done');});
    if(Object.keys(m.done).length===m.deck.length){m.won=true;memWin();}
  }else{
    m.lock=true;
    setTimeout(function(){[a,b].forEach(function(u){var e2=$('.pg-mcard[data-uid="'+CSS.escape(u)+'"]');if(e2)e2.classList.remove('open');});m.open=[];m.lock=false;},780);
  }
}
/* тест личности */
function renderPersona(){
  var host=document.getElementById('play-host');if(!host)return;
  var body=secHead(host,L('Мини-игры','Mini-games'),L('Кто ты из трёх миров?','Who are you?'),null);
  if(P.persStep>=QUESTIONS.length){
    var best=ARCH[0],bv=-1;
    ARCH.forEach(function(k){var v=P.persScores[k]||0;if(v>bv){bv=v;best=k;}});
    var c=findCat(best);var info=ARC_INFO[best]||{ru:'',en:''};
    body.innerHTML=backBtn()
      +'<div class="nx-panel" style="margin-top:14px"><div class="pg-result">'
      +(c?'<img src="'+esc(imgOfCat(c,false))+'" alt="" onerror="this.remove()">':'')
      +'<h3>'+esc(L('Вы — ','You are ')+(c?catName(c):best))+'</h3>'
      +'<p>'+esc(RU()?info.ru:info.en)+'</p>'
      +'<p style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button type="button" class="nx-btn primary" data-pg="persona-restart">'+esc(L('Пройти ещё раз','Take again'))+'</button><button type="button" class="nx-btn" data-pg="menu">'+esc(L('К играм','To games'))+'</button></p>'
      +'</div></div>';
    return;
  }
  var q=QUESTIONS[P.persStep];
  body.innerHTML=pgHud('<span class="pg-stat">'+esc(L('Вопрос','Question'))+' <b>'+(P.persStep+1)+'</b> / '+QUESTIONS.length+'</span>')
    +'<div class="nx-panel"><p class="pg-q">'+esc(qText(q))+'</p><div class="pg-opts" style="grid-template-columns:1fr 1fr">'
    +q.o.map(function(o,i){return '<button type="button" class="pg-opt" data-pers="'+i+'">'+esc(RU()?o.t:o.e)+'</button>';}).join('')
    +'</div></div>';
}
function answerPersona(i){
  var q=QUESTIONS[P.persStep];if(!q)return;
  var c=q.o[i].c;P.persScores[c]=(P.persScores[c]||0)+1;P.persStep++;
  renderPersona();
}

/* ============================================================
   ТИР-ЛИСТЫ (#/tiers)
   ============================================================ */
var TRO=['S','A','B','C','D'];
var T={game:'all',rows:{S:[],A:[],B:[],C:[],D:[]},pool:[],sel:null};
(function(){
  var saved=lsGet('gh_tiers_v1',null);
  if(saved&&saved.rows){T.rows=saved.rows;T.game=saved.game||'all';}
  var placed={};TRO.forEach(function(r){(T.rows[r]||[]).forEach(function(k){placed[k]=1;});});
  T.pool=CAT.map(function(c){return c.id;}).filter(function(k){return !placed[k];});
})();
function tiersSave(){lsSet('gh_tiers_v1',{rows:T.rows,game:T.game});}
function tierChip(id,where){
  var c=CATBY[id];if(!c)return '';
  var dot='background:'+(GCOLOR[c.game]||'#999');
  return '<div class="tr-chip'+(T.sel===id?' sel':'')+'" draggable="true" data-chip="'+esc(id)+'" data-where="'+esc(where)+'" title="'+esc(catName(c))+'"><img src="'+esc(imgOfCat(c,false))+'" alt="" onerror="this.remove()"><span><i class="tr-gdot" style="'+dot+'"></i>'+esc(catName(c))+'</span></div>';
}
function renderTiers(){
  var host=document.getElementById('tiers-host');if(!host)return;
  return ensureCatImages().then(function(){
    var body=secHead(host,L('Свои полки','Your shelves'),L('Тир-листы','Tier lists'),
      L('Перетаскивайте карточки героев по рядам S–D — или нажимайте на карточку, а потом на ряд (так удобнее на телефоне). Всё сохраняется автоматически.','Drag hero cards into S–D rows — or tap a card, then a row (easier on mobile). Everything saves automatically.'));
    var tabs=[['all',L('Все игры','All games')],['genshin','Genshin'],['zzz','Zenless'],['nte','NTE']];
    var pool=T.pool.filter(function(k){return T.game==='all'||CATBY[k].game===T.game;});
    body.innerHTML='<div class="nx-panel">'
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:16px">'
      +'<span class="nx-chips">'+tabs.map(function(t){return '<button type="button" class="nx-chipbtn'+(T.game===t[0]?' on':'')+'" data-tg="'+t[0]+'">'+esc(t[1])+'</button>';}).join('')+'</span>'
      +'<span style="flex:1"></span>'
      +'<button type="button" class="nx-btn small" data-tr="shuffle">'+esc(L('Перемешать пул','Shuffle pool'))+'</button>'
      +'<button type="button" class="nx-btn small ghost" data-tr="reset">'+esc(L('Сбросить всё','Reset all'))+'</button>'
      +'<button type="button" class="nx-btn small primary" data-tr="export">'+esc(L('Скачать PNG','Download PNG'))+'</button>'
      +'</div>'
      +TRO.map(function(r){
          var slots=(T.rows[r]||[]).map(function(k){return tierChip(k,r);}).join('');
          return '<div class="tr-row" data-row="'+r+'"><div class="tr-label '+r+'">'+r+'</div><div class="tr-slots">'+(slots||'<span class="tr-empty-hint">'+esc(L('перетащите сюда героя','drag a hero here'))+'</span>')+'</div></div>';
        }).join('')
      +'<p class="nx-note" style="margin:14px 0 6px">'+esc(L('Пул героев'+(T.game!=='all'?' ('+GTITLE[T.game]+')':'')+' — двойной клик по карточке вернёт её сюда:','Hero pool'+(T.game!=='all'?' ('+GTITLE[T.game]+')':'')+' — double-click a card to return it here:'))+'</p>'
      +'<div class="tr-pool" data-pool="1">'+pool.map(function(k){return tierChip(k,'pool');}).join('')+'</div>'
      +'</div>';
  });
}
function tierRemove(key){
  TRO.forEach(function(r){T.rows[r]=(T.rows[r]||[]).filter(function(k){return k!==key;});});
  T.pool=T.pool.filter(function(k){return k!==key;});
}
function tierPlace(key,row){
  if(!CATBY[key])return;
  tierRemove(key);
  if(row==='pool'){T.pool.push(key);}
  else{(T.rows[row]=T.rows[row]||[]).push(key);}
  T.sel=null;tiersSave();renderTiers();
}
var tiersHost=document.getElementById('tiers-host');
if(tiersHost){
  tiersHost.addEventListener('dragstart',function(e){
    var ch=e.target.closest&&e.target.closest('[data-chip]');if(!ch)return;
    var k=ch.getAttribute('data-chip');
    try{e.dataTransfer.setData('text/plain',k);e.dataTransfer.effectAllowed='move';}catch(err){}
    T.sel=k;
  });
  tiersHost.addEventListener('dragover',function(e){
    var row=e.target.closest&&e.target.closest('.tr-row,.tr-pool');if(!row)return;
    e.preventDefault();row.classList.add('over');
  });
  tiersHost.addEventListener('dragleave',function(e){
    var row=e.target.closest&&e.target.closest('.tr-row,.tr-pool');if(row)row.classList.remove('over');
  });
  tiersHost.addEventListener('drop',function(e){
    var row=e.target.closest&&e.target.closest('.tr-row,.tr-pool');if(!row)return;
    e.preventDefault();row.classList.remove('over');
    var k=T.sel;try{k=e.dataTransfer.getData('text/plain')||k;}catch(err){}
    if(k)tierPlace(k,row.getAttribute('data-row')||'pool');
  });
  tiersHost.addEventListener('click',function(e){
    var tg=e.target.closest&&e.target.closest('[data-tg]');
    if(tg){T.game=tg.getAttribute('data-tg');tiersSave();renderTiers();return;}
    var act=e.target.closest&&e.target.closest('[data-tr]');
    if(act){
      var a=act.getAttribute('data-tr');
      if(a==='shuffle'){T.pool=shuffle(T.pool);renderTiers();}
      else if(a==='reset'){T.rows={S:[],A:[],B:[],C:[],D:[]};T.pool=CAT.map(function(c){return c.id;});T.sel=null;tiersSave();renderTiers();}
      else if(a==='export'){exportTierPng();}
      return;
    }
    var row=e.target.closest&&e.target.closest('.tr-row,.tr-pool');
    var ch=e.target.closest&&e.target.closest('[data-chip]');
    if(ch&&row){
      var k=ch.getAttribute('data-chip');
      if(T.sel===k){T.sel=null;renderTiers();}
      else if(T.sel){tierPlace(T.sel,row.getAttribute('data-row')||'pool');}
      else{T.sel=k;renderTiers();}
      return;
    }
    if(row&&T.sel)tierPlace(T.sel,row.getAttribute('data-row')||'pool');
  });
  tiersHost.addEventListener('dblclick',function(e){
    var ch=e.target.closest&&e.target.closest('[data-chip]');
    if(ch)tierPlace(ch.getAttribute('data-chip'),'pool');
  });
}
function rrPath(ctx,x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
}
var _imgCache={};
function loadImgEl(url,cors){
  if(!url)return Promise.resolve(null);
  var key=url+(cors===false?'!nc':'!c');
  if(_imgCache[key])return _imgCache[key];
  _imgCache[key]=new Promise(function(res){
    var im=new Image();if(cors!==false)im.crossOrigin='anonymous';
    im.onload=function(){res(im);};im.onerror=function(){res(null);};
    im.src=url;
  });
  return _imgCache[key];
}
function exportTierPng(){
  return ensureCatImages().then(function(){
    var useImg=true;
    function draw(){
      var W=1240,pad=38,labelW=108,gap=14,chipW=150,imgH=118,nameH=34;
      var perRow=Math.max(1,Math.floor((W-pad*2-labelW-gap)/(chipW+gap)));
      var rowsInfo=TRO.map(function(r){
        var n=(T.rows[r]||[]).length;var lines=Math.max(1,Math.ceil(n/perRow));
        return {r:r,n:n,lines:lines,h:lines*(imgH+nameH+8)+(lines-1)*gap+18};
      });
      var titleH=104;
      var H=pad+titleH+rowsInfo.reduce(function(s,x){return s+x.h+12;},0)+pad;
      var cv=document.createElement('canvas');cv.width=W;cv.height=H;
      var ctx=cv.getContext('2d');
      ctx.fillStyle='#fbf3df';ctx.fillRect(0,0,W,H);
      ctx.strokeStyle='#171221';ctx.lineWidth=10;rrPath(ctx,14,14,W-28,H-28,26);ctx.stroke();
      ctx.fillStyle='#33263d';ctx.textBaseline='alphabetic';ctx.textAlign='left';
      try{ctx.font='700 56px "Shantell Sans", sans-serif';}catch(e){}
      ctx.fillText(L('Мой тир-лист · Gacha Hub','My tier list · Gacha Hub'),pad+6,pad+62);
      ctx.strokeStyle='#e9b44c';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(pad+6,pad+78);ctx.lineTo(pad+430,pad+74);ctx.stroke();
      var y=pad+titleH;
      var labelCol={S:'#ff6b5e',A:'#e9b44c',B:'#2ec4b6',C:'#f2a7c3',D:'#9aa3ad'};
      return Promise.all(rowsInfo.map(function(info){
        var items=(T.rows[info.r]||[]).map(function(k){return CATBY[k];}).filter(Boolean);
        return Promise.all(items.map(function(c){return useImg?loadImgEl(imgOfCat(c,false)):Promise.resolve(null);}))
          .then(function(imgs){
            ctx.fillStyle=labelCol[info.r];rrPath(ctx,pad,y,labelW,info.h,12);ctx.fill();
            ctx.strokeStyle='#171221';ctx.lineWidth=4;ctx.stroke();
            ctx.fillStyle=info.r==='S'?'#fff7ea':'#241d2e';ctx.textAlign='center';
            try{ctx.font='700 54px "Shantell Sans", sans-serif';}catch(e){}
            ctx.fillText(info.r,pad+labelW/2,y+info.h/2+20);
            ctx.textAlign='left';
            items.forEach(function(c,i){
              var col=i%perRow,line=Math.floor(i/perRow);
              var x=pad+labelW+gap+col*(chipW+gap);
              var yy=y+9+line*(imgH+nameH+8+gap);
              ctx.fillStyle='#fffaf0';rrPath(ctx,x,yy,chipW,imgH+nameH,10);ctx.fill();
              ctx.strokeStyle='#171221';ctx.lineWidth=3;ctx.stroke();
              var im=imgs[i];
              if(im){
                var s=Math.max(chipW-12,1)/im.width;
                var sc=Math.max((chipW-12)/im.width,(imgH-8)/im.height);
                var dw=im.width*sc,dh=im.height*sc;
                ctx.save();rrPath(ctx,x+6,yy+5,chipW-12,imgH-8,7);ctx.clip();
                ctx.drawImage(im,x+6+(chipW-12-dw)/2,yy+5+(imgH-8-dh)*0.12,dw,dh);ctx.restore();
              }
              var nm=catName(c);
              ctx.fillStyle='#33263d';ctx.textAlign='center';
              try{ctx.font='26px "Caveat", cursive';}catch(e){}
              while(ctx.measureText(nm).width>chipW-14&&nm.length>4)nm=nm.slice(0,-2)+'…';
              ctx.fillText(nm,x+chipW/2,yy+imgH+nameH-8);
              ctx.textAlign='left';
            });
            y+=info.h+12;
          });
      })).then(function(){
        cv.toBlob(function(blob){
          if(!blob)throw new Error('canvas');
          var u=URL.createObjectURL(blob);var a=document.createElement('a');
          a.href=u;a.download='tier-list.png';document.body.appendChild(a);a.click();a.remove();
          setTimeout(function(){URL.revokeObjectURL(u);},1500);
          toast2(L('Тир-лист сохранён','Tier list saved'));
        },'image/png');
      });
    }
    return draw().catch(function(){
      useImg=false;
      return draw().catch(function(){toast2(L('Не удалось собрать PNG','Could not build the PNG'));});
    });
  });
}

/* ============================================================
   АРЕНА (#/arena)
   ============================================================ */
var AR={counts:lsGet('gh_arena_v1',{}),pair:null,locked:false,cloudT:null,booted:false};
function arenaSaveCloud(){
  var a=acc(),c=sbClient();
  if(!a||!a.loggedIn()||!c||!a.uid)return;
  clearTimeout(AR.cloudT);
  AR.cloudT=setTimeout(function(){
    c.from('saves').upsert({user_id:a.uid(),key:'gh_arena_v1',value:JSON.stringify(AR.counts),updated_at:new Date().toISOString()},{onConflict:'user_id,key'})
     .then(function(r){if(r.error)console.warn('[arena] cloud save',r.error.message);});
  },700);
}
function arenaLoadCloud(){
  var a=acc(),c=sbClient();
  if(!a||!a.loggedIn()||!c)return Promise.resolve();
  var req; try{req=c.from('saves').select('value').eq('key','gh_arena_v1').maybeSingle();}catch(e){return Promise.resolve();}
  return req.then(function(r){
    if(r&&r.data&&r.data.value){
      var cloud={};try{cloud=JSON.parse(r.data.value);}catch(e){}
      Object.keys(cloud).forEach(function(k){
        var cur=AR.counts[k]||{w:0,l:0};var cl=cloud[k]||{};
        AR.counts[k]={w:Math.max(cur.w||0,cl.w||0),l:Math.max(cur.l||0,cl.l||0)};
      });
      lsSet('gh_arena_v1',AR.counts);
    }
  }).catch(function(){});
}
function arenaPick(){
  var pool=AR.pool&&AR.pool.length?AR.pool:withImg(CAT,true);if(pool.length<2)return null;
  var c1=rnd(pool),c2=null,tries=0;
  while(!c2&&tries<40){
    tries++;
    if(Math.random()<0.55){var others=pool.filter(function(c){return c.game!==c1.game;});c2=rnd(others);}
    else c2=rnd(pool);
    if(c2&&c2.id===c1.id)c2=null;
  }
  if(!c2)return null;
  return [c1,c2];
}
function arenaCard(c,idx){
  return '<button type="button" class="ar-card" data-ar="'+idx+'" aria-label="'+esc(catName(c))+'">'
    +'<div class="ar-art"><img src="'+esc(hiHero(c))+'" alt="" onerror="this.remove()"></div>'
    +'<h3>'+esc(catName(c))+'</h3><div class="ar-sub">'+esc(GTITLE[c.game])+' · '+esc(c.el||'')+(c.r==='top'?' · ★':'')+'</div></button>';
}
function renderArena(){
  var host=document.getElementById('arena-host');if(!host)return;
  return ensureCatImages().then(function(){
    return playablePool(true).then(function(p){AR.pool=p;}).then(function(){return arenaLoadCloud();}).then(function(){
      var body=secHead(host,L('Арена голосов','Voting arena'),L('Кто любимее?','Who wins?'),
        L('Два героя — один клик. Ваш зачёт хранится в браузере, а если вы вошли в аккаунт — ещё и в облаке, и синхронизируется между устройствами.','Two heroes — one click. Your tally lives in your browser, and in the cloud if you are signed in, syncing across devices.'));
      AR.pair=arenaPick();AR.locked=false;
      body.innerHTML='<div class="ar-stage">'
        +(AR.pair?arenaCard(AR.pair[0],0):'')
        +'<div class="ar-vs">VS</div>'
        +(AR.pair?arenaCard(AR.pair[1],1):'')
        +'</div>'
        +arenaBoardHtml();
    });
  });
}
function arenaBoardHtml(){
  var total=0;Object.keys(AR.counts).forEach(function(k){total+=(AR.counts[k].w||0)+(AR.counts[k].l||0);});
  var rows=Object.keys(AR.counts).map(function(k){return {c:CATBY[k],v:AR.counts[k]};})
    .filter(function(x){return x.c&&(x.v.w||0)>0;})
    .sort(function(a,b){return (b.v.w-a.v.w)||(((b.v.w/(b.v.w+b.v.l||1)))-(a.v.w/(a.v.w+a.v.l||1)));})
    .slice(0,8);
  var medal=['🥇','🥈','🥉'];
  return '<div class="ar-board"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><h3 style="flex:1">'+esc(L('Ваш топ защитников','Your champions board'))+'</h3>'
    +'<span class="pg-stat">'+esc(L('Голосов','Votes'))+': <b>'+total+'</b></span>'
    +(total?'<button type="button" class="nx-btn small ghost" data-ar-reset>'+esc(L('Сбросить зачёт','Reset tally'))+'</button>':'')
    +'</div>'
    +(rows.length?rows.map(function(x,i){
        var t=x.v.w+x.v.l;var wr=t?Math.round(100*x.v.w/t):0;
        return '<div class="ar-line"><span class="ar-pos">'+(medal[i]||(i+1))+'</span><img src="'+esc(imgOfCat(x.c,false))+'" alt="" onerror="this.remove()"><span class="ar-nm">'+esc(catName(x.c))+' <small style="color:var(--hd-field-muted)">· '+esc(GTITLE[x.c.game])+'</small></span><span class="ar-wr">'+x.v.w+' ✓ · '+wr+'%</span></div>';
      }).join('')
      :'<p class="nx-note">'+esc(L('Пока пусто — нажмите на первого героя, чтобы начать голосование.','Empty for now — tap the first hero to start voting.'))+'</p>')
    +'</div>';
}
function arenaVote(idx){
  var host=document.getElementById('arena-host');if(!host||AR.locked||!AR.pair)return;
  AR.locked=true;
  var win=AR.pair[idx],lose=AR.pair[1-idx];
  AR.counts[win.id]={w:((AR.counts[win.id]||{}).w||0)+1,l:(AR.counts[win.id]||{}).l||0};
  AR.counts[lose.id]={w:(AR.counts[lose.id]||{}).w||0,l:((AR.counts[lose.id]||{}).l||0)+1};
  lsSet('gh_arena_v1',AR.counts);arenaSaveCloud();
  $$('.ar-card',host).forEach(function(el,i){
    el.classList.add(i===idx?'win':'lose');
  });
  setTimeout(function(){
    AR.pair=arenaPick();AR.locked=false;
    var st=$('.ar-stage',host);
    if(st)st.innerHTML=(AR.pair?arenaCard(AR.pair[0],0):'')+'<div class="ar-vs">VS</div>'+(AR.pair?arenaCard(AR.pair[1],1):'');
    var board=$('.ar-board',host);
    if(board){var tmp=document.createElement('div');tmp.innerHTML=arenaBoardHtml();board.replaceWith(tmp.firstChild);}
  },680);
}

/* ============================================================
   АТЕЛЬЕ ОБОЕВ (#/wallpapers)
   ============================================================ */
var WP={game:'genshin',charId:null,size:'phone',title:'',sub:'',bg:'wash',bgColor:'#2f6db3',frame:'ink',tape:true,caption:'ribbon',font:'marker',scale:1,fx:0,fy:0,rot:0,blur:26,vignette:true,q:'',preset:'none',bright:100,contrast:100,satur:100,hue:0,gray:0,sepia:0,invert:0,outline:'none',pattern:'none',grain:false,sticker:'',format:'png'};
var WP_SIZES={phone:{w:1080,h:1920},story:{w:1080,h:1350},avatar:{w:1080,h:1080},desktop:{w:1920,h:1080},qhd:{w:2560,h:1440},tablet:{w:2048,h:2732}};
var WP_PAL={genshin:['#10294d','#2f6db3','#f2c14e'],zzz:['#101010','#3d3410','#ffe600'],nte:['#1c0b33','#5b2a86','#ffd400']};
function wpPool(){
  return CAT.filter(function(c){
    return c.game===WP.game&&imgOfCat(c,false)&&(!WP.q||catName(c).toLowerCase().indexOf(WP.q.toLowerCase())>=0||c.en.toLowerCase().indexOf(WP.q.toLowerCase())>=0);
  });
}
function wpFontTitle(sz){return WP.font==='hand'?('700 '+Math.round(sz*1.28)+'px "Caveat", cursive'):('700 '+sz+'px "Shantell Sans", sans-serif');}
function wpFontSub(sz){return WP.font==='hand'?('700 '+sz+'px "Shantell Sans", sans-serif'):(sz+'px "Caveat", cursive');}
function wpChips(attr,cur,opts){
  return opts.map(function(o){return '<button type="button" class="nx-chipbtn'+(cur===o[0]?' on':'')+'" data-'+attr+'="'+o[0]+'">'+esc(o[1])+'</button>';}).join('');
}
function wpFilterStr(){
  var s='brightness('+WP.bright+'%) contrast('+WP.contrast+'%) saturate('+WP.satur+'%) hue-rotate('+WP.hue+'deg)';
  if(WP.gray)s+=' grayscale(100%)';
  if(WP.sepia)s+=' sepia(60%)';
  if(WP.invert)s+=' invert(92%) hue-rotate(180deg)';
  return s;
}
function wpApplyPreset(name){
  WP.preset=name;WP.bright=100;WP.contrast=100;WP.satur=100;WP.hue=0;WP.gray=0;WP.sepia=0;WP.invert=0;
  if(name==='mono'){WP.gray=1;WP.contrast=115;WP.bright=103;}
  else if(name==='sepia'){WP.sepia=1;WP.satur=115;WP.hue=-6;}
  else if(name==='warm'){WP.sepia=1;WP.satur=125;WP.hue=-8;WP.bright=104;}
  else if(name==='cold'){WP.hue=18;WP.satur=112;WP.bright=106;}
  else if(name==='vivid'){WP.satur=170;WP.contrast=112;}
  else if(name==='neon'){WP.satur=185;WP.hue=45;WP.contrast=118;}
  else if(name==='invert'){WP.invert=1;}
}
function wpDrawPattern(ctx,W,H){
  ctx.save();
  if(WP.pattern==='dots'){
    ctx.fillStyle='rgba(255,255,255,.10)';
    var sp=W*0.055,r=Math.max(2,W*0.006),row=0;
    for(var y=sp*0.5;y<H;y+=sp,row++){for(var x=sp*0.5+(row%2?sp/2:0);x<W;x+=sp){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}}
  }else if(WP.pattern==='stripes'){
    ctx.strokeStyle='rgba(255,255,255,.07)';ctx.lineWidth=Math.max(2,W*0.01);
    var sp2=W*0.06;ctx.beginPath();
    for(var x=-H;x<W;x+=sp2){ctx.moveTo(x,0);ctx.lineTo(x+H*0.35,H);}
    ctx.stroke();
  }else if(WP.pattern==='grid'){
    ctx.strokeStyle='rgba(255,255,255,.08)';ctx.lineWidth=2;
    var sp3=W*0.07;ctx.beginPath();
    for(var gx=sp3;gx<W;gx+=sp3){ctx.moveTo(gx,0);ctx.lineTo(gx,H);}
    for(var gy=sp3;gy<H;gy+=sp3){ctx.moveTo(0,gy);ctx.lineTo(W,gy);}
    ctx.stroke();
  }
  ctx.restore();
}
function wpDrawGrain(ctx,W,H){
  var seed=1234567;
  function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
  ctx.save();var n=Math.round(W*H/900);
  for(var i=0;i<n;i++){ctx.fillStyle=rnd()>0.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.06)';ctx.fillRect(rnd()*W,rnd()*H,2,2);}
  ctx.restore();
}
function clampN(v,a,b){return Math.max(a,Math.min(b,v));}
function syncWpSlider(id,val){var el=document.getElementById(id);if(el)el.value=val;}
function renderWall(){
  var host=document.getElementById('wall-host');if(!host)return;
  return ensureCatImages().then(function(){
    if(!WP.charId||!CATBY[WP.charId]||CATBY[WP.charId].game!==WP.game){
      var pool=CAT.filter(function(c){return c.game===WP.game&&imgOfCat(c,true);});
      WP.charId=(WP.game==='genshin'&&findCat('Furina','genshin'))?'genshin:Furina':(pool[0]?pool[0].id:null);
    }
    var body=secHead(host,L('Мастерская картинок','Picture studio'),L('Ателье обоев','Wallpaper atelier'),
      L('Выберите героя и формат, настройте картинку ползунками — героя можно тягать прямо по холсту, — и скачайте готовые обои с рисованной рамкой хаба.','Pick a hero and a format, tune the picture with sliders — drag the hero right on the canvas — and download finished wallpaper with the hub’s hand-drawn frame.'));
    var tabs=[['genshin','Genshin'],['zzz','Zenless'],['nte','NTE']];
    function slider(id,label,min,max,val){
      return '<div><label>'+esc(label)+'</label><input type="range" class="nx-range" id="'+id+'" min="'+min+'" max="'+max+'" value="'+val+'"></div>';
    }
    body.innerHTML='<div class="wp-layout"><div class="nx-panel wp-ctrl">'
      +'<div><label>'+esc(L('Пресеты стиля','Style presets'))+'</label><span class="nx-chips">'
      +'<button type="button" class="nx-chipbtn" data-wpstyle="polaroid">'+esc(L('Полароид','Polaroid'))+'</button>'
      +'<button type="button" class="nx-chipbtn" data-wpstyle="neon">'+esc(L('Неон','Neon'))+'</button>'
      +'<button type="button" class="nx-chipbtn" data-wpstyle="mono">'+esc(L('Монохром','Mono'))+'</button>'
      +'<button type="button" class="nx-chipbtn" data-wpstyle="sticker">'+esc(L('Стикер','Sticker'))+'</button>'
      +'<button type="button" class="nx-chipbtn" data-wpstyle="evening">'+esc(L('Тёплый вечер','Warm evening'))+'</button></span></div>'
      +'<div><label>'+esc(L('Игра','Game'))+'</label><span class="nx-chips">'+tabs.map(function(t){return '<button type="button" class="nx-chipbtn'+(WP.game===t[0]?' on':'')+'" data-wpg="'+t[0]+'">'+esc(t[1])+'</button>';}).join('')+'</span></div>'
      +'<div><label>'+esc(L('Поиск героя','Search hero'))+'</label><input class="nx-field" id="wp-q" type="search" value="'+esc(WP.q)+'" placeholder="'+esc(L('Имя героя…','Hero name…'))+'"></div>'
      +'<div><label>'+esc(L('Герой','Hero'))+'</label><div class="wp-pick" id="wp-pick"></div>'
      +'<button type="button" class="nx-btn small ghost" id="wp-dice" style="margin-top:8px">🎲 '+esc(L('Случайный герой','Random hero'))+'</button></div>'
      +'<div><label>'+esc(L('Формат','Format'))+'</label><select class="nx-field" id="wp-size">'
      +'<option value="phone">'+esc(L('Телефон 9:16','Phone 9:16'))+'</option>'
      +'<option value="story">'+esc(L('Пост 4:5','Post 4:5'))+'</option>'
      +'<option value="avatar">'+esc(L('Аватар 1:1','Avatar 1:1'))+'</option>'
      +'<option value="desktop">'+esc(L('Десктоп 16:9','Desktop 16:9'))+'</option>'
      +'<option value="qhd">'+esc(L('Десктоп QHD 16:9','Desktop QHD 16:9'))+'</option>'
      +'<option value="tablet">'+esc(L('Планшет 3:4','Tablet 3:4'))+'</option></select></div>'
      +'<div><label>'+esc(L('Подпись (пусто — имя героя)','Caption (empty = hero name)'))+'</label><input class="nx-field" id="wp-title" maxlength="28" value="'+esc(WP.title)+'" placeholder="'+esc(L('Мои обои','My wallpaper'))+'"></div>'
      +'<div><label>'+esc(L('Подзаголовок','Subtitle'))+'</label><input class="nx-field" id="wp-sub" maxlength="40" value="'+esc(WP.sub)+'" placeholder="'+esc(L('игра · стихия','game · element'))+'"></div>'
      +'<div><label>'+esc(L('Стикер-текст','Sticker text'))+'</label><input class="nx-field" id="wp-sticker" maxlength="18" value="'+esc(WP.sticker)+'" placeholder="'+esc(L('например: ЛЕГЕНДА!','e.g. LEGEND!'))+'"></div>'
      +'<div><label>'+esc(L('Фон','Background'))+'</label><span class="nx-chips">'+wpChips('wpb',WP.bg,[['wash',L('Арт-градиент','Art wash')],['grad',L('Градиент','Gradient')],['solid',L('Заливка','Solid')],['cover',L('Арт целиком','Full art')]])+'</span></div>'
      +'<div><label>'+esc(L('Узор фона','Background pattern'))+'</label><span class="nx-chips">'+wpChips('wppat',WP.pattern,[['none',L('Нет','None')],['dots',L('Горошек','Dots')],['stripes',L('Полоски','Stripes')],['grid',L('Сетка','Grid')]])+'</span></div>'
      +'<div><label>'+esc(L('Цвет заливки','Solid color'))+'</label><input type="color" id="wp-color" class="nx-field" value="'+esc(WP.bgColor)+'" style="padding:4px;height:44px"></div>'
      +slider('wp-blur',L('Размытие фона арта','Background blur'),0,50,WP.blur)
      +'<div><label>'+esc(L('Фильтр','Filter'))+'</label><span class="nx-chips">'+wpChips('wpfilt',WP.preset,[['none',L('Оригинал','Original')],['mono',L('Монохром','Mono')],['sepia',L('Сепия','Sepia')],['warm',L('Тёплый','Warm')],['cold',L('Холодный','Cold')],['vivid',L('Яркий','Vivid')],['neon',L('Неон','Neon')],['invert',L('Инверсия','Invert')]])+'</span></div>'
      +slider('wp-bright',L('Яркость','Brightness'),50,150,WP.bright)
      +slider('wp-contrast',L('Контраст','Contrast'),50,150,WP.contrast)
      +slider('wp-satur',L('Насыщенность','Saturation'),0,200,WP.satur)
      +slider('wp-hue',L('Оттенок','Hue'),-180,180,WP.hue)
      +'<div><label>'+esc(L('Рамка','Frame'))+'</label><span class="nx-chips">'+wpChips('wpf',WP.frame,[['ink',L('Двойная','Double')],['thin',L('Тонкая','Thin')],['polaroid',L('Полароид','Polaroid')],['none',L('Без рамки','None')]])+'</span></div>'
      +'<div><label>'+esc(L('Контур героя','Hero outline'))+'</label><span class="nx-chips">'+wpChips('wpo',WP.outline,[['none',L('Нет','None')],['white',L('Белый','White')],['ink',L('Чёрный','Black')],['gold',L('Золотой','Gold')]])+'</span></div>'
      +'<div><label>'+esc(L('Отделка','Finish'))+'</label><span class="nx-chips">'
      +'<button type="button" class="nx-chipbtn'+(WP.tape?' on':'')+'" data-wpt="tape">'+esc(L('Скотч','Tape'))+'</button>'
      +'<button type="button" class="nx-chipbtn'+(WP.vignette?' on':'')+'" data-wpt="vignette">'+esc(L('Виньетка','Vignette'))+'</button>'
      +'<button type="button" class="nx-chipbtn'+(WP.grain?' on':'')+'" data-wpt="grain">'+esc(L('Зерно','Grain'))+'</button></span></div>'
      +'<div><label>'+esc(L('Подпись','Caption'))+'</label><span class="nx-chips">'+wpChips('wpcap',WP.caption,[['ribbon',L('Плашка','Ribbon')],['plain',L('Текст','Text')],['none',L('Нет','None')]])+'</span></div>'
      +'<div><label>'+esc(L('Шрифт подписи','Caption font'))+'</label><span class="nx-chips">'+wpChips('wpfnt',WP.font,[['marker',L('Маркерный','Marker')],['hand',L('Рукописный','Handwritten')]])+'</span></div>'
      +slider('wp-scale',L('Масштаб героя','Hero scale'),60,140,Math.round(WP.scale*100))
      +slider('wp-fx',L('Смещение ↔','Shift ↔'),-30,30,Math.round(WP.fx*100))
      +slider('wp-fy',L('Смещение ↕ (вниз +)','Shift ↕ (down +)'),-25,25,Math.round(WP.fy*100))
      +slider('wp-rot',L('Поворот героя','Hero tilt'),-12,12,WP.rot)
      +'<div><label>'+esc(L('Формат файла','File format'))+'</label><select class="nx-field" id="wp-fmt"><option value="png">PNG</option><option value="jpg">'+esc(L('JPG (легче)','JPG (lighter)'))+'</option></select></div>'
      +'<button type="button" class="nx-btn primary" id="wp-dl" style="justify-content:center">⬇ '+esc(L('Скачать PNG','Download PNG'))+'</button>'
      +'<p class="nx-note">'+esc(L('Картинка собирается прямо в браузере из артов хаба. Героя можно перетаскивать мышью или пальцем по холсту.','The image is composed right in your browser from hub art. Drag the hero on the canvas with mouse or finger.'))+'</p>'
      +'</div>'
      +'<div class="wp-preview"><canvas id="wp-canvas" width="1080" height="1920" aria-label="'+esc(L('Предпросмотр обоев','Wallpaper preview'))+'"></canvas></div>'
      +'</div>';
    $('#wp-size',body).value=WP.size;var fmtEl=$('#wp-fmt',body);if(fmtEl)fmtEl.value=WP.format;
    renderWpPick();
    attachWallDrag();
    drawWall();
  });
}
function renderWpPick(){
  var pick=document.getElementById('wp-pick');if(!pick)return;
  var pool=wpPool();
  pick.innerHTML=pool.length?pool.map(function(c){
    return '<button type="button" class="'+(WP.charId===c.id?'sel':'')+'" data-wpc="'+esc(c.id)+'" title="'+esc(catName(c))+'"><img src="'+esc(imgOfCat(c,false))+'" alt="" loading="lazy" onerror="this.parentNode.remove()"></button>';
  }).join(''):'<p class="nx-note" style="grid-column:1/-1">'+esc(L('Никого не нашлось','No one found'))+'</p>';
}
function drawCover(ctx,im,W,H){
  var sc=Math.max(W/im.width,H/im.height)*1.15;
  var dw=im.width*sc,dh=im.height*sc;
  ctx.drawImage(im,(W-dw)/2,(H-dh)/2,dw,dh);
}
function drawWallScene(ctx,W,H,hero,c){
  var pal=WP_PAL[WP.game]||WP_PAL.genshin;
  if(WP.bg==='solid'){
    ctx.fillStyle=WP.bgColor;ctx.fillRect(0,0,W,H);
    var rg=ctx.createRadialGradient(W*.3,H*.18,10,W*.3,H*.18,Math.max(W,H));
    rg.addColorStop(0,'rgba(255,255,255,.16)');rg.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=rg;ctx.fillRect(0,0,W,H);
  }else{
    var gr=ctx.createLinearGradient(0,0,W,H);
    gr.addColorStop(0,pal[0]);gr.addColorStop(.55,pal[1]);gr.addColorStop(1,pal[0]);
    ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
  }
  if(hero&&WP.bg==='cover'){
    ctx.save();try{ctx.filter=wpFilterStr();}catch(e){}
    drawCover(ctx,hero,W,H);ctx.restore();
    var lg=ctx.createLinearGradient(0,H*.5,0,H);
    lg.addColorStop(0,'rgba(8,6,14,0)');lg.addColorStop(1,'rgba(8,6,14,.52)');
    ctx.fillStyle=lg;ctx.fillRect(0,0,W,H);
  }
  if(hero&&WP.bg==='wash'){
    ctx.save();ctx.globalAlpha=.5;
    try{ctx.filter=wpFilterStr()+' blur('+WP.blur+'px)';}catch(e){}
    drawCover(ctx,hero,W,H);ctx.restore();
    ctx.fillStyle='rgba(10,8,18,.18)';ctx.fillRect(0,0,W,H);
  }
  if(WP.pattern!=='none')wpDrawPattern(ctx,W,H);
  if(WP.grain)wpDrawGrain(ctx,W,H);
  if(hero){
    var wide=(WP.size==='desktop'||WP.size==='qhd');
    var maxW=W*(wide?0.62:0.94),maxH=H*0.9;
    var sc2=Math.min(maxW/hero.width,maxH/hero.height)*WP.scale;
    var dw=hero.width*sc2,dh=hero.height*sc2;
    var cx=W/2+WP.fx*W,feetY=H*0.965+WP.fy*H;
    ctx.save();
    ctx.fillStyle='rgba(0,0,0,.34)';
    ctx.beginPath();ctx.ellipse(cx,H*0.958+WP.fy*H,Math.min(dw*.34,W*.3),Math.max(8,H*.02),0,0,Math.PI*2);ctx.fill();
    ctx.translate(cx,feetY);ctx.rotate(WP.rot*Math.PI/180);
    if(WP.outline!=='none'){
      var sil=document.createElement('canvas');sil.width=Math.max(2,Math.round(dw));sil.height=Math.max(2,Math.round(dh));
      var sctx=sil.getContext('2d');sctx.drawImage(hero,0,0,sil.width,sil.height);
      sctx.globalCompositeOperation='source-in';sctx.fillStyle=WP.outline==='white'?'#fffaf0':WP.outline==='ink'?'#171221':'#e9b44c';sctx.fillRect(0,0,sil.width,sil.height);
      var od=Math.max(4,W*0.008);
      [[-od,0],[od,0],[0,-od],[0,od],[-od,-od],[od,-od],[-od,od],[od,od]].forEach(function(o){ctx.drawImage(sil,-dw/2+o[0],-dh+o[1],dw,dh);});
    }
    ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=34;ctx.shadowOffsetX=12;ctx.shadowOffsetY=14;
    try{ctx.filter=wpFilterStr();}catch(e){}
    ctx.drawImage(hero,-dw/2,-dh,dw,dh);
    ctx.restore();
  }else{
    ctx.fillStyle='#fbf3df';ctx.textAlign='center';
    try{ctx.font='80px "Caveat", cursive';}catch(e){}
    ctx.fillText(L('Выберите героя слева','Pick a hero on the left'),W/2,H/2);
    ctx.textAlign='left';
  }
  if(WP.vignette){
    var vg=ctx.createRadialGradient(W/2,H*.42,Math.max(W,H)*.32,W/2,H*.5,Math.max(W,H)*.85);
    vg.addColorStop(0,'rgba(8,6,14,0)');vg.addColorStop(1,'rgba(8,6,14,.42)');
    ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  }
  if(c&&WP.caption!=='none'&&WP.frame!=='polaroid'){
    var title=(WP.title||'').trim()||catName(c);
    var sub=(WP.sub||'').trim()||(GTITLE[c.game]+(c.el?' · '+c.el:''));
    var tSize=Math.round(W*(WP.font==='hand'?0.068:0.072)),sSize=Math.round(W*0.045);
    if(WP.caption==='ribbon'){
      try{ctx.font=wpFontTitle(tSize);}catch(e){}
      var tw=ctx.measureText(title).width;
      try{ctx.font=wpFontSub(sSize);}catch(e){}
      var sw=ctx.measureText(sub).width;
      var bw=Math.min(W*0.9,Math.max(tw,sw)+W*0.09);
      var bh=tSize+sSize+W*0.055;
      var bx=W*0.07,by=H-bh-H*0.055;
      ctx.save();
      ctx.fillStyle='rgba(251,243,223,.96)';rrPath(ctx,bx,by,bw,bh,W*0.02);ctx.fill();
      ctx.strokeStyle='#171221';ctx.lineWidth=Math.max(4,W*0.006);ctx.stroke();
      ctx.textAlign='left';ctx.fillStyle='#33263d';
      try{ctx.font=wpFontTitle(tSize);}catch(e){}
      ctx.fillText(title,bx+W*0.045,by+tSize+W*0.014);
      ctx.fillStyle='#8a6d1f';
      try{ctx.font=wpFontSub(sSize);}catch(e){}
      ctx.fillText(sub,bx+W*0.045,by+tSize+sSize+W*0.03);
      ctx.restore();
    }else{
      var bx2=W*0.07,by2=H-H*0.055;
      ctx.save();ctx.textAlign='left';ctx.lineJoin='round';
      try{ctx.font=wpFontTitle(tSize);}catch(e){}
      ctx.strokeStyle='rgba(23,18,33,.7)';ctx.lineWidth=Math.max(5,W*0.01);
      ctx.strokeText(title,bx2,by2-sSize-W*0.02);ctx.fillStyle='#fbf3df';ctx.fillText(title,bx2,by2-sSize-W*0.02);
      try{ctx.font=wpFontSub(sSize);}catch(e){}
      ctx.strokeText(sub,bx2,by2);ctx.fillStyle='#ffd98a';ctx.fillText(sub,bx2,by2);
      ctx.restore();
    }
  }
}
function drawTape(ctx,W,topY,sx,sw){
  var tw2=W*0.2,th2=W*0.055;
  var pts=[[sx+W*0.1,topY+W*0.032,-0.5],[sx+sw-W*0.1,topY+W*0.032,0.5]];
  ctx.save();
  pts.forEach(function(t){
    ctx.save();ctx.translate(t[0],t[1]);ctx.rotate(t[2]);
    ctx.fillStyle='rgba(233,180,76,.92)';ctx.fillRect(-tw2/2,-th2/2,tw2,th2);
    ctx.strokeStyle='rgba(23,18,33,.5)';ctx.lineWidth=2;ctx.strokeRect(-tw2/2,-th2/2,tw2,th2);
    ctx.beginPath();
    for(var i=1;i<6;i++){ctx.moveTo(-tw2/2+i*tw2/6,-th2/2);ctx.lineTo(-tw2/2+i*tw2/6-6,th2/2);}
    ctx.strokeStyle='rgba(23,18,33,.35)';ctx.stroke();
    ctx.restore();
  });
  ctx.restore();
}
function drawWall(useImg){
  var cv=document.getElementById('wp-canvas');if(!cv)return Promise.resolve();
  var c=CATBY[WP.charId];var sz=WP_SIZES[WP.size]||WP_SIZES.phone;
  cv.width=sz.w;cv.height=sz.h;
  var W=sz.w,H=sz.h;
  var heroUrl=c?imgOfCat(c,true):'';
  return (useImg!==false&&heroUrl?loadImgEl(heroUrl):Promise.resolve(null)).then(function(hero){
    var sc=document.createElement('canvas');sc.width=W;sc.height=H;
    drawWallScene(sc.getContext('2d'),W,H,hero,c);
    var ctx=cv.getContext('2d');
    ctx.clearRect(0,0,W,H);
    var sceneTop=0,sceneX=0,sceneW=W;
    if(WP.frame==='polaroid'){
      ctx.fillStyle='#f7f1e3';ctx.fillRect(0,0,W,H);
      sceneX=Math.round(W*0.045);sceneTop=Math.round(W*0.04);sceneW=W-2*sceneX;
      var sceneH=H-sceneTop-Math.round(W*0.17);
      ctx.drawImage(sc,sceneX,sceneTop,sceneW,sceneH);
      ctx.strokeStyle='#171221';ctx.lineWidth=Math.max(4,W*0.008);ctx.strokeRect(sceneX,sceneTop,sceneW,sceneH);
      if(c&&WP.caption!=='none'){
        var title=(WP.title||'').trim()||catName(c);
        var sub=(WP.sub||'').trim()||(GTITLE[c.game]+(c.el?' · '+c.el:''));
        ctx.textAlign='center';ctx.fillStyle='#33263d';
        try{ctx.font=wpFontTitle(Math.round(W*0.06));}catch(e){}
        ctx.fillText(title,W/2,sceneTop+sceneH+W*0.088);
        ctx.fillStyle='#8a6d1f';
        try{ctx.font=wpFontSub(Math.round(W*0.042));}catch(e){}
        ctx.fillText(sub,W/2,sceneTop+sceneH+W*0.138);
        ctx.textAlign='left';
      }
    }else{
      ctx.drawImage(sc,0,0);
      if(WP.frame==='ink'){
        ctx.save();
        ctx.strokeStyle='#171221';ctx.lineWidth=Math.max(10,W*0.014);rrPath(ctx,W*0.024,H*0.016,W*0.952,H*0.968,W*0.035);ctx.stroke();
        ctx.strokeStyle='rgba(233,180,76,.9)';ctx.lineWidth=Math.max(3,W*0.004);rrPath(ctx,W*0.048,H*0.032,W*0.904,H*0.936,W*0.026);ctx.stroke();
        ctx.restore();
      }else if(WP.frame==='thin'){
        ctx.save();ctx.strokeStyle='#e9b44c';ctx.lineWidth=Math.max(4,W*0.007);rrPath(ctx,W*0.03,H*0.02,W*0.94,H*0.96,W*0.03);ctx.stroke();ctx.restore();
      }
    }
    if(WP.tape&&WP.frame!=='none')drawTape(ctx,W,sceneTop,sceneX,sceneW);
    if(WP.sticker&&WP.sticker.trim()){
      var stTxt=WP.sticker.trim();ctx.save();
      try{ctx.font='700 '+Math.round(W*0.05)+'px "Caveat", cursive';}catch(e){}
      var swd=ctx.measureText(stTxt).width+W*0.05;
      ctx.translate(Math.max(W*0.11,swd/2+W*0.02),sceneTop+H*0.045);ctx.rotate(-0.1);
      ctx.fillStyle='#ff6b5e';rrPath(ctx,-swd/2,-W*0.04,swd,W*0.075,Math.max(6,W*0.015));ctx.fill();
      ctx.strokeStyle='#171221';ctx.lineWidth=Math.max(3,W*0.005);ctx.stroke();
      ctx.fillStyle='#fff7ea';ctx.textAlign='center';ctx.fillText(stTxt,0,W*0.035);
      ctx.restore();ctx.textAlign='left';
    }
    cv._dirty=true;
  });
}
function attachWallDrag(){
  var cv=document.getElementById('wp-canvas');if(!cv||cv._drag)return;cv._drag=true;
  var drag=null,raf=false;
  function redraw(){if(raf)return;raf=true;requestAnimationFrame(function(){raf=false;drawWall();});}
  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,fx:WP.fx,fy:WP.fy};try{cv.setPointerCapture(e.pointerId);}catch(err){}cv.style.cursor='grabbing';});
  cv.addEventListener('pointermove',function(e){
    if(!drag)return;var r=cv.getBoundingClientRect();
    WP.fx=clampN(drag.fx+(e.clientX-drag.x)/Math.max(1,r.width),-0.45,0.45);
    WP.fy=clampN(drag.fy+(e.clientY-drag.y)/Math.max(1,r.height),-0.4,0.4);
    syncWpSlider('wp-fx',Math.round(WP.fx*100));syncWpSlider('wp-fy',Math.round(WP.fy*100));
    redraw();
  });
  function end(){drag=null;cv.style.cursor='grab';}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
}
function wpDownload(){
  var cv=document.getElementById('wp-canvas');if(!cv)return;
  function doSave(blob){
    var u=URL.createObjectURL(blob);var a=document.createElement('a');
    a.href=u;a.download='gacha-hub-wallpaper.'+(WP.format==='jpg'?'jpg':'png');document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(u);},1500);
    toast2(L('Обои сохранены','Wallpaper saved'));
  }
  function save2(){try{cv.toBlob(function(b){if(b)doSave(b);else toast2(L('Не удалось собрать PNG','Could not build the PNG'));},(WP.format==='jpg'?'image/jpeg':'image/png'),0.92);}catch(e){toast2(L('Не удалось собрать PNG','Could not build the PNG'));}}
  function save(){
    try{cv.toBlob(function(blob){if(!blob)drawWall(false).then(save2);else doSave(blob);},(WP.format==='jpg'?'image/jpeg':'image/png'),0.92);}
    catch(err){drawWall(false).then(save2);}
  }
  drawWall(true).then(save);
}

/* ============================================================
   Роутинг и глобальные обработчики
   ============================================================ */
function curRoute(){return (location.hash||'#/home').replace(/^#\/?/,'').split('/')[0];}
function applyStaticLang(){
  $$('[data-gh-ru]').forEach(function(el){
    el.textContent=RU()?el.getAttribute('data-gh-ru'):el.getAttribute('data-gh-en');
  });
}
function routeSections(){
  applyStaticLang();
  var r=curRoute();
  if(r==='play')renderPlay();
  else if(r==='tiers')renderTiers();
  else if(r==='arena')renderArena();
  else if(r==='wallpapers')renderWall();
}
window.addEventListener('hashchange',routeSections);

/* play: делегирование на хосте */
var playHost=document.getElementById('play-host');
if(playHost){
  playHost.addEventListener('click',function(e){
    var nav=e.target.closest&&e.target.closest('[data-pg]');
    var opt=e.target.closest&&e.target.closest('[data-pg-opt]');
    var pers=e.target.closest&&e.target.closest('[data-pers]');
    var mem=e.target.closest&&e.target.closest('.pg-mcard');
    if(opt){answerGuess(Number(opt.getAttribute('data-pg-opt')));return;}
    if(pers){answerPersona(Number(pers.getAttribute('data-pers')));return;}
    if(mem){memFlip(mem.getAttribute('data-uid'));return;}
    if(!nav)return;
    var a=nav.getAttribute('data-pg');
    if(a==='menu'){P.view='menu';P.target=null;renderPlay();}
    else if(a==='art'){P.view='guess';P.mode='art';P.score=0;P.streak=0;P._retry=0;P.target=null;renderPlay();}
    else if(a==='memory'){P.view='memory';P.score=0;P.streak=0;renderPlay();}
    else if(a==='memory-restart'){P.mem=null;renderMemory(true);}
    else if(a==='persona'){P.view='persona';P.persStep=0;P.persScores={};renderPlay();}
    else if(a==='persona-restart'){P.persStep=0;P.persScores={};renderPersona();}
  });
}
/* arena: делегирование */
var arenaHost=document.getElementById('arena-host');
if(arenaHost){
  arenaHost.addEventListener('click',function(e){
    var rst=e.target.closest&&e.target.closest('[data-ar-reset]');
    if(rst){AR.counts={};lsSet('gh_arena_v1',AR.counts);arenaSaveCloud();renderArena();return;}
    var c=e.target.closest&&e.target.closest('[data-ar]');
    if(c)arenaVote(Number(c.getAttribute('data-ar')));
  });
}
document.addEventListener('keydown',function(e){
  if(curRoute()!=='arena'||AR.locked||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='1')arenaVote(0);
  else if(e.key==='2')arenaVote(1);
});
/* wallpaper: делегирование */
var wallHost=document.getElementById('wall-host');
if(wallHost){
  wallHost.addEventListener('click',function(e){
    var g=e.target.closest&&e.target.closest('[data-wpg]');
    if(g){WP.game=g.getAttribute('data-wpg');WP.q='';WP.charId=null;renderWall();return;}
    var pc=e.target.closest&&e.target.closest('[data-wpc]');
    if(pc){WP.charId=pc.getAttribute('data-wpc');renderWpPick();drawWall();return;}
    var bm=e.target.closest&&e.target.closest('[data-wpb]');
    if(bm){WP.bg=bm.getAttribute('data-wpb');renderWall();return;}
    var fr=e.target.closest&&e.target.closest('[data-wpf]');
    if(fr){WP.frame=fr.getAttribute('data-wpf');renderWall();return;}
    var cp=e.target.closest&&e.target.closest('[data-wpcap]');
    if(cp){WP.caption=cp.getAttribute('data-wpcap');renderWall();return;}
    var fn=e.target.closest&&e.target.closest('[data-wpfnt]');
    if(fn){WP.font=fn.getAttribute('data-wpfnt');drawWall();return;}
    var tg=e.target.closest&&e.target.closest('[data-wpt]');
    if(tg){var t=tg.getAttribute('data-wpt');if(t==='tape')WP.tape=!WP.tape;else if(t==='grain')WP.grain=!WP.grain;else WP.vignette=!WP.vignette;renderWall();return;}
    if(e.target.closest&&e.target.closest('#wp-dice')){var pool=wpPool();if(pool.length){WP.charId=rnd(pool).id;renderWpPick();drawWall();}return;}
    var fp=e.target.closest&&e.target.closest('[data-wpfilt]');
    if(fp){wpApplyPreset(fp.getAttribute('data-wpfilt'));renderWall();return;}
    var po=e.target.closest&&e.target.closest('[data-wpo]');
    if(po){WP.outline=po.getAttribute('data-wpo');renderWall();return;}
    var pt2=e.target.closest&&e.target.closest('[data-wppat]');
    if(pt2){WP.pattern=pt2.getAttribute('data-wppat');renderWall();return;}
    var sty=e.target.closest&&e.target.closest('[data-wpstyle]');
    if(sty){
      var sn=sty.getAttribute('data-wpstyle');
      if(sn==='polaroid'){WP.frame='polaroid';WP.tape=true;}
      else if(sn==='neon'){wpApplyPreset('neon');WP.bg='grad';WP.frame='thin';}
      else if(sn==='mono'){wpApplyPreset('mono');}
      else if(sn==='sticker'){WP.outline='white';WP.caption='ribbon';WP.frame='ink';}
      else if(sn==='evening'){wpApplyPreset('warm');WP.bg='cover';WP.vignette=true;}
      renderWall();return;
    }
    if(e.target.closest&&e.target.closest('#wp-dl')){wpDownload();}
  });
  wallHost.addEventListener('change',function(e){
    if(e.target.id==='wp-size'){WP.size=e.target.value;drawWall();}
    else if(e.target.id==='wp-fmt'){WP.format=e.target.value;}
  });
  wallHost.addEventListener('input',function(e){
    var id=e.target.id;
    if(id==='wp-title'){WP.title=e.target.value;drawWall();}
    else if(id==='wp-sub'){WP.sub=e.target.value;drawWall();}
    else if(id==='wp-q'){WP.q=e.target.value;renderWpPick();}
    else if(id==='wp-color'){WP.bgColor=e.target.value;drawWall();}
    else if(id==='wp-bright'){WP.bright=Number(e.target.value);WP.preset='custom';drawWall();}
    else if(id==='wp-contrast'){WP.contrast=Number(e.target.value);WP.preset='custom';drawWall();}
    else if(id==='wp-satur'){WP.satur=Number(e.target.value);WP.preset='custom';drawWall();}
    else if(id==='wp-hue'){WP.hue=Number(e.target.value);WP.preset='custom';drawWall();}
    else if(id==='wp-sticker'){WP.sticker=e.target.value;drawWall();}
    else if(id==='wp-scale'){WP.scale=Number(e.target.value)/100;drawWall();}
    else if(id==='wp-fx'){WP.fx=Number(e.target.value)/100;drawWall();}
    else if(id==='wp-fy'){WP.fy=Number(e.target.value)/100;drawWall();}
    else if(id==='wp-rot'){WP.rot=Number(e.target.value);drawWall();}
    else if(id==='wp-blur'){WP.blur=Number(e.target.value);drawWall();}
  });
}
applyStaticLang();
routeSections();
var _ghLang=(typeof G!=='undefined'?G.lang:'ru');
setInterval(function(){
  var cur=(typeof G!=='undefined'?G.lang:'ru');
  if(cur!==_ghLang){
    _ghLang=cur;applyStaticLang();
    var r=curRoute();
    if(r==='play')renderPlay();else if(r==='tiers')renderTiers();else if(r==='arena')renderArena();else if(r==='wallpapers')renderWall();
  }
},900);
})();
