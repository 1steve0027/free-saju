/* 첫 화면 전체화면 영상 팝업: AI 가상 여성이 위로 인사를 하고, 입력값을 본 폼에 연결 */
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
  var panel = document.getElementById('introVideoPanel');
  var go = document.getElementById('introGo');
  var genderBtns = pop.querySelectorAll('[data-intro-gender]');
  var calBtns = pop.querySelectorAll('[data-intro-cal]');
  var leapWrap = document.getElementById('introLeapWrap');
  var leap = document.getElementById('introLeap');
  var hourSel = document.getElementById('introHour');
  var remember = document.getElementById('introSaveBirth');
  var savedGo = document.getElementById('introSavedGo');
  var savedBirth = null;
  try { savedBirth = JSON.parse(localStorage.getItem('saju-saved-birth') || 'null'); if (!savedBirth || !/^\d{8}$/.test(savedBirth.birth8 || '')) savedBirth = null; } catch (e) { savedBirth = null; }
  function hourLabel(h) { var ap = h === 0 ? '밤 12시' : h < 12 ? '오전 ' + h + '시' : h === 12 ? '낮 12시' : '오후 ' + (h - 12) + '시'; return h + '시 (' + ap + ')'; }
  if (hourSel) { for (var hi = 0; hi < 24; hi++) { var ho = document.createElement('option'); ho.value = String(hi); ho.textContent = '③ ' + hourLabel(hi); hourSel.appendChild(ho); } }
  var cal = 'solar';
  var closeBtns = pop.querySelectorAll('[data-intro-close]');
  var gender = '';
  var voiceChosen = false;
  var voicePlayed = false;
  if (video) { video.loop = false; video.removeAttribute('loop'); }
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
  function setInputEnabled(enabled) {
    if (birth) birth.disabled = !enabled;
    genderBtns.forEach(function (b) { b.disabled = !enabled; });
    calBtns.forEach(function (b) { b.disabled = !enabled; });
    if (leap) leap.disabled = !enabled;
    if (hourSel) hourSel.disabled = !enabled;
    if (remember) remember.disabled = !enabled;
    if (savedGo) savedGo.disabled = !enabled;
    if (go) go.disabled = !enabled;
    closeBtns.forEach(function (b) { b.hidden = !enabled; });
    if (panel) panel.setAttribute('aria-disabled', enabled ? 'false' : 'true');
    pop.classList.toggle('voice-pending', !enabled);
  }
  function open() {
    if (!plainHome() || seen() || window.__sharedLanding) return;
    markSeen();
    lastFocus = document.activeElement;
    voiceChosen = false;
    voicePlayed = false;
    setInputEnabled(false);
    if (savedBirth) {
      cal = savedBirth.calendar === 'lunar' ? 'lunar' : 'solar';
      calBtns.forEach(function (b) { var on = b.getAttribute('data-intro-cal') === cal; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      if (leapWrap) leapWrap.hidden = cal !== 'lunar';
      if (leap) leap.checked = !!savedBirth.leap;
      if (birth) birth.value = savedBirth.birth8;
      if (savedBirth.gender) { gender = savedBirth.gender; genderBtns.forEach(function (b) { var on = b.getAttribute('data-intro-gender') === gender; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
      if (hourSel && savedBirth.hour !== '' && savedBirth.hour !== null && savedBirth.hour !== undefined) hourSel.value = String(savedBirth.hour);
      if (remember) remember.checked = true;
      if (savedGo) savedGo.hidden = !(savedBirth.gender && savedBirth.hour !== '' && savedBirth.hour !== null && savedBirth.hour !== undefined);
      syncPreview();
    }
    pop.hidden = false;
    window.__introPopupOpen = true;
    document.body.classList.add('locked');
    if (video) { video.loop = false; video.muted = true; video.volume = 0.55; video.pause(); try { video.currentTime = 0; } catch (e) {} }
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
  function inIntroState() { try { return !!(history.state && history.state.view === 'intro'); } catch (e) { return false; } }
  var closeToMain = false;
  function requestClose() {
    if (inIntroState()) { closeToMain = true; history.back(); return; }
    close(true);
  }
  window.addEventListener('popstate', function () {
    if (pop.hidden) return;
    var toMain = closeToMain; closeToMain = false;
    close(toMain);
  });
  function chooseVoice(on) {
    if (voiceChosen) return;
    voiceChosen = true;
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('voice_choice', { voice_on: !!on, saved: !!savedBirth });
    setInputEnabled(true);
    if (voiceAsk) voiceAsk.hidden = true;
    if (soundBtn) {
      soundBtn.hidden = false;
      soundBtn.textContent = on ? '🔊 소리 끄기' : '🔇 소리 켜기';
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (video && !voicePlayed) {
      voicePlayed = true;
      video.loop = false;
      video.muted = !on;
      video.volume = 0.55;
      try { video.currentTime = 0; } catch (e) {}
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
    if (savedBirth && savedGo && !savedGo.hidden) setTimeout(function () { savedGo.focus({ preventScroll: true }); }, 120);
    else if (birth) setTimeout(function () { birth.focus({ preventScroll: true }); }, 120);
    /* 휴대폰 뒤로 가기는 사이트를 나가지 않고 이 팝업만 닫아요 */
    try { if (!inIntroState()) history.pushState({ view: 'intro' }, ''); } catch (e) {}
  }
  function setCal(c) {
    if (!voiceChosen) return;
    cal = c;
    calBtns.forEach(function (b) {
      var on = b.getAttribute('data-intro-cal') === c;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (leapWrap) leapWrap.hidden = c !== 'lunar';
    if (c !== 'lunar' && leap) leap.checked = false;
    if (err) err.textContent = '';
    syncPreview();
  }
  function setGender(g) {
    if (!voiceChosen) return;
    gender = g;
    genderBtns.forEach(function (b) {
      var on = b.getAttribute('data-intro-gender') === g;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (err) err.textContent = '';
  }
  function digits(v) { return String(v || '').replace(/\D/g, '').slice(0, 8); }
  var preview = document.getElementById('introPreview');
  function dateProblem(d) {
    var y = +d.slice(0, 4), m = +d.slice(4, 6), day = +d.slice(6, 8);
    if (y < 1901) return y + '년은 계산할 수 있는 범위(1901년 이후)를 벗어났어요. 생년월일을 다시 확인해 주세요.';
    if (m < 1 || m > 12) return m + '월은 없는 달이에요. 생년월일 8자리 중 달 부분을 다시 확인해 주세요.';
    var maxDay = cal === 'lunar' ? 30 : new Date(y, m, 0).getDate();
    if (day < 1 || day > maxDay) return m + '월 ' + day + '일은 없는 날짜예요. 생년월일 8자리 중 날 부분을 다시 확인해 주세요.';
    if (cal === 'solar') { var t = new Date(); var today = t.getFullYear() * 10000 + (t.getMonth() + 1) * 100 + t.getDate(); if (+d > today) return '아직 오지 않은 날짜예요. 태어난 날짜를 확인해 주세요.'; }
    return '';
  }
  function syncPreview() {
    if (!preview) return;
    var d = digits(birth && birth.value);
    if (d.length !== 8 || dateProblem(d)) { preview.textContent = ''; return; }
    preview.textContent = (cal === 'lunar' ? '음력 ' : '양력 ') + (+d.slice(0, 4)) + '년 ' + (+d.slice(4, 6)) + '월 ' + (+d.slice(6, 8)) + '일' + (cal === 'lunar' && leap && leap.checked ? ' (윤달)' : '') + '로 계산해요';
  }
  function submit() {
    if (!voiceChosen) { if (voiceOn) voiceOn.focus(); return; }
    var d = digits(birth && birth.value);
    if (d.length !== 8) {
      if (err) err.textContent = d.length === 6 ? '태어난 해를 네 자리로 넣어 주세요. 예) 1965년 8월 15일은 19650815' : '생년월일 8자리를 입력해 주세요. 예) 19900515';
      if (birth) birth.focus();
      return;
    }
    var problem = dateProblem(d);
    if (problem) {
      if (err) err.textContent = problem;
      if (birth) birth.focus();
      return;
    }
    if (!gender) {
      if (err) err.textContent = '남자인지 여자인지 골라 주세요.';
      return;
    }
    if (!hourSel || hourSel.value === '') {
      if (err) err.textContent = '태어난 시를 골라 주세요. 필수 입력이에요.';
      if (hourSel) hourSel.focus();
      return;
    }
    var mainBirth = document.getElementById('birth8');
    if (mainBirth) {
      mainBirth.value = d;
      mainBirth.dispatchEvent(new Event('input', { bubbles: true }));
      mainBirth.dispatchEvent(new Event('change', { bubbles: true }));
    }
    var calRadio = document.getElementById(cal === 'lunar' ? 'calL' : 'calS');
    if (calRadio) { calRadio.checked = true; calRadio.dispatchEvent(new Event('change', { bubbles: true })); }
    var mainLeapWrap = document.getElementById('leapWrap');
    if (mainLeapWrap) mainLeapWrap.hidden = cal !== 'lunar';
    var mainLeap = document.getElementById('leap');
    if (mainLeap) { mainLeap.checked = cal === 'lunar' && !!(leap && leap.checked); mainLeap.dispatchEvent(new Event('change', { bubbles: true })); }
    var mainHour = document.getElementById('hour');
    if (mainHour) { mainHour.value = hourSel.value; mainHour.dispatchEvent(new Event('change', { bubbles: true })); }
    var radio = document.getElementById(gender === 'F' ? 'gF' : 'gM');
    if (radio) {
      radio.checked = true;
      radio.dispatchEvent(new Event('change', { bubbles: true }));
    }
    var mainConsent = document.getElementById('saveBirthConsent');
    if (mainConsent && remember) mainConsent.checked = !!remember.checked;
    /* 결과에서 뒤로 가기 한 번이면 첫 화면으로 돌아가게 기록을 이어 써요 */
    try { if (inIntroState()) history.replaceState({ view: 'result' }, ''); } catch (e) {}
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

  if (video) video.addEventListener('ended', function () {
    video.pause();
    if (soundBtn) { soundBtn.textContent = '🔇 소리 켜기'; soundBtn.setAttribute('aria-pressed', 'false'); }
  });
  if (voiceOn) voiceOn.addEventListener('click', function () { chooseVoice(true); });
  if (voiceOff) voiceOff.addEventListener('click', function () { chooseVoice(false); });
  calBtns.forEach(function (b) {
    b.addEventListener('click', function () { setCal(b.getAttribute('data-intro-cal')); });
  });
  pop.querySelectorAll('[data-intro-gender]').forEach(function (b) {
    b.addEventListener('click', function () { setGender(b.getAttribute('data-intro-gender')); });
  });
  if (birth) birth.addEventListener('input', function () {
    birth.value = digits(birth.value);
    if (err) err.textContent = '';
    syncPreview();
  });
  if (leap) leap.addEventListener('change', syncPreview);
  if (go) go.addEventListener('click', submit);
  if (savedGo) savedGo.addEventListener('click', function () {
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('saved_birth_today', { from: 'intro' });
    submit();
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      var t = document.getElementById('r-today'), res = document.getElementById('result');
      if (t && res && !res.hidden) { clearInterval(iv); if (t._openFold) t._openFold(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      else if (tries > 40) clearInterval(iv);
    }, 250);
  });
  if (hourSel) hourSel.addEventListener('change', function () { if (err) err.textContent = ''; });
  pop.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target === birth) { e.preventDefault(); submit(); }
    if (e.key === 'Tab') {
      var focusable = Array.prototype.filter.call(
        pop.querySelectorAll('button:not([disabled]):not([hidden]), input:not([disabled]), select:not([disabled])'),
        function (el) { return el.offsetParent !== null; }
      );
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  pop.querySelectorAll('[data-intro-close]').forEach(function (b) {
    b.addEventListener('click', requestClose);
  });
  if (soundBtn && video) soundBtn.addEventListener('click', function () {
    video.muted = !video.muted;
    video.volume = 0.55;
    soundBtn.textContent = video.muted ? '🔇 소리 켜기' : '🔊 소리 끄기';
    soundBtn.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
    if (!video.muted && !video.ended && video.paused && voicePlayed) {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
  });
  document.addEventListener('keydown', function (e) {
    if (!pop.hidden && voiceChosen && e.key === 'Escape') requestClose();
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open);
  else open();
})();
