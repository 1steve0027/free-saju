/* ===== 사이트 설정 =====
 * 이 파일만 고치면 사이트 이름과 쿠팡 파트너스 링크를 바꿀 수 있어요.
 *
 * 쿠팡 파트너스 링크 넣는 법
 * 1) 쿠팡 파트너스(partners.coupang.com) > 링크 생성 > 상품 링크 만들기
 * 2) 만들어진 단축 링크(예: https://link.coupang.com/a/xxxx)를 아래 url 자리에 붙여넣기
 * 3) image는 비워 두면 그림 없이 이름만 보여요. 쿠팡 이미지 주소를 넣으면 그림이 보여요.
 * url이 비어 있는 상품은 keyword로 쿠팡 검색 결과에 연결돼요. (이 경우 파트너스 수수료는 붙지 않아요)
 * 수수료를 받으려면 상품마다 파트너스 링크를 만들어 url에 넣으세요.
 */
window.SITE_CONFIG = {
  siteName: '오늘의 사주',
  siteDescription: '생년월일과 태어난 시간으로 사주팔자, 오행, 대운, 2027년 운세를 무료로 풀어 드려요.',
  // 신년운 연도: 11~12월에는 다음 해, 그 외에는 올해를 자동으로 보여 줘요. (한국 시간 기준)
  fortuneYear: (function () { var d = new Date(Date.now() + 9 * 3600000); return d.getUTCFullYear() + (d.getUTCMonth() >= 10 ? 1 : 0); })(),

  // 카카오톡으로 보낼 때 쓰는 메인 주소
  siteUrl: 'https://free-saju.kro.kr/',
  // 카카오 개발자(developers.kakao.com) 앱의 'JavaScript 키'. 넣으면 버튼이 카카오톡 친구 선택 화면을 바로 열어요.
  // 비어 있으면 휴대폰 공유창을 열고, 공유창이 없는 브라우저에서는 메시지를 복사한 뒤 카카오톡을 열어요.
  kakaoJsKey: 'a040ad07d49a4ecc4653dd9ed58e896b',

  coupang: {
    // 쿠팡 파트너스 필수 고지 문구 (지우지 마세요)
    disclosure: '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',

    // 쿠팡 배너 코드는 index.html의 '쿠팡 파트너스 배너 시작' 표시 사이에 붙여넣으세요.
    // (스크립트형 다이내믹 배너도 그대로 동작하도록 HTML에 직접 넣는 방식이에요.)

    // 행운템 팝업을 띄울지, 팝업 버튼이 여는 링크.
    // 결과를 먼저 보여 주고, 오늘 운세 칸까지 내려온 뒤에 한 번만 떠요.
    popup: false, // 12/26~1/19 실험: 홈 배너·팝업 끄고 전환율 비교 (행운템 카드는 유지)
    popupLink: 'https://link.coupang.com/a/jJkIlB9XjM',

    // 직접 고른 상품 링크를 쓸지 (true면 아래 products의 url이 있는 상품을 먼저 보여 줘요)
    showProducts: true,

    // 부족한 오행을 채워 주는 추천 상품. url이 비어 있으면 keyword 쿠팡 검색으로 연결돼요.
    // 상품마다 다른 쿠팡 파트너스 링크를 만들면 url에 넣으세요. art는 그림 이름, image에 사진 주소를 넣으면 그림 대신 사진이 나와요.
    products: {
      wood: [
        { title: '공기정화 식물 화분', art: 'plant', keyword: '공기정화 식물 화분', desc: '책상 위 초록 기운', url: 'https://link.coupang.com/a/jJwCUeHPCC', image: '' },
        { title: '그린 컬러 텀블러', art: 'tumblerG', keyword: '그린 컬러 텀블러', desc: '매일 쓰는 초록 소품', url: 'https://link.coupang.com/a/jJwDFX01MO', image: '' },
        { title: '편백 디퓨저', art: 'diffuser', keyword: '편백 디퓨저', desc: '숲 향으로 채우는 나무 기운', url: 'https://link.coupang.com/a/jJwEpMlWs8', image: '' },
        { title: '산책용 운동화', art: 'shoe', keyword: '산책용 운동화', desc: '아침 걷기 습관 만들기', url: 'https://link.coupang.com/a/jJwE7Iz94e', image: '' }
      ],
      fire: [
        { title: '무드등 · 캔들 워머', art: 'lamp', keyword: '무드등', desc: '따뜻한 빛으로 채우는 불 기운', url: 'https://link.coupang.com/a/jJwGczCG16', image: '' },
        { title: '레드 포인트 지갑', art: 'wallet', keyword: '레드 포인트 지갑', desc: '붉은색 행운 아이템', url: 'https://link.coupang.com/a/jJwGSDUGtg', image: '' },
        { title: '향초 세트', art: 'candle', keyword: '향초 세트', desc: '저녁을 밝히는 작은 불', url: 'https://link.coupang.com/a/jJwHt6qHwO', image: '' },
        { title: '전기 찜질팩', art: 'heatpack', keyword: '전기 찜질팩', desc: '몸을 따뜻하게', url: 'https://link.coupang.com/a/jJwH2ePTlQ', image: '' }
      ],
      earth: [
        { title: '도자기 머그컵', art: 'mug', keyword: '도자기 머그컵', desc: '흙으로 빚은 생활 소품', url: 'https://link.coupang.com/a/jJwICbH2aG', image: '' },
        { title: '잡곡 선물 세트', art: 'grain', keyword: '잡곡 선물 세트', desc: '든든한 흙 기운 식탁', url: 'https://link.coupang.com/a/jJwJqQCH5U', image: '' },
        { title: '수납 정리함', art: 'box', keyword: '수납 정리함', desc: '집을 정돈하는 습관', url: 'https://link.coupang.com/a/jJwJ5BAta0', image: '' },
        { title: '베이지 쿠션', art: 'cushion', keyword: '베이지 쿠션', desc: '편안한 노란빛 공간', url: 'https://link.coupang.com/a/jJwKE1Elno', image: '' }
      ],
      metal: [
        { title: '실버 액세서리', art: 'ring', keyword: '실버 액세서리', desc: '흰빛·은빛으로 채우는 쇠 기운', url: 'https://link.coupang.com/a/jJwLhO7MMS', image: '' },
        { title: '스테인리스 텀블러', art: 'tumblerS', keyword: '스테인리스 텀블러', desc: '단단한 금속 소품', url: 'https://link.coupang.com/a/jJwLTWNDHM', image: '' },
        { title: '다이어리 · 플래너', art: 'diary', keyword: '다이어리', desc: '계획을 세우는 정리 습관', url: 'https://link.coupang.com/a/jJwMqwbOw0', image: '' },
        { title: '화이트 무드 탁상시계', art: 'clock', keyword: '화이트 무드 탁상시계', desc: '깔끔한 하루 정리', url: 'https://link.coupang.com/a/jJwM0PCdYO', image: '' }
      ],
      water: [
        { title: '가습기', art: 'humid', keyword: '가습기', desc: '촉촉하게 채우는 물 기운', url: 'https://link.coupang.com/a/jJwNzVlzZk', image: '' },
        { title: '미니 어항 · 수경 재배', art: 'bowl', keyword: '미니 어항', desc: '물이 흐르는 작은 정원', url: 'https://link.coupang.com/a/jJwObn9caW', image: '' },
        { title: '입욕제 세트', art: 'bath', keyword: '입욕제 세트', desc: '반신욕으로 쉬어 가기', url: 'https://link.coupang.com/a/jJwOKGIiwC', image: '' },
        { title: '수면 안대 · 베개', art: 'mask', keyword: '수면 안대', desc: '깊은 잠으로 충전', url: 'https://link.coupang.com/a/jJwPi4Vblk', image: '' }
      ]
    }
  }
};

/* 관리자 페이지에서 바꾼 쿠팡 링크 적용 (이 기기 브라우저 localStorage)
 * 정적 사이트라 서버 저장이 없어요. 전체 방문자에게 적용하려면 관리자에서
 * 설정을 내보내 이 파일에 반영해 배포해야 해요. */
(function () {
  try {
    var raw = localStorage.getItem('saju-coupang-override-v1');
    if (!raw) return;
    var o = JSON.parse(raw), c = window.SITE_CONFIG.coupang;
    var okUrl = function (u) { return !u || /^https:\/\/(link\.coupang\.com|www\.coupang\.com|coupang\.com)\//.test(u); };
    if (typeof o.popup === 'boolean') c.popup = o.popup;
    if (typeof o.showProducts === 'boolean') c.showProducts = o.showProducts;
    if (o.popupLink && okUrl(o.popupLink)) c.popupLink = o.popupLink;
    if (o.products) Object.keys(c.products).forEach(function (k) {
      (o.products[k] || []).forEach(function (p, i) {
        var t = c.products[k][i]; if (!t || !p) return;
        if (p.title) t.title = String(p.title).slice(0, 60);
        if (typeof p.desc === 'string') t.desc = p.desc.slice(0, 80);
        if (typeof p.keyword === 'string') t.keyword = p.keyword.slice(0, 60);
        if (typeof p.url === 'string' && okUrl(p.url)) t.url = p.url;
      });
    });
  } catch (e) {}
})();
