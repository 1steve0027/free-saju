/* 화면 동작 */
(function () {
  'use strict';
  var S = window.Saju, T = window.SAJU_TEXT, C = window.SITE_CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var EL_KEYS = ['wood', 'fire', 'earth', 'metal', 'water'];
  var EL_NAME = T.element.map(function (e) { return e.name; });
  // 시도 → 시·군 (시청·군청 경도). 특별·광역시와 세종은 한 곳으로 계산해요.
  var REGIONS = [
    ['서울특별시', 126.98], ['부산광역시', 129.08], ['대구광역시', 128.60], ['인천광역시', 126.71],
    ['광주광역시', 126.85], ['대전광역시', 127.38], ['울산광역시', 129.31], ['세종특별자치시', 127.29],
    ['경기도', [['수원시', 127.03], ['성남시', 127.13], ['고양시', 126.83], ['용인시', 127.18], ['부천시', 126.77], ['안산시', 126.83], ['안양시', 126.95], ['남양주시', 127.22], ['화성시', 126.83], ['평택시', 127.11], ['의정부시', 127.04], ['시흥시', 126.80], ['파주시', 126.78], ['김포시', 126.72], ['광명시', 126.86], ['광주시', 127.26], ['군포시', 126.94], ['하남시', 127.21], ['오산시', 127.08], ['이천시', 127.44], ['안성시', 127.28], ['의왕시', 126.97], ['양주시', 127.05], ['구리시', 127.13], ['포천시', 127.20], ['동두천시', 127.06], ['과천시', 126.99], ['여주시', 127.64], ['양평군', 127.49], ['가평군', 127.51], ['연천군', 127.07]]],
    ['강원특별자치도', [['춘천시', 127.73], ['원주시', 127.92], ['강릉시', 128.88], ['동해시', 129.11], ['태백시', 128.99], ['속초시', 128.59], ['삼척시', 129.17], ['홍천군', 127.89], ['횡성군', 127.98], ['영월군', 128.46], ['평창군', 128.39], ['정선군', 128.66], ['철원군', 127.31], ['화천군', 127.71], ['양구군', 127.99], ['인제군', 128.17], ['고성군', 128.47], ['양양군', 128.62]]],
    ['충청북도', [['청주시', 127.49], ['충주시', 127.93], ['제천시', 128.19], ['보은군', 127.73], ['옥천군', 127.57], ['영동군', 127.78], ['증평군', 127.58], ['진천군', 127.44], ['괴산군', 127.79], ['음성군', 127.69], ['단양군', 128.37]]],
    ['충청남도', [['천안시', 127.15], ['공주시', 127.12], ['보령시', 126.61], ['아산시', 127.00], ['서산시', 126.45], ['논산시', 127.10], ['계룡시', 127.25], ['당진시', 126.65], ['금산군', 127.49], ['부여군', 126.91], ['서천군', 126.69], ['청양군', 126.80], ['홍성군', 126.66], ['예산군', 126.85], ['태안군', 126.30]]],
    ['전북특별자치도', [['전주시', 127.15], ['군산시', 126.74], ['익산시', 126.96], ['정읍시', 126.86], ['남원시', 127.39], ['김제시', 126.88], ['완주군', 127.16], ['진안군', 127.42], ['무주군', 127.66], ['장수군', 127.52], ['임실군', 127.28], ['순창군', 127.14], ['고창군', 126.70], ['부안군', 126.73]]],
    ['전라남도', [['목포시', 126.39], ['여수시', 127.66], ['순천시', 127.49], ['나주시', 126.71], ['광양시', 127.70], ['담양군', 126.99], ['곡성군', 127.29], ['구례군', 127.46], ['고흥군', 127.28], ['보성군', 127.08], ['화순군', 126.99], ['장흥군', 126.91], ['강진군', 126.77], ['해남군', 126.60], ['영암군', 126.70], ['무안군', 126.48], ['함평군', 126.52], ['영광군', 126.51], ['장성군', 126.78], ['완도군', 126.76], ['진도군', 126.26], ['신안군', 126.35]]],
    ['경상북도', [['포항시', 129.37], ['경주시', 129.22], ['김천시', 128.11], ['안동시', 128.73], ['구미시', 128.34], ['영주시', 128.62], ['영천시', 128.94], ['상주시', 128.16], ['문경시', 128.19], ['경산시', 128.74], ['의성군', 128.70], ['청송군', 129.06], ['영양군', 129.11], ['영덕군', 129.37], ['청도군', 128.73], ['고령군', 128.26], ['성주군', 128.28], ['칠곡군', 128.40], ['예천군', 128.45], ['봉화군', 128.73], ['울진군', 129.40], ['울릉군', 130.91]]],
    ['경상남도', [['창원시', 128.68], ['진주시', 128.11], ['통영시', 128.43], ['사천시', 128.06], ['김해시', 128.89], ['밀양시', 128.75], ['거제시', 128.62], ['양산시', 129.04], ['의령군', 128.26], ['함안군', 128.41], ['창녕군', 128.49], ['고성군', 128.32], ['남해군', 127.89], ['하동군', 127.75], ['산청군', 127.87], ['함양군', 127.73], ['거창군', 127.91], ['합천군', 128.17]]],
    ['제주특별자치도', [['제주시', 126.53], ['서귀포시', 126.56]]],
    ['해외 (보정 안 함)', null],
    ['국내·모름 (30분 보정)', 127.5]
  ];
  // 기본값: 국내에서 태어났지만 지역을 모르거나 안 고른 경우. 우리나라 가운데쯤인 동경 127.5도(30분 보정)를 써요.
  // 번호(순서)는 예전 공유 링크에서 쓰이므로 새 항목은 맨 뒤에 추가하고, 화면에서만 맨 위에 보여 줘요.
  var PLACE_DEFAULT = REGIONS.length - 1;
  // 예전 공유 링크의 장소 번호 → [시도, 시군]
  var LEGACY_PLACE = [[0, 0], [3, 0], [8, 0], [9, 0], [9, 2], [5, 0], [7, 0], [10, 0], [11, 0], [12, 0], [4, 0], [13, 0], [2, 0], [14, 0], [1, 0], [6, 0], [15, 0], [16, 0], [17, 0]];
  var SHORT = { '경기도': '경기', '강원특별자치도': '강원', '충청북도': '충북', '충청남도': '충남', '전북특별자치도': '전북', '전라남도': '전남', '경상북도': '경북', '경상남도': '경남', '제주특별자치도': '제주' };
  function regionSubs(r) { return Array.isArray(REGIONS[r][1]) ? REGIONS[r][1] : null; }
  function placeOf(r, c) {
    var subs = regionSubs(r);
    if (subs) { var x = subs[c] || subs[0]; return { label: SHORT[REGIONS[r][0]] + ' ' + x[0], lon: x[1] }; }
    return { label: r === PLACE_DEFAULT ? '국내 평균' : REGIONS[r][0].replace(/(특별시|광역시|특별자치시)$/, ''), lon: REGIONS[r][1] };
  }
  function fillPlace2(sel) {
    var subs = regionSubs(+$('place').value);
    $('place2').hidden = !subs;
    $('place2').innerHTML = subs ? subs.map(function (x, k) { return opt(k, x[0], k === (sel || 0)); }).join('') : '';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function opt(v, label, sel) { return '<option value="' + v + '"' + (sel ? ' selected' : '') + '>' + label + '</option>'; }
  function josa(word, a, b) { // 받침 여부로 조사 고르기 (으로/로는 ㄹ 받침도 '로')
    if (a === '이' && b === '가') { // 대명사 불규칙: 나가→내가, 너가→네가, 저가→제가
      if (word === '나') return '내가';
      if (word === '너') return '네가';
      if (word === '저') return '제가';
    }
    var w = word.replace(/\([^)]*\)$/, '');
    var c = w.charCodeAt(w.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return word + b;
    var batchim = (c - 0xAC00) % 28;
    if (a === '으로' && batchim === 8) return word + b;
    return word + (batchim ? a : b);
  }
  /* 오류가 난 칸을 빨갛게 표시해 어디를 고칠지 바로 보이게 해요 */
  function markField(id, bad) {
    var el = $(id); if (!el) return;
    el.classList.toggle('field-error', !!bad);
    if (bad) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    var box = el.closest ? el.closest('.field') : null;
    if (box) box.classList.toggle('field-error-box', !!bad);
  }
  function clearFieldErrors(scope) {
    Array.prototype.forEach.call(document.querySelectorAll((scope || '') + ' .field-error'), function (el) {
      el.classList.remove('field-error'); el.removeAttribute('aria-invalid');
    });
    Array.prototype.forEach.call(document.querySelectorAll((scope || '') + ' .field-error-box'), function (el) {
      el.classList.remove('field-error-box');
    });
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
    function hourLabel(hh) { var ap = hh === 0 ? '밤 12시' : hh < 12 ? '오전 ' + hh + '시' : hh === 12 ? '낮 12시' : '오후 ' + (hh - 12) + '시'; return hh + '시 (' + ap + ')'; }
    var h = opt('', '태어난 시 고르기 (필수)', true);
    for (i = 0; i < 24; i++) h += opt(i, hourLabel(i));
    $('hour').innerHTML = h;
    $('place').innerHTML = opt(PLACE_DEFAULT, REGIONS[PLACE_DEFAULT][0], true) +
      REGIONS.map(function (p, k) { return k === PLACE_DEFAULT ? '' : opt(k, p[0], false); }).join('');
    fillPlace2(0);
    ['mHour1', 'mHour2'].forEach(function (id) {
      var mh = opt('', '태어난 시간 모름 (선택)', true);
      for (var k = 0; k < 24; k++) mh += opt(k, hourLabel(k));
      $(id).innerHTML = mh;
    });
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
  function syncTime() {
    var unknown = $('hour').value === '';
    $('hourHint').textContent = unknown
      ? '태어난 시는 필수예요. 시를 골라야 여덟 글자로 정확히 풀어요.'
      : '태어난 시까지 넣었어요. 여덟 글자로 정확히 풀어요.';
    if (!unknown && $('hourErr')) $('hourErr').textContent = '';
    $('hourHint').classList.remove('warn');
  }
  function syncCal() { $('leapWrap').hidden = !$('calL').checked; fillDays(); }
  function isFutureDate(y, m, d, calendar, leap) {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    if (calendar === 'lunar') {
      try {
        var c = new window.KoreanLunarCalendar();
        if (!c.setLunarDate(y, m, d, !!leap)) return false;
        var s = c.getSolarCalendar();
        return new Date(s.year, s.month - 1, s.day) > today;
      } catch (e) { return y > today.getFullYear(); }
    }
    return new Date(y, m - 1, d) > today;
  }

  /* ---------- 계산과 출력 ---------- */
  var last = null, monthData = [];

  function readForm() {
    var pr = +$('place').value, pc = $('place2').hidden ? 0 : +$('place2').value, place = placeOf(pr, pc);
    return {
      name: $('name').value.trim(),
      gender: $('gM').checked ? 'M' : ($('gF').checked ? 'F' : ''),
      calendar: $('calL').checked ? 'lunar' : 'solar',
      leap: $('calL').checked && $('leap').checked,
      year: $('year').value, month: $('month').value, day: $('day').value,
      hour: $('hour').value === '' ? null : +$('hour').value,
      minute: $('minute').value === '' ? 0 : +$('minute').value,
      lon: place.lon, placeLabel: place.label, placeIndex: pr + '-' + pc,
      jasi: $('jSplit').checked ? 'split' : 'trad'
    };
  }

  function run(o, scroll, onDone, fromClick) {
    $('err').textContent = '';
    function fail(msg, focusId) {
      $('result').hidden = true; last = null;
      clearFieldErrors('#sajuForm');
      ['birthErr','genderErr','minuteErr','hourErr'].forEach(function(id){ if($(id)) $(id).textContent=''; });
      if (focusId) markField(focusId, true);
      var slot = focusId === 'birth8' ? $('birthErr') : focusId === 'gF' ? $('genderErr') : focusId === 'minute' ? $('minuteErr') : focusId === 'hour' ? $('hourErr') : null;
      if (slot) slot.textContent = msg;
      $('err').textContent = slot ? '' : msg;
      if (focusId) { $(focusId).focus({preventScroll:true}); $(focusId).scrollIntoView({block:'center'}); }
      else $('err').scrollIntoView({block:'center'});
    }
    var b8 = $('birth8').value.replace(/\D/g, '');
    if (b8 && b8.length !== 8) { fail(b8.length === 6 ? '태어난 해를 네 자리로 넣어 주세요. 예) 1965년 8월 15일은 19650815' : '생년월일은 8자리로 넣어 주세요. 예: 19900515', 'birth8'); return; }
    var y, m, d;
    if (b8.length === 8) { y = +b8.slice(0, 4); m = +b8.slice(4, 6); d = +b8.slice(6, 8); }
    else if (!o.year || !o.month || !o.day) { fail('생년월일 8자리를 넣어 주세요. 예: 19900515', 'birth8'); return; }
    else { y = +o.year; m = +o.month; d = +o.day; }
    if (y < 1901) { fail(y + '년은 계산할 수 있는 범위(1901년 이후)를 벗어났어요. 생년월일을 다시 확인해 주세요.', 'birth8'); return; }
    if (m < 1 || m > 12) { fail(m + '월은 없는 달이에요. 생년월일 8자리 중 달 부분을 다시 확인해 주세요.', 'birth8'); return; }
    var maxDay = o.calendar === 'lunar' ? 30 : new Date(y, m, 0).getDate();
    if (d < 1 || d > maxDay) { fail(m + '월 ' + d + '일은 없는 날짜예요. 생년월일 8자리 중 날 부분을 다시 확인해 주세요.', 'birth8'); return; }
    if (isFutureDate(y, m, d, o.calendar, o.leap)) { fail('아직 오지 않은 날짜예요. 태어난 날짜를 확인해 주세요.', 'birth8'); return; }
    if (!o.gender) { fail('성별을 골라 주세요. 10년 흐름 방향 계산에 필요해요.', 'gF'); return; }
    if (o.hour === null || o.hour === undefined || o.hour === '') { fail('태어난 시를 골라 주세요. 필수 입력이에요.', 'hour'); return; }
    o.year = y; o.month = m; o.day = d;
    if (!(o.minute >= 0 && o.minute <= 59)) { fail('태어난 분은 0~59 사이로 넣어 주세요.', 'minute'); return; }
    var r;
    try { r = S.calc(o); } catch (e) { fail(e.message, 'birth8'); return; }
    function showResult() {
      if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('saju_result', { from_click: !!fromClick });
      last = { o: o, r: r };
      render(o, r);
      $('result').hidden = false;
      try { if (!history.state || history.state.view !== 'result') history.pushState({ view: 'result' }, ''); } catch (e) {}
      fillMatchFromSaju(o);
      saveBirthIfConsented(o);
      renderShare(o, r); syncFab();
      if (onDone) onDone();
      if (scroll) $('result').scrollIntoView({ block: 'start' });
      // 쿠팡 팝업: 결과 버튼을 누른 경우에만 결과 표시 직후 바로 띄워요 (공유 링크 수신자는 제외)
      if (fromClick) openModal(); else hideLuckyCard();
    }
    if (!window.SAJU_LOADING || !window.SAJU_LOADING(
      '사주팔자를 풀어보는 중이에요',
      (o.hour === null || o.hour === undefined ? '여섯 글자의 기운을 모으고 있어요' : '여덟 글자의 기운을 모으고 있어요'),
      showResult
    )) {
      if (!window.SAJU_LOADING) showResult();
    }
  }

  /* 46 사주에서 본 내 정보를 궁합 첫 번째 사람 칸에 채워요 (비어 있을 때만) */
  function fillMatchFromSaju(o) {
    try {
      if (!$('mBirth1').value) {
        $('mBirth1').value = String(o.year) + ('0' + o.month).slice(-2) + ('0' + o.day).slice(-2);
        $('mCal1').value = o.calendar === 'lunar' ? 'lunar' : 'solar';
        $('mLeap1').checked = !!o.leap; syncMatchLeap();
      }
      if (!$('mName1').value && o.name) $('mName1').value = o.name;
      if (!$('mGender1').value && o.gender) $('mGender1').value = o.gender;
      if ($('mHour1').value === '' && o.hour !== null && o.hour !== undefined) $('mHour1').value = String(o.hour);
      syncMatchAdv();
    } catch (e) {}
  }
  /* 96 동의한 경우에만 생일·성별을 이 기기에 저장 */
  function saveBirthIfConsented(o) {
    try {
      var box = $('saveBirthConsent');
      if (!box || !box.checked) return;
      localStorage.setItem('saju-saved-birth', JSON.stringify({
        birth8: String(o.year) + ('0' + o.month).slice(-2) + ('0' + o.day).slice(-2),
        gender: o.gender, calendar: o.calendar, leap: !!o.leap,
        hour: (o.hour === null || o.hour === undefined) ? '' : o.hour, minute: o.minute || 0
      }));
      syncSavedBirth();
    } catch (e) {}
  }
  function syncSavedBirth() {
    var box = $('savedBirthBox'); if (!box) return;
    var v = null;
    try { v = JSON.parse(localStorage.getItem('saju-saved-birth') || 'null'); } catch (e) {}
    if (!v || !/^\d{8}$/.test(v.birth8 || '')) { box.hidden = true; return; }
    box.hidden = false;
    var y = +v.birth8.slice(0, 4), m = +v.birth8.slice(4, 6), d = +v.birth8.slice(6, 8);
    var star = '';
    try {
      var ds = S.calc({ calendar: v.calendar || 'solar', leap: !!v.leap, year: y, month: m, day: d, hour: v.hour === '' ? null : v.hour, minute: v.minute || 0, lon: 127.5, gender: v.gender });
      var t = todayKST();
      var tp = S.calc({ calendar: 'solar', year: t.y, month: t.m, day: t.d, hour: 12, minute: 0, lon: null }).pillars.day;
      star = ' 오늘 흐름은 ' + starStr(score(ds.pillars.day.stem, ds.counts, tp.stem, tp.branch)) + '예요.';
    } catch (e) {}
    $('savedBirthText').textContent = '저장된 생일 ' + y + '년 ' + m + '월 ' + d + '일.' + star;
    if ($('saveBirthConsent')) $('saveBirthConsent').checked = true;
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
    var orb = $('meOrbit');
    Array.prototype.slice.call(orb.querySelectorAll('.planet')).forEach(function (n) { n.remove(); });
    var PC = ['#33b877', '#ff5d47', '#f0b443', '#c3cbd6', '#4a7df0'];
    counts.forEach(function (c, i) {
      var a = (-90 + 72 * i) * Math.PI / 180, rad = i % 2 ? 108 : 122, sz = c ? 40 + Math.min(c, 4) * 6 : 36;
      var d = document.createElement('div');
      d.className = 'planet' + (c ? '' : ' zero') + (i === 2 || i === 3 ? ' dark' : '');
      d.style.cssText = '--pc:' + PC[i] + ';width:' + sz + 'px;height:' + sz + 'px;left:' + (135 + rad * Math.cos(a) - sz / 2).toFixed(1) + 'px;top:' + (135 + rad * Math.sin(a) - sz / 2).toFixed(1) + 'px';
      d.innerHTML = '<span>' + EL_NAME[i] + '<b>' + c + '</b></span>';
      orb.appendChild(d);
    });
    orb.setAttribute('aria-label', '나의 일간 ' + S.STEMS_HJ[ds] + ', 오행 ' + counts.map(function (c, i) { return EL_NAME[i] + ' ' + c + '개'; }).join(', '));
    $('sumEyebrow').textContent = (o.name ? o.name + '님' : '나') + '의 타고난 기운';
    $('sumTitle').innerHTML = (o.name ? esc(o.name) + '님은 ' : '나는 ') + '<em>' + dsInfo.nature + '</em>의 사주';
    $('sumMeta').textContent = (o.calendar === 'lunar' ? '음력 ' : '양력 ') + o.year + '년 ' + o.month + '월 ' + o.day + '일' + (o.leap ? ' (윤달)' : '') + (o.hour !== null && o.hour !== undefined ? ' · ' + o.hour + '시' : '') + ' 기준 · ' + r.animal + '띠 · ' + dsInfo.key;
    $('meAnimal').innerHTML = ani(P.year.branch);
    $('personTitle').textContent = (o.name ? o.name + '님은 ' : '나는 ') + '어떤 사람일까요?';
    var _t = todayKST(), _age = _t.y - r.solar.year - ((_t.m < r.solar.month || (_t.m === r.solar.month && _t.d < r.solar.day)) ? 1 : 0);
    var ageFocus = _age >= 50 ? '<h3>지금 나이대에 더 챙길 것</h3><p>건강 리듬과 수면을 먼저 지키고, 자녀·가족과는 기대보다 안부를 자주 나누는 편이 좋아요. 은퇴 뒤 일이나 취미는 작게 시작해 몸에 무리 없는 속도로 이어 가세요. 큰돈 결정은 가족과 한 번 더 확인하세요.</p>'
      : _age >= 40 ? '<h3>지금 나이대에 더 챙길 것</h3><p>일과 가족 사이에서 체력을 나누는 법이 중요해요. 건강검진과 비상금을 챙기고, 이직·투자처럼 큰 결정은 기록을 남기며 천천히 확인하세요.</p>'
      : _age >= 30 ? '<h3>지금 나이대에 더 챙길 것</h3><p>일에서 자리를 잡고 돈의 흐름을 만드는 시기예요. 저축 습관과 관계의 약속을 함께 챙기면 운이 더 단단해져요.</p>'
      : _age >= 19 ? '<h3>지금 나이대에 더 챙길 것</h3><p>배우고 시도하는 만큼 길이 열려요. 진로와 연애 모두 서두르기보다 경험을 쌓고, 돈은 작게라도 모으는 습관을 만드세요.</p>' : '';
    if (ageFocus) ageFocus = ageFocus.replace('</p>', ' 특히 부족한 ' + EL_NAME[weakest] + ' 기운은 ' + T.element[weakest].habit + ' 습관으로 채워 보세요.</p>');
    $('personBody').innerHTML = '<p>' + dsInfo.trait + '</p><h3>강점과 주의할 점</h3><p>강점 · ' + dsInfo.strong + '<br>주의할 점 · ' + dsInfo.weak + '</p><h3>지칠 때의 나</h3><p>' + dsInfo.tired + '</p>' + ageFocus;

    // 여덟 글자
    $('pillarTitle').textContent = (r.timeKnown ? '여덟 글자' : '여섯 글자 (시간 모름)');
    var order = [['hour', '태어난 시간'], ['day', '태어난 날 (나)'], ['month', '태어난 달'], ['year', '태어난 해']];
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
      return '<div class="tile e' + e + (x[0] === 'day' ? ' me-tile' : '') + '"><div class="hj">' + S.STEMS_HJ[p.stem] + '</div><div class="ko">' + S.STEMS_KO[p.stem] + ' · ' + EL_NAME[e] + ' 기운</div></div>';
    }).join('');
    html += order.map(function (x) {
      var p = P[x[0]];
      if (!p) return '<div class="tile empty">모름</div>';
      var e = S.BRANCH_ELEMENT[p.branch];
      return '<div class="tile e' + e + '"><div class="hj">' + S.BRANCHES_HJ[p.branch] + '</div><div class="ko">' + S.BRANCHES_KO[p.branch] + ' · ' + EL_NAME[e] + ' 기운</div></div>';
    }).join('');
    html += order.map(function (x) {
      var g = r.tenGods[idx[x[0]]];
      return '<div class="god">' + (g ? g.branch : '') + '</div>';
    }).join('');
    $('pillars').innerHTML = html;

    var info = [];
    var s = r.solar, l = r.lunar;
    info.push('양력 ' + s.year + '년 ' + s.month + '월 ' + s.day + '일' + (l ? ' · 음력 ' + l.year + '년 ' + l.month + '월 ' + l.day + '일' + (l.intercalation ? ' (윤달)' : '') : ''));
    if (r.timeKnown) {
      var a = r.adjusted, pad = function (n) { return (n < 10 ? '0' : '') + n; };
      var dd = Date.UTC(a.year, a.month - 1, a.day) - Date.UTC(s.year, s.month - 1, s.day);
      var dayTag = dd < 0 ? '전날 ' : dd > 0 ? '다음 날 ' : '';
      var corr = r.correctionMinutes || 0;
      var corrText = corr === 0
        ? (o.lon === null || o.lon === undefined ? '시간 보정 없이' : '보정할 시간이 없어')
        : (o.placeLabel || '태어난 곳') + ' 기준으로 약 ' + Math.abs(corr) + '분을 ' + (corr < 0 ? '빼고' : '더해');
      info.push('태어난 시각 ' + pad(r.input.hour) + ':' + pad(r.input.minute) + ' · ' + corrText + ' ' +
        dayTag + pad(a.hour) + ':' + pad(a.minute) + '으로 계산했어요.');
    }
    if (s.month <= 2 && r.sajuYear < s.year) info.push('입춘(2월 초) 전에 태어나 띠는 ' + r.animal + '띠로 봐요. 양력 연도와 띠가 다를 수 있어요.');
    if (!r.timeKnown) info.push('태어난 시간을 몰라 여섯 글자로 풀었어요. 시간을 넣으면 더 자세히 볼 수 있어요.');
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
    $('elStrong').textContent = max >= 3 ? T.element[strongEls[0]].strong : '한 기운으로 몰리지 않은 고른 사주예요.';
    var W = T.element[weakest];
    $('elWeak').innerHTML = esc(weakEls.length > 1
      ? weakEls.map(function (i) { return EL_NAME[i]; }).join('·') + ' 기운이 상대적으로 적어요. 위 행운템은 ' + EL_NAME[weakest] + ' 기운 기준으로 골랐어요.'
      : W.weak) + ' <a href="#shop">위 행운템 보기 →</a>';
    $('fills').innerHTML = [['채워 주는 색', W.color], ['채워 주는 음식', W.food], ['채워 주는 습관', W.habit], ['좋은 방향', W.dir]]
      .map(function (f) { return '<div><small>' + f[0] + '</small>' + f[1] + '</div>'; }).join('');

    // 쿠팡 추천
    renderShop(weakest, weakEls, counts);

    // 띠 동물 말풍선
    var yb = P.year.branch, nick = r.animal + '띠 ' + (o.name ? o.name + '님' : '친구');
    $('tip1').innerHTML = '<div class="ani">' + ani(yb) + '</div><div class="bubble">' + esc(nick) + ', 이제 오늘 하루의 흐름을 볼 차례예요. 아래 <b>오늘 운세</b>를 확인해 봐요!</div>';
    $('tip2').innerHTML = '<div class="ani">' + ani(yb) + '</div><div class="bubble">이제 10년마다 바뀌는 <b>큰 흐름</b>을 볼 차례예요. 지금 내가 어느 시기에 있는지 확인해 봐요!</div>';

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
      var gcN = groupCount[gr.key]; return '<div' + (gmax > 0 && gcN === gmax ? ' class="top-star"' : '') + '><small>' + gr.label.replace('의 별','') + '</small><b>' + gcN + '</b><span>' + (gcN >= 3 ? '강함' : gcN === 0 ? '적음' : '보통') + '</span></div>';
    }).join('');
    renderTabs(o, dsInfo, groupCount, r.solar);

    // 신년운
    renderYear(ds, counts, r.solar);
    // 월운
    renderMonths(ds, counts, r.solar);
    // 대운
    renderDaeun(r, s, counts);
    // 오늘의 운세
    var personSeed = [P.year, P.month, P.day, P.hour].filter(Boolean).reduce(function (a, x, i) { return a + (x.stem + 1) * (17 + i * 31) + (x.branch + 1) * (43 + i * 13); }, ds * 101 + counts.join('') * 7);
    renderToday(ds, counts, weakest, personSeed, r.solar);
    // 띠 궁합
    renderMatch(P.year.branch);
    renderFive(o, r, groupCount, strongEls, weakEls);
    renderYearAnswerTop();
    renderSpouseFace(o, r, groupCount, counts, strongEls, weakEls);
    /* 25 접힌 칸 핵심 한 줄 */
    var topGroups = T.groups.filter(function (gr) { return groupCount[gr.key] === gmax; });
    setFoldCore('r-stars', '가장 강한 성향: ' + topGroups.map(function (gr) { return gr.label.replace('의 별', ''); }).join('·') + ' ' + gmax + '개');
    setFoldCore('r-pillars', gzKo(P.day) + '일주 · ' + r.animal + '띠');
    setFoldCore('r-elements', '강한 기운 ' + strongEls.map(function (i) { return EL_NAME[i]; }).join('·') + ' · 약한 기운 ' + weakEls.map(function (i) { return EL_NAME[i]; }).join('·'));
    var grpCore = SAMHAP.filter(function (g) { return g.indexOf(P.year.branch) >= 0; })[0].filter(function (x) { return x !== P.year.branch; });
    setFoldCore('r-match', '잘 맞는 띠: ' + grpCore.map(function (i) { return S.ANIMALS[i] + '띠'; }).join('·'));
  }

  function level(n) { return n >= 3 ? 'many' : n === 0 ? 'none' : 'mid'; }

  /* S-6 미성년 판정은 2027년이 아니라 오늘 날짜 만 나이 기준 */
  function isMinorToday(birth) {
    if (!birth) return false;
    var by = typeof birth === 'object' ? birth.year : birth;
    var bm = typeof birth === 'object' ? (birth.month || 1) : 1;
    var bd = typeof birth === 'object' ? (birth.day || 1) : 1;
    var t = todayKST();
    var age = t.y - by - ((t.m < bm || (t.m === bm && t.d < bd)) ? 1 : 0);
    return age < 19;
  }

  /* 전환 1주차: 결과 첫 화면에서 2027 답(별점·한 줄·가장 좋은 달)을 한자표보다 먼저 보여 줘요 */
  function renderYearAnswerTop() {
    var box = $('yearAnswerTop'); if (!box || !lastYear) return;
    var best = monthData.slice().sort(function (a, b) { return b.sc - a.sc || a.m - b.m; })[0];
    $('yatEyebrow').textContent = lastYear.year + '년 답 먼저 보기';
    $('yatStars').textContent = starStr(lastYear.sc) + ' · ' + flowLabel(lastYear.sc);
    $('yatTitle').textContent = lastYear.title;
    $('yatBest').textContent = best ? '가장 좋은 달은 ' + best.m + '월 ' + starStr(best.sc) + ' · 자세한 풀이는 아래에 이어져요.' : '';
    box.hidden = false;
  }

  /* 핵심 5가지: 표 → 성격·장점 3가지 → 연애·인연 → 돈 그릇·잘 맞는 일 → 2027 한 줄 */
  function renderFive(o, r, gc, strongEls, weakEls) {
    var box = $('fiveBody'); if (!box) return;
    var P = r.pillars, ds = P.day.stem, info = T.dayStem[ds];
    var minor = isMinorToday(r.solar);
    var cols = [['year', '년주', '태어난 해'], ['month', '월주', '태어난 달'], ['day', '일주', '태어난 날 · 나'], ['hour', '시주', '태어난 시간']];
    var idx = { year: 0, month: 1, day: 2, hour: 3 };
    function cell(key, kind) {
      var p = P[key];
      if (!p) return '<td class="five-empty">모름</td>';
      var g = r.tenGods[idx[key]];
      if (kind === 'stem') return '<td' + (key === 'day' ? ' class="five-me"' : '') + '><b>' + S.STEMS_HJ[p.stem] + '</b><span>' + S.STEMS_KO[p.stem] + ' · ' + EL_NAME[stemEl(p.stem)] + '</span><small>' + (key === 'day' ? '나' : (g ? g.stem : '')) + '</small></td>';
      return '<td><b>' + S.BRANCHES_HJ[p.branch] + '</b><span>' + S.BRANCHES_KO[p.branch] + ' · ' + EL_NAME[S.BRANCH_ELEMENT[p.branch]] + '</span><small>' + (g ? g.branch : '') + '</small></td>';
    }
    var table = '<div class="five-table-wrap"><table class="five-table"><caption>' + (r.timeKnown ? '내 사주 여덟 글자' : '내 사주 여섯 글자 · 시주는 시간 모름') + '</caption><thead><tr><th scope="col">구분</th>' +
      cols.map(function (c) { return '<th scope="col">' + c[1] + '<small>' + c[2] + '</small></th>'; }).join('') +
      '</tr></thead><tbody><tr><th scope="row">천간</th>' + cols.map(function (c) { return cell(c[0], 'stem'); }).join('') +
      '</tr><tr><th scope="row">지지</th>' + cols.map(function (c) { return cell(c[0], 'branch'); }).join('') + '</tr></tbody></table></div>' +
      '<p class="five-note">일주의 천간 <b>' + S.STEMS_HJ[ds] + '(' + S.STEMS_KO[ds] + ')</b>' + josa(S.STEMS_KO[ds], '이', '가') + ' 나를 뜻해요. ' + (r.timeKnown ? '여덟 글자를 모두 계산했어요.' : '태어난 시간을 몰라 시주는 비워 두고 여섯 글자로 풀었어요. 시간을 넣으면 표가 완성돼요.') + '</p>';

    var strengths = info.strong.split(',').map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 3);
    while (strengths.length < 3) strengths.push(['꾸준함', '신뢰감', '회복력'][strengths.length]);
    var topKey = T.groups.slice().sort(function (a, b) { return gc[b.key] - gc[a.key]; })[0];
    var personality = '<p>' + esc(info.trait) + '</p><ol class="five-strengths">' +
      strengths.map(function (x, i) { return '<li><b>' + (i + 1) + '</b><span>' + esc(x) + '</span></li>'; }).join('') + '</ol>' +
      '<p class="five-note">강한 기운은 <b>' + strongEls.map(function (i) { return EL_NAME[i]; }).join('·') + '</b>, 가장 드러나는 성향은 <b>' + topKey.label + ' ' + gc[topKey.key] + '개</b>예요. 주의할 점: ' + esc(info.weak) + '.</p>';

    var love;
    if (minor) {
      love = '<p>' + (gc.bi >= 3 ? '친구들과 어울릴 때 힘이 나는 편이에요. 다만 경쟁심이 붙으면 가까운 친구와 부딪칠 수 있어, 이기려는 말은 한 번 참아 보세요.' : gc.bi === 0 ? '혼자서도 잘 지내는 편이라 친구에게 도움을 늦게 청해요. 막힐 때는 그날 안에 먼저 물어보면 관계가 더 편해져요.' : '친구와 거리를 알맞게 지키는 편이라 관계가 오래가요. 고마운 마음은 미루지 말고 말로 전해 보세요.') + '</p>' +
        '<p class="five-note">인연 스타일 · ' + (gc.sik >= 2 ? '말과 표현으로 분위기를 살리는 타입' : gc.in >= 2 ? '선배·어른의 도움을 잘 받는 타입' : '천천히 믿음을 쌓는 타입') + '</p>';
    } else {
      var L = o.gender === 'M' ? T.topics.love.male : T.topics.love.female;
      var style = gc.sik >= 2 ? '애정 표현이 풍부해 마음을 말과 행동으로 보여 주는 타입이에요.' : gc.in >= 2 ? '상대에게 기대고 챙김받을 때 마음이 열리는 타입이에요.' : gc.bi >= 3 ? '친구처럼 편하고 대등한 관계를 좋아하는 타입이에요.' : '천천히 믿음을 쌓으며 깊어지는 타입이에요.';
      love = '<p>' + esc(L[level(gc[L.star])]) + '</p><p>' + style + ' ' + esc(T.topics.love.tip) + '</p>' +
        '<p class="five-note">잘 맞는 상대 · ' + (o.gender === 'M' ? '생활 방식이 비슷하고 내 속도를 존중하는 사람' : '나를 존중하고 약속을 지키는 사람') + ' · 약한 ' + EL_NAME[weakEls[0]] + ' 기운을 편안하게 채워 주는 사람</p>';
    }

    var bowl, bowlText;
    if (minor) {
      bowl = gc.jae >= 3 ? '모으는 재미를 아는 용돈 그릇' : gc.sik >= 2 ? '재능으로 기회를 여는 용돈 그릇' : gc.jae === 0 ? '계획으로 채우는 용돈 그릇' : '균형 있게 쓰는 용돈 그릇';
      bowlText = gc.jae >= 3 ? '용돈 흐름을 읽는 감각이 있어요. 갖고 싶은 것은 목표 금액을 정해 모아 보세요.' : gc.jae === 0 ? '돈이 없다는 뜻이 아니에요. 자동 저축처럼 먼저 떼어 두는 습관이 그릇을 키워요.' : '버는 만큼 모으는 균형이 맞아요. 작은 지출을 기록하면 원하는 것을 더 빨리 모을 수 있어요.';
    } else if (gc.jae >= 3) { bowl = '흐름을 크게 타는 돈 그릇'; bowlText = '돈의 흐름을 읽는 감각이 좋아 기회가 크게 오갈 수 있어요. 들어온 날 일부를 먼저 떼어 두면 그릇이 새지 않아요.'; }
    else if (gc.sik >= 2 && gc.jae >= 1) { bowl = '재능으로 여는 돈 그릇'; bowlText = '잘하는 일을 수입으로 잇는 힘이 있어요. 부업이나 새 수입은 재능 하나로 작게 시작해 꾸준히 키우세요.'; }
    else if (gc.jae === 0) { bowl = '실력으로 채우는 돈 그릇'; bowlText = '재물의 별이 없다고 돈이 없는 사주는 아니에요. 실력을 먼저 쌓고 자동이체로 모으는 방식이 그릇을 단단하게 해요.'; }
    else { bowl = '차곡차곡 모으는 돈 그릇'; bowlText = '버는 만큼 모으는 균형 잡힌 흐름이에요. 큰 한 방보다 꾸준한 저축과 고정 지출 관리가 맞아요.'; }
    var apt = [];
    if (gc.sik >= 2) apt.push(minor ? '발표·글·콘텐츠처럼 표현하는 활동' : '기획·글·콘텐츠처럼 표현하는 일');
    if (gc.in >= 2) apt.push(minor ? '탐구·연구·상담처럼 배우는 분야' : '교육·연구·상담처럼 배우고 돕는 일');
    if (gc.jae >= 2) apt.push(minor ? '수학·경제처럼 숫자를 다루는 분야' : '영업·유통·재무처럼 숫자와 흐름을 다루는 일');
    if (gc.gwan >= 2) apt.push(minor ? '동아리·학생회처럼 체계 있는 활동' : '공직·관리직처럼 체계와 책임이 있는 일');
    if (gc.bi >= 3) apt.push(minor ? '팀 프로젝트처럼 함께 해내는 활동' : '팀을 이끌거나 내 이름으로 하는 일');
    if (!apt.length) apt.push(minor ? '좋아하는 과목을 깊게 파는 공부' : '한 분야에 집중해 결과물을 남기는 일');
    var money = '<p><b>' + bowl + '</b>이에요. ' + bowlText + '</p><p class="five-note">잘 맞는 ' + (minor ? '공부·활동' : '일') + ' · ' + apt.slice(0, 3).join(' / ') + '</p>' +
      (gc.bi >= 3 && !minor ? '<p class="five-note">돈이 사람과 엮이기 쉬우니 보증은 피하고 동업 조건은 문서로 남기세요.</p>' : '');

    var y = lastYear || { title: '2027년 흐름', sc: 3, year: C.fortuneYear };
    var action = ['새 시작을 작게라도 직접 여세요', '마음을 말과 표정으로 먼저 드러내세요', '생활 리듬과 돈의 자리를 먼저 잡으세요', '기준을 정하고 끊을 것은 끊으세요', '쉬는 시간과 배움을 먼저 채우세요'][weakEls[0]];
    var summary = '<p class="five-summary"><span>' + starStr(y.sc) + '</span> ' + esc(y.title) + ' — ' + action + '.</p>';

    var items = [
      ['사주 ' + (r.timeKnown ? '여덟' : '여섯') + ' 글자(년·월·일' + (r.timeKnown ? '·시주' : '주') + ')를 표로', table],
      ['타고난 성격과 장점 3가지', personality],
      [minor ? '친구·인연 스타일' : '연애·인연 스타일', love],
      [minor ? '용돈 그릇과 잘 맞는 공부·활동' : '돈 그릇과 잘 맞는 일', money],
      [y.year + '년 흐름 한 줄 요약', summary]
    ];
    box.innerHTML = items.map(function (it, i) {
      return '<article class="five-item"><div class="five-num" aria-hidden="true">' + (i + 1) + '</div><div class="five-content"><h3>' + it[0] + '</h3>' + it[1] + '</div></article>';
    }).join('');
  }

  /* 미래 남편·부인 얼굴 스타일: 각 16종, 배우자궁(일지)·배우자성·부족 오행으로 추천 */
  var SPOUSE_STYLES = {
    husband: [
      ['댄디 정장형','각진 턱선 · 또렷한 눈썹 · 단정한 이마','신뢰감 있고 반듯한 첫인상','단정·책임감·깔끔한 미소',3,'gwan'],
      ['부드러운 곰돌이형','둥근 얼굴형 · 처진 듯한 눈매 · 편안한 볼','포근하고 다정해 보이는 인상','다정·안정감·편안한 웃음',2,'in'],
      ['차가운 도시형','날렵한 코 · 얇은 입술 · 깊은 눈매','시크하지만 알고 보면 섬세한 인상','냉미남·집중력·깊은 눈빛',4,'gwan'],
      ['햇살 미소형','밝은 눈웃음 · 가지런한 치아 · 환한 이마','보는 사람까지 기분 좋아지는 인상','밝음·친근함·긍정 에너지',1,'sik'],
      ['지적인 안경형','얇은 안경이 잘 어울리는 얼굴 · 차분한 눈','공부·전문직 분위기가 나는 인상','지성·차분함·대화가 잘 통함',4,'in'],
      ['운동선수형','탄탄한 목선 · 건강한 피부 · 시원한 이목구비','활기차고 에너지가 넘치는 인상','건강미·추진력·솔직함',0,'bi'],
      ['예술가 감성형','부드러운 웨이브 머리 · 몽환적인 눈매','감수성이 풍부해 보이는 인상','감성·창의력·분위기',0,'sik'],
      ['CEO 카리스마형','넓은 이마 · 강한 눈빛 · 곧은 자세','리더십이 느껴지는 인상','결단력·포스·목표 지향',1,'gwan'],
      ['소년미 청량형','맑은 피부 · 동그란 눈 · 가벼운 미소','나이보다 어려 보이는 청량한 인상','청량·순수함·장난기',4,'sik'],
      ['중후한 신사형','깊은 눈매 · 정돈된 수염이 어울리는 턱선','무게감 있고 믿음직한 인상','중후함·배려·여유',2,'gwan'],
      ['연하남 귀염형','동그란 얼굴 · 반달 눈웃음 · 귀여운 볼','애교 있고 사랑스러운 인상','귀여움·애교·밝은 텐션',1,'sik'],
      ['모델 비율형','작은 얼굴 · 긴 목 · 선명한 윤곽','사진발이 잘 받는 세련된 인상','세련됨·비율·스타일',3,'jae'],
      ['동네 오빠형','편안한 눈매 · 자연스러운 피부 · 친근한 미소','오래 알던 사람 같은 편안한 인상','친근함·현실감·든든함',2,'bi'],
      ['카리스마 눈빛형','짙은 눈썹 · 강한 눈빛 · 선명한 콧대','한 번 보면 기억에 남는 인상','강렬함·집중력·매력',1,'gwan'],
      ['청순 서생형','맑은 눈 · 단정한 머리 · 부드러운 입매','깨끗하고 예의 바른 인상','청순·예의·섬세함',0,'in'],
      ['재물복 둥근형','복스러운 볼 · 둥근 코끝 · 여유 있는 미소','돈복과 인복이 있어 보이는 인상','복스러움·여유·인복',2,'jae']
    ],
    wife: [
      ['청순 첫사랑형','맑은 눈 · 자연스러운 피부 · 부드러운 입술','깨끗하고 순수해 보이는 인상','청순·맑음·첫사랑 분위기',4,'in'],
      ['우아한 여신형','긴 목선 · 또렷한 윤곽 · 고운 눈매','고급스럽고 우아한 인상','우아함·품격·차분한 미소',3,'gwan'],
      ['귀여운 볼살형','동그란 얼굴 · 볼살 · 반달 눈웃음','사랑스럽고 애교 있는 인상','귀여움·애교·밝은 에너지',2,'sik'],
      ['시크 도시녀형','날렵한 턱선 · 깊은 눈매 · 세련된 입매','도시적이고 쿨한 인상','시크·세련됨·자기관리',3,'gwan'],
      ['햇살 미소형','환한 눈웃음 · 밝은 피부 · 가지런한 치아','주변을 밝게 만드는 인상','밝음·친근함·긍정',1,'sik'],
      ['지적인 커리어형','얇은 안경이 어울리는 얼굴 · 또렷한 눈','전문적이고 똑똑해 보이는 인상','지성·능력·차분함',4,'in'],
      ['고전 한복미형','단아한 이마 · 부드러운 눈매 · 고운 입술','전통미와 단아함이 느껴지는 인상','단아함·고전미·예의',0,'in'],
      ['글래머러스형','풍성한 머리 · 선명한 이목구비 · 매력적인 미소','화려하고 매혹적인 인상','화려함·매력·자신감',1,'jae'],
      ['소녀 청량형','맑은 피부 · 동그란 눈 · 가벼운 미소','상큼하고 어려 보이는 인상','청량·상큼함·순수함',4,'sik'],
      ['엄마 같은 포근형','부드러운 얼굴형 · 따뜻한 눈매 · 편안한 볼','포근하고 챙겨줄 것 같은 인상','포근함·배려·안정감',2,'in'],
      ['모델 시크형','작은 얼굴 · 긴 목 · 선명한 윤곽','사진발 잘 받는 세련된 인상','비율·세련됨·스타일',3,'jae'],
      ['예술가 몽환형','부드러운 웨이브 · 몽환적인 눈매 · 옅은 미소','감성적이고 신비로운 인상','감성·신비로움·창의력',0,'sik'],
      ['건강미 활력형','탄력 있는 피부 · 시원한 눈매 · 밝은 표정','활기차고 건강한 인상','건강미·활력·솔직함',0,'bi'],
      ['카리스마 리더형','또렷한 눈빛 · 곧은 자세 · 선명한 눈썹','당당하고 리더십 있는 인상','당당함·결단력·포스',1,'gwan'],
      ['동네 누나형','편안한 눈매 · 자연스러운 미소 · 친근한 얼굴','오래 알던 사람 같은 편안한 인상','친근함·현실감·든든함',2,'bi'],
      ['재물복 복덩이형','복스러운 볼 · 둥근 코끝 · 여유 있는 미소','복과 인복이 있어 보이는 인상','복스러움·여유·인복',2,'jae']
    ]
  };
  window.SAJU_JOSA = josa; /* 위쪽 josa(받침 판별)를 그대로 써요 */
  function spouseCard(st, rank, score, label, genderKey, styleIndex) {
    return '<article class="spouse-card' + (rank === 1 ? ' spouse-top' : '') + '">' +
       '<img class="spouse-photo" src="media/spouse/' + genderKey + '-' + String(styleIndex + 1).padStart(2, '0') + '.jpg?v=20270101zzz123" alt="미래 ' + label + ' ' + esc(st[0]) + ' 실사 스타일" loading="lazy">' +
      '<div class="spouse-card-body"><div class="spouse-rank">' + (rank === 1 ? '1순위 추천' : rank + '순위') + '' + '</div>' +
      '<h3>미래 ' + label + ' · ' + esc(st[0]) + '</h3><p><b>얼굴 특징</b> ' + esc(st[1]) + '</p>' +
      '<p><b>분위기</b> ' + esc(st[2]) + '</p><p class="spouse-keys">' + esc(st[3]) + '</p></div></article>';
  }

  /* 홈 미리보기는 없애고 사주 결과에서 1·2순위만 보여줘요. */

  function renderSpouseFace(o, r, gc, counts, strongEls, weakEls) {
    var box = $('spouseBody'); if (!box) return;
    if (isMinorToday(r.solar)) {
      box.innerHTML = '<p class="five-note">미래 배우자 얼굴 스타일은 성인 사주 결과에서 추천해요. 지금은 친구·인연 스타일과 내 장점을 먼저 봐주세요.</p>';
      return;
    }
    var isWife = o.gender === 'M';
    var label = isWife ? '부인' : '남편';
    var list = isWife ? SPOUSE_STYLES.wife : SPOUSE_STYLES.husband;
    var spouseStarKey = isWife ? 'jae' : 'gwan';
    var spouseStarName = isWife ? '재물·배우자성' : '직장·배우자성';
    var dayBranch = r.pillars.day.branch;
    var dayBranchEl = S.BRANCH_ELEMENT[dayBranch];
    var scored = list.map(function (st, i) {
      var score = 52 + ((dayBranch * 7 + r.pillars.day.stem * 11 + i * 13) % 17);
      if (st[4] === weakEls[0]) score += 18;
      if (st[4] === dayBranchEl) score += 10;
      if (st[5] === spouseStarKey) score += 8 + Math.min(gc[spouseStarKey] || 0, 3) * 2;
      if ((gc[st[5]] || 0) >= 2) score += 6;
      if (counts && counts[st[4]] === 0) score += 5;
      return { st: st, i: i, score: Math.min(score, 97) };
    }).sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    var top = scored[0];
    var basis = '배우자궁인 일지 <b>' + S.BRANCHES_HJ[dayBranch] + '(' + S.BRANCHES_KO[dayBranch] + '·' + EL_NAME[dayBranchEl] + ')</b>, ' +
      spouseStarName + ' <b>' + (gc[spouseStarKey] || 0) + '개</b>, 부족한 <b>' + EL_NAME[weakEls[0]] + '</b> 기운을 함께 봤어요.';
    box.innerHTML =
      '<p class="spouse-basis">' + basis + '</p>' +
      spouseCard(top.st, 1, top.score, label, isWife ? 'wife' : 'husband', top.i) +
      '<div class="spouse-alts">' + spouseCard(scored[1].st, 2, scored[1].score, label, isWife ? 'wife' : 'husband', scored[1].i) + '</div>' +
      '<p class="five-note">만날 때의 힌트 · ' + esc(top.st[3]) + ' 같은 인상이 먼저 눈에 들어오면, 외모만 보지 말고 약속을 지키는지와 대화가 편한지를 함께 확인하세요.</p>' +
      '<p class="hint">얼굴 스타일은 사주 기운으로 본 인상 추천이며, 실제 배우자의 얼굴을 단정하지 않아요.</p>';
  }


  function renderTabs(o, dsInfo, gc, birthYear) {
    var minor = isMinorToday(birthYear);
    $('starsTitle').textContent = minor ? '친구·학업, 내 성향으로 보기' : '연애·재물, 내 성향으로 보기';
    $('jumpStars').textContent = minor ? '친구·학업' : '연애·재물';
    var tp = T.topics;
    var tabs = [
      ['money', tp.money.title, function () {
        var t = '<p>' + tp.money.jae[level(gc.jae)] + '</p>';
        if (gc.sik >= 2) t += '<p>' + tp.money.sik + '</p>';
        if (gc.bi >= 3) t += '<p>' + tp.money.bi + '</p>';
        return t + '<p class="callout">' + tp.money.tip + '</p>';
      }],
      ['relation', tp.relation.title, function () {
        var t = '<p>' + tp.relation.bi[level(gc.bi)] + '</p>';
        if (gc.in >= 2) t += '<p>' + tp.relation.in + '</p>';
        if (gc.sik >= 2) t += '<p>' + tp.relation.sik + '</p>';
        return t + '<p class="callout">' + tp.relation.tip + '</p>';
      }],
      ['love', tp.love.title, function () {
        var L = o.gender === 'M' ? tp.love.male : tp.love.female;
        var t = '<p>' + L[level(gc[L.star])] + '</p>';
        if (gc.sik >= 2) t += '<p>' + tp.love.sik + '</p>';
        return t + '<p class="callout">' + tp.love.tip + '</p>';
      }],
      ['work', minor ? '학업·진로운' : tp.work.title, function () {
        if (minor && tp.workMinor) {
          var w = tp.workMinor, t = '<p>' + w.gwan[level(gc.gwan)] + '</p>';
          if (gc.sik >= 2) t += '<p>' + w.sik + '</p>';
          if (gc.in >= 2) t += '<p>' + w.in + '</p>';
          if (gc.jae >= 2) t += '<p>' + w.jae + '</p>';
          return t + '<p class="callout">' + w.tip + '</p>';
        }
        var t = '<p>' + tp.work.gwan[level(gc.gwan)] + '</p>';
        if (gc.sik >= 2) t += '<p>' + tp.work.sik + '</p>';
        if (gc.in >= 2) t += '<p>' + tp.work.in + '</p>';
        if (gc.jae >= 2) t += '<p>' + tp.work.jae + '</p>';
        return t + '<p class="callout">' + tp.work.tip + '</p>';
      }]
    ];
    var tabOrder = { love: 0, money: 1, work: 2, relation: 3 };
    tabs.sort(function (a, b) { return tabOrder[a[0]] - tabOrder[b[0]]; });
    if (minor) tabs = tabs.filter(function (t) { return t[0] !== 'money' && t[0] !== 'love'; });
    $('tabs').innerHTML = tabs.map(function (t, i) {
      return '<button type="button" role="tab" id="tab-' + t[0] + '" aria-controls="panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-i="' + i + '">' + t[1] + '</button>';
    }).join('');
    function show(i, focus) {
      Array.prototype.forEach.call($('tabs').children, function (b, k) {
        b.setAttribute('aria-selected', String(k === i));
        b.tabIndex = k === i ? 0 : -1;
      });
      $('panel').setAttribute('aria-labelledby', 'tab-' + tabs[i][0]);
      $('panel').innerHTML = tabs[i][2]();
      if (focus) $('tabs').children[i].focus();
    }
    $('tabs').onclick = function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i); };
    $('tabs').onkeydown = function (e) {
      var cur = Array.prototype.indexOf.call($('tabs').children, document.activeElement);
      if (cur < 0) return;
      if (e.key === 'ArrowRight') show((cur + 1) % tabs.length, true);
      else if (e.key === 'ArrowLeft') show((cur + tabs.length - 1) % tabs.length, true);
    };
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
  /* 별점과 풀이 문구의 방향을 맞추는 공통 문장 */
  function flowLabel(sc) {
    return sc >= 5 ? '아주 좋은 흐름' : sc === 4 ? '좋은 흐름' : sc === 3 ? '무난한 흐름' : sc === 2 ? '조심하며 가는 흐름' : '쉬어 가는 흐름';
  }
  function flowText(sc, period) {
    var when = josa(period || '이 시기', '은', '는');
    if (sc >= 5) return when + ' 별 다섯 개로 흐름이 가장 좋아요. 준비해 둔 일을 시작하세요.';
    if (sc === 4) return when + ' 별 네 개로 흐름이 좋아요. 계획한 일을 순서대로 진행하세요.';
    if (sc === 3) return when + ' 별 세 개로 무난해요. 크게 벌이지 말고 하던 일을 이어 가세요.';
    if (sc === 2) return when + ' 별 두 개예요. 큰 결정과 새 약속은 서두르지 마세요.';
    return when + ' 별 한 개예요. 큰 결정은 미루고 쉬는 시간부터 잡으세요.';
  }

  var LOW_YEAR = {
    '비견': ['주변과 힘을 겨루기보다 내 자리를 지키는 해예요. 동업·공동 지출은 조건을 분명히 하세요.', ['공동 지출과 보증을 피하고 내 몫을 분명히 하세요.', '경쟁심이 사랑을 밀어내지 않게 상대 속도를 존중하세요.', '성과를 혼자 독차지하려 하기보다 역할을 나누세요.', '무리한 운동보다 규칙적인 수면으로 체력을 지키세요.']],
    '겁재': ['경쟁과 지출이 겹치기 쉬운 해예요. 큰돈 결정은 한 번 미루고 확인하세요.', ['충동구매와 빌려주는 돈을 줄이고 비상금을 지키세요.', '질투나 비교가 커지면 대화로 바로 풀어 주세요.', '남의 성과를 따라가기보다 내 기준을 세우세요.', '과로와 음주를 줄이고 회복 시간을 확보하세요.']],
    '식신': ['하고 싶은 일은 많지만 체력이 먼저 떨어질 수 있어요. 한 번에 하나씩 하세요.', ['즐거움을 위한 지출에 한도를 정해 두세요.', '편안함만 찾다 중요한 대화를 미루지 마세요.', '벌인 일을 줄이고 끝내는 일에 집중하세요.', '소화와 수면을 챙기며 무리한 일정을 피하세요.']],
    '상관': ['말과 아이디어가 앞서 오해가 생기기 쉬운 해예요. 중요한 결정은 적어 보고 전하세요.', ['새로운 제안에 바로 돈을 넣지 말고 검증하세요.', '직설적인 말이 상처가 되지 않게 한 번 쉬어 말하세요.', '윗사람과의 충돌을 피하고 기록을 남기세요.', '신경이 예민해질 때 쉬는 시간을 먼저 잡으세요.']],
    '편재': ['기회처럼 보이는 일이 많지만 변동도 큰 해예요. 조건을 확인하고 작게 시작하세요.', ['투자와 큰 구매는 분산하고 손절 기준을 정하세요.', '새 인연보다 지금 관계의 약속을 먼저 지키세요.', '일이 몰릴 때 우선순위를 정해 거절할 것은 거절하세요.', '이동이 많을수록 식사와 수면 리듬을 지키세요.']],
    '정재': ['계획이 흔들리기 쉬운 해예요. 새로 벌이지 말고 지금 가진 것을 지키세요.', ['고정비를 점검하고 자동이체를 정리하세요.', '현실 문제로 다투면 숫자와 약속을 차분히 나누세요.', '맡은 일을 꾸준히 마무리하면 신뢰가 쌓여요.', '앉아 있는 시간을 줄이고 가볍게 몸을 움직이세요.']],
    '편관': ['부담과 책임이 몰리기 쉬운 해예요. 혼자 끌어안지 말고 도움을 나누세요.', ['무리한 대출과 큰 계약은 피하고 여유를 남기세요.', '상대를 통제하려 하지 말고 경계를 존중하세요.', '급한 일부터 처리하고 무리한 약속은 줄이세요.', '스트레스 신호를 무시하지 말고 검진과 휴식을 챙기세요.']],
    '정관': ['규칙과 평가에서 실수가 드러나기 쉬운 해예요. 제출하기 전에 한 번 더 확인하세요.', ['세금·계약·서류 날짜를 미리 확인하세요.', '체면보다 솔직한 대화가 관계를 지켜 줘요.', '절차를 지키고 기록을 남기면 불이익을 줄일 수 있어요.', '긴장을 풀 시간을 일정에 넣어 두세요.']],
    '편인': ['생각이 많아 결정이 늦어질 수 있는 해예요. 혼자 고민만 하지 말고 작게 실행하세요.', ['공부·장비 지출은 실제 쓸 만큼만 하세요.', '마음을 숨기면 오해가 커지니 짧게라도 표현하세요.', '완벽한 준비보다 작은 완료를 쌓아 가세요.', '혼자 있는 시간과 사람 만나는 시간의 균형을 맞추세요.']],
    '정인': ['도움을 기다리다 기회를 놓칠 수 있는 해예요. 필요한 것은 직접 챙기세요.', ['지원금·환급·서류를 직접 확인해 챙기세요.', '기대만 하지 말고 원하는 것을 분명히 말하세요.', '배운 것을 업무에 바로 써먹어 보세요.', '몸이 보내는 작은 신호를 미루지 마세요.']]
  };
  var LOW_MONTH = {
    '비견': '주변과 비교하거나 힘을 겨루기 쉬운 달이에요. 공동 지출은 분명히 나누세요.',
    '겁재': '경쟁과 충동 지출이 겹치기 쉬운 달이에요. 큰돈 결정은 미루세요.',
    '식신': '무리하면 체력이 먼저 떨어지는 달이에요. 먹는 것과 쉬는 시간을 챙기세요.',
    '상관': '말이 앞서 오해가 생기기 쉬운 달이에요. 중요한 말은 적어 보고 전하세요.',
    '편재': '기회처럼 보이는 제안은 조건을 꼼꼼히 확인하세요. 시작은 작게 하세요.',
    '정재': '계획이 흔들리기 쉬운 달이에요. 새 지출보다 정리와 점검에 집중하세요.',
    '편관': '부담이 몰리기 쉬운 달이에요. 급한 일부터 하나씩 처리하세요.',
    '정관': '약속과 서류에서 실수가 나기 쉬운 달이에요. 제출 전 한 번 더 확인하세요.',
    '편인': '생각이 많아 결정이 늦어질 수 있는 달이에요. 가볍게 상의하고 작게 실행하세요.',
    '정인': '도움을 기다리기보다 스스로 챙기는 편이 나은 달이에요. 일정과 서류를 미리 확인하세요.'
  };
  /* 미성년자용 낮은 별점 연간 본문 (성인용 동업·투자 문구 대신) */
  var LOW_YEAR_MINOR = {
    '비견': '친구와 비교하거나 힘을 겨루기 쉬운 해예요. 내 몫과 약속은 분명히 하세요.',
    '겁재': '경쟁이 겹치고 용돈이 새기 쉬운 해예요. 큰 지출은 한 번 미루고 확인하세요.',
    '식신': '하고 싶은 일은 많지만 체력이 먼저 떨어질 수 있어요. 속도를 낮추면 오래 가요.',
    '상관': '말이 앞서 오해가 생기기 쉬운 해예요. 중요한 말은 적어 보고 전하세요.',
    '편재': '재미있어 보이는 일이 많지만 변동도 큰 해예요. 새로 벌이기보다 하던 일을 지키세요.',
    '정재': '계획이 흔들리기 쉬운 해예요. 용돈과 공부 습관을 지키는 쪽이 좋아요.',
    '편관': '부담이 몰리기 쉬운 해예요. 혼자 끌어안지 말고 어른이나 친구에게 나누세요.',
    '정관': '규칙과 평가에서 실수가 드러나기 쉬운 해예요. 제출 전 확인이 중요해요.',
    '편인': '생각이 많아 결정이 늦어질 수 있는 해예요. 혼자 고민만 하지 말고 작게 시작하세요.',
    '정인': '도움을 기다리다 기회를 놓칠 수 있는 해예요. 스스로 챙기는 준비가 필요해요.'
  };
  var LOW_MONTH_MINOR = {
    '비견': '친구와 비교하거나 힘을 겨루기 쉬운 달이에요. 약속은 분명히 하세요.',
    '겁재': '경쟁과 충동 지출이 겹치기 쉬운 달이에요. 용돈 지출은 미루세요.',
    '식신': '무리하면 체력이 먼저 떨어지는 달이에요. 먹는 것과 쉬는 시간을 챙기세요.',
    '상관': '말이 앞서 오해가 생기기 쉬운 달이에요. 중요한 말은 적어 보고 전하세요.',
    '편재': '재미있어 보이는 일은 조건을 확인하세요. 새로 벌이기보다 하던 일을 지키세요.',
    '정재': '계획이 흔들리기 쉬운 달이에요. 새 지출보다 정리와 복습에 집중하세요.',
    '편관': '부담이 몰리기 쉬운 달이에요. 급한 일부터 하나씩 처리하세요.',
    '정관': '약속과 과제에서 실수가 나기 쉬운 달이에요. 제출 전 한 번 더 확인하세요.',
    '편인': '생각이 많아 결정이 늦어질 수 있는 달이에요. 가볍게 상의하고 작게 시작하세요.',
    '정인': '도움을 기다리기보다 스스로 챙기는 편이 나은 달이에요. 일정과 준비물을 미리 확인하세요.'
  };
  /* 17/18 ★3 전용: 크게 벌이지도, 멈추지도 않는 유지·점검 문구 (십신별) */
  var MID_YEAR = {
    '비견': ['내 자리를 지키며 다지는 해', '공동 지출은 나눠 적고 내 몫을 분명히 하세요.', '친구 같은 편안함을 지키며 약속을 꾸준히 지켜 보세요.', '새 판을 벌이기보다 맡은 일을 내 이름으로 꾸준히 이어 가세요.', '무리한 운동보다 규칙적인 체력 관리가 맞아요.'],
    '겁재': ['사람 사이에서 균형을 잡는 해', '함께 쓴 돈은 바로 기록하고 빌려주는 돈은 줄이세요.', '모임은 즐기되 질투가 생기면 솔직히 말하세요.', '경쟁에 휩쓸리기보다 내 역할과 속도를 지키세요.', '과로와 음주를 줄이고 잠을 챙기세요.'],
    '식신': ['즐거움을 꾸준히 이어 가는 해', '작은 수입을 꾸준히 모으고 먹는 지출에 한도를 정하세요.', '함께 먹고 웃는 시간을 꾸준히 만들어 보세요.', '하던 일을 꾸준히 보여 주세요.', '소화와 수면을 챙기며 속도를 유지하세요.'],
    '상관': ['생각을 다듬어 내보이는 해', '새 방식은 작게 시험하고 계약 조건을 확인하세요.', '말을 다듬어 전하면 오해가 줄어요.', '하던 일 안에서 개선안을 내는 쪽이 잘 맞아요.', '화면을 끄고 쉬는 시간을 정해 두세요.'],
    '편재': ['기회를 골라 담는 해', '들어오는 돈의 일부를 먼저 떼어 두세요.', '새 만남보다 지금 관계의 약속을 먼저 지키세요.', '기회는 골라서 작게 시작하고 약속 관리를 잘하세요.', '일정 사이 휴식을 챙기세요.'],
    '정재': ['차곡차곡 지키는 해', '고정 지출부터 정리하세요.', '안정적인 인연과 생활 계획을 차분히 세워 보세요.', '새 일을 늘리지 말고 맡은 일을 끝까지 마무리하세요.', '규칙적인 식사와 수면이 약이에요.'],
    '편관': ['책임을 나눠 지는 해', '무리한 투자는 피하고 비상금을 두세요.', '강하게 끌려도 서로 존중하는지 먼저 보세요.', '맡은 책임을 나누고 급한 일부터 처리하세요.', '쉬는 날을 달력에 먼저 적어 두세요.'],
    '정관': ['자리를 지키며 인정받는 해', '안정된 수입을 지키고 서명 전 조건을 확인하세요.', '약속을 지키는 모습이 매력이에요.', '새 자리를 찾기보다 맡은 자리에서 결과를 내세요.', '가벼운 운동으로 긴장을 풀어 주세요.'],
    '편인': ['깊이를 더하는 해', '공부에 쓴 돈은 실제 쓸 만큼만 하세요.', '혼자만의 시간을 이해해 주는 사람과 편해요.', '하던 공부를 깊게 파면 강점이 돼요.', '자기 전 화면을 줄이세요.'],
    '정인': ['배우며 채우는 해', '문서와 환급을 직접 확인해 챙기세요.', '고마움을 말로 표현하면 관계가 깊어져요.', '배운 것을 맡은 일에 바로 써먹어 보세요.', '몸을 따뜻하게 하고 충분히 자세요.']
  };
  var MID_MONTH = {
    '비견': '내 자리를 지키며 하던 일을 이어 가세요. 공동 지출은 분명히 나누세요.',
    '겁재': '경쟁에 휩쓸리기보다 내 속도를 지키세요. 함께 쓴 돈은 기록해 두세요.',
    '식신': '즐거움을 유지하되 체력을 먼저 챙기세요. 하던 일을 꾸준히 보여 주세요.',
    '상관': '아이디어는 다듬어 전하세요. 하던 일 안에서 개선하는 쪽이 잘 맞아요.',
    '편재': '기회는 골라서 작게 시작하세요. 조건을 확인하고 약속을 지키세요.',
    '정재': '새 지출보다 정리와 점검이 힘이 돼요. 하던 일을 꾸준히 마무리하세요.',
    '편관': '책임을 나누고 급한 일부터 하나씩 처리하세요. 무리한 약속은 줄이세요.',
    '정관': '약속과 마감을 먼저 지키세요. 제출하기 전에 한 번 더 확인하세요.',
    '편인': '하던 공부를 깊게 파세요. 생각이 꼬이면 산책으로 풀어 주세요.',
    '정인': '배운 것을 바로 써먹어 보세요. 서류와 일정을 미리 확인하세요.'
  };
  var lastYear = null;
  function splitSentences(t) { return String(t || '').match(/[^.!?]+[.!?]+\s*/g) || (t ? [t] : []); }
  /* seenText에 이미 있는 문장을 list 각 칸에서 빼고, 비면 대체 문장으로 채워요 (S-4/G-2) */
  function dedupeAgainst(seenText, list) {
    var used = {};
    splitSentences(seenText).forEach(function (x) { used[x.trim()] = 1; });
    var ALT = ['지금 흐름을 지키며 차근차근 이어 가세요.', '무리하지 말고 하던 일을 꾸준히 이어 가세요.', '작은 약속을 지키는 것이 힘이 되는 시기예요.', '쉬는 시간도 일정에 넣어 두세요.'];
    return (list || []).map(function (t, i) {
      if (!t) return t;
      var kept = splitSentences(t).filter(function (x) {
        var k = x.trim(); if (used[k]) return false; used[k] = 1; return true;
      }).join('').trim();
      if (!kept) { kept = ALT[i % ALT.length]; used[kept] = 1; }
      return kept;
    });
  }
  function renderYear(ds, counts, birthYear) {
    var Y = C.fortuneYear;
    var yp = S.calc({ calendar: 'solar', year: Y, month: 6, day: 15, hour: 12, minute: 0, lon: null }).pillars.year;
    var g = S.tenGod(ds, yp.stem), G = T.god[g];
    $('yearEyebrow').textContent = Y + ' ' + gzKo(yp) + '년(' + gz(yp) + ') 신년운';
    $('yearBadge').innerHTML = S.STEMS_HJ[yp.stem] + '<br>' + S.BRANCHES_HJ[yp.branch];
    $('yearAnimal').innerHTML = ani(yp.branch);
    var minor = isMinorToday(birthYear);
    var YD = ((minor ? T.yearDetailMinor : T.yearDetail) || {})[g] || {};
    /* 신년운은 최저 2개까지만 낮추고, 낮은 별점에서는 긍정 제목 대신 조심하는 제목을 써요 */
    var yearSc = Math.max(2, score(ds, counts, yp.stem, yp.branch));
    var midYear = MID_YEAR[g];
    $('yearTitle').textContent = yearSc <= 2 ? '천천히 다지며 가는 해예요' : yearSc === 3 ? (midYear ? midYear[0] : '하던 일을 이어 가는 해') + '예요' : (YD.title || G.title) + '예요';
    var extra = '';
    var ye = stemEl(yp.stem), be = S.BRANCH_ELEMENT[yp.branch];
    if (counts[ye] === 0 || counts[be] === 0) extra = yearSc <= 2
      ? ' 부족했던 ' + EL_NAME[counts[ye] === 0 ? ye : be] + ' 기운이 들어오지만, 서두르지 않고 천천히 받아들이는 편이 좋아요.'
      : ' 부족했던 ' + EL_NAME[counts[ye] === 0 ? ye : be] + ' 기운이 들어와 빈자리를 채워 줘요.';
    else if (counts[ye] >= 3 || counts[be] >= 3) extra = yearSc >= 4
      ? ' 이미 강한 ' + EL_NAME[counts[ye] >= 3 ? ye : be] + ' 기운이 더해지니, 좋은 흐름 속에서도 속도만 조절하면 돼요.'
      : ' 이미 강한 ' + EL_NAME[counts[ye] >= 3 ? ye : be] + ' 기운이 더해지니 무리하지 말고 쉬어 가세요.';
    var lowYear = LOW_YEAR[g];
    var yearMain = yearSc <= 2
      ? (minor ? (LOW_YEAR_MINOR[g] || '새로 벌이기보다 하던 공부를 지키고, 몸과 마음을 먼저 챙기세요.') : (lowYear ? lowYear[0] : '새로 벌이기보다 하던 일을 지키고, 큰 결정과 지출은 한 번 더 확인하세요.'))
      : yearSc === 3
        ? '점검할 것은 점검하고, 잘되는 일에 힘을 모으는 해예요.'
        : ((minor && YD.body) || G.year || G.text).replace(/^올해는\s*/, '');
    /* 부족한 기운별로 총운 문장을 나눠 같은 일간끼리도 결과가 달라지게 해요 */
    var WEAK_YEAR = [
      '나무 기운이 약하니 올해는 새 시작을 작게라도 직접 여는 연습이 복이 돼요.',
      '불 기운이 약하니 올해는 마음을 말과 표정으로 먼저 드러낼 때 인연이 붙어요.',
      '흙 기운이 약하니 올해는 생활 리듬과 돈의 자리를 먼저 잡으면 흐름이 안정돼요.',
      '쇠 기운이 약하니 올해는 기준을 정하고 끊을 것은 끊을 때 실력이 인정받아요.',
      '물 기운이 약하니 올해는 쉬는 시간과 배움을 채울 때 판단이 맑아져요.'
    ];
    var weakEl = counts.indexOf(Math.min.apply(null, counts));
    var yearBody = flowText(yearSc, Y + '년') + ' ' + yearMain + extra + ' ' + WEAK_YEAR[weakEl];
    $('yearText').textContent = yearBody;
    var lowTopics = minor
      ? ['용돈을 크게 쓰기보다 모아 두는 편이 좋아요. 친구와 돈 약속은 분명히 하세요.',
         '친구와 서운한 일이 생기면 바로 말로 풀어 주세요. 무리해서 맞추지는 마세요.',
         '새로 벌이기보다 하던 공부를 꾸준히 이어 가세요. 시험 준비는 미리 시작하세요.',
         '잠을 줄이면 바로 티가 나는 해예요. 쉬는 시간을 먼저 챙기세요.']
      : ['큰 지출과 투자는 미루고, 지출을 기록하며 지키는 쪽이 좋아요.',
         '서운함을 쌓아 두지 말고 그때그때 말로 풀어 주세요. 급한 결정은 미루세요.',
         '새로 벌이기보다 맡은 일을 지키며 실력을 다지는 편이 좋아요.',
         '과로 신호를 무시하지 마세요. 쉬는 날을 달력에 먼저 적어 두세요.'];
    var topicTexts = yearSc <= 2 ? (!minor && lowYear ? lowYear[1] : lowTopics) : yearSc === 3 && midYear ? midYear.slice(1) : [YD.money, YD.love, YD.work, YD.health];
    /* S-4 본문에 이미 나온 문장은 카드에서 다른 문장으로 교체 */
    topicTexts = dedupeAgainst(yearBody, topicTexts);
    $('yearTopics').innerHTML = [['💰 ' + (minor ? '용돈' : '재물'), topicTexts[0]], ['💗 ' + (minor ? '친구' : '연애'), topicTexts[1]], [minor ? '📚 학업' : '💼 직업', topicTexts[2]], ['🌿 건강', topicTexts[3]]].filter(function (t) { return t[1]; }).map(function (t) { return '<div><b>' + t[0] + '</b><p>' + t[1] + '</p></div>'; }).join('');
    $('yearRate').textContent = Y + '년 흐름 ' + starStr(yearSc) + ' · ' + flowLabel(yearSc);
    /* S-6 미성년자에게는 연애타로 대신 오늘의 타로 */
    var loveBtn = document.querySelector('#r-year [data-love-tarot], #r-year [data-today-tarot]');
    if (loveBtn) {
      if (minor) { loveBtn.textContent = '☀️ 오늘의 타로 보기'; loveBtn.setAttribute('data-today-tarot', '1'); loveBtn.removeAttribute('data-love-tarot'); }
      else { loveBtn.textContent = '💗 그 사람과 이번 주, 연애타로'; loveBtn.setAttribute('data-love-tarot', ''); loveBtn.removeAttribute('data-today-tarot'); }
    }
    lastYear = { title: $('yearTitle').textContent, sc: yearSc, year: Y };
  }

  function renderMonths(ds, counts, birthYear) {
    var minor = isMinorToday(birthYear);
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
      var d = monthData[i], G = T.god[d.god], MG = minor && T.godMinor ? T.godMinor[d.god] : null;
      var lowMonth = d.sc <= 2;
      var mTitle = d.sc === 1 ? '쉬어 가는 달' : d.sc === 2 ? '조심하며 가는 달' : d.sc === 3 ? '하던 일을 이어 가는 달'
        : (d.god === '편관' && d.sc >= 4) ? '책임을 맡으면 인정받는 달' : (MG ? MG.title : G.title);
      var mText = lowMonth
        ? ((minor ? LOW_MONTH_MINOR[d.god] : LOW_MONTH[d.god]) || '새로 벌이기보다 하던 일을 지키고 몸을 챙기세요.')
        : d.sc === 3 ? (MID_MONTH[d.god] || '하던 일을 꾸준히 이어 가고 점검할 것은 점검하세요.')
        : (d.god === '편관' && d.sc >= 4) ? '책임을 맡아 실력을 보여 주는 달이에요. 급한 일부터 하나씩 끝내세요.'
        : (MG ? MG.text : G.text + (G.advice ? ' ' + G.advice : ''));
      $('monthPanel').innerHTML = '<h3>' + d.m + '월 · ' + mTitle + ' <span class="rate">' + starStr(d.sc) + ' · ' + flowLabel(d.sc) + '</span></h3><p>' + flowText(d.sc, d.m + '월') + ' ' + mText + '</p><p class="hint">' + gzKo(d.p) + '월(' + gz(d.p) + ') · 절기로 달이 바뀌어 양력 달 초순은 앞 달의 기운이 이어져요.</p>';
    }
    $('months').onclick = function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i); };
    var best = 0;
    monthData.forEach(function (d, i) { if (d.sc > monthData[best].sc) best = i; });
    var _t = todayKST();
    var focus = _t.y < Y ? 0 : _t.y > Y ? 11 : _t.m - 1;
    if ($('monthHint')) $('monthHint').textContent = (_t.y === Y ? '이번 달(' : '가장 가까운 달(') + monthData[focus].m + '월)부터 보여 드려요. 흐름이 가장 좋은 달은 ' + monthData[best].m + '월이에요. 달을 누르면 풀이가 바뀌어요.';
    show(focus);
    setFoldCore('r-months', (_t.y === Y ? '이번 달: ' : '가장 가까운 달: ') + monthData[focus].m + '월 · 가장 좋은 달: ' + monthData.filter(function (d) { return d.sc === monthData[best].sc; }).slice(0, 3).map(function (d) { return d.m + '월'; }).join('·'));
  }

  var GOD_EASY = { '비견': '내 힘', '겁재': '경쟁', '식신': '재능', '상관': '표현', '편재': '기회', '정재': '결실', '편관': '책임', '정관': '자리·명예', '편인': '배움·탐구', '정인': '배움·도움' };
  function godEasy(g) { return GOD_EASY[g] || g; }
  function renderDaeun(r, s, counts) {
    if (!r.daeun) { $('daeunLead').textContent = '성별을 고르면 10년 흐름을 볼 수 있어요.'; $('daeun').innerHTML = ''; $('daeunPanel').hidden = true; return; }
    $('daeunPanel').hidden = false;
    var now = new Date();
    var age = now.getFullYear() - s.year - ((now.getMonth() + 1 < s.month || (now.getMonth() + 1 === s.month && now.getDate() < s.day)) ? 1 : 0);
    $('daeunLead').textContent = '큰 흐름은 ' + r.daeun.startAge + '세 무렵부터 10년 단위로 바뀌어요. 칸 위의 숫자는 만 나이예요. 칸을 누르면 그 시기의 풀이가 보여요.';
    var list = r.daeun.list, nowIdx = -1;
    list.forEach(function (d, i) { if (age >= d.age && age < d.age + 10) nowIdx = i; });
    $('daeun').innerHTML = list.map(function (d, i) {
      return '<button type="button" data-i="' + i + '" aria-pressed="false"' + (i === nowIdx ? ' class="is-now"' : '') + '>' +
        (i === nowIdx ? '<span class="nowtag">지금</span>' : '') +
        '<small class="age">' + d.age + '~' + (d.age + 9) + '</small><b>' + S.STEMS_HJ[d.stem] + '<br>' + S.BRANCHES_HJ[d.branch] + '</b><small>' + godEasy(d.god) + ' (' + d.god + ')</small></button>';
    }).join('');
    function show(i) {
      Array.prototype.forEach.call($('daeun').children, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
      var d = list[i], G = T.god[d.god];
      var se = stemEl(d.stem), be = S.BRANCH_ELEMENT[d.branch], note = '';
      if (counts[se] === 0 || counts[be] === 0) note = ' 부족한 ' + EL_NAME[counts[se] === 0 ? se : be] + ' 기운을 채워 주는 시기예요.';
      else if (counts[se] >= 3 || counts[be] >= 3) note = ' 이미 강한 ' + EL_NAME[counts[se] >= 3 ? se : be] + ' 기운이 더해지니 지나치지 않게 조절하세요.';
      var dText = (d.age < 19 && T.daeunMinor && T.daeunMinor[d.god]) ? T.daeunMinor[d.god] : (G.daeun || G.text);
      $('daeunPanel').innerHTML = '<h3>' + d.age + '~' + (d.age + 9) + '세 · ' + godEasy(d.god) + '의 시기 · ' + G.title + (i === nowIdx ? ' (지금)' : '') + '</h3><p>' + dText + note + '</p><p class="hint">' + gzKo(d) + '(' + S.STEMS_HJ[d.stem] + S.BRANCHES_HJ[d.branch] + ')의 기운이 흐르는 시기예요.' + '</p>';
    }
    $('daeun').onclick = function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i); };
    show(nowIdx >= 0 ? nowIdx : 0);
    if (nowIdx >= 0) setFoldCore('r-daeun', '지금은 ' + godEasy(list[nowIdx].god) + '의 시기');
  }

  function productCard(it, el, reason) {
    var key = EL_KEYS[el];
    var svg = (it.art && window.ITEM_SVG) ? window.ITEM_SVG(it.art, key) : '';
    var img = it.image
      ? '<div class="pimg has-photo">' + svg + '<img src="' + esc(it.image) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"></div><span class="img-ref">이미지는 참고용</span>'
      : (svg ? '<div class="pimg">' + svg + '</div>' : '');
    var price = it.price ? '<span>' + Number(it.price).toLocaleString('ko-KR') + '원' + (it.rocket ? ' · 로켓배송' : '') + '</span>' : (it.desc ? '<span>' + esc(it.desc) + '</span>' : '');
    // R-3 모든 쿠팡 버튼은 파트너스 링크(link.coupang.com)로만 보내요.
    // 상품 링크가 없으면 팝업용 파트너스 링크로 연결해요.
    var url = /^https:\/\/link\.coupang\.com\//.test(it.url || '') ? it.url
      : (/^https:\/\/link\.coupang\.com\//.test(C.coupang.popupLink || '') ? C.coupang.popupLink : '');
    if (!url) return '<div class="prod off">' + img + '<b>' + esc(it.title) + '</b>' + (reason ? '<span class="prod-reason">' + esc(reason) + '</span>' : '') + price + '<em>링크 준비 중</em></div>';
    var rel = 'sponsored nofollow noopener';
    var go = '쿠팡 가격 보기 →';
    return '<a class="prod" href="' + esc(url) + '" target="_blank" rel="' + rel + '">' + img + '<b>' + esc(it.title) + '</b>' + (reason ? '<span class="prod-reason">' + esc(reason) + '</span>' : '') + price + '<em>' + go + '</em></a>';
  }

  /* 결과 중간중간 넣는 쿠팡 링크: 자리마다 형식을 바꿔요
     (슬림 간편링크 → 그림 미니 카드 → 큰 CTA 버튼 → 문장 링크).
     상품은 행운템 카드(가장 약한 기운)와 겹치지 않게 두 번째로 약한 기운에서 골라요. */
  function renderInlineLinks(el, items) {
    var slots = document.querySelectorAll('[data-cp-slot]');
    var forms = ['cp-f-slim', 'cp-f-mini', 'cp-f-cta', 'cp-f-text'];
    slots.forEach(function (box, i) {
      var it = items && items.length ? items[i % items.length] : null;
      if (i >= 2 || !it || !it.url) { box.hidden = true; box.innerHTML = ''; return; } /* 쿠팡 광고 절반: 결과 중간 링크 4곳→2곳 */
      box.className = 'cp-inline ' + forms[i % forms.length];
      var art = it.image
        ? '<span class="cp-thumb-wrap"><img class="cp-thumb-sm" src="' + esc(it.image) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"><span class="img-ref">이미지는 참고용</span></span>'
        : (it.art && window.ITEM_SVG ? '<div class="pimg">' + window.ITEM_SVG(it.art, EL_KEYS[el]) + '</div>' : '');
      var sub = '<small>' + EL_NAME[el] + ' 기운을 채우려고 골랐어요' + (it.desc ? ' · ' + esc(it.desc) : '') + '</small>';
      var go = '쿠팡 가격 보기 →';
      box.innerHTML = '<p class="disc cp-inline-disc">' + esc(C.coupang.disclosure) + '</p>'
        + '<a href="' + esc(it.url) + '" target="_blank" rel="sponsored nofollow noopener">'
        + '<span class="cp-inline-tag">광고 · 행운템</span>' + art
        + '<span class="cp-inline-text"><b>' + esc(it.title) + '</b>' + sub + '</span>'
        + '<span class="cp-inline-go">' + go + '</span></a>';
      box.hidden = false;
    });
  }
  function renderShop(el, weakEls, counts) {
    var key = EL_KEYS[el];
    $('disc1').textContent = C.coupang.disclosure;
    $('shopTitle').textContent = '부족한 ' + EL_NAME[el] + '(' + S.ELEMENTS_HJ[el] + ') 기운을 채워 줄 행운템';
    var firstItem = ((C.coupang.products || {})[key] || [])[0];
    $('shopNote').textContent = EL_NAME[el] + ' 기운이 ' + (counts ? counts[el] : 0) + '개인 내 사주에 맞춰 골랐어요.';
    var items = ((C.coupang.products && C.coupang.products[key]) || []).slice(0, 2); /* 쿠팡 광고 절반: 행운템 4개→2개 */
    var cs = C.catchsell || {};
    var csCard = cs.myLink ? '<div class="ad-slot"><p class="disc cp-inline-disc">' + esc(cs.disclosure || '') + '</p><a class="cs-card" href="' + esc(cs.myLink) + '" target="_blank" rel="sponsored nofollow noopener"><b>🧺 캐치셀 행운 생활템 3종</b><span class="cs-imgs">' + (cs.products || []).map(function (p) { return '<span class="cs-item"><img src="' + esc(p.image) + '?v=20270101zzz123" alt="' + esc(p.title) + '" loading="lazy" width="360" height="360"><em>' + esc(p.title) + '</em><strong>' + esc(p.price) + '</strong></span>'; }).join('') + '</span><span>캐치셀에서 보기 →</span></a></div>' : '';
    $('products').innerHTML = items.slice(0, 1).map(function (it) {
      return productCard(it, el, EL_NAME[el] + ' 기운이 ' + (counts ? counts[el] : 0) + '개라 골랐어요');
    }).join('') + csCard;
    var cta = $('shopCta');
    if (cta) cta.hidden = true; // 첫 광고를 늦추기 위해 결과 맨 위 행운템 버튼은 띄우지 않아요
    $('products').hidden = !items.length;
    /* 인라인 링크는 행운템 카드와 같은 상품이 반복되지 않게 두 번째로 약한 기운 상품으로 */
    var order = [0, 1, 2, 3, 4].sort(function (a, b) {
      return ((counts ? counts[a] : 0) - (counts ? counts[b] : 0)) || (a - b);
    });
    var altEl = order.filter(function (i) { return i !== el; })[0];
    var altItems = (C.coupang.products && C.coupang.products[EL_KEYS[altEl]]) || items;
    renderInlineLinks(altItems.length ? altEl : el, altItems.length ? altItems : items);
    loadBanners();
  }
  // 쿠팡 다이나믹 배너 1개: 결과가 보일 때 한 번만 불러와요
  var bannersLoaded = false;
  function loadBanners() {
    if (bannersLoaded) return;
    bannersLoaded = true;
    document.querySelectorAll('.cp-banner[data-cp-id]').forEach(function (box) {
      var f = document.createElement('iframe');
      f.title = '쿠팡 파트너스 배너';
      f.style.width = '100%'; f.style.height = '100%'; f.style.border = '0';
      f.src = 'https://ads-partners.coupang.com/widgets.html?id=' + encodeURIComponent(box.dataset.cpId) +
        '&template=carousel&trackingCode=AF6912305&subId=&width=' + encodeURIComponent(box.dataset.cpW) +
        '&height=' + encodeURIComponent(box.dataset.cpH) + '&tsource=';
      var loaded = false;
      f.addEventListener('load', function () { loaded = true; });
      box.appendChild(f);
      /* S-7 빈 광고 칸: 배너 주소가 닿지 않으면 박스 자체를 숨겨요 */
      if (window.fetch) {
        fetch(f.src, { mode: 'no-cors' }).catch(function () { box.hidden = true; });
      }
      setTimeout(function () { if (!loaded || !box.querySelector('iframe')) box.hidden = true; }, 4000);
    });
  }

  /* ---------- 공유 링크 ---------- */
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
    var pq = q.get('p') || '0', pr = 0, pc = 0;
    if (/^\d+-\d+$/.test(pq)) { pr = +pq.split('-')[0]; pc = +pq.split('-')[1]; }
    else if (/^\d+$/.test(pq) && LEGACY_PLACE[+pq]) { pr = LEGACY_PLACE[+pq][0]; pc = LEGACY_PLACE[+pq][1]; }
    if (pr >= REGIONS.length) pr = 0;
    $('place').value = pr; fillPlace2(pc);
    if (q.get('j') === 's') $('jSplit').checked = true;
    syncTime();
    return true;
  }

  /* ---------- 시작 ---------- */
  document.title = C.siteName + ' | 2027년 운세 무료 사주·궁합·타로';
  /* SAFLEX 워드마크는 HTML 디자인 마크업 유지 */
  $('disc2').textContent = C.coupang.disclosure;
  fillSelects();
  syncTime();
  ['year', 'month'].forEach(function (id) { $(id).addEventListener('change', fillDays); });
  $('place').addEventListener('change', function () { fillPlace2(0); });
  $('calS').addEventListener('change', syncCal);
  $('calL').addEventListener('change', syncCal);
  $('hour').addEventListener('change', syncTime);
  ['gF', 'gM'].forEach(function (id) { $(id).addEventListener('change', function () { $('err').textContent = ''; if ($('genderErr')) $('genderErr').textContent = ''; clearFieldErrors('#sajuForm'); }); });
  $('minute').addEventListener('input', function () { if ($('minuteErr')) $('minuteErr').textContent = ''; markField('minute', false); });
  ['calS', 'calL', 'leap'].forEach(function (id) { $(id).addEventListener('change', syncBirthPreview); });
  $('sajuForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('saju_submit', {});
    run(readForm(), true, null, true);
  });
  // 생년월일 숫자 8자리 빠른 입력 ↔ 연/월/일 선택 동기화
  function syncBirthPreview() {
    var box = $('birthPreview'); if (!box) return;
    var v = $('birth8').value.replace(/\D/g, '');
    if (v.length !== 8) { box.textContent = ''; return; }
    var y = +v.slice(0, 4), m = +v.slice(4, 6), d = +v.slice(6, 8);
    var max = $('calL').checked ? 30 : new Date(y, m, 0).getDate();
    if (m < 1 || m > 12 || d < 1 || d > max) { box.textContent = ''; return; }
    if (y < 1901 || isFutureDate(y, m, d, $('calL').checked ? 'lunar' : 'solar', $('leap').checked)) { box.textContent = ''; return; }
    var now = new Date(), age = now.getFullYear() - y - ((now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) ? 1 : 0);
    var animal = '';
    try { animal = S.calc({ calendar: $('calL').checked ? 'lunar' : 'solar', leap: $('leap').checked, year: y, month: m, day: d, hour: null, minute: 0, lon: 127.5 }).animal + '띠'; } catch (e) {}
    var converted = '';
    if ($('calL').checked) {
      try {
        var cv = S.calc({ calendar: 'lunar', leap: $('leap').checked, year: y, month: m, day: d, hour: null, minute: 0, lon: 127.5 });
        converted = ' · 양력 ' + cv.solar.year + '년 ' + cv.solar.month + '월 ' + cv.solar.day + '일';
      } catch (e) {}
    }
    box.textContent = y + '년 ' + m + '월 ' + d + '일' + converted + ' · 만 ' + age + '세' + (animal ? ' · ' + animal : '');
  }
  $('birth8').addEventListener('input', function () {
    var v = $('birth8').value.replace(/\D/g, '').slice(0, 8);
    $('birth8').value = v;
    $('err').textContent = ''; if ($('birthErr')) $('birthErr').textContent = '';
    markField('birth8', false);
    syncBirthPreview();
    if (v.length !== 8) { $('year').value = ''; $('month').value = ''; fillDays(); $('day').value = ''; return; }
    $('year').value = String(+v.slice(0, 4));
    $('month').value = String(+v.slice(4, 6));
    fillDays();
    $('day').value = String(+v.slice(6, 8));
  });
  ['year', 'month', 'day'].forEach(function (id) {
    $(id).addEventListener('change', function () {
      var y = $('year').value, m = $('month').value, d = $('day').value;
      if (y && m && d) $('birth8').value = y + ('0' + m).slice(-2) + ('0' + d).slice(-2);
    });
  });
  // 첫 화면 신년운 연도 문구
  (function () {
    var Y = C.fortuneYear;
    var yp = S.calc({ calendar: 'solar', year: Y, month: 6, day: 15, hour: 12, minute: 0, lon: null }).pillars.year;
    $('kicker').textContent = Y + ' ' + gzKo(yp) + '년 운세까지 무료';
  })();


  /* ---------- 하위 섹션 접기/펼치기 (결과 길이 줄이기) ---------- */
  var foldState = {}, foldCores = {};
  function setFoldCore(id, text) {
    foldCores[id] = text;
    var sec = $(id); if (!sec) return;
    var core = sec.querySelector('.fold-core');
    if (core) core.textContent = text;
  }
  function setupFolds() {
    ['r-stars', 'r-months', 'r-daeun', 'r-match', 'r-pillars', 'r-elements'].forEach(function (id) {
      var sec = $(id); if (!sec || sec.dataset.foldReady) return;
      sec.dataset.foldReady = '1';
      var head = sec.querySelector('h2');
      while (head && head.parentElement !== sec) head = head.parentElement; // 제목이 다른 상자 안에 있으면 그 상자 기준
      var body = document.createElement('div');
      body.className = 'fold-body'; body.id = id + '-body';
      var node = head ? head.nextSibling : sec.firstChild;
      while (node) { var next = node.nextSibling; body.appendChild(node); node = next; }
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'fold-btn';
      btn.setAttribute('aria-controls', body.id);
      function set(open) {
        foldState[id] = open;
        body.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.innerHTML = '<span class="fold-core">' + esc(foldCores[id] || '') + '</span><span>' + (open ? '접기 ▲' : '펼쳐서 보기 ▼') + '</span>';
      }
      btn.addEventListener('click', function () { set(!foldState[id]); });
      sec.appendChild(btn); sec.appendChild(body);
      set(false);
      sec._openFold = function () { set(true); };
    });
    /* S-2 지금 보고 있는 칸의 탭에 색 */
    if ('IntersectionObserver' in window) {
      var tabs = [].slice.call(document.querySelectorAll('.jump a'));
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          tabs.forEach(function (a) {
            var on = a.getAttribute('href') === '#' + e.target.id;
            a.classList.toggle('on', on);
            if (on) {
              a.setAttribute('aria-current', 'true');
              if (a.parentNode && a.parentNode.scrollTo) a.parentNode.scrollTo({ left: a.offsetLeft - 60, behavior: 'smooth' });
            } else a.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-140px 0px -70% 0px' });
      document.querySelectorAll('#result .sec[id]').forEach(function (sec) { io.observe(sec); });
    }
  }
  setupFolds();
  /* S-1 주소의 #을 바꾸지 않고 스크롤만 해요. 뒤로 가기는 한 번에 결과만 닫혀요. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null; if (!a) return;
    var href = a.getAttribute('href'); if (!href || href.length < 2) return;
    var t = document.getElementById(href.slice(1)); if (!t) return;
    e.preventDefault();
    if (t._openFold) t._openFold();
    t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (a.closest('.jump')) keepInView(t);
  });

  /* ---------- 쿠팡 팝업: 사주·궁합·타로 결과 버튼 클릭 시 바로 유도 ---------- */
  var lastFocus = null;
  var popupSeen = {};
  var popupPending = null;
  var popupReturnY = null;
  function openCoupangPopup(title, text, item, kind, showId) {
    kind = kind || 'saju';
    if (!C.coupang.popup || !$('cpModal').hidden || Object.keys(popupSeen).length || popupPending) return false; /* 쿠팡 광고 절반: 팝업은 한 번만 */
    /* 결과를 먼저 읽을 시간을 줘요: 스크롤하거나 6초가 지나면 행운템 팝업을 띄워요 */
    popupPending = { title: title, text: text, item: item, kind: kind, showId: showId, y: null };
    var fire = function () {
      if (!popupPending) return;
      /* 앱 설치 팝업이 열려 있으면 겹쳐 띄우지 않고 닫힌 뒤로 미뤄요 */
      var ip = document.getElementById('installPopup');
      if (ip && !ip.hidden) { setTimeout(fire, 2500); return; }
      var p = popupPending; popupPending = null;
      window.removeEventListener('scroll', onScroll);
      showCoupangPopupNow(p.title, p.text, p.item, p.kind, p.showId);
    };
    /* 결과로 자동 이동하는 스크롤은 팝업 조건에서 제외: 이동이 끝난 뒤 기준 위치를 저장해요 */
    var onScroll = function () { if (popupPending && popupPending.y !== null && Math.abs(window.scrollY - popupPending.y) > 240) fire(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    setTimeout(function () { if (popupPending) popupPending.y = window.scrollY; }, 1200);
    setTimeout(fire, 6000);
    return true;
  }
  function showCoupangPopupNow(title, text, item, kind, showId) {
    if (!$('cpModal').hidden || Object.keys(popupSeen).length) return false;
    popupSeen[kind] = true;
    popupReturnY = window.scrollY; /* 읽던 위치 저장, 강제 이동 없음 */
    $('cpModalTitle').textContent = title;
    $('cpModalText').textContent = text;
    $('cpModalDisc').textContent = C.coupang.disclosure + ' 이미지는 참고용이에요.';
    var link = $('cpModalLink');
    if (item && /^https:\/\/link\.coupang\.com\//.test(item.url || '')) { link.href = item.url; link.textContent = item.title + ' 쿠팡 가격 보기 →'; }
    else if (C.coupang.popupLink) { link.href = C.coupang.popupLink; link.textContent = (item ? item.title + ' ' : '행운템 ') + '쿠팡 가격 보기 →'; }
    lastFocus = document.activeElement;
    $('cpModal').hidden = false;
    document.body.classList.add('locked');
    try { history.scrollRestoration = 'manual'; history.pushState({ view: 'popup' }, ''); } catch (e) {}
    $('cpModalClose').focus({ preventScroll: true });
    return true;
  }
  window.showCoupangPopup = openCoupangPopup;
  /* 사주 결과 행운템: 화면 아래를 덮던 팝업 대신 결과 속 카드로 보여요 (광고 수는 그대로 1개) */
  function hideLuckyCard() { var c = $('r-lucky'); if (c) c.hidden = true; }
  function openModal() {
    if (!last) return;
    var r = last.r, counts = r.counts, min = Math.min.apply(null, counts), el = counts.indexOf(min);
    var item = ((C.coupang.products || {})[EL_KEYS[el]] || [])[0];
    var card = $('r-lucky'), link = $('luckyCardLink');
    if (!card || !link || !C.coupang.popup) return;
    var href = item && /^https:\/\/link\.coupang\.com\//.test(item.url || '') ? item.url
      : (/^https:\/\/link\.coupang\.com\//.test(C.coupang.popupLink || '') ? C.coupang.popupLink : '');
    if (!href) { card.hidden = true; return; }
    $('luckyCardText').textContent = EL_NAME[el] + ' 기운이 ' + counts[el] + '개라 ' + josa(item ? item.title : '행운템', '을', '를') + ' 골랐어요.';
    $('luckyCardDisc').textContent = C.coupang.disclosure;
    link.href = href;
    link.textContent = (item ? item.title + ' ' : '행운템 ') + '쿠팡 가격 보기 →';
    card.hidden = false;
    popupSeen.saju = true; /* 예전 팝업처럼 한 번 보이면 같은 방문에서 다른 행운템 팝업은 안 떠요 */
  }
  function hideModal() {
    $('cpModal').hidden = true;
    document.body.classList.remove('locked');
    if (popupReturnY !== null) { window.scrollTo(0, popupReturnY); popupReturnY = null; }
    setTimeout(function () { try { history.scrollRestoration = 'auto'; } catch (x) {} }, 300);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function closeModal() {
    if ($('cpModal').hidden) return;
    if (history.state && history.state.view === 'popup') { history.back(); return; }
    hideModal();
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

  var prevResult = null;
  $('againBtn').addEventListener('click', function () {
    if (last) { prevResult = last; if ($('prevResultBtn')) $('prevResultBtn').hidden = false; }
    $('name').value = ''; $('birth8').value = ''; $('year').value = ''; $('month').value = ''; fillDays();
    $('hour').value = ''; $('minute').value = ''; syncTime();
    $('gF').checked = false; $('gM').checked = false;
    $('calS').checked = true; $('leap').checked = false; $('jTrad').checked = true; syncCal();
    $('place').value = String(PLACE_DEFAULT); fillPlace2(0);
    $('result').hidden = true; syncFab(); $('form').scrollIntoView({ behavior: 'smooth' }); $('birth8').focus();
  });
  if ($('prevResultBtn')) $('prevResultBtn').addEventListener('click', function () {
    if (!prevResult) return;
    last = prevResult;
    render(last.o, last.r);
    $('result').hidden = false;
    renderShare(last.o, last.r); syncFab();
    $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  // 개인정보 보호: 공유 주소와 문구에 이름·생년월일을 절대 넣지 않음
  var MAIN_URL = C.siteUrl || (location.origin + location.pathname);
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  function copyText(text, done, fail) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { if (fallbackCopy(text)) done(); else fail(); });
    } else if (fallbackCopy(text)) done();
    else fail();
  }
  function friendShareUrl(source) { return MAIN_URL + '?utm_source=' + source + '&utm_medium=share&friend=' + last.r.pillars.day.stem + '-' + last.r.pillars.year.branch; }
  function copyLink(msg) {
    copyText(friendShareUrl('copy'),
      function () { $('toast').textContent = msg; },
      function () { $('toast').textContent = '아래 링크를 길게 눌러 복사해 보내 주세요: ' + MAIN_URL; });
  }
  $('copyBtn').addEventListener('click', function () {
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('saju_share', { method: 'copy' });
    if (last) copyLink('링크를 복사했어요. 카톡이나 문자에 붙여넣어 보내 보세요.');
  });
  function shareText() {
    var nature = T.dayStem[last.r.pillars.day.stem].nature;
    return '나는 ' + nature + '의 사주래요 🔮 ' + C.fortuneYear + '년 운세랑 오늘의 운세까지 무료로 나와요. 무슨 사주인지 한번 보세요. 우리 띠 궁합은 몇 점일지 답해 주세요!';
  }
  // 카카오톡 보내기
  var IS_PHONE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  function kakaoReady() { try { return !!(window.Kakao && window.Kakao.isInitialized() && window.Kakao.Share); } catch (e) { return false; } }
  /* 카카오 SDK는 공유 버튼을 눌렀을 때만 불러와요 (안내 페이지 문구와 실제 동작 일치) */
  var kakaoLoading = false, kakaoQueue = [];
  function loadKakao(cb) {
    if (kakaoReady()) { cb(true); return; }
    if (!C.kakaoJsKey) { cb(false); return; }
    kakaoQueue.push(cb);
    if (kakaoLoading) return;
    kakaoLoading = true;
    var done = false;
    function flush(ok) {
      if (done) return; done = true;
      var q = kakaoQueue; kakaoQueue = [];
      q.forEach(function (f) { f(ok); });
    }
    var ks = document.createElement('script');
    ks.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js'; ks.async = true;
    ks.onload = function () {
      try { if (!window.Kakao.isInitialized()) window.Kakao.init(C.kakaoJsKey); } catch (e) { /* 아래 공유창 방식으로 대신함 */ }
      flush(kakaoReady());
    };
    ks.onerror = function () { flush(false); };
    setTimeout(function () { flush(kakaoReady()); }, 6000);
    document.head.appendChild(ks);
  }
  function openKakaoTalk() {
    // 앱 열기를 막는 브라우저에서 화면이 오류로 바뀌지 않도록 숨은 프레임으로 엶
    var f = document.createElement('iframe'); f.style.display = 'none';
    f.src = /Android/i.test(navigator.userAgent) ? 'intent://launch#Intent;scheme=kakaotalk;package=com.kakao.talk;end' : 'kakaotalk://launch';
    document.body.appendChild(f); setTimeout(function () { f.remove(); }, 3000);
  }
  function sendToKakao(text) {
    /* 카톡 앱을 직접 여는 주소(kakaotalk://send)는 카카오가 공식으로 열어 두지 않아 대부분 안 열려요.
       휴대폰 공유창 → 복사 + 안내 순서로 바꿨어요 (zzz116) */
    if (window.SAFLEX_FALLBACK_SHARE) {
      var urls = String(text).match(/https?:\/\/\S+/g);
      window.SAFLEX_FALLBACK_SHARE('사플릭스', text, urls ? urls[urls.length - 1] : MAIN_URL);
      return;
    }
    if (IS_PHONE) {
      copyText(text, function () {}, function () {});
      $('toast').textContent = '카카오톡 공유 화면을 여는 중이에요. 안 열리면 복사된 내용을 붙여넣어 주세요.';
      location.href = 'kakaotalk://send?text=' + encodeURIComponent(text);
    } else {
      copyText(text,
        function () { $('toast').textContent = '메시지와 링크를 복사했어요. PC 카카오톡에 붙여넣어 보내 주세요.'; },
        function () { $('toast').textContent = '아래 주소를 길게 눌러 복사해 카카오톡에 보내 주세요: ' + MAIN_URL; });
    }
  }
  function copyForKakao() {
    var P = last.r.pillars;
    var text = '🔮 내 사주 결과\n' + $('spTitle').textContent + '\n' +
      [P.year, P.month, P.day, P.hour].filter(Boolean).map(gz).join(' · ') + '\n' +
      shareText() + '\n' + friendShareUrl('kakao');
    sendToKakao(text);
  }
  // 공유 링크는 https로 보내요(카카오에 https 도메인 등록됨). 사주·궁합·타로 공용.
  function kakaoShareFeed(title, description, url, buttonTitle, fallback) {
    if (!C.kakaoJsKey) return false;
    loadKakao(function (ok) {
      if (!ok || !tryKakaoFeed(title, description, url, buttonTitle)) {
        if (fallback) fallback();
      }
    });
    return true;
  }
  function tryKakaoFeed(title, description, url, buttonTitle) {
    if (!kakaoReady()) return false;
    try {
      var httpsUrl = String(url).replace(/^http:\/\//, 'https://');
      var link = { mobileWebUrl: httpsUrl, webUrl: httpsUrl };
      /* 카톡 카드는 설명을 두 줄쯤에서 잘라요. 링크 포함 전체 40자 이내로 줄여야 주소가 보여요. */
      var linkText = '👉 https://free-saju.kro.kr';
      var desc = String(description || '').trim();
      var isWorldcup = /우승|월드컵/.test(title), isBalance = /밸런스/.test(title);
      if (isWorldcup) desc = '너의 우승은?';
      else if (isBalance) desc = '우리 얼마나 같을까?';
      var maxDesc = 40 - linkText.length - 1;
      if (desc.length > maxDesc) desc = desc.slice(0, maxDesc).trim();
      window.Kakao.Share.sendDefault({
        objectType: 'feed',
        content: { title: title, description: desc + '\n' + linkText, imageUrl: 'https://free-saju.kro.kr/' + (isWorldcup ? 'og-worldcup.jpg' : isBalance ? 'og-balance.jpg' : /타로/.test(title) ? 'og-tarot.jpg' : /궁합/.test(title) ? 'og-match.jpg' : 'og-20261225.jpg'), imageWidth: 1200, imageHeight: 630, link: link },
        buttons: [{ title: buttonTitle || '결과 보기', link: link }]
      });
      return true;
    } catch (e) { return false; }
  }
  window.SAJU_KAKAO_SHARE = kakaoShareFeed;
  function doShare() {
    if (!last) return;
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('saju_share', { method: 'kakao', score: lastYear ? lastYear.sc : 0 });
    if (kakaoShareFeed('나는 ' + T.dayStem[last.r.pillars.day.stem].nature + '의 사주 · ' + last.r.animal + '띠',
      '너는 무슨 사주일까?', friendShareUrl('kakao'), '내 사주 보기', copyForKakao)) return;
    copyForKakao();
  }
  // 카카오 키도 공유창도 없는 브라우저(주로 PC)에서는 버튼 이름부터 실제 동작에 맞게 바꿔요
  if (!C.kakaoJsKey && !IS_PHONE) $('shareBtnLabel').textContent = '공유 메시지 복사';
  $('shareBtn').addEventListener('click', doShare);
  $('fabShare').addEventListener('click', doShare);
  function renderShare(o, r) {
    var P = r.pillars, ds = P.day.stem;
    $('spOrb').className = 'sp-orb e' + stemEl(ds); $('spOrb').textContent = S.STEMS_HJ[ds];
    $('spTitle').textContent = (o.name ? o.name + '님은 ' : '나는 ') + T.dayStem[ds].nature + '의 사주 · ' + r.animal + '띠';
    $('spPillars').textContent = lastYear
      ? lastYear.year + '년 흐름 ' + starStr(lastYear.sc) + ' · ' + lastYear.title
      : T.dayStem[ds].nature + '의 기운이 강한 사주';
    /* 결과 공유를 초대장으로: 친구가 열면 내 띠가 미리 골라진 띠 궁합으로 바로 들어가요(생일 없음). */
    var invite = 'tti.html?from=' + P.year.branch + '&utm_source=invite&utm_medium=result';
    var ib = $('inviteBtn'); if (ib) ib.href = invite;
    var nx = document.querySelector('[data-next="tti"]'); if (nx) nx.href = invite;
  }
  // 여덟 글자 칸을 지난 뒤에만 떠 있는 공유 버튼 (공유 칸이 보이면 숨김)
  var fabOn = false;
  var lastResultScroll = null;
  function syncFab() {
    var back = $('backResult');
    if ($('result').hidden) { fabOn = false; $('fabShare').hidden = true; if (back) back.hidden = true; return; }
    var p = $('r-year').getBoundingClientRect(), s = $('r-share').getBoundingClientRect(), vh = window.innerHeight;
    var show = p.bottom <= 72 && s.top > vh;
    if (show !== fabOn) { fabOn = show; $('fabShare').hidden = !show; }
    var rr = $('result').getBoundingClientRect();
    if (rr.top < vh && rr.bottom > 0) lastResultScroll = window.scrollY;
    /* 타로·궁합·띠별 운세 쪽으로 벗어났을 때 내 결과로 바로 돌아가는 길 */
    if (back) {
      back.hidden = !(rr.bottom < 0 || rr.top > vh);
      back.textContent = (rr.top > vh ? '↓' : '↑') + ' 내 결과로 돌아가기';
    }
  }
  if ($('backResult')) $('backResult').addEventListener('click', function () {
    if (lastResultScroll !== null) window.scrollTo({ top: lastResultScroll, behavior: 'smooth' });
    else $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  window.addEventListener('scroll', syncFab, { passive: true });
  /* M-1 아래로 읽는 동안 떠 있는 버튼 숨기기 */
  var lastScrollY = window.scrollY;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (Math.abs(y - lastScrollY) < 6) return;
    document.body.classList.toggle('float-hide', y > lastScrollY);
    lastScrollY = y;
  }, { passive: true });
  window.addEventListener('resize', syncFab);

  /* ---------- 오늘의 운세 ---------- */
  var DAILY = {
    '비견': ['함께하면 힘이 되는 날', '혼자 하던 일을 친구나 동료와 나누세요. 의견이 갈리면 상대 말을 먼저 끝까지 들으세요.'],
    '겁재': ['지갑을 지키는 날', '경쟁과 지출이 함께 들어와요. 돈 거래와 충동구매는 내일로 미루세요.'],
    '식신': ['마음이 편안한 날', '먹을 복과 여유가 들어와요. 좋아하는 일에 30분만 시간을 쓰세요.'],
    '상관': ['아이디어가 빛나는 날', '말과 생각이 잘 풀려요. 대신 말이 앞서기 쉬우니 윗사람에게는 한 번 정리해서 말하세요.'],
    '편재': ['기회가 찾아오는 날', '사람과 제안이 들어오는 흐름이에요. 먼저 연락하되, 돈이 걸린 제안은 조건부터 확인하세요.'],
    '정재': ['차곡차곡 쌓는 날', '모으고 정리하는 일이 맞아요. 이번 달 지출 내역부터 확인해 보세요.'],
    '편관': ['침착함이 필요한 날', '급한 일과 부담이 들어와요. 가장 급한 일 하나부터 끝내세요.'],
    '정관': ['인정받는 날', '약속과 규칙이 중요해요. 시간을 지키고, 맡은 일을 마치면 먼저 알리세요.'],
    '편인': ['배우기 좋은 날', '혼자 생각하고 공부하기 좋아요. 새로 알게 된 것 하나를 메모해 두세요.'],
    '정인': ['도움이 오는 날', '도움과 소식이 들어오는 흐름이에요. 필요한 것은 구체적으로 부탁하고, 고맙다는 말도 전하세요.']
  };
  var DAILY_LOW = {
    '비견': '혼자 밀어붙이지 말고 한 발 물러서서 보세요. 돈 약속은 오늘 정하지 마세요.',
    '겁재': '경쟁과 지출이 겹쳐요. 충동구매와 돈 거래는 내일로 미루세요.',
    '식신': '체력이 먼저 떨어져요. 끼니를 챙기고 일정 하나를 비우세요.',
    '상관': '말이 앞서면 오해가 생겨요. 중요한 말은 적어 본 뒤에 전하세요.',
    '편재': '뜻밖의 제안은 바로 잡지 마세요. 조건을 확인하고, 큰돈이 드는 결정은 미루세요.',
    '정재': '계획이 흔들리기 쉬워요. 새로 쓰지 말고 정리와 점검부터 하세요.',
    '편관': '부담이 몰려요. 급한 일 하나만 끝내고 새 약속은 줄이세요.',
    '정관': '규칙과 약속에서 실수가 나기 쉬워요. 보내기 전에 한 번 더 확인하세요.',
    '편인': '생각이 많아 결정이 늦어져요. 혼자 끌어안지 말고 한 사람에게 물어보세요.',
    '정인': '도움을 기다리지 말고 직접 챙기세요. 서류와 일정은 미리 확인하세요.'
  };
  /* 미성년자용 오늘 운세 (돈 거래·윗사람 같은 성인 문구 대신 용돈·친구·학업으로) */
  var DAILY_MINOR = {
    '비견': ['친구와 함께하면 힘이 되는 날', '혼자 하던 일을 친구와 나누세요. 의견이 갈리면 친구 말을 먼저 끝까지 들으세요.'],
    '겁재': ['용돈을 지키는 날', '경쟁과 지출이 함께 들어와요. 사고 싶은 것은 내일 다시 생각하세요.'],
    '식신': ['마음이 편안한 날', '먹을 복과 여유가 들어와요. 좋아하는 일에 30분만 시간을 쓰세요.'],
    '상관': ['아이디어가 빛나는 날', '말과 생각이 잘 풀려요. 대신 말이 앞서기 쉬우니 선생님과 어른에게는 한 번 정리해서 말하세요.'],
    '편재': ['기회가 찾아오는 날', '새로운 사람과 제안이 들어오는 흐름이에요. 먼저 인사하되, 돈이 드는 일은 부모님과 상의하세요.'],
    '정재': ['차곡차곡 쌓는 날', '모으고 정리하는 일이 맞아요. 이번 주에 쓴 용돈부터 적어 보세요.'],
    '편관': ['침착함이 필요한 날', '급한 일과 부담이 들어와요. 가장 급한 일 하나부터 끝내세요.'],
    '정관': ['인정받는 날', '약속과 규칙이 중요해요. 시간을 지키고, 맡은 일을 마치면 먼저 알리세요.'],
    '편인': ['배우기 좋은 날', '혼자 생각하고 공부하기 좋아요. 새로 알게 된 것 하나를 메모해 두세요.'],
    '정인': ['도움이 오는 날', '도움과 소식이 들어오는 흐름이에요. 필요한 것은 구체적으로 부탁하고, 고맙다는 말도 전하세요.']
  };
  var DAILY_LOW_MINOR = {
    '비견': '혼자 밀어붙이지 말고 한 발 물러서서 보세요. 친구와 돈 약속은 오늘 정하지 마세요.',
    '겁재': '경쟁과 지출이 겹쳐요. 사고 싶은 것은 내일 다시 생각하세요.',
    '식신': '체력이 먼저 떨어져요. 끼니를 챙기고 일정 하나를 비우세요.',
    '상관': '말이 앞서면 오해가 생겨요. 중요한 말은 적어 본 뒤에 전하세요.',
    '편재': '뜻밖의 제안은 바로 잡지 마세요. 돈이 드는 일은 부모님과 상의하세요.',
    '정재': '계획이 흔들리기 쉬워요. 새로 쓰지 말고 정리와 복습부터 하세요.',
    '편관': '부담이 몰려요. 급한 일 하나만 끝내고 새 약속은 줄이세요.',
    '정관': '규칙과 약속에서 실수가 나기 쉬워요. 내기 전에 한 번 더 확인하세요.',
    '편인': '생각이 많아 결정이 늦어져요. 혼자 끌어안지 말고 한 사람에게 물어보세요.',
    '정인': '도움을 기다리지 말고 직접 챙기세요. 준비물과 일정은 미리 확인하세요.'
  };
  var LUCKY_NUM = [[3, 8], [2, 7], [5, 10], [4, 9], [1, 6]];
  function todayKST() {
    var d = new Date(Date.now() + 9 * 3600000);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), w: d.getUTCDay() };
  }
  /* 오늘 풀이의 근거 한 줄: 일진 이름, 내 기운과의 관계, 별점을 움직인 기운 (별점 숫자는 바로 위 todayRate에 있어요) */
  function todayReason(ds, counts, tp, g) {
    var t = gzKo(tp) + '일은 ' + EL_NAME[stemEl(ds)] + ' 기운인 나에게 ‘' + godEasy(g) + '’의 날이에요.';
    var els = [stemEl(tp.stem), S.BRANCH_ELEMENT[tp.branch]].filter(function (e, i, arr) { return arr.indexOf(e) === i; });
    var names = function (list) { return list.map(function (e) { return EL_NAME[e]; }).join('·'); };
    var up = els.filter(function (e) { return counts[e] === 0; }), down = els.filter(function (e) { return counts[e] >= 3; });
    if (up.length) t += ' 나에게 없는 ' + names(up) + ' 기운이 들어와요.';
    if (down.length) t += ' 이미 많은 ' + names(down) + ' 기운이 또 겹쳐요.';
    return t;
  }
  function renderToday(ds, counts, weakest, personSeed, birthYear) {
    var t = todayKST();
    var tp = S.calc({ calendar: 'solar', year: t.y, month: t.m, day: t.d, hour: 12, minute: 0, lon: null }).pillars.day;
    var minor = isMinorToday(birthYear);
    var g = S.tenGod(ds, tp.stem), D = (minor ? DAILY_MINOR[g] : DAILY[g]) || ['평범한 하루', '무리하지 말고 하던 일을 꾸준히 해 보세요.'];
    var sc = score(ds, counts, tp.stem, tp.branch), W = T.element[weakest];
    // 일진(오늘의 천간·지지) 오행으로 행운 정보를 날마다 다르게 골라요
    var dayEl = stemEl(tp.stem), brEl = S.BRANCH_ELEMENT[tp.branch];
    /* 날짜만이 아니라 내 사주 글자까지 섞어 사람마다 행운 정보가 다르게 나와요 */
    var seed = t.y * 372 + t.m * 31 + t.d + tp.stem * 7 + tp.branch * 13 + (personSeed || ds * 101) + counts.reduce(function (a, c, i) { return a + c * (i + 3) * 19; }, 0);
    var COLORS = [['초록', '연두', '청록'], ['빨강', '주황', '분홍'], ['노랑', '베이지', '황토'], ['흰색', '은색', '연회색'], ['검정', '남색', '청보라']];
    var DIRS = [['동쪽', '동남쪽'], ['남쪽', '남동쪽'], ['가운데', '남서쪽'], ['서쪽', '북서쪽'], ['북쪽', '북동쪽']];
    var ITEMS = [['작은 화분', '나무 연필', '초록 손수건'], ['따뜻한 차 한 잔', '붉은 립밤', '향초'], ['도자기 머그컵', '잡곡 간식', '베이지 쿠션'], ['은색 액세서리', '다이어리', '흰 셔츠'], ['물 한 병', '입욕제', '남색 우산']];
    var HABITS = ['아침 햇살 받으며 걷기', '좋아하는 사람에게 먼저 연락하기', '책상 한 칸 정리하기', '할 일 목록에서 하나 지우기', '일찍 자고 물 자주 마시기',
      '점심 뒤 10분 산책하기', '고마운 사람에게 짧게 인사하기', '지갑과 가방 속 정리하기', '오늘 할 일 세 가지만 적기', '잠들기 전 내일 옷 골라 두기'];
    var luckyColor = COLORS[weakest][seed % 3];
    /* 좋은 방향은 아래 오행 풀이의 '좋은 방향'(부족한 기운 기준)과 똑같이 맞춰요 */
    var luckyDir = W.dir;
    var luckyItem = ITEMS[weakest][Math.floor(seed / 3) % 3];
    var luckyHabit = HABITS[(seed + dayEl + ds) % HABITS.length];
    var n = LUCKY_NUM[weakest][seed % 2];
    $('todayEyebrow').textContent = t.m + '월 ' + t.d + '일 ' + '일월화수목금토'[t.w] + '요일 · ' + gzKo(tp) + '일(' + gz(tp) + ')';
    var todayTitle = sc === 1 ? '쉬어 가는 날' : sc === 2 ? '조심하며 가는 날' : (g === '편관' && sc >= 4) ? '책임을 맡으면 인정받는 날' : D[0];
    $('todayTitle').textContent = todayTitle;
    $('todayText').textContent = todayReason(ds, counts, tp, g) + ' ' + (sc <= 2 ? ((minor ? DAILY_LOW_MINOR[g] : DAILY_LOW[g]) || '무리하지 말고 하던 일을 꾸준히 해 보세요.') : (g === '편관' && sc >= 4) ? '급한 일을 맡아 실력을 보여 주는 날이에요. 가장 급한 일 하나부터 끝내세요.' : D[1]);
    $('todayRate').textContent = '오늘의 흐름 ' + starStr(sc) + ' · ' + flowLabel(sc);
    $('todayLucky').innerHTML = [['행운의 색', luckyColor], ['행운의 숫자', n], ['좋은 방향', luckyDir], ['행운 아이템', luckyItem], ['오늘의 습관', luckyHabit], ['채울 기운', EL_NAME[weakest] + '(' + S.ELEMENTS_HJ[weakest] + ')']]
      .map(function (f) {
        var inner = '<small>' + f[0] + '</small><b>' + esc(f[1]) + '</b>';
        return f[0] === '행운 아이템' ? '<a href="#shop" class="lucky-link">' + inner + '<span>채울 기운 행운템 보기 →</span></a>' : '<div>' + inner + '</div>';
      }).join('');
    lastToday = { title: todayTitle, sc: sc };
    /* 97 내일 별점만 먼저 보여 주기 */
    try {
      var tm = new Date(Date.UTC(t.y, t.m - 1, t.d) + 86400000);
      var tp2 = S.calc({ calendar: 'solar', year: tm.getUTCFullYear(), month: tm.getUTCMonth() + 1, day: tm.getUTCDate(), hour: 12, minute: 0, lon: null }).pillars.day;
      var sc2 = score(ds, counts, tp2.stem, tp2.branch);
      if ($('tomorrowHint')) $('tomorrowHint').textContent = '내일 흐름은 ' + starStr(sc2) + '예요. 풀이는 내일 열려요.';
    } catch (e) {}
  }
  var lastToday = null;

  /* ---------- 띠 궁합 ---------- */
  var SAMHAP = [[8, 0, 4], [2, 6, 10], [5, 9, 1], [11, 3, 7]];
  var YUKHAP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  function renderMatch(b) {
    var grp = SAMHAP.filter(function (g) { return g.indexOf(b) >= 0; })[0].filter(function (x) { return x !== b; });
    var bad = (b + 6) % 12, wonjin = window.WONJIN_OF ? window.WONJIN_OF(b) : -1;
    var tile = function (i, cls, why) {
      return '<div class="mt ' + cls + '"><div class="ani">' + ani(i) + '</div><b>' + S.ANIMALS[i] + '띠</b><small>' + why + '</small></div>';
    };
    $('matchTitle').textContent = S.ANIMALS[b] + '띠와 잘 맞는 띠';
    $('matchGrid').innerHTML = tile(grp[0], 'good', '잘 통해요') + tile(grp[1], 'good', '잘 통해요') +
      tile(YUKHAP[b], 'good', '서로 끌려요') + tile(bad, 'care', '배려가 필요해요') +
      (wonjin >= 0 ? tile(wonjin, 'care', '서운해지기 쉬워요') : '');
    $('matchMe').innerHTML = ani(b);
  }


  /* ---------- 두 사람 궁합 (상세) ---------- */
  function parseBirth8(v) {
    v = (v || '').replace(/\D/g, '');
    if (v.length !== 8) return null;
    return { year: +v.slice(0, 4), month: +v.slice(4, 6), day: +v.slice(6, 8) };
  }
  var EL_TRAIT = [
    '성장·추진력이 강하고 새로운 일을 여는 기운',
    '표현·열정이 강하고 분위기를 밝히는 기운',
    '안정·신뢰가 강하고 중심을 잡는 기운',
    '결단·원칙이 강하고 마무리를 짓는 기운',
    '지혜·유연함이 강하고 흐름을 읽는 기운'
  ];
  var EL_LOVE = [
    '함께 목표를 세우고 이뤄 갈 때 사랑이 깊어져요',
    '표현과 칭찬을 많이 받을수록 애정이 커져요',
    '일상이 안정되고 약속이 지켜질 때 믿음이 쌓여요',
    '솔직하게 말하고 태도가 분명할 때 마음을 열어요',
    '깊은 대화를 나누고 서로의 공간을 지킬 때 편안해져요'
  ];
  function branchRel(a, b, ctx) { return window.BRANCH_REL(a, b, ctx); }
  function elRel(e1, e2, n1, n2) {
    n1 = n1 || '나'; n2 = n2 || '그 사람';
    if (e1 === e2) return { t: '같은 오행', s: 5, d: '성향이 닮아 말이 잘 통해요. 비슷한 만큼 고집도 부딪혀요' };
    if ((e1 + 1) % 5 === e2) return { t: '상생', s: 11, d: josa(n1, '이', '가') + ' ' + josa(n2, '을', '를') + ' 키워 주는 흐름이에요' };
    if ((e2 + 1) % 5 === e1) return { t: '상생', s: 11, d: josa(n2, '이', '가') + ' ' + josa(n1, '을', '를') + ' 키워 주는 흐름이에요' };
    if ((e1 + 2) % 5 === e2) return { t: '상극', s: -6, d: josa(n1, '이', '가') + ' 주도권을 잡기 쉬워요. 정하기 전에 상대 의견을 먼저 물어보세요' };
    return { t: '상극', s: -6, d: josa(n2, '이', '가') + ' 주도권을 잡기 쉬워요. 정하기 전에 상대 의견을 먼저 물어보세요' };
  }
  function matchEsc(s) { return esc(s); }
  ['mBirth1', 'mBirth2'].forEach(function (id) {
    $(id).addEventListener('input', function () { $(id).value = $(id).value.replace(/\D/g, '').slice(0, 8); markField(id, false); $('matchErr').textContent = ''; });
  });
  $('birth8').addEventListener('input', function () { markField('birth8', false); });
  function relLabel(t) {
    return { '삼합': '아주 잘 맞는', '육합': '서로 끌리는', '충': '정반대인', '같은 지지': '닮은', '원진': '엇갈리기 쉬운', '무난한': '무난한' }[t] || t;
  }
  /* 결과 끝 연애타로 버튼(2027 운세·궁합 공용): 연애 메뉴로 바꿔 타로 칸으로 이동 */
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-today-tarot]')) {
      var todayBtn = document.querySelector('.tarot-menu[data-menu="today"]');
      if (todayBtn) todayBtn.click();
      $('tarot').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (!e.target.closest('[data-love-tarot]')) return;
    var loveBtn = document.querySelector('.tarot-menu[data-menu="love"]');
    if (loveBtn) loveBtn.click();
    $('tarot').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  ['mName1', 'mBirth1', 'mName2', 'mBirth2'].forEach(function (id) {
    $(id).addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); $('matchBtn').click(); }
    });
  });
  $('matchBtn').addEventListener('click', function () {
    var b1 = parseBirth8($('mBirth1').value), b2 = parseBirth8($('mBirth2').value);
    function matchFail(msg, focusId) {
      $('matchResult').hidden = true;
      clearFieldErrors('#matchForm');
      if (focusId) { markField(focusId, true); $(focusId).focus(); }
      $('matchErr').textContent = msg;
    }
    if (!b1 || !b2) {
      matchFail((!b1 ? '첫 번째' : '두 번째') + ' 사람 생년월일을 8자리 숫자로 넣어 주세요. 예: 19900515', !b1 ? 'mBirth1' : 'mBirth2');
      if (!b1 && !b2) markField('mBirth2', true);
      return;
    }
    var badIdx = [[b1, $('mCal1').value], [b2, $('mCal2').value]].findIndex(function (x) {
      var b = x[0], max = x[1] === 'lunar' ? 30 : new Date(b.year, b.month, 0).getDate();
      return b.month < 1 || b.month > 12 || b.day < 1 || b.day > max;
    });
    if (badIdx >= 0) {
      var bad = [b1, b2][badIdx];
      matchFail((badIdx === 0 ? '첫 번째' : '두 번째') + ' 사람 생년월일 ' + bad.month + '월 ' + bad.day + '일은 없는 날짜예요. 다시 확인해 주세요.', badIdx === 0 ? 'mBirth1' : 'mBirth2');
      return;
    }
    var futureIdx = [isFutureDate(b1.year, b1.month, b1.day, $('mCal1').value, $('mLeap1').checked),
                     isFutureDate(b2.year, b2.month, b2.day, $('mCal2').value, $('mLeap2').checked)].indexOf(true);
    if (futureIdx >= 0) {
      matchFail((futureIdx === 0 ? '첫 번째' : '두 번째') + ' 사람 생년월일이 아직 오지 않은 날짜예요. 확인해 주세요.', futureIdx === 0 ? 'mBirth1' : 'mBirth2');
      return;
    }
    var r1, r2;
    try {
      r1 = S.calc({ calendar: $('mCal1').value, leap: $('mCal1').value === 'lunar' && $('mLeap1').checked, year: b1.year, month: b1.month, day: b1.day, hour: $('mHour1').value === '' ? null : +$('mHour1').value, minute: 0, lon: 127.5, gender: $('mGender1').value || undefined });
      r2 = S.calc({ calendar: $('mCal2').value, leap: $('mCal2').value === 'lunar' && $('mLeap2').checked, year: b2.year, month: b2.month, day: b2.day, hour: $('mHour2').value === '' ? null : +$('mHour2').value, minute: 0, lon: 127.5, gender: $('mGender2').value || undefined });
    } catch (e) { matchFail(e.message); return; }
    $('matchErr').textContent = ''; clearFieldErrors('#matchForm');
    var n1 = matchEsc($('mName1').value.trim() || '나');
    var n2 = matchEsc($('mName2').value.trim() || '그 사람');
    var e1 = Math.floor(r1.pillars.day.stem / 2), e2 = Math.floor(r2.pillars.day.stem / 2);
    var yearRel = branchRel(r1.pillars.year.branch, r2.pillars.year.branch, 'year');
    var dayRel = branchRel(r1.pillars.day.branch, r2.pillars.day.branch, 'day');
    var stemRel = elRel(e1, e2, n1, n2);
    var weak1 = r1.counts.indexOf(Math.min.apply(null, r1.counts));
    var weak2 = r2.counts.indexOf(Math.min.apply(null, r2.counts));
    var fill1 = r2.counts[weak1] >= 2, fill2 = r1.counts[weak2] >= 2;
    var hourRel = (r1.pillars.hour && r2.pillars.hour) ? branchRel(r1.pillars.hour.branch, r2.pillars.hour.branch, 'hour') : null;
    var score = 68 + yearRel.s + Math.round(dayRel.s * 0.7) + stemRel.s + (fill1 ? 4 : 0) + (fill2 ? 4 : 0) + (hourRel ? Math.round(hourRel.s * 0.3) : 0);
    score = Math.max(42, Math.min(98, score));
    function sub(base, adj) { return Math.max(40, Math.min(99, Math.round(base + adj))); }
    var subs = [
      ['💗 애정·끌림', sub(score, stemRel.s * 0.6 + (dayRel.t === '육합' ? 6 : 0))],
      ['💬 소통·이해', sub(score, (e1 === e2 ? 7 : 0) + (yearRel.t === '충' ? -8 : 3))],
      ['🏠 결혼·생활', sub(score, dayRel.s * 0.7 + (fill1 && fill2 ? 5 : 0))],
      ['💰 재물·현실', sub(score, ((r1.counts[3] + r2.counts[3]) >= 3 ? 5 : -2) + (yearRel.t === '삼합' ? 5 : 0))]
    ];
    score = Math.round(subs.reduce(function (a, x) { return a + x[1]; }, 0) / subs.length);
    var verdict = score >= 90 ? '천생연분급 궁합이에요 💕' : score >= 82 ? '아주 잘 맞는 궁합이에요 💗'
      : score >= 74 ? '좋은 궁합이에요 💓' : score >= 65 ? '노력하면 더 좋아지는 궁합이에요'
      : score >= 55 ? '서로 배려가 필요한 궁합이에요' : '많이 다른 두 사람, 이해가 열쇠예요';
    var strengths = [], cautions = [];
    if (yearRel.s >= 12) strengths.push('띠끼리 아주 잘 맞는 관계라 기본 호흡이 좋아요.');
    if (stemRel.t === '상생') strengths.push('서로 키워 주는 관계라 함께 있을수록 기운이 살아나요.');
    if (fill1 || fill2) strengths.push('부족한 기운을 상대가 채워 주는 보완형 인연이에요.');
    if (!strengths.length) strengths.push('차분히 맞춰 가는 조합이에요.');
    var hasChung = yearRel.t === '충' || dayRel.t === '충';
    if (hasChung) cautions.push('정반대 기운이 있어 의견이 갈리기 쉬워요. 그날은 결론을 미루고 하루 뒤에 다시 이야기하세요.');
    else if ((yearRel.t === '원진' || dayRel.t === '원진') && stemRel.t !== '상극') cautions.push('이유 없이 서운해지기 쉬운 원진 조합이에요. 작은 일은 그날 안에 푸세요.');
    if (stemRel.t === '상극') cautions.push('한쪽이 주도하기 쉬운 관계예요. 결정은 번갈아 하세요.');
    if (e1 === e2) cautions.push('성향이 닮아 고집이 맞서기 쉬워요. 한 번씩 번갈아 양보하세요.');
    if (!cautions.length) cautions.push('익숙해질수록 표현이 줄기 쉬워요. 고마운 일은 그날 말로 전하세요.');
    var bars = subs.map(function (s) {
      return '<div class="sub-row"><span>' + s[0] + '</span><div class="sub-bar"><i style="width:' + s[1] + '%"></i></div><b>' + s[1] + '점</b></div>';
    }).join('');
    var g1 = $('mGender1').value, g2 = $('mGender2').value;
    var god12 = S.tenGod(r1.pillars.day.stem, r2.pillars.day.stem);
    var god21 = S.tenGod(r2.pillars.day.stem, r1.pillars.day.stem);
    var GOD_MEAN = {
      '비견': '친구처럼 편하고 대등한 존재', '겁재': '경쟁심과 자극을 주는 존재',
      '식신': '편안함과 즐거움을 주는 존재', '상관': '설렘과 표현을 끌어내는 존재',
      '편재': '활력과 현실 감각을 주는 존재', '정재': '안정과 신뢰를 주는 존재',
      '편관': '긴장감과 카리스마로 끌리는 존재', '정관': '존중과 책임감을 느끼게 하는 존재',
      '편인': '깊은 이해와 위로를 주는 존재', '정인': '포근하게 감싸 주는 존재'
    };
    var genderHtml = '<h3>서로에게 어떤 존재인가요</h3><p>' + n1 + '에게 ' + josa(n2, '은', '는') + ' ' + (GOD_MEAN[god12] || '특별한 존재') + '예요. ' +
      n2 + '에게 ' + josa(n1, '은', '는') + ' ' + (GOD_MEAN[god21] || '특별한 존재') + '예요.</p>';
    if (g1 && g2) {
      genderHtml += '<h3>성별·음양 조화</h3><p>' + (g1 !== g2
        ? '서로 다른 음양이 만나 끌리는 조합이에요. ' +
          (((g1 === 'M' && (god12 === '정재' || god12 === '편재')) || (g2 === 'M' && (god21 === '정재' || god21 === '편재')))
            ? '남자에게 상대가 연인·아내 자리에 들어와요. 사주에서는 인연이 깊다고 봐요. ' : '') +
          (((g1 === 'F' && (god12 === '정관' || god12 === '편관')) || (g2 === 'F' && (god21 === '정관' || god21 === '편관')))
            ? '여자에게 상대가 연인·남편 자리에 들어와요. 사주에서는 진지한 인연으로 봐요.'
            : '연애도 결혼도 서두르지 않고 맞춰 가는 조합이에요.')
        : '공감대가 넓고 친구처럼 편한 점이 강점이에요. 맡을 일은 미리 나눠 두세요.') + '</p>';
      genderHtml += '<h3>연애 스타일</h3><p>' + josa(n1, '은', '는') + ' ' + EL_LOVE[e1] + '. ' + josa(n2, '은', '는') + ' ' + EL_LOVE[e2] + '. 서로 원하는 표현을 하나씩 말해 보세요.</p>';
      genderHtml += '<h3>결혼·동거하면</h3><p>생활비와 집안일은 역할을 나눠 맡으세요. 돈 관리는 ' +
        josa((r1.counts[3] >= r2.counts[3]) ? n1 : n2, '이', '가') + ' 맡고, 큰 결정은 함께 하세요. 연락 빈도와 혼자 있는 시간도 미리 정해 두세요.</p>';
      genderHtml += '<h3>갈등 패턴과 화해법</h3><p>' + ((stemRel.t === '상극' || yearRel.t === '충')
        ? '부딪힐 때는 말의 강도가 세지기 쉬워요. 그날은 결론을 미루고 하루 뒤에 다시 이야기하세요.'
        : '크게 부딪히는 조합은 아니에요. 대신 속마음을 쌓아 두면 한 번에 터지니 그때그때 말하세요.') + '</p>';
    } else {
      genderHtml += '<div class="match-gender-ask"><span>성별을 고르면 음양 조화·연애·결혼 풀이까지 나와요.</span>' +
        '<button type="button" data-match-gender="F">둘 다 여자</button>' +
        '<button type="button" data-match-gender="M">둘 다 남자</button>' +
        '<button type="button" data-match-gender="FM">여자 × 남자</button></div>';
    }
    var animalNotes = [[r1, n1], [r2, n2]].filter(function (x) { return x[0].sajuYear < x[0].solar.year; })
      .map(function (x) { return josa(x[1], '은', '는') + ' 입춘(2월 초) 전에 태어나 ' + x[0].solar.year + '년 띠가 아닌 ' + x[0].animal + '띠로 봐요.'; });
    var box = $('matchResult');
    var matchCpItem = ((C.coupang.products || {})[EL_KEYS[weak1]] || [])[0];
    var matchCp = matchCpItem && matchCpItem.url
      ? '<div class="cp-inline cp-f-text match-cp"><p class="disc cp-inline-disc">' + esc(C.coupang.disclosure) + '</p><a href="' + esc(matchCpItem.url) + '" target="_blank" rel="sponsored nofollow noopener">'
        + '<span class="cp-inline-tag">광고 · 행운템</span>'
        + (matchCpItem.image ? '<span class="cp-thumb-wrap"><img class="cp-thumb-sm" src="' + esc(matchCpItem.image) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"><span class="img-ref">이미지는 참고용</span></span>' : '')
        + '<span class="cp-inline-text"><b>' + n1 + '에게 부족한 ' + EL_NAME[weak1] + ' 기운, ' + josa(esc(matchCpItem.title), '으로', '로') + ' 채워 보세요</b></span>'
        + '<span class="cp-inline-go">쿠팡에서 보기 →</span></a></div>'
      : '';
    function showMatchResult() {
    box.hidden = false;
    box.innerHTML =
      (matchFromShared ? '<div class="shared-match-banner"><span>친구가 보낸 궁합이에요</span><a href="#matchForm" id="matchMyTurn">나도 궁합 보기</a></div>' : '') +
      '<div class="match-score">' + score + '점</div>' +
      '<p class="match-basis">' + n1 + ' ' + ($('mCal1').value === 'lunar' ? '음력' : '양력') + ' 기준 · ' + n2 + ' ' + ($('mCal2').value === 'lunar' ? '음력' : '양력') + ' 기준으로 계산했어요. 띠, 태어난 날의 기운, 서로 채워 주는 오행을 합친 점수예요. 재미로 봐 주세요.</p>' +
      '<p class="match-lines"><b>' + n1 + ' (' + r1.animal + '띠) × ' + n2 + ' (' + r2.animal + '띠)</b><br>' + verdict + '</p>' +
      (animalNotes.length ? '<p class="hint" style="text-align:center">' + animalNotes.join(' ') + '</p>' : '') +
      '<div class="match-subs">' + bars + '</div>' +
      '<div class="match-summary"><p><b>강점</b> · ' + strengths[0] + '</p><p><b>주의</b> · ' + cautions[0] + '</p></div>' +
      '<details class="match-more"><summary>상세 풀이 펼쳐 보기</summary><div class="match-detail">' +
      '<h3>두 사람의 기운</h3><p>' + josa(n1, '은', '는') + ' ' + EL_TRAIT[e1] + '이에요. ' +
      josa(n2, '은', '는') + ' ' + EL_TRAIT[e2] + '이에요.</p>' +
      '<h3>띠 궁합</h3><p>' + r1.animal + '띠와 ' + r2.animal + '띠는 ' + relLabel(yearRel.t) + ' 관계예요. ' + yearRel.d + '.</p>' +
      '<h3>성향 궁합</h3><p>' + stemRel.d + '. ' + EL_LOVE[e1] + '.</p>' +
      '<h3>함께 사는 호흡</h3><p>' + dayRel.d + '. 집안일과 쉬는 시간은 미리 정해 두세요.</p>' +
      (hourRel ? '<h3>태어난 시간 궁합</h3><p>속마음과 생활 리듬까지 본 궁합이에요. ' + hourRel.d + '.</p>' : '<p class="hint">태어난 시간을 넣으면 속마음 궁합까지 더 자세히 나와요.</p>') +
      '<h3>부족한 기운 채우기</h3><p>' + n1 + '에게 부족한 기운은 ' + EL_NAME[weak1] + ' 기운이에요.' + (fill1 ? ' ' + josa(n2, '이', '가') + ' 그 기운이 넉넉해서 채워 줘요.' : ' ' + n2 + '에게도 많지 않으니 함께 채우세요.') +
      ' ' + n2 + '에게 부족한 기운은 ' + EL_NAME[weak2] + ' 기운이에요.' + (fill2 ? ' 이 기운은 ' + josa(n1, '이', '가') + ' 채워 줘요.' : ' 이 기운은 둘이 함께 채우세요.') + '</p>' +
      '<h3>이 인연의 강점</h3><p>' + strengths.join(' ') + '</p>' +
      '<h3>주의할 점</h3><p>' + cautions.join(' ') + '</p>' +
      genderHtml +
      '<h3>오래가는 비결</h3><p>' + ((hasChung || stemRel.t === '상극') ? '다툰 날은 결론을 미루고 하루 뒤에 다시 이야기하세요.' : '다툰 날은 그날 안에 풀고, 고마운 일은 말로 표현하세요.') + ' ' + strengths[0] + ' 점수는 참고만 하세요. 관계는 두 사람이 만들어 가요.</p>' +
      '</div></details>' +
      matchCp +
      '<button class="btn full love-tarot-btn" type="button" data-love-tarot style="margin-top:14px">💗 그 사람과 이번 주, 연애타로</button>' +
      '<p class="hint" style="margin-top:14px">공유 링크에 두 사람의 이름과 생년월일시가 포함돼요. 받는 사람만 볼 수 있게 보내 주세요.</p>' +
      '<button class="btn full" type="button" id="matchShareBtn" style="margin-top:10px">궁합 결과 카톡으로 공유하기</button>' +
      '<div class="match-share-grid"><button class="btn ghost" type="button" id="matchCopyBtn">링크 복사</button>' +
      '<button class="btn ghost" type="button" id="matchSaveBtn">이미지 저장</button></div>' +
      '<p class="toast" id="matchToast" role="status"></p>';
    /* G-2 요약→상세 순서로 같은 문장 제거, 빈 제목 숨기기 */
    (function () {
      var used = {};
      var els = box.querySelectorAll('.match-summary p, .match-detail p');
      Array.prototype.forEach.call(els, function (el) {
        var kept = splitSentences(el.textContent).filter(function (x) {
          var k = x.trim().replace(/^(강점|주의)\s*·\s*/, ''); if (!k || used[k]) return false; used[k] = 1; return true;
        }).join('').trim();
        if (!kept) {
          el.hidden = true;
        } else if (kept !== el.textContent.trim()) {
          /* 강점/주의 라벨(b)은 유지 */
          var b = el.querySelector('b');
          el.textContent = '';
          if (b) { el.appendChild(b); el.appendChild(document.createTextNode(' · ' + kept.replace(/^(강점|주의)\s*·\s*/, ''))); }
          else el.textContent = kept;
        }
      });
      /* 내용이 다 비워진 제목은 함께 숨겨요 */
      Array.prototype.forEach.call(box.querySelectorAll('.match-detail h3'), function (h) {
        var n = h.nextElementSibling, has = false;
        while (n && n.tagName !== 'H3') { if (!n.hidden && n.textContent.trim()) has = true; n = n.nextElementSibling; }
        if (!has) h.hidden = true;
      });
    })();
    var shareUrl = MAIN_URL + '?utm_source=kakao&utm_medium=share#m=' + $('mBirth1').value.replace(/\D/g, '') + '-' + $('mBirth2').value.replace(/\D/g, '') +
      ($('mCal1').value === 'lunar' ? '&c1=l' : '') + ($('mCal2').value === 'lunar' ? '&c2=l' : '') +
      ($('mCal1').value === 'lunar' && $('mLeap1').checked ? '&l1=1' : '') + ($('mCal2').value === 'lunar' && $('mLeap2').checked ? '&l2=1' : '') +
      ($('mGender1').value ? '&g1=' + $('mGender1').value : '') + ($('mGender2').value ? '&g2=' + $('mGender2').value : '') +
      ($('mHour1').value !== '' ? '&h1=' + $('mHour1').value : '') + ($('mHour2').value !== '' ? '&h2=' + $('mHour2').value : '') +
      ($('mName1').value.trim() ? '&n1=' + encodeURIComponent($('mName1').value.trim()) : '') +
      ($('mName2').value.trim() ? '&n2=' + encodeURIComponent($('mName2').value.trim()) : '');
    $('matchShareBtn').addEventListener('click', function () {
      if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('match_share', { method: 'kakao', score: score });
      var fallback = function () { sendToKakao('💕 우리 궁합 ' + score + '점!\n' + verdict + '\n결과 보기 👉 ' + shareUrl); };
      if (kakaoShareFeed('💕 우리 궁합 ' + score + '점!', '눌러서 결과 보기', shareUrl, '궁합 결과 보기', fallback)) return;
      fallback();
    });
    if ($('matchCopyBtn')) $('matchCopyBtn').addEventListener('click', function () {
      if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('match_share', { method: 'copy', score: score });
      copyText(shareUrl.replace('utm_source=kakao','utm_source=copy'), function () { $('matchToast').textContent = '궁합 링크를 복사했어요.'; },
        function () { $('matchToast').textContent = shareUrl.replace('utm_source=kakao','utm_source=copy'); });
    });
    if ($('matchSaveBtn')) $('matchSaveBtn').addEventListener('click', function () {
      var cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1080;
      var x = cv.getContext('2d');
      var grd = x.createRadialGradient(540, 300, 60, 540, 560, 900);
      grd.addColorStop(0, '#3a2566'); grd.addColorStop(1, '#0d0828');
      x.fillStyle = grd; x.fillRect(0, 0, 1080, 1080);
      x.textAlign = 'center'; x.fillStyle = '#c4b6ff'; x.font = '700 40px sans-serif';
      x.fillText('사플릭스 · 궁합', 540, 150);
      x.fillStyle = '#fff'; x.font = '700 56px sans-serif';
      x.fillText(n1.replace(/&amp;/g,'&').replace(/&lt;/g,'<') + ' × ' + n2.replace(/&amp;/g,'&').replace(/&lt;/g,'<'), 540, 300);
      x.fillStyle = '#ffcf7d'; x.font = '900 220px sans-serif';
      x.fillText(score + '점', 540, 560);
      x.fillStyle = '#fff'; x.font = '700 44px sans-serif';
      x.fillText(verdict.replace(/[💕💗💓]/g, '').trim(), 540, 680);
      x.fillStyle = '#d8ceff'; x.font = '400 36px sans-serif';
      x.fillText(strengths[0], 540, 780);
      x.fillStyle = '#a49bd6'; x.font = '400 32px sans-serif';
      x.fillText('무료 궁합 보기 · free-saju.kro.kr', 540, 980);
      window.SAJU_SAVE_IMAGE(window.SAJU_CANVAS_BLOB(cv), '궁합-' + score + '점.png', '우리 궁합 ' + score + '점',
        '우리 궁합 ' + score + '점! ' + shareUrl,
        function (m) { $('matchToast').textContent = m; });
    });
    /* 48 성별 바로 고르기 */
    Array.prototype.forEach.call(box.querySelectorAll('[data-match-gender]'), function (b) {
      b.addEventListener('click', function () {
        var v = b.dataset.matchGender;
        if (v === 'FM') { $('mGender1').value = 'F'; $('mGender2').value = 'M'; }
        else { $('mGender1').value = v; $('mGender2').value = v; }
        $('matchBtn').click();
      });
    });
    if ($('matchMyTurn')) $('matchMyTurn').addEventListener('click', function () {
      matchFromShared = false;
      try { sessionStorage.removeItem('shared-match-hash'); } catch (e) {}
      $('mName1').value = ''; $('mName2').value = '';
      $('mBirth1').value = ''; $('mBirth2').value = '';
      box.hidden = true;
      setTimeout(function () { $('mBirth1').focus(); }, 350);
    });
    try { if (!history.state || history.state.view !== 'match') history.pushState({ view: 'match' }, ''); } catch (e) {}
    box.scrollIntoView({ block: 'start' });
    keepInView(box);
    if (!matchFromShared) openCoupangPopup('궁합 점수가 나왔어요! 행운템은?',
      ($('mName1').value.trim() || '나') + '에게 부족한 ' + EL_NAME[weak1] + ' 기운, ' + (matchCpItem ? matchCpItem.title : '행운템'), matchCpItem, 'match', 'matchResult');
    }
    if (!window.SAJU_LOADING || !window.SAJU_LOADING(
      '두 사람의 기운을 맞춰보는 중이에요',
      '띠와 성향의 호흡을 살펴보고 있어요',
      showMatchResult
    )) {
      if (!window.SAJU_LOADING) showMatchResult();
    }
  });

  /* 위쪽 사진·광고가 늦게 떠서 화면이 밀리면 궁합 총점이나 결과 제목이 상단 바 뒤로 숨어요. 멈춘 뒤 자리를 다시 맞추고, 직접 움직이면 그만둬요. */
  function keepInView(box) {
    var moved = false, evs = ['touchstart', 'wheel', 'keydown', 'pointerdown'];
    function stop() { moved = true; }
    evs.forEach(function (ev) { window.addEventListener(ev, stop, { passive: true }); });
    [700, 1500, 2600].forEach(function (ms, i, arr) {
      setTimeout(function () {
        if (!moved && !box.hidden) {
          var bar = document.querySelector('header.top') || document.querySelector('header');
          var top = box.getBoundingClientRect().top, min = bar ? bar.getBoundingClientRect().bottom : 0;
          if (top < min || top > min + 80) box.scrollIntoView({ block: 'start' });
        }
        if (i === arr.length - 1) evs.forEach(function (ev) { window.removeEventListener(ev, stop); });
      }, ms);
    });
  }

  function syncMatchLeap() {
    $('mLeapWrap1').hidden = $('mCal1').value !== 'lunar';
    $('mLeapWrap2').hidden = $('mCal2').value !== 'lunar';
  }
  /* G-1 저장된 값·음력이 있으면 접힌 칸을 펼쳐서 보여 줘요 */
  function syncMatchAdv() {
    [1, 2].forEach(function (n) {
      var adv = $('mAdv' + n); if (!adv) return;
      if ($('mName' + n).value || $('mHour' + n).value !== '' || $('mGender' + n).value) adv.open = true;
    });
  }
  $('mCal1').addEventListener('change', syncMatchLeap);
  $('mCal2').addEventListener('change', syncMatchLeap);
  syncMatchLeap();

  var matchFromShared = false;
  var matchFirstLoad = true;
  function loadMatchFromUrl() {
    var firstLoad = matchFirstLoad; matchFirstLoad = false;
    /* 띠 궁합 페이지에서 넘어온 생일은 주소가 아니라 같은 탭 저장소로 받아 바로 지워요 */
    try {
      var handed = sessionStorage.getItem('tti-match');
      if (handed) {
        sessionStorage.removeItem('tti-match');
        var h = JSON.parse(handed);
        if (/^\d{8}$/.test(h.b1) && /^\d{8}$/.test(h.b2)) {
          $('mBirth1').value = h.b1; $('mBirth2').value = h.b2;
          $('mName1').value = ''; $('mName2').value = '';
          $('mCal1').value = h.c1 === 'lunar' ? 'lunar' : 'solar';
          $('mCal2').value = h.c2 === 'lunar' ? 'lunar' : 'solar';
          $('mLeap1').checked = !!h.l1; $('mLeap2').checked = !!h.l2;
          $('mGender1').value = ''; $('mGender2').value = '';
          $('mHour1').value = ''; $('mHour2').value = '';
          syncMatchLeap(); syncMatchAdv();
          $('matchBtn').click();
          return;
        }
      }
    } catch (e) { /* 저장소 불가 환경에서는 공유 링크만 처리해요 */ }
    /* 공유 링크는 #m=(해시라 서버로 안 감), 예전 ?m= 링크도 열어 줘요 */
    var hash = location.hash.replace(/^#/, '');
    var q = new URLSearchParams(hash.indexOf('m=') >= 0 ? hash : location.search);
    var m = q.get('m');
    if (!m && firstLoad) {
      /* 같은 탭에서 홈·다른 링크를 새로 열 때는 예전 궁합을 되살리지 않아요. 새로고침일 때만 복원해요. */
      var navType = '';
      try { var nav = performance.getEntriesByType('navigation')[0]; navType = nav ? nav.type : ''; } catch (e) {}
      if (navType !== 'reload') { try { sessionStorage.removeItem('shared-match-hash'); } catch (e) {} }
      try {
        m = navType === 'reload' ? (sessionStorage.getItem('shared-match-hash') || '') : '';
        if (m) { q = new URLSearchParams(m); m = q.get('m') || m; }
      } catch (e) {}
    }
    if (m && /^\d{8}-\d{8}$/.test(m)) {
      matchFromShared = true;
      window.__sharedLanding = true; /* 공유 결과 위에 음성 질문 팝업이 덮이지 않게 */
      try { sessionStorage.setItem('shared-match-hash', q.toString()); } catch (e) {}
      var parts = m.split('-');
      $('mBirth1').value = parts[0]; $('mBirth2').value = parts[1];
      $('mName1').value = q.get('n1') || '';
      $('mName2').value = q.get('n2') || '';
      $('mCal1').value = q.get('c1') === 'l' ? 'lunar' : 'solar';
      $('mCal2').value = q.get('c2') === 'l' ? 'lunar' : 'solar';
      $('mLeap1').checked = q.get('l1') === '1';
      $('mLeap2').checked = q.get('l2') === '1';
      $('mGender1').value = (q.get('g1') === 'M' || q.get('g1') === 'F') ? q.get('g1') : '';
      $('mGender2').value = (q.get('g2') === 'M' || q.get('g2') === 'F') ? q.get('g2') : '';
      $('mHour1').value = (q.get('h1') !== null && q.get('h1') !== '') ? q.get('h1') : '';
      $('mHour2').value = (q.get('h2') !== null && q.get('h2') !== '') ? q.get('h2') : '';
      syncMatchLeap(); syncMatchAdv();
      $('matchBtn').click();
      try { history.replaceState(null, '', location.pathname); } catch (e) { /* 무시 */ }
    }
  }
  loadMatchFromUrl();
  window.addEventListener('hashchange', loadMatchFromUrl);

  /* ---------- 결과 이미지 저장 ---------- */
  var EL_HEX = ['#2fae6f', '#f0553f', '#e0a63a', '#a9b2bf', '#3f6fe0'];
  function svgImg(svg) {
    return new Promise(function (ok) {
      var im = new Image();
      var done=false; function fin(v){ if(!done){done=true;ok(v);} } im.onload=function(){fin(im);}; im.onerror=function(){fin(null);}; setTimeout(function(){fin(null);},2000);
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" '));
    });
  }
  function rrect(x, c, y, w, h, r) { x.beginPath(); x.moveTo(c + r, y); x.arcTo(c + w, y, c + w, y + h, r); x.arcTo(c + w, y + h, c, y + h, r); x.arcTo(c, y + h, c, y, r); x.arcTo(c, y, c + w, y, r); x.closePath(); }
  function makeCard() {
    var o = last.o, r = last.r, P = r.pillars, ds = P.day.stem;
    var W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var x = cv.getContext('2d');
    var SANS = '"Noto Sans KR", "Apple SD Gothic Neo", sans-serif', SERIF = '"Gowun Batang", serif';
    return window.SAJU_FONTS_READY().then(function () {
      return svgImg(window.ANIMAL_SVG ? window.ANIMAL_SVG(P.year.branch) : '<svg viewBox="0 0 100 100"></svg>');
    }).then(function (aniImg) {
      var g = x.createRadialGradient(W / 2, 260, 60, W / 2, 520, 1000);
      g.addColorStop(0, '#2e2070'); g.addColorStop(.55, '#140d3a'); g.addColorStop(1, '#07051a');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      for (var si = 0; si < 140; si++) { x.globalAlpha = .2 + ((si * 37) % 10) / 14; x.fillStyle = '#fff'; x.beginPath(); x.arc((si * 197.3) % W, (si * 113.7) % H, .6 + (si % 4) * .5, 0, Math.PI * 2); x.fill(); }
      x.globalAlpha = 1;
      x.strokeStyle = 'rgba(196,182,255,.55)'; x.lineWidth = 3; x.strokeRect(36, 36, W - 72, H - 72);
      x.strokeStyle = 'rgba(196,182,255,.22)'; x.lineWidth = 1.5; x.strokeRect(50, 50, W - 100, H - 100);
      x.textAlign = 'center'; x.fillStyle = '#c4b6ff'; x.font = '700 34px ' + SERIF;
      x.fillText('사플릭스 2027년 운세', W / 2, 130);
      if (aniImg) {
        x.save(); x.beginPath(); x.arc(W / 2, 290, 112, 0, Math.PI * 2); x.fillStyle = '#fbf3dd'; x.fill();
        x.lineWidth = 8; x.strokeStyle = '#b9a6ff'; x.shadowColor = 'rgba(185,166,255,.8)'; x.shadowBlur = 30; x.stroke(); x.clip(); x.drawImage(aniImg, W / 2 - 100, 190, 200, 200); x.restore();
      }
      var who = o.name ? o.name + '님' : '나';
      x.fillStyle = '#ffffff'; x.font = '700 64px ' + SANS;
      x.fillText(who + '의 사주팔자', W / 2, 500);
      x.fillStyle = '#c9c1ef'; x.font = '400 34px ' + SANS;
      x.fillText(T.dayStem[ds].nature + '의 사주 · ' + r.animal + '띠', W / 2, 560);
      var cols = [['시주', P.hour], ['일주', P.day], ['월주', P.month], ['연주', P.year]];
      var bw = 200, gap = 26, sx = (W - (bw * 4 + gap * 3)) / 2, top = 620;
      cols.forEach(function (c, i) {
        var bx = sx + i * (bw + gap);
        x.fillStyle = '#c9c1ef'; x.font = '400 28px ' + SANS; x.fillText(c[0], bx + bw / 2, top);
        if (!c[1]) {
          x.fillStyle = 'rgba(255,255,255,.08)'; rrect(x, bx, top + 22, bw, 340, 24); x.fill();
          x.fillStyle = '#a49bd6'; x.font = '400 30px ' + SANS; x.fillText('모름', bx + bw / 2, top + 205); return;
        }
        [[S.STEMS_HJ[c[1].stem], stemEl(c[1].stem)], [S.BRANCHES_HJ[c[1].branch], S.BRANCH_ELEMENT[c[1].branch]]].forEach(function (t, k) {
          var by = top + 22 + k * 176;
          x.fillStyle = EL_HEX[t[1]]; rrect(x, bx, by, bw, 160, 24); x.fill();
          if (i === 1 && k === 0) { x.lineWidth = 6; x.strokeStyle = '#f7d27a'; x.stroke(); }
          x.fillStyle = '#fff'; x.font = '700 96px ' + SERIF; x.fillText(t[0], bx + bw / 2, by + 116);
        });
      });
      var counts = r.counts, max = Math.max.apply(null, counts), min = Math.min.apply(null, counts);
      var bx0 = 110, by0 = 1040, bwid = (W - 220 - 4 * 18) / 5;
      counts.forEach(function (n, i) {
        var bx = bx0 + i * (bwid + 18);
        x.fillStyle = 'rgba(255,255,255,.07)'; rrect(x, bx, by0, bwid, 120, 20); x.fill();
        x.fillStyle = EL_HEX[i]; x.beginPath(); x.arc(bx + 34, by0 + 40, 12, 0, Math.PI * 2); x.fill();
        x.textAlign = 'left'; x.fillStyle = '#e9f1ee'; x.font = '700 28px ' + SANS; x.fillText(EL_NAME[i], bx + 54, by0 + 50);
        x.textAlign = 'center'; x.fillStyle = n === max ? '#f7d27a' : n === min ? '#ff9b85' : '#fff'; x.font = '700 40px ' + SANS;
        x.fillText(n + '개', bx + bwid / 2, by0 + 100);
      });
      x.fillStyle = '#ffcf7d'; x.font = '700 30px ' + SANS;
      x.fillText(lastYear ? lastYear.year + '년 · ' + lastYear.title.replace(/예요$/, '') + '  ' + starStr(lastYear.sc) : '', W / 2, 1222);
      x.fillStyle = '#a49bd6'; x.font = '400 26px ' + SANS;
      var site = location.host ? (location.host + location.pathname.replace(/index\.html$/, '').replace(/\/$/, '')) : '';
      x.fillText(site ? '무료 사주 보기 · ' + site : '무료로 내 사주도 봐 보세요', W / 2, 1272);
      return window.SAJU_CANVAS_BLOB(cv);
    });
  }
  function saveResultImage(btn) {
    if (!last) return;
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('saju_share', { method: 'image' });
    btn.disabled = true; $('toast').textContent = '이미지를 만드는 중이에요…';
    var name = '사주-' + (last.o.name || '결과') + '.png';
    window.SAJU_SAVE_IMAGE(makeCard(), name, C.siteName, '내 사주 결과 이미지예요. ' + MAIN_URL,
      function (m) { $('toast').textContent = m; }).then(function () { btn.disabled = false; });
  }
  if ($('saveBtn')) $('saveBtn').addEventListener('click', function () { saveResultImage($('saveBtn')); });
  if ($('saveBtnTop')) $('saveBtnTop').addEventListener('click', function () { saveResultImage($('saveBtnTop')); });
  /* 100 좋은 달 .ics 저장 */
  if ($('icsBtn')) $('icsBtn').addEventListener('click', function () {
    if (!monthData.length) return;
    var best = monthData.slice().sort(function (a, b) { return b.sc - a.sc; })[0];
    var Y = C.fortuneYear, mm = ('0' + best.m).slice(-2);
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//free-saju//KO', 'BEGIN:VEVENT',
      'UID:goods-' + Y + mm + '@free-saju.kro.kr',
      'DTSTAMP:' + Y + '0101T000000Z',
      'DTSTART;VALUE=DATE:' + Y + mm + '01',
      'SUMMARY:' + Y + '년 ' + best.m + '월, 내 흐름이 가장 좋은 달',
      'DESCRIPTION:사플릭스에서 다시 확인해 보세요. https://free-saju.kro.kr/',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = '좋은달-' + Y + '-' + mm + '.ics';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });
  /* 91 인앱 브라우저에서만 안내, 98 첫 화면 타로 연속 기록 */
  if (/KAKAOTALK|Instagram/i.test(navigator.userAgent) && $('inAppHint')) $('inAppHint').hidden = false;
  (function () {
    var box = $('homeStreak'); if (!box) return;
    try {
      var st = JSON.parse(localStorage.getItem('tarotStreak') || 'null');
      if (!st || !st.count) return;
      var d = new Date(Date.now() + 9 * 3600000);
      var today = d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate();
      var y = new Date(Date.now() + 9 * 3600000 - 86400000);
      var yday = y.getUTCFullYear() + '-' + (y.getUTCMonth() + 1) + '-' + y.getUTCDate();
      if (st.last !== today && st.last !== yday) return;
      box.innerHTML = '🔥 타로 ' + (Number(st.count)||0) + '일 연속! <a href="#tarot">오늘 카드 보기 →</a>';
      box.hidden = false;
    } catch (e) {}
  })();
  /* 96 저장된 생일 상자 */
  syncSavedBirth();
  if ($('savedBirthDel')) $('savedBirthDel').addEventListener('click', function () {
    try { localStorage.removeItem('saju-saved-birth'); } catch (e) {}
    if ($('saveBirthConsent')) $('saveBirthConsent').checked = false;
    syncSavedBirth();
  });
  if ($('savedBirthGo')) $('savedBirthGo').addEventListener('click', function () {
    var v = null;
    try { v = JSON.parse(localStorage.getItem('saju-saved-birth') || 'null'); } catch (e) {}
    if (!v) return;
    $('birth8').value = v.birth8;
    $('birth8').dispatchEvent(new Event('input', { bubbles: true }));
    (v.gender === 'M' ? $('gM') : $('gF')).checked = true;
    (v.calendar === 'lunar' ? $('calL') : $('calS')).checked = true;
    $('leap').checked = !!v.leap; syncCal();
    if (v.hour !== '' && v.hour !== null && v.hour !== undefined) { $('hour').value = String(v.hour); $('minute').value = v.minute || 0; if ($('timeDetails')) $('timeDetails').open = true; }
    syncTime(); syncBirthPreview();
    run(readForm(), false, function () { var t = $('r-today'); if (t) { if (t._openFold) t._openFold(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, true);
  });
  /* 34 이어 보기: 본 항목 ✓, 안 본 항목 앞으로 */
  (function () {
    var seen = {};
    function mark(key) {
      if (seen[key]) return; seen[key] = true;
      var a = document.querySelector('[data-next="' + key + '"]');
      if (a) { a.classList.add('done'); var b = a.querySelector('b'); if (b && b.textContent.indexOf('✓') < 0) b.textContent += ' ✓'; }
      var grid = document.querySelector('.next-grid');
      if (grid) Array.prototype.slice.call(grid.children).sort(function (x, y) {
        return (seen[x.dataset.next] ? 1 : 0) - (seen[y.dataset.next] ? 1 : 0);
      }).forEach(function (el) { grid.appendChild(el); });
      if (Object.keys(seen).length >= 4 && $('nextTitle')) $('nextTitle').textContent = '다 봤어요! 또 볼까요?';
    }
    document.querySelectorAll('[data-next]').forEach(function (a) {
      a.addEventListener('click', function () { mark(a.dataset.next); });
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          if (e.target.id === 'tarotResult' && !e.target.hidden) mark('tarot');
          if (e.target.id === 'matchResult' && !e.target.hidden) mark('match');
          if (e.target.id === 'shop') mark('shop');
        });
      }, { threshold: 0.2 });
      ['tarotResult', 'matchResult', 'shop'].forEach(function (id) { if ($(id)) io.observe($(id)); });
    }
  })();
  /* 39 결과/궁합에서 뒤로 가면 이전 화면으로 */
  window.addEventListener('popstate', function (e) {
    if (!$('cpModal').hidden) { hideModal(); return; } /* 뒤로 가기는 팝업만 닫아요 */
    var view = e.state && e.state.view;
    if (!view && !$('result').hidden) {
      $('result').hidden = true; syncFab();
      $('form').scrollIntoView({ block: 'start' });
    }
    if (!view && !$('matchResult').hidden && matchFromShared) {
      /* 공유 궁합은 그대로 두고 목록 위치로만 이동 */
      $('matchForm').scrollIntoView({ block: 'start' });
    }
  });
  (function () {
    var q = new URLSearchParams(location.search), f = q.get('friend');
    if (!f || !/^\d+-\d+$/.test(f)) return;
    var p = f.split('-'), stem = +p[0], branch = +p[1];
    if (stem > 9 || branch > 11 || !$('friendBanner')) return;
    window.__sharedLanding = true;
    $('friendBanner').textContent = '친구는 ' + T.dayStem[stem].nature + '의 사주 · ' + S.ANIMALS[branch] + '띠래요. 나는 어떤 사주일까요? 아래에서 바로 확인해 보세요.';
    $('friendBanner').hidden = false;
  })();
  // 예전에 보낸 결과 링크는 열어 주되, 주소에 든 정보는 바로 지움
  if (fromQuery()) {
    window.__sharedLanding = true;
    try { history.replaceState(null, '', location.pathname); } catch (e) { /* 무시 */ }
    run(readForm(), false, function () { $('sharedBanner').hidden = false; });
  }
  /* 전환 1주차: 사주 결과 → 신년운세로 갈 때 생일을 주소에 넣지 않고 이 탭 안에서만 한 번 넘겨요 */
  ['yatNewyear', 'yearNewyearLink', 'nextNewyear'].forEach(function (id) {
    var a = $(id); if (!a) return;
    a.addEventListener('click', function () {
      if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('saju_to_newyear', { from_result: !!last });
      try {
        if (last && last.o) sessionStorage.setItem('saflex-transfer', JSON.stringify({
          birth8: String(last.o.year) + ('0' + last.o.month).slice(-2) + ('0' + last.o.day).slice(-2),
          calendar: last.o.calendar, leap: !!last.o.leap, hour: last.o.hour, gender: last.o.gender || ''
        }));
      } catch (e) {}
    });
  });
  /* 신년운세 → 사주로 돌아온 경우: 입력값을 채워 두고 성별만 고르면 바로 보게 해요 (팝업으로 다시 막지 않음) */
  (function () {
    var v = null;
    try { v = JSON.parse(sessionStorage.getItem('saflex-transfer-to-saju') || 'null'); sessionStorage.removeItem('saflex-transfer-to-saju'); } catch (e) {}
    if (!v || !/^\d{8}$/.test(v.birth8 || '')) return;
    window.__sharedLanding = true;
    $('birth8').value = v.birth8;
    $('birth8').dispatchEvent(new Event('input', { bubbles: true }));
    (v.calendar === 'lunar' ? $('calL') : $('calS')).checked = true;
    $('leap').checked = !!v.leap; syncCal();
    if (v.hour !== '' && v.hour !== null && v.hour !== undefined) $('hour').value = String(v.hour);
    var gender = v.gender || '';
    if (!gender) {
      try { var sv = JSON.parse(localStorage.getItem('saju-saved-birth') || 'null'); if (sv && sv.birth8 === v.birth8) gender = sv.gender || ''; } catch (e) {}
    }
    if (gender === 'M') $('gM').checked = true; else if (gender === 'F') $('gF').checked = true;
    syncBirthPreview();
    setTimeout(function () {
      $('form').scrollIntoView({ block: 'start' });
      if (gender) run(readForm(), true, null, true);
      else { $('err').textContent = '생일과 태어난 시를 채워 뒀어요. 성별만 고르면 바로 나와요.'; $('gF').focus({ preventScroll: true }); }
    }, 60);
  })();
  $('myTurn').addEventListener('click', function () { $('sharedBanner').hidden = true; setTimeout(function () { $('againBtn').click(); }, 0); });
})();
