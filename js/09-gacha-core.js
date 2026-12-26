/* GACHA-HUB-FILE: математика круток: шансы, hard, Fate Point | вынесено split_site.py из монолита; правьте этот файл */

(function(){
var T=function(a,b){return G.lang!=='en'?a:b};
function hardOf(g){return Math.max.apply(null,g.banners.map(function(b){return b.hard||80}))}
var GC=[['genshin',GI,'Genshin','#ffd46b'],['zzz',ZZ,'ZZZ','#6fd3c7'],['nte',NT,'NTE','#b49aff']];
function allTops(){var out=[];GC.forEach(function(gm){getS(gm[0]).hist.forEach(function(r){if(r.r==='top')out.push({p:r.p||0,c:gm[3],ts:r.ts||0})})});return out}
function buildCSV(){
var rows=[['game','date','rarity','pity','banner','name','name_ru','win5050']];
GC.forEach(function(gm){getS(gm[0]).hist.forEach(function(r){
rows.push([gm[2],r.ts?new Date(r.ts).toISOString():'',r.r,r.p||'',r.b||'',r.n||'',r.ru||'',(r.f==null?'':(r.f?1:0))])})});
try{CUSTOMS.forEach(function(c){getCUState(c.id).hist.forEach(function(r){
rows.push([String(c.name||c.nm||c.id||'custom'),r.ts?new Date(r.ts).toISOString():'',r.r,r.p||'',r.b||'',r.n||'',r.ru||'',(r.f==null?'':(r.f?1:0))])})})}catch(e){ /* строки CSV не собрались — экспорт уйдёт пустым или частичным */ }
return rows.map(function(row){return row.map(function(cell){cell=String(cell);return /[,;"\n]/.test(cell)?'"'+cell.replace(/"/g,'""')+'"':cell}).join(',')}).join('\n');
}
function exportCSV(){
try{var blob=new Blob(['\ufeff'+buildCSV()],{type:'text/csv;charset=utf-8'});
var a=document.createElement('a');a.href=URL.createObjectURL(blob);
a.download='gacha-history-'+new Date().toISOString().slice(0,10)+'.csv';
document.body.appendChild(a);a.click();a.remove();
setTimeout(function(){URL.revokeObjectURL(a.href)},5000);}catch(e){try{toast('CSV: '+e.message)}catch(e2){ /* и тост об ошибке CSV не показался — падаем молча, приложение живо */ }}
}
window.__statsCSV=buildCSV;
window.renderHubCharts=function(){
var host=document.getElementById('hub-charts');if(!host)return;
var dry=GC.map(function(gm){
var H=getS(gm[0]).hist,streak=0;
for(var i=H.length-1;i>=0;i--){if(H[i].r==='top')break;streak++}
var hard=hardOf(gm[1]),pct=Math.min(100,Math.round(streak/hard*100));
return '<div class="st-row"><span>'+gm[2]+'</span><div class="st-bar'+(pct>=75?' hot':'')+'" title="'+streak+' / '+hard+'"><i style="width:'+pct+'%"></i></div><b>'+streak+' / '+hard+'</b></div>';
}).join('');
var tops=allTops().sort(function(a,b){return a.ts-b.ts}).slice(-60);
var hardMax=Math.max.apply(null,GC.map(function(gm){return hardOf(gm[1])}));
var W=760,HH=300,pad=26,n=tops.length,bw=n?(W-pad*2)/n:0,rects='';
tops.forEach(function(t,i){
var hgt=Math.max(2,(t.p/hardMax)*(HH-pad*2));
rects+='<rect x="'+(pad+i*bw+1).toFixed(1)+'" y="'+(HH-pad-hgt).toFixed(1)+'" width="'+Math.max(2,bw-2).toFixed(1)+'" height="'+hgt.toFixed(1)+'" rx="2" fill="'+t.c+'" opacity=".92"><title>'+t.p+'</title></rect>';
});
var hardY=pad;
var svg='<svg viewBox="0 0 '+W+' '+HH+'" role="img">'+
 '<line x1="'+pad+'" y1="'+hardY+'" x2="'+(W-pad)+'" y2="'+hardY+'" stroke="#e8c787" stroke-width="1.2" stroke-dasharray="5 4"/>'+
 '<text x="6" y="'+(hardY+13)+'" fill="#c9a45f" font-size="11">'+hardMax+'</text>'+
 '<line x1="'+pad+'" y1="'+(HH-pad)+'" x2="'+(W-pad)+'" y2="'+(HH-pad)+'" stroke="rgba(255,255,255,.18)" stroke-width="1"/>'+
 rects+
 (n?'':'<text x="'+(W/2)+'" y="'+(HH/2)+'" fill="#7d8299" font-size="14" text-anchor="middle">'+T('круток пока нет','no pulls yet')+'</text>')+
 '</svg>';
var legend=GC.map(function(gm){return '<span><i style="background:'+gm[3]+'"></i>'+gm[2]+'</span>'}).join('');
var counts=[0,0,0,0,0,0,0,0,0];
allTops().forEach(function(t){if(t.p>0){var i=Math.floor((t.p-1)/10);if(i<0)i=0;if(i>8)i=8;counts[i]++}});
var maxC=Math.max.apply(null,counts.concat([1]));
var hcols='';
for(var hi=0;hi<9;hi++){
hcols+='<div class="st-hcol'+(hi===8?' hardcol':'')+'" title="'+(hi*10+1)+'-'+((hi+1)*10)+': '+counts[hi]+'">'+
 '<div class="hb" style="height:'+(counts[hi]?Math.max(4,Math.round(counts[hi]/maxC*100)):2)+'%;opacity:'+(counts[hi]?1:.25)+'">'+(counts[hi]?'<em>'+counts[hi]+'</em>':'')+'</div>'+
 '<span>'+(hi*10+1)+'-'+((hi+1)*10)+'</span></div>';
}
var frows='',fAny=false;
GC.forEach(function(gm){
var outs=getS(gm[0]).hist.filter(function(r){if(r.r!=='top'||!r.b)return false;var bn=gm[1].banners.find(function(b){return b.id===r.b});return bn&&bn.mode==='5050'});
if(!outs.length)return;fAny=true;
var wins=outs.filter(function(x){return x.f}).length,losses=outs.length-wins;
var wr=Math.round(wins/outs.length*100);
var st=0,stF=!!outs[outs.length-1].f;
for(var i=outs.length-1;i>=0;i--){if(!!outs[i].f===stF)st++;else break}
var chip=stF?T('побед подряд: '+st,'win streak: '+st):T('поражений подряд: '+st,'loss streak: '+st);
frows+='<div class="st-frow"><span>'+gm[2]+'</span><div class="st-bar'+(wr<50?' hot':'')+'" title="'+wr+'%"><i style="width:'+wr+'%"></i></div><b>'+wins+' / '+losses+'</b>'+
 '<span class="st-fstreak '+(stF?'win':'lose')+'">'+chip+'</span></div>';
});
if(!fAny)frows='<div class="st-empty">'+T('ивентных круток пока нет','no event pulls yet')+'</div>';
var E=0,Y=0,pulls=0;
GC.forEach(function(gm){
var g=gm[1],streak=0;
getS(gm[0]).hist.forEach(function(r){
pulls++;streak++;
var bn=g.banners.find(function(b){return b.id===r.b})||g.banners[0];
var hard=bn.hard||90,soft=bn.soft||74,base=bn.base5||0.006,step=bn.step||0.06;
var pr=streak>=hard?1:(streak<=soft?base:Math.min(1,base+step*(streak-soft)));
E+=pr;
if(r.r==='top'){Y++;streak=0}
});
});
var luck;
if(pulls<60||E<=0)luck='<span class="st-verdict mid">'+T('мало данных','not enough data')+'</span>';
else{var ratio=Y/E,delta=Math.round((ratio-1)*100);
var cls=ratio>1.15?'good':(ratio<0.85?'bad':'mid');
var word=ratio>1.15?T('везёт','lucky'):(ratio<0.85?T('не везёт','unlucky'):T('как по шансам','about expected'));
luck='<span class="st-verdict '+cls+'">'+word+' · '+(delta>0?'+':'')+delta+'%</span>'}
var weeks={},maxTot=1;
GC.forEach(function(gm){getS(gm[0]).hist.forEach(function(r){
if(!r.ts)return;
var d=new Date(r.ts),day=(d.getDay()+6)%7,mon=new Date(d.getFullYear(),d.getMonth(),d.getDate()-day);
var k=mon.getFullYear()+'-'+(mon.getMonth()+1)+'-'+mon.getDate();
if(!weeks[k])weeks[k]={mon:mon,total:0,top:0};
weeks[k].total++;if(r.r==='top')weeks[k].top++;
})});
var wkeys=Object.keys(weeks).sort(function(a,b){return weeks[a].mon-weeks[b].mon}).slice(-8);
wkeys.forEach(function(k){maxTot=Math.max(maxTot,weeks[k].total)});
var wk=wkeys.map(function(k){
var w=weeks[k],ht=Math.round(w.total/maxTot*100),tp=w.total?Math.round(w.top/w.total*ht):0;
return '<div class="st-week" title="'+T('круток','pulls')+': '+w.total+' · 5★: '+w.top+'">'+
 '<div class="w-fill" style="height:'+ht+'%"><div class="w-rest" style="height:'+Math.max(ht-tp,0)+'%"></div><div class="w-top" style="height:'+tp+'%"></div></div>'+
 '<span class="w-lbl">'+w.mon.getDate()+'.'+(w.mon.getMonth()+1)+'</span></div>';
}).join('');
if(!wkeys.length)wk='<div class="st-empty">'+T('круток пока нет','no pulls yet')+'</div>';
host.innerHTML=
 '<div class="st-card"><h4>'+T('Сухая серия','Dry streak')+'</h4><p class="st-sub">'+T('крутки без 5★ сейчас · полоса — до жёсткого пайти','pulls without a 5★ right now · bar shows progress to hard pity')+'</p><div class="st-dry">'+dry+'</div></div>'+
 '<div class="st-card"><h4>'+T('Пайти при последних 5★','Pity of recent 5★s')+'</h4><p class="st-sub">'+T('на какой крутке выпал каждый 5★ · последние 60','pull number each 5★ dropped on · last 60')+'</p><div class="st-legend">'+legend+'</div><div class="st-chart">'+svg+'</div></div>'+
 '<div class="st-2col">'+
 '<div class="st-card"><h4>'+T('Гистограмма пайти','Pity histogram')+'</h4><p class="st-sub">'+T('сколько 5★ выпало на каждом отрезке кручка','how many 5★ dropped in each pity range')+'</p><div class="st-hist-wrap" style="padding-bottom:17px"><div class="st-hist">'+hcols+'</div></div></div>'+
 '<div class="st-card"><h4>50 / 50</h4><p class="st-sub">'+T('ивентные баннеры: победы / поражения и текущая серия','event banners: wins / losses and current streak')+'</p><div class="st-dry">'+frows+'</div></div>'+
 '</div>'+
 '<div class="st-card"><h4>'+T('Индекс удачи','Luck index')+'</h4><p class="st-sub">'+T('по шансам баннеров против факта · учитывает базовый шанс, софт и жёсткий пайти','banner odds vs reality · counts base rate, soft pity and hard pity')+'</p><div class="st-luck">'+
 '<div class="ln"><span>'+T('По шансам','Expected')+'</span><b>'+(E>0?E.toFixed(1):'0')+'</b></div>'+
 '<div class="ln"><span>'+T('Фактически','Actual')+'</span><b>'+Y+'</b></div>'+luck+'</div></div>'+
 '<div class="st-card"><h4>'+T('Крутки по неделям','Weekly pulls')+'</h4><p class="st-sub">'+T('последние 8 недель · золото — доля 5★','last 8 weeks · gold share is 5★')+'</p><div class="st-weeks-wrap"><div class="st-weeks">'+wk+'</div></div></div>';
};
try{var _oldRH=renderHub;renderHub=function(){_oldRH();window.renderHubCharts()};}catch(e){ /* патч renderHub не применился — графики на хабе не появятся, остальное работает */ }
window.renderHubCharts();
document.addEventListener('click',function(e){if(e.target&&e.target.closest&&e.target.closest('[data-st=csv]'))exportCSV()});
})();
