/* 띠 선택 페이지: 그 사람 띠를 눌러 가볍게 궁합을 보고, 초대 링크를 보내는 입구
 * 카운터 4개(도착·띠 선택·생일 입력·보내기)는 기기당 한 번만 세요.
 * 초대 링크에는 생일 없이 띠 번호(from)만 넣어요.
 */
(function () {
  function escT(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  'use strict';
  var S = window.Saju;
  var $ = function (id) { return document.getElementById(id); };
  var REL_LABEL = { '삼합': '아주 잘 맞는', '육합': '서로 끌리는', '충': '정반대인', '원진': '엇갈리기 쉬운', '같은 지지': '닮은', '무난한': '무난한' };
  /* 고른 관계가 결과 문장에도 반영되게 관계별 한 줄을 붙여요 */
  var REL_ADVICE = {
    '친구': '친구 사이에서는 먼저 연락하고 약속을 지키는 쪽이 관계를 오래 끌고 가요.',
    '동료': '동료 사이에서는 역할과 마감을 분명히 나눌수록 호흡이 좋아져요.',
    '모녀': '모녀 사이에서는 걱정보다 고맙다는 말을 먼저 꺼낼 때 마음이 풀려요.',
    '연인': '연인 사이에서는 속마음을 미루지 말고 그날 안에 말하는 게 좋아요.',
    '부부': '부부 사이에서는 돈과 집안일을 투명하게 나누고, 다툰 날은 그날 안에 푸는 게 오래가는 비결이에요.',
    '가족': '가족 사이에서는 익숙함에 표현을 줄이지 않는 게 중요해요.'
  };

  function count(key) {
    try {
      var k = 'tti-count-' + key;
      if (localStorage.getItem(k)) return;
      localStorage.setItem(k, '1');
    } catch (e) { /* 저장 불가 환경에서는 그냥 세요 */ }
    var img = new Image();
    img.src = 'https://hits.sh/free-saju.kro.kr/tti-' + key + '.svg?style=flat-square&label=' + key;
  }
  count('arrive');

  var q = new URLSearchParams(location.search);
  if (REL_ADVICE[q.get('rel')]) $('ttiRelKind').value = q.get('rel');
  var from = q.get('from');
  var sender = (from !== null && /^\d{1,2}$/.test(from) && +from < 12) ? +from : null;
  var mine = null, partner = null;

  function josa(word, a, b) {
    var w = String(word).replace(/\([^)]*\)$/, '');
    var c = w.charCodeAt(w.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return word + b;
    var batchim = (c - 0xAC00) % 28;
    if (a === '으로' && batchim === 8) return word + b;
    return word + (batchim ? a : b);
  }
  function ani(i) { return window.ANIMAL_SVG ? window.ANIMAL_SVG(i, S.ANIMALS[i]) : ''; }
  function grid(el, onPick) {
    el.innerHTML = S.ANIMALS.map(function (name, i) {
      return '<button type="button" class="tti-pick" aria-pressed="false" data-i="' + i + '"><span class="ani">' + ani(i) + '</span><b>' + name + '띠</b></button>';
    }).join('');
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      Array.prototype.forEach.call(el.children, function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      onPick(+b.dataset.i);
    };
  }

  function showResult() {
    if (mine === null || partner === null) return;
    count('pick');
    var rel = window.BRANCH_REL(mine, partner, 'year');
    var who = $('ttiRelKind').value;
    $('ttiResult').hidden = false;
    $('ttiResultTitle').textContent = S.ANIMALS[mine] + '띠 × ' + S.ANIMALS[partner] + '띠, ' + REL_LABEL[rel.t] + ' ' + who + (/[가-힣]$/.test(who) && (who.charCodeAt(who.length-1)-0xAC00)%28 ? '이에요' : '예요');
    $('ttiResultText').textContent = rel.d + '. ' + (REL_ADVICE[who] || '');
    /* 87 두 사람 띠에 맞춘 행운템 하나 */
    try {
      var cfg = window.SITE_CONFIG && window.SITE_CONFIG.coupang;
      var elKeys = ['wood', 'fire', 'earth', 'metal', 'water'];
      var elIdx = window.Saju ? window.Saju.BRANCH_ELEMENT[mine] : 2;
      var item = cfg && cfg.products && (cfg.products[elKeys[elIdx]] || [])[0];
      var shop = $('ttiShop');
      if (shop && item && /^https:\/\/link\.coupang\.com\//.test(item.url || '')) {
        shop.innerHTML = '<div class="cp-inline cp-f-text"><a href="' + escT(item.url) + '" target="_blank" rel="sponsored nofollow noopener">'
          + '<span class="cp-inline-tag">광고 · 행운템</span>'
          + (item.image ? '<span class="cp-thumb-wrap"><img class="cp-thumb-sm" src="' + escT(item.image) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"><span class="img-ref">이미지는 참고용</span></span>' : '')
          + '<span class="cp-inline-text"><b>' + S.ANIMALS[mine] + '띠 × ' + S.ANIMALS[partner] + '띠, ' + escT(josa(item.title, '으로', '로')) + ' 기운 채우기</b></span>'
          + '<span class="cp-inline-go">쿠팡 가격 보기 →</span></a>'
          + '<p class="disc cp-inline-disc">' + cfg.disclosure + '</p></div>';
      }
    } catch (e) {}
    $('ttiResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (sender !== null) {
    partner = sender;
    $('ttiInvite').hidden = false;
    $('ttiInvite').innerHTML = '<span class="ani">' + ani(sender) + '</span><p><b>' + S.ANIMALS[sender] + '띠</b>인 사람이 보낸 초대예요.<br>내 띠를 눌러 보세요.</p>';
    $('ttiStep1Title').textContent = '내 띠를 눌러 보세요';
    grid($('ttiGrid1'), function (i) { mine = i; showResult(); });
  } else {
    grid($('ttiGrid1'), function (i) {
      mine = i;
      $('ttiStep2').hidden = false;
      if (partner === null) $('ttiStep2').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showResult();
    });
    grid($('ttiGrid2'), function (i) { partner = i; showResult(); });
  }
  $('ttiRelKind').addEventListener('change', showResult);

  /* 초대 링크 보내기: 생일 없이 내 띠 번호만 담아요 */
  $('ttiSendBtn').addEventListener('click', function () {
    if (mine === null) { $('ttiToast').textContent = '먼저 내 띠를 골라 주세요.'; return; }
    count('send');
    var url = 'https://free-saju.kro.kr/tti.html?from=' + mine + '&rel=' + encodeURIComponent($('ttiRelKind').value) + '&utm_source=invite&utm_medium=share';
    var text = '🔮 우리 띠 궁합, 눌러서 봐 봐!';
    if (navigator.share) {
      /* R-8 주소는 url에만 한 번 */
      navigator.share({ title: '띠 궁합 초대', text: text, url: url }).catch(function () {});
      return;
    }
    text = text + ' ' + url;
    function done() { $('ttiToast').textContent = '초대 링크를 복사했어요. 카톡에 붙여넣어 보내 보세요.'; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { $('ttiToast').textContent = url; });
    else $('ttiToast').textContent = url;
  });

  /* 생일 넣고 전체 궁합 점수 보기: 생년월일은 주소에 넣지 않고 같은 탭 저장소로만 넘겨요 */
  function syncLeap() {
    $('ttiLeapWrap1').hidden = $('ttiCal1').value !== 'lunar';
    $('ttiLeapWrap2').hidden = $('ttiCal2').value !== 'lunar';
  }
  $('ttiCal1').addEventListener('change', syncLeap);
  $('ttiCal2').addEventListener('change', syncLeap);
  syncLeap();
  function markBad(id, bad) {
    var el = $(id);
    el.classList.toggle('field-error', !!bad);
    if (bad) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }
  function checkBirth(id, calId, who) {
    var v = $(id).value.replace(/\D/g, '');
    if (v.length !== 8) return who + ' 생년월일을 8자리 숫자로 넣어 주세요. 예: 19900515';
    var y = +v.slice(0, 4), m = +v.slice(4, 6), d = +v.slice(6, 8);
    var max = $(calId).value === 'lunar' ? 30 : new Date(y, m, 0).getDate();
    if (m < 1 || m > 12 || d < 1 || d > max) return who + ' 생년월일 ' + m + '월 ' + d + '일은 없는 날짜예요. 다시 확인해 주세요.';
    return '';
  }
  $('ttiBirthBtn').addEventListener('click', function () {
    var e1 = checkBirth('ttiBirth1', 'ttiCal1', '첫 번째 사람');
    var e2 = checkBirth('ttiBirth2', 'ttiCal2', '두 번째 사람');
    markBad('ttiBirth1', !!e1); markBad('ttiBirth2', !!e2);
    if (e1 || e2) {
      $('ttiBirthErr').textContent = e1 || e2;
      $(e1 ? 'ttiBirth1' : 'ttiBirth2').focus();
      return;
    }
    $('ttiBirthErr').textContent = '';
    count('birth');
    try {
      sessionStorage.setItem('tti-match', JSON.stringify({
        b1: $('ttiBirth1').value.replace(/\D/g, ''), b2: $('ttiBirth2').value.replace(/\D/g, ''),
        c1: $('ttiCal1').value, c2: $('ttiCal2').value,
        l1: $('ttiCal1').value === 'lunar' && $('ttiLeap1').checked,
        l2: $('ttiCal2').value === 'lunar' && $('ttiLeap2').checked
      }));
    } catch (e) {
      $('ttiBirthErr').textContent = '이 브라우저에서는 바로 넘길 수 없어요. 메인 화면 궁합 보기에 직접 넣어 주세요.';
      return;
    }
    location.href = './#matchForm';
  });
  ['ttiBirth1', 'ttiBirth2'].forEach(function (id) {
    $(id).addEventListener('input', function () {
      $(id).value = $(id).value.replace(/\D/g, '').slice(0, 8);
      markBad(id, false);
    });
  });
})();
