/* 홈 화면 바로가기 추가: Android/Chrome 설치 프롬프트 + iOS 안내 */
(function () {
  'use strict';
  var deferred = window.__deferredInstall || null;
  var btn = document.getElementById('installBtn');
  var footBtn = document.getElementById('installBtnFoot');
  var modal = document.getElementById('iosInstallModal');
  if (!btn && !footBtn) return;

  var standalone = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isSafari = isIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|NAVER|KAKAOTALK|Instagram/.test(ua);
  var inApp = /KAKAOTALK|Instagram|NAVER|FBAN|FBAV|Line\//.test(ua);

  function show(el, on) { if (el) el.hidden = !on; }
  function refresh() {
    var can = !standalone && (!!deferred || isIOS || inApp);
    show(btn, can);
    show(footBtn, !standalone);
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    window.__deferredInstall = e;
    refresh();
  });
  window.addEventListener('installready', function () {
    deferred = window.__deferredInstall;
    refresh();
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    standalone = true;
    refresh();
    closeModal();
  });

  var lastFocus=null;
  function openModal() {
    lastFocus=document.activeElement;
    if (!modal) return;
    var step = document.getElementById('iosInstallStep');
    if (step) {
      step.innerHTML = isSafari
        ? '아래 <b>공유 버튼</b>(⬆️)을 누르고<br><b>“홈 화면에 추가”</b>를 선택해 주세요.'
        : inApp
          ? (isIOS
            ? '지금은 앱 안에서 열려 있어요.<br>오른쪽 위 <b>⋯ 메뉴 → Safari로 열기</b> 후<br><b>공유 버튼 → “홈 화면에 추가”</b>를 선택해 주세요.'
            : '지금은 앱 안에서 열려 있어요.<br>오른쪽 위 <b>⋯ 메뉴 → 다른 브라우저로 열기(크롬)</b> 후<br><b>“홈 화면에 바로가기 추가”</b> 버튼을 다시 눌러 주세요.')
          : '브라우저 <b>⋮ 메뉴</b>에서<br><b>“홈 화면에 추가”</b> 또는 <b>“앱 설치”</b>를 선택해 주세요.';
    }
    modal.hidden = false;
    var c=modal.querySelector('[data-close]'); if(c) c.focus();
  }
  function closeModal() { if (modal) modal.hidden = true; if(lastFocus&&lastFocus.focus) lastFocus.focus(); }

  function onClick() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; refresh(); });
    } else if (isIOS || inApp) {
      openModal();
    } else {
      // 설치 프롬프트가 아직 안 온 Android/PC: 메뉴 안내
      openModal();
      var step = document.getElementById('iosInstallStep');
      if (step) step.innerHTML = '브라우저 <b>⋮ 메뉴</b>에서<br><b>“홈 화면에 추가”</b> 또는 <b>“앱 설치”</b>를 선택해 주세요.';
    }
  }
  if (btn) btn.addEventListener('click', onClick);
  if (footBtn) footBtn.addEventListener('click', onClick);
  if (modal) {
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeModal();});
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close')) closeModal();
    });
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  refresh();
})();
