# 살롱 v9 에셋 팩 · `box/models/salon_v9/`

CINÉ RENDEZ-VOUS **살롱(Salon)** 음악 감상존 · 문화예술 서가 · 2인 티테이블 · 집필 책상용 3D 에셋 팩입니다.
브랜치 `assets/salon-v9-20261226` (base: `box-space-20261222` @ `5bc78406c47b34dbb1cefea6ec4e18ce88efc33b`)에서 **새 폴더 `box/models/salon_v9/` 만 추가**했고, 기존 게임 코드(`box/index.html`, `box/salon_glb.js`, `box/desk_play.js` 등)·`main`·`box-space-20261222` 는 건드리지 않았습니다.

- 원본: `downloads/salon-v9-final-pack.zip` (16,577,877 B) 의 `glb/` 9종 + `art/` 4종을 **바이트 단위 그대로** 옮겼습니다 (sha256 13/13 일치).
- 파일 15개(에셋 13 + 문서 성격 2) = 에셋 13개 **15,367,958 B (≈14.7 MB)**: GLB 9종 15,173,088 B · 작품 WebP 4종 194,870 B
- 이 폴더에는 **문서 2개**(`README-ASSETS.md`, `manifest.json`)가 더 있습니다 — 전체 메타(용량·sha256·삼각형/정점·정규화 bbox·권장 배율)는 `manifest.json` 참고.
- ⚠️ 팩에 넣지 않은 구버전 2종: `salon-v9-sugar-bowl.glb`(황실풍 황동 각설탕통) → `salon-v9-sugar-bowl-bistro.glb` 로 교체, `salon-v9-typewriter.glb` → `salon-v9-typewriter-burgundy.glb` 로 교체.
- **`salon-v8-assets-wip-pack.zip` 누락 점검:** 15개 파일 모두 이미 `box/models/salon_v8/`(v8 PR #66 머지분, `box-space-20261222`)과 해시가 같습니다 → **누락 0건**, 이 브랜치에 별도 `salon-v8/` 폴더는 만들지 않았습니다.

## 폴더 구조

```
box/models/salon_v9/
├─ glb/     살롱 v9 GLB 9종
├─ art/     1965년대 아방가르드 미술 오마주 4종 (512×512 WebP · 벽면 텍스처용)
├─ manifest.json       파일 목록 · 용량 · sha256 · GLB 통계 · 권장 배율
└─ README-ASSETS.md    이 문서
```

---

## 1) GLB 9종 — 파일 크기 · 권장 실물 크기 (1.40 m 스타일 캐릭터 기준)

> 모든 GLB 는 **최장 변 = 1.0 으로 정규화**(원점 = bbox 중심, Y-up, 노드 변환 없음)입니다.
> `scale s` 는 정규화 모델에 **모든 축 균등하게** 곱하는 값이고, 바닥 정렬은 `y0 = −bbox.min.y × s` 입니다.
> 권장 실물 크기는 로비·살롱 기준(`chair_lounge` 방석 0.42~0.45 m · `table_oval` 상판 0.46 m · `espresso_lever` 0.46 m)에 맞춘 값입니다.

| 파일 (`glb/…`) | 용량 (B) | 삼각형 | 정규화 bbox X×Y×Z | 권장 배율 `s` | 권장 실물 W×H×D (m) | 기준 높이 | 바닥 정렬 `y0` (m) |
|---|---:|---:|---|---:|---|---|---:|
| `salon-v9-culture-bookcase.glb` | 1,649,416 | 23,316 | 1.001 × 0.863 × 0.177 | **1.30** | **1.30 × 1.12 × 0.23** | 전체 1.12 m (캐릭터보다 낮음) | 0.555 |
| `salon-v9-typewriter-burgundy.glb` | 2,625,888 | 55,585 | 0.867 × 0.554 × 1.001 | **0.40** | **0.35 × 0.22 × 0.40** | 높이 0.22 m (책상 위 전시 전용) | 0.111 |
| `salon-v9-listening-chair.glb` | 2,257,380 | 48,714 | 0.922 × 0.998 × 0.996 | **0.90** | **0.83 × 0.90 × 0.90** | **방석 0.43 m** · 팔걸이 ~0.55 m | 0.448 |
| `salon-v9-listening-ottoman.glb` | 1,446,112 | 12,616 | 0.788 × 0.576 × 0.643 | **0.72** | **0.57 × 0.42 × 0.47** | **상면 0.40 m** | 0.207 |
| `salon-v9-tea-chair.glb` | 1,514,876 | 14,400 | 0.744 × 1.000 × 0.735 | **0.955** | **0.71 × 0.96 × 0.70** | **방석 0.43 m** · 팔걸이 ~0.76 m | 0.478 |
| `salon-v9-tea-bistro-table.glb` | 1,724,680 | 13,756 | 0.746 × 0.999 × 0.746 | **0.529** | **0.39 × 0.53 × 0.39** | **상판 0.46 m** (지름 0.394 m, 티포트까지 0.53 m) | 0.264 |
| `salon-v9-sugar-bowl-bistro.glb` | 2,121,784 | 41,046 | 1.000 × 0.658 × 1.000 | **0.18** | **0.18 × 0.118 × 0.18** | 병 몸통 지름 0.115 m · 높이 0.118 m | 0.058 |
| `salon-v9-teaspoon.glb` | 917,456 | 2,350 | 0.222 × 0.110 × 1.001 | **0.14** | **0.031 × 0.015 × 0.140** | 길이 0.14 m (Z축이 길이 방향) | 0.009 |
| `salon-v9-cakefork.glb` | 915,496 | 1,818 | 0.199 × 0.052 × 1.002 | **0.155** | **0.031 × 0.008 × 0.155** | 길이 0.155 m (Z축이 길이 방향) | 0.004 |

**GLB 공통 규격**

- glTF 2.0 (trimesh export) · 정적 메시 · 애니메이션/스킨 없음 · 노드 2(`world` → `geometry_0`) · 메시 1·프리미티브 1 · 머티리얼 1
- baseColor **PNG 1024×1024 RGB 1장 내장** · `roughnessFactor 1.0` · `metallicFactor` 미지정(= glTF 기본값 **1.0**) · `doubleSided:false`
- ⚠️ **NORMAL(노멀) 속성이 없습니다** (POSITION + TEXCOORD_0 만) → 로드 직후 `geometry.computeVertexNormals()` 또는 기존 `salon_glb.js` 의 `creaseNormals()` 를 반드시 적용하세요.
- 9종 합계 **213,601 삼각형 · 153,489 정점**. 무거운 순: typewriter 55.6k > listening-chair 48.7k > sugar-bowl 41.0k > culture-bookcase 23.3k (모바일은 `web/` 경량 사본 권장).

**모델 앞면(+Z) 기준**

| 모델 | 앞면 | 비고 |
|---|---|---|
| culture-bookcase | **+Z** | 뒤판이 −Z (z ≈ −0.10) |
| listening-chair · tea-chair | **+Z** | 등받이가 −Z → 앉는 사람이 +Z 를 향함 |
| listening-ottoman · tea-bistro-table · sugar-bowl · 수저 | 좌우 대칭 | 회전 자유 |
| **typewriter-burgundy** | **−Z (키보드 쪽)** | 다른 모델과 반대 → **Y축으로 180° 돌려서** 배치 |

---

## 2) 아이템별 배치 가이드

### 2-1. `culture-bookcase` — 벽면 문화예술 서가 (서랍 3 + 4단 서가)
- 권장 `s = 1.30` → **W 1.30 m × H 1.12 m × D 0.23 m**, 바닥 정렬 `y0 = 0.555 m`.
  (v8 `open-bookcase` 가 쓰던 `fitW 1.30` 과 같은 폭 → `bookcase_293` 슬롯에 그대로 교체 가능. 1.40 m 로 키우면 H 1.21 m)
- 벽에 뒤판을 붙여 배치: 모델 중심에서 벽면까지 `D/2 + 0.01 ≈ 0.13 m`, 앞면(+Z)이 방 안쪽.
- 상단이 1.12 m 라 1.95 m 높이의 벽면 포스터·액자와 겹치지 않음. 기존 `bookcase_293` 자리(-2.04, -5.50 / rot 1.571)에 그대로.
- 재질: 월넛 + 종이책 → Phong `shininess 8~14`.

### 2-2. `typewriter-burgundy` — **전시 전용** (미니게임 절대 무수정)
- **`box/desk_play.js` 의 인터랙티브 타자기(딥 버건디 `#5F2231` · AZERTY 크림 키캡 · 딥그린 펠트 매트 · 키 눌림/타자 암/종이 당기기/봉투/우표)는 그대로 두세요.** 이 GLB 는 그 위에 올라가는 **평소 전시용 정적 소품**입니다 (클릭 → 미니게임 여는 동작·권한·카메라 모두 기존 `desk_play.js` 것 유지).
- 권장 `s = 0.40` → **0.35 × 0.22 × 0.40 m** (펠트 매트 포함). `desk_play.js` 타자기(매트 0.40 × 0.385 m, 본체 폭 ~0.35 m)와 같은 스케일입니다.
- **키보드가 −Z 를 향하므로 180° 회전**해서 책상 앞(앉는 사람 쪽)으로 키보드가 오게 합니다.
- 책상 상판 위 배치: `y = 상판 높이 + 0.111`(y0). 책상(`desk_writing_001`, w 1.30 × d 0.71) 상판 안쪽, 벽에서 0.15 m 이내.
- 색(`#5F2231`)이 `desk_play.js` body 재질과 같아 미니게임 열림/닫힘 때 색이 이어집니다.

### 2-3. 음악 감상존 — `listening-chair` + `listening-ottoman` (둘 다 **개별 착석**)
- **`listening-chair`**: `s = 0.90` → **0.83 × 0.90 × 0.90 m**, **방석 윗면 0.43 m** (모델 높이의 48 %), 팔걸이 ~0.55 m.
  - **착석 앵커**: 그룹 원점(바닥 중심) 기준 **(x 0, y 0.43, z +0.26)** — 방석 중심이 모델 중심보다 앞(+Z)으로 0.26 m 나와 있음.
  - 모델을 Y축 회전한 만큼 앵커도 함께 회전: `ax = px + lz·sin(rot)`, `az = pz + lz·cos(rot)` (`lz = +0.26`), `face = rot`.
- **`listening-ottoman`**: `s = 0.72` → **0.57 × 0.42 × 0.47 m**, **상면 0.40 m** (전체 높이의 96 %).
  - **자체 착석 앵커**: (0, **0.40**, 0) — 감상 체어와 별개로 **따로 앉을 수 있는 좌석**입니다 (좌석 2개 = seat 각각 부여).
  - 체어 앞(+Z)으로 0.15~0.25 m 띄워 두고, 체어와 겹치지 않게. (개념: `downloads/salon-listening-art-and-tea-full.png` 중앙)
- **좌석 높이 기준**: 캐릭터 키 1.40 m → 방석 0.42~0.45 m. 둘 다 그 범위 안입니다.

### 2-4. 2인 티테이블 2세트 — `tea-bistro-table` ×2 + `tea-chair` ×4 (의자 **4개 전부 개별 착석**)
- **`tea-bistro-table`**: `s = 0.529` → 상판 지름 **0.394 m** × **상판 높이 0.46 m** (바닥 받침 지름 0.233 m, 티포트까지 최고점 0.53 m).
  - 상판 윗면(y = 0.46) 위에 티포트·컵·소품을 올립니다. `y0 = 0.264`.
  - 슬롯: 기존 `table_oval_286` 자리(살롱 중앙) 또는 새 id 로 **2개** 배치.
- **`tea-chair`**: `s = 0.955` → **0.71 × 0.96 × 0.70 m**, **방석 윗면 0.43 m**, 팔걸이 ~0.76 m.
  - **착석 앵커**: (0, **0.43**, **+0.05**) (방석 중심이 모델 중심보다 +Z 로 0.05 m).
  - **의자 4개 모두 개별 id·개별 좌석(seat)으로 착석 가능하게** 배치 (테이블당 2개, 서로 180° 마주보게).
- 배치 간격(권장): 테이블 상판 중심에서 의자 앵커까지 **0.45~0.50 m**, 의자 정면(+Z)이 테이블 중심을 향하게. 테이블 2세트는 개념 시안처럼 왼쪽·오른쪽에 하나씩.

### 2-5. 티테이블 위 소품 — `sugar-bowl-bistro` · `teaspoon` · `cakefork`
| 소품 | 배율 | 실물 크기 | 바닥 정렬 y (테이블 위) | 메모 |
|---|---:|---|---|---|
| `sugar-bowl-bistro` | 0.18 | 병 지름 **0.115 m** × 높이 **0.118 m** | `0.46 + 0.058 = 0.518` | ⚠️ 바닥 스커트 주의 (아래) |
| `teaspoon` | 0.14 | 길이 **0.14 m** (0.031 × 0.015) | `0.46 + 0.009 = 0.469` | Z축이 길이 방향 · rotY 자유 |
| `cakefork` | 0.155 | 길이 **0.155 m** (0.031 × 0.008) | `0.46 + 0.004 = 0.464` | 3발 포크 · Z축이 길이 방향 |

- ⚠️ **`sugar-bowl-bistro` 바닥 스커트**: 바닥 높이(y ≈ −0.323)에 **반지름 0.5 까지 퍼진 납작한 스커트**(정점 313개)가 붙어 있어 bbox X/Z 가 1.0 으로 잡힙니다. **병 몸통(지름 0.64 정규화) 기준으로 스케일**하고, 스커트가 거슬리면 로드 후 `y < bbox.min.y + 0.004` 인 삼각형을 잘라내거나 투명 재질로 숨기세요.
- 상판 지름 0.394 m 안에 컵 2개와 겹치지 않게: 각설탕통은 중앙 약간 뒤, 티스푼·케이크포크는 각 컵 옆.

---

## 3) 미술 작품 4종 (`art/`) — 1965년대 아방가르드 **오마주**

- **512×512 RGB WebP · alpha 없음 · 배경 크림 `#F5F2EC`** — 액자와 은은한 그림자가 이미 들어간 정사각 크롭입니다. (3D 오브젝트 아님 · **벽면 텍스처용**)
- 4장 모두 **실제 화가 작품 복제가 아닌 1965년대 오마주**입니다 (권리 걱정 없이 게임에 부착 가능).
- ⚠️ 2×2 시트의 네 사분면을 그대로 잘라서 **액자 위치가 비대칭**입니다 (액자 = 413×413 px). 벽에 정사각 평면으로 통째로 얹으면 크림 여백이 보이므로 **아래 박스로 잘라 쓰거나**, UV 를 이 박스에 맞춰 좁혀 쓰세요.

| 파일 (`art/…`) | 용량 (B) | 모티프 (오마주) | 액자 크롭 박스 (x0, y0, x1, y1) |
|---|---:|---|---|
| `art-01-ultramarine.webp` | 37,892 | 울트라마린 단색면 — 이브 클랭풍 모노크롬, 금색 슬림 액자 | (74, 75, 487, 488) |
| `art-02-informel-black.webp` | 59,782 | 검정·황토 앵포르멜 — 피에르 술라주풍, 월넛 액자 | (25, 75, 438, 488) |
| `art-03-color-field.webp` | 16,262 | 적·주황·겨자 색면 사각형 — 요제프 알베르스풍, 금색 액자 | (74, 26, 487, 439) |
| `art-04-op-art.webp` | 80,934 | 흑백 동심원 옵아트 — 1960s 파리 옵아트, 월넛 액자 | (25, 26, 438, 439) |

- 권장: **액자 0.72 m × 0.72 m** (크롭 전 512 정사각 = 0.89 m × 0.89 m), 벽면 중심 **y 1.75~1.95 m**, 벽에서 **+0.006 m** 띄워 부착.
- 골드/월넛 액자가 이미 그려져 있으므로 별도 액자 모델 없이 `PlaneGeometry` + `MeshBasicMaterial`(또는 Phong `emissive 0.12~0.2`) + 따뜻한 픽처라이트.
- 권장 배치 (개념 시안 기준): 음악 감상존 벽면에 4점 가로렬 — `art-03` → `art-04` → `art-02` → `art-01` (또는 색 대비를 위해 `art-01`·`art-02` 를 좌우 대형으로).

---

## 4) Three.js **r128** 재질·조명 노트

- 이 GLB 들은 glTF `pbrMetallicRoughness`(baseColor 1장, roughness 1.0, **metallicFactor 미지정 = 1.0**) → r128 `GLTFLoader` 가 `MeshStandardMaterial` 로 읽고, **envMap 이 없는 이 씬에서는 금속면이 검게 죽습니다**.
- 로드 직후 **`MeshStandardMaterial` → `MeshPhongMaterial`(기본) / `MeshLambertMaterial`(완전 무광)** 로 바꾸세요 (`salon_glb.js` 의 `prep()` 패턴 그대로: `shininess 14`, `specular 0x222222`, `map.encoding = THREE.sRGBEncoding`, `map.anisotropy = Math.min(8, max)`).
- **NORMAL 속성이 없으므로** `creaseNormals()` (또는 `computeVertexNormals()`) 필수, 모든 메시 `castShadow = receiveShadow = true`.
- 바닥 정렬: `inner.position.y = −bbox.min.y × s` (위 표의 `y0`), 그룹 원점 = 바닥 중심.
- 재질별 권장값:

| 모델 | 재질 | 권장 |
|---|---|---|
| culture-bookcase | 월넛 · 종이책 | Phong `shininess 8~14` (종이책 면은 Lambert 가능) |
| listening-chair / ottoman | 코냑 가죽 · 월넛 · 황동 다리 | Phong `shininess 24~40`, `specular 0x3a3028` |
| tea-chair | 올리브 벨벳 · 월넛 | Phong `shininess 8~12` (벨벳 무광) |
| tea-bistro-table | 대리석 상판 · 황동 테두리 · 청동 받침 | Phong `shininess 30~45` |
| typewriter-burgundy | 딥 버건디 `#5F2231` 본체 | Phong `shininess 50~60`, `specular 0x5a4640` (`desk_play.js` body 와 같은 값) |
| sugar-bowl-bistro | 세로골 유리 | Phong `transparent:true, opacity 0.55~0.7, depthWrite:false`, `shininess 80~100` |
| teaspoon / cakefork | 브러시드 실버 | Phong `shininess 60~90`, `specular 0x9a9a94`, 약한 `emissive 0x0a0a0a` |

- 색공간: `map.encoding = THREE.sRGBEncoding` (r128), 렌더러 `outputEncoding = THREE.sRGBEncoding`.
- 발광: 픽처라이트·스콘스·샹들리에는 `emissiveMap` + 약한 웜 앰버 `PointLight` (r128 `three@0.128`).
- 용량: 9종 합계 **213,601 삼각형** — 전부 도입 시 추가 부하가 있으므로 모바일은 `box/models/salon_v8/web/` 처럼 경량 사본(30~50 % 감면)을 만드는 것을 권장합니다(특히 typewriter·listening-chair·sugar-bowl).

---

## 5) 기존 슬롯 치수 보정 권고 (1.40 m 캐릭터 · 로비 비율 기준)

| 슬롯 / 기존 값 | 지금 | **권장** | 근거 |
|---|---|---|---|
| `chair_lounge_287~290` 방석 높이(seatH) | 0.556 ~ 0.564 m | **0.42 ~ 0.45 m** | 캐릭터 발이 바닥에 닿지 않던 값. v9 `listening-chair`(0.90 m → 방석 0.43) · `tea-chair`(0.955 m → 방석 0.43)가 이 기준 |
| `table_oval_286` 상판(tableTop) | 0.585 m | **0.46 m** | 로비 테이블 0.46 m 와 통일. v9 `tea-bistro-table` 은 상판 0.46 m (배율 0.529) |
| `espresso_lever_001` 높이 | 0.46 m | **0.46 m 유지** | v8 에서 0.762 → 0.46 으로 낮춘 값 그대로 |
| (참고) `sofa_chester3_277` 방석 | 0.70 m | 0.45 ~ 0.48 m | 같은 보정 지침 |

---

## 6) 검증

- 13개 파일 `sha256` 모두 원본 ZIP(`salon-v9-final-pack.zip`)과 **바이트 단위 일치**, `manifest.json` 에 기록.
- GLB 재파싱 확인: 삼각형/정점/정규화 bbox/baseColor 1024×1024 RGB PNG 내장 — 위 표와 동일.
- 권장 치수의 방석·상판 높이는 **모델 실제 정점 분포**에서 측정한 값입니다
  (`listening-chair` 방석면 y_rel 0.481 · `tea-chair` 0.446 · `ottoman` 상면 0.961 · `tea-bistro-table` 상판 0.870).
- 컨셉 참고 이미지: `downloads/salon-listening-art-and-tea-full.png` (감상존 + 미술 4점 + 티테이블 2세트 통합 시안), `downloads/salon-1965-art-collection-sheet.png`.
