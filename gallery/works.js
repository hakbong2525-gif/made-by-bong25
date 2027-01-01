// BONG25 미술관 전시 목록. 그림은 gallery/img/ 아래 WebP (큰 그림 + 작은 그림 -s.webp)
window.ROOMS = [
  { id: 'jeju-scene', no: '제1전시실', name: '제주의 아침', intro: '해가 떠오르는 제주의 바다와 산을 담은 풍경화예요.', wide: true, works: [
    { img: 'paint/seongsan', title: "성산일출봉 '日出'", by: '그림: 제미나이', cap: '동쪽 바다 위로 해가 막 얼굴을 내밀고, 우뚝 솟은 성산일출봉이 금빛 아침을 맞이해요. 수평선에서 번져 오는 빛이 잔잔한 물결을 따라 해안까지 길게 이어지고, 앞쪽의 검은 현무암 바위에는 밤새 밀려온 파도가 하얗게 부서져요. 얕은 바닷속에서 화산이 터져 솟아난 이 봉우리는 이름 그대로 해돋이로 이름난 곳이라, 새해 첫날이면 많은 사람이 찾아와 첫 해를 기다려요. 한 해를 새로 여는 제주의 아침을 한 장에 담았어요.' },
    { img: 'paint/ridge', title: "한라산 '頂上'", by: '그림: 제미나이', cap: '발아래로 하얀 구름바다가 끝없이 펼쳐지고, 그 위로 우뚝 솟은 바위 봉우리가 아침 해를 맞이해요. 막 떠오른 해가 능선을 따라 금빛을 비추자 거친 바위 결과 산비탈의 주름이 하나하나 살아나요. 앞쪽에는 정상으로 이어지는 흙길이 나 있고, 바위 틈에 자리 잡은 키 작은 나무와 풀들이 바람을 견디며 서 있어요. 한라산은 해발 1,947미터로 남한에서 가장 높은 산이라, 맑은 날 정상에 서면 이렇게 구름이 발아래로 내려다보이기도 해요. 힘들게 오른 사람만 만날 수 있는 꼭대기의 고요한 아침을 한 장에 담았어요.' }
  ]},
  { id: 'jeju-friends', no: '제2전시실', name: '제주 특산품 친구들', intro: '제주에서 나는 먹거리와 바다 친구들을 캐릭터로 만들었어요.', works: [
    { img: 'jeju/map', title: '제주도 지도', cap: '열네 친구가 제주 곳곳 자기 고향에 모여 있어요.', thumb: true, span: true },
    { img: 'jeju/pongdang', title: '퐁당귤', cap: '춤추듯 걸어 나오는 제주 감귤, 미술관 안내도 맡았어요.' },
    { img: 'jeju/hallabong', title: '봉긋한라봉', cap: '꼭지가 봉긋 솟은 한라봉이 깃발을 들고 앞장서요.' },
    { img: 'jeju/danggeun', title: '아삭당근', cap: '구좌 당근밭에서 온 친구, 꼬마 당근을 꼭 안고 있어요.' },
    { img: 'jeju/heukdwaeji', title: '꿀꿀흑돼지', cap: '까만 털의 제주 흑돼지가 현무암 돌멩이를 들고 있어요.' },
    { img: 'jeju/okdom', title: '말끔옥돔', cap: '분홍빛 옥돔이 따끈한 국 한 그릇을 건네요.' },
    { img: 'jeju/galchi', title: '찰랑은갈치', cap: '은빛으로 반짝이는 갈치가 별 하나를 품었어요.' },
    { img: 'jeju/sungge', title: '까슬성게', cap: '가시가 까슬까슬한 성게가 해녀의 테왁을 안고 있어요.' },
    { img: 'jeju/gosari', title: '꼬불고사리', cap: '봄비 오는 날 우산을 쓰고 나온 고사리예요.' },
    { img: 'jeju/memil', title: '소담메밀', cap: '메밀꽃을 머리에 꽂고 메밀국수 한 그릇을 들었어요.' },
    { img: 'jeju/omegi', title: '쫀득오메기', cap: '팥고물을 얹은 오메기떡이 대바구니를 들고 있어요.' },
    { img: 'jeju/cheongbori', title: '살랑청보리', cap: '가파도 바람에 살랑이는 청보리가 바람개비를 돌려요.' },
    { img: 'jeju/ttangkong', title: '오독땅콩', cap: '우도 땅콩이 땅콩 아이스크림을 들고 웃어요.' },
    { img: 'jeju/gulbi', title: '짭짤굴비', cap: '추자도 굴비가 낚싯대를 메고 길을 나섰어요.' },
    { img: 'jeju/dolgorae', title: '첨벙돌고래', cap: '바다에서 첨벙 뛰어오른 돌고래가 국수를 먹어요.' }
  ]},
  { id: 'korea-map', no: '제3전시실', name: '전국 특산품 캐릭터 지도', intro: '열일곱 시도와 섬마을의 특산품을 캐릭터로 만들어 우리나라 지도에 모았어요.', works: [
    { img: 'korea/map19', title: '전국 특산품 캐릭터 지도', cap: '시도마다 한 명씩, 울릉도와 독도 친구까지 열아홉 친구가 지도 위에 섰어요.', thumb: true },
    { img: 'korea/map28', title: '전국 특산품 & 섬 캐릭터 지도', cap: '섬 친구 열한 명이 더해져 스물여덟 친구가 바다까지 채웠어요.', thumb: true },
    { img: 'korea/sheet17', title: '열일곱 친구들', cap: '지도에 오르기 전, 시도 특산품 친구들이 한자리에 모였어요.', thumb: true },
    { img: 'korea/sheet11', title: '섬 친구 열한 명', cap: '오징어, 갈매기, 물개처럼 섬과 바다에서 온 친구들이에요.', thumb: true }
  ]},
  { id: 'gyul', no: '제4전시실', name: '퐁당귤 시리즈', intro: '퐁당귤이 여러 옷을 입고 변신해요. AI 하루 한 장 곳곳에서도 만날 수 있어요.', small: true, works: [
    { img: 'gyul/artist', title: '화가귤', cap: '베레모를 쓰고 팔레트를 든 꼬마 화가예요.', raw: true },
    { img: 'gyul/beat', title: '비트귤', cap: '헤드폰을 끼고 음악에 맞춰 신나게 손을 흔들어요.', raw: true },
    { img: 'gyul/board', title: '보드귤', cap: '선글라스에 모자까지, 보드를 타고 씽씽 달려요.', raw: true },
    { img: 'gyul/bubble', title: '말풍선귤', cap: '빈 말풍선을 들고 무슨 말을 할지 고민 중이에요.', raw: true },
    { img: 'gyul/counsel', title: '상담귤', cap: '헤드셋을 끼고 문의를 받아요.', raw: true },
    { img: 'gyul/doctor', title: '박사귤', cap: '학사모와 안경을 쓰고 책을 끼고 있어요.', raw: true },
    { img: 'gyul/explore', title: '탐험귤', cap: '돋보기를 들고 새로운 것을 찾아 나서요.', raw: true },
    { img: 'gyul/mail', title: '우체부귤', cap: '편지 가방을 메고 소식을 전하러 가요.', raw: true },
    { img: 'gyul/sleepy', title: '쿨쿨귤', cap: '잠옷 모자를 쓰고 별 인형을 안고 꾸벅꾸벅 졸아요.', raw: true },
    { img: 'gyul/sorry', title: '미안귤', cap: '식은땀을 흘리며 꾸벅 고개를 숙여요.', raw: true },
    { img: 'gyul/ttukttak', title: '뚝딱귤', cap: '안전모를 쓰고 공구를 들고 뚝딱뚝딱 고쳐요.', raw: true }
  ]},
  { id: 'korea-friends', no: '제5전시실', name: '전국 캐릭터 모음', intro: '열일곱 시도와 열한 섬에서 온 특산품 친구들을 한 명씩 만나 보세요.', small: true, works: [
    { img: 'korea28/seolleongtang', title: '뜨끈설렁탕', by: '서울', cap: '서울의 오랜 국물 음식 설렁탕 친구예요. 숟가락을 들고 김이 모락모락 나는 따뜻한 웃음을 건네요.', raw: true },
    { img: 'korea28/eomuk', title: '호호어묵', by: '부산', cap: '부산 바닷가의 명물 어묵 친구예요. 세일러 모자를 쓰고 꼬치를 든 채 뜨거운 국물을 호호 불어요.', raw: true },
    { img: 'korea28/sagwa', title: '아삭사과', by: '대구', cap: '대구에서 온 새빨간 사과 친구예요. 더운 날에도 손부채를 부치며 씩씩하게 웃어요.', raw: true },
    { img: 'korea28/sunmu', title: '쏙쏙순무', by: '인천', cap: '강화도 보랏빛 순무 친구예요. 종이비행기를 날리며 먼 여행을 꿈꿔요.', raw: true },
    { img: 'korea28/subak', title: '통통수박', by: '광주', cap: '무등산 수박을 닮은 짙은 초록 수박 친구예요. 등산 지팡이를 짚고 든든한 형님처럼 웃어요.', raw: true },
    { img: 'korea28/kalguksu', title: '후룩칼국수', by: '대전', cap: '대전의 칼국수 친구예요. 과학 고글을 쓰고 호기심 가득한 눈으로 면을 후룩 들어 올려요.', raw: true },
    { img: 'korea28/bae', title: '사각배', by: '울산', cap: '울산의 달콤한 배 친구예요. 고래 풍선을 들고 아침 기지개를 쭉 켜요.', raw: true },
    { img: 'korea28/boksunga', title: '말랑복숭아', by: '세종', cap: '조치원 복숭아를 닮은 분홍 복숭아 친구예요. 한글 나무 블록을 꼭 안고 수줍게 웃어요.', raw: true },
    { img: 'korea28/ssal', title: '소복쌀', by: '경기', cap: '이천 쌀로 지은 하얀 밥 친구예요. 밥그릇과 주걱을 들고 정성껏 한 그릇 퍼 줘요.', raw: true },
    { img: 'korea28/gamja', title: '포슬감자', by: '강원', cap: '강원도의 포슬포슬한 감자 친구예요. 스키 고글을 머리에 얹고 눈밭으로 달려갈 준비를 해요.', raw: true },
    { img: 'korea28/podo', title: '톡톡포도', by: '충북', cap: '영동 포도 친구예요. 작은 포도송이를 들고 볼을 붉히며 수줍게 웃어요.', raw: true },
    { img: 'korea28/insam', title: '쑥쑥인삼', by: '충남', cap: '금산 인삼 친구예요. 빨간 열매 달린 잎을 머리에 얹고 응원 깃발을 힘차게 흔들어요.', raw: true },
    { img: 'korea28/gochujang', title: '보글고추장', by: '전북', cap: '순창 고추장 친구예요. 항아리 뚜껑 모자를 쓰고 부채를 든 채 신나게 노래해요.', raw: true },
    { img: 'korea28/nokcha', title: '솔솔녹차', by: '전남', cap: '보성 녹차 친구예요. 따뜻한 찻잔을 들고 차 한 모금의 여유를 느긋하게 즐겨요.', raw: true },
    { img: 'korea28/chamoe', title: '반짝참외', by: '경북', cap: '성주 참외 친구예요. 망원경으로 먼 꿈을 바라보며 반짝반짝 웃어요.', raw: true },
    { img: 'korea28/dangam', title: '똑똑단감', by: '경남', cap: '진영 단감 친구예요. 거북선 장난감을 들고 씩씩한 선장처럼 웃어요.', raw: true },
    { img: 'korea28/pongdang', title: '퐁당귤', by: '제주', cap: '제주 감귤 친구이자 모든 친구들의 본보기예요. 언제나 밝게 손을 흔들며 반겨 줘요.', raw: true },
    { img: 'korea28/ojingeo', title: '꼬물오징어', by: '울릉도', cap: '울릉도 오징어 친구예요. 작은 등불을 들고 꼬물꼬물 장난스럽게 춤춰요.', raw: true },
    { img: 'korea28/galmaegi', title: '끼룩갈매기', by: '독도', cap: '독도의 괭이갈매기 친구예요. 쌍안경으로 바다를 살피는 믿음직한 파수꾼이에요.', raw: true },
    { img: 'korea28/gulbi', title: '짭짤굴비', by: '추자도', cap: '추자도 참조기로 만든 굴비 친구예요. 낚싯대를 메고 뿌듯하게 웃어요.', raw: true },
    { img: 'korea28/dolgorae', title: '첨벙돌고래', by: '마라도', cap: '제주 바다를 누비는 남방큰돌고래 친구예요. 마라도 짜장면을 들고 첨벙 뛰어올라요.', raw: true },
    { img: 'korea28/hongeo', title: '펄럭홍어', by: '흑산도', cap: '흑산도 홍어 친구예요. 보물 지도를 들고 넓은 지느러미로 바다를 날듯이 탐험해요.', raw: true },
    { img: 'korea28/jeonbok', title: '찰싹전복', by: '완도', cap: '완도 전복 친구예요. 껍데기 모자를 쓰고 반짝이는 진주를 소중히 안고 있어요.', raw: true },
    { img: 'korea28/ttangkong', title: '오독땅콩', by: '우도', cap: '우도 땅콩 친구예요. 고소한 땅콩 아이스크림을 들고 활짝 웃어요.', raw: true },
    { img: 'korea28/mulbeom', title: '뒹굴물범', by: '백령도', cap: '백령도 바다의 점박이물범 친구예요. 튜브에 기대 느긋하게 뒹굴뒹굴 쉬어요.', raw: true },
    { img: 'korea28/jindogae', title: '총총진돗개', by: '진도', cap: '진도의 자랑 진돗개 친구예요. 작은 북을 들고 총총 신나게 걸어요.', raw: true },
    { img: 'korea28/cheongbori', title: '살랑청보리', by: '가파도', cap: '가파도 청보리밭에서 온 친구예요. 바람개비를 들고 봄바람에 살랑살랑 흔들려요.', raw: true },
    { img: 'korea28/sogeum', title: '보송소금', by: '증도', cap: '증도 염전의 천일염 친구예요. 나무 고무래를 들고 햇살 아래 보송보송 소금을 모아요.', raw: true }
  ]}
];
