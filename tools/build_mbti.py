"""사주 MBTI 성격 테스트: js/mbti-data.js, mbti.html, mbti/<code>.html 만들기
실행: python3 tools/build_mbti.py <저장소 경로> <캐시 버전>"""
import json, os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mbti_types import TYPES
ROOT, V = sys.argv[1], sys.argv[2]
SITE = 'https://free-saju.kro.kr'
E = html.escape

def flip(code, idx):
    pairs = ['EI', 'SN', 'TF', 'JP']
    c = list(code)
    for i in idx:
        p = pairs[i]; c[i] = p[1] if c[i] == p[0] else p[0]
    return ''.join(c)

data = {}
for code, (name, line, desc, share, kind, glow) in TYPES.items():
    data[code] = {'name': name, 'line': line, 'desc': desc, 'share': share,
                  'good': flip(code, [0, 3]), 'bad': flip(code, [1, 2])}
os.makedirs(ROOT + '/js', exist_ok=True)
open(ROOT + '/js/mbti-data.js', 'w', encoding='utf-8').write(
    '/* 사주 MBTI 16유형 (tools/build_mbti.py로 만들어요. 직접 고치지 말고 tools/mbti_types.py를 고치세요) */\n'
    'window.SAJU_MBTI = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')

def head(title, desc, url, img, prefix='', ld=''):
    return f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:site_name" content="사플릭스">
<meta property="og:locale" content="ko_KR">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{E(title)}">
<meta name="twitter:image" content="{img}">
<meta name="theme-color" content="#141414">
<link rel="canonical" href="{url}">
<link rel="manifest" href="{prefix}manifest.webmanifest">
<link rel="apple-touch-icon" href="{prefix}icons/icon-180.png">
<link rel="icon" type="image/png" sizes="192x192" href="{prefix}icons/icon-192.png">
<link rel="stylesheet" href="{prefix}fonts/fonts.css?v={V}">
<link rel="stylesheet" href="{prefix}css/style.css?v={V}">
{ld}</head>
<body class="almanac">
<header class="top">
  <div class="wrap">
    <div class="top-left"><button type="button" class="menu-btn" id="menuBtn" aria-label="메뉴 열기" aria-expanded="false" aria-controls="sideMenu"><span></span><span></span><span></span></button><a class="logo" href="/" aria-label="SAFLEX 사플릭스 홈"><b aria-hidden="true">S</b><span class="saflex-wordmark" aria-hidden="true"><em>SA</em>FLEX<i>✦</i></span></a></div>
    <nav><a href="/#form">사주 보기</a><a href="/#tarot">타로 보기</a><a href="/#matchForm">궁합 보기</a></nav>
  </div>
</header>
<div class="menu-back" id="menuBack" hidden></div>
<aside class="side-menu" id="sideMenu" aria-label="전체 메뉴" aria-hidden="true" inert>
  <div class="side-menu-head"><b class="saflex-wordmark saflex-side" aria-label="SAFLEX 사플릭스"><em>SA</em>FLEX<i>✦</i></b><button type="button" class="menu-x" id="menuClose" aria-label="메뉴 닫기">×</button></div>
  <nav class="side-menu-list"><a href="/#form"><span>🔮</span><b>사주</b><small>내 사주팔자와 2027년 운세</small></a></nav>
  <p class="side-menu-foot">재미로 보는 사주·타로·게임이에요.</p>
</aside>
'''

FOOT_NOTE = '공식 MBTI 검사와 무관한, 사주 기운을 네 글자로 바꿔 본 재미용 결과예요.'

def tail(scripts, prefix=''):
    s = ''.join(f'<script defer src="{prefix}{x}?v={V}"></script>\n' for x in scripts)
    return f'''<footer>
  <div class="wrap">
    <p>{FOOT_NOTE} 입력한 생년월일은 서버로 보내지 않고 브라우저 안에서만 계산해요. <a href="/privacy.html">개인정보처리방침</a> · <a href="/terms.html">이용약관</a></p>
  </div>
</footer>
{s}</body>
</html>
'''

hours = ''.join(f'<option value="{h}">{h}시 ({"밤 12시" if h == 0 else ("오전 " + str(h) + "시") if h < 12 else "낮 12시" if h == 12 else "오후 " + str(h - 12) + "시"})</option>' for h in range(24))
type_opts = ''.join(f'<option value="{c}">{c} · {E(v["name"])}</option>' for c, v in data.items())

MBTI_LD = open(ROOT + '/mbti.html', encoding='utf-8').read().split('<script type="application/ld+json">')[1].split('</script>')[0] if '<script type="application/ld+json">' in open(ROOT + '/mbti.html', encoding='utf-8').read() else ''
MBTI_LD = ('<script type="application/ld+json">' + MBTI_LD + '</script>\n') if MBTI_LD else ''
main = head('사주로 보는 내 MBTI | 16유형 성격 테스트 - 사플릭스',
            '생년월일과 태어난 시로 보는 사주 MBTI 16유형. 내 유형, 실제 MBTI와 비교, 친구 궁합까지 무료로 봐요.',
            SITE + '/mbti.html', SITE + '/mbti/og/infj.jpg', ld=MBTI_LD) + f'''
<main>
<section class="wrap" style="padding-top:26px">
  <div class="sec mbti-sec">
    <div class="eyebrow">성격 테스트</div>
    <h1 class="tti-h1">사주로 보는 내 MBTI</h1>
    <p class="hint">생년월일과 태어난 시를 넣으면 사주 기운으로 본 네 글자 성격 유형이 나와요. 1분이면 돼요.</p>
    <div class="mbti-invite" id="mbtiInvite" hidden></div>

    <form id="mbtiForm" class="mbti-form" novalidate autocomplete="off">
      <label class="mbti-label" for="mbBirth">① 생년월일 8자리</label>
      <div class="mbti-row">
        <input id="mbBirth" type="text" inputmode="numeric" maxlength="10" placeholder="예) 19900515" aria-describedby="mbErr">
        <select id="mbCal" aria-label="양력 음력"><option value="solar">양력</option><option value="lunar">음력</option></select>
      </div>
      <label class="check" id="mbLeapWrap" hidden><input type="checkbox" id="mbLeap"> 윤달이에요</label>
      <label class="mbti-label" for="mbHour">② 태어난 시 (필수)</label>
      <select id="mbHour" required aria-describedby="mbErr"><option value="">태어난 시 고르기 (필수)</option>{hours}</select>
      <p class="err" id="mbErr" role="alert"></p>
      <button class="btn full" type="submit">내 사주 MBTI 보기</button>
      <p class="hint">🔒 생년월일은 이 기기 안에서만 계산해요. 서버로 보내지 않아요.</p>
    </form>

    <div id="mbtiResult" hidden aria-live="polite">
      <img class="mbti-card" id="mbImg" alt="" width="1200" height="630">
      <p class="mbti-code" id="mbCode"></p>
      <h2 class="mbti-name" id="mbName"></h2>
      <p class="mbti-line" id="mbLine"></p>
      <p class="mbti-desc" id="mbDesc"></p>
      <ul class="mbti-basis" id="mbBasis"></ul>
      <p class="hint mbti-note">{FOOT_NOTE}</p>

      <div class="mbti-box">
        <h3>실제 내 MBTI는?</h3>
        <select id="mbReal" aria-label="실제 내 MBTI"><option value="">골라 보세요</option>{type_opts.replace(' · ', ' ').replace('</option>', '</option>')}<option value="none">잘 몰라요</option></select>
        <p class="mbti-real" id="mbRealText" aria-live="polite"></p>
      </div>

      <div class="mbti-box">
        <h3>나와 잘 맞는 유형, 조심할 유형</h3>
        <div class="mbti-pair" id="mbPair"></div>
      </div>

      <div class="mbti-box" id="mbMatchBox">
        <h3>친구랑 우리 궁합</h3>
        <p class="hint">친구 사주 MBTI를 고르면 바로 나와요. 모르면 아래 버튼으로 링크를 보내 보세요.</p>
        <select id="mbFriend" aria-label="친구 사주 MBTI"><option value="">친구 유형 고르기</option>{type_opts}</select>
        <div class="mbti-match" id="mbMatch" aria-live="polite"></div>
      </div>

      <div class="mbti-box">
        <h3>카톡으로 친구에게 보내기</h3>
        <button class="btn full kakao" type="button" id="mbShare"><img class="ktalk" src="icons/kakaotalk.png" width="34" height="34" alt=""><span>카톡으로 내 유형 보내기</span></button>
        <button class="btn ghost full" type="button" id="mbCopy" style="margin-top:10px">링크 복사하기</button>
        <p class="toast" id="mbToast" role="status"></p>
        <p class="hint">링크에는 생년월일이 들어가지 않고 내 유형 네 글자만 담겨요.</p>
      </div>
      <button class="again" type="button" id="mbAgain">다른 사람도 보기 →</button>
    </div>
    <p class="hint" style="margin-top:24px"><a href="/">← 2027년 운세와 내 사주 보러 가기</a></p>
  </div>
</section>
</main>
''' + tail(['js/data.js', 'js/vendor/korean-lunar-calendar.min.js', 'js/saju.js', 'js/config.js', 'js/kshare.js', 'js/analytics.js', 'js/mbti-data.js', 'js/mbti.js', 'js/menu-games.js', 'js/ref-stats.js', 'js/visitor-counter.js', 'js/big-text.js'])
open(ROOT + '/mbti.html', 'w', encoding='utf-8').write(main)

os.makedirs(ROOT + '/mbti', exist_ok=True)
for code, v in data.items():
    low = code.lower(); g = data[v['good']]
    page = head(f'내 사주 MBTI는 {code} {v["name"]} - 사플릭스', v['share'] + ' 너는 뭐 나와?',
                f'{SITE}/mbti/{low}.html', f'{SITE}/mbti/og/{low}.jpg', '../') + f'''
<main>
<section class="wrap" style="padding-top:26px">
  <div class="sec mbti-sec">
    <div class="eyebrow">친구가 보낸 사주 MBTI</div>
    <h1 class="tti-h1">친구는 {code} {E(v["name"])}이 나왔어요</h1>
    <img class="mbti-card" src="og/{low}.jpg" alt="사주 MBTI {code} {E(v["name"])} 카드" width="1200" height="630">
    <p class="mbti-line">{E(v["line"])}</p>
    <p class="mbti-desc">{E(v["desc"])}</p>
    <p class="hint">잘 맞는 유형 · {v["good"]} {E(g["name"])}</p>
    <div class="mbti-cta">
      <a class="btn full" href="../mbti.html?utm_source=share&amp;utm_medium=type">나도 해보기</a>
      <a class="btn ghost full" href="../mbti.html?with={code}&amp;utm_source=share&amp;utm_medium=type">우리 궁합 보기</a>
    </div>
    <p class="hint mbti-note">{FOOT_NOTE}</p>
  </div>
</section>
</main>
''' + tail(['js/config.js', 'js/analytics.js', 'js/menu-games.js', 'js/ref-stats.js', 'js/visitor-counter.js', 'js/big-text.js'], '../')
    open(f'{ROOT}/mbti/{low}.html', 'w', encoding='utf-8').write(page)
print('ok')
