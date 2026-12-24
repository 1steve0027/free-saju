/* 정적 페이지(띠별 운세 등)의 기본 쿠팡 링크를 관리자 설정으로 교체 */
(function () {
  try {
    var o = JSON.parse(localStorage.getItem('saju-coupang-override-v1') || 'null');
    if (!o || !o.popupLink) return;
    if (!/^https:\/\/(link\.coupang\.com|www\.coupang\.com|coupang\.com)\//.test(o.popupLink)) return;
    document.querySelectorAll('a[href="https://link.coupang.com/a/jJkIlB9XjM"]').forEach(function (a) { a.href = o.popupLink; });
  } catch (e) {}
})();
