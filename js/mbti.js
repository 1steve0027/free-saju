/* 사주로 보는 내 MBTI: 일간 음양(E/I) · 재관 대 식인(S/N) · 사주 온도(T/F) · 신강신약(J/P) */
(function () {
  'use strict';
  var S = window.Saju, D = window.SAJU_MBTI, C = window.SITE_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  var SITE = 'https://free-saju.kro.kr';
  var STEMS_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var GOD = { '비견': 'bi', '겁재': 'bi', '식신': 'sik', '상관': 'sik', '편재': 'jae', '정재': 'jae', '편관': 'gwan', '정관': 'gwan', '편인': 'in', '정인': 'in' };
  var mine = null;

  function typeOf(r) {
    var P = r.pillars, ds = P.day.stem;
    var c = { bi: 0, sik: 0, jae: 0, gwan: 0, 'in': 0 }, w = { bi: 0, sik: 0, jae: 0, gwan: 0, 'in': 0 };
    r.tenGods.forEach(function (g, i) {
      if (!g) return;
      if (i !== 2 && GOD[g.stem]) { c[GOD[g.stem]]++; w[GOD[g.stem]]++; }
      if (GOD[g.branch]) { c[GOD[g.branch]]++; w[GOD[g.branch]] += (i === 1 ? 2 : 1); } /* 태어난 달(월지)은 힘이 두 배 */
    });
    var e = ds % 2 === 0;
    var real = c.jae + c.gwan, idea = c.sik + c['in'];
    var mg = r.tenGods[1] && GOD[r.tenGods[1].branch];
    var s = real !== idea ? real > idea : (mg === 'sik' || mg === 'in') ? false : true;
    var cold = r.counts[3] + r.counts[4], warm = r.counts[0] + r.counts[1];
    var mb = P.month.branch, warmSeason = mb >= 2 && mb <= 7; /* 인묘진사오미 = 봄·여름 */
    var t = cold !== warm ? cold > warm : !warmSeason;
    var help = w.bi + w['in'], total = w.bi + w.sik + w.jae + w.gwan + w['in'];
    var j = help * 2 >= total;
    return {
      code: (e ? 'E' : 'I') + (s ? 'S' : 'N') + (t ? 'T' : 'F') + (j ? 'J' : 'P'),
      basis: [
        (e ? 'E' : 'I') + ' · 나를 뜻하는 글자 ' + iga(STEMS_KO[ds]) + ' ' + (e ? '밖으로 뻗는 양의 기운' : '안으로 모으는 음의 기운') + '이에요.',
        (s ? 'S' : 'N') + ' · 현실·결과의 별(재성·관성) ' + real + '개, 생각·아이디어의 별(식상·인성) ' + idea + '개' + (real === idea ? ', 같아서 태어난 달로 정했어요.' : '예요.'),
        (t ? 'T' : 'F') + ' · 차가운 기운(쇠·물) ' + cold + '개, 따뜻한 기운(나무·불) ' + warm + '개' + (cold === warm ? ', 같아서 태어난 계절로 정했어요.' : '예요.'),
        (j ? 'J' : 'P') + ' · 나를 돕는 글자가 ' + (j ? '많은 신강 사주예요.' : '적은 신약 사주예요.')
      ]
    };
  }
  /* 받침 보고 이/가 고르기 */
  function iga(word) { var ch = word.charCodeAt(word.length - 1); return word + ((ch >= 0xAC00 && ch <= 0xD7A3 && (ch - 0xAC00) % 28) ? '이' : '가'); }

  function match(a, b) {
    var same = 0; for (var i = 0; i < 4; i++) if (a[i] === b[i]) same++;
    if (a === b) return { score: 85, title: '판박이 궁합', text: '똑같은 유형이에요. 말 안 해도 통하지만 단점도 닮아서, 서로 부족한 부분은 다른 친구에게 도움을 받아요.' };
    if (D[a].good === b) return { score: 96, title: '찰떡 궁합', text: '기운이 서로 채워 주는 짝이에요. 한 사람이 밀고 나가면 다른 사람이 잡아 줘요.' };
    if (D[a].bad === b) return { score: 62, title: '조심 궁합', text: '에너지는 비슷한데 생각하는 방식과 온도가 달라요. 서운할 때 바로 말로 풀면 오히려 오래가요.' };
    if (same === 3) return { score: 82, title: '편한 궁합', text: '비슷한 점이 많아 같이 있으면 편해요. 한 글자 다른 부분이 서로에게 좋은 자극이 돼요.' };
    if (same === 2) return { score: 75, title: '반반 궁합', text: '닮은 점 반, 다른 점 반이에요. 서로 배우는 게 많은 사이예요.' };
    return { score: 78, title: '반전 궁합', text: '정반대라서 신기하게 끌리는 사이예요. 다른 점을 재미로 받아들이면 최고의 팀이 돼요.' };
  }
  function renderMatch(friend) {
    var box = $('mbMatch');
    if (!mine || !D[friend]) { box.innerHTML = ''; return; }
    var m = match(mine, friend);
    box.innerHTML = '<p class="mbti-score"><b>' + m.score + '점</b> ' + m.title + '</p>' +
      '<p>나 <b>' + mine + ' ' + D[mine].name + '</b> × 친구 <b>' + friend + ' ' + D[friend].name + '</b></p><p>' + m.text + '</p>' +
      '<p class="hint">재미로 보는 점수예요. 생년월일로 보는 진짜 궁합은 <a href="/#matchForm">두 사람 사주 궁합</a>에서 볼 수 있어요.</p>';
  }
  function show(res) {
    var code = res.code, t = D[code];
    mine = code;
    $('mbImg').src = 'mbti/og/' + code.toLowerCase() + '.jpg';
    $('mbImg').alt = '내 사주 MBTI ' + code + ' ' + t.name + ' 카드';
    $('mbCode').textContent = '내 사주 MBTI는 ' + code;
    $('mbName').textContent = t.name;
    $('mbLine').textContent = t.line;
    $('mbDesc').textContent = t.desc;
    $('mbBasis').innerHTML = res.basis.map(function (b) { return '<li>' + b + '</li>'; }).join('');
    $('mbPair').innerHTML = [['잘 맞는 유형', t.good], ['조심할 유형', t.bad]].map(function (p) {
      return '<a class="mbti-mini" href="mbti/' + p[1].toLowerCase() + '.html"><small>' + p[0] + '</small><b>' + p[1] + '</b><span>' + D[p[1]].name + '</span></a>';
    }).join('');
    $('mbReal').value = ''; $('mbRealText').textContent = '';
    $('mbtiResult').hidden = false;
    var withT = getWith();
    if (withT) { $('mbFriend').value = withT; renderMatch(withT); $('mbMatchBox').classList.add('mbti-hl'); }
    else { $('mbFriend').value = ''; renderMatch(''); }
    $('mbtiResult').scrollIntoView({ block: 'start' });
  }
  function getWith() {
    try { var w = (new URLSearchParams(location.search).get('with') || '').toUpperCase(); return D[w] ? w : ''; } catch (e) { return ''; }
  }

  $('mbCal').addEventListener('change', function () { $('mbLeapWrap').hidden = $('mbCal').value !== 'lunar'; if ($('mbCal').value !== 'lunar') $('mbLeap').checked = false; });
  $('mbtiForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('mbErr'); err.textContent = '';
    var b = $('mbBirth').value.replace(/\D/g, '');
    if (b.length !== 8) { err.textContent = b.length === 6 ? '태어난 해를 네 자리로 넣어 주세요. 예) 1965년 8월 15일은 19650815' : '생년월일 8자리를 넣어 주세요. 예) 19900515'; $('mbBirth').focus(); return; }
    var y = +b.slice(0, 4), m = +b.slice(4, 6), d = +b.slice(6, 8);
    if (y < 1901 || y > new Date().getFullYear()) { err.textContent = '1901년부터 올해까지의 생년월일을 넣어 주세요.'; $('mbBirth').focus(); return; }
    var lunar = $('mbCal').value === 'lunar';
    var maxD = lunar ? 30 : new Date(y, m, 0).getDate();
    if (m < 1 || m > 12 || d < 1 || d > maxD) { err.textContent = m + '월 ' + d + '일은 없는 날짜예요. 다시 확인해 주세요.'; $('mbBirth').focus(); return; }
    if ($('mbHour').value === '') { err.textContent = '태어난 시를 골라 주세요. 필수 입력이에요.'; $('mbHour').focus(); return; }
    var r;
    try { r = S.calc({ year: y, month: m, day: d, calendar: lunar ? 'lunar' : 'solar', leap: lunar && $('mbLeap').checked, hour: +$('mbHour').value, minute: 0, lon: 127.5 }); }
    catch (x) { err.textContent = x.message || '날짜를 다시 확인해 주세요.'; return; }
    show(typeOf(r));
  });
  $('mbReal').addEventListener('change', function () {
    var v = $('mbReal').value, out = $('mbRealText');
    if (!mine || !v) { out.textContent = ''; return; }
    if (v === 'none') { out.textContent = '그럼 사주가 말하는 ' + mine + '가 내 속마음 MBTI일지도 몰라요.'; return; }
    if (v === mine) { out.textContent = '겉과 속이 같은 찐 ' + mine + '예요! 사주와 성격이 똑같이 말하고 있어요.'; return; }
    var same = 0; for (var i = 0; i < 4; i++) if (v[i] === mine[i]) same++;
    out.textContent = '사주는 ' + mine + '인데 겉은 ' + v + ', 반전 매력형이에요. 네 글자 중 ' + same + '개가 같아요.';
  });
  $('mbFriend').addEventListener('change', function () { renderMatch($('mbFriend').value); });
  $('mbAgain').addEventListener('click', function () {
    $('mbBirth').value = ''; $('mbHour').value = ''; $('mbtiResult').hidden = true; mine = null;
    $('mbtiForm').scrollIntoView({ block: 'start' }); $('mbBirth').focus({ preventScroll: true });
  });

  /* 공유: 카톡 카드(버튼 두 개) → 안 되면 공유창 → 안 되면 복사 */
  function shareUrl() { return SITE + '/mbti/' + mine.toLowerCase() + '.html'; }
  function toast(t) { $('mbToast').textContent = t; }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast('링크를 복사했어요. 카톡이나 문자에 붙여넣어 보내 보세요.'); }, function () { toast(text); });
    else toast(text);
  }
  function fallbackShare() {
    var text = '내 사주 MBTI는 ' + mine + ' ' + D[mine].name + ', 너는?';
    if (navigator.share) { navigator.share({ title: text, text: text, url: shareUrl() }).catch(function () {}); return; }
    copy(text + '\n' + shareUrl());
  }
  function loadKakao(cb) {
    if (window.Kakao && window.Kakao.Share) { try { if (!window.Kakao.isInitialized()) window.Kakao.init(C.kakaoJsKey); } catch (e) {} cb(window.Kakao.isInitialized && window.Kakao.isInitialized()); return; }
    if (!C.kakaoJsKey) { cb(false); return; }
    var done = false, s = document.createElement('script');
    s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js'; s.async = true;
    s.onload = function () { if (done) return; done = true; try { if (!window.Kakao.isInitialized()) window.Kakao.init(C.kakaoJsKey); cb(true); } catch (e) { cb(false); } };
    s.onerror = function () { if (!done) { done = true; cb(false); } };
    setTimeout(function () { if (!done) { done = true; cb(false); } }, 6000);
    document.head.appendChild(s);
  }
  $('mbShare').addEventListener('click', function () {
    if (!mine) return;
    var t = D[mine], low = mine.toLowerCase();
    loadKakao(function (ok) {
      if (!ok) { fallbackShare(); return; }
      try {
        window.Kakao.Share.sendDefault({
          objectType: 'feed',
          content: { title: '내 사주 MBTI는 ' + mine + ' ' + t.name, description: t.share + ' 너는 뭐 나와?', imageUrl: SITE + '/mbti/og/' + low + '.jpg', imageWidth: 1200, imageHeight: 630, link: { mobileWebUrl: shareUrl(), webUrl: shareUrl() } },
          buttons: [
            { title: '나도 해보기', link: { mobileWebUrl: SITE + '/mbti.html?utm_source=kakao', webUrl: SITE + '/mbti.html?utm_source=kakao' } },
            { title: '우리 궁합 보기', link: { mobileWebUrl: SITE + '/mbti.html?with=' + mine + '&utm_source=kakao', webUrl: SITE + '/mbti.html?with=' + mine + '&utm_source=kakao' } }
          ]
        });
      } catch (e) { fallbackShare(); }
    });
  });
  $('mbCopy').addEventListener('click', function () { if (mine) copy('내 사주 MBTI는 ' + mine + ' ' + D[mine].name + ', 너는?\n' + shareUrl()); });

  /* 친구 링크로 들어온 경우 */
  var w = getWith();
  if (w) {
    var box = $('mbtiInvite');
    box.hidden = false;
    box.innerHTML = '친구는 <b>' + w + ' ' + D[w].name + '</b>' + (iga(D[w].name).slice(-1) === '이' ? '이' : '가') + ' 나왔어요. 내 생년월일을 넣으면 우리 궁합이 바로 나와요.';
  }
  window.SAJU_MBTI_TYPE = typeOf;
})();
