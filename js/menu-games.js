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
    sideMenu.inert = !open;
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
  /* 큰 메뉴 6개 + 눌러서 펼치는 서브 메뉴 (어르신도 보기 쉽게 큰 글씨) */
  var MENU_GROUPS = [
    ['<svg class="aic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>', '사주', [['/#form', '내 사주팔자'], ['/newyear.html', '2027 신년운세 (열두 달·삼재)'], ['/#form', '오늘의 운세'], ['/fortune/', '2027 띠별 운세'], ['/fortune/ipchun-2027.html', '2027 입춘, 띠 바뀌는 시각']]],
    ['<svg class="aic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>', '궁합', [['/#matchForm', '두 사람 사주 궁합'], ['/tti.html', '띠 궁합'], ['/group.html', '단톡방 띠 배치도'], ['/#spouseFace', '미래 남편·부인 얼굴']]],
    ['<svg class="aic" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M12 8.5l1 2.1 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z"/></svg>', '타로', [['/?tarot=today#tarot', '오늘의 타로'], ['/?tarot=love#tarot', '연애 타로'], ['/?tarot=money#tarot', '재물 타로'], ['/?tarot=yesno#tarot', 'YES / NO 타로']]],
    ['<svg class="aic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M9 20h6"/></svg>', '이상형 월드컵', [['/#worldcup', '월드컵 골라서 하기 (163개)']]],
    ['<svg class="aic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>', '성격 테스트', [['/mbti.html', '사주로 보는 내 MBTI (16유형)']]],
    ['<svg class="aic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5z"/><path d="M10 9.5a2 2 0 1 1 2.5 1.9c-.4.1-.5.4-.5.8M12 14h.01"/></svg>', '심리 테스트', [['/psych.html?t=love', '연애할 때 나는 어떤 사람?'], ['/psych.html?t=money', '돈 쓰는 습관으로 보는 나'], ['/psych.html?t=rest', '지친 날, 나를 채우는 방법'], ['/psych.html?t=friend', '친구들 사이에서 나는?'], ['/psych.html?t=stress', '스트레스 받을 때 나의 모습'], ['/#balance', '밸런스 게임 (둘 중 하나)']]]
  ];
  var menuList = sideMenu && sideMenu.querySelector('.side-menu-list');
  if (menuList) {
    menuList.classList.add('side-acc');
    menuList.innerHTML = MENU_GROUPS.map(function (g, i) {
      return '<div class="acc-group"><button type="button" class="acc-head" aria-expanded="false" aria-controls="accPanel' + i + '" id="accHead' + i + '">' +
        '<span class="acc-ic" aria-hidden="true">' + g[0] + '</span><b>' + g[1] + '</b><i class="acc-arrow" aria-hidden="true">▾</i></button>' +
        '<div class="acc-panel" id="accPanel' + i + '" role="region" aria-labelledby="accHead' + i + '" hidden>' +
        g[2].map(function (it) { return '<a href="' + it[0] + '">' + it[1] + '</a>'; }).join('') + '</div></div>';
    }).join('');
    menuList.querySelectorAll('.acc-head').forEach(function (h) {
      h.addEventListener('click', function () {
        var open = h.getAttribute('aria-expanded') !== 'true';
        menuList.querySelectorAll('.acc-head').forEach(function (o) {
          o.setAttribute('aria-expanded', 'false'); document.getElementById(o.getAttribute('aria-controls')).hidden = true;
        });
        h.setAttribute('aria-expanded', String(open));
        document.getElementById(h.getAttribute('aria-controls')).hidden = !open;
      });
    });
    /* 같은 페이지 안의 #주소는 메뉴를 닫고 그 칸으로 이동해요 */
    menuList.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var u = new URL(a.getAttribute('href'), location.origin);
        if (u.pathname === location.pathname && u.search === location.search && u.hash) {
          var t = document.getElementById(u.hash.slice(1));
          if (t) { e.preventDefault(); setMenu(false); if (t._openFold) t._openFold();
            var go = function () { var hd = document.querySelector('header.top'); window.scrollTo({ top: Math.max(0, t.getBoundingClientRect().top + window.scrollY - ((hd && hd.offsetHeight) || 60) - 12), behavior: 'auto' }); };
            go(); setTimeout(go, 350); setTimeout(go, 900); /* 위쪽 그림이 늦게 자리를 잡아도 제목이 보이게 한 번 더 맞춰요 */ try { history.replaceState(history.state, '', u.hash); } catch (x) {} }
        }
      });
    });
  }
  if (sideMenu) sideMenu.inert = true;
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

  /* ---------- 공용 ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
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
  function toastMsg(msg) {
    var t = document.getElementById('toast');
    if (t) t.textContent = msg;
  }
  function copyText(text, btn) {
    function done() {
      if (!btn) { toastMsg('복사했어요 ✓'); return; }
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
  var SITE_URL = 'https://free-saju.kro.kr/';
  /* 공유창이 있으면 공유창, 없으면 복사 */
  function shareLink(title, text, url, btn) {
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).catch(function () { /* 취소 무시 */ });
    } else {
      copyText(text + ' ' + url, btn);
    }
  }
  /* 카톡 공유: app.js의 SAJU_KAKAO_SHARE 재사용, 실패하면 공유창/복사 */
  function shareKakao(title, desc, url, btnTitle, btn) {
    var fallback = function () { shareLink(title, desc, url, btn); };
    if (window.SAJU_KAKAO_SHARE) {
      try {
        if (window.SAJU_KAKAO_SHARE(title, desc, url, btnTitle, fallback)) return;
      } catch (e) { /* 아래로 */ }
    }
    fallback();
  }
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
  }

  /* ---------- 뒤로가기(history) 관리 ----------
   * 게임 화면으로 이동할 때마다 history 항목을 쌓아, 브라우저 뒤로가기가
   * 사이트 밖으로 나가지 않고 이전 게임 화면으로 돌아오게 한다.
   * popstate 복원에서는 절대 다시 push하지 않아 무한 루프가 없다. */
  var navStack = [], navPos = -1, suppressHashUntil = 0;
  function navUrl(hash) {
    return location.pathname + location.search + (hash || location.hash || '');
  }
  function navPush(entry, hash) {
    navStack = navStack.slice(0, navPos + 1);
    navStack.push(entry);
    navPos++;
    try { history.pushState({ sg: navPos }, '', navUrl(hash)); } catch (e) { /* 무시 */ }
  }
  function navReplace(entry, hash) {
    if (navPos < 0) { navPush(entry, hash); return; }
    navStack[navPos] = entry;
    try { history.replaceState({ sg: navPos }, '', navUrl(hash)); } catch (e) { /* 무시 */ }
  }
  /* 같은 화면 안에서 상태만 바뀔 때(대결 진행 등) 스냅샷 갱신 */
  function navUpdate(entry) {
    if (navPos >= 0 && navStack[navPos] && navStack[navPos].kind === entry.kind) {
      navStack[navPos] = entry;
    }
  }
  function navCurrent() { return navPos >= 0 ? navStack[navPos] : null; }
  window.addEventListener('popstate', function (e) {
    var cpModal = document.getElementById('cpModal');
    if (cpModal && !cpModal.hidden) return; /* 쿠팡 팝업 뒤로 가기는 app.js가 처리 */
    if (!navStack.length) return;
    var st = e.state;
    if (!st || typeof st.sg !== 'number') {
      /* 주소창 해시만 바꿔 공유 링크로 들어온 경우: hashchange가 처리하게 둔다.
         단, 지금 화면과 같은 해시면 공유 링크 첫 진입에서 뒤로 간 것이므로 아래로. */
      var cur0 = navCurrent(), h0 = location.hash || '';
      var wm0 = /^#worldcup-([a-z0-9-]+)$/.exec(h0);
      var bm0 = /^#balance-([a-z]+)(?:=([01]{10}))?$/.exec(h0);
      if (wm0 && !(cur0 && cur0.id === wm0[1])) return;
      if (bm0 && !(cur0 && cur0.snapshot && BAL_SLUGS[cur0.snapshot.cat] === bm0[1])) return;
    }
    suppressHashUntil = Date.now() + 400;
    if (st && typeof st.sg === 'number' && navStack[st.sg]) {
      navPos = st.sg;
      restoreScreen(navStack[navPos]);
    } else if (navPos <= 0) {
      /* 쌓은 항목보다 더 뒤로 간 경우: 게임 첫 화면으로 되돌리고,
         다음 뒤로가기부터는 평소대로 사이트를 나간다. */
      navPos = -1;
      closePopupEl();
      if (wcStage) wcList({ push: false });
      if (balStage) balHome({ push: false });
    }
    /* navPos>0인데 state가 없으면 메뉴 앵커 등으로 생긴 항목이라 화면 유지 */
  });
  function restoreScreen(entry) {
    if (!entry) return;
    if (entry.kind !== 'wc-popup') closePopupEl();
    switch (entry.kind) {
      case 'wc-list': wcList({ push: false }); break;
      case 'wc-rank': wcRanking(entry.id, { push: false }); break;
      case 'wc-popup':
        restoreScreen(entry.under || { kind: 'wc-list' });
        wcRoundPopup(entry.id, { push: false, under: entry.under });
        break;
      case 'wc-battle':
        wc = {
          game: entry.snapshot.game, pool: entry.snapshot.pool.slice(),
          next: entry.snapshot.next.slice(), idx: entry.snapshot.idx,
          rank: entry.snapshot.rank.slice(),
          history: entry.snapshot.history.map(function (h) {
            return { pool: h.pool.slice(), next: h.next.slice(), idx: h.idx, rank: h.rank.slice() };
          })
        };
        wcRender();
        break;
      case 'wc-winner':
        wcWinnerRender(entry.game, entry.winner, entry.rank);
        break;
      case 'bal-home': balHome({ push: false }); break;
      case 'bal-play':
        bal = { cat: entry.snapshot.cat, qs: entry.snapshot.qs.slice(), idx: entry.snapshot.idx, answers: entry.snapshot.answers.slice(), compare: entry.snapshot.compare || null };
        balRender();
        break;
      case 'bal-result':
        bal = { cat: entry.snapshot.cat, qs: entry.snapshot.qs.slice(), idx: entry.snapshot.idx, answers: entry.snapshot.answers.slice(), compare: entry.snapshot.compare || null };
        balResultRender();
        break;
    }
  }

  /* ---------- 이상형 월드컵 ---------- */
  var WORLDCUPS = window.getWorldcups ? window.getWorldcups() : [];
  var PHOTO_CREDITS = window.WORLDCUP_PHOTO_CREDITS || {};
  var wcDataReady = !!window.getWorldcups, wcDataLoading = null;
  function wcLoadData() {
    if (wcDataReady) return Promise.resolve();
    if (wcDataLoading) return wcDataLoading;
    var q = '';
    try { q = new URL(document.currentScript.src).search; } catch (e) {}
    var files = ['js/worldcup-data3.js', 'js/worldcup-data2.js', 'js/worldcup-data.js'];
    wcDataLoading = files.reduce(function (p, f) {
      return p.then(function () {
        return new Promise(function (resolve, reject) {
          var sc = document.createElement('script');
          sc.src = f + q; sc.onload = resolve; sc.onerror = reject;
          document.head.appendChild(sc);
        });
      });
    }, Promise.resolve()).then(function () {
      WORLDCUPS = window.getWorldcups ? window.getWorldcups() : [];
      PHOTO_CREDITS = window.WORLDCUP_PHOTO_CREDITS || {};
      wcDataReady = true;
    });
    return wcDataLoading;
  }
  function wcInit() {
    if (!wcStage) return;
    var m = /^#worldcup-([a-z0-9-]+)$/.exec(location.hash || '');
    if (m && wcById(m[1])) wcDetail(m[1]);
    else wcList({ push: false });
  }
  function wcEnsure() {
    if (!wcStage) return Promise.resolve();
    if (wcDataReady) { if (!wcStage.innerHTML) wcInit(); return Promise.resolve(); }
    if (!wcStage.innerHTML) wcStage.innerHTML = '<p class="hint" style="text-align:center;padding:24px">월드컵 불러오는 중이에요…</p>';
    return wcLoadData().then(wcInit).catch(function () {
      wcStage.innerHTML = '<p class="hint" style="text-align:center;padding:24px">월드컵을 불러오지 못했어요. 새로고침해 주세요.</p>';
    });
  }
  var wcStage = document.getElementById('wcStage'), wc = null;
  var wcQuery = '', wcCat = '전체', wcVisible = 4;
  var WC_CATS = ['전체', '연애', '엔터', '음식', '여행', '동물·식물', '문화·여가', '운세·성격', '라이프'];
  var PERSON_GAMES = ['idol','male-idol','female-actor','male-actor','girl-group','boy-group','female-solo','male-solo','band','hiphop','trot','comedian','variety','drama-male-char','drama-female-char','hollywood-actress','hollywood-actor','soccer-player','baseball-player','basketball-player','golfer','movie-director','classic-singer','idol-gen2'];
  var WC_PAGE = 12; /* 더보기 한 번에 늘리는 개수 (월드컵이 많아져도 단계적) */

  function wcById(id) {
    return WORLDCUPS.filter(function (w) { return w.id === id; })[0] || null;
  }
  function wcUnit(game) { return game && PERSON_GAMES.indexOf(game.id) > -1 ? '명' : '개'; }
  function roundName(n) { return n === 2 ? '결승' : n === 4 ? '준결승' : n + '강'; }
  function wcLog(id) { try { return JSON.parse(localStorage.getItem('wc-playlog-' + id) || '[]'); } catch (e) { return []; } }
  function wcWins(id) { try { return JSON.parse(localStorage.getItem('wc-wins-' + id) || '{}'); } catch (e) { return {}; } }

  /* 사진: Wikimedia URL 유지. 목록은 lazy, 대결 화면은 바로 불러온다.
     깨지면 이름+✨ 대체 카드로 바꾼다. */
  function wcThumb(url, width) {
    if (!url) return url;
    if (/(?:upload|thumb)\.wikimedia\.org/.test(url)) {
      if (/\/\d+px-/.test(url)) return url.replace(/\/\d+px-/, '/' + width + 'px-');
      var m = /^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/)([0-9a-f]\/[0-9a-f]{2}\/)([^/?#]+)$/.exec(url);
      if (m) return m[1] + 'thumb/' + m[2] + m[3] + '/' + width + 'px-' + m[3];
      return url;
    }
    if (/images\.pexels\.com/.test(url)) {
      var u = url.replace(/([?&])w=\d+/, '$1w=' + width).replace(/([?&])h=\d+&?/, '$1');
      if (!/[?&]w=/.test(u)) u += (u.indexOf('?') > -1 ? '&' : '?') + 'w=' + width;
      return u;
    }
    if (/images\.unsplash\.com/.test(url)) return url.replace(/([?&])w=\d+/, '$1w=' + width);
    return url;
  }
  function wcImg(item, cls, eager, width) {
    return '<img class="' + cls + '" src="' + esc(wcThumb(item.img, width || (eager ? 500 : 330))) + '" alt="' + esc(item.t) + ' 사진" data-fallback="' + esc(item.t) + '"' +
      ' loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async"' +
      (eager ? ' fetchpriority="high"' : '') + '>';
  }
  function wcVisual(item, cls, eager) {
    return item.img ? wcImg(item, cls, eager) : '<span class="' + cls + '">' + esc(item.e) + '</span>';
  }
  function bindImgFallback(root) {
    if (!root) return;
    root.querySelectorAll('img[data-fallback]').forEach(function (img) {
      function fail() {
        if (!img.parentNode) return;
        var span = document.createElement('span');
        span.className = img.className + ' pk-img-fallback';
        span.textContent = '✨ ' + (img.getAttribute('data-fallback') || '');
        img.parentNode.replaceChild(span, img);
      }
      img.addEventListener('error', fail);
      if (img.complete && img.naturalWidth === 0 && img.src) fail();
    });
  }
  function preloadImg(item) {
    if (!item || !item.img) return;
    var im = new Image();
    im.decoding = 'async';
    im.src = wcThumb(item.img, 500);
  }

  /* Wikimedia 파일 페이지 주소: 이미지 URL에서 파일명 추출 */
  function commonsFileUrl(img) {
    var m = /(?:upload|thumb)\.wikimedia\.org\/wikipedia\/([a-z-]+)\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/?#]+)/.exec(img || '');
    if (!m) return '';
    return m[1] === 'commons'
      ? 'https://commons.wikimedia.org/wiki/File:' + m[2]
      : 'https://' + m[1] + '.wikipedia.org/wiki/File:' + m[2];
  }
  function licenseUrl(license) {
    var m = /^CC BY (3\.0|4\.0)$/.exec(license || '');
    return m ? 'https://creativecommons.org/licenses/by/' + m[1] + '/deed.ko' : '';
  }
  /* 사진 출처 접이식 + (아이돌이면) 비공식 팬 콘텐츠 안내.
     이 게임 화면에는 광고를 붙이지 않는다. */
  function wcFooterHtml(game) {
    var html = '';
    if (PERSON_GAMES.indexOf(game.id) > -1) {
      html += '<p class="pk-fan-notice">이 게임은 소속사·아티스트와 무관한 비공식 팬 콘텐츠예요. ' +
        '사진 삭제 등 요청은 인스타그램 <a href="https://www.instagram.com/saju.narakr/" target="_blank" rel="noopener">@saju.narakr</a> DM으로 보내 주세요.</p>';
    }
    var withImg = game.items.filter(function (it) { return it.img; });
    if (withImg.length) {
      var rows = withImg.map(function (it) {
        var c = (game.id === 'idol' && PHOTO_CREDITS[it.t]) || {};
        var fileUrl = commonsFileUrl(it.img);
        var pexelsId = /images\.pexels\.com\/photos\/(\d+)\//.exec(it.img || '');
        var origUrl = fileUrl || (pexelsId ? 'https://www.pexels.com/photo/' + pexelsId[1] + '/' : it.src);
        var orig = origUrl ? ' · <a href="' + esc(origUrl) + '" target="_blank" rel="noopener">원본 페이지</a>' : '';
        if (c.author || c.license) {
          var author = c.author ? esc(c.author) : '작가는 원본 페이지에서 확인';
          var lic;
          if (!c.license) lic = '라이선스 미확인 — 원본 페이지에서 확인';
          else if (licenseUrl(c.license)) lic = '<a href="' + licenseUrl(c.license) + '" target="_blank" rel="noopener">' + esc(c.license) + '</a>';
          else lic = esc(c.license) + ' (버전은 원본 페이지에서 확인)';
          return '<li><b>' + esc(it.t) + '</b> — ' + author + ' · ' + lic + orig + '</li>';
        }
        var host = /images\.unsplash\.com/.test(it.img) ? 'Unsplash'
          : /images\.pexels\.com/.test(it.img) ? 'Pexels'
          : /upload\.wikimedia\.org/.test(it.img) ? 'Wikimedia Commons' : '외부 이미지';
        var credit = host === 'Pexels' ? 'Pexels License · 작가는 원본 페이지에서 확인'
          : host === 'Unsplash' ? 'Unsplash License · 작가는 원본 페이지에서 확인'
          : '작가·라이선스는 원본 페이지에서 확인';
        return '<li><b>' + esc(it.t) + '</b> — ' + host + ' · ' + credit + orig + '</li>';
      }).join('');
      html += '<details class="pk-credits"><summary>사진 출처</summary>' +
        '<p>사진은 Wikimedia Commons·Unsplash·Pexels 등에서 가져왔고, 화면 표시에 맞게 잘려 보일 수 있어요. 작가·라이선스는 원본 페이지에서 확인해 주세요.</p>' +
        '<ul>' + rows + '</ul></details>';
    }
    return html;
  }

  /* 행운템 우승 시 쿠팡 연결: config 상품에서 같은 상품 찾기 */
  var LUCKY_ALIAS = {
    '공기정화 식물': '공기정화 식물 화분',
    '무드등': '무드등 · 캔들 워머',
    '다이어리': '다이어리 · 플래너',
    '탁상시계': '화이트 무드 탁상시계',
    '미니 어항': '미니 어항 · 수경 재배',
    '수면 안대': '수면 안대 · 베개',
    '텀블러': '스테인리스 텀블러'
  };
  function normName(s) { return String(s || '').replace(/[\s·・]/g, ''); }
  function findCoupangProduct(candidateName) {
    var cfg = window.SITE_CONFIG && window.SITE_CONFIG.coupang;
    if (!cfg || !cfg.products) return null;
    var all = [];
    Object.keys(cfg.products).forEach(function (k) {
      (cfg.products[k] || []).forEach(function (p) { all.push(p); });
    });
    var target = LUCKY_ALIAS[candidateName] || candidateName;
    var exact = all.filter(function (p) { return normName(p.title) === normName(target); })[0];
    if (exact) return exact;
    var nt = normName(target), best = null;
    all.forEach(function (p) {
      var np = normName(p.title);
      if (np && (np.indexOf(nt) > -1 || nt.indexOf(np) > -1)) {
        if (!best || np.length > normName(best.title).length) best = p;
      }
    });
    return best;
  }
  function coupangHtml(game, winner) {
    var shopGames = ['lucky','couple-gift','appliance','plant','car','fashion'];
    if (shopGames.indexOf(game.id) < 0) return '';
    var cfg = window.SITE_CONFIG && window.SITE_CONFIG.coupang;
    if (!cfg) return '';
    var isLink = function (u) { return /^https:\/\/link\.coupang\.com\//.test(u || ''); };
    var p = findCoupangProduct(winner.t);
    var gl = (cfg.gameLinks || {})[game.id];
    if (!p || !isLink(p.url)) {
      /* R-3 일반 검색 링크 금지: 간편 링크가 있으면 그걸, 없으면 가까운 행운템으로 */
      if (gl && isLink(gl.url)) {
        return '<div class="cp-inline pk-coupang"><p class="disc cp-inline-disc">' + esc(cfg.disclosure || '') + '</p><a href="' + esc(gl.url) + '" target="_blank" rel="sponsored nofollow noopener">' +
          '<span class="cp-inline-tag">광고</span>' +
          '<span class="cp-inline-text"><b>우승 · ' + esc(winner.t) + '</b>' +
          '<small>' + esc(gl.title || winner.t) + ' 쿠팡에서 보기</small></span>' +
          '<span class="cp-inline-go">쿠팡 가격 보기 →</span></a></div>';
      }
      p = (gl && gl.fallback && findCoupangProduct(gl.fallback)) || p;
    }
    if (!p || !isLink(p.url)) {
      if (!isLink(cfg.popupLink)) return '';
      p = { title: winner.t, desc: '행운템 쿠팡에서 보기', url: cfg.popupLink, image: '' };
    }
    return '<div class="cp-inline pk-coupang"><p class="disc cp-inline-disc">' + esc(cfg.disclosure || '') + '</p><a href="' + esc(p.url) + '" target="_blank" rel="sponsored nofollow noopener">' +
      '<span class="cp-inline-tag">광고</span>' +
      (p.image ? '<span class="cp-thumb-wrap"><img class="cp-thumb-sm" src="' + esc(p.image) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"><span class="img-ref">이미지는 참고용</span></span>' : '') +
      '<span class="cp-inline-text"><b>우승 · ' + esc(winner.t) + '</b>' +
      '<small>' + esc(p.title) + (p.desc ? ' · ' + esc(p.desc) : '') + '</small></span>' +
      '<span class="cp-inline-go">쿠팡 가격 보기 →</span></a></div>';
  }
  function wcShareUrl(id) { return SITE_URL + '#worldcup-' + id; }
  function wcShare(id, btn, winnerName) {
    var w = wcById(id);
    if (!w) return;
    var text = winnerName
      ? '내 우승은 ' + winnerName + '! 너는? (' + w.title + ')'
      : w.title + ' — 사플릭스';
    shareLink(w.title, text, wcShareUrl(id), btn);
  }
  function wcShareKakao(id, btn, winnerName) {
    var w = wcById(id);
    if (!w) return;
    var title = winnerName ? '내 우승은 ' + winnerName + '! 너는?' : w.title;
    shareKakao(title, w.title, wcShareUrl(id), '월드컵 하기', btn);
  }

  function wcInitialVisible() {
    return (wcQuery || wcCat !== '전체') ? 24 : 4;
  }
  function wcOrdered(list) {
    if (wcQuery || wcCat !== '전체') return list;
    var photo = list.filter(function (w) { return w.items.some(function (it) { return it.img; }); });
    if (photo.length <= 4) return list;
    var now = new Date();
    var day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    /* 오늘의 네 개: 서로 다른 분류에서 하나씩, 날짜마다 교체 (W-5) */
    var cats = WC_CATS.filter(function (c) {
      return c !== '전체' && photo.some(function (w) { return w.cat === c; });
    });
    photo.forEach(function (w) { if (cats.indexOf(w.cat) < 0) cats.push(w.cat); });
    /* 이상형 월드컵이니 제목에 '이상형'이 들어간 사람 월드컵 두 개를 먼저,
       나머지 두 칸은 날짜마다 다른 분류에서 하나씩 (zzz110) */
    var ideal = photo.filter(function (w) { return /이상형/.test(w.title); });
    var featured = [];
    for (var k = 0; k < 2 && k < ideal.length; k++) {
      var ip = ideal[(day + k * Math.max(1, Math.floor(ideal.length / 2))) % ideal.length];
      if (featured.indexOf(ip) < 0) featured.push(ip);
    }
    for (var i = 0; featured.length < 4 && i < cats.length * 2; i++) {
      var inCat = photo.filter(function (w) { return w.cat === cats[(day + i) % cats.length] && featured.indexOf(w) < 0 && !/이상형/.test(w.title); });
      if (!inCat.length) continue;
      featured.push(inCat[(day + i * 7) % inCat.length]);
    }
    return featured.concat(list.filter(function (w) { return featured.indexOf(w) < 0; }));
  }
  function moveGameAds(personGame) {
    var before = document.getElementById('cpBeforeGames');
    var after = document.getElementById('cpAfterGames');
    var wcSec = document.getElementById('worldcup');
    var balSec = document.getElementById('balance');
    if (!before || !after || !wcSec || !balSec || !balSec.parentNode) return;
    if (personGame) {
      balSec.parentNode.insertBefore(before, balSec.nextSibling);
      balSec.parentNode.insertBefore(after, before.nextSibling);
    } else {
      wcSec.parentNode.insertBefore(before, wcSec);
      wcSec.parentNode.insertBefore(after, balSec);
    }
  }
  function wcList(opts) {
    opts = opts || {};
    wc = null;
    moveGameAds(false);
    closePopupEl();
    if (opts.push) navPush({ kind: 'wc-list' }, '#worldcup');
    var cats = WC_CATS.filter(function (c) {
      return c === '전체' || WORLDCUPS.some(function (w) { return w.cat === c; });
    });
    WORLDCUPS.forEach(function (w) { if (cats.indexOf(w.cat) < 0) cats.push(w.cat); });
    var filtered = WORLDCUPS.filter(function (w) {
      if (wcCat !== '전체' && w.cat !== wcCat) return false;
      if (!wcQuery) return true;
      var hay = w.title + w.desc + w.tags + w.items.map(function (it) { return it.t; }).join(' ');
      return hay.indexOf(wcQuery) > -1;
    });
    filtered = wcOrdered(filtered);
    var visible = filtered.slice(0, wcVisible);
    var cards = visible.map(function (w) {
      var a = w.items[0], b = w.items[1], plays = wcLog(w.id).length;
      return '<article class="pk-card" data-start="' + esc(w.id) + '">' +
        '<div class="pk-thumb"><i style="background:' + a.g + '">' + (a.img ? wcImg(a, '', false) : esc(a.e)) + '</i>' +
        '<i style="background:' + b.g + '">' + (b.img ? wcImg(b, '', false) : esc(b.e)) + '</i></div>' +
        '<div class="pk-names"><span>' + esc(a.t) + '</span><span>' + esc(b.t) + '</span></div>' +
        '<div class="pk-body"><h3>' + esc(w.title) + '</h3><p>' + esc(w.desc) + '</p>' +
        '<p class="pk-meta">후보 ' + w.items.length + wcUnit(w) + (plays ? ' · 플레이 ' + plays + '회' : '') + '</p>' +
        '<div class="pk-btns"><button type="button" class="pk-start pk-start-label" data-go="1" aria-label="' + esc(w.title) + ' 시작하기">▶ 시작하기</button>' +
        '<button type="button" class="pk-rank-btn" data-rank="' + esc(w.id) + '">☰ 랭킹</button>' +
        '<button type="button" class="pk-share" data-share="' + esc(w.id) + '">↗ 공유</button></div></div></article>';
    }).join('');
    var moreBtn = '';
    if (filtered.length > wcVisible) {
      var remain = filtered.length - wcVisible;
      var label = remain <= WC_PAGE
        ? '전체 ' + filtered.length + '개 보기'
        : '더 보기 (' + wcVisible + ' / ' + filtered.length + '개)';
      moreBtn = '<p class="pk-more"><button type="button" class="pk-more-btn" id="wcMore">' + label + '</button></p>';
    } else if (wcVisible > wcInitialVisible() && filtered.length > wcInitialVisible()) {
      moreBtn = '<p class="pk-more"><button type="button" class="pk-more-btn" id="wcFold">접기</button></p>';
    }
    wcStage.innerHTML = '<div class="pk-board">' +
      '<div class="pk-filters">' +
      '<div class="pk-tabs pk-cat-tabs" role="group" aria-label="월드컵 주제">' + cats.map(function (c) {
        return '<button type="button" data-cat="' + esc(c) + '" aria-pressed="' + (c === wcCat) + '" class="' + (c === wcCat ? 'on' : '') + '">' + esc(c) + '</button>';
      }).join('') + '</div>' +
      '<form class="pk-search" id="wcSearchForm"><input type="search" id="wcSearch" placeholder="월드컵 제목 또는 후보 이름으로 검색하세요." value="' + esc(wcQuery) + '" aria-label="월드컵 검색"><button type="submit">검색</button></form></div>' +
      (cards ? '<div class="pk-grid">' + cards + '</div>' + moreBtn
        : '<p class="pk-empty">찾는 월드컵이 없어요. 다른 단어로 검색해 보세요.</p>') +
      '</div>';
    bindImgFallback(wcStage);
    wcStage.querySelectorAll('[data-cat]').forEach(function (b) {
      b.addEventListener('click', function () {
        wcCat = b.dataset.cat;
        wcVisible = wcInitialVisible();
        wcList({ push: false });
      });
    });
    document.getElementById('wcSearchForm').addEventListener('submit', function (e) {
      e.preventDefault();
      wcQuery = document.getElementById('wcSearch').value.trim();
      wcVisible = wcInitialVisible();
      wcList({ push: false });
    });
    var more = document.getElementById('wcMore');
    if (more) more.addEventListener('click', function () { wcVisible += WC_PAGE; wcList({ push: false }); });
    var fold = document.getElementById('wcFold');
    if (fold) fold.addEventListener('click', function () { wcVisible = wcInitialVisible(); wcList({ push: false }); });
    wcStage.querySelectorAll('.pk-card').forEach(function (card) {
      function start() { wcRoundPopup(card.dataset.start, { under: { kind: 'wc-list' } }); }
      card.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('button') && !e.target.closest('[data-go]')) return;
        start();
      });
    });
    wcStage.querySelectorAll('[data-rank]').forEach(function (b) {
      b.addEventListener('click', function () { wcRanking(b.dataset.rank); });
    });
    wcStage.querySelectorAll('[data-share]').forEach(function (b) {
      b.addEventListener('click', function () { wcShare(b.dataset.share, b); });
    });
  }

  function wcRanking(id, opts) {
    opts = opts || {};
    var w = wcById(id);
    if (!w) { wcList({ push: false }); return; }
    if (opts.push !== false) navPush({ kind: 'wc-rank', id: id }, '#worldcup-' + id);
    var wins = wcWins(id);
    var sorted = w.items.slice().sort(function (a, b) { return (wins[b.t] || 0) - (wins[a.t] || 0); });
    var rows = '', prevWins = null, prevRank = 0;
    sorted.forEach(function (it, i) {
      var n = wins[it.t] || 0;
      var rank = (n === prevWins) ? prevRank : i + 1;
      prevWins = n; prevRank = rank;
      var tied = sorted.filter(function (x) { return (wins[x.t] || 0) === n; }).length > 1 && n > 0;
      rows += '<li><span>' + (tied ? '공동 ' : '') + rank + '위</span><b>' + esc(it.e) + ' ' + esc(it.t) +
        (PERSON_GAMES.indexOf(w.id) > -1 && it.d ? ' <small class="pk-rank-sub">' + esc(it.d) + '</small>' : '') +
        '</b><small>우승 ' + n + '회</small></li>';
    });
    wcStage.innerHTML = '<div class="pk-board pk-page"><button type="button" class="pk-back" id="wcBack">← 이전으로</button>' +
      '<h3>' + esc(w.title) + ' 랭킹</h3><p class="pk-sub">이 기기에서 플레이한 우승 횟수 기준이에요.</p>' +
      '<ol class="pk-rank-list">' + rows + '</ol>' +
      '<div class="pk-btns center"><button type="button" class="pk-start" id="wcRankStart">▶ 시작하기</button>' +
      '<button type="button" class="pk-share" id="wcRankShare">↗ 공유</button></div>' +
      wcFooterHtml(w) + '</div>';
    document.getElementById('wcBack').addEventListener('click', function () {
      if (navPos > 0) history.back(); else wcList({ push: false });
    });
    document.getElementById('wcRankStart').addEventListener('click', function () {
      wcRoundPopup(id, { under: { kind: 'wc-rank', id: id } });
    });
    document.getElementById('wcRankShare').addEventListener('click', function () { wcShare(id, this); });
  }

  var popupKeyHandler = null;
  function closePopupEl() {
    var old = document.getElementById('wcPopup');
    if (old) old.remove();
    if (popupKeyHandler) { document.removeEventListener('keydown', popupKeyHandler); popupKeyHandler = null; }
  }
  function wcRoundPopup(id, opts) {
    opts = opts || {};
    var w = wcById(id);
    if (!w) return;
    closePopupEl();
    var under = opts.under || { kind: 'wc-list' };
    if (opts.push !== false) navPush({ kind: 'wc-popup', id: id, under: under }, '#worldcup-' + id);
    var pop = document.createElement('div');
    pop.id = 'wcPopup'; pop.className = 'pk-popup-back';
    var maxRound = Math.min(64, Math.pow(2, Math.floor(Math.log2(w.items.length))));
    pop.innerHTML = '<div class="pk-popup" role="dialog" aria-modal="true" aria-label="' + esc(w.title) + ' 시작">' +
      '<button type="button" class="pk-popup-x" aria-label="닫기">×</button>' +
      '<div class="pk-trophy">🏆</div><h3>' + esc(w.title) + '</h3><p>' + esc(w.desc) + '</p>' +
      '<div class="pk-round-box"><label for="wcRoundSel">총 라운드를 선택하세요.</label>' +
      '<select id="wcRoundSel">' + [64, 32, 16, 8, 4].filter(function (n) { return n <= w.items.length; }).map(function (n) {
        return '<option value="' + n + '"' + (n === Math.min(32, maxRound) ? ' selected' : '') + '>' + n + '강</option>';
      }).join('') + '</select>' +
      '<p id="wcRoundInfo"></p></div>' +
      '<div class="pk-popup-btns"><button type="button" class="pk-go" id="wcGo">시작하기</button>' +
      '<button type="button" class="pk-list-btn" id="wcToList">이상형 월드컵 목록</button></div>' +
      wcFooterHtml(w) + '</div>';
    document.body.appendChild(pop);
    moveGameAds(PERSON_GAMES.indexOf(w.id) > -1);
    var sel = pop.querySelector('#wcRoundSel'), info = pop.querySelector('#wcRoundInfo');
    function upd() {
      var n = +sel.value, unit = wcUnit(w);
      info.textContent = n >= w.items.length
        ? '총 ' + w.items.length + unit + ' 후보 전원이 대결합니다.'
        : '총 ' + w.items.length + unit + ' 후보 중 무작위 ' + n + unit + '이 대결합니다.';
    }
    sel.addEventListener('change', upd); upd();
    function close() {
      var cur = navCurrent();
      if (cur && cur.kind === 'wc-popup') history.back(); /* popstate가 이전 화면 복원 */
      else closePopupEl();
    }
    popupKeyHandler = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', popupKeyHandler);
    pop.addEventListener('click', function (e) { if (e.target === pop) close(); });
    pop.querySelector('.pk-popup-x').addEventListener('click', close);
    pop.querySelector('#wcToList').addEventListener('click', function () {
      closePopupEl();
      navReplace({ kind: 'wc-list' }, '#worldcup');
      wcList({ push: false });
      scrollToId('worldcup');
    });
    pop.querySelector('#wcGo').addEventListener('click', function () {
      var n = +sel.value;
      closePopupEl();
      wcStart(w, n, { replace: true });
      holdAt('wcStage');
    });
    pop.querySelector('#wcGo').focus({ preventScroll: true });
  }
  /* 사진이 늦게 열려 밀려도 위치 유지 (W-3) */
  function holdAt(id) {
    scrollToId(id);
    var n = 0, t = setInterval(function () { scrollToId(id); if (++n >= 8) clearInterval(t); }, 150);
    ['touchstart', 'wheel', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, function () { clearInterval(t); }, { once: true, passive: true });
    });
  }
  /* 공유 링크 진입: 팝업 전에 월드컵 위치로 스크롤 */
  function wcDetail(id) {
    wcList({ push: false });
    holdAt('wcStage');
    wcRoundPopup(id, { under: { kind: 'wc-list' } });
  }

  function wcSnapshot() {
    return {
      game: wc.game, pool: wc.pool.slice(), next: wc.next.slice(),
      idx: wc.idx, rank: wc.rank.slice(),
      history: wc.history.map(function (h) {
        return { pool: h.pool.slice(), next: h.next.slice(), idx: h.idx, rank: h.rank.slice() };
      })
    };
  }
  function wcStart(w, n, opts) {
    opts = opts || {};
    try {
      var log = wcLog(w.id); log.push(Date.now());
      localStorage.setItem('wc-playlog-' + w.id, JSON.stringify(log.slice(-200)));
    } catch (e) { /* 무시 */ }
    wc = { game: w, pool: shuffle(w.items).slice(0, n), next: [], idx: 0, rank: [], history: [] };
    var entry = { kind: 'wc-battle', id: w.id, snapshot: wcSnapshot() };
    if (opts.replace) navReplace(entry, '#worldcup-' + w.id);
    else navPush(entry, '#worldcup-' + w.id);
    wcRender();
  }
  function wcCard(item, side) {
    var sub = (PERSON_GAMES.indexOf(wc.game.id) > -1 && item.d)
      ? '<small class="pk-vs-sub">' + esc(item.d) + '</small>' : '';
    return '<button type="button" class="pk-vs-card" data-side="' + side + '" style="background:' + item.g + '">' +
      wcVisual(item, item.img ? 'pk-vs-img' : 'pk-vs-emoji', true) +
      '<span class="pk-vs-name">' + esc(item.t) + sub +
      (item.ref ? '<small class="pk-ref">연상 이미지</small>' : '') + '</span></button>';
  }
  function wcRender() {
    if (!wc) return;
    moveGameAds(PERSON_GAMES.indexOf(wc.game.id) > -1);
    if (wc.pool.length === 1 && wc.idx === 0) { wcFinish(); return; }
    navUpdate({ kind: 'wc-battle', id: wc.game.id, snapshot: wcSnapshot() });
    var a = wc.pool[wc.idx], b = wc.pool[wc.idx + 1];
    var no = wc.idx / 2 + 1, total = wc.pool.length / 2;
    wcStage.innerHTML = '<div class="pk-battle">' +
      '<div class="pk-battle-head"><b>' + esc(wc.game.title) + '</b><span>' + roundName(wc.pool.length) + '&nbsp;&nbsp;' + no + '/' + total + '</span></div>' +
      '<div class="pk-vs" id="pkVs">' + wcCard(a, 0) + '<div class="pk-vs-mark">VS</div>' + wcCard(b, 1) + '</div>' +
      '<p class="pk-quit">' +
      (wc.history.length ? '<button type="button" id="wcUndo">← 이전으로</button>' : '') +
      '<button type="button" id="wcQuit">그만하고 목록으로</button></p>' +
      wcFooterHtml(wc.game) + '</div>';
    bindImgFallback(wcStage);
    /* 다음 대결 사진 미리 불러오기 */
    preloadImg(wc.pool[wc.idx + 2]);
    preloadImg(wc.pool[wc.idx + 3]);
    var undo = document.getElementById('wcUndo');
    if (undo) undo.addEventListener('click', function () {
      var prev = wc.history.pop();
      if (!prev) return;
      wc.pool = prev.pool; wc.next = prev.next; wc.idx = prev.idx; wc.rank = prev.rank;
      wcRender();
    });
    document.getElementById('wcQuit').addEventListener('click', function () { wcList({ push: true }); });
    wcStage.querySelectorAll('.pk-vs-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var win = btn.dataset.side === '0' ? a : b;
        var lose = btn.dataset.side === '0' ? b : a;
        var vs = document.getElementById('pkVs');
        if (!vs || vs.classList.contains('locked')) return;
        vs.classList.add('locked', btn.dataset.side === '0' ? 'picked-left' : 'picked-right');
        setTimeout(function () {
          wc.history.push({ pool: wc.pool.slice(), next: wc.next.slice(), idx: wc.idx, rank: wc.rank.slice() });
          wc.rank.unshift({ item: lose, round: roundName(wc.pool.length), roundSize: wc.pool.length });
          wc.next.push(win);
          wc.idx += 2;
          if (wc.idx >= wc.pool.length) { wc.pool = wc.next; wc.next = []; wc.idx = 0; }
          wcRender();
        }, 650);
      });
    });
  }
  /* 공동 순위: 준결승 탈락 공동 3위, 8강 탈락 공동 5위 … */
  function rankLabel(roundSize) {
    var rank = roundSize / 2 + 1;
    return (roundSize > 2 ? '공동 ' : '') + rank + '위';
  }
  function wcFinish() {
    var game = wc.game, winner = wc.pool[0], rank = wc.rank.slice();
    try {
      var wins = wcWins(game.id);
      wins[winner.t] = (wins[winner.t] || 0) + 1;
      localStorage.setItem('wc-wins-' + game.id, JSON.stringify(wins));
    } catch (e) { /* 무시 */ }
    navPush({ kind: 'wc-winner', id: game.id, game: game, winner: winner, rank: rank }, '#worldcup-' + game.id);
    wcWinnerRender(game, winner, rank);
  }
  function wcWinnerRender(game, winner, rank) {
    wc = null;
    moveGameAds(PERSON_GAMES.indexOf(game.id) > -1);
    var rows = rank.slice(0, 7).map(function (r) {
      return '<li><span>' + rankLabel(r.roundSize || 2) + '</span><b>' + esc(r.item.e) + ' ' + esc(r.item.t) +
        (PERSON_GAMES.indexOf(game.id) > -1 && r.item.d ? ' <small class="pk-rank-sub">' + esc(r.item.d) + '</small>' : '') +
        '</b><small>' + esc(r.round) + ' 탈락</small></li>';
    }).join('');
    wcStage.innerHTML = '<div class="pk-board pk-page"><p class="pk-sub">🏆 ' + esc(game.title) + ' 우승</p>' +
      '<div class="piku-winner" style="background:' + winner.g + '">' +
      (winner.img ? wcImg(winner, 'pk-winner-img', true) : '<span>' + esc(winner.e) + '</span>') +
      '<b>' + esc(winner.t) + '</b></div>' +
      (winner.ref ? '<p class="pk-winner-ref">연상 이미지</p>' : '') +
      '<h3>우승은 “' + esc(winner.t) + '”</h3><p>' + esc(winner.d) + '</p>' +
      coupangHtml(game, winner) +
      '<ol class="pk-rank-list">' + rows + '</ol>' +
      (rank.length > 7 ? '<p class="pk-sub">상위 순위만 보여줘요.</p>' : '') +
      '<div class="pk-btns center">' +
      '<button type="button" class="pk-start" id="wcAgain">▶ 다시 하기</button>' +
      '<button type="button" class="pk-rank-btn" id="wcRankView">☰ 랭킹보기</button>' +
      '<button type="button" class="pk-share" id="wcCopy">↗ 결과 공유</button>' +
      '<button type="button" class="pk-share" id="wcKakao">💬 카톡 공유</button>' +
      '<button type="button" class="pk-share" id="wcSaveImg">🖼 결과 이미지 저장</button>' +
      '<button type="button" class="pk-share" id="wcOthers">다른 월드컵 하기</button></div>' +
      wcFooterHtml(game) + '</div>';
    bindImgFallback(wcStage);
    document.getElementById('wcAgain').addEventListener('click', function () {
      wcRoundPopup(game.id, { under: { kind: 'wc-winner', id: game.id, game: game, winner: winner, rank: rank } });
    });
    document.getElementById('wcRankView').addEventListener('click', function () { wcRanking(game.id); });
    document.getElementById('wcOthers').addEventListener('click', function () { wcList({ push: true }); });
    document.getElementById('wcCopy').addEventListener('click', function () { wcShare(game.id, this, winner.t); });
    document.getElementById('wcKakao').addEventListener('click', function () { wcShareKakao(game.id, this, winner.t); });
    document.getElementById('wcSaveImg').addEventListener('click', function () {
      saveWinnerImage(game, winner, rank, this);
    });
  }

  /* 우승 결과 이미지: 우승자 + 4강(공동순위) 한 장 */
  function loadPhoto(src) {
    return new Promise(function (ok) {
      var im = new Image(), done = false;
      function fin(v) { if (!done) { done = true; ok(v); } }
      im.crossOrigin = 'anonymous';
      im.onload = function () { fin(im); };
      im.onerror = function () { fin(null); };
      setTimeout(function () { fin(null); }, 5000);
      im.src = src;
    });
  }
  function drawWinnerCanvas(game, winner, rank, photo) {
    var W = 1080, H = 1350, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var x = cv.getContext('2d');
    var SANS = '"Noto Sans KR", "Apple SD Gothic Neo", sans-serif';
    var SERIF = '"Gowun Batang", serif';
    var g = x.createRadialGradient(W / 2, 300, 80, W / 2, 560, 1050);
    g.addColorStop(0, '#2e2070'); g.addColorStop(0.55, '#140d3a'); g.addColorStop(1, '#07051a');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(196,182,255,.55)'; x.lineWidth = 3; x.strokeRect(36, 36, W - 72, H - 72);
    x.textAlign = 'center';
    x.fillStyle = '#c4b6ff'; x.font = '700 34px ' + SERIF;
    x.fillText('— 사플릭스 —', W / 2, 118);
    x.fillStyle = '#ffcf7d'; x.font = '700 44px ' + SANS;
    x.fillText('🏆 ' + game.title, W / 2, 196, W - 160);
    /* 우승자 사진(있으면) 또는 이모지 */
    var boxY = 240, boxH = 470, boxW = 560, boxX = (W - boxW) / 2;
    x.save();
    x.beginPath();
    if (x.roundRect) x.roundRect(boxX, boxY, boxW, boxH, 28); else x.rect(boxX, boxY, boxW, boxH);
    x.clip();
    if (photo) {
      var scale = Math.max(boxW / photo.naturalWidth, boxH / photo.naturalHeight);
      var dw = photo.naturalWidth * scale, dh = photo.naturalHeight * scale;
      x.drawImage(photo, boxX + (boxW - dw) / 2, boxY, dw, dh);
    } else {
      var gg = x.createLinearGradient(boxX, boxY, boxX + boxW, boxY + boxH);
      gg.addColorStop(0, '#8f7dff'); gg.addColorStop(1, '#ff7ab0');
      x.fillStyle = gg; x.fillRect(boxX, boxY, boxW, boxH);
      x.font = '240px ' + SANS;
      x.fillText(winner.e || '✨', W / 2, boxY + 330);
    }
    x.restore();
    x.fillStyle = '#ffffff'; x.font = '800 76px ' + SANS;
    x.fillText('우승은 ' + winner.t, W / 2, 810, W - 140);
    if (winner.d) {
      x.fillStyle = '#c9c1ef'; x.font = '400 36px ' + SANS;
      x.fillText(winner.d, W / 2, 868, W - 180);
    }
    /* 4강: 1위, 2위, 공동 3위 x2 */
    var top = [{ label: '1위', item: winner }];
    rank.filter(function (r) { return (r.roundSize || 2) <= 4; }).forEach(function (r) {
      top.push({ label: rankLabel(r.roundSize || 2), item: r.item });
    });
    var rowY = 940;
    top.slice(0, 4).forEach(function (r, i) {
      x.fillStyle = i === 0 ? 'rgba(247,210,122,.18)' : 'rgba(255,255,255,.07)';
      x.beginPath();
      if (x.roundRect) x.roundRect(140, rowY - 44, W - 280, 64, 16); else x.rect(140, rowY - 44, W - 280, 64);
      x.fill();
      x.textAlign = 'left';
      x.fillStyle = '#ffcf7d'; x.font = '800 34px ' + SANS;
      x.fillText(r.label, 180, rowY);
      x.fillStyle = '#ffffff'; x.font = '700 36px ' + SANS;
      x.fillText((r.item.e || '') + ' ' + r.item.t, 360, rowY, W - 560);
      x.textAlign = 'center';
      rowY += 82;
    });
    x.fillStyle = '#a49bd6'; x.font = '400 30px ' + SANS;
    x.fillText('내 우승은 ' + winner.t + '! 너는? · free-saju.kro.kr', W / 2, 1300, W - 140);
    return cv;
  }
  function canvasBlob(cv) {
    if (window.SAJU_CANVAS_BLOB) return window.SAJU_CANVAS_BLOB(cv);
    return new Promise(function (ok) {
      try { cv.toBlob(function (b) { ok(b || null); }, 'image/png'); }
      catch (e) { ok(null); }
    });
  }
  function saveWinnerImage(game, winner, rank, btn) {
    var old = btn.textContent;
    btn.disabled = true; btn.textContent = '이미지 만드는 중…';
    var fonts = window.SAJU_FONTS_READY ? window.SAJU_FONTS_READY() : Promise.resolve();
    var blobPromise = fonts.then(function () {
      return winner.img ? loadPhoto(winner.img) : null;
    }).then(function (photo) {
      return canvasBlob(drawWinnerCanvas(game, winner, rank, photo)).then(function (blob) {
        if (!blob && photo) return canvasBlob(drawWinnerCanvas(game, winner, rank, null));
        return blob;
      });
    });
    var name = '월드컵-' + winner.t + '.png';
    var text = '내 우승은 ' + winner.t + '! 너는? ' + wcShareUrl(game.id);
    function restore() { btn.disabled = false; btn.textContent = old; }
    if (window.SAJU_SAVE_IMAGE) {
      window.SAJU_SAVE_IMAGE(blobPromise, name, game.title, text, toastMsg).then(restore, restore);
    } else {
      blobPromise.then(function (blob) {
        restore();
        if (!blob) { toastMsg('이미지를 만들지 못했어요. 다시 눌러 주세요.'); return; }
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name; a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      });
    }
  }

  /* ---------- 밸런스 게임 ---------- */
  var BAL = {
    '연애': [['연락은 자주, 짧게', '연락은 가끔, 길게'], ['연인과 매일 만나기', '일주일에 한 번, 하루 종일'], ['고백은 내가 먼저', '고백은 상대가 먼저'], ['연인의 전 애인 이야기 듣기', '내 전 애인 이야기 들려주기'], ['데이트는 맛집 투어', '데이트는 집에서 영화'], ['기념일은 크게 챙기기', '평범한 날 자주 챙기기'], ['싸우면 바로 풀기', '시간 두고 풀기'], ['연인과 취미 공유', '각자 취미 존중'], ['먼저 연락하는 편', '기다리는 편'], ['표현은 말로', '표현은 행동으로']],
    '일상': [['주말엔 집에서 푹 쉬기', '주말엔 무조건 나가기'], ['여름에 에어컨 없이', '겨울에 난방 없이'], ['평생 커피만', '평생 탄산만'], ['맛집 줄 1시간', '가까운 식당 가기'], ['휴대폰 없이 하루', 'TV 없이 일주일'], ['매운 음식만', '싱거운 음식만'], ['아침 일찍 일어나기', '밤늦게까지 깨어 있기'], ['평생 한 가지 음식만', '평생 같은 옷만'], ['비 오는 날 드라이브', '맑은 날 산책'], ['친구 많고 얕은 관계', '친구 적고 깊은 관계']],
    '돈·일': [['월급 적어도 칼퇴', '월급 많아도 야근'], ['로또 10억 몰래', '로또 1억 자랑 가능'], ['좋아하는 일, 돈 적게', '싫어하는 일, 돈 많이'], ['선물은 현금', '선물은 정성 담긴 물건'], ['과거로 10년', '미래로 10년'], ['집은 넓고 멀리', '집은 좁고 가까이'], ['차는 새 차', '차 없이 여행 다니기'], ['저축 먼저', '즐기고 남은 돈 저축'], ['재택근무', '출근해서 사람들과'], ['한 회사 오래', '이직하며 몸값 올리기']],
    '여행': [['여행은 계획 철저히', '여행은 발길 닿는 대로'], ['국내 여행 자주', '해외 여행 가끔 크게'], ['호텔에서 푹 쉬기', '하루 종일 돌아다니기'], ['맛집 위주 여행', '풍경 위주 여행'], ['혼자 여행', '친구와 여행'], ['바다 여행', '산 여행'], ['사진 많이 찍기', '눈으로만 담기'], ['유명 관광지', '숨은 골목'], ['여름 휴가', '겨울 휴가'], ['비행기 창가', '비행기 복도']]
  };
  var BAL_SLUGS = { '연애': 'love', '일상': 'daily', '돈·일': 'money', '여행': 'travel' };
  var BAL_BY_SLUG = {};
  Object.keys(BAL_SLUGS).forEach(function (c) { BAL_BY_SLUG[BAL_SLUGS[c]] = c; });
  /* 결과 유형: A쪽 선택이 많을 때 / 적을 때 / 중간 */
  var BAL_TYPES = {
    '연애': {
      high: ['적극 표현형', '좋아하는 마음을 숨기지 않고 먼저 다가가는 편이에요.\n연락도 표현도 솔직해서 상대가 헷갈릴 틈이 없어요.'],
      low: ['여유 존중형', '각자의 시간과 공간을 존중하며 천천히 가까워지는 편이에요.\n급하지 않게, 대신 오래가는 관계를 만들어요.'],
      mid: ['균형 조율형', '다가갈 때와 기다릴 때를 아는 조율형이에요.\n상대의 속도에 맞춰 표현의 온도를 조절해요.']
    },
    '일상': {
      high: ['내 리듬 안정형', '익숙한 리듬과 편안한 일상을 지키는 편이에요.\n무리하지 않는 선택이 쌓여 단단한 하루를 만들어요.'],
      low: ['변화 즐기는 모험형', '새로운 자극과 변화를 반기는 편이에요.\n일상에서도 작은 모험을 찾아 에너지를 얻어요.'],
      mid: ['상황 맞추는 유연형', '쉬는 날과 노는 날의 균형을 잘 맞추는 편이에요.\n그날의 기분에 따라 유연하게 선택해요.']
    },
    '돈·일': {
      high: ['안정 추구형', '무리한 도전보다 안정과 실속을 챙기는 편이에요.\n차곡차곡 쌓는 선택이 결국 큰 차이를 만들어요.'],
      low: ['도전 모험형', '기회가 오면 과감하게 잡는 편이에요.\n리스크를 감수한 만큼 큰 보상을 노려요.'],
      mid: ['실속 균형형', '안정과 도전 사이에서 실속을 챙기는 편이에요.\n계산은 꼼꼼히, 결정은 과감하게 해요.']
    },
    '여행': {
      high: ['계획·휴식형', '계획을 세우고 여유롭게 쉬는 여행을 좋아해요.\n준비한 만큼 편안하고 알찬 여행이 돼요.'],
      low: ['즉흥 탐험형', '발길 닿는 대로 떠나는 여행을 좋아해요.\n예상 못 한 만남과 풍경이 여행의 묘미예요.'],
      mid: ['반반 여행형', '계획과 즉흥을 반반 섞는 여행 스타일이에요.\n큰 틀만 잡고 나머지는 현장에서 정해요.']
    }
  };
  var balStage = document.getElementById('balStage'), bal = null;
  function balUrl(cat, code) { return SITE_URL + '#balance-' + BAL_SLUGS[cat] + (code ? '=' + code : ''); }
  /* W-8 내 선택 10개를 원래 질문 순서대로 0/1로 */
  function balMyCode() {
    if (!bal || bal.answers.length !== 10) return '';
    return BAL[bal.cat].map(function (q) {
      var a = bal.answers.filter(function (x) { return x.text === q[0] || x.text === q[1]; })[0];
      return a && a.text === q[1] ? '1' : '0';
    }).join('');
  }
  function balType() {
    var aCount = bal.answers.filter(function (a) { return a.side === 0; }).length;
    var t = BAL_TYPES[bal.cat] || BAL_TYPES['일상'];
    return aCount >= 7 ? t.high : aCount <= 3 ? t.low : t.mid;
  }
  function balSnapshot() {
    return { cat: bal.cat, qs: bal.qs.slice(), idx: bal.idx, answers: bal.answers.slice(), compare: bal.compare || null };
  }
  function balHome(opts) {
    opts = opts || {};
    bal = null;
    if (opts.push) navPush({ kind: 'bal-home' }, '#balance');
    var cats = Object.keys(BAL).map(function (c) {
      return '<button type="button" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
    }).join('');
    balStage.innerHTML = '<div class="piku-start"><div class="piku-cover"><span>🅰️</span><b>VS</b><span>🅱️</span></div>' +
      '<h3>밸런스 게임</h3><p>둘 중 하나만 고른다면?<br>주제를 골라 10가지 질문에 답해 보세요.</p>' +
      '<div class="piku-rounds">' + cats + '</div></div>';
    balStage.querySelectorAll('[data-cat]').forEach(function (b) {
      b.addEventListener('click', function () { balStart(b.dataset.cat, { hold: true }); });
    });
  }
  function balStart(cat, opts) {
    opts = opts || {};
    if (!BAL[cat]) return;
    /* 비교 링크로 들어오면 친구와 같은 순서로 질문해요 */
    bal = { cat: cat, qs: opts.compare ? BAL[cat].slice() : shuffle(BAL[cat]), idx: 0, answers: [], compare: opts.compare || null };
    if (opts.push !== false) {
      navPush({ kind: 'bal-play', snapshot: balSnapshot() }, '#balance-' + BAL_SLUGS[cat] + (bal.compare ? '=' + bal.compare : ''));
    }
    balRender();
    if (opts.hold) holdAt('balStage');
  }
  function balCard(text, side) {
    var g = side === 0 ? 'linear-gradient(160deg,#667eea,#764ba2)' : 'linear-gradient(160deg,#ff0844,#ffb199)';
    return '<button type="button" class="piku-card" data-side="' + side + '" style="background:' + g + '">' +
      '<span class="piku-emoji">' + (side === 0 ? '🅰️' : '🅱️') + '</span>' +
      '<span class="piku-name"><b>' + esc(text) + '</b></span></button>';
  }
  function balRender() {
    if (!bal) return;
    if (bal.idx >= bal.qs.length) { balFinish(); return; }
    navUpdate({ kind: 'bal-play', snapshot: balSnapshot() });
    var q = bal.qs[bal.idx];
    balStage.innerHTML = '<div class="piku-head"><b>' + esc(bal.cat) + ' 밸런스</b><span>' + (bal.idx + 1) + ' / ' + bal.qs.length + '</span></div>' +
      '<div class="game-bar"><i style="width:' + Math.round(bal.idx / bal.qs.length * 100) + '%"></i></div>' +
      '<div class="piku-vs" id="balVs">' + balCard(q[0], 0) + '<div class="vs-badge">VS</div>' + balCard(q[1], 1) + '</div>' +
      '<p class="pk-quit"><button type="button" id="balUndo">← ' + (bal.idx === 0 ? '주제 선택으로' : '이전으로') + '</button>' +
      '<button type="button" id="balShareLink">↗ 이 주제 공유</button></p>';
    document.getElementById('balUndo').addEventListener('click', function () {
      if (bal.idx === 0) { balHome({ push: true }); return; }
      bal.answers.pop();
      bal.idx--;
      balRender();
    });
    document.getElementById('balShareLink').addEventListener('click', function () {
      shareLink(bal.cat + ' 밸런스 게임', bal.cat + ' 밸런스 게임, 둘 중 하나만 고른다면?', balUrl(bal.cat), this);
    });
    balStage.querySelectorAll('.piku-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var vs = document.getElementById('balVs');
        if (!vs || vs.classList.contains('locked')) return;
        vs.classList.add('locked');
        btn.classList.add('picked');
        var side = +btn.dataset.side;
        setTimeout(function () {
          bal.answers.push({ text: q[side], side: side });
          bal.idx++;
          balRender();
        }, 420);
      });
    });
  }
  function balFinish() {
    navPush({ kind: 'bal-result', snapshot: balSnapshot() }, '#balance-' + BAL_SLUGS[bal.cat] + '=' + balMyCode());
    balResultRender();
  }
  function balResultRender() {
    if (!bal) return;
    var type = balType();
    var list = bal.answers.map(function (a, i) {
      return '<li><span>' + (i + 1) + '</span>' + esc(a.text) + '</li>';
    }).join('');
    var descHtml = esc(type[1]).replace(/\n/g, '<br>');
    var myCode = balMyCode(), compareHtml = '';
    if (bal.compare && /^[01]{10}$/.test(bal.compare) && myCode) {
      var same = 0, diffs = [];
      BAL[bal.cat].forEach(function (q, i) {
        if (myCode[i] === bal.compare[i]) same++;
        else diffs.push('<li>' + esc(q[0]) + ' vs ' + esc(q[1]) + ' — 나는 “' + esc(q[+myCode[i]]) + '”, 친구는 “' + esc(q[+bal.compare[i]]) + '”</li>');
      });
      compareHtml = '<div class="bal-compare"><b>우리 10개 중 ' + same + '개가 같아요</b>' +
        (diffs.length ? '<p>서로 다르게 고른 질문이에요.</p><ul>' + diffs.join('') + '</ul>' : '<p>전부 똑같이 골랐어요!</p>') + '</div>';
    }
    balStage.innerHTML = '<div class="game-result"><h3>' + esc(bal.cat) + ' 밸런스, 나는 “' + esc(type[0]) + '”</h3>' +
      compareHtml +
      '<p class="bal-type-desc">' + descHtml + '</p>' +
      '<p>친구에게 보내서 같은 질문으로 비교해 보세요.</p><ol class="bal-list">' + list + '</ol>' +
      '<div class="game-actions">' +
      '<button type="button" class="btn" id="balKakao">💬 카톡 공유</button>' +
      '<button type="button" class="btn ghost" id="balShare">↗ 공유</button>' +
      '<button type="button" class="btn ghost" id="balCopy">내 선택 복사하기</button>' +
      '<button type="button" class="btn ghost" id="balAgain">다른 주제 하기</button>' +
      '<a class="btn ghost" href="#worldcup">이상형 월드컵 하기</a></div></div>';
    var title = '나는 ' + bal.cat + ' 밸런스에서 “' + type[0] + '”! 너는?';
    document.getElementById('balKakao').addEventListener('click', function () {
      shareKakao(title, bal.cat + ' 밸런스 게임', balUrl(bal.cat, myCode), '밸런스 하기', this);
    });
    document.getElementById('balShare').addEventListener('click', function () {
      shareLink(bal.cat + ' 밸런스 게임', title, balUrl(bal.cat, myCode), this);
    });
    document.getElementById('balCopy').addEventListener('click', function () {
      copyText(title + ' 내 선택: ' + bal.answers.map(function (a) { return a.text; }).join(' / ') + ' — 사플릭스 ' + balUrl(bal.cat, myCode), this);
    });
    document.getElementById('balAgain').addEventListener('click', function () { balHome({ push: true }); });
  }

  /* ---------- 초기 진입 / 공유 링크 ---------- */
  if (wcStage) {
    if (/^#worldcup/.test(location.hash || '')) wcEnsure();
    else if ('IntersectionObserver' in window) {
      var wcIo = new IntersectionObserver(function (es) {
        if (es.some(function (e) { return e.isIntersecting; })) { wcIo.disconnect(); wcEnsure(); }
      }, { rootMargin: '900px 0px' });
      wcIo.observe(document.getElementById('worldcup') || wcStage);
    } else wcEnsure();
    document.querySelectorAll('a[href="#worldcup"]').forEach(function (a) {
      a.addEventListener('click', function () { wcEnsure(); });
    });
    /* #balance로 새로고침·직접 진입해도 데이터 로드 뒤 밸런스 위치로 이동 */
    if (location.hash === '#balance') wcEnsure().then(function () { requestAnimationFrame(function () { document.getElementById('balance').scrollIntoView(); }); });
    /* 빠른 메뉴 밸런스: 월드컵 데이터 로드로 길이가 바뀐 뒤 밸런스 위치로 이동 */
    document.querySelectorAll('a[href="#balance"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var bal = document.getElementById('balance');
        if (!bal) return;
        e.preventDefault();
        wcEnsure().then(function () {
          bal.scrollIntoView({ behavior: 'smooth', block: 'start' });
          try { history.replaceState(history.state, '', '#balance'); } catch (err) {}
        });
      });
    });
  }
  if (balStage) {
    var bm = /^#balance-([a-z]+)(?:=([01]{10}))?$/.exec(location.hash || '');
    if (bm && BAL_BY_SLUG[bm[1]]) {
      balStart(BAL_BY_SLUG[bm[1]], { compare: bm[2] || null, hold: true });
    } else {
      balHome({ push: false });
    }
  }
  /* 같은 탭에서 공유 링크 해시가 바뀐 경우 (뒤로가기로 인한 변경은 제외) */
  window.addEventListener('hashchange', function () {
    if (Date.now() < suppressHashUntil) return;
    var h = location.hash || '';
    var wm = /^#worldcup-([a-z0-9-]+)$/.exec(h);
    if (wm && wcStage) {
      wcEnsure().then(function () {
        if (!wcById(wm[1])) return;
        var cur = navCurrent();
        if (cur && (cur.kind === 'wc-popup' || cur.kind === 'wc-battle' || cur.kind === 'wc-winner') && cur.id === wm[1]) return;
        wcDetail(wm[1]);
      });
      return;
    }
    var bmm = /^#balance-([a-z]+)(?:=([01]{10}))?$/.exec(h);
    if (bmm && balStage && BAL_BY_SLUG[bmm[1]]) {
      if (bal && bal.cat === BAL_BY_SLUG[bmm[1]] && (bal.compare || '') === (bmm[2] || '')) return;
      balStart(BAL_BY_SLUG[bmm[1]], { compare: bmm[2] || null, hold: true });
    }
  });
})();

/* 아래 바: 지금 보고 있는 칸의 버튼에만 불을 켜요 (zzz110) */
(function () {
  var nav = document.querySelector('.quick-nav');
  if (!nav) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var path = location.pathname.replace(/\/index\.html$/, '/');
  var spots = [];
  links.forEach(function (a) {
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') {
      var el = document.getElementById(href.slice(1));
      if (el) spots.push({ a: a, el: el });
    } else if (path.split('/').pop() && href.split('?')[0].split('/').pop() === path.split('/').pop()) {
      a.classList.add('on');
    }
  });
  if (!spots.length) return;
  var extra = { result: 'form' };
  function sectionTop(el) {
    var sec = el.closest('section') || el;
    return sec.getBoundingClientRect().top;
  }
  function pick() {
    var line = window.innerHeight * 0.4, cur = spots[0], best = -Infinity;
    spots.forEach(function (s) { var t = sectionTop(s.el); if (t <= line && t > best) { best = t; cur = s; } });
    var res = document.getElementById('result');
    if (res && !res.hidden) {
      var r = res.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) cur = spots.filter(function (s) { return s.el.id === extra.result; })[0] || cur;
    }
    links.forEach(function (a) { a.classList.toggle('on', a === cur.a); });
  }
  var t = 0;
  window.addEventListener('scroll', function () { if (!t) t = requestAnimationFrame(function () { t = 0; pick(); }); }, { passive: true });
  window.addEventListener('resize', pick);
  setTimeout(pick, 300);
  pick();
})();

/* 결과 바로 아래 공유 버튼 세 개: 아래쪽 공유 칸의 같은 버튼을 눌러요 (zzz117) */
(function () {
  var row = document.getElementById('quickShare');
  if (!row) return;
  row.addEventListener('click', function (e) {
    var b = e.target.closest('[data-qs]');
    if (!b) return;
    var t = document.getElementById(b.getAttribute('data-qs'));
    if (!t) return;
    t.click();
    var src = document.getElementById('toast'), out = document.getElementById('quickToast');
    if (src && out) setTimeout(function () { out.textContent = src.textContent; }, 400);
  });
})();
