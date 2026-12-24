/* 지지(띠) 관계 판정: 삼합·육합·충·원진·무난
 * BRANCH_REL(a, b, ctx) → { t: 관계 이름, s: 점수 가중치, d: 설명 }
 * ctx: 'year'(띠 궁합) | 'day'(함께 사는 호흡) | 'hour'(속마음) — 같은 관계라도 문장이 겹치지 않게 나눠요.
 * 원진 6쌍(쥐·양, 소·말, 호랑이·닭, 토끼·원숭이, 용·돼지, 뱀·개)은 '무난'과 분리했어요.
 */
(function () {
  'use strict';
  var SAMHAP = [[8, 0, 4], [2, 6, 10], [5, 9, 1], [11, 3, 7]];
  var YUKHAP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  var WONJIN = [7, 6, 9, 8, 11, 10, 1, 0, 3, 2, 5, 4];
  var EL_KO = ['나무', '불', '흙', '쇠', '물'];

  function elPhrase(a, b, ctx) {
    var S = window.Saju;
    var ea = S.BRANCH_ELEMENT[a], eb = S.BRANCH_ELEMENT[b];
    var na = (ctx === 'year' ? S.ANIMALS[a] + '띠' : '첫 번째 사람') + '의 ' + EL_KO[ea] + ' 기운', nb = (ctx === 'year' ? S.ANIMALS[b] + '띠' : '두 번째 사람') + '의 ' + EL_KO[eb] + ' 기운';
    if (ea === eb) return na + '과 ' + nb + '은 같은 결이라 닮은 점이 많아요';
    if ((ea + 1) % 5 === eb) return na + '이 ' + nb + '을 키워 주는 흐름이에요';
    if ((eb + 1) % 5 === ea) return nb + '이 ' + na + '을 키워 주는 흐름이에요';
    if ((ea + 2) % 5 === eb) return na + '이 ' + nb + '을 누르기 쉬워 배려가 필요해요';
    return nb + '이 ' + na + '을 누르기 쉬워 배려가 필요해요';
  }

  var BASE = {
    '같은 지지': { s: 6, year: '생활 리듬과 취향이 비슷해 편안해요', day: '집안일과 쉬는 방식이 비슷해 부딪힐 일이 적어요', hour: '속마음의 결이 닮아 말하지 않아도 통하는 편이에요' },
    '삼합': { s: 14, year: '함께하면 일이 술술 풀리는 최고의 조합 중 하나예요', day: '함께 살면 서로의 부족한 부분을 자연스럽게 메워 줘요', hour: '마음이 깊이 통하고 오래갈수록 단단해지는 인연이에요' },
    '육합': { s: 12, year: '서로 끌리고 감싸 주는 인연의 합이에요', day: '서로 챙기는 마음이 커서 집안 분위기가 따뜻해요', hour: '은근히 끌리는 힘이 있어 가까이 있을수록 편안해요' },
    '충': { s: -12, year: '성향이 정반대라 부딪히기 쉽지만, 그만큼 자극과 성장이 커요', day: '생활 방식이 정반대라 규칙을 정해 두면 훨씬 편해요', hour: '속마음의 방향이 달라 오해가 생기기 쉬우니 말로 확인하세요' },
    '원진': { s: -8, year: '이유 없이 미워지거나 서운해지기 쉬운 조합이라, 작은 일은 바로 풀어야 해요', day: '사소한 습관이 거슬리기 쉬워요. 지적보다 부탁으로 말하면 달라져요', hour: '가까울수록 서운함이 쌓이기 쉬우니 속마음을 그때그때 꺼내세요' },
    '무난한': { s: 2, year: '큰 충돌 없이 맞춰 갈 수 있는 조합이에요', day: '특별한 마찰 없이 일상을 나눌 수 있어요', hour: '속마음이 크게 엇갈리지 않아 편안한 편이에요' }
  };

  window.BRANCH_REL = function (a, b, ctx) {
    var t;
    if (a === b) t = '같은 지지';
    else if (SAMHAP.some(function (g) { return g.indexOf(a) >= 0 && g.indexOf(b) >= 0; })) t = '삼합';
    else if (YUKHAP[a] === b) t = '육합';
    else if ((a + 6) % 12 === b) t = '충';
    else if (WONJIN[a] === b) t = '원진';
    else t = '무난한';
    var base = BASE[t];
    var d = base[ctx] || base.year;
    /* 무난한 조합은 쌍마다 오행 문장을 붙여 같은 문장이 반복되지 않게 해요 */
    if (t === '무난한') d = elPhrase(a, b, ctx) + '. ' + d;
    return { t: t, s: base.s, d: d };
  };
  window.WONJIN_OF = function (a) { return WONJIN[a]; };
})();
