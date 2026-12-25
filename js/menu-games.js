/* 왼쪽 세줄 메뉴 + 이상형 월드컵 + 밸런스 게임 */
(function () {
  'use strict';

  /* ---------- 세줄 메뉴 ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var sideMenu = document.getElementById('sideMenu');
  var menuBack = document.getElementById('menuBack');
  var menuClose = document.getElementById('menuClose');

  function setMenu(open) {
    if (!sideMenu) return;
    sideMenu.classList.toggle('open', open);
    sideMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (menuBack) menuBack.hidden = !open;
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      menuBtn.classList.toggle('open', open);
    }
    document.body.classList.toggle('menu-open', open);
    if (open && menuClose) menuClose.focus();
    if (!open && menuBtn && document.activeElement && sideMenu.contains(document.activeElement)) menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener('click', function () {
    setMenu(!sideMenu.classList.contains('open'));
  });
  if (menuClose) menuClose.addEventListener('click', function () { setMenu(false); });
  if (menuBack) menuBack.addEventListener('click', function () { setMenu(false); });
  if (sideMenu) sideMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sideMenu && sideMenu.classList.contains('open')) setMenu(false);
  });

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function copyText(text, btn) {
    function done() {
      var old = btn.textContent;
      btn.textContent = '복사했어요 ✓';
      setTimeout(function () { btn.textContent = old; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* 무시 */ }
      ta.remove();
    }
  }

  /* ---------- 이상형 월드컵 ---------- */
  var TRAITS = [
    { e: '💬', t: '다정한 말투', d: '말 한마디가 따뜻해서 같이 있으면 마음이 놓이는 사람' },
    { e: '😂', t: '웃음이 많은', d: '별것 아닌 일에도 같이 웃어 주는 유쾌한 사람' },
    { e: '🧠', t: '똑똑한 대화', d: '이야기할수록 새로운 생각이 떠오르는 사람' },
    { e: '💪', t: '든든한 체력', d: '운동도 여행도 지치지 않고 함께해 주는 사람' },
    { e: '🍳', t: '요리 잘하는', d: '집밥 한 상으로 하루를 위로해 주는 사람' },
    { e: '🎧', t: '취향이 맞는', d: '음악·영화·책 취향이 겹쳐 할 얘기가 많은 사람' },
    { e: '🌿', t: '차분한 성격', d: '급한 상황에서도 흔들리지 않고 중심을 잡아 주는 사람' },
    { e: '🔥', t: '열정적인', d: '자기 일에 진심이라 보고 있으면 자극받는 사람' },
    { e: '🐶', t: '동물 좋아하는', d: '강아지·고양이 앞에서 표정이 부드러워지는 사람' },
    { e: '✈️', t: '여행 좋아하는', d: '주말이면 어디든 떠나자고 먼저 말하는 사람' },
    { e: '🏠', t: '집순이·집돌이', d: '집에서 영화 보고 뒹구는 시간이 제일 행복한 사람' },
    { e: '💰', t: '알뜰한 경제관념', d: '돈 관리를 똑소리 나게 해서 미래가 든든한 사람' },
    { e: '🎨', t: '감각 있는 스타일', d: '옷차림도 공간도 센스가 느껴지는 사람' },
    { e: '🤝', t: '약속 잘 지키는', d: '말한 건 꼭 지키고 시간 약속에 정확한 사람' },
    { e: '🌙', t: '밤 대화가 잘 통하는', d: '새벽까지 속 얘기를 나눌 수 있는 사람' },
    { e: '☀️', t: '아침형 부지런함', d: '일찍 일어나 하루를 알차게 시작하는 사람' }
  ];
  var wcStage = document.getElementById('wcStage');
  var wc = null;

  function wcRoundName(n) {
    return n === 2 ? '결승' : n + '강';
  }
  function wcStart() {
    wc = { pool: shuffle(TRAITS), next: [], idx: 0, total: TRAITS.length, picked: [] };
    wcRender();
  }
  function wcRender() {
    if (!wcStage) return;
    if (wc.pool.length === 1 && wc.idx === 0) { wcWinner(wc.pool[0]); return; }
    var a = wc.pool[wc.idx], b = wc.pool[wc.idx + 1];
    var matchNo = wc.idx / 2 + 1, matchTotal = wc.pool.length / 2;
    wcStage.innerHTML =
      '<p class="game-progress">' + wcRoundName(wc.pool.length) + ' · ' + matchNo + ' / ' + matchTotal + '번째 대결</p>' +
      '<div class="game-bar"><i style="width:' + Math.round((matchNo - 1) / matchTotal * 100) + '%"></i></div>' +
      '<div class="vs-grid">' +
        wcCard(a, 0) +
        '<div class="vs-badge" aria-hidden="true">VS</div>' +
        wcCard(b, 1) +
      '</div>' +
      '<p class="hint" style="text-align:center">더 끌리는 쪽을 눌러 주세요.</p>';
    wcStage.querySelectorAll('.vs-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var win = btn.getAttribute('data-side') === '0' ? a : b;
        wc.next.push(win);
        wc.picked.push(win.t);
        wc.idx += 2;
        if (wc.idx >= wc.pool.length) {
          wc.pool = wc.next; wc.next = []; wc.idx = 0;
        }
        wcRender();
      });
    });
  }
  function wcCard(item, side) {
    return '<button type="button" class="vs-card" data-side="' + side + '">' +
      '<span class="vs-emoji" aria-hidden="true">' + item.e + '</span>' +
      '<b>' + esc(item.t) + '</b><small>' + esc(item.d) + '</small></button>';
  }
  function wcWinner(w) {
    var runners = wc.picked.filter(function (t) { return t !== w.t; }).slice(-3).reverse();
    wcStage.innerHTML =
      '<div class="game-result">' +
        '<p class="game-progress">🏆 우승</p>' +
        '<div class="vs-emoji big" aria-hidden="true">' + w.e + '</div>' +
        '<h3>내 이상형의 핵심은 “' + esc(w.t) + '”</h3>' +
        '<p>' + esc(w.d) + '. 이런 사람과 만나면 오래 편안할 가능성이 커요. 궁합 메뉴에서 두 사람 생년월일로 실제 궁합도 확인해 보세요.</p>' +
        (runners.length ? '<p class="hint">결승까지 함께 오른 매력: ' + runners.map(esc).join(' · ') + '</p>' : '') +
        '<div class="game-actions">' +
          '<button type="button" class="btn" id="wcAgain">다시 하기</button>' +
          '<button type="button" class="btn ghost" id="wcCopy">결과 복사하기</button>' +
          '<a class="btn ghost" href="#matchForm">궁합 보러 가기</a>' +
        '</div>' +
      '</div>';
    document.getElementById('wcAgain').addEventListener('click', wcStart);
    document.getElementById('wcCopy').addEventListener('click', function () {
      copyText('이상형 월드컵 우승: ' + w.t + ' — 오늘의 사주 https://free-saju.kro.kr/#worldcup', this);
    });
  }
  if (wcStage) {
    wcStage.innerHTML = '<button type="button" class="btn full" id="wcStartBtn">이상형 월드컵 시작하기</button>';
    document.getElementById('wcStartBtn').addEventListener('click', wcStart);
  }

  /* ---------- 밸런스 게임 ---------- */
  var QUESTIONS = [
    ['연락은 자주, 짧게', '연락은 가끔, 길게'],
    ['주말엔 집에서 푹 쉬기', '주말엔 무조건 나가기'],
    ['월급은 적어도 칼퇴 보장', '월급은 많아도 야근 잦음'],
    ['여름에 에어컨 없이 살기', '겨울에 난방 없이 살기'],
    ['평생 커피만 마시기', '평생 탄산만 마시기'],
    ['연인과 매일 만나기', '연인과 일주일에 한 번, 하루 종일'],
    ['로또 10억, 아무도 모르게', '로또 1억, 모두에게 자랑 가능'],
    ['과거로 10년 돌아가기', '미래로 10년 건너뛰기'],
    ['맛집 줄 1시간 서기', '그냥 가까운 식당 가기'],
    ['휴대폰 없이 하루', 'TV·컴퓨터 없이 일주일'],
    ['매운 음식만 먹기', '싱거운 음식만 먹기'],
    ['친구 많은데 얕은 관계', '친구 적지만 깊은 관계'],
    ['여행은 계획 철저히', '여행은 발길 닿는 대로'],
    ['아침 일찍 일어나기', '밤늦게까지 깨어 있기'],
    ['선물로 현금 받기', '선물로 정성 담긴 물건 받기'],
    ['좋아하는 일, 돈은 적게', '싫어하는 일, 돈은 많이'],
    ['연인의 전 애인 이야기 듣기', '내 전 애인 이야기 들려주기'],
    ['평생 한 가지 음식만', '평생 같은 옷만 입기'],
    ['비 오는 날 드라이브', '맑은 날 산책'],
    ['고백은 내가 먼저', '고백은 상대가 먼저']
  ];
  var balStage = document.getElementById('balStage');
  var bal = null;

  function balStart() {
    bal = { qs: shuffle(QUESTIONS), idx: 0, answers: [] };
    balRender();
  }
  function balRender() {
    if (!balStage) return;
    if (bal.idx >= bal.qs.length) { balResult(); return; }
    var q = bal.qs[bal.idx];
    balStage.innerHTML =
      '<p class="game-progress">' + (bal.idx + 1) + ' / ' + bal.qs.length + '번째 질문</p>' +
      '<div class="game-bar"><i style="width:' + Math.round(bal.idx / bal.qs.length * 100) + '%"></i></div>' +
      '<div class="vs-grid">' +
        '<button type="button" class="vs-card bal-card" data-side="0"><span class="vs-emoji" aria-hidden="true">🅰️</span><b>' + esc(q[0]) + '</b></button>' +
        '<div class="vs-badge" aria-hidden="true">VS</div>' +
        '<button type="button" class="vs-card bal-card" data-side="1"><span class="vs-emoji" aria-hidden="true">🅱️</span><b>' + esc(q[1]) + '</b></button>' +
      '</div>';
    balStage.querySelectorAll('.vs-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        bal.answers.push(q[Number(btn.getAttribute('data-side'))]);
        bal.idx++;
        balRender();
      });
    });
  }
  function balResult() {
    var list = bal.answers.map(function (a, i) {
      return '<li><span>' + (i + 1) + '</span>' + esc(a) + '</li>';
    }).join('');
    balStage.innerHTML =
      '<div class="game-result">' +
        '<h3>내 선택 모아 보기</h3>' +
        '<p>20가지 중 고른 답이에요. 친구에게 보내서 같은 질문으로 비교해 보세요.</p>' +
        '<ol class="bal-list">' + list + '</ol>' +
        '<div class="game-actions">' +
          '<button type="button" class="btn" id="balAgain">다시 하기</button>' +
          '<button type="button" class="btn ghost" id="balCopy">내 선택 복사하기</button>' +
          '<a class="btn ghost" href="#worldcup">이상형 월드컵 하기</a>' +
        '</div>' +
      '</div>';
    document.getElementById('balAgain').addEventListener('click', balStart);
    document.getElementById('balCopy').addEventListener('click', function () {
      copyText('밸런스 게임 내 선택: ' + bal.answers.join(' / ') + ' — 오늘의 사주 https://free-saju.kro.kr/#balance', this);
    });
  }
  if (balStage) {
    balStage.innerHTML = '<button type="button" class="btn full" id="balStartBtn">밸런스 게임 시작하기</button>';
    document.getElementById('balStartBtn').addEventListener('click', balStart);
  }
})();
