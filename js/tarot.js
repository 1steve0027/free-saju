/* 타로점: 오늘·연애·재물·YES/NO (78장) */
(function () {
  'use strict';
  var C = window.SITE_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  /* 메이저 아르카나 22장: [이름, 상징, 키워드, 정방향, 역방향, YES 점수(-2~2), 오행] */
  var MAJOR = [
    ['바보', '🌈', '새 출발·자유·모험', '계산보다 설렘이 앞서는 새 출발의 때예요. 가볍게 첫발을 내디디면 길이 열려요.', '준비 없는 무모함이 발목을 잡을 수 있어요. 한 번만 더 확인하고 움직이세요.', 1, 'wood'],
    ['마법사', '🪄', '실력·창조·집중', '가진 재주와 도구를 다 쓸 수 있는 때예요. 마음먹은 일을 시작하면 결과가 따라와요.', '실력은 있는데 집중이 흩어져요. 잔재주보다 한 가지에 힘을 모으세요.', 2, 'fire'],
    ['여사제', '🌙', '직관·비밀·고요', '답은 이미 마음속에 있어요. 서두르지 말고 조용히 지켜보면 진실이 드러나요.', '숨긴 마음이나 정보가 답답함을 만들어요. 모르는 척 넘기지 마세요.', 0, 'water'],
    ['여황제', '🌸', '풍요·사랑·돌봄', '풍요롭고 따뜻한 기운이 가득해요. 돌보고 가꾸는 만큼 결실이 커져요.', '과한 간섭이나 게으름이 풍요를 막아요. 균형을 되찾으세요.', 2, 'earth'],
    ['황제', '👑', '안정·권위·질서', '틀을 잡고 책임지면 안정이 와요. 계획대로 밀고 나가기 좋은 때예요.', '고집과 통제가 관계를 경직시켜요. 조금 느슨하게 풀어 주세요.', 1, 'earth'],
    ['교황', '🕊️', '가르침·전통·조언', '믿을 만한 사람의 조언이 큰 도움이 돼요. 정석대로 가는 길이 안전해요.', '남의 기준에 맞추느라 내 마음이 눌려 있어요. 내 방식도 존중하세요.', 1, 'earth'],
    ['연인', '💞', '사랑·선택·조화', '마음이 통하는 인연과 기쁜 선택의 때예요. 솔직함이 관계를 깊게 해요.', '마음이 엇갈리거나 선택을 미루고 있어요. 진심을 확인해야 할 때예요.', 2, 'wood'],
    ['전차', '🏇', '추진·승리·의지', '망설이지 말고 밀고 나가면 이겨요. 방향만 분명하면 속도가 붙어요.', '의욕만 앞서 방향이 흔들려요. 속도를 줄이고 길을 다시 잡으세요.', 2, 'fire'],
    ['힘', '🦁', '인내·용기·부드러움', '부드럽지만 단단한 힘이 통하는 때예요. 조급해하지 않으면 결국 내 편이 돼요.', '자신감이 떨어져 위축되기 쉬워요. 작은 성공부터 쌓아 가세요.', 1, 'fire'],
    ['은둔자', '🏮', '성찰·탐구·혼자만의 시간', '혼자 깊이 생각할 시간이 필요해요. 물러나서 보면 답이 또렷해져요.', '너무 오래 혼자 끌어안고 있어요. 믿을 사람에게 마음을 여세요.', 0, 'earth'],
    ['운명의 수레바퀴', '🎡', '전환·행운·흐름', '운의 흐름이 바뀌는 전환점이에요. 찾아온 기회를 놓치지 마세요.', '흐름이 잠시 거꾸로 도는 시기예요. 무리하지 말고 때를 기다리세요.', 1, 'wood'],
    ['정의', '⚖️', '공정·균형·결단', '공정하게 따져 보면 답이 나와요. 한쪽으로 치우치지 않는 판단이 중요해요.', '불공평하다고 느끼는 일이 있어요. 감정보다 증거로 이야기하세요.', 0, 'metal'],
    ['매달린 사람', '🙃', '멈춤·새 관점·기다림', '지금은 멈춰서 거꾸로 봐야 할 때예요. 기다림이 오히려 득이 돼요.', '희생만 하고 제자리걸음이에요. 놓아야 할 것을 놓으세요.', -1, 'water'],
    ['죽음', '🦋', '끝과 시작·변화·정리', '하나가 끝나고 새 국면이 시작돼요. 미련을 정리하면 가벼워져요.', '끝내야 할 것을 붙잡고 있어 변화가 늦어져요. 용기가 필요해요.', -1, 'water'],
    ['절제', '🏺', '조화·조절·회복', '서로 다른 것을 잘 섞으면 조화가 와요. 무리하지 않는 속도가 답이에요.', '과하거나 부족한 쪽으로 기울어 있어요. 생활 리듬부터 바로잡으세요.', 1, 'water'],
    ['악마', '⛓️', '집착·유혹·속박', '끊기 힘든 유혹이나 집착이 보여요. 알면서도 끌리는 마음을 직시하세요.', '속박에서 벗어날 실마리가 보여요. 조금만 더 용기 내면 풀려요.', -2, 'fire'],
    ['탑', '⚡', '충격·붕괴·각성', '예상 못한 변화가 판을 흔들어요. 무너진 자리에서 진짜가 드러나요.', '변화를 피하려다 더 크게 흔들릴 수 있어요. 작은 균열부터 손보세요.', -2, 'fire'],
    ['별', '⭐', '희망·치유·영감', '희망이 보이고 마음이 치유되는 때예요. 꿈꾸던 방향으로 천천히 나아가세요.', '희망이 흐릿해 의욕이 떨어져요. 작은 빛 하나부터 다시 찾으세요.', 2, 'water'],
    ['달', '🌕', '불안·환상·무의식', '보이지 않는 불안과 착각이 섞여 있어요. 확인되지 않은 말에 흔들리지 마세요.', '안개가 걷히며 진실이 드러나기 시작해요. 불안이 조금씩 가라앉아요.', -1, 'water'],
    ['태양', '☀️', '성공·기쁨·활력', '밝고 기쁜 기운이 가득해요. 자신 있게 드러낼수록 좋은 일이 커져요.', '기쁨이 잠시 가려져 있어요. 과한 낙관만 조심하면 금방 맑아져요.', 2, 'fire'],
    ['심판', '🔔', '부활·결정·깨달음', '중요한 결정과 재시작의 신호가 와요. 지난 일을 매듭지으면 새 길이 열려요.', '결정을 미루며 자책만 커져요. 스스로를 용서하는 것부터 시작하세요.', 1, 'metal'],
    ['세계', '🌍', '완성·성취·통합', '하나의 과정이 완성되는 때예요. 성취를 누리고 다음 무대를 준비하세요.', '마무리가 조금 모자라 아쉬움이 남아요. 마지막 한 걸음을 채우세요.', 2, 'earth']
  ];

  /* 마이너 아르카나: 슈트 4 × 랭크 14 = 56장 */
  var SUITS = [
    { name: '완드', sym: '🔥', el: 'fire', area: '일과 열정', kw: '열정·추진', up: '기운이 밖으로 뻗어 나가요.', rev: '기운이 막히거나 방향을 잃기 쉬워요.' },
    { name: '컵', sym: '💧', el: 'water', area: '마음과 관계', kw: '감정·교감', up: '마음이 열리고 교감이 깊어져요.', rev: '감정이 엇갈리거나 서운함이 쌓이기 쉬워요.' },
    { name: '소드', sym: '⚔️', el: 'metal', area: '생각과 말', kw: '판단·결단', up: '머리가 맑아지고 판단이 서요.', rev: '생각이 꼬이거나 말로 상처 주기 쉬워요.' },
    { name: '펜타클', sym: '🪙', el: 'earth', area: '돈과 현실', kw: '재물·안정', up: '현실적인 성과가 차곡차곡 쌓여요.', rev: '돈과 체력 관리에 빈틈이 생기기 쉬워요.' }
  ];
  var RANKS = [
    ['에이스', '시작·기회', '새로운 시작과 기회가 열려요.', '시작이 늦어지거나 기회를 놓치기 쉬워요.', 2],
    ['2', '선택·균형', '두 갈래 길에서 균형 잡힌 선택이 필요해요.', '결정을 미루다 균형이 흔들려요.', 0],
    ['3', '확장·협력', '함께하면 일이 넓게 펼쳐져요.', '협력이 어긋나 계획이 늦어져요.', 1],
    ['4', '안정·휴식', '기반이 단단해지고 쉬어 갈 여유가 생겨요.', '안정에 안주하다 답답해지기 쉬워요.', 0],
    ['5', '갈등·변화', '부딪힘과 변화가 성장을 재촉해요.', '갈등이 길어져 지치기 쉬워요. 한발 물러나세요.', -1],
    ['6', '조화·회복', '어긋났던 것이 제자리로 돌아와요.', '과거에 매여 앞으로 못 나가고 있어요.', 1],
    ['7', '도전·점검', '점검하고 버티면 주도권을 지켜요.', '의심과 피로로 흔들리기 쉬워요.', 0],
    ['8', '속도·전진', '일이 빠르게 진전돼요. 흐름을 타세요.', '서두르다 실수가 생기기 쉬워요.', 1],
    ['9', '성취 직전·인내', '거의 다 왔어요. 마지막 인내가 결실을 만들어요.', '지쳐서 포기하고 싶은 마음이 커져요.', 1],
    ['10', '완성·책임', '한 과정이 완성되고 책임이 따라와요.', '짐이 너무 무거워요. 나눠 들 사람을 찾으세요.', 0],
    ['시종', '소식·호기심', '반가운 소식과 새로운 배움이 와요.', '소식이 늦거나 마음이 산만해져요.', 1],
    ['기사', '행동·돌진', '과감하게 움직이면 길이 열려요.', '성급함이 일을 그르칠 수 있어요.', 1],
    ['여왕', '돌봄·통찰', '따뜻하게 품으면서도 핵심을 꿰뚫어요.', '감정 기복이나 간섭이 늘기 쉬워요.', 1],
    ['왕', '주도·완성', '주도권을 쥐고 안정적으로 이끌어요.', '고집이 세져 주변과 부딪히기 쉬워요.', 1]
  ];

  var DECK = MAJOR.map(function (m, i) {
    return { id: i, major: true, num: i, name: m[0], sym: m[1], kw: m[2], up: m[3], rev: m[4], yes: m[5], el: m[6], suit: '메이저 아르카나' };
  });
  SUITS.forEach(function (s, si) {
    RANKS.forEach(function (r, ri) {
      DECK.push({
        id: 22 + si * 14 + ri, major: false, num: ri, name: s.name + ' ' + r[0], sym: s.sym,
        kw: r[1] + ' · ' + s.kw,
        up: s.area + '에서는 ' + r[2] + ' ' + s.up,
        rev: s.area + '에서는 ' + r[3] + ' ' + s.rev,
        yes: r[4], el: s.el, suit: s.name
      });
    });
  });

  var MENUS = {
    today: { title: '오늘의 타로', icon: '☀️', desc: '오늘 하루의 흐름을 세 장으로 봐요. 오늘 카드는 하루 동안 같아요.', count: 3,
      pos: ['과거', '현재', '미래'],
      advice: ['지나온 일을 돌아보면 오늘의 힌트가 보여요.', '지금 이 흐름에 맞춰 하루를 움직여 보세요.', '이 기운을 알고 준비하면 하루가 한결 수월해요.'] },
    love: { title: '연애 타로', icon: '💗', desc: '그 사람과의 마음 흐름을 세 장으로 봐요.', count: 3,
      pos: ['과거', '현재', '미래'],
      advice: ['두 사람 사이에 쌓인 시간이 지금 마음의 바탕이에요.', '지금은 솔직한 표현이 마음을 움직여요.', '이 흐름대로라면 관계가 한 걸음 나아갈 수 있어요.'] },
    money: { title: '재물 타로', icon: '🪙', desc: '돈의 흐름과 기회를 세 장으로 봐요.', count: 3,
      pos: ['과거', '현재', '미래'],
      advice: ['돈을 써 온 방식이 지금 지갑 사정을 만들었어요.', '지금은 새는 곳을 막는 게 버는 것만큼 중요해요.', '준비한 만큼 재물 흐름이 열릴 수 있어요.'] },
    yesno: { title: 'YES / NO 타로', icon: '🔮', desc: '궁금한 질문 하나를 떠올리고 카드 한 장을 뽑아요.', count: 1,
      pos: ['답'], advice: ['카드가 가리키는 방향을 참고해 결정해 보세요.'] }
  };
  var EL_NAME = { wood: '나무', fire: '불', earth: '흙', metal: '쇠', water: '물' };

  var menu = 'today', drawn = [], flipped = [], question = '';

  function rand() {
    if (window.crypto && crypto.getRandomValues) {
      var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296;
    }
    return Math.random();
  }
  function seededRand(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }
  function drawCards() {
    var rng = rand;
    if (menu === 'today') {
      var d = new Date(Date.now() + 9 * 3600000);
      rng = seededRand(d.getUTCFullYear() * 372 + (d.getUTCMonth() + 1) * 31 + d.getUTCDate());
    }
    var pool = DECK.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1)), tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    return pool.slice(0, MENUS[menu].count).map(function (card) {
      return { card: card, reversed: rng() < 0.3 };
    });
  }

  function meaning(d) { return d.reversed ? d.card.rev : d.card.up; }
  function dirLabel(d) { return d.reversed ? '역방향' : '정방향'; }
  function yesAnswer(d) {
    var s = d.reversed ? -d.card.yes : d.card.yes;
    if (s >= 2) return { label: 'YES', text: '카드가 강하게 예라고 말해요. 자신 있게 밀고 나가도 좋아요.' };
    if (s === 1) return { label: 'YES에 가까워요', text: '긍정적인 흐름이에요. 준비를 갖추면 잘 풀릴 가능성이 커요.' };
    if (s === 0) return { label: '아직 몰라요', text: '지금은 답이 정해지지 않았어요. 조금 더 지켜보고 다시 물어보세요.' };
    if (s === -1) return { label: 'NO에 가까워요', text: '지금은 아니라는 신호예요. 시기를 늦추거나 방법을 바꿔 보세요.' };
    return { label: 'NO', text: '카드가 강하게 아니라고 말해요. 무리하게 밀어붙이지 마세요.' };
  }

  function renderCards() {
    var M = MENUS[menu];
    $('tarotCards').innerHTML = drawn.map(function (d, i) {
      return '<div class="tcard-wrap">' +
        '<button type="button" class="tcard' + (flipped[i] ? ' flipped' : '') + '" data-i="' + i + '" aria-label="' + M.pos[i] + ' 카드 ' + (flipped[i] ? d.card.name + ' ' + dirLabel(d) : '뒤집기') + '">' +
        '<span class="tcard-inner">' +
        '<span class="tface tback"><span class="tback-moon">☾</span><span class="tback-star">✦ ✦ ✦</span><small>눌러서 뒤집기</small></span>' +
        '<span class="tface tfront te-' + d.card.el + '">' +
        '<small class="tsuit">' + esc(d.card.suit) + '</small>' +
        '<span class="tsym' + (d.reversed ? ' trev' : '') + '">' + d.card.sym + '</span>' +
        '<b class="tname">' + esc(d.card.name) + '</b>' +
        '<small class="tkw">' + esc(d.card.kw) + '</small>' +
        '<span class="tdir' + (d.reversed ? ' rev' : '') + '">' + dirLabel(d) + '</span>' +
        '</span></span></button>' +
        '<div class="tpos">' + M.pos[i] + '</div></div>';
    }).join('');
    $('tarotCards').className = 'tarot-cards n' + drawn.length;
  }

  function summaryText() {
    var M = MENUS[menu];
    if (menu === 'yesno') return yesAnswer(drawn[0]).label + ' — ' + yesAnswer(drawn[0]).text;
    var majors = drawn.filter(function (d) { return d.card.major; }).length;
    var revs = drawn.filter(function (d) { return d.reversed; }).length;
    var last = drawn[drawn.length - 1];
    var s = '미래 자리에는 ' + last.card.name + '(' + dirLabel(last) + ')가 나왔어요. ' + meaning(last);
    if (majors >= 2) s += ' 메이저 카드가 ' + majors + '장이라 인생의 큰 흐름이 움직이는 시기예요.';
    if (revs >= 2) s += ' 역방향이 많아 지금은 속도를 줄이고 점검할 때예요.';
    else if (revs === 0) s += ' 세 장 모두 정방향이라 흐름이 곧게 뻗어 있어요.';
    return s;
  }

  function renderResult() {
    var M = MENUS[menu];
    var html = '';
    if (question) html += '<p class="t-question">“' + esc(question) + '”</p>';
    if (menu === 'yesno') {
      var a = yesAnswer(drawn[0]);
      html += '<div class="t-yes">' + a.label + '</div><p class="t-yes-text">' + a.text + '</p>';
    }
    html += drawn.map(function (d, i) {
      return '<div class="t-read"><h3>' + M.pos[i] + ' · ' + esc(d.card.name) + ' <span class="tdir' + (d.reversed ? ' rev' : '') + '">' + dirLabel(d) + '</span></h3>' +
        '<p class="t-kw">' + esc(d.card.kw) + '</p><p>' + esc(meaning(d)) + ' ' + M.advice[i] + '</p></div>';
    }).join('');
    html += '<div class="t-summary"><h3>한줄 정리</h3><p>' + esc(summaryText()) + '</p></div>';
    $('tarotResult').innerHTML = html;
    $('tarotResult').hidden = false;
    $('tarotShare').hidden = false;
    renderShop();
  }

  function renderShop() {
    var focus = drawn[drawn.length - 1].card;
    var items = (C.coupang && C.coupang.products && C.coupang.products[focus.el]) || [];
    $('tarotDisc').textContent = (C.coupang && C.coupang.disclosure) || '';
    $('tarotShopTitle').textContent = '🍀 ' + focus.name + ' 카드의 ' + EL_NAME[focus.el] + ' 기운 행운템';
    $('tarotProducts').innerHTML = items.map(function (it) {
      var img = it.art && window.ITEM_SVG ? '<div class="pimg">' + window.ITEM_SVG(it.art, focus.el) + '</div>' : '';
      return '<a class="prod" href="' + esc(it.url) + '" target="_blank" rel="sponsored nofollow noopener">' + img +
        '<b>' + esc(it.title) + '</b><span>' + esc(it.desc || '') + '</span><em>쿠팡에서 행운템 보기 →</em></a>';
    }).join('');
    $('tarotShop').hidden = !items.length;
  }

  function allFlipped() { return flipped.length && flipped.every(Boolean); }
  function flip(i) {
    if (flipped[i]) return;
    flipped[i] = true;
    var el = $('tarotCards').querySelector('.tcard[data-i="' + i + '"]');
    if (el) {
      el.classList.add('flipped');
      el.setAttribute('aria-label', MENUS[menu].pos[i] + ' 카드 ' + drawn[i].card.name + ' ' + dirLabel(drawn[i]));
    } else renderCards();
    if (allFlipped()) {
      renderResult();
      $('tarotResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  function startDraw() {
    question = $('tarotQuestion').value.trim();
    drawn = drawCards();
    flipped = drawn.map(function () { return false; });
    $('tarotStage').hidden = false;
    $('tarotResult').hidden = true;
    $('tarotShare').hidden = true;
    $('tarotShop').hidden = true;
    $('tarotToast').textContent = '';
    renderCards();
    $('tarotStage').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function selectMenu(key) {
    menu = key;
    document.querySelectorAll('.tarot-menu').forEach(function (b) {
      var on = b.dataset.menu === key;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $('tarotDesc').textContent = MENUS[key].desc;
    $('tarotDrawBtn').textContent = MENUS[key].icon + ' ' + MENUS[key].title + ' 카드 뽑기';
    $('tarotStage').hidden = true;
    $('tarotResult').hidden = true;
    $('tarotShare').hidden = true;
    $('tarotShop').hidden = true;
    drawn = []; flipped = [];
  }

  /* ---------- 공유 ---------- */
  var MAIN_URL = C.siteUrl || (location.origin + location.pathname);
  var TAROT_URL = MAIN_URL + '#tarot';
  function toast(msg) { $('tarotToast').textContent = msg; }
  function copyText(text, done, fail) {
    function fb() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove(); return ok;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { if (fb()) done(); else fail(); });
    } else if (fb()) done(); else fail();
  }
  function shareText() {
    var M = MENUS[menu];
    var lines = drawn.map(function (d, i) { return M.pos[i] + ': ' + d.card.name + '(' + dirLabel(d) + ')'; }).join('\n');
    return '🔮 ' + M.title + ' 결과\n' + (question ? '질문: ' + question + '\n' : '') + lines +
      '\n' + summaryText() + '\n너도 타로 봐 봐 👉 ' + TAROT_URL;
  }
  function wrap(x, text, cx, y, maxW, lh) {
    var words = String(text).split(' '), line = '', yy = y;
    words.forEach(function (w) {
      var t = line ? line + ' ' + w : w;
      if (x.measureText(t).width > maxW && line) { x.fillText(line, cx, yy); yy += lh; line = w; }
      else line = t;
    });
    if (line) { x.fillText(line, cx, yy); yy += lh; }
    return yy;
  }
  function makeImage() {
    var W = 1080, H = 1350, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var x = cv.getContext('2d');
    var SANS = '"Noto Sans KR", "Apple SD Gothic Neo", sans-serif', SERIF = '"Gowun Batang", serif';
    var M = MENUS[menu];
    return (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
      var g = x.createRadialGradient(W / 2, 240, 60, W / 2, 520, 1000);
      g.addColorStop(0, '#2e2070'); g.addColorStop(.55, '#140d3a'); g.addColorStop(1, '#07051a');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      for (var si = 0; si < 140; si++) {
        x.globalAlpha = .2 + ((si * 37) % 10) / 14; x.fillStyle = '#fff';
        x.beginPath(); x.arc((si * 197.3) % W, (si * 113.7) % H, .6 + (si % 4) * .5, 0, Math.PI * 2); x.fill();
      }
      x.globalAlpha = 1;
      x.strokeStyle = 'rgba(196,182,255,.55)'; x.lineWidth = 3; x.strokeRect(36, 36, W - 72, H - 72);
      x.textAlign = 'center';
      x.fillStyle = '#c4b6ff'; x.font = '700 34px ' + SERIF;
      x.fillText('— 오늘의 사주 · 타로 —', W / 2, 130);
      x.fillStyle = '#ffffff'; x.font = '700 68px ' + SANS;
      x.fillText(M.icon + ' ' + M.title, W / 2, 230);
      var y = 300;
      if (question) { x.fillStyle = '#ffcf7d'; x.font = '400 36px ' + SANS; y = wrap(x, '“' + question + '”', W / 2, y, 880, 48) + 10; }
      var n = drawn.length, bw = n === 1 ? 340 : 280, bh = bw * 1.55, gap = 36;
      var sx = (W - (bw * n + gap * (n - 1))) / 2, top = Math.max(y, 340);
      var EL_HEX = { wood: '#2fae6f', fire: '#f0553f', earth: '#e0a63a', metal: '#a9b2bf', water: '#3f6fe0' };
      drawn.forEach(function (d, i) {
        var bx = sx + i * (bw + gap);
        x.fillStyle = 'rgba(255,255,255,.07)';
        x.beginPath(); if (x.roundRect) x.roundRect(bx, top, bw, bh, 28); else x.rect(bx, top, bw, bh); x.fill();
        x.lineWidth = 4; x.strokeStyle = EL_HEX[d.card.el]; x.stroke();
        x.font = '110px ' + SANS;
        x.fillText(d.card.sym, bx + bw / 2, top + 170);
        x.fillStyle = '#ffffff'; x.font = '700 44px ' + SERIF;
        wrap(x, d.card.name, bx + bw / 2, top + 250, bw - 30, 54);
        x.fillStyle = d.reversed ? '#ff9aa8' : '#9fe8c0'; x.font = '700 34px ' + SANS;
        x.fillText(M.pos[i] + ' · ' + dirLabel(d), bx + bw / 2, top + bh - 36);
      });
      y = top + bh + 80;
      x.fillStyle = '#e9e4ff'; x.font = '400 38px ' + SANS;
      y = wrap(x, summaryText(), W / 2, y, 880, 56);
      x.fillStyle = '#a49bd6'; x.font = '400 28px ' + SANS;
      x.fillText('무료 타로 보기 · ' + TAROT_URL.replace(/^https?:\/\//, ''), W / 2, H - 80);
      return new Promise(function (ok) { cv.toBlob(ok, 'image/png'); });
    });
  }
  function download(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    toast('결과 이미지를 저장했어요. 사진첩이나 다운로드 폴더에서 확인해 보세요.');
  }

  /* ---------- 이벤트 연결 ---------- */
  function init() {
    if (!$('tarot')) return;
    document.querySelectorAll('.tarot-menu').forEach(function (b) {
      b.addEventListener('click', function () { selectMenu(b.dataset.menu); });
    });
    $('tarotDrawBtn').addEventListener('click', startDraw);
    $('tarotRedrawBtn').addEventListener('click', startDraw);
    $('tarotFlipAllBtn').addEventListener('click', function () {
      drawn.forEach(function (_, i) { flipped[i] = true; });
      renderCards();
      if (allFlipped()) { renderResult(); $('tarotResult').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    $('tarotCards').addEventListener('click', function (e) {
      var b = e.target.closest('.tcard');
      if (b) flip(+b.dataset.i);
    });
    $('tarotSaveBtn').addEventListener('click', function () {
      if (!drawn.length) return;
      var btn = $('tarotSaveBtn'); btn.disabled = true; toast('이미지를 만드는 중이에요…');
      makeImage().then(function (blob) {
        btn.disabled = false;
        if (!blob) { toast('이미지를 만들지 못했어요. 다시 눌러 주세요.'); return; }
        var name = '타로-' + MENUS[menu].title + '.png';
        var file = (typeof File === 'function') ? new File([blob], name, { type: 'image/png' }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: MENUS[menu].title, text: shareText() }).then(
            function () { toast(''); },
            function (e) { if (e && e.name === 'AbortError') toast(''); else download(blob, name); });
        } else download(blob, name);
      }, function () { btn.disabled = false; toast('이미지를 만들지 못했어요. 다시 눌러 주세요.'); });
    });
    var IS_PHONE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!C.kakaoJsKey && !IS_PHONE) $('tarotShareLabel').textContent = '공유 메시지 복사';
    $('tarotKakaoBtn').addEventListener('click', function () {
      if (!drawn.length) return;
      var text = shareText();
      if (IS_PHONE) {
        copyText(text, function () {}, function () {});
        toast('카카오톡 공유 화면을 여는 중이에요. 안 열리면 복사된 내용을 붙여넣어 주세요.');
        location.href = 'kakaotalk://send?text=' + encodeURIComponent(text);
      } else {
        copyText(text,
          function () { toast('메시지와 링크를 복사했어요. PC 카카오톡에 붙여넣어 보내 주세요.'); },
          function () { toast('아래 주소를 길게 눌러 복사해 보내 주세요: ' + TAROT_URL); });
      }
    });
    $('tarotCopyBtn').addEventListener('click', function () {
      copyText(TAROT_URL,
        function () { toast('타로 링크를 복사했어요. 카톡이나 문자에 붙여넣어 보내 보세요.'); },
        function () { toast('아래 링크를 길게 눌러 복사해 보내 주세요: ' + TAROT_URL); });
    });
    selectMenu('today');
  }
  init();

  window.TAROT = { cards: DECK, menus: MENUS, draw: drawCards, yesAnswer: yesAnswer };
})();
