"""2027 신년운세 공유 그림: og-newyear.jpg (1200x630, 자개 블랙)
실행: python3 -I tools/make_newyear_og.py <저장소 경로>"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.argv = [sys.argv[0], sys.argv[1]]
import make_mbti_cards as M
from PIL import ImageDraw
W, H = 1200, 630
img = M.pearl_bg(W, H, (227, 190, 116)).convert('RGBA')
d = ImageDraw.Draw(img)
M.text(d, (80, 70), '사플릭스 2027 신년운세', M.fonts(34, False), (232, 200, 122))
M.grad_text(img, (76, 130), '내 2027년은 어떤 해?', M.fonts(80))
items = ['한 해 총운과 올해 키워드', '재물 · 연애 · 직업 · 건강 별점', '열두 달 운세 한눈에', '삼재와 행운의 색 · 숫자']
y = 280
for s in items:
    d.ellipse([86, y + 16, 100, y + 30], fill=(232, 200, 122))
    M.text(d, (120, y), s, M.fonts(38, False), (236, 236, 241))
    y += 64
M.text(d, (80, 585), '정미년 붉은 양의 해 · 무료 · free-saju.kro.kr', M.fonts(24, False), (166, 166, 176))
img.convert('RGB').save(os.path.join(sys.argv[1], 'og-newyear.jpg'), quality=88)
print('ok')
