# 저장소 규칙

## 위인 이야기(joseon-story) 그림
- 그림은 WebP로 줄여서 넣는다. 장면 그림은 1152x648, 130KB 이하. 목록의 작은 그림(thumb)은 300x450 안, 35KB 이하.
- 자리는 `joseon-story/img/<인물 id>/01.webp` ~ `10.webp`, `thumb.webp`. `index.html` 안에 그림을 base64로 박지 않는다.
- 이미 규칙에 맞는 WebP는 다시 압축하지 않는다. 할 때마다 화질이 떨어진다.
- 원본 비율은 16:9. 다른 비율은 도구가 자르지 않고 문제로 알린다.
- 올리기 전에 `python3 .github/scripts/shrink_wiin.py`(Pillow 필요)를 돌린다. 잊어도 GitHub에 올라가면 `위인 그림 줄이기` 작업이 같은 도구를 돌려 다시 저장한다.
- PNG나 JPG를 `01.png`, `01_제목.png` 같은 이름으로 인물 폴더에 넣으면 `01.webp`로 바뀌고 같은 번호의 옛 그림을 대신한다.
- 인물의 글과 그림 주소는 `index.html`의 `PEOPLE`에 있다. 폴더에 그림만 넣는다고 새 인물이 생기지는 않는다.
