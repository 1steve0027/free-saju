/* ===== 사이트 설정 =====
 * 이 파일만 고치면 사이트 이름과 쿠팡 파트너스 링크를 바꿀 수 있어요.
 *
 * 쿠팡 파트너스 링크 넣는 법
 * 1) 쿠팡 파트너스(partners.coupang.com) > 링크 생성 > 상품 링크 만들기
 * 2) 만들어진 단축 링크(예: https://link.coupang.com/a/xxxx)를 아래 url 자리에 붙여넣기
 * 3) image는 비워 두면 그림 없이 이름만 보여요. 쿠팡 이미지 주소를 넣으면 그림이 보여요.
 * url이 비어 있는 상품은 '링크 준비 중'으로 표시되고 눌리지 않아요.
 */
window.SITE_CONFIG = {
  siteName: '오늘의 사주',
  siteDescription: '생년월일과 태어난 시간으로 사주팔자, 오행, 대운, 2027년 운세를 무료로 풀어 드려요.',
  fortuneYear: 2027,

  // 카카오톡으로 보낼 때 쓰는 메인 주소
  siteUrl: 'https://1steve0027.github.io/free-saju/',
  // 카카오 개발자(developers.kakao.com) 앱의 'JavaScript 키'. 넣으면 버튼이 카카오톡 친구 선택 화면을 바로 열어요.
  // 비어 있으면 휴대폰 공유창을 열고, 공유창이 없는 브라우저에서는 메시지를 복사한 뒤 카카오톡을 열어요.
  kakaoJsKey: '',

  coupang: {
    // 쿠팡 파트너스 필수 고지 문구 (지우지 마세요)
    disclosure: '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.',

    // 쿠팡 배너 코드는 index.html의 '쿠팡 파트너스 배너 시작' 표시 사이에 붙여넣으세요.
    // (스크립트형 다이내믹 배너도 그대로 동작하도록 HTML에 직접 넣는 방식이에요.)

    // 쿠팡 파트너스 API로 부족한 오행에 맞는 상품을 자동으로 보여 줄지.
    // Cloudflare에 API 키를 넣어야 동작하고, 키가 없거나 실패하면 배너 자리가 대신 보여요.
    api: true,

    // '사주풀이 보기'를 누르면 쿠팡 링크 팝업을 띄울지, 팝업 버튼이 여는 링크
    popup: true,
    popupLink: 'https://link.coupang.com/a/jJkIlB9XjM',

    // 직접 고른 상품 링크를 쓸지 (true면 아래 products의 url이 있는 상품을 먼저 보여 줘요)
    showProducts: true,

    // 부족한 오행을 채워 주는 추천 상품. url이 비어 있으면 위 popupLink로 연결돼요.
    // 상품마다 다른 쿠팡 파트너스 링크를 만들면 url에 넣으세요. art는 그림 이름, image에 사진 주소를 넣으면 그림 대신 사진이 나와요.
    products: {
      wood: [
        { title: '공기정화 식물 화분', art: 'plant', desc: '책상 위 초록 기운', url: '', image: '' },
        { title: '그린 컬러 텀블러', art: 'tumblerG', desc: '매일 쓰는 초록 소품', url: '', image: '' },
        { title: '편백 디퓨저', art: 'diffuser', desc: '숲 향으로 채우는 나무 기운', url: '', image: '' },
        { title: '산책용 운동화', art: 'shoe', desc: '아침 걷기 습관 만들기', url: '', image: '' }
      ],
      fire: [
        { title: '무드등 · 캔들 워머', art: 'lamp', desc: '따뜻한 빛으로 채우는 불 기운', url: '', image: '' },
        { title: '레드 포인트 지갑', art: 'wallet', desc: '붉은색 행운 아이템', url: '', image: '' },
        { title: '향초 세트', art: 'candle', desc: '저녁을 밝히는 작은 불', url: '', image: '' },
        { title: '전기 찜질팩', art: 'heatpack', desc: '몸을 따뜻하게', url: '', image: '' }
      ],
      earth: [
        { title: '도자기 머그컵', art: 'mug', desc: '흙으로 빚은 생활 소품', url: '', image: '' },
        { title: '잡곡 선물 세트', art: 'grain', desc: '든든한 흙 기운 식탁', url: '', image: '' },
        { title: '수납 정리함', art: 'box', desc: '집을 정돈하는 습관', url: '', image: '' },
        { title: '베이지 쿠션', art: 'cushion', desc: '편안한 노란빛 공간', url: '', image: '' }
      ],
      metal: [
        { title: '실버 액세서리', art: 'ring', desc: '흰빛·은빛으로 채우는 쇠 기운', url: '', image: '' },
        { title: '스테인리스 텀블러', art: 'tumblerS', desc: '단단한 금속 소품', url: '', image: '' },
        { title: '다이어리 · 플래너', art: 'diary', desc: '계획을 세우는 정리 습관', url: '', image: '' },
        { title: '화이트 무드 탁상시계', art: 'clock', desc: '깔끔한 하루 정리', url: '', image: '' }
      ],
      water: [
        { title: '가습기', art: 'humid', desc: '촉촉하게 채우는 물 기운', url: '', image: '' },
        { title: '미니 어항 · 수경 재배', art: 'bowl', desc: '물이 흐르는 작은 정원', url: '', image: '' },
        { title: '입욕제 세트', art: 'bath', desc: '반신욕으로 쉬어 가기', url: '', image: '' },
        { title: '수면 안대 · 베개', art: 'mask', desc: '깊은 잠으로 충전', url: '', image: '' }
      ]
    }
  }
};
