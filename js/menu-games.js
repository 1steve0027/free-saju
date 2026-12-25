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

  /* ---------- 이상형 월드컵 (피쿠 형식 벤치마킹) ---------- */
  var TRAITS = [
    { e:'💬', t:'다정한 말투', d:'말 한마디가 따뜻해서 같이 있으면 마음이 놓이는 사람', g:'linear-gradient(160deg,#ff9a9e,#fecfef)' },
    { e:'😂', t:'웃음이 많은', d:'별것 아닌 일에도 같이 웃어 주는 유쾌한 사람', g:'linear-gradient(160deg,#f6d365,#fda085)' },
    { e:'🧠', t:'똑똑한 대화', d:'이야기할수록 새로운 생각이 떠오르는 사람', g:'linear-gradient(160deg,#667eea,#764ba2)' },
    { e:'💪', t:'든든한 체력', d:'운동도 여행도 지치지 않고 함께해 주는 사람', g:'linear-gradient(160deg,#43e97b,#38f9d7)' },
    { e:'🍳', t:'요리 잘하는', d:'집밥 한 상으로 하루를 위로해 주는 사람', g:'linear-gradient(160deg,#fa709a,#fee140)' },
    { e:'🎧', t:'취향이 맞는', d:'음악·영화·책 취향이 겹쳐 할 얘기가 많은 사람', g:'linear-gradient(160deg,#30cfd0,#330867)' },
    { e:'🌿', t:'차분한 성격', d:'급한 상황에서도 흔들리지 않고 중심을 잡아 주는 사람', g:'linear-gradient(160deg,#a8edea,#fed6e3)' },
    { e:'🔥', t:'열정적인', d:'자기 일에 진심이라 보고 있으면 자극받는 사람', g:'linear-gradient(160deg,#ff0844,#ffb199)' },
    { e:'🐶', t:'동물 좋아하는', d:'강아지·고양이 앞에서 표정이 부드러워지는 사람', g:'linear-gradient(160deg,#fddb92,#d1fdff)' },
    { e:'✈️', t:'여행 좋아하는', d:'주말이면 어디든 떠나자고 먼저 말하는 사람', g:'linear-gradient(160deg,#4facfe,#00f2fe)' },
    { e:'🏠', t:'집순이·집돌이', d:'집에서 영화 보고 뒹구는 시간이 제일 행복한 사람', g:'linear-gradient(160deg,#c471f5,#fa71cd)' },
    { e:'💰', t:'알뜰한 경제관념', d:'돈 관리를 똑소리 나게 해서 미래가 든든한 사람', g:'linear-gradient(160deg,#f9d423,#ff4e50)' },
    { e:'🎨', t:'감각 있는 스타일', d:'옷차림도 공간도 센스가 느껴지는 사람', g:'linear-gradient(160deg,#a18cd1,#fbc2eb)' },
    { e:'🤝', t:'약속 잘 지키는', d:'말한 건 꼭 지키고 시간 약속에 정확한 사람', g:'linear-gradient(160deg,#84fab0,#8fd3f4)' },
    { e:'🌙', t:'밤 대화가 잘 통하는', d:'새벽까지 속 얘기를 나눌 수 있는 사람', g:'linear-gradient(160deg,#2b5876,#4e4376)' },
    { e:'☀️', t:'아침형 부지런함', d:'일찍 일어나 하루를 알차게 시작하는 사람', g:'linear-gradient(160deg,#f83600,#f9d423)' }
  ];
  var wcStage=document.getElementById('wcStage'), wc=null;
  function roundName(n){return n===2?'결승':n===4?'준결승':n+'강';}
  function wcHome(){
    wcStage.innerHTML='<div class="piku-start"><div class="piku-cover"><span>💬</span><b>VS</b><span>😂</span></div>'+
    '<h3>이상형 월드컵</h3><p>16가지 매력 중 더 끌리는 쪽을 골라 보세요.<br>마지막까지 남는 매력이 내 이상형 핵심이에요.</p>'+
    '<div class="piku-rounds"><button type="button" data-n="8">8강으로 시작</button><button type="button" class="on" data-n="16">16강으로 시작</button></div></div>';
    wcStage.querySelectorAll('[data-n]').forEach(function(b){b.addEventListener('click',function(){wcStart(+b.dataset.n);});});
  }
  function wcStart(n){wc={pool:shuffle(TRAITS).slice(0,n),next:[],idx:0,rank:[]};wcRender();}
  function wcCard(item,side){
    return '<button type="button" class="piku-card" data-side="'+side+'" style="background:'+item.g+'">'+
      '<span class="piku-emoji">'+item.e+'</span><span class="piku-name"><b>'+esc(item.t)+'</b><small>'+esc(item.d)+'</small></span></button>';
  }
  function wcRender(){
    if(wc.pool.length===1&&wc.idx===0){wcWinner(wc.pool[0]);return;}
    var a=wc.pool[wc.idx],b=wc.pool[wc.idx+1],no=wc.idx/2+1,total=wc.pool.length/2;
    wcStage.innerHTML='<div class="piku-head"><b>'+roundName(wc.pool.length)+'</b><span>'+no+' / '+total+'</span></div>'+
      '<div class="game-bar"><i style="width:'+Math.round((no-1)/total*100)+'%"></i></div>'+
      '<div class="piku-vs">'+wcCard(a,0)+'<div class="vs-badge">VS</div>'+wcCard(b,1)+'</div>';
    wcStage.querySelectorAll('.piku-card').forEach(function(btn){
      btn.addEventListener('click',function(){
        var win=btn.dataset.side==='0'?a:b, lose=btn.dataset.side==='0'?b:a;
        btn.classList.add('picked'); wcStage.classList.add('locked');
        setTimeout(function(){
          wcStage.classList.remove('locked');
          wc.rank.unshift({item:lose,round:roundName(wc.pool.length)});
          wc.next.push(win); wc.idx+=2;
          if(wc.idx>=wc.pool.length){wc.pool=wc.next;wc.next=[];wc.idx=0;}
          wcRender();
        },420);
      });
    });
  }
  function wcWinner(w){
    var rows=wc.rank.slice(0,7).map(function(r,i){
      return '<li><span>'+(i+2)+'위</span><b>'+r.item.e+' '+esc(r.item.t)+'</b><small>'+r.round+' 탈락</small></li>';
    }).join('');
    wcStage.innerHTML='<div class="game-result"><p class="game-progress">🏆 우승</p>'+
      '<div class="piku-winner" style="background:'+w.g+'"><span>'+w.e+'</span><b>'+esc(w.t)+'</b></div>'+
      '<h3>내 이상형의 핵심은 “'+esc(w.t)+'”</h3><p>'+esc(w.d)+'. 궁합 메뉴에서 실제 궁합도 확인해 보세요.</p>'+
      '<ol class="piku-rank">'+rows+'</ol>'+
      '<div class="game-actions"><button type="button" class="btn" id="wcAgain">다시 하기</button>'+
      '<button type="button" class="btn ghost" id="wcCopy">결과 복사하기</button><a class="btn ghost" href="#matchForm">궁합 보러 가기</a></div></div>';
    document.getElementById('wcAgain').addEventListener('click',wcHome);
    document.getElementById('wcCopy').addEventListener('click',function(){copyText('이상형 월드컵 우승: '+w.t+' — 오늘의 사주 https://free-saju.kro.kr/#worldcup',this);});
  }
  if(wcStage) wcHome();

  /* ---------- 밸런스 게임 (피쿠 같은 형식) ---------- */
  var BAL={
    '연애':[['연락은 자주, 짧게','연락은 가끔, 길게'],['연인과 매일 만나기','일주일에 한 번, 하루 종일'],['고백은 내가 먼저','고백은 상대가 먼저'],['연인의 전 애인 이야기 듣기','내 전 애인 이야기 들려주기'],['데이트는 맛집 투어','데이트는 집에서 영화'],['기념일은 크게 챙기기','평범한 날 자주 챙기기'],['싸우면 바로 풀기','시간 두고 풀기'],['연인과 취미 공유','각자 취미 존중'],['먼저 연락하는 편','기다리는 편'],['표현은 말로','표현은 행동으로']],
    '일상':[['주말엔 집에서 푹 쉬기','주말엔 무조건 나가기'],['여름에 에어컨 없이','겨울에 난방 없이'],['평생 커피만','평생 탄산만'],['맛집 줄 1시간','가까운 식당 가기'],['휴대폰 없이 하루','TV 없이 일주일'],['매운 음식만','싱거운 음식만'],['아침 일찍 일어나기','밤늦게까지 깨어 있기'],['평생 한 가지 음식만','평생 같은 옷만'],['비 오는 날 드라이브','맑은 날 산책'],['친구 많고 얕은 관계','친구 적고 깊은 관계']],
    '돈·일':[['월급 적어도 칼퇴','월급 많아도 야근'],['로또 10억 몰래','로또 1억 자랑 가능'],['좋아하는 일, 돈 적게','싫어하는 일, 돈 많이'],['선물은 현금','선물은 정성 담긴 물건'],['과거로 10년','미래로 10년'],['집은 넓고 멀리','집은 좁고 가까이'],['차는 새 차','차 없이 여행 다니기'],['저축 먼저','즐기고 남은 돈 저축'],['재택근무','출근해서 사람들과'],['한 회사 오래','이직하며 몸값 올리기']],
    '여행':[['여행은 계획 철저히','여행은 발길 닿는 대로'],['국내 여행 자주','해외 여행 가끔 크게'],['호텔에서 푹 쉬기','하루 종일 돌아다니기'],['맛집 위주 여행','풍경 위주 여행'],['혼자 여행','친구와 여행'],['바다 여행','산 여행'],['사진 많이 찍기','눈으로만 담기'],['유명 관광지','숨은 골목'],['여름 휴가','겨울 휴가'],['비행기 창가','비행기 복도']]
  };
  var balStage=document.getElementById('balStage'), bal=null;
  function balHome(){
    var cats=Object.keys(BAL).map(function(c){return '<button type="button" data-cat="'+c+'">'+c+'</button>';}).join('');
    balStage.innerHTML='<div class="piku-start"><div class="piku-cover"><span>🅰️</span><b>VS</b><span>🅱️</span></div>'+
    '<h3>밸런스 게임</h3><p>둘 중 하나만 고른다면?<br>주제를 골라 10가지 질문에 답해 보세요.</p>'+
    '<div class="piku-rounds">'+cats+'</div></div>';
    balStage.querySelectorAll('[data-cat]').forEach(function(b){b.addEventListener('click',function(){balStart(b.dataset.cat);});});
  }
  function balStart(cat){bal={cat:cat,qs:shuffle(BAL[cat]),idx:0,answers:[]};balRender();}
  function balCard(text,side){
    var g=side===0?'linear-gradient(160deg,#667eea,#764ba2)':'linear-gradient(160deg,#ff0844,#ffb199)';
    return '<button type="button" class="piku-card" data-side="'+side+'" style="background:'+g+'">'+
      '<span class="piku-emoji">'+(side===0?'🅰️':'🅱️')+'</span><span class="piku-name"><b>'+esc(text)+'</b></span></button>';
  }
  function balRender(){
    if(bal.idx>=bal.qs.length){balResult();return;}
    var q=bal.qs[bal.idx];
    balStage.innerHTML='<div class="piku-head"><b>'+esc(bal.cat)+' 밸런스</b><span>'+(bal.idx+1)+' / '+bal.qs.length+'</span></div>'+
      '<div class="game-bar"><i style="width:'+Math.round(bal.idx/bal.qs.length*100)+'%"></i></div>'+
      '<div class="piku-vs">'+balCard(q[0],0)+'<div class="vs-badge">VS</div>'+balCard(q[1],1)+'</div>';
    balStage.querySelectorAll('.piku-card').forEach(function(btn){
      btn.addEventListener('click',function(){
        btn.classList.add('picked');
        setTimeout(function(){bal.answers.push(q[+btn.dataset.side]);bal.idx++;balRender();},420);
      });
    });
  }
  function balResult(){
    var list=bal.answers.map(function(a,i){return '<li><span>'+(i+1)+'</span>'+esc(a)+'</li>';}).join('');
    balStage.innerHTML='<div class="game-result"><h3>'+esc(bal.cat)+' 밸런스, 내 선택</h3>'+
      '<p>친구에게 보내서 같은 질문으로 비교해 보세요.</p><ol class="bal-list">'+list+'</ol>'+
      '<div class="game-actions"><button type="button" class="btn" id="balAgain">다른 주제 하기</button>'+
      '<button type="button" class="btn ghost" id="balCopy">내 선택 복사하기</button><a class="btn ghost" href="#worldcup">이상형 월드컵 하기</a></div></div>';
    document.getElementById('balAgain').addEventListener('click',balHome);
    document.getElementById('balCopy').addEventListener('click',function(){copyText(bal.cat+' 밸런스 게임 내 선택: '+bal.answers.join(' / ')+' — 오늘의 사주 https://free-saju.kro.kr/#balance',this);});
  }
  if(balStage) balHome();
})();
