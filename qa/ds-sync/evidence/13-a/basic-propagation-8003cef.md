# 전파 검사 결과 (구조 검사 3차)

- 계약: `basic-property-contract.json` (Figma 스냅샷 1189838, sha256 6e7006ae9ca1) · 변형 116 · 계약 1537줄 · 검사 1644건(변수 ID 단위)
- 여러 겹 배경의 실제 화면 색: 105곳 확인 · 변수 값을 겹친 색과 일치 96곳
- 수정안: `pencil-amendment.json` (sha256 5740616ff8e9) · 비표시 메타데이터 4줄(검사에서 뺌, 통과로 치지 않음) · 추가 2줄
- 토큰: r3 f8d8ac5 · 조건: 폭 1280/481/480/390/320 × 바탕 기본 · light · light>dark = 조합 24660건

| 부품 | 검사 | 통과 | 미전파 | 값 다름 | 역할 다름 | 효과 겹 수 다름 | 블러 환산 규칙 미정 | 기준값 불일치 | 순서 다름 | 합성 결과 다름 | 스코프에 막힘 | 바깥에서 물려받음 | 이름 없음 | 대상 없음 | 변수 미정의 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| button | 1344 | 1344 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| input | 101 | 98 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| icon-button | 199 | 193 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 | 0 | 0 | 0 |
| **합계** | 1644 | 1635 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 | 0 | 0 | 0 |

## 실패 묶음(부품 · 속성 · 종류)

- icon-button · background · 합성 결과 다름: 6
- input · line-height · 미전파: 3

## 실패 목록

| 부품 | 변형 | 상태 | 대상 | 속성 | 변수 | 결과 | 처음 걸린 조건 |
|---|---|---|---|---|---|---|---|
| input | Type=Text field, State=Default | default | `input.cine-input::placeholder` | line-height | `--type-line-height-20` | 미전파 | 1280, 1280 light, 1280 light>dark |
| input | Type=Text field, State=Focus | focus | `input.cine-input::placeholder` | line-height | `--type-line-height-20` | 미전파 | 1280, 1280 light, 1280 light>dark |
| input | Type=Text field, State=Error | error | `input.cine-input::placeholder` | line-height | `--type-line-height-20` | 미전파 | 1280, 1280 light, 1280 light>dark |
| icon-button | Style=Glass, Size=36, State=Hover | hover | `.cine-icon-btn[data-style="glass"][data-size="36"]` | background | `--ds-color-semantic-liquid-surface` | 합성 결과 다름 | 1280 화면 245,235,223 ≠ 기대 177,168,169, 1280 light 화면 245,235,223 ≠ 기대 177,168,169, 1280 light>dark 화면 245,235,223 ≠ 기대 177,168,169 |
| icon-button | Style=Glass, Size=36, State=Hover | hover | `.cine-icon-btn[data-style="glass"][data-size="36"]` | background | `--ds-color-semantic-liquid-hover` | 합성 결과 다름 | 1280 화면 245,235,223 ≠ 기대 177,168,169, 1280 light 화면 245,235,223 ≠ 기대 177,168,169, 1280 light>dark 화면 245,235,223 ≠ 기대 177,168,169 |
| icon-button | Style=Glass, Size=34, State=Hover | hover | `.cine-icon-btn[data-style="glass"][data-size="34"]` | background | `--ds-color-semantic-liquid-surface` | 합성 결과 다름 | 1280 화면 204,195,190 ≠ 기대 177,168,169, 1280 light 화면 204,195,190 ≠ 기대 177,168,169, 1280 light>dark 화면 204,195,190 ≠ 기대 177,168,169 |
| icon-button | Style=Glass, Size=34, State=Hover | hover | `.cine-icon-btn[data-style="glass"][data-size="34"]` | background | `--ds-color-semantic-liquid-hover` | 합성 결과 다름 | 1280 화면 204,195,190 ≠ 기대 177,168,169, 1280 light 화면 204,195,190 ≠ 기대 177,168,169, 1280 light>dark 화면 204,195,190 ≠ 기대 177,168,169 |
| icon-button | Style=Glass, Size=32, State=Hover | hover | `.cine-icon-btn[data-style="glass"][data-size="32"]` | background | `--ds-color-semantic-liquid-surface` | 합성 결과 다름 | 1280 화면 204,196,190 ≠ 기대 177,168,169, 1280 light 화면 204,196,190 ≠ 기대 177,168,169, 1280 light>dark 화면 204,196,190 ≠ 기대 177,168,169 |
| icon-button | Style=Glass, Size=32, State=Hover | hover | `.cine-icon-btn[data-style="glass"][data-size="32"]` | background | `--ds-color-semantic-liquid-hover` | 합성 결과 다름 | 1280 화면 204,196,190 ≠ 기대 177,168,169, 1280 light 화면 204,196,190 ≠ 기대 177,168,169, 1280 light>dark 화면 204,196,190 ≠ 기대 177,168,169 |

## 여러 겹 배경 — 화면 색이 변수 값을 겹친 색과 다른 곳

연결(전파)이 안 된 줄은 표의 결과가 미전파로 먼저 잡힌다. 아래는 그와 별개로 화면에 그려진 색 자체가 다른 변형이다(흰 바탕 · 폭 1280 기준, 처음 걸린 조건).

| 부품 | 변형 | 상태 | 화면 색 ≠ 기대 색 | 그 줄의 결과 |
|---|---|---|---|---|
| icon-button | Style=Glass, Size=36, State=Hover | hover | 1280 화면 245,235,223 ≠ 기대 177,168,169 | 합성 결과 다름 |
| icon-button | Style=Glass, Size=34, State=Hover | hover | 1280 화면 204,195,190 ≠ 기대 177,168,169 | 합성 결과 다름 |
| icon-button | Style=Glass, Size=32, State=Hover | hover | 1280 화면 204,196,190 ≠ 기대 177,168,169 | 합성 결과 다름 |

## 비표시 메타데이터(검사에서 뺀 줄 — 통과 아님)

| 부품 | 변형 | 노드 | Figma 속성 | 변수 | 사유 | 근거 |
|---|---|---|---|---|---|---|
| input | Type=Name field, State=Default | 791:9023 | strokeTopWeight | `VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885` | Figma instance has no stroke paints; four per-side weights are nonpainted container metadata, not vector stroke-width | fd077a8 |
| input | Type=Name field, State=Default | 791:9023 | strokeBottomWeight | `VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885` | Figma instance has no stroke paints; four per-side weights are nonpainted container metadata, not vector stroke-width | fd077a8 |
| input | Type=Name field, State=Default | 791:9023 | strokeLeftWeight | `VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885` | Figma instance has no stroke paints; four per-side weights are nonpainted container metadata, not vector stroke-width | fd077a8 |
| input | Type=Name field, State=Default | 791:9023 | strokeRightWeight | `VariableID:05f16f5d844d198d2df493d0cc857a37ff1c07ac/1046:5885` | Figma instance has no stroke paints; four per-side weights are nonpainted container metadata, not vector stroke-width | fd077a8 |
