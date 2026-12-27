"""사주 MBTI 16유형 공유 그림 만들기: mbti/og/<code>.jpg (1200x630, 자개 블랙)
실행: python3 tools/make_mbti_cards.py <저장소 경로> [미리보기 폴더]"""
import math, os, sys, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mbti_types import TYPES
ROOT = sys.argv[1]
F = ROOT + '/fonts/files/'
def fonts(sz, bold=True):
    w = '700' if bold else '400'
    return [ImageFont.truetype(F + f'gowun-{w}-core.woff2', sz), ImageFont.truetype(F + f'gowun-{w}-extra.woff2', sz)]
_nd = {}
def pick(fs, c):
    f = fs[0]; k = (f.path, f.size)
    if k not in _nd: _nd[k] = (f.getbbox('\ue000'), list(f.getmask('\ue000')))
    if c.strip() and (f.getbbox(c), list(f.getmask(c))) == _nd[k]: return fs[1]
    return f
def tw(fs, s): return sum(pick(fs, c).getlength(c) for c in s)
def text(d, xy, s, fs, fill):
    x, y = xy
    for c in s:
        f = pick(fs, c); d.text((x, y), c, font=f, fill=fill); x += f.getlength(c)

def pearl_bg(W, H, glowc):
    bg = Image.new('RGB', (W, H), (16, 16, 20))
    glow = Image.new('RGBA', (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(glow)
    for (cx, cy, r, col) in [(0.1, 0.15, 0.4, (255, 140, 200, 40)), (0.9, 0.25, 0.45, (120, 220, 210, 30)), (0.65, 1.0, 0.5, (160, 140, 255, 46)), (0.25, 0.55, 0.32, glowc + (60,))]:
        g.ellipse([(cx - r) * W, (cy - r) * W, (cx + r) * W, (cy + r) * W], fill=col)
    glow = glow.filter(ImageFilter.GaussianBlur(80)); bg.paste(glow, (0, 0), glow)
    arc = Image.new('RGBA', (W, H), (0, 0, 0, 0)); a = ImageDraw.Draw(arc)
    cols = [(255, 170, 210), (170, 230, 220), (190, 170, 255), (255, 225, 170)]
    for i in range(10):
        r = 160 + i * 46; c = cols[i % 4]
        a.arc([W * 0.25 - r, H * 0.6 - r, W * 0.25 + r, H * 0.6 + r], 200, 340, fill=c + (34,), width=2)
    bg.paste(arc, (0, 0), arc)
    return bg

def grad_text(img, xy, s, fs):
    W, H = int(tw(fs, s)) + 12, fs[0].size + 40
    m = Image.new('L', (W, H), 0); text(ImageDraw.Draw(m), (0, 0), s, fs, 255)
    gr = Image.new('RGB', (W, H)); gd = ImageDraw.Draw(gr)
    stops = [(143, 125, 255), (215, 125, 255), (255, 140, 192), (255, 214, 150)]
    for x in range(W):
        t = x / max(1, W - 1) * (len(stops) - 1); i = min(int(t), len(stops) - 2); u = t - i
        gd.line([(x, 0), (x, H)], fill=tuple(int(stops[i][k] * (1 - u) + stops[i + 1][k] * u) for k in range(3)))
    img.paste(gr, xy, m)

def soft_glow(im, box, col, blur=46):
    g = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(g).ellipse(box, fill=col)
    g = g.filter(ImageFilter.GaussianBlur(blur)); im.paste(g, (0, 0), g)

def star(d, cx, cy, r, col):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5; rr = r if i % 2 == 0 else r * 0.45
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d.polygon(pts, fill=col)

def emblem(kind, im, cx, cy, s=1.0):
    d = ImageDraw.Draw(im, 'RGBA'); S = lambda v: v * s
    rnd = random.Random(kind)
    if kind == 'candle':
        soft_glow(im, [cx - S(130), cy - S(220), cx + S(130), cy + S(40)], (255, 170, 80, 130))
        d = ImageDraw.Draw(im, 'RGBA')
        d.rounded_rectangle([cx - S(48), cy - S(40), cx + S(48), cy + S(140)], radius=12, fill=(245, 232, 214))
        d.ellipse([cx - S(80), cy + S(122), cx + S(80), cy + S(158)], fill=(80, 70, 90))
        d.line([cx, cy - S(40), cx, cy - S(66)], fill=(60, 50, 50), width=5)
        d.polygon([(cx, cy - S(170)), (cx + S(28), cy - S(108)), (cx + S(23), cy - S(80)), (cx, cy - S(66)), (cx - S(23), cy - S(80)), (cx - S(28), cy - S(108))], fill=(255, 150, 50))
        d.polygon([(cx, cy - S(138)), (cx + S(14), cy - S(98)), (cx, cy - S(72)), (cx - S(14), cy - S(98))], fill=(255, 235, 150))
    elif kind == 'anvil':
        soft_glow(im, [cx - S(140), cy - S(140), cx + S(140), cy + S(110)], (255, 120, 40, 100)); d = ImageDraw.Draw(im, 'RGBA')
        d.polygon([(cx - S(125), cy + S(10)), (cx + S(80), cy + S(10)), (cx + S(125), cy - S(12)), (cx + S(80), cy + S(45)), (cx + S(35), cy + S(45)), (cx + S(45), cy + S(100)), (cx + S(80), cy + S(125)), (cx - S(90), cy + S(125)), (cx - S(55), cy + S(100)), (cx - S(45), cy + S(45)), (cx - S(125), cy + S(34))], fill=(150, 155, 165))
        d.polygon([(cx - S(125), cy + S(10)), (cx + S(80), cy + S(10)), (cx + S(125), cy - S(12)), (cx - S(100), cy - S(12))], fill=(195, 200, 210))
        d.line([cx + S(22), cy - S(34), cx + S(108), cy - S(148)], fill=(150, 100, 60), width=int(S(14)))
        d.polygon([(cx - S(12), cy - S(68)), (cx + S(34), cy - S(102)), (cx + S(62), cy - S(62)), (cx + S(17), cy - S(28))], fill=(110, 115, 125))
        for dx, dy in [(-68, -56), (-100, -22), (-34, -92), (68, -34), (-84, -84), (96, -68)]:
            d.ellipse([cx + S(dx) - 6, cy + S(dy) - 6, cx + S(dx) + 6, cy + S(dy) + 6], fill=(255, 190, 80))
            d.line([cx - 6, cy - 12, cx + S(dx), cy + S(dy)], fill=(255, 170, 60, 140), width=2)
    elif kind == 'garden':
        soft_glow(im, [cx - S(150), cy - S(110), cx + S(150), cy + S(140)], (140, 230, 150, 80)); d = ImageDraw.Draw(im, 'RGBA')
        d.ellipse([cx - S(140), cy + S(60), cx + S(140), cy + S(150)], fill=(120, 85, 60))
        for dx in (-78, 0, 78):
            d.line([cx + S(dx), cy + S(92), cx + S(dx), cy + S(6)], fill=(80, 170, 100), width=7)
            d.ellipse([cx + S(dx) - S(38), cy - S(16), cx + S(dx), cy + S(18)], fill=(110, 200, 120))
            d.ellipse([cx + S(dx), cy - S(34), cx + S(dx) + S(38), cy], fill=(140, 220, 140))
        d.ellipse([cx + S(90), cy - S(170), cx + S(146), cy - S(114)], fill=(255, 215, 120))
        d.rounded_rectangle([cx - S(170), cy - S(124), cx - S(92), cy - S(62)], radius=10, fill=(170, 200, 230))
        d.line([cx - S(92), cy - S(84), cx - S(46), cy - S(124)], fill=(170, 200, 230), width=9)
        for k in range(4): d.ellipse([cx - S(46) + k * 9, cy - S(112) + k * 16, cx - S(39) + k * 9, cy - S(105) + k * 16], fill=(150, 210, 255))
    elif kind == 'bolt':
        soft_glow(im, [cx - S(150), cy - S(170), cx + S(150), cy + S(120)], (255, 230, 90, 90)); d = ImageDraw.Draw(im, 'RGBA')
        d.polygon([(cx - S(170), cy + S(150)), (cx - S(40), cy + S(96)), (cx + S(80), cy + S(120)), (cx + S(170), cy + S(90)), (cx + S(170), cy + S(160)), (cx - S(170), cy + S(160))], fill=(40, 50, 90))
        d.polygon([(cx + S(20), cy - S(180)), (cx - S(60), cy - S(10)), (cx - S(4), cy - S(10)), (cx - S(40), cy + S(110)), (cx + S(70), cy - S(50)), (cx + S(12), cy - S(50)), (cx + S(54), cy - S(180))], fill=(255, 226, 90))
        # 달리는 그림자
        d.ellipse([cx + S(70), cy + S(60), cx + S(120), cy + S(90)], fill=(20, 22, 40))
        d.ellipse([cx + S(110), cy + S(48), cx + S(132), cy + S(70)], fill=(20, 22, 40))
        for k in range(3): d.line([cx + S(60) - k * 18, cy + S(70) + k * 6, cx + S(20) - k * 18, cy + S(70) + k * 6], fill=(255, 226, 90, 120), width=3)
    elif kind == 'brazier':
        soft_glow(im, [cx - S(160), cy - S(160), cx + S(160), cy + S(120)], (255, 150, 60, 110)); d = ImageDraw.Draw(im, 'RGBA')
        d.pieslice([cx - S(110), cy - S(10), cx + S(110), cy + S(150)], 0, 180, fill=(120, 80, 50))
        d.rectangle([cx - S(118), cy + S(60), cx + S(118), cy + S(76)], fill=(150, 100, 60))
        for dx, h in [(-50, 110), (0, 160), (50, 120)]:
            d.polygon([(cx + S(dx), cy + S(64) - S(h)), (cx + S(dx) + S(36), cy + S(64)), (cx + S(dx) - S(36), cy + S(64))], fill=(255, 140, 50))
            d.polygon([(cx + S(dx), cy + S(64) - S(h) * 0.6), (cx + S(dx) + S(18), cy + S(64)), (cx + S(dx) - S(18), cy + S(64))], fill=(255, 220, 120))
        for dx in (-160, -120, 120, 160):  # 둘러앉은 사람
            d.ellipse([cx + S(dx) - S(18), cy + S(40), cx + S(dx) + S(18), cy + S(76)], fill=(60, 45, 40))
            d.pieslice([cx + S(dx) - S(30), cy + S(78), cx + S(dx) + S(30), cy + S(150)], 180, 360, fill=(60, 45, 40))
    elif kind == 'fireworks':
        soft_glow(im, [cx - S(170), cy - S(170), cx + S(170), cy + S(140)], (220, 120, 255, 80)); d = ImageDraw.Draw(im, 'RGBA')
        for (ox, oy, r, col) in [(-40, -60, 110, (255, 140, 210)), (90, 30, 80, (200, 150, 255)), (-110, 70, 60, (255, 210, 130))]:
            for k in range(16):
                a = k * math.pi / 8
                d.line([cx + S(ox) + math.cos(a) * S(r) * 0.25, cy + S(oy) + math.sin(a) * S(r) * 0.25, cx + S(ox) + math.cos(a) * S(r), cy + S(oy) + math.sin(a) * S(r)], fill=col + (230,), width=4)
                d.ellipse([cx + S(ox) + math.cos(a) * S(r) - 5, cy + S(oy) + math.sin(a) * S(r) - 5, cx + S(ox) + math.cos(a) * S(r) + 5, cy + S(oy) + math.sin(a) * S(r) + 5], fill=(255, 255, 255, 220))
    elif kind == 'mountain':
        soft_glow(im, [cx - S(170), cy - S(150), cx + S(170), cy + S(140)], (150, 190, 255, 80)); d = ImageDraw.Draw(im, 'RGBA')
        d.polygon([(cx - S(180), cy + S(150)), (cx - S(10), cy - S(110)), (cx + S(180), cy + S(150))], fill=(60, 80, 130))
        d.polygon([(cx - S(68), cy - S(22)), (cx - S(10), cy - S(110)), (cx + S(52), cy - S(18)), (cx + S(20), cy - S(36)), (cx - S(6), cy - S(14)), (cx - S(34), cy - S(36))], fill=(240, 245, 255))
        d.line([cx - S(10), cy - S(110), cx - S(10), cy - S(190)], fill=(230, 230, 240), width=5)
        d.polygon([(cx - S(8), cy - S(190)), (cx + S(66), cy - S(170)), (cx - S(8), cy - S(146))], fill=(255, 120, 140))
        for k in range(18): x = rnd.uniform(-170, 170); y = rnd.uniform(-180, 140); d.ellipse([cx + S(x) - 3, cy + S(y) - 3, cx + S(x) + 3, cy + S(y) + 3], fill=(255, 255, 255, 170))
    elif kind == 'whirl':
        soft_glow(im, [cx - S(160), cy - S(160), cx + S(160), cy + S(140)], (140, 220, 255, 80)); d = ImageDraw.Draw(im, 'RGBA')
        for k in range(7):
            w = S(220 - k * 26); y = cy - S(120) + k * S(36)
            d.arc([cx - w / 2 + k * 6, y - S(16), cx + w / 2 + k * 6, y + S(16)], 0, 330, fill=(190, 230, 255, 220), width=6)
        d.ellipse([cx + S(40), cy - S(170), cx + S(92), cy - S(118)], fill=(255, 230, 120))
        d.rectangle([cx + S(56), cy - S(120), cx + S(76), cy - S(106)], fill=(200, 200, 210))
        for (x, y, a) in [(-120, -60, 20), (110, 10, -25), (-70, 70, 35)]:
            d.polygon([(cx + S(x), cy + S(y)), (cx + S(x) + S(34), cy + S(y) + S(8)), (cx + S(x) + S(28), cy + S(y) + S(42)), (cx + S(x) - S(6), cy + S(y) + S(34))], fill=(245, 245, 250, 230))
    elif kind == 'sun':
        soft_glow(im, [cx - S(180), cy - S(180), cx + S(180), cy + S(140)], (255, 200, 80, 120)); d = ImageDraw.Draw(im, 'RGBA')
        for k in range(16):
            a = k * math.pi / 8
            d.line([cx + math.cos(a) * S(88), cy - S(30) + math.sin(a) * S(88), cx + math.cos(a) * S(128), cy - S(30) + math.sin(a) * S(128)], fill=(255, 210, 90), width=7)
        d.ellipse([cx - S(74), cy - S(104), cx + S(74), cy + S(44)], fill=(255, 205, 80))
        for (x, y, w) in [(-150, 70, 150), (-30, 92, 200), (90, 60, 140)]:
            d.rounded_rectangle([cx + S(x), cy + S(y), cx + S(x) + S(w), cy + S(y) + S(54)], radius=27, fill=(245, 240, 250))
    elif kind == 'petals':
        soft_glow(im, [cx - S(160), cy - S(150), cx + S(160), cy + S(140)], (255, 150, 200, 90)); d = ImageDraw.Draw(im, 'RGBA')
        for k in range(22):
            x = rnd.uniform(-170, 170); y = rnd.uniform(-160, 150); r = rnd.uniform(9, 20)
            if k % 3 == 0: d.ellipse([cx + S(x) - r * .6, cy + S(y) - r * .6, cx + S(x) + r * .6, cy + S(y) + r * .6], fill=(255, 190, 90, 230))
            else: d.ellipse([cx + S(x) - r, cy + S(y) - r * .55, cx + S(x) + r, cy + S(y) + r * .55], fill=(255, 170, 205, 225) if k % 2 else (180, 235, 150, 225))
        for k in range(5): d.arc([cx - S(180), cy - S(120) + k * S(50), cx + S(180), cy - S(40) + k * S(50)], 200, 340, fill=(255, 255, 255, 90), width=3)
    elif kind == 'rock':
        soft_glow(im, [cx - S(160), cy - S(120), cx + S(160), cy + S(150)], (120, 200, 140, 70)); d = ImageDraw.Draw(im, 'RGBA')
        d.polygon([(cx - S(160), cy + S(140)), (cx - S(130), cy - S(20)), (cx - S(60), cy - S(90)), (cx + S(50), cy - S(100)), (cx + S(140), cy - S(30)), (cx + S(165), cy + S(140))], fill=(120, 125, 130))
        d.polygon([(cx - S(60), cy - S(90)), (cx + S(50), cy - S(100)), (cx + S(10), cy - S(20)), (cx - S(80), cy - S(10))], fill=(150, 155, 160))
        for (x, y, w) in [(-120, -30, 90), (-20, -100, 80), (70, -60, 80)]:
            d.ellipse([cx + S(x), cy + S(y), cx + S(x) + S(w), cy + S(y) + S(30)], fill=(80, 150, 90))
        d.rectangle([cx - S(170), cy + S(136), cx + S(170), cy + S(150)], fill=(40, 70, 50))
    elif kind == 'blade':
        soft_glow(im, [cx - S(150), cy - S(170), cx + S(150), cy + S(140)], (190, 205, 230, 80)); d = ImageDraw.Draw(im, 'RGBA')
        d.ellipse([cx + S(50), cy - S(190), cx + S(130), cy - S(110)], fill=(235, 240, 255))
        d.ellipse([cx + S(70), cy - S(196), cx + S(146), cy - S(120)], fill=(20, 22, 36))
        d.polygon([(cx - S(12), cy - S(170)), (cx + S(12), cy - S(150)), (cx + S(12), cy + S(60)), (cx - S(12), cy + S(60))], fill=(220, 228, 240))
        d.polygon([(cx - S(12), cy - S(170)), (cx, cy - S(150)), (cx, cy + S(60)), (cx - S(12), cy + S(60))], fill=(170, 180, 200))
        d.rounded_rectangle([cx - S(60), cy + S(58), cx + S(60), cy + S(74)], radius=6, fill=(200, 170, 90))
        d.rounded_rectangle([cx - S(10), cy + S(74), cx + S(10), cy + S(140)], radius=6, fill=(60, 60, 90))
        for k in range(5): d.line([cx + S(20), cy - S(120) + k * S(34), cx + S(50), cy - S(130) + k * S(34)], fill=(255, 255, 255, 150), width=2)
    elif kind == 'flower':
        soft_glow(im, [cx - S(150), cy - S(150), cx + S(150), cy + S(140)], (255, 170, 210, 90)); d = ImageDraw.Draw(im, 'RGBA')
        d.line([cx, cy + S(150), cx + S(10), cy - S(20)], fill=(90, 170, 110), width=7)
        d.ellipse([cx - S(60), cy + S(50), cx, cy + S(80)], fill=(110, 190, 120))
        for k in range(6):
            a = k * math.pi / 3
            px, py = cx + S(10) + math.cos(a) * S(48), cy - S(60) + math.sin(a) * S(48)
            d.ellipse([px - S(36), py - S(36), px + S(36), py + S(36)], fill=(255, 170, 205))
        d.ellipse([cx + S(10) - S(26), cy - S(86), cx + S(10) + S(26), cy - S(34)], fill=(255, 215, 120))
        for (x, y) in [(-40, -110), (60, -10), (-70, -40), (70, -120)]:
            d.ellipse([cx + S(x) - 7, cy + S(y) - 10, cx + S(x) + 7, cy + S(y) + 10], fill=(170, 220, 255, 230))
    elif kind == 'lake':
        soft_glow(im, [cx - S(160), cy - S(170), cx + S(160), cy + S(140)], (120, 150, 255, 80)); d = ImageDraw.Draw(im, 'RGBA')
        d.ellipse([cx - S(40), cy - S(180), cx + S(40), cy - S(100)], fill=(240, 240, 255))
        d.polygon([(cx - S(180), cy + S(10)), (cx - S(90), cy - S(70)), (cx - S(20), cy + S(10))], fill=(40, 50, 90))
        d.polygon([(cx - S(40), cy + S(10)), (cx + S(70), cy - S(90)), (cx + S(180), cy + S(10))], fill=(50, 60, 110))
        d.rectangle([cx - S(180), cy + S(10), cx + S(180), cy + S(150)], fill=(30, 40, 90))
        for k in range(6): d.line([cx - S(50) + k * 4, cy + S(30) + k * S(18), cx + S(50) - k * 4, cy + S(30) + k * S(18)], fill=(230, 235, 255, 170 - k * 22), width=4)
    elif kind == 'stars':
        soft_glow(im, [cx - S(160), cy - S(160), cx + S(160), cy + S(150)], (200, 170, 255, 80)); d = ImageDraw.Draw(im, 'RGBA')
        pts = [(-120, -100), (-60, -140), (10, -90), (80, -130), (120, -60), (40, -20), (-40, -30)]
        for i in range(len(pts) - 1): d.line([cx + S(pts[i][0]), cy + S(pts[i][1]), cx + S(pts[i + 1][0]), cy + S(pts[i + 1][1])], fill=(220, 210, 255, 160), width=2)
        for (x, y) in pts: star(d, cx + S(x), cy + S(y), S(14), (255, 240, 200))
        for k in range(4): d.rounded_rectangle([cx - S(180), cy + S(20) + k * S(34), cx + S(180), cy + S(44) + k * S(34)], radius=12, fill=(200, 200, 220, 60 - k * 8))
    elif kind == 'stream':
        soft_glow(im, [cx - S(160), cy - S(160), cx + S(160), cy + S(150)], (170, 200, 255, 80)); d = ImageDraw.Draw(im, 'RGBA')
        d.ellipse([cx + S(60), cy - S(180), cx + S(130), cy - S(110)], fill=(240, 240, 255))
        for x in (-160, -110, 120, 165): d.polygon([(cx + S(x), cy - S(120)), (cx + S(x) - S(30), cy + S(40)), (cx + S(x) + S(30), cy + S(40))], fill=(40, 70, 70))
        d.polygon([(cx - S(30), cy - S(20)), (cx + S(30), cy - S(20)), (cx + S(110), cy + S(150)), (cx - S(110), cy + S(150))], fill=(120, 160, 230))
        for k in range(5): d.arc([cx - S(60) - k * 10, cy + k * S(30), cx + S(60) + k * 10, cy + S(30) + k * S(30)], 200, 340, fill=(230, 220, 255, 200), width=3)
    return im

def og(code, out):
    name, line, desc, share, kind, glow = TYPES[code]
    W, H = 1200, 630
    im = pearl_bg(W, H, glow)
    emblem(kind, im, 290, 330, 1.18)
    d = ImageDraw.Draw(im, 'RGBA')
    x = 560
    bf = fonts(30, False); bw = tw(bf, '내 사주 MBTI') + 52
    d.rounded_rectangle([x, 92, x + bw, 146], radius=27, outline=(200, 190, 255, 170), width=2, fill=(255, 255, 255, 18))
    text(d, (x + 26, 101), '내 사주 MBTI', bf, (225, 220, 255))
    grad_text(im, (x - 6, 160), code, fonts(150))
    text(d, (x, 345), name, fonts(62), (247, 244, 255))
    sf = fonts(28, False); y = 440
    words = share.split(' '); cur = ''; lines = []
    for w in words:
        t = (cur + ' ' + w).strip()
        if tw(sf, t) <= 580: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur)
    for ln in lines[:2]: text(d, (x, y), ln, sf, (215, 210, 235)); y += 42
    text(d, (x, 556), '사플릭스 · 공식 MBTI 검사와 무관한 재미용 결과', fonts(21, False), (165, 160, 195))
    im.save(out, quality=86, optimize=True, progressive=True)

if __name__ == '__main__':
    od = ROOT + '/mbti/og'; os.makedirs(od, exist_ok=True)
    for code in TYPES: og(code, f'{od}/{code.lower()}.jpg')
    if len(sys.argv) > 2:
        pv = sys.argv[2]; os.makedirs(pv, exist_ok=True)
        ims = [Image.open(f'{od}/{c.lower()}.jpg').resize((600, 315)) for c in TYPES]
        sheet = Image.new('RGB', (1200 + 20, 315 * 8 + 70), (10, 10, 12))
        for i, t in enumerate(ims): sheet.paste(t, ((i % 2) * 620, (i // 2) * 325))
        sheet.save(pv + '/mbti-16-cards.jpg', quality=85)
    print('ok', len(TYPES))
