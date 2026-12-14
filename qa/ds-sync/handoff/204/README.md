# 204 · v9 간식 주문 UI 후보 (ChatGPT)
- 기준 실게임 SHA: cff95800498cfb658a5f16dbee11c1c48fb3e400.
- 승인 근거: #9 7707106304, 7707310102 / Notion 204. Figma handoff LATEST r2 (2026-12-03, 78c59c7) 구버전임. 신규 의미 토큰/variant 및 Figma 역반영·독립 검수 미완. **이 디렉터리는 live import 금지, 검수 전 통합 금지.**
- 파일: snack-pickup.css + snack-pickup.js. 기존 .cine-affinity, .cine-speech, .cine-npc-choice, .cine-btn를 재사용. 새 검정 버튼은 Basic의 내부 색 변수를 재사용하는 후보; 등록 위치는 공통 Basic variant로 옮기고 검수한다. CSS 구조/토큰 검사와 실제 화면 검수 필요.
- 준비 시간은 기존 IT/MENU의 상품 ID 매핑 제안으로 구현: 제조 10초, 간단 준비 5초, 바로 제공 3초. 메뉴 편집으로 추가되는 ID 기본 3초는 가정이며 Claude와 확정 필요.
- 기존 index.html의 cine-order-queue는 QV(shop,cafe,cbcafe,cbwine,cbsnack), cineOrderEnqueue/Tick/Pending, CINE_ORDQ.take를 제공하지만 매대 객체(e.g) 의존 및 재접속 시 즉시 ready. 따라서 기존 take를 그대로 호출하지 말 것.
- 통합 계약: Claude가 기존 결제 성공 후 Q에 고유 id/k/v/startedAt/readyAt 및 batch별 deadline(전체 준비 완료의 실제 시각 + 60000ms)을 저장. 모든 상품 동시 준비. 기존 상품 IT 이름, QA287SNACK 또는 기존 thumb 경로 제공. sync([{id,name,src,startedAt,readyAt,state}])에 epoch ms/queued|ready 전달, queue 변화마다 sync. 렌더링 모듈에는 상품 데이터 변경 권한 없음. onReceive(id,'eat'|'store')는 기존 가방/섭취 로직에서 지급 성공 확정 후 true 반환, 실패 false. 자동보관도 동일한 멱등 도메인 경로 사용, 남은 아이템만 성공 후 sync 및 기존 cine-tooltip으로 COPY.autoStored 안내. 큐/저장·복원·계정 격리·만료는 도메인 담당. 기존 매대 place/SEL/cineOrderCtx와 중복 안내 제거는 기능 통합에서 처리.
- NPC: 기존 NPC 팝오버 렌더러에서 prependOrderChoice 활용, 주문 액션은 즉시 showGreeting(기존 말풍선 DOM, 기존 주문 모달 열기 콜백). 실제 speech DOM이 3D sprite이면 기존 DOM 말풍선/버튼 앵커에 연결 검토, 새 임의 위치 금지. 기존 NPC 일반 항목 유지. 준비 성공 문구 COPY.preparing. 친분도와 주문 HUD 동시 표시 정책: 주문 HUD 우선, 종료 시 원래 친분도 복원. 상영 중 구매 제한 및 기존 상품 용량 가드 유지.
- 320/390/1280 실측, hover/focus/touch, 3/5/10, 중복 클릭/섭취중 실패/자동수령 경합/이동·복원, 60초 만료. 작성자 기본 검사와 별개로 독립 QA 및 CI 필수. 운영/main 금지.
