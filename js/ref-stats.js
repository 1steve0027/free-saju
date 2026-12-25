/* 유입 통계: 첫 방문 세션의 유입 경로만 고정된 이름으로 hits.sh 카운터에 한 번 세요.
 * 이름·생년월일·전체 주소·referrer 원문은 보내지 않아요. 분류는 브라우저 안에서만 해요.
 */
(function () {
  'use strict';
  if (navigator.webdriver || /bot|crawler|spider|preview|headless/i.test(navigator.userAgent || '')) return;
  var KEY = 'saju-ref-counted-v1';
  try {
    if (sessionStorage.getItem(KEY)) return;
  } catch (e) { /* 저장 불가 환경에서는 아래에서 한 번만 시도해요 */ }

  var ALIASES = {
    instagram: 'instagram', ig: 'instagram', insta: 'instagram',
    google: 'google', kakao: 'kakao', kakaotalk: 'kakao', kakao_talk: 'kakao',
    youtube: 'youtube', yt: 'youtube', naver: 'naver', threads: 'threads',
    facebook: 'facebook', fb: 'facebook', x: 'x', twitter: 'x',
    tiktok: 'tiktok', daum: 'daum', bing: 'bing', invite: 'invite', share: 'invite'
  };

  function fromUtm() {
    var q = new URLSearchParams(location.search);
    var raw = (q.get('utm_source') || q.get('ref') || q.get('source') || '').toLowerCase().trim();
    if (ALIASES[raw]) return ALIASES[raw];
    if (raw) return 'other';
    if (q.get('from') !== null && /tti\.html$/i.test(location.pathname)) return 'invite';
    return '';
  }

  function fromReferrer() {
    if (!document.referrer) return '';
    var host;
    try { host = new URL(document.referrer).hostname.toLowerCase(); } catch (e) { return 'other'; }
    if (host === location.hostname) return 'internal';
    if (/(^|\.)instagram\.com$/.test(host)) return 'instagram';
    if (/(^|\.)google\./.test(host)) return 'google';
    if (/(^|\.)(youtube\.com|youtu\.be)$/.test(host)) return 'youtube';
    if (/(^|\.)naver\.com$/.test(host)) return 'naver';
    if (/(^|\.)threads\.(net|com)$/.test(host)) return 'threads';
    if (/(^|\.)(facebook\.com|fb\.com)$/.test(host)) return 'facebook';
    if (/(^|\.)(x\.com|twitter\.com|t\.co)$/.test(host)) return 'x';
    if (/(^|\.)tiktok\.com$/.test(host)) return 'tiktok';
    if (/(^|\.)daum\.net$/.test(host)) return 'daum';
    if (/(^|\.)bing\.com$/.test(host)) return 'bing';
    if (/kakao/.test(host)) return 'kakao';
    return 'other';
  }

  var source = fromUtm() || fromReferrer() || 'direct';
  try { sessionStorage.setItem(KEY, source); } catch (e) {}
  if (source === 'internal') return;

  function count(name) {
    var img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = 'https://hits.sh/free-saju.kro.kr/src-' + name + '.svg?view=today-total&label=' + encodeURIComponent(name);
  }
  count(source);
  /* 릴스·공유 캠페인별 도착 측정: 고정된 캠페인 이름(영문·숫자·하이픈)만 세요. */
  var campaign = (new URLSearchParams(location.search).get('utm_campaign') || '').toLowerCase().trim();
  if (/^[a-z0-9][a-z0-9-]{0,39}$/.test(campaign)) count('campaign-' + campaign);
})();
