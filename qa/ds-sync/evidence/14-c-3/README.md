# 14-C-3 · 공용 창 닫기 · 카드 버리기 버튼을 공통 Icon button으로 연결

## Figma 기준
- 공용 창 닫기: Modal / Shared header(566:5766)의 Close(566:5770) = Icon button **Plain 32**(506:882), 인스턴스 44×44, 아이콘 Modal close 22.
  → `button.vc-modal-close.cine-icon-hit`(누르는 칸 44) 안에 `span.cine-icon-btn[data-style=plain][data-size=32]`(모양 32). 누르는 칸과 모양을 나눔.
- 카드 버리기: Slot(568:6345)의 Delete = Icon button **Danger 32**, 오른쪽 위 8 · 8, **Hover 상태에서만 보임**(Default · Selected는 숨김).
  → `button.iv-delete.cine-icon-btn[data-style=danger][data-size=32]`. 자리 · 보이는 조건만 `ui545/app.css` 끝 "14-C-3" 블록.
  **보이는 조건(CLAUDE.md 11절, 12/10 서인님 지시 "마우스 작동은 무조건 Figma 싱크")**: 마우스 기기 = Figma 그대로 칸에 마우스를 올리면 보임 · 키보드 포커스도 보임, Hover가 없는 터치 기기 = 모바일 방식으로 항상 보임. 숨김은 `visibility`(부품이 `opacity`를 Hover · Disabled에 쓰므로).
- 아이콘 선: 공통 부품 규칙(`svg [stroke]`)이 선 색 · 두께를 정하도록 `stroke` 속성을 `<svg>`에서 `<path>`로 옮김(모양 · 크기 그대로). Plain 1.33 · Danger 1.

## 옛 선택자 (G5 인계 — 범위만 좁힘, 삭제 없음)
| 파일 | 옛 규칙 | 조치 |
|---|---|---|
| proto.css | `.vc-modal button{…초기화…}` | `:not(.cine-icon-btn)` (이 초기화가 부품 배경 · 테두리를 지우던 원인) |
| proto.css | `.vc-modal-close{…}` ×3 (32px, hover #8e7c6a22, color !important) | `:not(.cine-icon-hit)` |
| app.css | `.vc-modal .vc-modal-close{radius}` · `{position}` · `::before`(누르는 칸 +4) | `:not(.cine-icon-hit)` (누르는 칸은 이제 44) |
| proto.css · app.css | 카드 `.iv-item … .iv-delete` 18개 규칙(36 원형 · 반투명 배경 · hover 크림 등) | `.iv-delete:not(.cine-icon-btn)` |
| 그대로 | `.iv-memo .iv-delete`(수첩 메모 삭제), `.iv-item:has(.iv-delete) .iv-label` | 수첩 · 목록 행은 14-C-4(마스터) 범위 |

## 화면에서 달라지는 것 (Figma TO-BE)
- 닫기: 누르는 칸 32 → **44**(모양 32 그대로). 제목만 있는 창은 머리 높이가 12px 늘어 아래 내용이 12px 내려감.
- 버리기: 36 원형 반투명 → **Danger 32**(배경 #281219 70% · 테두리 크림 50% · 아이콘 선 1), 자리 6 · 6 → **8 · 8**, Hover 때 불투명도 0.85. 마우스 기기에서는 Figma대로 칸에 마우스를 올릴 때만, 터치 기기에서는 항상 보임(기존과 같음).

## 확인 (작성자)
`NODE_PATH=<playwright> node qa/ds-sync/evidence/14-c-3/close-delete-check.cjs <저장소> <이름> <출력폴더>` — 실제 게임 입장 → 수집함(소품 1개) → 320 · 390(터치) · 1280(마우스)에서 계산값 · 보임 조건 · 버리기 → "버릴까요?" → 취소(소품 그대로) · 닫기 클릭으로 창 닫힘 · 콘솔 오류 0.
