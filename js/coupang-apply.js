/* 정적 쿠팡 광고(그리드·큰 CTA)에 실제 상품 사진 넣기 + 관리자 링크 교체 */
(function () {
  function products() {
    var cfg = window.SITE_CONFIG && window.SITE_CONFIG.coupang;
    var all = [];
    if (cfg && cfg.products) Object.keys(cfg.products).forEach(function (k) {
      (cfg.products[k] || []).forEach(function (p) { all.push(p); });
    });
    return all;
  }
  function byUrl(url) {
    return products().filter(function (p) { return p.url === url; })[0] || null;
  }
  function photo(p, cls) {
    if (!p || !p.image) return null;
    var img = document.createElement('img');
    img.className = cls;
    img.src = p.image;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', function () { img.remove(); });
    return img;
  }
  function enhance() {
    /* 그리드: 링크 주소로 상품을 찾아 썸네일 추가 */
    document.querySelectorAll('.cp-grid-items a').forEach(function (a) {
      if (a.querySelector('img')) return;
      var img = photo(byUrl(a.getAttribute('href')), 'cp-thumb');
      if (img) a.insertBefore(img, a.firstChild);
    });
    /* 큰 CTA 배너: 링크 상품 사진, 없으면 대표 행운템 사진 */
    var reps = ['무드등 · 캔들 워머', '공기정화 식물 화분', '레드 포인트 지갑', '향초 세트', '실버 액세서리'];
    document.querySelectorAll('.cp-mega a').forEach(function (a, i) {
      if (a.querySelector('img')) return;
      var p = byUrl(a.getAttribute('href'));
      if (!p || !p.image) {
        var title = reps[i % reps.length];
        p = products().filter(function (x) { return x.title === title; })[0];
      }
      var img = photo(p, 'cp-mega-img');
      if (!img) return;
      var text = a.querySelector('.cp-inline-text');
      if (text) a.insertBefore(img, text); else a.insertBefore(img, a.firstChild);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance);
  else enhance();

  try {
    var o = JSON.parse(localStorage.getItem('saju-coupang-override-v1') || 'null');
    if (!o || !o.popupLink) return;
    if (!/^https:\/\/(link\.coupang\.com|www\.coupang\.com|coupang\.com)\//.test(o.popupLink)) return;
    document.querySelectorAll('a[href="https://link.coupang.com/a/jJkIlB9XjM"]').forEach(function (a) { a.href = o.popupLink; });
  } catch (e) {}
})();
