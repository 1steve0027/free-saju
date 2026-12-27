/* 큰 글씨 토글: 이 기기에만 저장 */
(function () {
  'use strict';
  var btn = document.getElementById('bigTextToggle');
  function apply(on) {
    document.documentElement.classList.toggle('big-text', on);
    if (btn) { btn.setAttribute('aria-pressed', on ? 'true' : 'false'); btn.textContent = on ? '🔎 큰 글씨 끄기' : '🔎 큰 글씨로 보기'; }
    try { localStorage.setItem('sapflixBigText', on ? '1' : '0'); } catch (e) {}
  }
  var saved = false;
  try { saved = localStorage.getItem('sapflixBigText') === '1'; } catch (e) {}
  apply(saved);
  if (btn) btn.addEventListener('click', function () { apply(!document.documentElement.classList.contains('big-text')); });
})();
