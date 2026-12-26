# 1965 보헤미안 아지트(`club-boho-1965`) 가구·소품 GLB 6종 + 심리스 텍스처 2종 에셋 팩

CINÉ RENDEZ-VOUS 지하 아지트 **1965 보헤미안 아지트(`club-boho-1965`)** 공간용 3D 가구·소품 GLB 6종과 심리스 텍스처 2종입니다.
브랜치 `assets/hideout-boho-1965-20261226` (base: `box-space-20261222` @ `2e1322c`)에서 **새 폴더 `box/models/hideout_boho_1965/` 만 추가**했고, 기존 게임 코드는 한 줄도 수정하지 않았습니다.

- 원본 컨셉: `club-boho-1965` 인테리어 컨셉 원화 (2026-12-26) · 살롱 v8 재사용 가구 반영본
- 파일 **20개** 합계 **16,582,173 B (약 15.8 MiB)** — GLB 6 + `glb/normalized/` 3 + `references/` 6 + `textures/` 2 + 문서 3 (`README.md` · `manifest.json` · `glb/GLB_MANIFEST.md`)
- 기계 판독용 메타: [`manifest.json`](manifest.json) · GLB 상세 스펙: [`glb/GLB_MANIFEST.md`](glb/GLB_MANIFEST.md)

## ⚠️ 이 팩에서 뺀 것 (사용자 확정)

| 뺀 항목 | 파일 | 이유 · 대신 쓸 것 |
|---|---|---|
| **`06-terracotta-sofa`** (테라코타 주황 소파) | `06-terracotta-sofa.glb`, `06-hideout-terracotta-sofa.png` — **업로드하지 않음** | **사용자 확정 제외.** 주황 소파 자리는 **기존 살롱 v8의 코냑 가죽 의자/소파를 재사용** — `box/models/salon_v8/glb/salon-v8-cognac-sofa.glb` (경량 `box/models/salon_v8/web/cognac-sofa.glb`) · `box/models/salon_v8/glb/salon-v8-cognac-armchair.glb` (경량 `box/models/salon_v8/web/cognac-armchair.glb`) · 세이지 암체어 `box/models/salon_v8/web/sage-armchair.glb` |
| **`tex-03-kitchen-tile`** (주방 타일) | `tex-03-kitchen-tile.png` — **업로드하지 않음** | **사용자 확정 제외.** 주방 영역은 기존 적벽돌 마감 유지 |

## 폴더 구조

```
box/models/hideout_boho_1965/
├─ README.md                  이 문서 (배치 가이드)
├─ manifest.json              파일·GLB·텍스처 메타 (기계 판독용)
├─ glb/                       GLB 6종 + GLB_MANIFEST.md
│  └─ normalized/             02 · 03 · 04 무광 보정본 (metallic 0 · roughness 0.50~0.55)
├─ references/                레퍼런스 PNG 6장 (1024×1024 RGB · #F4F1EA 배경)
└─ textures/                  심리스 텍스처 2장 (1024×1024 RGB PNG)
```

## 1) GLB 6종 (`glb/`)

`stabilityai/stable-fast-3d` (SF3D, Hugging Face Space)로 레퍼런스 1장 → glTF 2.0 `.glb` 변환한 정적 메시입니다.
공통: 매직 `glTF` · 버전 2 · 선언 길이 = 파일 길이 · 노드 1 · 메시 1 · 머티리얼 1(PBR metallic-roughness, 이름 없음) · `POSITION`/`NORMAL`/`TEXCOORD_0` (**TANGENT 없음**) · baseColor 1024² JPEG + normal 1024² JPEG 내장(외부 파일 없음) · `alphaMode=OPAQUE` · `doubleSided=false` · KHR 확장 없음 · `trimesh` 로드 OK.
SF3D 설정(6종 동일): Foreground Ratio `0.85` / Remeshing `None` / Target Vertex Count `−1` / Texture Size `1024`.

| # | 파일 | 내용 | 용량(B) | 삼각형 | 정점 | metal / rough | bbox X×Y×Z (정규화) | minY | sha256(앞12) |
|---|---|---|---:|---:|---:|---|---|---:|---|
| 1 | `glb/01-cognac-sofa.glb` | 터프팅 코냑 가죽 소파 (2인) | 1,070,548 | 25,260 | 15,770 | 0.001 / 0.659 | 0.953 × 0.572 × 0.790 | −0.2357 | `ceeeafdf8ecb` |
| 2 | `glb/02-projector-cart.glb` | 빈티지 16mm 영사기 + 월넛 롤링 카트 | 1,331,444 | 26,432 | 21,599 | 0.143 / 0.333 | 0.619 × 0.914 × 0.628 | −0.4414 | `47b4bdd8ec6f` |
| 3 | `glb/03-cream-fridge.glb` | 크림빛 빈티지 냉장고 (크롬 손잡이) | 1,011,344 | 27,840 | 15,770 | 0.000 / 0.108 | 0.544 × 0.922 × 0.560 | −0.4399 | `908a955d8e16` |
| 4 | `glb/04-stove-sage-cabinet.glb` | 가스오븐 레인지 + 세이지그린 하부장 | 1,293,756 | 35,688 | 20,370 | 0.367 / 0.095 | 0.971 × 0.721 × 0.771 | −0.3195 | `51ef86fc6aba` |
| 5 | `glb/05a-wood-dining-table.glb` | 원목 다이닝 테이블 | 1,032,248 | 20,276 | 15,572 | 0.001 / 1.000 | 0.936 × 0.586 × 0.820 | −0.2417 | `57c1ebc28e17` |
| 6 | `glb/05b-vintage-chair.glb` | 빈티지 턴드 오크 의자 **v2** (살 5개 + 케인 좌판) | 1,001,052 | 17,340 | 14,609 | 0.001 / 0.329 | 0.551 × 0.960 × 0.631 | −0.4503 | `1fb712ccd2f1` |

### `glb/normalized/` — 무광 보정본 3종 (**02 · 03 · 04는 이쪽 사용 권장**)

원본은 건드리지 않고 머티리얼의 `metallicFactor`만 0.0으로 내리고 `roughnessFactor`를 올린 복사본입니다 (메시·UV·노멀·텍스처 = BIN 청크 **바이트 동일**, JSON 청크의 PBR 계수만 다름).

| 보정본 | 원본 metal / rough | 보정 후 | 용량(B) | sha256(앞12) | 왜 |
|---|---|---|---:|---|---|
| `glb/normalized/02-projector-cart.glb` | 0.143 / 0.333 | **0.0 / 0.55** | 1,331,412 | `199aacd5c8cb` | 금속 계수 때문에 금속 부품이 어둡게 뜰 수 있음 |
| `glb/normalized/03-cream-fridge.glb` | 0.000 / 0.108 | **0.0 / 0.50** | 1,011,328 | `04464fb81f30` | rough 0.108 → 스튜디오 조명에서 플라스틱처럼 번쩍임 |
| `glb/normalized/04-stove-sage-cabinet.glb` | 0.367 / 0.095 | **0.0 / 0.50** | 1,293,724 | `7e5b9d5e3677` | **가장 심함** — env map 없는 씬에서 스토브 상판·손잡이·오븐 문이 검게 꺼져 보임 |

- env map(환경 맵)이 있는 씬이거나 금속 반사를 살리고 싶으면 원본 `glb/*.glb`를 쓰면 됩니다.
- 01 · 05a · 05b는 metal 0.001 수준(실질 무금속)이라 원본 그대로 사용.
- roughness/metal 텍스처가 없어 재질 표현은 baseColor + normal + 스칼라 계수에 한정. `MeshStandardMaterial`(three.js GLTFLoader 기본)로 바로 로드됩니다.

## 2) 배치 가이드 (three.js)

### 좌표 · 정면 규칙
- **Y-up** · **원점 = bbox 중심** (바닥이 y=0이 아님) · 최대 치수 ≈ 1.0 정규화(SF3D 출력 그대로).
- 실물 크기: **`scale = 원하는 높이(m) ÷ bbox Y`**.
- 바닥 정렬: **`position.y = −minY × scale`** (minY가 음수이므로 `+ (−minY)×scale` 만큼 올림).
- **정면은 −Z** — +Z 쪽에서 보면 뒷면이 보입니다. 게임의 다른 GLB처럼 +Z를 정면으로 쓰는 쪽이면 **`rotation.y = Math.PI` (180°)** 돌려서 배치.

```
const gltf = await new GLTFLoader().loadAsync('/box/models/hideout_boho_1965/glb/normalized/04-stove-sage-cabinet.glb');
const m = gltf.scene;
const s = 1.276;                        // 예: 높이 0.92 m
m.scale.setScalar(s);
m.position.set(x, 0.3195 * s, z);       // position.y = -minY * scale
m.rotation.y = Math.PI;                 // 정면(-Z) → +Z 로 180° 회전
scene.add(m);
```

### 배율 예시 (높이 기준 참고값)

3/4 뷰에서 뽑은 bbox라 Z·Y가 조금 부풀 수 있습니다. 아래는 **높이 기준 참고 예시**이고, 씬에서 1.40 m 캐릭터와 나란히 놓고 눈으로 확인해 미세 조정하세요.

| 파일 | 기준 높이(m) | scale | position.y (= −minY×scale) | 그때 bbox X×Y×Z (m) |
|---|---:|---:|---:|---|
| `01-cognac-sofa.glb` | 0.85 | 1.487 | 0.351 | 1.42 × 0.85 × 1.17 |
| `02-projector-cart.glb` | 1.10 | 1.204 | 0.531 | 0.75 × 1.10 × 0.76 |
| `03-cream-fridge.glb` | 1.45 | 1.573 | 0.692 | 0.86 × 1.45 × 0.88 |
| `04-stove-sage-cabinet.glb` | 0.92 | 1.276 | 0.408 | 1.24 × 0.92 × 0.98 |
| `05a-wood-dining-table.glb` | 0.76 | 1.297 | 0.313 | 1.21 × 0.76 × 1.06 |
| `05b-vintage-chair.glb` | 0.95 | 0.990 | 0.446 | 0.55 × 0.95 × 0.62 |

### 배치 주의사항
- **03 · 04 뒷면**: 비노출면(뒷판)은 단일 시점 추정이라 **평면적이고 뭉갠 회색빛** 텍스처입니다(03 냉장고 뒤판 · 04 스토브 뒤쪽). 뒤가 보이지 않도록 **벽 쪽에 붙여 배치**하세요. 02 카트 후면도 다소 뭉갬.
- **02 상판 아래 작은 수직 가닥 1개**: 카트 상판 바로 아래 중앙에 얇은 수직 가닥(스파이크) 1개가 튀어나와 있습니다(뒤쪽에서 보임). 카메라·동선에서 덜 보이는 방향으로 돌리거나, 필요하면 가려 두면 됩니다.
- **05b (v2)** 는 턴드 오크 살 5개 + 케인 좌판. 살 사이 구멍 16곳이 알파 매트 덕분에 3D에서도 뚫려 있습니다. 02 릴 창 구멍 11곳도 뚫려 있음. 03은 도어 하이라이트가 배경색과 같아 구멍 처리하지 않았습니다.
- **01** 앞면 버튼터프팅·쿠션·다리 4개·등받이 날개까지 양호, 뒤판은 무늬 없는 가죽면. **05a** 상판 결·다리 4개 양호, 결함 없음.
- **삼각형 수 17,340 ~ 35,688** — SF3D 원본 토폴로지(Remeshing None). 웹 게임에서 무거우면 decimate 권장. GLB 6종 합계 6,740,392 B (약 6.4 MiB) (+ `normalized/` 3종 3,636,464 B).

## 3) 레퍼런스 PNG 6장 (`references/`, 1024×1024 RGB · 배경 `#F4F1EA`)

| 파일 | 내용 | 용량(B) | sha256(앞12) |
|---|---|---:|---|
| `references/01-hideout-tufted-cognac-sofa.png` | 터프팅 코냑 소파 | 390,653 | `64de616d4cf5` |
| `references/02-hideout-projector-cart.png` | 영사기 + 롤링 카트 | 424,497 | `94a7f1a36993` |
| `references/03-hideout-cream-fridge.png` | 크림 냉장고 | 344,235 | `d8aa7aeac74c` |
| `references/04-hideout-stove-sage-cabinet.png` | 가스오븐 + 세이지 캐비닛 | 504,630 | `a6cb7ad7d64b` |
| `references/05a-hideout-wood-dining-table.png` | 원목 다이닝 테이블 | 197,721 | `7f05b741fe57` |
| `references/05b-hideout-vintage-chair.png` | 빈티지 의자 **v2** (턴드 오크 + 케인 좌판) | 302,935 | `bc222427a99a` |

- `05b-hideout-vintage-chair.png`는 v2 원본이며 GLB 변환 입력과 같은 파일(sha256 일치)입니다.
- `06-hideout-terracotta-sofa.png` 레퍼런스는 이 팩에서 제외 (위 "뺀 것" 참고).

## 4) 심리스 텍스처 2장 (`textures/`, 1024×1024 RGB PNG · 알베도 전용)

| 파일 | 재질 | 1 repeat 권장 | 용량(B) | sha256(앞12) |
|---|---|---:|---:|---|
| `textures/tex-01-floor.png` | 아지트 본방 바닥 — **베르사유식 기하학 파켓** (허니 오크 스트립 격자 + 월넛/체스트넛 삼각 플랜크 인레이, 새틴 바니시). 패널 4×4 (1패널 ≈ 60 cm) | **2.4 m × 2.4 m** | 2,185,978 | `44279ab6862d` |
| `textures/tex-02-wall.png` | 아지트 벽 — **노출 적벽돌 러닝본드** (러스티 브라운/엠버/초콜릿 벽돌 자연 편차 + 크림베이지 줄눈). 28단 × 10장 (벽돌 ≈ 24 cm × 8.8 cm), 홀/짝 단 반 장 엇갈림 | **2.4 m × 2.4 m** | 1,817,296 | `636430b55633` |

- 좌우·상하 완벽 심리스 (2×2 타일링 검증 완료 — 이음새 경계 색차가 내부 인접 경계 범위 이내: `tex-01` 좌우 9.3 · 상하 12.6 / `tex-02` 좌우 7.5 · 상하 9.0).
- 적용: `tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();` · 예: 바닥 6 m × 5 m → `tex.repeat.set(6 / 2.4, 5 / 2.4)`.
- `tex-03-kitchen-tile`(**주방 타일**)은 사용자 확정으로 **제외** — 주방은 기존 적벽돌 마감 유지.

## 5) 재사용 자산 (새로 만들지 않음)

| 자리 | 기존 자산 |
|---|---|
| **주황(테라코타) 소파 자리** — `06` 제외분 대체 | `box/models/salon_v8/glb/salon-v8-cognac-sofa.glb` (경량 `box/models/salon_v8/web/cognac-sofa.glb`) · `box/models/salon_v8/glb/salon-v8-cognac-armchair.glb` (경량 `box/models/salon_v8/web/cognac-armchair.glb`) · `box/models/salon_v8/glb/salon-v8-sage-armchair.glb` (경량 `box/models/salon_v8/web/sage-armchair.glb`) — **살롱 v8 가죽 의자/소파** |
| 그 외 재사용 | 살롱 v9 `box/models/salon_v9/web/*.glb` (listening-chair · listening-ottoman · tea-bistro-table · tea-chair) · 복도 v2 `box/models/corridor/candle.glb` · `wine.glb` · 살롱 v8 텍스처 `box/models/salon_v8/textures/*` |

## 6) 라이선스

- **GLB 6종 (+ `normalized/` 3종)**: `stabilityai/stable-fast-3d`(SF3D) 출력 — 모델 카드 **`stabilityai-ai-community`** (Stability AI Community License). 연구·비상업 및 연 매출 100만 달러 미만 상업 이용은 무료 조건으로 알려져 있으나, 공개·출시 전 원문 조건을 한 번 더 확인하는 게 안전합니다(직전 `hideout_corridor` 5종과 동일).
- **텍스처 2종 · 레퍼런스 6장**: 이 프로젝트용 신규 제작(`club-boho-1965` 컨셉 원화 기준).

## 7) 확인

- GitHub Git Data API로 업로드(git push 413 회피) · base 대비 `added 20 / modified 0 / removed 0`
- **`06-terracotta-sofa` (GLB·레퍼런스) · `tex-03-kitchen-tile` 미포함**
- Cloudflare Pages 체크 결과는 PR 상태에서 확인.
