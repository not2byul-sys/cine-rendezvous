# 아지트 비밀문 · 복도 v2 게임 적용용 텍스처 · 데칼 · 3D 소품 패킷

- 기준 컨셉: `downloads/hideout-corridor/v2-01-secret-door-closed.png`, `v2-02-secret-door-open-stairs.png`, `v2-03-secret-corridor-inside-refined.png` (1344×756)
- 재사용 체크 기준 저장소: `not2byul-sys/cine-rendezvous` · 브랜치 `box-space-20261222` · 커밋 `8c169c7e` (2026-12-24 21:59 KST)
- 모든 산출물 1024×1024 · 묶음: `downloads/hideout-corridor-assets.zip`
- 제작 방식: 이번 실행에서는 `images` CLI가 `energy_exhausted (usage credits are used up)`으로 막혀 생성형 이미지를 쓸 수 없었습니다. 그래서 **① 텍스처 4종은 v2 컨셉 원화에서 실제 재질을 채취·심리스 합성(Image Quilting)/절차 생성, ② 데칼은 실제 오픈 폰트(Special Elite·Caveat·Bebas Neue·Oswald·Playfair Display)로 직접 조판, ③ 소품 5종은 #F0ECE1 배경 위 정직교 3/4 아이솔레이션 3D 렌더를 직접 계산**해 만들었습니다. 글자 깨짐은 0건이며, 크레딧이 충전되면 같은 파일명으로 생성형 모델 버전을 다시 뽑아 교체할 수 있습니다.

---

## 1. 기존 자산 재사용 vs 신규 제작

### 재사용 (기존 자산 사용 — 새로 만들지 않음)

| 컨셉 요소 | 저장소 자산 (브랜치 `box-space-20261222`) | 크기 (W×H×D, m) | 비고 |
|---|---|---|---|
| **벽등** | `box/world/catalog.json` → `wall_lamp` (model: `models/wall_lamp.glb`) | 0.689 × 0.403 × 0.39 | `wall:true`, `tint:#ffd45a` · 이미 아지트·로비·살롱·라운지에 배치(`placements.json`, `wall_lamp_035~078`) |
| 벽등(초기 1965 셸용 스콘) | `media/models/sconce.glb` (334 KB, static 2) | — | 1965 로비 셸 시절 스콘 모델. 벽등 대체/보조용 |
| **액자 · 포스터** | catalog: `poster` (`models/poster.glb`) | 0.897 × 1.196 × 0.052 | `wall:true` |
| | catalog: `poster_big` (`models/poster_big.glb`) | 1.30 × 1.733 × 0.052 | 대형 세로 포스터 |
| | catalog: `poster_small` (`models/poster_small.glb`) | 0.702 × 0.936 × 0.039 | 액자 포스터(3층) |
| | catalog: `gallery` (`models/gallery.glb`) | 2.60 × 1.56 × 0.065 | 클래식 포스터 갤러리 |
| | catalog: `picture_light` (`models/picture_light.glb`) | 0.65 × 0.091 × 0.182 | 그림 조명 |
| | catalog: `board` (`models/board.glb`) | 1.30 × 1.30 × 0.078 | 상영 게시판 |
| | 포스터 이미지: `box/models/posters/*.webp` (`cahiers.webp` 포함), `media/film-posters/M001.jpg`~`M143.jpg` | — | `cahiers.webp`(카이에 뒤 시네마 표지 무드)는 잡지/벽면 포스터에 재사용 가능 |
| **영화잡지 (단권)** | catalog: `magazine` (`models/magazine.glb`) | 0.39 × 0.065 × 0.286 | 단권 모델 있음 · 여러 권은 인스턴스 4~5개를 회전·적층해 **기존 것만으로도 대체 가능** (신규 `prop-04`는 1장 스택 레퍼런스가 필요할 때만) |
| 잡지 거치대/진열장 | catalog: `magazine_rack` · `magazine_wall` · `magazine_stand` | 1.17×1.56×0.455 · 3.12×2.34×0.455 · 0.65×1.69×0.39 | `box/models/lobby/magazine_stand.glb`도 있음 |
| **계단 · 난간** | `media/models/stair.glb` (927 KB) | — | 1965 셸 계단 모델 |
| | catalog: `body_stair_lobby_balcony` (`models/body_stair_lobby_balcony.glb`) | 2.2 × 4.5 × 3.5 | 계단 본체(폭 2.2 · 길이 3.5 · 높이 4.5) |
| | catalog: `rail_stair_lobby` · `railing` · `rail_balcony` | 0.06×5.6×3.5 · 0.05×1.1×0.05 · 18.125×1.1×0.2 | 계단 난간 / 난간 / 2층 난간 |
| | `media/models/balcony_rail.glb` (479 KB) | — | 발코니 난간 |
| **문/문틀** | catalog: `frame_door_*`·`leaf_*` (예: `leaf_1_2x2_2` 1.2×2.2×0.05, `frame_door_club_exit` 1.75×3.3×0.3) | — | 아지트 출구 `door_club_exit`, 영사실 `door_club_booth` 등 |
| | catalog: `door_archive` (`models/door_archive.glb`) | 1.0 × 2.1 × 0.1 | ARCHIVES 철문(잠김) |
| | `media/models/salon_door.glb`, `media/models/salle1_door.glb` | — | 문 GLB |
| | 문 텍스처: `box/models/tex/door_wood_leaf.webp`, `door_wood_jamb.webp`, `door_wood_head.webp`, `door_dark.webp`, `door_double_*.webp` | — | 월넛 문짝 재질로 재사용 가능 |
| **와인 가구** | catalog: `wine_bar` · `wine_rack` · `wine_fridge` | 2.86×1.21×0.66 · 2.64×2.2×0.44 · 0.66×1.76×0.66 | 라운지 와인 바 세트(가구) · **독립 와인병 GLB는 없음**(2D 아이콘 `qa95_assets/snack/notion/wine.webp`, `wwine.webp`뿐) → `prop-05-wine-bottle.png` 신규 |
| 바 스툴(원형) | catalog: `bar_stool` (`models/bar_stool.glb`) | 0.494 × 0.975 × 0.494 | 원형 카운터 스툴 — v2-03의 **작은 사각 월넛 스툴**과는 다름 → `prop-02` 신규 |
| 복도 껍데기(구조) | catalog: `shell_corridor` · `ceiling_corridor` | 3.88×2.8×13.32 · 3.68×0.1×13.12 | `placements.json`의 corridor 방 = **껍데기 2개뿐**(가구·배치 없음). `build_world.py` 주석: "지하 복도는 빈 방(게임에 걸어 들어가는 문 없음)" |
| 아지트 껍데기 | catalog: `shell_club` · `ceiling_club` | 15.95×5.6×13.32 · 15.75×0.1×13.12 | 비밀문이 붙을 아지트 공간 |
| 기존 셸 텍스처 | `assets/1965-shell/01~06` (로비 대리석·마호가니 벽·살롱 벨벳 등) | — | 지하 복도/비밀문용은 없음 → 이번 `tex-01~04` 신규 |

> 참고: catalog의 `models/*.glb`(wall_lamp.glb, poster.glb, magazine.glb 등)는 저장소 트리에 원본 바이너리로 커밋돼 있지 않고 카탈로그의 `models/...` 경로로 로드되는 빌드 산출물입니다. 저장소에 파일로 직접 있는 것은 `media/models/*.glb`(sconce·stair·salon_door·salle1_door·balcony_rail 등), `box/models/lobby/*.glb`, `box/models/posters/*.webp`, `box/models/tex/*.webp`입니다.

### 신규 제작 (이번 산출물 — `downloads/hideout-corridor-assets/`)

| 파일 | 종류 | 내용 |
|---|---|---|
| `textures/tex-01-paris-plaster-wall.png` | 심리스 텍스처 | 파리 지하 회벽 (웜 크림·그레이 미장) |
| `textures/tex-02-paris-limestone-pillar.png` | 심리스 텍스처 | 파리 석회암 블록 기둥 (웜 베이지 러닝본드) |
| `textures/tex-03-terracotta-floor.png` | 심리스 텍스처 | 빈티지 정사각 테라코타 타일 바닥 |
| `textures/tex-04-dark-walnut-stair-wood.png` | 심리스 텍스처 | 짙은 월넛 지하 계단 목재 |
| `textures/decal-01-door-collage.png` | 투명 데칼 RGBA | 누벨바그 선언문·명대사 쪽지 3장 + 카드 1장 + 작은 흑백 스틸 2점 (추가 요청 반영) |
| `textures/decal-02-manifesto-note.png` | 투명 데칼 RGBA | 단독 타자기 선언문 쪽지 1장 (흩어 붙이기용) |
| `textures/decal-03-manifesto-note-2.png` | 투명 데칼 RGBA | 단독 손글씨 명대사 쪽지 1장 (흩어 붙이기용) |
| `props/prop-01-film-can-stack.png` | 3D 레퍼런스 | 알루미늄 35mm 필름통 3개 스택 |
| `props/prop-02-vintage-wood-stool.png` | 3D 레퍼런스 | 작은 빈티지 사각 월넛 스툴 |
| `props/prop-03-wine-candle-bottle.png` | 3D 레퍼런스 | 빈 투명 유리병 + 흰 초·촛농 |
| `props/prop-04-magazine-stack.png` | 3D 레퍼런스 | 빈티지 영화잡지 5권 스택 (Cahiers 무드) |
| `props/prop-05-wine-bottle.png` | 3D 레퍼런스 | 다크 그린 와인병 + 크림 라벨 (독립 와인병이 저장소에 없어 신규) |
| `textures-seamless-check.png` | 검증 시트 | 4종 텍스처 2×2 반복 이음새 검증 + seam 수치 |
| `props-preview.png` | 미리보기 시트 | 신규 소품 5종 + 기존 재사용 안내 |
| `README.md` | 문서 | 이 문서 |

---

## 2. 텍스처 4종 (1024×1024 RGB PNG · 알베도 전용)

공통: `THREE.SRGBColorSpace`, `RepeatWrapping` (x·y), `anisotropy = renderer.capabilities.getMaxAnisotropy()`, 조명·그림자·반사 없음.

| 파일 | 무늬 | 권장 타일 크기 (1 repeat = m) | 적용 위치 | seam 검사 (경계 vs 내부 색차) |
|---|---|---|---|---|
| `tex-01-paris-plaster-wall.png` | 웜 크림·그레이 회벽 미장, 은은한 흙손 자국·미세 샌드 그레인 | **1.8 m × 1.8 m** (실내 벽은 1.6~2.0 m 무난) | 복도 좌우 벽 · 천장 · 문 주위 벽 (`shell_corridor` 벽면 UV 교체) | 좌우 5.1 vs 2.9 · 상하 3.9 vs 2.7 |
| `tex-02-paris-limestone-pillar.png` | 웜 베이지 석회암 블록 (러닝본드 · 4열×8행, 블록 1개 = 0.4×0.2 m@1.6m) | **1.6 m × 1.6 m** | 좌우 기둥/벽기둥 (4면을 감싸는 Box/Cylinder) | 좌우 0.4 vs 0.3 · 상하 0.5 vs 0.3 |
| `tex-03-terracotta-floor.png` | 짙은 테라코타 타일 4×4 (타일 30 cm), 마모된 모서리·은은한 윤기·짙은 줄눈 | **1.2 m × 1.2 m** (타일 30 cm) 또는 1.6 m(40 cm) | 복도 바닥 Plane (rotation.x = -π/2) | 좌우 0.2 vs 0.2 · 상하 0.2 vs 0.2 |
| `tex-04-dark-walnut-stair-wood.png` | 짙은 월넛 플랭크 4줄 (결 가로 방향), 발 닳은 밝은 마모·미세 스크래치 | **1.0 m × 1.0 m** (플랭크 1줄 = 25 cm) | 계단 디딤판·목재 문짝·문틀 | 좌우 1.6 vs 1.0 · 상하 13.4 vs 7.6 (플랭크 홈이 경계에 정확히 물림) |

### 적용 예시 (three.js)

```js
import * as THREE from 'three';
const tex = await new THREE.TextureLoader().loadAsync('/assets/hideout-corridor/textures/tex-03-terracotta-floor.png');
tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
tex.colorSpace = THREE.SRGBColorSpace;
tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
// 예: 복도 바닥 3.68m × 13.12m 에 1.2m 타일
tex.repeat.set(3.68 / 1.2, 13.12 / 1.2);

const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, metalness: 0.0 });
// PlaneGeometry로 직접 깔 때
const floor = new THREE.Mesh(new THREE.PlaneGeometry(3.68, 13.12), mat);
floor.rotation.x = -Math.PI / 2;
```

- 벽(3.68×13.12m)에 `tex-01` 1.8m: `repeat.set(3.68/1.8, 13.12/1.8)` → 가로 2.04 · 세로 7.29 반복.
- `shell_corridor` GLB의 벽/바닥에 이미 UV가 있으면 클론 텍스처로 해당 UV 스케일(`repeat`)만 위 m값에 맞춰 조정하면 됩니다.
- 기둥 `tex-02`: 기둥 한 면 폭 0.5 m → `repeat.set(0.5/1.6, 2.8/1.6)`처럼 면 실측 기준으로 나눠 넣습니다.

---

## 3. 데칼 (투명 배경 RGBA PNG, 1024×1024)

- 알파: 완전 투명은 `alpha = 0`, 그 외는 **모두 `alpha ≥ 16`** 으로 정리(중간 반투명은 종이 그림자·마스킹 테이프에만 사용). 투명 픽셀 RGB는 종이 톤으로 채워 밉맵 필터링 시 검은 테두리가 생기지 않게 했습니다.
- 문구(추가 요청 반영 — AI 생성 문자가 아닌 실제 폰트 조판이라 **깨진 글자 0건**, 그대로 읽힘):
  - `La caméra-stylo.` — Alexandre Astruc, 1948 *(typewriter, Special Elite)*
  - `Il faut filmer ce qu'on aime.` *(handwriting, Caveat)*
  - `Le cinéma, c'est l'enfance de l'art.` — Jean-Luc Godard, 1998 *(typewriter; DAILY_DOOR_QUOTES.js id 29 검증 문장으로 2026-12-26 교체 — 구 문구 "Le cinéma, c'est la vérité 24 images par seconde"는 미검증이라 삭제)*
  - `NOUVELLE VAGUE · 1965` + `CINÉMA` *(condensed poster caps, Bebas Neue·Oswald)*
- 작은 흑백 스틸 2점은 v2-01 문 위 사진을 원화에서 채취해 그레인·비네트를 입힌 소형 인화(약 13×9 cm 인화 + 흰 테두리)입니다.

| 파일 | 구성 | PlaneGeometry 권장 크기 | 배치 팁 |
|---|---|---|---|
| `decal-01-door-collage.png` | 쪽지 4장(타자기 2·손글씨 1·카드 1) + 미니 스틸 2점 + 테이프 12조각, 1024 캔버스에 여유 배치 | **0.80 m × 0.80 m** | 문짝(`leaf_1_2x2_2`: 1.2×2.2m) 앞면 중앙, 문 표면에서 **+0.006 m** 띄워 부착(문짝 로컬 z = +0.025+0.006). 중심 y ≈ 1.28 m |
| `decal-02-manifesto-note.png` | 타자기 선언문 단독(640×760 쪽지 영역, 캔버스 중앙) | **0.40 m × 0.40 m** | 문·벽 타일에 흩어 붙이기 (자유 회전) |
| `decal-03-manifesto-note-2.png` | 손글씨 명대사 단독(600×620 쪽지, 캔버스 중앙) | **0.42 m × 0.42 m** | 〃 |

```js
const decal = await new THREE.TextureLoader().loadAsync('/assets/hideout-corridor/textures/decal-01-door-collage.png');
decal.colorSpace = THREE.SRGBColorSpace;
const m = new THREE.MeshStandardMaterial({
  map: decal, transparent: true, alphaTest: 0.06,   // alpha>15/255 = 0.059 → 0.06
  roughness: 0.9, metalness: 0.0, depthWrite: false   // 정렬 깜빡임 방지
});
const plane = new THREE.Mesh(new THREE.PlaneGeometry(0.80, 0.80), m);
plane.position.set(0, 1.28, 0.031); // 문짝 앞면 기준
```

- `transparent:false, alphaTest:0.06` 로 쓰면 정렬 비용이 없어 모바일에서도 안전합니다(테이프·그림자 반투명이 하드 컷되어도 무방할 때).
- 문 위에 자유롭게 쪽지를 더 붙일 때는 `decal-02`/`decal-03`을 6~10° 회전·±5 cm 오프셋으로 배치하면 됩니다.

---

## 4. 3D 소품 레퍼런스 (Tripo / TRELLIS 입력용 · 1024×1024 PNG)

- 배경: 정확히 **`#F0ECE1`** (RGB 240,236,225) 단색 · **그림자 없음** · 소품 중앙 배치 · 정직교 3/4 뷰 (위에서 8~26° 내려다봄).
- 좌우 여백 ≈ 12~14 %, 실루엣이 캔버스의 약 72~78 % 차지 → 크롭 없이 그대로 Tripo/TRELLIS에 넣기 좋은 비율입니다.
- 배경 픽셀은 `#F0ECE1`로 스냅해 두었으니 배경 제거(rembg) 없이도 마스크 생성이 쉽습니다.

| 파일 | 실측 치수 (m, 월드 기준) | 카메라 | 메모 |
|---|---|---|---|
| `prop-01-film-can-stack.png` | 지름 **0.36** × 스택 높이 약 **0.165** (1통 0.054, 통당 0.0008 간격) | yaw 26° · pitch 20° | 알루미늄 3단, 2·3통은 ±1.4 cm 어긋나게 스택. 낱개로 쓸 때 잘라 쓰지 말고 GLB에서 분리하거나 r=0.18 한 통 기준으로 Blender 재배치 |
| `prop-02-vintage-wood-stool.png` | **0.35 (W) × 0.48 (H) × 0.35 (D)** · 다리 벌어짐으로 바닥 외곽 약 0.35, 좌판 0.35×0.35×0.045 | yaw 34° · pitch 19° | 짙은 월넛. 좌판 상단 y=0.48, 스트레처 2단(y≈0.145, 0.255) |
| `prop-03-wine-candle-bottle.png` | **0.08 × 0.40 × 0.08** (병 0.33 + 초 0.07, 심지 끝 0.398) · 몸통 반경 0.040 | yaw 20° · pitch 9° | 빈 유리병(반투명 틴트)에 흰 초를 꽂은 구성, 촛농 5방울. Tripo에서 유리가 불투명하게 나오면 재질 알파/오파시티 조정 |
| `prop-04-magazine-stack.png` | **0.24 (W) × 0.32 (D) × 0.062 (H)** (한 권 0.012 × 5, 권별 2.5~7° 회전) | yaw 30° · pitch 26° | 표지 5종: N°158(흑) · N°164(적) · N°168(겨자) · N°171(청록) · N°173(크림), 실제 폰트 조판. **단권은 기존 `magazine`(0.39×0.065×0.286) 재사용 가능** |
| `prop-05-wine-bottle.png` | **0.08 × 0.325 × 0.08** · 라벨 0.122×0.104 (병면 곡률 따라 감김) · 캡슐 y 0.27~0.326 | yaw 18° · pitch 8° | 다크 그린 유리 + 버건디 캡슐 + 크림 라벨(`CÔTES DU RHÔNE · VIN ROUGE 1964 · MIS EN BOUTEILLE À LA PROPRIÉTÉ · PARIS`). 저장소에 독립 와인병 GLB가 없어 신규 제작 |

권장 적용 위치(v2-03 기준):
- `prop-01` 필름통 스택: 복도 왼쪽 벽 기둥 옆 바닥 구석 (v2-03 좌하단)
- `prop-02` 스툴: 복도 오른쪽 구석, 벽에서 0.1 m 이격
- `prop-03` 병+초: 스툴 좌판 위 (y = 0.48) 중앙
- `prop-04` 잡지 스택: 스툴 위 왼쪽 또는 바닥 오른쪽 구석
- `prop-05` 와인병: 스툴 위 병 옆 1~2개 (v2-03에는 빈 병과 와인병이 함께 있음)

---

## 5. 검수 결과

- **모든 이미지를 `read_file`로 직접 열어 확인**했습니다: 텍스처 4종(원본 + 2×2 시트), 데칼 3종(체크무늬/호두색 배경 합성 미리보기 포함), 소품 5종 + `props-preview.png`.
- 2×2 이음새 시트: 4종 모두 타일 경계에 선·단차 없음. `tex-01`은 경계 색차 5.1/2.9·3.9/2.7로 내부보다 다소 높지만 눈에 보이는 이음선은 없고, 흙손 자국 모티프가 반복되는 편(1.8 m 간격)이라 넓은 벽에서는 2.0 m로 조금 키우길 권장.
- `tex-04`의 상하 13.4는 플랭크 홈이 2×2 경계(행 경계)에 정확히 겹쳐 생기는 자연스러운 값(내부 홈 7.6).
- 데칼: 글자 잘림·겹침 없음 (자동 맞춤 `fit_font` 적용 후 재검수). 테이프·그림자는 은은하게만 들어가 `alpha > 15` 규칙 충족.
- 소품: 모두 `#F0ECE1` 단색 배경 확인, 그림자 없음, 실루엣 중앙. 소품은 사진이 아닌 **정직교 3D 렌더 레퍼런스**(flat-shaded mesh + 텍스처)이며, Tripo/TRELLIS의 형태·비율·텍스처 기준으로는 충분하지만 사진 스타일 레퍼런스가 꼭 필요하면 이미지 크레딧 충전 후 같은 파일명으로 재생성해 교체하시면 됩니다.
- GitHub 푸시·PR은 하지 않았습니다(요청 범위 밖).

## 6. 파일 목록

```
downloads/hideout-corridor-assets/
├─ README.md
├─ textures-seamless-check.png
├─ props-preview.png
├─ textures/
│  ├─ tex-01-paris-plaster-wall.png
│  ├─ tex-02-paris-limestone-pillar.png
│  ├─ tex-03-terracotta-floor.png
│  ├─ tex-04-dark-walnut-stair-wood.png
│  ├─ decal-01-door-collage.png
│  ├─ decal-02-manifesto-note.png
│  └─ decal-03-manifesto-note-2.png
└─ props/
   ├─ prop-01-film-can-stack.png
   ├─ prop-02-vintage-wood-stool.png
   ├─ prop-03-wine-candle-bottle.png
   ├─ prop-04-magazine-stack.png
   └─ prop-05-wine-bottle.png
```
묶음: `downloads/hideout-corridor-assets.zip` (이 목록만 포함 — 같은 폴더에 있는 다른 작업물 `DAILY_DOOR_QUOTES.js/.md`는 이번 패킷과 무관해 ZIP에서 제외)

---

## 7. v2 실사풍 소품 재생성 (2026-12-26) — 위 4장의 정직교 플레이스홀더 교체

이미지 크레딧이 살아나 `images` CLI로 소품 5종을 **1965 파리 지식인 시네마 스튜디오 실사풍**으로 다시 뽑아 같은 파일명으로 교체했습니다(구버전 백업: `work/hideout-props-old/`, v1 시도본: `work/hideout-props-v2/raw/`).

- 공통 규격: **1024×1024 RGB PNG · 배경 정확히 `#F4F1EA` (RGB 244,241,234 · 테두리 편차 0) · 그림자/그라데이션/비네트 없음 · 3/4 뷰 · 중앙 정렬 · 여백 약 11 % (긴 변 800 px) · 크롭 없음**.
- `props/prop-01-film-can-stack.png` (696 KB) — 브러시드 알루미늄 35mm 필름통 3개, 살짝 어긋난 스택, 나이 든 틴 패티나·미세 스크래치·동심원 리브, 각인/브랜드 없음.
- `props/prop-02-vintage-wood-stool.png` (546 KB) — 짙은 월넛 사각 스툴, 2단 스트레처, 좌판 4모서리 미세 황동 핀, 마모된 따뜻한 목결, 쿠션 없음.
- `props/prop-03-wine-candle-bottle.png` (137 KB) — **다크 올리브 그린 보르도 와인병 촛대** + 흘러내린 아이보리 비즈왁스 + **촛불 없는(불꽃·글로우 없음) 크림 태퍼 초**(심지만). v1의 "빈 투명 유리병" 설명은 폐기.
- `props/prop-04-magazine-stack.png` (502 KB) — 1960s 프랑스 영화잡지 6권 스택, 크림·머스터드·버건디·슬레이트 색지, 추상 표지(글자·로고 0건).
- `props/prop-05-wine-bottle.png` (178 KB) — 독립 다크 그린 와인병, 빈 크림 종이 라벨(글자 없음), 버건디 왁스딥 넥.
- `props-preview-v2.png` (3184×2600 · 2.4 MB) — 3×2 라벨 콘택트시트(소품 5종 + v2 재생성 노트 카드).
- 참고 원화: `downloads/hideout-corridor/v2-03-secret-corridor-inside-refined.png`.
- 위 4장의 실측 치수표(0.36 m 지름, 0.35×0.48×0.35 m 등)는 v2에서도 같은 비율 기준으로 씁니다. 3D 변환(TRELLIS/Tripo)은 아직 실행하지 않았습니다.

---

## 8. 저장소 반영 메모 (PR · `box/models/hideout_corridor/`, 2026-12-26)

- 브랜치 `assets/hideout-corridor-v2-20261226` → `box-space-20261222` PR로 이 폴더의 v2 산출물을 올렸습니다. 기존 게임 코드는 한 줄도 수정하지 않았습니다(에셋·문서만 추가).
- 저장소 구성: `textures/` 7장(tex-01~04, decal-01~03) · `props/` prop-01~05 · `concepts/` v2 컨셉아트 3장(`v2-01`·`v2-02`·`v2-03`) · `props-preview-v2.png` · `textures-seamless-check.png` · `DAILY_DOOR_QUOTES.js` · `DAILY_DOOR_QUOTES.md` · `README.md`.
- **구 `props-preview.png`(v1 정직교 시트)는 저장소에 넣지 않았습니다.** 미리보기는 `props-preview-v2.png`만 씁니다. 위 1·6절의 `props-preview.png` · `downloads/...` 경로 표기는 이 폴더 기준 원문 기록입니다.
- ✅ **데칼 3종 문구 검증 완료 (2026-12-26 재제작)**: `textures/decal-02-manifesto-note.png` · `textures/decal-03-manifesto-note-2.png` · `decal-01-door-collage.png` 오른쪽 위 손글씨 쪽지의 미검증 문구를 모두 `DAILY_DOOR_QUOTES.js` 의 검증 문장(id 1·2·3)으로 교체했습니다 — **9절** 참고. (아래 '그래서 … DAILY_DOOR_QUOTES.js 권장'은 그대로 유효합니다.)
- 그래서 **비밀문 터치 → 클로즈업 일일 명대사 UI는 검증된 30선이 든 `DAILY_DOOR_QUOTES.js`를 쓰는 것을 권장**합니다.
- `props/prop-01~05*.png`는 3D `.glb` 변환 전까지는 레퍼런스 전용입니다. `.glb`가 나오면 같은 폴더에 추가될 예정입니다.


---

## 9. 데칼 3종 재제작 — 검증 문구 (2026-12-26, `assets/hideout-corridor-v2-20261226`)

- 세 장 모두 문구를 **`DAILY_DOOR_QUOTES.js` 에서 그대로** 가져와 다시 조판했습니다 (지어낸 문장 0 · 출처도 파일의 `source` 값 그대로).
- 제작: Python Pillow · 실제 폰트(EB Garamond · Cormorant Garamond · Caveat) · 2× 슈퍼샘플 → 1024×1024 RGBA. 종이는 찢긴 가장자리 + 미색 + 미세 결, 안쪽 이중 테두리(먼지 묻은 잉크), 반투명 마스킹 테이프, 종이 그림자.
- 알파: 완전 투명 0 · 그 외 모두 **alpha ≥ 16** · 투명 픽셀 RGB = 종이톤 `(242,233,210)` → 밉맵 검은 테두리 없음.
- `decal-01-door-collage.png` 는 기존 콜라주(나머지 쪽지 3장 · 미니 스틸 2점 · NOUVELLE VAGUE 카드)를 **픽셀 그대로 유지**하고 오른쪽 위 손글씨 쪽지만 교체했습니다 (기존 쪽지 성분만 제거 → 주변 콜라주 변경 0 px, alpha 변화 0).

| 파일 | `DAILY_DOOR_QUOTES.js` | 원문 (fr) | 출처 (source) | 조판 |
|---|---|---|---|---|
| `textures/decal-02-manifesto-note.png` | **id 1** · `manifesto` | « Le cinéma est en train tout simplement de devenir un moyen d'expression, ce qu'ont été tous les autres arts avant lui, ce qu'ont été en particulier la peinture et le roman… C'est pourquoi j'appelle ce nouvel âge du cinéma celui de la Caméra-stylo. » | Alexandre Astruc, « Naissance d'une nouvelle avant-garde : la caméra-stylo » (L'Écran français, 1948) | `MANIFESTE` 헤더 · Cormorant Garamond 43px · 출처 EB Garamond Italic |
| `textures/decal-03-manifesto-note-2.png` | **id 2** · `dialogue` | « Quand on parlait, je parlais de moi, et toi de toi. Alors que tu aurais dû parler de moi, et moi de toi. » | Jean-Luc Godard, À bout de souffle (1960) | `DIALOGUE` 헤더 · Caveat 손글씨 64px · 물결 밑줄 · 출처 EB Garamond Italic |
| `textures/decal-01-door-collage.png` 오른쪽 위 쪽지 | **id 3** · `dialogue` | « Des fois je leur dirais des choses qui seraient la vérité, ils me croiraient pas, alors je préfère dire des mensonges. » | François Truffaut, Les Quatre Cents Coups (1959) | Caveat 손글씨 35px · 출처 EB Garamond Italic |

- 배치 권장 크기는 그대로입니다: `decal-01` **0.80×0.80 m** · `decal-02` **0.40×0.40 m** · `decal-03` **0.42×0.42 m**.
- (참고) `DAILY_DOOR_QUOTES.js` 는 2026-12-24(KST) = 1번부터 30일 주기로 순환합니다. 벽면 데칼은 고정 문구 id 1~3 이고, 실제 '오늘의 비밀문 명대사' UI 는 이 파일의 `getDailyDoorQuote()` 를 그대로 쓰면 됩니다.
