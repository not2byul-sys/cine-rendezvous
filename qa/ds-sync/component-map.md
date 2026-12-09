# 피그마 컴포넌트 ↔ 코드 대조표 (A-02 / G2 준비)

- 기준: 피그마 `jzgUUNCrSDmACH3dWpoxgT` 페이지 `505:948`(CINÉ · Design System v1), 12/09 12:30 읽음 · 코드 `54a8517`(통합) / 문서 브랜치 `refactor/rf06-css-20261208`
- 방법: 피그마 컴포넌트 이름 목록(읽기 전용)과 코드의 CSS 선택자·JS 문자열을 **이름·개수로 대조**했다. 화면 모양·치수 비교는 하지 않았다. "대응 코드"는 후보이고, 확정은 G2에서 화면으로 확인해야 한다.
- 피그마 컴포넌트: 전체 408개(변형 포함), 최상위 106개(세트 49 · 단일 57).

## 상태 구분
| 표시 | 뜻 |
|---|---|
| 공용 | 여러 화면이 같은 클래스 하나를 쓴다 → G2에서 토큰만 연결하면 됨 |
| 개별 | 화면마다 따로 만든 규칙이 있다(공용 부품 없음) → G2에서 공용 부품을 새로 뽑아야 함 |
| 신·구 중복 | 새 구현과 예전 구현이 함께 살아 있다 → 어느 쪽을 남길지 결정 필요 |
| CSS만 | 규칙은 있는데 실제 화면에서 쓰는 곳을 못 찾음 → G5 정리 후보 |
| 확인 필요 | 대응 코드를 이름으로 찾지 못함 |
| 보류 | 피그마 "05 · 보류" 구역 |

## 1. 02 · 컴포넌트 (52)
| 피그마 | 변형 | 대응 코드(후보) | 상태 | 메모 |
|---|---:|---|---|---|
| Button `506:862` | 96 | 공용 클래스 없음. `button` 규칙 app.css 163 · proto.css 167 · index.html 343곳, `.pri`/`.sec`는 컨테이너별 | **개별** | G2 최우선. 96변형(크기·종류·상태)에 맞는 공용 버튼이 없음. `[data-variant]`/`[data-size]` 선택자 0개 |
| Icon button `521:1016` | 15 | `.vc-modal-close`, `.iv-delete`, HUD 버튼 | 개별 | 닫기·삭제·HUD가 각각 따로 |
| Input `531:1830` | 5 | `.vc-name-field`, `.vc-settings-input`, `#qa341id/#qa341pin`(.fm) | 개별 | 입력 3계열 |
| Chip / Selection `654:7221` | 2 | index.html `.chip`(8), `#chip` | 확인 필요 | 같은 것인지 화면 확인 필요 |
| Tab `531:1835` · Tabs `568:6250` | 6 · 7 | `.iv-tabs`, `.iv-note-tabs`, 편집기 탭 | 개별 | 가방·수집함·편집기가 각각 |
| Row / Choice `1245:9945` | 3 | `.ui545-quiz` 보기, `.en-option` | 개별 | |
| Seat cell `1428:29681` | 3 | index.html `.cineseat`(108) · proto.css `.vc-zone-seats`(7) | 신·구 중복 | 실제 좌석표는 `.cineseat` |
| Inventory / Empty state `1244:2045` | 1 | `.iv-empty` | 공용 | proto.css에만 규칙 |
| Row / Label + value `531:1823` | 1 | `.vc-settings-row`, `.vc-modal-row` | 공용(2계열) | |
| Row / List item `1438:29979` | 2 | `.iv-list`, `.iv-item` | 공용 | |
| Media `1562:14528` | 11 | `.iv-image`, `.vc-order-visual`, `.iv-full-art` | 개별 | 이미지 틀이 화면별 |
| Slot `568:6345` | 3 | `.iv-card`, `.iv-locked`, `.iv-grid` | 공용 | |
| Modal / Shared header `566:5765` | 1 | `.vc-modal-header`, `.vc-modal-title`, `.vc-modal-close` | 공용 | |
| Modal / Shared footer `566:5794` | 2 | `.vc-modal-footer` | 공용 | |
| Modal / Structure `1012:8887` | 1 | `.vc-modal`, `.vc-modal-body` | **신·구 중복** | 예전 창 `#qa338v`(index 108) · `.qa134`(99) · `#qa336v`(14) · `#pn`(342)이 함께 있음 |
| Modal / Notice · Burgundy `506:885` | 1 | `.ui545-notice`, `QA338.ask` 창 | 신·구 중복 | |
| Cinema / End content `574:6486` | 1 | `.vc-film-end`, `.vc-end-*` | 공용 | `.vc-end-choice`는 CSS만 |
| Modal / List module · List content ×3 · List_1 · List_2 | 6종 | `.iv-list`, `.iv-content`, `.iv-ticket`, `.iv-note*` | 공용 | 가방·수집함 본문 |
| Content / Description · Section · Stack · Choice group | 4종 | `.vc-modal-description`, `.iv-section`, `.vc-settings-group` | 개별 | 공용 본문 블록 없음 |
| Content / Screening list · Film information · Photo | 3종 | `.iv-film-*`, `.vc-film-info`, `#qa68photo` | 개별 | |
| Content / Ticket booth `1580:15000` | 1 | `.vc-booth`, `.ui545-booth-*`, `.en-ticket` | 공용 | |
| Content / Seat map `1580:15563` | 1 | `#qa127map`(index 77), `.vc-seat-legend`(CSS만) | 신·구 중복 | |
| Overlay `1267:25357` | 1 | `#qa338v.rw`(획득), `.iv-full-view`(상세) | 개별 | 획득과 상세가 다른 구현 |
| HUD / Dock `1425:29388` | 1 | `.vc-dock` | 공용 | |
| HUD / Item `507:918` · HUD / Button `507:960` | 3 · 16 | `.vc-hud` 버튼, `.vc-action`, `#ctxbar` | 신·구 중복 | `#ctxbar`(index 53)가 함께 있음 |
| HUD / Channel · option · dropdown | 2 · 3 · 1 | `.vc-channel`, `.vc-channel-menu` | 공용 | |
| Row / NPC choice `506:846` · NPC / Choice menu `506:853` | 4 · 1 | `#actorMenu`(index 69 · app.css 34) | 공용 | proto.css `.vc-npc-actions`는 CSS만 |
| Character / Nameplate · Self badge · Speech bubble | 1 · 1 · 1 | DOM 클래스 못 찾음. proto.css `.vc-world-tag`/`.vc-world-bubble`는 CSS만 | 확인 필요 | 3D 화면 안에서 그리는 것으로 보임 → 토큰 연결 방식이 다름 |
| Tooltip / Label `326:996` | 1 | `#qa244tip` | 공용 | |
| Notification `1268:12704` · Control · Gift body | 3 · 2 · 1 | `#toast`(index·app.css) · `.vc-toast`(proto.css·js) · `.vc-gift` | 신·구 중복 | 토스트 2계열 |
| Editor / Color chip · Palette · Options | 2 · 2 · 3 | `.color-chip`, `.color-picker`/`.color-section`, `.part-picker` | 공용 | 편집기는 별도 영역(`#ui545-editor`) 안 |

## 2. 03 · 패턴 (16)
| 피그마 | 변형 | 대응 코드(후보) | 상태 |
|---|---:|---|---|
| Pattern / Dock `1477:30917` | 6 | `.vc-dock`, `.vc-zone-hud` | 공용 |
| Modal / Alert `1268:17868` | 6 | `.vc-modal`(알림) + 예전 `QA338.ask`·`.qa134` | 신·구 중복 |
| Pattern / Order `603:6771` · Modal / 간식 선택 `1268:17874` | 1 · 2 | `.vc-order*`, `.vc-hall-snack*`, 예전 `#qa295`(index 42) | 신·구 중복 (선물 고르기 이중 창과 같은 원인) |
| Pattern / List `1612:15929` | 9 | `.iv-list` | 공용 |
| Pattern / Form `1612:15930` | 4 | `.fm`(`#qa338v` 안) · `.vc-name-field` | 신·구 중복 |
| Pattern / Quiz `1612:15931` | 1 | `.ui545-quiz` | 공용 |
| Pattern / Content `1612:15932` | 10 | 화면별 본문 | 개별 |
| Modal / Cinema `1619:14912` | 3 | `.vc-film-end`, `.vc-film-info`, `.vc-rating*` | 공용 |
| Pattern / Character editor `1671:16695` | 3 | `#ui545-editor`(별도 영역) | 공용 |
| Pattern / Name edit `1612:15933` | 1 | `.nm-modal` | 공용 |
| Pattern / Overlay / Detail `1484:13692`, `1683:26798` | 8 · 13 | `.iv-full-view` | 공용 — **피그마에 같은 이름 세트가 2개**(어느 쪽이 기준인지 확인 필요) |
| Pattern / Overlay / POV `1646:13477` | 5 | `#qa338cam` | 공용 |
| Modal / 가방 `1268:17869` · Modal / 수집함 `1268:17870` | 5 · 4 | `.vc-inventory`, `.iv-*` | 공용 |

## 3. 01 · 기초 (27)
- HUD 아이콘 17개 · 닫기 · 선물 닫기 · 휴지통: 코드에서 SVG로 직접 넣음(아이콘 공용 부품 없음). G2에서 아이콘 묶음으로 정리할 대상.
- Media Base · Overlay / Artwork slot(4) · Media / Detail(9) · 티켓/초대장 그림 3종 · Indicator / Unread(`.vc-first-gift-unread`): 그림 틀은 `.iv-image`/`.iv-full-art` 계열.

## 4. 05 · 보류 (11) — 대조 대상 아님
Review / Summary · Stars · Form, Modal / 감상평 보드 · 감상기록 수정, Row / Ranking, Ranking / Box, Card / Worldcup, Worldcup / Versus, 보류 / Modal / 가방·수첩·감상기록, 보관·스크린 중복 Pattern / Quiz. (코드: `.vc-review541`, `.vc-rating*`, 엽서 기능은 꺼져 있음)

## 5. 정리 — G2에서 먼저 볼 것
1. **Button(96변형)에 맞는 공용 버튼이 코드에 없다.** 버튼 규칙이 673곳에 흩어져 있어 G2 작업량이 가장 크다.
2. **새 창과 예전 창이 함께 있다.** `.vc-modal` ↔ `#qa338v` · `.qa134` · `#qa336v` · `#pn`. G0에서 기록한 "선물 고르기 이중 창", "예전 대화창"과 같은 뿌리.
3. **토스트 2계열**(`#toast` ↔ `.vc-toast`), **HUD 2계열**(`.vc-hud` ↔ `#ctxbar`), **좌석 2계열**(`.cineseat` ↔ `.vc-zone-seats`).
4. Input · Tab · Media · Content는 화면별 구현이라 공용 부품을 뽑아야 한다.
5. 이름표·말풍선은 DOM에서 찾지 못했다(3D 쪽으로 보임). 토큰 연결 방법을 따로 정해야 한다.
6. CSS만 있고 쓰는 곳을 못 찾은 규칙: `.vc-world-tag`, `.vc-world-bubble`, `.vc-npc-actions`, `.vc-shop-card`, `.vc-end-choice`, `.vc-zone-seats`, `.vc-seat-legend`, `.vc-seatgrid` (G5 후보, 삭제 전 화면 확인 필요).
7. 피그마 쪽 확인 요청: `Pattern / Overlay / Detail` 세트가 2개(`1484:13692`, `1683:26798`).
