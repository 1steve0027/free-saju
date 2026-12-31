/* 방문자 통계 (zzz117)
   config.js의 ga4Id에 구글 애널리틱스 측정 ID(G-로 시작)를 넣으면 켜져요. 비어 있으면 아무것도 불러오지 않아요.
   생년월일·이름·질문 같은 입력값은 보내지 않아요. 페이지 주소의 생일 부분(#m=…, ?b=…)도 지우고 보내요. */
(function () {
  var C = window.SITE_CONFIG || {};
  var id = String(C.ga4Id || '').trim();
  if (!/^G-[A-Z0-9]{4,}$/.test(id)) return;
  var loc = location.origin + location.pathname + location.search.replace(/([?&])(b|b1|b2|birth|m)=[^&]*/g, '$1').replace(/[?&]+$/, '');
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { page_location: loc, anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  /* 단계별 이탈을 보기 위한 이벤트. 생년월일·이름 같은 입력값은 절대 넣지 않아요. */
  window.SAFLEX_EVENT = function (name, params) {
    try {
      var clean = {};
      Object.keys(params || {}).forEach(function (k) {
        if (/birth|name|date|hour|gender/i.test(k)) return;
        var v = params[k];
        if (typeof v === 'number' || typeof v === 'boolean') clean[k] = v;
        else if (typeof v === 'string') clean[k] = v.slice(0, 40);
      });
      window.gtag('event', name, clean);
    } catch (e) {}
  };
  /* 전환 1주차: 쿠팡·캐치셀 클릭을 자리별로 세요. 링크 주소·추적 코드는 보내지 않아요. */
  document.addEventListener('click', function (e) {
    try {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      var isCoupang = href.indexOf('link.coupang.com') >= 0 || a.hasAttribute('data-product') || a.classList.contains('cp-go');
      var isCatch = href.indexOf('catchsell.co.kr') >= 0 || a.classList.contains('cs-card');
      if (!isCoupang && !isCatch) return;
      var sec = a.closest ? a.closest('section[id], .cp-mega-wrap, .modal, footer') : null;
      var placement = sec ? (sec.id || (sec.className || '').split(' ')[0]) : location.pathname.split('/').pop() || 'home';
      window.SAFLEX_EVENT(isCatch ? 'catchsell_click' : 'coupang_click', {
        placement: String(placement).slice(0, 40),
        product: (a.getAttribute('data-product') || '').slice(0, 40)
      });
    } catch (err) {}
  }, true);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);
})();
