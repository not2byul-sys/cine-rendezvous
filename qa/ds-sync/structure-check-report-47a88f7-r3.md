# 구조 검사 결과 (1·2차)

- 대상: `ui545/components` (PR #24 47a88f7) + 토큰 0370c14(PR #26 병합) 부품 CSS 11개, 토큰 정의 1446개(`ui545/tokens/tokens.css`)
- 위반 합계(A·B·C·F·G·H·I·J): **1189건** · 예외 처리 0건

| 파일 | 선언 | A 미정의 var | B 리터럴 fallback | C 디자인 리터럴 | F 바인딩 밖 토큰 | G 바인딩 미사용 | D 값 이름 primitive 참조(참고) | E Basic 클래스 사용(참고) |
|---|---|---|---|---|---|---|---|---|
| button.css | 92 | 0 | 34 | 13 | 23 | 38 | 31 | — |
| hud-master.css | 117 | 0 | 15 | 69 | — | — | 10 | 0 |
| icon-button.css | 80 | 0 | 15 | 20 | 12 | 20 | 15 | — |
| input.css | 66 | 0 | 30 | 6 | 17 | 24 | 25 | — |
| inventory.css | 117 | 0 | 24 | 47 | — | — | 16 | 3 |
| media-master.css | 30 | 0 | 3 | 0 | — | — | 3 | 0 |
| modal-master.css | 74 | 0 | 39 | 6 | — | — | 34 | 3 |
| selection.css | 100 | 0 | 39 | 36 | — | — | 33 | 0 |
| special-content.css | 199 | 0 | 24 | 76 | — | — | 14 | 1 |
| special-list.css | 137 | 0 | 10 | 63 | — | — | 3 | 0 |
| world-feedback.css | 253 | 1 | 26 | 129 | — | — | 12 | 0 |
| **합계** | 1265 | 1 | 259 | 465 | 52 | 82 | 196 | 7 |

- Master 층(탐지): 패밀리 49 · Figma가 묶은 변수 310개 · Master CSS가 쓰는 토큰 37개 → **H 바인딩 밖 28 · I 미사용 301** · Basic 직접 인스턴스 37개 대비 Basic 클래스 사용 7회 · 외부 변수 3종(판정 제외)
- input.css: 비표시 메타데이터 변수 1개(칠해지지 않는 컨테이너의 바인딩 — 판정 제외, 통과 아님) VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885
종류별: B 리터럴 fallback 259 · C 리터럴(색) 81 · C 리터럴(길이) 345 · F 바인딩 밖 토큰 52 · G 바인딩 미사용 82 · C 리터럴(숫자) 7 · C 리터럴(길이(화면 · 컨테이너 단위)) 28 · C 리터럴(색 이름) 4 · A 미정의 var 1 · H Master 바인딩 밖 토큰 28 · I Master 바인딩 미사용 301 · J Basic 재사용 부족 1

미정의 var 이름: `--chip-color`

## F 바인딩 밖 토큰이 쓰인 자리

| 파일 | 토큰 | 선택자 | 속성 |
|---|---|---|---|
| button.css | `--ds-p-number-42` | `.cine-btn` | `--cine-btn-h` |
| button.css | `--ds-p-number-16` | `.cine-btn` | `--cine-btn-px` |
| button.css | `--ds-p-number-15` | `.cine-btn` | `--cine-btn-font` |
| button.css | `--ds-p-number-20` | `.cine-btn` | `--cine-btn-line` |
| button.css | `--ds-p-number-20` | `.cine-btn[data-size="large"]` | `--cine-btn-px` |
| button.css | `--type-weight-medium` | `.cine-btn` | `--cine-btn-weight` |
| button.css | `--ds-p-number-12` | `.cine-btn` | `--cine-btn-radius` |
| button.css | `--ds-p-number-12` | `.cine-btn[data-size="small"]` | `--cine-btn-px` |
| button.css | `--ds-p-color-f5ebdf` | `.cine-btn` | `--cine-btn-bg` |
| button.css | `--ds-p-color-f5ebdf` | `.cine-btn[data-style="outline"]` | `--cine-btn-ink` |
| button.css | `--ds-p-color-f5ebdf` | `.cine-btn:focus-visible` | `outline` |
| button.css | `--ds-p-number-6` | `.cine-btn` | `gap` |
| button.css | `--ds-p-number-36` | `.cine-btn[data-size="small"]` | `--cine-btn-h` |
| button.css | `--ds-p-number-13` | `.cine-btn[data-size="small"]` | `--cine-btn-font` |
| button.css | `--ds-p-number-18` | `.cine-btn[data-size="small"]` | `--cine-btn-line` |
| button.css | `--ds-p-number-18` | `.cine-btn__icon` | `width` |
| button.css | `--ds-p-number-18` | `.cine-btn__icon` | `height` |
| button.css | `--ds-p-number-17` | `.cine-btn[data-size="large"]` | `--cine-btn-font` |
| button.css | `--ds-p-number-17` | `.cine-btn[data-size="xlarge"]` | `--cine-btn-font` |
| button.css | `--ds-p-number-22` | `.cine-btn[data-size="large"]` | `--cine-btn-line` |
| button.css | `--ds-p-number-22` | `.cine-btn[data-size="xlarge"]` | `--cine-btn-line` |
| button.css | `--ds-p-number-54` | `.cine-btn[data-size="xlarge"]` | `--cine-btn-h` |
| button.css | `--ds-p-number-24` | `.cine-btn[data-size="xlarge"]` | `--cine-btn-px` |
| button.css | `--ds-p-number-neg-0-3` | `.cine-btn[data-size="xlarge"]` | `--cine-btn-spacing` |
| button.css | `--ds-p-number-999` | `.cine-btn[data-shape="pill"]` | `--cine-btn-radius` |
| button.css | `--ds-p-color-39252c` | `.cine-btn[data-style="secondary"]` | `--cine-btn-bg` |
| button.css | `--ds-p-color-f6f0ea` | `.cine-btn[data-style="secondary"]` | `--cine-btn-ink` |
| button.css | `--ds-p-color-c6b6b8` | `.cine-btn[data-style="secondary"]` | `--cine-btn-off-ink` |
| button.css | `--ds-p-color-c6b6b8` | `.cine-btn[data-style="outline"]` | `--cine-btn-off-ink` |
| button.css | `--ds-p-number-1` | `.cine-btn[data-style="outline"]` | `--cine-btn-border` |
| button.css | `--ds-p-color-f5ebdf1f` | `.cine-btn[data-style="outline"]` | `--cine-btn-hover` |
| button.css | `--ds-p-color-f5ebdf33` | `.cine-btn[data-style="outline"]` | `--cine-btn-pressed` |
| icon-button.css | `--ds-p-number-32` | `.cine-icon-btn` | `--ib-size` |
| icon-button.css | `--ds-p-number-18` | `.cine-icon-btn` | `--ib-icon` |
| icon-button.css | `--ds-p-number-18` | `.cine-icon-btn` | `--ib-blur` |
| icon-button.css | `--ds-p-number-999` | `.cine-icon-btn` | `--ib-radius` |
| icon-button.css | `--ds-p-number-1` | `.cine-icon-btn` | `--ib-shadow` |
| icon-button.css | `--ds-p-number-8` | `.cine-icon-btn` | `--ib-shadow` |
| icon-button.css | `--ds-p-number-24` | `.cine-icon-btn` | `--ib-shadow` |
| icon-button.css | `--ds-p-color-f5ebdf` | `.cine-icon-btn` | `color` |
| icon-button.css | `--ds-p-number-36` | `.cine-icon-btn[data-style="glass"][data-size="36"]` | `--ib-size` |
| icon-button.css | `--ds-p-number-22` | `.cine-icon-btn[data-style="plain"]` | `--ib-icon` |
| icon-button.css | `--ds-p-number-12` | `.cine-icon-btn[data-style="plain"]` | `--ib-radius` |
| icon-button.css | `--ds-p-number-16` | `.cine-icon-btn[data-style="danger"]` | `--ib-icon` |
| icon-button.css | `--ds-p-color-f5ebdf1f` | `@media (hover:hover) » .cine-icon-btn:not(:disabled):hover` | `--ib-overlay` |
| icon-button.css | `--ds-p-color-f5ebdf1f` | `[data-cine-preview] .cine-icon-btn[data-preview-state="hover"]` | `--ib-overlay` |
| icon-button.css | `--ds-p-color-f5ebdf1f` | `@media (hover:hover) » .cine-icon-hit:not(:disabled):hover > .cine-icon-btn:not([data-style="danger"])` | `--ib-overlay` |
| input.css | `--ds-p-number-1` | `.cine-input,.cine-name-field` | `border` |
| input.css | `--cine-editor-line-field` | `.cine-input,.cine-name-field` | `border` |
| input.css | `--cine-editor-line-field` | `[data-cine-preview] .cine-input[data-preview-state="default"]` | `border-color` |
| input.css | `--ds-p-number-12` | `.cine-input,.cine-name-field` | `border-radius` |
| input.css | `--ds-p-number-12` | `.cine-input` | `padding` |
| input.css | `--ds-p-number-12` | `textarea.cine-input` | `padding` |
| input.css | `--ds-p-number-12` | `.cine-name-field__edit` | `border-radius` |
| input.css | `--ds-p-color-e5d7c6` | `.cine-input,.cine-name-field` | `color` |
| input.css | `--ds-p-color-e5d7c6` | `.cine-input:focus::placeholder` | `color` |
| input.css | `--ds-p-color-e5d7c6` | `.cine-input[aria-invalid="true"]::placeholder` | `color` |
| input.css | `--ds-p-color-e5d7c6` | `[data-cine-preview] .cine-input[data-preview-state="focus"]::placeholder` | `color` |
| input.css | `--type-family-ui` | `.cine-input,.cine-name-field` | `font-family` |
| input.css | `--ds-p-number-14` | `.cine-input,.cine-name-field` | `font-size` |
| input.css | `--ds-p-number-20` | `.cine-input,.cine-name-field` | `line-height` |
| input.css | `--ds-p-number-neg-0-28` | `.cine-input,.cine-name-field` | `letter-spacing` |
| input.css | `--ds-p-number-48` | `.cine-input` | `height` |
| input.css | `--ds-p-number-48` | `.cine-name-field` | `height` |
| input.css | `--ds-p-color-f5ebdf` | `.cine-input:focus` | `border-color` |
| input.css | `--ds-p-color-f5ebdf` | `[data-cine-preview] .cine-input[data-preview-state="focus"]` | `border-color` |
| input.css | `--ds-p-number-100` | `textarea.cine-input` | `height` |
| input.css | `--ds-p-number-100` | `textarea.cine-input` | `min-height` |
| input.css | `--ds-p-number-10` | `.cine-name-field` | `padding` |
| input.css | `--ds-p-color-f6f0ea` | `.cine-name-field` | `color` |
| input.css | `--ds-p-number-21` | `.cine-name-field` | `line-height` |
| input.css | `--ds-p-number-42` | `.cine-name-field__edit` | `width` |
| input.css | `--ds-p-number-46` | `.cine-name-field__edit` | `height` |
| input.css | `--ds-p-number-16` | `.cine-name-field__edit svg` | `width` |
| input.css | `--ds-p-number-16` | `.cine-name-field__edit svg` | `height` |

## 위반 목록

| 파일 | 종류 | 선택자 | 속성 | 값 |
|---|---|---|---|---|
| button.css | B 리터럴 fallback | `.cine-btn` | `--cine-btn-h` | `--ds-p-number-42 → 42` |
| button.css | B 리터럴 fallback | `.cine-btn` | `--cine-btn-px` | `--ds-p-number-16 → 16` |
| button.css | B 리터럴 fallback | `.cine-btn` | `--cine-btn-font` | `--ds-p-number-15 → 15` |
| button.css | B 리터럴 fallback | `.cine-btn` | `--cine-btn-line` | `--ds-p-number-20 → 20` |
| button.css | B 리터럴 fallback | `.cine-btn` | `--cine-btn-weight` | `--type-weight-medium → 500` |
| button.css | B 리터럴 fallback | `.cine-btn` | `--cine-btn-radius` | `--ds-p-number-12 → 12` |
| button.css | B 리터럴 fallback | `.cine-btn` | `--cine-btn-bg` | `--ds-p-color-f5ebdf → #f5ebdf` |
| button.css | C 리터럴(색) | `.cine-btn` | `--cine-btn-ink` | `#1d0d12` |
| button.css | C 리터럴(색) | `.cine-btn` | `--cine-btn-hover` | `rgba(84,41,50,.06)` |
| button.css | C 리터럴(색) | `.cine-btn` | `--cine-btn-pressed` | `rgba(84,41,50,.12)` |
| button.css | C 리터럴(색) | `.cine-btn` | `--cine-btn-off-bg` | `#625c56` |
| button.css | C 리터럴(색) | `.cine-btn` | `--cine-btn-off-ink` | `#dad6d1` |
| button.css | B 리터럴 fallback | `.cine-btn` | `gap` | `--ds-p-number-6 → 6` |
| button.css | B 리터럴 fallback | `.cine-btn` | `font-family` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="small"]` | `--cine-btn-h` | `--ds-p-number-36 → 36` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="small"]` | `--cine-btn-px` | `--ds-p-number-12 → 12` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="small"]` | `--cine-btn-font` | `--ds-p-number-13 → 13` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="small"]` | `--cine-btn-line` | `--ds-p-number-18 → 18` |
| button.css | C 리터럴(길이) | `.cine-btn[data-size="large"]` | `--cine-btn-h` | `44px` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="large"]` | `--cine-btn-px` | `--ds-p-number-20 → 20` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="large"]` | `--cine-btn-font` | `--ds-p-number-17 → 17` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="large"]` | `--cine-btn-line` | `--ds-p-number-22 → 22` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="xlarge"]` | `--cine-btn-h` | `--ds-p-number-54 → 54` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="xlarge"]` | `--cine-btn-px` | `--ds-p-number-24 → 24` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="xlarge"]` | `--cine-btn-font` | `--ds-p-number-17 → 17` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="xlarge"]` | `--cine-btn-line` | `--ds-p-number-22 → 22` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="xlarge"]` | `--cine-btn-weight` | `--type-weight-semibold → 600` |
| button.css | B 리터럴 fallback | `.cine-btn[data-size="xlarge"]` | `--cine-btn-spacing` | `--ds-p-number-neg-0-3 → -.3` |
| button.css | B 리터럴 fallback | `.cine-btn[data-shape="pill"]` | `--cine-btn-radius` | `--ds-p-number-999 → 999` |
| button.css | B 리터럴 fallback | `.cine-btn[data-style="secondary"]` | `--cine-btn-bg` | `--ds-p-color-39252c → #39252c` |
| button.css | B 리터럴 fallback | `.cine-btn[data-style="secondary"]` | `--cine-btn-ink` | `--ds-p-color-f6f0ea → #f6f0ea` |
| button.css | C 리터럴(색) | `.cine-btn[data-style="secondary"]` | `--cine-btn-hover` | `rgba(245,235,223,.06)` |
| button.css | C 리터럴(색) | `.cine-btn[data-style="secondary"]` | `--cine-btn-pressed` | `rgba(245,235,223,.12)` |
| button.css | C 리터럴(색) | `.cine-btn[data-style="secondary"]` | `--cine-btn-off-bg` | `#2e1a20` |
| button.css | B 리터럴 fallback | `.cine-btn[data-style="secondary"]` | `--cine-btn-off-ink` | `--ds-p-color-c6b6b8 → #c6b6b8` |
| button.css | B 리터럴 fallback | `.cine-btn[data-style="outline"]` | `--cine-btn-ink` | `--ds-p-color-f5ebdf → #f5ebdf` |
| button.css | C 리터럴(색) | `.cine-btn[data-style="outline"]` | `--cine-btn-line-color` | `rgba(245,235,223,.3019607843)` |
| button.css | B 리터럴 fallback | `.cine-btn[data-style="outline"]` | `--cine-btn-border` | `--ds-p-number-1 → 1` |
| button.css | B 리터럴 fallback | `.cine-btn[data-style="outline"]` | `--cine-btn-hover` | `--ds-p-color-f5ebdf1f → #f5ebdf1f` |
| button.css | B 리터럴 fallback | `.cine-btn[data-style="outline"]` | `--cine-btn-pressed` | `--ds-p-color-f5ebdf33 → #f5ebdf33` |
| button.css | B 리터럴 fallback | `.cine-btn[data-style="outline"]` | `--cine-btn-off-ink` | `--ds-p-color-c6b6b8 → #c6b6b8` |
| button.css | C 리터럴(색) | `.cine-btn[data-style="outline"]:is(:disabled,[aria-disabled="true"])` | `--cine-btn-line-color` | `#625c56` |
| button.css | B 리터럴 fallback | `.cine-btn:focus-visible` | `outline` | `--ds-p-color-f5ebdf → #f5ebdf` |
| button.css | C 리터럴(길이) | `.cine-btn:focus-visible` | `outline` | `2px` |
| button.css | C 리터럴(길이) | `.cine-btn:focus-visible` | `outline-offset` | `2px` |
| button.css | B 리터럴 fallback | `.cine-btn__icon` | `width` | `--ds-p-number-18 → 18` |
| button.css | B 리터럴 fallback | `.cine-btn__icon` | `height` | `--ds-p-number-18 → 18` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-42` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-16` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-15` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-20` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--type-weight-medium` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-12` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-f5ebdf` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-6` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-36` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-13` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-18` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-17` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-22` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-54` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-24` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-neg-0-3` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-999` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-39252c` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-f6f0ea` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-c6b6b8` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-1` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-f5ebdf1f` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-f5ebdf33` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `modal/button-font-size` | `--ds-rsp-modal-button-font-size` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `modal/button-line-height` | `--ds-rsp-modal-button-line-height` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/height-lg` | `--ds-rsp-button-height-lg` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/height-md` | `--ds-rsp-button-height-md` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/height-sm` | `--ds-rsp-button-height-sm` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/radius-rounded` | `--ds-rsp-button-radius-rounded` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/radius-pill` | `--ds-rsp-button-radius-pill` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/padding-x-lg` | `--ds-rsp-button-padding-x-lg` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/padding-x-md` | `--ds-rsp-button-padding-x-md` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/padding-x-sm` | `--ds-rsp-button-padding-x-sm` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/font-size-lg` | `--ds-rsp-button-font-size-lg` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/font-size-md` | `--ds-rsp-button-font-size-md` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/font-size-sm` | `--ds-rsp-button-font-size-sm` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/line-height-lg` | `--ds-rsp-button-line-height-lg` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/line-height-md` | `--ds-rsp-button-line-height-md` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/line-height-sm` | `--ds-rsp-button-line-height-sm` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/gap` | `--ds-rsp-button-gap` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/primary/bg` | `--ds-surface-button-primary-bg` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/primary/ink` | `--ds-surface-button-primary-ink` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/primary/hover` | `--ds-surface-button-primary-hover` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/primary/pressed` | `--ds-surface-button-primary-pressed` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/secondary/bg` | `--ds-surface-button-secondary-bg` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/secondary/ink` | `--ds-surface-button-secondary-ink` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/outline/line` | `--ds-surface-button-outline-line` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/outline/ink` | `--ds-surface-button-outline-ink` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/state/hover` | `--ds-surface-button-state-hover` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/state/pressed` | `--ds-surface-button-state-pressed` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/secondary/hover` | `--ds-surface-button-secondary-hover` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/secondary/pressed` | `--ds-surface-button-secondary-pressed` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/primary/disabled-bg` | `--ds-surface-button-primary-disabled-bg` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/primary/disabled-ink` | `--ds-surface-button-primary-disabled-ink` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/secondary/disabled-bg` | `--ds-surface-button-secondary-disabled-bg` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/secondary/disabled-ink` | `--ds-surface-button-secondary-disabled-ink` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/outline/disabled-line` | `--ds-surface-button-outline-disabled-line` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/outline/disabled-ink` | `--ds-surface-button-outline-disabled-ink` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/height-xl` | `--ds-rsp-button-height-xl` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `button/padding-x-xl` | `--ds-rsp-button-padding-x-xl` |
| button.css | G 바인딩 미사용 | `(파일 전체)` | `stroke/width/1` | `--stroke-width-1` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-dock,.cine-hud-item,.cine-hud-channel,.cine-hud-option,.cine-hud-dropdown,.cine-hud-action` | `font-family` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-dock,.cine-hud-item,.cine-hud-channel,.cine-hud-option,.cine-hud-dropdown,.cine-hud-action` | `color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| hud-master.css | C 리터럴(색) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `background-color` | `rgba(46,26,32,.42)` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `border` | `1px` |
| hud-master.css | C 리터럴(색) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `border` | `rgba(255,255,255,.18)` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `box-shadow` | `1px` |
| hud-master.css | C 리터럴(색) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `box-shadow` | `rgba(255,255,255,.22)` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `box-shadow` | `8px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `box-shadow` | `24px` |
| hud-master.css | C 리터럴(색) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `box-shadow` | `rgba(0,0,0,.28)` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `backdrop-filter` | `18px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock,.cine-hud-channel,.cine-hud-dropdown,.cine-hud-action[data-style="liquid"]` | `-webkit-backdrop-filter` | `18px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock` | `width` | `376px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock` | `height` | `64px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock` | `gap` | `4px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock` | `padding` | `4px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dock` | `border-radius` | `32px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item` | `gap` | `4px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item` | `height` | `54px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item` | `width` | `70px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item` | `padding` | `2px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item` | `border-radius` | `27px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item` | `font-size` | `10px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item` | `line-height` | `14px` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-item` | `font-weight` | `--type-weight-medium → 500` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item` | `letter-spacing` | `-.1px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item>svg` | `width` | `18px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-item>svg` | `height` | `18px` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-item[aria-pressed="true"]` | `background` | `--ds-p-color-f5ebdf → #f5ebdf` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-item[aria-pressed="true"]` | `color` | `--ds-p-color-542932 → #542932` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-channel,.cine-hud-option` | `font-weight` | `--type-weight-medium → 500` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-channel,.cine-hud-option` | `font-size` | `13px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-channel,.cine-hud-option` | `line-height` | `19px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-channel,.cine-hud-option` | `letter-spacing` | `-.26px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-channel` | `width` | `112px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-channel` | `height` | `36px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-channel` | `padding` | `12px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-channel` | `border-radius` | `999px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-channel>svg` | `width` | `14px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-channel>svg` | `height` | `14px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-option` | `height` | `40px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-option` | `padding` | `10px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-option` | `border-radius` | `12px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-option__count` | `font-size` | `11px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-option__count` | `line-height` | `16px` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-option__count` | `font-weight` | `--type-weight-regular → 400` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-option__count` | `letter-spacing` | `-.11px` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-option__count` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| hud-master.css | C 리터럴(색) | `.cine-hud-option[aria-selected="true"]` | `background` | `rgba(245,235,223,.1411764705882353)` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dropdown` | `width` | `144px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dropdown` | `padding` | `4px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-dropdown` | `border-radius` | `16px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action` | `gap` | `6px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action` | `min-height` | `42px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action` | `padding` | `16px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action` | `border-radius` | `999px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action` | `font-size` | `15px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action` | `line-height` | `20px` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-action` | `font-weight` | `--type-weight-medium → 500` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action[data-size="small"]` | `min-height` | `36px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action[data-size="small"]` | `padding` | `12px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action[data-size="small"]` | `font-size` | `13px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action[data-size="small"]` | `line-height` | `18px` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-action[data-style="emphasis"]` | `background-color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| hud-master.css | C 리터럴(색) | `.cine-hud-action[data-style="emphasis"]` | `color` | `#281219` |
| hud-master.css | C 리터럴(색) | `.cine-hud-action[data-style="emphasis"]` | `--hud-hover` | `rgba(84,41,50,.06)` |
| hud-master.css | C 리터럴(색) | `.cine-hud-action[data-style="emphasis"]` | `--hud-pressed` | `rgba(84,41,50,.12)` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-action[data-style="liquid"]` | `--hud-hover` | `--ds-p-color-f5ebdf1f → #f5ebdf1f` |
| hud-master.css | B 리터럴 fallback | `.cine-hud-action[data-style="liquid"]` | `--hud-pressed` | `--ds-p-color-f5ebdf33 → #f5ebdf33` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action[data-style="liquid"]` | `box-shadow` | `1px` |
| hud-master.css | C 리터럴(색) | `.cine-hud-action[data-style="liquid"]` | `box-shadow` | `rgba(255,255,255,.18)` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action[data-style="liquid"]` | `box-shadow` | `1px` |
| hud-master.css | C 리터럴(색) | `.cine-hud-action[data-style="liquid"]` | `box-shadow` | `rgba(255,255,255,.22)` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action[data-style="liquid"]` | `box-shadow` | `8px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action[data-style="liquid"]` | `box-shadow` | `24px` |
| hud-master.css | C 리터럴(색) | `.cine-hud-action[data-style="liquid"]` | `box-shadow` | `rgba(0,0,0,.28)` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action>svg` | `width` | `18px` |
| hud-master.css | C 리터럴(길이) | `.cine-hud-action>svg` | `height` | `18px` |
| hud-master.css | B 리터럴 fallback | `@media(hover:hover) » .cine-hud-item:not([aria-pressed="true"]):hover,.cine-hud-option:not([aria-selected="true"]):hover` | `background` | `--ds-p-color-f5ebdf1f → #f5ebdf1f` |
| hud-master.css | B 리터럴 fallback | `[data-cine-preview] .cine-hud-item[data-preview-state="hover"],[data-cine-preview] .cine-hud-option[data-preview-state="hover"]` | `background` | `--ds-p-color-f5ebdf1f → #f5ebdf1f` |
| hud-master.css | C 리터럴(숫자) | `.cine-hud-action:disabled` | `opacity` | `.38` |
| hud-master.css | B 리터럴 fallback | `:is(.cine-hud-item,.cine-hud-channel,.cine-hud-option,.cine-hud-action):focus-visible` | `outline` | `--ds-p-color-f5ebdf → #f5ebdf` |
| hud-master.css | C 리터럴(길이) | `:is(.cine-hud-item,.cine-hud-channel,.cine-hud-option,.cine-hud-action):focus-visible` | `outline` | `2px` |
| hud-master.css | C 리터럴(길이) | `:is(.cine-hud-item,.cine-hud-channel,.cine-hud-option,.cine-hud-action):focus-visible` | `outline-offset` | `2px` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn` | `--ib-size` | `--ds-p-number-32 → 32` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn` | `--ib-icon` | `--ds-p-number-18 → 18` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn` | `--ib-radius` | `--ds-p-number-999 → 999` |
| icon-button.css | C 리터럴(색) | `.cine-icon-btn` | `--ib-bg` | `rgba(46,26,32,.42)` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn` | `--ib-border` | `1px` |
| icon-button.css | C 리터럴(색) | `.cine-icon-btn` | `--ib-border` | `rgba(255,255,255,.18)` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn` | `--ib-shadow` | `--ds-p-number-1 → 1` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn` | `--ib-shadow` | `--ds-p-number-8 → 8` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn` | `--ib-shadow` | `--ds-p-number-24 → 24` |
| icon-button.css | C 리터럴(색) | `.cine-icon-btn` | `--ib-shadow` | `rgba(255,255,255,.22)` |
| icon-button.css | C 리터럴(색) | `.cine-icon-btn` | `--ib-shadow` | `rgba(0,0,0,.28)` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn` | `--ib-blur` | `--ds-p-number-18 → 18` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn` | `color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn[data-style="glass"][data-size="36"]` | `--ib-size` | `--ds-p-number-36 → 36` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn[data-style="glass"][data-size="34"]` | `--ib-size` | `34px` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn[data-style="plain"]` | `--ib-icon` | `--ds-p-number-22 → 22` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn[data-style="plain"]` | `--ib-radius` | `--ds-p-number-12 → 12` |
| icon-button.css | B 리터럴 fallback | `.cine-icon-btn[data-style="danger"]` | `--ib-icon` | `--ds-p-number-16 → 16` |
| icon-button.css | C 리터럴(색) | `.cine-icon-btn[data-style="danger"]` | `--ib-bg` | `rgba(40,18,25,.7)` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn[data-style="danger"]` | `--ib-border` | `1px` |
| icon-button.css | C 리터럴(색) | `.cine-icon-btn[data-style="danger"]` | `--ib-border` | `rgba(245,235,223,.5)` |
| icon-button.css | B 리터럴 fallback | `@media (hover:hover) » .cine-icon-btn:not(:disabled):hover` | `--ib-overlay` | `--ds-p-color-f5ebdf1f → #f5ebdf1f` |
| icon-button.css | C 리터럴(숫자) | `@media (hover:hover) » .cine-icon-btn[data-style="danger"]:not(:disabled):hover` | `--ib-opacity` | `.85` |
| icon-button.css | B 리터럴 fallback | `[data-cine-preview] .cine-icon-btn[data-preview-state="hover"]` | `--ib-overlay` | `--ds-p-color-f5ebdf1f → #f5ebdf1f` |
| icon-button.css | C 리터럴(숫자) | `[data-cine-preview] .cine-icon-btn[data-style="danger"][data-preview-state="hover"]` | `--ib-opacity` | `.85` |
| icon-button.css | C 리터럴(숫자) | `.cine-icon-btn:disabled,[data-cine-preview] .cine-icon-btn:disabled` | `--ib-opacity` | `.38` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn:focus-visible` | `outline` | `2px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn:focus-visible` | `outline-offset` | `2px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-hit` | `width` | `44px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-hit` | `height` | `44px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-hit:focus-visible` | `outline` | `2px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-hit:focus-visible` | `outline-offset` | `2px` |
| icon-button.css | C 리터럴(숫자) | `.cine-icon-hit:disabled > .cine-icon-btn` | `--ib-opacity` | `.38` |
| icon-button.css | C 리터럴(숫자) | `@media (hover:hover) » .cine-icon-hit:not(:disabled):hover > .cine-icon-btn[data-style="danger"]` | `--ib-opacity` | `.85` |
| icon-button.css | B 리터럴 fallback | `@media (hover:hover) » .cine-icon-hit:not(:disabled):hover > .cine-icon-btn:not([data-style="danger"])` | `--ib-overlay` | `--ds-p-color-f5ebdf1f → #f5ebdf1f` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-32` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-18` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-999` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-1` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-8` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-24` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-f5ebdf` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-36` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-22` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-12` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-16` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-f5ebdf1f` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `icon-button/size-lg` | `--ds-rsp-icon-button-size-lg` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `icon-button/size-md` | `--ds-rsp-icon-button-size-md` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `icon-button/size-sm` | `--ds-rsp-icon-button-size-sm` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/effect/color/ffffff-22` | `--effect-color-ffffff-22` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/effect/color/000000-28` | `--effect-color-000000-28` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/liquid/surface` | `--ds-color-semantic-liquid-surface` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/liquid/line` | `--ds-color-semantic-liquid-line` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/liquid/hover` | `--ds-color-semantic-liquid-hover` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/action/delete-surface` | `--ds-color-semantic-action-delete-surface` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/action/delete-line` | `--ds-color-semantic-action-delete-line` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `size/pill-radius` | `--cine-pill-radius` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `size/modal-button-radius` | `--cine-modal-button-radius` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `effect/blur/18` | `--effect-blur-18` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `effect/blur/0` | `--effect-blur-0` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `effect/offset/0` | `--effect-offset-0` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `effect/offset/1` | `--effect-offset-1` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `effect/spread/0` | `--effect-spread-0` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `effect/blur/24` | `--effect-blur-24` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `effect/offset/8` | `--effect-offset-8` |
| icon-button.css | G 바인딩 미사용 | `(파일 전체)` | `spacing/0` | `--spacing-0` |
| input.css | B 리터럴 fallback | `.cine-input,.cine-name-field` | `border` | `--ds-p-number-1 → 1` |
| input.css | B 리터럴 fallback | `.cine-input,.cine-name-field` | `border` | `--cine-editor-line-field → #f5ebdf4d` |
| input.css | B 리터럴 fallback | `.cine-input,.cine-name-field` | `border-radius` | `--ds-p-number-12 → 12` |
| input.css | B 리터럴 fallback | `.cine-input,.cine-name-field` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| input.css | B 리터럴 fallback | `.cine-input,.cine-name-field` | `font-family` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| input.css | B 리터럴 fallback | `.cine-input,.cine-name-field` | `font-size` | `--ds-p-number-14 → 14` |
| input.css | B 리터럴 fallback | `.cine-input,.cine-name-field` | `font-weight` | `--type-weight-regular → 400` |
| input.css | B 리터럴 fallback | `.cine-input,.cine-name-field` | `line-height` | `--ds-p-number-20 → 20` |
| input.css | B 리터럴 fallback | `.cine-input,.cine-name-field` | `letter-spacing` | `--ds-p-number-neg-0-28 → -.28` |
| input.css | B 리터럴 fallback | `.cine-input` | `height` | `--ds-p-number-48 → 48` |
| input.css | B 리터럴 fallback | `.cine-input` | `padding` | `--ds-p-number-12 → 12` |
| input.css | C 리터럴(색) | `.cine-input::placeholder` | `color` | `#b8a5a9` |
| input.css | B 리터럴 fallback | `.cine-input:focus` | `border-color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| input.css | B 리터럴 fallback | `.cine-input:focus::placeholder` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| input.css | C 리터럴(색) | `.cine-input[aria-invalid="true"]` | `border-color` | `rgb(94% 40% 36%)` |
| input.css | B 리터럴 fallback | `.cine-input[aria-invalid="true"]::placeholder` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| input.css | B 리터럴 fallback | `textarea.cine-input` | `height` | `--ds-p-number-100 → 100` |
| input.css | B 리터럴 fallback | `textarea.cine-input` | `min-height` | `--ds-p-number-100 → 100` |
| input.css | B 리터럴 fallback | `textarea.cine-input` | `padding` | `--ds-p-number-12 → 12` |
| input.css | B 리터럴 fallback | `.cine-name-field` | `height` | `--ds-p-number-48 → 48` |
| input.css | B 리터럴 fallback | `.cine-name-field` | `padding` | `--ds-p-number-10 → 10` |
| input.css | C 리터럴(색) | `.cine-name-field` | `border-color` | `rgba(245,235,223,.3)` |
| input.css | B 리터럴 fallback | `.cine-name-field` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| input.css | B 리터럴 fallback | `.cine-name-field` | `font-weight` | `--type-weight-semibold → 600` |
| input.css | B 리터럴 fallback | `.cine-name-field` | `line-height` | `--ds-p-number-21 → 21` |
| input.css | B 리터럴 fallback | `.cine-name-field__edit` | `width` | `--ds-p-number-42 → 42` |
| input.css | B 리터럴 fallback | `.cine-name-field__edit` | `height` | `--ds-p-number-46 → 46` |
| input.css | B 리터럴 fallback | `.cine-name-field__edit` | `border-radius` | `--ds-p-number-12 → 12` |
| input.css | B 리터럴 fallback | `.cine-name-field__edit svg` | `width` | `--ds-p-number-16 → 16` |
| input.css | B 리터럴 fallback | `.cine-name-field__edit svg` | `height` | `--ds-p-number-16 → 16` |
| input.css | C 리터럴(길이) | `.cine-name-field__edit:focus-visible` | `outline` | `2px` |
| input.css | C 리터럴(길이) | `.cine-name-field__edit:focus-visible` | `outline-offset` | `-3px` |
| input.css | B 리터럴 fallback | `[data-cine-preview] .cine-input[data-preview-state="focus"]` | `border-color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| input.css | B 리터럴 fallback | `[data-cine-preview] .cine-input[data-preview-state="focus"]::placeholder` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| input.css | B 리터럴 fallback | `[data-cine-preview] .cine-input[data-preview-state="default"]` | `border-color` | `--cine-editor-line-field → #f5ebdf4d` |
| input.css | C 리터럴(색) | `[data-cine-preview] .cine-input[data-preview-state="default"]::placeholder` | `color` | `#b8a5a9` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-1` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--cine-editor-line-field` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-12` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-e5d7c6` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--type-family-ui` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-14` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-20` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-neg-0-28` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-48` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-f5ebdf` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-100` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-10` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-f6f0ea` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-21` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-42` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-46` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-number-16` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `control/inset-y/0` | `--ds-dim-control-inset-y-0` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `control/gap/0` | `--ds-dim-control-gap-0` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `input/height` | `--ds-rsp-input-height` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `input/height-multiline` | `--ds-rsp-input-height-multiline` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `input/radius` | `--ds-rsp-input-radius` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `input/padding-x` | `--ds-rsp-input-padding-x` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `input/border-width` | `--ds-rsp-input-border-width` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/size/14` | `--type-size-14` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/line-height/21` | `--type-line-height-21` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/line-height/20` | `--type-line-height-20` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/editor/line-field` | `--ds-color-semantic-editor-line-field` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/border/cream-30` | `--color-border-cream-30` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/input/placeholder` | `--ds-color-semantic-input-placeholder` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/input/error` | `--ds-color-semantic-input-error` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/input/focus` | `--ds-color-semantic-input-focus` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/modal-ink` | `--cine-modal-ink` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `semantic/modal-muted` | `--ds-color-semantic-modal-muted` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `size/hud-icon-stroke` | `--cine-hud-icon-stroke` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `stroke/width/1` | `--stroke-width-1` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `spacing/12` | `--spacing-12` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `spacing/10` | `--spacing-10` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `size/form-text-input/width-390` | `--size-form-text-input-width-390` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `size/editor-name-field/width-206` | `--size-editor-name-field-width-206` |
| input.css | G 바인딩 미사용 | `(파일 전체)` | `spacing/0` | `--spacing-0` |
| inventory.css | B 리터럴 fallback | `.cine-empty,.cine-label-row,.cine-list-row,.cine-slot` | `font-family` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| inventory.css | C 리터럴(길이) | `.cine-empty` | `min-height` | `200px` |
| inventory.css | C 리터럴(길이) | `.cine-empty` | `padding` | `50px` |
| inventory.css | C 리터럴(길이) | `.cine-empty` | `padding` | `12px` |
| inventory.css | B 리터럴 fallback | `.cine-empty` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| inventory.css | C 리터럴(길이) | `.cine-empty` | `font-size` | `14px` |
| inventory.css | C 리터럴(길이) | `.cine-empty` | `line-height` | `21px` |
| inventory.css | B 리터럴 fallback | `.cine-empty` | `font-weight` | `--type-weight-regular → 400` |
| inventory.css | C 리터럴(길이) | `.cine-label-row,.cine-list-row` | `gap` | `12px` |
| inventory.css | C 리터럴(길이) | `.cine-label-row,.cine-list-row` | `padding` | `14px` |
| inventory.css | C 리터럴(길이) | `.cine-label-row,.cine-list-row` | `border-radius` | `12px` |
| inventory.css | C 리터럴(길이) | `.cine-label-row,.cine-list-row` | `border` | `1px` |
| inventory.css | C 리터럴(색) | `.cine-label-row,.cine-list-row` | `border` | `rgba(245,235,223,.3019607843)` |
| inventory.css | C 리터럴(길이) | `.cine-label-row` | `min-height` | `58px` |
| inventory.css | B 리터럴 fallback | `.cine-label-row` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| inventory.css | C 리터럴(길이) | `.cine-label-row` | `font-size` | `14px` |
| inventory.css | C 리터럴(길이) | `.cine-label-row` | `line-height` | `21px` |
| inventory.css | B 리터럴 fallback | `.cine-label-row` | `font-weight` | `--type-weight-medium → 500` |
| inventory.css | B 리터럴 fallback | `.cine-label-row` | `letter-spacing` | `--ds-p-number-neg-0-28 → -.28` |
| inventory.css | C 리터럴(길이) | `.cine-label-row>svg` | `width` | `16px` |
| inventory.css | C 리터럴(길이) | `.cine-label-row>svg` | `height` | `16px` |
| inventory.css | C 리터럴(길이) | `.cine-label-row:focus-visible` | `outline` | `2px` |
| inventory.css | C 리터럴(길이) | `.cine-label-row:focus-visible` | `outline-offset` | `2px` |
| inventory.css | B 리터럴 fallback | `.cine-list-row` | `border-color` | `--ds-p-color-f5ebdf33 → #f5ebdf33` |
| inventory.css | C 리터럴(길이) | `.cine-list-row__text` | `gap` | `6px` |
| inventory.css | C 리터럴(길이) | `.cine-list-row__title` | `font-size` | `14px` |
| inventory.css | C 리터럴(길이) | `.cine-list-row__title` | `line-height` | `21px` |
| inventory.css | B 리터럴 fallback | `.cine-list-row__title` | `font-weight` | `--type-weight-semibold → 600` |
| inventory.css | B 리터럴 fallback | `.cine-list-row__title` | `letter-spacing` | `--ds-p-number-neg-0-28 → -.28` |
| inventory.css | B 리터럴 fallback | `.cine-list-row__title` | `color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| inventory.css | C 리터럴(길이) | `.cine-list-row__description` | `font-size` | `12px` |
| inventory.css | C 리터럴(길이) | `.cine-list-row__description` | `line-height` | `18px` |
| inventory.css | B 리터럴 fallback | `.cine-list-row__description` | `font-weight` | `--type-weight-regular → 400` |
| inventory.css | B 리터럴 fallback | `.cine-list-row__description` | `letter-spacing` | `--ds-p-number-neg-0-12 → -.12` |
| inventory.css | B 리터럴 fallback | `.cine-list-row__description` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| inventory.css | C 리터럴(길이) | `.cine-list-row[data-style="bubble"]` | `border-radius` | `18px` |
| inventory.css | B 리터럴 fallback | `.cine-list-row[data-style="bubble"]` | `background` | `--ds-p-color-ffffff → #fff` |
| inventory.css | C 리터럴(길이) | `.cine-list-row[data-style="bubble"] .cine-list-row__text` | `gap` | `4px` |
| inventory.css | C 리터럴(색) | `.cine-list-row[data-style="bubble"] .cine-list-row__title` | `color` | `#9b805f` |
| inventory.css | C 리터럴(길이) | `.cine-list-row[data-style="bubble"] .cine-list-row__title` | `font-size` | `12px` |
| inventory.css | C 리터럴(길이) | `.cine-list-row[data-style="bubble"] .cine-list-row__title` | `line-height` | `14px` |
| inventory.css | B 리터럴 fallback | `.cine-list-row[data-style="bubble"] .cine-list-row__title` | `font-weight` | `--type-weight-bold → 700` |
| inventory.css | C 리터럴(색) | `.cine-list-row[data-style="bubble"] .cine-list-row__description` | `color` | `#281219` |
| inventory.css | C 리터럴(길이) | `.cine-list-row[data-style="bubble"] .cine-list-row__description` | `font-size` | `14px` |
| inventory.css | C 리터럴(숫자) | `.cine-list-row[data-style="bubble"] .cine-list-row__description` | `line-height` | `1.6` |
| inventory.css | C 리터럴(색) | `.cine-list-row[data-style="bubble"] .cine-btn` | `--cine-btn-bg` | `#281219` |
| inventory.css | B 리터럴 fallback | `.cine-list-row[data-style="bubble"] .cine-btn` | `--cine-btn-ink` | `--ds-p-color-f5ebdf → #f5ebdf` |
| inventory.css | C 리터럴(색) | `.cine-list-row[data-style="bubble"] .cine-btn` | `--cine-btn-hover` | `rgba(245,235,223,.06)` |
| inventory.css | C 리터럴(색) | `.cine-list-row[data-style="bubble"] .cine-btn` | `--cine-btn-pressed` | `rgba(245,235,223,.12)` |
| inventory.css | C 리터럴(길이) | `.cine-slot` | `border-radius` | `12px` |
| inventory.css | B 리터럴 fallback | `.cine-slot` | `background` | `--ds-p-color-493238 → #493238` |
| inventory.css | C 리터럴(길이) | `.cine-slot__label` | `gap` | `2px` |
| inventory.css | C 리터럴(길이) | `.cine-slot__label` | `padding` | `10px` |
| inventory.css | C 리터럴(길이) | `.cine-slot__label` | `padding` | `12px` |
| inventory.css | C 리터럴(길이) | `.cine-slot__label` | `padding` | `12px` |
| inventory.css | C 리터럴(길이) | `.cine-slot__name` | `font-size` | `13px` |
| inventory.css | C 리터럴(길이) | `.cine-slot__name` | `line-height` | `19px` |
| inventory.css | B 리터럴 fallback | `.cine-slot__name` | `font-weight` | `--type-weight-semibold → 600` |
| inventory.css | B 리터럴 fallback | `.cine-slot__name` | `letter-spacing` | `--ds-p-number-neg-0-26 → -.26` |
| inventory.css | B 리터럴 fallback | `.cine-slot__name` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| inventory.css | C 리터럴(길이) | `.cine-slot__subtitle` | `font-size` | `12px` |
| inventory.css | C 리터럴(길이) | `.cine-slot__subtitle` | `line-height` | `18px` |
| inventory.css | B 리터럴 fallback | `.cine-slot__subtitle` | `font-weight` | `--type-weight-regular → 400` |
| inventory.css | B 리터럴 fallback | `.cine-slot__subtitle` | `letter-spacing` | `--ds-p-number-neg-0-12 → -.12` |
| inventory.css | B 리터럴 fallback | `.cine-slot__subtitle` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| inventory.css | C 리터럴(길이) | `.cine-slot__delete` | `top` | `8px` |
| inventory.css | C 리터럴(길이) | `.cine-slot__delete` | `right` | `8.332px` |
| inventory.css | C 리터럴(길이) | `.cine-slot[data-state="hover"]::after,.cine-slot[data-state="selected"]::after` | `box-shadow` | `1px` |
| inventory.css | C 리터럴(색) | `.cine-slot[data-state="hover"]::after,.cine-slot[data-state="selected"]::after` | `box-shadow` | `rgba(245,235,223,.3019607843)` |
| inventory.css | B 리터럴 fallback | `.cine-slot[data-state="selected"]::after` | `box-shadow` | `--ds-p-color-f5ebdf → #f5ebdf` |
| inventory.css | C 리터럴(길이) | `.cine-slot[data-state="selected"]::after` | `box-shadow` | `2px` |
| media-master.css | B 리터럴 fallback | `.cine-media__empty>svg,.cine-media__unavailable>svg` | `width` | `--ds-p-number-32 → 32` |
| media-master.css | B 리터럴 fallback | `.cine-media__empty>svg,.cine-media__unavailable>svg` | `height` | `--ds-p-number-32 → 32` |
| media-master.css | B 리터럴 fallback | `.cine-media[data-kind="unavailable"]` | `background` | `--ds-p-color-39252c → #39252c` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame,.cine-dialog-header,.cine-dialog-footer,.cine-dialog-body, .cine-content-description,.cine-content-section,.cine-content-stack,.cine-content-choices` | `font-family` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| modal-master.css | C 리터럴(길이) | `.cine-dialog-frame` | `max-width` | `440px` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame` | `padding` | `--ds-p-number-24 → 24` |
| modal-master.css | C 리터럴(길이) | `.cine-dialog-frame` | `border` | `1px` |
| modal-master.css | C 리터럴(색) | `.cine-dialog-frame` | `border` | `rgba(245,235,223,.3019607843)` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame` | `border-radius` | `--ds-p-number-24 → 24` |
| modal-master.css | C 리터럴(색) | `.cine-dialog-frame` | `background` | `#281219` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-header` | `gap` | `--ds-p-number-12 → 12` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-header` | `padding` | `--ds-p-number-16 → 16` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-heading` | `gap` | `--ds-p-number-4 → 4` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-title` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-title` | `font-size` | `--ds-p-number-20 → 20` |
| modal-master.css | C 리터럴(길이) | `.cine-dialog-title` | `line-height` | `25px` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-title` | `font-weight` | `--type-weight-semibold → 600` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-title` | `letter-spacing` | `--ds-p-number-neg-0-5 → -.5` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-description` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-description` | `font-size` | `--ds-p-number-14 → 14` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-description` | `line-height` | `--ds-p-number-20 → 20` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-description` | `font-weight` | `--type-weight-regular → 400` |
| modal-master.css | C 리터럴(길이) | `.cine-dialog-header>.cine-icon-btn[data-style="plain"]` | `--ib-size` | `44px` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-body` | `gap` | `--ds-p-number-8 → 8` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-footer` | `gap` | `--ds-p-number-12 → 12` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-footer` | `padding` | `--ds-p-number-8 → 8` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame[data-kind="notice"]` | `gap` | `--ds-p-number-28 → 28` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame[data-kind="notice"] .cine-dialog-header` | `padding-bottom` | `--ds-p-number-8 → 8` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame[data-kind="notice"] .cine-dialog-heading` | `gap` | `--ds-p-number-6 → 6` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame[data-kind="notice"] .cine-dialog-description` | `font-size` | `--ds-p-number-15 → 15` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame[data-kind="notice"] .cine-dialog-description` | `line-height` | `--ds-p-number-22 → 22` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame[data-kind="notice"] .cine-dialog-description` | `letter-spacing` | `--ds-p-number-neg-0-3 → -.3` |
| modal-master.css | B 리터럴 fallback | `.cine-dialog-frame[data-kind="notice"] .cine-dialog-header>.cine-icon-btn[data-style="plain"]` | `--ib-size` | `--ds-p-number-32 → 32` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description` | `gap` | `--ds-p-number-4 → 4` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__body` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__body` | `font-size` | `--ds-p-number-15 → 15` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__body` | `line-height` | `--ds-p-number-22 → 22` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__body` | `font-weight` | `--type-weight-regular → 400` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__body` | `letter-spacing` | `--ds-p-number-neg-0-3 → -.3` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__caption,.cine-content-section__title` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__caption,.cine-content-section__title` | `font-size` | `--ds-p-number-12 → 12` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__caption,.cine-content-section__title` | `line-height` | `--ds-p-number-18 → 18` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__caption,.cine-content-section__title` | `font-weight` | `--type-weight-regular → 400` |
| modal-master.css | B 리터럴 fallback | `.cine-content-description__caption,.cine-content-section__title` | `letter-spacing` | `--ds-p-number-neg-0-12 → -.12` |
| modal-master.css | B 리터럴 fallback | `.cine-content-section,.cine-content-section__body` | `gap` | `--ds-p-number-8 → 8` |
| modal-master.css | B 리터럴 fallback | `.cine-content-stack` | `gap` | `--ds-p-number-16 → 16` |
| modal-master.css | B 리터럴 fallback | `.cine-content-choices` | `gap` | `--ds-p-number-8 → 8` |
| selection.css | B 리터럴 fallback | `.cine-chip,.cine-tab,.cine-choice-row,.cine-seat-cell` | `font-family` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| selection.css | B 리터럴 fallback | `.cine-chip` | `min-height` | `--ds-p-number-36 → 36` |
| selection.css | B 리터럴 fallback | `.cine-chip` | `padding` | `--ds-p-number-6 → 6` |
| selection.css | C 리터럴(길이) | `.cine-chip` | `border` | `1px` |
| selection.css | C 리터럴(색) | `.cine-chip` | `border` | `rgba(245,235,223,.2196078431372549)` |
| selection.css | B 리터럴 fallback | `.cine-chip` | `border-radius` | `--ds-p-number-999 → 999` |
| selection.css | C 리터럴(색) | `.cine-chip` | `color` | `rgba(245,235,223,.65)` |
| selection.css | B 리터럴 fallback | `.cine-chip` | `font-size` | `--ds-p-number-12 → 12` |
| selection.css | B 리터럴 fallback | `.cine-chip` | `line-height` | `--ds-p-number-18 → 18` |
| selection.css | B 리터럴 fallback | `.cine-chip` | `font-weight` | `--type-weight-medium → 500` |
| selection.css | B 리터럴 fallback | `.cine-chip` | `letter-spacing` | `--ds-p-number-neg-0-12 → -.12` |
| selection.css | B 리터럴 fallback | `.cine-chip[aria-pressed="true"]` | `border-color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| selection.css | B 리터럴 fallback | `.cine-chip[aria-pressed="true"]` | `color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| selection.css | B 리터럴 fallback | `.cine-chip[aria-pressed="true"]` | `font-weight` | `--type-weight-semibold → 600` |
| selection.css | B 리터럴 fallback | `.cine-tab` | `height` | `--ds-p-number-36 → 36` |
| selection.css | B 리터럴 fallback | `.cine-tab` | `padding` | `--ds-p-number-6 → 6` |
| selection.css | B 리터럴 fallback | `.cine-tab` | `border-radius` | `--ds-p-number-8 → 8` |
| selection.css | B 리터럴 fallback | `.cine-tab` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| selection.css | B 리터럴 fallback | `.cine-tab` | `font-size` | `--ds-p-number-13 → 13` |
| selection.css | B 리터럴 fallback | `.cine-tab` | `line-height` | `--ds-p-number-19 → 19` |
| selection.css | B 리터럴 fallback | `.cine-tab` | `font-weight` | `--type-weight-semibold → 600` |
| selection.css | B 리터럴 fallback | `.cine-tab` | `letter-spacing` | `--ds-p-number-neg-0-26 → -.26` |
| selection.css | B 리터럴 fallback | `.cine-tab[data-tone="muted"]` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| selection.css | B 리터럴 fallback | `.cine-tab[aria-selected="true"]` | `background` | `--ds-p-color-f5ebdf → #f5ebdf` |
| selection.css | C 리터럴(색) | `.cine-tab[aria-selected="true"]` | `color` | `#281219` |
| selection.css | C 리터럴(길이) | `.cine-tab[data-type="underline"]` | `height` | `39px` |
| selection.css | C 리터럴(길이) | `.cine-tab[data-type="underline"]` | `border-bottom` | `2px` |
| selection.css | C 리터럴(길이) | `.cine-tab[data-type="underline"]` | `padding` | `8px` |
| selection.css | C 리터럴(길이) | `.cine-tab[data-type="underline"]` | `padding` | `2px` |
| selection.css | C 리터럴(길이) | `.cine-tab[data-type="underline"]` | `padding` | `10px` |
| selection.css | B 리터럴 fallback | `.cine-tab[data-type="underline"]` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| selection.css | B 리터럴 fallback | `.cine-tab[data-type="underline"][aria-selected="true"]` | `border-color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| selection.css | B 리터럴 fallback | `.cine-tab[data-type="underline"][aria-selected="true"]` | `color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| selection.css | B 리터럴 fallback | `.cine-tabs` | `gap` | `--ds-p-number-4 → 4` |
| selection.css | B 리터럴 fallback | `.cine-tabs` | `padding` | `--ds-p-number-4 → 4` |
| selection.css | B 리터럴 fallback | `.cine-tabs` | `border-radius` | `--ds-p-number-12 → 12` |
| selection.css | B 리터럴 fallback | `.cine-tabs` | `background` | `--ds-p-color-39252c → #39252c` |
| selection.css | C 리터럴(길이) | `.cine-choice-row` | `min-height` | `48px` |
| selection.css | C 리터럴(길이) | `.cine-choice-row` | `padding` | `10px` |
| selection.css | C 리터럴(길이) | `.cine-choice-row` | `padding` | `14px` |
| selection.css | C 리터럴(길이) | `.cine-choice-row` | `gap` | `10px` |
| selection.css | C 리터럴(길이) | `.cine-choice-row` | `border` | `1px` |
| selection.css | C 리터럴(색) | `.cine-choice-row` | `border` | `rgba(245,235,223,.3019607843)` |
| selection.css | C 리터럴(길이) | `.cine-choice-row` | `border-radius` | `12px` |
| selection.css | B 리터럴 fallback | `.cine-choice-row` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| selection.css | C 리터럴(길이) | `.cine-choice-row` | `font-size` | `14px` |
| selection.css | C 리터럴(길이) | `.cine-choice-row` | `line-height` | `21px` |
| selection.css | B 리터럴 fallback | `.cine-choice-row` | `font-weight` | `--type-weight-medium → 500` |
| selection.css | B 리터럴 fallback | `.cine-choice-row` | `letter-spacing` | `--ds-p-number-neg-0-28 → -.28` |
| selection.css | C 리터럴(길이) | `.cine-choice-row__letter` | `flex` | `22px` |
| selection.css | C 리터럴(길이) | `.cine-choice-row__letter` | `font-size` | `12px` |
| selection.css | C 리터럴(길이) | `.cine-choice-row__letter` | `line-height` | `18px` |
| selection.css | B 리터럴 fallback | `.cine-choice-row__letter` | `letter-spacing` | `--ds-p-number-neg-0-12 → -.12` |
| selection.css | C 리터럴(색) | `.cine-choice-row[data-state="wrong"]` | `border-color` | `rgb(94% 40% 36%)` |
| selection.css | C 리터럴(색) | `.cine-choice-row[data-state="wrong"]` | `color` | `rgb(94% 40% 36%)` |
| selection.css | B 리터럴 fallback | `.cine-choice-row[data-state="correct"]` | `background` | `--ds-p-color-f5ebdf → #f5ebdf` |
| selection.css | B 리터럴 fallback | `.cine-choice-row[data-state="correct"]` | `color` | `--ds-p-color-542932 → #542932` |
| selection.css | C 리터럴(길이) | `.cine-seat-cell` | `width` | `36px` |
| selection.css | C 리터럴(길이) | `.cine-seat-cell` | `height` | `24px` |
| selection.css | C 리터럴(길이) | `.cine-seat-cell` | `border` | `1px` |
| selection.css | C 리터럴(색) | `.cine-seat-cell` | `border` | `rgba(245,235,223,.3)` |
| selection.css | C 리터럴(길이) | `.cine-seat-cell` | `border-radius` | `4px` |
| selection.css | B 리터럴 fallback | `.cine-seat-cell` | `background` | `--ds-p-color-493238 → #493238` |
| selection.css | B 리터럴 fallback | `.cine-seat-cell` | `color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| selection.css | C 리터럴(길이) | `.cine-seat-cell` | `font-size` | `10px` |
| selection.css | C 리터럴(길이) | `.cine-seat-cell` | `line-height` | `14px` |
| selection.css | B 리터럴 fallback | `.cine-seat-cell` | `font-weight` | `--type-weight-medium → 500` |
| selection.css | B 리터럴 fallback | `.cine-seat-cell` | `letter-spacing` | `--ds-p-number-neg-0-1 → -.1` |
| selection.css | C 리터럴(색) | `.cine-seat-cell[data-state="taken"]` | `background` | `#382a2d` |
| selection.css | C 리터럴(색) | `.cine-seat-cell[data-state="mine"]` | `background` | `#f3e4c4` |
| selection.css | C 리터럴(색) | `.cine-seat-cell[data-state="mine"]` | `color` | `#1d0d12` |
| selection.css | C 리터럴(색) | `.cine-seat-cell[data-state="mine"]` | `border-color` | `#1d0d12` |
| selection.css | B 리터럴 fallback | `:is(.cine-chip,.cine-tab,.cine-choice-row,.cine-seat-cell):focus-visible` | `outline` | `--ds-p-color-f5ebdf → #f5ebdf` |
| selection.css | C 리터럴(길이) | `:is(.cine-chip,.cine-tab,.cine-choice-row,.cine-seat-cell):focus-visible` | `outline` | `2px` |
| selection.css | C 리터럴(길이) | `:is(.cine-chip,.cine-tab,.cine-choice-row,.cine-seat-cell):focus-visible` | `outline-offset` | `2px` |
| special-content.css | B 리터럴 fallback | `.cine-screenings,.cine-screening,.cine-film-info,.cine-film-photo,.cine-ticket-booth,.cine-seat-map,.cine-cinema-end,.cine-editor-options,.cine-editor-options__scroll` | `font-family` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| special-content.css | C 리터럴(길이) | `.cine-screenings` | `gap` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-screenings` | `width` | `390px` |
| special-content.css | C 리터럴(길이) | `.cine-screening` | `flex` | `248px` |
| special-content.css | C 리터럴(길이) | `.cine-screening` | `padding` | `14px` |
| special-content.css | C 리터럴(길이) | `.cine-screening` | `border-radius` | `12px` |
| special-content.css | B 리터럴 fallback | `.cine-screening` | `background` | `--ds-p-color-493238 → #493238` |
| special-content.css | C 리터럴(길이) | `.cine-screening[data-kind="unavailable"]` | `flex-basis` | `217px` |
| special-content.css | C 리터럴(길이) | `.cine-screening__art` | `height` | `293px` |
| special-content.css | C 리터럴(길이) | `.cine-screening__art>svg` | `width` | `32px` |
| special-content.css | C 리터럴(길이) | `.cine-screening__art>svg` | `height` | `32px` |
| special-content.css | C 리터럴(길이) | `.cine-screening__label` | `gap` | `4px` |
| special-content.css | C 리터럴(길이) | `.cine-screening__label` | `padding` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-screening__label` | `min-height` | `69px` |
| special-content.css | C 리터럴(길이) | `.cine-screening__name` | `font-size` | `15px` |
| special-content.css | C 리터럴(길이) | `.cine-screening__name` | `line-height` | `23px` |
| special-content.css | B 리터럴 fallback | `.cine-screening__name` | `font-weight` | `--type-weight-semibold → 600` |
| special-content.css | B 리터럴 fallback | `.cine-screening__name` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| special-content.css | C 리터럴(길이) | `.cine-screening__sub,.cine-film-info__meta,.cine-film-photo__caption` | `font-size` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-screening__sub,.cine-film-info__meta,.cine-film-photo__caption` | `line-height` | `18px` |
| special-content.css | B 리터럴 fallback | `.cine-screening__sub,.cine-film-info__meta,.cine-film-photo__caption` | `font-weight` | `--type-weight-regular → 400` |
| special-content.css | B 리터럴 fallback | `.cine-screening__sub,.cine-film-info__meta,.cine-film-photo__caption` | `letter-spacing` | `--ds-p-number-neg-0-12 → -.12` |
| special-content.css | B 리터럴 fallback | `.cine-screening__sub,.cine-film-info__meta,.cine-film-photo__caption` | `color` | `--ds-p-color-e5d7c6 → #e5d7c6` |
| special-content.css | C 리터럴(길이) | `.cine-film-info,.cine-film-photo` | `gap` | `20px` |
| special-content.css | C 리터럴(길이) | `.cine-film-info,.cine-film-photo` | `width` | `390px` |
| special-content.css | B 리터럴 fallback | `.cine-film-info__art,.cine-film-photo__art` | `background` | `--ds-p-color-f5ebdf1f → #f5ebdf1f` |
| special-content.css | C 리터럴(길이) | `.cine-film-info__metadata` | `gap` | `6px` |
| special-content.css | C 리터럴(길이) | `.cine-film-info__title` | `font-size` | `18px` |
| special-content.css | C 리터럴(길이) | `.cine-film-info__title` | `line-height` | `24px` |
| special-content.css | B 리터럴 fallback | `.cine-film-info__title` | `font-weight` | `--type-weight-semibold → 600` |
| special-content.css | C 리터럴(길이) | `.cine-film-info__title` | `letter-spacing` | `-.36px` |
| special-content.css | B 리터럴 fallback | `.cine-film-info__title` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| special-content.css | B 리터럴 fallback | `.cine-film-info__synopsis` | `font` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| special-content.css | C 리터럴(길이) | `.cine-film-info__synopsis` | `font` | `14px` |
| special-content.css | C 리터럴(길이) | `.cine-film-info__synopsis` | `font` | `20px` |
| special-content.css | B 리터럴 fallback | `.cine-film-info__synopsis` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| special-content.css | C 리터럴(길이) | `.cine-film-photo` | `gap` | `8px` |
| special-content.css | C 리터럴(길이) | `.cine-ticket-booth` | `gap` | `28px` |
| special-content.css | C 리터럴(길이) | `.cine-ticket-booth` | `padding` | `20px` |
| special-content.css | C 리터럴(길이) | `.cine-ticket-booth` | `width` | `430px` |
| special-content.css | C 리터럴(길이) | `.cine-ticket-booth>img` | `width` | `400px` |
| special-content.css | C 리터럴(길이) | `.cine-seat-map` | `gap` | `8px` |
| special-content.css | C 리터럴(길이) | `.cine-seat-map` | `width` | `390px` |
| special-content.css | C 리터럴(길이) | `.cine-seat-map__screen` | `height` | `34px` |
| special-content.css | B 리터럴 fallback | `.cine-seat-map__screen` | `background` | `--ds-p-color-39252c → #39252c` |
| special-content.css | B 리터럴 fallback | `.cine-seat-map__screen` | `color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| special-content.css | C 리터럴(길이) | `.cine-seat-map__screen` | `font-size` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-seat-map__screen` | `line-height` | `18px` |
| special-content.css | B 리터럴 fallback | `.cine-seat-map__screen` | `font-weight` | `--type-weight-medium → 500` |
| special-content.css | B 리터럴 fallback | `.cine-seat-map__screen` | `letter-spacing` | `--ds-p-number-neg-0-12 → -.12` |
| special-content.css | C 리터럴(길이) | `.cine-seat-map__grid` | `gap` | `4px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end` | `gap` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end` | `width` | `390px` |
| special-content.css | B 리터럴 fallback | `.cine-cinema-end` | `color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__heading,.cine-cinema-end__credits` | `gap` | `2px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__icon` | `width` | `44px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__icon` | `height` | `44px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__icon>svg` | `width` | `32px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__icon>svg` | `height` | `32px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__title` | `font-size` | `24px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__title` | `line-height` | `32px` |
| special-content.css | B 리터럴 fallback | `.cine-cinema-end__title` | `font-weight` | `--type-weight-semibold → 600` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__title` | `letter-spacing` | `-.48px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__credits` | `gap` | `4px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__credits` | `padding` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__film` | `font-size` | `18px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__film` | `line-height` | `24px` |
| special-content.css | B 리터럴 fallback | `.cine-cinema-end__film` | `font-weight` | `--type-weight-medium → 500` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__film` | `letter-spacing` | `-.36px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__author` | `font-size` | `13px` |
| special-content.css | C 리터럴(길이) | `.cine-cinema-end__author` | `line-height` | `19px` |
| special-content.css | B 리터럴 fallback | `.cine-cinema-end__author` | `font-weight` | `--type-weight-regular → 400` |
| special-content.css | B 리터럴 fallback | `.cine-cinema-end__author` | `letter-spacing` | `--ds-p-number-neg-0-26 → -.26` |
| special-content.css | C 리터럴(색) | `.cine-cinema-end__author` | `color` | `rgba(245,235,223,.65)` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options` | `gap` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options` | `width` | `490px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options` | `height` | `474.857px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__scroll` | `gap` | `14px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__heading` | `gap` | `8px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__heading` | `min-height` | `36px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__title` | `font-size` | `14px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__title` | `line-height` | `21px` |
| special-content.css | B 리터럴 fallback | `.cine-editor-options__title` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| special-content.css | B 리터럴 fallback | `.cine-editor-options__title` | `font-weight` | `--type-weight-semibold → 600` |
| special-content.css | B 리터럴 fallback | `.cine-editor-options__title` | `letter-spacing` | `--ds-p-number-neg-0-28 → -.28` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__reset` | `width` | `36px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__reset` | `height` | `36px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__reset` | `border-radius` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__reset` | `border` | `1px` |
| special-content.css | C 리터럴(색) | `.cine-editor-options__reset` | `border` | `rgba(245,235,223,.219607843)` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__reset>svg` | `width` | `16px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__reset>svg` | `height` | `16px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__parts` | `gap` | `4px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__parts>.cine-chip` | `width` | `66px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__slots` | `gap` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__slots .cine-slot__label` | `min-height` | `41px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__reset:focus-visible,.cine-editor-options__slots>.cine-slot:focus-visible` | `outline` | `2px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-options__reset:focus-visible,.cine-editor-options__slots>.cine-slot:focus-visible` | `outline-offset` | `2px` |
| special-content.css | C 리터럴(길이) | `.cine-list-editor__preview` | `gap` | `12px` |
| special-content.css | C 리터럴(길이) | `.cine-editor-preview__image` | `width` | `206px` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-front` | `gap` | `4.142cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-front` | `min-height` | `138.08cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-front` | `padding` | `5.407cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-front` | `padding` | `5.678cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-front` | `padding` | `6.489cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-front` | `border-radius` | `6.489cqw` |
| special-list.css | C 리터럴(색) | `.cine-special-media__card-front` | `background` | `#fff` |
| special-list.css | C 리터럴(색) | `.cine-special-media__card-front` | `color` | `#141414` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-header` | `gap` | `2cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-header` | `min-height` | `7.407cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__serial` | `font` | `6.218cqw` |
| special-list.css | B 리터럴 fallback | `.cine-special-media__card-name` | `font` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-name` | `font` | `5.407cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-name` | `font` | `6.489cqw` |
| special-list.css | B 리터럴 fallback | `.cine-special-media__stars` | `font` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__stars` | `font` | `4.596cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__facts` | `gap` | `1.1cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__facts` | `gap` | `2cqw` |
| special-list.css | B 리터럴 fallback | `.cine-special-media__facts` | `font` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__facts` | `font` | `4.055cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-back` | `gap` | `3.704cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-back` | `padding` | `8.642cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-back` | `padding` | `7.407cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-back` | `padding` | `7.407cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__card-back` | `border-radius` | `7.407cqw` |
| special-list.css | C 리터럴(색 이름) | `.cine-special-media__card-back` | `background` | `white` |
| special-list.css | C 리터럴(색) | `.cine-special-media__card-back` | `color` | `#141414` |
| special-list.css | B 리터럴 fallback | `.cine-special-media__card-back` | `font-family` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__back-title` | `font-size` | `6.173cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__back-title` | `line-height` | `9.259cqw` |
| special-list.css | B 리터럴 fallback | `.cine-special-media__back-title` | `font-weight` | `--type-weight-bold → 700` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__back-story` | `font-size` | `4.938cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__back-story` | `line-height` | `8.148cqw` |
| special-list.css | B 리터럴 fallback | `.cine-special-media__back-story` | `font-weight` | `--type-weight-regular → 400` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__photo` | `gap` | `10.1376cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__photo` | `padding` | `3.8825cqw` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__photo` | `border-radius` | `.4314cqw` |
| special-list.css | C 리터럴(색) | `.cine-special-media__photo` | `background` | `#f7f3ea` |
| special-list.css | C 리터럴(길이(화면 · 컨테이너 단위)) | `.cine-special-media__date` | `font` | `3.5735cqw` |
| special-list.css | C 리터럴(색) | `.cine-special-media__date` | `color` | `#8a7d6b` |
| special-list.css | C 리터럴(길이) | `.cine-list-module` | `gap` | `24px` |
| special-list.css | C 리터럴(길이) | `.cine-list-module` | `max-width` | `590px` |
| special-list.css | C 리터럴(길이) | `.cine-list-module__grid` | `gap` | `12px` |
| special-list.css | C 리터럴(길이) | `.cine-list-placeholder` | `min-height` | `120px` |
| special-list.css | C 리터럴(길이) | `.cine-list-placeholder` | `padding` | `24px` |
| special-list.css | C 리터럴(색) | `.cine-list-placeholder` | `color` | `#f5ebde` |
| special-list.css | B 리터럴 fallback | `.cine-list-placeholder` | `font` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| special-list.css | C 리터럴(길이) | `.cine-list-placeholder` | `font` | `13px` |
| special-list.css | C 리터럴(길이) | `.cine-list-placeholder` | `font` | `19px` |
| special-list.css | C 리터럴(길이) | `.cine-list-ticket` | `min-height` | `330px` |
| special-list.css | C 리터럴(길이) | `.cine-list-ticket` | `padding` | `10px` |
| special-list.css | C 리터럴(길이) | `.cine-list-ticket` | `border-radius` | `16px` |
| special-list.css | B 리터럴 fallback | `.cine-list-ticket` | `background` | `--ds-p-color-493238 → #493238` |
| special-list.css | C 리터럴(길이) | `.cine-list-ticket>img` | `width` | `390px` |
| special-list.css | C 리터럴(길이) | `.cine-notebook` | `gap` | `12px` |
| special-list.css | C 리터럴(길이) | `.cine-notebook__tabs` | `gap` | `20px` |
| special-list.css | C 리터럴(길이) | `.cine-notebook__tabs` | `min-height` | `40px` |
| special-list.css | B 리터럴 fallback | `.cine-notebook__tabs` | `border-bottom` | `--ds-p-color-f5ebdf → #f5ebdf` |
| special-list.css | C 리터럴(길이) | `.cine-notebook__tabs` | `border-bottom` | `1px` |
| special-list.css | C 리터럴(길이) | `.cine-notebook__rows` | `gap` | `18px` |
| special-list.css | C 리터럴(길이) | `.cine-notebook__rows` | `padding` | `2px` |
| special-list.css | C 리터럴(길이) | `.cine-notebook__rows` | `padding` | `8px` |
| special-list.css | C 리터럴(길이) | `.cine-dialog-frame[data-list-width="640"]` | `max-width` | `640px` |
| special-list.css | C 리터럴(길이) | `.cine-dialog-frame[data-list-width="800"]` | `max-width` | `800px` |
| special-list.css | C 리터럴(길이) | `.cine-list-frame__body` | `max-height` | `561px` |
| special-list.css | C 리터럴(길이) | `.cine-list-frame__footer` | `padding-top` | `16px` |
| special-list.css | C 리터럴(길이) | `.cine-list-editor` | `grid-template-columns` | `236px` |
| special-list.css | C 리터럴(길이) | `.cine-list-editor` | `gap` | `24px` |
| special-list.css | C 리터럴(길이) | `.cine-list-editor__preview` | `min-height` | `500px` |
| special-list.css | C 리터럴(길이) | `.cine-list-editor__preview` | `padding` | `16px` |
| special-list.css | C 리터럴(길이) | `.cine-list-editor__preview` | `padding` | `10px` |
| special-list.css | C 리터럴(길이) | `.cine-list-editor__preview` | `border-radius` | `16px` |
| special-list.css | B 리터럴 fallback | `.cine-list-editor__preview` | `background` | `--ds-p-color-39252c → #39252c` |
| world-feedback.css | B 리터럴 fallback | `.cine-overlay,.cine-overlay__stack,.cine-npc-menu,.cine-npc-choice,.cine-nameplate, .cine-self-badge,.cine-speech,.cine-tooltip,.cine-notice-toast,.cine-guide, .cine-gift,.cine-gift-body,.cine-gift-control,.cine-editor-chip,.cine-editor-palette` | `font-family` | `--type-family-ui → 'Noto Sans KR',sans-serif` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay` | `padding` | `20px` |
| world-feedback.css | B 리터럴 fallback | `.cine-overlay` | `color` | `--ds-p-color-f6f0ea → #f6f0ea` |
| world-feedback.css | C 리터럴(색) | `.cine-overlay::before` | `background` | `rgba(16,8,12,.6392156863)` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay::before` | `backdrop-filter` | `5px` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay::before` | `-webkit-backdrop-filter` | `5px` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__stack` | `gap` | `24px` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__stack` | `width` | `400px` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__title` | `font-size` | `20px` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__title` | `line-height` | `30px` |
| world-feedback.css | B 리터럴 fallback | `.cine-overlay__title` | `font-weight` | `--type-weight-semibold → 600` |
| world-feedback.css | C 리터럴(색) | `.cine-overlay__art` | `background` | `rgba(245,235,223,.1)` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__copy` | `gap` | `4px` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__item` | `font-size` | `17px` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__item` | `line-height` | `24px` |
| world-feedback.css | B 리터럴 fallback | `.cine-overlay__item` | `font-weight` | `--type-weight-medium → 500` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__caption` | `font-size` | `14px` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__caption` | `line-height` | `21px` |
| world-feedback.css | B 리터럴 fallback | `.cine-overlay__caption` | `font-weight` | `--type-weight-regular → 400` |
| world-feedback.css | C 리터럴(길이) | `.cine-overlay__actions` | `gap` | `8px` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-menu` | `width` | `150px` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-menu` | `padding` | `6px` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-menu` | `border-radius` | `16px` |
| world-feedback.css | C 리터럴(색) | `.cine-npc-menu` | `background` | `rgba(46,26,32,.42)` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-menu` | `border` | `1px` |
| world-feedback.css | C 리터럴(색) | `.cine-npc-menu` | `border` | `rgba(255,255,255,.18)` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-menu` | `box-shadow` | `1px` |
| world-feedback.css | C 리터럴(색) | `.cine-npc-menu` | `box-shadow` | `rgba(255,255,255,.22)` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-menu` | `box-shadow` | `8px` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-menu` | `box-shadow` | `24px` |
| world-feedback.css | C 리터럴(색) | `.cine-npc-menu` | `box-shadow` | `rgba(0,0,0,.28)` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-menu` | `backdrop-filter` | `18px` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-menu` | `-webkit-backdrop-filter` | `18px` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-choice` | `min-height` | `32px` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-choice` | `padding` | `12px` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-choice` | `border-radius` | `8px` |
| world-feedback.css | B 리터럴 fallback | `.cine-npc-choice` | `color` | `--ds-p-color-f5ebdf → #f5ebdf` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-choice` | `font-size` | `14px` |
| world-feedback.css | C 리터럴(길이) | `.cine-npc-choice` | `line-height` | `22px` |
| world-feedback.css | B 리터럴 fallback | `.cine-npc-choice` | `font-weight` | `--type-weight-regular → 400` |
| world-feedback.css | B 리터럴 fallback | `.cine-npc-choice` | `letter-spacing` | `--ds-p-number-neg-0-28 → -.28` |
| world-feedback.css | C 리터럴(색) | `.cine-npc-choice[data-role="farewell"]` | `color` | `rgba(245,235,223,.65)` |
| world-feedback.css | C 리터럴(색) | `@media(hover:hover) » .cine-npc-choice:hover` | `background` | `rgba(245,235,223,.12)` |
| world-feedback.css | C 리터럴(색) | `[data-cine-preview] .cine-npc-choice[data-preview-state="hover"]` | `background` | `rgba(245,235,223,.12)` |
| world-feedback.css | C 리터럴(길이) | `.cine-nameplate` | `gap` | `6px` |
| world-feedback.css | C 리터럴(길이) | `.cine-nameplate` | `min-height` | `27px` |
| world-feedback.css | C 리터럴(길이) | `.cine-nameplate` | `padding` | `8px` |
| world-feedback.css | C 리터럴(길이) | `.cine-nameplate` | `border-radius` | `999px` |
| world-feedback.css | C 리터럴(색) | `.cine-nameplate` | `background` | `rgba(42,20,28,.8784313725)` |
| world-feedback.css | C 리터럴(색 이름) | `.cine-nameplate` | `color` | `white` |
| world-feedback.css | C 리터럴(길이) | `.cine-nameplate` | `font-size` | `12px` |
| world-feedback.css | C 리터럴(길이) | `.cine-nameplate` | `line-height` | `18px` |
| world-feedback.css | B 리터럴 fallback | `.cine-nameplate` | `font-weight` | `--type-weight-medium → 500` |
| world-feedback.css | B 리터럴 fallback | `.cine-nameplate` | `letter-spacing` | `--ds-p-number-neg-0-12 → -.12` |
| world-feedback.css | C 리터럴(길이) | `.cine-self-badge` | `width` | `19px` |
| world-feedback.css | C 리터럴(길이) | `.cine-self-badge` | `height` | `19px` |
| world-feedback.css | C 리터럴(길이) | `.cine-self-badge` | `border-radius` | `999px` |
| world-feedback.css | C 리터럴(색) | `.cine-self-badge` | `background` | `#edd1cd` |
| world-feedback.css | C 리터럴(색) | `.cine-self-badge` | `color` | `#2a141c` |
| world-feedback.css | C 리터럴(길이) | `.cine-self-badge` | `font-size` | `10px` |
| world-feedback.css | C 리터럴(길이) | `.cine-self-badge` | `line-height` | `14px` |
| world-feedback.css | B 리터럴 fallback | `.cine-self-badge` | `font-weight` | `--type-weight-bold → 700` |
| world-feedback.css | C 리터럴(길이) | `.cine-self-badge` | `letter-spacing` | `-.1px` |
| world-feedback.css | C 리터럴(길이) | `.cine-speech` | `min-height` | `42px` |
| world-feedback.css | C 리터럴(길이) | `.cine-speech` | `padding` | `7px` |
| world-feedback.css | C 리터럴(길이) | `.cine-speech` | `padding` | `11px` |
| world-feedback.css | C 리터럴(길이) | `.cine-speech` | `border-radius` | `11px` |
| world-feedback.css | C 리터럴(색) | `.cine-speech` | `background` | `#fff` |
| world-feedback.css | C 리터럴(색) | `.cine-speech` | `color` | `#2a1418` |
| world-feedback.css | C 리터럴(길이) | `.cine-speech` | `font-size` | `15px` |
| world-feedback.css | C 리터럴(길이) | `.cine-speech` | `line-height` | `20px` |
| world-feedback.css | B 리터럴 fallback | `.cine-speech` | `font-weight` | `--type-weight-regular → 400` |
| world-feedback.css | C 리터럴(길이) | `.cine-tooltip` | `min-height` | `32px` |
| world-feedback.css | C 리터럴(길이) | `.cine-tooltip` | `padding` | `12px` |
| world-feedback.css | C 리터럴(길이) | `.cine-tooltip` | `gap` | `8px` |
| world-feedback.css | C 리터럴(길이) | `.cine-tooltip` | `border-radius` | `999px` |
| world-feedback.css | C 리터럴(색) | `.cine-tooltip` | `background` | `#141414` |
| world-feedback.css | C 리터럴(색) | `.cine-tooltip` | `color` | `#fff` |
| world-feedback.css | C 리터럴(길이) | `.cine-tooltip` | `font-size` | `14px` |
| world-feedback.css | C 리터럴(길이) | `.cine-tooltip` | `line-height` | `18px` |
| world-feedback.css | B 리터럴 fallback | `.cine-tooltip` | `font-weight` | `--type-weight-medium → 500` |
| world-feedback.css | B 리터럴 fallback | `.cine-tooltip` | `letter-spacing` | `--ds-p-number-neg-0-28 → -.28` |
| world-feedback.css | C 리터럴(길이) | `.cine-tooltip` | `box-shadow` | `2px` |
| world-feedback.css | C 리터럴(길이) | `.cine-tooltip` | `box-shadow` | `20px` |
| world-feedback.css | C 리터럴(색) | `.cine-tooltip` | `box-shadow` | `rgba(0,0,0,.08)` |
| world-feedback.css | C 리터럴(길이) | `.cine-notice-toast` | `min-height` | `44px` |
| world-feedback.css | C 리터럴(길이) | `.cine-notice-toast` | `padding` | `10px` |
| world-feedback.css | C 리터럴(길이) | `.cine-notice-toast` | `padding` | `20px` |
| world-feedback.css | C 리터럴(길이) | `.cine-notice-toast` | `border-radius` | `999px` |
| world-feedback.css | C 리터럴(색 이름) | `.cine-notice-toast` | `background` | `white` |
| world-feedback.css | C 리터럴(색) | `.cine-notice-toast` | `color` | `#281219` |
| world-feedback.css | C 리터럴(길이) | `.cine-notice-toast` | `font-size` | `16px` |
| world-feedback.css | C 리터럴(길이) | `.cine-notice-toast` | `line-height` | `24px` |
| world-feedback.css | B 리터럴 fallback | `.cine-notice-toast` | `font-weight` | `--type-weight-medium → 500` |
| world-feedback.css | C 리터럴(길이) | `.cine-notice-toast` | `letter-spacing` | `-.32px` |
| world-feedback.css | C 리터럴(길이) | `.cine-notice-toast` | `box-shadow` | `2px` |
| world-feedback.css | C 리터럴(길이) | `.cine-notice-toast` | `box-shadow` | `20px` |
| world-feedback.css | C 리터럴(색) | `.cine-notice-toast` | `box-shadow` | `rgba(0,0,0,.08)` |
| world-feedback.css | C 리터럴(길이) | `.cine-guide` | `width` | `190px` |
| world-feedback.css | C 리터럴(길이) | `.cine-guide` | `height` | `47px` |
| world-feedback.css | C 리터럴(길이) | `.cine-guide` | `padding-top` | `10px` |
| world-feedback.css | C 리터럴(색 이름) | `.cine-guide` | `color` | `white` |
| world-feedback.css | C 리터럴(길이) | `.cine-guide` | `font-size` | `13px` |
| world-feedback.css | C 리터럴(길이) | `.cine-guide` | `line-height` | `19px` |
| world-feedback.css | B 리터럴 fallback | `.cine-guide` | `font-weight` | `--type-weight-regular → 400` |
| world-feedback.css | B 리터럴 fallback | `.cine-guide` | `letter-spacing` | `--ds-p-number-neg-0-26 → -.26` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift` | `width` | `260px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift` | `padding-bottom` | `9.8px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift::after` | `width` | `14px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift::after` | `height` | `14px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift::after` | `left` | `32px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift::after` | `bottom` | `2.9px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift::after` | `border-radius` | `2px` |
| world-feedback.css | C 리터럴(색) | `.cine-gift::after` | `background` | `#f0d5d6` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-body` | `width` | `260px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-body` | `min-height` | `42px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-body` | `padding` | `14px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-body` | `border-radius` | `24px` |
| world-feedback.css | C 리터럴(색) | `.cine-gift-body` | `background` | `#f0d5d6` |
| world-feedback.css | B 리터럴 fallback | `.cine-gift-body` | `color` | `--ds-p-color-542932 → #542932` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-body__text` | `font-size` | `15px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-body__text` | `line-height` | `22px` |
| world-feedback.css | B 리터럴 fallback | `.cine-gift-body__text` | `font-weight` | `--type-weight-medium → 500` |
| world-feedback.css | B 리터럴 fallback | `.cine-gift-body__text` | `letter-spacing` | `--ds-p-number-neg-0-3 → -.3` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-control` | `width` | `36px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-control` | `height` | `36px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-control` | `padding` | `6px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-control` | `border-radius` | `8px` |
| world-feedback.css | B 리터럴 fallback | `.cine-gift-control` | `color` | `--ds-p-color-542932 → #542932` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-control` | `font-size` | `13px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-control` | `line-height` | `19px` |
| world-feedback.css | B 리터럴 fallback | `.cine-gift-control` | `font-weight` | `--type-weight-medium → 500` |
| world-feedback.css | B 리터럴 fallback | `.cine-gift-control` | `letter-spacing` | `--ds-p-number-neg-0-26 → -.26` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-control[data-kind="dismiss"]` | `width` | `28px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-control>svg` | `width` | `16px` |
| world-feedback.css | C 리터럴(길이) | `.cine-gift-control>svg` | `height` | `16px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip` | `width` | `44px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip` | `height` | `44px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip` | `border-radius` | `12px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip` | `padding` | `4px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip__swatch` | `width` | `36px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip__swatch` | `height` | `36px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip__swatch` | `border-radius` | `7px` |
| world-feedback.css | A 미정의 var | `.cine-editor-chip__swatch` | `background` | `--chip-color` |
| world-feedback.css | B 리터럴 fallback | `.cine-editor-chip__swatch` | `background` | `--chip-color → transparent` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip[data-kind="none"] .cine-editor-chip__swatch` | `border` | `1px` |
| world-feedback.css | C 리터럴(색) | `.cine-editor-chip[data-kind="none"] .cine-editor-chip__swatch` | `border` | `#c6b6b8` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip__swatch>svg` | `width` | `20px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip__swatch>svg` | `height` | `20px` |
| world-feedback.css | B 리터럴 fallback | `.cine-editor-chip[aria-pressed="true"]` | `box-shadow` | `--ds-p-color-f5ebdf → #f5ebdf` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-chip[aria-pressed="true"]` | `box-shadow` | `1px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-palette` | `gap` | `5px` |
| world-feedback.css | C 리터럴(길이) | `.cine-editor-palette` | `width` | `490px` |
| world-feedback.css | B 리터럴 fallback | `:is(.cine-npc-choice,.cine-gift-control,.cine-editor-chip):focus-visible` | `outline` | `--ds-p-color-f5ebdf → #f5ebdf` |
| world-feedback.css | C 리터럴(길이) | `:is(.cine-npc-choice,.cine-gift-control,.cine-editor-chip):focus-visible` | `outline` | `2px` |
| world-feedback.css | C 리터럴(길이) | `:is(.cine-npc-choice,.cine-gift-control,.cine-editor-chip):focus-visible` | `outline-offset` | `2px` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-color-542932` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-color-e5d7c6` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-color-f5ebdf33` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-neg-0-28` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-neg-0-12` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-neg-0-26` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-color-f6f0ea` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-32` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-color-39252c` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-24` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-12` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-16` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-4` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-20` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-neg-0-5` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-14` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-8` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-28` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-6` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-15` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-22` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-neg-0-3` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-18` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-36` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-999` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-13` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-19` |
| (Master 전체) | H Master 바인딩 밖 토큰 | `(Master CSS 전체)` | `-` | `--ds-p-number-neg-0-1` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `control/height/36` | `--ds-dim-control-height-36` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `control/inset-x/6` | `--ds-dim-control-inset-x-6` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `control/inset-y/0` | `--ds-dim-control-inset-y-0` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `control/radius/pill` | `--ds-dim-control-radius-pill` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `control/gap/0` | `--ds-dim-control-gap-0` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/size/12` | `--type-size-12` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/line-height/18` | `--type-line-height-18` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/editor/line-chip` | `--ds-color-semantic-editor-line-chip` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/chip/line-selected` | `--ds-color-semantic-chip-line-selected` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/cream` | `--cine-cream` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/npc-muted` | `--cine-npc-muted` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `stroke/width/1` | `--stroke-width-1` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `control/radius/8` | `--ds-dim-control-radius-8` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/size/13` | `--type-size-13` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/line-height/19` | `--ds-type-semantic-line-height-19` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/burgundy` | `--ds-color-semantic-burgundy` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/modal-ink` | `--cine-modal-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/modal-muted` | `--ds-color-semantic-modal-muted` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/note-tab-padding-x` | `--size-note-tab-padding-x` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/note-tab-padding-top` | `--size-note-tab-padding-top` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/note-tab-padding-bottom` | `--size-note-tab-padding-bottom` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/note-tab-underline` | `--size-note-tab-underline` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/tab-width` | `--size-tab-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/0` | `--spacing-0` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/modal-secondary` | `--cine-modal-secondary` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/inventory-tab-gap` | `--size-inventory-tab-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/inventory-tab-padding` | `--size-inventory-tab-padding` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/inventory-tabbar-radius` | `--size-inventory-tabbar-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `collection/tabs-width` | `--collection-tabs-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/inventory-bag-tabs/width-590` | `--size-inventory-bag-tabs-width-590` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `control/radius/12` | `--ds-dim-control-radius-12` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/line-height/21` | `--type-line-height-21` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/border/cream-30` | `--color-border-cream-30` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/feedback/error` | `--ds-color-semantic-feedback-error` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/feedback/quiz-correct-bg` | `--ds-color-semantic-feedback-quiz-correct-bg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/feedback/quiz-correct-ink` | `--ds-color-semantic-feedback-quiz-correct-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `color/f5ebdf4d` | `--ds-color-color-f5ebdf4d` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/size/10` | `--type-size-10` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/line-height/14` | `--type-line-height-14` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/text/on-light` | `--ds-color-semantic-text-on-light` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/seat/taken` | `--ds-color-semantic-seat-taken` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `ephemera/primitive/cream` | `--cinema-cream` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `primary/950` | `--ds-pal-primary-950` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/12` | `--spacing-12` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/row/hover` | `--ds-color-semantic-row-hover` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/list-row-gap` | `--cine-size-list-row-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/list-row-padding-x` | `--cine-size-list-row-padding-x` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/list-row-padding-y` | `--ds-dim-size-list-row-padding-y` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-control-radius` | `--cine-size-modal-control-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-list-row/width-320` | `--size-modal-list-row-width-320` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-list-row/height-58` | `--size-modal-list-row-height-58` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/height-sm` | `--ds-rsp-button-height-sm` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/radius-rounded` | `--ds-rsp-button-radius-rounded` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `icon-button/size-sm` | `--ds-rsp-icon-button-size-sm` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/padding-x-sm` | `--ds-rsp-button-padding-x-sm` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/font-size-sm` | `--ds-rsp-button-font-size-sm` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/line-height-sm` | `--ds-rsp-button-line-height-sm` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/gap` | `--ds-rsp-button-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/primary/bg` | `--ds-surface-button-primary-bg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/primary/ink` | `--ds-surface-button-primary-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/bubble-bg` | `--cine-bubble-bg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/size/14` | `--type-size-14` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/hud-line` | `--cine-hud-line` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/npc-ink` | `--cine-npc-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `secondary/600` | `--ds-pal-secondary-600` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-button-radius` | `--cine-modal-button-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `review/form-padding` | `--review-form-padding` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/effect/color/000000-28` | `--effect-color-000000-28` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/foundation/141414-100` | `--color-foundation-141414-100` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/media/photo-paper` | `--ds-color-semantic-media-photo-paper` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `avatar-editor/fg` | `--ds-color-avatar-editor-fg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `radius/2` | `--radius-2` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `effect/offset/0` | `--effect-offset-0` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `effect/spread/0` | `--effect-spread-0` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `effect/blur/24` | `--effect-blur-24` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `effect/offset/8` | `--effect-offset-8` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/border` | `--ds-rsp-modal-border` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/height-md` | `--ds-rsp-button-height-md` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/padding-x-md` | `--ds-rsp-button-padding-x-md` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/secondary/bg` | `--ds-surface-button-secondary-bg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/tracking/12` | `--type-tracking-12` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/size/11` | `--type-size-11` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/inventory-label` | `--color-inventory-label` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/line-height/16` | `--ds-type-semantic-line-height-16` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/action/delete-surface` | `--ds-color-semantic-action-delete-surface` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/action/delete-line` | `--ds-color-semantic-action-delete-line` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/action/delete-ink` | `--ds-color-semantic-action-delete-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/inventory-slot-radius` | `--size-inventory-slot-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/inventory-label-gap` | `--size-inventory-label-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `inventory/top-padding` | `--inventory-top-padding` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `inventory/side-padding` | `--inventory-side-padding` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `inventory/bottom-padding` | `--inventory-bottom-padding` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/header-gap` | `--ds-rsp-modal-header-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/title-size` | `--ds-rsp-modal-title-size` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/title-line-height` | `--ds-rsp-modal-title-line-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/description-line-height` | `--ds-rsp-modal-description-line-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/title-gap` | `--ds-rsp-modal-title-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/header-close-gap` | `--ds-rsp-modal-header-close-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/close-size` | `--ds-rsp-modal-close-size` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-icon-stroke` | `--cine-hud-icon-stroke` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/button-gap` | `--ds-rsp-modal-button-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/footer-padding-top` | `--ds-rsp-modal-footer-padding-top` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/button-font-size` | `--ds-rsp-modal-button-font-size` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/button-line-height` | `--ds-rsp-modal-button-line-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/secondary/ink` | `--ds-surface-button-secondary-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/height-xl` | `--ds-rsp-button-height-xl` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/padding-x-xl` | `--ds-rsp-button-padding-x-xl` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/body-gap-tight` | `--ds-rsp-modal-body-gap-tight` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-radius` | `--cine-modal-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/padding-top` | `--ds-rsp-modal-padding-top` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/padding-bottom` | `--modal-padding-bottom` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/padding-x-이전` | `--modal-padding-x` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/line-height/22` | `--type-line-height-22` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/size/15` | `--type-size-15` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-width` | `--cine-modal-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-padding` | `--cine-modal-padding` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-button-gap` | `--cine-modal-button-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-close` | `--size-modal-close` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/alert-body-button-gap` | `--size-alert-body-button-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/6` | `--spacing-6` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/24` | `--spacing-24` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/height-lg` | `--ds-rsp-button-height-lg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/radius-pill` | `--ds-rsp-button-radius-pill` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/padding-x-lg` | `--ds-rsp-button-padding-x-lg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/outline/line` | `--ds-surface-button-outline-line` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/size/24` | `--type-size-24` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/size/18` | `--type-size-18` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/line-height/32` | `--type-line-height-32` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/line-height/24` | `--ds-type-semantic-line-height-24` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/14` | `--spacing-14` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/8` | `--spacing-8` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/4` | `--spacing-4` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/2` | `--spacing-2` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/cinema-end-content/width-390` | `--size-cinema-end-content-width-390` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `layout/grid-gap` | `--ds-rsp-layout-grid-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `list/slot-max-width` | `--ds-rsp-list-slot-max-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `avatar-controls/GAP/24` | `--avatar-gap-24` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/text/slot-placeholder` | `--ds-color-semantic-text-slot-placeholder` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `detail-media/artwork/ticket/area-width` | `--ds-rsp-detail-media-artwork-ticket-area-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `detail-media/artwork/ticket/area-height` | `--ds-rsp-detail-media-artwork-ticket-area-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `detail-media/artwork/ticket/source-width` | `--ds-rsp-detail-media-artwork-ticket-source-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `detail-media/artwork/ticket/source-height` | `--ds-rsp-detail-media-artwork-ticket-source-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/ticket-ink` | `--color-ticket-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/npc-radius` | `--cine-npc-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/body-gap` | `--ds-rsp-modal-body-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/note-tab-gap` | `--size-note-tab-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/note-tab-divider` | `--size-note-tab-divider` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/note-tab-after-gap-delta` | `--size-note-tab-after-gap-delta` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/padding-x` | `--ds-rsp-modal-padding-x` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/padding-y` | `--ds-rsp-modal-padding-y` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/body-bottom` | `--ds-rsp-modal-body-bottom` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/radius` | `--ds-rsp-modal-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/border-width` | `--ds-rsp-modal-border-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/background` | `--ds-rsp-modal-background` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/inventory-height` | `--size-inventory-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/width-xl` | `--modal-width-640-358` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `input/height` | `--ds-rsp-input-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `input/radius` | `--ds-rsp-input-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `input/border-width` | `--ds-rsp-input-border-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `editor/slot-width` | `--ds-rsp-editor-slot-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/editor/line-field` | `--ds-color-semantic-editor-line-field` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `editor/width` | `--editor-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `editor/controls-gap` | `--editor-controls-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `radius/10` | `--radius-10` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `radius/16` | `--radius-16` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/10` | `--spacing-10` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/16` | `--spacing-16` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/font-size-md` | `--ds-rsp-button-font-size-md` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/line-height-md` | `--ds-rsp-button-line-height-md` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `support/600` | `--ds-pal-support-600` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/collection-tab-padding-x` | `--ds-dim-size-collection-tab-padding-x` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `inventory/header-padding-x` | `--inventory-header-padding-x` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/20` | `--spacing-20` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `modal/media-height-220-160` | `--modal-media-height-220-160` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `ticket/box-office-artwork-width` | `--ticket-box-office-artwork-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/28` | `--spacing-28` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `viewport/padding-top` | `--ds-ovg-viewport-padding-top` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `viewport/padding-bottom` | `--ds-ovg-viewport-padding-bottom` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `viewport/padding-x` | `--ds-ovg-viewport-padding-x` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `content/padding-top` | `--ds-ovg-content-padding-top` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `button/outline/ink` | `--ds-surface-button-outline-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `detail-media/ratio/1-1/width` | `--ds-rsp-detail-media-ratio-1-1-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `detail-media/ratio/1-1/height` | `--ds-rsp-detail-media-ratio-1-1-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/text/on-dark` | `--ds-color-semantic-text-on-dark` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/overlay/close-surface` | `--ds-color-semantic-overlay-close-surface` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/overlay/close-ink` | `--ds-color-semantic-overlay-close-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `avatar-controls/GAP/0` | `--avatar-gap-0` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/detail-backdrop` | `--cine-detail-backdrop` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `overlay/caption/max-width` | `--ds-rsp-overlay-caption-max-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/overlay-actions-gap` | `--ds-dim-size-overlay-actions-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/overlay-pov-close-size` | `--ds-dim-size-overlay-pov-close-size` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/effect/color/ffffff-22` | `--effect-color-ffffff-22` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/liquid/surface` | `--ds-color-semantic-liquid-surface` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/liquid/line` | `--ds-color-semantic-liquid-line` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-height` | `--cine-hud-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-item-height` | `--cine-hud-item-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-radius` | `--cine-hud-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-item-radius` | `--cine-hud-item-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-padding` | `--cine-hud-padding` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-gap` | `--cine-hud-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-icon` | `--cine-hud-icon` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `effect/blur/18` | `--effect-blur-18` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `effect/blur/0` | `--effect-blur-0` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `effect/offset/1` | `--effect-offset-1` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/wine` | `--cine-wine` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/hud-hover` | `--cine-hud-hover` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/tracking/13` | `--type-tracking-13` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/pill-radius` | `--cine-pill-radius` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-channel/width-112` | `--size-hud-channel-width-112` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-control-height` | `--size-hud-control-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/tracking/11` | `--type-tracking-11` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/hud-selected-overlay` | `--color-hud-selected-overlay` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `radius/11` | `--radius-11` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-channel-option/width-136` | `--size-hud-channel-option-width-136` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-channel-option/height-40` | `--size-hud-channel-option-height-40` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/hud-channel-dropdown/width-144` | `--size-hud-channel-dropdown-width-144` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/action/emphasis-hover` | `--color-action-emphasis-hover` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/action/emphasis-pressed` | `--color-action-emphasis-pressed` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/liquid/ink` | `--ds-color-semantic-liquid-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/liquid/hover` | `--ds-color-semantic-liquid-hover` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/liquid/pressed` | `--ds-color-semantic-liquid-pressed` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/liquid/selected` | `--ds-color-semantic-liquid-selected` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `opacity/action/disabled` | `--opacity-action-disabled` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `opacity/action/emphasis` | `--opacity-action-emphasis` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/npc-hover` | `--cine-npc-hover` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/npc-choice-row/width` | `--ds-dim-size-npc-choice-row-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/npc-choice-row/height` | `--ds-dim-size-npc-choice-row-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/npc-choice-row/padding-x` | `--ds-dim-size-npc-choice-row-padding-x` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/npc-padding` | `--cine-npc-padding` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/npc-choice-menu/width-150` | `--size-npc-choice-menu-width-150` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/nameplate-bg` | `--cine-nameplate-bg` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/nameplate-ink` | `--cine-nameplate-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/nameplate-self` | `--cine-nameplate-self` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/nameplate-self-ink` | `--cine-nameplate-self-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/nameplate-height` | `--cine-nameplate-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/nameplate-padding-right` | `--cine-nameplate-padding-right` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/nameplate-self-size` | `--cine-nameplate-self-size` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/nameplate-self-gap` | `--cine-nameplate-self-gap` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/bubble/ink` | `--ds-color-semantic-bubble-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/action-height` | `--cine-action-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/effect/color/000000-8` | `--effect-color-000000-8` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/tooltip/shortcut-ink` | `--ds-color-semantic-tooltip-shortcut-ink` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `effect/blur/20` | `--effect-blur-20` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `effect/offset/2` | `--effect-offset-2` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/tooltip-height` | `--size-tooltip-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `control/inset-x/0` | `--ds-dim-control-inset-x-0` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/size/16` | `--type-size-16` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/hud-glass-surface` | `--color-hud-glass-surface` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/border/glass-white-22` | `--color-border-glass-white-22` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/gift-surface` | `--color-gift-surface` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/modal-button-height` | `--cine-modal-button-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `radius/24` | `--radius-24` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `spacing/32` | `--spacing-32` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `size/notification-gift-body/width-260` | `--size-notification-gift-body-width-260` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/border/c6b6b8-100` | `--color-border-c6b6b8-100` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `semantic/editor/reset-line` | `--ds-color-semantic-editor-reset-line` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `editor/color-chip-width` | `--editor-color-chip-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `editor/color-chip-height` | `--editor-color-chip-height` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `radius/7` | `--radius-7` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `editor/color-chip-gap` | `--ds-rsp-editor-color-chip-gap` |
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
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `editor/part-chip-width` | `--ds-rsp-editor-part-chip-width` |
| (Master 전체) | I Master 바인딩 미사용 | `(Master CSS 전체)` | `editor/chip-gap` | `--editor-chip-gap` |
| (Master 전체) | J Basic 재사용 부족 | `(Master CSS 전체)` | `Figma 직접 인스턴스 37` | `Basic 클래스 사용 7` |
