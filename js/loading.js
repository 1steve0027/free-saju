/* 결과 조회 전 1초 로딩: 사주·궁합·타로 공용 */
(function () {
  'use strict';
  var active = false;

  window.SAJU_LOADING = function (message, subMessage, done) {
    if (active) return false;
    if (typeof subMessage === 'function') {
      done = subMessage;
      subMessage = '';
    }
    active = true;

    var overlay = document.createElement('div');
    overlay.className = 'result-loading';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-live', 'polite');
    overlay.setAttribute('aria-label', message);
    overlay.innerHTML =
      '<div class="result-loading-box">' +
        '<div class="result-loading-orbit" aria-hidden="true">' +
          '<span class="result-loading-core">命</span>' +
          '<i style="--a:0deg;--c:var(--wood)"></i>' +
          '<i style="--a:72deg;--c:var(--fire)"></i>' +
          '<i style="--a:144deg;--c:var(--earth)"></i>' +
          '<i style="--a:216deg;--c:var(--metal)"></i>' +
          '<i style="--a:288deg;--c:var(--water)"></i>' +
        '</div>' +
        '<p class="result-loading-title"></p>' +
        (subMessage ? '<p class="result-loading-sub"></p>' : '') +
        '<div class="result-loading-bar" aria-hidden="true"><i></i></div>' +
      '</div>';
    overlay.querySelector('.result-loading-title').textContent = message;
    if (subMessage) overlay.querySelector('.result-loading-sub').textContent = subMessage;

    document.body.appendChild(overlay);
    document.body.classList.add('result-loading-open');
    document.body.setAttribute('aria-busy', 'true');

    window.setTimeout(function () {
      overlay.classList.add('is-done');
      window.setTimeout(function () {
        overlay.remove();
        document.body.classList.remove('result-loading-open');
        document.body.removeAttribute('aria-busy');
        active = false;
        if (done) done();
      }, 160);
    }, 840);

    return true;
  };
})();
