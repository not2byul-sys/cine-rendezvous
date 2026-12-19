# 로비 아이템 블렌더 시험 (2026-12-19) — 보관용

게임에 적용하지 않은 시험 결과물 보관. `index.html` 과 `media/models/` 는 이 브랜치에서 바뀌지 않았다.

## 무엇이 들어 있나
- `lib.py` — 공용 도구(재질, 상자·회전체·관 만들기, 같은 각도 렌더, glb 내보내기)
- `items_a.py` — 잡지 거치대(rack), 비스트로 테이블·의자(bistro), 디저트 진열대(pastry)
- `items_c.py` — 가죽 소파(chesterfield), 원형 소파·러그(borne), 카페 카운터+뒤 진열장(cafe), 트리(tree) — **최신본**
- `items_b.py` — 위 4종의 첫 시도(구버전, 참고용)
- `booth_billetterie_preview.py` — 매표소 미리보기 렌더
- `booth_billetterie_rebake_PAUSED.py` — 매표소를 더 밝고 선명하게 다시 굽는 설정. **12/19 21:13 서인님 지시로 중단, 결과물 없음.** 게임의 매표소는 `art/blender/booth_billetterie.py` 로 구운 것 그대로.
- `reference/` — 서인님이 주신 참고 그림
- `compare/` — 참고 그림과 나란히 놓은 비교 그림(시간순: 7종 1차 → 4종 수정 → 3종 수정 → 피클 피드백 반영)
- `models/` — 내보낸 glb. **질감을 굽지 않은 상태**(재질이 수식이라 게임에 넣으면 민색). 트리 약 12만 · 소파 약 3.9만 삼각형으로 게임용으로는 무겁다.

## 다시 만들기
```
pip install bpy --break-system-packages
ITEM=chesterfield python3 items_c.py   # borne | cafe | tree
ITEM=rack python3 items_a.py           # bistro | pastry
```
스크립트 안의 `/tmp/items/` 경로는 실행 환경에 맞게 바꿔야 한다.

## 만든 순서(고정)
1. 참고 그림에서 비율·부품을 먼저 잰다. 2. 그림에 없는 것은 넣지 않는다. 3. 같은 각도로 렌더해 참고 그림과 나란히 대조하고 고친 뒤 보여준다. 4. 남은 차이는 먼저 적는다.

## 남은 차이(12/19 21시 기준)
- 가죽 소파: 누빔이 참고 그림보다 얕다. 가죽 얼룩·광택이 약하다.
- 트리: 바늘잎이 아니라 넓은 잎처럼 보인다. 줄장식이 구슬 줄처럼 보인다.
- 카페: 뒤 4단 진열장은 참고 그림에 없고 서인님 요청으로 추가(1단 선반 복귀 여부 미정). CAFÉ 글자 획이 붙어 보인다.
- 원형 소파: 가운데 등받이가 참고 그림보다 둥글고 낮다.
