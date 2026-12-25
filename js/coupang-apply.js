/* 정적 쿠팡 광고: HTML에는 data-product 상품명만 적고, 링크·사진은 config.js에서 채워요 */
(function () {
  function products() {
    var cfg = window.SITE_CONFIG && window.SITE_CONFIG.coupang;
    var all = [];
    if (cfg && cfg.products) Object.keys(cfg.products).forEach(function (k) {
      (cfg.products[k] || []).forEach(function (p) { all.push(p); });
    });
    return all;
  }
  function byTitle(title) {
    return products().filter(function (p) { return p.title === title; })[0] || null;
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
  function refLabel() {
    var s = document.createElement('span');
    s.className = 'img-ref';
    s.textContent = '이미지는 참고용';
    return s;
  }
  function enhance() {
    document.querySelectorAll('a[data-product]').forEach(function (a) {
      var p = byTitle(a.getAttribute('data-product'));
      if (!p) { var fb = window.SITE_CONFIG && window.SITE_CONFIG.coupang && window.SITE_CONFIG.coupang.popupLink; if (/^https:\/\/link\.coupang\.com\//.test(fb || '')) a.href = fb; return; }
      a.href = /^https:\/\/link\.coupang\.com\//.test(p.url || '') ? p.url
        : ((window.SITE_CONFIG.coupang && window.SITE_CONFIG.coupang.popupLink) || p.url || a.href);
      var isGrid = a.closest && a.closest('.cp-grid-items');
      var isMega = a.closest && a.closest('.cp-mega');
      if ((isGrid || isMega) && !a.querySelector('img')) {
        var img = photo(p, isGrid ? 'cp-thumb' : 'cp-mega-img');
        if (img) {
          if (isGrid) a.insertBefore(img, a.firstChild);
          else {
            var text = a.querySelector('.cp-inline-text');
            if (text) a.insertBefore(img, text); else a.insertBefore(img, a.firstChild);
          }
          a.appendChild(refLabel());
        }
      }
      var b = a.querySelector('b');
      if (b && isGrid && b.textContent.indexOf(p.title) < 0) {
        var emoji = b.textContent.trim().split(/\s+/)[0];
        b.textContent = emoji + ' ' + p.title;
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance);
  else enhance();

  /* 관리자 팝업 링크 교체는 팝업 버튼에만 (배너는 상품명·사진·링크 일치 유지) */
  try {
    var o = JSON.parse(localStorage.getItem('saju-coupang-override-v1') || 'null');
    if (!o || !o.popupLink) return;
    if (!/^https:\/\/link\.coupang\.com\//.test(o.popupLink)) return;
    var modal = document.getElementById('cpModalLink');
    if (modal) modal.href = o.popupLink;
  } catch (e) {}
})();
