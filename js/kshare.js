/* 카톡 공유를 더 잘 되게 (zzz116)
   1) 카카오 SDK를 페이지가 열릴 때 미리 불러 둬요.
      버튼을 누른 뒤에 불러오면 휴대폰 브라우저가 '사용자가 누른 동작'으로 보지 않아 카톡이 안 열릴 때가 있어요.
   2) 인스타그램·페이스북·스레드·라인 앱 안의 브라우저는 카톡 앱을 여는 걸 막는 경우가 많아요.
      그 안에서는 휴대폰 공유창을 먼저 열고, 그것도 없으면 링크를 복사한 뒤 붙여넣는 방법을 알려 줘요. */
(function () {
  var C = window.SITE_CONFIG || {};
  var ua = navigator.userAgent || '';
  var BLOCKED_INAPP = /Instagram|FBAN|FBAV|FB_IAB|Barcelona|Line\//i.test(ua);
  window.SAFLEX_INAPP = BLOCKED_INAPP;

  function toast(msg) {
    var el = document.getElementById('saflexToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'saflexToast';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:9999;max-width:560px;margin:0 auto;padding:14px 16px;border-radius:14px;background:#fff;color:#111;font-size:16px;font-weight:700;line-height:1.5;box-shadow:0 12px 32px rgba(0,0,0,.45);text-align:center';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.hidden = true; }, 7000);
  }
  function copy(text, ok, fail) {
    function legacy() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
        var done = document.execCommand('copy'); ta.remove();
        (done ? ok : fail)();
      } catch (e) { fail(); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, legacy);
    else legacy();
  }
  /* 카톡 SDK를 못 쓸 때: 공유창 → 복사 + 안내 */
  function fallbackShare(title, text, url) {
    var body = String(text || '').split('\n').filter(function (l) { return !/https?:\/\//.test(l); }).join('\n').trim();
    if (navigator.share) {
      navigator.share({ title: title, text: body, url: url }).catch(function () {});
      return;
    }
    var tip = BLOCKED_INAPP
      ? '링크를 복사했어요. 카톡 대화창에 붙여넣어 보내 주세요. 오른쪽 위 메뉴에서 "외부 브라우저로 열기"를 누르면 카톡 공유가 바로 돼요.'
      : '링크를 복사했어요. 카톡 대화창에 붙여넣어 보내 주세요.';
    copy((body ? body + '\n' : '') + url, function () { toast(tip); }, function () { toast('이 주소를 길게 눌러 복사해 보내 주세요: ' + url); });
  }
  window.SAFLEX_FALLBACK_SHARE = fallbackShare;

  function patch() {
    var K = window.Kakao;
    if (!K || !K.Share || K.Share.__saflex) return;
    var orig = K.Share.sendDefault;
    try {
      K.Share.sendDefault = function (o) {
        if (BLOCKED_INAPP) {
          var c = (o && o.content) || {};
          var url = (c.link && (c.link.mobileWebUrl || c.link.webUrl)) ||
            (o && o.buttons && o.buttons[0] && o.buttons[0].link && (o.buttons[0].link.mobileWebUrl || o.buttons[0].link.webUrl)) || location.href;
          fallbackShare(c.title || document.title, (c.title || '') + (c.description ? '\n' + c.description : ''), url);
          return;
        }
        return orig.apply(K.Share, arguments);
      };
      K.Share.__saflex = true;
    } catch (e) { /* 바꿀 수 없으면 원래대로 둬요 */ }
  }
  window.SAFLEX_KAKAO_PATCH = patch;

  var loading = false;
  function load() {
    if (!C.kakaoJsKey) return;
    if (window.Kakao && window.Kakao.Share) {
      try { if (!window.Kakao.isInitialized()) window.Kakao.init(C.kakaoJsKey); } catch (e) {}
      patch();
      return;
    }
    if (loading) return;
    loading = true;
    var s = document.createElement('script');
    s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js';
    s.async = true;
    s.onload = function () {
      try { if (!window.Kakao.isInitialized()) window.Kakao.init(C.kakaoJsKey); } catch (e) {}
      patch();
    };
    s.onerror = function () { loading = false; };
    document.head.appendChild(s);
  }
  window.SAFLEX_KAKAO_LOAD = load;
  /* 첫 화면이 다 뜬 뒤 미리 불러요. 그 전에 화면을 만지면 그때 바로 불러요. */
  function soon() { if (window.requestIdleCallback) requestIdleCallback(load, { timeout: 2500 }); else setTimeout(load, 1200); }
  if (document.readyState === 'complete') soon(); else window.addEventListener('load', soon);
  ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function once() { load(); window.removeEventListener(ev, once, true); }, { capture: true, passive: true });
  });
  /* 다른 코드가 SDK를 따로 불러도 패치가 걸리게 */
  var tries = 0, iv = setInterval(function () { patch(); if ((window.Kakao && window.Kakao.Share && window.Kakao.Share.__saflex) || ++tries > 40) clearInterval(iv); }, 500);
})();
