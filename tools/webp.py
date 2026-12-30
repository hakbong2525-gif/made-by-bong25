#!/usr/bin/env python3
"""PNG/JPG 그림을 WebP로 바꿔 가볍게 만든다.

쓰는 법:
  python3 tools/webp.py 폴더나_파일 ...            # 품질 90, 크기 그대로
  python3 tools/webp.py --fit 1152x648 joseon-story/img/p011   # 위인 이야기 그림

- 원본 옆에 같은 이름의 .webp를 만든다. 원본은 지우지 않는다(확인 뒤 직접 지운다).
- 품질 90, method 6: 1080x1350 카드뉴스를 확대해 봐도 원본과 차이가 보이지 않는 값.
- --fit 가로x세로: 그보다 큰 그림만 비율을 지켜 줄인다(작은 그림은 그대로).
- 투명한 부분은 그대로 유지된다.
"""
import argparse, os, sys
from PIL import Image

EXT = ('.png', '.jpg', '.jpeg')


def files(paths):
    for p in paths:
        if os.path.isdir(p):
            for root, _, names in os.walk(p):
                for n in sorted(names):
                    if n.lower().endswith(EXT):
                        yield os.path.join(root, n)
        elif p.lower().endswith(EXT):
            yield p


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('paths', nargs='+')
    ap.add_argument('--quality', type=int, default=90)
    ap.add_argument('--fit', help='예: 1152x648')
    a = ap.parse_args()
    fit = tuple(int(v) for v in a.fit.lower().split('x')) if a.fit else None
    before = after = 0
    for f in files(a.paths):
        out = os.path.splitext(f)[0] + '.webp'
        im = Image.open(f)
        alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
        im = im.convert('RGBA' if alpha else 'RGB')
        if fit and (im.width > fit[0] or im.height > fit[1]):
            im.thumbnail(fit, Image.LANCZOS)
        im.save(out, 'WEBP', quality=a.quality, method=6)
        b, w = os.path.getsize(f), os.path.getsize(out)
        before += b; after += w
        print(f'{f} -> {out}  {b // 1024}KB -> {w // 1024}KB  {im.width}x{im.height}')
    if before:
        print(f'합계 {before / 1048576:.1f}MB -> {after / 1048576:.1f}MB')


if __name__ == '__main__':
    sys.exit(main())
