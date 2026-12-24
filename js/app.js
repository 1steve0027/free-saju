/* 화면 동작 */
(function () {
  'use strict';
  var S = window.Saju, T = window.SAJU_TEXT, C = window.SITE_CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var EL_KEYS = ['wood', 'fire', 'earth', 'metal', 'water'];
  var EL_NAME = T.element.map(function (e) { return e.name; });
  var PLACES = [
    ['서울', 126.98], ['인천', 126.71], ['경기 (수원)', 127.03], ['강원 (춘천)', 127.73], ['강원 (강릉)', 128.88],
    ['대전', 127.38], ['세종', 127.29], ['충북 (청주)', 127.49], ['충남 (천안)', 127.15], ['전북 (전주)', 127.15],
    ['광주', 126.85], ['전남 (목포)', 126.39], ['대구', 128.60], ['경북 (포항)', 129.37], ['부산', 129.08],
    ['울산', 129.31], ['경남 (창원)', 128.68], ['제주', 126.53], ['보정 안 함 (해외 등)', null]
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function opt(v, label, sel) { return '<option value="' + v + '"' + (sel ? ' selected' : '') + '>' + label + '</option>'; }
  function josa(word, a, b) { // 받침 여부로 조사 고르기
    var w = word.replace(/\([^)]*\)$/, '');
    var c = w.charCodeAt(w.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return word + b;
    return word + ((c - 0xAC00) % 28 ? a : b);
  }
  function ani(i) { return window.ANIMAL_SVG ? window.ANIMAL_SVG(i, S.ANIMALS[i]) : ''; }
  function gz(p) { return S.STEMS_HJ[p.stem] + S.BRANCHES_HJ[p.branch]; }
  function gzKo(p) { return S.STEMS_KO[p.stem] + S.BRANCHES_KO[p.branch]; }
  function stemEl(s) { return Math.floor(s / 2); }

  /* ---------- 입력 폼 준비 ---------- */
  function fillSelects() {
    var y = '', thisYear = new Date().getFullYear();
    y += opt('', '년', true);
    for (var i = Math.min(2049, thisYear); i >= 1901; i--) y += opt(i, i + '년');
    $('year').innerHTML = y;
    var m = opt('', '월', true);
    for (i = 1; i <= 12; i++) m += opt(i, i + '월');
    $('month').innerHTML = m;
    fillDays();
    var h = opt('', '모름', true);
    for (i = 0; i < 24; i++) h += opt(i, (i < 10 ? '0' : '') + i + '시');
    $('hour').innerHTML = h;
    var mi = '';
    for (i = 0; i < 60; i++) mi += opt(i, (i < 10 ? '0' : '') + i + '분');
    $('minute').innerHTML = mi;
    $('place').innerHTML = PLACES.map(function (p, k) { return opt(k, p[0], k === 0); }).join('');
  }
  function fillDays() {
    var cur = $('day').value;
    var y = +$('year').value || 2000, m = +$('month').value || 1;
    var lunar = $('calL').checked;
    var max = lunar ? 30 : new Date(y, m, 0).getDate();
    var d = opt('', '일', !cur);
    for (var i = 1; i <= max; i++) d += opt(i, i + '일', String(i) === cur);
    $('day').innerHTML = d;
  }
  function syncTime() { $('minute').disabled = $('hour').value === ''; }
  function syncCal() { $('leapWrap').hidden = !$('calL').checked; fillDays(); }

  /* ---------- 계산과 출력 ---------- */
  var last = null, monthData = [];

  function readForm() {
    var place = PLACES[+$('place').value];
    return {
      name: $('name').value.trim(),
      gender: $('gM').checked ? 'M' : 'F',
      calendar: $('calL').checked ? 'lunar' : 'solar',
      leap: $('calL').checked && $('leap').checked,
      year: $('year').value, month: $('month').value, day: $('day').value,
      hour: $('hour').value === '' ? null : +$('hour').value,
      minute: +$('minute').value,
      lon: place[1], placeIndex: +$('place').value,
      jasi: $('jSplit').checked ? 'split' : 'trad'
    };
  }

  function run(o, scroll) {
    $('err').textContent = '';
    if (!o.year || !o.month || !o.day) { $('err').textContent = '태어난 해, 달, 날을 모두 골라 주세요.'; return; }
    var r;
    try { r = S.calc(o); } catch (e) { $('err').textContent = e.message; return; }
    last = { o: o, r: r };
    render(o, r);
    $('result').hidden = false;
    if (scroll) $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function render(o, r) {
    var P = r.pillars, ds = P.day.stem, dsInfo = T.dayStem[ds];
    var counts = r.counts, total = counts.reduce(function (a, b) { return a + b; }, 0);
    var max = Math.max.apply(null, counts), min = Math.min.apply(null, counts);
    var strongEls = [], weakEls = [];
    counts.forEach(function (c, i) { if (c === max) strongEls.push(i); if (c === min) weakEls.push(i); });
    var weakest = weakEls[0];

    // 요약
    $('meCircle').className = 'me e' + stemEl(ds);
    $('meCircle').textContent = S.STEMS_HJ[ds];
    $('sumEyebrow').textContent = (o.name ? o.name + '님' : '나') + '의 타고난 기운';
    $('sumTitle').innerHTML = (o.name ? esc(o.name) + '님은 ' : '나는 ') + '<em>' + dsInfo.nature + '</em>의 사주';
    $('sumMeta').textContent = gzKo(P.day) + '(' + gz(P.day) + ')일주 · ' + r.animal + '띠 · ' + dsInfo.key;
    $('meAnimal').innerHTML = ani(P.year.branch);

    // 여덟 글자
    $('pillarTitle').textContent = (r.timeKnown ? '여덟 글자' : '여섯 글자 (시간 모름)');
    var order = [['hour', '시주'], ['day', '일주 (나)'], ['month', '월주'], ['year', '연주']];
    var idx = { year: 0, month: 1, day: 2, hour: 3 };
    var html = order.map(function (x) { return '<div class="head">' + x[1] + '</div>'; }).join('');
    html += order.map(function (x) {
      var g = r.tenGods[idx[x[0]]];
      return '<div class="god">' + (g ? g.stem : '') + '</div>';
    }).join('');
    html += order.map(function (x) {
      var p = P[x[0]];
      if (!p) return '<div class="tile empty">모름</div>';
      var e = stemEl(p.stem);
      return '<div class="tile e' + e + (x[0] === 'day' ? ' me-tile' : '') + '"><div class="hj">' + S.STEMS_HJ[p.stem] + '</div><div class="ko">' + S.STEMS_KO[p.stem] + ' · ' + S.ELEMENTS[e] + '</div></div>';
    }).join('');
    html += order.map(function (x) {
      var p = P[x[0]];
      if (!p) return '<div class="tile empty">모름</div>';
      var e = S.BRANCH_ELEMENT[p.branch];
      return '<div class="tile e' + e + '"><div class="hj">' + S.BRANCHES_HJ[p.branch] + '</div><div class="ko">' + S.BRANCHES_KO[p.branch] + ' · ' + S.ELEMENTS[e] + '</div></div>';
    }).join('');
    html += order.map(function (x) {
      var g = r.tenGods[idx[x[0]]];
      return '<div class="god">' + (g ? g.branch + '<br><small>지장간 ' + g.hidden.join('') + '</small>' : '') + '</div>';
    }).join('');
    $('pillars').innerHTML = html;

    var info = [];
    var s = r.solar, l = r.lunar;
    info.push('양력 ' + s.year + '년 ' + s.month + '월 ' + s.day + '일' + (l ? ' · 음력 ' + l.year + '년 ' + l.month + '월 ' + l.day + '일' + (l.intercalation ? ' (윤달)' : '') : ''));
    if (r.timeKnown) {
      var a = r.adjusted, pad = function (n) { return (n < 10 ? '0' : '') + n; };
      var dd = Date.UTC(a.year, a.month - 1, a.day) - Date.UTC(s.year, s.month - 1, s.day);
      var dayTag = dd < 0 ? '전날 ' : dd > 0 ? '다음 날 ' : '';
      var t = '태어난 시각 ' + pad(r.input.hour) + ':' + pad(r.input.minute);
      if (o.lon !== null) t += ' → ' + PLACES[o.placeIndex][0] + ' 기준 ' + dayTag + pad(a.hour) + ':' + pad(a.minute) + '로 보정';
      else if (a.hour !== r.input.hour || a.minute !== r.input.minute) t += ' → 표준시 ' + dayTag + pad(a.hour) + ':' + pad(a.minute);
      info.push(t);
    }
    info.push('절기 기준: ' + r.jie.prev.name + ' 이후 ~ ' + r.jie.next.name + ' 이전');
    r.notes.forEach(function (n) { info.push(n); });
    $('info').innerHTML = info.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');

    // 오행
    var sName = strongEls.map(function (i) { return EL_NAME[i] + '(' + S.ELEMENTS_HJ[i] + ')'; }).join('·');
    var wName = weakEls.map(function (i) { return EL_NAME[i] + '(' + S.ELEMENTS_HJ[i] + ')'; }).join('·');
    var title;
    if (max <= 2 && min >= 1) title = '다섯 기운이 고르게 있어요';
    else if (max <= 2) title = josa(wName, '이', '가') + ' 없고, 나머지는 고르게 있어요';
    else if (min === 0) title = josa(sName, '이', '가') + ' 강하고, ' + josa(wName, '이', '가') + ' 없어요';
    else title = josa(sName, '이', '가') + ' 강하고, ' + josa(wName, '이', '가') + ' 약해요';
    $('elTitle').textContent = title;
    var elColors = ['var(--wood)', 'var(--fire)', 'var(--earth)', 'var(--metal)', 'var(--water)'];
    $('bars').innerHTML = counts.map(function (c, i) {
      return '<div class="bar"><span><i class="dot" style="background:' + elColors[i] + '"></i>' + EL_NAME[i] + ' ' + S.ELEMENTS_HJ[i] + '</span><div class="track"><div class="fill" style="width:' + (total ? c / total * 100 : 0) + '%;background:' + elColors[i] + '"></div></div><b>' + c + '개</b></div>';
    }).join('');
    $('elStrong').textContent = max >= 3 ? T.element[strongEls[0]].strong : '어느 한 기운이 지나치게 몰리지 않은 편이에요.';
    var W = T.element[weakest];
    $('elWeak').textContent = W.weak;
    $('fills').innerHTML = [['채워 주는 색', W.color], ['채워 주는 음식', W.food], ['채워 주는 습관', W.habit], ['좋은 방향', W.dir]]
      .map(function (f) { return '<div><small>' + f[0] + '</small>' + f[1] + '</div>'; }).join('');

    // 쿠팡 추천
    renderShop(weakest);

    // 띠 동물 말풍선
    var yb = P.year.branch, nick = r.animal + '띠 ' + (o.name ? o.name + '님' : '친구');
    $('tip1').innerHTML = '<div class="ani">' + ani(yb) + '</div><div class="bubble">' + esc(nick) + ', 행운의 색은 <b>' + W.color + '</b>' + josa(W.color, '이에요', '예요').slice(W.color.length) + '. ' + W.habit.split(',')[0] + '부터 해 봐요!</div>';
    $('tip2').innerHTML = '<div class="ani">' + ani(yb) + '</div><div class="bubble">이제 10년마다 바뀌는 <b>대운</b>을 볼 차례예요. 지금 내가 어느 시기에 있는지 확인해 봐요!</div>';

    // 십신 별
    var godCount = {};
    r.tenGods.forEach(function (g, i) {
      if (!g) return;
      if (i !== 2) godCount[g.stem] = (godCount[g.stem] || 0) + 1;
      godCount[g.branch] = (godCount[g.branch] || 0) + 1;
    });
    var groupCount = {};
    T.groups.forEach(function (gr) { groupCount[gr.key] = gr.gods.reduce(function (a, n) { return a + (godCount[n] || 0); }, 0); });
    var gmax = Math.max.apply(null, T.groups.map(function (gr) { return groupCount[gr.key]; }));
    $('stars').innerHTML = T.groups.map(function (gr) {
      return '<div' + (gmax > 0 && groupCount[gr.key] === gmax ? ' class="top-star"' : '') + '><small>' + gr.label + '</small><b>' + groupCount[gr.key] + '</b><span>' + gr.name + '</span></div>';
    }).join('');
    renderTabs(o, dsInfo, groupCount);

    // 신년운
    renderYear(ds, counts);
    // 월운
    renderMonths(ds, counts);
    // 대운
    renderDaeun(r, s, counts);

  }

  function level(n) { return n >= 3 ? 'many' : n === 0 ? 'none' : 'mid'; }

  function renderTabs(o, dsInfo, gc) {
    var tp = T.topics;
    var tabs = [
      ['trait', '나의 성향', function () {
        return '<h3>타고난 성향</h3><p>' + dsInfo.trait + '</p><h3>강점과 주의할 점</h3><p>강점 · ' + dsInfo.strong + '<br>주의할 점 · ' + dsInfo.weak + '</p><h3>지칠 때의 나</h3><p>' + dsInfo.tired + '</p>';
      }],
      ['money', tp.money.title, function () {
        var t = '<p>' + tp.money.jae[level(gc.jae)] + '</p>';
        if (gc.sik >= 2) t += '<p>' + tp.money.sik + '</p>';
        if (gc.bi >= 3) t += '<p>' + tp.money.bi + '</p>';
        return t;
      }],
      ['relation', tp.relation.title, function () {
        var t = '<p>' + tp.relation.bi[level(gc.bi)] + '</p>';
        if (gc.in >= 2) t += '<p>' + tp.relation.in + '</p>';
        if (gc.sik >= 2) t += '<p>' + tp.relation.sik + '</p>';
        return t;
      }],
      ['love', tp.love.title, function () {
        var L = o.gender === 'M' ? tp.love.male : tp.love.female;
        var t = '<p>' + L[level(gc[L.star])] + '</p>';
        if (gc.sik >= 2) t += '<p>' + tp.love.sik + '</p>';
        return t;
      }],
      ['work', tp.work.title, function () {
        var t = '<p>' + tp.work.gwan[level(gc.gwan)] + '</p>';
        if (gc.sik >= 2) t += '<p>' + tp.work.sik + '</p>';
        if (gc.in >= 2) t += '<p>' + tp.work.in + '</p>';
        if (gc.jae >= 2) t += '<p>' + tp.work.jae + '</p>';
        return t;
      }]
    ];
    $('tabs').innerHTML = tabs.map(function (t, i) {
      return '<button type="button" role="tab" id="tab-' + t[0] + '" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + t[1] + '</button>';
    }).join('');
    function show(i) {
      Array.prototype.forEach.call($('tabs').children, function (b, k) { b.setAttribute('aria-selected', String(k === i)); });
      $('panel').innerHTML = tabs[i][2]();
    }
    $('tabs').onclick = function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i); };
    show(0);
  }

  // 그 시기의 글자가 부족한 기운을 채우면 +, 넘치는 기운을 더하면 -
  var GOOD = ['식신', '정재', '정관', '정인'], HARD = ['겁재', '상관', '편관'];
  function score(ds, counts, stem, branch) {
    var sc = 3;
    [stemEl(stem), S.BRANCH_ELEMENT[branch]].forEach(function (e) {
      if (counts[e] === 0) sc += 1; else if (counts[e] >= 3) sc -= 1;
    });
    var g = S.tenGod(ds, stem);
    if (GOOD.indexOf(g) >= 0) sc += 1; else if (HARD.indexOf(g) >= 0) sc -= 1;
    return Math.max(1, Math.min(5, sc));
  }
  function starStr(n) { return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); }

  function renderYear(ds, counts) {
    var Y = C.fortuneYear;
    var yp = S.calc({ calendar: 'solar', year: Y, month: 6, day: 15, hour: 12, minute: 0, lon: null }).pillars.year;
    var g = S.tenGod(ds, yp.stem), G = T.god[g];
    $('yearEyebrow').textContent = Y + ' ' + gzKo(yp) + '년(' + gz(yp) + ') 신년운';
    $('yearBadge').innerHTML = S.STEMS_HJ[yp.stem] + '<br>' + S.BRANCHES_HJ[yp.branch];
    $('yearAnimal').innerHTML = ani(yp.branch);
    $('yearTitle').textContent = G.title + '예요';
    var extra = '';
    var ye = stemEl(yp.stem), be = S.BRANCH_ELEMENT[yp.branch];
    if (counts[ye] === 0 || counts[be] === 0) extra = ' 올해는 부족했던 ' + EL_NAME[counts[ye] === 0 ? ye : be] + ' 기운이 들어와 빈자리를 채워 줘요.';
    else if (counts[ye] >= 3 || counts[be] >= 3) extra = ' 이미 강한 ' + EL_NAME[counts[ye] >= 3 ? ye : be] + ' 기운이 더해지니 무리하지 말고 쉬어 가세요.';
    $('yearText').textContent = G.text + extra;
    $('yearRate').textContent = '올해 흐름 ' + starStr(score(ds, counts, yp.stem, yp.branch));
  }

  function renderMonths(ds, counts) {
    var Y = C.fortuneYear;
    $('monthEyebrow').textContent = Y + ' 월별 운세';
    monthData = [];
    for (var m = 1; m <= 12; m++) {
      var p = S.calc({ calendar: 'solar', year: Y, month: m, day: 15, hour: 12, minute: 0, lon: null }).pillars.month;
      monthData.push({ m: m, p: p, god: S.tenGod(ds, p.stem), sc: score(ds, counts, p.stem, p.branch) });
    }
    $('months').innerHTML = monthData.map(function (d, i) {
      return '<button type="button" aria-pressed="' + (i === 0) + '" data-i="' + i + '"><small>' + d.m + '월</small><div class="mani">' + ani(d.p.branch) + '</div><b>' + gz(d.p) + '</b><span class="dots">' + '●●●●●'.slice(0, d.sc) + '</span></button>';
    }).join('');
    function show(i) {
      Array.prototype.forEach.call($('months').children, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
      var d = monthData[i], G = T.god[d.god];
      $('monthPanel').innerHTML = '<h3>' + d.m + '월 · ' + G.title + ' <span class="rate">' + starStr(d.sc) + '</span></h3><p>' + G.text + '</p><p class="hint">' + gzKo(d.p) + '월(' + gz(d.p) + ') · 절기로 달이 바뀌어 양력 달 초순은 앞 달의 기운이 이어져요.</p>';
    }
    $('months').onclick = function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i); };
    var now = new Date();
    show(now.getFullYear() === Y ? now.getMonth() : 0);
  }

  function renderDaeun(r, s, counts) {
    if (!r.daeun) { $('daeunLead').textContent = '성별을 고르면 대운을 볼 수 있어요.'; $('daeun').innerHTML = ''; $('daeunPanel').hidden = true; return; }
    $('daeunPanel').hidden = false;
    var now = new Date();
    var age = now.getFullYear() - s.year - ((now.getMonth() + 1 < s.month || (now.getMonth() + 1 === s.month && now.getDate() < s.day)) ? 1 : 0);
    $('daeunLead').textContent = '대운은 ' + r.daeun.startAge + '세 무렵부터 10년 단위로 바뀌어요. 칸을 누르면 그 시기의 풀이가 보여요.';
    var list = r.daeun.list, nowIdx = -1;
    list.forEach(function (d, i) { if (age >= d.age && age < d.age + 10) nowIdx = i; });
    $('daeun').innerHTML = list.map(function (d, i) {
      return '<button type="button" data-i="' + i + '" aria-pressed="false"' + (i === nowIdx ? ' class="is-now"' : '') + '>' +
        (i === nowIdx ? '<span class="nowtag">지금</span>' : '') +
        '<small>' + d.age + '~' + (d.age + 9) + '세</small><b>' + S.STEMS_HJ[d.stem] + '<br>' + S.BRANCHES_HJ[d.branch] + '</b><small>' + d.god + '</small></button>';
    }).join('');
    function show(i) {
      Array.prototype.forEach.call($('daeun').children, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
      var d = list[i], G = T.god[d.god];
      var se = stemEl(d.stem), be = S.BRANCH_ELEMENT[d.branch], note = '';
      if (counts[se] === 0 || counts[be] === 0) note = ' 부족한 ' + EL_NAME[counts[se] === 0 ? se : be] + ' 기운을 채워 주는 대운이에요.';
      else if (counts[se] >= 3 || counts[be] >= 3) note = ' 이미 강한 ' + EL_NAME[counts[se] >= 3 ? se : be] + ' 기운이 더해지니 지나치지 않게 조절하세요.';
      $('daeunPanel').innerHTML = '<h3>' + d.age + '~' + (d.age + 9) + '세 · ' + G.title + (i === nowIdx ? ' (지금)' : '') + '</h3><p>' + G.text + note + '</p><p class="hint">' + gzKo(d) + ' 대운(' + S.STEMS_HJ[d.stem] + S.BRANCHES_HJ[d.branch] + ') · ' + d.god + '</p>';
    }
    $('daeun').onclick = function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i); };
    show(nowIdx >= 0 ? nowIdx : 0);
  }

  var shopReq = 0;
  function productCard(it) {
    var img = it.image ? '<img src="' + esc(it.image) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '';
    var price = it.price ? '<span>' + Number(it.price).toLocaleString('ko-KR') + '원' + (it.rocket ? ' · 로켓배송' : '') + '</span>' : (it.desc ? '<span>' + esc(it.desc) + '</span>' : '');
    if (!it.url) return '<div class="prod off">' + img + '<b>' + esc(it.title) + '</b>' + price + '<em>링크 준비 중</em></div>';
    return '<a class="prod" href="' + esc(it.url) + '" target="_blank" rel="sponsored nofollow noopener">' + img + '<b>' + esc(it.title) + '</b>' + price + '<em>행운템 보러 가기</em></a>';
  }
  function renderShop(el) {
    var key = EL_KEYS[el], my = ++shopReq;
    var ph = document.querySelector('#cpBanner .banner-ph');
    var title = '부족한 ' + EL_NAME[el] + '(' + S.ELEMENTS_HJ[el] + ') 기운을 채워 줄 행운템';
    if ($('cpCtaSub')) $('cpCtaSub').textContent = '부족한 ' + EL_NAME[el] + '(' + S.ELEMENTS_HJ[el] + ') 기운, 행운의 색 ' + T.element[el].color + ' 아이템을 쿠팡에서 만나 보세요';
    $('disc1').textContent = C.coupang.disclosure;
    $('shopTitle').textContent = '나의 행운템';
    $('products').hidden = true;
    if (ph) ph.hidden = false;
    // 1) 직접 넣은 상품 링크
    var items = ((C.coupang.products && C.coupang.products[key]) || []).filter(function (it) { return it.url; });
    if (C.coupang.showProducts && items.length) {
      $('shopTitle').textContent = title;
      $('products').innerHTML = items.map(productCard).join('');
      $('products').hidden = false;
      if (ph) ph.hidden = true;
      return;
    }
    // 2) 쿠팡 파트너스 API (Cloudflare 서버 함수 _worker.js가 있어야 동작)
    if (!C.coupang.api || !window.fetch) return;
    fetch('api/coupang?el=' + key).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (my !== shopReq || !d || !d.ok || !d.items || !d.items.length) return;
      $('shopTitle').textContent = title;
      $('products').innerHTML = d.items.map(productCard).join('');
      $('products').hidden = false;
      if (ph) ph.hidden = true;
    }).catch(function () {});
  }

  /* ---------- 공유 링크 ---------- */
  function toQuery(o) {
    var q = new URLSearchParams();
    if (o.name) q.set('n', o.name);
    q.set('g', o.gender); q.set('c', o.calendar === 'lunar' ? (o.leap ? 'l1' : 'l') : 's');
    q.set('d', o.year + '-' + o.month + '-' + o.day);
    if (o.hour !== null) q.set('t', o.hour + '-' + o.minute);
    q.set('p', o.placeIndex); if (o.jasi === 'split') q.set('j', 's');
    return q.toString();
  }
  function fromQuery() {
    var q = new URLSearchParams(location.search);
    if (!q.get('d')) return false;
    var d = q.get('d').split('-');
    $('name').value = q.get('n') || '';
    (q.get('g') === 'M' ? $('gM') : $('gF')).checked = true;
    var c = q.get('c') || 's';
    (c.charAt(0) === 'l' ? $('calL') : $('calS')).checked = true;
    $('leap').checked = c === 'l1';
    $('year').value = d[0]; $('month').value = d[1]; syncCal(); $('day').value = d[2];
    if (q.get('t')) { var t = q.get('t').split('-'); $('hour').value = t[0]; $('minute').value = t[1]; }
    var p = +q.get('p'); if (p >= 0 && p < PLACES.length) $('place').value = p;
    if (q.get('j') === 's') $('jSplit').checked = true;
    syncTime();
    return true;
  }

  /* ---------- 시작 ---------- */
  document.title = C.siteName + ' | 무료 사주팔자 풀이';
  $('siteName').textContent = C.siteName;
  $('disc2').textContent = C.coupang.disclosure;
  fillSelects();
  syncTime();
  if (window.ANIMAL_SVG) $('zodiacStrip').innerHTML = S.ANIMALS.map(function (n, i) { return '<span title="' + n + '띠">' + ani(i) + '</span>'; }).join('');
  ['year', 'month'].forEach(function (id) { $(id).addEventListener('change', fillDays); });
  $('calS').addEventListener('change', syncCal);
  $('calL').addEventListener('change', syncCal);
  $('hour').addEventListener('change', syncTime);
  $('sajuForm').addEventListener('submit', function (e) {
    e.preventDefault();
    run(readForm(), true);
    if (last && !$('result').hidden) openModal();
  });

  /* ---------- 쿠팡 팝업 ---------- */
  var lastFocus = null;
  function openModal() {
    if (!C.coupang.popup) return;
    var r = last.r, counts = r.counts, min = Math.min.apply(null, counts), el = counts.indexOf(min);
    $('cpModalText').textContent = '사주풀이가 나왔어요. 부족한 ' + EL_NAME[el] + '(' + S.ELEMENTS_HJ[el] + ') 기운을 채워 줄 ' + (last.o.name ? last.o.name + '님의 ' : '나의 ') + '행운템을 확인해 보세요.';
    $('cpModalDisc').textContent = C.coupang.disclosure;
    if (C.coupang.popupLink) $('cpModalLink').href = C.coupang.popupLink;
    lastFocus = document.activeElement;
    $('cpModal').hidden = false;
    document.body.classList.add('locked');
    $('cpModalLink').focus();
  }
  function closeModal() {
    if ($('cpModal').hidden) return;
    $('cpModal').hidden = true;
    document.body.classList.remove('locked');
    $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $('cpModal').addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeModal(); });
  $('cpModalLink').addEventListener('click', function () { setTimeout(closeModal, 300); });
  document.addEventListener('keydown', function (e) {
    if ($('cpModal').hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') { // 팝업 안에서만 포커스 이동
      var f = $('cpModal').querySelectorAll('a,button'), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  $('againBtn').addEventListener('click', function () {
    $('name').value = ''; $('year').value = ''; $('month').value = ''; fillDays(); $('hour').value = ''; syncTime();
    $('result').hidden = true; $('form').scrollIntoView({ behavior: 'smooth' }); $('name').focus();
  });
  function resultUrl() { return location.origin + location.pathname + '?' + toQuery(last.o); }
  function copyLink(msg) {
    var url = resultUrl();
    var done = function () { $('toast').textContent = msg; };
    var show = function () { $('toast').textContent = '아래 링크를 길게 눌러 복사해 보내 주세요: ' + url; };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, show);
      else show();
    } catch (e) { show(); }
  }
  $('copyBtn').addEventListener('click', function () {
    if (last) copyLink('결과 링크를 복사했어요. 카톡이나 문자에 붙여넣어 보내 보세요.');
  });
  $('shareBtn').addEventListener('click', function () {
    if (!last) return;
    var r = last.r, nature = T.dayStem[r.pillars.day.stem].nature;
    var who = last.o.name ? last.o.name + '님은' : '나는';
    var data = {
      title: C.siteName + ' | 무료 사주팔자 풀이',
      text: who + ' ' + nature + '의 사주래요. 2027년 운세까지 무료로 볼 수 있어요. 너도 사주 봐 봐!',
      url: resultUrl()
    };
    if (navigator.share) {
      navigator.share(data).then(function () { $('toast').textContent = ''; }, function (e) {
        if (e && e.name === 'AbortError') return; // 사용자가 공유창을 닫음
        copyLink('공유창을 열 수 없어 링크를 복사했어요. 카톡이나 문자에 붙여넣어 보내 보세요.');
      });
    } else {
      copyLink('이 브라우저는 공유창이 없어 링크를 복사했어요. 카톡이나 문자에 붙여넣어 보내 보세요.');
    }
  });
  if (fromQuery()) run(readForm(), false);
})();
