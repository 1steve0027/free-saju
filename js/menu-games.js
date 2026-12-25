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
  var GRADS=['linear-gradient(160deg,#ff9a9e,#fecfef)','linear-gradient(160deg,#f6d365,#fda085)','linear-gradient(160deg,#667eea,#764ba2)','linear-gradient(160deg,#43e97b,#38f9d7)','linear-gradient(160deg,#fa709a,#fee140)','linear-gradient(160deg,#30cfd0,#330867)','linear-gradient(160deg,#a8edea,#fed6e3)','linear-gradient(160deg,#ff0844,#ffb199)','linear-gradient(160deg,#fddb92,#d1fdff)','linear-gradient(160deg,#4facfe,#00f2fe)','linear-gradient(160deg,#c471f5,#fa71cd)','linear-gradient(160deg,#f9d423,#ff4e50)','linear-gradient(160deg,#a18cd1,#fbc2eb)','linear-gradient(160deg,#84fab0,#8fd3f4)','linear-gradient(160deg,#2b5876,#4e4376)','linear-gradient(160deg,#f83600,#f9d423)'];
  function W(id,cat,title,desc,tags,items){
    return {id:id,cat:cat,title:title,desc:desc,tags:tags,items:items.map(function(s,i){
      var p=s.split('|');return {e:p[0],t:p[1],d:p[2]||'',g:GRADS[i%GRADS.length]};
    })};
  }
  var WORLDCUPS=[
   W('ideal','연애','이상형 매력 월드컵','16가지 매력 중 더 끌리는 쪽을 골라 보세요. 마지막까지 남는 매력이 내 이상형 핵심이에요.','이상형,연애,매력',[
    '💬|다정한 말투|말 한마디가 따뜻해서 마음이 놓이는 사람','😂|웃음이 많은|별것 아닌 일에도 같이 웃어 주는 사람','🧠|똑똑한 대화|이야기할수록 생각이 떠오르는 사람','💪|든든한 체력|운동도 여행도 함께해 주는 사람',
    '🍳|요리 잘하는|집밥 한 상으로 위로해 주는 사람','🎧|취향이 맞는|음악·영화 취향이 겹치는 사람','🌿|차분한 성격|급한 상황에서도 중심을 잡는 사람','🔥|열정적인|자기 일에 진심인 사람',
    '🐶|동물 좋아하는|동물 앞에서 부드러워지는 사람','✈️|여행 좋아하는|주말이면 떠나자고 하는 사람','🏠|집순이·집돌이|집에서 뒹구는 시간이 행복한 사람','💰|알뜰한 경제관념|돈 관리를 똑소리 나게 하는 사람',
    '🎨|감각 있는 스타일|옷차림도 공간도 센스 있는 사람','🤝|약속 잘 지키는|말한 건 꼭 지키는 사람','🌙|밤 대화가 잘 통하는|새벽까지 속 얘기를 나누는 사람','☀️|아침형 부지런함|일찍 일어나 하루를 시작하는 사람']),
   W('date','연애','데이트 코스 월드컵','연인과 하루를 보낸다면 어디로 갈까요? 가장 설레는 데이트를 골라 보세요.','데이트,연애,주말',[
    '🎬|영화관 데이트|팝콘 나눠 먹으며 영화 한 편','🌊|바다 드라이브|창문 열고 바닷바람 맞기','🍜|맛집 투어|줄 서서라도 먹는 그 집','🎡|놀이공원|롤러코스터 타고 소리 지르기',
    '☕|감성 카페|사진 찍고 수다 떨기','🏕️|캠핑·글램핑|밤하늘 보며 고기 굽기','🎨|전시회 관람|작품 앞에서 취향 나누기','🧺|한강 피크닉|돗자리 펴고 치킨 먹기',
    '🎤|노래방|듀엣곡으로 분위기 올리기','📚|서점 데이트|서로 책 골라 주기','🌸|꽃구경 산책|계절 꽃 아래 사진 찍기','🍰|베이킹 클래스|같이 만들어 같이 먹기',
    '🎮|게임방·오락실|내기 게임으로 승부 보기','🌃|야경 명소|밤 도시 불빛 구경하기','🛍️|쇼핑 데이트|서로 옷 골라 주기','🏠|집에서 영화·배달|가장 편한 우리만의 시간']),
   W('food','음식','최강 음식 월드컵','평생 하나만 먹어야 한다면? 한국인이 사랑하는 음식 16가지 대결이에요.','음식,맛집,먹방',[
    '🍜|라면|밤에 끓여 먹는 그 맛','🍗|치킨|바삭한 튀김옷과 맥주','🥩|삼겹살|불판 위 지글지글','🍲|김치찌개|밥 두 공기 예약',
    '🍣|초밥|신선한 회 한 점','🍕|피자|치즈 늘어나는 한 조각','🍔|햄버거|한 입에 꽉 차는 만족감','🌶️|떡볶이|매콤달콤 국민 간식',
    '🍝|파스타|데이트 메뉴 단골','🥘|부대찌개|햄과 소시지 가득','🍖|족발·보쌈|야식의 왕','🍛|카레라이스|진한 향과 부드러운 맛',
    '🥟|만두|한 입 베어 무는 육즙','🍦|아이스크림|식후 디저트 필수','🥓|곱창·막창|소주 한잔 곁들이기','🍚|비빔밥|쓱쓱 비벼 한 숟가락']),
   W('travel','여행','여행지 월드컵','다음 휴가, 어디로 떠날까요? 가고 싶은 여행지 16곳 중 최고를 뽑아 보세요.','여행,휴가,해외여행',[
    '🇯🇵|일본|가깝고 맛있는 여행','🇹🇭|태국 방콕|마사지와 야시장','🏝️|제주도|국내 여행의 정석','🇻🇳|베트남 다낭|가성비 휴양지',
    '🇫🇷|프랑스 파리|에펠탑 앞 사진 한 장','🇺🇸|미국 뉴욕|영화 속 그 거리','🏖️|몰디브|바다 위 수상 가옥','🇮🇹|이탈리아 로마|역사와 파스타',
    '🌋|아이슬란드 오로라|밤하늘의 초록 커튼','🇨🇭|스위스 알프스|기차 타고 설산 구경','🇪🇸|스페인 바르셀로나|가우디 건축 투어','🦘|호주 시드니|오페라하우스와 바다',
    '🇬🇧|영국 런던|비 오는 날의 감성','🌺|하와이|서핑과 석양','🇹🇷|튀르키예 카파도키아|열기구 가득한 하늘','🏔️|강원도 산골|조용한 힐링 여행']),
   W('animal','라이프','귀여운 동물 월드컵','보기만 해도 힐링되는 동물 16종, 내 최애는 누구일까요?','동물,힐링,반려동물',[
    '🐶|강아지|꼬리 흔들며 반겨 주는 친구','🐱|고양이|도도하지만 가끔 애교','🐰|토끼|쫑긋한 귀와 솜털','🐼|판다|대나무 먹는 모습이 힐링',
    '🦦|수달|손잡고 둥둥 떠다니기','🐧|펭귄|뒤뚱뒤뚱 걷는 모습','🦊|여우|뾰족한 귀와 풍성한 꼬리','🐨|코알라|유칼립투스 껴안고 낮잠',
    '🦔|고슴도치|작고 동그란 가시 공','🐹|햄스터|볼주머니 가득 씨앗','🦉|부엉이|동그란 눈으로 응시','🐬|돌고래|바다 위 점프',
    '🦁|사자|당당한 갈기의 왕','🐘|코끼리|긴 코로 물 뿌리기','🦒|기린|높은 곳 잎사귀 먹기','🐢|거북이|느긋한 여유의 상징']),
   W('lucky','라이프','행운템 월드컵','내 사주에 부족한 기운을 채워 줄 행운템, 가장 갖고 싶은 건 무엇인가요?','행운템,사주,선물',[
    '🪴|공기정화 식물|초록 기운으로 공간 정화','🕯️|향초 세트|은은한 향으로 마음 안정','💡|무드등|밤을 따뜻하게 밝혀 주기','👛|레드 포인트 지갑|재물운을 부르는 빨강',
    '🍵|도자기 머그컵|따뜻한 차 한 잔의 여유','📓|다이어리|계획 세우는 습관 만들기','⏰|탁상시계|시간을 다스리는 사람','💧|가습기|건조한 방에 촉촉함',
    '🐠|미니 어항|물멍으로 힐링하기','🛁|입욕제 세트|하루 피로 풀기','😴|수면 안대|깊은 잠으로 재충전','🎒|산책용 운동화|걷기 습관 시작하기',
    '🧴|편백 디퓨저|숲속 향기 가득','🥤|텀블러|어디서든 내 음료','💍|실버 액세서리|반짝이는 포인트','🛋️|베이지 쿠션|포근한 휴식 공간']),
   W('job','라이프','꿈의 직업 월드컵','다시 태어난다면 어떤 일을 하고 싶나요? 꿈의 직업 16가지 대결이에요.','직업,꿈,진로',[
    '👨‍🍳|요리사|내 음식으로 사람들을 행복하게','🎤|가수|무대 위에서 노래하기','✈️|파일럿|하늘을 날아다니는 삶','🩺|의사|사람을 살리는 일',
    '🎨|화가·디자이너|내 감각으로 세상 꾸미기','💻|개발자|코드로 서비스 만들기','📸|사진작가|순간을 영원히 남기기','🏫|선생님|누군가의 성장을 돕기',
    '🚀|우주비행사|지구 밖으로 나가 보기','🎬|영화감독|내 이야기를 스크린에','🐾|수의사|동물들의 주치의','🏆|운동선수|경기장에서 환호 받기',
    '✍️|작가|책 한 권으로 마음 전하기','🌱|농부·정원사|자연과 함께 사는 삶','💼|사업가|내 회사 키워 보기','🔮|점술가|사람들의 고민 들어 주기']),
   W('hobby','라이프','취미 월드컵','주말에 하나만 할 수 있다면? 내 취향 저격 취미를 골라 보세요.','취미,주말,힐링',[
    '🎮|게임|밤새 레벨업 하기','📚|독서|책 속 세계로 여행','🏃|러닝|바람 맞으며 달리기','🎸|악기 연주|좋아하는 곡 완주하기',
    '🍳|요리·베이킹|새 레시피 도전','📷|사진 찍기|일상의 순간 기록','🧶|뜨개질·공예|손으로 만드는 재미','🏊|수영|물속에서 자유롭게',
    '🎣|낚시|기다림 끝의 손맛','🧘|요가·명상|몸과 마음 비우기','🎲|보드게임|친구들과 승부 보기','🌿|식물 키우기|새잎 돋는 기쁨',
    '🎤|노래 부르기|스트레스 날리기','🚴|자전거 타기|강변 따라 달리기','🎬|영화 감상|명작 몰아보기','✈️|여행 계획 세우기|떠나기 전 설렘']),
   W('movie','라이프','영화 장르 월드컵','오늘 밤 영화 한 편, 어떤 장르를 고르시겠어요?','영화,장르,주말',[
    '😂|코미디|웃다가 배 아픈 영화','💗|로맨스|설레는 사랑 이야기','🔫|액션|시원한 타격감','👻|공포|등골 서늘한 밤',
    '🕵️|추리·스릴러|범인은 누구일까','🚀|SF|미래 세계 상상하기','🧙|판타지|마법 세계 모험','😢|감동 드라마|눈물 쏙 빼는 이야기',
    '🎵|뮤지컬|노래와 춤이 가득','🦸|히어로|세상을 구하는 영웅','🐾|애니메이션|어른도 울리는 명작','📜|사극|옛 시대의 이야기',
    '🏆|스포츠|역전승의 짜릿함','👨‍👩‍👧|가족 영화|함께 보는 따뜻함','🌍|다큐멘터리|진짜 이야기','🎭|미스터리|끝까지 궁금한 전개']),
   W('cafe','음식','카페 메뉴 월드컵','카페에 가면 꼭 시키는 메뉴, 당신의 최애 음료는 무엇인가요?','카페,커피,디저트',[
    '☕|아메리카노|깔끔한 기본 중 기본','🥛|카페라떼|부드러운 우유 거품','🍵|말차라떼|쌉싸름한 초록빛','🧋|버블티|쫀득한 펄 씹는 재미',
    '🍓|딸기라떼|달콤한 분홍빛','🍫|초코라떼|당 충전 제대로','🍋|레몬에이드|상큼하게 리프레시','🥤|콜드브루|진하고 부드러운 맛',
    '🍰|치즈케이크|꾸덕한 한 조각','🥐|크루아상|겹겹이 바삭한 결','🍮|푸딩|탱글탱글 달콤함','🧁|머핀|커피와 찰떡궁합',
    '🍧|빙수|여름엔 역시 빙수','🫖|허브티|향으로 쉬어 가기','🥥|코코넛 커피|이국적인 달콤함','🍦|아포가토|아이스크림에 에스프레소']),
   W('home','라이프','집 스타일 월드컵','내가 살고 싶은 집은 어떤 모습일까요? 인테리어 취향을 골라 보세요.','집,인테리어,취향',[
    '🌿|식물 가득한 집|초록으로 채운 공간','🤍|화이트 미니멀|깔끔하고 넓어 보이는 집','🪵|원목 우드톤|따뜻하고 편안한 분위기','🏙️|고층 뷰 아파트|창밖 도시 야경',
    '🏡|마당 있는 주택|텃밭 가꾸며 살기','🌊|바다 보이는 집|아침마다 파도 소리','📚|책장 가득한 서재|책에 둘러싸인 삶','🎮|게임방 있는 집|내 취미 전용 공간',
    '🛁|큰 욕조 있는 집|반신욕으로 힐링','🍳|넓은 주방|요리하는 즐거움','🌞|햇살 잘 드는 집|아침 햇빛 가득','🐱|반려동물 맞춤 집|캣타워와 마당',
    '🎨|컬러풀한 집|개성 넘치는 색감','🏕️|캠핑 감성 집|집에서도 아웃도어','💡|조명 맛집|밤 분위기 최고','🧺|수납 완벽한 집|정리된 깔끔함']),
   W('weekend','라이프','주말 계획 월드컵','이번 주말, 가장 하고 싶은 일은 무엇인가요?','주말,휴식,계획',[
    '😴|늦잠 자기|알람 없이 푹 자기','🧹|대청소|집안 싹 정리하기','🍜|맛집 탐방|새로 생긴 가게 가기','🎬|영화 몰아보기|팝콘과 함께 정주행',
    '🏃|운동하기|땀 흘리고 개운하게','👨‍👩‍👧|가족과 시간|부모님 뵈러 가기','🍻|친구 만나기|수다로 스트레스 해소','📚|카페에서 공부|자기계발 시간',
    '🛍️|쇼핑하기|나에게 주는 선물','🌳|공원 산책|햇살 받으며 걷기','🎮|게임 삼매경|밀린 퀘스트 깨기','🍳|집밥 해 먹기|정성 가득 한 상',
    '✈️|당일치기 여행|가까운 곳으로 훌쩍','💆|마사지·스파|몸 풀고 재충전','🎨|원데이 클래스|새로운 것 배우기','📱|아무것도 안 하기|그냥 뒹굴뒹굴'])
  ];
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
        '<div class="pk-thumb"><i style="background:'+a.g+'">'+a.e+'</i><i style="background:'+b.g+'">'+b.e+'</i></div>'+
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
      '<select id="wcRoundSel"><option value="16" selected>16강</option><option value="8">8강</option><option value="4">4강</option></select>'+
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
      '<span class="pk-vs-emoji">'+item.e+'</span><span class="pk-vs-name">'+esc(item.t)+'</span></button>';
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
      '<div class="piku-winner" style="background:'+w.g+'"><span>'+w.e+'</span><b>'+esc(w.t)+'</b></div>'+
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
