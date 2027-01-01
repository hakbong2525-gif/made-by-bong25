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
  { id: 'gyul', no: '제4전시실', name: '퐁당귤의 하루', intro: '퐁당귤이 여러 옷을 입고 하루를 보내요. AI 하루 한 장 곳곳에서도 만날 수 있어요.', small: true, works: [
    { img: 'gyul/artist', title: '화가 퐁당귤', cap: '베레모를 쓰고 팔레트를 든 꼬마 화가예요.', raw: true },
    { img: 'gyul/beat', title: '음악 듣는 퐁당귤', cap: '헤드폰을 끼고 신나게 손을 흔들어요.', raw: true },
    { img: 'gyul/board', title: '스케이트보드 퐁당귤', cap: '선글라스에 모자까지, 보드를 타고 씽씽 달려요.', raw: true },
    { img: 'gyul/bubble', title: '말풍선 퐁당귤', cap: '빈 말풍선을 들고 무슨 말을 할지 고민 중이에요.', raw: true },
    { img: 'gyul/counsel', title: '상담하는 퐁당귤', cap: '헤드셋을 끼고 문의를 받아요.', raw: true },
    { img: 'gyul/doctor', title: '박사 퐁당귤', cap: '학사모와 안경을 쓰고 책을 끼고 있어요.', raw: true },
    { img: 'gyul/explore', title: '탐험가 퐁당귤', cap: '돋보기를 들고 새로운 것을 찾아 나서요.', raw: true },
    { img: 'gyul/mail', title: '우체부 퐁당귤', cap: '편지 가방을 메고 소식을 전하러 가요.', raw: true },
    { img: 'gyul/sleepy', title: '졸린 퐁당귤', cap: '잠옷 모자를 쓰고 별 인형을 안고 꾸벅꾸벅 졸아요.', raw: true },
    { img: 'gyul/sorry', title: '미안한 퐁당귤', cap: '식은땀을 흘리며 꾸벅 고개를 숙여요.', raw: true },
    { img: 'gyul/ttukttak', title: '뚝딱 퐁당귤', cap: '안전모를 쓰고 공구를 들고 뚝딱뚝딱 고쳐요.', raw: true }
  ]},
  { id: 'covers', no: '제5전시실', name: '노래 표지 그림', intro: '나만의 음악상자에 담긴 노래마다 그린 표지 그림이에요.', works: [
    { img: 'cover/01', title: '만덕의 봄', cap: '바닷가 바위 위에 놓인 흰 쌀밥 한 그릇, 나눔의 마음을 담았어요.', thumb: true },
    { img: 'cover/03', title: '바다를 건넌 봄', cap: '꽃잎 날리는 옛 돌문 너머로 먹빛 산이 이어져요.', thumb: true },
    { img: 'cover/04', title: '봄이 가기 전에', cap: '꽃잎이 소복이 내려앉은 낡은 나무 벤치예요.', thumb: true },
    { img: 'cover/05', title: '제주 바람에 다정한 노래', cap: '바다가 보이는 돌담길 위에 오래된 카메라가 놓였어요.', thumb: true },
    { img: 'cover/06', title: '겨울비 전날', cap: '거센 파도 앞 돌담 너머로 귤나무가 바람에 휘어져요.', thumb: true },
    { img: 'cover/07', title: '다 네 덕분이야', cap: '하얀 커튼이 날리는 창가로 초록 정원이 보여요.', thumb: true },
    { img: 'cover/08', title: 'My Bus', cap: '눈앞에서 떠나가는 주황 버스를 만화처럼 그렸어요.', thumb: true },
    { img: 'cover/09', title: '아닌척', cap: '증거 봉투에 담긴 분홍 수갑, 장난스러운 수수께끼예요.', thumb: true },
    { img: 'cover/10', title: '원투쓰리', cap: '고운 모래 위에 남은 발자국 하나, 한 걸음 내딛는 순간이에요.', thumb: true },
    { img: 'cover/12', title: '출근길', cap: '얼음 가득한 아이스커피 한 잔으로 하루를 시작해요.', thumb: true }
  ]}
];
