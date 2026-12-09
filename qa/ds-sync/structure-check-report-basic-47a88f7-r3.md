# 구조 검사 결과 (1·2차) — button.css · input.css · icon-button.css 전용

- 대상: `ui545/components` (PR #24 47a88f7) + 토큰 0370c14(PR #26 병합) 부품 CSS 3개, 토큰 정의 1446개(`ui545/tokens/tokens.css`)
- 위반 합계(A·B·C·F·G·H·I·J): **252건** · 예외 처리 0건

| 파일 | 선언 | A 미정의 var | B 리터럴 fallback | C 디자인 리터럴 | F 바인딩 밖 토큰 | G 바인딩 미사용 | D 값 이름 primitive 참조(참고) | E Basic 클래스 사용(참고) |
|---|---|---|---|---|---|---|---|---|
| button.css | 92 | 0 | 34 | 13 | 23 | 38 | 31 | — |
| icon-button.css | 80 | 0 | 15 | 20 | 12 | 20 | 15 | — |
| input.css | 66 | 0 | 30 | 6 | 17 | 24 | 25 | — |
| **합계** | 238 | 0 | 79 | 39 | 52 | 82 | 71 | 0 |

- input.css: 비표시 메타데이터 변수 1개(칠해지지 않는 컨테이너의 바인딩 — 판정 제외, 통과 아님) VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885
종류별: B 리터럴 fallback 79 · C 리터럴(색) 20 · C 리터럴(길이) 14 · F 바인딩 밖 토큰 52 · G 바인딩 미사용 82 · C 리터럴(숫자) 5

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
