/* 관리자: 이상형 월드컵 추가·수정 (이 기기 localStorage 저장, 내보내기로 배포) */
(function () {
  'use strict';
  var KEY = 'saju-worldcup-override-v1';
  var $ = function (id) { return document.getElementById(id); };
  var list = [], sel = 0;
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function msg(t) { $('wcMsg').textContent = t; }
  function cur() { return list[sel]; }
  function grads() { return window.WORLDCUP_GRADS || []; }

  function thumb(it, cls) {
    var inner = it.img
      ? '<img src="' + esc(it.img) + '" alt="" loading="lazy" onerror="this.remove()">'
      : esc(it.e || '⭐');
    return '<span class="' + cls + '" style="background:' + esc(it.g) + '">' + inner + '</span>';
  }

  function renderPreview() {
    var w = cur(); if (!w) { $('wcPreview').innerHTML = ''; return; }
    var a = w.items[0] || { e: '⭐', t: '', g: grads()[0] };
    var b = w.items[1] || a;
    $('wcPreview').innerHTML =
      '<h3 style="margin:18px 0 8px">미리보기 (목록 카드)</h3>' +
      '<div class="wc-prev-card"><div class="wc-prev-thumb">' + thumb(a, 'wc-prev-i') + thumb(b, 'wc-prev-i') + '</div>' +
      '<div class="wc-prev-names"><span>' + esc(a.t) + '</span><span>' + esc(b.t) + '</span></div>' +
      '<div class="wc-prev-body"><b>' + esc(w.title) + '</b><p>' + esc(w.desc) + '</p>' +
      '<small>후보 ' + w.items.length + '개 · 분류 ' + esc(w.cat) + ' · 태그 ' + esc(w.tags) + '</small></div></div>';
  }

  function render() {
    if (!list.length) list = clone(window.WORLDCUP_DEFAULTS || []);
    if (sel >= list.length) sel = list.length - 1;
    if (sel < 0) sel = 0;
    var w = cur();
    $('wcSelect').innerHTML = list.map(function (x, i) {
      return '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>' +
        esc(x.title) + ' (후보 ' + x.items.length + '개)</option>';
    }).join('');
    $('wcCount').textContent = '월드컵 ' + list.length + '개 · 선택한 월드컵 후보 ' + w.items.length + '개';
    $('wcId').value = w.id; $('wcCat').value = w.cat; $('wcTitle').value = w.title;
    $('wcDesc').value = w.desc; $('wcTags').value = w.tags;
    $('wcItems').innerHTML = w.items.map(function (it, i) {
      var gopts = grads().map(function (g, gi) {
        return '<option value="' + gi + '"' + (g === it.g ? ' selected' : '') + '>배경색 ' + (gi + 1) + '</option>';
      }).join('');
      return '<div class="cp-item wc-item" data-i="' + i + '">' +
        '<div class="wc-item-head">' + thumb(it, 'wc-item-thumb') +
        '<b>' + (i + 1) + '번 후보</b>' +
        '<span class="wc-item-btns">' +
        '<button class="btn" type="button" data-act="up" title="위로">↑</button>' +
        '<button class="btn" type="button" data-act="down" title="아래로">↓</button>' +
        '<button class="btn" type="button" data-act="dup">복제</button>' +
        '<button class="btn" type="button" data-act="del">삭제</button></span></div>' +
        '<div class="wc-grid">' +
        '<label>이모지<input data-f="e" value="' + esc(it.e) + '" maxlength="16"></label>' +
        '<label>후보 이름<input data-f="t" value="' + esc(it.t) + '" maxlength="60"></label>' +
        '<label>배경색<select data-f="g">' + gopts + '</select></label>' +
        '</div>' +
        '<label>설명<input data-f="d" value="' + esc(it.d) + '" maxlength="160"></label>' +
        '<label>이미지 주소 (선택, https만 · 넣으면 이모지 대신 사진 표시)<input data-f="img" type="url" inputmode="url" value="' + esc(it.img || '') + '" placeholder="https://..."></label>' +
        '<label>사진 출처 주소 (선택, https만)<input data-f="src" type="url" inputmode="url" value="' + esc(it.src || '') + '" placeholder="https://..."></label>' +
        '</div>';
    }).join('');
    renderPreview();
  }

  function validate() {
    var ids = {};
    for (var i = 0; i < list.length; i++) {
      var w = list[i];
      if (!/^[a-z0-9][a-z0-9-]{0,40}$/.test(w.id)) throw new Error('"' + w.title + '" 주소 이름(id)은 영문 소문자·숫자·하이픈만 쓸 수 있어요.');
      if (ids[w.id]) throw new Error('주소 이름(id) "' + w.id + '"가 중복돼요.');
      ids[w.id] = 1;
      if (!w.title.trim()) throw new Error('월드컵 제목을 넣어 주세요.');
      if (w.items.length < 4) throw new Error('"' + w.title + '" 후보가 최소 4개는 있어야 해요. 지금 ' + w.items.length + '개예요.');
      var names = {};
      for (var j = 0; j < w.items.length; j++) {
        var it = w.items[j];
        if (!it.t.trim()) throw new Error('"' + w.title + '" ' + (j + 1) + '번 후보 이름을 넣어 주세요.');
        if (names[it.t.trim()]) throw new Error('"' + w.title + '"에 같은 후보 이름 "' + it.t + '"가 중복돼요.');
        names[it.t.trim()] = 1;
        if (it.img && !/^https:\/\/[^\s"'<>]+$/.test(it.img)) throw new Error('"' + it.t + '" 이미지 주소는 https 주소만 넣을 수 있어요.');
      }
    }
    var clean = window.sanitizeWorldcups ? window.sanitizeWorldcups(clone(list)) : null;
    if (!clean) throw new Error('입력 형식이 맞지 않는 항목이 있어요.');
    return clean;
  }
  function save() {
    var clean = validate();
    localStorage.setItem(KEY, JSON.stringify(clean));
    list = clean; render();
    return clean;
  }

  function newItem(n) {
    return { e: '⭐', t: '새 후보 ' + n, d: '', g: grads()[(n - 1) % grads().length], img: '', src: '' };
  }

  window.renderWorldcupAdmin = function () {
    list = window.getWorldcups ? window.getWorldcups() : clone(window.WORLDCUP_DEFAULTS || []);
    sel = 0; render();
  };

  document.addEventListener('DOMContentLoaded', function () { /* 스크립트가 본문 뒤라 바로 바인딩 */ });
  $('wcSelect').addEventListener('change', function () { sel = +this.value; render(); });
  [['wcId', 'id'], ['wcCat', 'cat'], ['wcTitle', 'title'], ['wcDesc', 'desc'], ['wcTags', 'tags']]
    .forEach(function (pair) {
      $(pair[0]).addEventListener('input', function () { cur()[pair[1]] = this.value; renderPreview(); });
    });
  $('wcItems').addEventListener('input', function (e) {
    var box = e.target.closest('.wc-item'); if (!box || !e.target.dataset.f) return;
    var it = cur().items[+box.dataset.i], f = e.target.dataset.f;
    it[f] = f === 'g' ? grads()[+e.target.value] : e.target.value;
    if (f === 'e' || f === 'img' || f === 'g') {
      var head = box.querySelector('.wc-item-thumb');
      if (head) head.outerHTML = thumb(it, 'wc-item-thumb');
    }
    renderPreview();
  });
  $('wcItems').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]'); if (!btn) return;
    var i = +btn.closest('.wc-item').dataset.i, items = cur().items, act = btn.dataset.act;
    if (act === 'del') {
      if (items.length <= 4) { msg('후보는 최소 4개는 있어야 해서 더 지울 수 없어요.'); return; }
      items.splice(i, 1);
    } else if (act === 'dup') {
      var c = clone(items[i]); c.t = c.t + ' (복제)'; items.splice(i + 1, 0, c);
    } else if (act === 'up' && i > 0) {
      items.splice(i - 1, 0, items.splice(i, 1)[0]);
    } else if (act === 'down' && i < items.length - 1) {
      items.splice(i + 1, 0, items.splice(i, 1)[0]);
    } else return;
    render();
  });
  $('wcAddItem').addEventListener('click', function () {
    cur().items.push(newItem(cur().items.length + 1)); render();
    var boxes = document.querySelectorAll('.wc-item');
    if (boxes.length) boxes[boxes.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('wcBulkAdd').addEventListener('click', function () {
    var lines = $('wcBulk').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    if (!lines.length) { msg('일괄 추가할 후보를 한 줄에 하나씩 넣어 주세요.'); return; }
    lines.forEach(function (line) {
      var p = line.split('|').map(function (s) { return s.trim(); });
      var it = newItem(cur().items.length + 1);
      if (p.length >= 3) { it.e = p[0] || '⭐'; it.t = p[1]; it.d = p.slice(2).join(' | '); }
      else if (p.length === 2) { it.t = p[0]; it.d = p[1]; }
      else it.t = p[0];
      cur().items.push(it);
    });
    $('wcBulk').value = ''; render();
    msg(lines.length + '개 후보를 추가했어요. 저장 버튼을 눌러야 적용돼요.');
  });
  $('wcAdd').addEventListener('click', function () {
    var n = list.length + 1, id = 'worldcup-' + n;
    while (list.some(function (w) { return w.id === id; })) { n++; id = 'worldcup-' + n; }
    list.push({
      id: id, cat: '라이프', title: '새 월드컵', desc: '둘 중 더 끌리는 쪽을 골라 보세요.', tags: '',
      items: [newItem(1), newItem(2), newItem(3), newItem(4),
              newItem(5), newItem(6), newItem(7), newItem(8)]
    });
    sel = list.length - 1; render();
  });
  $('wcDup').addEventListener('click', function () {
    var c = clone(cur()); c.title = c.title + ' (복제)';
    var base = c.id + '-copy', id = base, n = 2;
    while (list.some(function (w) { return w.id === id; })) { id = base + n; n++; }
    c.id = id; list.splice(sel + 1, 0, c); sel++; render();
  });
  $('wcDel').addEventListener('click', function () {
    if (list.length <= 1) { msg('월드컵이 최소 1개는 있어야 해요.'); return; }
    if (!confirm('"' + cur().title + '" 월드컵을 지울까요? 저장 전까지는 되돌릴 수 있어요(새로고침).')) return;
    list.splice(sel, 1); render();
  });
  $('wcMoveUp').addEventListener('click', function () {
    if (sel > 0) { list.splice(sel - 1, 0, list.splice(sel, 1)[0]); sel--; render(); }
  });
  $('wcMoveDown').addEventListener('click', function () {
    if (sel < list.length - 1) { list.splice(sel + 1, 0, list.splice(sel, 1)[0]); sel++; render(); }
  });
  $('wcSave').addEventListener('click', function () {
    try { save(); msg('저장했어요. 이 기기에서 사이트를 새로 열면 월드컵에 적용돼요.'); }
    catch (err) { msg(err.message); }
  });
  $('wcReset').addEventListener('click', function () {
    localStorage.removeItem(KEY);
    list = clone(window.WORLDCUP_DEFAULTS || []); sel = 0; render();
    msg('기본 월드컵으로 되돌렸어요.');
  });
  $('wcExport').addEventListener('click', function () {
    try {
      var clean = save();
      $('wcJson').value = JSON.stringify(clean, null, 2);
      if (navigator.clipboard) navigator.clipboard.writeText($('wcJson').value).catch(function () {});
      msg('내보냈어요. 복사된 JSON을 꼼꼼이에게 보내면 전체 방문자용으로 배포할 수 있어요.');
    } catch (err) { msg(err.message); }
  });
  $('wcImport').addEventListener('click', function () {
    try {
      var clean = window.sanitizeWorldcups(JSON.parse($('wcJson').value));
      if (!clean) throw new Error('형식이 맞지 않아요.');
      list = clean; sel = 0; save();
      msg('가져와서 저장했어요. 이 기기에서 사이트를 새로 열면 적용돼요.');
    } catch (err) { msg(err.message || '가져오지 못했어요.'); }
  });
  $('wcDownload').addEventListener('click', function () {
    try {
      var clean = save();
      var blob = new Blob([JSON.stringify(clean, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'worldcups.json'; a.click();
      URL.revokeObjectURL(a.href);
    } catch (err) { msg(err.message); }
  });
})();
