# 20 G4 준비 코드 6ed8738 — Claude 검수 (통합 위 병합)
- Node CLI `--self-test`: 21/21 PASS (ChatGPT는 JS 실행만, CLI 미실행이었음)
- 계약 8역할 18규칙의 선택자·파일이 e66ab92 CSS에 모두 존재. 81 케이스 ID 중복 0, 역할 확인 41, 제외 승인 0.
- 실제 브라우저(1280) observe()+validate() 표본(g4smoke.cjs, 경로는 검수용 임시):
  - 531:4404 매점 주문(Order) PASS · 531:5663 준비 중인 상영관(Alert) PASS
  - 543:5320 로비 Dock: `.cine-hud-dock` 0개 — hud-master.css는 있으나 런타임 HUD가 아직 마스터를 쓰지 않음 → G4 구현 대상(HUD 11케이스)
  - 531:6437 아이디 등록(Form): 현재 창에 `Content / Stack`(.cine-content-stack) 없음 → G4 구현 또는 역할 매핑 확정 필요
- 지적: identity는 text 또는 attribute 필수(값 null 불가) — runtimeRoute 작성 시 유의.
