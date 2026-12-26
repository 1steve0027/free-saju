/* 방문자수: 어느 페이지를 열든 페이지 조회 1회로 세요.
 * 화면에 배지가 있으면 같은 요청 결과를 함께 보여 주고, 없으면 1px 이미지로만 세요.
 * 이름·생년월일·현재 주소는 보내지 않아요.
 */
(function () {
  'use strict';
  if (window.__sajuVisitorCounted) return;
  window.__sajuVisitorCounted = true;
  if (navigator.webdriver || /bot|crawler|spider|preview|headless/i.test(navigator.userAgent || '')) return;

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
})();
