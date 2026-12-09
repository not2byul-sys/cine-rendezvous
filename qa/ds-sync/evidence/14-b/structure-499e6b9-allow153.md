# 구조 검사 결과 (1·2차)

- 대상: `ui545/components (14-A 499e6b9)` 부품 CSS 11개, 토큰 정의 1446개(`ui545/tokens/tokens.css`)
- 위반 합계(A·B·C·F·G·H·I·J): **100건** · 예외 처리 154건

| 파일 | 선언 | A 미정의 var | B 리터럴 fallback | C 디자인 리터럴 | F 바인딩 밖 토큰 | G 바인딩 미사용 | D 값 이름 primitive 참조(참고) | E Basic 클래스 사용(참고) |
|---|---|---|---|---|---|---|---|---|
| button.css | 94 | 0 | 0 | 0 | 0 | 0 | 1 | — |
| hud-master.css | 119 | 0 | 0 | 0 | — | — | 0 | 0 |
| icon-button.css | 91 | 0 | 0 | 0 | 0 | 0 | 0 | — |
| input.css | 71 | 0 | 0 | 0 | 0 | 0 | 0 | — |
| inventory.css | 120 | 0 | 0 | 0 | — | — | 1 | 2 |
| media-master.css | 30 | 0 | 0 | 0 | — | — | 2 | 0 |
| modal-master.css | 82 | 0 | 0 | 0 | — | — | 0 | 3 |
| selection.css | 115 | 0 | 0 | 0 | — | — | 2 | 0 |
| special-content.css | 228 | 0 | 0 | 0 | — | — | 1 | 1 |
| special-list.css | 169 | 0 | 0 | 0 | — | — | 0 | 0 |
| world-feedback.css | 278 | 0 | 0 | 2 | — | — | 1 | 0 |
| **합계** | 1397 | 0 | 0 | 2 | 0 | 0 | 8 | 6 |

- Master 층(탐지): 패밀리 49 · Figma가 묶은 변수 310개 · Master CSS가 쓰는 토큰 238개 → **H 바인딩 밖 12 · I 미사용 85** · Basic 직접 인스턴스 37개 대비 Basic 클래스 사용 6회 · 외부 변수 3종(판정 제외)
- input.css: 비표시 메타데이터 변수 1개(칠해지지 않는 컨테이너의 바인딩 — 판정 제외, 통과 아님) VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885
종류별: C 리터럴(길이) 2 · H Master 바인딩 밖 토큰 12 · I Master 바인딩 미사용 85 · J Basic 재사용 부족 1

## 위반 목록

| 파일 | 종류 | 선택자 | 속성 | 값 |
|---|---|---|---|---|
| world-feedback.css | C 리터럴(길이) | `.cine-overlay::before` | `backdrop-filter` | `5px` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay::before` | `-webkit-backdrop-filter` | `5px` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--type-tracking-10` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--type-tracking-14` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-32` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--type-tracking-value-neg-0-5` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-rsp-modal-description-size` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--type-tracking-15` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--radius-4` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--spacing-18` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--type-size-20` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--type-size-17` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--cine-npc-hover-radius` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--type-tracking-16` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/chip/line-selected` | `--ds-color-semantic-chip-line-selected` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/tab-width` | `--size-tab-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `collection/tabs-width` | `--collection-tabs-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/row/hover` | `--ds-color-semantic-row-hover` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-list-row/width-320` | `--size-modal-list-row-width-320` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/radius-rounded` | `--ds-rsp-button-radius-rounded` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `icon-button/size-sm` | `--ds-rsp-icon-button-size-sm` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/primary/bg` | `--ds-surface-button-primary-bg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/primary/ink` | `--ds-surface-button-primary-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-button-radius` | `--cine-modal-button-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `avatar-editor/fg` | `--ds-color-avatar-editor-fg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/secondary/bg` | `--ds-surface-button-secondary-bg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/action/delete-surface` | `--ds-color-semantic-action-delete-surface` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/action/delete-line` | `--ds-color-semantic-action-delete-line` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/action/delete-ink` | `--ds-color-semantic-action-delete-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-icon-stroke` | `--cine-hud-icon-stroke` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/button-font-size` | `--ds-rsp-modal-button-font-size` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/button-line-height` | `--ds-rsp-modal-button-line-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/secondary/ink` | `--ds-surface-button-secondary-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/height-xl` | `--ds-rsp-button-height-xl` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/padding-x-xl` | `--ds-rsp-button-padding-x-xl` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/height-lg` | `--ds-rsp-button-height-lg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/padding-x-lg` | `--ds-rsp-button-padding-x-lg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/outline/line` | `--ds-surface-button-outline-line` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `list/slot-max-width` | `--ds-rsp-list-slot-max-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `detail-media/artwork/ticket/area-width` | `--ds-rsp-detail-media-artwork-ticket-area-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `detail-media/artwork/ticket/source-height` | `--ds-rsp-detail-media-artwork-ticket-source-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/ticket-ink` | `--color-ticket-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/inventory-height` | `--size-inventory-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `input/height` | `--ds-rsp-input-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `input/radius` | `--ds-rsp-input-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `input/border-width` | `--ds-rsp-input-border-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/editor/line-field` | `--ds-color-semantic-editor-line-field` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `support/600` | `--ds-pal-support-600` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/media-height-220-160` | `--modal-media-height-220-160` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/outline/ink` | `--ds-surface-button-outline-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/overlay/close-surface` | `--ds-color-semantic-overlay-close-surface` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/overlay/close-ink` | `--ds-color-semantic-overlay-close-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/overlay-pov-close-size` | `--ds-dim-size-overlay-pov-close-size` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-channel-option/width-136` | `--size-hud-channel-option-width-136` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/liquid/selected` | `--ds-color-semantic-liquid-selected` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/npc-choice-row/width` | `--ds-dim-size-npc-choice-row-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/tooltip/shortcut-ink` | `--ds-color-semantic-tooltip-shortcut-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/hud-glass-surface` | `--color-hud-glass-surface` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/border/glass-white-22` | `--color-border-glass-white-22` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/border/c6b6b8-100` | `--color-border-c6b6b8-100` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/10` | `--cine-3d-clothing-10` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/11` | `--cine-3d-clothing-11` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/12` | `--cine-3d-clothing-12` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/01` | `--cine-3d-clothing-01` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/02` | `--cine-3d-clothing-02` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/03` | `--cine-3d-clothing-03` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/04` | `--cine-3d-clothing-04` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/05` | `--cine-3d-clothing-05` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/06` | `--cine-3d-clothing-06` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/07` | `--cine-3d-clothing-07` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/08` | `--cine-3d-clothing-08` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/09` | `--cine-3d-clothing-09` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/13` | `--ds-color-3d-semantic-clothing-13` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/14` | `--ds-color-3d-semantic-clothing-14` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/15` | `--ds-color-3d-semantic-clothing-15` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/16` | `--ds-color-3d-semantic-clothing-16` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/17` | `--ds-color-3d-semantic-clothing-17` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/18` | `--ds-color-3d-semantic-clothing-18` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/19` | `--ds-color-3d-semantic-clothing-19` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/20` | `--ds-color-3d-semantic-clothing-20` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/21` | `--ds-color-3d-semantic-clothing-21` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/22` | `--ds-color-3d-semantic-clothing-22` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/23` | `--ds-color-3d-semantic-clothing-23` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/24` | `--ds-color-3d-semantic-clothing-24` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/25` | `--ds-color-3d-semantic-clothing-25` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/26` | `--ds-color-3d-semantic-clothing-26` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/27` | `--ds-color-3d-semantic-clothing-27` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/28` | `--ds-color-3d-semantic-clothing-28` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/29` | `--ds-color-3d-semantic-clothing-29` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/30` | `--ds-color-3d-semantic-clothing-30` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/31` | `--ds-color-3d-semantic-clothing-31` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/32` | `--ds-color-3d-semantic-clothing-32` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/33` | `--ds-color-3d-semantic-clothing-33` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/34` | `--ds-color-3d-semantic-clothing-34` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/35` | `--ds-color-3d-semantic-clothing-35` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/36` | `--ds-color-3d-semantic-clothing-36` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/37` | `--ds-color-3d-semantic-clothing-37` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/38` | `--ds-color-3d-semantic-clothing-38` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `3D/semantic/clothing/39` | `--ds-color-3d-semantic-clothing-39` |
| (Master 전체) | J Basic 재사용 부족 | `(Master CSS 전체)` | `Figma 직접 인스턴스 37` | `Basic 클래스 사용 6` |
