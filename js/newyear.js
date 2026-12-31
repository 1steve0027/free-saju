/* 2027 신년운세 페이지 (newyear.html)
   사주 결과 화면의 신년운·월별 운세와 같은 계산(별점·문장)을 쓰고, 분야별 별점·삼재·행운 포인트·열두 달 한눈에 보기를 더했어요.
   생년월일은 이 기기 안에서만 계산하고, 공유 링크에는 넣지 않아요. */
(function () {
  'use strict';
  var S = window.Saju, T = window.SAJU_TEXT, C = window.SITE_CONFIG || {};
  if (!S || !T) return;
  var $ = function (id) { return document.getElementById(id); };
  var SITE = 'https://free-saju.kro.kr';
  var Y = C.fortuneYear || 2027;
  var EL_NAME = T.element.map(function (e) { return e.name; });
  function stemEl(s) { return Math.floor(s / 2); }
  function gz(p) { return S.STEMS_HJ[p.stem] + S.BRANCHES_HJ[p.branch]; }
  function gzKo(p) { return S.STEMS_KO[p.stem] + S.BRANCHES_KO[p.branch]; }
  function josa(word, a, b) {
    var c = word.charCodeAt(word.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return word + b;
    var bt = (c - 0xAC00) % 28;
    if (a === '으로' && bt === 8) return word + b;
    return word + (bt ? a : b);
  }
  function todayKST() { var d = new Date(Date.now() + 9 * 3600000); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }; }
  function isMinor(b) { var t = todayKST(); return (t.y - b.year - ((t.m < b.month || (t.m === b.month && t.d < b.day)) ? 1 : 0)) < 19; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* 사주 결과 화면(app.js)과 같은 별점 규칙: 그 시기의 글자가 부족한 기운을 채우면 +, 넘치는 기운을 더하면 - */
  var GOOD = ['식신', '정재', '정관', '정인'], HARD = ['겁재', '상관', '편관'];
  function score(ds, counts, stem, branch) {
    var sc = 3;
    [stemEl(stem), S.BRANCH_ELEMENT[branch]].forEach(function (e) { if (counts[e] === 0) sc += 1; else if (counts[e] >= 3) sc -= 1; });
    var g = S.tenGod(ds, stem);
    if (GOOD.indexOf(g) >= 0) sc += 1; else if (HARD.indexOf(g) >= 0) sc -= 1;
    return Math.max(1, Math.min(5, sc));
  }
  function stars(n) { return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); }
  function flowLabel(sc) { return sc >= 5 ? '아주 좋은 흐름' : sc === 4 ? '좋은 흐름' : sc === 3 ? '무난한 흐름' : sc === 2 ? '조심하며 가는 흐름' : '쉬어 가는 흐름'; }
  function flowText(sc, period) {
    var when = josa(period, '은', '는');
    if (sc >= 5) return when + ' 별 다섯 개로 흐름이 가장 좋아요. 준비해 둔 일을 시작하세요.';
    if (sc === 4) return when + ' 별 네 개로 흐름이 좋아요. 계획한 일을 순서대로 진행하세요.';
    if (sc === 3) return when + ' 별 세 개로 무난해요. 크게 벌이지 말고 하던 일을 이어 가세요.';
    if (sc === 2) return when + ' 별 두 개예요. 큰 결정과 새 약속은 서두르지 마세요.';
    return when + ' 별 한 개예요. 큰 결정은 미루고 쉬는 시간부터 잡으세요.';
  }

  /* ↓ 사주 결과 화면(app.js)의 문장 그대로 (결과가 서로 다르게 나오지 않게) */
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

  var WEAK_YEAR = [
    '나무 기운이 약하니 올해는 새 시작을 작게라도 직접 여는 연습이 복이 돼요.',
    '불 기운이 약하니 올해는 마음을 말과 표정으로 먼저 드러낼 때 인연이 붙어요.',
    '흙 기운이 약하니 올해는 생활 리듬과 돈의 자리를 먼저 잡으면 흐름이 안정돼요.',
    '쇠 기운이 약하니 올해는 기준을 정하고 끊을 것은 끊을 때 실력이 인정받아요.',
    '물 기운이 약하니 올해는 쉬는 시간과 배움을 채울 때 판단이 맑아져요.'
  ];
  /* 올해 키워드 (십신별 세 개) */
  var KEYWORDS = {
    '비견': ['독립', '내 이름', '경쟁'], '겁재': ['사람', '협업', '지출 관리'], '식신': ['재능', '즐거움', '꾸준함'],
    '상관': ['변화', '아이디어', '표현'], '편재': ['기회', '큰돈', '넓은 인맥'], '정재': ['저축', '성실', '안정'],
    '편관': ['책임', '단련', '도전'], '정관': ['인정', '자리', '약속'], '편인': ['공부', '전문성', '혼자만의 시간'], '정인': ['도움', '문서운', '배움']
  };
  /* 분야별 별점: 한 해 별점에서 그해 십신이 그 분야를 돕는지(+1) 흔드는지(-1)로 더하고 빼요 */
  var AREA = {
    money: { up: ['편재', '정재', '식신'], down: ['비견', '겁재'] },
    love: { up: ['정관', '편관', '정재', '편재'], down: ['편인', '겁재'] },
    work: { up: ['정관', '정인', '식신'], down: ['상관', '겁재'] },
    health: { up: ['정인', '식신', '비견'], down: ['편관', '상관', '겁재'] }
  };
  function areaScore(base, god, key, extraDown) {
    var a = AREA[key], s = base;
    if (a.up.indexOf(god) >= 0) s++; else if (a.down.indexOf(god) >= 0) s--;
    if (extraDown) s--;
    return Math.max(2, Math.min(5, s)); /* 신년운처럼 분야별도 최저 별 두 개 */
  }
  /* 오행별 행운 포인트 (전통 오행 배속: 색·숫자·방향) */
  var LUCK = [
    { color: '초록·청색', num: '3, 8', dir: '동쪽', item: '화분이나 나무 소품', act: '아침 산책' },
    { color: '빨강·주황', num: '2, 7', dir: '남쪽', item: '무드등이나 따뜻한 조명', act: '사람 만나는 약속' },
    { color: '노랑·베이지', num: '5, 10', dir: '가운데(집 중심)', item: '도자기 컵이나 쿠션', act: '집 정리와 가계부' },
    { color: '흰색·은색', num: '4, 9', dir: '서쪽', item: '은빛 액세서리나 시계', act: '필요 없는 것 정리하기' },
    { color: '검정·남색', num: '1, 6', dir: '북쪽', item: '가습기나 작은 수조', act: '충분한 잠과 독서' }
  ];
  /* 삼재: 태어난 띠 무리별로 3년씩 (사주 연주의 띠 기준, 입춘에 띠가 바뀌어요) */
  function samjae(yb, yearBranch) {
    var groups = [[8, 0, 4, [2, 3, 4]], [5, 9, 1, [11, 0, 1]], [11, 3, 7, [5, 6, 7]], [2, 6, 10, [8, 9, 10]]];
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      if (g.slice(0, 3).indexOf(yb) < 0) continue;
      var k = g[3].indexOf(yearBranch);
      if (k >= 0) return { now: ['들삼재', '눌삼재', '날삼재'][k] };
      var next = g[3].indexOf((yearBranch + 1) % 12);
      if (next === 0) return { next: true };
      return null;
    }
    return null;
  }
  var SAMJAE_TEXT = {
    '들삼재': '삼재가 들어오는 해예요. 큰 계약과 이사는 날짜를 넉넉히 잡고, 몸과 서류를 한 번 더 챙기세요.',
    '눌삼재': '삼재가 머무는 해예요. 무리하게 벌이기보다 하던 일을 지키면 무난히 지나가요.',
    '날삼재': '삼재가 나가는 마지막 해예요. 그동안 미뤄 둔 정리를 끝내면 내년부터 가벼워져요.'
  };

  var last = null;
  function compute(r, birth) {
    var ds = r.pillars.day.stem, counts = r.counts;
    var yp = S.calc({ calendar: 'solar', year: Y, month: 6, day: 15, hour: 12, minute: 0, lon: null }).pillars.year;
    var g = S.tenGod(ds, yp.stem), G = T.god[g], minor = isMinor(birth);
    var YD = ((minor ? T.yearDetailMinor : T.yearDetail) || {})[g] || {};
    var sc = Math.max(2, score(ds, counts, yp.stem, yp.branch));
    var mid = MID_YEAR[g], low = LOW_YEAR[g];
    var title = sc <= 2 ? '천천히 다지며 가는 해' : sc === 3 ? (mid ? mid[0] : '하던 일을 이어 가는 해') : (YD.title || G.title);
    var ye = stemEl(yp.stem), be = S.BRANCH_ELEMENT[yp.branch], extra = '';
    if (counts[ye] === 0 || counts[be] === 0) extra = sc <= 2
      ? ' 부족했던 ' + EL_NAME[counts[ye] === 0 ? ye : be] + ' 기운이 들어오지만, 서두르지 않고 천천히 받아들이는 편이 좋아요.'
      : ' 부족했던 ' + EL_NAME[counts[ye] === 0 ? ye : be] + ' 기운이 들어와 빈자리를 채워 줘요.';
    else if (counts[ye] >= 3 || counts[be] >= 3) extra = sc >= 4
      ? ' 이미 강한 ' + EL_NAME[counts[ye] >= 3 ? ye : be] + ' 기운이 더해지니, 좋은 흐름 속에서도 속도만 조절하면 돼요.'
      : ' 이미 강한 ' + EL_NAME[counts[ye] >= 3 ? ye : be] + ' 기운이 더해지니 무리하지 말고 쉬어 가세요.';
    var main = sc <= 2
      ? (minor ? (LOW_YEAR_MINOR[g] || '새로 벌이기보다 하던 공부를 지키고, 몸과 마음을 먼저 챙기세요.') : (low ? low[0] : '새로 벌이기보다 하던 일을 지키고, 큰 결정과 지출은 한 번 더 확인하세요.'))
      : sc === 3 ? '점검할 것은 점검하고, 잘되는 일에 힘을 모으는 해예요.'
      : ((minor && YD.body) || G.year || G.text).replace(/^올해는\s*/, '');
    var weak = counts.indexOf(Math.min.apply(null, counts));
    var body = flowText(sc, Y + '년') + ' ' + main + extra + ' ' + WEAK_YEAR[weak];
    var lowTopics = minor
      ? ['용돈을 크게 쓰기보다 모아 두는 편이 좋아요. 친구와 돈 약속은 분명히 하세요.', '친구와 서운한 일이 생기면 바로 말로 풀어 주세요. 무리해서 맞추지는 마세요.', '새로 벌이기보다 하던 공부를 꾸준히 이어 가세요. 시험 준비는 미리 시작하세요.', '잠을 줄이면 바로 티가 나는 해예요. 쉬는 시간을 먼저 챙기세요.']
      : ['큰 지출과 투자는 미루고, 지출을 기록하며 지키는 쪽이 좋아요.', '서운함을 쌓아 두지 말고 그때그때 말로 풀어 주세요. 급한 결정은 미루세요.', '새로 벌이기보다 맡은 일을 지키며 실력을 다지는 편이 좋아요.', '과로 신호를 무시하지 마세요. 쉬는 날을 달력에 먼저 적어 두세요.'];
    var topics = sc <= 2 ? (!minor && low ? low[1] : lowTopics) : sc === 3 && mid ? mid.slice(1) : [YD.money, YD.love, YD.work, YD.health];
    var heavy = counts[ye] >= 3 || counts[be] >= 3;
    var areaScores = [areaScore(sc, g, 'money'), areaScore(sc, g, 'love'), areaScore(sc, g, 'work'), areaScore(sc, g, 'health', heavy)];
    /* 분야 별점이 낮은데 긍정 문구가 붙어 서로 어긋나지 않게 해요 */
    topics = topics.map(function (t, i) { return areaScores[i] <= 2 ? lowTopics[i] : t; });
    var areas = [
      [minor ? '용돈' : '재물', areaScores[0], topics[0]],
      [minor ? '친구' : '연애', areaScores[1], topics[1]],
      [minor ? '학업' : '직업', areaScores[2], topics[2]],
      ['건강', areaScores[3], topics[3]]
    ];
    var months = [];
    for (var m = 1; m <= 12; m++) {
      var p = S.calc({ calendar: 'solar', year: Y, month: m, day: 15, hour: 12, minute: 0, lon: null }).pillars.month;
      var mg = S.tenGod(ds, p.stem), ms = score(ds, counts, p.stem, p.branch), MG = T.god[mg];
      var mt = ms === 1 ? '쉬어 가는 달' : ms === 2 ? '조심하며 가는 달' : ms === 3 ? '하던 일을 이어 가는 달' : (mg === '편관' ? '책임을 맡으면 인정받는 달' : MG.title.replace('시기', '달'));
      var mx = ms <= 2 ? ((minor ? LOW_MONTH_MINOR[mg] : LOW_MONTH[mg]) || '새로 벌이기보다 하던 일을 지키고 몸을 챙기세요.')
        : ms === 3 ? (MID_MONTH[mg] || '하던 일을 꾸준히 이어 가고 점검할 것은 점검하세요.')
        : mg === '편관' ? '책임을 맡아 실력을 보여 주는 달이에요. 급한 일부터 하나씩 끝내세요.' : MG.text;
      months.push({ m: m, p: p, sc: ms, title: mt, text: mx });
    }
    var order = months.slice().sort(function (a, b) { return b.sc - a.sc || a.m - b.m; });
    var best = order.slice(0, 3).filter(function (x) { return x.sc >= 4; }).sort(function (a, b) { return a.m - b.m; });
    var careful = months.filter(function (x) { return x.sc <= 2; }).slice(0, 3);
    var rel = window.BRANCH_REL ? window.BRANCH_REL(r.pillars.day.branch, yp.branch, 'day').t : '';
    var REL = {
      '충': '올해 띠 글자가 내 일지와 부딪혀요. 이사·이직·여행처럼 자리가 바뀌는 일이 생기기 쉬우니 미리 준비하면 오히려 기회가 돼요.',
      '삼합': '올해 띠 글자가 내 일지와 손을 잡아요. 도와주는 사람이 가까이 오는 해예요.',
      '육합': '올해 띠 글자가 내 일지와 짝을 이뤄요. 새 인연이나 좋은 동료를 만나기 쉬워요.',
      '원진': '올해 띠 글자와 내 일지 사이에 서운함이 생기기 쉬워요. 가까운 사람일수록 말로 먼저 풀어 주세요.',
      '같은 지지': '올해 띠 글자가 내 일지와 같아요. 익숙한 흐름이 반복되니 버릇 하나를 고치기 좋은 해예요.'
    };
    return {
      yp: yp, god: g, sc: sc, title: title, body: body, minor: minor, keys: KEYWORDS[g] || [], areas: areas,
      months: months, best: best, careful: careful, luck: LUCK[weak], weakName: EL_NAME[weak],
      rel: REL[rel] || '', samjae: samjae(r.pillars.year.branch, yp.branch), animal: r.animal
    };
  }

  function render(o) {
    last = o;
    $('nyYearTag').textContent = Y + '년 ' + gzKo(o.yp) + '년(' + gz(o.yp) + ') · 나에게는 ' + o.god + '의 해';
    $('nyTitle').textContent = o.title + '예요';
    $('nyRate').innerHTML = '<b>' + stars(o.sc) + '</b> ' + flowLabel(o.sc);
    $('nyKeys').innerHTML = o.keys.map(function (k) { return '<span>#' + esc(k) + '</span>'; }).join('');
    $('nyBody').textContent = o.body;
    $('nyAreas').innerHTML = o.areas.map(function (a) {
      return '<div class="ny-area"><div class="ny-area-h"><b>' + a[0] + '</b><span>' + stars(a[1]) + '</span></div><p>' + esc(a[2] || '') + '</p></div>';
    }).join('');
    var _t = todayKST(), focusM = _t.y < Y ? 1 : _t.y > Y ? 12 : _t.m;
    $('nyMonths').innerHTML = o.months.map(function (d) {
      return '<li class="ny-m s' + d.sc + (d.m === focusM ? ' is-focus' : '') + '"><div class="ny-m-h"><b>' + d.m + '월' + (d.m === focusM ? ' · 지금 볼 달' : '') + '</b><span class="ny-m-gz">' + gzKo(d.p) + '월</span><span class="ny-m-st" aria-label="별 ' + d.sc + '개">' + stars(d.sc) + '</span></div><p><strong>' + esc(d.title) + '</strong> ' + esc(d.text) + '</p></li>';
    }).join('');
    var bm = o.best.length ? o.best.map(function (x) { return x.m + '월'; }).join(', ') : '';
    var cm = o.careful.length ? o.careful.map(function (x) { return x.m + '월'; }).join(', ') : '';
    $('nyPick').innerHTML = (bm ? '<div><small>힘을 내기 좋은 달</small><b>' + bm + '</b></div>' : '<div><small>힘을 내기 좋은 달</small><b>고르게 무난해요</b></div>') +
      (cm ? '<div><small>쉬어 가면 좋은 달</small><b>' + cm + '</b></div>' : '<div><small>쉬어 가면 좋은 달</small><b>크게 조심할 달은 없어요</b></div>');
    var L = o.luck;
    $('nyLuck').innerHTML = '<p class="hint">내 사주에서 가장 약한 ' + o.weakName + ' 기운을 채워 주는 것들이에요.</p>' +
      '<dl><div><dt>행운의 색</dt><dd>' + L.color + '</dd></div><div><dt>행운의 숫자</dt><dd>' + L.num + '</dd></div><div><dt>좋은 방향</dt><dd>' + L.dir + '</dd></div><div><dt>곁에 두면 좋은 것</dt><dd>' + L.item + '</dd></div><div><dt>올해 들일 습관</dt><dd>' + L.act + '</dd></div></dl>';
    var sj = o.samjae, st = '';
    if (sj && sj.now) st = '<b>' + o.animal + '띠는 ' + Y + '년 ' + sj.now + '예요.</b> ' + SAMJAE_TEXT[sj.now];
    else if (sj && sj.next) st = '<b>' + o.animal + '띠는 ' + Y + '년 삼재가 아니에요.</b> ' + (Y + 1) + '년부터 들삼재가 시작되니 ' + Y + '년에 미리 큰일을 정리해 두면 좋아요.';
    else st = '<b>' + o.animal + '띠는 ' + Y + '년 삼재가 아니에요.</b> 마음 편히 계획을 세워도 되는 해예요.';
    $('nySamjae').innerHTML = st + (o.rel ? '<br><br>' + o.rel : '');
    $('nyResult').hidden = false;
    var hd = document.querySelector('header.top'), el = $('nyResult');
    window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - ((hd && hd.offsetHeight) || 60) - 10), behavior: 'auto' });
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('newyear_result', { score: o.sc });
  }

  /* 전환 1주차: 사주 결과에서 넘어온 입력값(탭 안에서만 한 번) → 없으면 기억하기 저장값으로 채워요 */
  var transferGender = '';
  (function () {
    var v = null, fromSaju = false;
    try { v = JSON.parse(sessionStorage.getItem('saflex-transfer') || 'null'); sessionStorage.removeItem('saflex-transfer'); } catch (e) {}
    if (v && /^\d{8}$/.test(v.birth8 || '')) fromSaju = true;
    else { try { v = JSON.parse(localStorage.getItem('saju-saved-birth') || 'null'); } catch (e) { v = null; } }
    if (!v || !/^\d{8}$/.test(v.birth8 || '')) return;
    transferGender = v.gender || '';
    $('nyBirth').value = v.birth8;
    $('nyCal').value = v.calendar === 'lunar' ? 'lunar' : 'solar';
    $('nyLeapWrap').hidden = $('nyCal').value !== 'lunar';
    $('nyLeap').checked = !!v.leap;
    if (v.hour !== '' && v.hour !== null && v.hour !== undefined) $('nyHour').value = String(v.hour);
    var hint = $('nySavedHint');
    if (hint) { hint.hidden = false; if (fromSaju) hint.textContent = '사주에서 넣은 생일을 그대로 가져왔어요. 다시 넣지 않아도 돼요.'; }
    var rem = $('nySaveBirth');
    if (rem) { try { var sv = JSON.parse(localStorage.getItem('saju-saved-birth') || 'null'); rem.checked = !!(sv && sv.birth8 === v.birth8); } catch (e) {} }
    if (fromSaju && $('nyHour').value !== '') {
      if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('newyear_from_saju', {});
      setTimeout(function () { $('nyForm').requestSubmit ? $('nyForm').requestSubmit() : $('nyForm').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); }, 60);
    }
  })();
  $('nyCal').addEventListener('change', function () { $('nyLeapWrap').hidden = $('nyCal').value !== 'lunar'; if ($('nyCal').value !== 'lunar') $('nyLeap').checked = false; });
  $('nyForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('newyear_submit', {});
    var err = $('nyErr'); err.textContent = '';
    var b = $('nyBirth').value.replace(/\D/g, '');
    if (b.length !== 8) { if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('newyear_error', { reason: 'birth_length' }); err.textContent = b.length === 6 ? '태어난 해를 네 자리로 넣어 주세요. 예) 1965년 8월 15일은 19650815' : '생년월일 8자리를 넣어 주세요. 예) 19900515'; $('nyBirth').focus(); return; }
    var y = +b.slice(0, 4), m = +b.slice(4, 6), d = +b.slice(6, 8);
    if (y < 1901 || y > new Date().getFullYear()) { err.textContent = '1901년부터 올해까지의 생년월일을 넣어 주세요.'; $('nyBirth').focus(); return; }
    var lunar = $('nyCal').value === 'lunar';
    var maxD = lunar ? 30 : new Date(y, m, 0).getDate();
    if (m < 1 || m > 12 || d < 1 || d > maxD) { err.textContent = m + '월 ' + d + '일은 없는 날짜예요. 다시 확인해 주세요.'; $('nyBirth').focus(); return; }
    if ($('nyHour').value === '') { if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('newyear_error', { reason: 'hour_missing' }); err.textContent = '태어난 시를 골라 주세요. 필수 입력이에요.'; $('nyHour').focus(); return; }
    var r;
    try { r = S.calc({ year: y, month: m, day: d, calendar: lunar ? 'lunar' : 'solar', leap: lunar && $('nyLeap').checked, hour: +$('nyHour').value, minute: 0, lon: 127.5 }); }
    catch (x) { err.textContent = x.message || '날짜를 다시 확인해 주세요.'; return; }
    var birth = r.solar;
    try {
      var rem = $('nySaveBirth');
      if (rem && rem.checked) {
        var prev = null; try { prev = JSON.parse(localStorage.getItem('saju-saved-birth') || 'null'); } catch (e) {}
        localStorage.setItem('saju-saved-birth', JSON.stringify({
          birth8: b, gender: transferGender || (prev && prev.birth8 === b ? prev.gender || '' : ''),
          calendar: lunar ? 'lunar' : 'solar', leap: lunar && $('nyLeap').checked,
          hour: +$('nyHour').value, minute: (prev && prev.birth8 === b) ? prev.minute || 0 : 0
        }));
      }
    } catch (e) {}
    render(compute(r, birth));
  });
  $('nyAgain').addEventListener('click', function () {
    $('nyBirth').value = ''; $('nyHour').value = ''; $('nyResult').hidden = true; last = null;
    $('nyForm').scrollIntoView({ block: 'start' }); $('nyBirth').focus({ preventScroll: true });
  });

  /* 공유: 카톡 카드 → 안 되면 공유창 → 안 되면 복사. 링크에는 생년월일을 넣지 않아요. */
  var URL_ = SITE + '/newyear.html';
  function shareText() { return '내 ' + Y + '년은 "' + last.title + '" ' + stars(last.sc) + ' 너는 어떤 해야?'; }
  function toast(t) { $('nyToast').textContent = t; }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast('링크를 복사했어요. 카톡이나 문자에 붙여넣어 보내 보세요.'); }, function () { toast(text); });
    else toast(text);
  }
  function fallback() {
    if (window.SAFLEX_FALLBACK_SHARE) { window.SAFLEX_FALLBACK_SHARE(shareText(), shareText(), URL_ + '?utm_source=share'); return; }
    if (navigator.share) { navigator.share({ title: shareText(), text: shareText(), url: URL_ + '?utm_source=share' }).catch(function () {}); return; }
    copy(shareText() + '\n' + URL_ + '?utm_source=copy');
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
  $('nyShare').addEventListener('click', function () {
    if (!last) return;
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('newyear_share', { method: 'kakao' });
    loadKakao(function (ok) {
      if (!ok) { fallback(); return; }
      try {
        var u = URL_ + '?utm_source=kakao';
        window.Kakao.Share.sendDefault({
          objectType: 'feed',
          content: { title: '내 ' + Y + '년은 "' + last.title + '"', description: stars(last.sc) + ' ' + flowLabel(last.sc) + ' · 생년월일로 보는 ' + Y + ' 신년운세, 너는?', imageUrl: SITE + '/og-newyear.jpg', imageWidth: 1200, imageHeight: 630, link: { mobileWebUrl: u, webUrl: u } },
          buttons: [{ title: '나도 신년운세 보기', link: { mobileWebUrl: u, webUrl: u } }]
        });
      } catch (e) { fallback(); }
    });
  });
  $('nyCopy').addEventListener('click', function () { if (last) { if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('newyear_copy', {}); copy(shareText() + '\n' + URL_ + '?utm_source=copy'); } });
  var toSaju = $('nyToSaju');
  if (toSaju) toSaju.addEventListener('click', function () {
    if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('newyear_to_saju', {});
    try {
      sessionStorage.setItem('saflex-transfer-to-saju', JSON.stringify({
        birth8: $('nyBirth').value.replace(/\D/g, ''), calendar: $('nyCal').value,
        leap: $('nyCal').value === 'lunar' && $('nyLeap').checked,
        hour: $('nyHour').value === '' ? '' : +$('nyHour').value, gender: transferGender || ''
      }));
    } catch (e) {}
  });
})();
