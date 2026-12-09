# r3 부품 바인딩 자료 대조 (노션 12-3)

- 대상: `design-handoff-20261203` `165484a` `r3/bindings/*.json` — 52개 패밀리(Basic 3 + Master 49), 변형 225, 노드 2,041
- 방법: 패밀리마다 `노드 ID|boundVariables`(키 정렬, 별칭은 변수 ID)를 Figma 안에서 지문(FNV-1a)으로 계산해 파일과 비교. 읽기 전용, 2026-12-09 20:15~20:50.

## 결과: **52개 패밀리 전부 일치** (변형 225 · 노드 2,041, 노드 수와 지문 모두 같음)

파일에 담긴 노드 범위는 Figma의 `skipInvisibleInstanceChildren` 동작(인스턴스 안에서는 숨김 노드와 그 아래를 건너뜀, 인스턴스 밖은 전부 포함)과 같다. 패밀리 구조에 따라 아래 세 가지 순회 중 하나와 정확히 맞았다.

| 패밀리 | 이름 | 변형 · 노드 | 맞은 순회 |
|---|---|---|---|
| 506:862 | Button | 96 · 384 | API 기본 |
| 531:1830 | Input | 5 · 16 | API 기본 |
| 521:1016 | Icon button | 15 · 33 | API 기본 |
| 654:7221 | Chip / Selection | 2 · 10 | API 기본 |
| 531:1835 | Tab | 6 · 28 | API 기본 |
| 568:6250 | Tabs | 7 · 82 | 보이는 조상만 |
| 1245:9945 | Row / Choice | 3 · 9 | API 기본 |
| 1428:29681 | Seat cell | 3 · 6 | API 기본 |
| 1244:2045 | Inventory / Empty state | 1 · 2 | API 기본 |
| 531:1823 | Row / Label + value | 1 · 5 | API 기본 |
| 1438:29979 | Row / List item | 2 · 16 | 인스턴스 안의 숨김 가지 제외 |
| 1562:14528 | Media | 11 · 82 | 보이는 조상만 |
| 568:6345 | Slot | 3 · 48 | 인스턴스 안의 숨김 가지 제외 |
| 566:5765 | Modal / Shared header | 1 · 9 | API 기본 |
| 566:5794 | Modal / Shared footer | 2 · 8 | 보이는 조상만 |
| 1012:8887 | Modal / Structure | 1 · 16 | 보이는 조상만 |
| 506:885 | Modal / Notice · Burgundy | 1 · 14 | 보이는 조상만 |
| 574:6486 | Cinema / End content | 1 · 18 | 인스턴스 안의 숨김 가지 제외 |
| 1301:11623 | Modal / List module | 1 · 75 | 인스턴스 안의 숨김 가지 제외 |
| 1432:29713 | Modal / List content / Placeholder | 1 · 2 | API 기본 |
| 1432:29715 | Modal / List content / Ticket | 1 · 17 | 보이는 조상만 |
| 1432:29716 | Modal / List content / Notebook | 1 · 21 | 인스턴스 안의 숨김 가지 제외 |
| 1341:25475 | Modal / List_1 | 1 · 82 | 보이는 조상만 |
| 1305:45466 | Modal / List_2 | 1 · 99 | 인스턴스 안의 숨김 가지 제외 |
| 1514:13975 | Content / Description | 1 · 3 | API 기본 |
| 1514:13978 | Content / Section | 1 · 3 | API 기본 |
| 1514:13981 | Content / Stack | 1 · 2 | API 기본 |
| 1514:13984 | Content / Choice group | 1 · 2 | API 기본 |
| 1545:14261 | Content / Screening list | 1 · 37 | 인스턴스 안의 숨김 가지 제외 |
| 1545:14264 | Content / Film information | 1 · 9 | API 기본 |
| 1545:14267 | Content / Photo | 1 · 3 | API 기본 |
| 1580:15000 | Content / Ticket booth | 1 · 16 | 보이는 조상만 |
| 1580:15563 | Content / Seat map | 1 · 174 | API 기본 |
| 1267:25357 | Overlay | 1 · 18 | 인스턴스 안의 숨김 가지 제외 |
| 1425:29388 | HUD / Dock | 1 · 26 | API 기본 |
| 507:918 | HUD / Item | 3 · 15 | API 기본 |
| 521:981 | HUD / Channel | 2 · 10 | API 기본 |
| 521:990 | HUD / Channel option | 3 · 9 | API 기본 |
| 521:1000 | HUD / Channel dropdown | 1 · 16 | API 기본 |
| 507:960 | HUD / Button | 16 · 48 | API 기본 |
| 506:846 | Row / NPC choice | 4 · 8 | API 기본 |
| 506:853 | NPC / Choice menu | 1 · 9 | API 기본 |
| 516:958 | Character / Nameplate | 1 · 4 | API 기본 |
| 516:956 | Character / Self badge | 1 · 2 | API 기본 |
| 516:965 | Character / Speech bubble | 1 · 2 | API 기본 |
| 326:996 | Tooltip / Label | 1 · 4 | API 기본 |
| 1268:12704 | Notification | 3 · 18 | 보이는 조상만 |
| 1399:13514 | Notification / Control | 2 · 10 | API 기본 |
| 521:1118 | Notification / Gift body | 1 · 10 | API 기본 |
| 672:8009 | Editor / Color chip | 2 · 11 | API 기본 |
| 1407:13714 | Editor / Palette | 2 · 156 | 보이는 조상만 |
| 654:8093 | Editor / Options | 3 · 334 | 인스턴스 안의 숨김 가지 제외 |

- "API 기본" 33개: Basic 3개(Button 96변형 384노드 · Input 5 · 16 · Icon button 15 · 33) 포함.
- 이 대조는 `boundVariables`(직접 바인딩)만 본다. styleId · explicitModes · mainComponentId 열, 미바인딩 값, 외부 라이브러리 변수의 원본은 대조하지 않았다.
