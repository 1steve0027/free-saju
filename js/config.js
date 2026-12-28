/* ===== 사이트 설정 =====
 * 이 파일만 고치면 사이트 이름과 쿠팡 파트너스 링크를 바꿀 수 있어요.
 *
 * 쿠팡 파트너스 링크 넣는 법
 * 1) 쿠팡 파트너스(partners.coupang.com) > 링크 생성 > 상품 링크 만들기
 * 2) 만들어진 단축 링크(예: https://link.coupang.com/a/xxxx)를 아래 url 자리에 붙여넣기
 * 3) image는 비워 두면 그림 없이 이름만 보여요. 쿠팡 이미지 주소를 넣으면 그림이 보여요.
 * url이 비어 있는 상품은 팝업용 파트너스 링크로 연결돼요. (일반 검색 링크는 쓰지 않아요)
 * 상품마다 파트너스 링크를 만들어 url에 넣으면 그 상품으로 바로 가요.
 */
window.SITE_CONFIG = {
  siteName: '사플릭스',
  siteDescription: '생년월일과 태어난 시간으로 사주팔자, 오행, 대운, 2027년 운세를 무료로 풀어 드려요.',
  // 신년운 연도: 11~12월에는 다음 해, 그 외에는 올해를 자동으로 보여 줘요. (한국 시간 기준)
  fortuneYear: (function () { var d = new Date(Date.now() + 9 * 3600000); return d.getUTCFullYear() + (d.getUTCMonth() >= 10 ? 1 : 0); })(),

  // 카카오톡으로 보낼 때 쓰는 메인 주소
  siteUrl: 'https://free-saju.kro.kr/',
  // 카카오 개발자(developers.kakao.com) 앱의 'JavaScript 키'. 넣으면 버튼이 카카오톡 친구 선택 화면을 바로 열어요.
  // 비어 있으면 휴대폰 공유창을 열고, 공유창이 없는 브라우저에서는 메시지를 복사한 뒤 카카오톡을 열어요.
  kakaoJsKey: 'a040ad07d49a4ecc4653dd9ed58e896b',

  // 구글 애널리틱스 4 측정 ID (예: 'G-ABC123XYZ'). 넣으면 방문자 통계가 켜져요. 비워 두면 꺼져 있어요.
  ga4Id: 'G-Q3VE212F2T',

  coupang: {
    // 쿠팡 파트너스 필수 고지 문구 (지우지 마세요)
    disclosure: '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',

    // 쿠팡 배너 코드는 index.html의 '쿠팡 파트너스 배너 시작' 표시 사이에 붙여넣으세요.
    // (스크립트형 다이내믹 배너도 그대로 동작하도록 HTML에 직접 넣는 방식이에요.)

    // 행운템 팝업을 띄울지, 팝업 버튼이 여는 링크.
    // 사주·궁합·타로 결과 버튼을 누르면 결과 표시 직후 바로 떠요.
    popup: true, // 쿠팡 광고 절반(12/27): 팝업은 유지하되 한 번만
    popupLink: 'https://link.coupang.com/a/jJkIlB9XjM',

    // 월드컵 우승 화면 링크 (R-3): 간편 링크로 변환한 파트너스 링크를 넣으면 그걸 쓰고,
    // 비어 있으면 아래 가까운 행운템 파트너스 링크로 연결해요. (일반 검색 링크 금지)
    gameLinks: {
      'couple-gift': { url: '', title: '연인 선물', fallback: '실버 액세서리' },
      appliance: { url: '', title: '가전', fallback: '가습기' },
      plant: { url: '', title: '반려식물', fallback: '공기정화 식물 화분' },
      car: { url: '', title: '차량용품', fallback: '스테인리스 텀블러' },
      fashion: { url: '', title: '패션 아이템', fallback: '산책용 운동화' }
    },

    // 직접 고른 상품 링크를 쓸지 (true면 아래 products의 url이 있는 상품을 먼저 보여 줘요)
    showProducts: true,

    // 부족한 오행을 채워 주는 추천 상품. url이 비어 있으면 팝업용 파트너스 링크로 연결돼요.
    // 상품마다 다른 쿠팡 파트너스 링크를 만들면 url에 넣으세요. art는 그림 이름, image에 사진 주소를 넣으면 그림 대신 사진이 나와요.
    products: {
      wood: [
        { title: '공기정화 식물 화분', art: 'plant', keyword: '공기정화 식물 화분', desc: '책상 위 초록 기운', url: 'https://link.coupang.com/a/jKBjozN0KG', image: 'https://images.pexels.com/photos/18294113/pexels-photo-18294113.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '그린 컬러 텀블러', art: 'tumblerG', keyword: '그린 컬러 텀블러', desc: '매일 쓰는 초록 소품', url: 'https://link.coupang.com/a/jKBkbizcZg', image: 'https://images.pexels.com/photos/27045220/pexels-photo-27045220/free-photo-of-femme-tasse-main-porter.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '편백 디퓨저', art: 'diffuser', keyword: '편백 디퓨저', desc: '숲 향으로 채우는 나무 기운', url: 'https://link.coupang.com/a/jKBlsc3mVg', image: 'https://images.pexels.com/photos/18987029/pexels-photo-18987029.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '산책용 운동화', art: 'shoe', keyword: '산책용 운동화', desc: '아침 걷기 습관 만들기', url: 'https://link.coupang.com/a/jKBmtGZnjw', image: 'https://images.pexels.com/photos/2787249/pexels-photo-2787249.jpeg?auto=compress&cs=tinysrgb&w=360' }
      ],
      fire: [
        { title: '무드등 · 캔들 워머', art: 'lamp', keyword: '무드등', desc: '따뜻한 빛으로 채우는 불 기운', url: 'https://link.coupang.com/a/jKBnsvYokC', image: 'https://images.pexels.com/photos/31236093/pexels-photo-31236093/free-photo-of-cozy-home-ambience-with-lit-candle-and-modern-lamp.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '레드 포인트 지갑', art: 'wallet', keyword: '레드 포인트 지갑', desc: '붉은색 행운 아이템', url: 'https://link.coupang.com/a/jKBoiicZtQ', image: 'https://images.pexels.com/photos/6651189/pexels-photo-6651189.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '향초 세트', art: 'candle', keyword: '향초 세트', desc: '저녁을 밝히는 작은 불', url: 'https://link.coupang.com/a/jKBo0Q3pEy', image: 'https://images.pexels.com/photos/5782655/pexels-photo-5782655.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '전기 찜질팩', art: 'heatpack', keyword: '전기 찜질팩', desc: '몸을 따뜻하게', url: 'https://link.coupang.com/a/jKBpKEsYzA', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Electric_heating_pad.jpg/960px-Electric_heating_pad.jpg' }
      ],
      earth: [
        { title: '도자기 머그컵', art: 'mug', keyword: '도자기 머그컵', desc: '흙으로 빚은 생활 소품', url: 'https://link.coupang.com/a/jKBqvSYxxc', image: 'https://images.pexels.com/photos/20843712/pexels-photo-20843712/free-photo-of-taza-copa-naturaleza-muerta-encargarse-de.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '잡곡 선물 세트', art: 'grain', keyword: '잡곡 선물 세트', desc: '든든한 흙 기운 식탁', url: 'https://link.coupang.com/a/jKBrutrX7k', image: 'https://images.pexels.com/photos/3737645/pexels-photo-3737645.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '수납 정리함', art: 'box', keyword: '수납 정리함', desc: '집을 정돈하는 습관', url: 'https://link.coupang.com/a/jKBsBJFx9g', image: 'https://images.pexels.com/photos/3912293/pexels-photo-3912293.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '베이지 쿠션', art: 'cushion', keyword: '베이지 쿠션', desc: '편안한 노란빛 공간', url: 'https://link.coupang.com/a/jKBtGfXjOK', image: 'https://images.pexels.com/photos/37023127/pexels-photo-37023127/free-photo-of-cozy-sofa-with-neutral-colored-throw-pillows.jpeg?auto=compress&cs=tinysrgb&w=360' }
      ],
      metal: [
        { title: '실버 액세서리', art: 'ring', keyword: '실버 액세서리', desc: '흰빛·은빛으로 채우는 쇠 기운', url: 'https://link.coupang.com/a/jKBuIbudjw', image: 'https://images.pexels.com/photos/3214241/pexels-photo-3214241.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '스테인리스 텀블러', art: 'tumblerS', keyword: '스테인리스 텀블러', desc: '단단한 금속 소품', url: 'https://link.coupang.com/a/jKBvMGDAsK', image: 'https://images.pexels.com/photos/3887709/pexels-photo-3887709.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '다이어리 · 플래너', art: 'diary', keyword: '다이어리', desc: '계획을 세우는 정리 습관', url: 'https://link.coupang.com/a/jKBwQ4jtF6', image: 'https://images.pexels.com/photos/5124881/pexels-photo-5124881.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '화이트 무드 탁상시계', art: 'clock', keyword: '화이트 무드 탁상시계', desc: '깔끔한 하루 정리', url: 'https://link.coupang.com/a/jKBxXAxl00', image: 'https://images.pexels.com/photos/15988974/pexels-photo-15988974.jpeg?auto=compress&cs=tinysrgb&w=360' }
      ],
      water: [
        { title: '가습기', art: 'humid', keyword: '가습기', desc: '촉촉하게 채우는 물 기운', url: 'https://link.coupang.com/a/jKBy9jT2aG', image: 'https://images.pexels.com/photos/18507871/pexels-photo-18507871.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '미니 어항 · 수경 재배', art: 'bowl', keyword: '미니 어항', desc: '물이 흐르는 작은 정원', url: 'https://link.coupang.com/a/jKBz4N2C16', image: 'https://images.pexels.com/photos/8434731/pexels-photo-8434731.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '입욕제 세트', art: 'bath', keyword: '입욕제 세트', desc: '반신욕으로 쉬어 가기', url: 'https://link.coupang.com/a/jKBAVaKwN2', image: 'https://images.pexels.com/photos/373985/pexels-photo-373985.jpeg?auto=compress&cs=tinysrgb&w=360' },
        { title: '수면 안대 · 베개', art: 'mask', keyword: '수면 안대', desc: '깊은 잠으로 충전', url: 'https://link.coupang.com/a/jKBBCSemwC', image: 'https://images.pexels.com/photos/9832083/pexels-photo-9832083.jpeg?auto=compress&cs=tinysrgb&w=360' }
      ]
    }
  },

  // 캐치셀 제휴 (2026-12-27 가입, 마이링크). 쿠팡과 별도 링크·별도 고지.
  // 광고 총량을 늘리지 않기 위해 메인 쿠팡 그리드 한 자리를 이 카드로 교체해요.
  catchsell: {
    disclosure: '이 링크를 통해 구매하시면 캐치셀 제휴 활동으로 일정액의 수수료를 제공받습니다.',
    myLink: 'https://catchsell.co.kr/@sjm2ng9s9b',
    products: [
      { title: '워시테라피 캡슐세제 100개', price: '9,900원', image: 'media/catchsell/detergent.jpg' },
      { title: '자유시간 보조배터리', price: '9,900원', image: 'media/catchsell/battery.jpg' },
      { title: '사부자 프리미엄 한우 육포', price: '3,990원', image: 'media/catchsell/jerky.jpg' }
    ]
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
    var okUrl = function (u) { return !u || /^https:\/\/link\.coupang\.com\//.test(u); };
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
