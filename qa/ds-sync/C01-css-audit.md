# C01 · CSS 구조·캐스케이드 감사 및 기준선

- 기준 SHA: 통합 `e89a9bf` (프리뷰 https://3438e32e.cine-rendezvous.pages.dev)
- 브랜치: `refactor/ds-css-sync-20261205` — 이 커밋은 `qa/` 아래 도구와 기준선만 추가하며 화면 코드는 바꾸지 않음
- 감사 도구: `qa/ds-sync/audit.cjs` (postcss로 파싱, 읽기 전용) · 원자료 `qa/ds-sync/baseline/e89a9bf/css-audit.json`
- 기준선: `qa/ds-sync/baseline/e89a9bf/` — PC 1280×720 · 모바일 390×844, 화면 57개 × 2, 캡처(webp)와 computed style(JSON)
- 측정 환경: 헤드리스 크롬, 외부 글꼴 미로딩(글자 폭이 실제와 다를 수 있음), 3D 그리기 중지

## 1. 스타일이 들어오는 순서

문서 순서대로 뒤에 오는 것이 같은 우선순위에서 이깁니다.

| 순서 | 종류 | 위치 | 크기 | 규칙 | 선언 | !important | 비율 | ID 우선순위 올리기 |
|---|---|---|---|---|---|---|---|---|
| 1 | inline | `index.html <style> #1 @L7` | 129,009 | 722 | 3018 | 360 | 11.9% | 0 |
| 10 | inline | `index.html <style#qa40-style> #10 @L5097` | 4,611 | 41 | 175 | 38 | 21.7% | 0 |
| 13 | inline | `index.html <style#qa136-shadcn> #13 @L5592` | 5,183 | 31 | 120 | 74 | 61.7% | 0 |
| 27 | inline | `index.html <style#qa276-css> #27 @L6620` | 5,887 | 30 | 149 | 94 | 63.1% | 21 |
| 31 | inline | `index.html <style#qa338-css> #31 @L6896` | 9,691 | 77 | 328 | 7 | 2.1% | 0 |
| 34 | inline | `index.html <style#qa305-css> #34 @L7292` | 4,587 | 27 | 110 | 15 | 13.6% | 13 |
| 39 | inline | `index.html <style#qa371-css> #39 @L7491` | 7,247 | 44 | 185 | 141 | 76.2% | 1 |
| 41 | inline | `index.html <style#qa373-css> #41 @L7562` | 7,571 | 37 | 199 | 147 | 73.9% | 0 |
| 42 | inline | `index.html <style#qa384-css> #42 @L7600` | 11,017 | 52 | 195 | 133 | 68.2% | 66 |
| 46 | file | `ui545/tokens/tokens.css` | 32,374 | 6 | 654 | 0 | 0% | 0 |
| 47 | file | `ui545/proto.css` | 102,013 | 955 | 3367 | 30 | 0.9% | 0 |
| 48 | file | `ui545/app.css` | 97,573 | 508 | 2155 | 1289 | 59.8% | 256 |
| 49 | file | `ui545/onboarding.css` | 2,047 | 23 | 76 | 1 | 1.3% | 0 |
| 51 | inline | `index.html <style#cine-npc-dialogue-style> #47 @L7828` | 4,148 | 16 | 65 | 45 | 69.2% | 22 |
| … | inline | 4KB 미만 `<style>` 블록 37개 합계 | 52,210 | 419 | 1769 | 348 | | 5 |

- `index.html` 안 `<style>` 블록 47개, 합계 241,199바이트. 첫 블록(L7) 하나가 129KB.
- 외부 파일은 `ui545/tokens/tokens.css` → `ui545/proto.css` → `ui545/app.css` → (스크립트 뒤) `ui545/onboarding.css` 순서. 그 사이사이와 뒤에 `index.html`의 `<style>` 블록들이 끼어 있어 **파일 순서만으로 최종 값을 알 수 없음**.
- 이와 별도로 JS가 실행 중에 `<style>`을 만들어 넣는 곳이 19군데(전부 `index.html` 인라인 스크립트). 위 표에는 문서에 글자로 적힌 `<style>`만 잡힘.

## 2. 전체 수치

| 항목 | 값 |
|---|---|
| CSS 총량 | 475,168 바이트 |
| 규칙 | 2,988 |
| 선언 | 12,565 |
| `!important` | 2,722 (21.7%) |
| ID로 우선순위를 올린 선택자(`[id]` 반복, `#a#b`) | 384 |
| 같은 시트 안에서 두 번 이상 나오는 선택자 | 348 |
| 같은 선택자·같은 속성을 다시 선언 | 720 |
| 색상 직접 입력(hex) | 1,144회 |

- `ui545/app.css`의 `!important`는 **1289회**(선언의 59.8%)로, ChatGPT가 조사 시점에 적은 1,289회와 같음.
- `ui545/proto.css`는 `!important` 30회(0.9%)로 깨끗한 편이고, `app.css`와 `index.html`의 qa3xx 블록들이 그 위를 `!important`와 ID 반복으로 덮는 구조.

### `ui545/app.css`에서 가장 많이 반복되는 선택자

- 5× #ui545 .vc-hud
- 5× html.ui545
- 5× #ui545 .vc-hud .vc-dock button>svg
- 4× html.ui545 body #toast[id]
- 4× html.ui545 body #qa338cam[id] .cb button
- 4× html.ui545 body #pn#pn#pn#pn:not(.leg) .phd .x
- 4× #ui545 .vc-hud .vc-dock
- 4× #ui545 .vc-hud .vc-dock button

### `ui545/app.css`에서 같은 선택자·같은 속성 재선언 상위

- 4× #ui545 .vc-hud .vc-dock button { border-radius }
- 3× #ui545 .vc-dock svg.src { stroke-width }
- 3× html.ui545 body #ctxbar[id][id][id] button { height }
- 3× html.ui545 body #ctxbar[id][id][id] button { min-height }
- 3× html.ui545 body #ctxbar[id][id][id] button { padding }
- 3× html.ui545 body #ctxbar[id][id][id] button { border-radius }
- 3× html.ui545 body #ctxbar[id][id][id] button { font }
- 3× html.ui545 body #qa338cam[id] .cb button { min-height }

## 3. 정의 없이 참조되는 CSS 변수

8개: `--chip`, `--half`, `--punch-x`, `--punch-y`, `--vc-vv-bottom`, `--vc-vv-left`, `--vc-vv-right`, `--vc-vv-top`

- `--vc-vv-*`, `--punch-*`, `--chip`, `--half`는 JS가 인라인 `style` 문자열이나 다른 방식으로 넣는 값으로 보이며, 정적 분석으로는 정의를 찾지 못함. 실행 중 값은 기준선 computed style로 확인 필요.

## 4. JS가 스타일에 직접 관여하는 곳 (CSS만 고쳐서는 안 바뀌는 부분)

| 파일 | style 속성 | `.style.x=` | `cssText` | `setProperty` | `<style>` 생성 | `classList` | `.hidden=` | `dataset.x=` |
|---|---|---|---|---|---|---|---|---|
| `index.html (inline script 포함)` | 88 | 109 | 15 | 17 | 19 | 109 | 103 | 55 |
| `qa11-winter.js` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| `ui545/proto.js` | 0 | 0 | 0 | 0 | 0 | 0 | 16 | 15 |
| `ui545/app.js` | 0 | 8 | 0 | 0 | 0 | 1 | 4 | 12 |
| `ui545/inv.js` | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 9 |
| `ui545/panels.js` | 0 | 8 | 2 | 0 | 0 | 2 | 0 | 5 |
| `ui545/more.js` | 0 | 5 | 0 | 0 | 0 | 8 | 8 | 6 |
| `ui545/onboarding.js` | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |

- JS가 선택자로 붙잡는 이름 166개(클래스 102, ID 64). 이 이름들은 CSS 정리 때 바꾸면 동작이 깨지는 **계약**. 상위: `#pn×39`, `#qa270×12`, `.vc-dock×9`, `#actorMenu×8`, `.pbox×8`, `#act×6`, `.pin×5`, `#ui545×5`, `#txpg×5`, `.qa134×5`, `.vc-modal-footer×4`, `.primary×4`, `#qa157vol×4`, `#ctxbar×4`, `.qz×4`, `#qa338v×4`, `#qa68photo×4`, `.flip×4`, `.zb×4`, `.qa338t×4`, `.phd×3`, `.g×3`, `#qa68-desc×3`, `.tcw×3`
- 숨김은 `hidden` 속성, 상태는 `data-*` 속성으로 넘기는 곳이 많아, 이 속성 선택자(`[hidden]`, `[data-…]`)도 유지 대상.

## 5. 구조 개선(C03~C05) 때 지켜야 할 점

1. `index.html` 첫 `<style>`(129KB) → `tokens.css` → `proto.css` → `app.css` → 뒤따르는 qa3xx `<style>` 블록 → 실행 중 주입 `<style>` 순서가 최종 값을 정함. 파일을 나누거나 옮길 때 이 순서를 그대로 재현해야 함.
2. `app.css`의 `!important` 1,289회 중 상당수는 `index.html` 쪽 `!important`를 이기기 위한 것. 한쪽만 지우면 값이 뒤집힘. 짝을 찾아 함께 다뤄야 하므로 일괄 삭제 불가.
3. ID 반복으로 우선순위를 올린 선택자 384개(`app.css` 256개)는 같은 이유로 존재. 레이어(`@layer`)로 옮기면 `!important`의 승패가 뒤집히므로 도입 전 화면별 비교 필수.
4. 같은 선택자·같은 속성 재선언 720건 중 "마지막 선언과 값이 같은 것"만 C05에서 안전하게 지울 수 있음. 값이 다른 재선언은 뒤의 것이 실제 디자인.
5. 모든 구조 변경은 `qa/ds-sync/compare.cjs`로 기준선과 비교해 차이 0건이어야 통과.

## 6. 기준선 구성

- `qa/ds-sync/baseline/e89a9bf/pc/*.webp`, `mobile/*.webp`: 화면 57개 캡처(로비 HUD, HUD 버튼으로 여는 창 10개, 게임 창 전체, 상영관 HUD).
- `*.styles.json`: 화면마다 열린 창(없으면 HUD·알림 층) 안의 보이는 요소 최대 500개에 대해 위치·크기와 computed style 60여 개 속성, `::before`/`::after`.
- `scan-report.md`: 가려진 버튼·넘침·겹침 점검 결과. 현재 문제 표시 화면 PC 3개·모바일 5개(매점 3번째 줄 가림, 콘테스트 창 등 기존에 알려진 것).
- `volatile.json`: 같은 커밋을 두 번 찍어도 내용이 달라지는 화면(퀴즈·월드컵). 비교 판정에서 제외하고 따로 표시.
- `unit-tests.txt`: 자동 테스트 317개 중 294 통과 / 23 실패와 실패 목록(기존 실패).
- 재현성: 같은 커밋 2회 수집 비교 결과 114개 중 111개 완전 동일, 3개는 위 volatile 화면.

## 7. 이번 기준선에 아직 없는 것 (추가 수집 예정)

- 전화 POV 활성/비활성(660×880), 3D 소품 회전·획득 화면, NPC/아이템 카드 앞뒤, 저장 사진 원본, 초대장 PC/모바일, 캐릭터 편집기 상태별: 화면 스캔 기본 목록에 없어 별도 시나리오가 필요. 3D가 들어가는 화면은 헤드리스에서 실제 GPU와 다르게 보일 수 있음.
- 첫 방문 온보딩, 첫 선물 알림, 캐릭터 버튼 안내 말풍선, 토스트, 상황 액션 버튼: 스캔이 "이미 방문한 사용자" 상태로 시작해 빠져 있음.
- 실기기·실제 GPU 화면.

## 8. 실제 자산 위치 (저장소 경로)

| 경로 | 파일 수 |
|---|---|
| `editor/assets/` | 24 |
| `qa95_assets/snack/notion/` | 19 |
| `qa95_assets/` | 17 |
| `qa95_assets/snack/` | 15 |
| `qa14_assets/` | 10 |
| `qa95_assets/snack/source/` | 9 |
| `media/` | 4 |
| `ticket_figma_assets/` | 3 |
| `chat_assets/` | 1 |

- 간식·패키지 그림: `qa95_assets/snack/`(게임에서 쓰는 webp), `qa95_assets/snack/source/`(원본 png), `qa95_assets/snack/notion/`.
- 포스터: `media/alice-dinner-poster.webp` — 사용자가 올리려던 1024×1536 원본은 아직 미확보.
- 티켓: `ticket_figma_assets/`. 캐릭터 편집기 자산: `editor/`.
- 생성 캐릭터 카드 앞뒤, 폴라로이드, 3D 소품은 실행 중에 캔버스로 그려지는 것이 많아 파일 원본이 없을 수 있음. 다음 단계에서 화면에서 직접 내보내 확인하고, 파일이 없는 것은 "미확보"로 적음.
