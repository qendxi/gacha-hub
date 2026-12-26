/* GACHA-HUB-FILE: регистрация сервис-воркера | вынесено split_site.py из монолита; правьте этот файл */

if('serviceWorker' in navigator && location.protocol.indexOf('http')===0){
  addEventListener('load',function(){try{navigator.serviceWorker.register('sw.js')}catch(e){ /* Service Worker не зарегистрировался (нет файла/протокол) — сайт работает без офлайн-кеша */ }});}
