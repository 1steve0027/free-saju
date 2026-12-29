/* 띠별 운세 페이지 공유: 받는 사람이 같은 띠 운세로 바로 들어오게 캠페인 주소로 보내요. */
(function () {
  'use strict';
  document.querySelectorAll('[data-share-page]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('fortune_share', { page: location.pathname.split('/').pop().replace('.html','') });
      var title = btn.getAttribute('data-title') || document.title;
      var text = btn.getAttribute('data-text') || title;
      var url = btn.getAttribute('data-url') || location.href;
      var label = btn.textContent;
      function done(msg) {
        btn.textContent = msg;
        setTimeout(function () { btn.textContent = label; }, 2200);
      }
      if (navigator.share) {
        navigator.share({ title: title, text: text, url: url }).catch(function () {});
        return;
      }
      var payload = text + '\n' + url;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).then(function () { done('링크를 복사했어요. 붙여넣어 보내 보세요.'); }, function () { done(url); });
      } else {
        var ta = document.createElement('textarea');
        ta.value = payload; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done('링크를 복사했어요. 붙여넣어 보내 보세요.'); }
        catch (e) { done(url); }
        ta.remove();
      }
    });
  });
})();
