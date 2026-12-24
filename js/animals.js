/* 12띠 동물 그림 (직접 그린 SVG). ANIMAL_SVG(지지 번호 0~11) → SVG 문자열
 * 0 쥐, 1 소, 2 호랑이, 3 토끼, 4 용, 5 뱀, 6 말, 7 양, 8 원숭이, 9 닭, 10 개, 11 돼지
 */
(function () {
  'use strict';
  var INK = '#2b2622';
  function eyes(y, gap) {
    y = y || 54; gap = gap || 13;
    return '<circle cx="' + (50 - gap) + '" cy="' + y + '" r="4.2" fill="' + INK + '"/><circle cx="' + (50 + gap) + '" cy="' + y + '" r="4.2" fill="' + INK + '"/>' +
      '<circle cx="' + (51.4 - gap) + '" cy="' + (y - 1.6) + '" r="1.4" fill="#fff"/><circle cx="' + (51.4 + gap) + '" cy="' + (y - 1.6) + '" r="1.4" fill="#fff"/>';
  }
  function cheeks(y, gap) {
    y = y || 63; gap = gap || 22;
    return '<ellipse cx="' + (50 - gap) + '" cy="' + y + '" rx="6" ry="3.6" fill="#ff8a8a" opacity=".55"/><ellipse cx="' + (50 + gap) + '" cy="' + y + '" rx="6" ry="3.6" fill="#ff8a8a" opacity=".55"/>';
  }
  function smile(y) {
    y = y || 66;
    return '<path d="M45 ' + y + ' q5 5 10 0" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  }
  function head(c, r) { return '<circle cx="50" cy="56" r="' + (r || 30) + '" fill="' + c + '"/>'; }

  var A = [
    // 0 쥐
    '<circle cx="24" cy="30" r="15" fill="#aeb3bf"/><circle cx="76" cy="30" r="15" fill="#aeb3bf"/>' +
    '<circle cx="24" cy="30" r="9" fill="#f7b8c4"/><circle cx="76" cy="30" r="9" fill="#f7b8c4"/>' +
    head('#c3c7d1') + eyes(53) + cheeks(64) +
    '<circle cx="50" cy="63" r="3.6" fill="#f08aa0"/>' +
    '<path d="M30 64 h-12 M30 68 l-11 3 M70 64 h12 M70 68 l11 3" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>' + smile(68),
    // 1 소
    '<path d="M27 34 q-10 -14 -2 -24 q4 10 12 16z" fill="#f4e6c4"/><path d="M73 34 q10 -14 2 -24 q-4 10 -12 16z" fill="#f4e6c4"/>' +
    '<ellipse cx="18" cy="46" rx="11" ry="6" fill="#9b6a43" transform="rotate(-20 18 46)"/><ellipse cx="82" cy="46" rx="11" ry="6" fill="#9b6a43" transform="rotate(20 82 46)"/>' +
    head('#b07a4f') + '<ellipse cx="50" cy="70" rx="20" ry="13" fill="#f2d5b5"/>' + eyes(50) + cheeks(60, 24) +
    '<ellipse cx="43" cy="70" rx="2.6" ry="3.4" fill="#7a5233"/><ellipse cx="57" cy="70" rx="2.6" ry="3.4" fill="#7a5233"/>',
    // 2 호랑이
    '<circle cx="26" cy="32" r="11" fill="#f2a541"/><circle cx="74" cy="32" r="11" fill="#f2a541"/><circle cx="26" cy="32" r="5.5" fill="#fff3e0"/><circle cx="74" cy="32" r="5.5" fill="#fff3e0"/>' +
    head('#f2a541') +
    '<path d="M50 27 v10 M42 29 l2 8 M58 29 l-2 8" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M21 52 h8 M21 60 h7 M79 52 h-8 M79 60 h-7" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="68" rx="15" ry="10" fill="#fff3e0"/>' + eyes(52) + cheeks(62, 21) +
    '<path d="M46 63 h8 l-4 4z" fill="' + INK + '"/>' + smile(69),
    // 3 토끼
    '<ellipse cx="38" cy="20" rx="8" ry="20" fill="#f6efe8"/><ellipse cx="62" cy="20" rx="8" ry="20" fill="#f6efe8"/>' +
    '<ellipse cx="38" cy="21" rx="4" ry="14" fill="#f7b8c4"/><ellipse cx="62" cy="21" rx="4" ry="14" fill="#f7b8c4"/>' +
    head('#f6efe8') + '<circle cx="50" cy="56" r="30" fill="none" stroke="#e8ddd3" stroke-width="2"/>' + eyes(54) + cheeks(64) +
    '<path d="M47 62 h6 l-3 3z" fill="#f08aa0"/><path d="M50 65 v3 M50 68 q-4 3 -7 0 M50 68 q4 3 7 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>',
    // 4 용
    '<path d="M32 30 l-6 -18 l12 12z M68 30 l6 -18 l-12 12z" fill="#ffd166"/>' +
    '<path d="M38 27 l4 -9 l4 8 l4 -9 l4 9 l4 -8 l4 9" fill="#4fae76"/>' +
    head('#6cc28a') + '<ellipse cx="50" cy="69" rx="18" ry="11" fill="#bfe8c9"/>' + eyes(50) + cheeks(60, 24) +
    '<circle cx="44" cy="68" r="2.4" fill="#2f6e48"/><circle cx="56" cy="68" r="2.4" fill="#2f6e48"/>' +
    '<path d="M26 72 q-10 2 -14 -4 M74 72 q10 2 14 -4" stroke="#4fae76" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
    // 5 뱀
    '<ellipse cx="50" cy="54" rx="30" ry="27" fill="#b48ad8"/>' +
    '<circle cx="36" cy="36" r="3.5" fill="#9a6cc4"/><circle cx="50" cy="32" r="3.5" fill="#9a6cc4"/><circle cx="64" cy="36" r="3.5" fill="#9a6cc4"/>' +
    eyes(50, 12) + cheeks(60, 21) + smile(63) +
    '<path d="M50 70 v12 l-4 5 M50 82 l4 5" stroke="#e0443c" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
    // 6 말
    '<path d="M30 34 l-4 -18 l13 10z M70 34 l4 -18 l-13 10z" fill="#c98b55"/>' +
    '<ellipse cx="50" cy="58" rx="27" ry="32" fill="#c98b55"/>' +
    '<path d="M36 30 q8 -14 14 -2 q6 -12 14 2 q-6 8 -14 4 q-8 4 -14 -4z" fill="#5b3a24"/>' +
    '<ellipse cx="50" cy="76" rx="18" ry="12" fill="#e8bf94"/>' + eyes(52, 12) + cheeks(62, 21) +
    '<ellipse cx="44" cy="76" rx="2.6" ry="3.2" fill="#7a5233"/><ellipse cx="56" cy="76" rx="2.6" ry="3.2" fill="#7a5233"/>',
    // 7 양
    '<g fill="#fbf6ea" stroke="#e9dfc8" stroke-width="2"><circle cx="30" cy="34" r="13"/><circle cx="50" cy="26" r="14"/><circle cx="70" cy="34" r="13"/><circle cx="22" cy="54" r="12"/><circle cx="78" cy="54" r="12"/><circle cx="30" cy="74" r="12"/><circle cx="70" cy="74" r="12"/><circle cx="50" cy="80" r="12"/></g>' +
    '<ellipse cx="14" cy="50" rx="9" ry="5" fill="#e7c9a3" transform="rotate(25 14 50)"/><ellipse cx="86" cy="50" rx="9" ry="5" fill="#e7c9a3" transform="rotate(-25 86 50)"/>' +
    '<ellipse cx="50" cy="58" rx="22" ry="24" fill="#f1d9bb"/>' + eyes(55, 10) + cheeks(65, 17) + smile(68),
    // 8 원숭이
    '<circle cx="18" cy="54" r="11" fill="#9a6a43"/><circle cx="82" cy="54" r="11" fill="#9a6a43"/><circle cx="18" cy="54" r="6" fill="#f2cfa5"/><circle cx="82" cy="54" r="6" fill="#f2cfa5"/>' +
    head('#9a6a43') +
    '<path d="M50 44 q-6 -8 -14 -4 q-10 6 -6 20 q2 16 20 18 q18 -2 20 -18 q4 -14 -6 -20 q-8 -4 -14 4z" fill="#f2cfa5"/>' +
    eyes(55, 10) + cheeks(66, 17) + '<circle cx="47" cy="63" r="1.4" fill="' + INK + '"/><circle cx="53" cy="63" r="1.4" fill="' + INK + '"/>' + smile(69),
    // 9 닭
    '<path d="M36 30 q0 -14 8 -12 q2 -10 10 -6 q6 -6 10 4 q8 2 2 14z" fill="#e0443c"/>' +
    head('#fffaf2') + '<circle cx="50" cy="56" r="30" fill="none" stroke="#efe5d6" stroke-width="2"/>' + eyes(52) + cheeks(62, 21) +
    '<path d="M42 61 l8 -5 l8 5 l-8 6z" fill="#f6b73c"/>' +
    '<ellipse cx="50" cy="73" rx="4.5" ry="6" fill="#e0443c"/>',
    // 10 개
    head('#e7b77a') +
    '<path d="M24 34 q-14 4 -10 30 q2 8 10 4 q4 -16 6 -26z" fill="#8f5f3a"/><path d="M76 34 q14 4 10 30 q-2 8 -10 4 q-4 -16 -6 -26z" fill="#8f5f3a"/>' +
    '<ellipse cx="62" cy="46" rx="9" ry="8" fill="#d39a5a"/>' +
    '<ellipse cx="50" cy="69" rx="15" ry="10" fill="#f8e3c4"/>' + eyes(52) + cheeks(63, 21) +
    '<ellipse cx="50" cy="64" rx="5" ry="3.6" fill="' + INK + '"/>' + smile(70),
    // 11 돼지
    '<path d="M26 36 l-4 -16 l16 8z M74 36 l4 -16 l-16 8z" fill="#f29bb0"/>' +
    head('#f6b3c2') + eyes(50) + cheeks(60, 23) +
    '<ellipse cx="50" cy="66" rx="12" ry="8.5" fill="#f29bb0"/><ellipse cx="45.5" cy="66" rx="2.4" ry="3.4" fill="#c25d78"/><ellipse cx="54.5" cy="66" rx="2.4" ry="3.4" fill="#c25d78"/>'
  ];

  window.ANIMAL_SVG = function (i, label) {
    return '<svg viewBox="0 0 100 100" class="animal" role="img" aria-label="' + (label || '띠 동물') + '">' + A[((i % 12) + 12) % 12] + '</svg>';
  };
})();
