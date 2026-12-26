# 아지트 소품 5종 GLB 매니페스트

- 변환: Hugging Face 공개 Space `stabilityai/stable-fast-3d` (SF3D, 무료·비로그인, 브라우저 UI로 생성 후 GLB 다운로드)
- 입력: `props/prop-0X-*.png` (1024×1024, `#F4F1EA` 배경) → 배경을 알파로 뺀 RGBA (`handoffs/🧊-아지트-소품-5종-trellis-3d-변환/work/rgba/`) → 업로드
- SF3D 설정: Foreground Ratio 0.85 / Remeshing None / Target Vertex Count -1 / Texture Size 1024 (기본값)
- 생성일: 2026-12-26 (KST)

| 파일 | 원본 | 크기 | 삼각형 | 정점 | 재질 metal / rough | 비고 |
|---|---|---|---|---|---|---|
| prop-01-film-can-stack.glb | prop-01-film-can-stack.png | 1,802,564 B | 46,892 | 30,022 | 1.0 / 0.21 | 금속 재질 → env map 없으면 어두움 |
| prop-02-vintage-wood-stool.glb | prop-02-vintage-wood-stool.png | 2,102,860 B | 46,284 | 37,261 | 0.001 / 0.53 | |
| prop-03-wine-candle-bottle.glb | prop-03-wine-candle-bottle.png | 421,804 B | 7,812 | 4,866 | 0.76 / 0.10 | 유리 재질 → env map 없으면 어두움 |
| prop-04-magazine-stack.glb | prop-04-magazine-stack.png | 1,137,540 B | 27,944 | 16,888 | 0.0003 / 0.90 | |
| prop-05-wine-bottle.glb | prop-05-wine-bottle.png | 510,584 B | 11,232 | 6,703 | 0.0 / 0.001 | roughness가 매우 낮음 |

- 공통: glTF 2.0 GLB, 내장 텍스처 2장(1024×1024 JPEG: baseColor + normal), 머티리얼 1개, 메시 1개, UV(TEXCOORD_0)·NORMAL 포함.
- 좌표: Y축 위, 원점 중심, 최대 치수 ≈ 1.0으로 정규화(SF3D 출력 그대로). 실물 크기로 쓰려면 배율을 따로 적용해야 함(예: 와인병 높이 0.947 → 30 cm로 만들려면 ×0.317).
- `normalized/`: 같은 메시·텍스처에 material의 `metallicFactor`만 0.0으로 내리고 `roughnessFactor`를 올린 변형 3종(env map 없는 three.js에서도 금속·유리가 검게 보이지 않게 하려는 용도).
