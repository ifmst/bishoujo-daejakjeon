// 단계 데이터 — '비율 배합' 방식.
// 각 단계는 2~3개의 관리 버튼(pads)과 목표 비율(target %)을 가진다.
// TURNS 번 누르는 동안 비율을 목표에 맞추면 변신 성공, 크게 어긋나면 코믹 실패.
const I = (n) => `./img/${n}.webp`;

export const TURNS = 10;   // 한 단계에서 누르는 총 횟수
export const TOL = 11;     // 목표 비율 허용 오차(%p)

export const ORD = ['첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한'];

export const STEPS = [
  {
    key: 'wash', title: '씻기', say: '일단… 씻는 것부터 시작하자!',
    art: I('t1'), zoom: 1.06,
    pads: [
      { label: '미지근한 물', short: '물', icon: '💧', fail: '물만 잔뜩 틀어서 욕실이 물바다가 됐어요!' },
      { label: '거품 세정', short: '거품', icon: '🫧', fail: '거품만 산더미로 내서 거품인간이 됐어요!' },
    ],
    target: [60, 40],
    done: '물온도 딱 좋아. 개운해!',
  },
  {
    key: 'face', title: '세수 · 여드름 케어', say: '거울 속 피부… 내가 구해줄게!',
    art: I('t2'),
    pads: [
      { label: '약산성 폼', short: '폼', icon: '🧼', fail: '세안만 열 번 해서 얼굴이 뻣뻣해졌어요!' },
      { label: '진정 패치', short: '패치', icon: '🩹', fail: '패치만 얼굴에 붙여서 미라가 됐어요!' },
    ],
    target: [50, 50],
    done: '피부가 조용해졌어. 촉촉!',
  },
  {
    key: 'dry', title: '머리 말리기', say: '젖은 머리, 어떻게 말리지?',
    art: I('t3'),
    pads: [
      { label: '수건 톡톡', short: '수건', icon: '🧺', fail: '수건으로 박박 밀어서 머리가 수세미가 됐어요!' },
      { label: '찬바람 드라이', short: '찬바람', icon: '💨', fail: '찬바람만 오래 쐈더니 얼굴이 얼었어요!' },
    ],
    target: [40, 60],
    done: '보송보송, 까치집 완성 전!',
  },
  {
    key: 'diet', title: '식단 관리', say: '오늘부터 식단 관리 시작!',
    art: I('t4'),
    pads: [
      { label: '단백질', short: '단백질', icon: '🍗', fail: '닭가슴살만 먹어서 하루 종일 지쳤어요!' },
      { label: '채소', short: '채소', icon: '🥬', fail: '풀만 뜯어서 토끼가 됐어요!' },
      { label: '탄수화물', short: '탄수', icon: '🍚', fail: '밥만 두 공기 먹고 바로 누웠어요!' },
    ],
    target: [40, 40, 20],
    done: '접시가 알록달록, 완벽한 한 끼!',
  },
  {
    key: 'workout', title: '운동하기', say: '땀 흘린 만큼 라인이 달라져!',
    art: I('t5'),
    pads: [
      { label: '스트레칭', short: '스트레칭', icon: '🧘', fail: '스트레칭만 하루 종일 해서 몸이 푹 늘어졌어요!' },
      { label: '유산소', short: '유산소', icon: '🏃', fail: '달리기만 세 시간, 다리가 후들후들!' },
    ],
    target: [60, 40],
    done: '몸이 가벼워! 라인이 살아난다.',
  },
  {
    key: 'hair', title: '헤어케어', say: '찰랑이는 머릿결을 위해!',
    art: I('t6'), after: 'ts',
    pads: [
      { label: '트리트먼트', short: '트리트먼트', icon: '🧴', fail: '트리트먼트를 한 통 다 부어서 머리가 축축!' },
      { label: '헤어 에센스', short: '에센스', icon: '✨', fail: '에센스만 발라서 머리가 번들번들!' },
    ],
    target: [50, 50],
    done: '머릿결이 거울처럼 반짝!',
  },
  {
    key: 'top', title: '상의 고르기', say: '이제 옷을 고르자! 상의부터!',
    art: I('t7'),
    pads: [
      { label: '청순한 무드', short: '청순', icon: '🎀', fail: '청순함만 쌓아서 너무 얌전해 보여요!' },
      { label: '러블리한 무드', short: '러블리', icon: '🍬', fail: '러블리만 가득해서 사탕 인간이 됐어요!' },
    ],
    target: [60, 40],
    done: '아이보리 니트, 완벽한 조화!',
  },
  {
    key: 'bottom', title: '하의 고르기', say: '어울리는 하의를 골라보자!',
    art: I('t8'), pick: 'outfit',
    pads: [
      { label: '플리츠 스커트', short: '스커트', icon: '👗', fail: '스커트만 고집해서 상의가 놀고 있어요!' },
      { label: '롱부츠', short: '부츠', icon: '👢', fail: '부츠만 신겨도 다리는 안 바뀌어요!' },
    ],
    target: [70, 30],
    done: '코디가 딱 맞아떨어졌어!',
  },
  {
    key: 'voice', title: '목소리 다듬기', say: '아, 아— 마이크 테스트!',
    art: I('t8'), zoom: 1.7,
    pads: [
      { label: '가벼운 숨', short: '숨', icon: '🌬️', fail: '숨만 들이쉬어서 말을 못 했어요!' },
      { label: '맑은 울림', short: '울림', icon: '🎵', fail: '울림만 넣어서 노래방 에코가 됐어요!' },
    ],
    target: [50, 50],
    done: '목소리가 반짝, 들리나요?',
  },
  {
    key: 'motion', title: '미소녀 모션 연습', say: '몸짓 하나에도 분위기가 담겨!',
    art: I('t10'),
    pads: [
      { label: '윙크', short: '윙크', icon: '😉', fail: '윙크만 연습해서 눈이 경련나요!' },
      { label: '손끝 브이', short: '브이', icon: '✌️', fail: '브이만 흔들어서 손목이 아파요!' },
    ],
    target: [50, 50],
    done: '짜잔! 완벽한 모션.',
  },
  {
    key: 'style', title: '헤어스타일 정하기', say: '마지막! 운명의 헤어스타일은?',
    art: I('t11'), zoom: 1.12,
    pads: [
      { label: '트윈테일', short: '트윈테일', icon: '🎀', fail: '트윈테일만 세 번 풀었다 묶어서 머리가 뻣뻣!' },
      { label: '앞머리 컷', short: '앞머리', icon: '✂️', fail: '앞머리를 너무 잘라서 눈이 안 보여요!' },
    ],
    target: [60, 40],
    done: '두 갈래 리본, 완성이다!',
  },
];

export const OUTFITS = [
  { id: 'skirt', label: '플리츠 스커트 + 롱부츠', icon: '👗', ok: true },
  { id: 'suit', label: '남자 정장 바지', icon: '👔', bad: true },
  { id: 'cargo', label: '남자 카고 바지', icon: '🩳', bad: true, note: '주머니만 열두 개' },
];

export const ART = {
  poster: I('poster'), arrow: I('arrow'),
  before: I('hero_m'), after: I('t6'), final: I('t11'), pick: I('t8'),
  badEnd: I('bad'),
};

export const GROW = [I('t1'), I('t2'), I('t3'), I('t4'), I('t5'), I('t6'), I('t7'), I('t8'), I('t10'), I('t11')];

export const PRELOAD = [I('poster'), I('t1'), I('t2'), I('t3'), I('t4')];
