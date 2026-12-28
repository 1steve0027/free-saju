/* 사플릭스 심리 테스트 (zzz110) */
(function () {
  var T = window.SAJU_PSYCH || [], C = window.SITE_CONFIG || {};
  var SITE = 'https://free-saju.kro.kr';
  var $ = function (id) { return document.getElementById(id); };
  var box = $('psyBox');
  if (!box || !T.length) return;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function byId(id) { for (var i = 0; i < T.length; i++) if (T[i].id === id) return T[i]; return null; }
  function iga(w) { var c = w.charCodeAt(w.length - 1); return (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28) ? '이' : '가'; }
  var q = new URLSearchParams(location.search);
  var cur = null, step = 0, picks = [];

  function top() { var y = box.getBoundingClientRect().top + window.pageYOffset - 80; window.scrollTo(0, Math.max(0, y)); }
  function setUrl(t, r) {
    var u = location.pathname + (t ? '?t=' + t + (r ? '&r=' + r : '') : '');
    try { history.replaceState(null, '', u); } catch (e) {}
  }

  function list(invite) {
    cur = null; setUrl('');
    box.innerHTML = (invite || '') + '<div class="psy-list">' + T.map(function (t) {
      return '<button type="button" class="psy-pick" data-t="' + t.id + '"><i aria-hidden="true">' + t.icon + '</i><span><b>' + esc(t.title) + '</b><small>' + esc(t.sub) + ' · 6문항</small></span></button>';
    }).join('') +
      '<a class="psy-pick" href="/#balance"><i aria-hidden="true">⚖️</i><span><b>밸런스 게임</b><small>둘 중 하나만 고른다면? · 40문항</small></span></a></div>';
    box.querySelectorAll('[data-t]').forEach(function (b) { b.addEventListener('click', function () { start(b.getAttribute('data-t')); }); });
  }

  function start(id) {
    cur = byId(id); if (!cur) { list(); return; }
    step = 0; picks = []; setUrl(id); ask(); top();
  }

  function ask() {
    var item = cur.qs[step], n = cur.qs.length;
    box.innerHTML = '<p class="psy-step">' + cur.icon + ' ' + esc(cur.title) + ' · ' + (step + 1) + ' / ' + n + '</p>' +
      '<div class="psy-bar" aria-hidden="true"><span style="width:' + Math.round(step / n * 100) + '%"></span></div>' +
      '<p class="psy-q">' + esc(item[0]) + '</p>' +
      '<div class="psy-opts">' + item[1].map(function (o, i) { return '<button type="button" data-i="' + i + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>' +
      (step ? '<button type="button" class="again" id="psyBack">← 이전 문항</button>' : '<button type="button" class="again" id="psyList">← 다른 테스트 고르기</button>');
    box.querySelectorAll('[data-i]').forEach(function (b) {
      b.addEventListener('click', function () {
        picks[step] = item[1][+b.getAttribute('data-i')][1];
        step++;
        if (step >= n) result(); else ask();
      });
    });
    var back = $('psyBack'); if (back) back.addEventListener('click', function () { step--; picks.length = step; ask(); });
    var ls = $('psyList'); if (ls) ls.addEventListener('click', function () { list(); top(); });
  }

  function winner() {
    var cnt = { a: 0, b: 0, c: 0, d: 0 };
    picks.forEach(function (k) { cnt[k]++; });
    /* 같으면 마지막 두 문항에서 고른 쪽을 먼저 봐요 */
    var best = null;
    ['a', 'b', 'c', 'd'].forEach(function (k) { if (best === null || cnt[k] > cnt[best]) best = k; });
    var ties = ['a', 'b', 'c', 'd'].filter(function (k) { return cnt[k] === cnt[best]; });
    if (ties.length > 1) for (var i = picks.length - 1; i >= 0; i--) if (ties.indexOf(picks[i]) >= 0) return picks[i];
    return best;
  }

  function shareUrl(r) { return SITE + '/psych.html?t=' + cur.id + '&r=' + r; }
  function toast(t) { var el = $('psyToast'); if (el) el.textContent = t; }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast('링크를 복사했어요. 카톡이나 문자에 붙여넣어 보내 보세요.'); }, function () { toast(text); });
    else toast(text);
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

  function result(forced) {
    var r = forced || winner(), R = cur.res[r];
    setUrl(cur.id, r);
    box.innerHTML = '<div class="psy-res">' +
      '<p class="psy-step">' + cur.icon + ' ' + esc(cur.title) + '</p>' +
      '<div class="emoji" aria-hidden="true">' + R[0] + '</div>' +
      '<h2>' + esc(R[1]) + '</h2><p class="one">' + esc(R[2]) + '</p><p>' + esc(R[3]) + '</p>' +
      '<ul>' + R[4].map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<p class="hint">재미로 보는 심리 테스트예요. 진단이 아니에요.</p></div>' +
      '<div class="psy-actions">' +
      '<button class="btn full kakao" type="button" id="psyShare"><img class="ktalk" src="icons/kakaotalk.png" width="34" height="34" alt=""><span>카톡으로 친구에게 보내기</span></button>' +
      '<button class="btn ghost full" type="button" id="psyCopy">링크 복사하기</button>' +
      '<p class="toast" id="psyToast" role="status"></p>' +
      '<button class="btn ghost full" type="button" id="psyRe">이 테스트 다시 하기</button>' +
      '<button class="btn ghost full" type="button" id="psyOther">다른 심리 테스트 하기</button></div>';
    var text = '내 결과는 ' + R[0] + ' ' + R[1] + ', 너는?';
    $('psyShare').addEventListener('click', function () {
      loadKakao(function (ok) {
        if (ok) {
          try {
            window.Kakao.Share.sendDefault({
              objectType: 'feed',
              content: { title: cur.title + ' · ' + R[1], description: R[2] + ' 너는 뭐 나와?', imageUrl: SITE + '/og-psych.jpg', imageWidth: 1200, imageHeight: 630, link: { mobileWebUrl: shareUrl(r), webUrl: shareUrl(r) } },
              buttons: [{ title: '나도 해보기', link: { mobileWebUrl: SITE + '/psych.html?t=' + cur.id + '&utm_source=kakao', webUrl: SITE + '/psych.html?t=' + cur.id + '&utm_source=kakao' } }]
            });
            return;
          } catch (e) {}
        }
        if (navigator.share) { navigator.share({ title: text, text: text, url: shareUrl(r) }).catch(function () {}); return; }
        copy(text + '\n' + shareUrl(r));
      });
    });
    $('psyCopy').addEventListener('click', function () { copy(text + '\n' + shareUrl(r)); });
    $('psyRe').addEventListener('click', function () { start(cur.id); });
    $('psyOther').addEventListener('click', function () { list(); top(); });
    top();
  }

  /* 친구가 보낸 링크(?t=&r=)면 친구 결과를 알려 주고 바로 테스트를 시작할 수 있게 해요 */
  var t0 = byId(q.get('t') || ''), r0 = q.get('r');
  if (t0 && r0 && t0.res[r0]) {
    var R0 = t0.res[r0];
    cur = t0;
    box.innerHTML = '<div class="mbti-invite">친구는 <b>「' + esc(t0.title) + '」</b> 테스트에서 <b>' + R0[0] + ' ' + esc(R0[1]) + '</b>' + iga(R0[1]) + ' 나왔어요. 나는 뭐가 나올까요?</div>' +
      '<button class="btn full" type="button" id="psyGo">나도 해보기</button>' +
      '<button class="again" type="button" id="psyAll">다른 심리 테스트 보기 →</button>';
    $('psyGo').addEventListener('click', function () { start(t0.id); });
    $('psyAll').addEventListener('click', function () { list(); });
  } else if (t0) {
    start(t0.id);
  } else {
    list();
  }
})();
