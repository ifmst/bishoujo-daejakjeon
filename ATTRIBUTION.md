# 출처 및 라이선스

## BGM — `public/audio/bgm_kawaii_8bit.mp3`

| 항목 | 내용 |
| --- | --- |
| 곡명 | kawaii 8bit |
| 작곡 | haruta |
| 원본 | https://opengameart.org/content/kawaii-8bit |
| 원본 파일 | https://opengameart.org/sites/default/files/kawaii_8bit_0.mp3 |
| 라이선스 | **CC0 1.0 Universal (Public Domain Dedication)** — https://creativecommons.org/publicdomain/zero/1.0/ |
| 이용 범위 | 상업적 이용 포함 자유 이용, 저작자 표시 의무 없음(권장: haruta 표기) |
| 가공 | 끝의 무음 구간을 잘라 66.5초로 트림, -20 LUFS로 음량 정규화, 모노 96 kbps MP3로 변환 |

플레이 중에는 루프로 재생되고, 홈 상단 · 플레이 상단의 🔊 버튼으로 끄고 켤 수 있습니다.
실패 · 배드엔딩에서는 볼륨을 낮추고 짧은 하강 효과음을, 엔딩에서는 BGM을 서서히 줄이며 팡파르를 재생합니다(Web Audio API로 실시간 생성, 별도 음원 없음).

## 이미지 — `public/img/`

- 포스터, 11단계 변신 컷(t1~t11), 배드엔딩 컷, 이전 모습(hero_m): OpenAI 이미지 생성으로 제작 후 WebP로 최적화.
- 스타일 기준: 깔끔한 웹툰/애니풍 2D, 파스텔 톤, 얇은 선.

## 코드

- Vite + 바닐라 JavaScript, 앱인토스(`@apps-in-toss/web-framework`) 웹 번들 설정.
- 폰트는 기기 기본 글꼴(-apple-system, Apple SD Gothic Neo, Pretendard, Noto Sans KR)만 사용합니다.
