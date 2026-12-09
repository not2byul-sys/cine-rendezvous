# 토큰 소비처 조사 (RF06 G1/G2 준비)

- 기준 커밋: `793edbe` · 생성: `node qa/ds-sync/token-consumers.cjs > qa/ds-sync/token-consumers.md`
- 읽기 전용 조사다. 런타임 파일은 바꾸지 않았다. 숫자는 스크립트가 센 값이고, 화면 확인은 포함하지 않는다.
- 토큰 원천: `ui545/tokens/tokens.css` (자동 생성, 직접 수정 금지) · 조사 대상 12개 파일: `index.html`, `multiplayer-config.js`, `ui545/app.css`, `ui545/app.js`, `ui545/editor.js`, `ui545/inv.js`, `ui545/more.js`, `ui545/onboarding.css`, `ui545/onboarding.js`, `ui545/panels.js`, `ui545/proto.css`, `ui545/proto.js`

## 1. 토큰 정의와 사용 현황

"직접 사용"은 조사 대상 파일에서 `var(--이름)`으로 쓰는 것, "간접 사용"은 다른 토큰이 참조해서만 쓰이는 것.

| 묶음 | 정의 | 직접 사용 | 간접 사용만 | 미사용 |
|---|---:|---:|---:|---:|
| Primitives | 129 | 2 | 124 | 3 |
| Semantic | 224 | 50 | 0 | 174 |
| Responsive | 71 | 8 | 0 | 63 |
| 3D Primitives | 79 | 0 | 79 | 0 |
| 3D Semantic | 80 | 0 | 0 | 80 |
| **합계** | **583** | **60** | **203** | **320** |

## 2. 파일별 소비

| 파일 | 토큰 참조(회) | 쓰는 토큰(종) | 토큰 파일에 없는 변수 참조(회) |
|---|---:|---:|---:|
| `index.html` | 0 | 0 | 538 |
| `ui545/app.css` | 116 | 60 | 127 |
| `ui545/app.js` | 0 | 0 | 3 |
| `ui545/editor.js` | 0 | 0 | 2 |
| `ui545/panels.js` | 0 | 0 | 2 |
| `ui545/proto.css` | 2 | 1 | 160 |

## 3. 가장 많이 쓰는 토큰 (상위 30)

| 토큰 | 값 | 회 | 파일 |
|---|---|---:|---|
| `--modal-padding-x` | `calc(var(--ds-p-number-24) * 1px)` | 6 | app.css 6 |
| `--cine-size-modal-control-radius` | `calc(var(--ds-p-number-12) * 1px)` | 6 | app.css 6 |
| `--cine-size-field-padding-x` | `calc(var(--ds-p-number-12) * 1px)` | 5 | app.css 5 |
| `--cine-modal-muted` | `#c6b6b8` | 5 | app.css 5 |
| `--type-tracking-15` | `calc(var(--ds-p-number-neg-0-3) * 1px)` | 5 | app.css 5 |
| `--cine-size-field-height` | `calc(var(--ds-p-number-48) * 1px)` | 4 | app.css 4 |
| `--cine-modal-button-radius` | `calc(var(--ds-p-number-12) * 1px)` | 4 | app.css 4 |
| `--size-modal-close` | `calc(var(--ds-p-number-32) * 1px)` | 4 | app.css 2, proto.css 2 |
| `--cine-modal-ink` | `#f6f0ea` | 3 | app.css 3 |
| `--cine-cream` | `#f5ebdf` | 3 | app.css 3 |
| `--header-title-tracking` | `calc(var(--ds-p-number-neg-0-5) * 1px)` | 3 | app.css 3 |
| `--type-line-height-22` | `calc(var(--ds-p-number-22) * 1px)` | 3 | app.css 3 |
| `--type-tracking-14` | `calc(var(--ds-p-number-neg-0-28) * 1px)` | 3 | app.css 3 |
| `--size-alert-body-button-gap` | `calc(var(--ds-p-number-28) * 1px)` | 3 | app.css 3 |
| `--cine-size-list-row-gap` | `calc(var(--ds-p-number-12) * 1px)` | 3 | app.css 3 |
| `--cine-size-list-row-padding-x` | `calc(var(--ds-p-number-14) * 1px)` | 3 | app.css 3 |
| `--cine-modal-secondary` | `#39252c` | 2 | app.css 2 |
| `--cine-modal-radius` | `calc(var(--ds-p-number-24) * 1px)` | 2 | app.css 2 |
| `--modal-padding-top` | `calc(var(--ds-p-number-22) * 1px)` | 2 | app.css 2 |
| `--header-title-font` | `calc(var(--ds-p-number-20) * 1px)` | 2 | app.css 2 |
| `--header-title-line` | `calc(var(--ds-p-number-29) * 1px)` | 2 | app.css 2 |
| `--type-weight-semibold` | `600` | 2 | app.css 2 |
| `--size-modal-body` | `calc(var(--ds-p-number-15) * 1px)` | 2 | app.css 2 |
| `--cine-modal-button-height` | `calc(var(--ds-p-number-42) * 1px)` | 2 | app.css 2 |
| `--cine-size-review-star-width` | `calc(var(--ds-p-number-46) * 1px)` | 2 | app.css 2 |
| `--cine-size-list-row-padding-y` | `calc(var(--ds-p-number-12) * 1px)` | 2 | app.css 2 |
| `--size-inventory-tab-height` | `calc(var(--ds-p-number-36) * 1px)` | 2 | app.css 2 |
| `--cine-burgundy` | `#28171d` | 1 | app.css 1 |
| `--cine-modal-primary-ink` | `#211317` | 1 | app.css 1 |
| `--type-family-ui` | `'Noto Sans KR', sans-serif` | 1 | app.css 1 |

## 4. 토큰 파일에 없는 변수

- 토큰 파일 밖에서 정의해 쓰는 변수: 131종 (예: `--hud-c-*` 같은 화면 전용 변수). G1에서 토큰에 연결할지 판단할 대상.
- CSS·고정 이름으로는 정의를 찾지 못한 변수: 7종. 직접 확인한 결과: `--vc-vv-*` 4종은 `ui545/app.js`가 실행 중에 넣고 fallback(0px)도 있음, `--punch-x/y`는 fallback 있음, `--half`는 `.vc-seatgrid` 규칙에서만 쓰는데 이 클래스를 쓰는 곳을 `index.html`·`ui545/*.js`에서 찾지 못함(안 쓰는 규칙으로 보임, G5 정리 후보).

| 변수 | 회 | 파일 |
|---|---:|---|
| `--vc-vv-bottom` | 5 | app.css |
| `--vc-vv-top` | 3 | app.css |
| `--half` | 2 | proto.css |
| `--vc-vv-right` | 1 | app.css |
| `--vc-vv-left` | 1 | app.css |
| `--punch-x` | 1 | proto.css |
| `--punch-y` | 1 | proto.css |

토큰 파일 밖 변수의 머리말별 분포(상위 15):

| 머리말 | 종 | 참조(회) |
|---|---:|---:|
| `--line-*` | 1 | 40 |
| `--ink-*` | 1 | 38 |
| `--hud-c-*` | 9 | 36 |
| `--acc-*` | 1 | 32 |
| `--modal-muted-*` | 1 | 32 |
| `--cine-live-*` | 20 | 32 |
| `--sub-*` | 1 | 31 |
| `--modal-ink-*` | 1 | 29 |
| `--fg-*` | 1 | 27 |
| `--sc-fg-*` | 1 | 25 |
| `--pn-*` | 1 | 23 |
| `--vc-hud-*` | 7 | 23 |
| `--acc-fg-*` | 1 | 22 |
| `--accent-*` | 1 | 22 |
| `--jt-ink-*` | 1 | 19 |

## 5. 하드코딩 색 (#hex) — 동일값 연결 후보

토큰 값과 **글자 그대로 같은** 색만 "일치"로 셌다(`rgb()/rgba()` 표기와 비슷한 색은 제외). 일치 항목은 화면이 바뀌지 않는 G1 동일값 연결 후보이고, 불일치 항목은 신규값이라 A-01 승인 대상이다.

| 파일 | #hex 전체(회) | 토큰과 일치(회) | 일치 색(종) | 불일치 색(종) |
|---|---:|---:|---:|---:|
| `index.html` | 569 | 122 | 8 | 148 |
| `ui545/app.css` | 170 | 143 | 11 | 16 |
| `ui545/onboarding.css` | 15 | 12 | 4 | 2 |
| `ui545/proto.css` | 296 | 206 | 13 | 63 |

### ui545/app.css — 일치 색 상위 15

| 색 | 회 | 같은 값의 토큰 |
|---|---:|---|
| `#f5ebdf` | 49 | `--ds-p-color-f5ebdf`, `--cine-cream` |
| `#f6f0ea` | 22 | `--ds-p-color-f6f0ea`, `--cine-modal-ink` |
| `#542932` | 20 | `--ds-p-color-542932`, `--cine-wine` |
| `#c6b6b8` | 18 | `--ds-p-color-c6b6b8`, `--cine-modal-muted` |
| `#28171d` | 12 | `--ds-p-color-28171d`, `--cine-burgundy` |
| `#211317` | 7 | `--ds-p-color-211317`, `--cine-modal-primary-ink` |
| `#39252c` | 5 | `--ds-p-color-39252c`, `--cine-modal-secondary` |
| `#ffffff` | 4 | `--ds-p-color-ffffff`, `--cine-nameplate-ink`, `--cine-bubble-bg` 외 3 |
| `#493238` | 3 | `--ds-p-color-493238`, `--color-inventory-label` |
| `#2a141c` | 2 | `--ds-p-color-2a141c`, `--cine-nameplate-self-ink` |
| `#f5ebdf4d` | 1 | `--cine-editor-line-field` |

불일치 색 상위 10: `#130b0b42` 4, `#0005` 3, `#f0d5d6` 3, `#fce8c7` 2, `#b8a5a9` 2, `#f6e5cb` 2, `#2e1a20` 2, `#33261f` 1, `#8e7c6a22` 1, `#f5ebdf50` 1

### ui545/proto.css — 일치 색 상위 15

| 색 | 회 | 같은 값의 토큰 |
|---|---:|---|
| `#f5ebdf` | 86 | `--ds-p-color-f5ebdf`, `--cine-cream` |
| `#c6b6b8` | 26 | `--ds-p-color-c6b6b8`, `--cine-modal-muted` |
| `#39252c` | 22 | `--ds-p-color-39252c`, `--cine-modal-secondary` |
| `#542932` | 21 | `--ds-p-color-542932`, `--cine-wine` |
| `#28171d` | 18 | `--ds-p-color-28171d`, `--cine-burgundy` |
| `#493238` | 12 | `--ds-p-color-493238`, `--color-inventory-label` |
| `#f6f0ea` | 6 | `--ds-p-color-f6f0ea`, `--cine-modal-ink` |
| `#725d52` | 5 | `--ds-p-color-725d52`, `--cine-cream-muted` |
| `#fff5e6` | 3 | `--ds-p-color-fff5e6`, `--cine-cream-primary-ink` |
| `#211317` | 3 | `--ds-p-color-211317`, `--cine-modal-primary-ink` |
| `#f5ebdf4d` | 2 | `--cine-editor-line-field` |
| `#edd1cd` | 1 | `--ds-p-color-edd1cd`, `--cine-nameplate-self` |
| `#f5ebdf33` | 1 | `--ds-p-color-f5ebdf33`, `--cine-hud-line` |

불일치 색 상위 10: `#f5ebdf80` 9, `#5d211c` 4, `#23150f38` 3, `#33261f` 3, `#b8a5a9` 3, `#f5ebdf50` 3, `#130b0b42` 2, `#c6a26a` 2, `#f0aaa5` 2, `#28171dcc` 2

## 6. 미사용 토큰

- Primitives: 3종 — `--ds-p-number-38`, `--ds-p-number-188`, `--ds-p-number-102`
- Semantic: 174종 — `--cine-wine`, `--cine-cream-secondary`, `--cine-cream-primary-ink`, `--cine-hud-surface`, `--cine-hud-line`, `--cine-hud-hover`, `--cine-detail-backdrop`, `--cine-npc-bg` …
- Responsive: 63종 — `--order-card-padding`, `--order-card-gap`, `--order-image-height`, `--order-description-font`, `--order-card-width`, `--order-image-background`, `--collection-tabs-width`, `--review-form-padding` …
- 3D Semantic: 80종 — `--cine-3d-clothing-10`, `--cine-3d-clothing-11`, `--cine-3d-clothing-12`, `--cine-3d-clothing-01`, `--cine-3d-clothing-02`, `--cine-3d-clothing-03`, `--cine-3d-clothing-04`, `--cine-3d-clothing-05` …

미사용은 "지금 화면이 쓰지 않는다"는 뜻이다. 삭제 대상이라는 뜻이 아니며(토큰 파일은 Figma에서 자동 생성), G2 이후 적용 예정분일 수 있다.
