/* GACHA-HUB-FILE: регистрация сервис-воркера, промпт обновления, офлайн-индикатор | вынесено split_site.py из монолита; правьте этот файл */

function ghNetPill() {
  if (!document.body) return;
  var el = document.getElementById('net-pill');
  if (!el) {
    el = document.createElement('div');
    el.id = 'net-pill'; el.className = 'net-pill';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  var ru = !(typeof G !== 'undefined' && G.lang === 'en');
  if (navigator.onLine) { el.hidden = true; return; }
  el.hidden = false;
  el.textContent = ru ? 'Нет соединения. Показаны сохранённые данные.' : 'No connection. Showing saved data.';
}

if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      var refreshing = false;
      var hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (refreshing) return;
        if (!hadController) { hadController = true; return; } /* первая установка: не перезагружаемся */
        refreshing = true;
        location.reload();
      });
      function promptUpdate(worker) {
        if (!worker || document.getElementById('sw-update')) return;
        var ru = !(typeof G !== 'undefined' && G.lang === 'en');
        var bar = document.createElement('div');
        bar.id = 'sw-update'; bar.className = 'sw-update'; bar.setAttribute('role', 'alert');
        var span = document.createElement('span');
        span.textContent = ru ? 'Доступна новая версия сайта.' : 'A new version of the site is available.';
        var btn = document.createElement('button');
        btn.type = 'button'; btn.className = 'btn small';
        btn.textContent = ru ? 'Обновить' : 'Reload';
        btn.addEventListener('click', function () {
          bar.remove();
          worker.postMessage({ type: 'SKIP_WAITING' });
        });
        bar.appendChild(span); bar.appendChild(btn);
        document.body.appendChild(bar);
      }
      if (reg.waiting && navigator.serviceWorker.controller) promptUpdate(reg.waiting);
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', function () {
          if (w.state === 'installed' && navigator.serviceWorker.controller) promptUpdate(w);
        });
      });
      if (reg.update) reg.update();
    }).catch(function (e) { /* Service Worker не зарегистрировался (нет файла/протокол) — сайт работает без офлайн-кеша */ });
    ghNetPill();
  });
} else {
  addEventListener('load', ghNetPill);
}
addEventListener('online', function () {
  ghNetPill();
  try { toast(!(typeof G !== 'undefined' && G.lang === 'en') ? 'Соединение восстановлено' : 'Back online'); } catch (e) { /* toast ещё не загружен — пилюля уже скрыта */ }
});
addEventListener('offline', ghNetPill);
