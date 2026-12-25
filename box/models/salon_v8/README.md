# 살롱 v8 에셋 팩 · `box/models/salon_v8/`

CINÉ RENDEZ-VOUS **살롱(Salon)** 공간용 3D 에셋 팩입니다.
브랜치 `assets/salon-v8-20261225` (base: `box-space-20261222`)에서 **새 폴더 `box/models/salon_v8/` 만 추가**했고, 기존 게임 코드(`box/index.html`, `box/salon_deco.js` 등)는 건드리지 않았습니다.

- 원본 마스터 컨셉아트: [`salon-v8-freestanding.png`](salon-v8-freestanding.png) (1344×756)
- 파일 20개(에셋 15 + 레퍼런스 이미지 5) 합계 **26,535,820 bytes (≈25.3MB)** — 에셋 15개(20,211,367 B)는 원본 ZIP(≈18.3MB)과 같은 파일
- 전체 파일 메타(용량·sha256·해상도·GLB 삼각형/정점/바운딩 박스): [`manifest.json`](manifest.json)

## 폴더 구조

```
box/models/salon_v8/
├─ glb/                              GLB 9종
├─ textures/                         텍스처 5파일 (3종: 원본 PNG + 배포용 WebP)
├─ references/                       누락 4종 3D 변환용 레퍼런스 이미지 5파일 (개별 4 + 2×2 미리보기)
├─ salon-v8-freestanding.png         확정 마스터 컨셉아트
├─ manifest.json                     전체 파일 목록 + GLB/이미지 메타
└─ README.md                         이 문서
```

## 완성된 에셋

### 1) GLB 9종 (`glb/`)

모두 정적 메시(애니메이션·스킨 없음) · 머티리얼 1개 · 1024×1024 PNG baseColor 내장 · trimesh 내보내기(glTF 2.0).

| 파일 | 라벨 | 용량 | 삼각형 | 정점 | 크기 (X×Y×Z, 정규화) |
|---|---|---:|---:|---:|---|
| `salon-v8-cognac-armchair.glb` | 코냑 암체어 | 1,395,168 B | 15,554 | 9,129 | 0.798 × 1.001 × 0.842 |
| `salon-v8-cognac-sofa.glb` | 코냑 소파 | 1,253,676 B | 10,298 | 6,247 | 1.000 × 0.449 × 0.488 |
| `salon-v8-desk-chair.glb` | 책상 원목 의자 | 1,363,484 B | 9,574 | 6,448 | 0.613 × 1.001 × 0.579 |
| `salon-v8-drum-chandelier.glb` | 2단 크리스탈 드럼 샹들리에 | 3,119,604 B | 71,168 | 51,053 | 0.999 × 0.711 × 1.000 |
| `salon-v8-lp-display.glb` | 전면 LP 진열장 | 1,467,084 B | 14,219 | 10,708 | 1.001 × 0.385 × 0.232 |
| `salon-v8-magazine-rack.glb` | 간이 잡지 랙 | 1,918,664 B | 35,916 | 24,308 | 0.696 × 0.997 × 0.330 |
| `salon-v8-open-bookcase.glb` | 오픈 책장 | 1,390,104 B | 13,730 | 10,188 | 0.449 × 1.000 × 0.181 |
| `salon-v8-oval-coffee-table.glb` | 낮은 원목 타원 커피 테이블 | 1,241,716 B | 7,614 | 4,952 | 1.001 × 0.277 × 0.487 |
| `salon-v8-sage-armchair.glb` | 세이지 암체어 | 1,496,400 B | 20,304 | 12,066 | 0.923 × 1.001 × 0.996 |

> ⚠️ **정규화 주의** — 9종 모두 **최장 변이 1.0이 되도록 정규화**되어 있고 **원점 중심**(bbox center ≈ 0, 0, 0)에 놓여 있습니다. 실제 크기로 배치하려면 원하는 미터 크기만큼 배율을 곱하고, 바닥에 닿게 하려면 `y = -bbox.min.y × scale` 만큼 올려야 합니다. (Y-up, 9종 모두 노드 변환 없음)

### 2) 텍스처 3종 (`textures/`, 5파일)

모두 알파 없는 **RGB(흰 배경)** 이미지입니다.

| 파일 | 라벨 | 해상도 | 용량 | 비고 |
|---|---|---|---:|---|
| `dark-olive-carpet.webp` | 딥 다크 올리브 카펫 (배포용) | 1024×1024 | 377,616 B | **반복(타일)용** 바닥 재질 |
| `dark-olive-carpet-raw.png` | 딥 다크 올리브 카펫 (원본) | 1024×1024 | 2,399,790 B | 위 WebP의 원본 PNG |
| `backbar-shelf.webp` | 황동 독립 와인 선반(백바) (배포용) | 768×1024 | 58,516 B | 선반 전체 그림(병·잔 포함), 흰 배경, **타일 아님** |
| `backbar-shelf-raw.png` | 황동 독립 와인 선반(백바) (원본) | 864×1152 | 958,961 B | 위 WebP의 원본 PNG |
| `persian-rug.webp` | 빈티지 페르시안 러그 | 768×1024 (3:4) | 291,500 B | 러그 전체 그림, 흰 배경, **타일 아님** |

### 3) 컨셉아트

| 파일 | 라벨 | 해상도 | 용량 |
|---|---|---|---:|
| `salon-v8-freestanding.png` | 살롱 v8 확정 마스터 컨셉아트 | 1344×756 | 1,479,084 B |

## 아직 준비 중인 에셋 (컨셉아트에는 있으나 3D GLB 없음)

레퍼런스 이미지는 완료되어 `references/` 에 들어 있고, **3D `.glb` 변환만 대기** 중입니다.
미리보기 시트: [`references/preview-missing-4.png`](references/preview-missing-4.png) (2×2, 2068×2408)

| # | 라벨 | 컨셉아트 위치 | 레퍼런스 이미지 | 상태 |
|---|---|---|---|---|
| 1 | 월넛 곡선 **바 카운터** | 좌측 바 | [`references/01-salon-v8-bar-counter.png`](references/01-salon-v8-bar-counter.png) (1024×1024) | 레퍼런스 이미지 완료 · 3D GLB 변환 대기 |
| 2 | 코냑 가죽 **바 스툴** | 바 앞 스툴 2개 | [`references/02-salon-v8-bar-stool.png`](references/02-salon-v8-bar-stool.png) (1024×1024) | 레퍼런스 이미지 완료 · 3D GLB 변환 대기 |
| 3 | 원목 **라이팅 데스크(책상)** | 우측 책상 | [`references/03-salon-v8-desk.png`](references/03-salon-v8-desk.png) (1024×1024) | 레퍼런스 이미지 완료 · 3D GLB 변환 대기 |
| 4 | 황동 **데스크 램프** | 우측 책상 위 스탠드 | [`references/04-salon-v8-desk-lamp.png`](references/04-salon-v8-desk-lamp.png) (1024×1024) | 레퍼런스 이미지 완료 · 3D GLB 변환 대기 |

### 누락 4종 레퍼런스 이미지 (`references/`, 5파일)

3D 변환(Tripo / TRELLIS) 입력용 단독 스튜디오 레퍼런스입니다. 4종 모두 **1024×1024 RGB PNG(알파 없음)**, solid `#F4F1EA` 배경, slight 3/4 isometric, 텍스트·워터마크 없음.

| 파일 | 라벨 | 해상도 | 용량 |
|---|---|---|---:|
| `references/01-salon-v8-bar-counter.png` | 월넛 곡선 바 카운터 — 3D 변환용 레퍼런스 | 1024×1024 | 893,878 B |
| `references/02-salon-v8-bar-stool.png` | 코냑 가죽 바 스툴 — 3D 변환용 레퍼런스 | 1024×1024 | 736,416 B |
| `references/03-salon-v8-desk.png` | 원목 라이팅 데스크 — 3D 변환용 레퍼런스 | 1024×1024 | 714,345 B |
| `references/04-salon-v8-desk-lamp.png` | 황동 데스크 램프 — 3D 변환용 레퍼런스 | 1024×1024 | 701,852 B |
| `references/preview-missing-4.png` | 누락 4종 레퍼런스 2×2 미리보기 시트 (라벨 포함) | 2068×2408 | 3,277,962 B |

## 기존 저장소 에셋 재사용 (이 팩에 다시 넣지 않음)

| 용도 | 기존 경로 | 비고 |
|---|---|---|
| 플로어 램프 | `box/models/lobby/floor_lamp.glb` | 로비 3D 재사용 |
| 카페 테이블 램프 | `box/models/lobby/lamp_cafe.glb` | 로비 3D 재사용 |
| 벽등(월 램프) | `media/models/sconce.glb` | 벽면 보조등 |
| 화분(팜) | `box/models/lobby/plant_palm.glb` | 코너 화분 |
| 화분(피들리프) | `box/models/lobby/plant_fiddle.glb` | 코너 화분 |
| 살롱 양문 도어 | `media/models/salon_door.glb` | 살롱 입구 문 |
| 포스터 액자 | `box/models/posters/frame.webp` (+ `box/models/posters/*.webp`) | 벽면 포스터 액자 |

## 개발 적용 메모

- 현재 살롱은 `box/salon_deco.js` 의 코드 임시 3D 와 로비 에셋을 같이 쓰고 있습니다. 진짜 3D 를 붙일 때 `box/index.html` 의 DRESS/SWAP 쪽에 이 폴더 경로를 연결하면 됩니다. (**이 PR은 코드를 수정하지 않았습니다.**)
- GLB 는 baseColor 텍스처 1장만 내장(노멀·러프니스·메탈릭 맵 없음, `roughnessFactor 1.0`)이라, 기존 로비 GLB 들과 같은 PBR 광택을 내려면 머티리얼 보정이 필요할 수 있습니다.
- 파일 무결성 확인용 `sha256` 은 `manifest.json` 에 파일별로 들어 있습니다.
