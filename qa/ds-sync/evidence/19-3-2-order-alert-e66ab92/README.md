# 19-3-2 증거 — 통합 e66ab92 (base d28f992)
- 패턴 구조 실제 게임 3폭(320/390/1280): 관찰 33 · 위반 0 · 페이지 오류 0 (pattern-structure-run.log)
  - Order 603:6772 매점(openPanel shop): master·listVariant·header·listBody·footerArea·footer ✓
  - Alert 531:3112 준비 중인 상영관(openPanel closedh): master·notice·header·footer ✓
- 기능: 주문 5개 제한(5/5개), 제출 후 창 닫힘, 안내창 → 상영작 모집 이동, 일반 vc-modal 재사용 시 패턴 클래스 잔존 없음 (base d28f992와 동일 동작)
- 단위 테스트 321 / 298 통과 / 기존 실패 23, 새 실패 0
- 20(G4)으로 넘김: 게임 경로 미연결 변형 10종(NPC 사진 선택, 잠긴 출입문, 아이디·비밀번호 관리, 카드 앞/뒤 2종×2, 사진, 초대장, 첫 방문 선물), 440 선물 창 계약 추가
- 22(G6)로 넘김: 19-4 Form 창 초기 포커스·Tab 순환(Esc 닫힘은 정상)
