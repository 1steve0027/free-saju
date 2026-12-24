/* 띠 선택 페이지: 그 사람 띠를 눌러 가볍게 궁합을 보고, 초대 링크를 보내는 입구
 * 카운터 4개(도착·띠 선택·생일 입력·보내기)는 기기당 한 번만 세요.
 * 초대 링크에는 생일 없이 띠 번호(from)만 넣어요.
 */
(function () {
  'use strict';
  var S = window.Saju;
  var $ = function (id) { return document.getElementById(id); };
  var REL_LABEL = { '삼합': '아주 잘 맞는', '육합': '서로 끌리는', '충': '정반대인', '원진': '엇갈리기 쉬운', '같은 지지': '닮은', '무난한': '무난한' };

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
  var from = q.get('from');
  var sender = (from !== null && /^\d{1,2}$/.test(from) && +from < 12) ? +from : null;
  var mine = null, partner = null;

  function ani(i) { return window.ANIMAL_SVG ? window.ANIMAL_SVG(i, S.ANIMALS[i]) : ''; }
  function grid(el, onPick) {
    el.innerHTML = S.ANIMALS.map(function (name, i) {
      return '<button type="button" class="tti-pick" data-i="' + i + '"><span class="ani">' + ani(i) + '</span><b>' + name + '띠</b></button>';
    }).join('');
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      Array.prototype.forEach.call(el.children, function (x) { x.classList.toggle('on', x === b); });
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
    $('ttiResultText').textContent = rel.d + '.';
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
    var url = 'https://free-saju.kro.kr/tti.html?from=' + mine + '&utm_source=invite&utm_medium=share';
    var text = '🔮 우리 띠 궁합, 눌러서 봐 봐! ' + url;
    if (navigator.share) {
      navigator.share({ title: '띠 궁합 초대', text: text, url: url }).catch(function () {});
      return;
    }
    function done() { $('ttiToast').textContent = '초대 링크를 복사했어요. 카톡에 붙여넣어 보내 보세요.'; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { $('ttiToast').textContent = url; });
    else $('ttiToast').textContent = url;
  });

  /* 생일 넣고 전체 궁합 점수 보기 */
  $('ttiBirthBtn').addEventListener('click', function () {
    var b1 = $('ttiBirth1').value.replace(/\D/g, ''), b2 = $('ttiBirth2').value.replace(/\D/g, '');
    if (b1.length !== 8 || b2.length !== 8) {
      $('ttiBirthErr').textContent = '두 사람 생년월일을 8자리 숫자로 넣어 주세요. 예: 19900515';
      return;
    }
    count('birth');
    location.href = './#m=' + b1 + '-' + b2;
  });
  ['ttiBirth1', 'ttiBirth2'].forEach(function (id) {
    $(id).addEventListener('input', function () { $(id).value = $(id).value.replace(/\D/g, '').slice(0, 8); });
  });
})();
