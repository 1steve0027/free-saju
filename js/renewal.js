/* 2026-12-26 대대적 리뉴얼: 입춘 카운트다운, 7일 뒤 이어 보기, 매달 1일 달력 알림, 상담 수요 측정.
 * 저장하는 것은 이 기기 localStorage뿐이에요. 이름·생년월일은 보내지 않아요. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };

  /* 입춘 카운트다운 (2027-02-04 10:46 KST) */
  var cd = $('ipchunCountdown');
  if (cd) {
    var target = Date.UTC(2027, 1, 4, 1, 46, 0); /* 10:46 KST = 01:46 UTC */
    var tick = function () {
      var diff = target - Date.now();
      if (diff <= 0) { cd.textContent = '입춘이 지났어요. 지금은 정미년 양띠 해예요.'; return; }
      var d = Math.floor(diff / 86400000);
      var h = Math.floor(diff % 86400000 / 3600000);
      var m = Math.floor(diff % 3600000 / 60000);
      cd.textContent = '⏳ 입춘까지 ' + d + '일 ' + h + '시간 ' + m + '분 남았어요. 그때부터 양띠 해예요.';
    };
    tick(); setInterval(tick, 60000);
  }
  var heroCd = $('heroIpchun');
  if (heroCd) {
    var t2 = Date.UTC(2027, 1, 4, 1, 46, 0);
    var days = Math.ceil((t2 - Date.now()) / 86400000);
    heroCd.textContent = days > 0
      ? '🌱 띠가 바뀌는 입춘(2월 4일)까지 ' + days + '일'
      : '🌱 입춘이 지나 정미년 양띠 해예요';
  }

  /* 7일 뒤 이어 보기: 결과에서 눌러 두면 7일 뒤 첫 화면에 안내가 떠요 */
  var KEY = 'saju-revisit-7d';
  function kstDate(offsetDays) {
    var d = new Date(Date.now() + 9 * 3600000 + (offsetDays || 0) * 86400000);
    return d.getUTCFullYear() + '-' + (d.getUTCMonth() + 1) + '-' + d.getUTCDate();
  }
  var revisitBtn = $('revisitBtn');
  function syncRevisitBtn() {
    if (!revisitBtn) return;
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    revisitBtn.textContent = saved
      ? '✓ 7일 뒤 이어 보기 예약됨 (' + saved.replace(/-/g, '.') + ')'
      : '📅 7일 뒤 이어 보기 예약하기';
  }
  if (revisitBtn) {
    syncRevisitBtn();
    revisitBtn.addEventListener('click', function () {
      var when = kstDate(7);
      try { localStorage.setItem(KEY, when); } catch (e) {}
      syncRevisitBtn();
      var toast = $('toast');
      if (toast) toast.textContent = '이 기기에만 저장했어요. 7일 뒤(' + when.replace(/-/g, '.') + ') 다시 오면 이어서 볼 수 있게 안내해 드릴게요.';
    });
  }
  var banner = $('revisitBanner');
  if (banner) {
    var due = null;
    try { due = localStorage.getItem(KEY); } catch (e) {}
    /* '2027-1-10'과 '2027-1-9'는 글자로 비교하면 순서가 틀려서 숫자로 바꿔 비교해요 */
    var dayNum = function (s) { var p = String(s).split('-'); return p[0] * 10000 + p[1] * 100 + (+p[2]); };
    if (due && dayNum(due) <= dayNum(kstDate(0))) {
      banner.innerHTML = '📅 7일이 지났어요! <a href="#form">내 사주 이어서 보기 →</a> '
        + '<button type="button" id="revisitDone">닫기</button>';
      banner.hidden = false;
      var done = $('revisitDone');
      if (done) done.addEventListener('click', function () {
        try { localStorage.removeItem(KEY); } catch (e) {}
        banner.hidden = true; syncRevisitBtn();
      });
    }
  }

  /* 매달 1일 오전 9시 달력 알림 12개 (.ics) */
  var monthlyBtn = $('monthlyIcsBtn');
  if (monthlyBtn) {
    monthlyBtn.addEventListener('click', function () {
      var now = new Date(Date.now() + 9 * 3600000);
      var y = now.getUTCFullYear(), m = now.getUTCMonth() + 1;
      /* 이미 지난 달 1일부터 넣지 않아요. 1일 오전 9시가 지났으면 다음 달부터예요. */
      if (now.getUTCDate() > 1 || (now.getUTCDate() === 1 && now.getUTCHours() >= 9)) m += 1;
      var d0 = new Date();
      var dtstamp = d0.getUTCFullYear() + ('0' + (d0.getUTCMonth() + 1)).slice(-2) + ('0' + d0.getUTCDate()).slice(-2) + 'T' + ('0' + d0.getUTCHours()).slice(-2) + ('0' + d0.getUTCMinutes()).slice(-2) + ('0' + d0.getUTCSeconds()).slice(-2) + 'Z';
      var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//free-saju//KO',
        'BEGIN:VTIMEZONE', 'TZID:Asia/Seoul', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0900', 'TZOFFSETTO:+0900', 'TZNAME:KST', 'END:STANDARD', 'END:VTIMEZONE'];
      for (var i = 0; i < 12; i++) {
        var mm = m + i, yy = y + Math.floor((mm - 1) / 12); mm = (mm - 1) % 12 + 1;
        var stamp = yy + ('0' + mm).slice(-2) + '01T090000';
        lines.push('BEGIN:VEVENT', 'UID:monthly-' + yy + ('0' + mm).slice(-2) + '@free-saju.kro.kr',
          'DTSTAMP:' + dtstamp, 'DTSTART;TZID=Asia/Seoul:' + stamp, 'DTEND;TZID=Asia/Seoul:' + yy + ('0' + mm).slice(-2) + '01T091500',
          'SUMMARY:이번 달 내 운세 확인하기',
          'DESCRIPTION:사플릭스에서 이번 달 흐름과 오늘 운세를 확인해 보세요. https://free-saju.kro.kr/',
          'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:이번 달 내 운세 확인하기', 'TRIGGER:PT0S', 'END:VALARM',
          'END:VEVENT');
      }
      if (window.SAFLEX_EVENT) window.SAFLEX_EVENT('monthly_alarm_download', {});
      lines.push('END:VCALENDAR');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }));
      a.download = '매달-운세-알림.ics';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });
  }

  /* 전문 상담 수요 측정: 연락처 없이 고정 이름 카운터만 한 번 세요 */
  var consultBtn = $('consultDemandBtn');
  if (consultBtn) {
    var doneAlready = false;
    try { doneAlready = localStorage.getItem('saju-consult-demand') === '1'; } catch (e) {}
    if (doneAlready) consultBtn.textContent = '✓ 상담 수요를 남겨 주셨어요';
    consultBtn.addEventListener('click', function () {
      if (doneAlready) return;
      doneAlready = true;
      try { localStorage.setItem('saju-consult-demand', '1'); } catch (e) {}
      if (!navigator.webdriver && !/bot|crawler|spider|headless/i.test(navigator.userAgent || '')) {
        var img = new Image();
        img.referrerPolicy = 'no-referrer';
        img.src = 'https://hits.sh/free-saju.kro.kr/src-consult-demand.svg?view=today-total&label=consult-demand';
      }
      consultBtn.textContent = '✓ 고마워요. 수요가 모이면 상담 연결을 준비할게요';
    });
  }
  var strip = $('todayStrip');
  if (strip) {
    var now = new Date(Date.now() + 9 * 3600000);
    var days = ['일','월','화','수','목','금','토'];
    strip.textContent = now.getUTCFullYear() + '년 ' + (now.getUTCMonth()+1) + '월 ' + now.getUTCDate() + '일 ' + days[now.getUTCDay()] + '요일 · 오늘의 만세력';
  }
})();
