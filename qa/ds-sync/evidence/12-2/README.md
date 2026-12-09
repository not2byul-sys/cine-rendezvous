# 12-2 독립 실행 기록

- [PR #26](https://github.com/not2byul-sys/cine-rendezvous/pull/26) 후보: 71d5bad02907b44e9b9d5fc78eebf6f044fc6028
- 통합 기준: 73fd4093b412d65c98f321cc3ae1256bae7efe24
- Figma r3: 원본 f8d8ac5c079003b49f2368800da9516e3d642e79, 추출 manifest·토큰 1189838d87cee47a3a76f73b885e7ea428378bd3. 브랜치의 LATEST.json은 여전히 r2를 가리켜, #26의 원본 lock과 #9에서 지정한 r3 커밋을 사용했습니다.
- 환경: Codex Cloud, Node 24.22.3, Chromium 156.0.8078.79. 두 SHA는 분리된 checkout에서 실행했습니다.

| 검사 | 결과 | 근거 |
| --- | --- | --- |
| 토큰 생성기 --check | r3 1,247, AS-IS 호환 193, 고정 6, 종료 0 | generator-check.txt |
| 기존 값 drift | 옛 이름 583개 중 누락 0. 값 변경 49개 중 현재 소비 이름 0, 현재 참조 61개 동일 | asis-drift.txt |
| 브라우저 모드 | 320·390·480·481·1280px, 3,989건, 불일치 0 | modes.txt |
| Figma 기대값 브라우저 표본 | 잠긴 r3의 alias를 독립 해석해 다섯 폭에서 POV, Detail/portrait와 Shadow DOM의 중첩 Surface·opacity 15개 관측 대조, 불일치 0 | figma-mode-samples.json |
| Node 자동 테스트 | 기준 294 통과/23 실패, 후보 298 통과/23 실패. 실패 파일·테스트명 신규 0, 해결 0 | base-node-test.tap, candidate-node-test.tap, failure-diff.txt |

실행 명령은 (1) node scripts/build-design-tokens.mjs <r3/tokens> --check, (2) node qa/ds-sync/tokens-asis-drift.cjs, (3) node qa/ds-sync/tokens-modes-check.cjs, (4) 각 SHA에서 node --test qa/*.cjs 입니다. Cloud에 Playwright 번들 Chromium이 없어 설치된 시스템 Chromium을 launch 옵션으로 지정했습니다.

화면 비교기는 7800c13의 qa/ui-scan/scan.cjs와 qa/ds-sync/compare.cjs를 사용했습니다. 이 환경에서 페이지가 멈추는 두 로컬 동기 요청은 체크아웃된 site-config.json 원문 응답과, 정적 서버의 /api/settings 404 응답을 검수 하네스에서 그대로 제공했습니다. 3D 렌더링 정지는 로비 진입 뒤에서 초기 프레임 앞으로 옮겼고, 두 SHA에 같은 조정을 적용했습니다. 추적 대상 코드에 이 조정을 적용하지 않았습니다. 디스크의 변경은 독립 검수 증거에 한정됩니다. 비교 범위는 외부 통신이 차단된 로컬 게임의 DOM과 계산 스타일입니다. 3D 픽셀·실서버 계정 동작은 이 자료의 판정 범위 밖입니다.
