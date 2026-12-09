# 구조 검사 결과 (1·2차) — button.css · input.css · icon-button.css 전용

- 대상: `ui545/components` (13-A 작업본) 부품 CSS 3개, 토큰 정의 1446개(`ui545/tokens/tokens.css`)
- 위반 합계(A·B·C·F·G·H·I·J): **4건** · 예외 처리 30건

| 파일 | 선언 | A 미정의 var | B 리터럴 fallback | C 디자인 리터럴 | F 바인딩 밖 토큰 | G 바인딩 미사용 | D 값 이름 primitive 참조(참고) | E Basic 클래스 사용(참고) |
|---|---|---|---|---|---|---|---|---|
| button.css | 94 | 0 | 0 | 0 | 0 | 0 | 1 | — |
| icon-button.css | 91 | 0 | 0 | 1 | 3 | 0 | 0 | — |
| input.css | 71 | 0 | 0 | 0 | 0 | 0 | 0 | — |
| **합계** | 256 | 0 | 0 | 1 | 3 | 0 | 1 | 0 |

- input.css: 비표시 메타데이터 변수 1개(칠해지지 않는 컨테이너의 바인딩 — 판정 제외, 통과 아님) VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885
종류별: C 리터럴(길이) 1 · F 바인딩 밖 토큰 3

## F 바인딩 밖 토큰이 쓰인 자리

| 파일 | 토큰 | 선택자 | 속성 |
|---|---|---|---|
| icon-button.css | `--cine-cream` | `.cine-icon-btn` | `--ib-ink` |
| icon-button.css | `--cine-hud-icon-stroke` | `.cine-icon-btn` | `--ib-stroke` |
| icon-button.css | `--ds-color-semantic-action-delete-ink` | `.cine-icon-btn[data-style="danger"]` | `--ib-ink` |

## 위반 목록

| 파일 | 종류 | 선택자 | 속성 | 값 |
|---|---|---|---|---|
| icon-button.css | C 리터럴(길이) | `.cine-icon-btn[data-style="danger"]` | `--ib-stroke` | `1px` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--cine-cream` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--cine-hud-icon-stroke` |
| icon-button.css | F 바인딩 밖 토큰 | `(파일 전체)` | `-` | `--ds-color-semantic-action-delete-ink` |
