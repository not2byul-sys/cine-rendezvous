# 247 — 블렌더 스크립트로 3D 만들기

## 순서
1. `art/blender/<이름>.py` 에 `build(out)` 작성 — `common.py` 의 `box · cyl · empty · group · mat` 사용
2. `python art/build.py <이름>` — 만들기 → 최적화(gltf-transform dedup + meshopt) → 예산 검사 → `media/models/<이름>.glb` + `manifest.json`
3. `node --test qa/models.test.cjs` — 예산 · 이름 규칙 · 목록 확인
4. 게임: `cineModel('<이름>')` → 없거나 실패하면 `null` → 지금 코드 3D 그대로(대체 경로). `window.CINE_MODELS=false` 로 전부 끔

## 준비물
- 파이썬 `pip install bpy`(Blender 5.3 모듈) 또는 Blender 앱(`blender -b --python art/build.py -- <이름>`)
- 최적화(선택): `npm i -g @gltf-transform/cli` 또는 `GLTF_TRANSFORM=<경로>`

## 이름 규칙(게임 기능 연결)
| 앞머리 | 뜻 | 게임 동작 |
|---|---|---|
| `static_` | 움직이지 않는 장식 | 행렬 고정(합쳐 그리기 대상) |
| `seat_<종류>_` | 앉을 자리(빈 오브젝트) | 위치 = 엉덩이, 회전 = 보는 방향 |
| `door_` | 문(피벗 = 경첩) | 여닫기 |
| `act_<동작>_` | 누르는 물건 | 사용자 속성 `label` = 버튼 글 |
| `col_` | 충돌 상자 | 숨기고 막기에만 씀 |
| `cut_<x+·x-·z+·z->` | 카메라 잘라내기 벽 | 카메라가 넘으면 숨김 |
| `light_` | 점광원(빈 오브젝트) | 속성 `intensity · distance · color` |

## 예산(공간 하나)
그리기 횟수 ≤ 400 · 삼각형 ≤ 300,000 · 재질 ≤ 40 · 텍스처 한 변 ≤ 2048. 재질은 `common.PALETTE` 에서만.

## 축
단위 m · Blender Z-up / 앞 -Y → 내보내기에서 Y-up 으로 자동 변환.

## 교체 계획
1단계 캐릭터 제외 환경 전체(로비 · 아지트 · 상영관 · 야외) 한 번에 → 2단계 캐릭터 · 간식.
