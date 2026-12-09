# 14-B 실화면 대조 — 14-A 499e6b9 견본 vs Figma (12/10)

`code-<폭>-<노드>.png` = `qa/ds-sync/g2-button-preview.html`의 해당 견본(등록 목록 g2<Group>[index], 교차 인덱스 기준) 캡처, `figma-<노드>.png` = Figma 같은 노드(읽기 전용 캡처, 투명 배경).
크기: 1280에서 11개 모두 Figma 크기와 같음(HUD 376×64 · Slot 189×250 · Line 430×75 · Bubble 430×68 · Shared header 800×65 · Toast 169×44(글자 폭) · Gift 260×52 · Screening 390×432 · Ticket 430×305 · Seat map 390×318 · Editor options 490×475).

찾은 차이(14-A 보완 필요):
1. **Modal / Shared header 설명 글자 15px → Figma 14px**(566:5769 fontSize 14, 변수 미바인딩, line-height 20 바인딩). 코드 `.cine-dialog-description{font-size:var(--ds-rsp-modal-description-size)}`(15px)는 Figma가 이 노드에 묶지 않은 토큰(구조 검사 H에도 잡힘).
2. **Content / Screening list "준비중" 카드 그림 자리 채움 없음 → Figma #725d52(support/600 바인딩)**(1682:23049 Thumbnail). 코드에서는 카드 배경색만 보임(구조 검사 I에 `--ds-pal-support-600` 미사용으로도 잡힘).
그림 차이(코드 견본 이미지 vs Figma 이미지 채움)는 자산 차이라 판정 제외. 편집 옵션 "캐릭터 선택" 글자색은 Figma와 같음(#f6f0ea, 캡처 배경 차이로 흐리게 보일 뿐).
