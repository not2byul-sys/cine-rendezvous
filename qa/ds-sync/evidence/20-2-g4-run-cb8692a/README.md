# 20-2 (G4) 실제 게임 화면 구조 검사 1차 — 통합 cb8692a
runner: qa/regression/g4-screen-run.cjs · 경로표: qa/regression/g4-screen-routes.cjs (1280 마우스 · 390/320 터치, 페이지 오류 0)

| 결과 | 케이스 |
|---|---|
| 통과(3폭) | 543:5320 로비 기본 Dock · 543:5386 채널 펼침 · 531:4275 일반 안내 · 531:4304 확인/취소 · 531:4337 등록 권유 · 531:5663 준비 중인 상영관 · 531:4404 매점 주문 · 531:4496 카페 주문 · 531:4588 안내원 간식 주문 · 531:6437 아이디 등록 · 531:6480 이어하기 · 531:4983 선물 고르기 |
| 결함 → ChatGPT | 531:4674 꽃 주문(opanel('vendor')) · 531:4733 아지트 카페 · 531:4818 와인 바 · 531:4883 스낵 바 주문(opanel('cb*')): 옛 vc-modal로 열림, Order 마스터(.cine-dialog-frame[data-list-width=640]) 0개 / 531:6317 설정: Shared header · Content/Stack 0개 / 531:6388 아이디·비밀번호 관리: Form · header · footer는 있으나 Content/Stack 0개(20-3 범위) |
| 경로 미연결 | 656:8701 조작 방법(로비 HUD·설정에 진입점 없음), 상영관·아지트 HUD 7(티켓·구역 입장 필요), 543:5353 제한 안내 · 543:5419 첫 방문 선물 상태, NPC 팝오버 2, Modal 로비 나머지(상영작 안내 · 영화 정보 · 매표소 · 퀴즈 · NPC 사진 · 534 Frame 2), 회원명부, 상영관 Modal 4 |
- 주의: unmapped Figma 역할은 구조 실패로 세지 않고 별도(경로표 resolvedInstances:false). 계약 JSON은 수정하지 않음.
