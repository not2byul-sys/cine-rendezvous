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

## 330화면 비교

양쪽에서 PC 1280×720, 모바일 390×844, 320×568 각각 110개를 수집했습니다. 같은 화면 키 330쌍을 모두 비교했습니다. 허용 오차는 기존 도구와 같은 0.5px입니다.

- 직접 비교 원시 결과는 동일 318, 기존 변동 목록에 해당해 제외 11, PC 카페 모달 1건입니다. 제외된 11개 화면 이름은 paired.md에 있습니다. 작성자의 이전 실행에서 제외된 6개와 달리, 새 제외 규칙을 추가한 결과가 아닙니다.
- 카페 화면의 기준 캡처는 .vc-modal 등장 애니메이션 시작값(투명도 0, Y 이동 +8px), 후보 캡처는 종료값(투명도 1, 이동 없음)을 기록했습니다. 두 커밋의 proto.css SHA-256은 모두 6ff99a7eeb086e12aa551bf9f522136b3c40a7b8b8aa2ed2e26a1811643d37e6이며, 열린 모달의 vc-enter 0.16초 시작/종료값과 일치합니다. 원본 차이 53개는 51개 요소의 y 좌표와 모달의 투명도·transform 두 속성입니다. 원시 캡처에서 확인한 해당 애니메이션 효과만 분석상 제거하면 51개 요소의 값이 모두 일치합니다. 원시 화면 비교와 재분석 JSON을 모두 보존했습니다.
- 기존 607ea78-r2 저장본과 비교하면 새로 수집한 통합 기준과 후보에서 각각 동일 36, 차이 278, 변동 제외 16입니다. 차이가 나온 화면 278개의 집합은 양쪽에서 정확히 같습니다. 예를 들어 flow-start/flex-start 직렬화 및 동일한 텍스트 치수 차이는 현재 통합 기준에도 관측됩니다. 저장본 비교에서 작성자가 보고한 324/0/6은 이 환경에서 재현되지 않았습니다. 이번 PR의 변경 영향은 같은 Chromium의 직접 대조로 판정했습니다.
- 원시 660개 계산 스타일은 raw-computed-styles.tar.gz, 개별 화면 검사와 콘솔 관측은 base-scan-report.json / head-scan-report.json, 수집 로그는 base-scan.log / candidate-scan.log에 있습니다.

PC 카페는 두 체크아웃에서 실제로 다시 열어 prefers-reduced-motion을 켜고 비교 대상 애니메이션·전환을 검수 하네스에서 비활성화했습니다. 0px 기준으로 51개 요소와 계산 속성 차이 0을 재현했습니다. 두 화면의 투명도는 1, transform은 none이었습니다. 재실행 캡처와 계산값은 cafe-stable/에 있습니다. 최종 직접 비교는 검증된 319쌍 일치(재실행 1 포함), 기존 변동 목록 제외 11쌍입니다.
