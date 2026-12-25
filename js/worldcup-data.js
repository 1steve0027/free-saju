/* 이상형 월드컵 기본 데이터 + 관리자 수정 적용 (이 기기 localStorage)
 * 정적 사이트라 서버 저장이 없어요. 전체 방문자에게 적용하려면 관리자에서
 * 설정을 내보내 이 파일의 DEFAULTS에 반영해 배포해야 해요. */
(function () {
  'use strict';
var GRADS=['linear-gradient(160deg,#ff9a9e,#fecfef)','linear-gradient(160deg,#f6d365,#fda085)','linear-gradient(160deg,#667eea,#764ba2)','linear-gradient(160deg,#43e97b,#38f9d7)','linear-gradient(160deg,#fa709a,#fee140)','linear-gradient(160deg,#30cfd0,#330867)','linear-gradient(160deg,#a8edea,#fed6e3)','linear-gradient(160deg,#ff0844,#ffb199)','linear-gradient(160deg,#fddb92,#d1fdff)','linear-gradient(160deg,#4facfe,#00f2fe)','linear-gradient(160deg,#c471f5,#fa71cd)','linear-gradient(160deg,#f9d423,#ff4e50)','linear-gradient(160deg,#a18cd1,#fbc2eb)','linear-gradient(160deg,#84fab0,#8fd3f4)','linear-gradient(160deg,#2b5876,#4e4376)','linear-gradient(160deg,#f83600,#f9d423)'];
function W(id,cat,title,desc,tags,items){
  return {id:id,cat:cat,title:title,desc:desc,tags:tags,items:items.map(function(s,i){
    var p=s.split('|');return {e:p[0],t:p[1],d:p[2]||'',g:GRADS[i%GRADS.length],img:p[3]||'',src:p[4]||''};
  })};
}
var DEFAULTS=[
 W('idol','연애','여자 아이돌 이상형 월드컵','자신의 이상형에 더 가까운 여자 아이돌을 골라 주세요. 인기 여자 아이돌 16명 중 마지막까지 남는 한 명이 내 이상형이에요.','여자아이돌,여돌,아이돌,이상형',[
  '✨|장원영|IVE|https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Jang_Won-young_of_Ive%2C_April_16%2C_2025.png/960px-Jang_Won-young_of_Ive%2C_April_16%2C_2025.png',
  '✨|안유진|IVE|https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/An_Yu-jin_of_Ive%2C_April_19%2C_2025.png/500px-An_Yu-jin_of_Ive%2C_April_19%2C_2025.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20250420132347',
  '✨|카리나|aespa|https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Karina_at_Mise-en-Scene_event_on_19022026_%282%29.png/1280px-Karina_at_Mise-en-Scene_event_on_19022026_%282%29.png',
  '✨|윈터|aespa|https://upload.wikimedia.org/wikipedia/commons/f/f6/230601_Winter_%28aespa%29.jpg',
  '✨|김채원|LE SSERAFIM|https://upload.wikimedia.org/wikipedia/commons/0/0d/Kim_Chaewon_LE_SSERAFIM_220923.jpg',
  '✨|사쿠라|LE SSERAFIM|https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/%EB%AF%B8%EC%95%BC%EC%99%80%ED%82%A4%EC%82%AC%EC%BF%A0%EB%9D%BC.jpg/960px-%EB%AF%B8%EC%95%BC%EC%99%80%ED%82%A4%EC%82%AC%EC%BF%A0%EB%9D%BC.jpg',
  '✨|민지|NewJeans|https://upload.wikimedia.org/wikipedia/commons/7/70/20230905_Minji_%28NewJeans%29.jpg',
  '✨|하니|NewJeans|https://upload.wikimedia.org/wikipedia/commons/2/2c/20230905_Hanni_%28NewJeans%29.jpg',
  '✨|제니|BLACKPINK|https://upload.wikimedia.org/wikipedia/commons/d/de/Jennie_Kim_in_November_2023_(Unedited)_(cropped).jpg',
  '✨|지수|BLACKPINK|https://upload.wikimedia.org/wikipedia/commons/9/93/Jisoo_in_2022.jpg',
  '✨|로제|BLACKPINK|https://upload.wikimedia.org/wikipedia/commons/7/76/Blackpink_Ros%C3%A9_Rimowa_3.jpg',
  '✨|리사|BLACKPINK|https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/BLACKPINK%27s_Lisa_for_BULGARI_June_2023_01.jpg/1280px-BLACKPINK%27s_Lisa_for_BULGARI_June_2023_01.jpg',
  '✨|나연|TWICE|https://upload.wikimedia.org/wikipedia/commons/2/2d/Nayeon_in_November_2025.png',
  '✨|사나|TWICE|https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/2025_Sana_Minatozaki_from_TWICE.jpg/960px-2025_Sana_Minatozaki_from_TWICE.jpg',
  '✨|쯔위|TWICE|https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Tzuyu_at_Gucci_Ancora_on_05032024_(3).png/1280px-Tzuyu_at_Gucci_Ancora_on_05032024_(3).png',
  '✨|아이유|솔로|https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/IU_%40_K-Expo_PhotoCall%2C_28_August_2025_02.png/960px-IU_%40_K-Expo_PhotoCall%2C_28_August_2025_02.png']),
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

  /* 추가 월드컵 50개 (js/worldcup-data2.js에서 로드) */
  (window.WORLDCUP_EXTRA || []).forEach(function (x) {
    DEFAULTS.push(W(x[0], x[1], x[2], x[3], x[4], x[5]));
  });

  /* 여자 아이돌 사진 출처 (2026-12-25 Wikimedia Commons 파일 페이지에서 확인)
   * license가 비어 있으면 버전·라이선스를 확정하지 못한 것이므로 화면에는
   * '원본 페이지에서 확인'으로 표시한다. 사진 URL 자체는 바꾸지 않는다. */
  var PHOTO_CREDITS = {
    '장원영': { author: '티비텐 TV10', license: 'CC BY 3.0' },
    '안유진': { author: '티비텐 TV10', license: 'CC BY 3.0' },
    '카리나': { author: '티비텐 TV10', license: 'CC BY 4.0' },
    '윈터': { author: '티비텐', license: 'CC BY 3.0' },
    '김채원': { author: 'MUSHROOM COMPANY', license: 'CC BY 3.0' },
    /* 업로더 Kaming309의 자작 주장이나 라이선스 문구를 확인하지 못했고,
       워터마크를 지운 편집 이력이 있어 미확인으로 둔다. */
    '사쿠라': { author: 'Kaming309 (업로더 자작 주장)', license: '' },
    '민지': { author: 'K-POPIT 케이팝잇', license: 'CC BY 3.0' },
    '하니': { author: 'K-POPIT 케이팝잇', license: 'CC BY 3.0' },
    '제니': { author: '', license: 'CC BY 3.0' },
    '지수': { author: 'Off the page', license: 'CC BY' },
    '로제': { author: 'TV10', license: 'CC BY 3.0' },
    '리사': { author: '티비텐', license: 'CC BY 3.0' },
    /* 지수·나연·사나·아이유는 CC BY인 것은 확인되나 파일 페이지의 버전
       표기가 촬영·업로드 시점과 맞지 않아 버전을 확정하지 않는다. */
    '나연': { author: 'TV10', license: 'CC BY' },
    '사나': { author: '티비텐 TV10', license: 'CC BY' },
    '쯔위': { author: '티비텐 TV10', license: 'CC BY 3.0' },
    '아이유': { author: '티비텐', license: 'CC BY' }
  };
  window.WORLDCUP_PHOTO_CREDITS = PHOTO_CREDITS;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function str(v, max) { return typeof v === 'string' ? v.slice(0, max) : ''; }
  function sanitize(list) {
    if (!Array.isArray(list) || !list.length || list.length > 100) return null;
    var ids = {}, out = [];
    for (var i = 0; i < list.length; i++) {
      var w = list[i];
      if (!w || !/^[a-z0-9][a-z0-9-]{0,40}$/.test(w.id || '') || ids[w.id]) return null;
      ids[w.id] = 1;
      if (!str(w.title, 80).trim() || !Array.isArray(w.items) || w.items.length < 4 || w.items.length > 256) return null;
      var items = [];
      for (var j = 0; j < w.items.length; j++) {
        var it = w.items[j];
        if (!it || !str(it.t, 60).trim()) return null;
        var img = str(it.img, 500).trim();
        if (img && !/^https:\/\/[^\s"'<>]+$/.test(img)) return null;
        var src = str(it.src, 500).trim();
        if (src && !/^https:\/\/[^\s"'<>]+$/.test(src)) src = '';
        items.push({
          e: str(it.e, 16).trim() || '⭐',
          t: str(it.t, 60).trim(),
          d: str(it.d, 160),
          g: GRADS.indexOf(it.g) > -1 ? it.g : GRADS[j % GRADS.length],
          img: img, src: src
        });
      }
      out.push({
        id: w.id, cat: str(w.cat, 20).trim() || '라이프',
        title: str(w.title, 80).trim(), desc: str(w.desc, 300),
        tags: str(w.tags, 200), items: items
      });
    }
    return out;
  }
  window.WORLDCUP_GRADS = GRADS;
  window.WORLDCUP_DEFAULTS = clone(DEFAULTS);
  window.sanitizeWorldcups = sanitize;
  window.getWorldcups = function () {
    try {
      var raw = localStorage.getItem('saju-worldcup-override-v1');
      if (raw) {
        var clean = sanitize(JSON.parse(raw));
        if (clean) return clean;
      }
    } catch (e) {}
    return clone(DEFAULTS);
  };
})();
