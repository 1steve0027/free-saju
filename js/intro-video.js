/* 첫 화면 전체화면 영상 팝업: AI 가상 여성이 생년월일·성별을 묻고, 입력값을 본 폼에 연결 */
(function () {
  'use strict';
  var pop = document.getElementById('introVideoPopup');
  if (!pop) return;
  var video = document.getElementById('introVideo');
  var birth = document.getElementById('introBirth8');
  var err = document.getElementById('introErr');
  var soundBtn = document.getElementById('introSound');
  var voiceAsk = document.getElementById('introVoiceAsk');
  var voiceOn = document.getElementById('introVoiceOn');
  var voiceOff = document.getElementById('introVoiceOff');
  var gender = '';
  var lastFocus = null;

  function plainHome() {
    var h = location.hash || '';
    return h === '' || h === '#form';
  }
  function seen() {
    try { return sessionStorage.getItem('sapflixIntroSeen') === '1'; } catch (e) { return false; }
  }
  function markSeen() {
    try { sessionStorage.setItem('sapflixIntroSeen', '1'); } catch (e) {}
  }
  function open() {
    if (!plainHome() || seen()) return;
    markSeen();
    lastFocus = document.activeElement;
    pop.hidden = false;
    window.__introPopupOpen = true;
    document.body.classList.add('locked');
    if (video) { video.muted = true; video.volume = 0.55; video.pause(); }
    if (voiceAsk) voiceAsk.hidden = false;
    if (soundBtn) soundBtn.hidden = true;
    if (voiceOn) setTimeout(function () { voiceOn.focus({ preventScroll: true }); }, 80);
  }
  function close(focusMain) {
    if (pop.hidden) return;
    pop.hidden = true;
    window.__introPopupOpen = false;
    document.body.classList.remove('locked');
    if (video) { video.pause(); }
    if (focusMain) {
      var mainBirth = document.getElementById('birth8');
      if (mainBirth) mainBirth.focus({ preventScroll: false });
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus({ preventScroll: true });
    }
  }
  function chooseVoice(on) {
    if (voiceAsk) voiceAsk.hidden = true;
    if (soundBtn) {
      soundBtn.hidden = false;
      soundBtn.textContent = on ? '🔊 소리 끄기' : '🔇 소리 켜기';
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (video) {
      video.muted = !on;
      video.volume = 0.55;
      video.currentTime = 0;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
    if (birth) setTimeout(function () { birth.focus({ preventScroll: true }); }, 120);
  }
  function setGender(g) {
    gender = g;
    pop.querySelectorAll('[data-intro-gender]').forEach(function (b) {
      var on = b.getAttribute('data-intro-gender') === g;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (err) err.textContent = '';
  }
  function digits(v) { return String(v || '').replace(/\D/g, '').slice(0, 8); }
  function submit() {
    var d = digits(birth && birth.value);
    if (d.length !== 8) {
      if (err) err.textContent = '생년월일 8자리를 입력해 주세요. 예) 19900515';
      if (birth) birth.focus();
      return;
    }
    if (!gender) {
      if (err) err.textContent = '남자인지 여자인지 골라 주세요.';
      return;
    }
    var mainBirth = document.getElementById('birth8');
    if (mainBirth) {
      mainBirth.value = d;
      mainBirth.dispatchEvent(new Event('input', { bubbles: true }));
      mainBirth.dispatchEvent(new Event('change', { bubbles: true }));
    }
    var radio = document.getElementById(gender === 'F' ? 'gF' : 'gM');
    if (radio) {
      radio.checked = true;
      radio.dispatchEvent(new Event('change', { bubbles: true }));
    }
    close(false);
    var form = document.getElementById('sajuForm');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () {
        if (form.requestSubmit) form.requestSubmit();
        else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      }, 250);
    }
  }

  if (voiceOn) voiceOn.addEventListener('click', function () { chooseVoice(true); });
  if (voiceOff) voiceOff.addEventListener('click', function () { chooseVoice(false); });
  pop.querySelectorAll('[data-intro-gender]').forEach(function (b) {
    b.addEventListener('click', function () { setGender(b.getAttribute('data-intro-gender')); });
  });
  if (birth) birth.addEventListener('input', function () {
    birth.value = digits(birth.value);
    if (err) err.textContent = '';
  });
  var go = document.getElementById('introGo');
  if (go) go.addEventListener('click', submit);
  pop.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target === birth) { e.preventDefault(); submit(); }
  });
  pop.querySelectorAll('[data-intro-close]').forEach(function (b) {
    b.addEventListener('click', function () { close(true); });
  });
  if (soundBtn && video) soundBtn.addEventListener('click', function () {
    video.muted = !video.muted;
    video.volume = 0.55;
    soundBtn.textContent = video.muted ? '🔇 소리 켜기' : '🔊 소리 끄기';
    soundBtn.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
    if (!video.muted) {
      video.currentTime = 0;
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
  });
  document.addEventListener('keydown', function (e) {
    if (!pop.hidden && e.key === 'Escape') close(true);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open);
  else open();
})();
