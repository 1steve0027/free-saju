/* 홈 화면 바로가기 추가: Android/Chrome 설치 프롬프트 + iOS 안내 + 첫 화면 설치 유도 팝업 */
(function () {
  'use strict';
  var deferred = window.__deferredInstall || null;
  var btn = document.getElementById('installBtn');
  var footBtn = document.getElementById('installBtnFoot');
  var modal = document.getElementById('iosInstallModal');
  var popup = document.getElementById('installPopup');
  if (!btn && !footBtn && !popup) return;

  var standalone = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isSafari = isIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|NAVER|KAKAOTALK|Instagram/.test(ua);
  var inApp = /KAKAOTALK|Instagram|NAVER|FBAN|FBAV|Line\//.test(ua);
  var isMobile = /Android|iPhone|iPad|iPod/.test(ua) ||
    (navigator.maxTouchPoints > 0 && window.innerWidth <= 900);

  function show(el, on) { if (el) el.hidden = !on; }
  function refresh() {
    var can = !standalone && (!!deferred || isIOS || inApp);
    show(btn, can);
    show(footBtn, !standalone);
  }

  /* ---------- 첫 화면 설치 유도 팝업 ---------- */
  var NEVER_KEY = 'sajuInstallPopupNever';
  var SNOOZE_KEY = 'sajuInstallPopupSnoozeUntil';
  var DAY = 24 * 60 * 60 * 1000;
  var popupDone = false;      /* 이번 세션에서 더 이상 시도하지 않음 */
  var popupStepShown = false;
  var popupLastFocus = null;

  function storeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function storeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function popupSuppressed() {
    if (storeGet(NEVER_KEY) === '1') return true;
    var until = parseInt(storeGet(SNOOZE_KEY) || '0', 10);
    return until > Date.now();
  }
  function snooze(days) { storeSet(SNOOZE_KEY, String(Date.now() + days * DAY)); }
  function neverAgain() { storeSet(NEVER_KEY, '1'); }

  function otherModalOpen() {
    var cp = document.getElementById('cpModal');
    if (cp && !cp.hidden) return true;
    if (modal && !modal.hidden) return true;
    if (document.querySelector('.pk-popup-back')) return true;
    var intro = document.getElementById('introVideoPopup');
    if (intro && !intro.hidden) return true;
    return false;
  }
  function plainHome() {
    var h = location.hash || '';
    return h === '' || h === '#form';
  }
  function userBusy() {
    var a = document.activeElement;
    if (a && /INPUT|SELECT|TEXTAREA/.test(a.tagName || '')) return true;
    return window.scrollY > 400;
  }
  function popupEligible() {
    return !!popup && !popupDone && !standalone && !popupSuppressed() &&
      plainHome() && !document.hidden &&
      (!!deferred || isIOS || inApp || isMobile);
  }

  function stepHtml() {
    if (isSafari) return '아래 <b>공유 버튼</b>(⬆️)을 누르고<br><b>“홈 화면에 추가”</b>를 선택해 주세요.';
    if (inApp) return isIOS
      ? '지금은 앱 안에서 열려 있어요.<br>오른쪽 위 <b>⋯ 메뉴 → Safari로 열기</b> 후<br><b>공유 버튼 → “홈 화면에 추가”</b>를 선택해 주세요.'
      : '지금은 앱 안에서 열려 있어요.<br>오른쪽 위 <b>⋯ 메뉴 → 다른 브라우저로 열기(크롬)</b> 후<br><b>“홈 화면에 바로가기 추가”</b>를 눌러 주세요.';
    return '브라우저 <b>⋮ 메뉴</b>에서<br><b>“홈 화면에 추가”</b> 또는 <b>“앱 설치”</b>를 선택해 주세요.';
  }

  function openPopup() {
    if (!popupEligible() || otherModalOpen() || userBusy()) return false;
    popupDone = true;
    popupStepShown = false;
    var go = document.getElementById('installPopupGo');
    var step = document.getElementById('installPopupStep');
    if (step) { step.hidden = true; step.innerHTML = stepHtml(); }
    if (go) go.textContent = deferred ? '▶ 사플릭스 앱 설치하기' : '설치 방법 보기';
    popupLastFocus = document.activeElement;
    popup.hidden = false;
    window.__installPopupOpen = true;
    document.body.classList.add('locked');
    if (go) go.focus({ preventScroll: true });
    return true;
  }
  function closePopup() {
    if (!popup || popup.hidden) return;
    popup.hidden = true;
    window.__installPopupOpen = false;
    var cp = document.getElementById('cpModal');
    if (!cp || cp.hidden) document.body.classList.remove('locked');
    if (popupLastFocus && popupLastFocus.focus) popupLastFocus.focus({ preventScroll: true });
  }
  function dismissPopup() { snooze(3); closePopup(); } /* 닫기·나중에: 3일간 다시 안 띄움 */

  function tryPopup() {
    if (popupDone || !popup) return;
    if (window.__sharedLanding) { popupDone = true; return; } /* 공유받은 결과를 가리지 않아요 */
    if (standalone || popupSuppressed() || !plainHome()) { popupDone = true; return; }
    if (otherModalOpen()) { popupDone = true; return; } /* 쿠팡 팝업 등과 겹치거나 연달아 띄우지 않음 */
    if (userBusy()) { popupDone = true; return; }       /* 입력·읽기 중이면 이번 세션은 건너뜀 */
    if (deferred || isIOS || inApp || isMobile) { openPopup(); return; }
    /* 설치 프롬프트가 아직 안 온 경우: installready를 기다렸다가 한 번 더 시도 */
  }

  if (popup) {
    var goBtn = document.getElementById('installPopupGo');
    var neverBtn = document.getElementById('installPopupNever');
    popup.addEventListener('click', function (e) {
      if (e.target.closest('[data-install-close]')) dismissPopup();
    });
    if (neverBtn) neverBtn.addEventListener('click', function () { neverAgain(); closePopup(); });
    if (goBtn) goBtn.addEventListener('click', function () {
      if (deferred) {
        var d = deferred; deferred = null; window.__deferredInstall = null;
        d.prompt();
        d.userChoice.then(function (choice) {
          if (choice && choice.outcome === 'accepted') neverAgain();
          else snooze(7);
          closePopup(); refresh();
        }).catch(function () { snooze(3); closePopup(); refresh(); });
      } else if (!popupStepShown) {
        popupStepShown = true;
        var step = document.getElementById('installPopupStep');
        if (step) step.hidden = false;
        goBtn.textContent = '알겠어요';
      } else {
        dismissPopup();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (!popup || popup.hidden) return;
      if (e.key === 'Escape') { dismissPopup(); return; }
      if (e.key === 'Tab') {
        var f = popup.querySelectorAll('button:not([hidden])');
        if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    /* 쿠팡 팝업이 먼저 열리면 설치 팝업은 이번 세션에 띄우지 않음 (연속 팝업 방지) */
    var cpModal = document.getElementById('cpModal');
    if (cpModal && window.MutationObserver) {
      new MutationObserver(function () {
        if (!cpModal.hidden && popup.hidden) popupDone = true;
      }).observe(cpModal, { attributes: true, attributeFilter: ['hidden'] });
    }
    /* 첫 화면 진입 직후 한 번만 시도 */
    setTimeout(tryPopup, 1200);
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
    if (popup && !popup.hidden && deferred && !popupStepShown) {
      var g = document.getElementById('installPopupGo');
      if (g) g.textContent = '▶ 사플릭스 앱 설치하기';
    }
    /* 첫 시도 때 프롬프트가 늦게 도착한 경우에만, 진입 6초 안에 한 번 더 */
    if (popup && !popupDone && performance.now() < 6000) setTimeout(tryPopup, 600);
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    standalone = true;
    neverAgain();
    refresh();
    closeModal();
    closePopup();
  });

  var lastFocus = null;
  function openModal() {
    lastFocus = document.activeElement;
    if (!modal) return;
    var step = document.getElementById('iosInstallStep');
    if (step) step.innerHTML = stepHtml();
    modal.hidden = false;
    var c = modal.querySelector('[data-close]'); if (c) c.focus();
  }
  function closeModal() { if (modal) modal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }

  function onClick() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; refresh(); });
    } else {
      openModal();
    }
  }
  if (btn) btn.addEventListener('click', onClick);
  if (footBtn) footBtn.addEventListener('click', onClick);
  if (modal) {
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close')) closeModal();
    });
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  refresh();
})();
