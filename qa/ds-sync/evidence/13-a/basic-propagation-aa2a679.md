# 전파 검사 결과 (구조 검사 3차)

- 계약: `basic-property-contract.json` (Figma 스냅샷 1189838, sha256 6e7006ae9ca1) · 변형 116 · 계약 1537줄 · 검사 1644건(변수 ID 단위)
- 여러 겹 배경의 실제 화면 색: 105곳 확인 · 변수 값을 겹친 색과 일치 105곳
- 수정안 2개: `pencil-amendment.json` (sha256 5740616ff8e9) → `basic-property-contract-placeholder-amendment.json` (sha256 c416fc5df447) · 비표시 메타데이터 4줄(검사에서 뺌, 통과로 치지 않음) · 추가 2줄 · 대상 변경 3줄
- 토큰: r3 f8d8ac5 · 조건: 폭 1280/481/480/390/320 × 바탕 기본 · light · light>dark = 조합 24660건

| 부품 | 검사 | 통과 | 미전파 | 값 다름 | 역할 다름 | 효과 겹 수 다름 | 블러 환산 규칙 미정 | 기준값 불일치 | 순서 다름 | 합성 결과 다름 | 스코프에 막힘 | 바깥에서 물려받음 | 이름 없음 | 대상 없음 | 변수 미정의 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| button | 1344 | 1344 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| input | 101 | 101 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| icon-button | 199 | 199 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **합계** | 1644 | 1644 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## 실패 묶음(부품 · 속성 · 종류)


## 실패 목록

| 부품 | 변형 | 상태 | 대상 | 속성 | 변수 | 결과 | 처음 걸린 조건 |
|---|---|---|---|---|---|---|---|

## 대상 변경(수정안) — 같은 줄의 확인 대상만 바꿈

| 부품 | 변형 | 노드 | 속성 | 원래 대상 | 바꾼 대상 | 사유 | 근거 |
|---|---|---|---|---|---|---|---|
| input | Type=Text field, State=Default | 1395:27949 | line-height | `input.cine-input::placeholder` | `input.cine-input` | Chromium 은 한 줄 입력칸(input)의 ::placeholder line-height 를 UA 스타일로 고정해 작성자 규칙이 적용되지 않는다(계산값 normal). 줄 높이는 입력칸 자신의 line-height 로 정해지므로 확인 대상을 입력칸으로 옮긴다. 변수 · 값 · 다른 속성은 그대로. | #9 7552580050(재현: ::placeholder{line-height:33px} → normal,  |
| input | Type=Text field, State=Focus | 1395:27951 | line-height | `input.cine-input::placeholder` | `input.cine-input` | Chromium 은 한 줄 입력칸(input)의 ::placeholder line-height 를 UA 스타일로 고정해 작성자 규칙이 적용되지 않는다(계산값 normal). 줄 높이는 입력칸 자신의 line-height 로 정해지므로 확인 대상을 입력칸으로 옮긴다. 변수 · 값 · 다른 속성은 그대로. | #9 7552580050(재현: ::placeholder{line-height:33px} → normal,  |
| input | Type=Text field, State=Error | 1395:27953 | line-height | `input.cine-input::placeholder` | `input.cine-input` | Chromium 은 한 줄 입력칸(input)의 ::placeholder line-height 를 UA 스타일로 고정해 작성자 규칙이 적용되지 않는다(계산값 normal). 줄 높이는 입력칸 자신의 line-height 로 정해지므로 확인 대상을 입력칸으로 옮긴다. 변수 · 값 · 다른 속성은 그대로. | #9 7552580050(재현: ::placeholder{line-height:33px} → normal,  |

## 비표시 메타데이터(검사에서 뺀 줄 — 통과 아님)

| 부품 | 변형 | 노드 | Figma 속성 | 변수 | 사유 | 근거 |
|---|---|---|---|---|---|---|
| input | Type=Name field, State=Default | 791:9023 | strokeTopWeight | `VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885` | Figma instance has no stroke paints; four per-side weights are nonpainted container metadata, not vector stroke-width | fd077a8 |
| input | Type=Name field, State=Default | 791:9023 | strokeBottomWeight | `VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885` | Figma instance has no stroke paints; four per-side weights are nonpainted container metadata, not vector stroke-width | fd077a8 |
| input | Type=Name field, State=Default | 791:9023 | strokeLeftWeight | `VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885` | Figma instance has no stroke paints; four per-side weights are nonpainted container metadata, not vector stroke-width | fd077a8 |
| input | Type=Name field, State=Default | 791:9023 | strokeRightWeight | `VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885` | Figma instance has no stroke paints; four per-side weights are nonpainted container metadata, not vector stroke-width | fd077a8 |
