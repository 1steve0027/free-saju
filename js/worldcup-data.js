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
  '✨|화사|MAMAMOO|https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/20230918_Hwasa_%28%ED%99%94%EC%82%AC%29.jpg/960px-20230918_Hwasa_%28%ED%99%94%EC%82%AC%29.jpg',
  '✨|제니|BLACKPINK|https://upload.wikimedia.org/wikipedia/commons/d/de/Jennie_Kim_in_November_2023_(Unedited)_(cropped).jpg',
  '✨|지수|BLACKPINK|https://upload.wikimedia.org/wikipedia/commons/9/93/Jisoo_in_2022.jpg',
  '✨|로제|BLACKPINK|https://upload.wikimedia.org/wikipedia/commons/7/76/Blackpink_Ros%C3%A9_Rimowa_3.jpg',
  '✨|리사|BLACKPINK|https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/BLACKPINK%27s_Lisa_for_BULGARI_June_2023_01.jpg/1280px-BLACKPINK%27s_Lisa_for_BULGARI_June_2023_01.jpg',
  '✨|나연|TWICE|https://upload.wikimedia.org/wikipedia/commons/2/2d/Nayeon_in_November_2025.png',
  '✨|사나|TWICE|https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/2025_Sana_Minatozaki_from_TWICE.jpg/960px-2025_Sana_Minatozaki_from_TWICE.jpg',
  '✨|쯔위|TWICE|https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Tzuyu_at_Gucci_Ancora_on_05032024_(3).png/1280px-Tzuyu_at_Gucci_Ancora_on_05032024_(3).png',
  '✨|아이유|솔로|https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/IU_%40_K-Expo_PhotoCall%2C_28_August_2025_02.png/960px-IU_%40_K-Expo_PhotoCall%2C_28_August_2025_02.png']),
 W('ideal','연애','이상형 매력 월드컵','16가지 매력 중 더 끌리는 쪽을 골라 보세요. 마지막까지 남는 매력이 내 이상형 핵심이에요.','이상형,연애,매력',[
  '💬|다정한 말투|말 한마디가 따뜻해서 마음이 놓이는 사람|https://upload.wikimedia.org/wikipedia/commons/f/f0/Two_young_people_demonstrating_a_lively_conversation.jpg','😂|웃음이 많은|별것 아닌 일에도 같이 웃어 주는 사람|https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Laughing_woman.jpg/960px-Laughing_woman.jpg','🧠|똑똑한 대화|이야기할수록 생각이 떠오르는 사람|https://upload.wikimedia.org/wikipedia/commons/a/a3/SanDiegoCityCollegeLearningResource_-_bookshelf.jpg','💪|든든한 체력|운동도 여행도 함께해 주는 사람|https://upload.wikimedia.org/wikipedia/commons/1/1f/USMC-Rich_Froning_Jr.jpg',
  '🍳|요리 잘하는|집밥 한 상으로 위로해 주는 사람|https://upload.wikimedia.org/wikipedia/commons/f/f8/Agdz-rosino-05.jpg','🎧|취향이 맞는|음악·영화 취향이 겹치는 사람|https://upload.wikimedia.org/wikipedia/commons/2/24/ACL2009SBH.jpg','🌿|차분한 성격|급한 상황에서도 중심을 잡는 사람|https://upload.wikimedia.org/wikipedia/commons/e/ed/Sacred_lotus_Nelumbo_nucifera.jpg','🔥|열정적인|자기 일에 진심인 사람|https://upload.wikimedia.org/wikipedia/commons/1/19/Crack_climbing_in_Indian_Creek%2C_Utah.jpg',
  '🐶|동물 좋아하는|동물 앞에서 부드러워지는 사람|https://upload.wikimedia.org/wikipedia/commons/d/df/The_usual_suspects%2C_redux_._._._Plus_one_additional_dog._%283587242113%29.jpg','✈️|여행 좋아하는|주말이면 떠나자고 하는 사람|https://upload.wikimedia.org/wikipedia/commons/8/88/Urban_backpacking.jpg','🏠|집순이·집돌이|집에서 뒹구는 시간이 행복한 사람|https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/2009-05-16_Main_office_lobby_at_Hampton_Forest_Apartments.jpg/3840px-2009-05-16_Main_office_lobby_at_Hampton_Forest_Apartments.jpg','💰|알뜰한 경제관념|돈 관리를 똑소리 나게 하는 사람|https://upload.wikimedia.org/wikipedia/commons/e/e2/Sparschwein_Haspa02.jpg',
  '🎨|감각 있는 스타일|옷차림도 공간도 센스 있는 사람|https://upload.wikimedia.org/wikipedia/commons/a/a6/Carolina_Herrera_AW14_12.jpg','🤝|약속 잘 지키는|말한 건 꼭 지키는 사람|https://upload.wikimedia.org/wikipedia/commons/6/69/Hermandad_-_friendship.jpg','🌙|밤 대화가 잘 통하는|새벽까지 속 얘기를 나누는 사람|https://upload.wikimedia.org/wikipedia/commons/2/22/Astronomy_Amateur_3_V2.jpg','☀️|아침형 부지런함|일찍 일어나 하루를 시작하는 사람|https://upload.wikimedia.org/wikipedia/commons/8/8b/2010-07-20_Black_windup_alarm_clock_face.jpg']),
 W('date','연애','데이트 코스 월드컵','연인과 하루를 보낸다면 어디로 갈까요? 가장 설레는 데이트를 골라 보세요.','데이트,연애,주말',[
  '🎬|영화관 데이트|팝콘 나눠 먹으며 영화 한 편|https://upload.wikimedia.org/wikipedia/commons/b/b1/Ptuj%2C_city_cinema.jpg','🌊|바다 드라이브|창문 열고 바닷바람 맞기|https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Spring_Lake%2C_New_Jersey_Beach_at_Sunrise.jpg/3840px-Spring_Lake%2C_New_Jersey_Beach_at_Sunrise.jpg','🍜|맛집 투어|줄 서서라도 먹는 그 집|https://upload.wikimedia.org/wikipedia/commons/6/62/Barbieri_-_ViaSophia25668.jpg','🎡|놀이공원|롤러코스터 타고 소리 지르기|https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/%ED%8F%AC%EC%8B%9C%EC%A6%8C%EC%8A%A4_%EC%82%B0%EB%A6%AC%EC%98%A4%EB%8C%84%EC%8A%A4%ED%83%80%EC%9E%84_2025.jpg/3840px-%ED%8F%AC%EC%8B%9C%EC%A6%8C%EC%8A%A4_%EC%82%B0%EB%A6%AC%EC%98%A4%EB%8C%84%EC%8A%A4%ED%83%80%EC%9E%84_2025.jpg',
  '☕|감성 카페|사진 찍고 수다 떨기|https://upload.wikimedia.org/wikipedia/commons/f/fd/Caf%C3%A9_de_Flore.jpg','🏕️|캠핑·글램핑|밤하늘 보며 고기 굽기|https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Tent_camping_along_the_Sulayr_trail_in_La_Taha%2C_Sierra_Nevada_National_Park_%28DSCF5147%29.jpg/3840px-Tent_camping_along_the_Sulayr_trail_in_La_Taha%2C_Sierra_Nevada_National_Park_%28DSCF5147%29.jpg','🎨|전시회 관람|작품 앞에서 취향 나누기|https://upload.wikimedia.org/wikipedia/commons/5/53/Le_Louvre_-_Aile_Richelieu.jpg','🧺|한강 피크닉|돗자리 펴고 치킨 먹기|https://upload.wikimedia.org/wikipedia/commons/f/f1/Picnic_basket_01.jpg',
  '🎤|노래방|듀엣곡으로 분위기 올리기|https://upload.wikimedia.org/wikipedia/commons/a/a0/%E5%8D%A1%E6%8B%89OK.jpg','📚|서점 데이트|서로 책 골라 주기|https://upload.wikimedia.org/wikipedia/commons/8/80/Libraria_Carturesti_Carusel_-_Interior_ziua.jpg','🌸|꽃구경 산책|계절 꽃 아래 사진 찍기|https://upload.wikimedia.org/wikipedia/commons/9/96/Sakura_and_Moss_Pink_-_%E6%A1%9C%28%E3%81%95%E3%81%8F%E3%82%89%29%E3%81%A8%E8%8A%9D%E6%A1%9C%28%E3%81%97%E3%81%B0%E3%81%96%E3%81%8F%E3%82%89%29.jpg','🍰|베이킹 클래스|같이 만들어 같이 먹기|https://upload.wikimedia.org/wikipedia/commons/b/ba/Freshly_baked_bread_loaves.jpg',
  '🎮|게임방·오락실|내기 게임으로 승부 보기|https://upload.wikimedia.org/wikipedia/commons/f/ff/Daiichhisega.jpg','🌃|야경 명소|밤 도시 불빛 구경하기|https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Savault_Chapel_Under_Milky_Way_BLS.jpg/3840px-Savault_Chapel_Under_Milky_Way_BLS.jpg','🛍️|쇼핑 데이트|서로 옷 골라 주기|https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/2018_Mall_of_America_01.jpg/3840px-2018_Mall_of_America_01.jpg','🏠|집에서 영화·배달|가장 편한 우리만의 시간|https://upload.wikimedia.org/wikipedia/commons/b/be/Dedicated_home_theater.jpg']),
 W('food','음식','최강 음식 월드컵','평생 하나만 먹어야 한다면? 한국인이 사랑하는 음식 16가지 대결이에요.','음식,맛집,먹방',[
  '🍜|라면|밤에 끓여 먹는 그 맛|https://upload.wikimedia.org/wikipedia/commons/c/c3/Shoyu_Ramen%EF%BC%88Tokyo_Ramen%EF%BC%89_-_01.jpg','🍗|치킨|바삭한 튀김옷과 맥주|https://upload.wikimedia.org/wikipedia/commons/4/46/Iksan_City_48_Korean_Style_Fried_chicken.jpg','🥩|삼겹살|불판 위 지글지글|https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Samgyeopsal-gui.jpg/3840px-Samgyeopsal-gui.jpg','🍲|김치찌개|밥 두 공기 예약|https://upload.wikimedia.org/wikipedia/commons/d/db/Korean_stew_dish_-_Kimchi-jjigae_Kimchi_Stew_2019_%2801%29.jpg',
  '🍣|초밥|신선한 회 한 점|https://upload.wikimedia.org/wikipedia/commons/6/60/Sushi_platter.jpg','🍕|피자|치즈 늘어나는 한 조각|https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Pizza-3007395.jpg/3840px-Pizza-3007395.jpg','🍔|햄버거|한 입에 꽉 차는 만족감|https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/RedDot_Burger.jpg/3840px-RedDot_Burger.jpg','🌶️|떡볶이|매콤달콤 국민 간식|https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Tteokbokki.JPG/3840px-Tteokbokki.JPG',
  '🍝|파스타|데이트 메뉴 단골|https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/%28Pasta%29_by_David_Adam_Kess_%28pic.2%29.jpg/3840px-%28Pasta%29_by_David_Adam_Kess_%28pic.2%29.jpg','🥘|부대찌개|햄과 소시지 가득|https://upload.wikimedia.org/wikipedia/commons/8/82/Budae_jjigae_%2828587380901%29.jpg','🍖|족발·보쌈|야식의 왕|https://upload.wikimedia.org/wikipedia/commons/b/b4/Korean.food-Jokbal-01.jpg','🍛|카레라이스|진한 향과 부드러운 맛|https://upload.wikimedia.org/wikipedia/commons/3/3b/Beef_curry_rice_003.jpg',
  '🥟|만두|한 입 베어 무는 육즙|https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/HK_SYP_%E8%A5%BF%E7%87%9F%E7%9B%A4_Sai_Ying_Pun_Kwan_Yick_Building_%E5%90%8D%E6%98%9F%E6%B5%B7%E9%AE%AE%E9%85%92%E5%AE%B6_Star_Seafood_Restaurant_food_%E5%90%9E%E9%BA%B5_Wonton_dim_sum_October_2020_SS2_01.jpg/3840px-HK_SYP_%E8%A5%BF%E7%87%9F%E7%9B%A4_Sai_Ying_Pun_Kwan_Yick_Building_%E5%90%8D%E6%98%9F%E6%B5%B7%E9%AE%AE%E9%85%92%E5%AE%B6_Star_Seafood_Restaurant_food_%E5%90%9E%E9%BA%B5_Wonton_dim_sum_October_2020_SS2_01.jpg','🍦|아이스크림|식후 디저트 필수|https://upload.wikimedia.org/wikipedia/commons/f/f3/Vanilla_Ice_Cream_Cone_at_Camp_Manitoulin.jpg','🥓|곱창·막창|소주 한잔 곁들이기|https://upload.wikimedia.org/wikipedia/commons/3/37/Gopchang_2.jpg','🍚|비빔밥|쓱쓱 비벼 한 숟가락|https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Dolsot-bibimbap.jpg/3840px-Dolsot-bibimbap.jpg']),
 W('travel','여행','여행지 월드컵','다음 휴가, 어디로 떠날까요? 가고 싶은 여행지 16곳 중 최고를 뽑아 보세요.','여행,휴가,해외여행',[
  '🇯🇵|일본|가깝고 맛있는 여행|https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg/3840px-View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg','🇹🇭|태국 방콕|마사지와 야시장|https://upload.wikimedia.org/wikipedia/commons/7/7d/4Y1A1159_Bangkok_%2833536795515%29.jpg','🏝️|제주도|국내 여행의 정석|https://upload.wikimedia.org/wikipedia/commons/c/c6/Jeju_Island.jpg','🇻🇳|베트남 다낭|가성비 휴양지|https://upload.wikimedia.org/wikipedia/commons/2/2a/Dragon_Bridge%2C_Da_Nang_during_day_-_20230819_%28cropped%29.jpg',
  '🇫🇷|프랑스 파리|에펠탑 앞 사진 한 장|https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg/3840px-La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg','🇺🇸|미국 뉴욕|영화 속 그 거리|https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg/3840px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg','🏖️|몰디브|바다 위 수상 가옥|https://upload.wikimedia.org/wikipedia/commons/3/31/Tetiaroa_from_sky.JPG','🇮🇹|이탈리아 로마|역사와 파스타|https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Rom_%28IT%29%2C_Kolosseum_--_2024_--_0610.jpg/3840px-Rom_%28IT%29%2C_Kolosseum_--_2024_--_0610.jpg',
  '🌋|아이슬란드 오로라|밤하늘의 초록 커튼|https://upload.wikimedia.org/wikipedia/commons/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg','🇨🇭|스위스 알프스|기차 타고 설산 구경|https://upload.wikimedia.org/wikipedia/commons/6/60/Matterhorn_from_Domh%C3%BCtte_-_2.jpg','🇪🇸|스페인 바르셀로나|가우디 건축 투어|https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Evening_light_over_Barcelona.jpg/3840px-Evening_light_over_Barcelona.jpg','🦘|호주 시드니|오페라하우스와 바다|https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg/3840px-Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg',
  '🇬🇧|영국 런던|비 오는 날의 감성|https://upload.wikimedia.org/wikipedia/commons/6/67/London_Skyline_%28125508655%29.jpeg','🌺|하와이|서핑과 석양|https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/City_of_Waikiki_view.jpg/3840px-City_of_Waikiki_view.jpg','🇹🇷|튀르키예 카파도키아|열기구 가득한 하늘|https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg/3840px-Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg','🏔️|강원도 산골|조용한 힐링 여행|https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Dinosaur_Ridge_of_Seoraksan.jpg/3840px-Dinosaur_Ridge_of_Seoraksan.jpg']),
 W('animal','라이프','귀여운 동물 월드컵','보기만 해도 힐링되는 동물 16종, 내 최애는 누구일까요?','동물,힐링,반려동물',[
  '🐶|강아지|꼬리 흔들며 반겨 주는 친구|https://upload.wikimedia.org/wikipedia/commons/0/05/Lengthy_body_Kanni.jpg','🐱|고양이|도도하지만 가끔 애교|https://upload.wikimedia.org/wikipedia/commons/2/25/Siam_lilacpoint.jpg','🐰|토끼|쫑긋한 귀와 솜털|https://upload.wikimedia.org/wikipedia/commons/1/1f/Oryctolagus_cuniculus_Rcdo.jpg','🐼|판다|대나무 먹는 모습이 힐링|https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Grosser_Panda.JPG/3840px-Grosser_Panda.JPG',
  '🦦|수달|손잡고 둥둥 떠다니기|https://upload.wikimedia.org/wikipedia/commons/d/d3/Fischotter%2C_Lutra_Lutra.JPG','🐧|펭귄|뒤뚱뒤뚱 걷는 모습|https://upload.wikimedia.org/wikipedia/commons/0/08/South_Shetland-2016-Deception_Island%E2%80%93Chinstrap_penguin_%28Pygoscelis_antarctica%29_04.jpg','🦊|여우|뾰족한 귀와 풍성한 꼬리|https://upload.wikimedia.org/wikipedia/commons/c/ce/Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog_%284%C3%973%29.jpg','🐨|코알라|유칼립투스 껴안고 낮잠|https://upload.wikimedia.org/wikipedia/commons/4/49/Koala_climbing_tree.jpg',
  '🦔|고슴도치|작고 동그란 가시 공|https://upload.wikimedia.org/wikipedia/commons/7/72/Igel.JPG','🐹|햄스터|볼주머니 가득 씨앗|https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/European_hamster_%28Cricetus_cricetus%29_Meidling.jpg/3840px-European_hamster_%28Cricetus_cricetus%29_Meidling.jpg','🦉|부엉이|동그란 눈으로 응시|https://upload.wikimedia.org/wikipedia/commons/5/56/Bubo_bubo_sibiricus_-_01.JPG','🐬|돌고래|바다 위 점프|https://upload.wikimedia.org/wikipedia/commons/1/10/Tursiops_truncatus_01.jpg',
  '🦁|사자|당당한 갈기의 왕|https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg/3840px-020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg','🐘|코끼리|긴 코로 물 뿌리기|https://upload.wikimedia.org/wikipedia/commons/3/37/African_Bush_Elephant.jpg','🦒|기린|높은 곳 잎사귀 먹기|https://upload.wikimedia.org/wikipedia/commons/9/9e/Giraffe_Mikumi_National_Park.jpg','🐢|거북이|느긋한 여유의 상징|https://upload.wikimedia.org/wikipedia/commons/6/6e/Chelonia_mydas_is_going_for_the_air_edit.jpg']),
 W('lucky','라이프','행운템 월드컵','내 사주에 부족한 기운을 채워 줄 행운템, 가장 갖고 싶은 건 무엇인가요?','행운템,사주,선물',[
  '🪴|공기정화 식물|초록 기운으로 공간 정화|https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Orkide_i_finstua_mot_vest.jpg/3840px-Orkide_i_finstua_mot_vest.jpg','🕯️|향초 세트|은은한 향으로 마음 안정|https://upload.wikimedia.org/wikipedia/commons/a/aa/LA2_Skultuna_kontorsljusstake.jpg','💡|무드등|밤을 따뜻하게 밝혀 주기|https://upload.wikimedia.org/wikipedia/commons/4/4f/LED_nightlight_with_switch.JPG','👛|레드 포인트 지갑|재물운을 부르는 빨강|https://upload.wikimedia.org/wikipedia/commons/3/3c/WalletMpegMan.jpg',
  '🍵|도자기 머그컵|따뜻한 차 한 잔의 여유|https://upload.wikimedia.org/wikipedia/commons/b/b8/Mug_of_Tea.JPG','📓|다이어리|계획 세우는 습관 만들기|https://upload.wikimedia.org/wikipedia/commons/e/ea/Notebooks.jpg','⏰|탁상시계|시간을 다스리는 사람|https://upload.wikimedia.org/wikipedia/commons/c/cf/Pendulum_clock_by_Jacob_Kock%2C_antique_furniture_photography%2C_IMG_0931_edit.jpg','💧|가습기|건조한 방에 촉촉함|https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Furnace_humidifier.jpg/3840px-Furnace_humidifier.jpg',
  '🐠|미니 어항|물멍으로 힐링하기|https://upload.wikimedia.org/wikipedia/commons/a/a8/Amaterske_akvarium.jpg','🛁|입욕제 세트|하루 피로 풀기|https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Pink_cloud_rainbow_bath_bomb.webm/1920px-Pink_cloud_rainbow_bath_bomb.webm.jpg','😴|수면 안대|깊은 잠으로 재충전|https://upload.wikimedia.org/wikipedia/commons/c/cc/Truly_and_Bluford_Asleep_on_Middeck_-_GPN-2000-001079.jpg','🎒|산책용 운동화|걷기 습관 시작하기|https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Air_Jordan_1_Banned.jpg/3840px-Air_Jordan_1_Banned.jpg',
  '🧴|편백 디퓨저|숲속 향기 가득|https://upload.wikimedia.org/wikipedia/commons/c/c3/Aromatas.JPG','🥤|텀블러|어디서든 내 음료|https://upload.wikimedia.org/wikipedia/commons/0/07/Multi-use_water_bottle.JPG','💍|실버 액세서리|반짝이는 포인트|https://upload.wikimedia.org/wikipedia/commons/1/15/Gold_charm_bracelet.JPG','🛋️|베이지 쿠션|포근한 휴식 공간|https://upload.wikimedia.org/wikipedia/commons/d/dd/Throw_Pillows_%28Scatter_Cushions%29.jpg']),
 W('job','라이프','꿈의 직업 월드컵','다시 태어난다면 어떤 일을 하고 싶나요? 꿈의 직업 16가지 대결이에요.','직업,꿈,진로',[
  '👨‍🍳|요리사|내 음식으로 사람들을 행복하게|https://upload.wikimedia.org/wikipedia/commons/f/f8/Agdz-rosino-05.jpg','🎤|가수|무대 위에서 노래하기|https://upload.wikimedia.org/wikipedia/commons/0/0c/Shure_mikrofon_55S.jpg','✈️|파일럿|하늘을 날아다니는 삶|https://upload.wikimedia.org/wikipedia/commons/3/38/Lt_Mike_Hunter_1.jpg','🩺|의사|사람을 살리는 일|https://upload.wikimedia.org/wikipedia/commons/d/d2/Stethoscope-2.png',
  '🎨|화가·디자이너|내 감각으로 세상 꾸미기|https://upload.wikimedia.org/wikipedia/commons/4/44/StateLibQld_1_102016_Interior_of_Brisbane_Technical_College_Signwriting_class%2C_ca._1900.jpg','💻|개발자|코드로 서비스 만들기|https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Two_women_operating_ENIAC_%28full_resolution%29.jpg/3840px-Two_women_operating_ENIAC_%28full_resolution%29.jpg','📸|사진작가|순간을 영원히 남기기|https://upload.wikimedia.org/wikipedia/commons/e/e9/Photograph_of_a_Photographer.jpg','🏫|선생님|누군가의 성장을 돕기|https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/A_public_high_school_teacher_in_a_classroom_in_the_United_States_08.jpg/3840px-A_public_high_school_teacher_in_a_classroom_in_the_United_States_08.jpg',
  '🚀|우주비행사|지구 밖으로 나가 보기|https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/A_Man_on_the_Moon%2C_AS11-40-5903.jpg/3840px-A_Man_on_the_Moon%2C_AS11-40-5903.jpg','🎬|영화감독|내 이야기를 스크린에|https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Badham_Palance_1974.jpg/3840px-Badham_Palance_1974.jpg','🐾|수의사|동물들의 주치의|https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Surgery_performed_on_a_domestic_cat.jpg/3840px-Surgery_performed_on_a_domestic_cat.jpg','🏆|운동선수|경기장에서 환호 받기|https://upload.wikimedia.org/wikipedia/commons/3/32/Jim_Thorpe%2C_1912_Summer_Olympics.jpg',
  '✍️|작가|책 한 권으로 마음 전하기|https://upload.wikimedia.org/wikipedia/commons/b/b7/MEK_II-371.jpg','🌱|농부·정원사|자연과 함께 사는 삶|https://upload.wikimedia.org/wikipedia/commons/8/81/Woman_at_work%2C_Gujarat.jpg','💼|사업가|내 회사 키워 보기|https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/BG_Group-CNOOC_signing_ceremony_in_Brisbane_hosted_by_QGC_%288712724787%29.jpg/3840px-BG_Group-CNOOC_signing_ceremony_in_Brisbane_hosted_by_QGC_%288712724787%29.jpg','🔮|점술가|사람들의 고민 들어 주기|https://upload.wikimedia.org/wikipedia/commons/d/d9/A_crystal_ball_at_work.jpg']),
 W('hobby','라이프','취미 월드컵','주말에 하나만 할 수 있다면? 내 취향 저격 취미를 골라 보세요.','취미,주말,힐링',[
  '🎮|게임|밤새 레벨업 하기|https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Universum_TV_Multispiel_2006.jpg/3840px-Universum_TV_Multispiel_2006.jpg','📚|독서|책 속 세계로 여행|https://upload.wikimedia.org/wikipedia/commons/9/99/Muse_reading_Louvre_CA2220_%28cropped%29.jpg','🏃|러닝|바람 맞으며 달리기|https://upload.wikimedia.org/wikipedia/commons/c/c3/London_Marathon_24.04.2016_-_DSC04997_%2826015726153%29.jpg','🎸|악기 연주|좋아하는 곡 완주하기|https://upload.wikimedia.org/wikipedia/commons/1/1b/Violin_VL100.png',
  '🍳|요리·베이킹|새 레시피 도전|https://upload.wikimedia.org/wikipedia/commons/b/ba/Freshly_baked_bread_loaves.jpg','📷|사진 찍기|일상의 순간 기록|https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Photographer_Photographing_Nevada_Mountains.jpg/3840px-Photographer_Photographing_Nevada_Mountains.jpg','🧶|뜨개질·공예|손으로 만드는 재미|https://upload.wikimedia.org/wikipedia/commons/0/02/Oma_strickt_Str%C3%BCmpfe.jpg','🏊|수영|물속에서 자유롭게|https://upload.wikimedia.org/wikipedia/commons/4/4a/Depart4x100.jpg',
  '🎣|낚시|기다림 끝의 손맛|https://upload.wikimedia.org/wikipedia/commons/b/b9/Stilts_fishermen_Sri_Lanka_02.jpg','🧘|요가·명상|몸과 마음 비우기|https://upload.wikimedia.org/wikipedia/commons/a/a9/Shiva_Bangalore.jpg','🎲|보드게임|친구들과 승부 보기|https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/US_Navy_110713-N-NT881-124_Personnel_Specialist_2nd_Class_James_Vail%2C_left%2C_and_Boatswain%27s_Mate_2nd_Class_Nathaniel_Eaton_play_board_games_with_ch.jpg/3840px-US_Navy_110713-N-NT881-124_Personnel_Specialist_2nd_Class_James_Vail%2C_left%2C_and_Boatswain%27s_Mate_2nd_Class_Nathaniel_Eaton_play_board_games_with_ch.jpg','🌿|식물 키우기|새잎 돋는 기쁨|https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Cementerio%2C_Tulc%C3%A1n%2C_Ecuador%2C_2015-07-21%2C_DD_60.JPG/3840px-Cementerio%2C_Tulc%C3%A1n%2C_Ecuador%2C_2015-07-21%2C_DD_60.JPG',
  '🎤|노래 부르기|스트레스 날리기|https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Engelbrektskyrkan_h%C3%B6gm%C3%A4ssa_Alla_sj%C3%A4lars_dag_2026_k%C3%B6rframtr%C3%A4dande.jpg/3840px-Engelbrektskyrkan_h%C3%B6gm%C3%A4ssa_Alla_sj%C3%A4lars_dag_2026_k%C3%B6rframtr%C3%A4dande.jpg','🚴|자전거 타기|강변 따라 달리기|https://upload.wikimedia.org/wikipedia/commons/d/d0/Cycliste_%C3%A0_place_d%27Italie-Paris_crop.jpg','🎬|영화 감상|명작 몰아보기|https://upload.wikimedia.org/wikipedia/commons/4/40/Cptvdisplay.jpg','✈️|여행 계획 세우기|떠나기 전 설렘|https://upload.wikimedia.org/wikipedia/commons/c/c0/Suitcase1.jpg']),
 W('movie','라이프','영화 장르 월드컵','오늘 밤 영화 한 편, 어떤 장르를 고르시겠어요?','영화,장르,주말',[
  '😂|코미디|웃다가 배 아픈 영화|https://upload.wikimedia.org/wikipedia/commons/2/2e/Jesus_is_coming.._Look_Busy_%28George_Carlin%29.jpg','💗|로맨스|설레는 사랑 이야기|https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Kiss%2C_Love_kiss%2C_Romance%2C_People_kissing%2C_Rostov-on-Don%2C_Russia.jpg/3840px-Kiss%2C_Love_kiss%2C_Romance%2C_People_kissing%2C_Rostov-on-Don%2C_Russia.jpg','🔫|액션|시원한 타격감|https://upload.wikimedia.org/wikipedia/commons/a/a0/John_Rambo.jpg','👻|공포|등골 서늘한 밤|https://upload.wikimedia.org/wikipedia/commons/9/95/Max_Schreck_as_Count_Orlok_in_Nosferatu_%E2%80%93_Eine_Symphonie_des_Grauens_%281922%29.jpg',
  '🕵️|추리·스릴러|범인은 누구일까|https://upload.wikimedia.org/wikipedia/commons/7/7b/RebeccaTrailer.jpg','🚀|SF|미래 세계 상상하기|https://upload.wikimedia.org/wikipedia/en/9/97/Maschinenmensch_in_a_screen_shot_from_the_Metropolis_film.jpg','🧙|판타지|마법 세계 모험|https://upload.wikimedia.org/wikipedia/commons/d/de/The_Thief_of_Bagdad_%281924%29_-_film_poster.jpg','😢|감동 드라마|눈물 쏙 빼는 이야기|https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/USMC-04952.jpg/3840px-USMC-04952.jpg',
  '🎵|뮤지컬|노래와 춤이 가득|https://upload.wikimedia.org/wikipedia/commons/c/c2/Crookfinale.jpg','🦸|히어로|세상을 구하는 영웅|https://upload.wikimedia.org/wikipedia/commons/2/21/FiremenFightBurningBarn.jpg','🐾|애니메이션|어른도 울리는 명작|https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/LBCC_2014_-_Loki_and_Friends_%2815239112498%29.jpg/3840px-LBCC_2014_-_Loki_and_Friends_%2815239112498%29.jpg','📜|사극|옛 시대의 이야기|https://upload.wikimedia.org/wikipedia/commons/e/ef/Jumong_site_4.jpg',
  '🏆|스포츠|역전승의 짜릿함|https://upload.wikimedia.org/wikipedia/commons/c/cb/Narendra_Modi_Stadium_view_from_the_gallery.jpg','👨‍👩‍👧|가족 영화|함께 보는 따뜻함|https://upload.wikimedia.org/wikipedia/commons/c/c4/Sauk_Indian_family_by_Frank_Rinehart_1899.jpg','🌍|다큐멘터리|진짜 이야기|https://upload.wikimedia.org/wikipedia/commons/4/41/IMAX_camera_1.jpg','🎭|미스터리|끝까지 궁금한 전개|https://upload.wikimedia.org/wikipedia/en/4/4b/Nick_Carter%2C_le_roi_des_d%C3%A9tectives_%281908%29.jpg']),
 W('cafe','음식','카페 메뉴 월드컵','카페에 가면 꼭 시키는 메뉴, 당신의 최애 음료는 무엇인가요?','카페,커피,디저트',[
  '☕|아메리카노|깔끔한 기본 중 기본|https://upload.wikimedia.org/wikipedia/commons/4/41/Espresso_Americano.jpeg','🥛|카페라떼|부드러운 우유 거품|https://upload.wikimedia.org/wikipedia/commons/d/d8/Caffe_Latte_at_Pulse_Cafe.jpg','🍵|말차라떼|쌉싸름한 초록빛|https://upload.wikimedia.org/wikipedia/commons/d/d9/Matcha_Scoop.jpg','🧋|버블티|쫀득한 펄 씹는 재미|https://upload.wikimedia.org/wikipedia/commons/a/a2/Bubble_Tea.png',
  '🍓|딸기라떼|달콤한 분홍빛|https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Binggrae_Banana_Flavored_Milk_03.jpg/3840px-Binggrae_Banana_Flavored_Milk_03.jpg','🍫|초코라떼|당 충전 제대로|https://upload.wikimedia.org/wikipedia/commons/9/9c/After_The_St._Patrick%27s_Parade_Late_Lunch_%40_Lemon%2C_Dawson_Street%2C_Dublin%2C_Rep._Of_Ireland_A_Fine_Tradition%21_%286992614913%29.jpg','🍋|레몬에이드|상큼하게 리프레시|https://upload.wikimedia.org/wikipedia/commons/1/10/Lemonade_-_27682817724.jpg','🥤|콜드브루|진하고 부드러운 맛|https://upload.wikimedia.org/wikipedia/commons/f/f4/Preparation_of_cold_brew_coffee_06.jpg',
  '🍰|치즈케이크|꾸덕한 한 조각|https://upload.wikimedia.org/wikipedia/commons/e/ea/Baked_cheesecake_with_raspberries_and_blueberries.jpg','🥐|크루아상|겹겹이 바삭한 결|https://upload.wikimedia.org/wikipedia/commons/2/2a/Croissant-Petr_Kratochvil.jpg','🍮|푸딩|탱글탱글 달콤함|https://upload.wikimedia.org/wikipedia/commons/2/26/Blanc-manger_on_glass_platter%2C_full_view.jpg','🧁|머핀|커피와 찰떡궁합|https://upload.wikimedia.org/wikipedia/commons/2/25/NCI_Visuals_Food_Muffins.jpg',
  '🍧|빙수|여름엔 역시 빙수|https://upload.wikimedia.org/wikipedia/commons/7/75/Patbingsu.jpg','🫖|허브티|향으로 쉬어 가기|https://upload.wikimedia.org/wikipedia/commons/5/56/Hibiscus_Delight_tisane.jpg','🥥|코코넛 커피|이국적인 달콤함|https://upload.wikimedia.org/wikipedia/commons/e/eb/Cononut_milk.JPG','🍦|아포가토|아이스크림에 에스프레소|https://upload.wikimedia.org/wikipedia/commons/1/17/Vinoteca%2C_Smithfield%2C_London_%284485849609%29.jpg']),
 W('home','라이프','집 스타일 월드컵','내가 살고 싶은 집은 어떤 모습일까요? 인테리어 취향을 골라 보세요.','집,인테리어,취향',[
  '🌿|식물 가득한 집|초록으로 채운 공간|https://upload.wikimedia.org/wikipedia/commons/9/9a/Botanical_Garden_V.L._Komarov_Botanical_Institute.jpg','🤍|화이트 미니멀|깔끔하고 넓어 보이는 집|https://upload.wikimedia.org/wikipedia/commons/c/cc/Design_in_Scandinavia_exhibition.jpg','🪵|원목 우드톤|따뜻하고 편안한 분위기|https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/16_wood_samples.jpg/3840px-16_wood_samples.jpg','🏙️|고층 뷰 아파트|창밖 도시 야경|https://upload.wikimedia.org/wikipedia/en/9/93/Burj_Khalifa.jpg',
  '🏡|마당 있는 주택|텃밭 가꾸며 살기|https://upload.wikimedia.org/wikipedia/commons/1/1b/Katsura_Imperial_Villa_in_Spring.jpg','🌊|바다 보이는 집|아침마다 파도 소리|https://upload.wikimedia.org/wikipedia/commons/c/ce/Kurhaus_Zingst_2006.jpg','📚|책장 가득한 서재|책에 둘러싸인 삶|https://upload.wikimedia.org/wikipedia/commons/d/df/Interior_of_Biblioth%C3%A8que_Mazarine_003.JPG','🎮|게임방 있는 집|내 취미 전용 공간|https://upload.wikimedia.org/wikipedia/commons/d/da/Fliperama.jpg',
  '🛁|큰 욕조 있는 집|반신욕으로 힐링|https://upload.wikimedia.org/wikipedia/commons/2/23/Clawfoot_bathtub.jpg','🍳|넓은 주방|요리하는 즐거움|https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Julie_child_kitchen.jpg/3840px-Julie_child_kitchen.jpg','🌞|햇살 잘 드는 집|아침 햇빛 가득|https://upload.wikimedia.org/wikipedia/commons/6/6a/Gordijnen_aan_venster.JPG','🐱|반려동물 맞춤 집|캣타워와 마당|https://upload.wikimedia.org/wikipedia/commons/4/43/Lotus-Espresso-Full-Final-window-a.jpg',
  '🎨|컬러풀한 집|개성 넘치는 색감|https://upload.wikimedia.org/wikipedia/commons/e/e0/Multicolored_tempera_paints.jpg','🏕️|캠핑 감성 집|집에서도 아웃도어|https://upload.wikimedia.org/wikipedia/commons/a/a8/Florence_Springs_Yurt_%26_Camping_Village.jpg','💡|조명 맛집|밤 분위기 최고|https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Versailles_Ch%C3%A2teau_de_Versailles_Innen_Grande_Galerie_05.jpg/3840px-Versailles_Ch%C3%A2teau_de_Versailles_Innen_Grande_Galerie_05.jpg','🧺|수납 완벽한 집|정리된 깔끔함|https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Old_Jefferson_Louisiana_2016_-_Coolidge_Street_58.jpg/3840px-Old_Jefferson_Louisiana_2016_-_Coolidge_Street_58.jpg']),
 W('weekend','라이프','주말 계획 월드컵','이번 주말, 가장 하고 싶은 일은 무엇인가요?','주말,휴식,계획',[
  '😴|늦잠 자기|알람 없이 푹 자기|https://upload.wikimedia.org/wikipedia/commons/0/04/2008-04-12_Freilichtmuseum_Detmold_%2811%29.jpg','🧹|대청소|집안 싹 정리하기|https://upload.wikimedia.org/wikipedia/commons/c/c1/Woman_washing_hands.jpg','🍜|맛집 탐방|새로 생긴 가게 가기|https://upload.wikimedia.org/wikipedia/commons/a/a7/StreetfoodNY.jpg','🎬|영화 몰아보기|팝콘과 함께 정주행|https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Netflix_Streaming_%2840845736773%29.jpg/3840px-Netflix_Streaming_%2840845736773%29.jpg',
  '🏃|운동하기|땀 흘리고 개운하게|https://upload.wikimedia.org/wikipedia/commons/3/33/Cycling_in_Amsterdam_%28893%29.jpg','👨‍👩‍👧|가족과 시간|부모님 뵈러 가기|https://upload.wikimedia.org/wikipedia/commons/c/c4/Sauk_Indian_family_by_Frank_Rinehart_1899.jpg','🍻|친구 만나기|수다로 스트레스 해소|https://upload.wikimedia.org/wikipedia/commons/5/52/US_Navy_110804-N-DR144-456_Master_Chief_Petty_Officer_of_the_Navy_%28MCPON%29_Rick_D._West_high_fives_Commander%2C_Naval_Surface_Force_U.S._Pacific_Fleet.jpg','📚|카페에서 공부|자기계발 시간|https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Laptop_collage.jpg/3840px-Laptop_collage.jpg',
  '🛍️|쇼핑하기|나에게 주는 선물|https://upload.wikimedia.org/wikipedia/commons/b/b6/Souk_in_Tunisia_1.jpg','🌳|공원 산책|햇살 받으며 걷기|https://upload.wikimedia.org/wikipedia/commons/d/d3/Halleyparknovember_b_%28cropped%29.jpg','🎮|게임 삼매경|밀린 퀘스트 깨기|https://upload.wikimedia.org/wikipedia/commons/c/cf/SNES-Controller-in-Hand.jpg','🍳|집밥 해 먹기|정성 가득 한 상|https://upload.wikimedia.org/wikipedia/commons/f/f8/Agdz-rosino-05.jpg',
  '✈️|당일치기 여행|가까운 곳으로 훌쩍|https://upload.wikimedia.org/wikipedia/commons/0/01/Alaska_Railroad_oil_train_at_Nenna.jpg','💆|마사지·스파|몸 풀고 재충전|https://upload.wikimedia.org/wikipedia/commons/c/ca/Spa_Picture_2.jpg','🎨|원데이 클래스|새로운 것 배우기|https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Traditional_pottery_in_Nigeria_%28Ikpu_ite%29_19.jpg/3840px-Traditional_pottery_in_Nigeria_%28Ikpu_ite%29_19.jpg','📱|아무것도 안 하기|그냥 뒹굴뒹굴|https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Hammock11.jpg/3840px-Hammock11.jpg'])
];

  /* 추가 월드컵 50개 (js/worldcup-data2.js에서 로드) */
  (window.WORLDCUP_EXTRA || []).concat(window.WORLDCUP_EXTRA3 || []).forEach(function (x) {
    DEFAULTS.push(W(x[0], x[1], x[2], x[3], x[4], x[5]));
  });
  /* 분류 정리: 아이돌은 엔터, 라이프는 세부 분류로 (Claude 100점 설계 W-5·W-7) */
  var CAT_REMAP = {
    'idol': '엔터', 'male-idol': '엔터',
    'animal': '동물·식물', 'cat-breed': '동물·식물', 'dog-breed': '동물·식물', 'flower': '동물·식물', 'plant': '동물·식물',
    'movie': '문화·여가', 'korean-movie': '문화·여가', 'drama': '문화·여가', 'karaoke': '문화·여가',
    'retro': '문화·여가', 'instrument': '문화·여가', 'boardgame': '문화·여가', 'sport': '문화·여가', 'hobby': '문화·여가',
    'tti': '운세·성격', 'star-sign': '운세·성격', 'mbti': '운세·성격', 'color': '운세·성격', 'lucky': '운세·성격', 'gem': '운세·성격'
  };
  DEFAULTS.forEach(function (w) { if (CAT_REMAP[w.id]) w.cat = CAT_REMAP[w.id]; });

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
    if (!Array.isArray(list) || !list.length || list.length > 300) return null;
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
        if (clean) {
          /* 예전 저장본에 없는 새 월드컵은 기본값에서 채워 넣는다 */
          var have = {};
          clean.forEach(function (w) { have[w.id] = 1; });
          DEFAULTS.forEach(function (w) { if (!have[w.id]) clean.push(clone(w)); });
          return clean;
        }
      }
    } catch (e) {}
    return clone(DEFAULTS);
  };
})();
