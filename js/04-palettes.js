/* GACHA-HUB-FILE: палитры персонажей + панель истории (renderPanel) | вынесено split_site.py из монолита; правьте этот файл */


/* Palette is extracted from the character art, with a deterministic motif. */
const PERSONAL_PALETTES={"genshin:Venti":{"h":165,"shape":2,"angle":-13,"shift":-1},"genshin:Klee":{"h":5,"shape":3,"angle":-24,"shift":5},"genshin:Tartaglia":{"h":5,"shape":3,"angle":9,"shift":6},"genshin:Zhongli":{"h":35,"shape":2,"angle":23,"shift":6},"genshin:Albedo":{"h":235,"shape":0,"angle":-6,"shift":8},"genshin:Ganyu":{"h":225,"shape":0,"angle":22,"shift":-3},"genshin:Xiao":{"h":245,"shape":0,"angle":23,"shift":-8},"genshin:Keqing":{"h":245,"shape":2,"angle":-10,"shift":-8},"genshin:Hu Tao":{"h":5,"shape":2,"angle":1,"shift":4},"genshin:Eula":{"h":215,"shape":0,"angle":-18,"shift":-4},"genshin:Kazuha":{"h":5,"shape":1,"angle":13,"shift":5},"genshin:Ayaka":{"h":235,"shape":3,"angle":13,"shift":-8},"genshin:Yoimiya":{"h":5,"shape":0,"angle":-21,"shift":6},"genshin:Raiden Shogun":{"h":255,"shape":1,"angle":27,"shift":-9},"genshin:Kokomi":{"h":205,"shape":1,"angle":-4,"shift":-7},"genshin:Arataki Itto":{"h":25,"shape":3,"angle":-24,"shift":-1},"genshin:Shenhe":{"h":205,"shape":0,"angle":19,"shift":-6},"genshin:Yae Miko":{"h":355,"shape":1,"angle":19,"shift":-8},"genshin:Ayato":{"h":245,"shape":3,"angle":0,"shift":-10},"genshin:Yelan":{"h":235,"shape":2,"angle":-27,"shift":-3},"genshin:Tighnari":{"h":215,"shape":3,"angle":6,"shift":-9},"genshin:Cyno":{"h":25,"shape":0,"angle":-9,"shift":-1},"genshin:Nilou":{"h":205,"shape":1,"angle":-1,"shift":-10},"genshin:Nahida":{"h":75,"shape":1,"angle":-7,"shift":0},"genshin:Wanderer":{"h":195,"shape":3,"angle":-16,"shift":1},"genshin:Alhaitham":{"h":185,"shape":1,"angle":-21,"shift":4},"genshin:Dehya":{"h":5,"shape":3,"angle":5,"shift":-2},"genshin:Baizhu":{"h":185,"shape":0,"angle":3,"shift":2},"genshin:Lyney":{"h":345,"shape":2,"angle":-27,"shift":0},"genshin:Neuvillette":{"h":225,"shape":0,"angle":0,"shift":10},"genshin:Wriothesley":{"h":335,"shape":1,"angle":10,"shift":7},"genshin:Furina":{"h":225,"shape":3,"angle":3,"shift":-8},"genshin:Navia":{"h":35,"shape":3,"angle":-11,"shift":-5},"genshin:Xianyun":{"h":185,"shape":1,"angle":-10,"shift":-5},"genshin:Chiori":{"h":15,"shape":2,"angle":-20,"shift":-8},"genshin:Arlecchino":{"h":355,"shape":0,"angle":-3,"shift":-2},"genshin:Clorinde":{"h":235,"shape":2,"angle":0,"shift":5},"genshin:Sigewinne":{"h":205,"shape":1,"angle":-20,"shift":-1},"genshin:Emilie":{"h":165,"shape":2,"angle":-10,"shift":7},"genshin:Mualani":{"h":225,"shape":3,"angle":6,"shift":-10},"genshin:Kinich":{"h":185,"shape":3,"angle":20,"shift":-5},"genshin:Xilonen":{"h":25,"shape":3,"angle":-26,"shift":-9},"genshin:Chasca":{"h":345,"shape":2,"angle":3,"shift":1},"genshin:Mavuika":{"h":5,"shape":3,"angle":2,"shift":2},"genshin:Citlali":{"h":245,"shape":2,"angle":-13,"shift":10},"genshin:Mizuki":{"h":265,"shape":3,"angle":-10,"shift":7},"genshin:Varesa":{"h":355,"shape":1,"angle":4,"shift":8},"genshin:Escoffier":{"h":335,"shape":3,"angle":-12,"shift":7},"genshin:Skirk":{"h":235,"shape":1,"angle":7,"shift":-9},"genshin:Ineffa":{"h":285,"shape":0,"angle":-19,"shift":-8},"genshin:Lauma":{"h":175,"shape":3,"angle":-5,"shift":-2},"genshin:Flins":{"h":235,"shape":1,"angle":4,"shift":-5},"genshin:Nefer":{"h":145,"shape":0,"angle":2,"shift":-9},"genshin:Durin":{"h":345,"shape":3,"angle":-12,"shift":-8},"genshin:Columbina":{"h":235,"shape":2,"angle":19,"shift":-9},"genshin:Zibai":{"h":55,"shape":3,"angle":-20,"shift":-9},"genshin:Varka":{"h":185,"shape":2,"angle":3,"shift":-10},"genshin:Linnea":{"h":35,"shape":2,"angle":27,"shift":-10},"genshin:Nicole":{"h":245,"shape":0,"angle":26,"shift":5},"genshin:Lohen":{"h":225,"shape":1,"angle":4,"shift":-7},"genshin:Sandrone":{"h":225,"shape":2,"angle":14,"shift":-9},"genshin:Odette":{"h":225,"shape":2,"angle":-17,"shift":3},"genshin:Vesna":{"h":185,"shape":2,"angle":6,"shift":9},"genshin:Vodyanitsa":{"h":195,"shape":1,"angle":-11,"shift":8},"genshin:Mitya":{"h":245,"shape":0,"angle":15,"shift":10},"genshin:Anastasya":{"h":225,"shape":2,"angle":-16,"shift":2},"genshin:Danica":{"h":245,"shape":3,"angle":4,"shift":-9},"zzz:Ellen Joe":{"h":5,"shape":2,"angle":-19,"shift":-8},"zzz:Zhu Yuan":{"h":215,"shape":2,"angle":-22,"shift":-6},"zzz:Qingyi":{"h":225,"shape":2,"angle":3,"shift":4},"zzz:Jane Doe":{"h":345,"shape":3,"angle":-4,"shift":8},"zzz:Caesar King":{"h":45,"shape":3,"angle":4,"shift":6},"zzz:Burnice White":{"h":355,"shape":1,"angle":14,"shift":-7},"zzz:Tsukishiro Yanagi":{"h":185,"shape":2,"angle":9,"shift":-6},"zzz:Lighter":{"h":5,"shape":3,"angle":-10,"shift":-10},"zzz:Hoshimi Miyabi":{"h":185,"shape":2,"angle":-6,"shift":1},"zzz:Asaba Harumasa":{"h":195,"shape":1,"angle":6,"shift":-3},"zzz:Astra Yao":{"h":355,"shape":2,"angle":-8,"shift":4},"zzz:Evelyn Chevalier":{"h":355,"shape":3,"angle":-12,"shift":0},"zzz:Soldier 0 - Anby":{"h":25,"shape":3,"angle":11,"shift":-4},"zzz:Trigger":{"h":35,"shape":3,"angle":-18,"shift":-9},"zzz:Vivian Banshee":{"h":245,"shape":3,"angle":23,"shift":5},"zzz:Hugo Vlad":{"h":235,"shape":1,"angle":-23,"shift":2},"zzz:Yixuan":{"h":35,"shape":0,"angle":13,"shift":-7},"zzz:Ju Fufu":{"h":35,"shape":0,"angle":-27,"shift":-6},"zzz:Ukinami Yuzuha":{"h":355,"shape":2,"angle":-22,"shift":-3},"zzz:Alice Thymefield":{"h":345,"shape":2,"angle":-10,"shift":-5},"zzz:Seed":{"h":35,"shape":0,"angle":20,"shift":-8},"zzz:Orphie Magnusson and Magus":{"h":15,"shape":0,"angle":-23,"shift":5},"zzz:Lucia Elowen":{"h":185,"shape":2,"angle":20,"shift":7},"zzz:Yidhari Murphy":{"h":285,"shape":2,"angle":9,"shift":-9},"zzz:Dialyn":{"h":45,"shape":2,"angle":17,"shift":9},"zzz:Banyue":{"h":35,"shape":1,"angle":-11,"shift":7},"zzz:Ye Shunguang":{"h":25,"shape":2,"angle":22,"shift":-8},"zzz:Zhao":{"h":15,"shape":2,"angle":21,"shift":0},"zzz:Sunna":{"h":335,"shape":2,"angle":-4,"shift":1},"zzz:Aria":{"h":175,"shape":1,"angle":-17,"shift":-4},"zzz:Nangong Yu":{"h":355,"shape":2,"angle":12,"shift":7},"zzz:Cissia":{"h":345,"shape":2,"angle":14,"shift":2},"zzz:Promeia":{"h":235,"shape":3,"angle":-23,"shift":4},"zzz:Starlight - Billy Kid":{"h":355,"shape":1,"angle":27,"shift":0},"zzz:Velina Airgid":{"h":225,"shape":2,"angle":15,"shift":1},"zzz:Norma Hollowell":{"h":215,"shape":1,"angle":13,"shift":6},"zzz:Remielle Dan":{"h":345,"shape":0,"angle":13,"shift":8},"zzz:Sigrid de L'Azur":{"h":215,"shape":1,"angle":-17,"shift":5},"zzz:Claret Flint":{"h":345,"shape":0,"angle":5,"shift":10},"zzz:Roxy Ifrita Pryce":{"h":335,"shape":3,"angle":-8,"shift":-9},"zzz:Phoenix":{"h":355,"shape":0,"angle":-16,"shift":10},"zzz:Severian Lowell":{"h":215,"shape":3,"angle":3,"shift":-1},"zzz:Sunbringer":{"h":225,"shape":2,"angle":3,"shift":-2},"zzz:Robin":{"h":245,"shape":0,"angle":7,"shift":2},"nte:Nanally":{"h":345,"shape":3,"angle":0,"shift":-7},"nte:Hotori":{"h":345,"shape":0,"angle":-15,"shift":-2},"nte:Lacrimosa":{"h":345,"shape":2,"angle":27,"shift":-5},"nte:Chaos":{"h":225,"shape":3,"angle":27,"shift":-4},"nte:Shinku":{"h":335,"shape":3,"angle":19,"shift":4},"nte:Iroi":{"h":335,"shape":3,"angle":7,"shift":-3},"nte:Zankou":{"h":355,"shape":1,"angle":-8,"shift":1},"nte:Linko":{"h":185,"shape":1,"angle":21,"shift":3},"nte:Blackbird":{"h":45,"shape":0,"angle":-10,"shift":-6},"nte:Akane Rin":{"h":5,"shape":2,"angle":-10,"shift":2},"nte:Elyms":{"h":225,"shape":2,"angle":-19,"shift":-6},"nte:Exe":{"h":235,"shape":1,"angle":6,"shift":-3},"nte:Nitsa":{"h":205,"shape":0,"angle":-13,"shift":-9}};
EVENT_ART['nte:Chaos']="img/6ab7db6d56.webp";
function personalBanner(g,bn,art,bs){
 const isEvent=bn.id===EVENT_KIND[g.key]&&art;
 bs.classList.toggle('pb-active',!!isEvent);
 if(!isEvent){delete bs.dataset.pbName;delete bs.dataset.pbShape;return '';}
 const p=PERSONAL_PALETTES[g.key+':'+art.n]||{h:210,shape:0,angle:0,shift:0};
 bs.style.setProperty('--pb-h',p.h);bs.style.setProperty('--pb-angle',p.angle+'deg');bs.style.setProperty('--pb-shift',p.shift+'%');
 bs.dataset.pbName=art.n;bs.dataset.pbShape=String(p.shape);
 const list=EVENT_CATALOG[g.key],index=list.findIndex(x=>x.n===art.n)+1;
 const idx=String(index).padStart(2,'0');
 return `<div class="pb-scene" aria-hidden="true"><i class="pb-rays"></i><i class="pb-mark"></i><i class="pb-orbit"></i><i class="pb-sparks"></i></div><div class="pb-signature" aria-hidden="true">${g.key==='genshin'?'WISH':g.key==='zzz'?'SIGNAL':'SCARBOROUGH FAIR'} · ${idx} / ${list.length}</div>`;
}

function renderPanel(g) {
  if (g.key === 'custom') { renderCustomPanel(); return; }
  const k = g.key, S = getS(k), U = ui(k), bn = bannerOf(g, U.b); U.b = bn.id;
  const B = getB(S, bn.id);
  const bt = $('#bt-' + k);
  if (!bt) return;
  const btHadFocus = bt.contains(document.activeElement);
  bt.innerHTML = g.banners.map(b => `<button class="bt ${b.id === bn.id ? 'on' : ''}" style="--g:${b.grad}" data-act="b" data-v="${b.id}"><span>${esc(bnName(b))}</span></button>`).join('');
  if (btHadFocus) { const nb = bt.querySelector('.bt.on'); if (nb) nb.focus({preventScroll:true}); }
  eventSelectDraw(g,bn,bt);
  const bs = $('#bs-' + k);
  bs.style.setProperty('--g', bn.grad);
  let art = null;
  if (bn.mode === 'none') art = poolOf(g, bn, 'top', [])[0] || null;
  else art = byNames(g, bn.feat5(S))[0] || null;
  const aim = art ? (k==='genshin' && art.t==='char' ? (GAME_BANNER_ART[art.n] || EVENT_ART[k+':'+art.n] ? {card:GAME_BANNER_ART[art.n] || EVENT_ART[k+':'+art.n]} : null) : (EVENT_ART[k+':'+art.n] ? {card:EVENT_ART[k+':'+art.n]} : imgOf(g, art))) : null;
  bs.classList.toggle('has-art', !!(aim && aim.card));
  const featured=bn.mode==='none'?'':byNames(g,bn.feat5(S)).map(x=>G.lang==='ru'&&bn.id===EVENT_KIND[k]?(EVENT_CATALOG[k].find(c=>c.n===x.n)?.ru||nm(x)):nm(x)).join(' · ');
  const primary=featured||bnName(bn);
  bs.innerHTML = `${personalBanner(g,bn,art,bs)}<div class="scene-kicker">${k==='genshin'?'WISH UPON THE STARS':k==='zzz'?'SIGNAL SEARCH / NEW ERIDU':'SCARBOROUGH FAIR / HETHEREAU'}</div><div class="example-chip">${bn.id==='std' ? (G.lang==='ru'?'ПОСТОЯННЫЙ БАННЕР':'PERMANENT') : (G.lang==='ru'?'ПРИМЕР · НЕ ТЕКУЩАЯ РОТАЦИЯ':'EXAMPLE · NOT LIVE')}</div><div class="bs-title${primary.length>30?' bs-title-l':primary.length>17?' bs-title-m':''}">${esc(primary)}</div>
    <div class="bs-sub">${featured?esc(bnName(bn)):(G.lang==='ru'?'Без повышенного шанса':'No rate-up')}</div>
    ${aim && aim.card ? `<img class="bs-art" src="${esc(aim.card)}" alt="" onerror="this.style.display='none'">` : ''}`;
  $('#rates-'+k).textContent=t('rates')+': '+g.rateLine(bn);
  const brief=$('#brief-'+k),isArc=k==='nte'&&bn.id==='arc';
  const until=isArc?Math.max(0,6-Math.floor(B.c5/10)):Math.max(0,bn.hard-B.c5);
  const nextText=isArc?(G.lang==='ru'?'До S не более '+until+' открытий':'S within '+until+' multis'):(G.lang==='ru'?'До TOP не более '+until+' круток':'TOP within '+until+' pulls');
  const status=isArc?(G.lang==='ru'?'UP не позднее 8-й десятки':'Featured within 8 multis'):(k==='nte'&&bn.id!=='arc'?(G.lang==='ru'?'Поле и шансы приближённые':'Approximate board and rates'):guaranteeText(g,bn,B));
  const meterMax=isArc?6:bn.hard, meterNow=Math.max(0,Math.min(meterMax,isArc?Math.floor(B.c5/10):B.c5));
  brief.innerHTML=`<small>${isArc?'S · '+(G.lang==='ru'?'ОТКРЫТИЯ':'MULTIS'):rarLabel(g,'top')+' · '+(G.lang==='ru'?'СЧЁТЧИК':'PITY')}</small><strong>${meterNow} / ${meterMax}</strong><div class="pity-bar" role="progressbar" aria-label="${G.lang==='ru'?'Счётчик до редкой награды':'Rare reward counter'}" aria-valuemin="0" aria-valuemax="${meterMax}" aria-valuenow="${meterNow}"><i style="width:${Math.round(meterNow/meterMax*10000)/100}%"></i></div><span>${esc(nextText)} · ${esc(status)}</span>`;
  const fateLine = bn.fate ? `<div class="row"><span>${t('fate')}</span><div class="bar"><i style="width:${Math.min(100, (S.fp || 0) * 100)}%"></i></div><span>${Math.min(1,S.fp || 0)} / 1${S.fpDesired ? ' · ' + esc(S.fpDesired) : ''}</span></div>` : '';
  const nv = g.key === 'nte' ? nteInit(S) : null;
  const warpLine = nv ? `<div class="row"><span>${G.lang==='ru'?'Варп / потеряно':'Warp / Lost'}</span><span>${fmt(S.warp||0)} / ${fmt(nv.lost)}</span></div><div class="row"><span>${bn.id === 'arc' ? 'UP / 8 ×10' : (G.lang==='ru'?'Кубики':'Dice')}</span><span>${bn.id === 'arc' ? (nv.arcFeatured/10) + ' / 8' : fmt(nv.dice[bn.id]||0)}</span></div>${bn.id === 'arc' ? `<div class="row"><span>Tri-Key</span><span>${fmt(nv.triKeys)}</span></div>` : ''}${bn.id === 'std' ? `<div class="row"><span>${G.lang==='ru'?'Скидка x10':'x10 Discount'}</span><span>${nv.discounts} / 5</span></div>` : ''}${bn.id === 'limited' ? `<div class="row"><span>${G.lang==='ru'?'Косметика 50 / 120 / 200':'Cosmetics 50 / 120 / 200'}</span><span>${nv.milestones.limited?.rolls||0}</span></div>` : ''}` : '';
  $('#pt-' + k).innerHTML = `
    <div class="row"><span>${rarLabel(g, 'top')} ${t('pityLbl')}</span><div class="bar"><i style="width:${Math.min(100, B.c5 / bn.hard * 100)}%"></i></div><span>${B.c5} / ${bn.hard}</span></div>
    <div class="row"><span>${g.key === 'nte' && bn.id !== 'arc' ? (G.lang === 'ru' ? 'Бонус A' : 'A bonus') : rarLabel(g, 'mid') + ' ' + t('pityLbl')}</span><div class="bar"><i style="width:${Math.min(100, B.c4 / 10 * 100)}%"></i></div><span>${B.c4} / 10</span></div>
    ${fateLine}${warpLine}
    <div class="guar">${esc(g.key === 'nte' && bn.id === 'arc' ? (G.lang === 'ru' ? 'Arc: S не позднее 6-й десятки, UP не позднее 8-й' : 'Arc: S within 6 multis, featured within 8') : guaranteeText(g, bn, B)).replace(esc(t('boardMod')), '<span class="hot">' + esc(t('boardMod')) + '</span>')}</div>
    <div class="foot">${g.key==='nte' && bn.id==='arc' ? (G.lang==='ru'?'10 Tri-Key за открытие; недостающие ключи: по 160 аннулита. Анимация стилизована, вероятности и A-гарант приближённые.':'10 Tri-Key per opening; missing keys cost 160 Annulite each. Animation is stylised; rates and the A-guarantee are approximate.') : bn.mode5 === 'jump'
      ? (g.key === 'nte' ? (G.lang === 'ru' ? 'Приблизительная модель; бонус A: дополнительно каждые 10 бросков. Скидка стандартной доски: первые пять x10 по 8 кубиков.' : 'Approximate model; an extra A reward every 10 rolls. First five standard multis cost 8 dice.') : '')
      : (G.lang === 'ru' ? `Софт-пайти с ${bn.soft}-й крутки, хард-пайти на ${bn.hard}-й. 4★/A гарантирован каждые 10 круток.` : `Soft pity from pull ${bn.soft}, hard pity at ${bn.hard}. 4★/A guaranteed every 10 pulls.`)}</div>`;
  const x1 = $(`#page-${k} [data-act="pull"][data-v="1"]`);
  if (x1) x1.style.display = bn.only10 ? 'none' : '';
  if (g.key === 'nte') { const arcBtn=$('#page-nte [data-act="pull"][data-v="10"]');if(arcBtn && bn.id==='arc')arcBtn.textContent=(G.lang==='ru'?'Открыть Arc Research →':'Open Arc Research →'); const btn = $('#pullbuttons-nte'); if(btn) btn.style.display=bn.id==='arc'?'':'none'; const enter=$('#page-nte [data-act="fair-open"]'); if(enter) enter.parentElement.style.display=bn.id==='arc'?'none':''; }
  if(g.key==='zzz'){const ten=$('#page-zzz [data-act="pull"][data-v="10"] small');if(ten)ten.textContent=(bn.id==='std'&&(S.zzzDiscounts??Math.min(5,Math.floor(S.hist.filter(x=>x.b==='std').length/10)))<5?(G.lang==='ru'?'1 280 · скидка новичка':'1 280 · newbie discount'):'1 600')+' '+curLabel(g);}
  const sel = $('#sel-' + k);
  if (sel) {
    if (g.key === 'nte' && bn.id === 'std') {
      sel.style.display = '';
      const n50 = Math.min(50, S.sel50 || 0);
      sel.innerHTML = `<div><b>${t('sel50')}</b><br><span style="opacity:.75">${t('selProg')}: ${n50}/50${S.selClaimed ? ' · ' + t('selClaimed') : ''}</span>
        <div class="bar" style="margin-top:6px"><i style="width:${n50 * 2}%"></i></div></div>
        ${(!S.selClaimed && (S.sel50 || 0) >= 50) ? `<button class="btn small" data-act="open" data-v="sel50">${t('claim')}</button>` : ''}`;
    } else if(g.key==='zzz'&&bn.id==='std'){
      const n=S.hist.filter(x=>x.b==='std').length;sel.style.display='';
      sel.innerHTML=`<div><b>${G.lang==='ru'?'Выбор S-агента':'Pick an S-agent'}</b><br><span>${G.lang==='ru'?'Стандартный канал':'Standard channel'}: ${Math.min(300,n)} / 300 ${S.zzzSelClaimed?(G.lang==='ru'?'· получено':'· claimed'):''}</span></div>${n>=300&&!S.zzzSelClaimed?'<button class="btn small" data-act="open" data-v="zzsel">'+t('claim')+'</button>':''}`;
    } else sel.style.display = 'none';
  }
}

/* ---------- History ---------- */
function renderFilters(g) {
  const k = g.key, S = getS(k);
  const fb = $('#fb-' + k);
  if (fb) {
    const cur = fb.value || 'all';
    fb.innerHTML = `<option value="all">${t('all')}</option>` + g.banners.map(b => `<option value="${b.id}">${esc(bnName(b))}</option>`).join('');
    fb.value = [...fb.options].some(o => o.value === cur) ? cur : 'all';
  }
  const fc = $('#fc-' + k);
  if (fc) {
    const names = [...new Set(S.hist.map(r => r.n))];
    const cur = fc.value || 'all';
    fc.innerHTML = `<option value="all">${t('all')}</option>` + names.map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join('');
    fc.value = [...fc.options].some(o => o.value === cur) ? cur : 'all';
  }
}
let histShown = {}, cuHistShown = 500;
function renderHist(g) {
  const k = g.key, S = getS(k), root = $('#page-' + k), wrap = $('#hist-' + k);
  if (!wrap) return;
  renderFilters(g);
  const fv = name => { const el = root.querySelector(`[data-f="${name}"]`); return el ? el.value : ''; };
  let rows = S.hist.slice();
  if(fv('q')){const q=fv('q').trim().toLocaleLowerCase();rows=rows.filter(r=>((r.n||'')+' '+(r.ru||'')).toLocaleLowerCase().includes(q));}
  if (fv('b') !== 'all' && fv('b')) rows = rows.filter(r => r.b === fv('b'));
  if (fv('r') !== 'all' && fv('r')) rows = rows.filter(r => r.r === fv('r'));
  if (fv('d')) rows = rows.filter(r => dstr(r.ts) === fv('d'));
  if (fv('c') !== 'all' && fv('c')) rows = rows.filter(r => r.n === fv('c'));
  const s = fv('s');
  if (s === 'desc') rows.sort((a, b) => b.ts - a.ts);
  else if (s === 'asc') rows.sort((a, b) => a.ts - b.ts);
  else rows.sort((a, b) => (b.p || 0) - (a.p || 0) || b.ts - a.ts);
  if (!rows.length) { wrap.innerHTML = `<p>${t('noHist')}</p>`; return; }
  const bmap = Object.fromEntries(g.banners.map(b => [b.id, bnName(b)]));
  const shown = rows.slice(0, histShown[k] || 500);
  wrap.innerHTML = `<table>
    <tr><th>#</th><th>${t('date')}</th><th>${t('banner')}</th><th>${t('char')}</th><th>${t('rar')}</th><th>${t('pityLbl')}</th><th>${t('res')}</th></tr>
    ${shown.map(r => `<tr class="rowR-${r.r}">
      <td>${r.i}</td><td>${tstr(r.ts)}</td><td>${esc(bmap[r.b] || r.b)}</td>
      <td>${esc(nm(r))}${r.r==='top'&&isChar(r)?`<button type="button" class="btn small history-poster-btn" data-history-poster="${r.i}" data-game="${k}">${G.lang==='ru'?'Плакат':'Poster'}</button>`:''}<div style="font-size:10px;opacity:.5">${esc(r.n)}</div></td>
      <td>${rarLabel(g, r.r)}</td><td>${r.r === 'top' && r.p ? r.p : '—'}</td>
      <td>${r.f ? t('featY') : (r.r==='top'&&g.banners.find(b=>b.id===r.b)?.mode==='5050'?(G.lang==='ru'?'Не UP':'Non-featured'):'')}${r.bo ? ' +1' : ''}</td></tr>`).join('')}
  </table>${rows.length > shown.length ? `<p class="small-note">${shown.length} / ${rows.length}</p><button type="button" class="btn small" data-act="histmore">${G.lang==='ru'?'Показать ещё':'Show more'}</button>` : ''}`;
}

/* ---------- Statistics ---------- */
function renderStats(g) {
  const k = g.key, S = getS(k), H = S.hist, host = $('#stats-' + k);
  if (!host) return;
  const tops = H.filter(r => r.r === 'top'), mids = H.filter(r => r.r === 'mid'), lows = H.filter(r => r.r === 'low');
  const ps = tops.map(r => r.p).filter(p => p > 0);
  const avg = ps.length ? (ps.reduce((a, b) => a + b, 0) / ps.length).toFixed(1) : '—';
  const outcomes=tops.filter(x=>g.banners.find(b=>b.id===x.b)?.mode==='5050'),wins=outcomes.filter(x=>x.f).length,losses=outcomes.length-wins;
  const best = ps.length ? Math.min(...ps) : '—';
  const worst = ps.length ? Math.max(...ps) : '—';
  const n = H.length || 1;
  const chars = g.items.filter(i => i.r === 'top' && isChar(i));
  const ownedIds = new Set(tops.filter(isChar).map(r => r.n));
  const ownedCount = chars.filter(c => ownedIds.has(c.n)).length;
  const colHTML = chars.map(c => {
    const cnt = S.cons[c.n] || 0;
    return `<div class="col ${cnt ? 'got' : ''}" style="--ec:${elColor(g, c.el)}"><b>${esc(nm(c))}</b><span>${cnt ? dupeLabel(g, cnt) : '—'}</span></div>`;
  }).join('');
  const aChars = g.items.filter(i => i.r === 'mid' && isChar(i));
  const ownedA = new Set(H.filter(r => r.r === 'mid' && isChar(r)).map(r => r.n));
  host.innerHTML = `
    <div class="panel"><div class="stat-grid">
      <div class="stat"><span>${t('totalPulls')}</span><b>${g.key === 'nte' && S.nteV2 ? S.nteV2.rolls : H.length}</b></div>
      <div class="stat"><span>${(G.lang==='ru'?'Расходы / оценка':'Cost / estimate')}</span><b>${fmt(g.key === 'nte' && S.nteV2 ? S.nteV2.spent : H.length * 160)}</b></div>
      <div class="stat"><span>${t('topCnt')}</span><b>${tops.length}</b></div>
      <div class="stat"><span>${t('midCnt')}</span><b>${mids.length}</b></div>
      <div class="stat"><span>${t('avg')}</span><b>${avg}</b></div>
      <div class="stat"><span>${t('best')}</span><b>${best}</b></div>
      <div class="stat"><span>${t('worst')}</span><b>${worst}</b></div><div class="stat"><span>${G.lang==='ru'?'UP / не UP':'Featured / non-featured'}</span><b>${wins} / ${losses}</b></div>
    </div><p class="extra-note">${G.lang==='ru'?'UP / не UP: среди TOP-наград баннеров с выбором UP; гарантированные результаты включены.':'Featured / non-featured counts TOP drops on featured banners, including guaranteed results.'}</p></div>
    <div class="panel"><h3>${t('rarity')}</h3>
      <table><tr><th>${t('rar')}</th><th>${t('cnt')}</th><th>${t('pct')}</th></tr>
      ${[['top', tops], ['mid', mids], ['low', lows]].map(([r, arr]) => `<tr class="rowR-${r}"><td>${rarLabel(g, r)}</td><td>${arr.length}</td><td>${(arr.length / n * 100).toFixed(2)}%</td></tr>`).join('')}
      </table></div>
    <details class="custom-note"><summary>${t('collection')} · ${ownedCount} / ${chars.length}</summary><div class="advanced-content"><div class="col-grid">${colHTML}</div></div></details>
    <div class="panel"><h3>${t('pityLbl')} · ${rarLabel(g, 'top')} (${G.lang === 'ru' ? 'распределение' : 'distribution'})</h3>
      <canvas id="hc-${k}" class="hist"></canvas></div>
    <div class="panel"><button class="btn small danger" data-act="resetg">${t('reset')}</button></div>`;
  drawHist(g);
}
function drawHist(g) {
  const cv = $('#hc-' + g.key);
  if (!cv) return;
  const w = cv.clientWidth || 600, h = cv.clientHeight || 230;
  cv.width = w; cv.height = h;
  const x = cv.getContext('2d');
  x.clearRect(0, 0, w, h);
  const cnt = Array(91).fill(0);
  getS(g.key).hist.forEach(r => { if (r.r === 'top' && r.p >= 1 && r.p <= 90) cnt[r.p]++; });
  const max = Math.max(1, ...cnt), bw = w / 90, col = g.rc.top;
  x.font = '11px "Golos Text", system-ui, sans-serif';
  for (let i = 1; i <= 90; i++) {
    const bh = (cnt[i] / max) * (h - 34);
    x.fillStyle = cnt[i] ? col : 'rgba(127,127,127,.18)';
    x.fillRect((i - 1) * bw + 1, h - 22 - bh, Math.max(1, bw - 2), bh);
    if (i % 10 === 0) { x.fillStyle = '#9a9a9a'; x.fillText(String(i), (i - 1) * bw, h - 6); }
  }
  x.fillStyle = '#9a9a9a'; x.fillText('max: ' + max, 4, 13);
  x.fillStyle = col; x.fillRect(w - 150, 6, 10, 10);
  x.fillStyle = '#bbb'; x.fillText(rarLabel(g, 'top') + ' pity', w - 134, 15);
}

/* =====================================================================
   11. MODALS
   ===================================================================== */
function inlineInfo(g, what) {
  const k = g.key, S = getS(k), U = ui(k), bn = bannerOf(g, U.b), B = getB(S, bn.id);
  const adv = document.querySelector('#page-' + k + ' details.advanced');
  if (!adv) { openModal(g, what); return; }
  adv.open = true;
  let host = adv.querySelector('.inline-info');
  const content = adv.querySelector('.advanced-content');
  if (!host) { host = document.createElement('div'); host.className = 'inline-info'; content.insertBefore(host, content.firstChild); }
  const note = `<p class="small-note">${t('srcNote')}</p>`;
  let title = '', body = '';
  if (what === 'pool') { title = G.lang==='ru'?'Пул наград':'Item pool'; body = fairPoolDescription(g, bn, S); }
  else if (what === 'pity') { title = t('pity') + ' · ' + bnName(bn); body = `<p>${rarLabel(g, 'top')}: <b>${B.c5} / ${bn.hard}</b> · ${rarLabel(g, 'mid')}: <b>${B.c4} / 10</b></p><p>${esc(guaranteeText(g, bn, B))}</p><p><b>${t('rates')}:</b> ${esc(g.rateLine(bn))}</p><p><b>${t('rules')}:</b><br>${esc(g.rules())}</p><button class="btn small danger" data-act="resetpity">${t('resetPity')}</button>` + note; }
  else if (what === 'sel50') { title = t('sel50'); body = `<p>${t('pickChar')}</p><div class="pick-list">${bn.std5.map(n => `<button data-act="selpick" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div>` + note; }
  else { title = t('bset') + ' · ' + bnName(bn);
    let extra = '';
    if (bn.fate) { extra = `<p><b>${t('fate')}:</b> ${t('pickDesired')}</p><div class="pick-list">${byNames(g, bn.feat5(S)).map(i => `<button class="${S.fpDesired === i.n ? 'on' : ''}" data-act="fpick" data-v="${esc(i.n)}">${esc(nm(i))}</button>`).join('')}</div>`; }
    
    if (bn.id === 'chron') { const pool = g.items.filter(i => i.r === 'top' && bn.types.top.includes(i.t));
      body = `<p>${t('pickHint')} (${S.picks.length}/3)</p><div class="pick-list">${pool.map(i => `<button class="${S.picks.includes(i.n) ? 'on' : ''}" data-act="pick" data-v="${esc(i.n)}">${esc(nm(i))} <small>(${rarLabel(g, 'top')}${i.t === 'weapon' ? ' · ' + i.wp : ''})</small></button>`).join('')}</div><p style="margin-top:14px"><b>${t('rules')}:</b><br>${esc(g.rules())}</p><button class="btn small danger" data-act="resetpity">${t('resetPity')}</button>` + note; }
    else { body = `${extra}<p><b>${t('rates')}:</b> ${esc(g.rateLine(bn))}</p><p><b>${t('rules')}:</b><br>${esc(g.rules())}</p>` + note; } }
  host.innerHTML = `<div class="inline-info-head"><b>${esc(title)}</b><button type="button" class="inline-x" data-act="inline-close" aria-label="${G.lang==='ru'?'Закрыть':'Close'}">✕</button></div><div class="inline-info-body">${body}</div>`;
  host.hidden = false;
  try { host.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* скролл к панели не удался — не критично */ }
}
function closeModalEl(el) { /* выход по токену: --d-exit/--ease-exit, длина дубля в CSS §2 */
  if (!el || el.hidden) return;
  el.classList.add('closing');
  setTimeout(() => { el.hidden = true; el.classList.remove('closing'); }, 180);
}
function openModal(g, what) {
  const k = g.key, S = getS(k), U = ui(k), bn = bannerOf(g, U.b), B = getB(S, bn.id);
  const md = $('#md-' + k), mt = $('#mt-' + k), mb = $('#mb-' + k);
  md.hidden = false;
  try { const f0 = md.querySelector('input,select,textarea,button'); if (f0) f0.focus({ preventScroll: true }); } catch (e) { /* фокус в модалку не встал — не критично */ }
  const note = `<p class="small-note">${t('srcNote')}</p>`;
  if(what==='pool'){mt.textContent=G.lang==='ru'?'Пул наград':'Item pool';mb.innerHTML=fairPoolDescription(g,bn,S);return;}
  if (what === 'pity') {
    mt.textContent = t('pity') + ' · ' + bnName(bn);
    mb.innerHTML = `<p>${rarLabel(g, 'top')}: <b>${B.c5} / ${bn.hard}</b> · ${rarLabel(g, 'mid')}: <b>${B.c4} / 10</b></p>
      <p>${esc(guaranteeText(g, bn, B))}</p>
      <p><b>${t('rates')}:</b> ${esc(g.rateLine(bn))}</p>
      <p><b>${t('rules')}:</b><br>${esc(g.rules())}</p>
      <button class="btn small danger" data-act="resetpity">${t('resetPity')}</button>${note}`;
  } else if(what==='zzsel'&&g.key==='zzz'){mt.textContent='Выбор S-агента';mb.innerHTML='<div class="pick-list">'+ZZ_STD_CH.map(n=>`<button data-act="zzpick" data-v="${esc(n)}">${esc(n)}</button>`).join('')+'</div>';
  } else if (what === 'sel50') {
    mt.textContent = t('sel50');
    mb.innerHTML = `<p>${t('pickChar')}</p><div class="pick-list">${bn.std5.map(n => `<button data-act="selpick" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div>${note}`;
  } else {
    mt.textContent = t('bset') + ' · ' + bnName(bn);
    let extra = '';
    if (bn.fate) {
      extra = `<p><b>${t('fate')}:</b> ${t('pickDesired')}</p>
        <div class="pick-list">${byNames(g, bn.feat5(S)).map(i => `<button class="${S.fpDesired === i.n ? 'on' : ''}" data-act="fpick" data-v="${esc(i.n)}">${esc(nm(i))}</button>`).join('')}</div>`;
    }
    
    if (bn.id === 'chron') {
      const pool = g.items.filter(i => i.r === 'top' && bn.types.top.includes(i.t));
      mb.innerHTML = `<p>${t('pickHint')} (${S.picks.length}/3)</p>
        <div class="pick-list">${pool.map(i => `<button class="${S.picks.includes(i.n) ? 'on' : ''}" data-act="pick" data-v="${esc(i.n)}">${esc(nm(i))} <small>(${rarLabel(g, 'top')}${i.t === 'weapon' ? ' · ' + i.wp : ''})</small></button>`).join('')}</div>
        <p style="margin-top:14px"><b>${t('rules')}:</b><br>${esc(g.rules())}</p>
        <button class="btn small danger" data-act="resetpity">${t('resetPity')}</button>${note}`;
    } else {
      mb.innerHTML = `${extra}<p><b>${t('rules')}:</b><br>${esc(g.rules())}</p>
        <button class="btn small danger" data-act="resetpity">${t('resetPity')}</button>${note}`;
    }
  }
}

/* =====================================================================
   12. CUSTOM BANNER LAB
   ===================================================================== */
let CUSTOMS = (load('gacha_custom', { list: [] }).list) || [];
let CUSTATES = load('gacha_custom_state', {});
let CU = load('gacha_custom_ui', { b: null, quick: false });
function saveCustoms() { store('gacha_custom', { list: CUSTOMS }); }
function getCUState(id) {
  const def = { bal: 100000, st: {}, hist: [], cons: {}, board: {} };
  if (!CUSTATES[id] || typeof CUSTATES[id] !== 'object') CUSTATES[id] = def;
  const s = CUSTATES[id];
  // repair missing / broken fields of older saves (keeps all existing data)
  if (typeof s.bal !== 'number' || !isFinite(s.bal)) s.bal = 100000;
  if (!s.st || typeof s.st !== 'object') s.st = {};
  if (!Array.isArray(s.hist)) s.hist = [];
  if (!s.cons || typeof s.cons !== 'object') s.cons = {};
  if (!s.board || typeof s.board !== 'object') s.board = {};
  return s;
}
/* Fills in any missing/invalid fields of a saved custom banner without removing anything */
function normalizeCustom(bn) {
  if (!bn || typeof bn !== 'object') return bn;
  const num = (v, d, min) => { const x = Number(v); return isFinite(x) && x >= (min || 0) ? x : d; };
  if (!bn.id) bn.id = 'cu' + Date.now() + Math.floor(Math.random() * 1000);
  if (!bn.name) bn.name = t('yourBanner');
  if (!['genshin', 'zzz', 'nte'].includes(bn.tpl)) bn.tpl = 'genshin';
  bn.c1 = bn.c1 || '#c8972b'; bn.c2 = bn.c2 || '#2b1d05';
  bn.cost = num(bn.cost, 160, 1);
  bn.base5 = num(bn.base5, .006, 0); bn.base4 = num(bn.base4, .051, 0);
  if (bn.base5 > 1) bn.base5 /= 100; if (bn.base4 > 1) bn.base4 /= 100;
  bn.hard = Math.max(1, Math.round(num(bn.hard, 90, 1)));
  bn.soft = Math.min(bn.hard, Math.max(1, Math.round(num(bn.soft, 74, 1))));
  bn.step = num(bn.step, .06, 0);
  bn.mode = bn.mode === 'none' ? 'none' : '5050';
  bn.rate = num(bn.rate, .5, 0); if (bn.rate > 1) bn.rate /= 100;
  if (!Array.isArray(bn.items)) bn.items = [];
  bn.items.forEach(it => {
    if (!it.n) it.n = it.ru || '???';
    if (!it.ru) it.ru = it.n;
    if (!['top', 'mid', 'low'].includes(it.r)) it.r = 'top';
    if (!TYPE_ALL_N.includes(it.t)) it.t = 'char';
    if (!it.el) it.el = 'Material';
    if (!it.wp) it.wp = it.t;
  });
{ const bgv = typeof bn.bg === 'string' ? bn.bg : ''; bn.bg = (/^(grad:|data:image|idb:|dsc:|https?:\/\/)/.test(bgv) && bgv.length <= 8e6) ? bgv : ''; } // этап 6: фон картинкой/пресетом
  bn.tags = Array.isArray(bn.tags) ? bn.tags.map(x => String(x).trim()).filter(Boolean).slice(0, 12)
    : (typeof bn.tags === 'string' ? bn.tags.split(',').map(x => x.trim()).filter(Boolean).slice(0, 12) : []);
  return bn;
}
const TYPE_ALL_N = ['char','weapon','agent','engine','arc','item','skin'];
CUSTOMS.forEach(normalizeCustom);
function saveCUState() { store('gacha_custom_state', CUSTATES); }
function curCustom() { return CUSTOMS.find(b => b.id === CU.b) || CUSTOMS[0] || null; }
const TPL = {
  genshin: { rar:{ top:'5★', mid:'4★', low:'3★' }, rc:{ top:'#ffd46b', mid:'#b98cff', low:'#e8e8ee' }, elmap:ELG, dupe:{ p:'C' } },
  zzz:     { rar:{ top:'S', mid:'A', low:'B' }, rc:{ top:'#ffe24a', mid:'#c07bff', low:'#c9d1dc' }, elmap:ELZ, dupe:{ p:'M' } },
  nte:     { rar:{ top:'S', mid:'A', low:'B' }, rc:{ top:'#ffe600', mid:'#b26bff', low:'#9aa3ad' }, elmap:ELN, dupe:{ p:'A' } }
};
function customGame(bn) { return Object.assign({}, TPL[bn.tpl], { key:'custom', tpl: bn.tpl, items: bn.items, title: bn.name, cur:{ ru:'Валюта', en:'Currency' } }); }
function customBannerRT(bn) {
  const all = ['char','weapon','agent','engine','arc','item','skin'];
  return {
    id: bn.id, items: bn.items,
    mode: bn.tpl === 'nte' ? (bn.mode === '5050' ? '5050' : 'always') : bn.mode,
    rate: bn.rate, hard: bn.hard, soft: bn.soft, step: bn.step,
    base5: bn.base5, base4: bn.base4, aInd: bn.tpl === 'nte',
    feat5: () => bn.items.filter(i => i.feat && i.r === 'top').map(i => i.n),
    feat4: bn.items.filter(i => i.feat && i.r === 'mid').map(i => i.n),
    types: { top: all, mid: all, low: all }
  };
}

/* ===== Этап 6: фон баннера, галерея наград, пробный прогон ===== */
const BG_PRESETS = [
  ['#7b3ff2', '#12233f', 'Фиолетовая ночь'],
  ['#ff7a59', '#7a1030', 'Закат'],
  ['#19c2a6', '#07304a', 'Бирюза'],
  ['#ffd76b', '#8a4b12', 'Золото'],
  ['#5b8cff', '#101c3f', 'Глубокий космос'],
  ['#ff5fa2', '#3d0a2e', 'Сакура']
];
let edTplNow = 'genshin';
let edBgRef = '';
function resolveImgRef(ref) {
  if (!ref || typeof ref !== 'string') return '';
  if (ref.startsWith('idb:')) return (typeof idbUrl === 'function' ? idbUrl(ref) : '') || '';
  if (ref.startsWith('dsc:')) return (typeof dscUrl === 'function' ? dscUrl(ref) : '') || '';
  return ref;
}
function bannerBgImage(bn) {
  const bg = (bn && bn.bg) || '';
  const c1 = (bn && bn.c1) || '#c8972b', c2 = (bn && bn.c2) || '#2b1d05';
  if (bg.startsWith('grad:')) {
    const parts = bg.slice(5).split(',');
    if (parts.length === 2 && /^#[0-9a-f]{3,8}$/i.test(parts[0]) && /^#[0-9a-f]{3,8}$/i.test(parts[1]))
      return 'linear-gradient(120deg,' + parts[0] + ',' + parts[1] + ')';
  }
  const u = bg && !bg.startsWith('grad:') ? resolveImgRef(bg) : '';
  if (u) return 'linear-gradient(180deg,#00000073,#000000b8),url("' + u.replace(/["\\]/g, '') + '")';
  return 'linear-gradient(120deg,' + c1 + ',' + c2 + ')';
}
function bannerBgCSS(bn) {
  const bg = (bn && bn.bg) || '';
  const img = bannerBgImage(bn);
  const isImg = bg && !bg.startsWith('grad:') && img.indexOf('url(') >= 0;
  return 'background-image:' + img + (isImg ? ';background-size:cover;background-position:center' : '');
}

function rewardsGalleryHTML(bn) {
  const ruL = G.lang === 'ru';
  const cg = customGame(bn);
  const order = { top: 0, mid: 1, low: 2 };
  const items = [...(bn.items || [])].sort((a, b) => (order[a.r] - order[b.r]) || ((b.feat ? 1 : 0) - (a.feat ? 1 : 0)));
  if (!items.length) return '<p class="small-note">—</p>';
  return '<div class="rw-grid">' + items.map(it => {
    const src = it.img ? imgOf(cg, it).card : '';
    const col = (((TPL[bn.tpl] || {}).rc) || {})[it.r] || '#999';
    return '<figure class="rw-card"><div class="rw-img">' + (src ? '<img src="' + esc(src) + '" alt="" loading="lazy" onerror="this.remove()">' : '<svg class="ph-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M3 17l5-4 4 3 3-2 6 4"/></svg>') +
      '</div><figcaption><b>' + esc(it.ru || it.n || '') + '</b>' +
      (it.cap ? '<small>' + esc(it.cap) + '</small>' : '') +
      '<span class="rw-badges"><i class="rw-rar" style="--rc:' + col + '">' + esc(rarLabel(cg, it.r)) + '</i>' +
      (it.feat ? '<i class="rw-feat">UP</i>' : '') +
      '<em>' + esc(it.t || '') + (it.el ? ' · ' + esc(it.el) : '') + '</em></span></figcaption></figure>';
  }).join('') + '</div>';
}
window.rewardsGalleryHTML = rewardsGalleryHTML;
function openRewardsGallery(bn) {
  const ruL = G.lang === 'ru';
  const v = document.createElement('div');
  v.className = 'ws-preview'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', bn.name);
  v.innerHTML = '<div class="ws-preview-box"><div class="ws-preview-top"><div><small>REWARDS / ' + esc(bn.tpl.toUpperCase()) + '</small><h2>' + esc(bn.name) + '</h2></div><button class="workshop-x" aria-label="' + (ruL ? 'Закрыть' : 'Close') + '">×</button></div>' +
    '<p>' + (ruL ? 'Цена' : 'Cost') + ': ' + fmt(bn.cost) + ' · ' + (ruL ? 'Гарант' : 'Pity') + ': ' + bn.hard + ' · ' + (ruL ? 'Наград' : 'Items') + ': ' + (bn.items || []).length + '</p>' +
    rewardsGalleryHTML(bn) + '</div>';
  document.body.appendChild(v);
  const old = document.activeElement;
  const close = () => { v.remove(); if (old && old.focus) { try { old.focus(); } catch (e) { /* возврат фокуса не удался — модалка уже закрыта */ } } };
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('.workshop-x')) close(); });
  v.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
  const f = v.querySelector('button'); if (f) f.focus();
}
window.openRewardsGallery = openRewardsGallery;
function simulateBanner(def, n) {
  const bn = normalizeCustom(JSON.parse(JSON.stringify(def || {})));
  const out = { n: n || 90, total: 0, byRar: { top: 0, mid: 0, low: 0 }, byItem: {}, list: [] };
  if (!bn.items || !bn.items.length) return out;
  const cg = customGame(bn), rt = customBannerRT(bn);
  const S = { st: {}, cons: {}, hist: [] }; // временное состояние: без валюты, истории и сейвов
  for (let i = 0; i < out.n; i++) {
    const rec = rollOne(cg, rt, S);
    out.total++;
    out.byRar[rec.r] = (out.byRar[rec.r] || 0) + 1;
    if (!out.byItem[rec.n]) out.byItem[rec.n] = { n: rec.n, r: rec.r, c: 0, f: 0 };
    out.byItem[rec.n].c++;
    if (rec.f) out.byItem[rec.n].f++;
  }
  out.list = Object.values(out.byItem).sort((x, y) => y.c - x.c);
  return out;
}
window.simulateBanner = simulateBanner;
function simResultHTML(res, def) {
  const ruL = G.lang === 'ru';
  const cg = customGame(def);
  const rcMap = (TPL[def.tpl] || {}).rc || {};
  const pct = x => res.total ? (x / res.total * 100).toFixed(1) + '%' : '—';
  const row = (r, base) => '<tr><td><span class="sim-dot" style="background:' + (rcMap[r] || '#999') + '"></span>' + esc(rarLabel(cg, r)) + '</td><td>' + (res.byRar[r] || 0) + '</td><td>' + pct(res.byRar[r] || 0) + '</td><td>' + base + '</td></tr>';
  const tops = res.list.filter(x => x.r === 'top');
  return '<div class="sim-box"><div class="sim-head"><strong>🧪 ' + (ruL ? 'Пробный прогон' : 'Test run') + ' · ' + res.n + ' ' + (ruL ? 'круток (без валюты и истории)' : 'pulls (no currency or history)') + '</strong>' +
    '<button type="button" class="btn small ghost" data-act="simclose">✕</button></div>' +
    '<table class="sim-table"><tr><th>' + (ruL ? 'Редкость' : 'Rarity') + '</th><th>' + (ruL ? 'Выпало' : 'Rolled') + '</th><th>' + (ruL ? 'Доля' : 'Share') + '</th><th>' + (ruL ? 'Задано' : 'Set') + '</th></tr>' +
    row('top', (def.base5 * 100).toFixed(2) + '%') +
    row('mid', (def.base4 * 100).toFixed(2) + '%' + (ruL ? ' (+гарант ×10)' : ' (+10 pity)')) +
    row('low', ruL ? 'остальное' : 'rest') +
    '</table>' +
    (tops.length ? '<p class="sim-tops"><b>' + esc(rarLabel(cg, 'top')) + ':</b> ' + tops.map(x => esc(x.n) + ' ×' + x.c + (x.f ? ' (UP ×' + x.f + ')' : '')).join(' · ') + '</p>' : '<p class="sim-tops">' + (ruL ? 'TOP в этом прогоне не выпал. Проверьте гарант и шансы.' : 'No TOP in this run. Check pity and odds.') + '</p>') +
    (def.tpl === 'nte' ? '<p class="small-note">' + (ruL ? 'Для шаблона NTE прогон упрощённый: без механики поля 72.' : 'For the NTE template this is a simplified run without the 72-board.') + '</p>' : '') +
    '</div>';
}
window.simResultHTML = simResultHTML;
function edCollectBg() {
  const sel = document.getElementById('ce-bg');
  if (!sel) return edBgRef || '';
  const v = sel.value;
  if (v === '__image') return edBgRef || '';
  if (v === '__grad' || v === '') {
    const a = (document.getElementById('ce-bg-ga') || {}).value || '#7b3ff2';
    const b = (document.getElementById('ce-bg-gb') || {}).value || '#12233f';
    return 'grad:' + a + ',' + b;
  }
  return v || '';
}
function edBgPreview() {
  const pv = document.getElementById('ce-bg-preview'); if (!pv) return;
  const c1 = (document.getElementById('ce-c1') || {}).value || '#c8972b';
  const c2 = (document.getElementById('ce-c2') || {}).value || '#2b1d05';
  pv.style.cssText = bannerBgCSS({ bg: edCollectBg(), c1, c2 });
}
function edBgSyncUI() {
  const sel = document.getElementById('ce-bg'); if (!sel) return;
  const ir = document.getElementById('ce-bg-imgrow'), gr = document.getElementById('ce-bg-gradrow');
  if (ir) ir.hidden = sel.value !== '__image';
  if (gr) gr.hidden = sel.value !== '__grad';
  edBgPreview();
}
function edBgInitUI(bn) {
  const sel = document.getElementById('ce-bg'); if (!sel) return;
  const bg = (bn && bn.bg) || '';
  edBgRef = '';
  if (bg.startsWith('grad:')) {
    const vals = [...sel.options].map(o => o.value);
    if (vals.includes(bg)) sel.value = bg;
    else {
      sel.value = '__grad';
      const parts = bg.slice(5).split(',');
      const ga = document.getElementById('ce-bg-ga'), gb = document.getElementById('ce-bg-gb');
      if (ga && /^#[0-9a-f]{6}$/i.test(parts[0] || '')) ga.value = parts[0];
      if (gb && /^#[0-9a-f]{6}$/i.test(parts[1] || '')) gb.value = parts[1];
    }
  } else if (bg) { sel.value = '__image'; edBgRef = bg; }
  else { // этап 8: фона нет — свой градиент, посеянный из цветов баннера
    sel.value = '__grad';
    const ga = document.getElementById('ce-bg-ga'), gb = document.getElementById('ce-bg-gb');
    const c1v = (bn && bn.c1) || '', c2v = (bn && bn.c2) || ''; // этап 9: полей ce-c1/ce-c2 больше нет — сид из данных баннера
    if (ga) ga.value = /^#[0-9a-f]{6}$/i.test(c1v) ? c1v : '#7b3ff2';
    if (gb) gb.value = /^#[0-9a-f]{6}$/i.test(c2v) ? c2v : '#12233f';
  }
  edBgSyncUI();
  if (edBgRef.startsWith('idb:') && window.__storage4b && __storage4b.getBlob) {
    __storage4b.getBlob(edBgRef.slice(4)).then(bl => {
      if (!bl) return;
      const pv = document.getElementById('ce-bg-preview'); if (!pv) return;
      pv.style.backgroundImage = 'linear-gradient(180deg,#00000073,#000000b8),url("' + URL.createObjectURL(bl) + '")';
      pv.style.backgroundSize = 'cover'; pv.style.backgroundPosition = 'center';
    }).catch(() => { /* превью фона из IDB не применилось — редактор работает дальше */ });
  }
}
function openCropDialog(file, aspect, onDone) {
  /* Этап 7: пользователь сам выбирает видимую часть картинки (фон 16:9, награды 1:1). */
  const ruL = G.lang === 'ru';
  const url = URL.createObjectURL(file);
  const v = document.createElement('div');
  v.className = 'ws-preview crop-overlay'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true');
  v.innerHTML = '<div class="ws-preview-box crop-box">' +
    '<div class="ws-preview-top"><div><h3 style="margin:0">✂️ ' + (ruL ? 'Кадрирование' : 'Crop') + '</h3><small>' + (ruL ? 'Тяни картинку и крути масштаб: видна будет только часть в рамке' : 'Drag the image and zoom: only the framed part will be used') + '</small></div>' +
    '<button type="button" class="workshop-x" data-crop="cancel" aria-label="' + (ruL ? 'Закрыть' : 'Close') + '">×</button></div>' +
    '<div class="crop-frame"><img class="crop-img" alt=""></div>' +
    '<label class="crop-zoom">🔍 <input type="range" class="crop-range" min="100" max="300" value="100" aria-label="' + (ruL ? 'Масштаб' : 'Zoom') + '"></label>' +
    '<div class="ws-actions">' +
    '<button type="button" class="primary" data-crop="ok">✓ ' + (ruL ? 'Применить' : 'Apply') + '</button>' +
    '<button type="button" data-crop="cancel">' + (ruL ? 'Отмена' : 'Cancel') + '</button></div></div>';
  document.body.appendChild(v);
  const img = v.querySelector('.crop-img');
  const frame = v.querySelector('.crop-frame');
  const range = v.querySelector('.crop-range');
  frame.style.aspectRatio = String(aspect);
  v.style.setProperty('--crop-aspect', String(aspect));
  const st = { natW: 0, natH: 0, zoom: 1, x: 0, y: 0 };
  let FW = 0, FH = 0, baseW = 0, baseH = 0, rafId = 0;
  function measureFrame() { FW = frame.clientWidth; FH = frame.clientHeight; }
  /* Кадрирование только transform: картинка отрисована в базовом cover-размере (zoom=1),
     масштаб — через scale, сдвиг — через translate3d. Никаких width/height на драге/зуме. */
  function baseScale() { return Math.max(FW / st.natW, FH / st.natH); }
  function clampPos() {
    const w = baseW * st.zoom, h = baseH * st.zoom;
    st.x = Math.min(0, Math.max(FW - w, st.x));
    st.y = Math.min(0, Math.max(FH - h, st.y));
  }
  function applySize() {
    const bs = baseScale();
    baseW = st.natW * bs; baseH = st.natH * bs;
    img.style.width = baseW + 'px';
    img.style.height = baseH + 'px';
  }
  function renderNow() {
    if (!st.natW || !baseW) return;
    clampPos();
    img.style.transform = 'translate3d(' + Math.round(st.x) + 'px,' + Math.round(st.y) + 'px,0) scale(' + st.zoom + ')';
  }
  function render() { /* coalescing: несколько pointermove за кадр — один рендер */
    if (rafId) return;
    rafId = requestAnimationFrame(() => { rafId = 0; renderNow(); });
  }
  function center() {
    measureFrame();
    applySize();
    st.x = (FW - baseW * st.zoom) / 2;
    st.y = (FH - baseH * st.zoom) / 2;
    renderNow();
  }
  function setZoom(z) { /* зум от центра рамки — картинка не «прыгает» под курсором */
    const ix = (FW / 2 - st.x) / st.zoom, iy = (FH / 2 - st.y) / st.zoom;
    st.zoom = Math.min(3, Math.max(1, z));
    st.x = FW / 2 - ix * st.zoom;
    st.y = FH / 2 - iy * st.zoom;
    render();
  }
  img.onload = () => { st.natW = img.naturalWidth; st.natH = img.naturalHeight; if (st.natW) center(); };
  img.src = url;
  let drag = null;
  frame.addEventListener('pointerdown', e => {
    drag = { px: e.clientX, py: e.clientY, x: st.x, y: st.y };
    try { frame.setPointerCapture(e.pointerId); } catch (err) { /* захват указателя недоступен — перетаскивание продолжится без него */ }
  });
  frame.addEventListener('pointermove', e => {
    if (!drag) return;
    st.x = drag.x + (e.clientX - drag.px);
    st.y = drag.y + (e.clientY - drag.py);
    render();
  });
  const endDrag = () => { drag = null; };
  frame.addEventListener('pointerup', endDrag);
  frame.addEventListener('pointercancel', endDrag);
  let lastRangeZ = 1;
  range.addEventListener('input', () => { const z = Number(range.value) / 100; if (z !== lastRangeZ) { lastRangeZ = z; setZoom(z); } });
  const onResize = () => { if (!st.natW) return; measureFrame(); applySize(); renderNow(); };
  window.addEventListener('resize', onResize);
  let finished = false;
  function cleanup() {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    try { URL.revokeObjectURL(url); } catch (e) { /* objectURL уже отозван или неизвестен — молчим */ }
    v.remove();
  }
  function finish(ok) {
    if (finished) return; finished = true;
    if (!ok || !st.natW) { cleanup(); if (onDone) onDone(null); return; }
    const fw = frame.clientWidth, fh = frame.clientHeight;
    const bs = baseScale() * st.zoom;
    const sx = -st.x / bs, sy = -st.y / bs, sw = fw / bs, sh = fh / bs;
    const outW = aspect >= 1.5 ? 1280 : 720;
    const outH = Math.round(outW / aspect);
    const cv = document.createElement('canvas'); cv.width = outW; cv.height = outH;
    try { cv.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH); } catch (e) { cleanup(); if (onDone) onDone(null); return; }
    cv.toBlob(bl => { cleanup(); if (onDone) onDone(bl); }, 'image/jpeg', 0.85);
  }
  v.addEventListener('click', e => {
    const b = e.target.closest('[data-crop]');
    if (!b) return;
    finish(b.dataset.crop === 'ok');
  });
  v.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); finish(false); } });
  const okBtn = v.querySelector('[data-crop="ok"]'); if (okBtn) okBtn.focus();
}
window.openCropDialog = openCropDialog;
function edBgFilePicked(f) {
  if (!f) return;
  const done = ref => { edBgRef = ref || ''; edBgPreview(); toast(G.lang === 'ru' ? 'Фон выбран' : 'Background chosen'); };
  const storeBlob = blob => {
    const file2 = new File([blob], f.name || 'bg.jpg', { type: blob.type || 'image/jpeg' });
    const viaData = () => { const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(blob); };
    if (typeof idbStoreImage === 'function') idbStoreImage(file2).then(ref => { if (ref) done(ref); else viaData(); }).catch(viaData);
    else viaData();
  };
  if (typeof openCropDialog === 'function') openCropDialog(f, 16 / 9, blob => { const inp = document.getElementById('ce-bg-file'); if (inp) inp.value = ''; if (blob) storeBlob(blob); });
  else storeBlob(f);
}

function edFillThumbs() {
  const st = window.__storage4b;
  $$('#ce-items .citem').forEach(row => {
    const img = $('.thumb', row); if (!img) return;
    const ref = img.dataset.ref || '';
    if (img.getAttribute('src') || !ref.startsWith('idb:')) return;
    if (st && st.getBlob) st.getBlob(ref.slice(4)).then(bl => { if (bl) { img.src = URL.createObjectURL(bl); img.hidden = false; const ni = $('.citem-noimg', row); if (ni) ni.hidden = true; } }).catch(() => { /* блоба нет в IDB — превью картинки останется пустым */ });
  });
}
function edRarLabels(tpl) {
  const t2 = TPL[tpl] || TPL.genshin;
  $$('#ce-items .ci-rar').forEach(sel => {
    [...sel.options].forEach(o => { o.textContent = t2.rar[o.value] || o.value.toUpperCase(); });
    sel.style.setProperty('--rc', (t2.rc || {})[sel.value] || '#999');
  });
}

function buildCustom() {
  const root = $('#page-custom');
  root.innerHTML = `
  <div class="wrap">
    <header class="ghead">
      
      <h1 class="gtitle">${G.lang==='ru'?'Мастерская баннеров':'Banner workshop'}</h1>
      <div class="balbox"><span>${t('balance')}</span><b id="bal-custom"></b>
        <button class="btn small" data-act="add">${t('addCur')}</button></div>
    </header>
    <nav class="gtabs" aria-label="${G.lang==='ru'?'Разделы конструктора':'Builder sections'}">
      <button class="tb" data-custom-tab="banners">▦ ${G.lang==='ru'?'Мои баннеры':'My banners'}</button><button class="tb" data-custom-tab="shared">◇ ${G.lang==='ru'?'Общая мастерская':'Shared workshop'}</button><button class="tb" data-custom-tab="collection">${G.lang==='ru'?'Полученные награды':'Rewards'}</button><button class="tb" data-custom-tab="history">${G.lang==='ru'?'История круток':'Pull history'}</button>
    </nav>
    <section class="builder-section builder-top" data-custom-panel="pull">
    <div class="play-context"><button type="button" data-return-banners>← ${G.lang==='ru'?'К моим баннерам':'Back to my banners'}</button><span>${G.lang==='ru'?'КРУТКИ ВЫБРАННОГО БАННЕРА':'SELECTED BANNER / PULLS'}</span></div>
    <div class="btabs" id="bt-custom"></div>
    <div class="bstage" id="bs-custom"></div>
    <details class="custom-note"><summary>${G.lang==='ru'?'Подробнее о баннере':'Banner details'}</summary><div class="advanced-content"><div class="panel pity" id="pt-custom"></div></div></details>
    <div class="pullbtns" id="custom-pull-buttons">
      <button class="btn big" data-act="pull" data-v="1"><span>${t('pull1')}</span><small id="c-cost1"></small></button>
      <button class="btn big gold" data-act="pull" data-v="10"><span>${t('pull10')}</span><small id="c-cost10"></small></button>
    </div>
    <div id="custom-board-open" hidden><button class="btn big gold" data-act="custom-board">🎲 ${G.lang==='ru'?'Открыть поле':'Open board'}</button></div>
    <div class="pullopts">
      <label><input type="checkbox" data-act="quick" ${CU.quick ? 'checked' : ''}> ${t('quick')}</label>
    </div>
    </section>
    <section class="builder-section" data-custom-panel="banners" hidden><div id="local-workshop" class="workshop-inline">
      <header class="unified-intro"><div><small>GACHA HUB / BANNER WORKSHOP</small><h2>${G.lang==='ru'?'Мои баннеры':'My banners'}</h2><p>${G.lang==='ru'?'Создавайте, редактируйте и запускайте свои баннеры.':'Create, edit and play your own banners.'}</p></div><span class="local-badge">${G.lang==='ru'?'НА ЭТОМ УСТРОЙСТВЕ':'ON THIS DEVICE'}</span></header>
      <div class="ws-toolbar"><input id="ws-search" type="search" placeholder="${G.lang==='ru'?'Поиск баннера или персонажа':'Search banner or character'}" aria-label="${G.lang==='ru'?'Поиск':'Search'}"><select id="ws-filter" aria-label="${G.lang==='ru'?'Игра':'Game'}"><option value="all">${G.lang==='ru'?'Все игры':'All games'}</option><option value="genshin">Genshin Impact</option><option value="zzz">Zenless Zone Zero</option><option value="nte">Neverness to Everness</option></select><select id="ws-tag" aria-label="${G.lang==='ru'?'Тег':'Tag'}"><option value="all">${G.lang==='ru'?'Все теги':'All tags'}</option></select><select id="ws-sort" aria-label="${G.lang==='ru'?'Сортировка':'Sort'}"><option value="new">${G.lang==='ru'?'Обычный порядок':'Default order'}</option><option value="name">${G.lang==='ru'?'По имени':'By name'}</option><option value="pulls">${G.lang==='ru'?'По числу круток':'By pulls'}</option></select><button type="button" class="ws-tool" data-ws="export-selected">📦 ${G.lang==='ru'?'Скачать выбранные ZIP':'Download selected ZIP'}</button><button type="button" class="ws-tool" data-ws="import">↓ ${G.lang==='ru'?'Импорт JSON':'Import JSON'}</button><button type="button" class="ws-tool primary" data-ws="create">＋ ${G.lang==='ru'?'Создать баннер':'Create banner'}</button></div>
      <div class="ws-intro"><h3>${G.lang==='ru'?'Ваша коллекция баннеров':'Your banner collection'}</h3><small id="ws-count"></small></div><div id="ws-grid" class="ws-grid"></div><details class="ws-footnote"><summary>${G.lang==='ru'?'Что входит в экспорт':'What is included in export'}</summary><p>${G.lang==='ru'?'В экспорт входят баннер, поле и встроенные изображения; внешние изображения остаются ссылками. История и баланс в экспорт баннера не входят. Для сохранения прогресса используйте «Экспорт всех» в настройках. Звуковые файлы хранятся отдельно.':'Banner export includes the board and embedded images; external images remain links. History and balance are excluded. Use Export all in settings to back up progress. Audio files are stored separately.'}</p></details>
    </div></section>
    <section class="builder-section" data-custom-panel="shared" hidden><div id="shared-workshop" class="workshop-inline"></div></section>
    <section class="builder-section" data-custom-panel="collection" hidden><div id="collection-custom"></div></section>
    <section class="builder-section" data-custom-panel="history" hidden><div class="panel" id="cuhist"></div></section>
  </div>
  <div class="ov custom" id="ov-custom">
    <canvas id="cv-custom"></canvas>
    <div class="ov-stage" id="st-custom"></div>
    <div class="ov-grid" id="gr-custom"></div>
    <button class="btn ov-ok" id="ok-custom" hidden data-act="ovclose">${t('close')}</button>
    <button class="ov-skip" data-act="skip">SKIP »</button>
  </div>
  <div class="modal" id="md-custom" hidden>
    <div class="mbox wide"><button class="mx" data-act="mclose">×</button>
      <h2 id="mt-custom"></h2><div id="mb-custom"></div></div>
  </div>`;
  if (!root.dataset.bound) {
    root.dataset.bound = '1';
    root.addEventListener('click', onCustomClick);
    root.addEventListener('change', onCustomChange);
  }
  const ws=root.querySelector('#local-workshop');
  ws.addEventListener('click',e=>workshopClick(e));ws.addEventListener('input',e=>{if(e.target.id==='ws-search'&&typeof workshopRender==='function')workshopRender()});ws.addEventListener('change',e=>{if((e.target.id==='ws-filter'||e.target.id==='ws-tag'||e.target.id==='ws-sort')&&typeof workshopRender==='function')workshopRender();if(e.target.classList&&e.target.classList.contains('ws-export-check')){const n2=ws.querySelectorAll('.ws-export-check:checked').length;const bx=ws.querySelector('[data-ws="export-selected"]');if(bx)bx.textContent='📦 '+(G.lang==='ru'?'Скачать выбранные ZIP':'Download selected ZIP')+(n2?' ('+n2+')':'');}});
  refreshCustom();
  customSetTab(CU.tab||'banners');
}
function refreshCustom() {
  const bn = curCustom();
  if (bn) CU.b = bn.id;
  renderBal({ key:'custom' });
  renderCustomPanel();
  if(CU.tab==='banners')renderCustomList();
  if(CU.tab==='history')renderCustomHist();
  if(CU.tab==='collection')renderCustomCollection();
}
function customSetTab(tab){
  if(!['pull','banners','shared','collection','history'].includes(tab))tab='banners';
  const before=CU.tab;CU.tab=tab;store('gacha_custom_ui',CU);$('#page-custom').dataset.activeTab=tab;
  $$('#page-custom [data-custom-panel]').forEach(el=>el.hidden=el.dataset.customPanel!==tab);
  $$('#page-custom [data-custom-tab]').forEach(el=>el.classList.toggle('on',el.dataset.customTab===tab));
  if(tab==='banners')renderCustomList();if(tab==='history')renderCustomHist();if(tab==='collection')renderCustomCollection();
  if(tab==='shared'&&typeof window.__pubWsShow==='function')window.__pubWsShow();
  if(before!==tab)hubAnimatePanel(document.querySelector(`#page-custom [data-custom-panel="${tab}"]`));
}
function renderCustomPanel() {
  const bn = curCustom();
  const bt = $('#bt-custom'), bs = $('#bs-custom'), pt = $('#pt-custom');
  if (!bt) return;
  $('#custom-pull-buttons').hidden=!bn||!!(bn.tpl==='nte'&&bn.board72);
  $('#page-custom .builder-top > .custom-note').hidden=!bn;
  $('#page-custom .builder-top > .pullopts').hidden=!bn||!!(bn.tpl==='nte'&&bn.board72);
  $('#custom-board-open').hidden=!(bn&&bn.tpl==='nte'&&bn.board72);
  bt.innerHTML = CUSTOMS.map(b => `<button class="bt ${bn && b.id === bn.id ? 'on' : ''}" style="--g:${esc(bannerBgImage(b))};${esc(bannerBgCSS(b))}" data-act="b" data-v="${b.id}"><span>${esc(b.name)}</span></button>`).join(''); // этап 8: фон баннера и на чипсах
  if (!bn) {
    bs.style.setProperty('--g', 'linear-gradient(120deg,#2a0a3a,#120018)');
    bs.classList.remove('has-art');
    bs.innerHTML = `<div class="example-chip">BANNER LAB</div><div class="bs-title">${t('noCustom')}</div><div class="builder-empty"><button class="btn" data-act="create">${t('create')}</button></div>`;
    pt.innerHTML = '';
    $('#c-cost1').textContent = ''; $('#c-cost10').textContent = '';
    return;
  }
  const S = getCUState(bn.id), B = getB(S, bn.id), cg = customGame(bn);
  bs.style.cssText = bannerBgCSS(bn); // этап 6/8: фон баннера (пресет/картинка поверх базового градиента)
  bs.style.setProperty('--g', bannerBgImage(bn)); // этап 8: .bstage рисует background из var(--g) — именно туда кладём выбранный фон
  try { bs.style.setProperty('background-image', bannerBgImage(bn), 'important'); } catch (e) { /* фон страницы не применился — остальной UI не страдает */ }
  const featTop = bn.items.filter(i => i.feat && i.r === 'top');
  const art = featTop[0] || bn.items.find(i => i.r === 'top');
  const artImg = art ? imgOf(cg, art).card : '';
  bs.classList.toggle('has-art', !!artImg);
  bs.innerHTML = `<div class="bs-title${bn.name.length>30?' bs-title-l':bn.name.length>17?' bs-title-m':''}">${esc(bn.name)}</div>
    <div class="bs-sub">${t('feat')}: ${featTop.length ? featTop.map(i => esc(i.n)).join(', ') : t('noFeat')}</div>
    <div class="bs-rates">${t('rates')}: ${rarLabel(cg, 'top')} ${(bn.base5 * 100).toFixed(2)}% · ${rarLabel(cg, 'mid')} ${(bn.base4 * 100).toFixed(2)}%</div>
    ${art && art.img ? `<img class="bs-art" src="${esc(artImg)}" alt="" onerror="this.style.display='none'">` : ''}`;
  const guar = bn.mode === '5050' ? (B.g5 ? t('guar') : t('noguar').replace('{p}', Math.round(bn.rate * 100) + '%')) : t('noFeat');
  pt.innerHTML = `
    <div class="row"><span>${rarLabel(cg, 'top')} ${t('pityLbl')}</span><div class="bar"><i style="width:${Math.min(100, B.c5 / bn.hard * 100)}%"></i></div><span>${B.c5} / ${bn.hard}</span></div>
    <div class="row"><span>${rarLabel(cg, 'mid')} ${t('pityLbl')}</span><div class="bar"><i style="width:${Math.min(100, B.c4 / 10 * 100)}%"></i></div><span>${B.c4} / 10</span></div>
    <div class="detail-rates">${t('rates')}: ${rarLabel(cg,'top')} ${(bn.base5*100).toFixed(2)}% · ${rarLabel(cg,'mid')} ${(bn.base4*100).toFixed(2)}%</div><div class="guar">${esc(guar)}</div>${bn.tpl==='nte'?`<div class="foot">${bn.board72?(G.lang==='ru'?'Пользовательская карта: награды задаются для каждой клетки; проценты к клеткам не применяются.':'Custom board: rewards are assigned per cell; banner odds do not apply.'):(G.lang==='ru'?'Упрощённый шаблон NTE. Полная редактируемая карта включается в настройках баннера.':'Simplified NTE template. Enable the editable board in banner settings.')}</div>`:''}`;
  $('#c-cost1').textContent = fmt(bn.cost) + ' ' + t('cur');
  $('#c-cost10').textContent = fmt(bn.cost * 10) + ' ' + t('cur');
}
function renderCustomList() { if(typeof workshopRender==='function')workshopRender(); }
function renderCustomHist() {
  const host = $('#cuhist'), bn = curCustom();
  if (!host) return;
  if (!bn) { host.innerHTML = ''; return; }
  const S = getCUState(bn.id), cg = customGame(bn);
  const rows = S.hist.slice(-cuHistShown).reverse();
  host.innerHTML = `<h3>${t('tabHist')}</h3><button class="btn small" data-act="custom-csv">CSV</button>${S.hist.length>rows.length?'<p class="small-note">'+rows.length+' / '+S.hist.length+'</p><button type="button" class="btn small" data-act="custhistmore">'+(G.lang==='ru'?'Показать ещё':'Show more')+'</button>':''}` + (rows.length
    ? `<div class="tbl-wrap"><table><tr><th>#</th><th>${t('date')}</th><th>${t('char')}</th><th>${t('rar')}</th><th>${t('res')}</th></tr>
      ${rows.map(r => `<tr class="rowR-${r.r}"><td>${r.i}</td><td>${tstr(r.ts)}</td><td>${esc(nm(r))}${r.r==='top'&&isChar(r)?`<button type="button" class="btn small history-poster-btn" data-history-poster="${r.i}" data-game="custom">${G.lang==='ru'?'Плакат':'Poster'}</button>`:''}</td><td>${rarLabel(cg, r.r)}</td><td>${r.f ? t('featY') : ''}</td></tr>`).join('')}</table></div>`
    : `<p class="small-note">${t('noHist')}</p>`);
}
let cuBusy = false;
async function doPullCustom(bn, n) {
  if (cuBusy) return;
  normalizeCustom(bn);
  if (!bn.items.length) { toast(G.lang === 'ru' ? 'В баннере нет предметов. Добавьте их в редакторе' : 'The banner has no items. Add some in the editor'); return; }
  const S = getCUState(bn.id), cg = customGame(bn), rt = customBannerRT(bn);
  const cost = bn.cost * n;
  if (S.bal < cost) { toast(t('notEnough')); return; }
  // Tag the overlay with the animation template so template-specific visuals (canvas star, TV, board) work
  const ov = $('#ov-custom');
  if (ov) { ov.classList.remove('tpl-genshin', 'tpl-zzz', 'tpl-nte'); ov.classList.add('tpl-' + bn.tpl);
    try { ov.style.setProperty('background-image', bannerBgImage(bn), 'important'); ov.style.setProperty('background-size', 'cover', 'important'); ov.style.setProperty('background-position', 'center', 'important'); } catch (e) { /* фон оверлея не применился — остальной UI не страдает */ } } // этап 8: фон баннера на экране круток
  cuBusy = true;
  const snap = JSON.stringify(S); // for rollback if something fails
  S.bal -= cost;
  $('#ov-custom')._lastPull={cost,n};
  try {
    if (bn.tpl === 'nte') {
      const results = await doPullNTE(cg, n, rt, S);
      saveCUState(); refreshCustom();
      if (results.some(r => r.bo)) toast(t('bonus'));
      return;
    }
    const res = [];
    for (let i = 0; i < n; i++) res.push(rollOne(cg, rt, S));
    saveCUState(); refreshCustom();
    await playOverlay(cg, res, CU.quick);
    if (res.some(r => r.bo)) toast(t('bonus'));
  } catch (err) {
    console.error('Custom pull failed:', err);
    CUSTATES[bn.id] = JSON.parse(snap); // refund + restore pity
    saveCUState(); refreshCustom();
    closeOverlay('custom');
    toast((G.lang === 'ru' ? 'Ошибка крутки, валюта возвращена: ' : 'Pull error, currency refunded: ') + (err && err.message ? err.message : err));
  } finally {
    cuBusy = false;
  }
}
/* ---- Editor ---- */
const EL_ALL = ['Anemo','Pyro','Hydro','Electro','Cryo','Geo','Dendro','Weapon','Physical','Fire','Ice','Electric','Ether','Cosmos','Anima','Incantation','Chaos','Psyche','Lakshana','Solid','Liquid','Gas','Plasma','Condensate','Material'];
const TYPE_ALL = ['char','weapon','agent','engine','arc','item','skin'];
let editId = null;
function itemRowHTML(it, idx) {
  const tplNow = (document.getElementById('ce-tpl') && document.getElementById('ce-tpl').value) || edTplNow || 'genshin';
  const tplObj = TPL[tplNow] || TPL.genshin;
  const imgRef = it.img || '';
  const imgSrc = imgRef.startsWith('idb:') ? (typeof idbUrl === 'function' ? idbUrl(imgRef) : '') : imgRef.startsWith('dsc:') ? (typeof dscUrl === 'function' ? dscUrl(imgRef) : '') : imgRef;
  const urlVal = /^(data:|idb:)/.test(imgRef) ? '' : imgRef;
  return `<div class="citem" data-idx="${idx}">
    <div class="citem-grid">
      <div class="citem-media">
        <img class="thumb" src="${esc(imgSrc)}" data-ref="${esc(imgRef)}" alt="" ${imgSrc ? '' : 'hidden'} onerror="this.hidden=true">
        <span class="citem-noimg" ${imgSrc ? 'hidden' : ''}>🖼</span>
        <label class="citem-upload">📷 ${G.lang === 'ru' ? 'Картинка' : 'Image'}<input type="file" class="ci-file" accept="image/*" data-act="upload"></label>
      </div>
      <div class="citem-fields">
        <input type="text" class="ci-name citem-name" placeholder="${t('cname')}" value="${esc(it.n || '')}">
        <div class="citem-selects">
          <select class="ci-rar" style="--rc:${(tplObj.rc || {})[it.r] || '#999'}">
            ${['top', 'mid', 'low'].map(r => `<option value="${r}" ${it.r === r ? 'selected' : ''}>${esc(tplObj.rar[r] || r.toUpperCase())}</option>`).join('')}
          </select>
          <select class="ci-type">${TYPE_ALL.map(x => `<option value="${x}" ${it.t === x ? 'selected' : ''}>${x}</option>`).join('')}</select>
          <select class="ci-el">${EL_ALL.map(x => `<option value="${x}" ${it.el === x ? 'selected' : ''}>${x}</option>`).join('')}</select>
        </div>
        <input type="text" class="ci-cap citem-cap" placeholder="${t('caption')} · ${G.lang === 'ru' ? 'подпись под наградой' : 'shown under the reward'}" value="${esc(it.cap || '')}">
        <div class="citem-row2">
          <label class="citem-feat"><input type="checkbox" class="ci-feat" ${it.feat ? 'checked' : ''}> ${t('featChk')}</label>
          <span class="citem-btns">
            <button type="button" class="btn small ghost" data-act="moveitem" data-v="-1" aria-label="Вверх">↑</button>
            <button type="button" class="btn small ghost" data-act="moveitem" data-v="1" aria-label="Вниз">↓</button>
            <button type="button" class="btn small danger del" data-act="delitem">${t('del')}</button>
          </span>
        </div>
      </div>
    </div>
    <div class="row2"><input type="text" class="ci-img citem-imgurl" placeholder="${t('imgUrl')}" value="${esc(urlVal)}" data-ref="${esc(imgRef)}"></div>
  </div>`;
}
function openEditor(bn) {
  /* Этап 4а: создание и изменение баннеров своей мастерской — только после входа (каталог виден всем). */
  if (typeof requireAccount === 'function' && !requireAccount()) return;
  editId = bn ? bn.id : null;
  edTplNow = bn ? bn.tpl : 'genshin'; // этап 6: подписи редкости по шаблону
  const d = bn || { name:'', tpl:'genshin', c1:'#c8972b', c2:'#2b1d05', cost:160, base5:.006, base4:.051, hard:90, soft:74, step:.06, mode:'5050', rate:.5,
    items:[ { n:'', ru:'', r:'top', t:'char', el:'Pyro', wp:'', img:'', cap:'', feat:true }, { n:'', ru:'', r:'mid', t:'char', el:'Hydro', wp:'', img:'', cap:'', feat:false }, { n:'', ru:'', r:'low', t:'weapon', el:'Weapon', wp:'', img:'', cap:'', feat:false } ] };
  $('#mt-custom').textContent = bn ? t('edit') + ' · ' + bn.name : t('create');
  $('#mb-custom').innerHTML = `
    <nav class="ce-nav" aria-label="${G.lang==='ru'?'Создание баннера':'Banner editor'}"><button type="button" data-editor-tab="main">1 · ${G.lang==='ru'?'Основа':'Basics'}</button><button type="button" data-editor-tab="items">2 · ${G.lang==='ru'?'Награды':'Rewards'}</button><button type="button" data-editor-tab="board">3 · ${G.lang==='ru'?'Поле NTE':'NTE board'}</button><button type="button" data-editor-tab="preview">${G.lang==='ru'?'Предпросмотр':'Preview'}</button></nav><section data-editor-step="main"><div class="cedit-grid">
      <label>${t('cname')}<input type="text" id="ce-name" value="${esc(d.name)}"></label>
      <label>${G.lang==='ru'?'Теги (через запятую)':'Tags (comma-separated)'}<input type="text" id="ce-tags" value="${esc((d.tags || []).join(', '))}" placeholder="fantasy, boss"></label>
      <label>${t('tpl')}<select id="ce-tpl">
        <option value="genshin" ${d.tpl === 'genshin' ? 'selected' : ''}>${t('tplGi')}</option>
        <option value="zzz" ${d.tpl === 'zzz' ? 'selected' : ''}>${t('tplZz')}</option>
        <option value="nte" ${d.tpl === 'nte' ? 'selected' : ''}>${t('tplNte')}</option></select></label>
      <label>${G.lang === 'ru' ? 'Фон баннера' : 'Banner background'}<select id="ce-bg">
        <option value="__grad">${G.lang === 'ru' ? 'Свой градиент' : 'Custom gradient'}</option>
        <option value="__image">${G.lang === 'ru' ? 'Картинка' : 'Image'}</option>
        ${BG_PRESETS.map(pr => `<option value="grad:${pr[0]},${pr[1]}">${esc(pr[2])}</option>`).join('')}
      </select></label>
      <div id="ce-bg-imgrow" hidden><label>📷 ${G.lang === 'ru' ? 'Файл фона' : 'Background file'}<input type="file" id="ce-bg-file" accept="image/*"></label></div>
      <div id="ce-bg-gradrow" hidden>
        <label>${G.lang === 'ru' ? 'Градиент от' : 'Gradient from'}<input type="color" id="ce-bg-ga" value="#7b3ff2"></label>
        <label>${G.lang === 'ru' ? 'Градиент до' : 'Gradient to'}<input type="color" id="ce-bg-gb" value="#12233f"></label>
      </div>
      <div id="ce-bg-preview" class="ce-bg-preview"></div>
      <label>${t('cost')}<input type="number" id="ce-cost" value="${d.cost}" min="1"></label>
      <label>${t('baseTop')}<input type="number" id="ce-b5" step="0.01" value="${(d.base5 * 100).toFixed(2)}"></label>
      <label>${t('baseMid')}<input type="number" id="ce-b4" step="0.01" value="${(d.base4 * 100).toFixed(2)}"></label>
      <label>${t('hardP')}<input type="number" id="ce-hard" value="${d.hard}" min="10"></label>
      <label>${t('softP')}<input type="number" id="ce-soft" value="${d.soft}" min="1"></label>
      <label>${t('mode5050')}<select id="ce-mode">
        <option value="5050" ${d.mode === '5050' ? 'selected' : ''}>50/50</option>
        <option value="none" ${d.mode === 'none' ? 'selected' : ''}>${t('noFeat')}</option></select></label>
      <label>${t('feat')} %<input type="number" id="ce-rate" step="1" value="${Math.round(d.rate * 100)}"></label>
    </div></section>
    <section data-editor-step="items" hidden><h3>${t('items')}</h3>
    <div id="ce-items">${d.items.map((it, i) => itemRowHTML(it, i)).join('')}</div>
    <button class="btn small" data-act="additem">${t('addItem')}</button></section><section id="ce-step-board" data-editor-step="board" hidden></section><section data-editor-step="preview" hidden><div id="ce-preview"></div></section>
    <div id="ce-warnings" hidden></div><div id="ce-sim" aria-live="polite" hidden></div><div id="ce-versions" hidden></div>
    <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn" data-act="savece">${t('save')}</button>
      <button type="button" class="btn ghost" data-act="simrun">🧪 ${G.lang === 'ru' ? 'Пробный прогон' : 'Test run'}</button>
      ${bn ? `<button type="button" class="btn ghost" data-act="edversions">🕘 ${G.lang === 'ru' ? 'История правок' : 'Edit history'}</button>` : ''}
      <button class="btn ghost" data-act="mclose">${t('cancel')}</button>
    </div>`;
  boardEditorInit(bn);editorTabs();editorStep('main');
  edBgInitUI(d); edFillThumbs(); // этап 6 (этап 9: d, чтобы без полей ce-c1/ce-c2 сид брался из данных)
  $('#md-custom').hidden = false;
}
function edRowImg(row) {
  const inp = $('.ci-img', row);
  const v = inp ? inp.value.trim() : '';
  if (v) return v;
  if (inp && inp.dataset.ref) return inp.dataset.ref;
  const th = $('.thumb', row);
  return (th && th.dataset.ref) || '';
}
function collectEditor() {
  const items = $$('#ce-items .citem').map(row => {
    const name = $('.ci-name', row).value.trim();
    return {
      n: name || '???', ru: name || '???',
      r: $('.ci-rar', row).value, t: $('.ci-type', row).value, el: $('.ci-el', row).value,
      wp: $('.ci-type', row).value, img: edRowImg(row),
      cap: $('.ci-cap', row).value.trim(), feat: $('.ci-feat', row).checked
    };
  });
  const curBn = editId ? CUSTOMS.find(x => x.id === editId) : null; // этап 9: c1/c2 — служебный фолбэк, UI-полей нет
  return {
    name: $('#ce-name').value.trim() || t('yourBanner'),
    tpl: $('#ce-tpl').value, c1: (curBn && curBn.c1) || '#c8972b', c2: (curBn && curBn.c2) || '#2b1d05',
    cost: Math.max(1, Number($('#ce-cost').value) || 160),
    base5: Number($('#ce-b5').value) / 100, base4: Number($('#ce-b4').value) / 100,
    hard: Math.max(10, Number($('#ce-hard').value) || 90), soft: Math.max(1, Number($('#ce-soft').value) || 74),
    step: .06, mode: $('#ce-mode').value, rate: Number($('#ce-rate').value) / 100,
    items, bg: edCollectBg(), board72: boardCollect(), tags: String(($('#ce-tags') && $('#ce-tags').value) || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 12)
  };
}
function saveEditor(force) {
  if (!validateEditor()) return;
  const warnBox = document.getElementById('ce-warnings');
  if (!force && typeof editorWarnings === 'function') {
    const w = editorWarnings();
    if (w.length) {
      if (warnBox) {
        warnBox.hidden = false;
        warnBox.innerHTML = '<div class="ce-warn"><strong>⚠ ' + (G.lang === 'ru' ? 'Проверьте перед сохранением:' : 'Check before saving:') + '</strong><ul>' +
          w.map(x => '<li><button type="button" class="ce-warn-step" data-act="edwarnstep" data-v="' + esc(x.step || 'main') + '">' + esc(x.text) + '</button></li>').join('') +
          '</ul><button type="button" class="btn gold" data-act="savece" data-v="force">' + (G.lang === 'ru' ? 'Всё равно сохранить' : 'Save anyway') + '</button></div>';
      }
      toast(G.lang === 'ru' ? 'Есть замечания: исправьте или сохраните принудительно' : 'There are warnings: fix them or save anyway');
      return;
    }
  }
  if (warnBox) { warnBox.hidden = true; warnBox.innerHTML = ''; }
  const data = collectEditor();
  if (!data.items.some(i => i.r === 'top')) { toast(t('err')); return; }
  let savedDef = null;
  if (editId) {
    const i = CUSTOMS.findIndex(b => b.id === editId);
    if (i >= 0) { CUSTOMS[i] = normalizeCustom(Object.assign({}, CUSTOMS[i], data)); savedDef = CUSTOMS[i]; }
    CU.b = editId;
  } else {
    let id; do { id = 'cu' + Date.now().toString(36) + Math.floor(Math.random() * 1000000).toString(36); } while (CUSTOMS.some(b => b.id === id));
    savedDef = normalizeCustom(Object.assign({ id }, data));
    CUSTOMS.push(savedDef);
    CU.b = id;
  }
  store('gacha_custom_ui', CU);
  saveCustoms();
  try { if (window.__storage4b && __storage4b.versions && savedDef) __storage4b.versions.put(savedDef); } catch (e) { console.error('[editor] version snapshot on save failed', e); } /* этап 6: снимок версии только локально */
  try { if (typeof idbMigrateExisting === 'function') idbMigrateExisting().then(() => { try { refreshCustom(); } catch (e) { /* перерисовка после миграции в IDB не удалась — применённое состояние уже сохранено */ } }).catch(() => { /* миграция картинок в IDB повторится при следующей загрузке */ }); } catch (e) { /* миграция картинок в IDB повторится при следующей загрузке */ }
  closeModalEl($('#md-custom'));
  refreshCustom(); customSetTab('pull');
  toast(t('saved'));
}
function onCustomClick(e) {
  const root = e.currentTarget;
  const back=e.target.closest('[data-return-banners]');if(back&&root.contains(back)){customSetTab('banners');return;}
  const tab=e.target.closest('[data-custom-tab]');if(tab&&root.contains(tab)){customSetTab(tab.dataset.customTab);return;}
  const editorTab=e.target.closest('[data-editor-tab]');if(editorTab){editorStep(editorTab.dataset.editorTab);return;}
  if(boardEditClick(e))return;
  const el = e.target.closest('[data-act]');
  if (!el || !root.contains(el)) return;
  const act = el.dataset.act, v = el.dataset.v;
  const bn = curCustom();
  const ov = $('#ov-custom'), md = $('#md-custom');
  switch (act) {
    case 'b': CU.b = v; store('gacha_custom_ui', CU); refreshCustom(); break;
    case 'play': CU.b = v; store('gacha_custom_ui', CU); refreshCustom(); customSetTab('pull'); break;
    case 'pull': if (bn) doPullCustom(bn, Number(v)); break;
    case 'add': if (bn) { getCUState(bn.id).bal += 10000; saveCUState(); renderBal({ key:'custom' }); } break;
    case 'custom-board': if(bn?.board72)cbOpen(bn); break;
    case 'workshop': workshopOpen();break;
    case 'export-banner': {const b=CUSTOMS.find(x=>x.id===v);if(b)downloadCustom(b);break;}
    case 'import-banner': if(typeof requireAccount!=='function'||requireAccount())importFile(importCustom);break;
    case 'custhistmore': cuHistShown += 500; renderCustomHist(); break;
    case 'custom-csv': if(bn)exportHistoryCSV('custom',getCUState(bn.id));break;
    case 'create': openEditor(null); break;
    case 'edit': { const b = CUSTOMS.find(x => x.id === v); if(b&&getCUState(b.id).cbPending){toast(G.lang==='ru'?'Сначала завершите серию на поле':'Finish the board sequence first');break;}if (b) openEditor(b); break; }
    case 'del': {
      if(typeof requireAccount==='function'&&!requireAccount())break;
      if(getCUState(v).cbPending){toast(G.lang==='ru'?'Сначала завершите серию на поле':'Finish the board sequence first');break;}
      if (!confirm(t('confirmReset'))) break;
      CUSTOMS = CUSTOMS.filter(x => x.id !== v);
      delete CUSTATES[v];
      saveCustoms(); saveCUState();
      CU.b = null; store('gacha_custom_ui', CU);
      refreshCustom();
      break;
    }
    case 'mclose': closeModalEl(md); break;
    case 'ovclose': closeOverlay('custom'); break;
    case 'skip': ov.dataset.skip = '1'; break;
    case 'additem': {
      const host = $('#ce-items');
      const idx = host.children.length;
      host.insertAdjacentHTML('beforeend', itemRowHTML({ n:'', r:'mid', t:'char', el:'Anemo', img:'', cap:'', feat:false }, idx));
      break;
    }
    case 'delitem': el.closest('.citem').remove(); break;
    case 'savece': saveEditor(el.dataset.v === 'force'); break;
    case 'edwarnstep': editorStep(v); break;
    case 'simclose': { const h = document.getElementById('ce-sim'); if (h) { h.hidden = true; h.innerHTML = ''; } break; }
    case 'simrun': {
      const host = document.getElementById('ce-sim');
      try {
        const def = normalizeCustom(collectEditor());
        const res = simulateBanner(def, 90);
        if (host) { host.hidden = false; host.innerHTML = simResultHTML(res, def); }
      } catch (e) { toast((G.lang === 'ru' ? 'Ошибка прогона: ' : 'Run error: ') + (e && e.message || e)); }
      break;
    }
    case 'moveitem': {
      const row = el.closest('.citem'); if (!row) break;
      const host = $('#ce-items'); const rows = $$('#ce-items .citem');
      const idx = rows.indexOf(row); const ni = idx + Number(v);
      if (ni < 0 || ni >= rows.length) break;
      const snap = rows.map(rw => ({ n: $('.ci-name', rw).value, ru: $('.ci-name', rw).value, r: $('.ci-rar', rw).value, t: $('.ci-type', rw).value, el: $('.ci-el', rw).value, wp: $('.ci-type', rw).value, img: edRowImg(rw), cap: $('.ci-cap', rw).value.trim(), feat: $('.ci-feat', rw).checked }));
      const mv = snap.splice(idx, 1)[0]; snap.splice(ni, 0, mv);
      host.innerHTML = snap.map((it, i2) => itemRowHTML(it, i2)).join('');
      edFillThumbs();
      const nr = host.children[ni]; const nf = nr && nr.querySelector('.ci-name');
      if (nf) { nf.focus(); try { nf.setSelectionRange(nf.value.length, nf.value.length); } catch (e) { /* выделение в поле не поставилось — не критично */ } }
      break;
    }
    case 'edversions': {
      const host = document.getElementById('ce-versions'); if (!host) break;
      host.hidden = false;
      const st = window.__storage4b;
      if (!st || !st.versions) { host.innerHTML = ''; break; }
      host.innerHTML = '<p class="small-note">⏳ …</p>';
      st.versions.list(editId).then(list => {
        if (!list.length) { host.innerHTML = '<div class="ce-ver-empty small-note">' + (G.lang === 'ru' ? 'Пока нет снимков версий. Они появятся после ближайшего сохранения.' : 'No version snapshots yet. They appear after the next save.') + '</div>'; return; }
        host.innerHTML = '<div class="ce-ver"><strong>🕘 ' + (G.lang === 'ru' ? 'История правок (только на этом устройстве)' : 'Edit history (this device only)') + '</strong>' + list.map(vv => {
          const d = new Date(vv.ts);
          const dc = (vv.def.items || []).reduce((a, it) => { a[it.r] = (a[it.r] || 0) + 1; return a; }, {});
          return '<div class="ce-ver-row"><span>' + esc(d.toLocaleString(G.lang === 'ru' ? 'ru-RU' : 'en-US')) + ' · ' + esc(vv.def.name || '') + ' · ' + (vv.def.items || []).length + ' ' + (G.lang === 'ru' ? 'наград' : 'items') + ' (TOP ' + (dc.top || 0) + ' · MID ' + (dc.mid || 0) + ' · LOW ' + (dc.low || 0) + ')</span><button type="button" class="btn small ghost" data-act="edver-restore" data-v="' + esc(vv.key) + '">' + (G.lang === 'ru' ? 'Откатить' : 'Restore') + '</button></div>';
        }).join('') + '</div>';
      }).catch(() => { host.innerHTML = ''; });
      break;
    }
    case 'edver-restore': {
      const st = window.__storage4b; if (!st || !st.versions || !editId) break;
      if (!confirm(G.lang === 'ru' ? 'Откатить баннер к этой версии? Текущая версия тоже сохранится в историю.' : 'Restore this version? The current one will also be saved to history.')) break;
      const cur = CUSTOMS.find(b => b.id === editId);
      st.versions.get(v).then(async rec => {
        if (!rec || !rec.def) return;
        try { if (cur) await st.versions.put(cur); } catch (e) { console.error('[editor] version snapshot before restore failed', e); }
        const def = normalizeCustom(Object.assign({}, rec.def, { id: editId }));
        const i = CUSTOMS.findIndex(b => b.id === editId);
        if (i >= 0) CUSTOMS[i] = def;
        saveCustoms();
        try { if (typeof idbMigrateExisting === 'function') await idbMigrateExisting(); } catch (e) { /* миграция в IDB после восстановления версии повторится при следующей загрузке */ }
        refreshCustom();
        openEditor(def);
        toast(G.lang === 'ru' ? 'Версия восстановлена' : 'Version restored');
      }).catch(() => toast(G.lang === 'ru' ? 'Не удалось восстановить версию' : 'Could not restore version'));
      break;
    }
  }
}
function onCustomChange(e) {
  if (e.target.id === 'ce-bg') { edBgSyncUI(); return; }
  if (e.target.id === 'ce-bg-file') { edBgFilePicked(e.target.files && e.target.files[0]); return; }
  if (e.target.id === 'ce-bg-ga' || e.target.id === 'ce-bg-gb') { const bs2 = document.getElementById('ce-bg'); if (bs2 && bs2.value !== '__grad') bs2.value = '__grad'; edBgSyncUI(); return; }
  if (e.target.matches('.ci-rar')) { const rv2 = (TPL[(document.getElementById('ce-tpl') || {}).value || 'genshin'] || {}).rc; if (rv2) e.target.style.setProperty('--rc', rv2[e.target.value] || '#999'); }
  if (e.target.matches('.ci-img')) { e.target.dataset.ref = e.target.value.trim(); const rw9 = e.target.closest('.citem'); const th9 = rw9 && $('.thumb', rw9); if (th9) th9.dataset.ref = e.target.value.trim(); }
  if(e.target.id==='ce-tpl'){boardEditorToggle();editorTabs();edTplNow=e.target.value;edRarLabels(e.target.value);if(e.target.value==='nte'&&!editId)$('#cbe-enabled').checked=true;}
  if (e.target.matches('[data-act="quick"]')) { CU.quick = e.target.checked; store('gacha_custom_ui', CU); return; }
  if (e.target.matches('[data-act="upload"]')) {
    const f = e.target.files[0]; if (!f) return;
    const row = e.target.closest('.citem');
    /* Этап 7: сначала кадрирование, затем WebP в IndexedDB. Ссылка дублируется в data-ref поля и
       миниатюры: поле URL для idb:/data: визуально пустое, и без data-ref перерисовка строки
       (переоткрытие редактора, стрелки ↑↓) теряла картинку при сохранении. */
    const showThumb = url => { let th = $('.thumb', row); if (!th) { th = document.createElement('img'); th.className = 'thumb'; row.querySelector('.row2').appendChild(th); } th.src = url; th.hidden = false; const ni2 = $('.citem-noimg', row); if (ni2) ni2.hidden = true; const ii3 = $('.ci-img', row); const rv3 = ii3 ? ii3.value : ''; if (rv3) { th.dataset.ref = rv3; ii3.dataset.ref = rv3; } };
    const applyRef = (ref, thumbUrl) => { const ii = $('.ci-img', row); ii.value = ref; ii.dataset.ref = ref; showThumb(thumbUrl); };
    const fallback = () => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const cv = document.createElement('canvas');
          const scale = Math.min(1, 720 / Math.max(img.width, img.height));
          cv.width = Math.round(img.width * scale); cv.height = Math.round(img.height * scale);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          const url = cv.toDataURL('image/jpeg', .82);
          applyRef(url, url);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(f);
    };
    const storeBlob = blob => {
      const file2 = new File([blob], f.name || 'image.jpg', { type: blob.type || 'image/jpeg' });
      if (typeof idbStoreImage === 'function') {
        idbStoreImage(file2).then(ref => {
          if (ref) applyRef(ref, typeof idbUrl === 'function' ? idbUrl(ref) : '');
          else fallback();
        }).catch(fallback);
      } else fallback();
    };
    if (typeof openCropDialog === 'function') openCropDialog(f, 1, blob => { e.target.value = ''; if (blob) storeBlob(blob); });
    else storeBlob(f);
  }
}
/* =====================================================================
   13. EVENTS (delegated per game page)
   ===================================================================== */
function onClick(e) {
  const root = e.currentTarget, g = GAMES[root.dataset.key];
  if (!g) return;
  const el = e.target.closest('[data-act]');
  if (!el || !root.contains(el)) return;
  const act = el.dataset.act, v = el.dataset.v, k = g.key;
  const S = getS(k), U = ui(k);
  const ov = $('#ov-' + k), md = $('#md-' + k);
  switch (act) {
    case 'tab': setTab(g, v); break;
    case 'planner': openAdvancedPlanner(k); break;
    case 'library': bannerLibraryOpen(k); break;
    case 'b': if(k==='nte'&&(NT._nteBusy||nteInit(S).fair72Pending)){toast(G.lang==='ru'?'Сначала завершите серию на поле':'Finish the board sequence first');break;} U.b = v; saveG(); refreshGame(g); break;
    case 'pull': doPull(g, Number(v)); break;
    case 'fair-open': fairShow(g, bannerOf(g,U.b), S); break;
    case 'add': S.bal += 10000; saveS(k); renderBal(g); break;
    case 'open': inlineInfo(g, v); break;
    case 'inline-close': document.querySelectorAll('.inline-info').forEach(function(x){x.hidden=true}); break;
    case 'mclose': closeModalEl(md); break;
    case 'ovclose': closeOverlay(k); break;
    case 'skip': ov.dataset.skip = '1'; break;
    case 'resetpity': {
      const bn = bannerOf(g, U.b);
      S.st[bn.id] = { c5:0, c4:0, g5:false };
      saveS(k); closeModalEl(md); refreshGame(g); toast(t('saved'));
      break;
    }
    case 'pick': {
      const i = S.picks.indexOf(v);
      if (i >= 0) S.picks.splice(i, 1);
      else if (S.picks.length < 3) S.picks.push(v);
      saveS(k); openModal(g, 'bset'); refreshGame(g);
      break;
    }
    case 'fpick': S.fpDesired = v; S.fp = 0; saveS(k); closeModalEl(md); refreshGame(g); toast(t('saved')); break;
    case 'zzpick': {if(k!=='zzz'||S.zzzSelClaimed||S.hist.filter(x=>x.b==='std').length<300||!ZZ_STD_CH.includes(v))break;S.cons[v]=(S.cons[v]||0)+1;S.zzzSelClaimed=true;saveS(k);closeModalEl(md);refreshGame(g);toast(t('saved'));break;}
    case 'selpick': {
      if (k === 'nte' && (S.selClaimed || (S.sel50 || 0) < 50 || !NT.banners.find(b => b.id === 'std').std5.includes(v))) break;
      S.cons[v] = (S.cons[v] || 0) + 1; S.selClaimed = true;
      saveS(k); closeModalEl(md); refreshGame(g); toast(t('saved'));
      break;
    }
    case 'exp': download(`gacha_${k}_history.json`, { game: k, exportedAt: new Date().toISOString(), state: eventRoot(k) }); break;
    case 'csv': exportHistoryCSV(k,S);break;
    case 'imp': importFile(obj => importGameState(k,obj)); break;
    case 'histmore': histShown[k] = (histShown[k] || 500) + 500; renderHist(g); break;
    case 'resetg': {
      if (!confirm(t('confirmReset'))) break;
      STATES[k] = newState(); saveS(k);
      /* свежее состояние сразу уходит в облако и ждётся там меткой времени — иначе второй девайс
         при входе поднимет старое из облака и воскресит прогресс */
      try { const fk = 'gacha_' + k; if (window.__acc && __acc.applyReset) __acc.applyReset({ [fk]: localStorage.getItem(fk) }, []).catch(() => { /* applyReset сам применит локальный фолбэк — здесь гасим только необработанный отказ */ }); } catch (e) { /* облачный сброс игры не подтвердился — локальное состояние уже сброшено */ }
      refreshGame(g);
      break;
    }
  }
}
function onChange(e) {
  const root = e.currentTarget, g = GAMES[root.dataset.key];
  if (!g) return;
  if (e.target.matches('[data-act="quick"]')) { ui(g.key).quick = e.target.checked; saveG(); return; }
  if (e.target.matches('[data-f]')) renderHist(g);
}
function saveG() { store('gacha_global', G); }

/* =====================================================================
   14. HUB
   ===================================================================== */
function renderHub() {
  const gi = getS('genshin'), zz = getS('zzz'), nt = getS('nte');
  const all = [...gi.hist, ...zz.hist, ...nt.hist];
  const cuPulls = CUSTOMS.reduce((a, b) => a + (getCUState(b.id).hist.length || 0), 0);
  const top = all.filter(r => r.r === 'top').length, mid = all.filter(r => r.r === 'mid').length;
  const host = $('#hub-stats');
  if (!host) return;
    host.innerHTML = `
    <div class="st-metrics">
      <div class="st-metric"><span>${t('totalPulls')}</span><b>${fmt(all.length + cuPulls)}</b></div>
      <div class="st-metric"><span>${t('topCnt')}</span><b>${fmt(top)}<i>${all.length?((top/all.length)*100).toFixed(1):'0'}%</i></b></div>
      <div class="st-metric"><span>${t('midCnt')}</span><b>${fmt(mid)}</b></div>
      <div class="st-metric"><span>${G.lang==='ru'?'Оценка затрат':'Cost estimate'}</span><b>${fmt((all.length + cuPulls) * 160)}</b></div>
    </div>
    <div class="st-chips">
      <span class="st-chip">Genshin · ${fmt(gi.hist.length)}</span>
      <span class="st-chip">ZZZ · ${fmt(zz.hist.length)}</span>
      <span class="st-chip">NTE · ${fmt(nt.hist.length)}</span>
      <span class="st-chip">${t('customT')} · ${CUSTOMS.length}</span>
      <span class="st-chip">${G.lang==='ru'?'Мастерская':'Workshop'} · ${(()=>{try{const w=JSON.parse(localStorage.getItem('unified_workshop')||'null');if(!w)return 0;return Array.isArray(w)?w.length:(w.projects?w.projects.length:(w.banners?w.banners.length:0));}catch(e){return 0}})()}</span>
      <button type="button" class="st-csv" data-st="csv">${G.lang==='ru'?'Экспорт CSV':'Export CSV'}</button>
    </div>`;
  $('#sel-theme').value = G.theme; appLook();applyMotionSetting();localizeMotionSettings();backupStamp();
  /* 13а: applyLang() целиком на загрузке не зовём (он перестраивает страницы), но статичные подписи из него нужны сразу, иначе в EN остаются русские */
  $('#sel-look').options[0].textContent=G.lang==='ru'?'Спокойный':'Calm';$('#sel-look').options[1].textContent=G.lang==='ru'?'Аркада':'Arcade';$('#look-label').textContent=G.lang==='ru'?'Дизайн':'Design';$('#hub-tools-label').textContent=G.lang==='ru'?'Дополнительно':'Extras';$('#open-planner').textContent=G.lang==='ru'?'Планировщик':'Planner';$('#open-achievements').textContent=G.lang==='ru'?'Достижения':'Achievements';const _rc=$('#quick-overlay .qo-card');if(_rc)_rc.setAttribute('aria-label',G.lang==='ru'?'Настройки и статистика':'Settings and statistics');
  $('#sel-lang').value = G.lang;
  $('#chk-sound').checked = !!G.sound; $('#sound-volume').value=Math.round((G.volume??.45)*100);
}
function applyLang() {
  document.documentElement.lang = G.lang;
  $('#home-intro').textContent=G.lang==='ru'?'Выберите игру, чтобы начать':'Choose a game to get started';
  $('#sel-look').options[0].textContent=G.lang==='ru'?'Спокойный':'Calm';$('#sel-look').options[1].textContent=G.lang==='ru'?'Аркада':'Arcade';
  $('#look-label').textContent=G.lang==='ru'?'Дизайн':'Design';$('#hub-tools-label').textContent=G.lang==='ru'?'Дополнительно':'Extras';$('#open-planner').textContent=G.lang==='ru'?'Планировщик':'Planner';$('#open-achievements').textContent=G.lang==='ru'?'Достижения':'Achievements';
  $$('[data-i]').forEach(el => el.textContent = t(el.dataset.i));
  $$('[data-quick]').forEach(el=>{el.title=G.lang==='ru'?(el.dataset.quick==='stats'?'Статистика':'Настройки'):(el.dataset.quick==='stats'?'Statistics':'Settings');});
  const qoCard=$('#quick-overlay .qo-card');if(qoCard)qoCard.setAttribute('aria-label',G.lang==='ru'?'Настройки и статистика':'Settings and statistics');
  if(typeof localizeMotionSettings==='function')localizeMotionSettings();
  if (typeof renderLegal === 'function') renderLegal(); /* 10f: юр. страницы перерендерить под новый язык */
  Object.values(GAMES).forEach(buildGame);
  buildCustom();
  renderHub();
}
function applyTheme() { document.documentElement.dataset.theme = G.theme; appLook(); applyMotionSetting(); }

$('#sel-look').addEventListener('change',e=>{G.look=e.target.value;appLook();saveG()});
$('#sel-motion').addEventListener('change',e=>{G.motion=e.target.value;applyMotionSetting();saveG()});
$('#fx-audio-preview').addEventListener('click',()=>{if(!G.sound){toast(G.lang==='ru'?'Сначала включите звук':'Turn on sound first');return;}if(audioCache.has('top')){sfx._force=1;sfx('top');}else liveTopChime($('#fx-audio-game').value)});

$('#open-planner').addEventListener('click',()=>toolsOpen('planner'));
$('#open-achievements').addEventListener('click',()=>toolsOpen('achievements'));
$('#sel-theme').addEventListener('change', e => { G.theme = e.target.value; applyTheme(); saveG(); });
$('#sel-lang').addEventListener('change', e => { G.lang = e.target.value; saveG(); applyLang(); });
$('#chk-sound').addEventListener('change', e => { G.sound = e.target.checked; saveG(); });
$('#sound-volume').addEventListener('input',e=>{G.volume=Number(e.target.value)/100;saveG()});
$('#sound-test').addEventListener('click',()=>{if(!G.sound){toast('Сначала включите звук');return;}sfx._force=1;sfx('top')});
$('#b-expall').addEventListener('click', () => {G.lastBackup=Date.now();saveG();backupStamp();download('gacha_all_saves.json', {
  exportedAt: new Date().toISOString(), global: G, genshin: eventRoot('genshin'), zzz: eventRoot('zzz'), nte: eventRoot('nte'),
  custom: CUSTOMS, customState: CUSTATES
});});
$('#b-impall').addEventListener('click',()=>importFile(importWholeBackup));
$('#b-resetall').addEventListener('click', async () => {
  if (G.confirmReset!==false && !confirm(t('confirmReset'))) return;
  /* Свежее состояние УХОДИТ В ОБЛАКО и ждётся (хук аккаунта), и только потом перезагрузка.
     Раньше ключи удалялись и страница перезагружалась раньше сетевых запросов: облако хранило
     старое, второй девайс при входе поднимал его обратно, а здесь после обновления данные воскресали. */
  const keys = Object.keys(localStorage).filter(k => k.indexOf('gacha_') === 0);
  const fresh = {}, delKeys = [];
  keys.forEach(k => {
    if (k === 'gacha_genshin' || k === 'gacha_zzz' || k === 'gacha_nte') { try { fresh[k] = JSON.stringify(newState()); } catch (e) { delKeys.push(k); } }
    else if (k === 'gacha_custom') fresh[k] = JSON.stringify({ list: [] });
    else if (k === 'gacha_custom_state' || k === 'gacha_custom_ui' || k === 'gacha_global') fresh[k] = '{}';
    else delKeys.push(k);
  });
  let ok = false;
  try {
    for (let i = 0; i < 25 && !(window.__acc && __acc.applyReset); i++) await new Promise(r => setTimeout(r, 100)); // модуль аккаунта мог ещё не подняться после перезагрузки
    ok = !!(window.__acc && __acc.applyReset && await __acc.applyReset(fresh, delKeys));
  } catch (e) { console.error('[acc] reset apply failed', e); }
  if (!ok) keys.forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* localStorage недоступен — ключ и так не удалить */ } });
  try{await clearCustomAudio()}catch(e){ /* очистка аудио при сбросе не удалась — записи осиротеют в IDB, приложение не страдает */ }
  location.reload();
});

/* =====================================================================
   15. HASH ROUTER
   ===================================================================== */
