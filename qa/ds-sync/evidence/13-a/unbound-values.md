# 13-A 미바인딩 값 목록 (34건: 승인 34 — 30건 ChatGPT 7553394166, 4건 Claude 13-B 자체 검수)

Figma가 변수에 묶지 않아 Basic 계약에 줄이 없는 값입니다. 직접 바인딩 통과가 아닙니다. 구조 검사(`--only=basic`)를 예외 없이 돌린 위반 34건과 1:1이며,
승인 30건은 `basic-allow.json`(ChatGPT #9 7553394166, 정확한 자리 매칭 전제)에, 대기 4건은 `basic-pending.json`에 있습니다. F(토큰) 줄은 그 토큰이 쓰인 자리까지 적었습니다.

| 상태 | 파일 | 선택자 | 속성 | 값 | 종류 | 쓰인 자리(F) | 근거 |
|---|---|---|---|---|---|---|---|
| 승인 | button.css | `.cine-btn[data-size="xlarge"]` | `--cine-btn-spacing` | `-.3px` | C 리터럴(길이) | - | Figma 텍스트 스타일(미바인딩) · 1712:14398 (Label) · CINÉ DS v1/Modal button · Figma 값 letterSpacing -0.3px · XL 4·8변형 공통. 같은 뜻의 변수 없음(tracking-17 은 -.42). |
| 승인 | button.css | `.cine-btn:focus-visible` | `outline` | `2px` | C 리터럴(길이) | - | 접근성(기존 구현 보존) · Figma에 없는 포커스 표시. 기존(47a88f7) 값 그대로. |
| 승인 | button.css | `.cine-btn:focus-visible` | `outline-offset` | `2px` | C 리터럴(길이) | - | 접근성(기존 구현 보존) · Figma에 없는 포커스 표시. 기존(47a88f7) 값 그대로. |
| 승인 | button.css | `.cine-btn__icon` | `width` | `18px` | C 리터럴(길이) | - | Figma 노드 크기(미바인딩) · 1456:30022 (Icon 인스턴스, 기본 숨김) · Figma 값 18 × 18 |
| 승인 | button.css | `.cine-btn__icon` | `height` | `18px` | C 리터럴(길이) | - | Figma 노드 크기(미바인딩) · 1456:30022 (Icon 인스턴스, 기본 숨김) · Figma 값 18 × 18 |
| 승인 | button.css | `(파일 전체)` | `-` | `--type-weight-medium` | F 바인딩 밖 토큰 | `.cine-btn { --cine-btn-weight }` | Figma 텍스트 스타일(미바인딩) → 같은 뜻의 Figma 변수 · 506:864 · 1456:30166 · 1456:30286 (Label) · CINÉ DS v1/Button/Large · Button / Medium · Button/Small · Figma 값 Noto Sans KR Medium · 변수 semantic/weight/medium (VariableID:1659:1142) = 500 |
| 승인 | button.css | `(파일 전체)` | `-` | `--ds-p-color-f5ebdf` | F 바인딩 밖 토큰 | `.cine-btn:focus-visible { outline }` | 접근성(기존 구현 보존) · 버튼 포커스 테두리 색. Figma에 없는 포커스 표시, 기존 값 그대로. |
| 승인 | icon-button.css | `.cine-icon-btn` | `--ib-icon` | `18px` | C 리터럴(길이) | - | Figma 노드 크기(미바인딩) · 521:1018 (Icon) · Figma 값 18 × 18 |
| 승인 | icon-button.css | `.cine-icon-btn` | `--ib-border` | `1px` | C 리터럴(길이) | - | Figma 테두리 두께(미바인딩) · 521:1017 (Glass) · 1244:2040 (Danger) · Figma 값 strokeWeight 1 |
| 승인 | icon-button.css | `.cine-icon-btn[data-style="plain"]` | `--ib-icon` | `22px` | C 리터럴(길이) | - | Figma 노드 크기(미바인딩) · 506:883 (Icon / Modal close) · Figma 값 22 × 22 |
| 승인 | icon-button.css | `.cine-icon-btn[data-style="danger"]` | `--ib-icon` | `16px` | C 리터럴(길이) | - | Figma 노드 크기(미바인딩) · 1244:2041 (Icon / Trash) · Figma 값 16 × 16 |
| 승인 | icon-button.css | `@media (hover:hover) » .cine-icon-btn[data-style="danger"]:not(:disabled):hover` | `--ib-opacity` | `.85` | C 리터럴(숫자) | - | Figma 레이어 불투명도(미바인딩) · 1402:27892 (Style=Danger, State=Hover) · Figma 값 opacity 0.85 · 같은 뜻의 변수 없음. |
| 승인 | icon-button.css | `[data-cine-preview] .cine-icon-btn[data-style="danger"][data-preview-state="hover"]` | `--ib-opacity` | `.85` | C 리터럴(숫자) | - | Figma 레이어 불투명도(미바인딩) · 1402:27892 (Style=Danger, State=Hover) · Figma 값 opacity 0.85 · 같은 뜻의 변수 없음. |
| 승인 | icon-button.css | `.cine-icon-btn:disabled,[data-cine-preview] .cine-icon-btn:disabled` | `--ib-opacity` | `100` | C 리터럴(숫자) | - | 단위 환산 · Figma 변수 opacity/action/disabled 는 0~100 눈금(38), CSS opacity 는 0~1 → calc(var() / 100). |
| 승인 | icon-button.css | `.cine-icon-btn:focus-visible` | `outline` | `2px` | C 리터럴(길이) | - | 접근성(기존 구현 보존) · Figma에 없는 포커스 표시. 기존(47a88f7) 값 그대로. |
| 승인 | icon-button.css | `.cine-icon-btn:focus-visible` | `outline-offset` | `2px` | C 리터럴(길이) | - | 접근성(기존 구현 보존) · Figma에 없는 포커스 표시. 기존(47a88f7) 값 그대로. |
| 승인 | icon-button.css | `.cine-icon-hit:focus-visible` | `outline` | `2px` | C 리터럴(길이) | - | 접근성(기존 구현 보존) · Figma에 없는 포커스 표시. 기존(47a88f7) 값 그대로. |
| 승인 | icon-button.css | `.cine-icon-hit:focus-visible` | `outline-offset` | `2px` | C 리터럴(길이) | - | 접근성(기존 구현 보존) · Figma에 없는 포커스 표시. 기존(47a88f7) 값 그대로. |
| 승인 | icon-button.css | `.cine-icon-hit:disabled > .cine-icon-btn` | `--ib-opacity` | `100` | C 리터럴(숫자) | - | 단위 환산 · Figma 변수 opacity/action/disabled 는 0~100 눈금(38), CSS opacity 는 0~1 → calc(var() / 100). |
| 승인 | icon-button.css | `@media (hover:hover) » .cine-icon-hit:not(:disabled):hover > .cine-icon-btn[data-style="danger"]` | `--ib-opacity` | `.85` | C 리터럴(숫자) | - | Figma 레이어 불투명도(미바인딩) · 1402:27892 (Style=Danger, State=Hover) · Figma 값 opacity 0.85 · 같은 뜻의 변수 없음. |
| 승인 | icon-button.css | `(파일 전체)` | `-` | `--opacity-action-disabled` | F 바인딩 밖 토큰 | `.cine-icon-btn:disabled,[data-cine-preview] .cine-icon-btn:disabled { --ib-opacity }` · `.cine-icon-hit:disabled > .cine-icon-btn { --ib-opacity }` | Figma 레이어 불투명도(미바인딩) → 같은 뜻의 Figma 변수 · 521:1035 · 1402:27888 · 1402:27896 (State=Disabled) · Figma 값 opacity 0.38 · 변수 opacity/action/disabled (VariableID:816:9123) = 38 |
| 승인 | icon-button.css | `(파일 전체)` | `-` | `--ds-rsp-icon-button-hit-area` | F 바인딩 밖 토큰 | `.cine-icon-hit { width }` · `.cine-icon-hit { height }` | 접근성(기존 구현 보존) → 같은 뜻의 Figma 변수 · 1245:10161 (Hit area 44, 숨김) · Figma 값 44 × 44 · 변수 icon-button/hit-area (VariableID:1402:27883) = 44 |
| 승인 | input.css | `.cine-name-field__edit` | `width` | `42px` | C 리터럴(길이) | - | Figma 노드 크기(미바인딩) · 654:7228 (이름 수정 프레임) · Figma 값 42 × 46 |
| 승인 | input.css | `.cine-name-field__edit` | `height` | `46px` | C 리터럴(길이) | - | Figma 노드 크기(미바인딩) · 654:7228 (이름 수정 프레임) · Figma 값 42 × 46 |
| 승인 | input.css | `.cine-name-field__edit svg` | `width` | `16px` | C 리터럴(길이) | - | Figma 노드 크기(미바인딩) · 791:9023 (lucide/pencil) · Figma 값 16 × 16 |
| 승인 | input.css | `.cine-name-field__edit svg` | `height` | `16px` | C 리터럴(길이) | - | Figma 노드 크기(미바인딩) · 791:9023 (lucide/pencil) · Figma 값 16 × 16 |
| 승인 | input.css | `.cine-name-field__edit:focus-visible` | `outline` | `2px` | C 리터럴(길이) | - | 접근성(기존 구현 보존) · Figma에 없는 포커스 표시. 기존(47a88f7) 값 그대로. |
| 승인 | input.css | `.cine-name-field__edit:focus-visible` | `outline-offset` | `-3px` | C 리터럴(길이) | - | 접근성(기존 구현 보존) · Figma에 없는 포커스 표시. 기존(47a88f7) 값 그대로. |
| 승인 | input.css | `(파일 전체)` | `-` | `--type-family-ui` | F 바인딩 밖 토큰 | `.cine-input,.cine-name-field { font-family }` | Figma 글꼴 → 같은 뜻의 Figma 변수 · 1395:27949 · 654:7231 · 516:970 (입력칸 글자) · Figma 값 Noto Sans KR · 변수 semantic/family/ui (VariableID:1659:1138) · Input 계약에는 글꼴 줄이 없음(Button XL 에서는 같은 변수가 바인딩됨). |
| 승인 | input.css | `(파일 전체)` | `-` | `--type-tracking-14` | F 바인딩 밖 토큰 | `.cine-input,.cine-name-field { letter-spacing }` | Figma 텍스트 스타일(미바인딩) → 같은 뜻의 Figma 변수 · 1395:27949 · 654:7231 · 516:970 · CINÉ DS v1/Body / Compact · Label / Strong · Figma 값 letterSpacing -0.28px · 변수 semantic/tracking/14 (VariableID:1659:1162) = -0.28px |
| 승인(13-B 자체) | icon-button.css | `.cine-icon-btn[data-style="danger"]` | `--ib-stroke` | `1px` | C 리터럴(길이) | - | Trash Vector(I1244:2041;1238:1967) strokeWeight 1(미바인딩). 원본 두께 유지 |
| 승인(13-B 자체) | icon-button.css | `(파일 전체)` | `-` | `--cine-cream` | F 바인딩 밖 토큰 | `.cine-icon-btn { --ib-ink }` | 안쪽 아이콘 Vector(I521:1018;791:9007;128:2307 · I506:883;791:9005;128:2935)의 stroke 가 semantic/cream(1659:965)에 바인딩. 실제 path 에 연결(자산의 고정 색보다 우선) — nested-icon-check.md 에서 전파 확인 |
| 승인(13-B 자체) | icon-button.css | `(파일 전체)` | `-` | `--cine-hud-icon-stroke` | F 바인딩 밖 토큰 | `.cine-icon-btn { --ib-stroke }` | Glass · Plain 아이콘 Vector 의 strokeWeight 가 size/hud-icon-stroke(505:918)에 바인딩. 실제 path 에 연결 — nested-icon-check.md 에서 전파 확인 |
| 승인(13-B 자체) | icon-button.css | `(파일 전체)` | `-` | `--ds-color-semantic-action-delete-ink` | F 바인딩 밖 토큰 | `.cine-icon-btn[data-style="danger"] { --ib-ink }` | Trash Vector(I1244:2041;1238:1967)의 stroke 가 semantic/action/delete-ink(1659:1414)에 바인딩. 실제 path 에 연결 — nested-icon-check.md 에서 전파 확인 |
