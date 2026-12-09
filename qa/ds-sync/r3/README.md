# r3 토큰 대조 · 매핑 (노션 12.5 / RF01-B)

- 원본: Figma `jzgUUNCrSDmACH3dWpoxgT` 로컬 변수 8컬렉션 1,247개. 내보내기 파일은 ChatGPT가 `design-handoff-20261203` 브랜치 `docs/design-handoff-20261203/r3/tokens/*.json`에 올림(기준 커밋 `b1d5711`).
- **대조 결과: r3 토큰 파일 8개 = 실제 Figma, 1,247개 전부 일치**(지문 55묶음 불일치 0, 색 8비트 · 수치 소수 3자리 양자화 기준, 2026-12-09 19:33). 재현: `python3 verify-fingerprint.py <r3/tokens> figma-fingerprint-20261209.json`
- 이 폴더는 조사 자료다. Figma · 런타임 코드 · `tokens.css`는 바꾸지 않았다.

## 1. r2(12/03, 583개) ↔ r3(1,247개)

| 상태 | 개수 | 뜻 |
|---|---:|---|
| 유지 · 동일 | 30 | 같은 ID, 이름 · 값 · 별칭 모두 같음 |
| 유지 · 별칭 경로만 변경 | 167 | 같은 ID, 최종 값은 같고 참조하는 토큰만 바뀜(화면 영향 없음) |
| 유지 · 값 변경 | 50 | 같은 ID인데 최종 값이 다름 → 2절 |
| 신규 | 1000 | r2에 없는 ID |
| Figma에서 없어짐 | 336 | r2에는 있었으나 지금 Figma에 같은 ID가 없음 → 3절 |

- 같은 ID 247개 중 이름이 바뀐 것 9개(`modal/width-440-358` → `modal/width-s` 등, `Legacy/` 접두 3개 포함).
- 없어진 336개는 **ID가 없어진 것**이다. Figma 경로 이름으로는 r3에 같은 것이 없지만(0건), 그중 **143개는 새 ID의 변수가 같은 webSyntax(CSS 이름)를 갖고 있어 이름을 이어받는다**(값 같음 135 · 다름 8). 실제로 이어받는 변수가 없는 옛 이름은 193개. 3D Primitives 79 · 3D Semantic 80 · Primitives 103 · Semantic 74.
- 전체 표: `mapping.csv`(1,583행 = r3 1,247 + 없어진 336). "현재 코드 사용"은 통합 브랜치 `73fd409`의 런타임 파일 기준.

## 2. 같은 ID인데 값이 바뀐 50개

실제 변경 18개(색 2 · 치수 16)와 소수점 정리 32개(1px 미만, 예: 343.2 → 343).

| 종류 | 이름 | r2 값(PC/Mobile) | r3 값 | 현재 CSS 이름 | 현재 코드 사용 |
|---|---|---|---|---|---|
| 색 | `color/211317` | #211317 | #1d0d12 | `--ds-p-color-211317` | 간접 |
| 색 | `color/28171d` | #28171d | #281219 | `--ds-p-color-28171d` | 간접 |
| 치수 | `artwork/snack-width` | 432/343.2 | 432/281 | `--artwork-snack-width` | 미사용 |
| 치수 | `editor/chip-gap` | 6/4 | 4/4 | `--editor-chip-gap` | 미사용 |
| 치수 | `editor/color-chip-height` | 56/44 | 44/44 | `--editor-color-chip-height` | 미사용 |
| 치수 | `editor/color-chip-width` | 56/48 | 44/44 | `--editor-color-chip-width` | 미사용 |
| 치수 | `editor/controls-gap` | 14/8 | 12/8 | `--editor-controls-gap` | 미사용 |
| 치수 | `modal/content-gap-16-12` → `modal/content-gap-8-12` | 16/12 | 8/8 | `--modal-content-gap-16-12` | 미사용 |
| 치수 | `modal/padding-top` | 22/18 | 24/20 | `--modal-padding-top` | 직접 2 |
| 치수 | `order/card-gap` | 6/5 | 6/6 | `--order-card-gap` | 미사용 |
| 치수 | `size/bubble-canvas-radius` | 18 | 16 | `--cine-bubble-canvas-radius` | 미사용 |
| 치수 | `size/collection-tab-padding-x` | 3 | 4 | `--size-collection-tab-padding-x` | 직접 1 |
| 치수 | `size/hud-icon` | 20 | 18 | `--cine-hud-icon` | 미사용 |
| 치수 | `size/inventory-height` | 640 | 754 | `--size-inventory-height` | 미사용 |
| 치수 | `size/list-row-padding-y` | 12 | 14 | `--cine-size-list-row-padding-y` | 직접 2 |
| 치수 | `size/modal-button-gap` | 8 | 12 | `--cine-modal-button-gap` | 직접 1 |
| 치수 | `size/modal-button-height` | 48 | 42 | `--cine-modal-button-height` | 직접 2 |
| 치수 | `size/nameplate-padding-left` | 9 | 8 | `--cine-nameplate-padding-left` | 미사용 |

소수점 정리 32개(코드 사용: 미사용 32): `order/card-width` 163.333/158→163/158, `artwork/snack-height` 432/343.2→432/343, `artwork/collection-width` 400/335.4→400/335, `artwork/collection-height` 400/335.4→400/335, `artwork/3d-width` 400/334.25→400/334, `artwork/3d-height` 400/334.25→400/334, `artwork/card-width` 338.12/343.2→338/343, `artwork/card-height` 475.2/482.34→475/482, `artwork/photo-width` 388.98/343.2→389/343, `artwork/photo-height` 475.2/419.28→475/419, `artwork/reward-width` 432/343.2→432/343, `inventory/tile-width` 188.667/102.667→189/103, `inventory/card-image-height` 264.216/143.351→264/143, `inventory/photo-image-height` 229.673/124.61→230/125, `size/hud-icon-stroke` 1.5→1.33, `size/nameplate-padding-right` 8.667→8, `size/nameplate-self-gap` 6.667→6, `size/overlay-art-snack-mobile-width` 343.2→343, `size/overlay-art-snack-mobile-height` 343.2→343, `size/overlay-art-collection-mobile-width` 335.4→335, `size/overlay-art-collection-mobile-height` 335.4→335, `size/overlay-art-3d-mobile-width` 334.25→334, `size/overlay-art-3d-mobile-height` 334.25→334, `size/overlay-art-card-pc-width` 338.12→338, `size/overlay-art-card-pc-height` 475.2→475, `size/overlay-art-card-mobile-width` 343.2→343, `size/overlay-art-card-mobile-height` 482.34→482, `size/overlay-art-photo-pc-width` 388.98→389, `size/overlay-art-photo-pc-height` 475.2→475, `size/overlay-art-photo-mobile-width` 343.2→343, `size/overlay-art-photo-mobile-height` 419.28→419, `size/overlay-art-reward-mobile-width` 343.2→343

**코드에 실제로 닿는 것은 50개 중 7개**(직접 5 · 간접 2). 나머지 43개는 현재 코드가 쓰지 않는다.

## 3. Figma에서 없어진 336개와 현재 코드

- 3D 159개: 현재 런타임 코드가 쓰지 않음(직접 · 간접 0).
- Primitives 103개: 직접 2 · 간접 28 · 미사용 73.
- Semantic 74개: 직접 14 · 미사용 60.
- **코드가 쓰는 44개(직접 16)는 Figma 원본이 없는 상태**다. 소비처가 r3 토큰으로 옮겨 갈 때까지 지금 이름 · 값을 그대로 둬야 하고, 어느 r3 변수가 대신하는지는 의미 매핑이 필요하다(이름 · ID로는 연결되지 않음).

| 현재 CSS 이름 | r2 컬렉션 | r2 이름 | 값 | 현재 코드 사용 |
|---|---|---|---|---|
| `--cine-burgundy` | Semantic | `color/burgundy` | #28171d | 직접 9 |
| `--cine-cream` | Semantic | `color/cream` | #f5ebdf | 직접 47 |
| `--cine-cream-muted` | Semantic | `color/cream-muted` | #725d52 | 직접 1 |
| `--cine-modal-ink` | Semantic | `color/modal-ink` | #f6f0ea | 직접 23 |
| `--cine-modal-muted` | Semantic | `color/modal-muted` | #c6b6b8 | 직접 21 |
| `--cine-modal-primary-ink` | Semantic | `color/modal-primary-ink` | #211317 | 직접 8 |
| `--cine-modal-secondary` | Semantic | `color/modal-secondary` | #39252c | 직접 7 |
| `--cine-wine` | Semantic | `color/wine` | #542932 | 직접 19 |
| `--ds-p-number-4` | Primitives | `number/4` | 4 | 직접 1 |
| `--ds-p-number-8` | Primitives | `number/8` | 8 | 직접 1 |
| `--type-family-ui` | Semantic | `type/family/ui` | Noto Sans KR | 직접 1 |
| `--type-line-height-20` | Semantic | `type/line-height/20` | 20 | 직접 1 |
| `--type-line-height-22` | Semantic | `type/line-height/22` | 22 | 직접 3 |
| `--type-tracking-14` | Semantic | `type/tracking/14` | -0.28 | 직접 3 |
| `--type-tracking-15` | Semantic | `type/tracking/15` | -0.3 | 직접 5 |
| `--type-weight-semibold` | Semantic | `type/weight/semibold` | 600 | 직접 2 |

간접 사용 28개: `--ds-p-font-family-noto-sans-kr`, `--ds-p-number-1`, `--ds-p-number-10`, `--ds-p-number-11`, `--ds-p-number-12`, `--ds-p-number-14`, `--ds-p-number-15`, `--ds-p-number-16`, `--ds-p-number-18`, `--ds-p-number-2`, `--ds-p-number-20`, `--ds-p-number-22`, `--ds-p-number-24`, `--ds-p-number-26`, `--ds-p-number-28`, `--ds-p-number-29`, `--ds-p-number-3`, `--ds-p-number-32`, `--ds-p-number-36`, `--ds-p-number-42`, `--ds-p-number-46`, `--ds-p-number-48`, `--ds-p-number-6`, `--ds-p-number-600`, `--ds-p-number-neg-0-28`, `--ds-p-number-neg-0-3`, `--ds-p-number-neg-0-45`, `--ds-p-number-neg-0-5`

## 4. r3 컬렉션 · 모드(원본 확인)

| 컬렉션 | 변수 | r2와 같은 ID | 모드 |
|---|---:|---:|---|
| 00 · Palette | 76 | 0 | Value |
| 01 · Color | 430 | 26 | Value |
| 02 · Typography | 54 | 0 | Mode 1 |
| 03 · Dimension | 444 | 150 | Value |
| 04 · Responsive | 211 | 71 | PC · Mobile |
| 05 · Surface | 18 | 0 | On dark(기본) · On light |
| 06 · Overlay / Geometry | 10 | 0 | Detail · Reward · Invitation · POV 각 PC/Mobile + Custom · Center + Custom · Bottom |
| 07 · Overlay / Media type | 4 | 0 | Square(기본) · Portrait · Ticket · Square · Artwork · Card · Artwork · Card back · Artwork · Photo |

webSyntax가 있는 변수 525개, 없는 변수 722개. 라이브러리(외부) 별칭 0.

## 5. 아직 안 한 것
- `r3/bindings/*.json`(부품 속성 → 변수) 대조: ChatGPT 내보내기 완료 뒤.
- 없어진 토큰 44개(코드 사용분)의 r3 대응 변수 결정(의미 매핑, ChatGPT 검토).
- 값이 바뀐 7개(코드 영향분)의 적용 시점 · 전후 화면: 12.6 규칙 합의 뒤.
