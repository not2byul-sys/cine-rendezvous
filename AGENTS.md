# AGENTS.md — 씨네 랑데부(Ciné Rendezvous)

이 저장소에서 일하는 모든 AI(ChatGPT · Claude · Codex · 자동 실행 포함)는 **`CLAUDE.md`를 작업 원칙으로 따른다.** 이 파일은 그 문서를 가리키는 안내이며, 내용이 다르면 `CLAUDE.md`가 우선한다.

작업을 시작하기 전에 반드시 읽을 것:
1. `CLAUDE.md` 8절(작업 시작 필수 절차) — 이슈 #9 최근 댓글 확인, 한국어 보고.
2. `CLAUDE.md` 9절(Figma 디자인 시스템 동기화) — 단일 기준은 Figma 승인본, `LATEST.json` 확인.
3. `CLAUDE.md` 10절(디자인 시스템 구조 완료 기준 · 재발 방지) — **완료 = 구조 + 화면 + 기능**, 순서 게이트, 구조 자동 검사 통과 출력 없이는 완료 보고 금지, 작성자 ≠ 검수자.

요약: 화면 값만 맞추지 않는다. Figma가 묶어 둔 토큰을 같은 토큰으로 참조하고, 토큰 → Basic → Master → Patterns → Screens 순서로 아래 단계를 실제로 재사용한다. 새 프레임워크(Tailwind 등)·임의 값·main 병합·운영 배포는 사용자 승인 없이 하지 않는다.

**신규/수정 UI 필수:** `DESIGN_SYSTEM.md`를 작업 전 읽고 그 구조 및 간격 소유권, Alert/List/Overlay/Dock/HUD 단일 마스터, 검수 게이트를 준수한다. 위반 또는 미검증이면 통합 금지.
