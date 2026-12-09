# 구조 검사 결과 (1·2차) — button.css · input.css · icon-button.css 전용

- 대상: `ui545/components` (13-A 작업본) 부품 CSS 3개, 토큰 정의 1446개(`ui545/tokens/tokens.css`)
- 위반 합계(A·B·C·F·G·H·I·J): **34건** · 예외 처리 0건

| 파일 | 선언 | A 미정의 var | B 리터럴 fallback | C 디자인 리터럴 | F 바인딩 밖 토큰 | G 바인딩 미사용 | D 값 이름 primitive 참조(참고) | E Basic 클래스 사용(참고) |
|---|---|---|---|---|---|---|---|---|
| button.css | 94 | 0 | 0 | 5 | 2 | 0 | 1 | — |
| icon-button.css | 91 | 0 | 0 | 14 | 5 | 0 | 0 | — |
| input.css | 71 | 0 | 0 | 6 | 2 | 0 | 0 | — |
| **합계** | 256 | 0 | 0 | 25 | 9 | 0 | 1 | 0 |

- input.css: 비표시 메타데이터 변수 1개(칠해지지 않는 컨테이너의 바인딩 — 판정 제외, 통과 아님) VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885
종류별: C 리터럴(길이) 20 · F 바인딩 밖 토큰 9 · C 리터럴(숫자) 5

## F 바인딩 밖 토큰이 쓰인 자리

| 파일 | 토큰 | 선택자 | 속성 |
|---|---|---|---|
| button.css | `--type-weight-medium` | `.cine-btn` | `--cine-btn-weight` |
| button.css | `--ds-p-color-f5ebdf` | `.cine-btn:focus-visible` | `outline` |
| icon-button.css | `--cine-cream` | `.cine-icon-btn` | `--ib-ink` |
| icon-button.css | `--cine-hud-icon-stroke` | `.cine-icon-btn` | `--ib-stroke` |
| icon-button.css | `--ds-color-semantic-action-delete-ink` | `.cine-icon-btn[data-style="danger"]` | `--ib-ink` |
| icon-button.css | `--opacity-action-disabled` | `.cine-icon-btn:disabled,[data-cine-preview] .cine-icon-btn:disabled` | `--ib-opacity` |
| icon-button.css | `--opacity-action-disabled` | `.cine-icon-hit:disabled > .cine-icon-btn` | `--ib-opacity` |
| icon-button.css | `--ds-rsp-icon-button-hit-area` | `.cine-icon-hit` | `width` |
| icon-button.css | `--ds-rsp-icon-button-hit-area` | `.cine-icon-hit` | `height` |
| input.css | `--type-family-ui` | `.cine-input,.cine-name-field` | `font-family` |
| input.css | `--type-tracking-14` | `.cine-input,.cine-name-field` | `letter-spacing` |

## 위반 목록

| 파일 | 종류 | 선택자 | 속성 | 값 |
|---|---|---|---|---|
| button.css | C 리터럴(길이) | `.cine-btn[data-size="xlarge"]` | `--cine-btn-spacing` | `-.3px` |
| button.css | C 리터럴(길이) | `.cine-btn:focus-visible` | `outline` | `2px` |
| button.css | C 리터럴(길이) | `.cine-btn:focus-visible` | `outline-offset` | `2px` |
| button.css | C 리터럴(길이) | `.cine-btn__icon` | `width` | `18px` |
| button.css | C 리터럴(길이) | `.cine-btn__icon` | `height` | `18px` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--type-weight-medium` |
| button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-p-color-f5ebdf` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn` | `--ib-icon` | `18px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn` | `--ib-border` | `1px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn[data-style="plain"]` | `--ib-icon` | `22px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn[data-style="danger"]` | `--ib-icon` | `16px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn[data-style="danger"]` | `--ib-stroke` | `1px` |
| icon-button.css | C 리터럴(숫자) | `@media (hover:hover) » .cine-icon-btn[data-style="danger"]:not(:disabled):hover` | `--ib-opacity` | `.85` |
| icon-button.css | C 리터럴(숫자) | `[data-cine-preview] .cine-icon-btn[data-style="danger"][data-preview-state="hover"]` | `--ib-opacity` | `.85` |
| icon-button.css | C 리터럴(숫자) | `.cine-icon-btn:disabled,[data-cine-preview] .cine-icon-btn:disabled` | `--ib-opacity` | `100` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn:focus-visible` | `outline` | `2px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn:focus-visible` | `outline-offset` | `2px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-hit:focus-visible` | `outline` | `2px` |
| icon-button.css | C 리터럴(길이) | `.cine-icon-hit:focus-visible` | `outline-offset` | `2px` |
| icon-button.css | C 리터럴(숫자) | `.cine-icon-hit:disabled > .cine-icon-btn` | `--ib-opacity` | `100` |
| icon-button.css | C 리터럴(숫자) | `@media (hover:hover) » .cine-icon-hit:not(:disabled):hover > .cine-icon-btn[data-style="danger"]` | `--ib-opacity` | `.85` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--cine-cream` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--cine-hud-icon-stroke` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-color-semantic-action-delete-ink` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--opacity-action-disabled` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-rsp-icon-button-hit-area` |
| input.css | C 리터럴(길이) | `.cine-name-field__edit` | `width` | `42px` |
| input.css | C 리터럴(길이) | `.cine-name-field__edit` | `height` | `46px` |
| input.css | C 리터럴(길이) | `.cine-name-field__edit svg` | `width` | `16px` |
| input.css | C 리터럴(길이) | `.cine-name-field__edit svg` | `height` | `16px` |
| input.css | C 리터럴(길이) | `.cine-name-field__edit:focus-visible` | `outline` | `2px` |
| input.css | C 리터럴(길이) | `.cine-name-field__edit:focus-visible` | `outline-offset` | `-3px` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--type-family-ui` |
| input.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--type-tracking-14` |
