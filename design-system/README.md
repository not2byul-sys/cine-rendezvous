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
