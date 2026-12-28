/* GACHA-HUB-FILE: ДАННЫЕ SITE_ASSETS: арты иконок миров | вынесено split_site.py из монолита; правьте этот файл */

const SITE_ASSETS={"NTE:Ready-Ready":"img/9ea9e870dd.webp","NTE:\"Real Music\"":"img/76fcf72fe0.webp","NTE:Be Happy":"img/0853d4e529.webp","NTE:Camellia Society":"img/bf0d0216c3.webp","NTE:Clear Skies (Arc)":"img/c847f483e2.webp","NTE:Dangerous Game":"img/84f7f877fa.webp","NTE:Drawn Blade":"img/8cb06fe2fe.webp","NTE:First Step to Success":"img/15f0954fcd.webp","NTE:Good Boy's Grand Adventure":"img/8ec9ddc507.webp","NTE:Raging Flames":"img/30f5239a0c.webp","NTE:Reality Refuge":"img/d741de38d0.webp","NTE:The Forgotten":"img/63b6ff54b1.webp","NTE:Tri-Key":"img/d9468aa702.webp","NTE:Umbrella":"img/5fca433f93.webp","NTE:Us.":"img/3036ccfe67.webp","NTE:Watch Your Heads!":"img/abfec95994.webp","NTE:Youthful Fantasy":"img/6cbe9fd119.webp","GI:Furina":"img/029c828b7c.webp","GI:Venti":"img/b34f7789a5.webp","ZZ:Ellen Joe":"img/e3584b2fbe.webp","ZZ:Von Lycaon":"img/812efbba8a.webp","ICON:chest":"img/48e788aa06.webp","ICON:hero":"img/475b492b30.webp","ICON:journey":"img/64f4246ea4.webp","ICON:dice":"img/3f50363ab8.webp","ICON:arc":"img/968e99d61b.webp","ICON:warp":"img/082f8d8f61.webp","ICON:lost":"img/a8ea2d13c7.webp","ICON:guardian":"img/e03622c8a8.webp"};

/* =====================================================================
   GACHA HUB v3 — Genshin Impact · Zenless Zone Zero · Neverness to Everness
   + Custom Banner Lab. Single-file SPA, hash routing, localStorage saves.
   Data: Fandom wikis, GameWith, Dexerto, nte.wiki, Prydwen, Destructoid,
   IGN, HoYoLAB (rules, rosters, portraits, 2026).
   ===================================================================== */

Object.assign(SITE_ASSETS,{"GI:Jean":"img/307320eda5.webp","GI:Diluc":"img/1a44e6f9b3.webp","GI:Mona":"img/a2cb965746.webp","GI:Qiqi":"img/6b2cf2ca8a.webp","GI:Keqing":"img/e684a4fae3.webp","GI:Tighnari":"img/9fca257eb4.webp","GI:Dehya":"img/8efe03e1ab.webp","GI:Mizuki":"img/22d60a7365.webp","GI:Charlotte":"img/59050def4c.webp","GI:Chongyun":"img/52016db372.webp","GI:Mika":"img/60753e525d.webp","GI:Noelle":"img/5014b3acf8.webp","GI:Bennett":"img/93a8fffe1e.webp","GI:Raiden Shogun":"img/a720831520.webp","GI:Nahida":"img/44c346e111.webp","GI:Zhongli":"img/daa6624ed7.webp","GI:Xiangling":"img/c56ee42e0f.webp","GI:Gaming":"img/9642b58b39.webp","GI:Rosaria":"img/ec9777ab53.webp","ZZ:Von Lycaon":"img/37ceb227a9.webp","ZZ:Koleda Belobog":"img/287aae3c5c.webp","ZZ:Grace Howard":"img/7bcb42e329.webp","ZZ:Alexandrina Sebastiane":"img/e758759545.webp","ZZ:Nekomiya Mana":"img/6777280143.webp","ZZ:Soldier 11":"img/3424e8a3e5.webp","ZZ:Anton Ivanov":"img/f1bfe77d6a.webp","ZZ:Soukaku":"img/d22aa34864.webp","ZZ:Nicole Demara":"img/1b9914fd92.webp","ZZ:Anby Demara":"img/f1862abced.webp","ZZ:Billy Kid":"img/a4332bbc68.webp","ZZ:Corin Wickes":"img/b3e403863f.webp","ZZ:Ben Bigger":"img/d895dad9c4.webp","ZZ:Lucy":"img/f9fdd27c39.webp","ZZ:Piper Wheel":"img/06f240f1d6.webp","ZZ:Seth Lowell":"img/4032d498d8.webp","ZZ:Hoshimi Miyabi":"img/8f44371128.webp"});
/* ---------- utilities ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pad = n => String(n).padStart(2, '0');
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

function load(k, def) {
  try { const v = JSON.parse(localStorage.getItem(k)); return v ? Object.assign({}, def, v) : Object.assign({}, def); }
  catch (e) { return Object.assign({}, def); }
}
let storageWarned=false; function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); storageWarned=false; } catch (e) { if(!storageWarned){storageWarned=true;setTimeout(()=>toast('Не удалось сохранить прогресс: хранилище недоступно или переполнено.'),0);} } }
function toast(msg) {
  const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = msg;
  document.body.appendChild(d); setTimeout(() => d.remove(), 2400);
}
function dstr(ts) { const d = new Date(ts); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function tstr(ts) { const d = new Date(ts); return dstr(ts) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
function download(name,obj){try{offerFile(name,JSON.stringify(obj,null,2),'application/json;charset=utf-8');}catch(e){toast(G.lang==='ru'?'Не удалось подготовить файл':'Could not prepare file');console.error(e);}}
function importFile(cb){return importDialog(cb);}

/* ---------- global settings ---------- */
let G = load('gacha_global', { lang: 'ru', theme: 'dark', sound: false, ui: {} });
document.documentElement.lang = G.lang; /* 10f: язык документа с загрузки, не только по тумблеру */
const fmt = n => Number(n).toLocaleString(G.lang === 'ru' ? 'ru-RU' : 'en-US');

/* ---------- per-game state ---------- */
const STATES = {};
function newState() { return { bal: 100000, st: {}, hist: [], cons: {}, picks: [], sel50: 0, selClaimed: false, warp: 0, fp: 0, fpDesired: '', board: {} }; }
const EVENT_DEFAULT={genshin:'Furina',zzz:'Ellen Joe',nte:'Nanally'};
const EVENT_KIND={genshin:'char',zzz:'agent',nte:'limited'};
function eventRoot(key){
 if(!STATES[key])STATES[key]=Object.assign(newState(),load('gacha_'+key,{}));
 const root=STATES[key];
 if(!root._eventProfiles || typeof root._eventProfiles!=='object'){
   const old=JSON.parse(JSON.stringify(root));delete old._eventProfiles;delete old._eventSelected;
   root._eventSelected=EVENT_DEFAULT[key];root._eventProfiles={[EVENT_DEFAULT[key]]:old};
 }
 if(!root._eventSelected)root._eventSelected=EVENT_DEFAULT[key];
 return root;
}
function getS(key){
 const root=eventRoot(key),u=G.ui&&G.ui[key],b=u&&u.b||EVENT_KIND[key];
 if(b!==EVENT_KIND[key])return root;
 const id=root._eventSelected;
 if(!root._eventProfiles[id])root._eventProfiles[id]=newState();
 return root._eventProfiles[id];
}
function saveS(key){store('gacha_'+key,eventRoot(key));}
function getB(S, id) { return S.st[id] || (S.st[id] = { c5: 0, c4: 0, g5: false }); }

/* ---------- i18n ---------- */
const T = {
  ru: {
    back: '← В меню', balance: 'Баланс', pull1: 'Крутить x1', pull10: 'Крутить x10', quick: 'Быстрая крутка',
    pity: 'Пайти', bset: 'Настройки баннера', tabPull: 'Призыв', tabHist: 'История', tabStats: 'Статистика',
    close: 'Закрыть', feat: 'Featured', rates: 'Шансы', guarantee: 'Гарантия',
    guar: 'Гарант: следующий 5★/S-featured достанется вам', noguar: 'Шанс {p} на featured; при проигрыше следующий гарантирован',
    noFeat: 'Без featured', softInfo: '5★/S: 0.6% базово; софт-пайти с 74-й крутки (+6% за крутку), хард-пайти на 90-й (80 для оружия). 4★/A гарантирован каждые 10 круток.',
    totalPulls: 'Всего круток', spent: 'Потрачено', topCnt: 'Получено 5★/S', midCnt: 'Получено 4★/A',
    avg: 'Средний пайти до 5★/S', best: 'Лучший пайти', worst: 'Худший пайти', rarity: 'Редкость',
    collection: 'Коллекция', chars: 'Собрано персонажей', filters: 'Фильтры', banner: 'Баннер', rar: 'Редкость',
    date: 'Дата', char: 'Предмет', sort: 'Сортировка', all: 'Все', sDesc: 'Сначала новые', sAsc: 'Сначала старые',
    sPity: 'По пайти', expJ: 'Экспорт JSON', impJ: 'Импорт JSON', reset: 'Сбросить всё', resetPity: 'Сбросить пайти баннера',
    theme: 'Тема', lang: 'Язык', sound: 'Звук', hubStats: 'Глобальная статистика',navStats: 'Статистика', navSet: 'Настройки', hubTag: 'КРУТКИ · КОЛЛЕКЦИИ · БАННЕРЫ', pillLook: 'Внешний вид', pillSound: 'Звук', pillPulls: 'Крутки', pillData: 'Данные', pvTitle: 'Предпросмотр', pvReplay: '▶ Показать переход', pvHero: 'Всё начинается с одного шанса.', pvBtn: 'Крутить', pvCard: 'Игры', setSoundTest: 'Проверить звук', setSoundTestHint: 'Включите звук, чтобы проверить', setSpeed: 'Скорость анимаций', setGroupInterface: 'Интерфейс', setGroupMotion: 'Анимации и эффекты', speedFast: 'Быстро', speedNorm: 'Обычно', speedSlow: 'Медленно', setBgs: 'Фоны страниц', setUiSound: 'Звук интерфейса', setSig5: 'Сигнал о 5★', setCine: 'Кинематографичные крутки (3D)', setFast: 'Показывать результат сразу', setFastNote: 'Без пошагового раскрытия: сетка наград появляется мгновенно.', setConfirm: 'Подтверждать сброс', resetGame: 'Сброс игры', backup: 'Резервная копия', dangerZone: 'Опасная зона',  settings: 'Настройки',
    notEnough: 'Недостаточно валюты', noHist: 'Пока нет круток', confirmReset: 'Сбросить ВСЕ сохранения?',
    pickHint: 'Выберите до 3 предметов из пула (Хроники)', saved: 'Сохранено', bonus: 'Тройное копирование: бонусный материал!',
    dark: 'Тёмная', light: 'Светлая', addCur: '+10 000', expAll: 'Экспорт всех', impAll: 'Импорт всех', expZip: 'Экспорт ZIP', impZip: 'Импорт ZIP',
    hubDesc: 'Три гача-симулятора в одном месте: пайти, персонажи, портреты с вики и анимации круток.',
    hcGi: 'Призывы персонажей и оружия, «Хроники», 5★/4★/3★, 50/50 и гарант.', hcZz: 'Signal Search: каналы агентов и W-Engine, S/A/B, стена телевизоров.',
    hcNte: 'Scarborough Fair: доска с кубиками, ограниченные и стандартные доски, Arc Research Program.',
    open: 'Открыть', item: 'Предмет', res: 'Результат', featY: 'UP', cnt: 'Кол-во', err: 'Ошибка файла',
    pityLbl: 'Счётчик', none: '—', pct: '%', no5050: 'Без 50/50: любой S-ранг на ограниченной доске считается featured',
    boardMod: 'Board Modification активна (шанс в симуляторе приблизительный)', boardBase: 'Базовая доска (шанс в симуляторе приблизительный)',
    sel50: 'S-селектор за 50 круток', selProg: 'Круток на стандартной доске', claim: 'Выбрать', selClaimed: 'S-селектор уже получен',
    pickChar: 'Выберите S-ранга', rules: 'Правила', srcNote: 'Данные о персонажах и механике: из вики (Fandom, GameWith, Dexerto, nte.wiki, Prydwen, 2026). Портреты подгружаются с Fandom Wiki; если картинка недоступна, показывается градиентная карточка.',
    search: 'Поиск', found: 'Найдено', rarTop: 'топ-редкость', dupes: 'Дубликаты', unique: 'Уникальных', of: 'из', imgNote: 'Портреты: Fandom Wiki',
    cont: 'Продолжить', branch: 'Радужный мост', secretFair: 'Секретная ярмарка', takeDice: '+5 кубиков',
    guardian: 'Страж Накупа', caught: 'Пойман! +30 Warp Pieces', escaped: 'Страж ушёл с сокровищами', warp: 'Warp Pieces',
    skin: 'Легендарный скин', skinOwned: 'Скин уже есть: +30 Warp Pieces', new: 'NEW', radiance: 'Capturing Radiance',
    fate: 'Fate Point', desired: 'Желаемое оружие', pickDesired: 'Выберите желаемое оружие (Fate Point, 1 очко = гарант)',
    video: 'Видео анимации (референс)', customT: 'Мастерская баннеров', hcCu: 'Создавайте, редактируйте и собирайте свои баннеры.',
    create: 'Создать баннер', edit: 'Редактировать', del: 'Удалить', play: 'Играть', tpl: 'Шаблон анимации',
    cname: 'Название баннера', grad: 'Градиент', cost: 'Стоимость крутки', baseTop: 'Шанс топа %', baseMid: 'Шанс мида %',
    hardP: 'Хард-пайти', softP: 'Софт-пайти', mode5050: '50/50', items: 'Предметы', addItem: 'Добавить предмет',
    imgUrl: 'URL фото', upload: 'Загрузить фото', caption: 'Подпись под фото', featChk: 'Featured', rarSel: 'Редкость',
    typeSel: 'Тип', elSel: 'Стихия', save: 'Сохранить', cancel: 'Отмена', myBanners: 'Мои баннеры', noCustom: 'Пока нет баннеров. Создайте первый!',
    fading: 'Fading Signal', residual: 'Residual Signal', board: 'Доска', secret: 'Секретная зона',
    rollAgain: 'Ещё бросок', mystery: 'Мистический ящик', chestA: 'Сундук ученика', chestH: 'Сундук героя',
    journey: 'Вместе в путь', bridge: 'Радужный мост', slumber: 'Слюмберленд', start: 'Старт', exit: 'Выход',
    dice5: '5 кубиков', hardAuto: '90-й бросок: S гарантирован', yourBanner: 'Ваш баннер', tplGi: 'Genshin (звезда)', tplZz: 'ZZZ (ТВ)', tplNte: 'NTE (доска)',
    only10msg: 'Этот баннер только x10', freeRoll: 'Бесплатный бросок', boardLbl: 'Доска', tileLbl: 'Клетка', legalPrivacy: 'Конфиденциальность', legalTerms: 'Условия использования'
  },
  en: {
    back: '← Menu', balance: 'Balance', pull1: 'Pull x1', pull10: 'Pull x10', quick: 'Quick pull',
    pity: 'Pity', bset: 'Banner settings', tabPull: 'Wish', tabHist: 'History', tabStats: 'Statistics',
    close: 'Close', feat: 'Featured', rates: 'Rates', guarantee: 'Guarantee',
    guar: 'Guaranteed: your next 5★/S featured is secured', noguar: '{p} chance to get featured; lose it and the next one is guaranteed',
    noFeat: 'No featured', softInfo: '5★/S: 0.6% base; soft pity from pull 74 (+6% per pull), hard pity at 90 (80 for weapons). 4★/A guaranteed every 10 pulls.',
    totalPulls: 'Total pulls', spent: 'Spent', topCnt: 'Got 5★/S', midCnt: 'Got 4★/A',
    avg: 'Average pity to 5★/S', best: 'Best pity', worst: 'Worst pity', rarity: 'Rarity',
    collection: 'Collection', chars: 'Characters collected', filters: 'Filters', banner: 'Banner', rar: 'Rarity',
    date: 'Date', char: 'Item', sort: 'Sort', all: 'All', sDesc: 'Newest first', sAsc: 'Oldest first',
    sPity: 'By pity', expJ: 'Export JSON', impJ: 'Import JSON', reset: 'Reset all', resetPity: 'Reset banner pity',
    theme: 'Theme', lang: 'Language', sound: 'Sound', hubStats: 'Global statistics',navStats: 'Stats', navSet: 'Settings', hubTag: 'PULLS · COLLECTIONS · BANNERS', pillLook: 'Appearance', pillSound: 'Sound', pillPulls: 'Pulls', pillData: 'Data', pvTitle: 'Preview', pvReplay: '▶ Play transition', pvHero: 'It all starts with a single roll.', pvBtn: 'Roll', pvCard: 'Games', setSoundTest: 'Test sound', setSoundTestHint: 'Turn on sound to test', setSpeed: 'Animation speed', setGroupInterface: 'Interface', setGroupMotion: 'Motion and effects', speedFast: 'Fast', speedNorm: 'Normal', speedSlow: 'Slow', setBgs: 'Page backgrounds', setUiSound: 'Interface sounds', setSig5: '5★ alert', setCine: 'Cinematic pulls (3D)', setFast: 'Show results instantly', setFastNote: 'No step-by-step reveal: the reward grid appears immediately.', setConfirm: 'Confirm resets', resetGame: 'Reset game', backup: 'Backup', dangerZone: 'Danger zone',  settings: 'Settings',
    notEnough: 'Not enough currency', noHist: 'No pulls yet', confirmReset: 'Reset ALL saves?',
    pickHint: 'Pick up to 3 items from the pool (Chronicled)', saved: 'Saved', bonus: 'Triple copy: bonus material!',
    dark: 'Dark', light: 'Light', addCur: '+10 000', expAll: 'Export all', impAll: 'Import all', expZip: 'Export ZIP', impZip: 'Import ZIP',
    hubDesc: 'Three gacha simulators in one place: exact pity, real rosters, wiki portraits and authentic pull animations.',
    hcGi: 'Character and weapon wishes, Chronicled Wish, 5★/4★/3★, 50/50 and guarantee.', hcZz: 'Signal Search: Agent and W-Engine channels, S/A/B, CRT TV wall.',
    hcNte: 'Scarborough Fair: dice board, limited and standard boards, Arc Research Program.',
    open: 'Open', item: 'Item', res: 'Result', featY: 'UP', cnt: 'Count', err: 'File error',
    pityLbl: 'Counter', none: '—', pct: '%', no5050: 'No 50/50: any S-rank on a Limited Board is the featured character',
    boardMod: 'Board Modification active: S chance is 19.59%', boardBase: 'Base board: S chance is 0.99%',
    sel50: '50-pull S-class selector', selProg: 'Pulls on Standard Board', claim: 'Choose', selClaimed: 'S-class selector already claimed',
    pickChar: 'Choose an S-rank', rules: 'Rules', srcNote: 'Character and mechanic data comes from wikis (Fandom, GameWith, Dexerto, nte.wiki, Prydwen, 2026). Portraits load from Fandom Wiki; if an image is unavailable, a gradient card is shown.',
    search: 'Search', found: 'Found', rarTop: 'top rarity', dupes: 'Duplicates', unique: 'Unique', of: 'of', imgNote: 'Portraits: Fandom Wiki',
    cont: 'Continue', branch: 'Rainbow Bridge', secretFair: 'Secret Fair', takeDice: '+5 dice',
    guardian: 'Nacupeda Guardian', caught: 'Caught! +30 Warp Pieces', escaped: 'Guardian escaped with the stash', warp: 'Warp Pieces',
    skin: 'Legendary Skin', skinOwned: 'Skin already owned: +30 Warp Pieces', new: 'NEW', radiance: 'Capturing Radiance',
    fate: 'Fate Point', desired: 'Desired weapon', pickDesired: 'Choose your desired weapon (Fate Point, 1 point = guaranteed)',
    video: 'Animation video (reference)', customT: 'Banner workshop', hcCu: 'Create, edit and collect your own banners.',
    create: 'Create banner', edit: 'Edit', del: 'Delete', play: 'Play', tpl: 'Animation template',
    cname: 'Banner name', grad: 'Gradient', cost: 'Pull cost', baseTop: 'Top chance %', baseMid: 'Mid chance %',
    hardP: 'Hard pity', softP: 'Soft pity', mode5050: '50/50', items: 'Items', addItem: 'Add item',
    imgUrl: 'Photo URL', upload: 'Upload photo', caption: 'Caption', featChk: 'Featured', rarSel: 'Rarity',
    typeSel: 'Type', elSel: 'Element', save: 'Save', cancel: 'Cancel', myBanners: 'My banners', noCustom: 'No banners yet. Create your first one!',
    fading: 'Fading Signal', residual: 'Residual Signal', board: 'Board', secret: 'Secret area',
    rollAgain: 'Roll again', mystery: 'Mystery box', chestA: 'Apprentice Chest', chestH: 'Hero Chest',
    journey: 'Journey Together', bridge: 'Rainbow Bridge', slumber: 'Slumberland', start: 'Start', exit: 'Exit',
    dice5: '5 dice', hardAuto: '90th roll: S guaranteed', yourBanner: 'Your banner', tplGi: 'Genshin (star)', tplZz: 'ZZZ (TV)', tplNte: 'NTE (board)',
    only10msg: 'This banner is x10 only', freeRoll: 'Free roll', boardLbl: 'Board', tileLbl: 'Tile', legalPrivacy: 'Privacy', legalTerms: 'Terms of Use'
  }
};
const t = k => (T[G.lang] && T[G.lang][k]) || T.en[k] || k;

/* =====================================================================
   DATA — rarity colours and element maps
   ===================================================================== */
const ELG = { Anemo:'#4fd1a5', Pyro:'#ff6a3d', Hydro:'#4aa3ff', Electro:'#b57bff', Cryo:'#9ee8ff', Geo:'#f5c542', Dendro:'#9be03a', Weapon:'#9aa0ab' };
const ELZ = { Physical:'#d4d8de', Fire:'#ff7a1a', Ice:'#3fd0ff', Electric:'#ffe600', Ether:'#c46bff' };
const ELN = { Cosmos:'#6ea8ff', Anima:'#ff7a5c', Incantation:'#b06bff', Chaos:'#ff3b6b', Psyche:'#ff7ad9', Lakshana:'#3fe0c5', Solid:'#ffd166', Liquid:'#4aa3ff', Gas:'#a0e86b', Plasma:'#ff6ad5', Condensate:'#7cf5ff', Material:'#7b8794' };

/* ---------- Genshin Impact roster ---------- */
const GI_CH5 = [
  ['Venti','Венти','Anemo','Bow'],['Xiao','Сяо','Anemo','Polearm'],['Kazuha','Кадзуха','Anemo','Sword'],
  ['Jean','Джин','Anemo','Sword'],['Wanderer','Странник','Anemo','Catalyst'],['Xianyun','Сяньюнь','Anemo','Catalyst'],
  ['Chasca','Часка','Anemo','Bow'],['Mizuki','Мидзуки','Anemo','Catalyst'],
  ['Diluc','Дилюк','Pyro','Claymore'],['Hu Tao','Ху Тао','Pyro','Polearm'],['Yoimiya','Ёимия','Pyro','Bow'],
  ['Klee','Кли','Pyro','Catalyst'],['Dehya','Дехья','Pyro','Claymore'],['Mavuika','Мавуика','Pyro','Claymore'],
  ['Lyney','Линни','Pyro','Bow'],['Arlecchino','Арлекино','Pyro','Polearm'],
  ['Mona','Мона','Hydro','Catalyst'],['Neuvillette','Невиллет','Hydro','Catalyst'],['Furina','Фурина','Hydro','Sword'],
  ['Tartaglia','Тарталья (Чайлд)','Hydro','Bow'],['Nilou','Нилу','Hydro','Sword'],['Yelan','Елань','Hydro','Bow'],
  ['Ayato','Аято','Hydro','Sword'],['Columbina','Коломбина','Hydro','Catalyst'],['Mualani','Муалани','Hydro','Catalyst'],
  ['Sigewinne','Сигвинн','Hydro','Bow'],
  ['Raiden Shogun','Райдэн Сёгун','Electro','Polearm'],['Keqing','Кэ Цин','Electro','Sword'],['Yae Miko','Яэ Мико','Electro','Catalyst'],
  ['Cyno','Сайно','Electro','Polearm'],['Clorinde','Клоринда','Electro','Sword'],['Varesa','Вареса','Electro','Catalyst'],
  ['Flins','Флинс','Electro','Polearm'],
  ['Ganyu','Гань Юй','Cryo','Bow'],['Eula','Эула','Cryo','Claymore'],['Ayaka','Аяка','Cryo','Sword'],
  ['Qiqi','Ци Ци','Cryo','Sword'],['Shenhe','Шэнь Хэ','Cryo','Polearm'],['Aloy','Элой','Cryo','Bow'],
  ['Skirk','Скирк','Cryo','Sword'],['Citlali','Цитлали','Cryo','Catalyst'],['Wriothesley','Ризли','Cryo','Catalyst'],
  ['Escoffier','Эскоффье','Cryo','Polearm'],
  ['Zhongli','Чжун Ли','Geo','Polearm'],['Albedo','Альбедо','Geo','Sword'],['Navia','Навия','Geo','Claymore'],
  ['Xilonen','Силонен','Geo','Sword'],['Chiori','Тиори','Geo','Sword'],
  ['Nahida','Нахида','Dendro','Catalyst'],['Alhaitham','Аль-Хайтам','Dendro','Sword'],['Tighnari','Тигнари','Dendro','Bow'],
  ['Kinich','Кинич','Dendro','Claymore'],['Emilie','Эмили','Dendro','Polearm']
];
const GI_CH4 = [
  ['Amber','Эмбер','Pyro','Bow'],['Barbara','Барбара','Hydro','Catalyst'],['Beidou','Бэй Доу','Electro','Claymore'],
  ['Bennett','Беннетт','Pyro','Sword'],['Chongyun','Чун Юнь','Cryo','Claymore'],['Diona','Диона','Cryo','Bow'],
  ['Dori','Дори','Electro','Claymore'],['Fischl','Фишль','Electro','Bow'],['Gorou','Горо','Geo','Bow'],
  ['Heizou','Хэйдзо','Anemo','Catalyst'],['Kaeya','Кэйа','Cryo','Sword'],['Kuki Shinobu','Кукисиноби','Electro','Sword'],
  ['Kujou Sara','Кудзё Сара','Electro','Bow'],['Layla','Лэйла','Cryo','Sword'],['Lisa','Лиза','Electro','Catalyst'],
  ['Lynette','Линетт','Anemo','Sword'],['Mika','Мика','Cryo','Polearm'],['Ningguang','Нин Гуан','Geo','Catalyst'],
  ['Noelle','Ноэлль','Geo','Claymore'],['Razor','Разор','Electro','Claymore'],['Rosaria','Розария','Cryo','Polearm'],
  ['Sayu','Саю','Anemo','Claymore'],['Sucrose','Сахароза','Anemo','Catalyst'],['Thoma','Тома','Pyro','Polearm'],
  ['Xiangling','Сян Лин','Pyro','Polearm'],['Xingqiu','Синь Цю','Hydro','Sword'],['Xinyan','Синь Янь','Pyro','Claymore'],
  ['Yanfei','Янь Фэй','Pyro','Catalyst'],['Yun Jin','Юнь Цзинь','Geo','Polearm'],['Collei','Коллеи','Dendro','Bow'],
  ['Candace','Кандакия','Hydro','Polearm'],['Kirara','Кирара','Dendro','Sword'],['Yaoyao','Яоя','Dendro','Polearm'],
  ['Faruzan','Фарузан','Anemo','Bow'],['Lan Yan','Лань Янь','Anemo','Catalyst'],['Charlotte','Шарлотта','Cryo','Catalyst'],
  ['Freminet','Фрэминэ','Cryo','Claymore'],['Chevreuse','Шеврёз','Pyro','Polearm'],['Gaming','Гаминг','Pyro','Claymore'],
  ['Kachina','Качина','Geo','Polearm'],['Iansan','Яншань','Electro','Polearm'],['Sethos','Сетос','Electro','Bow']
];
const GI_W5 = [
  ['Skyward Harp','Bow'],["Amos' Bow",'Bow'],['Aquila Favonia','Sword'],['Primordial Jade Cutter','Sword'],
  ['Mistsplitter Reforged','Sword'],['Calamity Queller','Polearm'],['Staff of Homa','Polearm'],
  ['Engulfing Lightning','Polearm'],['Vortex Vanquisher','Polearm'],["Wolf's Gravestone",'Claymore'],
  ['Lost Prayer to the Sacred Winds','Catalyst'],['Key of Khaj-Nisut','Sword'],['Tome of the Eternal Flow','Catalyst'],
  ['Splendor of Tranquil Waters','Sword'],['Cashflow Supervision','Catalyst'],['Light of Foliar Incision','Sword'],
  ['A Thousand Floating Dreams','Catalyst'],['Uraku Misugiri','Sword'],['Absolution','Sword'],
  ['A Thousand Blazing Suns','Claymore'],["Surf's Up",'Catalyst']
];
const GI_W4 = [
  ["The Bell",'Claymore'],['Sacrificial Sword','Sword'],['Sacrificial Greatsword','Claymore'],['Sacrificial Fragments','Catalyst'],
  ['Sacrificial Bow','Bow'],['Favonius Sword','Sword'],['Favonius Greatsword','Claymore'],['Favonius Lance','Polearm'],
  ['Favonius Warbow','Bow'],['Favonius Codex','Catalyst'],['The Stringless','Bow'],['Rust','Bow'],["Dragon's Bane",'Polearm'],
  ["Lion's Roar",'Sword'],['Mappa Mare','Catalyst'],['Prototype Rancour','Sword'],['Prototype Archaic','Claymore'],
  ['Prototype Starglitter','Polearm'],['Prototype Amber','Catalyst'],['Prototype Crescent','Bow'],['Crescent Pike','Polearm'],
  ['Lithic Spear','Polearm'],['Lithic Blade','Claymore'],['Eye of Perception','Catalyst'],['Rainslasher','Claymore'],
  ['Festering Desire','Sword'],['Amenoma Kageuchi','Sword'],['Kitain Cross Spear','Polearm'],['Hakushin Ring','Catalyst'],
  ['Hamayumi','Bow'],['Akuoumaru','Claymore']
];
const GI_W3 = [
  ['Dull Blade','Sword'],["Traveler's Handy Sword",'Sword'],['Cool Steel','Sword'],['Harbinger of Dawn','Sword'],
  ['Skyrider Sword','Sword'],['Dark Iron Sword','Sword'],['Waster Greatsword','Claymore'],["Old Merc's Pal",'Claymore'],
  ['Ferrous Shadow','Claymore'],['Bloodtainted Greatsword','Claymore'],['Debate Club','Claymore'],
  ["Beginner's Protector",'Polearm'],['Iron Point','Polearm'],['White Tassel','Polearm'],['Black Tassel','Polearm'],
  ['Halberd','Polearm'],["Apprentice's Notes",'Catalyst'],['Pocket Grimoire','Catalyst'],['Magic Guide','Catalyst'],
  ['Thrilling Tales of Dragon Slayers','Catalyst'],['Otherworldly Story','Catalyst'],['Twin Nephrite','Catalyst'],
  ["Hunter's Bow",'Bow'],['Seasoned Hunter\'s Bow','Bow'],['Raven Bow','Bow'],['Recurve Bow','Bow'],['Messenger','Bow'],
  ['Slingshot','Bow'],["Sharpshooter's Oath",'Bow']
];

/* ---------- Zenless Zone Zero roster (real agents, Fandom page titles) ---------- */
const ZZ_S = [
  ['Ellen Joe','Ice','Attack'],['Von Lycaon','Ice','Stun'],['Alexandrina Sebastiane','Electric','Support'],
  ['Koleda Belobog','Fire','Stun'],['Grace Howard','Electric','Anomaly'],['Zhu Yuan','Ether','Attack'],
  ['Qingyi','Electric','Stun'],['Jane Doe','Physical','Anomaly'],['Caesar King','Physical','Defense'],
  ['Burnice White','Fire','Anomaly'],['Lighter','Fire','Stun'],['Hoshimi Miyabi','Ice','Anomaly'],
  ['Tsukishiro Yanagi','Electric','Anomaly'],['Asaba Harumasa','Electric','Attack'],['Astra Yao','Ether','Support'],
  ['Evelyn Chevalier','Fire','Attack'],['Trigger','Electric','Stun'],['Vivian Banshee','Ether','Anomaly'],
  ['Hugo Vlad','Ice','Attack'],['Yixuan','Ether','Attack'],['Nekomiya Mana','Physical','Attack'],
  ['Soldier 11','Fire','Attack'],['Soldier 0 - Anby','Electric','Attack'],['Ukinami Yuzuha','Physical','Support'],
  ['Alice Thymefield','Physical','Anomaly'],['Seed','Electric','Attack']
];
const ZZ_A = [
  ['Anby Demara','Electric','Stun'],['Nicole Demara','Ether','Support'],['Billy Kid','Physical','Attack'],
  ['Corin Wickes','Physical','Attack'],['Ben Bigger','Physical','Defense'],['Anton Ivanov','Electric','Attack'],
  ['Soukaku','Ice','Support'],['Lucy','Fire','Support'],['Piper Wheel','Physical','Anomaly'],
  ['Seth Lowell','Electric','Defense'],['Pulchra Fellini','Physical','Stun'],['Pan Yinhu','Physical','Defense'],
  ['Komano Manato','Electric','Attack']
];
const ZZ_E_S = [
  ['Deep Sea Visitor','Ice'],['Hailstorm Shrine','Ice'],['Timeweaver','Electric'],['Zanshin Herb Case','Electric'],
  ['Steel Cushion','Physical'],['Blazing Laurel','Fire'],['Flamemaker Shaker','Fire'],['Heartstring Nocturne','Fire'],
  ['Elegant Vanity','Ether'],['Fusion Compiler','Electric'],['Hellfire Gears','Fire'],['The Restrained','Ice'],
  ['Weeping Cradle','Electric'],['Riot Suppressor Mark VI','Electric'],['Peacekeeper - Specialized','Electric']
];
const ZZ_E_A = [
  ['Street Superstar','Electric'],['Starlight Engine','Ether'],['The Vault','Ether'],['Drill Rig - Red Axis','Electric'],
  ['Big Cylinder','Physical'],['Rainforest Gourmet','Physical'],['Bashful Demon','Ice'],['Kaboom the Cannon','Fire'],
  ['Roaring Ride','Physical'],['Six Shooter','Physical'],['Marcato Desire','Electric']
];
const ZZ_E_B = [
  ['Magnetic Storm Alpha','Electric'],['Magnetic Storm Bravo','Electric'],['Magnetic Storm Charlie','Electric'],
  ['Reverb Mark I','Electric'],['Reverb Mark III','Electric']
];

/* ---------- Neverness to Everness roster (Espers, Arcs) ---------- */
const NT_S = [
  ['Zero','Cosmos','Damage'],['Nanally','Anima','Damage'],['Hotori','Cosmos','Support'],['Baicang','Incantation','Damage'],
  ['Sakiri','Incantation','Support'],['Fadia','Psyche','Survival'],['Hathor','Lakshana','Damage'],['Chiz','Cosmos','Damage'],
  ['Lacrimosa','Chaos','Damage'],['Chaos','Lakshana','Damage'],['Shinku','Cosmos','Buff'],['Iroi','Anima','Survival'],
  ['Zankou','Incantation','Damage'],['Linko','Anima','Damage'],['Blackbird','Psyche','Damage'],['Akane Rin','Lakshana','Damage'],
  ['Elyms','Cosmos','Damage'],['Exe','Chaos','Damage'],['Nitsa','Psyche','Damage'],['Ellie','Incantation','Survival'],
  ['Daffodill','Chaos','Break'],['Jiuyuan','Cosmos','Damage']
];
const NT_A = [
  ['Adler','Incantation','Survival'],['Aurelia','Psyche','Damage'],['Edgar','Cosmos','Healer'],
  ['Haniel','Psyche','Buff'],['Mint','Anima','Damage'],['Skia','Lakshana','Damage']
];
const NT_ARC_S = [
  ['Echoes on Hold','Solid'],['Reality Refuge','Solid'],['Youthful Fantasy','Liquid'],["Good Boy's Grand Adventure",'Gas'],
  ['Camellia Society','Condensate'],['Raging Flames','Plasma'],['Dotted Horizon','Plasma'],["What's Desired",'Condensate'],
  ['E8=Q#','Solid'],['The Wrong Gate','Liquid'],['The Flower Theater','Condensate'],['Ravenous Blade','Gas'],
  ['The Last Rose','Liquid'],['Voice of the Voyager','Solid'],['Marching Beyond Time','Solid'],['Crime and Punishment','Gas'],
  ['Blushing Mirage','Condensate'],['Far Side of the Moon','Liquid']
];
const NT_ARC_A = [
  ['Fluff of Fortitude','Solid'],['Fluff of Fleetness','Solid'],['Fluff of Ferocity','Liquid'],['Fluff of Fearlessness','Gas'],
  ['Day Off','Liquid'],['Be Happy','Condensate'],['Oraora!','Solid'],['Clear Skies','Liquid'],['First Step to Success','Solid'],
  ['Contemplative Cat','Condensate']
];
const NT_MAT = ['Warp Pieces','Lost Pieces','Trace','Apprentice Chest','Hero Chest'];
const NT_SKIN = { n:'Nanally — Ichi-daime Outfit', ru:'Нанали — наряд «Ичи-даймэ»', r:'top', t:'skin', el:'Anima', wp:'Косметика' };

/* ---------- item factories ---------- */
const mkc = (arr, r) => arr.map(a => ({ n:a[0], ru:a[1], r, t:'char', el:a[2], wp:a[3] }));
const mkw = (arr, r) => arr.map(a => ({ n:a[0], ru:a[0], r, t:'weapon', el:'Weapon', wp:a[1] }));
const mka = (arr, r) => arr.map(a => ({ n:a[0], ru:a[0], r, t:'agent', el:a[1], wp:a[2] }));
const mke = (arr, r) => arr.map(a => ({ n:a[0], ru:a[0], r, t:'engine', el:a[1], wp:'W-Engine' }));
const mkr = (arr, r) => arr.map(a => ({ n:a[0], ru:a[0], r, t:'arc', el:a[1], wp:'Arc' }));
const mkm = arr => arr.map(n => ({ n, ru:n, r:'low', t:'item', el:'Material', wp:'Scarborough Fair' }));


GI_W5.push(['Skyward Atlas','Catalyst'],['Skyward Blade','Sword'],['Skyward Pride','Claymore'],['Skyward Spine','Polearm'],['Primordial Jade Winged-Spear','Polearm']);
GI_W4.push(['The Flute','Sword'],['The Widsith','Catalyst']);GI_W3.push(['Emerald Orb','Catalyst']);
GI_CH4.push(['Aino','Айно','Hydro','Claymore'],['Alyosha','Алёша','Electro','Polearm'],['Dahlia','Далия','Hydro','Sword'],['Ifa','Ифа','Anemo','Catalyst'],['Illuga','Иллуга','Geo','Polearm'],['Jahoda','Ягода','Anemo','Bow'],['Kaveh','Кавех','Dendro','Claymore'],['Ororon','Оророн','Electro','Bow'],['Prune','Пруне','Anemo','Bow'],['Valeriy','Валерий','Electro','Sword']);
ZZ_E_S.push(['The Brimstone','Fire']);
ZZ_E_A.push(...['Original Transmorpher','Demara Battery Mark II','Starlight Engine Replica','Slice of Time','Steam Oven','Weeping Gemini','Precious Fossilized Core','Bunny Band','Housekeeper','Peacekeeper - Specialized','Box Cutter','Puzzle Sphere','Tremor Trigram Vessel',"Grill O'Wisp",'Catty Luck'].map(n=>[n,'W-Engine']));
ZZ_E_B.push(...['Lunar Pleniluna','Lunar Decrescent','Lunar Noviluna','Reverb Mark II','Vortex Revolver','Vortex Arrow','Vortex Hatchet','Identity Base','Identity Inflection','Cinder Cobalt','Lunar Semiluna'].map(n=>[n,'W-Engine']));
NT_ARC_S.push(['Ready-Ready','Plasma']);
NT_ARC_A.splice(0,NT_ARC_A.length,['The Forgotten','Solid'],['Clear Skies','Liquid'],['Watch Your Heads!','Gas'],['Umbrella','Plasma'],['Drawn Blade','Condensate']);

/* =====================================================================
   GAME CONFIGS
   ===================================================================== */
const GI = {
  key:'genshin', title:'Genshin Impact', cur:{ ru:'Примогемы', en:'Primogems' },
  rar:{ top:'5★', mid:'4★', low:'3★' }, rc:{ top:'#ffd46b', mid:'#b98cff', low:'#e8e8ee' },
  dupe:{ p:'C' }, elmap:ELG, wiki:'https://genshin-impact.fandom.com/api.php',
  titleMap:{ Kazuha:'Kaedehara Kazuha', Ayaka:'Kamisato Ayaka', Ayato:'Kamisato Ayato', Heizou:'Shikanoin Heizou', Mizuki:'Yumemizuki Mizuki' },
  items:[ ...mkc(GI_CH5,'top'), ...mkw(GI_W5,'top'), ...mkc(GI_CH4,'mid'), ...mkw(GI_W4,'mid'), ...mkw(GI_W3,'low') ],
  rateLine: bn => bn.id === 'weap' ? '5★ 0.7% · 4★ 6.0% · 3★ 93.3%' : '5★ 0.6% · 4★ 5.1% · 3★ 94.3%',
  rules: () => G.lang === 'ru'
    ? 'Персонажский баннер: 5★ — 0.6%, софт-пайти с 74-й крутки (+6%), хард на 90-й. 50/50: при проигрыше следующий 5★ гарантирован. Capturing Radiance в этой модели не воспроизводится; 50/50 упрощён. Оружейный: хард на 80-й, featured 75%, Путь воплощения: 1 очко гарантирует выбранное оружие. Стандартный: без featured. «Хроники»: вы сами выбираете до 3 featured из пула.'
    : 'Character banner: 5★ 0.6%, soft pity from pull 74 (+6%), hard at 90. 50/50: lose it and the next 5★ is guaranteed. Capturing Radiance is not modeled; the 50/50 is simplified. Weapon: hard at 80, 75% featured, Epitomized Path: 1 Fate Point guarantees your chosen weapon. Standard: no featured. Chronicled: you pick up to 3 featured items from the pool.',
  banners:[
    { id:'char', ru:'Ивентовый призыв', en:'Character Event Wish', mode:'5050', rate:.5, hard:90, soft:74, step:.06, base5:.006, base4:.051,
      feat5:()=>['Furina'], feat4:['Charlotte','Chongyun','Mika'],
      types:{ top:['char'], mid:['char','weapon'], low:['weapon'] },
      grad:'linear-gradient(120deg,#2e2107,#c8972b 52%,#4a2f06 85%,#1a1102)' },
    { id:'weap', ru:'Оружейный призыв', en:'Epitome Invocation', mode:'5050', rate:.75, hard:80, soft:63, step:.07, base5:.007, base4:.06, fate:true,
      feat5:()=>['Splendor of Tranquil Waters','Cashflow Supervision'], feat4:['Favonius Sword','Sacrificial Greatsword',"Dragon's Bane",'Sacrificial Fragments','Rust'],
      types:{ top:['weapon'], mid:['char','weapon'], low:['weapon'] },
      grad:'linear-gradient(120deg,#2a1a06,#a06a1c 52%,#3a2408 85%,#120b02)' },
    { id:'std', ru:'Стандартный призыв', en:'Wanderlust Invocation', mode:'none', rate:0, hard:90, soft:74, step:.06, base5:.006, base4:.051,
      feat5:()=>[], feat4:[],
      types:{ top:['char','weapon'], mid:['char','weapon'], low:['weapon'] },
      std5:['Jean','Diluc','Mona','Qiqi','Keqing','Tighnari','Dehya','Mizuki'],
      grad:'linear-gradient(120deg,#141d29,#4b6b88 55%,#263a4d 85%,#080d13)' },
    { id:'chron', ru:'Хроники', en:'Chronicled Wish', mode:'5050', rate:.5, hard:90, soft:74, step:.06, base5:.006, base4:.051,
      feat5:S=>S.picks, feat4:[],
      types:{ top:['char','weapon'], mid:['char','weapon'], low:['weapon'] },
      grad:'linear-gradient(120deg,#260d2a,#8e3ea3 52%,#3a1240 85%,#0f0512)' }
  ]
};

const ZZ = {
  key:'zzz', title:'Zenless Zone Zero', cur:{ ru:'Полихромы', en:'Polychromes' },
  rar:{ top:'S', mid:'A', low:'B' }, rc:{ top:'#ffe24a', mid:'#c07bff', low:'#c9d1dc' },
  dupe:{ p:'M' }, elmap:ELZ, wiki:'https://zenless-zone-zero.fandom.com/api.php',
  titleMap:{ 'Lucy':'Luciana de Montefio' },
  items:[ ...mka(ZZ_S,'top'), ...mke(ZZ_E_S,'top'), ...mka(ZZ_A,'mid'), ...mke(ZZ_E_A,'mid'), ...mke(ZZ_E_B,'low') ],
  rateLine: bn => bn.id === 'engine' ? 'S 1.0% · A 15.0% · B 84.0%' : 'S 0.6% · A 9.4% · B 90.0%',
  rules: () => G.lang === 'ru'
    ? 'Канал агентов: S-ранг 0.6%, софт-пайти с 74-й крутки, хард на 90-й; 50/50 с гарантом. A-ранг или выше гарантирован каждые 10 круток. A-ранг может быть агентом или W-Engine; B-ранг — только W-Engine. Дубликаты: B → +20 Fading Signal, A → +8 Residual Signal. W-Engine: хард на 80-й, featured-движок с шансом 75%. Стабильный канал — постоянный пул.'
    : 'Agent channel: S-rank 0.6%, soft pity from pull 74, hard at 90; 50/50 with guarantee. A-rank or higher guaranteed every 10 pulls. A-rank can be an agent or a W-Engine; B-rank is W-Engines only. Duplicates: B → +20 Fading Signal, A → +8 Residual Signal. W-Engine channel: hard at 80, featured engine at 75%. Stable channel is permanent.',
  banners:[
    { id:'agent', ru:'Канал агентов', en:'Agent Channel', mode:'5050', rate:.5, hard:90, soft:74, step:.06, base5:.006, base4:.094,
      feat5:()=>['Ellen Joe'], feat4:['Anton Ivanov','Soukaku'],
      types:{ top:['agent'], mid:['agent','engine'], low:['engine'] },
      grad:'linear-gradient(120deg,#0b0b0b 0%,#3a2a00 35%,#ffe600 78%,#0b0b0b 100%)' },
    { id:'engine', ru:'Канал W-Engine', en:'W-Engine Channel', mode:'5050', rate:.75, hard:80, soft:65, step:.06, base5:.01, base4:.15,
      feat5:()=>['Deep Sea Visitor'], feat4:['Bashful Demon','Kaboom the Cannon'],
      types:{ top:['engine'], mid:['agent','engine'], low:['engine'] },
      grad:'linear-gradient(120deg,#050505 0%,#ff2a6d 48%,#5b0f8a 78%,#050505 100%)' },
    { id:'std', ru:'Стабильный канал', en:'Stable Channel', mode:'none', rate:0, hard:90, soft:74, step:.06, base5:.006, base4:.094,
      feat5:()=>[], feat4:[],
      types:{ top:['agent','engine'], mid:['agent','engine'], low:['engine'] },
      std5:['Von Lycaon','Koleda Belobog','Grace Howard','Alexandrina Sebastiane','Nekomiya Mana','Soldier 11'],
      grad:'linear-gradient(120deg,#0e0e0e,#5a5a5a 55%,#2b2b2b 85%,#050505)' }
  ]
};

const NT = {
  key:'nte', title:'Neverness to Everness', cur:{ ru:'Аннулит', en:'Annulith' },
  rar:{ top:'S', mid:'A', low:'B' }, rc:{ top:'#ffe600', mid:'#b26bff', low:'#9aa3ad' },
  dupe:{ p:'A' }, elmap:ELN, wiki:'https://neverness-to-everness.fandom.com/api.php',
  titleMap:{ 'Zero':'Esper Zero' },
  items:[ ...mka(NT_S,'top'), ...mkr(NT_ARC_S,'top'), ...mka(NT_A,'mid'), ...mkr(NT_ARC_A,'mid'), ...mkm(NT_MAT), NT_SKIN ],
  rateLine: bn => bn.id === 'arc'
    ? (G.lang === 'ru' ? 'S-Arc 3%, A 7%, B 90% · гарант S за 6 десяток, UP за 8 · только x10' : 'S-Arc 3%, A 7%, B 90% · S within 6 multis, featured within 8 · x10 only')
    : (G.lang === 'ru' ? 'Оригинал: S 0,99% → 19,59% после 70; в этой модели поле и шансы приближённые' : 'Original: S 0.99% → 19.59% after 70; board and rates in this simulation are approximate'),
  rules: () => G.lang === 'ru'
    ? 'Приближённая симуляция Scarborough Fair: шанс S 0,99%, после 70 бросков без S — 19,59%, на 90-м — гарант без движения. Каждые 10 бросков — дополнительная A-награда. На стандартной доске первые 5 десяток стоят по 8 кубиков, после 50 бросков доступен выбор S. Arc Research: S 3%, A 7%, B 90%, 6 десяток до S, 8 до UP. Точная схема поля и условия тайных зон не подтверждены; визуализация и некоторые награды упрощены.'
    : 'Approximate Scarborough Fair simulation: S 0.99%, 19.59% after 70 misses, guaranteed on roll 90 without movement. Every 10 rolls grant an extra A item. First 5 standard multis cost 8 dice; select S after 50 rolls. Arc Research: S 3%, A 7%, B 90%; guaranteed S within 6 multis and featured within 8. Board layout, secret paths and some rewards are approximations.',
  banners:[
    { id:'limited', ru:'Ограниченная доска · The Ichi-daime', en:'Limited Board · The Ichi-daime', mode:'always', rate:0, aInd:true,
      base5:.0099, base4:.1167, hard:90, soft:70, mode5:'jump', pity5:.1959,
      feat5:()=>['Nanally'], feat4:['Edgar','Mint','Adler'],
      types:{ top:['agent'], mid:['agent','arc'], low:['item'] },
      grad:'linear-gradient(120deg,#0a0012 0%,#ff2bd6 42%,#ffd400 78%,#120018 100%)' },
    { id:'arc', ru:'Arc Research Program', en:'Arc Research Program', mode:'5050', rate:.25, aInd:true, only10:true, arcMode:true,
      base5:.03, base4:.12, hard:60, soft:50, mode5:'jump', pity5:.15,
      feat5:()=>['Ready-Ready'], feat4:[],
      types:{ top:['arc'], mid:['arc'], low:['item'] },
      grad:'linear-gradient(120deg,#001018 0%,#35e6ff 46%,#2a0a6b 82%,#000)' },
    { id:'std', ru:'Странные встречи', en:'Strange Encounters', mode:'none', rate:0, aInd:true,
      base5:.0099, base4:.1167, hard:90, soft:70, mode5:'jump', pity5:.1959,
      feat5:()=>[], feat4:[],
      types:{ top:['agent'], mid:['agent','arc'], low:['item'] },
      std5:['Baicang','Daffodill','Fadia','Hathor','Jiuyuan','Sakiri'],
      grad:'linear-gradient(120deg,#05070a,#4a5666 55%,#1b2430 85%,#05070a)' }
  ]
};

const GAMES = { genshin: GI, zzz: ZZ, nte: NT };
ZZ.banners.forEach(b=>{b.base4=b.id==='engine'?.15:.094;if(b.id==='engine')b.base5=.01});
ZZ.banners.find(b=>b.id==='engine').featRate4=.75;


/* ---------- lookups ---------- */
const nm = it => (G.lang === 'ru' && it.ru ? it.ru : it.n);
const bnName = b => (G.lang === 'ru' ? b.ru : b.en);
const curLabel = g => g.cur[G.lang] || g.cur.en;
const rarLabel = (g, r) => g.rar[r];
const rarColor = (g, r) => g.rc[r];
const rarBig = (g, r) => g.key === 'genshin' ? '★'.repeat({ low:3, mid:4, top:5 }[r]) : rarLabel(g, r) + (g.key === 'zzz' ? '-RANK' : '-CLASS');
const elColor = (g, e) => (g.elmap || {})[e] || '#8a8f98';
const isChar = it => it.t === 'char' || it.t === 'agent';
const EVENT_CATALOG={"genshin":[{"n":"Venti","first":"28th September, 2020 to 18th October, 2020","banner":"Ballad in Goblets","runs":7,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Klee","first":"20th October, 2020 to 10th November, 2020","banner":"Sparkling Steps","runs":4,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Tartaglia","first":"11th November, 2020 to 1st December, 2020","banner":"Farewell of Snezhnaya","runs":5,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Zhongli","first":"1st December, 2020 to 22nd December, 2020","banner":"Gentry of Hermitage","runs":7,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Albedo","first":"23rd December, 2020 to 12th January, 2021","banner":"Secretum Secretorum","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Ganyu","first":"12th January, 2021 to 2nd February, 2021","banner":"Adrift in the Harbor","runs":4,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Xiao","first":"3rd February, 2021 to 17th February, 2021","banner":"Invitation to Mundane Life","runs":5,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Keqing","first":"17th Febraury, 2021 to 2nd March, 2021","banner":"Dance of Lanterns","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Hu Tao","first":"2nd March, 2021 to 16th March, 2021","banner":"Moment of Bloom","runs":5,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Eula","first":"18th May, 2021 to 8th June, 2021","banner":"Born of Ocean Swell","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Kazuha","first":"29th June, 2021 to 20th July, 2021","banner":"Leaves in the Wind","runs":5,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Ayaka","first":"21st July, 2021 to 10th August, 2021","banner":"The Heron's Court","runs":4,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Yoimiya","first":"10th August, 2021 to 31st August, 2021","banner":"Tapestry of Golden Flames","runs":5,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Raiden Shogun","first":"1st September, 2021 to 21st September, 2021","banner":"Reign of Serenity","runs":7,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Kokomi","first":"21st September, 2021 to 12th October, 2021","banner":"Drifting Luminescence","runs":4,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Кокоми","el":"Hydro","wp":"Catalyst","slug":"Kokomi"},{"n":"Arataki Itto","first":"14th December, 2021 to 4th January, 2022","banner":"Oni's Royale","runs":4,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Аратаки Итто","el":"Geo","wp":"Claymore","slug":"Itto"},{"n":"Shenhe","first":"5th January, 2022 to 25th January, 2022","banner":"The Transcendent One Returns","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Yae Miko","first":"16th February, 2022 to 8th March, 2022","banner":"Everbloom Violet","runs":4,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Ayato","first":"30th March, 2022 to 19th April, 2022","banner":"Azure Excursion","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Yelan","first":"31st May, 2022 to 21st June, 2022","banner":"Discerner of Enigmas","runs":5,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Tighnari","first":"24th August, 2022 to 9th September, 2022","banner":"Viridescent Vigil","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Cyno","first":"28th September, 2022 to 14th October, 2022","banner":"Twilight Arbiter","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Nilou","first":"14th October, 2022 to 1st November, 2022","banner":"Twirling Lotus","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Nahida","first":"2nd November, 2022 to 18th November, 2022","banner":"The Moongrass' Enlightenment","runs":5,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Wanderer","first":"7th December, 2022 to 27th December, 2022","banner":"From Ashes Reborn","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Alhaitham","first":"18th January, 2023 to 7th February, 2023","banner":"Caution in Confidence","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Dehya","first":"1st March, 2023 to 21st March, 2023","banner":"Auric Blaze","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Baizhu","first":"2nd May, 2023 to 23rd May, 2023","banner":"Immaculate Pulse","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Бай Чжу","el":"Dendro","wp":"Catalyst","slug":"Baizhu"},{"n":"Lyney","first":"16th August, 2023 to 5th September, 2023","banner":"Conjuring Chiaroscuro","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Neuvillette","first":"27th September, 2023 to 17th October, 2023","banner":"Decree of the Deeps","runs":4,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Wriothesley","first":"17th October, 2023 to 7th November, 2023","banner":"Tempestuous Destiny","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Furina","first":"8th November, 2023 to 28th November, 2023","banner":"Chanson of Many Waters","runs":5,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Navia","first":"20th December, 2023 to 9th January 2023","banner":"In the Name of the Rosula","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Xianyun","first":"31st January, 2024 to 20th February","banner":"The Crane Soars Skyward","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Chiori","first":"13th March, 2024 to 2nd April, 2024","banner":"Of Silken Clouds Woven","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Arlecchino","first":"24th April, 2024 to 14th May, 2024","banner":"The Hearth's Ashen Shadow","runs":4,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Clorinde","first":"5th June, 2024 to 25th June, 2024","banner":"Illuminating Lightning","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Sigewinne","first":"25th June, 2024 to 16th July","banner":"Romaritime Meluserenity","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Emilie","first":"6th August, 2024 to 27th August, 2024","banner":"Ambrosial Essence","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Mualani","first":"28th August, 2024 to 17th September, 2024","banner":"Sharktacular Surfari","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Kinich","first":"17th September, 2024 to 8th October, 2024","banner":"Seeker of Flame-Wrought Secrets","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Xilonen","first":"9th October, 2024 to 29th October, 2024","banner":"Forgefire's Blessing","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Chasca","first":"20th November, 2024 to 10th December, 2024","banner":"Piercing Shot's Crimson Wake","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Mavuika","first":"1st January, 2025 to 21st January, 2025","banner":"Ancient Flame Ablaze","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Citlali","first":"1st January, 2025 to 21st January, 2025","banner":"Starry Night's Whispers","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Mizuki","first":"12th February, 2025 to 4th March, 2025","banner":"Dawn's Drifting Reverie","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Varesa","first":"26th March, 2025 to 15th April, 2025","banner":"Cornucopia of Contention","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Escoffier","first":"7th May, 2025 to 27th May, 2025","banner":"La Chanson Cerise","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Skirk","first":"18th June, 2025 to 8th July, 2025","banner":"Void Star's Advent","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Ineffa","first":"30th July, 2025 to 19th August, 2025","banner":"Astral Actuation","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Инеффа","el":"Electro","wp":"Polearm","slug":"Ineffa"},{"n":"Lauma","first":"10th September, 2025 to 30th September, 2025","banner":"Moonsong of the Groves","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Лаума","el":"Dendro","wp":"Catalyst","slug":"Lauma"},{"n":"Flins","first":"1st October, 2025 to 21st October, 2025","banner":"The Lone Light Knocks at Night","runs":3,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Nefer","first":"22nd October, 2025 to 11th November, 2025","banner":"Temptation of the Crimson Sands","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Нефер","el":"Dendro","wp":"Catalyst","slug":"Nefer"},{"n":"Durin","first":"3rd December, 2025 to 23rd December, 2025","banner":"Rubedo, of White Stone Born","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Дурин","el":"Pyro","wp":"Sword","slug":"Durin"},{"n":"Columbina","first":"14th January, 2026 to 3rd February, 2026","banner":"Somnias a Luna","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026"},{"n":"Zibai","first":"3rd February, 2026 to 24th February, 2026","banner":"Harmonious Abundance","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Цзыбай","el":"Geo","wp":"Sword","slug":"Zibai"},{"n":"Varka","first":"25th February, 2026 to 17th March, 2026","banner":"The Northerly Wind's Song of Triumph","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Варка","el":"Anemo","wp":"Claymore","slug":"Varka"},{"n":"Linnea","first":"8th April, 2026 to 28th April, 2026","banner":"Ya-hoho! Compendium","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Линнея","el":"Geo","wp":"Bow","slug":"Linnea"},{"n":"Nicole","first":"20th May, 2026 to 9th June, 2026","banner":"Angel's Reverie","runs":2,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Николь","el":"Pyro","wp":"Catalyst","slug":"Nicole"},{"n":"Lohen","first":"9th June, 2026 to 30th June, 2026","banner":"Frostedge Nocturne","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Лохен","el":"Cryo","wp":"Polearm","slug":"Lohen"},{"n":"Sandrone","first":"1st July, 2026 to 21st July, 2026","banner":"To the Looking-Glass the Mademoiselle Said","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Сандроне","el":"Cryo","wp":"Claymore","slug":"Sandrone"},{"n":"Odette","first":"12th August, 2026 to 1st September, 2026","banner":"Swan's Shadow in Silken Ice","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Одетта","el":"Cryo","wp":"Sword","slug":"Odette"},{"n":"Vesna","first":"23rd September, 2026 to 13th October 2026","banner":"When Warm Winds Cavort","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Весна","el":"Anemo","wp":"Sword","slug":"Vesna"},{"n":"Vodyanitsa","first":"23rd September, 2026 to 13th October 2026","banner":"Surging Ballad","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Водяница","el":"Hydro","wp":"Catalyst","slug":"Vodyanitsa"},{"n":"Mitya","first":"4th November, 2026 to 24th November, 2026","banner":"Myraid Patterns Unfold","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Митя","el":"Electro","wp":"Catalyst","slug":"Mitya"},{"n":"Anastasya","first":"16th December, 2026 to 5th January, 2027","banner":"Darkest Night Turns To Dawn","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Анастасия","el":"Cryo","wp":"Bow","slug":"Anastasya"},{"n":"Danica","first":"16th December, 2026 to 5th January, 2027","banner":"In the Pale Star's Service","runs":1,"source":"https://www.eurogamer.net/genshin-impact-next-banner-current-list-all-history-9026","ru":"Даница","el":"Electro","wp":"Claymore","slug":"Danica"}],"zzz":[{"n":"Ellen Joe","ru":"Эллен Джо","el":"Ice","wp":"Attack","slug":"ellen","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Zhu Yuan","ru":"Чжу Юань","el":"Ether","wp":"Attack","slug":"zhu-yuan","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Qingyi","ru":"Цинъи","el":"Electric","wp":"Stun","slug":"qingyi","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Jane Doe","ru":"Джейн Доу","el":"Physical","wp":"Anomaly","slug":"jane-doe","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Caesar King","ru":"Цезарь","el":"Physical","wp":"Defense","slug":"caesar","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Burnice White","ru":"Бернис","el":"Fire","wp":"Anomaly","slug":"burnice","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Tsukishiro Yanagi","ru":"Янаги","el":"Electric","wp":"Anomaly","slug":"yanagi","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Lighter","ru":"Лайтер","el":"Fire","wp":"Stun","slug":"lighter","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Hoshimi Miyabi","ru":"Мияби","el":"Ice","wp":"Anomaly","slug":"miyabi","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Asaba Harumasa","ru":"Харумаса","el":"Electric","wp":"Attack","slug":"harumasa","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Astra Yao","ru":"Астра Яо","el":"Ether","wp":"Support","slug":"astra-yao","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Evelyn Chevalier","ru":"Эвелин","el":"Fire","wp":"Attack","slug":"evelyn","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Soldier 0 - Anby","ru":"Солдат 0 — Энби","el":"Electric","wp":"Attack","slug":"anby-demara-soldier-0","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Trigger","ru":"Триггер","el":"Electric","wp":"Stun","slug":"trigger","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Vivian Banshee","ru":"Вивиан","el":"Ether","wp":"Anomaly","slug":"vivian","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Hugo Vlad","ru":"Хьюго","el":"Ice","wp":"Attack","slug":"hugo","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Yixuan","ru":"И Сюань","el":"Ether","wp":"Rupture","slug":"yixuan","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Ju Fufu","ru":"Цзюй Фуфу","el":"Fire","wp":"Stun","slug":"ju-fufu","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Ukinami Yuzuha","ru":"Юдзуха","el":"Physical","wp":"Support","slug":"ukinami-yuzuha","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Alice Thymefield","ru":"Алиса","el":"Physical","wp":"Anomaly","slug":"alice","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Seed","ru":"Сид","el":"Electric","wp":"Attack","slug":"seed","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Orphie Magnusson and Magus","ru":"Орфи и Магус","el":"Fire","wp":"Attack","slug":"orphie-and-magus","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Lucia Elowen","ru":"Лючия","el":"Ether","wp":"Support","slug":"lucia","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Yidhari Murphy","ru":"Идхари","el":"Ice","wp":"Rupture","slug":"yidhari","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Dialyn","ru":"Диалин","el":"Physical","wp":"Stun","slug":"dialyn","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Banyue","ru":"Баньюэ","el":"Fire","wp":"Rupture","slug":"banyue","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Ye Shunguang","ru":"Е Шунгуан","el":"Physical","wp":"Attack","slug":"ye-shunguang","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Zhao","ru":"Чжао","el":"Ice","wp":"Defense","slug":"zhao","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Sunna","ru":"Санна","el":"Physical","wp":"Support","slug":"sunna","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Aria","ru":"Ария","el":"Ether","wp":"Anomaly","slug":"aria","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Nangong Yu","ru":"Наньгун Юй","el":"Ether","wp":"Stun","slug":"nangong-yu","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Cissia","ru":"Циссия","el":"Electric","wp":"Attack","slug":"cissia","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Promeia","ru":"Промея","el":"Ice","wp":"Anomaly","slug":"promeia","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Starlight - Billy Kid","ru":"Звёздный Билли","el":"Physical","wp":"Rupture","slug":"billy-starlight","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Velina Airgid","ru":"Велина","el":"Wind","wp":"Anomaly","slug":"velina","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Norma Hollowell","ru":"Норма","el":"Fire","wp":"Stun","slug":"norma","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Remielle Dan","ru":"Ремиэль","el":"Lumiflux","wp":"Anomaly","slug":"remielle","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Sigrid de L'Azur","ru":"Сигрид","el":"Ice","wp":"Attack","slug":"sigrid","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Claret Flint","ru":"Кларет","el":"Electric","wp":"Armorer","slug":"claret","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Roxy Ifrita Pryce","ru":"Рокси","el":"Wind","wp":"Stun","slug":"roxy","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Phoenix","ru":"Феникс","el":"Fire","wp":"Anomaly","slug":"phoenix","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Severian Lowell","ru":"Севериан","el":"Wind","wp":"Attack","slug":"severian","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Sunbringer","ru":"Санбрингер","el":"Fire","wp":"Armorer","slug":"sunbringer","source":"https://timesaver.gg/blog/zzz-banner-history"},{"n":"Robin","ru":"Зарянка","el":"Ether","wp":"Defense","slug":"robin","source":"https://timesaver.gg/blog/zzz-banner-history"}],"nte":[{"n":"Nanally","ru":"Наналли","el":"Anima","wp":"Damage","banner":"The Ichi-daime","slug":"nanally","first":"2026-04-29","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Hotori","ru":"Хотори","el":"Cosmos","wp":"Damage","banner":"Misty Tipsy Style","slug":"hotori","first":"2026-05-13","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Lacrimosa","ru":"Лакримоза","el":"Chaos","wp":"Damage","banner":"Fading Reverie","slug":"lacrimosa","first":"2026-06-03","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Chaos","ru":"Хаос","el":"Lakshana","wp":"Damage","banner":"Forsaken Path","slug":"chaos","first":"2026-06-24","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Shinku","ru":"Синку","el":"Cosmos","wp":"Damage","banner":"Before the Dawn","slug":"shinku","first":"2026-07-08","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Iroi","ru":"Ирой","el":"Anima","wp":"Damage","banner":"The Lifeline","slug":"iroi","first":"2026-07-29","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Zankou","ru":"Занко","el":"Incantation","wp":"Damage","banner":"Alluring Shadows","slug":"zankou","first":"2026-08-19","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Linko","ru":"Линко","el":"Anima","wp":"Damage","banner":"Surfing All Channels!","slug":"linko","first":"2026-09-09","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Blackbird","ru":"Блэкберд","el":"Psyche","wp":"Damage","banner":"Foretold Finale","slug":"blackbird","first":"2026-09-30","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Akane Rin","ru":"Аканэ Рин","el":"Lakshana","wp":"Damage","banner":"Dazzling Star","slug":"akane-rin","first":"2026-10-21","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Elyms","ru":"Элимс","el":"Cosmos","wp":"Damage","banner":"Android Dreams","slug":"elyms","first":"2026-11-11","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Exe","ru":"Экзе","el":"Chaos","wp":"Damage","banner":"Offline Equations","slug":"exe","first":"2026-12-02","upcoming":false,"source":"https://www.ntebuild.com/banners"},{"n":"Nitsa","ru":"Ница","el":"Psyche","wp":"Damage","banner":"Theory of Fluidity","slug":"nitsa","first":"2026-12-23","upcoming":false,"source":"https://www.ntebuild.com/banners"}]}, EVENT_ART={"genshin:Kokomi":"img/58c01a3a2e.webp","genshin:Arataki Itto":"img/5ce5f1e9e9.webp","genshin:Baizhu":"img/e5a99be324.webp","genshin:Ineffa":"img/3fc4eb0e30.webp","genshin:Lauma":"img/5dcb995d06.webp","genshin:Nefer":"img/075f1be157.webp","genshin:Durin":"img/142a0c6488.webp","genshin:Zibai":"img/e2dabd6805.webp","genshin:Varka":"img/95c4aa4b4c.webp","genshin:Linnea":"img/c9f75a60a4.webp","genshin:Nicole":"img/df642e79fb.webp","genshin:Lohen":"img/986727858a.webp","genshin:Sandrone":"img/9a4d73cf1d.webp","genshin:Odette":"img/c7258af12b.webp","genshin:Vesna":"img/f1778ab28d.webp","genshin:Vodyanitsa":"img/1218963ee9.webp","genshin:Mitya":"img/81424b0d9b.webp","genshin:Anastasya":"img/1058405c0e.webp","genshin:Danica":"img/421a109f66.webp","zzz:Ellen Joe":"img/8e7fafe6d5.webp","zzz:Zhu Yuan":"img/8475f11cca.webp","zzz:Qingyi":"img/3c9118d632.webp","zzz:Jane Doe":"img/98696621af.webp","zzz:Caesar King":"img/687ca44c7c.webp","zzz:Burnice White":"img/78ba6d96c3.webp","zzz:Tsukishiro Yanagi":"img/79d042ec76.webp","zzz:Lighter":"img/e36f387bf1.webp","zzz:Hoshimi Miyabi":"img/ec4a0de3d3.webp","zzz:Asaba Harumasa":"img/6850232684.webp","zzz:Astra Yao":"img/9c5b59130a.webp","zzz:Evelyn Chevalier":"img/cce5759770.webp","zzz:Soldier 0 - Anby":"img/7b0b5e502f.webp","zzz:Trigger":"img/9991c15cf5.webp","zzz:Vivian Banshee":"img/efbd273e75.webp","zzz:Hugo Vlad":"img/f88ad1313b.webp","zzz:Yixuan":"img/6415c3ac7d.webp","zzz:Ju Fufu":"img/62bd28b6d0.webp","zzz:Ukinami Yuzuha":"img/6f8b716013.webp","zzz:Alice Thymefield":"img/ab25cc9512.webp","zzz:Seed":"img/5a637a1059.webp","zzz:Orphie Magnusson and Magus":"img/dd4ae1fded.webp","zzz:Lucia Elowen":"img/64216f689e.webp","zzz:Yidhari Murphy":"img/32c647591f.webp","zzz:Dialyn":"img/5b26fafb27.webp","zzz:Banyue":"img/87fde810b7.webp","zzz:Ye Shunguang":"img/10c2bab2bf.webp","zzz:Zhao":"img/b28b7f466b.webp","zzz:Sunna":"img/c56198022d.webp","zzz:Aria":"img/9d61d51477.webp","zzz:Nangong Yu":"img/a7febaf710.webp","zzz:Cissia":"img/d4ca624ec4.webp","zzz:Promeia":"img/67056b3fc2.webp","zzz:Starlight - Billy Kid":"img/41a55862fd.webp","zzz:Velina Airgid":"img/393abf9ead.webp","zzz:Norma Hollowell":"img/5dcd6dcfb7.webp","zzz:Remielle Dan":"img/fa44b3ee17.webp","zzz:Sigrid de L'Azur":"img/ff28664893.webp","zzz:Claret Flint":"img/cbef5b688f.webp","zzz:Roxy Ifrita Pryce":"img/29f47e9b7e.webp","zzz:Phoenix":"img/9f0aa83a33.webp","zzz:Severian Lowell":"img/15e61dbd80.webp","zzz:Sunbringer":"img/e4dc67d199.webp","zzz:Robin":"img/80d32af288.webp","nte:Nanally":"img/876e25985a.webp","nte:Hotori":"img/378fe1cfcc.webp","nte:Lacrimosa":"img/a897439c75.webp","nte:Shinku":"img/3c6ed70738.webp","nte:Iroi":"img/52d16e1ad2.webp","nte:Zankou":"img/b8883d813c.webp","nte:Linko":"img/c243f31a99.webp","nte:Blackbird":"img/79e4d63270.webp","nte:Akane Rin":"img/741dd47371.webp","nte:Elyms":"img/e067d7a62a.webp","nte:Exe":"img/cea9a508d0.webp","nte:Nitsa":"img/9961a5d105.webp"};
for(const [key,arr] of Object.entries(EVENT_CATALOG)){
 const g=GAMES[key],b=g.banners.find(x=>x.id===EVENT_KIND[key]);
 for(const c of arr){if(!g.items.some(x=>x.n===c.n))g.items.push({n:c.n,ru:c.ru||c.n,r:'top',t:key==='genshin'?'char':'agent',el:key==='zzz'?'':(c.el||''),wp:key==='zzz'?'':(c.wp||'')});}
 if(key==='nte'){b.ru='Ограниченная доска';b.en='Limited Board';const n=g.items.find(x=>x.n==='Nitsa');if(n){n.ru='Ница';}}
 b.feat5=()=>[eventRoot(key)._eventSelected];
}
function eventSelectDraw(g,bn,bt){
 let box=document.getElementById('event-selector-'+g.key);
 if(!box){box=document.createElement('div');box.id='event-selector-'+g.key;box.className='event-selector';bt.after(box);}
 box.hidden=bn.id!==EVENT_KIND[g.key];if(box.hidden)return;
 const root=eventRoot(g.key),data=EVENT_CATALOG[g.key];
 box.innerHTML='<label for="event-choice-'+g.key+'">'+(G.lang==='ru'?'Ивентовый персонаж':'Event character')+'</label><select id="event-choice-'+g.key+'" aria-label="'+(G.lang==='ru'?'Ивентовый персонаж':'Event character')+'">'+data.map(c=>'<option value="'+esc(c.n)+'">'+esc(G.lang==='ru'?(c.ru||g.items.find(i=>i.n===c.n)?.ru||c.n):c.n)+(c.upcoming?' · '+(G.lang==='ru'?'будущий':'upcoming'):'')+'</option>').join('')+'</select>';
 const sel=box.querySelector('select');sel.value=root._eventSelected;
 sel.onchange=()=>{if(g.key==='nte'&&(NT._nteBusy||nteInit(getS('nte')).fair72Pending)){sel.value=root._eventSelected;toast(G.lang==='ru'?'Сначала завершите серию на поле':'Finish the board sequence first');return;}root._eventSelected=sel.value;saveS(g.key);refreshGame(g);};
}

const bannerOf = (g, id) => g.banners.find(b => b.id === id) || g.banners[0];
function ui(key) {
  if (!G.ui[key] || typeof G.ui[key] !== 'object') G.ui[key] = {};
  const u = G.ui[key];
  if (!u.tab) u.tab = 'pull';
  if (u.quick === undefined) u.quick = false;
  if (!gBannerOk(key)) u.b = GAMES[key].banners[0].id;
  return u;
}
function gBannerOk(key) { return GAMES[key].banners.some(b => b.id === G.ui[key].b); }
function byNames(g, names) { return names.map(n => g.items.find(i => i.n === n)).filter(Boolean); }
/* Standard pool snapshots; representative historical event banners, not live rotations. */
const GI_STD_CH=['Jean','Diluc','Mona','Qiqi','Keqing','Tighnari','Dehya','Mizuki'];
const GI_STD_W=['Skyward Harp',"Amos' Bow",'Aquila Favonia','Primordial Jade Winged-Spear',"Wolf's Gravestone",'Lost Prayer to the Sacred Winds','Skyward Atlas','Skyward Blade','Skyward Pride','Skyward Spine'];
const GI_MID_W=["The Bell",'Sacrificial Sword','Sacrificial Greatsword','Sacrificial Fragments','Sacrificial Bow','Favonius Sword','Favonius Greatsword','Favonius Lance','Favonius Warbow','Favonius Codex','The Stringless','Rust',"Dragon's Bane","Lion's Roar",'Eye of Perception','Rainslasher','The Flute','The Widsith'];
const GI_LOW_W=['Cool Steel','Harbinger of Dawn','Skyrider Sword','Ferrous Shadow','Bloodtainted Greatsword','Debate Club','Black Tassel','Magic Guide','Thrilling Tales of Dragon Slayers','Emerald Orb','Raven Bow','Slingshot',"Sharpshooter's Oath"];
const ZZ_STD_CH=['Von Lycaon','Koleda Belobog','Grace Howard','Alexandrina Sebastiane','Nekomiya Mana','Soldier 11'];
const ZZ_STD_W=['Steel Cushion','Fusion Compiler','Hellfire Gears','The Restrained','Weeping Cradle','The Brimstone'];
const ZZ_STD_MID_W=['Street Superstar','Slice of Time','Rainforest Gourmet','Starlight Engine','Steam Oven','Precious Fossilized Core','Original Transmorpher','Weeping Gemini','Bunny Band','Demara Battery Mark II','The Vault','Housekeeper','Starlight Engine Replica','Drill Rig - Red Axis','Big Cylinder','Bashful Demon','Kaboom the Cannon','Roaring Ride','Box Cutter','Peacekeeper - Specialized','Puzzle Sphere','Tremor Trigram Vessel',"Grill O'Wisp",'Catty Luck'];
const NT_ARC_STD=["Good Boy's Grand Adventure",'Reality Refuge','Camellia Society','Raging Flames','Youthful Fantasy'];
function poolOf(g,bn,rar,excl){
 let l=g.items.filter(i=>i.r===rar&&bn.types[rar].includes(i.t));
 if(g.key==='genshin'&&bn.id!=='chron'){
  if(rar==='top')l=l.filter(i=>i.t==='char'?GI_STD_CH.includes(i.n):GI_STD_W.includes(i.n));
  if(rar==='mid')l=l.filter(i=>i.t==='weapon'?GI_MID_W.includes(i.n):bn.id==='std'||!['Amber','Kaeya','Lisa'].includes(i.n));
  if(rar==='low')l=l.filter(i=>GI_LOW_W.includes(i.n));
 }else if(g.key==='zzz'){
  if(rar==='top')l=l.filter(i=>i.t==='agent'?ZZ_STD_CH.includes(i.n):ZZ_STD_W.includes(i.n));
  if(rar==='mid')l=l.filter(i=>i.t!=='engine'||ZZ_STD_MID_W.includes(i.n));
 }else if(rar==='top'&&bn.std5)l=l.filter(i=>bn.std5.includes(i.n));
 return l.filter(i=>!excl.includes(i.n));
}
function fairPoolDescription(g,bn,S){
 const asItems=a=>(a||[]).map(x=>typeof x==='string'?byNames(g,[x])[0]:x).filter(Boolean);
 const f=byNames(g,bn.feat5(S)),feat4=byNames(g,bn.feat4||[]);let top,mid,low;
 if(g.key==='nte'){
  top=bn.id==='arc'?byNames(g,NT_ARC_STD):bn.id==='std'?byNames(g,bn.std5):f;
  mid=g.items.filter(x=>x.r==='mid'&&(bn.id==='arc'?x.t==='arc':bn.id==='limited'?x.t==='arc'||(x.t==='agent'&&(bn.feat4||[]).includes(x.n)):['agent','arc'].includes(x.t)));
  low=NTE_B_ARCS;
 }else{top=poolOf(g,bn,'top',[]);mid=poolOf(g,bn,'mid',[]);low=poolOf(g,bn,'low',[])}
 const card=it=>{const src=(()=>{try{return (imgOf(g,it)||{}).card||''}catch(e){return ''}})();const col=g.rc?g.rc[it.r]:'#999';
  return '<figure class="rw-card pool-card"><div class="rw-img">'+(src?'<img src="'+esc(src)+'" alt="" loading="lazy" onerror="this.remove()">':'<svg class="ph-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M3 17l5-4 4 3 3-2 6 4"/></svg>')+'</div><figcaption><b>'+esc(nm(it))+'</b><span class="rw-badges"><i class="rw-rar" style="--rc:'+col+'">'+esc(rarLabel(g,it.r))+'</i><em>'+esc(it.t||'')+(it.el?' · '+esc(it.el):'')+'</em></span></figcaption></figure>'};
 const group=(title,arr)=>{const items=asItems(arr);return items.length?'<h3>'+title+'</h3><div class="rw-grid pool-grid">'+items.map(card).join('')+'</div>':''};
 return '<div class="pool-info"><p>Здесь показан пул этой симуляции. Ивентовые составы: примеры, а не текущая ротация. Для «Хроник» состав и правила упрощены.</p>'
  +group('UP · TOP',f)+group('UP · MID',feat4)+group('Остальной пул TOP',top)+group('MID',mid)+group('LOW',low)
  +'<p>Пулы на основе проверенных источников; новые игровые обновления могут ещё не учитываться.</p><p><a href="https://genshin-impact.fandom.com/wiki/Wanderlust_Invocation" target="_blank" rel="noopener">Genshin Wiki</a> · <a href="https://zenless-zone-zero.fandom.com/wiki/Star-Studded_Cast" target="_blank" rel="noopener">ZZZ Wiki</a> · <a href="https://neverness-to-everness.fandom.com/wiki/Strange_Encounters" target="_blank" rel="noopener">NTE Wiki</a> · <a href="https://neverness-to-everness.fandom.com/wiki/Tiger_Special/2026-04-29" target="_blank" rel="noopener">Tiger Special</a></p></div>';
}
function metaOf(rec) {
  if (rec.t === 'weapon') return rec.wp;
  if (rec.t === 'arc') return 'Arc · ' + rec.el;
  if (rec.t === 'char') return rec.el + ' · ' + (rec.wp || '');
  if (rec.t === 'agent') return rec.el + ' · ' + (rec.wp || '');
  if (rec.t === 'skin') return G.lang === 'ru' ? 'Косметика' : 'Cosmetic';
  return rec.wp || '';
}

/* =====================================================================
   1. IMAGE RESOLVER — Fandom pageimages API (CORS via origin=*)
   ===================================================================== */
const IMG_V = 'v2';
function titleOf(g, n) { return (g.titleMap && g.titleMap[n]) || n; }
const CUTOUTS={"GI:Venti":"img/cut/genshin-venti.webp","GI:Xiao":"img/cut/genshin-xiao.webp","GI:Kazuha":"img/cut/genshin-kazuha.webp","GI:Jean":"img/cut/genshin-jean.webp","GI:Wanderer":"img/cut/genshin-wanderer.webp","GI:Xianyun":"img/cut/genshin-xianyun.webp","GI:Chasca":"img/cut/genshin-chasca.webp","GI:Mizuki":"img/cut/genshin-mizuki.webp","GI:Diluc":"img/cut/genshin-diluc.webp","GI:Hu Tao":"img/cut/genshin-hu-tao.webp","GI:Yoimiya":"img/cut/genshin-yoimiya.webp","GI:Klee":"img/cut/genshin-klee.webp","GI:Dehya":"img/cut/genshin-dehya.webp","GI:Mavuika":"img/cut/genshin-mavuika.webp","GI:Lyney":"img/cut/genshin-lyney.webp","GI:Arlecchino":"img/cut/genshin-arlecchino.webp","GI:Mona":"img/cut/genshin-mona.webp","GI:Neuvillette":"img/cut/genshin-neuvillette.webp","GI:Furina":"img/cut/genshin-furina.webp","GI:Tartaglia":"img/cut/genshin-tartaglia.webp","GI:Nilou":"img/cut/genshin-nilou.webp","GI:Yelan":"img/cut/genshin-yelan.webp","GI:Ayato":"img/cut/genshin-ayato.webp","GI:Columbina":"img/cut/genshin-columbina.webp","GI:Mualani":"img/cut/genshin-mualani.webp","GI:Sigewinne":"img/cut/genshin-sigewinne.webp","GI:Raiden Shogun":"img/cut/genshin-raiden-shogun.webp","GI:Keqing":"img/cut/genshin-keqing.webp","GI:Yae Miko":"img/cut/genshin-yae-miko.webp","GI:Cyno":"img/cut/genshin-cyno.webp","GI:Clorinde":"img/cut/genshin-clorinde.webp","GI:Varesa":"img/cut/genshin-varesa.webp","GI:Flins":"img/cut/genshin-flins.webp","GI:Ganyu":"img/cut/genshin-ganyu.webp","GI:Eula":"img/cut/genshin-eula.webp","GI:Ayaka":"img/cut/genshin-ayaka.webp","GI:Qiqi":"img/cut/genshin-qiqi.webp","GI:Shenhe":"img/cut/genshin-shenhe.webp","GI:Aloy":"img/cut/genshin-aloy.webp","GI:Skirk":"img/cut/genshin-skirk.webp","GI:Citlali":"img/cut/genshin-citlali.webp","GI:Wriothesley":"img/cut/genshin-wriothesley.webp","GI:Escoffier":"img/cut/genshin-escoffier.webp","GI:Zhongli":"img/cut/genshin-zhongli.webp","GI:Albedo":"img/cut/genshin-albedo.webp","GI:Navia":"img/cut/genshin-navia.webp","GI:Xilonen":"img/cut/genshin-xilonen.webp","GI:Chiori":"img/cut/genshin-chiori.webp","GI:Nahida":"img/cut/genshin-nahida.webp","GI:Alhaitham":"img/cut/genshin-alhaitham.webp","GI:Tighnari":"img/cut/genshin-tighnari.webp","GI:Kinich":"img/cut/genshin-kinich.webp","GI:Emilie":"img/cut/genshin-emilie.webp","GI:Amber":"img/cut/genshin-amber.webp","GI:Barbara":"img/cut/genshin-barbara.webp","GI:Beidou":"img/cut/genshin-beidou.webp","GI:Bennett":"img/cut/genshin-bennett.webp","GI:Chongyun":"img/cut/genshin-chongyun.webp","GI:Diona":"img/cut/genshin-diona.webp","GI:Dori":"img/cut/genshin-dori.webp","GI:Fischl":"img/cut/genshin-fischl.webp","GI:Gorou":"img/cut/genshin-gorou.webp","GI:Heizou":"img/cut/genshin-heizou.webp","GI:Kaeya":"img/cut/genshin-kaeya.webp","GI:Kuki Shinobu":"img/cut/genshin-kuki-shinobu.webp","GI:Kujou Sara":"img/cut/genshin-kujou-sara.webp","GI:Layla":"img/cut/genshin-layla.webp","GI:Lisa":"img/cut/genshin-lisa.webp","GI:Lynette":"img/cut/genshin-lynette.webp","GI:Mika":"img/cut/genshin-mika.webp","GI:Ningguang":"img/cut/genshin-ningguang.webp","GI:Noelle":"img/cut/genshin-noelle.webp","GI:Razor":"img/cut/genshin-razor.webp","GI:Rosaria":"img/cut/genshin-rosaria.webp","GI:Sayu":"img/cut/genshin-sayu.webp","GI:Sucrose":"img/cut/genshin-sucrose.webp","GI:Thoma":"img/cut/genshin-thoma.webp","GI:Xiangling":"img/cut/genshin-xiangling.webp","GI:Xingqiu":"img/cut/genshin-xingqiu.webp","GI:Xinyan":"img/cut/genshin-xinyan.webp","GI:Yanfei":"img/cut/genshin-yanfei.webp","GI:Yun Jin":"img/cut/genshin-yun-jin.webp","GI:Collei":"img/cut/genshin-collei.webp","GI:Candace":"img/cut/genshin-candace.webp","GI:Kirara":"img/cut/genshin-kirara.webp","GI:Yaoyao":"img/cut/genshin-yaoyao.webp","GI:Faruzan":"img/cut/genshin-faruzan.webp","GI:Lan Yan":"img/cut/genshin-lan-yan.webp","GI:Charlotte":"img/cut/genshin-charlotte.webp","GI:Freminet":"img/cut/genshin-freminet.webp","GI:Chevreuse":"img/cut/genshin-chevreuse.webp","GI:Gaming":"img/cut/genshin-gaming.webp","GI:Kachina":"img/cut/genshin-kachina.webp","GI:Iansan":"img/cut/genshin-iansan.webp","GI:Sethos":"img/cut/genshin-sethos.webp","ZZ:Ellen Joe":"img/cut/zzz-ellen-joe.webp","ZZ:Von Lycaon":"img/cut/zzz-von-lycaon.webp","ZZ:Alexandrina Sebastiane":"img/cut/zzz-alexandrina-sebastiane.webp","ZZ:Koleda Belobog":"img/cut/zzz-koleda-belobog.webp","ZZ:Grace Howard":"img/cut/zzz-grace-howard.webp","ZZ:Zhu Yuan":"img/cut/zzz-zhu-yuan.webp","ZZ:Qingyi":"img/cut/zzz-qingyi.webp","ZZ:Jane Doe":"img/cut/zzz-jane-doe.webp","ZZ:Caesar King":"img/cut/zzz-caesar-king.webp","ZZ:Burnice White":"img/cut/zzz-burnice-white.webp","ZZ:Lighter":"img/cut/zzz-lighter.webp","ZZ:Hoshimi Miyabi":"img/cut/zzz-hoshimi-miyabi.webp","ZZ:Tsukishiro Yanagi":"img/cut/zzz-tsukishiro-yanagi.webp","ZZ:Asaba Harumasa":"img/cut/zzz-asaba-harumasa.webp","ZZ:Astra Yao":"img/cut/zzz-astra-yao.webp","ZZ:Evelyn Chevalier":"img/cut/zzz-evelyn-chevalier.webp","ZZ:Trigger":"img/cut/zzz-trigger.webp","ZZ:Vivian Banshee":"img/cut/zzz-vivian-banshee.webp","ZZ:Hugo Vlad":"img/cut/zzz-hugo-vlad.webp","ZZ:Yixuan":"img/cut/zzz-yixuan.webp","ZZ:Nekomiya Mana":"img/cut/zzz-nekomiya-mana.webp","ZZ:Soldier 11":"img/cut/zzz-soldier-11.webp","ZZ:Soldier 0 - Anby":"img/cut/zzz-soldier-0-anby.webp","ZZ:Ukinami Yuzuha":"img/cut/zzz-ukinami-yuzuha.webp","ZZ:Alice Thymefield":"img/cut/zzz-alice-thymefield.webp","ZZ:Seed":"img/cut/zzz-seed.webp","ZZ:Anby Demara":"img/cut/zzz-anby-demara.webp","ZZ:Nicole Demara":"img/cut/zzz-nicole-demara.webp","ZZ:Billy Kid":"img/cut/zzz-billy-kid.webp","ZZ:Corin Wickes":"img/cut/zzz-corin-wickes.webp","ZZ:Ben Bigger":"img/cut/zzz-ben-bigger.webp","ZZ:Anton Ivanov":"img/cut/zzz-anton-ivanov.webp","ZZ:Soukaku":"img/cut/zzz-soukaku.webp","ZZ:Lucy":"img/cut/zzz-lucy.webp","ZZ:Piper Wheel":"img/cut/zzz-piper-wheel.webp","ZZ:Seth Lowell":"img/cut/zzz-seth-lowell.webp","ZZ:Pulchra Fellini":"img/cut/zzz-pulchra-fellini.webp","ZZ:Pan Yinhu":"img/cut/zzz-pan-yinhu.webp","ZZ:Komano Manato":"img/cut/zzz-komano-manato.webp","NTE:Zero":"img/cut/nte-zero.webp","NTE:Nanally":"img/cut/nte-nanally.webp","NTE:Hotori":"img/cut/nte-hotori.webp","NTE:Baicang":"img/cut/nte-baicang.webp","NTE:Sakiri":"img/cut/nte-sakiri.webp","NTE:Fadia":"img/cut/nte-fadia.webp","NTE:Hathor":"img/cut/nte-hathor.webp","NTE:Chiz":"img/cut/nte-chiz.webp","NTE:Lacrimosa":"img/cut/nte-lacrimosa.webp","NTE:Chaos":"img/cut/nte-chaos.webp","NTE:Shinku":"img/cut/nte-shinku.webp","NTE:Iroi":"img/cut/nte-iroi.webp","NTE:Zankou":"img/cut/nte-zankou.webp","NTE:Linko":"img/cut/nte-linko.webp","NTE:Blackbird":"img/cut/nte-blackbird.webp","NTE:Akane Rin":"img/cut/nte-akane-rin.webp","NTE:Elyms":"img/cut/nte-elyms.webp","NTE:Exe":"img/cut/nte-exe.webp","NTE:Nitsa":"img/cut/nte-nitsa.webp","NTE:Ellie":"img/cut/nte-ellie.webp","NTE:Daffodill":"img/cut/nte-daffodill.webp","NTE:Jiuyuan":"img/cut/nte-jiuyuan.webp","NTE:Adler":"img/cut/nte-adler.webp","NTE:Aurelia":"img/cut/nte-aurelia.webp","NTE:Edgar":"img/cut/nte-edgar.webp","NTE:Haniel":"img/cut/nte-haniel.webp","NTE:Mint":"img/cut/nte-mint.webp","NTE:Skia":"img/cut/nte-skia.webp"};
function imgOf(g, rec) {
  const cut = (typeof CUTOUTS !== 'undefined' && !rec.img) ? CUTOUTS[(g.key==='genshin'?'GI:':g.key==='zzz'?'ZZ:':'NTE:') + rec.n] : '';
  if (cut) return { card: cut, hero: cut };
  if (rec.img && typeof rec.img === 'string' && rec.img.startsWith('idb:')) { const u = (typeof idbUrl === 'function') ? idbUrl(rec.img) : ''; return { card: u, hero: u }; } // этап 4б: байты в IndexedDB, ссылка резолвится из памяти
  if (rec.img && typeof rec.img === 'string' && rec.img.startsWith('dsc:')) { const u = (typeof dscUrl === 'function') ? dscUrl(rec.img) : ''; return { card: u, hero: u }; } // этап 5: файл на Discord, свежая ссылка из кэша js/13
  if (rec.img) return { card: rec.img, hero: rec.img };
  const ea=EVENT_ART[g.key+':'+rec.n]; if(ea)return {card:ea,hero:ea};
  const embedded = SITE_ASSETS[(g.key==='genshin'?'GI:':g.key==='zzz'?'ZZ:':'NTE:')+rec.n] || (g.key==='nte' && typeof FAIR72_PORTRAITS!=='undefined' ? FAIR72_PORTRAITS[rec.n] : '');
  if(embedded) return {card:embedded,hero:embedded};
  const c = g.img && g.img[rec.n];
  return c ? { card: c.t || '', hero: c.o || c.t || '' } : { card:'', hero:'' };
}
function ensureImages(g) {
  if (g._imgPromise) return g._imgPromise;
  const cacheKey = 'gacha_img_' + g.key + '_' + IMG_V;
  const cache = load(cacheKey, { map:{} });
  g.img = cache.map || {};
  const need = [...new Set(g.items.filter(i => i.t !== 'item' && i.t !== 'skin').map(i => i.n))];
  const missing = need.filter(n => !imgOf(g,{n}).card);
  if (!missing.length || (g._nextImageRetry||0)>Date.now()) return Promise.resolve();
  g._imgPromise = (async () => {
    const map = Object.assign({}, g.img); let imagesRequestWorked=false;
    for (let i = 0; i < missing.length; i += 40) {
      const chunk = missing.slice(i, i + 40);
      try {
        const titles = chunk.map(n => titleOf(g, n));
        const url = g.wiki + '?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Coriginal&pithumbsize=320&titles=' + encodeURIComponent(titles.join('|'));
        const data = await (await fetch(url)).json(); imagesRequestWorked=true;
        const q = data.query || {}, pages = q.pages || {};
        const byTitle = {};
        Object.values(pages).forEach(p => { if (p.title) byTitle[p.title] = p; });
        const norm = {}, red = {};
        (q.normalized || []).forEach(x => norm[x.from] = x.to);
        (q.redirects || []).forEach(x => red[x.from] = x.to);
        chunk.forEach(n => {
          const t0 = titleOf(g, n), t1 = norm[t0] || t0, t2 = red[t1] || t1;
          const p = byTitle[t2] || byTitle[t1];
          if (p && p.thumbnail && p.thumbnail.source) {
            const th = p.thumbnail.source;
            const big = (p.original && p.original.source) ? p.original.source : th.replace(/scale-to-width-down\/\d+/, 'scale-to-width-down/520');
            map[n] = { t: th, o: /scale-to-width-down\//.test(big) ? big : th };
          }
        });
      } catch (e) { /* offline / blocked */ }
    }
    g.img = map; if(!imagesRequestWorked)g._nextImageRetry=Date.now()+120000;
    store(cacheKey, { map, ts: Date.now() });
    g._imgPromise = null;
    onImages(g);
  })();
  return g._imgPromise;
}
function onImages(g) {
  const page = $('#page-' + g.key);
  if (!page || !page.classList.contains('active')) return;
  const gr = $('#gr-' + g.key);
  if (gr && gr.classList.contains('show') && gr.dataset.cards === '1' && g._gridRes) {
    gr.innerHTML = g._gridRes.map((r, i) => cardHTML(g, r, i)).join('');
  }
  const tab = ui(g.key).tab;
  if (tab === 'stats') renderStats(g);
  else if (tab === 'hist') renderHist(g);
  else renderPanel(g);
}

/* =====================================================================
   2. GACHA ENGINE (Genshin / ZZZ / custom star-TV banners)
   Genshin: 5★ 0.6% / 4★ 5.1% / 3★ 94.3%, soft pity pull 74 (+6%),
            hard 90 (weapon 80, soft 63, base 0.7%, 4★ 6%, featured 75%),
            4★ guaranteed within 10 pulls, 50/50 with guarantee,
            Capturing Radiance (purple sparkle = featured guaranteed),
            Fate Point on the weapon banner (2 points = desired weapon).
   ZZZ:     same skeleton with S/A/B labels; W-Engine channel hard 80.
   ===================================================================== */
function rollOne(g, bn, S) {
  const B = getB(S, bn.id);
  const n5 = B.c5 + 1, n4 = B.c4 + 1;
  const zzBegin=g.key==='zzz'&&bn.id==='std';
  if(zzBegin&&S.zzzBeginCount==null){const h=S.hist.filter(x=>x.b==='std');S.zzzBeginCount=h.length;S.zzzBeginS=h.some(x=>x.r==='top');}

  let pT;
  if (n5 >= bn.hard) pT = 1;
  else if (bn.mode5 === 'jump') pT = n5 >= bn.soft ? bn.pity5 : (bn.base5 ?? .006);
  else pT = Math.min(1, (bn.base5 ?? .006) + (n5 >= bn.soft ? (bn.step ?? .06) * (n5 - bn.soft + 1) : 0));
  if(zzBegin&&!S.zzzBeginS&&S.zzzBeginCount>=49)pT=1;
  const p4 = bn.base4 ?? .051;
  const u = Math.random();
  let rar = u < pT ? 'top' : ((n4 >= 10 || u < pT + p4) ? 'mid' : 'low');
  // Safety for custom banners: if the rolled rarity has no items, use the nearest rarity that does
  const RV = { low:0, mid:1, top:2 };
  const hasR = r => g.items.some(i => i.r === r && bn.types[r].includes(i.t));
  if (!hasR(rar)) {
    const avail = ['top', 'mid', 'low'].filter(hasR).sort((a, b) => Math.abs(RV[a] - RV[rar]) - Math.abs(RV[b] - RV[rar]) || RV[a] - RV[b]);
    if (avail.length) rar = avail[0];
  }
  const bm = g.key === 'nte' && bn.mode5 === 'jump' && B.c5 >= bn.soft;

  let item = null, feat = false, pity = 0, rad = false;
  if (rar === 'top') {
    const f5 = byNames(g, bn.feat5(S));
    if (f5.length && (bn.mode === 'always' || bn.mode === '5050')) {
      if (bn.fate && S.fpDesired) {
        // Epitome Invocation: Fate Point system
        const desired = g.items.find(i => i.n === S.fpDesired);
        if (S.fp >= 1) { item = desired || pick(f5); feat = true; B.g5 = false; S.fp = 0; }
        else if (B.g5 || Math.random() < bn.rate) {
          item = pick(f5); feat = true; B.g5 = false;
          if (desired && item.n === desired.n) S.fp = 0; else S.fp++;
        } else { item = pick(poolOf(g, bn, 'top', f5.map(x => x.n))); B.g5 = true; S.fp++; }
      } else if (bn.mode === 'always' || B.g5) {
        item = pick(f5); feat = true; B.g5 = false;
      } else if (Math.random() < bn.rate) {
        item = pick(f5); feat = true;
      } else {
        const lose = poolOf(g, bn, 'top', f5.map(x => x.n));
        if (lose.length) { item = pick(lose); B.g5 = true; }
        else { item = pick(f5); feat = true; } // all top items are featured → nothing to lose to
      }
    } else {
      const pool = poolOf(g, bn, 'top', f5.map(x => x.n));
      const available=pool.length?pool:poolOf(g,bn,'top',[]);
      if(bn.id==='std'&&(g.key==='genshin'||g.key==='zzz')){const chars=available.filter(x=>isChar(x)),equip=available.filter(x=>!isChar(x));item=pick(chars.length&&equip.length?(Math.random()<.5?chars:equip):available);}else item=pick(available);
    }
    if(zzBegin&&!S.zzzBeginS){item=pick(byNames(g,ZZ_STD_CH));S.zzzBeginS=true;}
    pity = n5; B.c5 = 0; if (!bn.aInd) B.c4 = 0;
  } else if (rar === 'mid') {
    const f4 = byNames(g, bn.feat4 || []);
    const rate4=(g.key==='zzz'&&bn.id==='engine')?.75:.5;
    if (f4.length && (B.g4 || Math.random() < rate4)) { item = pick(f4); feat = true; B.g4=false; }
    else { const mp=poolOf(g,bn,'mid',f4.map(x=>x.n));
      item=pick(mp.length?mp:(f4.length?f4:g.items.filter(i=>i.r==='mid')));B.g4=!!f4.length&&!f4.some(x=>x.n===item?.n); }

    B.c4 = 0; B.c5++;
  } else {
    const pool = poolOf(g, bn, 'low', []);
    item = pick(pool.length ? pool : g.items.filter(i => i.r === 'low'));
    B.c4++; B.c5++;
  }
  if (!item) item = pick(g.items); // last-resort fallback, never crash

  S.cons[item.n] = (S.cons[item.n] || 0) + 1;
  const cn = S.cons[item.n];
  const rec = {
    i: S.hist.length + 1, ts: Date.now(), b: bn.id, n: item.n, ru: item.ru, r: rar, t: item.t,
    el: item.el, wp: item.wp, img: item.img || '', cap: item.cap || '', f: feat, p: pity, bm, rad,
    isNew: cn === 1, dup: cn > 1, cn,
    bo: rar === 'top' && isChar(item) && cn === 3
  };
  S.hist.push(rec);
  if(zzBegin)S.zzzBeginCount++;
  return rec;
}
function dupeLabel(g, cnt) {
  if (!cnt) return t('none');
  return g.dupe.p + Math.min(6, cnt - 1) + ' ×' + cnt;
}

/* =====================================================================
   3. NTE ENGINE — Scarborough Fair board (tile-driven)
   20-tile ring + Secret Fair branch. Tiles decide the reward.
   Board Modification at 70 pulls: board turns red, S tiles multiply.
   90th roll: featured S without moving. No 50/50 on limited boards.
   ===================================================================== */
const NT_TILES = [
  {k:'start'},      // 0
  {k:'apprentice'}, // 1
  {k:'hero'},       // 2
  {k:'journey'},    // 3
  {k:'apprentice'}, // 4
  {k:'bridge'},     // 5  Rainbow Bridge
  {k:'mystery'},    // 6  Arc Light Mystery Box
  {k:'hero'},       // 7
  {k:'journey'},    // 8
  {k:'again'},      // 9  Roll Again
  {k:'slumber'},    // 10 Slumberland
  {k:'acard'},      // 11 A card
  {k:'hero'},       // 12
  {k:'journey'},    // 13
  {k:'warp'},       // 14 Warp Pieces
  {k:'slumber'},    // 15
  {k:'hero'},       // 16
  {k:'journey'},    // 17
  {k:'apprentice'}, // 18
  {k:'scard'}       // 19 S card (modified board only)
];
const NT_SECRET = [
  {k:'sjourney'}, // S character
  {k:'skin'},     // legendary skin
  {k:'dice5'},    // 5 dice
  {k:'ajourney'}, // A character
  {k:'warp'},     // Warp Pieces
  {k:'exit'}      // back to main board
];
const NT_TILE_ICON = { start:'★', apprentice:'▣', hero:'◆', journey:'◉', bridge:'✷', mystery:'?', again:'↻', slumber:'☾', acard:'A', scard:'S', warp:'◈', skin:'✧', sjourney:'S', ajourney:'A', dice5:'5', exit:'→' };
const NT_TILE_NAME = { start:'start', apprentice:'chestA', hero:'chestH', journey:'journey', bridge:'bridge', mystery:'mystery', again:'rollAgain', slumber:'slumber', acard:'acard', scard:'scard', warp:'warp', skin:'skin', sjourney:'sjourney', ajourney:'ajourney', dice5:'dice5', exit:'exit' };

function getBoard(S, id) { return S.board[id] || (S.board[id] = { pos: 0, inSecret: false, sPos: 0 }); }
function ntePools(g, bn) {
  if (bn.items) { // custom banner
    return {
      featTop: bn.items.filter(i => i.feat && i.r === 'top'),
      poolTop: bn.items.filter(i => i.r === 'top'),
      featMid: bn.items.filter(i => i.feat && i.r === 'mid'),
      poolMid: bn.items.filter(i => i.r === 'mid'),
      poolLow: bn.items.filter(i => i.r === 'low')
    };
  }
  const featTop = byNames(g, bn.feat5({ picks: [] }));
  const poolTop = bn.std5 ? byNames(g, bn.std5) : featTop;
  const featMid = byNames(g, bn.feat4 || []);
  const poolMid = g.items.filter(i => i.r === 'mid' && bn.types.mid.includes(i.t));
  const poolLow = g.items.filter(i => i.r === 'low' && bn.types.low.includes(i.t));
  return { featTop, poolTop, featMid, poolMid, poolLow };
}
function nteRec(S, bn, item, rar, feat, pity, extra) {
  if (bn.items && item.r && item.t !== 'item') rar = item.r; // custom banners: show the item's real rarity
  S.cons[item.n] = (S.cons[item.n] || 0) + 1;
  const cn = S.cons[item.n];
  const rec = Object.assign({
    i: S.hist.length + 1, ts: Date.now(), b: bn.id, n: item.n, ru: item.ru, r: rar, t: item.t,
    el: item.el, wp: item.wp, img: item.img || '', cap: item.cap || '', f: feat, p: pity, bm: false, rad: false,
    isNew: cn === 1, dup: cn > 1, cn,
    bo: rar === 'top' && isChar(item) && cn === 3
  }, extra || {});
  S.hist.push(rec);
  return rec;
}
/* One board roll. Mutates board.pos / board.sPos and pity counters.
   Returns { rec, steps, tile, pos, auto, free, secret } */
function rollNTE(g, bn, S, board) {
  const B = getB(S, bn.id);
  const P = ntePools(g, bn);
  const modified = B.c5 >= bn.soft;
  const aGuar = (B.c4 + 1 >= 10);
  const arc = !!bn.arcMode;
  // Fallback chains so a banner with missing rarities never crashes
  const firstNE = (...ls) => ls.find(l => l && l.length) || (bn.items || g.items);
  const featTop = firstNE(P.featTop, P.poolTop, P.poolMid, P.poolLow);
  const midPick = () => {
    if (P.featMid.length && Math.random() < .5) return { item: pick(P.featMid), feat: true };
    return { item: pick(firstNE(P.poolMid, P.poolLow, P.poolTop)), feat: false };
  };
  const topPick = () => {
    if (bn.mode === 'always' || !P.featTop.length) return { item: pick(featTop), feat: true };
    if (B.g5 || Math.random() < (bn.rate ?? .5)) { B.g5 = false; return { item: pick(featTop), feat: true }; }
    const lose = P.poolTop.filter(i => !P.featTop.includes(i));
    if (!lose.length) return { item: pick(featTop), feat: true };
    B.g5 = true; return { item: pick(lose), feat: false };
  };
  const lowPick = () => ({ item: pick(firstNE(P.poolLow, P.poolMid, P.poolTop)), feat: false });

  // Hard pity: 90th roll — no movement, featured S
  if (B.c5 + 1 >= bn.hard) {
    const tp = topPick();
    B.c5 = 0;
    const rec = nteRec(S, bn, tp.item, 'top', tp.feat, bn.hard, { bm: modified });
    return { rec, steps: 0, tile: 'hard', pos: board.pos, auto: true, free: false, secret: board.inSecret };
  }

  const steps = 1 + Math.floor(Math.random() * 6);
  let tile, item, rar, feat = false, free = false, pity = 0;

  if (board.inSecret) {
    board.sPos = (board.sPos + steps) % NT_SECRET.length;
    tile = NT_SECRET[board.sPos].k;
    if (tile === 'sjourney') { const tp = topPick(); item = tp.item; rar = 'top'; feat = tp.feat; pity = B.c5 + 1; B.c5 = 0; }
    else if (tile === 'ajourney') { const mp = midPick(); item = mp.item; rar = 'mid'; feat = mp.feat; B.c4 = 0; B.c5++; }
    else if (tile === 'skin') {
      if(bn.items){const skins=bn.items.filter(x=>x.t==='skin');item=pick(skins.length?skins:firstNE(P.poolLow,P.poolMid,P.poolTop));rar=item.r||'low';feat=!!item.feat;B.c4++;B.c5++;}
      else if (S.cons[NT_SKIN.n]) { S.warp = (S.warp || 0) + 30; item = { n:'Warp Pieces', ru:'Warp Pieces', r:'low', t:'item', el:'Material', wp:'Scarborough Fair' }; rar = 'low'; B.c4++; B.c5++; }
      else { item = NT_SKIN; rar = 'top'; feat = true; pity = B.c5 + 1; B.c5 = 0; }
    }
    else if (tile === 'warp') { S.warp = (S.warp || 0) + 20; item = bn.items ? lowPick().item : { n:'Warp Pieces', ru:'Warp Pieces', r:'low', t:'item', el:'Material', wp:'Scarborough Fair' }; rar = 'low'; B.c4++; B.c5++; }
    else if (tile === 'dice5') { const lp = lowPick(); item = lp.item; rar = 'low'; free = true; B.c4++; B.c5++; }
    else if (tile === 'exit') { const lp = lowPick(); item = lp.item; rar = 'low'; B.c4++; B.c5++; }
    const rec = nteRec(S, bn, item, rar, feat, pity, { bm: modified });
    return { rec, steps, tile, pos: board.sPos, auto: false, free, secret: true };
  }

  board.pos = (board.pos + steps) % NT_TILES.length;
  tile = NT_TILES[board.pos].k;
  if (tile === 'scard' && !modified) tile = 'apprentice';
  if (modified) {
    if (tile === 'apprentice') tile = 'hero';
    else if (tile === 'hero') tile = 'journeyS';
    else if (tile === 'journey' && board.pos !== 17) tile = 'journeyS';
  }

  switch (tile) {
    case 'journeyS': case 'scard': {
      const tp = topPick(); item = tp.item; rar = 'top'; feat = tp.feat; pity = B.c5 + 1; B.c5 = 0; break;
    }
    case 'journey': {
      if (arc) { const mp = midPick(); item = mp.item; rar = 'mid'; feat = mp.feat; }
      else { const mp = midPick(); item = mp.item; rar = 'mid'; feat = mp.feat; }
      B.c4 = 0; B.c5++; break;
    }
    case 'hero': {
      if (Math.random() < (arc ? .15 : .03)) { const tp = topPick(); item = tp.item; rar = 'top'; feat = tp.feat; pity = B.c5 + 1; B.c5 = 0; }
      else { const lp = lowPick(); item = lp.item; rar = arc ? 'mid' : 'low'; if (!arc) { S.warp = (S.warp || 0) + 2; } B.c4++; B.c5++; }
      break;
    }
    case 'apprentice': {
      if (!arc && Math.random() < .002) { const tp = topPick(); item = tp.item; rar = 'top'; feat = tp.feat; pity = B.c5 + 1; B.c5 = 0; }
      else { const lp = lowPick(); item = lp.item; rar = arc ? 'mid' : 'low'; B.c4++; B.c5++; }
      break;
    }
    case 'mystery': case 'acard': {
      const mp = midPick(); item = mp.item; rar = 'mid'; feat = mp.feat; B.c4 = 0; B.c5++; break;
    }
    case 'warp': {
      S.warp = (S.warp || 0) + 10; item = bn.items ? lowPick().item : { n:'Warp Pieces', ru:'Warp Pieces', r:'low', t:'item', el:'Material', wp:'Scarborough Fair' };
      rar = 'low'; B.c4++; B.c5++; break;
    }
    case 'again': {
      const lp = lowPick(); item = lp.item; rar = arc ? 'mid' : 'low'; free = true; B.c4++; B.c5++; break;
    }
    case 'slumber': case 'bridge': case 'start': {
      const lp = lowPick(); item = lp.item; rar = arc ? 'mid' : 'low'; B.c4++; B.c5++; break;
    }
  }
  // A-rank guarantee: 10th roll since last A upgrades a B drop to A
  if (aGuar && rar === 'low' && tile !== 'bridge' && tile !== 'slumber' && tile !== 'again' && tile !== 'warp') {
    const mp = midPick(); item = mp.item; rar = 'mid'; feat = mp.feat; B.c4 = 0;
  }
  if (arc) B.c4 = 0; // Arc Research Program: every pull is A-class or higher
  const rec = nteRec(S, bn, item, rar, feat, pity, { bm: modified });
  return { rec, steps, tile, pos: board.pos, auto: false, free, secret: false };
}

/* NTE revision: probability model based on published rates, not the original game's board algorithm. */
const NTE_B_ARCS = ['First Step to Success','\"Real Music\"','Be Happy','Dangerous Game','Us.'].map(n=>({n,ru:n,r:'low',t:'arc',el:'Arc',wp:'B'}));
function nteInit(S) {
  if (!S.nteV2) S.nteV2 = { discounts: 0, dice: {limited:0,std:0}, lost:0, guardian:{}, milestones:{}, arcFeatured:0, rolls:S.hist.length, spent:S.hist.length*160 };
  const v=S.nteV2;
  v.dice ||= {limited:0,std:0}; v.guardian ||= {}; v.milestones ||= {};
  v.triKeys = Math.max(0,Math.floor(Number(v.triKeys)||0)); v.discounts = Number(v.discounts)||0; v.lost = Number(v.lost)||0; v.arcFeatured=Number(v.arcFeatured)||0;
  return v;
}
function nteItem(name) {return {n:name,ru:name,r:'low',t:'item',el:'Material',wp:'Scarborough Fair'};}
function nteAdd(S,bn,item,rar,featured,pity,extra={}) {
  const rec=nteRec(S,bn,item,rar,featured,pity,extra), v=nteInit(S);
  rec.bo=false;
  if (item.t==='agent' && rec.cn>1) S.warp=(S.warp||0)+(rar==='top'?(rec.cn<=7?40:80):(rec.cn<=7?6:12));
  if (item.t==='arc') {if(rar==='top') S.warp=(S.warp||0)+40; else if(rar==='mid') S.warp=(S.warp||0)+4; else v.lost+=20;}
  return rec;
}
function nteTop(g,bn){
  const names=bn.id==='std'?bn.std5:bn.feat5({picks:[]});
  const list=byNames(g,names); if(!list.length) throw Error('Missing NTE S-class pool'); return pick(list);
}
function nteMid(g,bn,type){
  const list=g.items.filter(x=>x.r==='mid' && x.t===type);
  if(type==='agent' && bn.id==='limited') {const featured=byNames(g,bn.feat4||[]); if(featured.length)return pick(featured);}
  return pick(list);
}
function nteBoardRoll(g,bn,S) {
  const v=nteInit(S), B=getB(S,bn.id), board=getBoard(S,bn.id);
  // A previous chase uses these very same paid or free rolls, not separate extra moves.
  const oldChase=v.guardian[bn.id];
  const modified=B.c5>=70, hard=B.c5>=89;
  const steps=hard?0:1+Math.floor(Math.random()*6);
  if(!hard) board.pos=(board.pos+steps)%NT_PATH.length;
  board.inSecret=false;
  if(oldChase && !hard) {
    oldChase.distance-=steps; oldChase.left--;
    if(oldChase.distance<=0) { S.warp=(S.warp||0)+30; delete v.guardian[bn.id]; }
    else { oldChase.distance+=2; if(oldChase.left<=0) delete v.guardian[bn.id]; }
  }
  let item,rar='low',tile='apprentice',feat=false,pity=0;
  const r=Math.random(), p=modified?.1959:.0099;
  if(hard || r<p) {
    item=nteTop(g,bn);rar='top';tile='journeyS';feat=bn.id==='limited';pity=B.c5+1;B.c5=0;
  } else {
    B.c5++;
    // Base published marginal probabilities; modified-board non-S distribution is an approximation.
    const u=(r-p)/(1-p);
    if(u<.1167/(1-.0099)){ item=nteMid(g,bn,'agent');rar='mid';tile='journey'; feat=(bn.feat4||[]).includes(item.n); }
    else if(u<(.1167+.1131)/(1-.0099)){item=nteMid(g,bn,'arc');rar='mid';tile='mystery';}
    else { const x=Math.random();
      if(x<.005){tile='dice5';v.dice[bn.id]=(v.dice[bn.id]||0)+5;item=nteItem('Dice +5');}
      else if(x<.025){tile='again';v.dice[bn.id]=(v.dice[bn.id]||0)+1;item=nteItem('Dice +1');}
      else if(x<.045){tile='warp';S.warp=(S.warp||0)+10;item=nteItem('Warp Pieces +10');}
      else if(x<.12){tile='warp';v.lost+=20;item=nteItem('Lost Pieces +20');}
      else if(x<.155 && !v.guardian[bn.id]){tile='slumber';v.guardian[bn.id]={distance:9,left:3};item=nteItem('Slumberland');}
      else {tile=x<.36?'hero':'apprentice';item=pick(NTE_B_ARCS);if(tile==='hero') S.warp=(S.warp||0)+2;}
    }
  }
  B.c4=((B.c4||0)+1)%10;
  const result=[nteAdd(S,bn,item,rar,feat,pity,{bm:modified,tile})];
  if(B.c4===0){let bonus=nteMid(g,bn,Math.random()<.2?'agent':'arc'); result.push(nteAdd(S,bn,bonus,'mid',(bn.feat4||[]).includes(bonus.n),0,{bonus:true}));}
  if(bn.id==='std') S.sel50=(S.sel50||0)+1;
  if(bn.id==='limited') {
    const m=v.milestones[bn.id] ||= {rolls:0,claimed:{}};m.rolls++;
    [[50,'Glider livery'],[120,'Vehicle livery'],[200,'Character outfit']].forEach(([threshold,name])=>{
      if(m.rolls>=threshold && !m.claimed[threshold]){m.claimed[threshold]=true;const skin={n:name,ru:name,r:'top',t:'skin',el:'Cosmetic',wp:'Scarborough Fair'};result.push(nteAdd(S,bn,skin,'top',true,0,{milestone:true}));}
    });
  }
  return {result,roll:{rec:result[0],steps,tile,pos:board.pos,auto:hard,secret:false},modified};
}
function nteArcMulti(g,bn,S){
 const B=getB(S,bn.id),v=nteInit(S),results=[];
 const needS=(B.c5||0)>=50,needFeatured=(v.arcFeatured||0)>=70;
 let gotS=false,gotA=false,gotFeatured=false;
 const featured=byNames(g,bn.feat5(S));
 const other=byNames(g,NT_ARC_STD);
 for(let i=0;i<10;i++){
  let top=Math.random()<.03,mid=false;
  if(i===9&&((needS&&!gotS)||(needFeatured&&!gotFeatured)))top=true;
  if(!top){mid=Math.random()<(.07/.97);if(i===9&&!gotA&&!gotS)mid=true;}
  let item,feat=false,pity=0;
  if(top){feat=(i===9&&needFeatured&&!gotFeatured)||Math.random()<.25;item=pick(feat?featured:other);pity=(B.c5||0)+10;gotS=true;if(feat)gotFeatured=true;}
  else item=mid?nteMid(g,bn,'arc'):pick(NTE_B_ARCS);
  if(mid)gotA=true;
  results.push(nteAdd(S,bn,item,top?'top':mid?'mid':'low',feat,pity));
 }
 B.c5=gotS?0:(B.c5||0)+10;B.c4=0;v.arcFeatured=gotFeatured?0:(v.arcFeatured||0)+10;
 return results;
}
async function doNTEv2(g,n,bn,S) {
  if(g._nteBusy)return;
  if(bn.only10 && n!==10){toast(t('only10msg'));return;}
  const v=nteInit(S), discount=bn.id==='std' && n===10 && v.discounts<5;
  const units=discount?8:n, dice=bn.id==='arc'?0:Math.min(units,v.dice[bn.id]||0), cost=(units-dice)*160;
  if(S.bal<cost){toast(t('notEnough'));return;}
  g._nteBusy=true;S.bal-=cost; v.rolls=(v.rolls||0)+n; v.spent=(v.spent||0)+cost;
  if(bn.id!=='arc')v.dice[bn.id]-=dice;
  if(discount)v.discounts++;
  const events=[],results=[];
  if(bn.id==='arc')results.push(...nteArcMulti(g,bn,S));
  else for(let i=0;i<n;i++){const ev=nteBoardRoll(g,bn,S);events.push(ev);results.push(...ev.result);}
  saveS('nte');refreshGame(g);
  try{
    if(bn.id!=='arc'&&G.cine!==false&&typeof playCinematicPull==='function'&&!effectsDisabled()&&!(ui('nte').quick||G.fastResult)){
      const _cineOk=await playCinematicPull(g,results);
      if(_cineOk){g._nteBusy=false;return;}
    }
  }catch(e){}
  try {
    const ov=$('#ov-nte'),stage=$('#st-nte'),grid=$('#gr-nte'),ok=$('#ok-nte');
    ovPortal(ov);ov.classList.add('show');ov.dataset.skip=(ui('nte').quick||G.fastResult)?'1':'0';
    ov.classList.add('nte-cine');try{window.NteBoardFX&&NteBoardFX.cineOn(ov);}catch(e){}
    grid.className='ov-grid nte-grid';grid.classList.remove('show');grid.dataset.cards='0';g._gridRes=null;ok.hidden=true;
    const hint=ov.querySelector('.ov-hint');if(hint)hint.style.display='none';
    if(bn.id!=='arc'){
      const actual=getBoard(S,bn.id);
      for(let i=0;i<events.length && ov.dataset.skip!=='1';i++){
        const ev=events[i],view={pos:(ev.roll.pos-ev.roll.steps+NT_PATH.length)%NT_PATH.length,inSecret:false};
        renderBoard(stage,view,ev.modified);
        if(!ev.roll.auto){const cell=stage.querySelector('.btile[data-t="'+ev.roll.pos+'"]');if(cell){cell.querySelector('.ti').textContent=NT_TILE_ICON[ev.roll.tile]||'S';}}
        await animateRoll(stage,view,ev.roll,ev.modified,i+1,events.length);
        if(isChar(ev.roll.rec) && ev.roll.rec.r==='top' && ov.dataset.skip!=='1')await nteCharDrop(g,ev.roll.rec,ov,stage);
      }
    }
    try{window.NteBoardFX&&NteBoardFX.cineOff(ov);}catch(e){}
    stage.innerHTML='';await showGrid(g,results,grid);ok.hidden=false;
  } finally {g._nteBusy=false;}
}


/* Scarborough Fair: 54-space main path plus two nine-space branches.
   The arrangement is reconstructed from the published board map. The exact bridge
   rules, tile contents, and transition probabilities are approximations. */
const FAIR72_PORTRAITS = {"Adler":"img/2f9cfbbff1.webp","Aurelia":"img/ef935d33a3.webp","Baicang":"img/6b92823839.webp","Daffodill":"img/c959e24934.webp","Edgar":"img/cf9feb802e.webp","Fadia":"img/36eebf3dd1.webp","Haniel":"img/fcaff51594.webp","Hathor":"img/a212c18692.webp","Jiuyuan":"img/7dc2275445.webp","Mint":"img/5031e89c48.webp","Nanally":"img/093e23b451.webp","Sakiri":"img/b6e32e6d4a.webp","Skia":"img/e012152a88.webp"};
const FAIR72_MAIN = [
 [0,0,'lost'],[1,0,'chest'],[2,0,'chest'],[3,0,'hero'],[4,0,'dice'],[5,0,'chest'],[6,0,'arc'],[7,0,'lost'],
 [7,1,'chest'],[7,2,'hero'],[7,3,'charA'],[8,3,'chest'],[9,3,'lost'],[10,3,'chest'],
 [10,2,'chest'],[10,1,'hero'],[10,0,'chest'],[11,0,'chest'],[12,0,'lost'],[13,0,'charA'],
 [13,1,'chest'],[13,2,'hero'],[13,3,'chest'],[14,3,'chest'],[15,3,'lost'],
 [15,4,'chest'],[15,5,'charA'],[15,6,'hero'],[15,7,'chest'],[15,8,'chest'],[15,9,'lost'],
 [14,9,'arc'],[13,9,'chest'],[12,9,'hero'],[11,9,'chest'],[10,9,'chest'],[10,8,'lost'],
 [9,8,'chest'],[8,8,'charA'],[7,8,'hero'],[6,8,'chest'],[5,8,'chest'],[4,8,'lost'],
 [4,7,'chest'],[3,7,'chest'],[2,7,'hero'],[1,7,'charA'],[0,7,'chest'],[0,6,'lost'],
 [0,5,'chest'],[0,4,'lost'],[0,3,'hero'],[0,2,'chest'],[0,1,'charA']
];
// Entry is activated by landing on a marked neighbouring main tile; next
// die walks the branch first. Crossings/exits are deliberately configurable.
const FAIR72_LEFT = [[-2,2,'hero'],[-3,2,'glider'],[-4,2,'dice5'],[-4,1,'hero'],[-4,0,'hero'],[-4,-1,'hero'],[-3,-1,'hero'],[-2,-1,'hero'],[-2,0,'hero']];
const FAIR72_RIGHT = [[17,4,'charS'],[18,4,'vehicle'],[19,4,'hero'],[20,4,'chest'],[20,5,'hero'],[20,6,'chest'],[19,6,'hero'],[18,6,'chest'],[17,6,'hero']];
const FAIR72 = {main:FAIR72_MAIN,left:FAIR72_LEFT,right:FAIR72_RIGHT};
const FAIR72_ENTRY = {left:52,right:25}, FAIR72_EXIT={left:0,right:27};
const FAIR72_META={chest:['▣','Сундук ученика','Apprentice chest'],hero:['◆','Сундук героя','Hero chest'],charA:['A','Персонаж A','Character A'],charS:['S','Персонаж S','Character S'],arc:['?','Ящик A-Arc','A-Arc crate'],dice:['⚄','1 кубик','1 die'],dice5:['⚄','5 кубиков','5 dice'],lost:['◈','Lost Pieces','Lost Pieces'],glider:['✧','Планер','Glider'],vehicle:['✧','Транспорт','Vehicle']};
function fairNode(root,sel){return root.querySelector(sel);}
function fair72State(S,bn){
 const v=nteInit(S);v.boards72 ||= {};
 if(!v.boards72[bn.id]) {const old=getBoard(S,bn.id);v.boards72[bn.id]={route:'main',index:(Number(old.pos)||0)%FAIR72_MAIN.length,pending:null};}
 let b=v.boards72[bn.id];if(!FAIR72[b.route]||!Number.isInteger(b.index)||b.index<0||b.index>=FAIR72[b.route].length){b.route='main';b.index=0;b.pending=null;}
 return b;
}
function fair72Step(view){
 if(view.route==='main'&&view.pending){view.route=view.pending;view.pending=null;view.index=0;return;}
 if(view.route!=='main'&&view.index===FAIR72[view.route].length-1){view.index=FAIR72_EXIT[view.route];view.route='main';view.pending=null;return;}
 view.index=(view.index+1)%FAIR72[view.route].length;
}
function fair72Type(route,index,mod,banner){let k=FAIR72[route][index][2];/* Standard board: exact replacement tiles unconfirmed; resources/chests are approximations. */if(banner==='std'&&k==='glider')k='hero';if(banner==='std'&&k==='vehicle')k='lost';if(mod&&k==='chest')return 'hero';if(mod&&k==='hero')return 'charS';return k;}
function fair72Character(g,bn,index){const names=bn.id==='limited'?(bn.feat4||[]):g.items.filter(i=>i.r==='mid'&&i.t==='agent').map(i=>i.n);const a=byNames(g,names);return a[index%a.length]||nteMid(g,bn,'agent');}
function fair72Resolve(g,bn,S,steps){
 const _ru=G.lang==='ru';
 const v=nteInit(S),B=getB(S,bn.id),board=fair72State(S,bn),start={...board},mod=B.c5>=70,hard=B.c5>=89,frames=[];
 if(!hard)for(let i=0;i<steps;i++){fair72Step(board);frames.push({...board});}
 const route=board.route,index=board.index,type=hard?'charS':fair72Type(route,index,mod,bn.id),before=B.c5;let item,rar='low',feat=false,note='';
 const chase=v.guardian[bn.id];if(chase&&!hard){chase.distance-=steps;chase.left--;if(chase.distance<=0){S.warp=(S.warp||0)+30;note=_ru?'Страж пойман: +30 Warp Pieces':'Guardian caught: +30 Warp Pieces';delete v.guardian[bn.id];}else{chase.distance+=2;if(chase.left<=0){note=_ru?'Страж скрылся':'The Guardian slipped away';delete v.guardian[bn.id];}}}
 if(type==='charS'){item=nteTop(g,bn);rar='top';feat=bn.id==='limited';}
 else if(type==='charA'){item=fair72Character(g,bn,index);rar='mid';feat=(bn.feat4||[]).includes(item.n);}
 else if(type==='chest'||type==='hero'){
  if(type==='hero')S.warp=(S.warp||0)+2;
  if(Math.random()<(type==='hero'?.03:.002)){item=nteTop(g,bn);rar='top';feat=bn.id==='limited';}else item=pick(NTE_B_ARCS);
 }else if(type==='arc'){item=nteMid(g,bn,'arc');rar='mid';}
 else if(type==='dice'||type==='dice5'){const n=type==='dice'?1:5;v.dice[bn.id]=(v.dice[bn.id]||0)+n;item=nteItem((_ru?'Кубик ×':'Dice ×')+n);}
 else if(type==='lost'){const n=30;v.lost+=n;item=nteItem('Lost Pieces ×'+n);}
 else if(type==='glider'||type==='vehicle'){
  const names={glider:['Glider livery','Расцветка планера'],vehicle:['Vehicle livery','Расцветка транспорта']},chosen=names[type];
  if(S.cons[chosen[0]]){S.warp=(S.warp||0)+30;item=nteItem(_ru?'Повторная косметика: Warp Pieces ×30':'Duplicate cosmetic: Warp Pieces ×30');}
  else {item={n:chosen[0],ru:chosen[1],r:'top',t:'skin',el:'Cosmetic',wp:'Scarborough Fair'};rar='top';}
 }else item=nteItem(_ru?'Награда':'Reward');
 if(rar==='top'&&isChar(item))B.c5=0;else B.c5++;
 B.c4=((B.c4||0)+1)%10;
 let results=[nteAdd(S,bn,item,rar,feat,rar==='top'&&isChar(item)?before+1:0,{tile:type,bm:mod})];
 if(B.c4===0){const bonus=nteMid(g,bn,Math.random()<.2?'agent':'arc');results.push(nteAdd(S,bn,bonus,'mid',(bn.feat4||[]).includes(bonus.n),0,{bonus:true}));}
 if(bn.id==='std')S.sel50=(S.sel50||0)+1;
 if(bn.id==='limited'){
  const m=v.milestones[bn.id] ||= {rolls:0,claimed:{}};m.rolls++;
  [[50,'Glider livery','Расцветка планера'],[120,'Vehicle livery','Расцветка транспорта'],[200,'Character outfit','Наряд персонажа']].forEach(([th,n,ru])=>{
   if(m.rolls>=th&&!m.claimed[th]){m.claimed[th]=true;if(!S.cons[n])results.push(nteAdd(S,bn,{n,ru,r:'top',t:'skin',el:'Cosmetic',wp:'Scarborough Fair'},'top',true,0,{milestone:true}));}
  });
 }
 // A guardian may be encountered at these two marked points (approximated).
 if(!hard && route==='main' && (index===4||index===31) && !v.guardian[bn.id]){v.guardian[bn.id]={distance:9,left:3};note+=(note?' · ':'')+(_ru?'Страж впереди: догоните за 3 броска':'Guardian ahead: catch it in 3 rolls');}
 if(!hard&&route==='main'){
  if(index===FAIR72_ENTRY.left){board.pending='left';note+=(note?' · ':'')+(_ru?'Открыт левый Радужный мост':'Left Rainbow Bridge opened');}
  if(index===FAIR72_ENTRY.right){board.pending='right';note+=(note?' · ':'')+(_ru?'Открыт правый Радужный мост':'Right Rainbow Bridge opened');}
 }
 return {start,end:{...board},frames,steps:hard?0:steps,hard,type,results,note};
}
function fairShow(g,bn,S){
 const _ru=G.lang==='ru';
 const v=nteInit(S);if(v.fair72Pending&&v.fair72Pending.banner!==bn.id){bn=bannerOf(g,v.fair72Pending.banner);ui('nte').b=bn.id;saveG();}
 const host=$('#page-nte');let root=document.getElementById('fair-screen');document.querySelectorAll('#fair-screen').forEach((x,i)=>{if(i>0)x.remove();});if(root&&!host.contains(root)&&root.parentElement!==document.body)root=null;
 if(!root){root=document.createElement('section');root.id='fair-screen';root.className='fair-screen';root.innerHTML=`
  <div class="f72-shell"><header class="f72-header"><div><div class="f72-overline">NEVERNESS TO EVERNESS / SIMULATOR</div><h2>SCARBOROUGH <em>FAIR</em></h2><div id="f72-banner" class="f72-sub"></div></div><button class="f72-close" data-fair="close">${_ru?'← К баннерам':'← To banners'}</button></header>
  <div id="f72-stats" class="f72-stats"></div>
  <div id="fair-chase" class="fair-chase" role="status" hidden></div><div class="f72-viewcontrols"><button type="button" class="fair-perspective-toggle" data-diorama="perspective" aria-pressed="true">${_ru?'Перспектива':'Perspective'}</button><button type="button" data-view="out">−</button><button type="button" data-view="fit">${G.lang==='ru'?'Всё поле':'Fit'}</button><button type="button" data-view="in">+</button><button type="button" data-view="token">${G.lang==='ru'?'К фишке':'Find token'}</button></div><div class="f72-viewport"><div class="f72-stage"><div class="f72-label f72-label-left">${_ru?'✦ SECRET FAIR / КУБИКИ':'✦ SECRET FAIR / DICE'}</div><div class="f72-label f72-label-right">${_ru?'SECRET FAIR / ПЕРСОНАЖ ✦':'SECRET FAIR / CHARACTER ✦'}</div><div id="f72-board" class="f72-board"></div><div class="fair-nanally" hidden></div><div class="f72-center"><div class="f72-center-glyph">✦</div><span>THE SCARBOROUGH</span><strong>FAIR</strong><div id="f72-die" class="f72-die">⚄</div><small id="f72-count">${_ru?'Ждём броска':'Waiting for a roll'}</small></div></div></div>
  <div id="f72-message" class="f72-message"><span>✦</span><div><small>${_ru?'ПОСЛЕДНЯЯ НАГРАДА':'LAST REWARD'}</small><strong id="f72-reward">${_ru?'Бросьте кубик, чтобы начать':'Roll the die to start'}</strong><div id="f72-note">${_ru?'Позиция сохраняется · нажмите на клетку, чтобы узнать её награду':'Position is saved · tap a tile to see its reward'}</div></div></div>
  <div class="f72-toolbar"><div class="f72-speed"><label>${_ru?'СКОРОСТЬ':'SPEED'} <select data-fair-speed><option value="0.5">0,5× · ${_ru?'медленно':'slow'}</option><option value="0.75">0,75×</option><option value="1">1× · ${_ru?'обычно':'normal'}</option><option value="1.5">1,5×</option><option value="2">2×</option><option value="4">4× · ${_ru?'быстро':'fast'}</option></select></label><button data-fair="skip" hidden>${_ru?'Пропустить движение':'Skip movement'}</button></div><div class="f72-actions"><button data-fair="last-results" disabled>${_ru?'Последний итог':'Last result'}</button><button data-fair="legend">? ${_ru?'Клетки':'Cells'}</button><button data-fair="roll1">⚄ ${_ru?'Бросить 1':'Roll 1'} <small>160</small></button><button class="f72-primary" data-fair="roll10">⚄ ${_ru?'Бросить 10':'Roll 10'} <small>1 600</small></button></div></div>
  <div id="f72-legend" class="f72-box" hidden><b>${_ru?'КЛЕТКИ ЯРМАРКИ':'FAIR TILES'}</b><p>${_ru?'▣ Сундук ученика: B-Arc / S (0,2%). ◆ Сундук героя: B-Arc / S (3%) и 2 Warp. A / S: персонаж. ? Ящик: A-Arc. ⚄ Кубики. ◈ Lost Pieces. ✧ Косметика. ✦: вход в ответвление, если остановиться на отмеченной клетке.':'▣ Apprentice chest: B-Arc / S (0.2%). ◆ Hero chest: B-Arc / S (3%) and 2 Warp. A / S: character. ? Crate: A-Arc. ⚄ Dice. ◈ Lost Pieces. ✧ Cosmetic. ✦: branch entry when you land on the marked tile.'}</p></div>
  <div id="f72-results" class="f72-box" hidden></div></div>
  <div id="f72-character" class="f72-character" hidden><div class="f72-character-card"><div class="f72-rays"></div><div id="f72-char-art" class="f72-char-art"></div><div class="f72-char-text"><small>${_ru?'ПОЛУЧЕН ПЕРСОНАЖ':'CHARACTER OBTAINED'}</small><div id="f72-char-rank" class="f72-char-rank"></div><h2 id="f72-char-name"></h2><p id="f72-char-desc"></p><button class="f72-char-continue" data-fair="continue">${_ru?'Продолжить':'Continue'} <span>→</span></button></div></div></div>`;
 host.appendChild(root);root.addEventListener('click',fairClick);root.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-fair=tile]')){e.preventDefault();e.target.click();}});root.addEventListener('click',fairViewClick);root.addEventListener('change',e=>{if(e.target.matches('[data-fair-speed]')){G.fairSpeed=Number(e.target.value);saveG();}});}
 if(root.parentElement!==document.body)document.body.appendChild(root); /* этап 4б-фикс: fixed-экран поверх viewport, не страницы */
 root.hidden=false;root.dataset.banner=bn.id;root.dataset.skip='0';root._fairGuardView=undefined;root._fairGuardResult='';fairDioramaSetup(root);fairPeek(root,v.rolls||0);fairViewApply(root);fairNode(root,'[data-fair-speed]').value=String(G.fairSpeed||1);fairNode(root,'#f72-results').hidden=true;
 try{window.Fair72FX&&Fair72FX.open(root);}catch(e){}
 fair72Draw(root,bn,S,fair72State(S,bn));fairNode(root,'[data-fair="last-results"]').disabled=!v.fair72Last||!!v.fair72Pending;
 if(v.fair72Pending){fairNode(root,'#f72-note').textContent=_ru?'Восстанавливаем незавершённые броски':'Restoring unfinished rolls';fair72Run(root);}
}
function fair72Draw(root,bn,S,view){
 const _ru=G.lang==='ru';
 const B=getB(S,bn.id),v=nteInit(S),mod=B.c5>=70;
 fairNode(root,'#f72-banner').textContent=bn.id==='std'?(_ru?'СТАНДАРТНАЯ ДОСКА · ПРИБЛИЖЕНИЕ':'STANDARD BOARD · APPROXIMATE'):(_ru?'ЛИМИТИРОВАННАЯ ДОСКА / ':'LIMITED BOARD / ')+(EVENT_CATALOG.nte.find(x=>x.n===eventRoot('nte')._eventSelected)?.banner||eventRoot('nte')._eventSelected);
 const guard=root._fairGuardView===undefined?v.guardian[bn.id]:root._fairGuardView;
 const available=v.dice[bn.id]||0,firstTen=bn.id==='std'&&v.discounts<5?8:10;
 fairNode(root,'[data-fair="roll1"] small').textContent=fmt(Math.max(0,1-available)*160)+(_ru?' аннул.':' annul.');
 fairNode(root,'[data-fair="roll10"] small').textContent=fmt(Math.max(0,firstTen-available)*160)+(_ru?' аннул.':' annul.')+(firstTen===8?(_ru?' · скидка':' · discount'):'');
 fairNode(root,'#f72-stats').innerHTML=`<div><small>${_ru?'S-ПЕРСОНАЖ':'S CHARACTER'}</small><b>${B.c5}<i>/ 90</i></b></div><div><small>${_ru?'БОНУС A':'A BONUS'}</small><b>${B.c4}<i>/ 10</i></b></div><div><small>${_ru?'КУБИКИ':'DICE'}</small><b>${fmt(v.dice[bn.id]||0)}</b></div><div><small>${_ru?'АННУЛИТ':'ANNULITH'}</small><b>${fmt(S.bal)}</b></div><div><small>WARP / LOST</small><b>${fmt(S.warp||0)} <i>/ ${fmt(v.lost||0)}</i></b></div>${guard?`<div><small>${_ru?'СТРАЖ · ХОДОВ':'GUARDIAN · MOVES'}</small><b>${guard.left}</b></div>`:''}${mod?'<div class="f72-mod"><small>BOARD</small><b>MODIFIED</b></div>':''}`;
 const boardEl=fairNode(root,'#f72-board'),layout=bn.id+':'+(mod?'modified':'base')+(bn.id==='limited'?':'+(eventRoot('nte')._eventSelected||''):'');
 if(boardEl.dataset.layout===layout&&boardEl.children.length===74){
   const old=boardEl.querySelector('.f72-tile.is-current'),current=boardEl.querySelector(`.f72-tile[data-route="${view.route}"][data-index="${view.index}"]`);
   if(old!==current){if(old){old.classList.remove('is-current');old.querySelector('.f72-token')?.remove();}if(current){current.classList.add('is-current');const token=document.createElement('b');token.className='f72-token';token.setAttribute('aria-label',_ru?'Фишка':'Token');token.textContent='♟';current.appendChild(token);}}
   boardEl.querySelector('.bridge-left').classList.toggle('is-lit',view.pending==='left');
   boardEl.querySelector('.bridge-right').classList.toggle('is-lit',view.pending==='right');
   fairGuardPaint(root,bn,guard,view);return;
 }
 let tiles='';for(const [route,list] of Object.entries(FAIR72)){for(let i=0;i<list.length;i++){
  const [x,y]=list[i],k=fair72Type(route,i,mod,bn.id),meta=FAIR72_META[k],active=view.route===route&&view.index===i,entry=route==='main'&&(i===FAIR72_ENTRY.left||i===FAIR72_ENTRY.right);
  const label=k==='charA'?fair72Character(NT,bn,i).n:k==='charS'?fair72CharSName(bn):meta[_ru?1:2];
  tiles+=`<div class="f72-tile t-${k}${active?' is-current':''}${entry?' is-entry':''}" style="--gx:${x+4};--gy:${y+1}" title="${esc(label)}${entry?(_ru?' · вход по Радужному мосту':' · Rainbow Bridge entry'):''}" role="button" tabindex="0" aria-label="${esc(label)}" data-fair="tile" data-route="${route}" data-index="${i}"><span class="f72-tile-icon">${fair72TileArt(k,label,meta[0])}</span><small>${esc(k==='charA'?label:(k==='lost'?'×30':(k==='dice5'?'×5':(k==='dice'?'×1':''))))}</small>${entry?'<b class="f72-entry-mark">↗</b>':''}${active?'<b class="f72-token" aria-label="'+(_ru?'Фишка':'Token')+'">♟</b>':''}</div>`;
 }}
 boardEl.innerHTML=`<div class="f72-bridge bridge-left ${view.pending==='left'?'is-lit':''}"><span>✦</span></div><div class="f72-bridge bridge-right ${view.pending==='right'?'is-lit':''}"><span>✦</span></div>${tiles}`;
 boardEl.dataset.layout=layout;fairGuardPaint(root,bn,guard,view);
}
/* Visual reference: https://www.youtube.com/watch?v=b8Cgcw1mRBw (10-pull results, ~1:25). */
function fairRewardDetail(box,rec,game,returnFocus){
 const ru=G.lang==='ru',name=String((ru&&rec.ru)||rec.n||rec.ru||'?'),rank=rec.r==='top'?'S':rec.r==='mid'?'A':'B';
 const typeMap={agent:ru?'Персонаж':'Character',char:ru?'Персонаж':'Character',arc:'Arc',item:ru?'Ресурс':'Resource',skin:ru?'Косметика':'Cosmetic'};
 const label=typeMap[rec.t]||String(rec.t||'—'),image=imgOf(game,rec).card||'';
 const dupe=rec.t!=='item'&&Number(rec.cn)>0?(Number(rec.cn)===1?(ru?'Первое получение':'First copy'):(ru?`Дубликат · копия ${rec.cn} на момент получения`:`Duplicate · copy ${rec.cn} at acquisition`)):'';
 // Arc effect summaries: https://www.icy-veins.com/neverness-to-everness/weapons
 const arcNotes={'First Step to Success':['Усиливает атаку владельца после навыка переключения.','Boosts the wearer’s attack after a Redirect Skill.'],'\"Real Music\"':['Повышает урон навыка переключения владельца.','Increases the wearer’s Redirect Skill damage.'],'Be Happy':['Восстанавливает здоровье владельца после победы над противником.','Restores the wearer’s health after defeating an enemy.'],'Dangerous Game':['Повышает интенсивность пробития при снижении шкалы пробития противника.','Raises Break Intensity after reducing Break.'],'Us.':['Повышает урон базовых атак владельца.','Increases the wearer’s Basic Attack damage.']};
 const fallback=isChar(rec)?(ru?'Персонаж, полученный на поле Scarborough Fair.':'A character obtained on the Scarborough Fair board.'):/кубик|dice/i.test(name)?(ru?'Дополнительные кубики для бросков на поле.':'Additional dice for board rolls.'):/warp|lost|piece/i.test(name)?(ru?'Обменная валюта ярмарки.':'Exchange currency from the Fair.'):rec.t==='arc'?(ru?'Arc: снаряжение для персонажей NTE.':'An Arc is equipment for NTE characters.'):rec.t==='skin'?(ru?'Косметическая награда ярмарки.':'A cosmetic Fair reward.'):(ru?'Награда пользовательского поля.':'A custom board reward.');
 const description=rec.cap?String(rec.cap):(arcNotes[rec.n]?(ru?arcNotes[rec.n][0]:arcNotes[rec.n][1]):fallback);
 const layer=document.createElement('div');layer.className='fair-detail-layer';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label',name);
 layer.innerHTML=`<div class="fair-detail-box"><header class="fair-detail-head"><div><small>${ru?'ИНФОРМАЦИЯ О НАГРАДЕ':'REWARD DETAILS'}</small><h3>${esc(name)}</h3></div><button type="button" class="fair-detail-x" aria-label="${ru?'Закрыть':'Close'}">✕</button></header><div class="fair-detail-body"><div class="fair-detail-art">${image?`<img src="${esc(image)}" alt="" onerror="this.remove()">`:'✦'}</div><dl><dt>${ru?'Тип':'Type'}</dt><dd>${esc(label)}</dd>${rec.t!=='item'?`<dt>${ru?'Редкость':'Rarity'}</dt><dd>${rank} CLASS</dd>`:''}${rec.el&&rec.el!=='Material'?`<dt>${ru?'Атрибут':'Attribute'}</dt><dd>${esc(rec.el)}</dd>`:''}${dupe?`<dt>${ru?'Копии':'Copies'}</dt><dd>${esc(dupe)}</dd>`:''}${rec.p?`<dt>PITY</dt><dd>${esc(String(rec.p))}</dd>`:''}${rec.bonus?`<dt>${ru?'Источник':'Source'}</dt><dd>${ru?'Бонусная награда':'Bonus reward'}</dd>`:''}</dl></div><p class="fair-detail-description">${esc(description)}</p>${rec.r==='top'&&isChar(rec)?`<button type="button" class="btn small fair-detail-poster">✦ ${ru?'Создать плакат':'Create poster'}</button> `:''}<button type="button" class="fair-detail-back">← ${ru?'К результатам':'Back to results'}</button></div>`;
 box.appendChild(layer);layer.querySelector('.fair-detail-back').focus({preventScroll:true});
 function close(){layer.remove();if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});}
 layer.addEventListener('click',e=>{e.stopPropagation();const p=e.target.closest('.fair-detail-poster');if(p){openPoster(game,rec,p);return;}if(e.target===layer||e.target.closest('.fair-detail-x,.fair-detail-back'))close();});
 layer.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='Tab'){e.preventDefault();let a=[...layer.querySelectorAll('button')],i=a.indexOf(document.activeElement);a[(i+(e.shiftKey?-1:1)+a.length)%a.length].focus({preventScroll:true});}});
}
function fairSaveLast(S,total,results,banner){return {total:Number(total)||0,ids:results.map(r=>r.i).filter(Number.isInteger),banner:banner||''};}
function fairOpenLast(box,S,last,game){if(!last||!Array.isArray(last.ids))return;const recs=last.ids.map(id=>S.hist[id-1]).filter((r,i)=>r&&r.i===last.ids[i]);fairResultsShow(box,recs,last.total,game);}
function fairFxClear(root){root.querySelectorAll('.fair-trail,.fair-land').forEach(el=>el.classList.remove('fair-trail','fair-land'));}
function fairFxMark(root,view,last=false){if(root.dataset.skip==='1'||effectsDisabled())return;const tile=root.querySelector(`.f72-tile[data-route="${view.route}"][data-index="${view.index}"]`);if(tile){tile.classList.add('fair-trail');if(last){tile.classList.remove('fair-land');void tile.offsetWidth;tile.classList.add('fair-land');}}}
function fairFxDie(root,steps,hard=false){const die=root.querySelector('#f72-die,#cb-die');if(!die)return;die.textContent=hard?'S':(['','⚀','⚁','⚂','⚃','⚄','⚅'][steps]||'⚄');die.setAttribute('aria-label',hard?'Гарант':`Кубик: ${steps}`);die.classList.remove('fair-rolling');if(root.dataset.skip!=='1'&&!effectsDisabled()){void die.offsetWidth;die.classList.add('fair-rolling');}}

function fairResultsShow(box,results,total,game){
 const ru=G.lang==='ru',list=Array.isArray(results)?results:[],previous=document.activeElement;
 const canArrangeBonus=list.filter(r=>!r.bonus).length===10&&list.filter(r=>r.bonus).length===1;let ordinaryIndex=0;
 const card=(rec,index)=>{
  const rank=rec.r==='top'?'S':rec.r==='mid'?'A':'B',rar=rec.r==='top'?'top':rec.r==='mid'?'mid':'low',name=String((ru&&rec.ru)||rec.n||rec.ru||'?');
  const resource=rec.t==='item',img=imgOf(game,rec).card||'',isBonus=!!rec.bonus;
  const symbol=/кубик|dice/i.test(name)?'⚄':/warp|lost|piece/i.test(name)?'◈':rec.t==='skin'?'✦':rec.t==='arc'?'▣':'✧';
  const art=img?`<img src="${esc(img)}" alt="" loading="lazy" decoding="async" data-sym="${symbol}" onerror="this.remove()">`:`<span class="fair-card-symbol" aria-hidden="true">${symbol}</span>`;
  const tag=isBonus?`<span class="fair-card-tag is-bonus">${ru?'БОНУС':'BONUS'}</span>`:rec.milestone?`<span class="fair-card-tag">${ru?'НАГРАДА':'REWARD'}</span>`:rec.isNew&&isChar(rec)?`<span class="fair-card-tag is-new">${ru?'НОВЫЙ':'NEW'}</span>`:'';
  const place=canArrangeBonus?(isBonus?'6/2':`${ordinaryIndex++%5+1}/${Math.floor((ordinaryIndex-1)/5)+1}`):'';
  return `<article ${place?`style="--bonus-col:${place.split('/')[0]};--bonus-row:${place.split('/')[1]}"`:''} class="fair-reward-card r-${rar}${canArrangeBonus?' arranged':''}" role="button" tabindex="0" data-reward-index="${index}" aria-label="${esc(name)}${resource?'':', '+rank+' rank'}${isBonus?(ru?', бонус':', bonus'):''}" title="${esc(name)}">${tag}<div class="fair-card-art">${art}</div><div class="fair-card-meta"><div class="fair-card-rank">${resource?'◆':rank}<small>${resource?'ITEM':'RANK'}</small></div><div class="fair-card-name">${esc(name)}</div></div></article>`;
 };
 const word=(n,one,few,many)=>n%10===1&&n%100!==11?one:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?few:many;
 const rollLabel=ru?word(total,'бросок','броска','бросков'):(total===1?'roll':'rolls'),rewardLabel=ru?word(list.length,'награда','награды','наград'):(list.length===1?'reward':'rewards');
 box.classList.add('fair-reward-overlay');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',ru?'Результаты бросков':'Roll results');
 box.innerHTML=`<div class="fair-reward-shell"><header class="fair-reward-head"><div><div class="fair-reward-kicker">SCARBOROUGH FAIR / ${ru?'РЕЗУЛЬТАТЫ':'RESULTS'}</div><h2>${ru?'ПОЛУЧЕНО':'OBTAINED'}</h2><p class="fair-reward-sub">${esc(String(total))} ${rollLabel} · ${list.length} ${rewardLabel}</p></div><button type="button" class="fair-reward-close">${ru?'Продолжить':'Continue'} →</button></header><div class="fair-reward-scroll" tabindex="0" role="region" aria-label="${ru?'Список наград':'Rewards list'}">${list.length?`<div class="fair-reward-cards ${canArrangeBonus?'with-bonus':''}${list.length===1?' few1':list.length===2?' few2':''}">${list.map(card).join('')}</div>`:`<div class="fair-reward-empty">${ru?'В этой серии наград нет':'No rewards in this series'}</div>`}</div><p class="fair-reward-foot">${ru?'Нажмите на карточку для подробностей · награды сохранены':'Select a card for details · rewards saved'}</p></div>`;
 box.querySelectorAll('.fair-card-art img').forEach(im=>{const bad=()=>{const sp=document.createElement('span');sp.className='fair-card-symbol';sp.setAttribute('aria-hidden','true');sp.textContent=im.dataset.sym||'✧';im.replaceWith(sp);};if(im.complete&&!im.naturalWidth)bad();else im.addEventListener('error',bad);});
 box.hidden=false;
 const close=()=>{box.hidden=true;box.onkeydown=null;box.onclick=null;if(previous&&previous.isConnected&&typeof previous.focus==='function')previous.focus();};
 box.onclick=e=>{const c=e.target.closest('[data-reward-index]');if(c&&box.contains(c)){e.stopPropagation();const r=list[Number(c.dataset.rewardIndex)];if(r)fairRewardDetail(box,r,game,c);return;}if(e.target.closest('.fair-reward-close')||e.target===box){e.stopPropagation();close();}};
 box.onkeydown=e=>{const c=e.target.closest('[data-reward-index]');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();c.click();return;}if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}else if(e.key==='Tab'){e.preventDefault();const nodes=[box.querySelector('.fair-reward-close'),box.querySelector('.fair-reward-scroll'),...box.querySelectorAll('[data-reward-index]')],i=nodes.indexOf(document.activeElement),next=(i+(e.shiftKey?-1:1)+nodes.length)%nodes.length;nodes[next].focus({preventScroll:true});}};
 box.querySelector('.fair-reward-close').focus({preventScroll:true});
}

function fair72Message(root,rec,note){const _ru=G.lang==='ru';let box=fairNode(root,'#f72-message');box.classList.remove('reward-flash','r-top','r-mid','r-low');void box.offsetWidth;box.classList.add('reward-flash','r-'+rec.r);const elem=fairNode(root,'#f72-reward');elem.textContent=(rec.bonus?(_ru?'Бонус A · ':'A bonus · '):rec.milestone?(_ru?'Награда за броски · ':'Roll reward · '):'')+(rec.ru||rec.n);elem.className='r-'+rec.r;fairNode(root,'#f72-note').textContent=note||((rec.t==='arc'?'Arc · ':'')+(rec.r==='top'?(_ru?'S-класс':'S-class'):rec.r==='mid'?(_ru?'A-класс':'A-class'):(_ru?'Получено':'Obtained')));}

/* Gameplay excerpt: Nanally acquisition. Source: https://www.youtube.com/watch?v=b8Cgcw1mRBw */
const NANALLY_REVEAL_WEBM='vid/nanally.webm';
/* Character acquisition excerpts: CBT3 + Bilibili collection BV1YQs26nEcF (11a/11b): https://www.youtube.com/watch?v=_iQS0HQ91BQ */
const NTE_REVEAL_VIDEOS={"Mint": "vid/mint.webm", "Adler": "vid/adler.webm", "Skia": "vid/skia.webm", "Haniel": "vid/haniel.webm", "Edgar": "vid/edgar.webm", "Daffodill": "vid/daffodill.webm", "Jiuyuan": "vid/jiuyuan.webm", "Baicang": "vid/baicang.webm", "Hathor": "vid/hathor.webm", "Sakiri": "vid/sakiri.webm", "Fadia": "vid/fadia.webm", "Lacrimosa": "vid/lacrimosa.webm", "Chaos": "vid/chaos.webm", "Shinku": "vid/shinku.webm", "Iroi": "vid/iroi.webm", "Zankou": "vid/zankou.webm", "Linko": "vid/linko.webm", "Blackbird": "vid/blackbird.webm", "Akane Rin": "vid/akane-rin.webm", "Elyms": "vid/elyms.webm", "Exe": "vid/exe.webm", "Nitsa": "vid/nitsa.webm"};
const NTE_REVEAL_ALIASES={наналли:"Nanally",минт:"Mint",адлер:"Adler",ския:"Skia",ханиэль:"Haniel",эдгар:"Edgar",даффодил:"Daffodill",даффодилл:"Daffodill",цзююань:"Jiuyuan",байцан:"Baicang",хатор:"Hathor",сакири:"Sakiri",фадия:"Fadia",ница:"Nitsa"};
function nteRevealFor(rec){if(!isChar(rec))return "";for(const name of [rec.n,rec.ru]){if(typeof name!=="string")continue;const n=name.trim().toLocaleLowerCase();if(n==="nanally"||n==="наналли")return NANALLY_REVEAL_WEBM;const key=NTE_REVEAL_ALIASES[n]||Object.keys(NTE_REVEAL_VIDEOS).find(k=>k.toLowerCase()===n);if(key&&NTE_REVEAL_VIDEOS[key])return NTE_REVEAL_VIDEOS[key];}return "";}
function showNanallyVideo(modal,rec,proceed){
 const source=nteRevealFor(rec);if(!source||effectsDisabled()||G.nteVideo===false)return ()=>{};
 const layer=document.createElement('div');layer.className='nanally-video-layer';
 const video=document.createElement('video');video.playsInline=true;video.disableRemotePlayback=true;video.setAttribute('x-webkit-airplay','deny');video.preload='auto';video.setAttribute('aria-label',(G.lang==='ru'?'Анимация получения: ':'Acquisition animation: ')+(rec.ru||rec.n));
 video.src=source;video.volume=Math.max(0,Math.min(1,Number(G.volume??.45)));video.muted=!G.sound;
 const actions=document.createElement('div');actions.className='nanally-video-actions';
 const play=document.createElement('button');play.type='button';play.textContent=G.lang==='ru'?'▶ Воспроизвести':'▶ Play';play.hidden=true;
 const sound=document.createElement('button');sound.type='button';sound.textContent=G.lang==='ru'?'Включить звук':'Enable sound';sound.hidden=true;
 const next=document.createElement('button');next.type='button';next.className='nanally-next';next.textContent=G.lang==='ru'?'Продолжить →':'Continue →';
 actions.append(play,sound,next);layer.append(video,actions);modal.appendChild(layer);
 let disposed=false;
 function cleanup(){if(disposed)return;disposed=true;video.pause();video.removeAttribute('src');video.load();layer.remove();}
 next.addEventListener('click',e=>{e.stopPropagation();cleanup();proceed();});
 play.addEventListener('click',e=>{e.stopPropagation();video.play().then(()=>{play.hidden=true;if(G.sound&&video.muted)sound.hidden=false;}).catch(()=>{ /* видео не стартовало (политика автоплея/кодек) — кнопка воспроизведения остаётся */ });});
 sound.addEventListener('click',e=>{e.stopPropagation();if(G.sound){video.muted=false;video.play().then(()=>{play.hidden=true;sound.hidden=true;}).catch(()=>{video.muted=true;});}});
 video.addEventListener('error',cleanup,{once:true});video.addEventListener('ended',()=>{if(!disposed){play.textContent=G.lang==='ru'?'↻ Повторить':'↻ Replay';play.hidden=false;}});
 video.play().catch(()=>{if(disposed)return;video.muted=true;return video.play().then(()=>{if(!disposed&&G.sound)sound.hidden=false;}).catch(()=>{if(!disposed)play.hidden=false;});});
 return cleanup;
}

function fair72Char(root,rec){return new Promise(resolve=>{
 const modal=fairNode(root,'#f72-character');modal.hidden=false;modal.classList.toggle('is-top',rec.r==='top');
 fairNode(root,'#f72-char-rank').textContent=rec.r==='top'?'S - CLASS':'A - CLASS';fairNode(root,'#f72-char-name').textContent=rec.ru||rec.n;
 fairNode(root,'#f72-char-desc').textContent=G.lang==='ru'?(rec.bonus?'Дополнительная награда за 10 бросков':(rec.isNew?'Новый персонаж':'Дубликат персонажа')):(rec.bonus?'Bonus reward for 10 rolls':(rec.isNew?'New character':'Duplicate character'));
 const art=fairNode(root,'#f72-char-art'),img=imgOf(NT,rec),picture=FAIR72_PORTRAITS[rec.n] || (img&&img.hero) || '';art.innerHTML=`<div class="f72-char-initial">${esc((rec.ru||rec.n).slice(0,1))}</div>${picture?`<img src="${esc(picture)}" alt="" onerror="this.remove()">`:''}`;
 try{window.Fair72FX&&Fair72FX.charFx(root,rec);}catch(e){}
 let cleanupVideo=()=>{};root._continueCharacter=()=>{cleanupVideo();root._continueCharacter=null;modal.hidden=true;resolve();};cleanupVideo=showNanallyVideo(modal,rec,()=>root._continueCharacter&&root._continueCharacter());
 });}
async function fair72Run(root){
 const _ru=G.lang==='ru';
 const g=NT,S=getS('nte'),v=nteInit(S),pending=v.fair72Pending;if(!pending||g._nteBusy)return;const bn=bannerOf(g,pending.banner);g._nteBusy=true;root.dataset.skip='0';
 root.querySelectorAll('[data-fair="roll1"],[data-fair="roll10"],[data-fair="close"],[data-fair="last-results"]').forEach(x=>x.disabled=true);fairNode(root,'[data-fair="skip"]').hidden=false;
 const pause=async ms=>{if(root.dataset.skip!=='1'&&!effectsDisabled())await sleep(ms/(Number(G.fairSpeed)||1));};
 try{
  while(pending.remaining>0||pending.current){
   if(!pending.current){const hard=getB(S,bn.id).c5>=89,steps=hard?0:1+Math.floor(Math.random()*6);const gb=v.guardian[bn.id]?{...v.guardian[bn.id]}:null;pending.current=fair72Resolve(g,bn,S,steps);pending.current.visualGuardBefore=gb;pending.current.visualGuardAfter=v.guardian[bn.id]?{...v.guardian[bn.id]}:null;pending.remaining--;pending.currentNumber=pending.total-pending.remaining;saveS('nte');}
   const ev=pending.current;root._fairGuardResult='';root._fairGuardView=('visualGuardBefore' in ev)?ev.visualGuardBefore:undefined;
   fair72Draw(root,bn,S,ev.start);fairFxClear(root);fairFxMark(root,ev.start);fairNode(root,'#f72-count').textContent=ev.hard?(_ru?'90-й бросок · гарант':'Roll 90 · guaranteed'):`${_ru?'Бросок':'Roll'} ${pending.currentNumber} / ${pending.total}`;try{if(window.Fair72FX)Fair72FX.diceShow(root,ev.steps,ev.hard);else fairFxDie(root,ev.steps,ev.hard);}catch(e){try{fairFxDie(root,ev.steps,ev.hard);}catch(_){}}await pause(650);
   for(const frame of ev.frames){fair72Draw(root,bn,S,frame);fairFxMark(root,frame);try{window.Fair72FX&&Fair72FX.step(root,frame);}catch(e){}sfx('dice');await pause(430);}
   root._fairGuardView=('visualGuardAfter' in ev)?ev.visualGuardAfter:undefined;root._fairGuardResult=ev.note&&(/Страж|Guardian/.test(ev.note))?ev.note:'';fair72Draw(root,bn,S,ev.end);fairFxMark(root,ev.end,true);fairPeek(root,pending.currentNumber+(v.rolls||0)-pending.total);
   try{window.Fair72FX&&Fair72FX.land(root,ev.end,ev);}catch(e){}
   if(ev.type==='chest'||ev.type==='hero'||ev.results[0]?.r==='top')await fairChestReveal(root,ev.type==='chest'?'chest':'hero',ev.results[0]?.r);
   for(const rec of ev.results){
    fair72Message(root,rec,ev.note);sfx(rec.r==='top'?'top':rec.r==='mid'?'mid':'low');
    if(isChar(rec)){let _d=false;try{if(window.__nteCineReveal&&G.cine!==false&&(G.nteVideo===false||!nteRevealFor(rec))&&!effectsDisabled()&&root.dataset.skip!=='1'&&(Number(G.fairSpeed)||1)<4)_d=await window.__nteCineReveal(rec);}catch(e){}if(!_d)await fair72Char(root,rec);}else await pause(1250);
   }
   pending.results.push(...ev.results);pending.current=null;saveS('nte');
  }
  fairNode(root,'#f72-count').textContent=_ru?'Броски завершены':'Rolls finished';fairNode(root,'#f72-note').textContent=_ru?'Позиция и награды сохранены':'Position and rewards saved';
  v.fair72Last=fairSaveLast(S,pending.total,pending.results,bn.id);const box=fairNode(root,'#f72-results');fairResultsShow(box,pending.results,pending.total,NT);
  v.fair72Pending=null;root._fairGuardView=undefined;saveS('nte');
 }finally{g._nteBusy=false;root.querySelectorAll('[data-fair="roll1"],[data-fair="roll10"],[data-fair="close"]').forEach(x=>x.disabled=false);fairNode(root,'[data-fair="skip"]').hidden=true;fairNode(root,'[data-fair="last-results"]').disabled=!v.fair72Last;renderBal(NT);}
}
async function fair72Start(root,n){
 const S=getS('nte'),v=nteInit(S),bn=bannerOf(NT,root.dataset.banner);if(NT._nteBusy||v.fair72Pending)return;
 const discount=bn.id==='std'&&n===10&&v.discounts<5,units=discount?8:n,dice=Math.min(units,v.dice[bn.id]||0),cost=(units-dice)*160;
 if(S.bal<cost){toast(t('notEnough'));return;}
 S.bal-=cost;v.dice[bn.id]=(v.dice[bn.id]||0)-dice;if(discount)v.discounts++;v.rolls=(v.rolls||0)+n;v.spent=(v.spent||0)+cost;
 v.fair72Pending={banner:bn.id,total:n,remaining:n,results:[],current:null,currentNumber:0};saveS('nte');fairNode(root,'#f72-results').hidden=true;fair72Run(root);
}
function fairClick(e){const btn=e.target.closest('[data-fair]');if(!btn)return;const root=e.currentTarget,act=btn.dataset.fair;
 if(act==='tile'){fairNode(root,'#f72-note').textContent=(G.lang==='ru'?'Клетка: ':'Cell: ')+btn.title+(G.lang==='ru'?' · нажмите «? Клетки» для легенды':' · press “? Cells” for the legend');return;}
 if(act==='continue'&&root._continueCharacter)root._continueCharacter();
 if(act==='close'&&!NT._nteBusy){root.hidden=true;refreshGame(NT);}
 if(act==='roll1')fair72Start(root,1);if(act==='roll10')fair72Start(root,10);if(act==='skip')root.dataset.skip='1';
 if(act==='hide-results')fairNode(root,'#f72-results').hidden=true;
 if(act==='legend'){const el=fairNode(root,'#f72-legend');el.hidden=!el.hidden;}
 if(act==='last-results'&&!NT._nteBusy){const S=getS('nte');fairOpenLast(fairNode(root,'#f72-results'),S,nteInit(S).fair72Last,NT);}
}


/* =====================================================================
   4. SOUND (Web Audio API, optional)
   ===================================================================== */
let AC = null;
/* Original synthesized sound design, inspired by the game interfaces, not game audio. */
function tone(f1,dur,type='sine',vol=.06,when=0,f2){
 if(!G.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const time=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain(),volume=Math.max(0,Math.min(1,Number(G.volume??.45)));o.type=type;o.frequency.setValueAtTime(f1,time);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),time+dur*.9);g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(Math.max(.0001,vol*volume),time+.012);g.gain.exponentialRampToValueAtTime(.0001,time+dur);o.connect(g);g.connect(AC.destination);o.start(time);o.stop(time+dur+.02)}catch(e){ /* WebAudio недоступен или контекст не запущен — звук пропускаем */ }
}
function sfx(kind){
 if(!G.sound)return;let key=(location.hash||'').replace('#/','');if(key==='custom'){const b=curCustom();key=b?b.tpl:'genshin'}
 if(key==='zzz'){
  if(kind==='dice'||kind==='low'){tone(230,.08,'square',.045,0,130);tone(920,.06,'triangle',.03,.035,500)}
  else if(kind==='tv'||kind==='star'){tone(95,.21,'sawtooth',.08,0,190);tone(790,.10,'square',.035,.04,1300)}
  else if(kind==='mid'){tone(350,.14,'square',.04);tone(525,.22,'triangle',.05,.08);}
  else{tone(110,.38,'sawtooth',.075,0,230);[440,660,880].forEach((f,i)=>tone(f,.23,'square',.035,i*.09,f*1.1))}
 }else if(key==='nte'){
  if(kind==='dice'||kind==='low'){tone(520,.06,'triangle',.05,0,260);tone(850,.045,'sine',.035,.03,460)}
  else if(kind==='mid'){tone(520,.24,'sine',.06);tone(780,.35,'triangle',.045,.07)}
  else if(kind==='star'||kind==='tv'){tone(220,.3,'sawtooth',.04,0,500);tone(900,.22,'sine',.04,.08,1200)}
  else{tone(150,.35,'sawtooth',.05,0,300);[523,659,784,1046].forEach((f,i)=>tone(f,.42,'sine',.04,i*.1))}
 }else{
  if(kind==='low'||kind==='dice')tone(780,.14,'sine',.035,0,1050);
  else if(kind==='mid'){tone(660,.38,'sine',.045);tone(990,.4,'sine',.035,.09)}
  else if(kind==='star'||kind==='tv'){tone(420,.65,'sine',.04,0,1650);tone(1100,.45,'triangle',.025,.12,1750)}
  else{[523,659,784,1046].forEach((f,i)=>{tone(f,.6,'sine',.04,i*.1);tone(f*2,.32,'triangle',.015,i*.1+.02)})}
 }
}

/* =====================================================================
   5. OVERLAY — shared helpers
   ===================================================================== */
const RANK = { low:0, mid:1, top:2 };
function wait(ov, ms) {
  return new Promise(res => {
    const start = performance.now();
    const tick = () => {
      if (ov.dataset.skip === '1' || !ov.classList.contains('show') || performance.now() - start >= ms) res();
      else setTimeout(tick, 25);
    };
    tick();
  });
}
function addFlash(ov, color, ms = 650) {
  const d = document.createElement('div');
  d.className = 'ovflash';
  d.style.background = 'radial-gradient(circle at 50% 45%,#fff 0%,' + color + ' 32%,transparent 72%)';
  ov.appendChild(d);
  setTimeout(() => d.remove(), ms + 80);
}
function gate(ov, stage, label) {
  // Resolves when the user presses the Continue button (or skips)
  return new Promise(res => {
    const b = document.createElement('button');
    b.className = 'btn cont-btn'; b.textContent = label || t('cont');
    b.style.pointerEvents = 'auto';
    b.onclick = () => { b.remove(); res(); };
    stage.appendChild(b);
    const iv = setInterval(() => {
      if (ov.dataset.skip === '1' || !ov.classList.contains('show')) { clearInterval(iv); b.remove(); res(); }
    }, 120);
  });
}

/* Card markup (images resolved lazily from g.img or rec.img) */
function cardHTML(g, rec, i = 0, silh = false) {
  const c = g.rc[rec.r], e = elColor(g, rec.el), name = nm(rec), im = imgOf(g, rec);
  const item = !isChar(rec);
  const cLvl = isChar(rec) && rec.cn > 1 ? ' · ' + g.dupe.p + Math.min(6, rec.cn - 1) : '';
  return `<div class="gcard${item ? ' is-item' : ''} r-${rec.r}${silh ? ' silh' : ''}" style="--rc:${c};--ec:${e};animation-delay:${(i * .055).toFixed(2)}s">
    <div class="gc-art">${im.card ? `<img src="${esc(im.card)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="gc-ini">${esc(name.charAt(0))}</span></div>
    <div class="gc-shade"></div>
    <div class="gc-rar">${rarLabel(g, rec.r)}</div>
    ${rec.f ? `<div class="gc-tag">${t('featY')}</div>` : ''}
    ${rec.isNew ? `<div class="gc-new">${t('new')}</div>` : ''}
    <div class="gc-body"><div class="gc-name">${esc(name)}</div><div class="gc-meta">${esc(metaOf(rec))}${esc(cLvl)}</div>${rec.cap ? `<div class="gc-cap">${esc(rec.cap)}</div>` : ''}</div>
    ${rec.r==='top'&&isChar(rec)?`<button type="button" class="poster-card-btn" data-poster-index="${i}">${G.lang==='ru'?'✦ Плакат':'✦ Poster'}</button>`:''}
  </div>`;
}
function heroHTML(g, rec) {
  const im = imgOf(g, rec), name = nm(rec);
  return `<div class="hero" style="--rc:${g.rc[rec.r]};--ec:${elColor(g, rec.el)}">
    <div class="hero-rays"></div><div class="hero-glow"></div>
    <div class="hero-ini">${esc(name.charAt(0))}</div>
    ${im.hero ? `<img class="hero-img" src="${esc(im.hero)}" alt="" onerror="this.remove()">` : ''}
    <div class="hero-info">
      <div class="hero-rar">${esc(rarBig(g, rec.r))}</div>
      <div class="hero-name">${esc(name)}</div>
      <div class="hero-sub">${esc(metaOf(rec))}</div>
      ${rec.cap ? `<div class="hero-cap">${esc(rec.cap)}</div>` : ''}
    </div>
  </div>`;
}
function showGrid(g, res, grid, opts = {}) {
  const ov = grid.parentElement;
  grid.className = 'ov-grid' + (g.key === 'nte' ? ' nte-grid' : '');
  grid.dataset.cards = '1'; g._gridRes = res;
  const silh = !!opts.silh;
  grid.innerHTML = res.map((r, i) => cardHTML(g, r, i, silh)).join('');
  grid.onclick=e=>{let b=e.target.closest('[data-poster-index]');if(b){e.stopPropagation();openPoster(g,res[Number(b.dataset.posterIndex)],b);}};
  void grid.offsetWidth;
  grid.classList.add('show');
  let hint = ov.querySelector('.ov-hint');
  if (!hint) { hint = document.createElement('div'); hint.className = 'ov-hint'; ov.appendChild(hint); }
  hint.style.display = '';
  const kk = g.tpl || g.key;
  const fresh=res.filter(x=>x.isNew).length,dupes=res.filter(x=>x.dup).length,info=ov._lastPull;
  hint.textContent=(G.lang==='ru'?'Наград: ':'Rewards: ')+res.length+' · '+(G.lang==='ru'?'новых: ':'new: ')+fresh+' · '+(G.lang==='ru'?'повторов: ':'duplicates: ')+dupes+(info?' · '+(G.lang==='ru'?'потрачено: ':'spent: ')+fmt(info.cost):'');
  // ZZZ dupe compensation footer
  let foot = ov.querySelector('.dupefoot');
  if (kk === 'zzz') {
    const fading = res.filter(r => r.dup && r.r === 'low').length * 20;
    const residual = res.filter(r => r.dup && r.r === 'mid').length * 8;
    if (fading || residual) {
      if (!foot) { foot = document.createElement('div'); foot.className = 'dupefoot'; ov.appendChild(foot); }
      foot.style.display = '';
      foot.textContent = (fading ? t('fading') + ' +' + fading : '') + (fading && residual ? '  ·  ' : '') + (residual ? t('residual') + ' +' + residual : '');
    } else if (foot) foot.style.display = 'none';
  } else if (foot) foot.style.display = 'none';
  return silh ? revealSilhouettes(g, res, grid) : Promise.resolve();
}
async function revealSilhouettes(g, res, grid) {
  await sleep(650);
  const cards = $$('.gcard', grid);
  for (let i = 0; i < cards.length; i++) {
    if (!grid.classList.contains('show')) break;
    cards[i].classList.remove('silh');
    sfx(res[i].r === 'top' ? 'top' : res[i].r === 'mid' ? 'mid' : 'low');
    await sleep(res[i].r === 'top' ? 420 : 150);
  }
}
/* Этап 4б-фикс: оверлей круток переносится на уровень body и возвращается в страницу при закрытии.
   Внутри прокручиваемой страницы (с анимацией входа у предка) position:fixed «плавал» вместе со
   скроллом: низ экрана показывал страницу под оверлеем, а кнопки Закрыть/Продолжить уезжали вниз. */
function ovPortal(ov){
  if(!ov) return;
  if(ov.parentElement!==document.body){ ov.dataset.portalHome=ov.parentElement.id||''; document.body.appendChild(ov); }
  document.documentElement.classList.add('ov-open');
}
function ovUnportal(ov){
  if(!ov) return;
  document.documentElement.classList.remove('ov-open');
  const home=ov.dataset.portalHome&&document.getElementById(ov.dataset.portalHome);
  if(home&&ov.parentElement===document.body) home.appendChild(ov);
}
function closeOverlay(key) {
  const ov = $('#ov-' + key);
  ovUnportal(ov);
  ov.classList.remove('show'); ov.dataset.skip = '0';
  $('#st-' + key).innerHTML = '';
  const gr = $('#gr-' + key); gr.classList.remove('show'); gr.innerHTML = '';
  const foot = ov.querySelector('.dupefoot'); if (foot) foot.style.display = 'none';
}
/* Кнопки оверлея после переноса на body: клик больше не всплывает в обработчик страницы,
   поэтому «Закрыть»/SKIP ловим делегированием на уровне документа — только для портированных
   оверлеев (parent = body), чтобы не дублировать домашний обработчик страницы. */
document.addEventListener('click', function (e) {
  const btn = e.target.closest ? e.target.closest('.ov [data-act]') : null;
  if (!btn) return;
  const ov = btn.closest('.ov');
  if (!ov || ov.parentElement !== document.body) return;
  if (btn.dataset.act === 'ovclose') closeOverlay(String(ov.id || '').replace('ov-', ''));
  else if (btn.dataset.act === 'skip') ov.dataset.skip = '1';
});

/* =====================================================================
   6. GENSHIN — falling star → colour reveal → Capturing Radiance → splash
   ===================================================================== */
function starFlight(ov, cv, color, rar) {
  return new Promise(resolve => {
    const W = innerWidth, H = innerHeight; cv.width = W; cv.height = H;
    const x = cv.getContext('2d');
    const stars = Array.from({ length: 150 }, () => ({ x: Math.random() * W, y: Math.random() * H * .9, r: Math.random() * 1.3 + .3, ph: Math.random() * 6.28, sp: .6 + Math.random() * 1.6 }));
    const trail = [];
    const T = rar === 'top' ? 2.35 : 1.85;
    let t0 = 0, done = false, burst = false;
    const finish = () => { if (done) return; done = true; resolve(); };
    function frame(now) {
      if (done) return;
      if (ov.dataset.skip === '1' || !ov.classList.contains('show')) { finish(); return; }
      if (!t0) t0 = now;
      const t = Math.min(T + .62, (now - t0) / 1000);
      const gr = x.createRadialGradient(W * .5, H * .12, 0, W * .5, H * .12, Math.max(W, H) * 1.05);
      gr.addColorStop(0, '#12224a'); gr.addColorStop(.5, '#060d22'); gr.addColorStop(1, '#01030a');
      x.fillStyle = gr; x.fillRect(0, 0, W, H);
      for (const s of stars) {
        x.globalAlpha = .3 + .7 * Math.abs(Math.sin(s.ph + t * s.sp));
        x.fillStyle = '#d6e8ff'; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.283); x.fill();
      }
      x.globalAlpha = 1;
      if (t < T) {
        let px, py;
        if (t < 1.2) { const u = t / 1.2; px = W * (-.08 + 1.16 * u); py = H * (.09 + .30 * Math.sin(Math.PI * u)) + H * .07 * u; }
        else { const u = (t - 1.2) / (T - 1.2); px = W * (1.08 - .56 * u); py = H * (.36 + .10 * u + .20 * Math.sin(Math.PI * u)); }
        trail.push({ x: px, y: py }); if (trail.length > 64) trail.shift();
        const c = t < .8 ? '#eaf4ff' : color;
        x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
        for (let i = 1; i < trail.length; i++) {
          const k = i / trail.length;
          x.globalAlpha = k * .85; x.strokeStyle = c; x.lineWidth = 1 + 9 * k; x.shadowBlur = 22 * k; x.shadowColor = c;
          x.beginPath(); x.moveTo(trail[i - 1].x, trail[i - 1].y); x.lineTo(trail[i].x, trail[i].y); x.stroke();
        }
        x.globalAlpha = 1; x.shadowBlur = 34; x.shadowColor = c; x.fillStyle = '#fff';
        x.beginPath(); x.arc(px, py, rar === 'top' ? 6.5 : 4.5, 0, 6.283); x.fill();
        x.strokeStyle = c; x.globalAlpha = .75; x.lineWidth = 1.4; x.shadowBlur = 16;
        x.beginPath(); x.moveTo(px - 46, py); x.lineTo(px + 46, py); x.moveTo(px, py - 46); x.lineTo(px, py + 46); x.stroke();
        x.restore();
      } else {
        const u = t - T, last = trail[trail.length - 1] || { x: W / 2, y: H * .42 };
        if (!burst) { burst = true; sfx('star'); }
        x.save(); x.globalCompositeOperation = 'lighter';
        const fade = Math.max(0, 1 - u / .62);
        for (let i = 0; i < 18; i++) {
          const a = i / 18 * 6.283 + u * .8, r1 = 24 + u * 420, r2 = r1 + 40 + 120 * (1 - u);
          x.globalAlpha = fade * .8; x.strokeStyle = color; x.lineWidth = 2 + 3 * fade; x.shadowBlur = 20; x.shadowColor = color;
          x.beginPath(); x.moveTo(last.x + Math.cos(a) * r1, last.y + Math.sin(a) * r1); x.lineTo(last.x + Math.cos(a) * r2, last.y + Math.sin(a) * r2); x.stroke();
        }
        const g2 = x.createRadialGradient(last.x, last.y, 0, last.x, last.y, 320);
        g2.addColorStop(0, 'rgba(255,255,255,' + (.95 * fade) + ')'); g2.addColorStop(.35, color); g2.addColorStop(1, 'rgba(0,0,0,0)');
        x.globalAlpha = fade * .85; x.fillStyle = g2; x.beginPath(); x.arc(last.x, last.y, 330, 0, 6.283); x.fill();
        x.restore();
        if (u >= .62) { finish(); return; }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
}
async function ovGenshin(g, res, quick, ov, stage, grid, cv) {
  const best = res.reduce((a, b) => RANK[b.r] > RANK[a.r] ? b : a, res[0]);
  await starFlight(ov, cv, g.rc[best.r], best.r);
  if (ov.dataset.skip === '1') return;
  if (best.r === 'top') {
    if (best.rad) {
      // Capturing Radiance: purple sparkle first, then gold
      sfx('rad');
      stage.innerHTML = `<div class="rad-text">${t('radiance')}</div>`;
      addFlash(ov, '#b57bff', 500);
      await wait(ov, 850);
      if (ov.dataset.skip === '1') return;
      addFlash(ov, g.rc.top, 800);
    } else addFlash(ov, g.rc.top, 800);
  }
  if (res.length === 1) {
    sfx(res[0].r);
    stage.innerHTML = `<div class="wish-text">${G.lang === 'ru' ? 'ЖЕЛАНИЕ ИСПОЛНЕНО' : 'WISH GRANTED'}</div>` + heroHTML(g, res[0]);
    await wait(ov, 1850);
  } else {
    const five = res.find(r => r.r === 'top');
    if (five) { sfx('top'); stage.innerHTML = heroHTML(g, five); await wait(ov, 1650); }
    else { sfx(best.r); await wait(ov, 350); }
  }
  stage.innerHTML = '';
}

/* =====================================================================
   7. ZENLESS ZONE ZERO — master tape intro → CRT TV wall → S cinematic
   ===================================================================== */
async function ovZZZ(g, res, quick, ov, stage, grid, cv) {
  const one = res.length === 1;
  const best = res.reduce((a, b) => RANK[b.r] > RANK[a.r] ? b : a, res[0]);
  // Master tape intro
  stage.innerHTML = `<div class="tapefly ${best.r}"><div class="tp"></div></div>`;
  sfx('tv');
  await wait(ov, 1050);
  if (ov.dataset.skip === '1') return;
  const html = res.map((r, i) => {
    const im = imgOf(g, r);
    return `<div class="tv" data-i="${i}" style="animation-delay:${(i * .05).toFixed(2)}s"><div class="screen">
      <div class="static"></div>
      <div class="letter ${rarLabel(g, r.r)}"></div>
      <div class="face" style="--ec:${elColor(g, r.el)}">${im.card ? `<img src="${esc(im.card)}" alt="" onerror="this.remove()">` : ''}<div class="fname">${esc(nm(r))}</div></div>
    </div></div>`;
  }).join('');
  stage.innerHTML = `<div class="tvwall${one ? ' one' : ''}">${html}</div>`;
  sfx('tv');
  await wait(ov, 1050);
  if (ov.dataset.skip !== '1') {
    const tvs = $$('.tv', stage);
    for (let i = 0; i < tvs.length; i++) {
      if (ov.dataset.skip === '1') break;
      const tv = tvs[i], lt = $('.letter', tv), fin = rarLabel(g, res[i].r);
      const seq = fin === 'S' ? ['B', 'A', 'S'] : fin === 'A' ? ['B', 'A'] : ['B'];
      for (const l of seq) { lt.className = 'letter on ' + l; sfx('tv'); await wait(ov, fin === 'S' ? 270 : 190); }
      tv.classList.add('r-' + res[i].r);
      await wait(ov, 110);
    }
  }
  if (ov.dataset.skip !== '1') await wait(ov, 420);
  const sIdx = res.findIndex(r => r.r === 'top');
  if (sIdx >= 0 && ov.dataset.skip !== '1') {
    sfx('top'); addFlash(ov, '#ffe600', 700);
    grid.className = 'ov-grid show'; grid.dataset.cards = '0'; grid.innerHTML = heroHTML(g, res[sIdx]);
    await wait(ov, 2050);
    grid.classList.remove('show'); grid.innerHTML = '';
  }
  if (ov.dataset.skip !== '1') {
    const tvs = $$('.tv', stage);
    for (let i = 0; i < tvs.length; i++) {
      if (ov.dataset.skip === '1') break;
      tvs[i].classList.add('flip');
      sfx(res[i].r === 'top' ? 'top' : res[i].r === 'mid' ? 'mid' : 'low');
      await wait(ov, 150);
    }
    await wait(ov, 900);
  }
}

/* =====================================================================
   8. NTE BOARD UI — Scarborough Fair (interactive)
   Dice roll → Chuppa moves 1–6 tiles → tile lights up → events:
   Rainbow Bridge (branch choice), Slumberland (guardian chase),
   character drop animation with a Continue gate, Secret Fair, skin.
   ===================================================================== */
const NT_PATH = [[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[7,2],[7,3],[7,4],[7,5],[6,5],[5,5],[4,5],[3,5],[2,5],[1,5],[1,4],[1,3],[1,2]];
const NT_SPATH = [[1,1],[2,1],[3,1],[4,1],[5,1],[6,1]];
function dispTile(k, pos, modified) {
  if (!modified) return k;
  if (k === 'apprentice') return 'hero';
  if (k === 'hero') return 'journey';
  return k;
}
function renderBoard(stage, board, modified) {
  const secret = board.inSecret;
  const path = secret ? NT_SPATH : NT_PATH;
  const tiles = secret ? NT_SECRET : NT_TILES;
  const pos = secret ? board.sPos : board.pos;
  stage.innerHTML = `<div class="board${secret ? ' secret' : ''}${modified && !secret ? ' mod' : ''}" id="nte-board">
    ${tiles.map((tl, i) => {
      const p = path[i], dk = secret ? tl.k : dispTile(tl.k, i, modified);
      return `<div class="btile t-${dk}" data-t="${i}" style="grid-column:${p[0]};grid-row:${p[1]}"><span class="ti">${NT_TILE_ICON[dk] || '·'}</span><span class="tl">${pad(i + 1)}</span></div>`;
    }).join('')}
    <div class="board-center"><div class="bstatus" id="nte-status">${secret ? t('secretFair') : (modified ? 'BOARD MODIFICATION' : 'SCARBOROUGH FAIR')}</div><div class="dice" id="nte-dice">?</div><div class="bcount" id="nte-count"></div></div>
    <div class="chuppa" id="nte-chuppa" style="left:${((path[pos][0] - .5) / 7 * 100).toFixed(2)}%;top:${((path[pos][1] - .5) / 5 * 100).toFixed(2)}%">C</div>
  </div>`;
  try { if (window.NteBoardFX) NteBoardFX.decorate(stage); } catch (e) { }
}
async function animateRoll(stage, board, roll, modified, idx, total) {
  const ov = stage.closest('.ov');
  const path = board.inSecret ? NT_SPATH : NT_PATH;
  const dice = $('#nte-dice', stage), status = $('#nte-status', stage), count = $('#nte-count', stage), ch = $('#nte-chuppa', stage);
  if (!dice) return;
  try{window.NteBoardFX&&NteBoardFX.wipe(ov,stage,idx);}catch(e){}
  if (roll.auto) {
    status.textContent = t('hardAuto');
    dice.textContent = 'S'; sfx('top');
    await wait(ov, 750);
    return;
  }
  dice.classList.add('roll');
  for (let k = 0; k < 7; k++) { dice.textContent = String(1 + Math.floor(Math.random() * 6)); sfx('dice'); await wait(ov, 46); }
  dice.classList.remove('roll'); dice.textContent = String(roll.steps);
  try{window.NteBoardFX&&NteBoardFX.diceLand(dice,roll.rec&&roll.rec.r);}catch(e){}
  if (count) count.textContent = 'ROLL ' + idx + ' / ' + total;
  try{window.NteBoardFX&&NteBoardFX.popEl(count);}catch(e){}
  const len = path.length;
  let cur = (roll.pos - roll.steps + len) % len;
  for (let s = 0; s < roll.steps; s++) {
    cur = (cur + 1) % len;
    ch.style.left = ((path[cur][0] - .5) / 7 * 100).toFixed(2) + '%';
    ch.style.top = ((path[cur][1] - .5) / 5 * 100).toFixed(2) + '%';
    sfx('dice');
    try{window.NteBoardFX&&NteBoardFX.step(ch,stage,cur);}catch(e){}
    await wait(ov, 108);
    if (ov.dataset.skip === '1') break;
  }
  const tile = stage.querySelector('.btile[data-t="' + roll.pos + '"]');
  if (tile) { tile.classList.add(roll.rec.t === 'skin' ? 'hit-skin' : 'hit-' + roll.rec.r); await wait(ov, 380); }
  try{window.NteBoardFX&&NteBoardFX.land(stage,tile,roll);}catch(e){}
  sfx(roll.rec.r === 'top' ? 'top' : roll.rec.r === 'mid' ? 'mid' : 'low');
  if (roll.rec.r === 'top') addFlash(ov, '#ffe600', 600);
  await wait(ov, 200);
}
function branchChoice(ov, stage) {
  return new Promise(res => {
    const wrap = document.createElement('div');
    wrap.className = 'branch-btns';
    wrap.style.pointerEvents = 'auto';
    wrap.innerHTML = `<button class="btn" data-b="secret">${t('secretFair')}</button><button class="btn ghost" data-b="dice">${t('takeDice')}</button>`;
    stage.appendChild(wrap);
    wrap.addEventListener('click', e => {
      const b = e.target.closest('[data-b]'); if (!b) return;
      wrap.remove(); res(b.dataset.b);
    });
    const iv = setInterval(() => {
      if (ov.dataset.skip === '1' || !ov.classList.contains('show')) { clearInterval(iv); wrap.remove(); res('dice'); }
    }, 120);
  });
}
async function guardianChase(stage, board, ov, S) {
  const path = NT_PATH;
  let tokenAbs = board.pos, guardAbs = board.pos + 9;
  const dice = $('#nte-dice', stage), status = $('#nte-status', stage), ch = $('#nte-chuppa', stage);
  if (!dice) return;
  status.textContent = t('guardian');
  const gm = document.createElement('div');
  gm.className = 'guardian'; gm.textContent = 'N';
  const gp = guardAbs % 20;
  gm.style.left = ((path[gp][0] - .5) / 7 * 100).toFixed(2) + '%';
  gm.style.top = ((path[gp][1] - .5) / 5 * 100).toFixed(2) + '%';
  $('#nte-board', stage).appendChild(gm);
  await wait(ov, 650);
  let caught = false;
  for (let r = 0; r < 3; r++) {
    if (ov.dataset.skip === '1') break;
    dice.classList.add('roll');
    for (let k = 0; k < 6; k++) { dice.textContent = String(1 + Math.floor(Math.random() * 6)); sfx('dice'); await wait(ov, 44); }
    dice.classList.remove('roll');
    const steps = 1 + Math.floor(Math.random() * 6);
    dice.textContent = String(steps);
    for (let s = 0; s < steps; s++) {
      tokenAbs++;
      const tp = tokenAbs % 20;
      ch.style.left = ((path[tp][0] - .5) / 7 * 100).toFixed(2) + '%';
      ch.style.top = ((path[tp][1] - .5) / 5 * 100).toFixed(2) + '%';
      sfx('dice'); await wait(ov, 90);
      if (ov.dataset.skip === '1') break;
    }
    guardAbs += 2;
    const gp2 = guardAbs % 20;
    gm.style.left = ((path[gp2][0] - .5) / 7 * 100).toFixed(2) + '%';
    gm.style.top = ((path[gp2][1] - .5) / 5 * 100).toFixed(2) + '%';
    await wait(ov, 260);
    if (tokenAbs >= guardAbs) { caught = true; break; }
  }
  board.pos = tokenAbs % 20;
  gm.remove();
  if (caught) { S.warp = (S.warp || 0) + 30; sfx('top'); toast(t('caught')); }
  else toast(t('escaped'));
  await wait(ov, 500);
}
async function nteCharDrop(g, rec, ov, stage) {
  sfx(rec.r);
  if (rec.r === 'top') addFlash(ov, g.rc.top, 700);
  stage.innerHTML = heroHTML(g, rec);
  try{window.NteBoardFX&&NteBoardFX.dropFx(ov,stage,rec);}catch(e){}
  if (rec.t === 'skin') { const el = stage.querySelector('.hero-rar'); if (el) el.textContent = t('skin'); }
  await wait(ov, 1500);
  if(g.key==='custom') await new Promise(resolve=>{const b=document.createElement('button');b.className='btn cont-btn';b.textContent=t('cont');b.style.pointerEvents='auto';b.onclick=()=>{b.remove();resolve()};stage.appendChild(b)});
  else await gate(ov, stage);
  stage.innerHTML = '';
}
async function doPullNTE(g, n, bn, S) {
  const k = g.key, ov = $('#ov-' + k), stage = $('#st-' + k), grid = $('#gr-' + k), ok = $('#ok-' + k);
  const board = getBoard(S, bn.id);
  ovPortal(ov);ov.classList.add('show'); ov.dataset.skip = '0';ov.dataset.fast='0';
  ov.classList.add('nte-cine');try{window.NteBoardFX&&NteBoardFX.cineOn(ov);}catch(e){}
  grid.className = 'ov-grid nte-grid'; grid.classList.remove('show'); grid.dataset.cards = '0'; g._gridRes = null;
  ok.hidden = true;
  const oldHint = ov.querySelector('.ov-hint'); if (oldHint) oldHint.style.display = 'none';
  const results = [];
  let free = 0;
  renderBoard(stage, board, getB(S, bn.id).c5 >= bn.soft);
  for (let i = 0; i < n + free; i++) {
    const roll = rollNTE(g, bn, S, board);
    results.push(roll.rec);
    const modified = getB(S, bn.id).c5 >= bn.soft;
    await animateRoll(stage, board, roll, modified, i + 1, n + free);
    if (k === 'custom') saveCUState(); else saveS(k);
    renderBal(g); renderPanel(g);
    if (roll.tile === 'bridge' && !roll.secret) {
      const choice = await branchChoice(ov, stage);
      if (choice === 'secret') { board.inSecret = true; board.sPos = 0; toast(t('secretFair')); }
      else { free += 5; toast(t('takeDice')); }
      renderBoard(stage, board, modified);
    }
    if (roll.tile === 'exit') { board.inSecret = false; renderBoard(stage, board, modified); }
    if (roll.tile === 'slumber' && !roll.secret) { await guardianChase(stage, board, ov, S); renderBoard(stage, board, modified); }
    if (roll.free) free++;
    if (roll.tile === 'again') toast(t('freeRoll'));
    if (isChar(roll.rec) || roll.rec.t === 'skin') {
      await nteCharDrop(g, roll.rec, ov, stage);
      renderBoard(stage, board, getB(S, bn.id).c5 >= bn.soft);
    }
  }
  try{window.NteBoardFX&&NteBoardFX.cineOff(ov);}catch(e){}
  stage.innerHTML = '';
  showGrid(g, results, grid);
  ok.hidden = false;
  return results;
}

/* =====================================================================
   9. PULL ACTION (Genshin / ZZZ)
   ===================================================================== */
async function playOverlay(g, res, quick) {
  const k = g.key, ov = $('#ov-' + k), stage = $('#st-' + k), grid = $('#gr-' + k), ok = $('#ok-' + k), cv = $('#cv-' + k);
  ovPortal(ov);ov.classList.add('show'); ov.dataset.skip = '0';
  stage.innerHTML = ''; grid.innerHTML = '';
  grid.className = 'ov-grid'; grid.classList.remove('show'); grid.dataset.cards = '0'; g._gridRes = null;
  ok.hidden = true;
  const oldHint = ov.querySelector('.ov-hint'); if (oldHint) oldHint.style.display = 'none';
  const foot = ov.querySelector('.dupefoot'); if (foot) foot.style.display = 'none';
  cv.width = innerWidth; cv.height = innerHeight;
  const kk = g.tpl || g.key;
  quick=quick||effectsDisabled()||!!G.fastResult;ov.dataset.fast=quick?'1':'0';const silh = kk === 'genshin' && res.length > 1 && !effectsDisabled();
  if (quick) { if(!silh){const best=res.reduce((a,b)=>RANK[b.r]>RANK[a.r]?b:a,res[0]);sfx(best.r);} await showGrid(g, res, grid, { silh }); ok.hidden = false; return; }
  if (G.cine!==false && typeof playCinematicPull==='function' && !effectsDisabled()){ try{ const _cineOk=await playCinematicPull(g,res); if(_cineOk){ closeOverlay(g.key); return; } }catch(e){ console.warn('cine fallback',e); } }
  if (kk === 'genshin') await ovGenshin(g, res, quick, ov, stage, grid, cv);
  else await ovZZZ(g, res, quick, ov, stage, grid, cv);
  if (!ov.classList.contains('show')) return;
  stage.innerHTML = '';
  await showGrid(g, res, grid, { silh });
  ok.hidden = false;
}
async function doPull(g, n) {
  const S = getS(g.key), U = ui(g.key), bn = bannerOf(g, U.b); U.b = bn.id;
  if (g.key === 'nte') { if(bn.id==='arc'){arcShow();return;} return doNTEv2(g,n,bn,S); }
  if (bn.only10 && n < 10) { toast(t('only10msg')); return; }
  if(g.key==='zzz'&&bn.id==='std'&&S.zzzDiscounts==null)S.zzzDiscounts=Math.min(5,Math.floor(S.hist.filter(x=>x.b==='std').length/10));
  const zzDiscount=g.key==='zzz'&&bn.id==='std'&&n===10&&S.zzzDiscounts<5;
  const cost = (zzDiscount?8:n) * 160;
  if (S.bal < cost) { toast(t('notEnough')); return; }
  S.bal -= cost; if(zzDiscount)S.zzzDiscounts++;
  if (g.key === 'nte') {
    const results = await doPullNTE(g, n, bn, S);
    if (bn.id === 'std') S.sel50 = (S.sel50 || 0) + results.length;
    saveS(g.key); refreshGame(g);
    if (results.some(r => r.bo)) toast(t('bonus'));
    return;
  }
  const res = [];
  for (let i = 0; i < n; i++) res.push(rollOne(g, bn, S));
  saveS(g.key);
  refreshGame(g);
  await Promise.race([ensureImages(g).catch(() => { /* картинки не успели подгрузиться — крутка идёт с тем, что есть */ }), sleep(2200)]);
  $('#ov-'+g.key)._lastPull={cost,n};
  await playOverlay(g, res, U.quick);
  if (res.some(r => r.bo)) toast(t('bonus'));
}

/* =====================================================================
   10. GAME PAGE: build / render
   ===================================================================== */
function buildGame(g) {
  const k = g.key, root = $('#page-' + k);
  root.innerHTML = `
  <div class="wrap">
    <header class="ghead">
      
      <h1 class="gtitle" data-text="${esc(g.title)}">${esc(g.title)}</h1>
      <div class="balbox"><span>${t('balance')}</span><b id="bal-${k}"></b><span>${curLabel(g)}</span>
        <button class="btn small" data-act="add">${t('addCur')}</button></div>
      <div class="gtools"><button type="button" class="tool-btn" data-act="planner">✦ ${G.lang==='ru'?'Планировщик':'Planner'}</button><button type="button" class="tool-btn" data-act="library">▦ ${G.lang==='ru'?'Баннеры':'Banners'}</button></div>
    </header>
    <nav class="gtabs">
      <button class="tb" data-act="tab" data-v="pull">${t('tabPull')}</button>
      <button class="tb" data-act="tab" data-v="collection">${G.lang==='ru'?'Коллекция':'Collection'}</button>
      <button class="tb" data-act="tab" data-v="hist">${t('tabHist')}</button>
      <button class="tb" data-act="tab" data-v="stats">${t('tabStats')}</button>
    </nav>

    <section data-p="pull">
      <div class="chapter-title" aria-hidden="true"><div><small>${k==='genshin'?'✦  CELESTIAL ARCHIVE':k==='zzz'?'●  NEW ERIDU / SIGNAL NETWORK':'✧  HETHEREAU AFTER DARK'}</small><h2>${k==='genshin'?(G.lang==='ru'?'Молитвы':'Wishes'):k==='zzz'?(G.lang==='ru'?'Поиск сигнала':'Signal Search'):(G.lang==='ru'?'Ярмарка чудес':'The Fair of Wonders')}</h2></div><span class="chapter-mark">${k==='genshin'?'✧  WISH UPON THE STARS  ✧':k==='zzz'?'[ TRANSMISSION ONLINE ]':'✦  SCARBOROUGH FAIR  ✦'}</span></div>
      <div class="btabs" id="bt-${k}"></div>
      <div class="bstage" id="bs-${k}"></div>
      <div class="pull-dock">
        <div class="pity-brief" id="brief-${k}"></div>
        <div class="dock-actions">
          ${k === 'nte' ? `<div class="pullbtns"><button class="btn big gold" data-act="fair-open">🎲 ${G.lang==='ru'?'Открыть поле':'Open board'}</button></div>` : ''}
          <div class="pullbtns" id="pullbuttons-${k}">
            <button class="btn big" data-act="pull" data-v="1"><span>${t('pull1')}</span><small>160 ${esc(curLabel(g))}</small></button>
            <button class="btn big gold" data-act="pull" data-v="10"><span>${t('pull10')}</span><small>1 600 ${esc(curLabel(g))}</small></button>
          </div>
        </div>
      </div>
      <div class="sel50" id="sel-${k}" style="display:none"></div>
      <div class="pullopts-bar">
        <label class="quick-toggle"><input type="checkbox" data-act="quick" ${ui(k).quick ? 'checked' : ''}> <span>${t('quick')}</span></label>
        <button class="btn small" data-act="open" data-v="pool">${G.lang==='ru'?'Пул наград':'Item pool'}</button>
        <button class="btn small ghost" data-act="open" data-v="pity">${t('pity')}</button>
        <button class="btn small ghost" data-act="open" data-v="bset">${t('bset')}</button>
        <div class="detail-rates" id="rates-${k}"></div>
        <div class="panel pity" id="pt-${k}" hidden></div>
      </div>
    </section>

    <section data-p="hist" hidden>
      <div class="panel">
        <details class="custom-note"><summary>${G.lang==='ru'?'Фильтры и сохранения':'Filters and saves'}</summary><div class="advanced-content">
        <div class="filters">
          <label>${t('banner')}<select data-f="b" id="fb-${k}"></select></label>
          <label>${t('rar')}<select data-f="r">
            <option value="all">${t('all')}</option><option value="top">${rarLabel(g, 'top')}</option>
            <option value="mid">${rarLabel(g, 'mid')}</option><option value="low">${rarLabel(g, 'low')}</option></select></label>
          <label>${t('date')}<input type="date" data-f="d"></label>
          <label>${t('char')}<select data-f="c" id="fc-${k}"></select></label>
          <label>${t('sort')}<select data-f="s">
            <option value="desc">${t('sDesc')}</option><option value="asc">${t('sAsc')}</option><option value="pity">${t('sPity')}</option></select></label>
        </div>
        <div class="filters">
          <button class="btn small" data-act="exp">${t('expJ')}</button><button class="btn small" data-act="csv">CSV</button>
          <button class="btn small" data-act="imp">${t('impJ')}</button>
        </div></div></details>
        <label class="history-search"><span>${G.lang==='ru'?'Поиск':'Search'}</span><input type="search" data-f="q" placeholder="${G.lang==='ru'?'Название награды':'Item name'}"></label><div class="tbl-wrap" id="hist-${k}"></div>
      </div>
    </section>

    <section data-p="collection" hidden id="collection-${k}"></section>
    <section data-p="stats" hidden id="stats-${k}"></section>
  </div>

  <div class="ov ${k}" id="ov-${k}">
    <canvas id="cv-${k}"></canvas>
    <div class="ov-stage" id="st-${k}"></div>
    <div class="ov-grid" id="gr-${k}"></div>
    <button class="btn ov-ok" id="ok-${k}" hidden data-act="ovclose">${t('close')}</button>
    <button class="ov-skip" data-act="skip">SKIP »</button>
  </div>

  <div class="modal" id="md-${k}" hidden>
    <div class="mbox"><button class="mx" data-act="mclose">×</button>
      <h2 id="mt-${k}"></h2><div id="mb-${k}"></div></div>
  </div>`;

  if (!root.dataset.bound) {
    root.dataset.bound = '1';
    root.addEventListener('click', onClick);
    root.addEventListener('change', onChange);
    root.addEventListener('input', e=>{if(e.target.matches('[data-f=\"q\"]'))renderHist(g)});
  }
  ui(k);
  setTab(g, ui(k).tab);
  refreshGame(g);
}
function setTab(g, tab) {
  const k = g.key, before = ui(k).tab; ui(k).tab = tab;
  $$(`#page-${k} [data-p]`).forEach(s => s.hidden = s.dataset.p !== tab);
  $$(`#page-${k} .tb`).forEach(b => b.classList.toggle('on', b.dataset.v === tab));
  if (tab === 'stats') renderStats(g);
  if (tab === 'collection') renderCollection(g);
  if (tab === 'hist') renderHist(g);
  if (tab === 'pull') renderPanel(g);
  if(before!==tab)hubAnimatePanel(document.querySelector(`#page-${k} [data-p="${tab}"]`));
}
function refreshGame(g) {
  renderBal(g); renderPanel(g); renderFilters(g);
  const tab = ui(g.key).tab;
  if (tab === 'hist') renderHist(g);
  if (tab === 'collection') renderCollection(g);
  if (tab === 'stats') renderStats(g);
}
function renderBal(g) {
  if (g.key === 'custom') { const el = $('#bal-custom'); const bn = curCustom(); if (el) el.textContent = bn ? fmt(getCUState(bn.id).bal) : '—'; return; }
  const el = $('#bal-' + g.key); if (el) el.textContent = fmt(getS(g.key).bal);
}
function guaranteeText(g, bn, B) {
  let s;
  if (bn.mode === '5050') s = B.g5 ? t('guar') : t('noguar').replace('{p}', Math.round((bn.rate || .5) * 100) + '%');
  else if (bn.mode === 'always') s = t('no5050');
  else s = t('noFeat');
  if (bn.mode5 === 'jump') s += ' · ' + (B.c5 >= bn.soft ? t('boardMod') : t('boardBase'));
  return s;
}
