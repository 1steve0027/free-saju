"""고운바탕 글꼴을 사이트에 쓰는 글자만 남겨 다시 만드는 스크립트.

쓰는 법 (글자를 많이 바꾼 뒤):
  1) pip install fonttools brotli
  2) Google Fonts 저장소(github.com/google/fonts, ofl/gowunbatang)에서
     GowunBatang-Regular.ttf, GowunBatang-Bold.ttf 를 받아 tools/src/ 에 넣어요.
  3) python tools/build_fonts.py
결과는 fonts/files/*.woff2 와 fonts/fonts.css 에 덮어써요.
"""
import glob
import os
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = {400: 'GowunBatang-Regular.ttf', 700: 'GowunBatang-Bold.ttf'}


def site_chars():
    text = ''
    for pat in ['index.html', '404.html', 'fortune/*.html', 'js/*.js', 'manifest.webmanifest']:
        for f in glob.glob(os.path.join(ROOT, pat)):
            text += open(f, encoding='utf-8', errors='ignore').read()
    chars = set(ch for ch in text if ord(ch) >= 0x20)
    chars |= set(chr(c) for c in range(0x20, 0x7f))
    return chars


def common_hangul():
    out = set()
    for hi in range(0xB0, 0xC9):
        for lo in range(0xA1, 0xFF):
            try:
                out.add(bytes([hi, lo]).decode('euc-kr'))
            except UnicodeDecodeError:
                pass
    return out


def ranges(chars):
    cps = sorted(ord(c) for c in chars)
    out, s, p = [], None, None
    for c in cps:
        if s is None:
            s = p = c
        elif c == p + 1:
            p = c
        else:
            out.append((s, p))
            s = p = c
    if s is not None:
        out.append((s, p))
    return ','.join('U+%x' % a if a == b else 'U+%x-%x' % (a, b) for a, b in out)


def main():
    core = site_chars()
    extra = common_hangul() - core
    tmp = tempfile.mkdtemp()
    parts = {'core': core, 'extra': extra}
    for name, chars in parts.items():
        open(os.path.join(tmp, name + '.txt'), 'w', encoding='utf-8').write(''.join(sorted(chars)))
    files = os.path.join(ROOT, 'fonts', 'files')
    os.makedirs(files, exist_ok=True)
    for w, src in SRC.items():
        src = os.path.join(ROOT, 'tools', 'src', src)
        for name in parts:
            subprocess.check_call([sys.executable, '-m', 'fontTools.subset', src,
                                   '--text-file=' + os.path.join(tmp, name + '.txt'),
                                   '--flavor=woff2', '--layout-features=*',
                                   '--output-file=' + os.path.join(files, 'gowun-%d-%s.woff2' % (w, name))])
    css = '/* 고운바탕(Gowun Batang, SIL OFL 1.1)을 사이트에 쓰는 글자만 남겨 줄였어요. 본문은 기기 기본 글꼴을 써요. */\n'
    for w in SRC:
        # 나중에 적은 글꼴이 우선이라, 넓은 범위(extra)를 먼저 두고 사이트 글자(core)를 뒤에 둬요.
        css += ("@font-face{font-family:'Gowun Batang';font-style:normal;font-display:swap;font-weight:%d;"
                "src:url(./files/gowun-%d-extra.woff2) format('woff2');unicode-range:U+ac00-d7a3}\n" % (w, w))
        css += ("@font-face{font-family:'Gowun Batang';font-style:normal;font-display:swap;font-weight:%d;"
                "src:url(./files/gowun-%d-core.woff2) format('woff2');unicode-range:%s}\n" % (w, w, ranges(core)))
    open(os.path.join(ROOT, 'fonts', 'fonts.css'), 'w', encoding='utf-8').write(css)
    print('core', len(core), 'extra', len(extra))


if __name__ == '__main__':
    main()
