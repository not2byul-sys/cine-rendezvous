# CINÉ · Design System Implementation Contract
상태: 22-3 독립 검수 전 후보. 기준: 서인님 2026-12-10 지시, 이슈 #9 7581533294 / 7581597335. CLAUDE.md 9~11절 및 사용자 승인 절차를 함께 따른다.

## 1. 단일 기준과 계층
Figma 승인본이 TO-BE이며 기존 화면은 AS-IS다. 작업 전 #9, 노션 작업번호/선행 조건, 최신 LATEST.json(브랜치 `design-handoff-20261203`, CLAUDE.md 9절)과 Figma 변경을 확인한다. 최신 노드/변수 증거가 없으면 추정하지 않고 재추출을 요청한다.
Screen → Pattern → Master → Basic → Token. 화면은 콘텐츠·데이터·이벤트·상태를 전달하고 패턴은 승인된 variant와 공통 컴포넌트를 조합한다. Master는 Basic을 재사용하며 Basic과 Master의 고유 속성은 승인된 의미 토큰에 바인딩한다. 값이 같다는 이유로 다른 토큰을 사용하지 않는다. 토큰의 변경은 참조 경로를 따라 전 사용처에 전달되어야 한다.

## 2. 필수 공통 마스터
| 계열 | 공통 소유권 | 화면별로 허용되는 입력 |
|---|---|---|
| Alert Modal | Header/Heading/Body/Footer, 패딩·간격·타이포·버튼·딤드 | 제목/설명/승인된 액션 variant/이벤트 |
| List Modal | 공통 모달 셸, 탭·Row·Slot·List·스크롤·빈 상태·간격 | 데이터/선택/탭/행동 |
| Overlay | Stack·Media·Copy·Actions·Backdrop, 비율·간격·타이포·버튼 | 미디어 종류/콘텐츠/승인된 variant/이벤트 |
| Dock | 단일 마스터, 외곽·높이·패딩·간격·아이콘/라벨/툴팁 | 공간·착석·상영 상태, 메뉴 및 동작 |
| HUD | 단일 공통 조합, Dock/채널/컨트롤/토스트 등 공통 부품 | 공간·상태·데이터·이벤트 |

로비·아지트·상영관별 복제 마스터 금지. PC/Mobile 및 좁은 폭 차이는 승인된 반응형 토큰/variant에서 제어한다. 공통 헤더를 수정하면 그 헤더를 사용하는 모든 케이스가 동일하게 반영되어야 한다. 동일 마스터의 승인된 variant 차이는 허용하며 다른 유형의 불필요한 변화는 금지한다.

## 3. 신규 UI 작업 절차
1. 최신 승인 Figma node/variant/revision, 대응 기능과 기존 구현을 확인하고 #9에 작업 영역을 선언한다.
2. 기존 패턴/마스터/Basic/토큰에서 조합 가능한지 우선 확인한다. 가능하면 화면 전용 디자인 CSS 없이 구현한다.
3. 부족한 경우 기존 마스터의 승인된 variant 확장을 우선한다. 새로운 시각 규격이 필요하면 Figma에서 먼저 정의·승인 후 Token→Basic→Master→Pattern→Screen 순으로 연결한다.
4. 기존 기능·저장·계정·접근성을 보존한다. PC hover와 터치/키보드는 CLAUDE.md 11절을 따른다.
5. 코드 구조, 실제 화면, 기능을 별도로 검증하고 SHA와 증거를 남긴다. 독립 검수 및 ChatGPT 디자인 판정 후 기존 통합/배포 절차를 따른다.

## 4. 금지 및 예외
- 화면/공간별 gap, padding, margin, typography, button geometry, backdrop 등 공통 디자인 속성 재정의. 화면이 직접 토큰을 참조하는 방식도 공통 컴포넌트 우회다.
- 개별 CSS 복제, inline style로 디자인 규격 지정, !important로 공통 마스터 덮어쓰기, 승인되지 않은 리터럴/var fallback/미정의 토큰/임의 variant.
- 기존 UI를 먼저 복제하고 사후 토큰화하거나 Figma를 개발에 맞춰 변경하기.
- 예외는 Figma 근거, 범위/속성, 기술적 이유, 승인 기록, 검증 방법과 해소 계획을 명시한다. 0/100%/auto 등 구조적 값과 런타임 위치/게임 좌표는 시각 규격 우회가 아닌 경우에만 허용한다. 인화 캔버스 등 비DOM 아트도 별도 승인된 아트워크 규격을 단일 소스로 참조해야 하며 산발적 재정의 금지.

## 5. 코드 진입점 (22-2 최종 SHA에서 재확인)
- Tokens: ui545/tokens/tokens.css, tokens.map.json
- Modal: ui545/components/modal-master.css, ui545/pattern-dialog.js 및 pattern-dialog.css
- List/slot: ui545/components/inventory.css, special-list.css, modal-master.css
- Overlay: ui545/overlay-pattern.js, ui545/components/world-feedback.css, media-master.css
- Dock/HUD: ui545/components/hud-master.css, world-feedback.css
- Basic: ui545/components/button.css, icon-button.css, input.css, selection.css, media-master.css
- Special content(상영작·티켓·사진·좌석표·편집기 내용물): ui545/components/special-content.css
- app.css/proto.css/index.html 등은 기존 연결 및 레거시가 남아 있어 위 경로 목록만으로 구조 합격을 의미하지 않는다. 실제 활성 경로를 확인하며 공통 소유권을 침해하는 선언을 제거/격리한다.

## 6. 완료 게이트
- 정적: 모든 활성 사용처의 참조 경로, 속성 소유권, 토큰 바인딩, 중복/우회 및 예외 검증. 신규 화면은 등록된 패턴/variant를 명시한다. 미검증을 성공으로 집계하지 않는다.
- 동적: PC1280×720 / 390×844 / 320×640에서 실제 상태/진입 경로별 캡처·computed styles. 마스터 간격을 시험 변경해 모든 해당 인스턴스에 반영되는지 확인하고 원복한다. 다른 유형은 불변. Figma와 의도 외 차이 0.
- 기능: 기존 상호작용/데이터/저장 보존, 신규 회귀 실패 0. fixture만으로 실게임 합격 처리하지 않는다.
- 자동 검사: 기존 qa/design-tokens.test.cjs, qa/ds-sync 구조 검사와 strict 브라우저 러너를 확장한다. 정상 fixture 통과/위반 fixture 실패를 증명하고, 미실행/오류/누락은 실패. 22-4에서 CI 필수 체크 및 실제 통합 차단 설정을 검증한다. 현재 CI 강제 설정이 확인되기 전에는 수동 통합 게이트를 유지한다.
- 작업 결과에는 Figma revision/node, 후보 SHA, 공통 소유권·변경 범위, 테스트 명령/실행 로그·실측, 잔여 결함, 독립 검수 근거를 기록한다. 미검증 0, 위반 0, ChatGPT 디자인 승인 없이는 완료 금지. main 병합/운영 배포는 사용자 별도 승인.

## 7. 글의 톤: UX/UI 톤과 콘텐츠 톤 분리 (2026-12-25 17:51 서인님 지시)
- **UX/UI 톤**: 버튼 · 안내 · 알림 · 빈 화면. 짧은 해요체로 할 일이나 결과만 말한다. 감상을 넣지 않는다. 예) 「수집함에 넣었어요」
- **콘텐츠 톤**: 경험 카드 뒷면, 영화 카드 뒷면, 소품 글처럼 읽는 글. 절제된 평서체(~다)로 관찰과 사실을 적는다. 감탄 · 과장 · 느낌표 · 「~했어요」를 쓰지 않는다. 작품 이야기는 실제 내용만 쓴다.
- **인물의 말**: 대사 · 자기소개는 그 인물의 목소리이므로 정해진 말투(대부분 해요체)를 유지한다.
