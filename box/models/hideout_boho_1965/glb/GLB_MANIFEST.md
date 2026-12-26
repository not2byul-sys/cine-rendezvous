# 1965 보헤미안 아지트(`club-boho-1965`) 가구·소품 GLB 6종 매니페스트

> **이 폴더 배포본에서 뺀 것**: `06-terracotta-sofa`(테라코타 주황 소파)는 사용자 확정으로 **제외**했습니다(GLB·레퍼런스 모두 업로드하지 않음).
> 주황 소파 자리는 **기존 살롱 v8의 코냑 가죽 의자/소파 재사용** — `box/models/salon_v8/glb/salon-v8-cognac-sofa.glb` (경량 `box/models/salon_v8/web/cognac-sofa.glb`) · `box/models/salon_v8/glb/salon-v8-cognac-armchair.glb` (경량 `box/models/salon_v8/web/cognac-armchair.glb`) · `box/models/salon_v8/glb/salon-v8-sage-armchair.glb` (경량 `box/models/salon_v8/web/sage-armchair.glb`).
> `tex-03-kitchen-tile`(주방 타일)도 제외 — 주방은 기존 적벽돌 마감 유지.
> 원래는 7종(06 포함)을 한 번에 변환했으며, 이 문서는 그중 배포 6종만 남긴 판본입니다. 생성 기록은 그대로 보존합니다.

- **변환**: `stabilityai/stable-fast-3d` (SF3D) — Hugging Face 공개 Space, 무료·비로그인(익명), 브라우저에서 업로드 → Run → GLB 다운로드
  - 공식 Space `stabilityai/stable-fast-3d`(zero-a10g, RUNNING)가 변환 세션의 원격 브라우저에서 호스트 접속 타임아웃으로 열리지 않아, **같은 SF3D 앱을 그대로 복제해 실행 중인 공개 Space `Adil57/openforge-sf3d`**(`gradio_app.py`, 모델 `stabilityai/stable-fast-3d`, Gradio 4.41.0, zero-a10g)로 생성했습니다. 코드·가중치·설정·출력은 공식 앱과 동일합니다.
  - 공개 포크 `ivanolme/sf3d-fast`는 익명 ZeroGPU 한도 초과("You have exceeded your ZeroGPU runs limit")로 막혀 사용하지 않았습니다.
- **입력**: `references/0X-hideout-*.png` (1024×1024, `#F4F1EA` 단색 배경) → 배경을 알파로 뺀 RGBA 매트 → 업로드
  - 02(프로젝터 카트)·05b(의자)는 릴 창/살(spindle) 사이 같은 **닫힌 배경 구멍**도 알파로 뚫음(02: 11개, 05b: 16개). 03(냉장고)은 도어의 밝은 하이라이트가 배경색과 같아 구멍 처리하지 않음.
- **SF3D 설정** (6종 동일): Foreground Ratio `0.85` / Remeshing `None` / Target Vertex Count `-1` / Texture Size `1024`
- **생성일**: 2026-12-26 (KST)

## 1. 파일 목록

| # | GLB 파일 | 원본 PNG (`references/`) | 크기(B) | 삼각형 | 정점 | metal / rough | 내장 텍스처 | bbox X×Y×Z (정규화) | minY | sha256(앞12) |
|---|---|---|---|---|---:|---:|---|---|---|---:|---|
| 1 | `01-cognac-sofa.glb` | `01-hideout-tufted-cognac-sofa.png` | 1,070,548 | 25,260 | 15,770 | 0.001 / 0.659 | 1024² JPEG ×2 | 0.953 × 0.572 × 0.790 | -0.236 | `ceeeafdf8ecb` |
| 2 | `02-projector-cart.glb` | `02-hideout-projector-cart.png` | 1,331,444 | 26,432 | 21,599 | 0.143 / 0.333 | 1024² JPEG ×2 | 0.619 × 0.914 × 0.628 | -0.441 | `47b4bdd8ec6f` |
| 3 | `03-cream-fridge.glb` | `03-hideout-cream-fridge.png` | 1,011,344 | 27,840 | 15,770 | 0.000 / 0.108 | 1024² JPEG ×2 | 0.544 × 0.922 × 0.560 | -0.440 | `908a955d8e16` |
| 4 | `04-stove-sage-cabinet.glb` | `04-hideout-stove-sage-cabinet.png` | 1,293,756 | 35,688 | 20,370 | 0.367 / 0.095 | 1024² JPEG ×2 | 0.971 × 0.721 × 0.771 | -0.319 | `51ef86fc6aba` |
| 5 | `05a-wood-dining-table.glb` | `05a-hideout-wood-dining-table.png` | 1,032,248 | 20,276 | 15,572 | 0.001 / 1.000 | 1024² JPEG ×2 | 0.936 × 0.586 × 0.820 | -0.242 | `57c1ebc28e17` |
| 6 | `05b-vintage-chair.glb` | `05b-hideout-vintage-chair.png` **(v2 턴드 오크+케인)** | 1,001,052 | 17,340 | 14,609 | 0.001 / 0.329 | 1024² JPEG ×2 | 0.551 × 0.960 × 0.631 | -0.450 | `1fb712ccd2f1` |

공통 (6종 모두)
- **glTF 2.0 바이너리(GLB)**: 매직 `glTF`·버전 2·선언 길이 = 파일 길이, JSON 청크 + BIN 청크, `trimesh` 로드 OK. `extensionsUsed` 없음(KHR 확장 미사용).
- **구조**: 노드 `world` → `geometry_0` 1개, 메시 1개, 머티리얼 1개(PBR metallic-roughness, 이름 없음), `alphaMode=OPAQUE`, `doubleSided=false`.
- **정점 속성**: `POSITION`, `NORMAL`, `TEXCOORD_0` (UV 언랩, **TANGENT 없음** → 노멀맵은 three.js가 근사 탄젠트로 처리).
- **텍스처**: baseColor 1024×1024 JPEG + normal 1024×1024 JPEG, GLB 안에 내장(외부 파일 없음). AO/roughness/metal 텍스처 없음(스칼라 계수만).
- **좌표/정규화**: Y축 위, **원점 = 바운딩박스 중심**(바닥이 y=0이 아님), 최대 치수 ≈ 1.0으로 정규화된 SF3D 출력 그대로.
  - 게임에서 실물 크기로 쓰려면 `scale = 원하는 높이(m) ÷ extents Y`을 곱하고, 바닥을 지면에 붙이려면 `position.y = -minY × scale`.
  - **방향**: 생성 시 소스의 3/4 뷰 그대로의 축이며 정면이 +Z로 정규화돼 있지 않습니다. 6종 모두 +Z에서 보면 **뒷면**이 보이고 −Z(180° 회전)에서 정면이 보입니다 → 씬에서 `rotation.y ≈ Math.PI`로 정면을 맞춰 배치하세요.

## 2. env map 없는 Three.js 씬 대비 재질 점검

| 파일 | metal / rough | env map 없는 씬에서의 모습 | 조치 |
|---|---|---|---|
| `01-cognac-sofa.glb` | 0.001 / 0.659 | 정상 (무광 가죽) | 원본 그대로 사용 |
| `02-projector-cart.glb` | 0.143 / 0.333 | 대체로 정상. 금속 계수 0.143 때문에 금속 부분이 살짝 어둡게 뜰 수 있음 | 보정본 `normalized/02-projector-cart.glb` (metal 0.0 / rough 0.55) 권장 |
| `03-cream-fridge.glb` | 0.000 / 0.108 | 금속 없음(검게 보이진 않음). 다만 rough 0.108로 매우 매끈해 스튜디오 조명에서 플라스틱처럼 번쩍임 | 보정본 `normalized/03-cream-fridge.glb` (metal 0.0 / rough 0.50) 권장 |
| `04-stove-sage-cabinet.glb` | 0.367 / 0.095 | **가장 주의**: 금속 0.367·rough 0.095 조합이라 env map이 없으면 스토브 상판·손잡이·오븐 문 부분이 검거나 거의 반사 없이 꺼져 보임 | 보정본 `normalized/04-stove-sage-cabinet.glb` (metal 0.0 / rough 0.50) **권장** |
| `05a-wood-dining-table.glb` | 0.001 / 1.000 | 정상 (완전 무광 원목) | 원본 그대로 사용 |
| `05b-vintage-chair.glb` | 0.001 / 0.329 | 정상 (오크 광택 적당) | 원본 그대로 사용 |

- `normalized/` 는 **원본을 건드리지 않고** 머티리얼의 `metallicFactor`만 0.0으로 내리고 `roughnessFactor`를 올린 복사본입니다 (메시·텍스처·UV·노멀 = BIN 청크 바이트 동일, JSON 청크의 PBR 계수만 변경 — 세 파일 모두 원본과 BIN 동일·PBR 외 JSON 동일을 확인). env map이 있는 씬이거나 금속 반사를 살리고 싶으면 원본을, env map 없는 기본 씬이면 `normalized/` 쪽을 쓰면 됩니다.
- metal 계수가 0.001 수준인 01·05a·05b는 실질 무금속이라 그대로 두어도 됩니다.
- roughness/metal 텍스처가 없어 재질 표현은 baseColor+normal+스칼라 계수에 한정됩니다. `MeshStandardMaterial`(three.js GLTFLoader 기본)로 바로 로드됩니다.

## 3. 형태 품질 메모 (렌더·뷰어 대조)

- **01 cognac sofa**: 앞면 버튼터프팅·쿠션·다리 4개·등받이 좌우 날개까지 형태 양호. 뒤판은 무늬 없는 가죽면(단일 시점 추정).
- **02 projector cart**: 릴 2개·영사기 박스·하단 선반 위 필름 캔과 나무 상자·캐스터까지 재현. 릴 창·다리 사이 구멍은 알파 매트 덕분에 뚫려 있음. 후면(비노출면)은 추정 텍스처로 다소 뭉갬. **상판 아래 중앙에 작은 수직 가닥 1개**가 튀어나와 있음(뒤쪽에서 보임) → 카메라·동선에서 덜 보이는 방향으로 돌리거나 가려 둘 것.
- **03 cream fridge**: 도어·크롬 손잡이·하단 베이스까지 양호. **뒤판은 회색빛 평면 추정 텍스처**라 벽 쪽에 붙여 배치 권장.
- **04 stove sage cabinet**: 버너 그릴·노브 5개·오븐 창·세이지 캐비닛·카운터톱 형태 양호. **뒤쪽(비노출면)은 뭉갠 추정 텍스처** → 벽면 쪽 배치 권장.
- **05a wood dining table**: 상판 원목 결·다리 4개·아프론 형태 양호, 결함 없음.
- **05b vintage chair (v2)**: 턴드 오크 살(spindle) 5개 + 케인 좌판 + 하부 스트레처까지 잘 살아 있음. 살 사이 구멍 뚫림 정상.
- 삼각형 수 17,340~35,688. 웹 게임에서 무거우면 메시 단순화(decimate)를 권장(현재 Remeshing=None 상태의 SF3D 원본 토폴로지).

## 4. 라이선스 참고

SF3D 모델 카드는 `stabilityai-ai-community` (Stability AI Community License)입니다. 연구·비상업 및 연 매출 100만 달러 미만 상업 이용은 무료 조건으로 알려져 있으나, 공개·출시 전 원문 조건을 한 번 더 확인하는 게 안전합니다(직전 `hideout-corridor-assets` 5종과 동일).
