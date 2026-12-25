# CINÉ RENDEZ-VOUS (b03b843) — 지하 아지트 비밀문·복도 교체 가이드

문·벽·기둥·바닥·계단·포스터는 **텍스처/데칼만 가볍게 교체**하고,
입체 소품 5종만 **`glb/` 안의 3D `.glb` 모델로 배치/교체**해 줘.
(살롱과 구분되는 지하 비밀 영화 아지트 무드.)

## 1) 텍스처 & 데칼 교체 (3D 모델링 불필요 · 평면 매핑)
### `textures/` — 심리스 PBR 알베도 (`RepeatWrapping`, `SRGBColorSpace`)
- `textures/tex-01-paris-plaster-wall.png` → 지하 복도·계단 파리 라임 회벽 (권장 타일 `2.0m × 2.0m`)
- `textures/tex-02-paris-limestone-pillar.png` → 복도 돌출 석회암 기둥 (권장 타일 `1.5m × 1.5m`)
- `textures/tex-03-terracotta-floor.png` → 지하 복도 테라코타 사각 타일 바닥 (권장 타일 `1.2m × 1.2m`)
- `textures/tex-04-dark-walnut-stair-wood.png` → 지하 나무 계단 판재 및 비밀문 문틀/문짝 우드 톤 (권장 타일 `1.0m × 1.0m`)

### `decals/` — 투명 RGBA 데칼 (`PlaneGeometry`, `transparent: true`, `depthWrite: false`, `polygonOffset: true`, `z-offset: 0.004~0.008m`)
- `decals/decal-01-door-collage.png` → **아지트 비밀문 상단 패널 위** 흑백 스틸·전단·메모 콜라주
- `decals/decal-02-manifesto-note.png` → 지하 복도 벽면 선언문 쪽지 1
- `decals/decal-03-manifesto-note-2.png` → 지하 복도 벽면 선언문 쪽지 2

### 기존 재사용
- 비밀문 앞 로비 바닥: 기존 대리석 체크 유지
- 복도/계단 벽등: 기존 오팔 컵 벽등 복제 배치
- 복도 액자 포스터: 기존 누벨바그 오마주 포스터(`poster-homage-1~6`) 재사용

## 2) 3D `.glb` 소품 배치/교체 (`glb/` · 바닥 `min.y = 0`, 그림자 켜기, 바운딩 박스 스케일 정규화)
- `glb/prop-01-film-can-stack.glb` → 35mm 금속 필름통 6단 쌓음 (높이 약 `0.35~0.42m`, 계단/복도 구석)
- `glb/prop-02-vintage-wood-stool.glb` → 1965 빈티지 나무 스툴 (높이 약 `0.45m`, 복도 벽면)
- `glb/prop-03-wine-candle-bottle.glb` → 녹은 양초 꽂힌 유리병 (높이 약 `0.32m`, 스툴·선반·계단 끝)
- `glb/prop-04-magazine-stack.glb` → 프랑스 영화 잡지 더미 (높이 약 `0.20~0.25m`, 스툴 옆/바닥 구석)
- `glb/prop-05-wine-bottles.glb` → 빈티지 와인병 2종 (높이 약 `0.30m`, 테이블/선반/구석)

## 3) Three.js 텍스처/데칼 스니펫
```js
const loader = new THREE.TextureLoader();
const plasterTex = loader.load('textures/tex-01-paris-plaster-wall.png');
plasterTex.wrapS = plasterTex.wrapT = THREE.RepeatWrapping;
plasterTex.repeat.set(width / 2.0, height / 2.0);
plasterTex.colorSpace = THREE.SRGBColorSpace;

const decalTex = loader.load('decals/decal-01-door-collage.png');
decalTex.colorSpace = THREE.SRGBColorSpace;
const decalMat = new THREE.MeshBasicMaterial({
  map: decalTex,
  transparent: true,
  depthWrite: false,
  polygonOffset: true,
  polygonOffsetFactor: -1,
});
```

## 4) 검증
- 적용 후 **비밀문 정면(닫힘/열림) · 지하 계단 · 복도 안쪽** 시점 스크린샷으로 텍스처 타일링, 데칼 z-fighting 여부, `.glb` 스케일/방향/접지를 확인해서 보고해 줘.
