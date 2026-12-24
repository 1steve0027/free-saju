/* 사주팔자 계산 엔진 (브라우저에서만 계산, 서버 전송 없음)
 * - 연주: 입춘 시각 기준
 * - 월주: 12절기(절입 시각) 기준
 * - 일주: 율리우스 적일(JDN)로 60갑자 계산
 * - 시주: 일간 기준 시두법, 자시(23시) 처리 선택 가능
 * - 한국 표준시 변경(+8:30 시기)과 서머타임(1948~1960, 1987~1988) 자동 보정
 * - 선택 시 출생지 경도로 평균태양시 보정
 */
(function (root) {
  'use strict';

  var STEMS_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var STEMS_HJ = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var BRANCHES_KO = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  var BRANCHES_HJ = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var ANIMALS = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  // 오행: 0 목, 1 화, 2 토, 3 금, 4 수
  var ELEMENTS = ['목', '화', '토', '금', '수'];
  var ELEMENTS_HJ = ['木', '火', '土', '金', '水'];
  var BRANCH_ELEMENT = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  // 지지의 본기(정기) 천간: 십신 계산용
  var BRANCH_MAIN_STEM = [9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8];
  // 지장간 (여기, 중기, 정기)
  var HIDDEN_STEMS = [[8, 9], [9, 7, 5], [4, 2, 0], [0, 1], [1, 9, 4], [4, 6, 2], [2, 5, 3], [3, 1, 5], [4, 8, 6], [6, 7], [7, 3, 4], [4, 0, 8]];
  var TEN_GODS = [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']];
  var JIE_NAMES = ['소한', '입춘', '경칩', '청명', '입하', '망종', '소서', '입추', '백로', '한로', '입동', '대설'];
  var HOUR_RANGES = ['23:30~01:29', '01:30~03:29', '03:30~05:29', '05:30~07:29', '07:30~09:29', '09:30~11:29',
    '11:30~13:29', '13:30~15:29', '15:30~17:29', '17:30~19:29', '19:30~21:29', '21:30~23:29'];

  var MIN = 60000, DAY = 86400000;
  var lunarConverter = null;

  function data() {
    var d = root.SAJU_DATA;
    if (!d) throw new Error('SAJU_DATA가 없습니다. data.js를 먼저 불러오세요.');
    if (!d._tz) {
      d._tz = d.TZ.map(function (r) { return [Date.parse(r[0]), r[1], r[2]]; });
    }
    return d;
  }

  function mod(a, n) { return ((a % n) + n) % n; }

  // 그해 i번째 절기(0=소한 … 11=대설)의 UTC 시각(ms)
  function jieTime(year, i) {
    var d = data();
    if (year < d.Y0 || year > d.Y1) return null;
    var p = ((year - d.Y0) * 12 + i) * 4;
    return Date.UTC(year, 0, 1) + parseInt(d.JIE.substr(p, 4), 36) * MIN;
  }

  // UTC 시각 -> 그 시각의 한국 시간대 정보 {off: 분, dst: 분}
  function zoneAt(utcMs) {
    var tz = data()._tz, z = tz[0];
    for (var i = 0; i < tz.length; i++) { if (tz[i][0] <= utcMs) z = tz[i]; else break; }
    return { off: z[1], dst: z[2] };
  }

  // 한국 벽시계 시각 -> UTC(ms). 서머타임/표준시 변경 반영
  function koreaLocalToUtc(y, m, d, h, mi) {
    var local = Date.UTC(y, m - 1, d, h, mi);
    var guess = local - 540 * MIN;
    var z = zoneAt(guess);
    var utc = local - z.off * MIN;
    var z2 = zoneAt(utc);
    if (z2.off !== z.off) utc = local - z2.off * MIN;
    return utc;
  }

  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  function dayIndex(y, m, d) { return mod(jdn(y, m, d) + 49, 60); }
  function ganzhi(stem, branch) { return mod(6 * stem - 5 * branch, 60); }
  function pillar(idx60) { return { stem: idx60 % 10, branch: idx60 % 12, index: idx60 }; }

  function tenGod(dayStem, otherStem) {
    var rel = mod(Math.floor(otherStem / 2) - Math.floor(dayStem / 2), 5);
    var same = (dayStem % 2) === (otherStem % 2);
    return TEN_GODS[rel][same ? 0 : 1];
  }

  // 출생 순간(UTC) 기준으로 직전 절기와 다음 절기를 찾음
  function surroundingJie(utc) {
    var y = new Date(utc + 9 * 3600000).getUTCFullYear();
    var list = [];
    for (var yy = y - 1; yy <= y + 1; yy++) {
      for (var i = 0; i < 12; i++) {
        var t = jieTime(yy, i);
        if (t === null) continue;
        list.push({ t: t, year: yy, i: i, branch: (i + 1) % 12, sajuYear: i === 0 ? yy - 1 : yy, name: JIE_NAMES[i] });
      }
    }
    var prev = null, next = null;
    for (var k = 0; k < list.length; k++) {
      if (list[k].t <= utc) prev = list[k];
      else { next = list[k]; break; }
    }
    return { prev: prev, next: next };
  }

  function setLunarConverter(Cls) { lunarConverter = Cls; }

  function lunarToSolar(y, m, d, leap) {
    var Cls = lunarConverter || root.KoreanLunarCalendar;
    if (!Cls) throw new Error('음력 변환 모듈이 없습니다.');
    var c = new Cls();
    if (!c.setLunarDate(y, m, d, !!leap)) return null;
    return c.getSolarCalendar();
  }
  function solarToLunar(y, m, d) {
    var Cls = lunarConverter || root.KoreanLunarCalendar;
    if (!Cls) return null;
    var c = new Cls();
    if (!c.setSolarDate(y, m, d)) return null;
    return c.getLunarCalendar();
  }

  function validSolar(y, m, d) {
    var t = new Date(Date.UTC(y, m - 1, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }

  /**
   * opts: {calendar:'solar'|'lunar', leap, year, month, day,
   *        hour (0~23 또는 null=모름), minute, gender:'M'|'F',
   *        lon (경도, null이면 보정 안 함), jasi:'trad'|'split'}
   */
  function calc(opts) {
    var d = data();
    var notes = [];
    var y = +opts.year, m = +opts.month, day = +opts.day;
    var solar;
    if (opts.calendar === 'lunar') {
      solar = lunarToSolar(y, m, day, opts.leap);
      if (!solar) throw new Error('없는 음력 날짜예요. 윤달 여부와 날짜를 확인해 주세요.');
    } else {
      if (!validSolar(y, m, day)) throw new Error('없는 날짜예요. 날짜를 다시 확인해 주세요.');
      solar = { year: y, month: m, day: day };
    }
    if (solar.year < d.Y0 + 1 || solar.year > d.Y1 - 1) {
      throw new Error((d.Y0 + 1) + '년부터 ' + (d.Y1 - 1) + '년 사이 날짜만 계산할 수 있어요.');
    }

    var timeKnown = opts.hour !== null && opts.hour !== undefined && opts.hour !== '';
    var hh = timeKnown ? +opts.hour : 12, mi = timeKnown ? +(opts.minute || 0) : 0;

    var utc = koreaLocalToUtc(solar.year, solar.month, solar.day, hh, mi);
    var zone = zoneAt(utc);
    if (timeKnown && zone.dst) notes.push('태어난 날이 서머타임 기간이라 1시간을 빼고 계산했어요.');
    if (timeKnown && zone.off - zone.dst === 510) notes.push('당시 한국 표준시(UTC+8:30)를 반영했어요.');

    // 연주·월주 (절기 기준)
    var sj = surroundingJie(utc);
    if (!sj.prev || !sj.next) throw new Error('절기 자료 범위를 벗어났어요.');
    var sajuYear = sj.prev.sajuYear;
    var yearP = pillar(mod(sajuYear - 4, 60));
    var monthBranch = sj.prev.branch;
    var monthNo = mod(monthBranch - 2, 12); // 인월=0
    var monthStem = mod((yearP.stem % 5) * 2 + 2 + monthNo, 10);
    var monthP = pillar(ganzhi(monthStem, monthBranch));
    if (!timeKnown) {
      var gap = Math.min(Math.abs(utc - sj.prev.t), Math.abs(sj.next.t - utc));
      if (gap < 0.5 * DAY) notes.push('이날은 절기가 바뀌는 날이라 태어난 시간에 따라 월주(또는 연주)가 달라질 수 있어요. 시간을 넣으면 정확해져요.');
    }

    // 일주·시주
    var dayP, hourP = null, adj = null, corrMin = 0;
    if (timeKnown) {
      var shifted;
      if (opts.lon !== null && opts.lon !== undefined && opts.lon !== '') {
        shifted = utc + (+opts.lon) * 4 * MIN; // 평균태양시
        corrMin = Math.round(((+opts.lon) * 4 - (zone.off - zone.dst)));
      } else {
        shifted = utc + (zone.off - zone.dst) * MIN; // 표준시(서머타임 제외)
      }
      var A = new Date(shifted);
      var ay = A.getUTCFullYear(), am = A.getUTCMonth() + 1, ad = A.getUTCDate(), ah = A.getUTCHours(), amin = A.getUTCMinutes();
      // 표시 시각만 분 단위로 반올림해요(예: 서울 약 32분 보정 시 13:47이 아닌 13:48). 기둥 계산은 정확한 시각 그대로예요.
      // 단, 반올림이 시(時) 경계나 날짜를 넘으면(예: 실제 12:59:55 → 표시 13:00인데 시주는 오시)
      // 표시와 시주가 어긋나 보이므로 그때는 버림으로 표시해요.
      var D = new Date(Math.round(shifted / MIN) * MIN);
      var branchOf = function (h, mi) { return Math.floor((h * 60 + mi + 60) / 120) % 12; };
      if (D.getUTCDate() !== ad || D.getUTCMonth() + 1 !== am || D.getUTCFullYear() !== ay ||
          branchOf(D.getUTCHours(), D.getUTCMinutes()) !== branchOf(ah, amin)) {
        D = new Date(Math.floor(shifted / MIN) * MIN);
      }
      adj = { year: D.getUTCFullYear(), month: D.getUTCMonth() + 1, day: D.getUTCDate(), hour: D.getUTCHours(), minute: D.getUTCMinutes() };
      var dIdx = dayIndex(ay, am, ad);
      var hourBranch = Math.floor((ah * 60 + amin + 60) / 120) % 12;
      var stemDayForHour;
      if (ah >= 23) {
        var nextIdx = mod(dIdx + 1, 60);
        if (opts.jasi === 'split') {
          dayP = pillar(dIdx);
          notes.push('밤 11시 이후(야자시)라 일주는 그날, 시주는 다음 날 기준으로 계산했어요.');
        } else {
          dayP = pillar(nextIdx);
          notes.push('밤 11시 이후라 자시 기준에 따라 다음 날의 일주로 계산했어요.');
        }
        stemDayForHour = nextIdx % 10;
      } else {
        dayP = pillar(dIdx);
        stemDayForHour = dIdx % 10;
      }
      var hourStem = mod((stemDayForHour % 5) * 2 + hourBranch, 10);
      hourP = pillar(ganzhi(hourStem, hourBranch));
    } else {
      dayP = pillar(dayIndex(solar.year, solar.month, solar.day));
    }

    // 오행 분포
    var pillars = [yearP, monthP, dayP, hourP];
    var counts = [0, 0, 0, 0, 0];
    pillars.forEach(function (p) {
      if (!p) return;
      counts[Math.floor(p.stem / 2)]++;
      counts[BRANCH_ELEMENT[p.branch]]++;
    });

    // 십신
    var ds = dayP.stem;
    var gods = pillars.map(function (p, i) {
      if (!p) return null;
      return {
        stem: i === 2 ? '일간(나)' : tenGod(ds, p.stem),
        branch: tenGod(ds, BRANCH_MAIN_STEM[p.branch]),
        hidden: HIDDEN_STEMS[p.branch].map(function (s) { return STEMS_KO[s]; })
      };
    });

    // 대운
    var daeun = null;
    if (opts.gender === 'M' || opts.gender === 'F') {
      var yang = yearP.stem % 2 === 0;
      var forward = (yang && opts.gender === 'M') || (!yang && opts.gender === 'F');
      var diffDays = forward ? (sj.next.t - utc) / DAY : (utc - sj.prev.t) / DAY;
      var startAge = Math.max(1, Math.min(10, Math.round(diffDays / 3)));
      var list = [];
      for (var k = 1; k <= 10; k++) {
        var idx = mod(monthP.index + (forward ? k : -k), 60);
        var p = pillar(idx);
        list.push({ age: startAge + (k - 1) * 10, stem: p.stem, branch: p.branch, index: idx, god: tenGod(ds, p.stem) });
      }
      daeun = { forward: forward, startAge: startAge, list: list };
      if (!timeKnown) notes.push('태어난 시간을 몰라 대운수는 정오 기준 대략값이에요.');
    }

    var lunar = opts.calendar === 'lunar'
      ? { year: y, month: m, day: day, intercalation: !!opts.leap }
      : solarToLunar(solar.year, solar.month, solar.day);

    return {
      solar: solar,
      lunar: lunar,
      timeKnown: timeKnown,
      input: { hour: timeKnown ? hh : null, minute: timeKnown ? mi : null },
      adjusted: adj,
      correctionMinutes: corrMin,
      pillars: { year: yearP, month: monthP, day: dayP, hour: hourP },
      sajuYear: sajuYear,
      animal: ANIMALS[yearP.branch],
      counts: counts,
      tenGods: gods,
      daeun: daeun,
      jie: { prev: { name: sj.prev.name, t: sj.prev.t }, next: { name: sj.next.name, t: sj.next.t } },
      notes: notes
    };
  }

  var api = {
    calc: calc,
    setLunarConverter: setLunarConverter,
    jieTime: jieTime,
    koreaLocalToUtc: koreaLocalToUtc,
    dayIndex: dayIndex,
    tenGod: tenGod,
    STEMS_KO: STEMS_KO, STEMS_HJ: STEMS_HJ, BRANCHES_KO: BRANCHES_KO, BRANCHES_HJ: BRANCHES_HJ,
    ANIMALS: ANIMALS, ELEMENTS: ELEMENTS, ELEMENTS_HJ: ELEMENTS_HJ, BRANCH_ELEMENT: BRANCH_ELEMENT,
    HOUR_RANGES: HOUR_RANGES, JIE_NAMES: JIE_NAMES
  };
  root.Saju = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
