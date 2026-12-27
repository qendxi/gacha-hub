/* ============================================================
   Этап 13 — разделы без круток: #/play, #/feed, #/tiers, #/arena, #/wallpapers
   ============================================================ */
(function(){
'use strict';
var NEW=['play','feed','tiers','arena','wallpapers'];
var RU=function(){return !window.G || G.lang!=='en';};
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
var _pp={};
function playablePool(hero){
  var key=hero?'h':'c';if(_pp[key])return _pp[key];
  _pp[key]=(async function(){
    var cands=shuffle(CAT.filter(function(c){return !!imgOfCat(c,hero);}));
    var ok=[];var B=14;
    for(var i=0;i<cands.length&&ok.length<70;i+=B){
      var batch=cands.slice(i,i+B);
      var res=await Promise.all(batch.map(function(c){return loadImgEl(imgOfCat(c,hero));}));
      batch.forEach(function(c,idx){var im=res[idx];if(im&&im.naturalWidth>=200&&!(im.naturalWidth===300&&im.naturalHeight===171))ok.push(c);});
    }
    return ok.length?ok:withImg(CAT,hero);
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
  return ensureCatImages().then(function(){
    if(P.view==='menu'){
      var body=secHead(host,L('Игровая комната','Game room'),L('Мини-игры и квизы','Mini-games & quizzes'),
        L('Четыре занятия без единого примогема: угадывайте героев, собирайте пары и узнайте, кто вы из трёх миров.','Four activities without a single primogem: guess heroes, match pairs, and find out who you are among three worlds.'));
      body.innerHTML='<div class="pg-menu">'
        +pgCard('art','🎨',L('Угадай героя по арту','Guess the hero by art'),L('Показываем маленький кусочек арта — называете персонажа. Серия правильных ответов растит счёт и рекорд.','We show a tiny crop of the art — you name the character. Streaks build your score and best.'))
        +pgCard('game','🌍',L('Угадай игру','Guess the game'),L('Герой на экране — а из какой он игры? Genshin, ZZZ или NTE?','A hero on screen — which game are they from? Genshin, ZZZ or NTE?'))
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
  if(P.mode==='art'){
    P.opts=shuffle([P.target].concat(distractors(P.target,3)));
    P.origin={x:25+Math.floor(Math.random()*50),y:5+Math.floor(Math.random()*30)};
  }else{
    var games=shuffle(['genshin','zzz','nte']);
    P.opts=games;
  }
}
function renderGuess(){
  var host=document.getElementById('play-host');
  if(!P.target)newGuessRound();
  var title=P.mode==='art'?L('Угадай героя по арту','Guess the hero by art'):L('Угадай игру','Guess the game');
  var body=secHead(host,L('Мини-игры','Mini-games'),title,null);
  var isArt=P.mode==='art';
  var img=imgOfCat(P.target,isArt);
  var origin=isArt&&P.origin?('style="transform-origin:'+P.origin.x+'% '+P.origin.y+'%"'):'';
  var q=isArt?L('Кто это на арте?','Who is this in the art?'):L('Из какой игры этот герой?','Which game is this hero from?');
  body.innerHTML=pgHud()
    +'<p class="pg-q">'+esc(q)+'</p>'
    +'<div class="pg-art '+(isArt?'crop':'full')+'"><img src="'+esc(img)+'" alt="" '+origin+' onerror="this.remove()"></div>'
    +'<div class="pg-opts">'+P.opts.map(function(o,i){
        var lab=isArt?catName(o):GTITLE[o];
        return '<button type="button" class="pg-opt" data-pg-opt="'+i+'">'+esc(lab)+'</button>';
      }).join('')+'</div>';
}
function answerGuess(i){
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
   ЛЕНТА МАСТЕРСКОЙ (#/feed)
   ============================================================ */
var F={tpl:'all',sort:'new',q:'',shown:24,rows:[],byId:{},loaded:false};
function resolveRef(ref){
  if(!ref)return '';
  if(ref.indexOf('dsc:')===0&&typeof dscUrl==='function'){try{return dscUrl(ref)||'';}catch(e){return '';}}
  if(ref.indexOf('idb:')===0&&typeof idbUrl==='function'){try{return idbUrl(ref)||'';}catch(e){return '';}}
  return ref;
}
function coverItem(b){
  var items=(b&&b.items)||[];
  return items.filter(function(i){return i&&i.feat;})[0]||items.filter(function(i){return i&&i.r==='top';})[0]||items[0]||null;
}
function renderFeedShell(){
  var host=document.getElementById('feed-host');if(!host)return null;
  var body=secHead(host,L('Общая мастерская','Shared workshop'),L('Лента мастерской','Workshop feed'),
    L('Баннеры, опубликованные игроками. Смотреть можно без входа; оценки и скачивание — после входа.','Banners published by players. Browsing is free; ratings and downloads need sign-in.'));
  body.innerHTML='<div class="fd-tools">'
    +'<select class="nx-field" id="fd-tpl" aria-label="'+esc(L('Игра','Game'))+'">'
    +'<option value="all">'+esc(L('Все игры','All games'))+'</option>'
    +'<option value="genshin">Genshin Impact</option><option value="zzz">Zenless Zone Zero</option><option value="nte">Neverness to Everness</option></select>'
    +'<select class="nx-field" id="fd-sort" aria-label="'+esc(L('Сортировка','Sort'))+'">'
    +'<option value="new">'+esc(L('Сначала новые','Newest first'))+'</option>'
    +'<option value="pop">'+esc(L('Популярные','Most installed'))+'</option>'
    +'<option value="best">'+esc(L('Лучшие по рейтингу','Top rated'))+'</option></select>'
    +'<input class="nx-field" id="fd-q" type="search" placeholder="'+esc(L('Поиск баннера, автора или тега','Search banner, author or tag'))+'" aria-label="'+esc(L('Поиск','Search'))+'">'
    +'<button type="button" class="nx-btn" id="fd-refresh">'+esc(L('Обновить','Refresh'))+'</button></div>'
    +'<div class="fd-grid" id="fd-grid"><div class="nx-panel nx-empty"><span class="nx-spin"></span>'+esc(L('Загружаем ленту…','Loading feed…'))+'</div></div>'
    +'<div style="text-align:center;margin-top:18px"><button type="button" class="nx-btn" id="fd-more" hidden>'+esc(L('Показать ещё','Show more'))+'</button></div>'
    +'<div id="fd-modal-host"></div>';
  $('#fd-tpl',body).value=F.tpl;$('#fd-sort',body).value=F.sort;
  $('#fd-tpl',body).addEventListener('change',function(e){F.tpl=e.target.value;F.shown=24;loadFeed();});
  $('#fd-sort',body).addEventListener('change',function(e){F.sort=e.target.value;F.shown=24;loadFeed();});
  var deb=null;
  $('#fd-q',body).addEventListener('input',function(e){clearTimeout(deb);deb=setTimeout(function(){F.q=e.target.value.trim();F.shown=24;loadFeed();},350);});
  $('#fd-refresh',body).addEventListener('click',function(){loadFeed();});
  $('#fd-more',body).addEventListener('click',function(){F.shown+=24;loadFeed();});
  return body;
}
function feedCard(row){
  var b=row.banner||{};var it=coverItem(b);
  var img=it?resolveRef(it.img):'';
  if(!img&&it&&GTITLE[row.tpl]){var g=gameObj(row.tpl);if(g&&typeof imgOf==='function'){try{img=(imgOf(g,{n:it.n})||{}).card||'';}catch(e){}}}
  var bg=b.bg&&b.bg.indexOf('http')===0?('background-image:url('+b.bg+');background-size:cover;background-position:center;'):('background:'+(b.grad||'linear-gradient(120deg,#2e2542,#171221)'));
  var cnt=row.rating_count||0;
  var avg=row.rating_avg!=null?Number(row.rating_avg):(cnt&&row.rating_sum!=null?row.rating_sum/cnt:0);
  var rate=cnt?('★ '+avg.toFixed(1)+' · '+cnt):('★ —');
  var tags=(row.tags&&row.tags.length)?'<div class="fd-meta">'+esc(row.tags.map(function(t){return '#'+t;}).join(' '))+'</div>':'';
  return '<article class="fd-card"><div class="fd-cover" style="'+esc(bg)+'">'
    +(img?'<img src="'+esc(img)+'" alt="" loading="lazy" onerror="this.remove()">':'')
    +'<span class="nx-stamp">'+esc(L('ГОТОВО','READY'))+'</span>'
    +'<span class="fd-gametag">'+esc(GTITLE[row.tpl]||row.tpl||'')+(b.board72?' · 72':'')+'</span></div>'
    +'<div class="fd-body"><h3>'+esc(row.name||L('Без названия','Untitled'))+'</h3>'
    +'<div class="fd-meta">'+esc(row.owner_nick||L('Аноним','Anonymous'))+'</div>'
    +'<div class="fd-rate" data-fd-rate="'+esc(row.id)+'">'+esc(rate)+'</div>'+tags
    +'<div class="fd-actions">'
    +'<button type="button" class="nx-btn small" data-fd="det" data-id="'+esc(row.id)+'">'+esc(L('Подробнее','Details'))+'</button>'
    +'<button type="button" class="nx-btn small primary" data-fd="rate" data-id="'+esc(row.id)+'">★ '+esc(L('Оценить','Rate'))+'</button>'
    +'<button type="button" class="nx-btn small ghost" data-fd="json" data-id="'+esc(row.id)+'">JSON</button>'
    +'</div></div></article>';
}
function loadFeed(){
  var grid=document.getElementById('fd-grid');if(!grid)return;
  var c=sbClient();
  if(!c){
    grid.innerHTML='<div class="nx-panel nx-empty" style="grid-column:1/-1"><h3>'+esc(L('Онлайн недоступен','Online unavailable'))+'</h3><p class="nx-note">'+esc(L('Не удалось подключиться к мастерской. Проверьте сеть и попробуйте ещё раз.','Could not reach the workshop. Check your connection and try again.'))+'</p></div>';
    var m=document.getElementById('fd-more');if(m)m.hidden=true;return;
  }
  var cleanQ=F.q?F.q.replace(/[%(),{}]/g,'').trim():'';
  c.rpc('pub_catalog',{p_sort:F.sort||'new',p_tpl:F.tpl!=='all'?F.tpl:null,p_tag:null,p_author:null,p_q:cleanQ||null,p_limit:F.shown+1,p_offset:0})
   .then(function(res){
      if(res.error)throw res.error;
      var rows=res.data||[];var hasMore=rows.length>F.shown;rows=rows.slice(0,F.shown);
      F.rows=rows;rows.forEach(function(r){F.byId[r.id]=r;});
      grid.innerHTML=rows.length?rows.map(feedCard).join('')
        :'<div class="nx-panel nx-empty" style="grid-column:1/-1"><span class="nx-stamp">'+esc(L('ПУСТО','EMPTY'))+'</span><h3 style="margin-top:12px">'+esc(L('Лента пока пуста','The feed is empty so far'))+'</h3><p class="nx-note">'+esc(L('Опубликованных баннеров здесь пока нет. Загляните в мастерскую и опубликуйте свой — он появится в ленте после проверки.','No published banners here yet. Visit the workshop and publish yours — it will appear after moderation.'))+'</p><p style="margin-top:14px"><a class="nx-btn primary" href="#/custom">'+esc(L('В мастерскую баннеров','To the banner workshop'))+'</a></p></div>';
      var more=document.getElementById('fd-more');if(more)more.hidden=!hasMore;
   })
   .catch(function(e){
      grid.innerHTML='<div class="nx-panel nx-empty" style="grid-column:1/-1"><h3>'+esc(L('Не удалось загрузить ленту','Could not load the feed'))+'</h3><p class="nx-note">'+esc((e&&e.message)||e)+'</p></div>';
      var more=document.getElementById('fd-more');if(more)more.hidden=true;
   });
}
function feedDetail(id){
  var row=F.byId[id];if(!row)return;
  var host=document.getElementById('fd-modal-host');if(!host)return;
  var b=row.banner||{};var items=b.items||[];
  var g=gameObj(row.tpl);
  var itemsHtml=items.length?('<div class="fd-items">'+items.map(function(it){
      var src=resolveRef(it.img);
      if(!src&&g&&typeof imgOf==='function'){try{src=(imgOf(g,{n:it.n})||{}).card||'';}catch(e){}}
      var nm=(RU()&&it.ru)?it.ru:it.n;
      var rf=it.r==='top'?'5★':it.r==='mid'?(row.tpl==='genshin'?'4★':'A'):'';
      return '<div class="fd-item">'+(src?'<img src="'+esc(src)+'" alt="" loading="lazy" onerror="this.remove()">':'')+'<small>'+esc(nm)+(rf?' · '+esc(rf):'')+(it.feat?' · UP':'')+'</small></div>';
    }).join('')+'</div>'):'<p class="nx-note">'+esc(L('Состав не указан','Contents not specified'))+'</p>';
  host.innerHTML='<div class="fd-modal" data-fd-close><div class="fd-modal-box" role="dialog" aria-modal="true">'
    +'<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><div><h3>'+esc(row.name||'')+'</h3><div class="nx-note">'+esc(GTITLE[row.tpl]||row.tpl||'')+' · '+esc(row.owner_nick||'')+'</div></div>'
    +'<button type="button" class="nx-btn small ghost" data-fd-close-btn>✕</button></div>'
    +itemsHtml
    +'<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><button type="button" class="nx-btn primary" data-fd="rate" data-id="'+esc(row.id)+'">★ '+esc(L('Оценить на 5','Rate 5 stars'))+'</button>'
    +'<button type="button" class="nx-btn" data-fd="json" data-id="'+esc(row.id)+'">'+esc(L('Скачать JSON','Download JSON'))+'</button>'
    +'<a class="nx-btn ghost" href="#/custom">'+esc(L('Открыть мастерскую','Open workshop'))+'</a></div>'
    +'</div></div>';
}
function closeFeedModal(){var h=document.getElementById('fd-modal-host');if(h)h.innerHTML='';}
function needLogin(){toast2(L('Сначала войдите в аккаунт','Please sign in first'));}
function feedRate(id){
  var a=acc();var c=sbClient();
  if(!a||!a.loggedIn()||!c||!a.uid){needLogin();return;}
  c.from('pub_ratings').upsert({banner_id:id,user_id:a.uid(),stars:5},{onConflict:'banner_id,user_id'})
   .then(function(r){
      if(r.error)throw r.error;
      toast2(L('Оценка учтена ★','Rating counted ★'));
      return c.from('pub_banners').select('rating_sum,rating_count').eq('id',id).single();
   }).then(function(fr){
      var el=document.querySelector('[data-fd-rate="'+id+'"]');
      if(fr&&fr.data&&el){var cnt=fr.data.rating_count||0;var avg=cnt?(fr.data.rating_sum/cnt):0;el.textContent=cnt?('★ '+avg.toFixed(1)+' · '+cnt):'★ —';}
   }).catch(function(e){toast2(L('Не удалось оценить','Could not rate')+': '+((e&&e.message)||e));});
}
function feedJson(id){
  var a=acc();
  if(!a||!a.loggedIn()){needLogin();return;}
  var row=F.byId[id];if(!row)return;
  var blob=new Blob([JSON.stringify(row.banner,null,2)],{type:'application/json'});
  var u=URL.createObjectURL(blob);var dl=document.createElement('a');
  dl.href=u;dl.download=(row.name||'banner').replace(/[^\wа-яё-]+/gi,'-')+'.json';
  document.body.appendChild(dl);dl.click();dl.remove();
  setTimeout(function(){URL.revokeObjectURL(u);},1500);
}
document.addEventListener('click',function(e){
  var close=e.target.closest&&e.target.closest('[data-fd-close-btn]');
  if(close){closeFeedModal();return;}
  var m=e.target.classList&&e.target.classList.contains('fd-modal')?e.target:null;
  if(m){closeFeedModal();return;}
  var b=e.target.closest&&e.target.closest('[data-fd]');
  if(!b)return;
  var act=b.getAttribute('data-fd'),id=b.getAttribute('data-id');
  if(act==='det')feedDetail(id);
  else if(act==='rate')feedRate(id);
  else if(act==='json')feedJson(id);
});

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
function loadImgEl(url){
  if(!url)return Promise.resolve(null);
  if(_imgCache[url])return _imgCache[url];
  _imgCache[url]=new Promise(function(res){
    var im=new Image();im.crossOrigin='anonymous';
    im.onload=function(){res(im);};im.onerror=function(){res(null);};
    im.src=url;
  });
  return _imgCache[url];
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
    +'<div class="ar-art"><img src="'+esc(imgOfCat(c,true))+'" alt="" onerror="this.remove()"></div>'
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
var WP={game:'genshin',charId:null,size:'phone',title:'',bg:'art',frame:true,q:''};
var WP_SIZES={
  phone:{w:1080,h:1920},
  story:{w:1080,h:1350},
  avatar:{w:1080,h:1080},
  desktop:{w:1920,h:1080}
};
var WP_PAL={genshin:['#10294d','#2f6db3','#f2c14e'],zzz:['#101010','#3d3410','#ffe600'],nte:['#1c0b33','#5b2a86','#ffd400']};
function wpPool(){
  return CAT.filter(function(c){
    return c.game===WP.game&&imgOfCat(c,false)&&(!WP.q||catName(c).toLowerCase().indexOf(WP.q.toLowerCase())>=0||c.en.toLowerCase().indexOf(WP.q.toLowerCase())>=0);
  });
}
function renderWall(){
  var host=document.getElementById('wall-host');if(!host)return;
  return ensureCatImages().then(function(){
    if(!WP.charId||!CATBY[WP.charId]||CATBY[WP.charId].game!==WP.game){
      var pool=CAT.filter(function(c){return c.game===WP.game&&imgOfCat(c,true);});
      WP.charId=(findCat('Furina','genshin')&&WP.game==='genshin')?'genshin:Furina':(pool[0]?pool[0].id:null);
    }
    var body=secHead(host,L('Мастерская картинок','Picture studio'),L('Ателье обоев','Wallpaper atelier'),
      L('Выберите героя и формат, добавьте подпись — и скачайте готовые обои с рисованной рамкой хаба.','Pick a hero and a format, add a caption — and download finished wallpaper with the hub’s hand-drawn frame.'));
    var tabs=[['genshin','Genshin'],['zzz','Zenless'],['nte','NTE']];
    body.innerHTML='<div class="wp-layout"><div class="nx-panel wp-ctrl">'
      +'<div><label>'+esc(L('Игра','Game'))+'</label><span class="nx-chips">'+tabs.map(function(t){return '<button type="button" class="nx-chipbtn'+(WP.game===t[0]?' on':'')+'" data-wpg="'+t[0]+'">'+esc(t[1])+'</button>';}).join('')+'</span></div>'
      +'<div><label>'+esc(L('Поиск героя','Search hero'))+'</label><input class="nx-field" id="wp-q" type="search" value="'+esc(WP.q)+'" placeholder="'+esc(L('Имя героя…','Hero name…'))+'"></div>'
      +'<div><label>'+esc(L('Герой','Hero'))+'</label><div class="wp-pick" id="wp-pick"></div></div>'
      +'<div><label>'+esc(L('Формат','Format'))+'</label><select class="nx-field" id="wp-size">'
      +'<option value="phone">'+esc(L('Телефон 9:16','Phone 9:16'))+'</option>'
      +'<option value="story">'+esc(L('Пост 4:5','Post 4:5'))+'</option>'
      +'<option value="avatar">'+esc(L('Аватар 1:1','Avatar 1:1'))+'</option>'
      +'<option value="desktop">'+esc(L('Рабочий стол 16:9','Desktop 16:9'))+'</option></select></div>'
      +'<div><label>'+esc(L('Подпись (пусто — имя героя)','Caption (empty = hero name)'))+'</label><input class="nx-field" id="wp-title" maxlength="28" value="'+esc(WP.title)+'" placeholder="'+esc(L('Мои обои','My wallpaper'))+'"></div>'
      +'<div><label>'+esc(L('Фон','Background'))+'</label><span class="nx-chips">'
      +'<button type="button" class="nx-chipbtn'+(WP.bg==='art'?' on':'')+'" data-wpb="art">'+esc(L('Арт-градиент','Art wash'))+'</button>'
      +'<button type="button" class="nx-chipbtn'+(WP.bg==='grad'?' on':'')+'" data-wpb="grad">'+esc(L('Градиент','Gradient'))+'</button>'
      +'<button type="button" class="nx-chipbtn'+(WP.frame?' on':'')+'" data-wpb="frame">'+esc(L('Рамка и скотч','Frame & tape'))+'</button>'
      +'</span></div>'
      +'<button type="button" class="nx-btn primary" id="wp-dl" style="justify-content:center">⬇ '+esc(L('Скачать PNG','Download PNG'))+'</button>'
      +'<p class="nx-note">'+esc(L('Картинка собирается прямо в браузере из артов хаба.','The image is composed right in your browser from hub art.'))+'</p>'
      +'</div>'
      +'<div class="wp-preview"><canvas id="wp-canvas" width="1080" height="1920" aria-label="'+esc(L('Предпросмотр обоев','Wallpaper preview'))+'"></canvas></div>'
      +'</div>';
    $('#wp-size',body).value=WP.size;
    renderWpPick();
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
function drawWall(){
  var cv=document.getElementById('wp-canvas');if(!cv)return Promise.resolve();
  var c=CATBY[WP.charId];var sz=WP_SIZES[WP.size]||WP_SIZES.phone;
  cv.width=sz.w;cv.height=sz.h;
  var ctx=cv.getContext('2d');var W=sz.w,H=sz.h;
  var pal=WP_PAL[WP.game]||WP_PAL.genshin;
  var gr=ctx.createLinearGradient(0,0,W,H);
  gr.addColorStop(0,pal[0]);gr.addColorStop(.55,pal[1]);gr.addColorStop(1,pal[0]);
  ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
  var heroUrl=c?imgOfCat(c,true):'';
  var heroP=heroUrl?loadImgEl(heroUrl):Promise.resolve(null);
  return heroP.then(function(hero){
    if(hero&&WP.bg==='art'){
      ctx.save();ctx.globalAlpha=.5;
      try{ctx.filter='blur(26px) saturate(1.15)';}catch(e){}
      drawCover(ctx,hero,W,H);ctx.restore();
      ctx.fillStyle='rgba(10,8,18,.18)';ctx.fillRect(0,0,W,H);
    }
    if(hero){
      var maxW=W*(WP.size==='desktop'?0.62:0.92),maxH=H*0.88;
      var sc=Math.min(maxW/hero.width,maxH/hero.height);
      var dw=hero.width*sc,dh=hero.height*sc;
      var x=(W-dw)/2,y=H-dh-H*0.035;
      ctx.save();
      ctx.fillStyle='rgba(0,0,0,.34)';
      ctx.beginPath();ctx.ellipse(W/2,H-H*0.045,dw*0.34,H*0.022,0,0,Math.PI*2);ctx.fill();
      ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=34;ctx.shadowOffsetX=12;ctx.shadowOffsetY=14;
      ctx.drawImage(hero,x,y,dw,dh);
      ctx.restore();
    }else{
      ctx.fillStyle='#fbf3df';ctx.textAlign='center';
      try{ctx.font='80px "Caveat", cursive';}catch(e){}
      ctx.fillText(L('Выберите героя слева','Pick a hero on the left'),W/2,H/2);
    }
    /* подпись-плашка */
    if(c){
      var title=(WP.title||'').trim()||catName(c);
      var sub=GTITLE[c.game]+(c.el?' · '+c.el:'');
      var tSize=Math.round(W*0.072),sSize=Math.round(W*0.045);
      try{ctx.font='700 '+tSize+'px "Shantell Sans", sans-serif';}catch(e){}
      var tw=ctx.measureText(title).width;
      try{ctx.font=sSize+'px "Caveat", cursive';}catch(e){}
      var sw=ctx.measureText(sub).width;
      var bw=Math.min(W*0.9,Math.max(tw,sw)+W*0.09);
      var bh=tSize+sSize+W*0.055;
      var bx=W*0.07,by=H-bh-H*0.055;
      ctx.save();
      ctx.fillStyle='rgba(251,243,223,.96)';rrPath(ctx,bx,by,bw,bh,W*0.02);ctx.fill();
      ctx.strokeStyle='#171221';ctx.lineWidth=Math.max(4,W*0.006);ctx.stroke();
      ctx.textAlign='left';ctx.fillStyle='#33263d';
      try{ctx.font='700 '+tSize+'px "Shantell Sans", sans-serif';}catch(e){}
      ctx.fillText(title,bx+W*0.045,by+tSize+W*0.014);
      ctx.fillStyle='#8a6d1f';
      try{ctx.font=sSize+'px "Caveat", cursive';}catch(e){}
      ctx.fillText(sub,bx+W*0.045,by+tSize+sSize+W*0.03);
      ctx.restore();
    }
    if(WP.frame){
      ctx.save();
      ctx.strokeStyle='#171221';ctx.lineWidth=Math.max(10,W*0.014);
      rrPath(ctx,W*0.024,H*0.016,W*0.952,H*0.968,W*0.035);ctx.stroke();
      ctx.strokeStyle='rgba(233,180,76,.9)';ctx.lineWidth=Math.max(3,W*0.004);
      rrPath(ctx,W*0.048,H*0.032,W*0.904,H*0.936,W*0.026);ctx.stroke();
      /* скотч по углам */
      var tw2=W*0.2,th2=W*0.055;
      [[W*0.1,H*0.03,-0.5],[W*0.9,H*0.03,0.5]].forEach(function(t){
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
    cv._dirty=true;
  });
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
  else if(r==='feed'){if(renderFeedShell())loadFeed();}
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
    else if(a==='art'||a==='game'){P.view='guess';P.mode=a;P.score=0;P.streak=0;newGuessRound();renderPlay();}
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
    if(bm){
      var m=bm.getAttribute('data-wpb');
      if(m==='frame')WP.frame=!WP.frame;else WP.bg=m;
      renderWall();return;
    }
    if(e.target.closest&&e.target.closest('#wp-dl')){
      var cv=document.getElementById('wp-canvas');if(!cv)return;
      drawWall().then(function(){
        cv.toBlob(function(blob){
          if(!blob){toast2(L('Не удалось собрать PNG','Could not build the PNG'));return;}
          var u=URL.createObjectURL(blob);var a=document.createElement('a');
          a.href=u;a.download='gacha-hub-wallpaper.png';document.body.appendChild(a);a.click();a.remove();
          setTimeout(function(){URL.revokeObjectURL(u);},1500);
          toast2(L('Обои сохранены','Wallpaper saved'));
        },'image/png');
      });
    }
  });
  wallHost.addEventListener('change',function(e){
    if(e.target.id==='wp-size'){WP.size=e.target.value;drawWall();}
  });
  wallHost.addEventListener('input',function(e){
    if(e.target.id==='wp-title'){WP.title=e.target.value;drawWall();}
    if(e.target.id==='wp-q'){WP.q=e.target.value;renderWpPick();}
  });
}
applyStaticLang();
routeSections();
})();
