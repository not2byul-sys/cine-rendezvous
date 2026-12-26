# 영화 퀴즈 썸네일 (`qa95_assets/quiz_thumbs/`)

`box/game_parts_1.js`의 `const QUIZ = [...]`(16문항, index 0~15)에 1:1 대응하는 대표 장면 스틸컷입니다.

## 파일 규칙
- `quiz_<QUIZ index 2자리>_<movie_slug>_01.webp` → primary
- `quiz_<QUIZ index 2자리>_<movie_slug>_02.webp` → alt
- 모두 16:9 가로 스틸컷 **1280×720 WebP q80** (2026-12-27 경량화: 원본 TMDB backdrop 1600px 이하 JPEG 32장 9,134,172 B → 2,466,450 B, −73.0%. 표시 최대 폭 640 CSS px × 2배 레티나 = 1280px 기준)
- 원본 `.jpg`(1600×900 등)는 삭제하고 `.webp`만 남김 — `box/npc_talk.js`·`box/corridor.js`·`QUIZ_THUMBS_MAP.js`·`manifest.json`의 파일명·해상도·용량 모두 갱신

## 함께 들어 있는 파일
- `manifest.json` — 16문항 전체 메타(문제·보기·정답·영화·연도·감독·출처 URL·해상도·비율·선정 이유·WebP 용량)
- `QUIZ_THUMBS_MAP.js` — 개발용 맵 (index → primary/alt/width/height/aspect/altText/url). 브라우저에서는 `window.QUIZ_THUMBS_MAP`, Node에서는 `module.exports`

## 적용 방법 (기존 코드는 건드리지 않았습니다)
퀴즈 모달을 열 때 `round.q`가 `QUIZ[index]`이므로:
```js
const qi = QUIZ.indexOf(round.q);
const t  = window.QUIZ_THUMBS_MAP[qi];
// 기존 CinePovQuiz.open({ ..., src: '../media/alfredo.webp', alt: '알프레도' }) 의 src/alt 를 교체
CinePovQuiz.open({ key: 'quiz', title: '알프레도', src: '../qa95_assets/quiz_thumbs/' + t.primary, alt: t.altText, lines: [q[0]], choices: ... });
```

> ⚠️ 저작권: 영화 스틸컷은 테스트·검수용 참고 자산입니다. 운영 공개 전 저작권 검토·교체가 필요합니다. (PR #62 포스터와 같은 주의)
