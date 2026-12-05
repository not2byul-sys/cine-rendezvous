# CINÉ RENDEZ-VOUS · 디자인 시스템 v1 (초기 기준)

기준 커밋: `ac2b300cf81f9cfde5cef240298094085387f1ec`. 현행 게임 UI가 원본이며 새 디자인을 제안하지 않는다. 초기 범위: HUD, 공통 모달/버튼, NPC 선택지, 주문 카드, 티켓, 수집함과 상세 오버레이의 기준. `tokens.css`는 원본 규격을 추출한 계약이며 아직 운영 UI에 import하지 않는다.

## 실행 가능한 기존 컴포넌트
| 영역 | 재사용 API / 클래스 | 원본 |
|---|---|---|
| HUD | createCinemaHUD, cinemaDockIcon, .vc-dock | ui545/proto.js, proto.css, app.css |
| 모달/버튼 | createCinemaModal, .vc-modal-footer .primary/.secondary | ui545/proto.js, proto.css |
| 주문 | openCinemaOrder, .vc-order-card | ui545/proto.js, proto.css |
| 티켓 | cinemaTicketPreview | ui545/proto.js, panels.js |
| 가방/수집함/상세 | .iv-list, .iv-grid, .iv-item, .iv-full-view | ui545/inv.js, proto.css, app.css |
| NPC 대화 | #actorMenu[data-dialogue=npc], .cine-choice-label, .cine-choice-text | index.html: cine-npc-dialogue-style, cine-npc-dialogue-scroll |
| 상황 액션 | #ctxbar button, data-mission | ui545/app.css, index.html |
| 알림 | toast(), #vc-first-gift | index.html, ui545/app.css |
| 설정·상영 | UI545.modal / UI545.openViewMode | ui545/app.js, more.js |

## 우선순위
원본 proto.css → 운영 연결 app.css → index.html 후행 오버라이드. 과거 Figma나 proto.css 단독 값을 최신 규격으로 오인하지 않는다. HUD의 현재 64px 및 NPC 192px/8px/6px/42px가 대표 사례. 새 UI에는 기존 공용 팩토리와 토큰만 사용하고 중복 CSS/인라인 스타일은 사전 협의한다. 모바일·PC의 구역별 예외와 실제 기능은 보존한다.

## 확인 절차
`index.html`(이 폴더)은 기존 CSS/JS를 직접 로드하는 격리된 HTML 쇼케이스. NPC 스타일은 기준 커밋에서 발췌한 복제본으로, 원본 변경 시 함께 동기화 필요. 테스트 페이지는 3D·서버·저장 로직을 실행하지 않는다. 시각 차이 및 실제 게임 QA는 Claude가 통합 후 확인. Figma의 변수/컴포넌트는 코드 토큰 이름에 대응해야 하며 실제 렌더링 확인 전 운영 마이그레이션 금지. 완성 범위 밖: 나머지 화면 전체, 3D 재질 및 조명, 전 컴포넌트의 상태별 시각 검증, 자동 동기화 및 Claude Design 가져오기.

## 협업
ChatGPT: 토큰 및 공통 컴포넌트 설계/승인. Claude: 테스트 결합 및 회귀 검증, 승인 후 실제 코드 연동. 이슈 #9에서 담당 영역과 커밋 공유, 확인 시 👍 리액션. 사용자 승인 전 main 병합·운영 배포 금지.

## 2026-12-02 사용자 Figma 수정 기준
- HUD 아이콘 24→20px, 상황 액션 46→42px, NPC 외부 패딩 8→6px, 행 패딩 6→4px, 최소 행 높이 42→38px, 공통 모달 섹션 간격 24px. Figma는 승인된 변경의 근거, 코드 토큰은 실행 기준. 이번에는 쇼케이스에만 반영, 게임 적용은 통합 QA 이후.
- 이름표·말풍선은 index.html의 NAMETAG/tag/nameTag/bubble에서 추출. 이름표는 화면 기준 근사값(카메라 거리 가변), 말풍선은 Canvas 원본 단위와 분리한다.
- 3D 팔레트: editor/catalog.js의 12색 및 itemColors, index.html의 SK/HAIRS, LP_DEF 및 공간 palette, 광원 기본색. 현재 12색은 코드 스냅샷이며 별도 원복 요청의 최종 확정본으로 간주하지 않는다. 피부 후보색과 실제 NPC 공통 피부 SK.lt 구분. LP_CUR은 관리자 저장값 우선. 재질 원색과 실제 조명 아래 보이는 색을 구분. 기본 로비 밝기 95%, 4200K, 헤미스피어 강도 .74, 키 .26, 카메라 보조 .22. 캐릭터 썸네일 헤미스피어 .62, 키 .4. 소프트 클레이 처리: 반사광 제거(specular 0, shininess 0), bumpScale .0016. 장면별 특수 효과는 기존 로직 유지.
- 전체 모달/버튼/카드/상태별 컴포넌트 확대 및 실제 게임 연동은 후속 검증 항목.

## 2026-12-05 Figma 가이드 등록 · 토큰 재대조 (사용자 지시)
- 기준 가이드: Figma 「CINÉ · Design System v1」 페이지 `505:948` (https://www.figma.com/design/jzgUUNCrSDmACH3dWpoxgT?node-id=505-948). 구성: 00 Start here · 01 Foundations(색·3D 팔레트·타이포·토큰 표) · 02 Components · 03 Game UI(HUD·알림) · 04 Patterns(모달·오버레이) · 05 Responsive QA · 06 Archive.
- 토큰 원천: Figma 변수 컬렉션 5개, 총 583개 — Primitives 129 · Semantic 224 · Responsive 71(PC/Mobile) · 3D Primitives 79 · 3D Semantic 80. 코드 쪽 등록 위치는 `ui545/tokens/tokens.css`(이름 규칙은 `scripts/build-design-tokens.mjs`).
- 12/05 재대조 결과: 583개 중 580개 일치, 3개만 Figma 값으로 갱신.
  | 토큰 | 이전 | Figma(현재) |
  |---|---|---|
  | `--cine-modal-button-height` | 48 | 42 |
  | `--cine-modal-button-gap` | 8 | 12 |
  | `--modal-content-gap-16-12` (Figma 이름 modal/content-gap-8-12) | PC 16 / Mobile 12 | PC 8 / Mobile 8 |
- 같은 날 가이드 기준으로 맞춘 컴포넌트(`ui545/app.css` 끝 블록): Notification / Toast `521:1110`, Notification / Gift body `521:1118`, Modal / 극장 후원 `531:4117`, Modal / 후원 방법 `531:4148`(Modal / List row 58).
- 가이드에 규격이 없어 그대로 둔 것: 「송금하기」 3단계 계좌 상자, 후원 방법 행의 앞 아이콘·보조 문구(문구·아이콘은 운영 내용 유지).
