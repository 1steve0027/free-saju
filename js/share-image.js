/* 결과 이미지 저장·공유 공용 처리
   인스타그램 등 인앱 브라우저에서는 비동기로 만든 뒤 navigator.share를 부르면
   사용자 동작으로 인정되지 않아 막히고, download 속성도 무시되는 경우가 많다.
   그래서 공유가 실패하면 미리보기 창을 띄워 길게 눌러 저장할 수 있게 한다. */
(function () {
  'use strict';

  function canvasToBlob(cv) {
    return new Promise(function (ok) {
      var done = false;
      function finish(b) { if (!done) { done = true; ok(b || null); } }
      try {
        if (cv.toBlob) cv.toBlob(function (b) { b ? finish(b) : finish(dataUrlBlob(cv)); }, 'image/png');
        else finish(dataUrlBlob(cv));
      } catch (e) { finish(dataUrlBlob(cv)); }
      setTimeout(function () { finish(dataUrlBlob(cv)); }, 3000);
    });
  }
  function dataUrlBlob(cv) {
    try {
      var url = cv.toDataURL('image/png');
      var parts = url.split(','), bin = atob(parts[1] || ''), arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: 'image/png' });
    } catch (e) { return null; }
  }
  function fontsReady() {
    if (!document.fonts || !document.fonts.ready) return Promise.resolve();
    return Promise.race([
      document.fonts.ready,
      new Promise(function (ok) { setTimeout(ok, 1500); })
    ]);
  }

  function showPreview(blob, name, title, text) {
    var old = document.getElementById('imgSaveOverlay');
    if (old) old.remove();
    var url = URL.createObjectURL(blob);
    var ov = document.createElement('div');
    ov.id = 'imgSaveOverlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-label', '결과 이미지 저장');
    ov.setAttribute('aria-modal','true');
    var lastFocus=document.activeElement;
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(5,3,20,.88);' +
      'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;overflow:auto';
    var img = document.createElement('img');
    img.src = url; img.alt = '결과 이미지';
    img.style.cssText = 'max-width:min(92vw,420px);max-height:62vh;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.5)';
    var hint = document.createElement('p');
    hint.textContent = '이미지를 길게 눌러 저장하거나, 아래 버튼을 눌러 주세요.';
    hint.style.cssText = 'color:#e9e4ff;font-size:15px;margin:0;text-align:center';
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;justify-content:center';
    function btn(label, primary) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      b.style.cssText = 'border:0;border-radius:999px;padding:13px 22px;font-size:16px;font-weight:700;cursor:pointer;' +
        (primary ? 'background:#7b5cff;color:#fff' : 'background:#2a2150;color:#e9e4ff');
      return b;
    }
    var file = null;
    try { file = new File([blob], name, { type: 'image/png' }); } catch (e) { /* 무시 */ }
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      var shareBtn = btn('공유하기', true);
      shareBtn.addEventListener('click', function () {
        // 버튼을 누른 그 순간 바로 불러야 인앱 브라우저에서도 허용된다
        navigator.share({ files: [file], title: title, text: text }).catch(function () { /* 취소·실패 시 미리보기 유지 */ });
      });
      row.appendChild(shareBtn);
    }
    var dl = document.createElement('a');
    dl.href = url; dl.download = name; dl.textContent = '이미지 다운로드';
    dl.style.cssText = 'border-radius:999px;padding:13px 22px;font-size:16px;font-weight:700;text-decoration:none;background:#2a2150;color:#e9e4ff';
    row.appendChild(dl);
    var close = btn('닫기', false);
    function closeOv(){document.removeEventListener('keydown',onKey);ov.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);if(lastFocus&&lastFocus.focus)lastFocus.focus();}
    function onKey(e){if(e.key==='Escape')closeOv();}
    document.addEventListener('keydown',onKey);
    close.addEventListener('click', closeOv);
    row.appendChild(close);
    ov.appendChild(img); ov.appendChild(hint); ov.appendChild(row);
    document.body.appendChild(ov);
    close.focus();
  }

  /* blobPromise: Promise<Blob|null>, toast: 메시지 표시 함수 */
  function saveImage(blobPromise, name, title, text, toast) {
    return Promise.resolve(blobPromise).then(function (blob) {
      if (!blob) { toast('이미지를 만들지 못했어요. 다시 눌러 주세요.'); return; }
      var file = null;
      try { file = new File([blob], name, { type: 'image/png' }); } catch (e) { /* 무시 */ }
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], title: title, text: text }).then(
          function () { toast(''); },
          function () { showPreview(blob, name, title, text); toast(''); });
      }
      showPreview(blob, name, title, text);
      toast('');
    }, function () { toast('이미지를 만들지 못했어요. 다시 눌러 주세요.'); });
  }

  window.SAJU_CANVAS_BLOB = canvasToBlob;
  window.SAJU_FONTS_READY = fontsReady;
  window.SAJU_SAVE_IMAGE = saveImage;
})();
