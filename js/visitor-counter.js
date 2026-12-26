/* 방문자수: 어느 페이지를 열든 페이지 조회 1회로 세요.
 * 화면 배지(오늘/전체)는 hits.sh, 일자별·시간별 그래프용 버킷은
 * abacus 카운터에 한국 시간(Asia/Seoul) 날짜·시간 이름만 담아 세요.
 * 이름·생년월일·현재 주소는 보내지 않아요.
 * 방문자수를 누르면 최근 14일 일자별, 오늘 0~23시 시간별 그래프를 보여줘요.
 * 그래프 버킷 집계는 이 기능이 배포된 2026-12-27부터 시작해요.
 */
(function () {
  'use strict';
  if (window.__sajuVisitorCounted) return;
  window.__sajuVisitorCounted = true;
  if (navigator.webdriver || /bot|crawler|spider|preview|headless/i.test(navigator.userAgent || '')) return;

  var ABACUS = 'https://abacus.jasoncameron.dev';
  var NS = 'free-saju-kro-kr-sapflix';
  var CACHE_KEY = 'sapflix-visitor-graph-v1';
  var GRAPH_START = '2026-12-27';

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* 한국 시간 기준 오늘 날짜와 현재 시각 */
  function kstNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit',
        day: '2-digit', hour: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      var m = {};
      parts.forEach(function (p) { m[p.type] = p.value; });
      return { y: +m.year, mo: +m.month, d: +m.day, h: (+m.hour) % 24 };
    } catch (e) {
      var t = new Date(Date.now() + 9 * 60 * 60 * 1000);
      return { y: t.getUTCFullYear(), mo: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours() };
    }
  }
  function dateKey(y, mo, d) { return y + '-' + pad(mo) + '-' + pad(d); }
  function shiftDate(y, mo, d, delta) {
    var t = new Date(Date.UTC(y, mo - 1, d + delta));
    return { y: t.getUTCFullYear(), mo: t.getUTCMonth() + 1, d: t.getUTCDate() };
  }

  var now = kstNow();
  var todayStr = dateKey(now.y, now.mo, now.d);
  var dailyKey = 'd-' + todayStr;
  var hourlyKey = 'h-' + todayStr + '-' + pad(now.h);

  function abacusHit(key) {
    return fetch(ABACUS + '/hit/' + NS + '/' + key, { cache: 'no-store', keepalive: true })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { return j && typeof j.value === 'number' ? j.value : null; })
      .catch(function () { return null; });
  }
  /* 이번 페이지 조회 1회를 오늘 날짜·현재 시간 버킷에 각각 세요. */
  var hitDaily = abacusHit(dailyKey);
  var hitHourly = abacusHit(hourlyKey);

  /* ---- 기존 오늘/전체 배지 ---- */
  var url = 'https://hits.sh/free-saju.kro.kr.svg?view=today-total&style=flat-square'
    + '&label=' + encodeURIComponent('오늘/전체') + '&color=7B5CFF'
    + '&_=' + Date.now().toString(36);
  var badges = document.querySelectorAll('img[data-visitor-counter]');

  if (!badges.length) {
    var pixel = new Image();
    pixel.alt = '';
    pixel.width = 1;
    pixel.height = 1;
    pixel.referrerPolicy = 'no-referrer';
    pixel.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
    pixel.src = url;
    document.body.appendChild(pixel);
    return;
  }

  /* 헤더·하단 배지가 같은 주소를 써서 한 번의 조회로 두 곳에 표시돼요. */
  badges.forEach(function (img) {
    img.referrerPolicy = 'no-referrer';
    img.src = url;
  });

  /* ---- 그래프 팝업 ---- */
  var style = document.createElement('style');
  style.textContent =
    '.visitor-clickable{cursor:pointer}' +
    '.visitor-clickable:focus-visible{outline:3px solid #ff4d55;outline-offset:2px}' +
    '.vg-back{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center;padding:0}' +
    '.vg-box{background:#181818;color:#fff;width:100%;max-width:640px;max-height:92vh;overflow:auto;border:1px solid #3d3d3d;border-radius:24px 24px 0 0;padding:22px 18px calc(18px + env(safe-area-inset-bottom));box-sizing:border-box}' +
    '@media(min-width:641px){.vg-back{align-items:center;padding:20px}.vg-box{border-radius:20px}}' +
    '.vg-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}' +
    '.vg-head h2{margin:0;font-size:22px;line-height:1.3}' +
    '.vg-sub{margin:6px 0 0;color:#c9c9c9;font-size:13.5px;line-height:1.55}' +
    '.vg-close{flex:0 0 auto;width:42px;height:42px;border-radius:999px;border:1px solid #4d4d4d;background:#242424;color:#fff;font-size:20px;cursor:pointer}' +
    '.vg-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0 6px}' +
    '.vg-tabs button{min-height:46px;border-radius:999px;border:1px solid #4d4d4d;background:#242424;color:#e5e5e5;font:inherit;font-weight:800;cursor:pointer}' +
    '.vg-tabs button[aria-selected="true"]{background:#fff;color:#000;border-color:#fff}' +
    '.vg-summary{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 4px}' +
    '.vg-summary span{background:#242424;border:1px solid #3d3d3d;border-radius:999px;padding:7px 12px;font-size:13.5px;color:#e5e5e5}' +
    '.vg-summary b{color:#fff}' +
    '.vg-chart{display:flex;align-items:flex-end;gap:3px;height:190px;margin:18px 2px 0;border-bottom:1px solid #4d4d4d}' +
    '.vg-col{flex:1 1 0;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px}' +
    '.vg-val{font-size:10.5px;color:#d6d6d6;line-height:1;white-space:nowrap}' +
    '.vg-bar{width:100%;max-width:30px;min-height:2px;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#b79cff,#7c5cff)}' +
    '.vg-col.today .vg-bar{background:linear-gradient(180deg,#ff7a7a,#e50914)}' +
    '.vg-labels{display:flex;gap:3px;margin:7px 2px 0}' +
    '.vg-labels span{flex:1 1 0;min-width:0;text-align:center;font-size:10.5px;color:#b3b3b3;white-space:nowrap;overflow:hidden}' +
    '.vg-note{margin:14px 0 0;color:#b3b3b3;font-size:13px;line-height:1.6}' +
    '.vg-status{margin:12px 0 0;color:#ffd9bd;font-size:13.5px}';
  document.head.appendChild(style);

  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeCache(cache) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (e) {}
  }

  function abacusGet(key, attempt) {
    attempt = attempt || 0;
    return fetch(ABACUS + '/get/' + NS + '/' + key, { cache: 'no-store' })
      .then(function (r) {
        if (r.status === 404) return 0;
        if (r.status === 429 && attempt < 4) {
          var wait = parseInt(r.headers.get('Retry-After') || '', 10);
          if (!isFinite(wait) || wait < 300) wait = 2200;
          if (wait > 11000) wait = 11000;
          return new Promise(function (res) { setTimeout(res, wait); })
            .then(function () { return abacusGet(key, attempt + 1); });
        }
        if (!r.ok) return null;
        return r.json().then(function (j) {
          return j && typeof j.value === 'number' ? j.value : null;
        });
      })
      .catch(function () { return null; });
  }

  /* 지난 날짜·지난 시간 값은 바뀌지 않아 기기에 캐시해 다시 열 때 빠르게 보여줘요. */
  function bucketValue(key, immutable, cache) {
    if (immutable && typeof cache[key] === 'number') return Promise.resolve(cache[key]);
    if (key === dailyKey) return hitDaily.then(function (v) { return v === null ? abacusGet(key) : v; });
    if (key === hourlyKey) return hitHourly.then(function (v) { return v === null ? abacusGet(key) : v; });
    return abacusGet(key).then(function (v) {
      if (immutable && v !== null) { cache[key] = v; writeCache(cache); }
      return v;
    });
  }

  function dailyItems() {
    var items = [];
    for (var i = 13; i >= 0; i--) {
      var dt = shiftDate(now.y, now.mo, now.d, -i);
      var ds = dateKey(dt.y, dt.mo, dt.d);
      items.push({
        key: 'd-' + ds, label: dt.mo + '/' + dt.d, full: ds,
        immutable: i > 0, today: i === 0, beforeStart: ds < GRAPH_START
      });
    }
    return items;
  }
  function hourlyItems() {
    var items = [];
    for (var h = 0; h < 24; h++) {
      items.push({
        key: 'h-' + todayStr + '-' + pad(h), label: h + '시', full: todayStr + ' ' + pad(h) + '시',
        immutable: h < now.h, today: h === now.h, beforeStart: false, future: h > now.h
      });
    }
    return items;
  }

  var modal = null;
  var lastFocus = null;

  function renderChart(box, items, values) {
    var chart = box.querySelector('.vg-chart');
    var labels = box.querySelector('.vg-labels');
    var summary = box.querySelector('.vg-summary');
    var status = box.querySelector('.vg-status');
    var known = values.filter(function (v) { return v !== null; });
    var max = known.length ? Math.max.apply(null, known) : 0;
    var sum = known.reduce(function (a, b) { return a + b; }, 0);
    var peakIdx = -1;
    values.forEach(function (v, i) { if (v !== null && (peakIdx < 0 || v > values[peakIdx])) peakIdx = i; });

    chart.innerHTML = '';
    labels.innerHTML = '';
    items.forEach(function (item, i) {
      var v = values[i];
      var col = document.createElement('div');
      col.className = 'vg-col' + (item.today ? ' today' : '') + (item.future ? ' future' : '');
      col.title = item.full + ' · ' + (item.future ? '아직 오지 않은 시간' : v === null ? '불러오는 중' : v.toLocaleString() + '회');
      var val = document.createElement('div');
      val.className = 'vg-val';
      val.textContent = item.future ? '-' : v === null ? '…' : v.toLocaleString();
      var bar = document.createElement('div');
      bar.className = 'vg-bar';
      var pct = v === null || max === 0 ? 1 : Math.max(2, Math.round(v / max * 82));
      bar.style.height = pct + '%';
      col.appendChild(val);
      col.appendChild(bar);
      chart.appendChild(col);

      var lab = document.createElement('span');
      /* 시간별은 라벨이 많아 3시간 간격과 현재 시간만 적어요. */
      lab.textContent = items.length > 14 && i % 3 !== 0 && !item.today ? '' : item.label;
      labels.appendChild(lab);
    });

    summary.innerHTML = '';
    var s1 = document.createElement('span');
    s1.innerHTML = '합계 <b>' + sum.toLocaleString() + '회</b>';
    summary.appendChild(s1);
    if (peakIdx >= 0 && values[peakIdx] > 0) {
      var s2 = document.createElement('span');
      s2.innerHTML = '가장 많음 <b>' + items[peakIdx].full + ' · ' +
        values[peakIdx].toLocaleString() + '회</b>';
      summary.appendChild(s2);
    }
    var loading = values.some(function (v) { return v === null; });
    status.textContent = loading ? '그래프 값을 불러오는 중이에요…' : '';
    status.hidden = !loading;
  }

  function loadTab(box, kind) {
    var items = kind === 'daily' ? dailyItems() : hourlyItems();
    var values = items.map(function (item) { return item.future ? 0 : null; });
    var cache = readCache();
    renderChart(box, items, values);
    /* 동시 요청을 제한해 카운터 API 제한(10초 30회)에 걸리지 않게 해요. */
    var idx = 0;
    function worker() {
      if (idx >= items.length) return Promise.resolve();
      var i = idx++;
      if (items[i].future) { values[i] = 0; return worker(); }
      return bucketValue(items[i].key, items[i].immutable, cache).then(function (v) {
        values[i] = v === null ? 0 : v;
        if (modal && box.isConnected) renderChart(box, items, values);
        return worker();
      });
    }
    var workers = [];
    for (var w = 0; w < Math.min(6, items.length); w++) workers.push(worker());
    return Promise.all(workers);
  }

  function closeModal() {
    if (!modal) return;
    modal.remove();
    modal = null;
    document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onKey(e) { if (e.key === 'Escape') closeModal(); }

  function openModal() {
    if (modal) return;
    lastFocus = document.activeElement;
    modal = document.createElement('div');
    modal.className = 'vg-back';
    modal.innerHTML =
      '<div class="vg-box" role="dialog" aria-modal="true" aria-label="방문자수 그래프">' +
      '<div class="vg-head"><div><h2>방문자수 그래프</h2>' +
      '<p class="vg-sub">페이지 조회 횟수예요. 한국 시간 기준이에요.</p></div>' +
      '<button type="button" class="vg-close" aria-label="닫기">×</button></div>' +
      '<div class="vg-tabs" role="tablist">' +
      '<button type="button" role="tab" data-kind="daily" aria-selected="true">일자별 · 최근 14일</button>' +
      '<button type="button" role="tab" data-kind="hourly" aria-selected="false">시간별 · 오늘</button></div>' +
      '<div class="vg-summary"></div>' +
      '<div class="vg-chart" aria-label="방문자수 막대그래프"></div>' +
      '<div class="vg-labels"></div>' +
      '<p class="vg-status" hidden></p>' +
      '<p class="vg-note">붉은 막대는 오늘(일자별) 또는 현재 시간(시간별)이에요. ' +
      '그래프 집계는 2026년 12월 27일부터 시작해서, 그 전 날짜는 기록이 없어 0으로 보여요. ' +
      '상단 오늘/전체 숫자는 기존 카운터라 그래프 합계와 다를 수 있어요.</p></div>';
    document.body.appendChild(modal);
    document.addEventListener('keydown', onKey);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    modal.querySelector('.vg-close').addEventListener('click', closeModal);
    var box = modal.querySelector('.vg-box');
    modal.querySelectorAll('.vg-tabs button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modal.querySelectorAll('.vg-tabs button').forEach(function (b) {
          b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        loadTab(box, btn.getAttribute('data-kind'));
      });
    });
    modal.querySelector('.vg-close').focus();
    loadTab(box, 'daily');
  }

  badges.forEach(function (img) {
    var target = img.closest('.head-visitor') || img.closest('p') || img;
    if (target.classList.contains('visitor-clickable')) return;
    target.classList.add('visitor-clickable');
    target.setAttribute('role', 'button');
    target.setAttribute('tabindex', '0');
    target.setAttribute('aria-label', '방문자수 그래프 보기');
    target.title = '눌러서 일자별·시간별 방문자수 그래프 보기';
    target.addEventListener('click', openModal);
    target.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
    });
  });
})();
