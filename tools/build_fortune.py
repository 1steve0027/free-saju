"""2027년 띠별 운세 페이지(fortune/*.html)와 모음 페이지를 만드는 스크립트.

python tools/build_fortune.py
기본 문장은 tools/zodiac_base.json, 띠 관계·나이별·월별 문장은 이 파일 안에 있어요.
"""
import html
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://free-saju.kro.kr/'
YEAR = 2027
CSSV = '20261227zzz111'

ORDER = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig']
BRANCH = dict(zip(ORDER, '子丑寅卯辰巳午未申酉戌亥'))
ANIMAL_KO = dict(zip(ORDER, ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지']))
B2K = {b: k for k, b in BRANCH.items()}

LIUHE = [set('子丑'), set('寅亥'), set('卯戌'), set('辰酉'), set('巳申'), set('午未')]
SANHE = [set('申子辰'), set('寅午戌'), set('巳酉丑'), set('亥卯未')]
CHONG = [set('子午'), set('丑未'), set('寅申'), set('卯酉'), set('辰戌'), set('巳亥')]
XING = [set('寅巳'), set('巳申'), set('寅申'), set('丑戌'), set('戌未'), set('丑未'), set('子卯')]
YUANJIN_HAI = [set('子未'), set('丑午'), set('寅酉'), set('卯申'), set('辰亥'), set('巳戌'),
               set('寅巳'), set('卯辰'), set('申亥'), set('酉戌')]


def rel(a, b):
    if a == b:
        return 'same'
    p = {a, b}
    if p in LIUHE:
        return 'liuhe'
    if any(p <= g for g in SANHE):
        return 'sanhe'
    if p in CHONG:
        return 'chong'
    if p in XING:
        return 'xing'
    if p in YUANJIN_HAI:
        return 'yuanjin'
    return 'none'


# 2027년 양(未)과의 관계 (정미년)
YEAR_REL = {
    'rat': ('caution', 3, "쥐(子)와 2027년의 양(未)은 '원진(怨嗔)'이라 부르는 사이예요. 가까운 사람과 사소한 말로 서운해지기 쉬운 해라, 말보다 기록, 감정보다 약속으로 관계를 지키면 좋아요."),
    'ox': ('caution', 3, "소(丑)와 양(未)은 정면으로 마주 보는 '충(沖)' 사이예요. 이사·이직·부서 이동처럼 자리가 바뀌는 일이 생기기 쉬운데, 미리 준비해 둔 사람에게는 오히려 도약의 계기가 돼요."),
    'tiger': ('good', 4, "호랑이(寅)의 나무 기운이 양(未)의 흙 기운을 다루는 관계라, 사주에서는 이 흙이 호랑이띠의 '재물'에 해당해요. 일을 벌이는 만큼 돈의 흐름이 생기지만, 무리하게 넓히면 체력이 먼저 지쳐요."),
    'rabbit': ('good', 4, "토끼(卯)와 양(未)은 돼지(亥)와 함께 '해묘미(亥卯未) 삼합'을 이루는 사이예요. 사람이 모이고 일이 술술 이어지는 해라, 협업과 소개가 특히 잘 풀려요."),
    'dragon': ('steady', 3, "용(辰)과 양(未)은 같은 흙 기운이라 큰 부딪힘 없이 흐름이 이어져요. 다만 흙끼리 겹치면 고집이 세지기 쉬우니, 결정 전에 다른 의견을 한 번 더 들어 보세요."),
    'snake': ('good', 4, "뱀(巳)은 말(午)·양(未)과 함께 여름의 불 기운을 이루는 사이예요(사오미). 해의 기운이 내 편이라 준비한 일을 밀어붙이기 좋고, 하반기로 갈수록 성과가 드러나요."),
    'horse': ('good', 5, "말(午)과 양(未)은 열두 띠 중 서로 가장 잘 맞는 '육합(六合)' 짝이에요. 도와주는 사람이 많고 일과 인연이 자연스럽게 이어지는, 열두 띠 중에서도 손꼽히게 좋은 해예요."),
    'goat': ('steady', 3, "2027년은 양띠 자신의 해예요. 내 기운이 강해지는 만큼 존재감도 커지지만, 무엇이든 혼자 짊어지기 쉬우니 일을 나누는 연습이 필요해요."),
    'monkey': ('good', 4, "양(未)의 흙 기운이 원숭이(申)의 쇠 기운을 키워 주는 관계예요. 윗사람이나 기관의 도움, 문서·자격 운이 따라오니 배우고 인증받는 일에 힘을 쏟으세요."),
    'rooster': ('good', 4, "양(未)의 흙이 닭(酉)의 쇠를 길러 주는 관계라 실력을 인정받기 좋은 해예요. 공부와 자격, 평가가 걸린 일에서 결과가 잘 나와요."),
    'dog': ('caution', 3, "개(戌)와 양(未)은 소(丑)와 함께 '축술미(丑戌未) 삼형'을 이루는 사이예요. 책임이 무거워지고 말이 엇갈리기 쉬우니, 계약과 약속은 꼭 글로 남기고 서두르지 마세요."),
    'pig': ('good', 4, "돼지(亥)와 양(未)은 토끼(卯)와 함께 '해묘미(亥卯未) 삼합'을 이루는 사이예요. 사람을 통해 복이 들어오는 해라, 모임과 제안을 반갑게 받아 보세요."),
}

# 소띠는 충(沖)의 해라 기본 요약을 관계와 맞게 고쳐요.
SUMMARY_FIX = {
    'ox': "2027년은 소띠에게 쌓아 온 노력을 바탕으로 자리를 옮겨 가는 해예요. 같은 흙 기운이지만 소와 양이 정면으로 마주 보는 해라 변화가 많으니, 지킬 것과 바꿀 것을 미리 정해 두면 큰 결실로 이어져요.",
}

AGE = {
    1: {'good': "몸과 마음이 쑥쑥 자라는 해예요. 잘 먹고 잘 자는 것이 가장 큰 복이에요.",
        'steady': "순하게 잘 자라는 해예요. 정해진 시간에 재우고 먹이면 좋아요.",
        'caution': "작은 감기에도 신경 써 주세요. 예방접종 일정을 꼭 챙겨 주세요."},
    13: {'good': "친구와 선생님 복이 있어요. 좋아하는 과목이 생기면 성적도 따라 올라요.",
         'steady': "학교생활이 무난하게 흘러가요. 스마트폰 시간을 정해 두면 집중력이 좋아져요.",
         'caution': "친구 사이에서 오해가 생기기 쉬워요. 속상한 일은 가족에게 털어놓게 해 주세요."},
    25: {'good': "취업·연애·독립에서 좋은 기회가 와요. 첫 제안을 너무 쉽게 넘기지 마세요.",
         'steady': "기초를 다지는 해예요. 자격증이나 저축처럼 쌓이는 일을 시작해 보세요.",
         'caution': "사회생활에서 말이 엇갈리기 쉬워요. 중요한 내용은 글로 남겨 두세요."},
    7: {'good': "새 친구를 잘 사귀고 배우는 속도가 빨라요. 칭찬을 많이 해 주세요.",
        'steady': "생활 리듬이 안정돼요. 잠자는 시간과 식사 시간을 일정하게 지켜 주세요.",
        'caution': "감기와 작은 다침에 신경 써 주세요. 놀이터와 길에서는 어른과 함께하면 좋아요."},
    19: {'good': "시험과 진로에서 좋은 소식이 오기 쉬워요. 목표를 하나로 좁히면 결과가 잘 나와요.",
         'steady': "꾸준함이 빛나는 해예요. 계획표대로 공부하면 실력이 쌓여요.",
         'caution': "진로 고민이 많아질 수 있어요. 혼자 정하기보다 선생님·가족과 상의하세요."},
    31: {'good': "이직·승진·연애에서 좋은 기회가 와요. 망설이던 일을 시작하기 좋아요.",
         'steady': "일과 생활의 균형을 잡는 해예요. 저축 습관을 들이면 다음 해가 편해요.",
         'caution': "회사나 집을 옮길 일이 생길 수 있어요. 계약서는 꼼꼼히 읽고 서명하세요."},
    43: {'good': "맡은 일에서 인정받고 수입이 늘기 쉬워요. 사람을 이끄는 자리가 잘 맞아요.",
         'steady': "가정과 일이 차분히 자리 잡아요. 큰 투자보다 지키는 쪽이 유리해요.",
         'caution': "책임이 몰리는 해예요. 혼자 다 하려 하지 말고 나눠 맡기세요."},
    55: {'good': "쌓아 온 경험이 수입과 평판으로 돌아와요. 새 배움을 시작해도 좋아요.",
         'steady': "건강과 재정을 점검하기 좋은 해예요. 정기 검진을 미루지 마세요.",
         'caution': "보증·동업처럼 남과 엮인 돈은 조심하세요. 피로가 쌓이지 않게 쉬어 가세요."},
    67: {'good': "가족과 지인 사이에서 기쁜 소식이 들려요. 취미와 모임이 활력을 줘요.",
         'steady': "생활이 편안하게 흘러가요. 가벼운 운동을 꾸준히 이어 가세요.",
         'caution': "무릎·허리 같은 관절에 신경 쓰세요. 낯선 투자 권유는 피하세요."},
    79: {'good': "자녀·손주 소식에 웃을 일이 많아요. 가까운 나들이가 기운을 북돋아요.",
         'steady': "평온한 해예요. 식사와 수면을 규칙적으로 지키면 좋아요.",
         'caution': "환절기 건강을 특히 챙기세요. 계단과 빙판길은 천천히 다니세요."},
    91: {'good': "가족과 함께하는 시간이 큰 기쁨이 돼요. 따뜻한 대화를 자주 나누세요.",
         'steady': "편안하게 쉬어 가는 해예요. 따뜻한 옷차림으로 몸을 지키세요.",
         'caution': "환절기 건강을 특히 챙기세요. 바깥 활동은 날이 따뜻할 때 하세요."},
}

# 2027년 절기 기준 달 (양력으로 대략)
MONTHS = [('2월', '寅', '인'), ('3월', '卯', '묘'), ('4월', '辰', '진'), ('5월', '巳', '사'), ('6월', '午', '오'),
          ('7월', '未', '미'), ('8월', '申', '신'), ('9월', '酉', '유'), ('10월', '戌', '술'), ('11월', '亥', '해'),
          ('12월', '子', '자'), ('2028년 1월', '丑', '축')]
MONTH_TEXT = {
    'liuhe': ["도와주는 사람이 나타나요. 부탁할 일은 이달에 꺼내 보세요.", "인연과 협력이 잘 풀리는 달이에요."],
    'sanhe': ["사람이 모이고 일이 이어져요. 모임과 소개에 나가 보세요.", "함께하는 일이 순조로운 달이에요."],
    'chong': ["변화가 큰 달이에요. 큰 결정은 한 번 더 따져 보세요.", "이동·변동이 생기기 쉬워요. 일정에 여유를 두세요."],
    'xing': ["말이 엇갈리기 쉬워요. 약속은 글로 남기세요.", "일이 꼬이면 잠시 멈추고 순서를 다시 정하세요."],
    'yuanjin': ["가까운 사람과 서운함이 생기기 쉬워요. 먼저 한마디 건네면 풀려요.", "감정이 예민해지기 쉬운 달이에요. 혼자만의 시간을 챙기세요."],
    'same': ["내 기운이 강한 달이에요. 고집을 조금 내려놓으면 더 잘 풀려요."],
    'none': ["차분히 준비하기 좋은 달이에요.", "작은 정리와 계획이 힘이 되는 달이에요.", "평소 리듬을 지키면 무난히 지나가요.",
             "건강과 휴식을 챙기기 좋은 달이에요.", "배운 것을 실제로 써 보기 좋은 달이에요."],
}
MONTH_MARK = {'liuhe': '좋음', 'sanhe': '좋음', 'chong': '주의', 'xing': '주의', 'yuanjin': '주의', 'same': '보통', 'none': '보통'}


def stars(n):
    return '★' * n + '☆' * (5 - n)


def partners(k):
    b = BRANCH[k]
    good, bad = [], []
    for o in ORDER:
        if o == k:
            continue
        r = rel(b, BRANCH[o])
        if r in ('liuhe', 'sanhe'):
            good.append(ANIMAL_KO[o] + '띠')
        elif r == 'chong':
            bad.append(ANIMAL_KO[o] + '띠')
    return good, bad


def page(k, d):
    e = html.escape
    name = d['name']
    tone, star, reltext = YEAR_REL[k]
    summary = SUMMARY_FIX.get(k, d['summary'])
    years = [int(y) for y in d['years']]
    good, bad = partners(k)
    url = SITE + 'fortune/%d-%s.html' % (YEAR, k)
    title = '%d년 %s 운세 | 나이별·월별 흐름 총정리 - 사플릭스' % (YEAR, name)
    desc = '%d년 정미년 %s 운세. %s년생 나이별 운세, 열두 달 흐름, 재물·연애·직업·건강운과 잘 맞는 띠를 무료로 확인하세요.' % (
        YEAR, name, '·'.join(str(y) for y in years[-6:]))

    ages = []
    for y in sorted(years, reverse=True):
        age = YEAR - y
        stage = min(AGE, key=lambda a: abs(a - age))
        ages.append('<li><b>%d년생 (만 %d세)</b><span>%s</span></li>' % (y, age, e(AGE[stage][tone])))

    months = []
    used = {}
    for m, br, ko in MONTHS:
        r = rel(BRANCH[k], br)
        pool = MONTH_TEXT[r]
        i = used.get(r, 0)
        used[r] = i + 1
        months.append('<li><b>%s</b><em class="m-%s">%s</em><span>%s</span></li>' % (
            e(m), MONTH_MARK[r] == '좋음' and 'good' or (MONTH_MARK[r] == '주의' and 'warn' or 'mid'),
            MONTH_MARK[r], e(pool[i % len(pool)])))

    t = d['topics']
    faq = [
        ('%d년 %s는 몇 년생인가요?' % (YEAR, name),
         '%s는 %s년생이에요. 다만 사주에서는 양력 2월 4일 무렵 입춘을 기준으로 띠가 바뀌어서, 1월이나 2월 초에 태어났다면 앞 띠일 수 있어요.' % (
             name, '·'.join(str(y) for y in years))),
        ('%s와 잘 맞는 띠는 무엇인가요?' % name,
         '%s와 잘 맞는 띠는 %s예요. %s와는 정면으로 마주 보는 사이라 서로 다름을 인정하면 좋아요. 띠 궁합은 큰 흐름이라, 두 사람의 생년월일로 보는 궁합이 더 정확해요.' % (
             name, '·'.join(good), '·'.join(bad) or '특별히 부딪히는 띠가 없어요')),
        ('띠 운세와 사주풀이는 무엇이 다른가요?',
         '띠 운세는 태어난 해 하나로 보는 큰 흐름이에요. 사주풀이는 태어난 해·달·날·시 여덟 글자를 함께 보기 때문에, 같은 띠라도 사람마다 결과가 달라요.'),
    ]
    ld = [
        {'@context': 'https://schema.org', '@type': 'Article', 'headline': '%d년 %s 운세' % (YEAR, name),
         'description': desc, 'inLanguage': 'ko', 'mainEntityOfPage': url, 'image': SITE + 'og-20261225.jpg',
         'datePublished': '2026-12-24', 'dateModified': '2026-12-25',
         'author': {'@type': 'Organization', 'name': '사플릭스'},
         'publisher': {'@type': 'Organization', 'name': '사플릭스'}},
        {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
            {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]},
        {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': '사플릭스', 'item': SITE},
            {'@type': 'ListItem', 'position': 2, 'name': '%d 띠별 운세' % YEAR, 'item': SITE + 'fortune/'},
            {'@type': 'ListItem', 'position': 3, 'name': '%d년 %s 운세' % (YEAR, name), 'item': url}]},
    ]
    links = ''.join('<a href="%d-%s.html"%s>%s띠</a>' % (YEAR, o, ' aria-current="page"' if o == k else '', ANIMAL_KO[o]) for o in ORDER)
    lucky = [x.strip() for x in d['lucky'].split('·')]
    lucky[1] = lucky[1].replace('숫자 ', '')
    lucky_html = ''.join('<div><small>%s</small><b>%s</b></div>' % (lab, e(v)) for lab, v in zip(['행운의 색', '행운의 숫자', '좋은 방향'], lucky))
    lucky_html += '<div><small>잘 맞는 띠</small><b>%s</b></div>' % e('·'.join(good))

    return """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{ogt}">
<meta property="og:description" content="{summary}">
<meta property="og:image" content="{site}og-20261225.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../icons/icon-192.png">
<link rel="stylesheet" href="../fonts/fonts.css?v={cssv}">
<link rel="stylesheet" href="../css/style.css?v={cssv}">
<script type="application/ld+json">{ld}</script>
</head>
<body>
<header class="top"><div class="wrap"><a class="logo" href="../" aria-label="SAFLEX 사플릭스 홈"><b aria-hidden="true">S</b><span class="saflex-wordmark" aria-hidden="true"><em>SA</em>FLEX<i>✦</i></span></a><nav><a href="../#form">사주 보기</a><a href="../#tarot">타로 보기</a><a href="../#matchForm">궁합 보기</a></nav></div></header>
<main class="wrap fpage" style="padding-top:26px;padding-bottom:30px">
  <nav class="crumbs" aria-label="현재 위치"><a href="../">홈</a> › <a href="./">{year} 띠별 운세</a> › <span>{name}</span></nav>
  <section class="sec">
    <div class="eyebrow">{year}년 정미년(丁未年) 띠별 운세</div>
    <h1 style="font-size:clamp(28px,5vw,42px)">{year}년 {name} 운세</h1>
    <p class="hint">{name} 출생 연도: {yearlist}년 · 키워드: {kw}</p>
    <p class="rate">{year}년 흐름 {stars}</p>
    <p>{summary}</p>
    <h2>{animaljosa} {year}년 양(未)의 관계</h2>
    <p>{reltext}</p>
    <div class="lucky">{lucky}</div>
  </section>

  <section class="sec">
    <h2>재물운</h2><p>{t_money}</p>
    <h2>연애운</h2><p>{t_love}</p>
    <h2>직업운</h2><p>{t_work}</p>
    <h2>건강운</h2><p>{t_health}</p>
  </section>

  <section class="sec">
    <h2>나이별 {year}년 {name} 운세</h2>
    <p class="hint">{year}년에 생일이 지난 뒤의 만 나이예요.</p>
    <ul class="flist">{ages}</ul>
  </section>

  <section class="sec">
    <h2>{name}의 {year}년 열두 달 흐름</h2>
    <p class="hint">사주에서는 달이 절기로 바뀌어서, 각 달은 그달 초순(4~8일 무렵)부터 다음 달 초순까지예요.</p>
    <ul class="flist months-list">{months}</ul>
  </section>

  <section class="sec">
    <h2>자주 묻는 질문</h2>
    {faq}
    <p>띠 운세는 큰 흐름이에요. 내 생년월일시로 사주팔자·오행·10년 흐름까지 보면 같은 {name}라도 훨씬 정확해요.</p>
    <a class="btn full" href="../#form">가입 없이 내 사주 바로 보기</a>
    <a class="btn ghost full" href="../newyear.html" style="margin-top:10px">내 생일로 보는 2027 신년운세 · 열두 달 →</a>
    <button class="btn ghost full" type="button" data-share-page data-title="{year}년 {name} 운세" data-text="{year}년 {name} 운세, 너도 봐봐 🔮" data-url="{site}fortune/{year}-{slug}.html?utm_source=share&amp;utm_medium=fortune&amp;utm_campaign={year}-{slug}" style="margin-top:10px">친구에게 {name} 운세 공유하기</button>
    <a class="btn ghost full" href="../#matchForm" style="margin-top:10px">두 사람 궁합 보기</a>
  </section>

  <section class="sec">
    <h2>다른 띠 {year}년 운세</h2>
    <div class="zodiac-links">{links}</div>
  </section>
</main>
<section class="wrap" style="padding-bottom:26px">
  <div class="cp-inline cp-f-slim"><p class="disc cp-inline-disc">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p><a href="https://link.coupang.com/a/jJkIlB9XjM" target="_blank" rel="sponsored nofollow noopener"><span class="cp-inline-tag">광고 · 행운템</span><span class="cp-inline-text"><b>2027년 행운템, 쿠팡에서 보기</b></span><span class="cp-inline-go">쿠팡에서 보기 →</span></a></div>
</section>
<footer><div class="wrap"><p>재미로 보는 운세예요. 중요한 결정은 전문가와 상의하세요.</p><p><a href="../privacy.html">개인정보처리방침</a> · <a href="../terms.html">이용약관</a></p><p><a href="../admin.html">관리자</a></p></div></footer>
<script defer src="../js/config.js?v={cssv}"></script>
<script defer src="../js/kshare.js?v={cssv}"></script>
<script defer src="../js/analytics.js?v={cssv}"></script>
<script defer src="../js/coupang-apply.js?v={cssv}"></script>
<script defer src="../js/menu-games.js?v={cssv}"></script>
<script defer src="../js/ref-stats.js?v={cssv}"></script>
<script defer src="../js/visitor-counter.js?v={cssv}"></script>
<script defer src="../js/share-page.js?v={cssv}"></script>
<script defer src="../js/coupang-rate.js?v={cssv}"></script>
</body>
</html>
""".format(title=e(title), desc=e(desc), url=url, ogt=e('%d년 %s 운세' % (YEAR, name)), summary=e(summary),
           site=SITE, cssv=CSSV, slug=k, ld=json.dumps(ld, ensure_ascii=False).replace('</', '<\\/'), year=YEAR, name=e(name),
           yearlist='·'.join(d['years']), kw=e(d['kw']), stars=stars(star), animaljosa=e(ANIMAL_KO[k]) + '(' + BRANCH[k] + ')' + ('과' if (ord(ANIMAL_KO[k][-1]) - 0xAC00) % 28 else '와'),
           reltext=e(reltext), lucky=lucky_html, t_money=e(t['재물운']), t_love=e(t['연애운']), t_work=e(t['직업운']),
           t_health=e(t['건강운']), ages=''.join(ages), months=''.join(months),
           faq=''.join('<details class="faq"><summary>%s</summary><p>%s</p></details>' % (e(q), e(a)) for q, a in faq),
           links=links)


def index_page(data):
    e = html.escape
    url = SITE + 'fortune/'
    cards = []
    for k in ORDER:
        d = data[k]
        tone, star, _ = YEAR_REL[k]
        cards.append('<a class="zcard" href="%d-%s.html"><b>%s</b><span class="rate">%s</span><span>%s</span></a>' % (
            YEAR, k, e(d['name']), stars(star), e(SUMMARY_FIX.get(k, d['summary']).split('. ')[0].rstrip('.') + '.')))
    title = '%d년 띠별 운세 총정리 | 열두 띠 무료 운세 - 사플릭스' % YEAR
    desc = '%d년 정미년 열두 띠 운세를 한곳에서 확인하세요. 띠별 나이별 운세, 월별 흐름, 잘 맞는 띠까지 무료예요.' % YEAR
    return """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{ogt}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{site}og-20261225.jpg">
<link rel="icon" href="../icons/icon-192.png">
<link rel="stylesheet" href="../fonts/fonts.css?v={cssv}">
<link rel="stylesheet" href="../css/style.css?v={cssv}">
</head>
<body>
<header class="top"><div class="wrap"><a class="logo" href="../" aria-label="SAFLEX 사플릭스 홈"><b aria-hidden="true">S</b><span class="saflex-wordmark" aria-hidden="true"><em>SA</em>FLEX<i>✦</i></span></a><nav><a href="../#form">사주 보기</a><a href="../#tarot">타로 보기</a><a href="../#matchForm">궁합 보기</a></nav></div></header>
<main class="wrap fpage" style="padding-top:26px;padding-bottom:30px">
  <section class="sec">
    <div class="eyebrow">{year}년 정미년(丁未年)</div>
    <h1 style="font-size:clamp(28px,5vw,42px)">{year}년 띠별 운세</h1>
    <p>{year}년은 붉은 양의 해, 정미년이에요. 정(丁)은 촛불 같은 불, 미(未)는 여름 끝의 마른 흙이라, 따뜻한 열정이 현실의 결실로 이어지는 해로 봐요. 사주에서 새해는 양력 2월 4일 무렵 입춘부터 시작해요.</p>
    <div class="zgrid">{cards}</div>
    <a class="btn full" href="../#form" style="margin-top:16px">가입 없이 내 사주 바로 보기</a>
    <a class="btn ghost full" href="../newyear.html" style="margin-top:10px">내 생일로 보는 2027 신년운세 · 열두 달 →</a>
    <button class="btn ghost full" type="button" data-share-page data-title="{year}년 띠별 운세" data-text="{year}년 내 띠 운세, 너도 봐봐 🔮" data-url="{site}fortune/?utm_source=share&amp;utm_medium=fortune&amp;utm_campaign={year}-zodiac" style="margin-top:10px">친구에게 띠별 운세 공유하기</button>
  </section>
</main>
<section class="wrap" style="padding-bottom:26px">
  <div class="cp-inline cp-f-slim"><p class="disc cp-inline-disc">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p><a href="https://link.coupang.com/a/jJkIlB9XjM" target="_blank" rel="sponsored nofollow noopener"><span class="cp-inline-tag">광고 · 행운템</span><span class="cp-inline-text"><b>2027년 행운템, 쿠팡에서 보기</b></span><span class="cp-inline-go">쿠팡에서 보기 →</span></a></div>
</section>
<footer><div class="wrap"><p>재미로 보는 운세예요. 중요한 결정은 전문가와 상의하세요.</p><p><a href="../privacy.html">개인정보처리방침</a> · <a href="../terms.html">이용약관</a></p><p><a href="../admin.html">관리자</a></p></div></footer>
<script defer src="../js/config.js?v={cssv}"></script>
<script defer src="../js/kshare.js?v={cssv}"></script>
<script defer src="../js/analytics.js?v={cssv}"></script>
<script defer src="../js/coupang-apply.js?v={cssv}"></script>
<script defer src="../js/menu-games.js?v={cssv}"></script>
<script defer src="../js/ref-stats.js?v={cssv}"></script>
<script defer src="../js/visitor-counter.js?v={cssv}"></script>
<script defer src="../js/share-page.js?v={cssv}"></script>
<script defer src="../js/coupang-rate.js?v={cssv}"></script>
</body>
</html>
""".format(title=e(title), desc=e(desc), url=url, ogt=e('%d년 띠별 운세' % YEAR), site=SITE, cssv=CSSV, year=YEAR,
           cards=''.join(cards))


def main():
    data = json.load(open(os.path.join(ROOT, 'tools', 'zodiac_base.json'), encoding='utf-8'))
    for k in ORDER:
        open(os.path.join(ROOT, 'fortune', '%d-%s.html' % (YEAR, k)), 'w', encoding='utf-8').write(page(k, data[k]))
    open(os.path.join(ROOT, 'fortune', 'index.html'), 'w', encoding='utf-8').write(index_page(data))
    print('ok')


if __name__ == '__main__':
    main()
