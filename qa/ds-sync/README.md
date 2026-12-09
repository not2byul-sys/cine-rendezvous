# 디자인 시스템 · CSS 싱크 작업 도구 (`qa/ds-sync/`)

ChatGPT 리드 · Claude 개발의 전용 프로젝트용 도구와 기준선입니다. 화면 코드는 여기 없습니다.

## 브랜치와 되돌리기
- 작업 브랜치: `refactor/ds-css-sync-20261205` (통합 `e89a9bf`에서 생성)
- 통합(`ui-v545-integrate-20261201`)·`main`·운영에는 이 브랜치에서 직접 푸시하지 않습니다. 반영은 PR → ChatGPT 독립 QA → 사용자 승인 뒤에만.
- 되돌리기: 이 브랜치의 커밋은 작업 번호(C03, C04 …)별로 나눠 올립니다. 문제가 나면 해당 커밋만 `git revert <sha>` 하고 아래 비교를 다시 돌려 0건인지 확인합니다. 브랜치 전체를 버려도 통합 브랜치는 영향이 없습니다.

## 도구
| 파일 | 하는 일 |
|---|---|
| `audit.cjs` | CSS 로드 순서, `!important`, ID 우선순위 올리기, 중복 선택자·재선언, 미정의 변수, JS의 스타일 의존을 집계(C01). postcss 필요: 임시 폴더에 `npm i postcss` 후 `NODE_PATH`로 지정. |
| `../ui-scan/scan.cjs --styles` | 화면 57개를 열어 캡처와 computed style JSON을 저장. |
| `compare.cjs` | 두 수집 결과를 화면·요소·속성 단위로 비교. 차이 0건이면 종료 코드 0. |

## 쓰는 순서
```
# 1) 현재 코드 수집 (약 4분, PC·모바일)
node qa/ui-scan/scan.cjs --pc=1280x720 --styles --out=/tmp/ds-now
# 2) 기준선과 비교
node qa/ds-sync/compare.cjs qa/ds-sync/baseline/e89a9bf /tmp/ds-now --out=/tmp/ds-diff.md
# 3) 기존 자동 테스트 (기준: 294 통과 / 23 실패, 목록은 baseline/e89a9bf/unit-tests.txt)
node --test qa/*.cjs
```
- 구조만 바꾸는 작업(C03~C05)은 2)에서 **차이 0건**이어야 합니다.
- 디자인 수치를 바꾸는 작업(C06~C12)은 차이 목록이 ChatGPT가 확정한 변경과 일치해야 하고, 그 밖의 차이는 0건이어야 합니다.
- `baseline/<sha>/volatile.json`의 화면(퀴즈·월드컵)은 실행마다 문제가 달라 판정에서 빠지고 따로 표시됩니다.

## 한계
- 헤드리스 크롬 · 외부 글꼴 미로딩 · 3D 그리기 중지 상태의 값입니다. 실기기·실제 GPU 화면은 별도 확인이 필요합니다.
- 화면 스캔은 "이미 방문한 사용자"로 시작합니다. 온보딩·첫 선물 알림·토스트·상황 액션·전화 POV·캐릭터 편집기 상태별은 아직 기준선에 없습니다(C01 문서 7절).

## RF06 (2026-12-08~) 기준선
- 기준 커밋은 통합 브랜치 `54a8517`(PR #10 병합). 지금 쓰는 기준선: `baseline/607ea78-r2/` — `54a8517`에서 전체 비교해 스타일 차이 0건 확인 (PC 1280×720 · Mobile 390×844 · 320×568 각 110개, 상태 격리 적용). `baseline/607ea78/`은 격리 전 첫 수집으로 이력 보존용, `baseline/e89a9bf/`은 다른 브랜치(`90eaca8`)에 있습니다.
- 수집: `NODE_PATH=<playwright> node qa/ui-scan/scan.cjs --pc=1280x720 --styles --states --out=/tmp/now` — **한 번에 하나만** 돌립니다.
- 비교: `node qa/ds-sync/compare.cjs qa/ds-sync/baseline/607ea78-r2 /tmp/now --out=/tmp/diff.md`
- 인벤토리 · 결정 기록: `G0-inventory.md`
