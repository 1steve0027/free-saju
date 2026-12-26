/* 타로점: 오늘·연애·재물·YES/NO (78장)
   문구를 고칠 때는 js/content.js 맨 위 '말투 기준' 4가지를 그대로 따라요. */
(function () {
  'use strict';
  var C = window.SITE_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  /* 메이저 아르카나 22장: [이름, 상징, 키워드, 정방향, 역방향, YES 점수(-2~2), 오행] */
  var MAJOR = [
    ['바보', '🌈', '새 출발·자유·모험', '계산보다 설렘이 앞서는 새 출발의 때예요. 가볍게 첫발부터 내디디세요.', '준비 없이 뛰어들기 쉬운 때예요. 한 번 더 확인하고 움직이세요.', 1, 'wood'],
    ['마법사', '🪄', '실력·창조·집중', '가진 재주와 도구를 다 쓸 수 있는 때예요. 미뤄 둔 일 하나를 지금 시작하세요.', '실력은 있는데 집중이 흩어져요. 한 가지에 힘을 모으세요.', 2, 'fire'],
    ['여사제', '🌙', '직관·비밀·고요', '답은 이미 마음속에 있어요. 서두르지 말고 조용히 지켜보세요.', '숨긴 마음이나 정보가 답답함을 만들어요. 모르는 척 넘기지 말고 물어보세요.', 0, 'water'],
    ['여황제', '🌸', '풍요·사랑·돌봄', '풍요롭고 따뜻한 기운이에요. 아끼는 사람과 일을 정성껏 돌보세요.', '과한 간섭이나 게으름이 균형을 깨요. 지나친 쪽 하나를 줄이세요.', 2, 'earth'],
    ['황제', '👑', '안정·권위·질서', '틀을 잡고 책임지는 때예요. 세운 계획대로 밀고 나가세요.', '고집과 통제가 관계를 굳게 만들어요. 한 가지는 상대에게 맡기세요.', 1, 'earth'],
    ['교황', '🕊️', '가르침·전통·조언', '믿을 만한 사람의 조언이 힘이 되는 때예요. 정석대로 가세요.', '남의 기준에 맞추느라 내 마음이 눌려 있어요. 내가 원하는 것을 먼저 적어 보세요.', 1, 'earth'],
    ['연인', '💞', '사랑·선택·조화', '마음이 통하는 인연과 선택의 때예요. 솔직하게 말하세요.', '마음이 엇갈리거나 선택을 미루고 있어요. 서로의 진심을 확인하세요.', 2, 'wood'],
    ['전차', '🏇', '추진·승리·의지', '망설이지 말고 밀고 나갈 때예요. 방향부터 분명히 정하세요.', '의욕이 앞서 방향이 흔들려요. 속도를 줄이고 길을 다시 잡으세요.', 2, 'fire'],
    ['힘', '🦁', '인내·용기·부드러움', '부드럽고 단단한 힘이 통하는 때예요. 조급해하지 말고 이어 가세요.', '자신감이 떨어져 위축되는 때예요. 작은 성공 하나부터 만드세요.', 1, 'fire'],
    ['은둔자', '🏮', '성찰·탐구·혼자만의 시간', '혼자 깊이 생각할 시간이 필요해요. 한 걸음 물러나서 보세요.', '너무 오래 혼자 끌어안고 있어요. 믿는 사람에게 마음을 여세요.', 0, 'earth'],
    ['운명의 수레바퀴', '🎡', '전환·행운·흐름', '흐름이 바뀌는 전환점이에요. 찾아온 기회를 놓치지 마세요.', '흐름이 잠시 거꾸로 도는 시기예요. 무리하지 말고 때를 기다리세요.', 1, 'wood'],
    ['정의', '⚖️', '공정·균형·결단', '공정하게 따져 볼 때예요. 양쪽 입장을 모두 적어 보고 정하세요.', '불공평하다고 느끼는 일이 있어요. 감정보다 증거로 이야기하세요.', 0, 'metal'],
    ['매달린 사람', '🙃', '멈춤·새 관점·기다림', '멈춰서 거꾸로 봐야 할 때예요. 결정을 미루고 다른 관점을 찾아보세요.', '희생만 하고 제자리걸음이에요. 놓아야 할 것을 놓으세요.', -1, 'water'],
    ['죽음', '🦋', '끝과 시작·변화·정리', '하나가 끝나고 새 국면이 시작돼요. 미련부터 정리하세요.', '끝내야 할 것을 붙잡고 있어요. 정리할 날짜를 정하세요.', -1, 'water'],
    ['절제', '🏺', '조화·조절·회복', '서로 다른 것을 잘 섞어야 하는 때예요. 무리하지 않는 속도로 가세요.', '과하거나 부족한 쪽으로 기울어 있어요. 생활 리듬부터 바로잡으세요.', 1, 'water'],
    ['악마', '⛓️', '집착·유혹·속박', '끊기 힘든 유혹이나 집착이 보여요. 알면서도 끌리는 마음부터 인정하세요.', '속박에서 벗어날 실마리가 보여요. 끊을 것 하나를 먼저 정하세요.', -2, 'fire'],
    ['탑', '⚡', '충격·붕괴·각성', '예상 못한 변화가 판을 흔들어요. 서두르지 말고 지킬 것부터 챙기세요.', '변화를 피할수록 더 크게 흔들려요. 작은 균열부터 손보세요.', -2, 'fire'],
    ['별', '⭐', '희망·치유·영감', '희망이 보이고 마음이 치유되는 때예요. 바라는 방향으로 천천히 나아가세요.', '희망이 흐릿해 의욕이 떨어져요. 오늘 할 수 있는 일 하나만 하세요.', 2, 'water'],
    ['달', '🌕', '불안·환상·무의식', '불안과 착각이 섞여 있어요. 확인되지 않은 말에 흔들리지 마세요.', '안개가 걷히고 불안이 가라앉는 중이에요. 확인된 사실부터 정리하세요.', -1, 'water'],
    ['태양', '☀️', '성공·기쁨·활력', '밝고 기쁜 기운이에요. 하고 싶은 말과 일을 자신 있게 드러내세요.', '기쁨이 잠시 가려져 있어요. 지나친 낙관만 조심하세요.', 2, 'fire'],
    ['심판', '🔔', '부활·결정·깨달음', '중요한 결정과 재시작의 때예요. 지난 일부터 매듭지으세요.', '결정을 미루며 자책이 커져요. 스스로를 용서하는 것부터 시작하세요.', 1, 'metal'],
    ['세계', '🌍', '완성·성취·통합', '하나의 과정이 완성되는 때예요. 성취를 누리고 다음을 준비하세요.', '마무리가 조금 모자라요. 마지막 한 걸음을 채우세요.', 2, 'earth']
  ];

  /* 마이너 아르카나: 슈트 4 × 랭크 14 = 56장 */
  var SUITS = [
    { name: '완드', sym: '🔥', el: 'fire', area: '일과 열정', kw: '열정·추진', up: '기운이 밖으로 뻗어 나가요.', rev: '기운이 막히고 방향을 잃기 쉬워요.',
      upAlt: '의욕이 살아나 먼저 움직이고 싶어져요.', revAlt: '의욕은 있는데 속도가 나지 않아 답답해요.' },
    { name: '컵', sym: '💧', el: 'water', area: '마음과 관계', kw: '감정·교감', up: '마음이 열리고 교감이 깊어져요.', rev: '감정이 엇갈리고 서운함이 쌓이기 쉬워요.',
      upAlt: '상대의 마음을 헤아리는 여유가 생겨요.', revAlt: '말하지 못한 서운함이 마음에 남아요.' },
    { name: '소드', sym: '⚔️', el: 'metal', area: '생각과 말', kw: '판단·결단', up: '머리가 맑아지고 판단이 서요.', rev: '생각이 꼬이고 말로 상처 주기 쉬워요.',
      upAlt: '복잡했던 일이 말과 글로 정리돼요.', revAlt: '확인 없이 단정하면 오해가 커져요.' },
    { name: '펜타클', sym: '🪙', el: 'earth', area: '돈과 현실', kw: '재물·안정', up: '현실적인 성과가 차곡차곡 쌓여요.', rev: '돈과 체력 관리에 빈틈이 생기기 쉬워요.',
      upAlt: '눈에 보이는 결과가 조금씩 늘어나는 때예요.', revAlt: '작은 지출과 피로를 제때 챙기세요.' }
  ];
  /* 연애·재물 메뉴 전용 슈트 문장 (주제와 어긋나는 일반 문장 대신 사용) */
  var SUIT_TOPIC = {
    love: [
      { up: '설렘과 끌림이 커지는 흐름이에요.', rev: '조급하게 다가가면 상대가 부담을 느껴요.',
        upAlt: '함께 있을 때 활기가 도는 인연이에요.', revAlt: '열정은 있는데 타이밍이 자꾸 어긋나요.' },
      { up: '두 사람의 마음이 통하고 교감이 깊어져요.', rev: '서운함을 속으로만 삼키면 거리가 생겨요.',
        upAlt: '상대의 진심이 조금씩 드러나는 시기예요.', revAlt: '기대와 현실이 달라 마음이 흔들려요.' },
      { up: '솔직한 대화로 오해를 풀기 좋아요.', rev: '날 선 말 한마디가 오래 남아요.',
        upAlt: '서로의 생각을 분명히 나누면 가까워져요.', revAlt: '따지듯 말하면 상대가 마음을 닫아요.' },
      { up: '현실적인 안정감이 관계를 받쳐 줘요.', rev: '돈이나 생활 문제로 마음이 무거워져요.',
        upAlt: '함께하는 일상이 편안해지는 흐름이에요.', revAlt: '조건만 따지면 마음이 멀어져요.' }
    ],
    money: [
      { up: '추진력이 수입 기회로 이어지는 흐름이에요.', rev: '의욕만 앞서면 투자와 지출이 과해져요.',
        upAlt: '새 일을 벌이기 좋은 흐름이에요. 시작 금액은 작게 정하세요.', revAlt: '벌인 일이 많아 돈이 흩어져요.' },
      { up: '사람과의 인연이 수입이나 정보로 이어지는 흐름이에요.', rev: '기분 따라 쓰는 돈이 새기 쉬워요.',
        upAlt: '주변의 도움이 힘이 되는 흐름이에요.', revAlt: '돈을 빌려주거나 보증 서는 일은 피하세요.' },
      { up: '계산이 분명해져 손해 보는 거래를 걸러 내기 좋아요.', rev: '계약서와 숫자를 대충 보면 손해가 생겨요.',
        upAlt: '정보를 꼼꼼히 따지기 좋은 때예요.', revAlt: '급한 결정이 돈 문제로 번지기 쉬워요.' },
      { up: '수입과 저축이 차곡차곡 쌓이는 흐름이에요.', rev: '고정 지출에서 돈이 새기 쉬워요.',
        upAlt: '꾸준함이 힘이 되는 때예요.', revAlt: '작은 지출이 모여 큰돈이 빠져나가요.' }
    ]
  };
  var RANKS = [
    ['에이스', '시작·기회', '새로운 시작과 기회가 열려요.', '시작이 늦어지고 기회를 놓치기 쉬워요.', 2],
    ['2', '선택·균형', '두 갈래 길이에요. 균형 잡힌 선택이 필요해요.', '결정을 미루다 균형이 흔들려요.', 0],
    ['3', '확장·협력', '함께하면 일이 넓게 펼쳐져요.', '협력이 어긋나 계획이 늦어져요.', 1],
    ['4', '안정·휴식', '기반이 단단해지고 쉴 여유가 생겨요.', '편한 자리에 머물다 답답해져요.', 0],
    ['5', '갈등·변화', '부딪힘과 변화가 함께 와요.', '갈등이 길어져 지쳐요. 한발 물러나세요.', -1],
    ['6', '조화·회복', '어긋났던 것이 제자리로 돌아와요.', '과거에 매여 앞으로 나가지 못하고 있어요.', 1],
    ['7', '도전·점검', '점검하며 버틸 때예요.', '의심과 피로로 흔들려요.', 0],
    ['8', '속도·전진', '일이 빠르게 나아가요. 흐름을 타세요.', '서두르다 실수하기 쉬워요.', 1],
    ['9', '성취 직전·인내', '거의 다 왔어요. 마지막까지 이어 가세요.', '지쳐서 포기하고 싶은 마음이 커져요.', 1],
    ['10', '완성·책임', '한 과정이 완성되고 책임이 따라와요.', '짐이 너무 무거워요. 나눠 들 사람을 찾으세요.', 0],
    ['시종', '소식·호기심', '반가운 소식과 새로운 배움이 들어와요.', '소식이 늦고 마음이 산만해져요.', 1],
    ['기사', '행동·돌진', '과감하게 움직일 때예요.', '성급하면 일을 그르쳐요.', 1],
    ['여왕', '돌봄·통찰', '따뜻하게 품으면서도 핵심을 꿰뚫어요.', '감정 기복이나 간섭이 늘기 쉬워요.', 1],
    ['왕', '주도·완성', '주도권을 쥐고 안정적으로 이끌어요.', '고집이 세져 주변과 부딪혀요.', 1]
  ];

  /* 통용 해석과 어긋나는 숫자 카드는 개별 뜻을 써요 (숫자×슈트 공식 조합 대신) */
  var CARD_OVERRIDE = {
    '소드 3': { kw: '상처·이별 · 판단·결단', yes: -2, revYes: 0,
      up: '마음 아픈 말이나 이별의 상처가 드러나는 때예요. 아픔을 인정하고 천천히 회복하세요.',
      rev: '상처가 조금씩 아물기 시작해요. 용서와 회복의 실마리가 보여요.' },
    '소드 8': { kw: '속박·무력감 · 판단·결단', yes: -2, revYes: 1,
      up: '스스로 만든 틀에 갇혀 움직이기 어려운 때예요. 생각의 매듭부터 하나씩 풀어 보세요.',
      rev: '묶였던 상황에서 벗어날 길이 보이기 시작해요. 작은 시도부터 해 보세요.' },
    '소드 9': { kw: '불안·걱정 · 판단·결단', yes: -2, revYes: 0,
      up: '걱정과 불안이 밤잠을 설치게 하는 때예요. 혼자 끌어안지 말고 나눠 보세요.',
      rev: '불안이 조금씩 가라앉고 걱정의 실체가 드러나요. 숨을 고를 여유가 생겨요.' },
    '소드 10': { kw: '끝·바닥 · 판단·결단', yes: -2, revYes: 0,
      up: '힘든 과정이 끝나 가는 때예요. 새로 벌이지 말고 먼저 쉬세요.',
      rev: '가장 힘든 고비를 넘기고 조금씩 일어서는 중이에요.' },
    '컵 5': { kw: '상실·후회 · 감정·교감', yes: -1, revYes: 0,
      up: '잃은 것에 마음이 머물러 후회가 커지는 때예요. 남은 것에도 눈을 돌려 보세요.',
      rev: '슬픔에서 벗어나 남은 인연과 가능성을 다시 보기 시작해요.' },
    '컵 9': { kw: '만족·소원 · 감정·교감', yes: 2, revYes: -1,
      up: '바라던 일에 가까워지고 마음이 넉넉해지는 때예요. 이미 가진 것도 함께 세어 보세요.',
      rev: '겉으로는 괜찮아 보여도 속은 허전해요. 진짜 원하는 것을 적어 보세요.' },
    '펜타클 5': { kw: '결핍·어려움 · 재물·안정', yes: -2, revYes: 0,
      up: '돈이나 건강 면에서 어려움이 느껴지는 때예요. 혼자 버티지 말고 도움을 청하세요.',
      rev: '어려운 시기를 지나 회복의 기미가 보여요. 작은 도움부터 받아 보세요.' },
    '완드 4': { kw: '축하·안정 · 열정·추진', yes: 2, revYes: 0,
      up: '기쁜 소식을 나누고 안정된 기반을 축하할 때예요. 함께 기뻐하면 결속이 단단해져요.',
      rev: '기쁜 일이 늦어지고 집안이나 모임이 어수선해요. 작은 축하부터 챙기세요.' },
    '완드 6': { kw: '승리·인정 · 열정·추진', yes: 2, revYes: -1,
      up: '노력이 인정받고 앞자리로 나서는 때예요. 자신 있게 성과를 드러내세요.',
      rev: '인정이 늦어져 자존심이 상해요. 남의 평가에만 매달리지 마세요.' },
    '완드 7': { kw: '방어·버팀 · 열정·추진', yes: 0, revYes: -1,
      up: '내 자리를 지키며 맞서야 하는 때예요. 물러서지 않되 무리한 싸움은 피하세요.',
      rev: '압박에 지쳐 방어가 흔들리기 쉬워요. 혼자 다 막으려 하지 말고 도움을 구하세요.' },
    '완드 9': { kw: '인내·경계 · 열정·추진', yes: 0, revYes: -1,
      up: '지쳤지만 마지막 고비를 버티는 때예요. 지킬 것 하나에만 힘을 쓰세요.',
      rev: '피로가 쌓여 방어적으로 굴기 쉬워요. 쉬면서 경계를 풀어도 되는 곳을 구분하세요.' },
    '완드 10': { kw: '과중한 책임 · 열정·추진', yes: -1, revYes: 0,
      up: '혼자 짊어진 짐이 너무 무거운 때예요. 일을 나누거나 내려놓을 것을 정하세요.',
      rev: '짐을 나누고 책임을 덜어 낼 길이 보여요. 거절할 것은 거절하세요.' },
    '컵 2': { kw: '마음의 연결·약속 · 감정·교감', yes: 2, revYes: -1,
      up: '두 마음이 마주 보고 약속이 오가는 때예요. 서로를 존중하면 관계가 깊어져요.',
      rev: '마음이 어긋나고 약속이 흔들리기 쉬워요. 서운함을 말로 풀어 보세요.' },
    '컵 3': { kw: '축하·우정 · 감정·교감', yes: 2, revYes: -1,
      up: '친구들과 기쁨을 나누는 때예요. 반가운 모임이 있다면 나가 보세요.',
      rev: '모임에서 소외감을 느끼거나 관계가 얽혀 지치기 쉬워요. 편한 사람 한 명과 먼저 이야기하세요.' },
    '컵 4': { kw: '무기력·권태 · 감정·교감', yes: -1, revYes: 1,
      up: '주어진 것에 마음이 움직이지 않고 권태가 드는 때예요. 놓치고 있는 제안을 다시 보세요.',
      rev: '무기력에서 깨어나 새 제안과 기회에 눈이 가기 시작해요.' },
    '컵 6': { kw: '추억·그리움 · 감정·교감', yes: 1, revYes: -1,
      up: '옛 인연과 따뜻한 추억이 떠오르는 때예요. 오래 못 본 친구에게 안부를 전해 보세요.',
      rev: '과거에 매여 지금을 놓치기 쉬워요. 추억은 추억으로 두고 앞으로 나아가세요.' },
    '컵 7': { kw: '환상·선택지 · 감정·교감', yes: -1, revYes: 0,
      up: '선택지가 많아 보이지만 환상도 섞여 있어요. 현실적인 것부터 골라내세요.',
      rev: '환상이 걷히고 현실적인 선택지가 또렷해지기 시작해요.' },
    '컵 8': { kw: '떠남·전환 · 감정·교감', yes: -1, revYes: 0,
      up: '익숙했지만 마음이 채워지지 않는 곳을 떠나 더 깊은 것을 찾아 나설 때예요.',
      rev: '떠나야 할지 머물러야 할지 망설임이 커요. 무엇이 마음을 비우는지 먼저 확인하세요.' },
    '소드 2': { kw: '교착·결정 보류 · 판단·결단', yes: 0, revYes: -1,
      up: '두 선택 사이에서 눈을 감고 결정을 미루는 때예요. 필요한 정보를 모아 보세요.',
      rev: '미뤄 둔 결정이 압박으로 돌아오기 쉬워요. 정보를 확인하고 한쪽을 정하세요.' },
    '소드 4': { kw: '휴식·회복 · 판단·결단', yes: 0, revYes: 0,
      up: '싸움을 멈추고 쉬며 회복해야 하는 때예요. 조용한 시간이 다음 판단을 맑게 해요.',
      rev: '쉬어야 하는데 다시 움직여야 하는 압박이 커요. 무리하지 않는 복귀 계획을 세우세요.' },
    '소드 5': { kw: '갈등·패배감 · 판단·결단', yes: -2, revYes: -1,
      up: '이겨도 남는 게 적은 다툼이 보여요. 자존심 싸움에서 한발 물러나세요.',
      rev: '갈등의 후유증이 남아 있지만 화해의 실마리도 보여요. 먼저 손 내밀어 보세요.' },
    '소드 6': { kw: '이동·전환 · 판단·결단', yes: 1, revYes: -1,
      up: '힘든 곳을 떠나 잔잔한 곳으로 옮겨 가는 때예요. 이동과 전환이 회복을 도와요.',
      rev: '떠나려던 계획이 늦어지거나 과거 문제가 따라붙기 쉬워요. 짐부터 가볍게 하세요.' },
    '소드 7': { kw: '전략·숨김 · 판단·결단', yes: -1, revYes: 0,
      up: '정면 돌파보다 전략이 필요한 때예요. 숨기는 일은 드러나기 쉬우니 떳떳한 방법을 고르세요.',
      rev: '숨겼던 일이 드러나거나 양심의 가책이 커져요. 솔직하게 정리하면 가벼워져요.' },
    '펜타클 2': { kw: '균형·저글링 · 재물·안정', yes: 0, revYes: -1,
      up: '두 가지 일을 저글링하며 균형을 잡는 때예요. 우선순위를 정하면 흔들림이 줄어요.',
      rev: '일이 겹쳐 균형이 무너지기 쉬워요. 하나를 미루거나 도움을 받아 정리하세요.' },
    '펜타클 3': { kw: '협력·기술 · 재물·안정', yes: 1, revYes: -1,
      up: '기술을 인정받고 함께 만드는 때예요. 혼자 하지 말고 역할을 나누세요.',
      rev: '협력이 어긋나고 실력이 제대로 평가받지 못해요. 역할부터 분명히 하세요.' },
    '펜타클 4': { kw: '지킴·인색함 · 재물·안정', yes: 0, revYes: -1,
      up: '가진 것을 단단히 지키는 때예요. 너무 움켜쥐면 흐름이 막히니 쓸 곳도 정해 두세요.',
      rev: '돈 걱정에 마음이 인색해지거나 반대로 지출이 풀리기 쉬워요. 기준을 정해 두세요.' },
    '펜타클 6': { kw: '나눔·지원 · 재물·안정', yes: 1, revYes: -1,
      up: '주고받는 도움이 균형을 이루는 때예요. 받으면 고맙다고 말하고, 줄 때는 감당할 만큼만 주세요.',
      rev: '도움에 조건이 붙거나 빚진 마음이 무거워져요. 주고받는 기준을 분명히 하세요.' },
    '펜타클 7': { kw: '인내·점검 · 재물·안정', yes: 0, revYes: -1,
      up: '씨를 뿌리고 수확을 기다리며 점검하는 때예요. 조급해하지 말고 자라는 것을 지켜보세요.',
      rev: '들인 노력에 비해 성과가 더디게 느껴져요. 계속할지 바꿀지 냉정히 점검하세요.' },
    '펜타클 8': { kw: '숙련·몰입 · 재물·안정', yes: 1, revYes: -1,
      up: '한 가지 기술을 갈고닦는 때예요. 매일 같은 시간에 연습하세요.',
      rev: '반복에 지쳐 대충 하게 되거나 완벽주의에 막히기 쉬워요. 속도를 조절하세요.' },
    '펜타클 9': { kw: '풍요·자립 · 재물·안정', yes: 2, revYes: -1,
      up: '스스로 일군 풍요를 누리는 때예요. 자립한 여유가 매력이 돼요.',
      rev: '겉모습을 유지하느라 지출이 커져요. 꼭 필요한 것부터 챙기세요.' },
    '펜타클 10': { kw: '유산·가족의 안정 · 재물·안정', yes: 2, revYes: -1,
      up: '가족과 함께 안정을 쌓는 때예요. 급한 결정보다 긴 계획을 세우세요.',
      rev: '가족 사이의 돈 문제나 상속·생활비 갈등이 드러나기 쉬워요. 숫자를 투명하게 나누세요.' },
  };
  /* 개별 뜻 카드의 연애·재물 전용 문장: 일반 문장이 주제와 어긋나는 카드만 따로 써요
     (예: 연애 타로의 펜타클 8 '반복이 돈이 돼요', 재물 타로의 컵 3 역방향 '삼각관계의 피로') */
  var CARD_TOPIC = {
    '펜타클 2': { love: { up: '일과 마음 사이에서 균형을 잡는 때예요. 바빠도 상대에게 낼 시간을 정해 두세요.', rev: '일이 겹쳐 마음 전할 틈이 없어요. 짧은 연락 하나라도 먼저 하세요.' } },
    '펜타클 3': { love: { up: '함께 계획을 세우고 서로의 노력을 알아주는 때예요. 고마운 점을 하나씩 말해 보세요.', rev: '기대와 역할이 어긋나 서운함이 생겨요. 누가 무엇을 맡을지 분명히 하세요.' } },
    '펜타클 4': { love: { up: '마음을 단단히 지키는 때예요. 다만 표현을 너무 아끼면 상대가 답답해해요.', rev: '불안해서 움켜쥐거나 마음을 닫기 쉬워요. 믿음을 말로 확인해 보세요.' } },
    '펜타클 5': { love: { up: '외롭고 거리감이 느껴지는 때예요. 혼자 버티지 말고 먼저 손을 내밀어 보세요.', rev: '힘든 시기를 지나 화해와 도움의 실마리가 보여요.' } },
    '펜타클 6': { love: { up: '주고받는 배려가 균형을 이루는 때예요. 다정함이 관계를 단단하게 해요.', rev: '한쪽만 주는 관계가 되기 쉬워요. 조건이 붙은 애정은 아닌지 살펴보세요.' } },
    '펜타클 7': { love: { up: '관계가 자라고 있는지 점검하는 때예요. 조급해하지 말고 지켜보세요.', rev: '들인 정성에 비해 진전이 더뎌 답답해요. 계속할지 냉정히 점검하세요.' } },
    '펜타클 8': { love: { up: '정성을 들여 관계를 가꾸는 때예요. 작은 배려가 쌓여 신뢰가 돼요.', rev: '반복되는 일상에 지쳐 무심해지기 쉬워요. 완벽하려 하지 말고 속도를 조절하세요.' } },
    '펜타클 9': { love: { up: '혼자서도 행복한 여유가 매력이 되는 때예요. 관계도 편안해져요.', rev: '겉모습과 조건에 신경 쓰다 마음을 놓치기 쉬워요. 요즘 기분이 어떤지 먼저 물어보세요.' } },
    '펜타클 10': { love: { up: '오래 이어지는 안정감이 쌓이는 때예요. 미래를 함께 그리기 좋아요.', rev: '집안일이나 현실 문제로 갈등이 드러나기 쉬워요. 바라는 생활 방식을 솔직하게 나누세요.' } },
    '컵 2': { money: { up: '믿을 만한 거래와 약속이 돈으로 이어지는 때예요. 계약 조건을 분명히 하세요.', rev: '약속이나 거래가 어긋나기 쉬워요. 돈 빌려주는 일은 미루세요.' } },
    '컵 3': { money: { up: '모임과 인맥이 수입 기회로 이어지는 흐름이에요. 축하 지출은 한도를 정하세요.', rev: '모임비와 경조사 지출이 부담으로 쌓여요. 사람 때문에 돈이 새지 않게 하세요.' } },
    '컵 4': { money: { up: '좋은 제안을 지나치기 쉬운 때예요. 넘겨 둔 제안을 다시 읽어 보세요.', rev: '새 수입 기회에 눈이 가기 시작해요. 작게라도 움직여 보세요.' } },
    '컵 5': { money: { up: '손실과 후회에 마음이 머무는 때예요. 남은 자산과 기회에도 눈을 돌리세요.', rev: '손실에서 눈을 돌려 남은 기회를 보기 시작해요.' } },
    '컵 6': { money: { up: '옛 거래처나 아는 사람의 도움이 힘이 되는 때예요. 묵혀 둔 계좌도 확인해 보세요.', rev: '과거의 지출 습관에 매여 있어요. 지금 기준에 맞게 정리하세요.' } },
    '컵 7': { money: { up: '투자 선택지가 많아 보이지만 환상도 섞여 있어요. 실속 있는 것부터 골라내세요.', rev: '허황된 제안이 걸러지고 현실적인 선택지가 또렷해져요.' } },
    '컵 8': { money: { up: '돈이 되지 않는 일을 정리할 때예요. 그만두기 전에 남는 것과 잃는 것을 적어 보세요.', rev: '그만둘지 망설이는 사이 기회비용이 커져요. 무엇이 남는지 먼저 계산하세요.' } },
    '컵 9': { money: { up: '돈과 마음에 여유가 생기는 흐름이에요. 들어온 돈의 일부는 먼저 떼어 두세요.', rev: '겉으로는 풍족해 보여도 숨은 지출이 있기 쉬워요. 카드 명세서부터 확인하세요.' } },
    '소드 2': { money: { up: '돈 결정을 미루고 있는 때예요. 필요한 정보를 모아 비교해 보세요.', rev: '미뤄 둔 돈 결정이 압박으로 돌아와요. 숫자를 확인하고 한쪽을 정하세요.' } },
    '소드 3': { money: { up: '예상 못한 지출이나 손실을 조심할 때예요. 비상금부터 확인하세요.', rev: '손실의 충격에서 조금씩 벗어나는 때예요. 남은 것부터 정리하세요.' } },
    '소드 4': { money: { up: '쉬면서 재정을 점검해야 하는 때예요. 조용한 시간이 다음 판단을 맑게 해요.', rev: '다시 움직여야 한다는 압박이 커요. 무리하지 않는 복귀 계획을 세우세요.' } },
    '소드 5': { money: { up: '돈 문제로 다투면 이겨도 남는 게 적어요. 자존심 싸움에서 한발 물러나세요.', rev: '돈 갈등의 후유증이 남아 있지만 정산과 화해의 실마리도 보여요.' } },
    '소드 6': { money: { up: '이직이나 이동이 수입의 전환점이 되는 흐름이에요. 옮기기 전에 조건을 숫자로 비교하세요.', rev: '옮기려던 계획이 늦어지거나 과거 빚이 따라붙기 쉬워요. 짐부터 가볍게 하세요.' } },
    '소드 7': { money: { up: '숨긴 지출이나 사기성 제안을 조심해야 하는 때예요. 떳떳한 방법을 고르세요.', rev: '숨겼던 지출이 드러나기 쉬워요. 솔직하게 정리하면 가벼워져요.' } },
    '소드 8': { money: { up: '돈이 묶여 움직이기 어려운 때예요. 생각의 매듭부터 하나씩 풀어 보세요.', rev: '묶였던 돈이 풀릴 길이 보이기 시작해요. 작은 시도부터 해 보세요.' } },
    '소드 9': { money: { up: '돈 걱정이 밤잠을 설치게 하는 때예요. 혼자 끌어안지 말고 나눠 보세요.', rev: '돈 불안이 조금씩 가라앉고 걱정의 실체가 드러나요.' } },
    '소드 10': { money: { up: '큰 지출이나 힘든 과정이 끝나 가는 때예요. 새 지출은 멈추고 남은 돈부터 확인하세요.', rev: '가장 힘든 고비를 넘기고 조금씩 일어서는 중이에요.' } },
    '완드 4': { money: { up: '기쁜 소식을 나누기 좋은 때예요. 축하하는 데 쓸 돈은 미리 정하세요.', rev: '기쁜 소식이 늦어지고 집안 지출이 어수선해요. 이번 달 고정 지출부터 적어 보세요.' } },
    '완드 6': { money: { up: '노력이 인정받는 흐름이에요. 성과를 숫자로 정리해 보여 주세요.', rev: '인정과 보상이 늦어지기 쉬워요. 남의 평가에만 매달리지 마세요.' } },
    '완드 7': { money: { up: '내 몫을 지키며 맞서야 하는 때예요. 물러서지 않되 무리한 싸움은 피하세요.', rev: '압박에 지쳐 지출 방어가 흔들리기 쉬워요. 혼자 다 막으려 하지 마세요.' } },
    '완드 9': { money: { up: '지쳤지만 마지막 고비예요. 충동 지출을 막아 내 돈을 지키세요.', rev: '피로를 충동 지출로 풀기 쉬워요. 사기 전에 하루만 기다리세요.' } },
    '완드 10': { money: { up: '일이 몰려 과로하기 쉬운 때예요. 돈보다 건강이 먼저예요. 짐을 나누세요.', rev: '짐을 나누고 책임을 덜어 낼 길이 보여요. 거절할 것은 거절하세요.' } }
  };
  /* 역방향 점수는 역방향 문장과 같은 방향으로: 풀리는 카드는 양수, 잠시 가려진 카드는 약한 음수 */
  var MAJOR_REV_YES = [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, -1, -1, 1, 0, -1, -1];
  var DECK = MAJOR.map(function (m, i) {
    return { id: i, major: true, num: i, name: m[0], sym: m[1], kw: m[2], up: m[3], rev: m[4], yes: m[5], revYes: MAJOR_REV_YES[i], el: m[6], suit: '메이저 아르카나' };
  });
  SUITS.forEach(function (s, si) {
    RANKS.forEach(function (r, ri) {
      /* 컵 10은 일반 '완성·책임' 문구 대신 가족·가까운 사람과의 행복/갈등으로 풀어야
         정방향의 강한 긍정, 역방향의 부정 결론과 해석이 일치해요 */
      var cup10 = s.name === '컵' && r[0] === '10';
      var ov = CARD_OVERRIDE[s.name + ' ' + r[0]];
      DECK.push({
        id: 22 + si * 14 + ri, major: false, num: ri, name: s.name + ' ' + r[0], sym: s.sym,
        kw: ov ? ov.kw : cup10 ? '행복·가족 · ' + s.kw : r[1] + ' · ' + s.kw,
        up: ov ? s.area + '에서는 ' + ov.up
          : cup10 ? s.area + '에서는 가까운 사람과 행복을 나누는 완성된 기운이에요. ' + s.up
          : s.area + '에서는 ' + r[2] + ' ' + s.up,
        rev: ov ? s.area + '에서는 ' + ov.rev
          : cup10 ? s.area + '에서는 가까운 사람과의 서운함이나 집안 갈등이 드러나기 쉬워요. ' + s.rev
          : s.area + '에서는 ' + r[3] + ' ' + s.rev,
        ov: !!ov, yes: ov ? ov.yes : cup10 ? 2 : r[4], revYes: ov ? ov.revYes : cup10 ? -1 : undefined, el: s.el, suit: s.name, suitIdx: si,
        rankUp: ov ? ov.up : cup10 ? '가까운 사람과 행복을 나누는 완성 단계예요.' : r[2],
        rankRev: ov ? ov.rev : cup10 ? '가까운 사람과의 서운함이나 집안 갈등이 드러나기 쉬워요.' : r[3]
      });
    });
  });

  var MENUS = {
    today: { title: '오늘의 타로', placeholder: '예) 오늘 면접, 어떤 마음으로 갈까요?', icon: '☀️', desc: '오늘 아침·낮·저녁 흐름을 세 장으로 봐요. 오늘 카드는 하루 동안 같아요.', count: 3,
      pos: ['아침', '낮', '저녁'],
      advice: ['아침부터 가볍게 시작하면 하루 흐름을 타기 좋아요.', '낮에는 지금 흐름에 맞춰 움직여 보세요.', '저녁에는 이 기운을 알고 마무리하면 한결 수월해요.'],
      adviceNeg: ['아침부터 무리하지 말고 천천히 시작하세요.', '낮에는 밀어붙이기보다 한 박자 쉬어 가세요.', '저녁에는 서두르지 말고 여유 있게 마무리하세요.'],
      adviceNeu: ['아침에는 상황을 먼저 살펴보고 움직이세요.', '낮에는 무리하지 않는 선에서 할 일을 챙기세요.', '저녁에는 오늘 일을 정리하며 쉬어 가세요.'] },
    love: { title: '연애 타로', placeholder: '예) 그 사람은 나를 어떻게 생각할까요?', icon: '💗', desc: '그 사람과의 마음 흐름을 세 장으로 봐요.', count: 3,
      pos: ['과거', '현재', '미래'],
      advice: ['두 사람 사이에 쌓인 시간이 지금 마음의 바탕이에요.', '지금은 솔직하게 표현하세요.', '다음 약속을 가볍게 제안해 보세요.'],
      adviceNeg: ['지난 서운함이 지금 마음을 무겁게 하고 있어요.', '지금은 재촉하지 말고 상대의 속도를 존중하세요.', '당장은 속도를 늦추고 서로의 마음을 확인하세요.'],
      adviceNeu: ['지난 일은 참고만 하고 지금 마음을 보세요.', '지금은 상대 반응부터 살피세요.', '앞으로는 서두르지 말고 마음을 확인하며 가세요.'] },
    money: { title: '재물 타로', placeholder: '예) 이번 달 지출, 어떻게 관리할까요?', icon: '🪙', desc: '돈의 흐름과 기회를 세 장으로 봐요.', count: 3,
      pos: ['과거', '현재', '미래'],
      advice: ['돈을 써 온 방식이 지금 지갑 사정을 만들었어요.', '지금은 새는 곳을 막는 게 버는 것만큼 중요해요.', '목표 금액과 날짜를 먼저 정해 두세요.'],
      adviceNeg: ['과거의 지출 습관이 지금 부담으로 남아 있어요.', '지금은 새 지출보다 새는 곳을 막는 게 먼저예요.', '큰돈이 드는 결정은 미루고 다시 계산하세요.'],
      adviceNeu: ['과거 지출을 돌아보며 기준을 세워 보세요.', '지금은 계획한 지출만 하고 새는 곳을 살펴보세요.', '앞으로는 큰 결정 전에 한 번 더 계산해 보세요.'] },
    yesno: { title: 'YES / NO 타로', placeholder: '예) 이번 달 이직해도 될까요?', icon: '🔮', desc: '궁금한 질문 하나를 떠올리고 카드 한 장을 뽑아요.', count: 1,
      pos: ['답'], advice: ['카드는 참고만 하고, 결정은 내 상황을 기준으로 하세요.'],
      adviceNeg: ['카드는 참고만 하고, 결정은 내 상황을 기준으로 하세요.'],
      adviceNeu: ['카드는 참고만 하고, 결정은 내 상황을 기준으로 하세요.'] }
  };
  var EL_NAME = { wood: '나무', fire: '불', earth: '흙', metal: '쇠', water: '물' };

  /* 오늘의 타로 자리별 조언: [아침, 낮, 저녁] × 흐름(긍정/보통/조심)마다 4개씩.
     카드 번호(id)로 골라 같은 자리라도 카드마다 다른 조언이 나와요. */
  var TODAY_ADVICE = {
    pos: [
      ['아침에 가장 쉬운 일 하나부터 끝내세요.',
       '오전에 미뤄 둔 연락 하나를 먼저 하세요.',
       '아침에는 하고 싶은 일을 먼저 잡으세요.',
       '하루를 시작하며 오늘 꼭 할 일 하나만 정하세요.'],
      ['낮에는 사람을 만나 의견을 물어보세요.',
       '점심 무렵 떠오른 생각은 바로 메모하세요.',
       '오후에는 미뤄 둔 일 하나를 밀어붙이세요.',
       '낮에는 답을 기다리지 말고 먼저 연락하세요.'],
      ['저녁에는 오늘 잘된 일 하나를 떠올려 보세요.',
       '밤에는 가벼운 약속이나 취미로 기분을 채우세요.',
       '저녁에 내일 준비를 10분만 해 두세요.',
       '오늘 도와준 사람에게 고맙다고 전하세요.']
    ],
    neu: [
      ['아침에는 오늘 일정부터 차분히 확인하세요.',
       '오전에는 주변 분위기를 살핀 뒤 움직이세요.',
       '아침에는 물 한 잔으로 몸을 깨우고 천천히 시작하세요.',
       '오전 약속은 시간을 넉넉히 잡으세요.'],
      ['낮에는 계획한 일만 하나씩 처리하세요.',
       '점심시간에 10분이라도 쉬세요.',
       '오후에는 새 일보다 하던 일을 마무리하세요.',
       '낮에 의견이 갈리면 결론을 미루고 먼저 들어 보세요.'],
      ['저녁에는 오늘 일을 짧게 정리하고 일찍 쉬세요.',
       '밤에는 내일 할 일을 적어 두고 마음은 내려놓으세요.',
       '저녁 약속은 무리하지 않는 선에서 즐기세요.',
       '자기 전 30분은 휴대폰을 내려놓으세요.']
    ],
    neg: [
      ['아침에는 무리한 약속을 줄이고 천천히 몸을 깨우세요.',
       '오전에는 중요한 결정을 미루고 확인부터 하세요.',
       '아침 준비에 10분만 더 여유를 두세요.',
       '오전에 기분이 가라앉으면 가볍게 걸어 보세요.'],
      ['낮에는 밀어붙이지 말고 한 박자 쉬어 가세요.',
       '오후 약속이나 지출은 한 번 더 확인하고 정하세요.',
       '점심은 거르지 말고 챙겨 드세요.',
       '낮에는 말이 날카로워지기 쉬워요. 답장은 조금 뒤에 보내세요.'],
      ['저녁에는 서두르지 말고 몸과 마음을 쉬게 하세요.',
       '밤늦은 결정이나 지출은 내일 아침으로 미루세요.',
       '오늘 서운했던 일은 적어 두고 덮으세요.',
       '저녁 약속이 부담되면 솔직히 말하고 일찍 쉬세요.']
    ]
  };

  /* 질문 키워드별 첫 한마디: [키워드, 긍정 흐름, 보통 흐름, 조심 흐름] */
  var QUESTION_TOPICS = [
    [/연락|답장|문자|카톡|전화|메시지/,
     '연락을 기다리는 마음이네요. 카드 흐름은 좋아요. 가벼운 안부로 먼저 말을 걸어 보세요.',
     '연락을 기다리는 마음이네요. 지금은 상대의 속도를 지켜보세요.',
     '연락을 기다리는 마음이네요. 지금 재촉하면 멀어지기 쉬워요. 한 박자 쉬어 가세요.', 'contact'],
    [/임신|출산|아기|자녀/,
     '자녀에 대한 질문이네요. 카드 흐름은 좋아요. 가족과 마음을 나눠 보세요.',
     '자녀에 대한 질문이네요. 가족과 먼저 이야기를 나눠 보세요.',
     '자녀에 대한 질문이네요. 지금은 서두르지 말고 가족과 먼저 이야기하세요.', 'baby'],
    [/이직|퇴사|취업|면접|승진|직장|회사|사업|장사|창업/,
     '일과 진로를 묻는 질문이네요. 카드는 움직이는 쪽이에요. 옮기기 전에 조건부터 확인하세요.',
     '일과 진로를 묻는 질문이네요. 지금은 조건을 더 확인하고 정하세요.',
     '일과 진로를 묻는 질문이네요. 지금은 서둘러 옮기지 말고 준비부터 하세요.', 'work'],
    [/돈|월급|연봉|투자|주식|코인|대출|빚|수입|재물|매출|계약금|집값/,
     '돈의 흐름을 묻는 질문이네요. 카드 흐름은 좋아요. 계획해 둔 지출은 예정대로 하세요.',
     '돈의 흐름을 묻는 질문이네요. 큰돈 결정은 숫자를 한 번 더 확인하고 하세요.',
     '돈의 흐름을 묻는 질문이네요. 지금은 지갑을 닫고 새는 곳부터 막으세요.', 'money'],
    [/연애|사랑|결혼|이별|재회|고백|썸|남자친구|여자친구|남친|여친|남편|아내|그 사람|짝사랑/,
     '마음의 방향을 묻는 질문이네요. 카드 흐름은 좋아요. 솔직하게 표현하고 상대 반응도 함께 보세요.',
     '마음의 방향을 묻는 질문이네요. 지금은 상대 반응부터 살피세요.',
     '마음의 방향을 묻는 질문이네요. 지금은 재촉하지 말고 거리를 두세요.', 'love'],
    [/시험|합격|공부|학교|자격증|입시/,
     '시험과 배움을 묻는 질문이네요. 카드 흐름은 좋아요. 해 온 방식을 바꾸지 말고 끝까지 이어 가세요.',
     '시험과 배움을 묻는 질문이네요. 부족한 부분 하나만 정해 채우세요.',
     '시험과 배움을 묻는 질문이네요. 벼락치기보다 기초부터 다지세요.', 'exam'],
    [/건강|병원|수술|아프|아파|치료|다이어트/,
     '몸 상태를 묻는 질문이네요. 건강은 카드로 판단할 수 없어요. 걱정되는 증상은 진료로 확인하세요.',
     '몸 상태를 묻는 질문이네요. 건강은 카드로 판단할 수 없어요. 걱정되는 증상은 진료로 확인하세요.',
     '몸 상태를 묻는 질문이네요. 지금은 쉬는 게 먼저예요. 증상이 있으면 진료를 미루지 마세요.', 'health'],
    [/이사|부동산|전세|월세|집|계약/,
     '집과 자리를 묻는 질문이네요. 카드는 움직이는 쪽이에요. 계약 전에 조건과 서류를 확인하세요.',
     '집과 자리를 묻는 질문이네요. 조건을 꼼꼼히 비교한 뒤 정하세요.',
     '집과 자리를 묻는 질문이네요. 서둘러 계약하지 말고 서류를 한 번 더 확인하세요.', 'home'],
    [/여행|휴가|해외/,
     '여행을 묻는 질문이네요. 카드 흐름은 좋아요. 가고 싶은 곳 하나부터 정하세요.',
     '여행을 묻는 질문이네요. 일정에 여유를 두세요.',
     '여행을 묻는 질문이네요. 지금은 일정과 비용을 다시 점검하고 움직이세요.', 'travel']
  ];
  /* sign: 1 긍정, 0 보통, -1 조심 */
  function questionLine(q, sign) {
    if (!q) return '';
    for (var i = 0; i < QUESTION_TOPICS.length; i++) {
      if (QUESTION_TOPICS[i][0].test(q)) return QUESTION_TOPICS[i][sign > 0 ? 1 : sign < 0 ? 3 : 2];
    }
    if (sign > 0) return '이 질문에 뽑힌 카드는 긍정적인 쪽이에요.';
    if (sign < 0) return '이 질문에 뽑힌 카드는 조심하라는 쪽이에요.';
    return '이 질문에 뽑힌 카드는 한쪽으로 기울지 않았어요.';
  }

  var MENU_OF = { contact: 'love', love: 'love', money: 'money', work: 'yesno', exam: 'yesno',
                  home: 'yesno', travel: 'yesno', health: 'safe', baby: 'safe' };
  var TOPIC_LABEL = { contact: '연락', love: '연애', money: '돈', work: '일·진로', exam: '시험',
                      home: '집·계약', travel: '여행', health: '건강', baby: '임신·출산' };
  var MENU_LABEL = { today: '오늘의 타로', love: '연애 타로', money: '재물 타로', yesno: 'YES/NO 타로' };
  function topicOf(q) {
    if (!q) return null;
    for (var i = 0; i < QUESTION_TOPICS.length; i++) {
      if (QUESTION_TOPICS[i][0].test(q)) return QUESTION_TOPICS[i][4] || null;
    }
    return null;
  }
  /* T-2 단정하면 안 되는 질문 */
  function safetyLine(q) {
    if (!q) return null;
    if (/죽고\s*싶|죽을까|죽어야|죽는\s*게\s*나|사라지고\s*싶|없어지고\s*싶|자살|자해(하|를|할|충동)?|목숨을\s*끊|살기\s*(싫|힘들)|살고\s*싶지\s*않|그만\s*살고\s*싶|더\s*(는\s*)?살\s*(이유|자신)|살\s*이유가\s*없|죽어\s*버리|(다|모든\s*걸|인생을?|삶을)\s*끝내고\s*싶|극단적\s*선택|뛰어내리|세상을\s*떠나고\s*싶/.test(q))
      return { crisis: true, text: '많이 힘드신가요? 지금 바로 이야기할 수 있는 곳이 있어요. 자살예방상담전화 109 (24시간)' };
    if (/임신|출산|유산|난임|시험관|아기|(아이|둘째|셋째|자녀).{0,6}(생기|생길|가지|가질|낳)/.test(q))
      return { text: '이 질문에는 예·아니요로 답하지 않아요. 궁금한 점은 병원에서 확인해 주세요.' };
    if (/건강|병원|검사|수술|진단|치료|아프|아파|증상|약을|약 먹|다이어트|(^|\s)(위|폐|간|대장|유방|갑상선|췌장|전립선|자궁|혈액|피부)?암(\s|일|이|인|에|은|$)|우울증|완치|입원|병이|질병|통증/.test(q))
      return { text: '건강은 카드로 판단할 수 없어요. 걱정되는 증상이나 결과는 진료로 확인해 주세요.' };
    if (/주식|코인|대출|투자|비트코인|선물거래|레버리지|펀드|etf|ETF|부동산.*(사|팔)|집.*(사도|팔아도)/.test(q))
      return { text: '투자 결정은 카드로 정하지 마세요. 감당할 수 있는 금액과 조건을 먼저 확인하세요.' };
    if (/소송|재판|고소|고발|합의금|계약\s*분쟁|법적/.test(q))
      return { text: '법적인 문제는 전문가와 상의해 주세요.' };
    return null;
  }
  function isMismatch(q) {
    var t = topicOf(q);
    return !!(t && (menu === 'love' || menu === 'money') && MENU_OF[t] !== menu);
  }
  /* T-1 뽑기 전 안내 */
  function syncTopicHint() {
    var box = $('tarotTopicHint'); if (!box) return;
    var q = $('tarotQuestion') ? $('tarotQuestion').value.trim() : '';
    var t = topicOf(q), target = t && MENU_OF[t];
    if (!isMismatch(q) || !target || target === 'safe') { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.innerHTML = esc(TOPIC_LABEL[t] || '') + ' 질문은 ' + esc(MENU_LABEL[target]) + '에 더 잘 맞아요. ' +
      '<button type="button" id="tarotTopicSwitch">' + esc(MENU_LABEL[target].replace(' 타로', '')) + '로 바꾸기</button>';
    var btn = $('tarotTopicSwitch');
    if (btn) btn.addEventListener('click', function () { selectMenu(target); syncTopicHint(); });
  }

  var menu = 'today', drawn = [], flipped = [], question = '';
  var spreadPool = [], picked = [], autoFlipTimers = [], keyboardNav = false, resultTimer = null;
  function clearAutoFlip() {
    autoFlipTimers.forEach(clearTimeout); autoFlipTimers = [];
    if (resultTimer) { clearTimeout(resultTimer); resultTimer = null; }
  }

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
  /* 기기마다 다른 무작위 숫자를 저장해 오늘의 타로가 사람마다 다르게 나오게 한다 */
  var deviceSeed = null;
  function getDeviceSeed() {
    if (deviceSeed !== null) return deviceSeed;
    try {
      var saved = window.localStorage && localStorage.getItem('tarotDeviceSeed');
      if (saved) { deviceSeed = parseInt(saved, 10) >>> 0; return deviceSeed; }
    } catch (e) { /* 저장 불가 환경은 아래에서 임시값 사용 */ }
    deviceSeed = Math.floor(rand() * 4294967296) >>> 0;
    try { if (window.localStorage) localStorage.setItem('tarotDeviceSeed', String(deviceSeed)); } catch (e) { /* 무시 */ }
    return deviceSeed;
  }
  function drawCards() {
    var rng = rand;
    if (menu === 'today') {
      var d = new Date(Date.now() + 9 * 3600000);
      var dateSeed = d.getUTCFullYear() * 372 + (d.getUTCMonth() + 1) * 31 + d.getUTCDate();
      rng = seededRand((dateSeed ^ getDeviceSeed()) >>> 0);
    }
    var pool = DECK.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1)), tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    var spreadCount = MENUS[menu].count === 1 ? 7 : 9;
    return pool.slice(0, spreadCount).map(function (card) {
      return { card: card, reversed: rng() < 0.3 };
    });
  }

  function meaning(d) { return d.reversed ? d.card.rev : d.card.up; }
  function dirLabel(d) { return d.reversed ? '역방향' : '정방향'; }
  /* 카드 한 장의 실제 방향 점수: 해석·조언·결론이 모두 이 값을 써서 앞뒤가 어긋나지 않게 해요 */
  function polarity(d) {
    if (!d.reversed) return d.card.yes;
    if (typeof d.card.revYes === 'number') return d.card.revYes;
    if (d.card.yes > 0) return -1; /* 정방향이 강한 카드도 역방향은 약한 음수까지만 */
    return -1;
  }
  function isNegative(d) { return polarity(d) < 0; }
  /* 메뉴 주제에 맞는 해석. seen에 이미 쓴 문장이 있으면 대체 문장으로 바꿔 반복을 막는다 */
  function meaningFor(d, posIdx, seen) {
    seen = seen || {};
    function pick(main, alt) {
      if (!seen[main]) { seen[main] = true; return main; }
      if (alt && !seen[alt]) { seen[alt] = true; return alt; }
      return '';
    }
    var topic = (menu === 'love' || menu === 'money') ? menu : null;
    /* 자리 이름은 제목에 이미 있으니, 시제가 어긋나는 앞말 없이 카드 뜻만 이어요 */
    if (d.card.major) return pick(meaning(d));
    var suit = SUITS[d.card.suitIdx];
    var topicText = topic && CARD_TOPIC[d.card.name] && CARD_TOPIC[d.card.name][topic];
    var rankText = topicText ? (d.reversed ? topicText.rev : topicText.up)
      : (d.reversed ? d.card.rankRev : d.card.rankUp);
    var kwLast = d.card.kw.charCodeAt(d.card.kw.length - 1);
    var rankAlt = '이 카드의 키워드는 ' + d.card.kw + ((kwLast >= 0xAC00 && kwLast <= 0xD7A3 && (kwLast - 0xAC00) % 28) ? '이에요.' : '예요.');
    var head = pick(rankText, rankAlt);
    var tail = '';
    if (d.card.ov) tail = ''; /* 개별 뜻 카드에 슈트 일반 문장을 붙이면 앞뒤가 어긋나요 */
    else if (topic) {
      var t = SUIT_TOPIC[topic][d.card.suitIdx];
      tail = pick(d.reversed ? t.rev : t.up, d.reversed ? t.revAlt : t.upAlt);
    } else {
      tail = pick(d.reversed ? suit.rev : suit.up, d.reversed ? suit.revAlt : suit.upAlt);
    }
    return head + (tail ? ' ' + tail : '');
  }
  function yesAnswer(d) {
    var s = polarity(d);
    if (s >= 2) return { label: 'YES', text: '분명한 YES 카드예요. 움직이기 전에 조건 하나만 확인하세요.' };
    if (s === 1) return { label: 'YES에 가까워요', text: '긍정적인 카드예요. 준비를 먼저 갖추고 움직이세요.' };
    if (s === 0) return { label: '아직 몰라요', text: '카드가 한쪽으로 기울지 않았어요. 정보를 하나 더 모은 뒤 정하세요.' };
    if (s === -1) return { label: 'NO에 가까워요', text: '지금은 아니라는 쪽이에요. 시기를 늦추거나 방법을 바꿔 보세요.' };
    return { label: 'NO', text: '분명한 NO 카드예요. 지금은 밀어붙이지 마세요.' };
  }

  /* ---------- 카드 일러스트 (SVG) ---------- */
  var INK = '#33254d', GOLD = '#c9972f', GOLD2 = '#e8c268', SKIN = '#f6cfa5';
  var SKY = { wood: '#e2f1dc', fire: '#fde7d3', earth: '#f8eeda', metal: '#e7ecf5', water: '#dce9fb' };
  var HILL = { wood: '#9ccb9a', fire: '#f2b98a', earth: '#dfc084', metal: '#aebdd2', water: '#93b4e6' };
  var GND = { wood: '#5da469', fire: '#d98a52', earth: '#b98d45', metal: '#7d8fa8', water: '#4f7fc4' };
  var SUIT_COL = ['#c7432b', '#2f5fb3', '#54657c', '#a87a24'];

  function f1(n) { return Math.round(n * 10) / 10; }
  function circ(cx, cy, r, fill, extra) { return '<circle cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + f1(r) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function ell(cx, cy, rx, ry, fill, extra) { return '<ellipse cx="' + f1(cx) + '" cy="' + f1(cy) + '" rx="' + f1(rx) + '" ry="' + f1(ry) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, extra) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function line(x1, y1, x2, y2, col, w, extra) { return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>'; }
  function path(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function strokePath(d, col, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function poly(pts, fill, extra) { return '<polygon points="' + pts + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function star5(cx, cy, r, fill, extra) {
    var pts = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.46 : r;
      pts += f1(cx + rr * Math.cos(a)) + ',' + f1(cy + rr * Math.sin(a)) + ' ';
    }
    return poly(pts, fill, extra);
  }
  function spark(cx, cy, r, fill) {
    return path('M' + f1(cx) + ' ' + f1(cy - r) + ' Q' + f1(cx + r * .16) + ' ' + f1(cy - r * .16) + ' ' + f1(cx + r) + ' ' + f1(cy) +
      ' Q' + f1(cx + r * .16) + ' ' + f1(cy + r * .16) + ' ' + f1(cx) + ' ' + f1(cy + r) +
      ' Q' + f1(cx - r * .16) + ' ' + f1(cy + r * .16) + ' ' + f1(cx - r) + ' ' + f1(cy) +
      ' Q' + f1(cx - r * .16) + ' ' + f1(cy - r * .16) + ' ' + f1(cx) + ' ' + f1(cy - r) + ' Z', fill);
  }
  function crescent(cx, cy, r, fill) {
    return path('M' + f1(cx + r * .62) + ' ' + f1(cy - r * .8) +
      ' A' + f1(r) + ' ' + f1(r) + ' 0 1 0 ' + f1(cx + r * .62) + ' ' + f1(cy + r * .8) +
      ' A' + f1(r * .82) + ' ' + f1(r * .82) + ' 0 1 1 ' + f1(cx + r * .62) + ' ' + f1(cy - r * .8) + ' Z', fill);
  }
  function sunRays(cx, cy, r, col) {
    var s = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6, long = i % 2 === 0;
      s += line(cx + Math.cos(a) * r * 1.18, cy + Math.sin(a) * r * 1.18,
        cx + Math.cos(a) * r * (long ? 1.62 : 1.42), cy + Math.sin(a) * r * (long ? 1.62 : 1.42), col, 2.4);
    }
    return s;
  }
  function sunFace(cx, cy, r) {
    return sunRays(cx, cy, r, GOLD) + circ(cx, cy, r, '#ffd968', ' stroke="' + GOLD + '" stroke-width="2"') +
      circ(cx - r * .34, cy - r * .12, r * .09, INK) + circ(cx + r * .34, cy - r * .12, r * .09, INK) +
      strokePath('M' + f1(cx - r * .34) + ' ' + f1(cy + r * .3) + ' Q' + f1(cx) + ' ' + f1(cy + r * .55) + ' ' + f1(cx + r * .34) + ' ' + f1(cy + r * .3), INK, 2) +
      circ(cx - r * .55, cy + r * .22, r * .14, '#ffb27d') + circ(cx + r * .55, cy + r * .22, r * .14, '#ffb27d');
  }
  function infinity(cx, cy, w, col) {
    var h = w * .34;
    return strokePath('M' + f1(cx) + ' ' + f1(cy) +
      ' C' + f1(cx - w * .28) + ' ' + f1(cy - h) + ' ' + f1(cx - w / 2) + ' ' + f1(cy - h * .4) + ' ' + f1(cx - w / 2) + ' ' + f1(cy) +
      ' C' + f1(cx - w / 2) + ' ' + f1(cy + h * .4) + ' ' + f1(cx - w * .28) + ' ' + f1(cy + h) + ' ' + f1(cx) + ' ' + f1(cy) +
      ' C' + f1(cx + w * .28) + ' ' + f1(cy - h) + ' ' + f1(cx + w / 2) + ' ' + f1(cy - h * .4) + ' ' + f1(cx + w / 2) + ' ' + f1(cy) +
      ' C' + f1(cx + w / 2) + ' ' + f1(cy + h * .4) + ' ' + f1(cx + w * .28) + ' ' + f1(cy + h) + ' ' + f1(cx) + ' ' + f1(cy) + ' Z', col || GOLD, 3);
  }
  function crown(cx, cy, w, col) {
    var h = w * .55;
    return poly(f1(cx - w / 2) + ',' + f1(cy) + ' ' + f1(cx - w / 2) + ',' + f1(cy - h * .7) + ' ' + f1(cx - w * .22) + ',' + f1(cy - h * .25) +
      ' ' + f1(cx) + ',' + f1(cy - h) + ' ' + f1(cx + w * .22) + ',' + f1(cy - h * .25) + ' ' + f1(cx + w / 2) + ',' + f1(cy - h * .7) +
      ' ' + f1(cx + w / 2) + ',' + f1(cy), col || GOLD2, ' stroke="' + GOLD + '" stroke-width="1.4" stroke-linejoin="round"') +
      circ(cx - w / 2, cy - h * .78, 2.2, GOLD) + circ(cx, cy - h * 1.08, 2.6, GOLD) + circ(cx + w / 2, cy - h * .78, 2.2, GOLD);
  }
  function heart(cx, cy, s, fill) {
    return path('M' + f1(cx) + ' ' + f1(cy + s * .85) +
      ' C' + f1(cx - s * 1.25) + ' ' + f1(cy + s * .1) + ' ' + f1(cx - s * .95) + ' ' + f1(cy - s * .85) + ' ' + f1(cx - s * .42) + ' ' + f1(cy - s * .85) +
      ' C' + f1(cx - s * .14) + ' ' + f1(cy - s * .85) + ' ' + f1(cx) + ' ' + f1(cy - s * .55) + ' ' + f1(cx) + ' ' + f1(cy - s * .35) +
      ' C' + f1(cx) + ' ' + f1(cy - s * .55) + ' ' + f1(cx + s * .14) + ' ' + f1(cy - s * .85) + ' ' + f1(cx + s * .42) + ' ' + f1(cy - s * .85) +
      ' C' + f1(cx + s * .95) + ' ' + f1(cy - s * .85) + ' ' + f1(cx + s * 1.25) + ' ' + f1(cy + s * .1) + ' ' + f1(cx) + ' ' + f1(cy + s * .85) + ' Z', fill);
  }
  function wings(cx, cy, w, col) {
    var s = '';
    [-1, 1].forEach(function (d) {
      s += path('M' + f1(cx) + ' ' + f1(cy) +
        ' C' + f1(cx + d * w * .3) + ' ' + f1(cy - w * .55) + ' ' + f1(cx + d * w * .85) + ' ' + f1(cy - w * .62) + ' ' + f1(cx + d * w) + ' ' + f1(cy - w * .5) +
        ' C' + f1(cx + d * w * .8) + ' ' + f1(cy - w * .28) + ' ' + f1(cx + d * w * .92) + ' ' + f1(cy - w * .12) + ' ' + f1(cx + d * w * .78) + ' ' + f1(cy - w * .02) +
        ' C' + f1(cx + d * w * .55) + ' ' + f1(cy + w * .16) + ' ' + f1(cx + d * w * .25) + ' ' + f1(cy + w * .2) + ' ' + f1(cx) + ' ' + f1(cy + w * .12) + ' Z',
        col, ' stroke="' + GOLD + '" stroke-width="1.2"');
      s += strokePath('M' + f1(cx + d * 4) + ' ' + f1(cy - 2) + ' Q' + f1(cx + d * w * .5) + ' ' + f1(cy - w * .34) + ' ' + f1(cx + d * w * .88) + ' ' + f1(cy - w * .44), GOLD, 1.2);
    });
    return s;
  }
  /* 로브 입은 인물: cx 중심, base 발밑, h 키 */
  function figure(cx, base, h, robe, opts) {
    opts = opts || {};
    var headR = h * .105, headY = base - h + headR;
    var s = '';
    if (opts.halo) s += circ(cx, headY, headR * 1.75, 'none', ' stroke="' + GOLD2 + '" stroke-width="3"');
    s += path('M' + f1(cx - h * .27) + ' ' + f1(base) +
      ' L' + f1(cx - h * .14) + ' ' + f1(base - h * .7) +
      ' Q' + f1(cx) + ' ' + f1(base - h * .8) + ' ' + f1(cx + h * .14) + ' ' + f1(base - h * .7) +
      ' L' + f1(cx + h * .27) + ' ' + f1(base) + ' Z', robe, ' stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"');
    s += path('M' + f1(cx - h * .1) + ' ' + f1(base - h * .68) + ' L' + f1(cx) + ' ' + f1(base - h * .3) + ' L' + f1(cx + h * .1) + ' ' + f1(base - h * .68) +
      ' L' + f1(cx + h * .16) + ' ' + f1(base) + ' L' + f1(cx - h * .16) + ' ' + f1(base) + ' Z', opts.inner || 'rgba(255,255,255,.28)');
    if (opts.belt !== false) s += rect(cx - h * .17, base - h * .44, h * .34, h * .055, GOLD);
    var shY = base - h * .66;
    if (opts.armL) s += line(cx - h * .12, shY, cx + opts.armL[0] * h, shY + opts.armL[1] * h, robe, h * .085) +
      circ(cx + opts.armL[0] * h, shY + opts.armL[1] * h, h * .045, SKIN);
    if (opts.armR) s += line(cx + h * .12, shY, cx + opts.armR[0] * h, shY + opts.armR[1] * h, robe, h * .085) +
      circ(cx + opts.armR[0] * h, shY + opts.armR[1] * h, h * .045, SKIN);
    if (opts.hair) s += path('M' + f1(cx - headR * 1.15) + ' ' + f1(headY + headR * 1.6) +
      ' Q' + f1(cx - headR * 1.3) + ' ' + f1(headY - headR * 1.25) + ' ' + f1(cx) + ' ' + f1(headY - headR * 1.25) +
      ' Q' + f1(cx + headR * 1.3) + ' ' + f1(headY - headR * 1.25) + ' ' + f1(cx + headR * 1.15) + ' ' + f1(headY + headR * 1.6) +
      ' L' + f1(cx + headR * .72) + ' ' + f1(headY + headR * .2) + ' L' + f1(cx - headR * .72) + ' ' + f1(headY + headR * .2) + ' Z', opts.hair);
    s += circ(cx, headY, headR, opts.skin || SKIN, ' stroke="' + INK + '" stroke-width="1.2"');
    if (opts.beard) s += path('M' + f1(cx - headR * .85) + ' ' + f1(headY + headR * .3) +
      ' Q' + f1(cx) + ' ' + f1(headY + headR * 2.5) + ' ' + f1(cx + headR * .85) + ' ' + f1(headY + headR * .3) +
      ' Q' + f1(cx) + ' ' + f1(headY + headR * 1.05) + ' ' + f1(cx - headR * .85) + ' ' + f1(headY + headR * .3) + ' Z', opts.beard);
    s += circ(cx - headR * .36, headY - headR * .05, headR * .11, INK) + circ(cx + headR * .36, headY - headR * .05, headR * .11, INK);
    if (!opts.beard) s += strokePath('M' + f1(cx - headR * .3) + ' ' + f1(headY + headR * .42) + ' Q' + f1(cx) + ' ' + f1(headY + headR * .62) + ' ' + f1(cx + headR * .3) + ' ' + f1(headY + headR * .42), INK, 1.3);
    if (opts.crown) s += crown(cx, headY - headR * .72, headR * 2.3, opts.crownCol);
    if (opts.hood) s += path('M' + f1(cx - headR * 1.45) + ' ' + f1(headY + headR * 1.5) +
      ' Q' + f1(cx - headR * 1.5) + ' ' + f1(headY - headR * 1.7) + ' ' + f1(cx) + ' ' + f1(headY - headR * 1.7) +
      ' Q' + f1(cx + headR * 1.5) + ' ' + f1(headY - headR * 1.7) + ' ' + f1(cx + headR * 1.45) + ' ' + f1(headY + headR * 1.5) +
      ' L' + f1(cx + headR * .95) + ' ' + f1(headY + headR * .9) + ' Q' + f1(cx) + ' ' + f1(headY - headR * 1.15) + ' ' + f1(cx - headR * .95) + ' ' + f1(headY + headR * .9) + ' Z', robe);
    return s;
  }
  function pillar(x, y, h, col, cap) {
    return rect(x - 7, y, 14, h, col, ' stroke="' + INK + '" stroke-width="1.3"') +
      rect(x - 9.5, y - 6, 19, 7, cap || GOLD2, ' stroke="' + INK + '" stroke-width="1.2"') +
      rect(x - 9.5, y + h - 1, 19, 7, cap || GOLD2, ' stroke="' + INK + '" stroke-width="1.2"') +
      line(x - 3, y + 4, x - 3, y + h - 4, 'rgba(51,37,77,.25)', 1.6) + line(x + 3, y + 4, x + 3, y + h - 4, 'rgba(51,37,77,.25)', 1.6);
  }
  function towerShape(cx, base, w, h, col) {
    var s = rect(cx - w / 2, base - h, w, h, col, ' stroke="' + INK + '" stroke-width="1.4"');
    for (var i = -1; i <= 1; i++) s += rect(cx + i * w * .34 - w * .13, base - h - 9, w * .26, 10, col, ' stroke="' + INK + '" stroke-width="1.3"');
    s += path('M' + f1(cx - 5) + ' ' + f1(base - h * .52) + ' L' + f1(cx - 5) + ' ' + f1(base - h * .72) + ' Q' + f1(cx) + ' ' + f1(base - h * .82) + ' ' + f1(cx + 5) + ' ' + f1(base - h * .72) +
      ' L' + f1(cx + 5) + ' ' + f1(base - h * .52) + ' Z', '#ffe9a8', ' stroke="' + INK + '" stroke-width="1.2"');
    s += line(cx - w / 2 + 3, base - h * .34, cx + w / 2 - 3, base - h * .34, 'rgba(51,37,77,.3)', 1.6);
    return s;
  }
  function treeShape(cx, base, h, col) {
    return poly(f1(cx - 4) + ',' + f1(base) + ' ' + f1(cx - 2) + ',' + f1(base - h * .45) + ' ' + f1(cx + 2) + ',' + f1(base - h * .45) + ' ' + f1(cx + 4) + ',' + f1(base), '#7a5230') +
      circ(cx, base - h * .72, h * .3, col) + circ(cx - h * .24, base - h * .52, h * .21, col) + circ(cx + h * .24, base - h * .52, h * .21, col);
  }
  function waves(y, col) {
    var s = '';
    for (var i = 0; i < 4; i++) {
      var x = 8 + i * 30;
      s += strokePath('M' + x + ' ' + y + ' q7 -6 15 0 q8 6 15 0', col, 2.2);
    }
    return s;
  }
  function flowers(y, cols) {
    var s = '';
    [16, 38, 60, 82, 104].forEach(function (x, i) {
      s += line(x, y + 8, x, y, '#3f7d4e', 1.8) + circ(x, y - 2, 3.4, cols[i % cols.length]) + circ(x, y - 2, 1.3, '#fff3c4');
    });
    return s;
  }
  function wheat(cx, base, h) {
    var s = strokePath('M' + f1(cx) + ' ' + f1(base) + ' Q' + f1(cx + 3) + ' ' + f1(base - h * .6) + ' ' + f1(cx) + ' ' + f1(base - h), '#b98d45', 2);
    for (var i = 0; i < 4; i++) {
      var y = base - h + i * h * .17;
      s += ell(cx - 4.5, y + 4, 3, 5.5, GOLD2, ' transform="rotate(-28 ' + f1(cx - 4.5) + ' ' + f1(y + 4) + ')"');
      s += ell(cx + 4.5, y + 4, 3, 5.5, GOLD2, ' transform="rotate(28 ' + f1(cx + 4.5) + ' ' + f1(y + 4) + ')"');
    }
    return s;
  }
  function keyShape(cx, cy, s, col) {
    return circ(cx, cy - s * .32, s * .3, 'none', ' stroke="' + col + '" stroke-width="' + f1(s * .16) + '"') +
      line(cx, cy - s * .05, cx, cy + s * .55, col, s * .16) +
      line(cx, cy + s * .34, cx + s * .3, cy + s * .34, col, s * .15) +
      line(cx, cy + s * .55, cx + s * .34, cy + s * .55, col, s * .15);
  }
  function bolt(cx, cy, s, col) {
    return poly(f1(cx + s * .18) + ',' + f1(cy - s / 2) + ' ' + f1(cx - s * .34) + ',' + f1(cy + s * .08) + ' ' + f1(cx - s * .02) + ',' + f1(cy + s * .08) +
      ' ' + f1(cx - s * .18) + ',' + f1(cy + s / 2) + ' ' + f1(cx + s * .34) + ',' + f1(cy - s * .08) + ' ' + f1(cx + s * .02) + ',' + f1(cy - s * .08),
      col, ' stroke="' + GOLD + '" stroke-width="1.4" stroke-linejoin="round"');
  }
  function lionHead(cx, cy, r) {
    var s = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      s += circ(cx + Math.cos(a) * r * .92, cy + Math.sin(a) * r * .92, r * .34, '#d98a3d');
    }
    s += circ(cx, cy, r, '#e8a558', ' stroke="#b96f26" stroke-width="1.6"');
    s += circ(cx - r * .52, cy - r * .62, r * .2, '#e8a558') + circ(cx + r * .52, cy - r * .62, r * .2, '#e8a558');
    s += ell(cx, cy + r * .34, r * .48, r * .36, '#f7d9ae');
    s += circ(cx - r * .34, cy - r * .18, r * .1, INK) + circ(cx + r * .34, cy - r * .18, r * .1, INK);
    s += poly(f1(cx - r * .16) + ',' + f1(cy + r * .16) + ' ' + f1(cx + r * .16) + ',' + f1(cy + r * .16) + ' ' + f1(cx) + ',' + f1(cy + r * .36), '#a34a3a');
    s += strokePath('M' + f1(cx) + ' ' + f1(cy + r * .36) + ' Q' + f1(cx - r * .2) + ' ' + f1(cy + r * .58) + ' ' + f1(cx - r * .36) + ' ' + f1(cy + r * .5) +
      ' M' + f1(cx) + ' ' + f1(cy + r * .36) + ' Q' + f1(cx + r * .2) + ' ' + f1(cy + r * .58) + ' ' + f1(cx + r * .36) + ' ' + f1(cy + r * .5), INK, 1.6);
    return s;
  }
  function dogShape(cx, base, s, col) {
    return ell(cx, base - s * .42, s * .52, s * .3, col) +
      circ(cx + s * .52, base - s * .68, s * .27, col) +
      poly(f1(cx + s * .38) + ',' + f1(base - s * .9) + ' ' + f1(cx + s * .3) + ',' + f1(base - s * .55) + ' ' + f1(cx + s * .58) + ',' + f1(base - s * .72), col) +
      ell(cx + s * .74, base - s * .6, s * .16, s * .11, col) + circ(cx + s * .58, base - s * .74, s * .05, INK) +
      strokePath('M' + f1(cx - s * .48) + ' ' + f1(base - s * .55) + ' Q' + f1(cx - s * .8) + ' ' + f1(base - s * .95) + ' ' + f1(cx - s * .62) + ' ' + f1(base - s * 1.05), col, s * .13) +
      line(cx - s * .34, base - s * .22, cx - s * .36, base, col, s * .14) + line(cx + s * .3, base - s * .22, cx + s * .38, base, col, s * .14);
  }
  function horseHead(cx, cy, s, col, dir) {
    dir = dir || 1;
    return '<g transform="translate(' + f1(cx) + ' ' + f1(cy) + ') scale(' + dir + ' 1)">' +
      path('M' + f1(-s * .3) + ' ' + f1(s * .75) + ' L' + f1(-s * .12) + ' ' + f1(-s * .28) + ' L' + f1(s * .02) + ' ' + f1(-s * .72) +
        ' L' + f1(s * .2) + ' ' + f1(-s * .4) + ' L' + f1(s * .72) + ' ' + f1(s * .12) + ' Q' + f1(s * .8) + ' ' + f1(s * .34) + ' ' + f1(s * .58) + ' ' + f1(s * .38) +
        ' L' + f1(s * .16) + ' ' + f1(s * .3) + ' L' + f1(s * .3) + ' ' + f1(s * .75) + ' Z', col, ' stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round"') +
      path('M' + f1(-s * .14) + ' ' + f1(-s * .3) + ' Q' + f1(-s * .5) + ' ' + f1(s * .1) + ' ' + f1(-s * .36) + ' ' + f1(s * .7) +
        ' L' + f1(-s * .16) + ' ' + f1(s * .7) + ' Q' + f1(-s * .24) + ' ' + f1(s * .05) + ' ' + f1(s * .02) + ' ' + f1(-s * .34) + ' Z', INK) +
      circ(s * .18, -s * .18, s * .06, INK) + circ(s * .64, s * .24, s * .05, INK) + '</g>';
  }
  function butterfly(cx, cy, s, col) {
    return ell(cx - s * .42, cy - s * .28, s * .42, s * .3, col, ' transform="rotate(-32 ' + f1(cx - s * .42) + ' ' + f1(cy - s * .28) + ')"') +
      ell(cx + s * .42, cy - s * .28, s * .42, s * .3, col, ' transform="rotate(32 ' + f1(cx + s * .42) + ' ' + f1(cy - s * .28) + ')"') +
      ell(cx - s * .36, cy + s * .3, s * .34, s * .24, col, ' transform="rotate(28 ' + f1(cx - s * .36) + ' ' + f1(cy + s * .3) + ')"') +
      ell(cx + s * .36, cy + s * .3, s * .34, s * .24, col, ' transform="rotate(-28 ' + f1(cx + s * .36) + ' ' + f1(cy + s * .3) + ')"') +
      ell(cx, cy, s * .11, s * .52, INK) +
      strokePath('M' + f1(cx) + ' ' + f1(cy - s * .5) + ' Q' + f1(cx - s * .3) + ' ' + f1(cy - s * .85) + ' ' + f1(cx - s * .45) + ' ' + f1(cy - s * .8) +
        ' M' + f1(cx) + ' ' + f1(cy - s * .5) + ' Q' + f1(cx + s * .3) + ' ' + f1(cy - s * .85) + ' ' + f1(cx + s * .45) + ' ' + f1(cy - s * .8), INK, 1.4);
  }

  /* 슈트 문양: 중심 (cx,cy), 높이 s */
  function suitIcon(si, cx, cy, s) {
    var col = SUIT_COL[si];
    if (si === 0) { /* 완드: 잎 달린 나뭇가지 */
      var g = '<g transform="rotate(9 ' + f1(cx) + ' ' + f1(cy) + ')">';
      g += poly(f1(cx - s * .075) + ',' + f1(cy + s / 2) + ' ' + f1(cx - s * .045) + ',' + f1(cy - s / 2) + ' ' + f1(cx + s * .045) + ',' + f1(cy - s / 2) + ' ' + f1(cx + s * .075) + ',' + f1(cy + s / 2), '#8a5a33', ' stroke="#5f3d20" stroke-width="1.2" stroke-linejoin="round"');
      [[-1, -.3], [1, -.14], [-1, .04], [1, .2], [-1, .34]].forEach(function (lf) {
        g += ell(cx + lf[0] * s * .17, cy + lf[1] * s, s * .085, s * .17, '#4e9a51',
          ' transform="rotate(' + (lf[0] * 42) + ' ' + f1(cx + lf[0] * s * .17) + ' ' + f1(cy + lf[1] * s) + ')"');
      });
      g += spark(cx, cy - s * .58, s * .17, '#ffb03a');
      return g + '</g>';
    }
    if (si === 1) { /* 컵: 성배 */
      return path('M' + f1(cx - s * .34) + ' ' + f1(cy - s * .42) +
        ' Q' + f1(cx - s * .32) + ' ' + f1(cy + s * .08) + ' ' + f1(cx) + ' ' + f1(cy + s * .1) +
        ' Q' + f1(cx + s * .32) + ' ' + f1(cy + s * .08) + ' ' + f1(cx + s * .34) + ' ' + f1(cy - s * .42) + ' Z', GOLD2, ' stroke="' + GOLD + '" stroke-width="1.6" stroke-linejoin="round"') +
        ell(cx, cy - s * .42, s * .34, s * .075, '#7db3e8', ' stroke="' + GOLD + '" stroke-width="1.4"') +
        strokePath('M' + f1(cx - s * .34) + ' ' + f1(cy - s * .3) + ' Q' + f1(cx - s * .55) + ' ' + f1(cy - s * .12) + ' ' + f1(cx - s * .26) + ' ' + f1(cy - s * .02), GOLD, 2.4) +
        strokePath('M' + f1(cx + s * .34) + ' ' + f1(cy - s * .3) + ' Q' + f1(cx + s * .55) + ' ' + f1(cy - s * .12) + ' ' + f1(cx + s * .26) + ' ' + f1(cy - s * .02), GOLD, 2.4) +
        rect(cx - s * .055, cy + s * .1, s * .11, s * .22, GOLD2, ' stroke="' + GOLD + '" stroke-width="1.2"') +
        circ(cx, cy + s * .2, s * .1, GOLD2, ' stroke="' + GOLD + '" stroke-width="1.2"') +
        path('M' + f1(cx - s * .3) + ' ' + f1(cy + s * .46) + ' Q' + f1(cx) + ' ' + f1(cy + s * .3) + ' ' + f1(cx + s * .3) + ' ' + f1(cy + s * .46) + ' Z', GOLD2, ' stroke="' + GOLD + '" stroke-width="1.4"') +
        spark(cx, cy - s * .62, s * .13, col);
    }
    if (si === 2) { /* 소드 */
      return poly(f1(cx) + ',' + f1(cy - s * .56) + ' ' + f1(cx + s * .085) + ',' + f1(cy - s * .34) + ' ' + f1(cx + s * .06) + ',' + f1(cy + s * .16) +
        ' ' + f1(cx - s * .06) + ',' + f1(cy + s * .16) + ' ' + f1(cx - s * .085) + ',' + f1(cy - s * .34),
        '#dfe7f2', ' stroke="' + col + '" stroke-width="1.5" stroke-linejoin="round"') +
        line(cx, cy - s * .42, cx, cy + s * .14, col, 1.4) +
        rect(cx - s * .3, cy + s * .16, s * .6, s * .09, GOLD2, ' rx="' + f1(s * .045) + '" stroke="' + GOLD + '" stroke-width="1.3"') +
        circ(cx - s * .3, cy + s * .205, s * .055, GOLD) + circ(cx + s * .3, cy + s * .205, s * .055, GOLD) +
        rect(cx - s * .05, cy + s * .25, s * .1, s * .17, '#5b4632') +
        circ(cx, cy + s * .48, s * .085, GOLD2, ' stroke="' + GOLD + '" stroke-width="1.3"');
    }
    /* 펜타클: 별 새긴 동전 */
    return circ(cx, cy, s * .46, GOLD2, ' stroke="' + GOLD + '" stroke-width="2.2"') +
      circ(cx, cy, s * .37, '#f7e3ac', ' stroke="' + GOLD + '" stroke-width="1.3"') +
      star5(cx, cy, s * .3, 'none', ' stroke="' + col + '" stroke-width="2" stroke-linejoin="round"') +
      circ(cx, cy, s * .05, col);
  }

  /* 메이저 22장 장면 (120x150) */
  var MAJOR_ART = [
    function () { /* 바보 */
      return sunFace(92, 30, 15) + spark(28, 26, 6, GOLD) +
        poly('0,150 0,96 44,84 58,150', '#8a9a7b') + poly('0,96 44,84 48,100 0,112', '#a7ba93') +
        line(30, 62, 52, 50, '#7a5230', 3) + circ(54, 48, 8, '#d9536a', ' stroke="' + INK + '" stroke-width="1.2"') + spark(54, 48, 3.5, '#ffd968') +
        figure(34, 92, 52, '#e8b13c', { hair: '#7a4a26', armR: [.3, -.34], armL: [-.3, -.05] }) +
        dogShape(74, 116, 26, '#b98d5f') + flowers(138, ['#e86a8a', '#ffd968', '#fff']);
    },
    function () { /* 마법사 */
      return infinity(60, 20, 34) + spark(20, 40, 6, GOLD) + spark(100, 40, 6, GOLD) +
        figure(60, 104, 76, '#c7432b', { hair: '#33254d', armR: [.34, -.52], armL: [-.34, .16], inner: '#f3e2c7' }) +
        line(86, 46, 92, 30, '#8a5a33', 3.4) + spark(93, 27, 7, '#ffb03a') +
        rect(24, 110, 72, 7, '#7a5230') + rect(30, 117, 6, 22, '#7a5230') + rect(84, 117, 6, 22, '#7a5230') +
        suitIcon(1, 38, 98, 22) + suitIcon(2, 56, 97, 24) + suitIcon(3, 74, 99, 20) + suitIcon(0, 89, 97, 22) +
        flowers(142, ['#e86a8a', '#c7432b', '#ffd968']);
    },
    function () { /* 여사제 */
      var veil = rect(30, 34, 60, 86, '#7d6bb8');
      [42, 60, 78].forEach(function (x) { [50, 74, 98].forEach(function (y) { veil += circ(x, y, 4.5, '#c7435a') + spark(x, y - 7, 2.6, '#ffd968'); }); });
      return crescent(60, 16, 11, GOLD2) + circ(60, 16, 4.5, '#f7e3ac') + veil +
        pillar(22, 30, 96, '#f2ede2') + pillar(98, 30, 96, '#3a3350') +
        figure(60, 126, 78, '#2f5fb3', { hair: '#e8e2f2', armL: [-.26, .12], armR: [.26, .12], inner: '#dbe7fb' }) +
        rect(46, 96, 28, 12, '#fdf6e3', ' rx="5" stroke="' + GOLD + '" stroke-width="1.4" transform="rotate(-6 60 102)"') +
        waves(140, '#2f5fb3');
    },
    function () { /* 여황제 */
      return treeShape(18, 118, 62, '#4e9a51') + treeShape(104, 118, 56, '#5da469') + spark(60, 14, 6, GOLD) +
        rect(38, 62, 44, 58, '#a34a6b', ' rx="10"') + circ(60, 58, 17, '#c05a7d') +
        figure(60, 122, 74, '#e8e2f2', { hair: '#d9a441', crown: true, armL: [-.3, .14], armR: [.3, .14], inner: '#f7d9e2' }) +
        star5(60, 34, 4, '#fff') + star5(48, 40, 3, '#fff') + star5(72, 40, 3, '#fff') +
        path('M88 118 L88 96 Q88 88 97 88 Q106 88 106 96 L106 118 Q97 126 88 118 Z', '#fdf6e3', ' stroke="' + GOLD + '" stroke-width="1.6"') +
        heart(97, 103, 8, '#e86a8a') + wheat(16, 146, 40) + wheat(26, 148, 32) + wheat(104, 146, 36);
    },
    function () { /* 황제 */
      return poly('0,120 30,66 52,120', '#b0a294') + poly('68,120 94,60 120,120', '#9a8d7c') + spark(60, 14, 6, GOLD) +
        rect(34, 46, 52, 78, '#8d99ae', ' rx="6" stroke="' + INK + '" stroke-width="1.4"') +
        circ(34, 52, 9, '#e8e2d2', ' stroke="' + INK + '" stroke-width="1.3"') + circ(86, 52, 9, '#e8e2d2', ' stroke="' + INK + '" stroke-width="1.3"') +
        strokePath('M29 48 q-6 2 -4 8 M91 48 q6 2 4 8', INK, 2) + circ(31, 51, 1.6, INK) + circ(89, 51, 1.6, INK) +
        figure(60, 126, 80, '#b03a2e', { beard: '#e8e2d2', crown: true, armL: [-.34, .1], armR: [.34, -.06], inner: '#5b6b8c' }) +
        circ(87, 76, 8, GOLD2, ' stroke="' + GOLD + '" stroke-width="1.6"') + line(87, 62, 87, 68, GOLD, 2.4) + line(82, 65, 92, 65, GOLD, 2.4) +
        line(33, 82, 33, 64, GOLD, 3) + circ(33, 60, 4.5, 'none', ' stroke="' + GOLD + '" stroke-width="2.4"') + line(33, 64, 27, 72, GOLD, 2.4) + line(33, 64, 39, 72, GOLD, 2.4);
    },
    function () { /* 교황 */
      return pillar(24, 34, 88, '#cbb894') + pillar(96, 34, 88, '#cbb894') +
        figure(60, 122, 82, '#b03a2e', { beard: '#e8e2d2', armR: [.3, -.34], armL: [-.28, .16], inner: '#fdf6e3' }) +
        rect(50, 33, 20, 9, GOLD2, ' rx="3" stroke="' + GOLD + '" stroke-width="1.3"') +
        rect(53, 24, 14, 9, GOLD2, ' rx="3" stroke="' + GOLD + '" stroke-width="1.3"') +
        rect(56, 16, 8, 8, GOLD2, ' rx="3" stroke="' + GOLD + '" stroke-width="1.3"') + spark(60, 2, 0.1, GOLD) +
        line(84, 58, 84, 96, GOLD, 3) + line(78, 66, 90, 66, GOLD, 2.6) + line(79, 76, 89, 76, GOLD, 2.6) + line(80, 86, 88, 86, GOLD, 2.6) +
        circ(27, 134, 9.5, SKIN, ' stroke="' + INK + '" stroke-width="1.2"') + path('M15 150 Q27 140 39 150 Z', '#2f5fb3') +
        circ(93, 134, 9.5, SKIN, ' stroke="' + INK + '" stroke-width="1.2"') + path('M81 150 Q93 140 105 150 Z', '#4e9a51') +
        '<g transform="rotate(38 54 140)">' + keyShape(54, 140, 19, GOLD) + '</g>' +
        '<g transform="rotate(-38 66 140)">' + keyShape(66, 140, 19, '#9aa7ba') + '</g>';
    },
    function () { /* 연인 */
      return sunFace(60, 26, 14) + wings(60, 52, 40, '#f2e8fb') +
        figure(60, 92, 52, '#e8e2f2', { hair: '#d9a441', armL: [-.4, .3], armR: [.4, .3], inner: '#f7d9e2' }) +
        treeShape(16, 140, 66, '#4e9a51') + circ(10, 92, 3.4, '#d9536a') + circ(22, 84, 3.4, '#d9536a') + circ(16, 104, 3.4, '#d9536a') +
        treeShape(106, 140, 58, '#d98a3d') +
        figure(40, 142, 54, '#7db3e8', { hair: '#33254d', armR: [.36, -.1] }) +
        figure(80, 142, 54, '#f2b8c6', { hair: '#a34a3a', armL: [-.36, -.1] }) +
        heart(60, 116, 11, '#e86a8a') + flowers(146, ['#e86a8a', '#ffd968', '#fff']);
    },
    function () { /* 전차 */
      var canopy = rect(28, 30, 64, 10, '#3a2a6b', ' rx="5"');
      [38, 52, 66, 80].forEach(function (x) { canopy += star5(x, 35, 3.6, '#ffd968'); });
      return canopy + line(32, 40, 32, 84, GOLD, 3) + line(88, 40, 88, 84, GOLD, 3) +
        figure(60, 88, 56, '#5b6b8c', { crown: true, armL: [-.36, .18], armR: [.36, .18], inner: '#c7432b' }) +
        rect(30, 84, 60, 34, '#7a4a8c', ' rx="6" stroke="' + INK + '" stroke-width="1.4"') +
        circ(60, 101, 12, GOLD2, ' stroke="' + GOLD + '" stroke-width="1.6"') + star5(60, 101, 8, '#c7432b') +
        circ(38, 128, 11, 'none', ' stroke="' + INK + '" stroke-width="3"') + circ(82, 128, 11, 'none', ' stroke="' + INK + '" stroke-width="3"') +
        line(38, 117, 38, 139, INK, 2) + line(27, 128, 49, 128, INK, 2) + line(82, 117, 82, 139, INK, 2) + line(71, 128, 93, 128, INK, 2) +
        horseHead(20, 104, 30, '#f2ede2', -1) + horseHead(100, 104, 30, '#6b5a4a', 1);
    },
    function () { /* 힘 */
      return infinity(52, 18, 32) + spark(102, 30, 6, GOLD) + treeShape(108, 120, 52, '#4e9a51') +
        figure(44, 138, 84, '#fdf6e3', { hair: '#a34a3a', armR: [.42, .02], armL: [-.3, .2], inner: '#f7d9e2' }) +
        ell(84, 124, 26, 15, '#e8a558') + line(66, 134, 64, 146, '#e8a558', 7) + line(100, 134, 102, 146, '#e8a558', 7) +
        strokePath('M108 118 Q118 104 112 94', '#d98a3d', 4) + circ(112, 92, 4.5, '#d98a3d') +
        lionHead(66, 102, 17) + flowers(146, ['#e86a8a', '#ffd968', '#fff']);
    },
    function () { /* 은둔자 */
      return star5(22, 24, 5, GOLD) + star5(98, 18, 4, GOLD) + spark(84, 40, 5, GOLD) +
        poly('0,150 44,74 76,150', '#7d8fa8') + poly('44,74 58,96 44,104 32,92', '#eef3fa') +
        poly('52,150 92,96 120,150', '#66788f') +
        figure(52, 108, 62, '#5b6b7f', { hood: true, beard: '#e8e2d2', armR: [.4, -.3], armL: [-.3, .24], inner: '#8d99ae' }) +
        line(30, 78, 26, 112, '#7a5230', 3.4) +
        line(77, 62, 77, 70, INK, 2) + rect(68, 70, 18, 22, '#3a3350', ' rx="3"') +
        rect(71, 73, 12, 16, '#ffe9a8', ' rx="2"') + star5(77, 81, 5.5, '#ffb03a') + circ(77, 81, 11, 'rgba(255,217,104,.28)');
    },
    function () { /* 운명의 수레바퀴 */
      var s = circ(60, 78, 40, '#fdf6e3', ' stroke="' + GOLD + '" stroke-width="4"') +
        circ(60, 78, 30, 'none', ' stroke="' + GOLD + '" stroke-width="2"') +
        circ(60, 78, 11, GOLD2, ' stroke="' + GOLD + '" stroke-width="2"') + star5(60, 78, 7, '#c7432b');
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        s += line(60 + Math.cos(a) * 11, 78 + Math.sin(a) * 11, 60 + Math.cos(a) * 39, 78 + Math.sin(a) * 39, GOLD, 2.6);
      }
      [0, 90, 180, 270].forEach(function (deg, i) {
        var a = deg * Math.PI / 180;
        s += circ(60 + Math.cos(a) * 35, 78 + Math.sin(a) * 35, 6.5, '#fff', ' stroke="' + GOLD + '" stroke-width="1.4"');
      });
      s += spark(60, 43, 4, '#c7432b') + spark(95, 78, 4, '#2f5fb3') + spark(60, 113, 4, '#4e9a51') + spark(25, 78, 4, '#7d6bb8');
      s += ell(18, 24, 15, 8, '#fff') + ell(102, 24, 15, 8, '#fff') + ell(18, 132, 15, 8, '#fff') + ell(102, 132, 15, 8, '#fff');
      s += suitIcon(1, 18, 24, 15) + suitIcon(2, 102, 24, 16) + suitIcon(0, 18, 132, 15) + suitIcon(3, 102, 132, 14);
      s += dogShape(60, 34, 20, '#5b6b8c') + crown(60, 12, 16);
      return s;
    },
    function () { /* 정의 */
      return pillar(22, 30, 98, '#cbb894') + pillar(98, 30, 98, '#cbb894') +
        rect(30, 34, 60, 92, '#a34a6b', ' opacity=".55"') +
        figure(60, 128, 84, '#b03a2e', { crown: true, hair: '#33254d', armL: [-.42, -.12], armR: [.42, -.3], inner: '#4e7a51' }) +
        line(84, 62, 84, 26, '#dfe7f2', 4.4) + poly('79.5,28 88.5,28 84,13', '#dfe7f2', ' stroke="#54657c" stroke-width="1.2"') + rect(75, 62, 18, 4.5, GOLD2) + circ(84, 71, 3.6, GOLD) +
        line(36, 66, 36, 82, GOLD, 2.6) + line(20, 82, 52, 82, GOLD, 2.6) +
        line(20, 82, 14, 96, GOLD, 1.6) + line(20, 82, 26, 96, GOLD, 1.6) + path('M11 96 Q20 105 29 96 Z', GOLD2, ' stroke="' + GOLD + '" stroke-width="1.3"') +
        line(52, 82, 46, 96, GOLD, 1.6) + line(52, 82, 58, 96, GOLD, 1.6) + path('M43 96 Q52 105 61 96 Z', GOLD2, ' stroke="' + GOLD + '" stroke-width="1.3"') +
        circ(36, 79, 3.4, GOLD);
    },
    function () { /* 매달린 사람 */
      return line(14, 30, 106, 30, '#7a5230', 7) + line(24, 30, 24, 140, '#7a5230', 6) +
        circ(14, 30, 6, '#4e9a51') + circ(106, 30, 6, '#4e9a51') + circ(60, 24, 5, '#5da469') + circ(84, 26, 4.5, '#4e9a51') +
        line(62, 30, 62, 58, INK, 2.6) +
        line(62, 58, 62, 84, '#2f5fb3', 9) + line(62, 64, 44, 78, '#2f5fb3', 8) + line(44, 78, 46, 94, SKIN, 6) +
        path('M46 84 L78 84 L72 116 L52 116 Z', '#c7432b', ' stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"') +
        line(52, 96, 34, 112, '#c7432b', 8) + line(72, 96, 90, 112, '#c7432b', 8) +
        circ(34, 114, 4.5, SKIN) + circ(90, 114, 4.5, SKIN) +
        circ(62, 128, 15, 'rgba(255,217,104,.35)') + circ(62, 128, 11, SKIN, ' stroke="' + INK + '" stroke-width="1.3"') +
        path('M51 124 Q62 114 73 124 L73 118 Q62 110 51 118 Z', '#d9a441') +
        circ(58, 129, 1.5, INK) + circ(66, 129, 1.5, INK) +
        strokePath('M58 135 Q62 132 66 135', INK, 1.4);
    },
    function () { /* 죽음 */
      return sunFace(60, 108, 13) + towerShape(18, 128, 22, 52, '#8d99ae') + towerShape(102, 128, 22, 52, '#8d99ae') +
        butterfly(94, 34, 13, '#7db3e8') + spark(24, 26, 6, GOLD) +
        figure(48, 140, 88, '#2b2438', { hood: true, skin: '#f2ede2', armR: [.44, -.36], armL: [-.3, .2], inner: '#453a5e', belt: false }) +
        circ(48, 60, 3, INK) + circ(43, 61, 2.2, INK) + circ(53, 61, 2.2, INK) +
        line(72, 76, 88, 34, '#7a5230', 3.6) +
        path('M88 34 Q104 38 106 54 Q96 44 86 44 Z', '#dfe7f2', ' stroke="' + INK + '" stroke-width="1.3"') +
        horseHead(88, 118, 34, '#f2ede2', -1) +
        crown(24, 142, 18) + flowers(146, ['#fff', '#e8e2f2', '#ffd968']);
    },
    function () { /* 절제 */
      return sunFace(96, 26, 12) + poly('0,128 34,92 58,128', '#9ccb9a') +
        wings(60, 56, 42, '#f2e8fb') +
        figure(60, 126, 84, '#e8e2f2', { hair: '#d9a441', halo: true, armL: [-.4, -.02], armR: [.4, -.34], inner: '#bcd6f7' }) +
        suitIcon(1, 84, 62, 24) + suitIcon(1, 34, 84, 24) +
        strokePath('M78 74 Q58 92 42 88', '#7db3e8', 3.4) + strokePath('M80 80 Q60 100 44 94', '#a8cdf0', 2.4) +
        triangleMark(60, 84) + waves(138, '#2f5fb3') + flowers(146, ['#b48ae0', '#fff', '#e86a8a']);
      function triangleMark(cx, cy) {
        return poly(f1(cx) + ',' + f1(cy - 8) + ' ' + f1(cx + 8) + ',' + f1(cy + 6) + ' ' + f1(cx - 8) + ',' + f1(cy + 6),
          'none', ' stroke="' + GOLD + '" stroke-width="2" stroke-linejoin="round"');
      }
    },
    function () { /* 악마 */
      var s = rect(38, 116, 44, 26, '#3a3350', ' stroke="' + INK + '" stroke-width="1.4"') +
        circ(60, 129, 7, 'none', ' stroke="' + GOLD2 + '" stroke-width="2"');
      s += path('M52 62 Q20 40 12 16 Q34 26 44 44 Q30 44 24 54 Q40 56 52 70 Z', '#4a3566', ' stroke="' + INK + '" stroke-width="1.3"');
      s += path('M68 62 Q100 40 108 16 Q86 26 76 44 Q90 44 96 54 Q80 56 68 70 Z', '#4a3566', ' stroke="' + INK + '" stroke-width="1.3"');
      s += figure(60, 118, 76, '#6b3a5e', { skin: '#c98a7d', armR: [.42, .3], armL: [-.42, -.28], inner: '#4a2545', belt: false });
      s += path('M51 46 Q40 26 30 22 Q43 34 45 48 Z', '#e8e2d2', ' stroke="#8a7a5a" stroke-width="1.2"') + path('M69 46 Q80 26 90 22 Q77 34 75 48 Z', '#e8e2d2', ' stroke="#8a7a5a" stroke-width="1.2"');
      s += star5(60, 30, 6, 'none', ' stroke="' + GOLD2 + '" stroke-width="1.8" transform="rotate(180 60 30)"');
      s += line(34, 66, 26, 92, '#7a5230', 3.4) + path('M26 92 Q18 104 26 112 Q34 104 26 92 Z', '#ff8a3d') + path('M26 100 Q22 107 26 111 Q30 107 26 100 Z', '#ffd968');
      s += figure(24, 144, 40, '#8d99ae', { hair: '#33254d' }) + figure(96, 144, 40, '#a87a8c', { hair: '#33254d' });
      s += path('M18 108 Q14 98 20 94 Q26 98 22 108 Z', '#e8e2d2') + path('M102 108 Q106 98 100 94 Q94 98 98 108 Z', '#e8e2d2');
      s += strokePath('M44 122 Q34 130 28 124 M76 122 Q86 130 92 124', GOLD, 2.2, ' stroke-dasharray="3 3"');
      return s;
    },
    function () { /* 탑 */
      return poly('34,150 48,104 76,104 90,150', '#6b7a8c') +
        towerShape(62, 112, 38, 78, '#a8b4c4') +
        '<g transform="rotate(-24 30 44)">' + crown(30, 44, 22) + '</g>' +
        bolt(88, 34, 44, '#ffd968') + spark(96, 62, 6, '#ffb03a') +
        path('M52 62 Q46 74 54 82 Q60 72 52 62 Z', '#ff8a3d') + path('M72 76 Q66 88 74 96 Q80 86 72 76 Z', '#ff8a3d') +
        path('M62 44 Q56 56 64 64 Q70 54 62 44 Z', '#ffb03a') +
        circ(24, 96, 7, SKIN) + line(24, 103, 17, 118, '#c7432b', 9) + line(20, 108, 8, 100, '#c7432b', 5) + line(20, 114, 12, 126, '#2f5fb3', 5) +
        circ(100, 104, 7, SKIN) + line(100, 111, 107, 126, '#4e7a51', 9) + line(104, 116, 114, 108, '#4e7a51', 5) + line(104, 122, 112, 132, '#5b4632', 5) +
        circ(16, 140, 3, '#8d99ae') + circ(104, 142, 3.6, '#8d99ae') + circ(92, 148, 2.6, '#8d99ae');
    },
    function () { /* 별 */
      var s = star5(60, 34, 20, '#ffd968', ' stroke="' + GOLD + '" stroke-width="2" stroke-linejoin="round"') + circ(60, 34, 5, '#fff3c4');
      [[20, 24], [100, 24], [14, 52], [106, 52], [34, 66], [88, 66], [60, 70]].forEach(function (p) { s += star5(p[0], p[1], 6, '#ffe9a8', ' stroke="' + GOLD + '" stroke-width="1.2"'); });
      s += treeShape(104, 122, 48, '#3f7d4e') + circ(98, 84, 4.5, '#33254d') + poly('102,82 108,84 102,87', '#ffb03a');
      s += figure(48, 128, 58, '#f7d9e2', { hair: '#d9a441', armL: [-.42, .26], armR: [.42, .1], inner: '#fff', belt: false });
      s += suitIcon(1, 24, 108, 20) + suitIcon(1, 76, 104, 20);
      s += strokePath('M22 118 Q16 130 20 140 M78 114 Q84 126 82 138', '#7db3e8', 2.6);
      s += ell(60, 142, 46, 8, '#a8cdf0') + waves(140, '#2f5fb3') + flowers(146, ['#e86a8a', '#fff', '#ffd968']);
      return s;
    },
    function () { /* 달 */
      var s = circ(60, 36, 24, '#f7e8b8', ' stroke="' + GOLD + '" stroke-width="2"') + crescent(68, 36, 19, '#e8cf8a');
      s += circ(48, 30, 2.2, INK) + strokePath('M42 42 Q48 46 54 42', INK, 1.8) + circ(42, 38, 3.4, '#f2c49b');
      [[30, 66], [48, 76], [72, 76], [90, 66], [60, 88]].forEach(function (p) {
        s += path('M' + p[0] + ' ' + (p[1] - 6) + ' Q' + (p[0] + 4) + ' ' + (p[1] + 2) + ' ' + p[0] + ' ' + (p[1] + 5) +
          ' Q' + (p[0] - 4) + ' ' + (p[1] + 2) + ' ' + p[0] + ' ' + (p[1] - 6) + ' Z', GOLD2);
      });
      s += towerShape(16, 124, 20, 46, '#8d99ae') + towerShape(104, 124, 20, 46, '#8d99ae');
      s += poly('48,150 58,116 64,116 76,150', '#e8ddba');
      s += dogShape(38, 132, 24, '#d9a441') + dogShape(84, 132, 24, '#5b6b7f');
      s += ell(60, 144, 20, 6, '#a8cdf0');
      s += ell(60, 140, 8, 5, '#c7435a') + circ(52, 136, 3.4, '#c7435a') + circ(68, 136, 3.4, '#c7435a') +
        strokePath('M52 142 Q44 146 40 142 M68 142 Q76 146 80 142', '#c7435a', 2.4) +
        circ(57, 138, 1.3, INK) + circ(63, 138, 1.3, INK);
      s += star5(16, 20, 4.5, GOLD) + star5(104, 20, 4.5, GOLD);
      return s;
    },
    function () { /* 태양 */
      var s = sunFace(60, 40, 24);
      s += rect(8, 104, 104, 8, '#cbb894') + line(20, 104, 20, 126, '#cbb894', 5) + line(100, 104, 100, 126, '#cbb894', 5);
      [16, 34, 86, 104].forEach(function (x) {
        s += line(x, 146, x, 122, '#3f7d4e', 2.6);
        for (var i = 0; i < 8; i++) {
          var a = i * Math.PI / 4;
          s += ell(x + Math.cos(a) * 7, 116 + Math.sin(a) * 7, 4.4, 2.6, '#ffb03a', ' transform="rotate(' + (i * 45) + ' ' + f1(x + Math.cos(a) * 7) + ' ' + f1(116 + Math.sin(a) * 7) + ')"');
        }
        s += circ(x, 116, 5.5, '#7a5230');
      });
      s += figure(60, 144, 58, '#fdf6e3', { hair: '#d9a441', armL: [-.48, -.3], armR: [.48, -.3], inner: '#ffe9a8', belt: false });
      s += strokePath('M44 108 Q60 122 76 108 L72 124 Q60 132 48 124 Z', '#e86a8a');
      return s;
    },
    function () { /* 심판 */
      var s = wings(60, 44, 44, '#f2e8fb') + sunRays(60, 30, 10, GOLD2);
      s += figure(60, 84, 58, '#e8e2f2', { hair: '#d9a441', halo: true, armR: [.4, -.2], armL: [-.36, .1], inner: '#bcd6f7' });
      s += poly('78,52 104,40 104,56 80,60', GOLD2, ' stroke="' + GOLD + '" stroke-width="1.4" stroke-linejoin="round"') +
        ell(104, 48, 4, 8, GOLD2, ' stroke="' + GOLD + '" stroke-width="1.4"');
      s += line(88, 58, 88, 84, INK, 2.4) + rect(88, 58, 20, 15, '#fdf6e3', ' stroke="' + INK + '" stroke-width="1.2"') +
        line(98, 60, 98, 71, '#c7432b', 3.4) + line(93, 64, 103, 64, '#c7432b', 3.4);
      s += poly('0,150 26,112 46,150', '#9ccb9a') + poly('74,150 96,112 120,150', '#8ab98a');
      [[30, 146], [60, 150], [90, 146]].forEach(function (p, i) {
        s += rect(p[0] - 13, p[1] - 12, 26, 12, '#8d99ae', ' stroke="' + INK + '" stroke-width="1.2"');
        s += figure(p[0], p[1] - 8, 36, ['#7db3e8', '#f2b8c6', '#a8d8b9'][i], { hair: '#33254d', armL: [-.46, -.36], armR: [.46, -.36], belt: false });
      });
      return s;
    },
    function () { /* 세계 */
      var s = ell(18, 22, 14, 8, '#fff') + ell(102, 22, 14, 8, '#fff') + ell(18, 132, 14, 8, '#fff') + ell(102, 132, 14, 8, '#fff');
      s += suitIcon(1, 18, 22, 14) + suitIcon(2, 102, 22, 15) + suitIcon(0, 18, 132, 14) + suitIcon(3, 102, 132, 13);
      s += ell(60, 76, 34, 56, 'none', ' stroke="#4e9a51" stroke-width="7" stroke-dasharray="9 6"');
      s += ell(60, 76, 34, 56, 'none', ' stroke="#3f7d4e" stroke-width="2.4"');
      s += circ(60, 20, 5, '#e86a8a') + circ(60, 132, 5, '#e86a8a');
      s += figure(60, 118, 76, '#7d6bb8', { hair: '#33254d', armL: [-.44, -.3], armR: [.44, -.3], inner: '#f7d9e2', belt: false });
      s += strokePath('M38 52 Q24 76 36 104 M82 52 Q96 76 84 104', '#e86a8a', 4.4);
      s += suitIcon(0, 88, 40, 24) + suitIcon(0, 32, 40, 24);
      return s;
    }
  ];

  function sceneWrap(card, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" role="img" aria-label="' + esc(card.name) + ' 카드 그림">' +
      rect(0, 0, 120, 150, SKY[card.el]) +
      circ(102, 18, 26, 'rgba(255,255,255,.35)') + circ(14, 34, 18, 'rgba(255,255,255,.25)') +
      path('M0 118 Q30 100 58 114 Q88 128 120 110 L120 150 L0 150 Z', HILL[card.el]) +
      path('M0 134 Q36 122 70 132 Q98 140 120 132 L120 150 L0 150 Z', GND[card.el]) +
      inner +
      rect(2.5, 2.5, 115, 145, 'none', ' stroke="' + GOLD + '" stroke-width="2"') +
      rect(6, 6, 108, 138, 'none', ' stroke="rgba(201,151,47,.45)" stroke-width="1"') +
      '</svg>';
  }

  var PIP_POS = {
    1: [[60, 74]], 2: [[60, 42], [60, 106]], 3: [[60, 36], [60, 74], [60, 112]],
    4: [[38, 44], [82, 44], [38, 104], [82, 104]],
    5: [[38, 42], [82, 42], [60, 74], [38, 106], [82, 106]],
    6: [[38, 38], [82, 38], [38, 74], [82, 74], [38, 110], [82, 110]],
    7: [[38, 36], [82, 36], [60, 55], [38, 78], [82, 78], [38, 112], [82, 112]],
    8: [[38, 32], [82, 32], [38, 60], [82, 60], [38, 88], [82, 88], [38, 116], [82, 116]],
    9: [[36, 30], [84, 30], [36, 56], [84, 56], [60, 74], [36, 92], [84, 92], [36, 118], [84, 118]],
    10: [[36, 28], [84, 28], [60, 42], [36, 58], [84, 58], [36, 90], [84, 90], [60, 106], [36, 120], [84, 120]]
  };
  function minorArt(card) {
    var si = Math.floor((card.id - 22) / 14), rank = card.num, col = SUIT_COL[si];
    var s = '';
    /* 배경 장식: 덩굴 점 무늬 */
    [[16, 22], [104, 22], [16, 128], [104, 128], [60, 16]].forEach(function (p) { s += spark(p[0], p[1], 4.5, 'rgba(201,151,47,.55)'); });
    if (rank < 10) {
      var n = rank + 1, pos = PIP_POS[n];
      var size = n === 1 ? 78 : n <= 3 ? 40 : n <= 7 ? 34 : 30;
      if (n === 1) {
        s += circ(60, 74, 40, 'rgba(255,243,196,.75)') + circ(60, 74, 40, 'none', ' stroke="' + GOLD2 + '" stroke-width="2.4" stroke-dasharray="5 5"');
        s += sunRays(60, 74, 34, 'rgba(201,151,47,.6)');
        s += ell(60, 128, 30, 7, 'rgba(255,255,255,.5)');
      } else {
        s += strokePath('M24 140 Q14 74 26 14 M96 140 Q106 74 94 14', 'rgba(78,154,81,.5)', 2.4);
        [[20, 44], [100, 44], [18, 104], [102, 104]].forEach(function (p) {
          s += ell(p[0], p[1], 4, 7, 'rgba(78,154,81,.55)', ' transform="rotate(' + (p[0] < 60 ? -30 : 30) + ' ' + p[0] + ' ' + p[1] + ')"');
        });
      }
      pos.forEach(function (p) { s += suitIcon(si, p[0], p[1], size); });
      return s;
    }
    /* 궁정 카드: 시종·기사·여왕·왕 */
    var robe = [col, '#5b6b8c', col, '#7a2e3a'][rank - 10];
    if (rank === 11) { /* 기사: 말과 함께 */
      s += horseHead(88, 112, 44, '#8a5a33', 1) + path('M58 150 L64 116 L104 116 L112 150 Z', '#7a4a26');
      s += figure(46, 140, 92, robe, { armR: [.44, -.3], armL: [-.3, .16], inner: '#dfe7f2' });
      s += path('M38 52 Q46 34 54 52 L50 46 Q46 42 42 46 Z', '#c3cbd6', ' stroke="' + INK + '" stroke-width="1.2"');
      s += strokePath('M46 38 Q60 26 72 34 Q58 36 50 46', '#c7432b', 5);
      s += suitIcon(si, 78, 62, 40);
      s += path('M22 96 L22 74 Q22 66 31 66 Q40 66 40 74 L40 96 Q31 104 22 96 Z', '#fdf6e3', ' stroke="' + GOLD + '" stroke-width="1.6"');
      s += suitIcon(si, 31, 82, 20);
      return s;
    }
    if (rank >= 12) { /* 여왕·왕: 옥좌 */
      s += rect(32, 34, 56, 92, rank === 12 ? '#a34a6b' : '#5b4a7a', ' rx="10" stroke="' + INK + '" stroke-width="1.4"');
      s += circ(60, 32, 15, rank === 12 ? '#c05a7d' : '#6f5a94', ' stroke="' + GOLD + '" stroke-width="2"');
      s += star5(60, 32, 8, GOLD2);
      s += circ(34, 44, 5, GOLD2) + circ(86, 44, 5, GOLD2);
    }
    var opts = { armR: [.4, -.16], armL: [-.32, .18], inner: 'rgba(255,255,255,.75)' };
    if (rank === 10) { opts.hair = '#33254d'; }
    if (rank === 12) { opts.hair = '#d9a441'; opts.crown = true; }
    if (rank === 13) { opts.beard = '#e8e2d2'; opts.crown = true; }
    s += figure(56, 140, 92, robe, opts);
    if (rank === 10) { /* 시종 모자 + 깃털 */
      s += path('M46 52 Q56 38 66 52 L62 46 Q56 42 50 46 Z', col, ' stroke="' + INK + '" stroke-width="1.2"');
      s += strokePath('M62 44 Q74 32 84 36 Q72 42 66 50', '#e86a8a', 4.4);
    }
    s += suitIcon(si, 88, 66, 42);
    s += spark(88, 38, 5, GOLD);
    if (rank === 13) s += circ(24, 96, 9, GOLD2, ' stroke="' + GOLD + '" stroke-width="1.6"') + line(24, 82, 24, 87, GOLD, 2.4) + line(19, 84.5, 29, 84.5, GOLD, 2.4);
    if (rank === 12) s += flowers(146, ['#e86a8a', '#fff', '#ffd968']);
    return s;
  }

  function cardArt(card) {
    return sceneWrap(card, card.major ? MAJOR_ART[card.num]() : minorArt(card));
  }
  var ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  function cardNumeral(card) {
    if (card.major) return ROMAN[card.num];
    return ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', '시종', '기사', '여왕', '왕'][card.num];
  }
  function cardBackArt() {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><pattern id="tbackPat" width="24" height="24" patternUnits="userSpaceOnUse">' +
      rect(0, 0, 24, 24, '#241a52') +
      spark(6, 6, 3.2, 'rgba(232,194,104,.75)') + spark(18, 18, 2.4, 'rgba(196,182,255,.8)') +
      circ(18, 5, 1.1, 'rgba(255,255,255,.7)') + circ(5, 18, 1.1, 'rgba(255,255,255,.55)') +
      '</pattern></defs>' +
      rect(0, 0, 120, 170, 'url(#tbackPat)') +
      rect(5, 5, 110, 160, 'none', ' stroke="' + GOLD2 + '" stroke-width="2.4"') +
      rect(10, 10, 100, 150, 'none', ' stroke="rgba(232,194,104,.55)" stroke-width="1.2"');
    [[16, 16], [104, 16], [16, 154], [104, 154]].forEach(function (p) { s += spark(p[0], p[1], 5.5, GOLD2); });
    s += circ(60, 78, 37, 'rgba(20,13,51,.72)', ' stroke="' + GOLD2 + '" stroke-width="2.2"');
    s += circ(60, 78, 31, 'none', ' stroke="rgba(232,194,104,.6)" stroke-width="1.2" stroke-dasharray="3 4"');
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      s += circ(60 + Math.cos(a) * 34, 78 + Math.sin(a) * 34, 1.7, GOLD2);
    }
    s += crescent(54, 78, 19, GOLD2) + star5(72, 66, 8, '#ffd968', ' stroke="' + GOLD + '" stroke-width="1.2" stroke-linejoin="round"') +
      spark(74, 92, 5, '#c4b6ff') + spark(42, 58, 4, '#c4b6ff');
    s += crescent(60, 128, 7, 'rgba(232,194,104,.85)') + spark(60, 30, 6, GOLD2);
    s += '</svg>';
    return s;
  }


  /* 오늘의 타로 연속일수 (이 기기에만 저장) */
  function kstDateStr(offsetDays) {
    var d = new Date(Date.now() + 9 * 3600000 + (offsetDays || 0) * 86400000);
    return d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate();
  }
  function readStreak() {
    try {
      var v = JSON.parse(localStorage.getItem('tarotStreak') || 'null');
      if (v && v.last && v.count) return v;
    } catch (e) { /* 무시 */ }
    return { last: '', count: 0 };
  }
  function streakLabel() {
    var st = readStreak();
    if (!st.count) return '';
    if (st.last === kstDateStr(0)) return st.count <= 1 ? '🔥 오늘 타로를 시작했어요. 내일도 보면 2일 연속이에요' : '🔥 ' + st.count + '일 연속으로 보고 있어요';
    if (st.last === kstDateStr(-1)) return st.count <= 1 ? '🔥 어제 타로를 시작했어요! 오늘도 보면 2일 연속이에요' : '🔥 어제까지 ' + st.count + '일 연속! 오늘도 보면 이어져요';
    return '';
  }
  function syncStreak() {
    var label = streakLabel();
    var box = $('tarotStreak');
    if (box) { box.textContent = label; box.hidden = !label; }
    var top = $('tarotStreakTop');
    if (top) { var st = readStreak(); top.textContent = st.count && (st.last === kstDateStr(0) || st.last === kstDateStr(-1)) ? (st.count <= 1 ? '· 🔥 오늘 시작' : '· 🔥 ' + st.count + '일 연속') : ''; }
  }
  function recordStreak() {
    var st = readStreak(), today = kstDateStr(0);
    if (st.last === today) { syncStreak(); return; }
    st = { last: today, count: st.last === kstDateStr(-1) ? st.count + 1 : 1 };
    try { localStorage.setItem('tarotStreak', JSON.stringify(st)); } catch (e) { /* 무시 */ }
    syncStreak();
  }
  function todayPickKey() { return 'tarotTodayPick-' + kstDateStr(0); }
  /* 오늘 이미 뽑은 기록이 있으면(다시 보기 가능) true */
  function hasTodayPick() {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(todayPickKey()) || 'null'); } catch (e) { saved = null; }
    return Array.isArray(saved) && saved.length === MENUS.today.count &&
      saved.every(function (i) { return Number.isInteger(i) && i >= 0 && i < 9; });
  }
  /* 메뉴 장수에 맞춰 섹션 제목 변경 (YES/NO는 한 장) */
  function syncHeading() {
    var sec = $('tarot');
    var h2 = sec ? sec.querySelector('h2') : null;
    if (h2) h2.textContent = MENUS[menu].count === 1 ? '카드 한 장으로 보는 내 운세' : '카드 세 장으로 보는 내 운세';
  }
  function syncDrawButton() {
    var btn = $('tarotDrawBtn');
    if (!btn) return;
    btn.textContent = (menu === 'today' && hasTodayPick())
      ? MENUS.today.icon + ' 오늘 뽑은 카드 다시 보기'
      : MENUS[menu].icon + ' ' + MENUS[menu].title + ' 카드 뽑기';
  }
  /* 질문 공유 포함 여부: 기본은 포함 안 함. 안내 문구도 실제 동작과 맞게 바꿔요 */
  function setupQuestionShareOption() {
    var input = $('tarotQuestion');
    if (!input || $('tarotShareQuestion')) return;
    var field = input.parentElement;
    var hint = field ? field.querySelector('.hint') : null;
    if (hint) hint.textContent = '질문은 서버에 저장·전송되지 않아요. 공유 이미지·공유 문구에 질문을 넣을지는 아래에서 고를 수 있어요.';
    var label = document.createElement('label');
    label.className = 'check tarot-share-question';
    label.innerHTML = '<input type="checkbox" id="tarotShareQuestion"> 공유할 때 질문도 함께 보내기 (기본은 포함 안 함)';
    if (hint && hint.parentNode) hint.parentNode.insertBefore(label, hint.nextSibling);
    else if (field) field.appendChild(label);
  }
  function includeQuestionInShare() {
    var c = $('tarotShareQuestion');
    return !!(c && c.checked && question);
  }
  function renderCards() {
    var M = MENUS[menu];
    $('tarotCards').innerHTML = drawn.map(function (d, i) {
      var corner = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true">' +
        (d.card.major ? spark(10, 10, 7.5, GOLD)
          : suitIcon(Math.floor((d.card.id - 22) / 14), 10, 10, 17)) + '</svg>';
      return '<div class="tcard-wrap">' +
        '<button type="button" class="tcard' + (flipped[i] ? ' flipped' : '') + '" data-i="' + i + '" aria-label="' + M.pos[i] + ' 카드 ' + (flipped[i] ? d.card.name + ' ' + dirLabel(d) : '뒤집기') + '">' +
        '<span class="tcard-inner">' +
        '<span class="tface tback">' + cardBackArt() + '<small class="tback-hint">곧 뒤집혀요</small></span>' +
        '<span class="tface tfront te-' + d.card.el + '">' +
        '<span class="ttop"><span class="tcorner">' + corner + '</span>' +
        '<b class="tnum">' + cardNumeral(d.card) + '</b>' +
        '<span class="tcorner">' + corner + '</span></span>' +
        '<span class="tart' + (d.reversed ? ' trev' : '') + '">' + cardArt(d.card) + '</span>' +
        '<span class="tplate"><b class="tname">' + esc(d.card.name) + '</b>' +
        '<small class="tkw">' + esc(d.card.kw) + '</small></span>' +
        '<span class="tdir tdir-badge' + (d.reversed ? ' rev' : '') + '">' + dirLabel(d) + '</span>' +
        '</span></span></button>' +
        '<div class="tpos">' + M.pos[i] + '</div></div>';
    }).join('');
    $('tarotCards').className = 'tarot-cards n' + drawn.length;
  }

  function summaryText() {
    var M = MENUS[menu];
    var safe = safetyLine(question);
    if (safe) return safe.text;
    if (/언제/.test(question || '')) return '정확한 시기는 카드로 알 수 없어요. 대신 지금 흐름을 보여 드릴게요.';
    if (isMismatch(question)) return questionLine(question, overallSign());
    if (menu === 'yesno') return yesAnswer(drawn[0]).label + ' — ' + yesAnswer(drawn[0]).text;
    var scores = drawn.map(polarity);
    /* 현재·미래(오늘은 낮·저녁)에 무게를 둔 총점 하나로 결론을 정해요 */
    var total = scores[0] + scores[1] * 2 + scores[2] * 2;
    var verdict;
    if (menu === 'love') {
      verdict = total >= 5 ? '지금 다가가기 좋은 흐름이에요. 솔직하게 표현해 보세요.'
        : total >= 1 ? '조심스럽게 다가가세요. 가벼운 연락부터 시작하세요.'
        : total >= -3 ? '지금은 기다리며 상대 마음을 확인하세요.'
        : '지금은 거리를 두세요. 재촉하면 더 멀어지기 쉬워요.';
    } else if (menu === 'money') {
      verdict = total >= 5 ? '돈 흐름이 좋아요. 계획해 둔 지출은 예정대로 하세요.'
        : total >= 1 ? '계획한 지출은 괜찮아요. 충동구매만 조심하세요.'
        : total >= -3 ? '큰 지출은 미루세요. 새는 곳부터 막으세요.'
        : '지금은 지갑을 닫으세요. 투자와 큰돈 결정은 미루세요.';
    } else {
      verdict = total >= 5 ? '오늘은 흐름이 좋은 날이에요. 하고 싶던 일 하나를 시작하세요.'
        : total >= 1 ? '오늘은 무난한 날이에요. 하던 대로 움직이세요.'
        : total >= -3 ? '오늘은 조심하며 가는 날이에요. 무리한 약속은 줄이세요.'
        : '오늘은 쉬어 가는 날이에요. 큰 결정은 내일로 미루세요.';
    }
    /* 지난 자리(과거·아침)의 카드는 결론을 뒤집지 않으니, 현재·미래의 반대 신호 하나만 덧붙여요 */
    var best = -1, worst = -1;
    [1, 2].forEach(function (i) {
      if (scores[i] > 0 && (best < 0 || scores[i] > scores[best])) best = i;
      if (scores[i] < 0 && (worst < 0 || scores[i] < scores[worst])) worst = i;
    });
    if (total >= 1 && worst >= 0) {
      verdict += ' 다만 ' + M.pos[worst] + '의 ' + drawn[worst].card.name + ' 카드(' + dirLabel(drawn[worst]) + ')가 걸리니, 그 부분만 천천히 확인하세요.';
    } else if (total < 1 && best >= 0) {
      verdict += ' 그래도 ' + M.pos[best] + '의 ' + drawn[best].card.name + ' 카드(' + dirLabel(drawn[best]) + ')는 좋은 신호예요.';
    }
    return verdict;
  }

  /* 전체 흐름 부호: 결론(summaryText)의 구간과 같은 기준으로 정해요 */
  function overallSign() {
    if (menu === 'yesno') { var s = polarity(drawn[0]); return s > 0 ? 1 : s < 0 ? -1 : 0; }
    var scores = drawn.map(polarity);
    var total = scores[0] + scores[1] * 2 + scores[2] * 2;
    return total >= 1 ? 1 : total <= -4 ? -1 : 0;
  }
  /* 풀이 맨 위 작은 카드 그림: 스크롤 뒤에도 뽑은 카드를 바로 확인할 수 있어요 */
  function resultCardsHtml() {
    var M = MENUS[menu];
    return '<div class="t-result-cards" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:16px 0 4px">' +
      drawn.map(function (d, i) {
        return '<figure class="t-result-card" style="margin:0;width:72px;text-align:center">' +
          '<img src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cardArt(d.card)) + '"' +
          ' alt="' + esc(M.pos[i] + ' ' + d.card.name + ' ' + dirLabel(d)) + '"' +
          ' style="display:block;width:72px;height:auto;border-radius:8px' + (d.reversed ? ';transform:rotate(180deg)' : '') + '">' +
          '<figcaption class="t-result-card-name" style="display:block;margin-top:4px;font-size:12px;line-height:1.35">' +
          esc(M.pos[i]) + ' · ' + esc(d.card.name) + '<br>' + dirLabel(d) + '</figcaption></figure>';
      }).join('') + '</div>';
  }
  /* 행운템 아래 이어보기: 연애 타로 / 내 2027년 운세(사주 폼) */
  function renderNextActions() {
    var old = $('tarotNext');
    if (old) old.remove();
    var shop = $('tarotShop');
    if (!shop || !shop.parentNode) return;
    var box = document.createElement('div');
    box.id = 'tarotNext';
    box.className = 'tarot-next';
    box.style.cssText = 'display:grid;gap:10px;margin-top:18px';
    var nextMenu = menu === 'love' ? 'yesno' : 'love';
    box.innerHTML =
      '<button class="btn ghost full tarot-next-btn" type="button" id="tarotNextLove">' +
      (menu === 'love' ? '🔮 YES/NO로 한 번 더 묻기' : '💗 연애 타로도 보기') + '</button>' +
      '<a class="btn ghost full tarot-next-btn" href="#form">🌅 내 2027년 운세 보기</a>';
    shop.parentNode.insertBefore(box, shop.nextSibling);
    $('tarotNextLove').addEventListener('click', function () {
      selectMenu(nextMenu);
      $('tarot').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  function hideNextActions() {
    var box = $('tarotNext');
    if (box) box.hidden = true;
  }

  function renderResult() {
    if (menu === 'today') recordStreak();
    var M = MENUS[menu];
    var html = resultCardsHtml();
    if (question) {
      html += '<p class="t-question">“' + esc(question) + '”</p>';
      if (!safetyLine(question) && !isMismatch(question))
        html += '<p class="t-question-note">' + esc(questionLine(question, overallSign())) + '</p>';
    }
    var safe = safetyLine(question);
    if (safe) {
      html += '<div class="t-safe-note"><p>' + esc(safe.text) + '</p></div>';
    } else if (/언제/.test(question || '')) {
      html += '<div class="t-summary t-conclusion"><h3>결론부터</h3><p>정확한 시기는 카드로 알 수 없어요. 대신 지금 흐름을 보여 드릴게요.</p></div>';
    } else if (menu === 'yesno') {
      var a = yesAnswer(drawn[0]);
      html += '<div class="t-yes">' + a.label + '</div><p class="t-yes-text">' + a.text + '</p>';
    } else {
      html += '<div class="t-summary t-conclusion"><h3>결론부터</h3><p>' + esc(summaryText()) + '</p></div>';
    }
    var seen = {};
    html += drawn.map(function (d, i) {
      var advice;
      if (menu === 'today') {
        var bucket = polarity(d) > 0 ? TODAY_ADVICE.pos : polarity(d) < 0 ? TODAY_ADVICE.neg : TODAY_ADVICE.neu;
        var list = bucket[i];
        advice = list[d.card.id % list.length];
      } else {
        /* 연애 결론이 '기다리세요·거리를 두세요'면 좋은 카드에도 다가가라는 조언을 붙이지 않아요 */
        var hold = menu === 'love' && polarity(d) > 0 && overallSign() <= 0;
        advice = hold ? M.adviceNeu[i] : polarity(d) > 0 ? M.advice[i] : polarity(d) < 0 ? M.adviceNeg[i] : (M.adviceNeu || M.advice)[i];
      }
      /* T-2 건강·임신·투자·법 질문에는 카드로 결정하라고 권하지 않아요 */
      if (safe) advice = '카드 뜻은 마음을 정리하는 참고로만 봐 주세요.';
      return '<div class="t-read"><h3>' + M.pos[i] + ' · ' + esc(d.card.name) + ' <span class="tdir' + (d.reversed ? ' rev' : '') + '">' + dirLabel(d) + '</span></h3>' +
        '<p class="t-kw">' + esc(d.card.kw) + '</p><p>' + esc(meaningFor(d, i, seen)) + ' ' + advice + '</p></div>';
    }).join('');
    $('tarotResult').innerHTML = html;
    $('tarotResult').hidden = false;
    var crisis = !!(safe && safe.crisis);
    $('tarotShare').hidden = crisis;
    if (crisis) {
      $('tarotShop').hidden = true;
      hideNextActions();
    } else {
      renderShop();
      renderNextActions();
    }
    syncDrawButton();
    // 쿠팡 팝업: 카드 결과 표시 직후 행운템으로 유도해요 (위기 표현에는 띄우지 않아요)
    if (!crisis && window.showCoupangPopup) {
      var focusCard = drawn[drawn.length - 1].card;
      var cpItem = ((C.coupang && C.coupang.products && C.coupang.products[focusCard.el]) || [])[0];
      window.showCoupangPopup('타로 결과가 나왔어요! 행운템은?',
        focusCard.name + ' 카드의 ' + EL_NAME[focusCard.el] + ' 기운, ' + (cpItem ? cpItem.title : '행운템'), cpItem, 'tarot', 'tarotResult');
    }
  }

  function renderShop() {
    var focus = drawn[drawn.length - 1].card;
    var items = (C.coupang && C.coupang.products && C.coupang.products[focus.el]) || [];
    $('tarotDisc').textContent = (C.coupang && C.coupang.disclosure) || '';
    $('tarotShopTitle').textContent = '🍀 ' + focus.name + ' 카드의 ' + EL_NAME[focus.el] + ' 기운 행운템';
    $('tarotProducts').innerHTML = items.map(function (it) {
      var svg = it.art && window.ITEM_SVG ? window.ITEM_SVG(it.art, focus.el) : '';
      var img = it.image
        ? '<div class="pimg has-photo">' + svg + '<img src="' + esc(it.image) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"></div><span class="img-ref">이미지는 참고용</span>'
        : (svg ? '<div class="pimg">' + svg + '</div>' : '');
      var url = /^https:\/\/link\.coupang\.com\//.test(it.url || '') ? it.url : (C.coupang && C.coupang.popupLink) || '';
      return '<a class="prod" href="' + esc(url) + '" target="_blank" rel="sponsored nofollow noopener">' + img +
        '<b>' + esc(it.title) + '</b><span>' + esc(EL_NAME[focus.el] + ' 기운이라 골랐어요' + (it.desc ? ' · ' + it.desc : '')) + '</span><em>쿠팡 가격 보기 →</em></a>';
    }).join('') + (C.coupang && /^https:\/\/link\.coupang\.com\//.test(C.coupang.popupLink || '')
      ? '<a class="cp-textlink" href="' + esc(C.coupang.popupLink) + '" target="_blank" rel="sponsored nofollow noopener">광고 · 다른 행운템도 쿠팡에서 보기 →</a>'
      : '');
    $('tarotShop').hidden = !items.length;
  }

  function allFlipped() { return flipped.length && flipped.every(Boolean); }
  function syncActionButtons() {
    /* 오늘의 타로는 다시 뽑기 없음 */
    $('tarotRedrawBtn').hidden = menu === 'today';
  }
  function flip(i) {
    if (flipped[i]) return;
    flipped[i] = true;
    var el = $('tarotCards').querySelector('.tcard[data-i="' + i + '"]');
    if (el) {
      el.classList.add('flipped');
      el.setAttribute('aria-label', MENUS[menu].pos[i] + ' 카드 ' + drawn[i].card.name + ' ' + dirLabel(drawn[i]));
    } else renderCards();
    syncActionButtons();
    if (allFlipped()) {
      /* 뒤집힌 카드 그림을 1.5초쯤 볼 수 있게 멈춘 뒤 풀이로 스크롤해요.
         (로딩 오버레이를 띄우면 그 시간에도 그림이 가려져서 쓰지 않아요) */
      if (resultTimer) clearTimeout(resultTimer);
      resultTimer = setTimeout(function () {
        resultTimer = null;
        renderResult();
        var modal = $('cpModal');
        if (!modal || modal.hidden) {
          var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          $('tarotResult').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
        if (keyboardNav) $('tarotResult').focus({ preventScroll: true });
      }, 1500);
    }
  }
  function renderSpread() {
    var need = MENUS[menu].count;
    $('spreadGuide').textContent = need === 1
      ? '마음이 가는 카드 한 장을 골라 보세요. 고르면 자동으로 뒤집혀요.'
      : '마음이 가는 카드 ' + need + '장을 골라 보세요. 고른 순서대로 ' + MENUS[menu].pos.join(' · ') + ' 자리이고, 다 고르면 자동으로 뒤집혀요. (' + picked.length + '/' + need + ')';
    $('tarotSpreadCards').innerHTML = spreadPool.map(function (d, i) {
      var at = picked.indexOf(i);
      return '<button type="button" class="spread-card' + (at >= 0 ? ' picked' : '') + '" data-i="' + i + '" aria-pressed="' + (at >= 0) + '" aria-label="' + (i + 1) + '번째 카드' + (at >= 0 ? ' ' + MENUS[menu].pos[at] + ' 자리로 고름' : ' 고르기') + '">' +
        cardBackArt() + (at >= 0 ? '<span class="spread-pos">' + MENUS[menu].pos[at] + '</span>' : '') + '</button>';
    }).join('');
  }
  function finishPick() {
    drawn = picked.map(function (i) { return spreadPool[i]; });
    if (menu === 'today') {
      try { localStorage.setItem(todayPickKey(), JSON.stringify(picked)); } catch (e) { /* 무시 */ }
    }
    flipped = drawn.map(function () { return false; });
    $('tarotSpread').hidden = true;
    $('tarotStage').hidden = false;
    renderCards();
    syncActionButtons();
    syncDrawButton();
    $('tarotStage').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (keyboardNav) {
      var first = $('tarotCards').querySelector('.tcard');
      if (first) first.focus({ preventScroll: true });
    }
    /* 고른 카드는 순서대로 자동으로 뒤집혀요 */
    clearAutoFlip();
    drawn.forEach(function (_, i) {
      autoFlipTimers.push(setTimeout(function () { flip(i); }, 300 + i * 350));
    });
  }
  function pickSpread(i) {
    if (!spreadPool.length || i >= spreadPool.length) return;
    var need = MENUS[menu].count, at = picked.indexOf(i);
    var hadFocus = document.activeElement && document.activeElement.classList &&
      document.activeElement.classList.contains('spread-card');
    if (at >= 0) picked.splice(at, 1);
    else if (picked.length < need) picked.push(i);
    renderSpread();
    /* 목록을 다시 그리면 눌렀던 버튼이 사라져 초점이 풀리므로 같은 카드로 되돌려요 */
    if (hadFocus || keyboardNav) {
      var btn = $('tarotSpreadCards').querySelector('.spread-card[data-i="' + i + '"]');
      if (btn) btn.focus({ preventScroll: true });
    }
    if (picked.length === need) setTimeout(finishPick, 450);
  }
  function startDraw() {
    clearAutoFlip();
    question = $('tarotQuestion').value.trim();
    var safe0 = safetyLine(question);
    if (safe0 && safe0.crisis) {
      drawn = []; flipped = []; picked = []; spreadPool = [];
      $('tarotSpread').hidden = true;
      $('tarotSpreadCards').innerHTML = '';
      $('tarotStage').hidden = true;
      $('tarotShare').hidden = true;
      $('tarotShop').hidden = true;
      hideNextActions();
      $('tarotResult').innerHTML = '<div class="t-safe-note"><p>' + esc(safe0.text) + '</p></div>';
      $('tarotResult').hidden = false;
      $('tarotResult').scrollIntoView({ block: 'start' });
      return;
    }
    spreadPool = drawCards();
    picked = []; drawn = []; flipped = [];
    $('tarotStage').hidden = true;
    $('tarotResult').hidden = true;
    $('tarotShare').hidden = true;
    $('tarotShop').hidden = true;
    hideNextActions();
    $('tarotToast').textContent = '';
    if (menu === 'today') {
      var saved = null;
      try { saved = JSON.parse(localStorage.getItem(todayPickKey()) || 'null'); } catch (e) { saved = null; }
      if (Array.isArray(saved) && saved.length === MENUS.today.count &&
          saved.every(function (i) { return i >= 0 && i < spreadPool.length; })) {
        picked = saved.slice();
        finishPick();
        return;
      }
    }
    $('tarotSpread').hidden = false;
    renderSpread();
    syncActionButtons();
    $('tarotSpread').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function selectMenu(key) {
    clearAutoFlip();
    menu = key;
    document.querySelectorAll('.tarot-menu').forEach(function (b) {
      var on = b.dataset.menu === key;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $('tarotDesc').textContent = MENUS[key].desc;
    if ($('tarotQuestion') && MENUS[key].placeholder) $('tarotQuestion').placeholder = MENUS[key].placeholder;
    syncHeading();
    syncTopicHint();
    $('tarotSpread').hidden = true; picked = []; spreadPool = [];
    syncDrawButton();
    $('tarotStage').hidden = true;
    $('tarotResult').hidden = true;
    $('tarotShare').hidden = true;
    $('tarotShop').hidden = true;
    hideNextActions();
    $('tarotToast').textContent = '';
    drawn = []; flipped = [];
    syncActionButtons();
  }

  /* ---------- 공유 ---------- */
  var MAIN_URL = C.siteUrl || (location.origin + location.pathname);
  var TAROT_URL = MAIN_URL + '#tarot';
  var TAROT_SHARE_URL = MAIN_URL + '?utm_source=kakao&utm_medium=share#tarot';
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
  /* 카톡 카드 제목용 짧은 결론 (summaryText와 같은 총점 구간) */
  function conclusionShort() {
    if (!drawn.length) return '';
    if (safetyLine(question)) return '카드로 단정하지 않아요';
    if (/언제/.test(question || '')) return '시기는 알 수 없어요';
    if (menu === 'yesno') return yesAnswer(drawn[0]).label;
    var scores = drawn.map(polarity);
    var total = scores[0] + scores[1] * 2 + scores[2] * 2;
    var tier = total >= 5 ? 0 : total >= 1 ? 1 : total >= -3 ? 2 : 3;
    if (menu === 'love') return ['다가가도 좋아요', '조심스럽게 다가가요', '기다리며 확인해요', '거리를 두세요'][tier];
    if (menu === 'money') return ['돈 흐름이 좋아요', '계획 지출은 괜찮아요', '큰 지출은 미루세요', '지갑을 닫으세요'][tier];
    return ['오늘은 흐름이 좋은 날', '오늘은 무난하게 풀리는 날', '오늘은 조심하며 가는 날', '오늘은 쉬어 가는 날'][tier];
  }
  /* 공유 제목에 뽑은 카드와 결론을 함께 넣어요 */
  function shareTitle() {
    var M = MENUS[menu];
    if (!drawn.length) return M.icon + ' ' + M.title + ' 결과';
    var names = menu === 'yesno'
      ? drawn[0].card.name + '(' + dirLabel(drawn[0]) + ')'
      : drawn.map(function (d) { return d.card.name; }).join('·');
    return M.icon + ' ' + M.title + ' · ' + names + ' → ' + conclusionShort();
  }
  function shareText() {
    var M = MENUS[menu];
    var lines = drawn.map(function (d, i) { return M.pos[i] + ': ' + d.card.name + '(' + dirLabel(d) + ')'; }).join('\n');
    return shareTitle() + '\n' + (includeQuestionInShare() ? '질문: ' + question + '\n' : '') + lines +
      '\n' + summaryText() + '\n너도 타로 봐 봐 👉 ' + TAROT_SHARE_URL;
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
    var artImgs = drawn.map(function (d) {
      return new Promise(function (ok) {
        var img = new Image();
        var done=false; function fin(v){ if(!done){done=true;ok(v);} } img.onload=function(){fin(img);}; img.onerror=function(){fin(null);}; setTimeout(function(){fin(null);},2000);
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cardArt(d.card));
      });
    });
    return Promise.all([window.SAJU_FONTS_READY()].concat(artImgs)).then(function (loaded) {
      var imgs = loaded.slice(1);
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
      if (includeQuestionInShare()) { x.fillStyle = '#ffcf7d'; x.font = '400 36px ' + SANS; y = wrap(x, '“' + question + '”', W / 2, y, 880, 48) + 10; }
      var n = drawn.length, bw = n === 1 ? 330 : 272, bh = bw * (n === 1 ? 1.7 : 1.86), gap = 36;
      var sx = (W - (bw * n + gap * (n - 1))) / 2, top = Math.max(y, 320);
      var EL_HEX = { wood: '#3f8a57', fire: '#c7432b', earth: '#b9822e', metal: '#7d8fa8', water: '#2f5fb3' };
      drawn.forEach(function (d, i) {
        var bx = sx + i * (bw + gap), cx = bx + bw / 2;
        x.fillStyle = '#fdf3da';
        x.beginPath(); if (x.roundRect) x.roundRect(bx, top, bw, bh, 24); else x.rect(bx, top, bw, bh); x.fill();
        x.lineWidth = 5; x.strokeStyle = EL_HEX[d.card.el]; x.stroke();
        x.lineWidth = 2; x.strokeStyle = 'rgba(201,151,47,.7)';
        x.beginPath(); if (x.roundRect) x.roundRect(bx + 10, top + 10, bw - 20, bh - 20, 18); else x.rect(bx + 10, top + 10, bw - 20, bh - 20); x.stroke();
        x.fillStyle = '#8a6420'; x.font = '700 34px ' + SERIF;
        x.fillText(cardNumeral(d.card), cx, top + 52);
        var aw = bw - 36, ah = aw * 1.25, ax = bx + 18, ay = top + 66;
        if (imgs[i]) {
          x.save();
          if (d.reversed) { x.translate(ax + aw / 2, ay + ah / 2); x.rotate(Math.PI); x.translate(-aw / 2, -ah / 2); x.drawImage(imgs[i], 0, 0, aw, ah); }
          else x.drawImage(imgs[i], ax, ay, aw, ah);
          x.restore();
        } else { x.font = '110px ' + SANS; x.fillText(d.card.sym, cx, ay + ah / 2 + 40); }
        x.fillStyle = '#33254d'; x.font = '700 ' + (n === 1 ? 42 : 33) + 'px ' + SERIF;
        wrap(x, d.card.name, cx, ay + ah + 56, bw - 24, n === 1 ? 50 : 40);
        x.fillStyle = d.reversed ? '#b03a6b' : '#1e7a4c'; x.font = '700 30px ' + SANS;
        x.fillText(M.pos[i] + ' · ' + dirLabel(d), cx, top + bh - 26);
      });
      y = top + bh + 80;
      x.fillStyle = '#e9e4ff'; x.font = '400 38px ' + SANS;
      y = wrap(x, summaryText(), W / 2, y, 880, 56);
      x.fillStyle = '#a49bd6'; x.font = '400 28px ' + SANS;
      x.fillText('무료 타로 보기 · ' + TAROT_URL.replace(/^https?:\/\//, ''), W / 2, H - 80);
      return window.SAJU_CANVAS_BLOB(cv);
    });
  }

  /* ---------- 이벤트 연결 ---------- */
  function init() {
    if (!$('tarot')) return;
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ') keyboardNav = true;
    });
    document.addEventListener('pointerdown', function () { keyboardNav = false; });
    if ($('tarotResult')) $('tarotResult').setAttribute('tabindex', '-1');
    setupQuestionShareOption();
    document.querySelectorAll('.tarot-menu').forEach(function (b) {
      b.addEventListener('click', function () { selectMenu(b.dataset.menu); });
    });
    if ($('tarotQuestion')) $('tarotQuestion').addEventListener('input', syncTopicHint);
    $('tarotDrawBtn').addEventListener('click', startDraw);
    $('tarotSpreadCards').addEventListener('click', function (e) {
      var b = e.target.closest('.spread-card');
      if (b) pickSpread(+b.dataset.i);
    });
    var topBtn = $('todayTarotBtn');
    if (topBtn) topBtn.addEventListener('click', function () {
      selectMenu('today');
      $('tarot').scrollIntoView({ behavior: 'smooth', block: 'start' });
      startDraw();
    });
    syncStreak();
    $('tarotRedrawBtn').addEventListener('click', startDraw);
    $('tarotCards').addEventListener('click', function (e) {
      var b = e.target.closest('.tcard');
      if (b) flip(+b.dataset.i);
    });
    $('tarotSaveBtn').addEventListener('click', function () {
      if (!drawn.length) return;
      var btn = $('tarotSaveBtn'); btn.disabled = true; toast('이미지를 만드는 중이에요…');
      window.SAJU_SAVE_IMAGE(makeImage(), '타로-' + MENUS[menu].title + '.png', shareTitle(), shareText(), toast)
        .then(function () { btn.disabled = false; });
    });
    var IS_PHONE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!C.kakaoJsKey && !IS_PHONE) $('tarotShareLabel').textContent = '공유 메시지 복사';
    $('tarotKakaoBtn').addEventListener('click', function () {
      if (!drawn.length) return;
      var fallback = function () {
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
      };
      if (window.SAJU_KAKAO_SHARE && window.SAJU_KAKAO_SHARE(
        shareTitle(),
        conclusionShort(), TAROT_SHARE_URL, '타로 보러 가기', fallback)) return;
      fallback();
    });
    $('tarotCopyBtn').addEventListener('click', function () {
      copyText(TAROT_URL,
        function () { toast('타로 링크를 복사했어요. 카톡이나 문자에 붙여넣어 보내 보세요.'); },
        function () { toast('아래 링크를 길게 눌러 복사해 보내 주세요: ' + TAROT_URL); });
    });
    selectMenu('today');
  }
  init();

  window.TAROT = { topicOf: topicOf, safetyLine: safetyLine, cards: DECK, menus: MENUS, draw: drawCards, yesAnswer: yesAnswer, art: cardArt, backArt: cardBackArt, numeral: cardNumeral, meaningFor: meaningFor, isNegative: isNegative, polarity: polarity, questionLine: questionLine,
    summaryText: function (m, cards) { var om = menu, od = drawn; menu = m; drawn = cards; var s = summaryText(); menu = om; drawn = od; return s; },
    shareTitle: function (m, cards) { var om = menu, od = drawn; menu = m; drawn = cards; var s = shareTitle(); menu = om; drawn = od; return s; } };
})();
