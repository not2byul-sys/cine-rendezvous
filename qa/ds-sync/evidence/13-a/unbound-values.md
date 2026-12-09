# 13-A 미바인딩 값 승인 요청 목록 (32건)

Figma가 변수에 묶지 않아 Basic 계약에 줄이 없는 값입니다. 구조 검사(`--only=basic`, 예외 목록 없이)의 위반 32건과 1:1입니다. 값은 모두 Figma 원본(또는 기존 접근성 구현)과 같습니다.

| 파일 | 선택자 | 속성 | 값 | 종류 | 근거 | Figma 노드/스타일 | Figma 값 | 같은 뜻의 변수 |
|---|---|---|---|---|---|---|---|---|
| button.css | `.cine-btn[data-size="xlarge"]` | `--cine-btn-spacing` | `-.3px` | C 리터럴(길이) | Figma 텍스트 스타일(미바인딩) | 1712:14398 (Label) · CINÉ DS v1/Modal button | letterSpacing -0.3px | - |
| button.css | `.cine-btn:focus-visible` | `outline` | `2px` | C 리터럴(길이) | 접근성(기존 구현 보존) | - | - | - |
| button.css | `.cine-btn:focus-visible` | `outline-offset` | `2px` | C 리터럴(길이) | 접근성(기존 구현 보존) | - | - | - |
| button.css | `.cine-btn__icon` | `width` | `18px` | C 리터럴(길이) | Figma 노드 크기(미바인딩) | 1456:30022 (Icon 인스턴스, 기본 숨김) | 18 × 18 | - |
| button.css | `.cine-btn__icon` | `height` | `18px` | C 리터럴(길이) | Figma 노드 크기(미바인딩) | 1456:30022 (Icon 인스턴스, 기본 숨김) | 18 × 18 | - |
| button.css | `(파일 전체)` | `-` | `--type-weight-medium` | F 바인딩 밖 토큰 | Figma 텍스트 스타일(미바인딩) → 같은 뜻의 Figma 변수 | 506:864 · 1456:30166 · 1456:30286 (Label) · CINÉ DS v1/Button/Large · Button / Medium · Button/Small | Noto Sans KR Medium | semantic/weight/medium (VariableID:1659:1142) = 500 |
| button.css | `(파일 전체)` | `-` | `--ds-p-color-f5ebdf` | F 바인딩 밖 토큰 | 접근성(기존 구현 보존) | - | - | - |
| icon-button.css | `.cine-icon-btn` | `--ib-icon` | `18px` | C 리터럴(길이) | Figma 노드 크기(미바인딩) | 521:1018 (Icon) | 18 × 18 | - |
| icon-button.css | `.cine-icon-btn` | `--ib-border` | `1px` | C 리터럴(길이) | Figma 테두리 두께(미바인딩) | 521:1017 (Glass) · 1244:2040 (Danger) | strokeWeight 1 | - |
| icon-button.css | `.cine-icon-btn[data-style="plain"]` | `--ib-icon` | `22px` | C 리터럴(길이) | Figma 노드 크기(미바인딩) | 506:883 (Icon / Modal close) | 22 × 22 | - |
| icon-button.css | `.cine-icon-btn[data-style="danger"]` | `--ib-icon` | `16px` | C 리터럴(길이) | Figma 노드 크기(미바인딩) | 1244:2041 (Icon / Trash) | 16 × 16 | - |
| icon-button.css | `@media (hover:hover) » .cine-icon-btn[data-style="danger"]:not(:disabled):hover` | `--ib-opacity` | `.85` | C 리터럴(숫자) | Figma 레이어 불투명도(미바인딩) | 1402:27892 (Style=Danger, State=Hover) | opacity 0.85 | - |
| icon-button.css | `[data-cine-preview] .cine-icon-btn[data-style="danger"][data-preview-state="hover"]` | `--ib-opacity` | `.85` | C 리터럴(숫자) | Figma 레이어 불투명도(미바인딩) | 1402:27892 (Style=Danger, State=Hover) | opacity 0.85 | - |
| icon-button.css | `.cine-icon-btn:disabled,[data-cine-preview] .cine-icon-btn:disabled` | `--ib-opacity` | `100` | C 리터럴(숫자) | 단위 환산 | - | - | - |
| icon-button.css | `.cine-icon-btn:focus-visible` | `outline` | `2px` | C 리터럴(길이) | 접근성(기존 구현 보존) | - | - | - |
| icon-button.css | `.cine-icon-btn:focus-visible` | `outline-offset` | `2px` | C 리터럴(길이) | 접근성(기존 구현 보존) | - | - | - |
| icon-button.css | `.cine-icon-hit:focus-visible` | `outline` | `2px` | C 리터럴(길이) | 접근성(기존 구현 보존) | - | - | - |
| icon-button.css | `.cine-icon-hit:focus-visible` | `outline-offset` | `2px` | C 리터럴(길이) | 접근성(기존 구현 보존) | - | - | - |
| icon-button.css | `.cine-icon-hit:disabled > .cine-icon-btn` | `--ib-opacity` | `100` | C 리터럴(숫자) | 단위 환산 | - | - | - |
| icon-button.css | `@media (hover:hover) » .cine-icon-hit:not(:disabled):hover > .cine-icon-btn[data-style="danger"]` | `--ib-opacity` | `.85` | C 리터럴(숫자) | Figma 레이어 불투명도(미바인딩) | 1402:27892 (Style=Danger, State=Hover) | opacity 0.85 | - |
| icon-button.css | `(파일 전체)` | `-` | `--cine-cream` | F 바인딩 밖 토큰 | 안쪽 인스턴스의 Figma 바인딩 | I521:1018;791:9007;128:2307 · I506:883;791:9005;128:2935 (아이콘 Vector) | strokes → semantic/cream | semantic/cream (VariableID:1659:965) |
| icon-button.css | `(파일 전체)` | `-` | `--ds-color-semantic-action-delete-ink` | F 바인딩 밖 토큰 | 안쪽 인스턴스의 Figma 바인딩 | I1244:2041;1238:1967 (Trash Vector) | strokes → semantic/action/delete-ink | semantic/action/delete-ink (VariableID:1659:1414) |
| icon-button.css | `(파일 전체)` | `-` | `--opacity-action-disabled` | F 바인딩 밖 토큰 | Figma 레이어 불투명도(미바인딩) → 같은 뜻의 Figma 변수 | 521:1035 · 1402:27888 · 1402:27896 (State=Disabled) | opacity 0.38 | opacity/action/disabled (VariableID:816:9123) = 38 |
| icon-button.css | `(파일 전체)` | `-` | `--ds-rsp-icon-button-hit-area` | F 바인딩 밖 토큰 | 접근성(기존 구현 보존) → 같은 뜻의 Figma 변수 | 1245:10161 (Hit area 44, 숨김) | 44 × 44 | icon-button/hit-area (VariableID:1402:27883) = 44 |
| input.css | `.cine-name-field__edit` | `width` | `42px` | C 리터럴(길이) | Figma 노드 크기(미바인딩) | 654:7228 (이름 수정 프레임) | 42 × 46 | - |
| input.css | `.cine-name-field__edit` | `height` | `46px` | C 리터럴(길이) | Figma 노드 크기(미바인딩) | 654:7228 (이름 수정 프레임) | 42 × 46 | - |
| input.css | `.cine-name-field__edit svg` | `width` | `16px` | C 리터럴(길이) | Figma 노드 크기(미바인딩) | 791:9023 (lucide/pencil) | 16 × 16 | - |
| input.css | `.cine-name-field__edit svg` | `height` | `16px` | C 리터럴(길이) | Figma 노드 크기(미바인딩) | 791:9023 (lucide/pencil) | 16 × 16 | - |
| input.css | `.cine-name-field__edit:focus-visible` | `outline` | `2px` | C 리터럴(길이) | 접근성(기존 구현 보존) | - | - | - |
| input.css | `.cine-name-field__edit:focus-visible` | `outline-offset` | `-3px` | C 리터럴(길이) | 접근성(기존 구현 보존) | - | - | - |
| input.css | `(파일 전체)` | `-` | `--type-family-ui` | F 바인딩 밖 토큰 | Figma 글꼴 → 같은 뜻의 Figma 변수 | 1395:27949 · 654:7231 · 516:970 (입력칸 글자) | Noto Sans KR | semantic/family/ui (VariableID:1659:1138) |
| input.css | `(파일 전체)` | `-` | `--type-tracking-14` | F 바인딩 밖 토큰 | Figma 텍스트 스타일(미바인딩) → 같은 뜻의 Figma 변수 | 1395:27949 · 654:7231 · 516:970 · CINÉ DS v1/Body / Compact · Label / Strong | letterSpacing -0.28px | semantic/tracking/14 (VariableID:1659:1162) = -0.28px |
