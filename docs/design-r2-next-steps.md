# r2 차기 단계 변경 목록 (snapshot 78c59c7b04309235a7a5ea22e90ef0656ff2056c)

## 3단계에서 끝낸 것
- tokens.css를 r2 583변수로 재생성(기존 548 이름·값 변경 없음, 35 추가). 공통 모달 셸·버튼·필드는 r2 마스터(566:5766/5773/5795/5798, 506:863~878, 531:1827~1834)와 대조해 추가 변경 없음.

## 후속 단계 후보
1. 편집기(shadow DOM: ui545/editor.js, editor/editor.js) — 신규 토큰 `--editor-*` 16개(PC 800×680, Mobile 374×828 등)와 `--cine-editor-line*` 3개, 3D 의상 13~20번 8색(`--cine-3d-clothing-13..20`). 레이아웃 전체 재구성은 별도 배정 필요. 3D 프리뷰·실시간 렌더 유지.
2. 패턴 Character editor(534:5103 PC, 534:5141 Mobile): 패딩 20→0, 크기 760×522→800×680 / 358×798→374×828.
3. 컴포넌트 신규: Editor / Option tile, Color chip, Name field, Character / Self badge, Speech bubble, Modal / Notice, Ticket / Artwork scale 316·324·280.
4. 개별 모달 패턴 39종(일반 안내~영화 퀴즈, 캐릭터 이름 수정 Mobile sheet) 실화면 측정.
5. pill형 버튼(`en-btn`, `.vc-extra .outline`)·본문 하단 패딩 토큰 연결.
