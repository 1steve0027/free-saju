"""심리 테스트 공유 그림: og-psych.jpg (1200x630, 자개 블랙)
실행: python3 -I tools/make_psych_og.py <저장소 경로>"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.argv = [sys.argv[0], sys.argv[1]]
import make_mbti_cards as M
from PIL import Image, ImageDraw
W, H = 1200, 630
img = M.pearl_bg(W, H, (200, 160, 255)).convert('RGBA')
d = ImageDraw.Draw(img)
M.text(d, (80, 70), '사플릭스 심리 테스트', M.fonts(34, False), (232, 200, 122))
M.grad_text(img, (76, 130), '6문항이면 끝나요', M.fonts(84))
items = ['연애할 때 나는 어떤 사람?', '돈 쓰는 습관으로 보는 나', '지친 날, 나를 채우는 방법', '친구들 사이에서 나는?', '스트레스 받을 때 나의 모습']
y = 270
for s in items:
    d.ellipse([86, y + 16, 100, y + 30], fill=(232, 200, 122))
    M.text(d, (120, y), s, M.fonts(38, False), (236, 236, 241))
    y += 62
M.text(d, (80, 585), '재미로 보는 심리 테스트 · free-saju.kro.kr', M.fonts(24, False), (166, 166, 176))
img.convert('RGB').save(os.path.join(sys.argv[1], 'og-psych.jpg'), quality=88)
print('ok')
