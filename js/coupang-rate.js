/* 쿠팡 클릭률: 세션당 방문 1회·쿠팡 클릭 1회만 세어 방문자수 옆에 %로 표시해요.
 * 이름·생년월일·상품명은 보내지 않고 고정된 카운터 이름만 사용해요. */
(function () {
  'use strict';
  if (!window.fetch || navigator.webdriver || /bot|crawler|spider|preview|headless/i.test(navigator.userAgent || '')) return;
  var BASE = 'https://abacus.jasoncameron.dev';
  var NS = 'free-saju-kro-kr';
  function once(key) {
    try {
      if (sessionStorage.getItem(key)) return false;
      sessionStorage.setItem(key, '1');
      return true;
    } catch (e) { return true; }
  }
  function call(path) {
    return fetch(BASE + path, { referrerPolicy: 'no-referrer', cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : { value: 0 }; })
      .then(function (j) { return Number(j && j.value) || 0; })
      .catch(function () { return null; });
  }
  function show(visits, clicks) {
    var el = document.getElementById('coupangRate');
    if (!el || visits === null || clicks === null) return;
    var rate = visits > 0 ? Math.min(100, clicks / visits * 100) : 0;
    el.textContent = '쿠팡 클릭률 ' + rate.toFixed(1) + '% (' + clicks + '/' + visits + ')';
    el.hidden = false;
  }
  function refresh() {
    return Promise.all([
      call('/get/' + NS + '/visit-session'),
      call('/get/' + NS + '/coupang-click-session')
    ]).then(function (v) { show(v[0], v[1]); });
  }
  var firstVisit = once('saju-rate-visit-v1');
  (firstVisit ? call('/hit/' + NS + '/visit-session') : Promise.resolve()).then(refresh);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="link.coupang.com"]') : null;
    if (!a) return;
    if (!once('saju-rate-click-v1')) return;
    call('/hit/' + NS + '/coupang-click-session').then(refresh);
  }, true);
})();
