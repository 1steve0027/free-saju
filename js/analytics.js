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
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);
})();
