# 미소녀 되기 대작전 🎀

> 두 개의 자기관리 버튼을 **누르는 비율**로 목표 배합을 맞춰 11단계 만에 미소녀로 변신하는 게임.

| 홈 | 비율 배합 플레이 | 엔딩 |
| --- | --- | --- |
| ![홈](docs/home.png) | ![플레이](docs/play.png) | ![엔딩](docs/ending.png) |

**11단계 변신 컷** — 진행할수록 실제로 조금씩 변해 갑니다.

![변신 11단계](docs/stages.webp)

## 플레이 방법

1. 홈에서 **지금, 미소녀로 변신하기!** 를 누르면 BGM과 함께 시작합니다.
2. 각 단계마다 관리 버튼 2개(식단 단계는 3개)가 나옵니다.
   - 버튼을 한 번 누르면 그 관리가 1회 쌓이고, **꾹 누르면 계속** 쌓입니다.
   - 한 단계에 **10번** 누르며 목표 비율(예: 물 60 : 거품 40)을 맞춰야 합니다.
   - 막대의 흰 동그라미를 목표 점선에 맞추면 초록색이 됩니다.
3. 10번을 채웠을 때 목표에서 **±11%p** 안이면 성공, 크게 어긋나면 코믹 실패 후 재시도입니다.
4. 6단계(헤어케어)를 끝내면 **TS 변신** 연출 → 옷 고르기.
5. 하의 단계 뒤 **코디 선택**에서 남자 옷을 고르면 **배드엔딩**입니다.
6. 끝까지 가면 변신 타임라인과 클리어 타임이 나옵니다. 최고 기록은 기기에 저장됩니다.

## 개발

```bash
npm install
npm run dev      # vite 개발 서버
npm run build    # dist 빌드 + bishoujo-daejakjeon.ait 패키징
npm run build:web  # 웹 빌드만 (GitHub Pages 배포용)
npm test         # Playwright E2E (홈·BGM·비율 플레이·실패·배드엔딩·엔딩·360×640/430×932 넘침)
```

E2E는 `dist/`를 로컬 서버로 띄워 검사하므로 실행 전에 `npm run build:web`이 필요합니다.

## 구성

- `src/main.js` — 화면 흐름(홈·플레이·실패·코디·TS·엔딩), 비율 계산과 입력 처리
- `src/steps.js` — 11단계 데이터(관리 버튼, 목표 비율, 대사, 이미지, 코디 분기)
- `src/audio.js` — CC0 BGM 루프, 음소거, 실패/엔딩 볼륨 덕킹, Web Audio 효과음
- `src/style.css` — 360×640 ~ 430×932 모바일 레이아웃
- `public/img` — 단계별 변신 컷 10장 + 포스터 + 배드엔딩 컷
- `public/audio` — CC0 BGM (출처는 [ATTRIBUTION.md](ATTRIBUTION.md))
- `bishoujo-daejakjeon.ait` — 앱인토스 업로드용 번들

## 배포

빌드 산출물(`dist/`)을 `gh-pages` 브랜치에 올리면 GitHub Pages가 그대로 서비스합니다.
→ https://ifmst.github.io/bishoujo-daejakjeon/

```bash
npm run build:web
rm -rf /tmp/ghp && mkdir -p /tmp/ghp && cp -r dist/. /tmp/ghp/
cd /tmp/ghp && touch .nojekyll && git init -b gh-pages \
  && git add -A && git commit -m "deploy" \
  && git remote add origin https://github.com/ifmst/bishoujo-daejakjeon.git \
  && git push -f origin gh-pages
```

`main` 브랜치에는 소스와 `.ait` 번들만 두고, 실제 배포는 `gh-pages` 브랜치로 합니다.
(`.github/workflows`는 이 저장소에 연결된 GitHub App 권한으로는 푸시할 수 없어 브랜치 배포를 사용합니다.)

ⓒ ifmst · 과장된 가상 변신 게임
