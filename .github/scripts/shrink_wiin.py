"""위인 이야기 그림을 같은 크기의 WebP로 줄인다. 규칙은 저장소의 CLAUDE.md 참고.

쓰는 법: python3 .github/scripts/shrink_wiin.py          (고치기)
        python3 .github/scripts/shrink_wiin.py --check  (살펴보기만)

이미 규칙에 맞는 그림은 다시 압축하지 않으므로 여러 번 돌려도 화질이 떨어지지 않는다.
끝난 값: 0 정상, 1 사람이 고쳐야 할 그림이 있음(--check에서는 줄일 그림이 있어도 1).
"""
import base64, io, json, re, sys
from pathlib import Path
from PIL import Image, ImageOps

SITE = Path(__file__).resolve().parents[2] / 'joseon-story'
CUT, CUT_BYTES = (1152, 648), 130_000      # 장면 그림
THUMB, THUMB_BYTES = (300, 450), 35_000    # 목록의 작은 그림: 이 크기 안에 들어가게
KINDS = {'.png', '.jpg', '.jpeg', '.webp'}


def encode(im, limit):
    for q in (82, 76, 70, 64, 58, 50, 40, 30):
        b = io.BytesIO()
        im.save(b, 'WEBP', quality=q, method=6)
        if b.tell() <= limit:
            break
    return b.getvalue()


def shrink(data, thumb):
    """(새 바이트, 원래 크기, 새 크기). 규칙에 맞으면 받은 바이트를 그대로 돌려준다."""
    im = Image.open(io.BytesIO(data))
    webp = im.format == 'WEBP'
    turned = ImageOps.exif_transpose(im)
    size = turned.size
    if thumb:
        ok, limit = size[0] <= THUMB[0] and size[1] <= THUMB[1], THUMB_BYTES
    else:
        ok, limit = size == CUT, CUT_BYTES
        if abs(size[0] / size[1] - 16 / 9) > .12:
            raise ValueError(f'가로세로가 16:9가 아님 ({size[0]}x{size[1]})')
        if size[0] < CUT[0]:
            print(f'주의: 원본이 {size[0]}x{size[1]}로 작아서 흐릴 수 있음')
    if webp and ok and len(data) <= limit:
        return data, size, size
    out = turned.convert('RGBA')
    if not thumb or out.getextrema()[3][0] == 255:   # 작은 그림은 투명 배경을 지키고, 장면은 흰 바탕에 놓는다
        out = Image.alpha_composite(Image.new('RGBA', out.size, 'white'), out).convert('RGB')
    if thumb:
        out.thumbnail(THUMB, Image.LANCZOS)
    elif not ok:
        out = ImageOps.fit(out, CUT, Image.LANCZOS)
    return encode(out, limit), size, out.size


def main(check):
    page = SITE / 'index.html'
    html = page.read_text(encoding='utf-8')
    at = html.index('const PEOPLE=') + len('const PEOPLE=')
    people, length = json.JSONDecoder().raw_decode(html[at:])
    before = json.dumps(people)
    writes, removes, problems, resized, renamed = {}, set(), [], {}, {}

    # 1. img 폴더의 그림. 01.png 나 01_제목.png 는 01.webp 가 되고, 같은 번호의 옛 WebP를 대신한다
    groups = {}
    for f in sorted((SITE / 'img').rglob('*')):
        if f.suffix.lower() not in KINDS:
            continue
        rel = f.relative_to(SITE).as_posix()
        m = re.match(r'(\d{1,2})(?!\d)', f.stem)
        name = 'thumb' if f.stem.lower() == 'thumb' else f'{int(m[1]):02}' if m else None
        if not name:
            problems.append(f'{rel}: 파일 이름은 01~10 숫자로 시작하거나 thumb 이어야 함')
            continue
        groups.setdefault(f.with_name(name + '.webp'), []).append(f)
    for target, files in groups.items():
        new = [f for f in files if f != target] or files
        rel = target.relative_to(SITE).as_posix()
        if len(new) > 1:
            problems.append(f'{rel}: 같은 번호의 그림이 둘 이상 있음 ({", ".join(f.name for f in new)})')
            continue
        src = new[0]
        try:
            old = src.read_bytes()
            data, a, b = shrink(old, target.stem == 'thumb')
        except (ValueError, OSError) as e:
            problems.append(f'{src.relative_to(SITE).as_posix()}: {e}')
            continue
        resized[rel] = (a, b)
        if data != old or src != target:
            writes[target] = data
            print(f'{src.relative_to(SITE).as_posix()} {a[0]}x{a[1]} {len(old)//1024}KB'
                  f' -> {target.name} {b[0]}x{b[1]} {len(data)//1024}KB')
        for f in files:
            if f != target:
                removes.add(f)
                renamed[f.relative_to(SITE).as_posix()] = rel

    # 2. index.html 이 가리키는 그림. 파일 안에 박힌 그림(data:)은 img 폴더로 꺼낸다
    for p in people:
        slots = [(f'{k:02}', c[2]) for k, c in enumerate(p['cuts'], 1) if len(c) > 2 and c[2]]
        if p.get('th'):
            slots.append(('thumb', p['th']))
        for name, pic in slots:
            where = f"{p['name']} {name}"
            if pic['u'].startswith('data:'):
                rel = f"img/{p['id']}/{name}.webp"
                target = SITE / rel
                if target.exists() or target in writes:
                    problems.append(f'{where}: 그림이 index.html 안과 {rel} 두 곳에 있음')
                    continue
                try:
                    data, a, b = shrink(base64.b64decode(pic['u'].split(',', 1)[1]), name == 'thumb')
                except (ValueError, OSError) as e:
                    problems.append(f'{where}: {e}')
                    continue
                writes[target] = data
                resized[rel] = (a, b)
                pic['u'] = rel
                print(f'{where}: index.html에서 꺼냄 {a[0]}x{a[1]} -> {b[0]}x{b[1]} {len(data)//1024}KB')
            else:
                pic['u'] = renamed.get(pic['u'], pic['u'])
                if pic['u'] not in resized:
                    if not (SITE / pic['u']).exists():
                        problems.append(f"{where}: {pic['u']} 파일이 없음")
                    continue
            a, b = resized[pic['u']]
            box = pic.get('b')
            if box == [0, 0, 1, 1]:          # 옛 자료의 빈 값
                pic['b'] = [0, 0, *b]
            elif a != b and box:             # 그림이 줄어든 만큼 주인공 위치도 줄인다
                pic['b'] = [round(v * b[i % 2] / a[i % 2]) for i, v in enumerate(box)]

    data_changed = json.dumps(people) != before
    if not check:
        for f, data in writes.items():
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_bytes(data)
        for f in removes:
            f.unlink()
        if data_changed:
            text = json.dumps(people, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
            page.write_text(html[:at] + text + html[at + length:], encoding='utf-8')
    print(f'그림 {len(writes)}장 {"줄여야 함" if check else "줄임"}, 사람이 볼 문제 {len(problems)}개')
    for x in problems:
        print(f'::error::{x}')
    return 1 if problems or (check and (writes or data_changed)) else 0


if __name__ == '__main__':
    sys.exit(main('--check' in sys.argv[1:]))
