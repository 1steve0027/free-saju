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

  /* ---------- 이상형 월드컵 (피쿠 형식: 목록에서 골라 시작) ---------- */
  var WORLDCUPS=window.getWorldcups?window.getWorldcups():[];
  function wcVisual(it,cls){return it.img?'<img class="'+cls+'" src="'+esc(it.img)+'" alt="" loading="lazy">':'<span class="'+cls+'">'+esc(it.e)+'</span>';}
  var wcStage=document.getElementById('wcStage'), wc=null, wcQuery='';
  var wcSort='인기순', wcPeriod='전체', wcType='전체';
  function roundName(n){return n===2?'결승':n===4?'준결승':n+'강';}
  function wcLog(id){try{return JSON.parse(localStorage.getItem('wc-playlog-'+id)||'[]');}catch(e){return [];}}
  function wcPlays(id){
    var log=wcLog(id), now=Date.now();
    var span=wcPeriod==='일'?864e5:wcPeriod==='주'?7*864e5:wcPeriod==='월'?30*864e5:0;
    if(!span) return log.length;
    return log.filter(function(t){return now-t<span;}).length;
  }
  function wcWins(id){try{return JSON.parse(localStorage.getItem('wc-wins-'+id)||'{}');}catch(e){return {};}}
  function tabRow(opts,cur,attr){
    return '<div class="pk-tabs">'+opts.map(function(o){
      return '<button type="button" data-'+attr+'="'+o+'" class="'+(o===cur?'on':'')+'">'+o+'</button>';
    }).join('')+'</div>';
  }
  function wcList(){
    wc=null;
    var list=WORLDCUPS.map(function(w,i){return {w:w,i:i,plays:wcPlays(w.id)};})
      .filter(function(x){
        return wcType!=='동영상'&&(!wcQuery||(x.w.title+x.w.desc+x.w.tags+x.w.items.map(function(it){return it.t;}).join(' ')).indexOf(wcQuery)>-1);
      });
    if(wcSort==='인기순') list.sort(function(a,b){return b.plays-a.plays||a.i-b.i;});
    else list.sort(function(a,b){return b.i-a.i;});
    var cards=list.map(function(x){
      var w=x.w,a=w.items[0],b=w.items[1];
      return '<article class="pk-card">'+
        '<div class="pk-thumb"><i style="background:'+a.g+'">'+(a.img?'<img src="'+esc(a.img)+'" alt="" loading="lazy">':esc(a.e))+'</i><i style="background:'+b.g+'">'+(b.img?'<img src="'+esc(b.img)+'" alt="" loading="lazy">':esc(b.e))+'</i></div>'+
        '<div class="pk-names"><span>'+esc(a.t)+'</span><span>'+esc(b.t)+'</span></div>'+
        '<div class="pk-body"><h3>'+esc(w.title)+'</h3><p>'+esc(w.desc)+'</p>'+
        '<p class="pk-meta">후보 '+w.items.length+'개'+(x.plays?' · '+(wcPeriod==='전체'?'':wcPeriod+'간 ')+'플레이 '+x.plays+'회':'')+'</p>'+
        '<div class="pk-btns"><button type="button" class="pk-start" data-start="'+w.id+'">▶ 시작하기</button>'+
        '<button type="button" class="pk-rank-btn" data-rank="'+w.id+'">☰ 랭킹보기</button>'+
        '<button type="button" class="pk-share" data-share="'+w.id+'">↗ 공유</button></div></div></article>';
    }).join('');
    wcStage.innerHTML='<div class="pk-board">'+
      '<div class="pk-filters"><div class="pk-frow">'+tabRow(['인기순','최신순'],wcSort,'sort')+tabRow(['전체','월','주','일'],wcPeriod,'period')+'</div>'+
      tabRow(['전체','이미지','동영상'],wcType,'type')+
      '<form class="pk-search" id="wcSearchForm"><input type="search" id="wcSearch" placeholder="월드컵 제목 또는 후보 이름으로 검색하세요." value="'+esc(wcQuery)+'" aria-label="월드컵 검색"><button type="submit">검색</button></form></div>'+
      (cards?'<div class="pk-grid">'+cards+'</div>':'<p class="pk-empty">'+(wcType==='동영상'?'동영상 월드컵은 아직 없어요. 이미지 월드컵을 골라 보세요.':'찾는 월드컵이 없어요. 다른 단어로 검색해 보세요.')+'</p>')+
      '</div>';
    function bind(attr,fn){wcStage.querySelectorAll('[data-'+attr+']').forEach(function(b){b.addEventListener('click',function(){fn(b.dataset[attr]);});});}
    bind('sort',function(v){wcSort=v;wcList();});
    bind('period',function(v){wcPeriod=v;wcList();});
    bind('type',function(v){wcType=v;wcList();});
    bind('start',function(id){wcRoundPopup(id);});
    bind('rank',function(id){wcRanking(id);});
    wcStage.querySelectorAll('[data-share]').forEach(function(b){b.addEventListener('click',function(){wcShare(b.dataset.share,b);});});
    document.getElementById('wcSearchForm').addEventListener('submit',function(e){
      e.preventDefault();wcQuery=document.getElementById('wcSearch').value.trim();wcList();
    });
  }
  function wcShare(id,btn){
    var w=WORLDCUPS.filter(function(x){return x.id===id;})[0];
    var url='https://free-saju.kro.kr/#worldcup-'+id;
    if(navigator.share){navigator.share({title:w.title,text:w.title+' — 오늘의 사주',url:url}).catch(function(){});}
    else if(btn) copyText(w.title+' '+url,btn);
  }
  function wcRanking(id){
    var w=WORLDCUPS.filter(function(x){return x.id===id;})[0];if(!w){wcList();return;}
    var wins=wcWins(id);
    var rows=w.items.slice().sort(function(a,b){return (wins[b.t]||0)-(wins[a.t]||0);}).map(function(it,i){
      return '<li><span>'+(i+1)+'위</span><b>'+it.e+' '+esc(it.t)+'</b><small>우승 '+(wins[it.t]||0)+'회</small></li>';
    }).join('');
    wcStage.innerHTML='<div class="pk-board pk-page"><button type="button" class="pk-back" id="wcBack">← 월드컵 목록</button>'+
      '<h3>'+esc(w.title)+' 랭킹</h3><p class="pk-sub">이 기기에서 플레이한 우승 횟수 기준이에요.</p>'+
      '<ol class="pk-rank-list">'+rows+'</ol>'+
      '<div class="pk-btns center"><button type="button" class="pk-start" id="wcRankStart">▶ 시작하기</button>'+
      '<button type="button" class="pk-share" id="wcRankShare">↗ 공유</button></div></div>';
    document.getElementById('wcBack').addEventListener('click',wcList);
    document.getElementById('wcRankStart').addEventListener('click',function(){wcRoundPopup(id);});
    document.getElementById('wcRankShare').addEventListener('click',function(){wcShare(id,this);});
  }
  function wcRoundPopup(id){
    var w=WORLDCUPS.filter(function(x){return x.id===id;})[0];if(!w)return;
    var old=document.getElementById('wcPopup');if(old)old.remove();
    var pop=document.createElement('div');
    pop.id='wcPopup';pop.className='pk-popup-back';
    pop.innerHTML='<div class="pk-popup" role="dialog" aria-modal="true" aria-label="'+esc(w.title)+' 시작">'+
      '<button type="button" class="pk-popup-x" aria-label="닫기">×</button>'+
      '<div class="pk-trophy">🏆</div><h3>'+esc(w.title)+'</h3><p>'+esc(w.desc)+'</p>'+
      '<div class="pk-round-box"><label for="wcRoundSel">총 라운드를 선택하세요.</label>'+
      '<select id="wcRoundSel">'+[64,32,16,8,4].filter(function(n){return n<=w.items.length;}).map(function(n){return '<option value="'+n+'"'+(n===Math.min(32,Math.pow(2,Math.floor(Math.log2(w.items.length))))?' selected':'')+'>'+n+'강</option>';}).join('')+'</select>'+
      '<p id="wcRoundInfo"></p></div>'+
      '<div class="pk-popup-btns"><button type="button" class="pk-go" id="wcGo">시작하기</button>'+
      '<button type="button" class="pk-list-btn" id="wcToList">이상형 월드컵</button></div></div>';
    document.body.appendChild(pop);
    var sel=pop.querySelector('#wcRoundSel'),info=pop.querySelector('#wcRoundInfo');
    function upd(){info.textContent='총 '+w.items.length+'명의 후보 중 무작위 '+sel.value+'명이 대결합니다.';}
    sel.addEventListener('change',upd);upd();
    function close(){pop.remove();document.removeEventListener('keydown',onKey);}
    function onKey(e){if(e.key==='Escape')close();}
    document.addEventListener('keydown',onKey);
    pop.addEventListener('click',function(e){if(e.target===pop)close();});
    pop.querySelector('.pk-popup-x').addEventListener('click',close);
    pop.querySelector('#wcToList').addEventListener('click',function(){close();wcList();document.getElementById('worldcup').scrollIntoView({behavior:'smooth'});});
    pop.querySelector('#wcGo').addEventListener('click',function(){
      var n=+sel.value;close();wcStart(w,n);
      document.getElementById('worldcup').scrollIntoView({behavior:'smooth'});
    });
    pop.querySelector('#wcGo').focus();
  }
  function wcDetail(id){wcList();wcRoundPopup(id);}
  function wcStart(w,n){
    try{var log=wcLog(w.id);log.push(Date.now());localStorage.setItem('wc-playlog-'+w.id,JSON.stringify(log.slice(-200)));}catch(e){}
    wc={game:w,pool:shuffle(w.items).slice(0,n),next:[],idx:0,rank:[]};wcRender();
  }
  function wcCard(item,side){
    return '<button type="button" class="pk-vs-card" data-side="'+side+'" style="background:'+item.g+'">'+
      wcVisual(item,item.img?'pk-vs-img':'pk-vs-emoji')+'<span class="pk-vs-name">'+esc(item.t)+'</span></button>';
  }
  function wcRender(){
    if(wc.pool.length===1&&wc.idx===0){wcWinner(wc.pool[0]);return;}
    var a=wc.pool[wc.idx],b=wc.pool[wc.idx+1],no=wc.idx/2+1,total=wc.pool.length/2;
    wcStage.innerHTML='<div class="pk-battle">'+
      '<div class="pk-battle-head"><b>'+esc(wc.game.title)+'</b><span>'+roundName(wc.pool.length)+'&nbsp;&nbsp;'+no+'/'+total+'</span></div>'+
      '<div class="pk-vs" id="pkVs">'+wcCard(a,0)+'<div class="pk-vs-mark">VS</div>'+wcCard(b,1)+'</div>'+
      '<p class="pk-quit"><button type="button" id="wcQuit">그만하고 목록으로</button></p></div>';
    document.getElementById('wcQuit').addEventListener('click',wcList);
    wcStage.querySelectorAll('.pk-vs-card').forEach(function(btn){
      btn.addEventListener('click',function(){
        var win=btn.dataset.side==='0'?a:b, lose=btn.dataset.side==='0'?b:a;
        var vs=document.getElementById('pkVs');
        vs.classList.add('locked',btn.dataset.side==='0'?'picked-left':'picked-right');
        setTimeout(function(){
          wc.rank.unshift({item:lose,round:roundName(wc.pool.length)});
          wc.next.push(win); wc.idx+=2;
          if(wc.idx>=wc.pool.length){wc.pool=wc.next;wc.next=[];wc.idx=0;}
          wcRender();
        },650);
      });
    });
  }
  function wcWinner(w){
    var game=wc.game;
    try{var wins=wcWins(game.id);wins[w.t]=(wins[w.t]||0)+1;localStorage.setItem('wc-wins-'+game.id,JSON.stringify(wins));}catch(e){}
    var rows=wc.rank.slice(0,7).map(function(r,i){
      return '<li><span>'+(i+2)+'위</span><b>'+r.item.e+' '+esc(r.item.t)+'</b><small>'+r.round+' 탈락</small></li>';
    }).join('');
    wcStage.innerHTML='<div class="pk-board pk-page"><p class="pk-sub">🏆 '+esc(game.title)+' 우승</p>'+
      '<div class="piku-winner" style="background:'+w.g+'">'+(w.img?'<img class="pk-winner-img" src="'+esc(w.img)+'" alt="">':'<span>'+esc(w.e)+'</span>')+'<b>'+esc(w.t)+'</b></div>'+
      '<h3>우승은 “'+esc(w.t)+'”</h3><p>'+esc(w.d)+'</p>'+
      '<ol class="pk-rank-list">'+rows+'</ol>'+
      '<div class="pk-btns center"><button type="button" class="pk-start" id="wcAgain">▶ 다시 하기</button>'+
      '<button type="button" class="pk-rank-btn" id="wcRankView">☰ 랭킹보기</button>'+
      '<button type="button" class="pk-share" id="wcCopy">↗ 결과 공유</button>'+
      '<button type="button" class="pk-share" id="wcOthers">다른 월드컵 하기</button></div></div>';
    document.getElementById('wcAgain').addEventListener('click',function(){wcRoundPopup(game.id);});
    document.getElementById('wcRankView').addEventListener('click',function(){wcRanking(game.id);});
    document.getElementById('wcOthers').addEventListener('click',wcList);
    document.getElementById('wcCopy').addEventListener('click',function(){wcShare(game.id,this);});
  }
  if(wcStage){
    var m=/^#worldcup-([a-z]+)$/.exec(location.hash||'');
    if(m&&WORLDCUPS.some(function(w){return w.id===m[1];})) wcDetail(m[1]); else wcList();
  }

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
