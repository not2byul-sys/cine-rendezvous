# 14-C-2 · 편집기 이름 칸 연결 (Figma Input Name field 654:7227 · Text field 531:1831)

## 무엇을 바꿨나
- `ui545/editor.js`(캐릭터 꾸미기, shadow DOM): 공통 `ui545/components/input.css`를 편집 창 안에도 로드. 토큰은 문서에서 상속.
  - 이름 칸: `.name-row.vc-name-field` + **`cine-name-field`**, 안의 readonly input = `cine-name-field__value`, 연필 = `nm-edit cine-name-field__edit`.
    순서를 Figma대로 **글자 → 연필**로(기존엔 DOM은 연필 → 글자, CSS `order`로 연필을 오른쪽에 둠). 폭은 미리보기를 채움(인스턴스 1305:45335 FILL).
    배경 `#39252c`(데스크톱)는 인스턴스에서 덮어쓴 **미바인딩 채움**이라 기존 값 그대로.
  - 이름 수정 창 입력: **`cine-input`**(Text field).
- `ui545/proto.css`: 옛 규칙을 지우지 않고 `:not(.cine-name-field)` · `:not(.cine-name-field__edit)` · `:not(.cine-input)`로 **범위만 좁힘**(PR #24 3단계와 같은 방식).

## 옛 선택자 (G5 인계 — 지금은 쓰는 곳 없음, 임의 삭제 금지)
| 옛 규칙 | 조치 | 영향 |
|---|---|---|
| `dialog:has(...) .name-row{…}` ×3, `.vc-avatar-demo .preview .name-row{min-width:0}`, 데스크톱 `.name-row{display:none}` | `:not(.cine-name-field)` | 이 편집기에서는 더 이상 맞지 않음. `editor/editor.js`(옛 경로)의 `.name-row`는 클래스가 없어 그대로 적용 |
| `.nm-edit{…}` ×2 | `:not(.cine-name-field__edit)` | 같음 |
| `.vc-name-field …` ×7 (높이 48/46, 연필 order:1, 글자 padding 10/12, hover #493238, max-width 206) | `:not(.cine-name-field)` | 높이 · 여백 · 테두리 · 반경 · 글자는 input.css 토큰으로 |
| `.nm-modal input{…}` ×2 (배경 #39252c, 테두리 #665057, 16px) | `:not(.cine-input)` | Text field 토큰으로 |
| `editor.js` 안 `.vc-name-field` 3줄(padding-left 12, 모바일 높이 44, 연필 높이 42) | 삭제 · `.cine-name-field`로 교체 | Figma 값(10 · 48 · 46)으로 |

## 화면에서 달라지는 것 (Figma TO-BE)
- 이름 칸: 글자 왼쪽 여백 12 → **10**, 모바일 높이 44 → **48**, 연필 칸 높이 42 → **46**, 연필 선 1.5 → **1.33**(16px).
- 이름 수정 입력: 배경 #39252c → **투명**, 테두리 #665057 → **cream 30%**, 글자 16 → **14px**(모바일 포함), 자간 -0.28.
  - 참고: iOS 사파리는 16px 미만 입력에 포커스하면 화면을 확대합니다. Figma 값을 따랐고, 실기기 확인은 최종 테스트 배포 때.

## 확인
`NODE_PATH=<playwright> node qa/ds-sync/evidence/14-c-2/editor-name-field-check.cjs <저장소> <이름>` — 토큰을 로드한 빈 문서에서 편집 창을 열고 320 · 390 · 1280 계산값 · 캡처 · 이름 수정 동작(열기 → 입력 → Enter → 값 반영 · 창 닫힘 · 연필로 포커스 복귀)을 기록.
전후 결과: `before-19e48ad.json` · `after.json`, 캡처 `compare-*.png`(왼쪽 전 · 오른쪽 후. 이 검사 문서의 글자 인코딩 때문에 한글이 깨져 보이는 것은 검사 도구 문제이며 게임과 무관).
