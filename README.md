# 오늘의 사주 – 무료 사주팔자 사이트

주소: https://1steve0027.github.io/free-saju/ (GitHub Pages)

GitHub Pages는 파일만 보여 줘서 쿠팡 API 자동 상품 추천(서버 함수)은 동작하지 않아요. '내 행운템 보러 가기' 버튼과 팝업의 파트너스 링크는 그대로 동작해요.

서버 없이 돌아가는 정적 웹사이트예요. 계산은 모두 방문자 브라우저에서 하므로 호스팅 비용이 들지 않아요.

## 파일 구성
- `index.html` – 화면
- `css/style.css` – 디자인
- `js/config.js` – **사이트 이름, 쿠팡 파트너스 링크와 행운템 카드** (이 파일만 고치면 됨)
- `js/content.js` – 풀이 문구
- `js/saju.js` – 사주 계산 엔진 (절기 시각 기준 연주·월주, 서머타임·표준시 변경 보정, 경도 보정, 자시 처리, 대운)
- `js/data.js` – 1899~2051년 12절기 시각과 한국 시간대 변경 이력
- `js/vendor/korean-lunar-calendar.min.js` – 한국천문연구원 기준 음력 변환 (MIT)

## 쿠팡 광고 (파트너스 API 자동 추천)
결과 화면에서 부족한 오행에 맞는 쿠팡 상품 4개를 자동으로 보여 줘요.
- 서버 함수 `netlify/functions/coupang.mjs`가 쿠팡 파트너스 Open API를 대신 불러요. API 키는 브라우저에 드러나지 않아요.
- 쿠팡 API 호출 제한이 엄격해서, 오행별 결과를 Netlify에 12시간 저장해 두고 다시 써요.
- 키가 없거나 API가 실패하면 '내 행운템 보러 가기' 버튼만 보여요.
- Open API는 쿠팡 파트너스 '최종 승인' 뒤에 쓸 수 있어요. 안내 글들에 따르면 누적 판매 금액이 15만 원을 넘으면 자동 심사돼요.

## 무료로 올리기 (Netlify)
1. Netlify(app.netlify.com)에 무료로 가입하고 로그인하세요.
2. Projects 화면의 끌어다 놓기 칸에 사이트 파일 묶음(zip)을 올리면 바로 배포돼요.
3. Project configuration > General > Project details에서 이름을 `free-saju`로 바꾸면 주소가 `free-saju.netlify.app`이 돼요.
4. 무료 플랜은 매달 300크레딧이에요. 배포 1번에 15크레딧, 방문 데이터 1GB에 20크레딧이 들어요. 다 쓰면 다음 달까지 사이트가 멈추고, 돈이 따로 청구되지는 않아요.
5. 쿠팡 API 키를 받으면 Project configuration > Environment variables에 `COUPANG_ACCESS_KEY`, `COUPANG_SECRET_KEY`를 넣고 다시 배포하세요.
6. 끌어다 놓기 배포에서 서버 함수가 함께 올라가지 않으면, 상품 자동 추천만 빠지고 나머지는 그대로 동작해요.

## 공유
'카카오톡으로 보내기'는 항상 메인 주소를 보내요. `js/config.js`의 `kakaoJsKey`에 카카오 JavaScript 키를 넣으면 카카오톡 친구 선택 화면이 바로 열려요 (카카오 개발자 앱에 `https://1steve0027.github.io`를 JavaScript SDK 도메인과 제품 링크 웹 도메인으로 등록해야 해요).
키가 없으면 휴대폰 공유창이 열리고, 공유창이 없는 브라우저에서는 메시지를 복사한 뒤 카카오톡 앱을 열어요. 다른 공유 버튼도 모두 메인 주소만 보내요. 이름과 생년월일은 저장하지 않고 공유 주소에도 넣지 않아요.

## 쿠팡 팝업
'사주풀이 보기'를 누르면 쿠팡 링크 팝업이 떠요. 닫기(×), '닫고 결과 보기' 버튼, 바깥 클릭, Esc 키로 닫혀요. 공유 링크로 들어온 사람에게는 뜨지 않아요. `js/config.js`의 `popup`(켜기/끄기)과 `popupLink`(링크 주소)로 바꿀 수 있어요.

## 행운템 그림 카드
결과 화면의 행운템 칸에 부족한 기운별 그림 카드 4개가 나와요. 카드는 `js/config.js`의 `products`에서 고치고,
`url`이 비어 있으면 `popupLink`(https://link.coupang.com/a/jJkIlB9XjM)로 연결돼요. 상품마다 쿠팡 파트너스 링크를 만들면 `url`에 넣으세요.

## 검증
- lunar-javascript(寿星万年历)와 무작위 2만 건 대조: 연·월·일·시주 모두 일치
- 한국천문연구원 기준 일진과 대조: 일치
- 음력 ↔ 양력 왕복 변환 3천 건: 일치
- 2024년 입춘(2월 4일 17:27) 전후 분 단위 경계 확인
