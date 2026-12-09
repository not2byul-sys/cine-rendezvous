# r3 부품 바인딩 자료 대조 (노션 12-3)

- 대상: `design-handoff-20261203` `165484a` `r3/bindings/*.json` — 52개 패밀리(Basic 3 + Master 49), 변형 225, 노드 2,041
- 방법: 패밀리마다 `노드 ID|boundVariables`를 Figma 안에서 지문(FNV-1a)으로 계산해 파일과 비교(읽기 전용, 2026-12-09 20:15)

## 결과

- **일치 33개 패밀리** — Basic 3개(Button 96변형 384노드 · Input 5변형 16노드 · Icon button 15변형 33노드) 전부 포함.
- **판정 보류 19개 패밀리** — 바인딩 값이 틀렸다는 뜻이 아니라, 파일에 담긴 노드 범위(인스턴스 안쪽 · 숨김 레이어를 어디까지 넣었는지)가 제가 쓴 세 가지 순회 규칙 어느 것과도 같지 않아 지문을 맞출 수 없었음. 내보낼 때 쓴 순회 규칙을 알면 다시 대조 가능.

| 패밀리 | 이름 | 파일(변형 · 노드) | 상태 |
|---|---|---|---|
| 506:862 | Button | 96 · 384 | 일치 |
| 531:1830 | Input | 5 · 16 | 일치 |
| 521:1016 | Icon button | 15 · 33 | 일치 |
| 654:7221 | Chip / Selection | 2 · 10 | 일치 |
| 531:1835 | Tab | 6 · 28 | 일치 |
| 568:6250 | Tabs | 7 · 82 | 보류(노드 범위 규칙 확인 필요) |
| 1245:9945 | Row / Choice | 3 · 9 | 일치 |
| 1428:29681 | Seat cell | 3 · 6 | 일치 |
| 1244:2045 | Inventory / Empty state | 1 · 2 | 일치 |
| 531:1823 | Row / Label + value | 1 · 5 | 일치 |
| 1438:29979 | Row / List item | 2 · 16 | 보류(노드 범위 규칙 확인 필요) |
| 1562:14528 | Media | 11 · 82 | 보류(노드 범위 규칙 확인 필요) |
| 568:6345 | Slot | 3 · 48 | 보류(노드 범위 규칙 확인 필요) |
| 566:5765 | Modal / Shared header | 1 · 9 | 일치 |
| 566:5794 | Modal / Shared footer | 2 · 8 | 보류(노드 범위 규칙 확인 필요) |
| 1012:8887 | Modal / Structure | 1 · 16 | 보류(노드 범위 규칙 확인 필요) |
| 506:885 | Modal / Notice · Burgundy | 1 · 14 | 보류(노드 범위 규칙 확인 필요) |
| 574:6486 | Cinema / End content | 1 · 18 | 보류(노드 범위 규칙 확인 필요) |
| 1301:11623 | Modal / List module | 1 · 75 | 보류(노드 범위 규칙 확인 필요) |
| 1432:29713 | Modal / List content / Placeholder | 1 · 2 | 일치 |
| 1432:29715 | Modal / List content / Ticket | 1 · 17 | 보류(노드 범위 규칙 확인 필요) |
| 1432:29716 | Modal / List content / Notebook | 1 · 21 | 보류(노드 범위 규칙 확인 필요) |
| 1341:25475 | Modal / List_1 | 1 · 82 | 보류(노드 범위 규칙 확인 필요) |
| 1305:45466 | Modal / List_2 | 1 · 99 | 보류(노드 범위 규칙 확인 필요) |
| 1514:13975 | Content / Description | 1 · 3 | 일치 |
| 1514:13978 | Content / Section | 1 · 3 | 일치 |
| 1514:13981 | Content / Stack | 1 · 2 | 일치 |
| 1514:13984 | Content / Choice group | 1 · 2 | 일치 |
| 1545:14261 | Content / Screening list | 1 · 37 | 보류(노드 범위 규칙 확인 필요) |
| 1545:14264 | Content / Film information | 1 · 9 | 일치 |
| 1545:14267 | Content / Photo | 1 · 3 | 일치 |
| 1580:15000 | Content / Ticket booth | 1 · 16 | 보류(노드 범위 규칙 확인 필요) |
| 1580:15563 | Content / Seat map | 1 · 174 | 일치 |
| 1267:25357 | Overlay | 1 · 18 | 보류(노드 범위 규칙 확인 필요) |
| 1425:29388 | HUD / Dock | 1 · 26 | 일치 |
| 507:918 | HUD / Item | 3 · 15 | 일치 |
| 521:981 | HUD / Channel | 2 · 10 | 일치 |
| 521:990 | HUD / Channel option | 3 · 9 | 일치 |
| 521:1000 | HUD / Channel dropdown | 1 · 16 | 일치 |
| 507:960 | HUD / Button | 16 · 48 | 일치 |
| 506:846 | Row / NPC choice | 4 · 8 | 일치 |
| 506:853 | NPC / Choice menu | 1 · 9 | 일치 |
| 516:958 | Character / Nameplate | 1 · 4 | 일치 |
| 516:956 | Character / Self badge | 1 · 2 | 일치 |
| 516:965 | Character / Speech bubble | 1 · 2 | 일치 |
| 326:996 | Tooltip / Label | 1 · 4 | 일치 |
| 1268:12704 | Notification | 3 · 18 | 보류(노드 범위 규칙 확인 필요) |
| 1399:13514 | Notification / Control | 2 · 10 | 일치 |
| 521:1118 | Notification / Gift body | 1 · 10 | 일치 |
| 672:8009 | Editor / Color chip | 2 · 11 | 일치 |
| 1407:13714 | Editor / Palette | 2 · 156 | 보류(노드 범위 규칙 확인 필요) |
| 654:8093 | Editor / Options | 3 · 334 | 보류(노드 범위 규칙 확인 필요) |

참고: Figma 쪽 노드 수는 규칙에 따라 달라짐(예: Tabs — 숨김 인스턴스 자식 제외 32, 보이는 조상만 82, 전체 107 / 파일 82).
