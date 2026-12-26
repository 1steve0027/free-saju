/* 단톡방 띠 배치도: 2~8명, 생년월일 없이 띠만으로 조합을 봐요.
 * 공유 링크(#g=)에는 입력한 이름과 띠 번호만 들어가요. 서버로 보내지 않아요. */
(function () {
  'use strict';
  var ANIMALS = ['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
  var EMOJI = ['🐭','🐮','🐯','🐰','🐲','🐍','🐴','🐑','🐵','🐔','🐶','🐷'];
  var box = document.getElementById('groupMembers');
  var tpl = document.getElementById('groupRowTpl');
  if (!box || !tpl) return;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function addRow(name, zodiac) {
    if (box.children.length >= 8) return;
    var row = tpl.content.firstElementChild.cloneNode(true);
    if (name) row.querySelector('input').value = name;
    if (zodiac !== undefined && zodiac !== null) row.querySelector('select').value = String(zodiac);
    row.querySelector('.group-del').addEventListener('click', function () {
      if (box.children.length <= 2) return;
      row.remove(); syncAdd();
    });
    box.appendChild(row); syncAdd();
  }
  function syncAdd() {
    var b = document.getElementById('groupAdd');
    if (b) b.disabled = box.children.length >= 8;
    Array.prototype.forEach.call(box.querySelectorAll('.group-del'), function (d) {
      d.disabled = box.children.length <= 2;
    });
  }
  function members() {
    return Array.prototype.map.call(box.children, function (row, i) {
      var name = row.querySelector('input').value.trim() || ('친구 ' + (i + 1));
      return { n: name.slice(0, 12), z: +row.querySelector('select').value };
    });
  }
  function encode(list) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(list))))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    return JSON.parse(decodeURIComponent(escape(atob(s))));
  }
  function render(list) {
    var pairs = [];
    for (var i = 0; i < list.length; i++) for (var j = i + 1; j < list.length; j++) {
      var rel = window.BRANCH_REL(list[i].z, list[j].z, 'year');
      pairs.push({ a: list[i], b: list[j], rel: rel });
    }
    var avg = pairs.reduce(function (s, p) { return s + p.rel.s; }, 0) / pairs.length;
    var score = Math.max(45, Math.min(98, Math.round(72 + avg * 1.6)));
    var sorted = pairs.slice().sort(function (x, y) { return y.rel.s - x.rel.s; });
    var best = sorted[0], worst = sorted[sorted.length - 1];
    var label = score >= 85 ? '찰떡 조합' : score >= 75 ? '케미 좋은 조합' : score >= 65 ? '무난하게 어울리는 조합' : '서로 배워 가는 조합';
    var chips = list.map(function (m) {
      return '<div class="group-chip"><span>' + EMOJI[m.z] + '</span><b>' + esc(m.n) + '</b><small>' + ANIMALS[m.z] + '띠</small></div>';
    }).join('');
    var rows = sorted.map(function (p) {
      return '<li><b>' + esc(p.a.n) + ' ' + EMOJI[p.a.z] + ' × ' + esc(p.b.n) + ' ' + EMOJI[p.b.z] + '</b> '
        + '<span class="group-rel">' + esc(p.rel.t) + '</span><br><small>' + esc(p.rel.d) + '</small></li>';
    }).join('');
    var el = document.getElementById('groupResult');
    el.innerHTML = '<div class="group-score"><small>우리 조합 점수</small><b>' + score + '점</b><span>' + label + '</span></div>'
      + '<div class="group-board">' + chips + '</div>'
      + '<p class="lead">가장 잘 맞는 짝은 <b>' + esc(best.a.n) + ' × ' + esc(best.b.n) + '</b>이에요. '
      + (worst.rel.s < 0 ? '조금 챙겨 줄 짝은 <b>' + esc(worst.a.n) + ' × ' + esc(worst.b.n) + '</b>이고, 작은 서운함은 바로 푸는 게 좋아요.' : '크게 부딪히는 짝은 없어요.')
      + '</p><ul class="group-pairs">' + rows + '</ul>'
      + '<p class="hint">띠만으로 본 가벼운 조합이에요. 정확한 궁합은 생년월일로 두 사람씩 봐 주세요.</p>'
      + '<a class="btn ghost full" href="./#matchForm">두 사람 궁합 정확히 보기</a>';
    el.hidden = false;
    document.getElementById('groupShareBox').hidden = false;
    try { history.replaceState(null, '', location.pathname + location.search + '#g=' + encode(list)); } catch (e) {}
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function shareUrl() {
    return 'https://free-saju.kro.kr/group.html?utm_source=group&utm_medium=share#g=' + encode(members());
  }
  function toast(msg) { document.getElementById('groupToast').textContent = msg; }
  document.getElementById('groupAdd').addEventListener('click', function () { addRow('', box.children.length % 12); });
  document.getElementById('groupRun').addEventListener('click', function () { render(members()); });
  document.getElementById('groupCopy').addEventListener('click', function () {
    var url = shareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast('링크를 복사했어요. 단톡방에 붙여넣어 보세요.'); },
        function () { toast('아래 링크를 길게 눌러 복사해 주세요: ' + url); });
    } else toast('아래 링크를 길게 눌러 복사해 주세요: ' + url);
  });
  document.getElementById('groupShare').addEventListener('click', function () {
    var url = shareUrl();
    var text = '우리 단톡방 띠 배치도, 몇 점일까? 👥';
    if (navigator.share) {
      navigator.share({ title: '단톡방 띠 배치도', text: text, url: url }).catch(function () {});
    } else {
      document.getElementById('groupCopy').click();
    }
  });
  /* 공유 링크로 들어오면 그 조합을 그대로 보여 줘요 */
  var m = /#g=([A-Za-z0-9_-]+)/.exec(location.hash || '');
  var loaded = null;
  if (m) {
    try {
      var list = decode(m[1]);
      if (Array.isArray(list) && list.length >= 2 && list.length <= 8 &&
          list.every(function (x) { return x && x.z >= 0 && x.z <= 11; })) loaded = list;
    } catch (e) {}
  }
  if (loaded) {
    loaded.forEach(function (x) { addRow(String(x.n || '').slice(0, 12), x.z); });
    render(members());
  } else {
    addRow('', 6); addRow('', 7); addRow('', 2);
  }
})();
