# UI 화면 점검 보고서 · 기준선 607ea78

- 수집: 2026-12-08~09, 헤드리스 크롬, 외부 글꼴·외부 스크립트 차단, 3D 그리기 중지
- 검사: 버튼 가운데를 누르면 그 버튼이 눌리는지 / 창이 화면 밖으로 넘치는지 / 창 안 글자·버튼끼리 겹치는지
- 이 표의 문제 기록은 리팩토링 전 현재 상태입니다. 통과/실패 판정이 아닙니다.

## pc (1280×720)

수집 110개 · 문제 기록 3개 · 페이지 오류 0건

| 화면 | 버튼 | 가려진 버튼 | 넘침 | 겹침 | 값 수집 요소 | 메모 |
|---|---|---|---|---|---|---|
| lobby-hud | 8 |  |  |  | 27 |  |
| hud:가방 | 12 |  |  |  | 15 |  |
| hud:수첩 | 13 |  |  |  | 16 |  |
| hud:상영작 | 10 |  |  |  | 25 |  |
| hud:캐릭터 | 8 |  |  |  | 115 |  |
| hud:카메라 | 3 |  |  |  | 0 |  |
| hud:채널 선택 | 13 |  |  |  | 42 |  |
| hud:로비 음악 끄기 | 13 |  |  |  | 44 |  |
| hud:설정 | 20 |  |  |  | 38 |  |
| hud:수집함 | 18 |  |  |  | 16 |  |
| hud:공유하기 | 13 |  |  |  | 44 |  |
| panel:booth | 15 |  |  |  | 17 |  |
| panel:shop | 22 | 1 |  | 2 | 56 |  |
| panel:vend | 15 |  |  |  | 9 |  |
| panel:tt | 15 |  |  |  | 25 |  |
| panel:posters | 13 |  |  |  | 43 |  |
| panel:dist | 17 |  |  |  | 12 |  |
| panel:cafe | 21 |  |  |  | 51 |  |
| panel:tix | 14 |  |  |  | 8 |  |
| panel:bag | 17 |  |  |  | 15 |  |
| panel:chan | 18 |  |  |  | 33 |  |
| panel:admlogin | 16 |  |  |  | 6 |  |
| panel:admposter | 16 |  |  |  | 6 |  |
| panel:admlobby | 16 |  |  |  | 6 |  |
| panel:admtest | 16 |  |  |  | 6 |  |
| panel:adset | 16 |  |  |  | 6 |  |
| panel:adfilmInfo | 16 |  |  |  | 6 |  |
| panel:adm | 16 |  |  |  | 6 |  |
| panel:cloudsettings | 16 |  |  |  | 6 |  |
| panel:eatpick | 13 |  |  |  | 43 |  |
| panel:trashpick | 13 |  |  |  | 43 |  |
| panel:vchoice | 15 |  |  |  | 9 |  |
| panel:books | 20 |  |  |  | 38 |  |
| panel:invite | 1 |  |  |  | 15 |  |
| panel:quiz | 18 |  |  |  | 28 |  |
| panel:club | 13 |  |  |  | 43 |  |
| panel:contest | 13 |  |  |  | 43 | open error (이 창은 열 때 데이터가 필요할 수 있음): TypeError: Cannot read properties of null (reading 'i') |
| panel:contestdone | 13 |  |  |  | 43 | open error (이 창은 열 때 데이터가 필요할 수 있음): TypeError: Cannot read properties of null (reading 'ok') |
| panel:archive | 15 |  |  |  | 12 |  |
| panel:quotes | 20 |  |  |  | 16 |  |
| panel:wcup | 15 |  |  |  | 72 |  |
| panel:wcplay | 16 |  |  |  | 16 |  |
| panel:closedh | 15 |  |  |  | 13 |  |
| panel:recruit | 19 |  |  |  | 20 |  |
| panel:records | 17 |  |  |  | 23 |  |
| panel:admpre | 16 |  |  |  | 6 |  |
| panel:admgrade | 16 |  |  |  | 6 |  |
| panel:admclub | 16 |  |  |  | 6 |  |
| panel:admtone | 16 |  |  |  | 6 |  |
| panel:admui | 16 |  |  |  | 6 |  |
| panel:admdonate | 16 |  |  |  | 6 |  |
| panel:_admclub | 16 |  |  |  | 6 |  |
| panel:admmenu | 16 |  |  |  | 6 |  |
| panel:_admtone | 16 |  |  |  | 6 |  |
| panel:_admui | 16 |  |  |  | 6 |  |
| panel:_admdonate | 16 |  |  |  | 6 |  |
| state:toast | 13 |  |  |  | 44 |  |
| state:inv-bag | 17 |  |  |  | 15 |  |
| state:inv-bag-ticket | 17 |  |  |  | 15 |  |
| state:inv-bag-things | 18 |  |  |  | 17 |  |
| state:inv-notebook | 18 |  |  |  | 16 |  |
| state:inv-notebook-people | 18 |  |  |  | 61 |  |
| state:inv-notebook-etc | 18 |  |  |  | 16 |  |
| state:inv-notebook-photo | 18 |  |  |  | 16 |  |
| state:inv-film | 15 |  |  |  | 25 |  |
| state:acquire-card | 1 |  |  |  | 11 |  |
| state:acquire-item | 1 |  |  |  | 11 |  |
| state:detail-item | 1 |  |  |  | 8 |  |
| state:acquire-welcome | 1 |  |  |  | 7 |  |
| state:npc-intro | 13 |  |  |  | 43 |  |
| state:npc-menu | 15 |  |  |  | 50 |  |
| state:phone-pov | 14 |  |  |  | 4 |  |
| state:editor-캐릭터 | 8 |  |  |  | 115 |  |
| state:editor-액세서리 | 8 |  |  |  | 45 |  |
| state:editor-색상 | 8 |  |  |  | 84 |  |
| state:editor-name | 8 |  |  |  | 58 |  |
| hall-hud | 6 |  |  |  | 20 | booth "입장하기" click: pressed, entered hall: true |
| first:entry | 2 |  | 1 |  | 12 |  |
| first:gift-notice | 10 |  |  |  | 33 |  |
| first:gift-detail | 7 |  |  |  | 34 |  |
| first:after-gift-detail | 13 |  |  |  | 25 | onboard form: false / dialogs: vc-modal |
| state:account-new | 4 |  |  |  | 11 |  |
| state:account-load | 4 |  |  |  | 11 |  |
| state:film-info | 10 |  |  |  | 17 |  |
| state:editor-액세서리-모자 | 8 |  |  |  | 48 |  |
| state:editor-액세서리-가방 | 8 |  |  |  | 51 |  |
| state:editor-액세서리-신발 | 8 |  |  |  | 54 |  |
| state:editor-색상-하의 | 8 |  |  |  | 84 |  |
| state:editor-색상-모자 | 8 |  |  |  | 84 |  |
| state:editor-색상-안경 | 8 |  |  |  | 50 |  |
| state:editor-색상-가방 | 8 |  |  |  | 50 |  |
| state:editor-색상-신발 | 8 |  |  |  | 50 |  |
| hall:viewmode | 10 |  |  |  | 11 |  |
| hall:seatmap | 71 |  |  |  | 20 |  |
| state:toast-limit | 8 |  |  |  | 28 |  |
| state:register-prompt | 2 |  |  |  | 6 |  |
| state:account-manage | 12 |  |  |  | 27 |  |
| state:help | 10 |  |  |  | 9 |  |
| state:film-end | 9 |  |  |  | 11 |  |
| state:film-info-from-list | 11 |  |  | 1 | 19 |  |
| state:order-vendor | 12 |  |  |  | 22 |  |
| hall:order-usher | 13 |  |  |  | 44 |  |
| hall:bag-ticket | 11 |  |  |  | 26 |  |
| hall:ticket-detail | 6 |  |  |  | 35 |  |
| club:hud | 6 |  |  |  | 21 |  |
| club:directory | 11 |  |  |  | 24 |  |
| club:video-stop-toast | 6 |  |  |  | 22 |  |
| club:order-cbcafe | 13 |  |  |  | 34 |  |
| club:order-cbwine | 11 |  |  |  | 26 |  |
| club:order-cbsnack | 9 |  |  |  | 18 |  |

### pc · panel:shop
- 가려짐: button.vc-order-card "캐러멜 막대사탕" ← button.secondary "취소"
- 겹침: button.vc-order-card "캐러멜 막대사탕" ↔ button.secondary "취소" (66%)
- 겹침: span.vc-order-name "캐러멜 막대사탕" ↔ button.secondary "취소" (100%)

### pc · first:entry
- 넘침: {"surface": "div#qa338v.qa406.q422 \"입장 캐릭터 확인\"", "clipped": "div.stage \"\"", "contentWidth": 242, "boxWidth": 220}

### pc · state:film-info-from-list
- 겹침: button.en-btn.primary "입장하기" ↔ button.secondary "목록" (29%)

## mobile (390×844)

수집 110개 · 문제 기록 9개 · 페이지 오류 0건

| 화면 | 버튼 | 가려진 버튼 | 넘침 | 겹침 | 값 수집 요소 | 메모 |
|---|---|---|---|---|---|---|
| lobby-hud | 8 |  |  |  | 27 |  |
| hud:가방 | 12 |  |  |  | 15 |  |
| hud:수첩 | 13 |  |  |  | 16 |  |
| hud:상영작 | 11 | 1 |  |  | 25 |  |
| hud:캐릭터 | 8 |  |  |  | 114 |  |
| hud:카메라 | 3 |  |  |  | 0 |  |
| hud:채널 선택 | 13 |  |  |  | 42 |  |
| hud:로비 음악 끄기 | 13 |  |  |  | 44 |  |
| hud:설정 | 20 |  |  |  | 38 |  |
| hud:수집함 | 18 |  |  |  | 16 |  |
| hud:공유하기 | 13 |  |  |  | 44 |  |
| panel:booth | 15 |  |  |  | 17 |  |
| panel:shop | 22 |  |  | 2 | 56 |  |
| panel:vend | 15 |  |  |  | 9 |  |
| panel:tt | 16 | 1 |  |  | 25 |  |
| panel:posters | 13 |  |  |  | 43 |  |
| panel:dist | 17 |  |  |  | 12 |  |
| panel:cafe | 21 |  |  |  | 51 |  |
| panel:tix | 14 |  |  |  | 8 |  |
| panel:bag | 17 |  |  |  | 15 |  |
| panel:chan | 18 |  |  |  | 33 |  |
| panel:admlogin | 16 |  |  |  | 6 |  |
| panel:admposter | 16 |  |  |  | 6 |  |
| panel:admlobby | 16 |  |  |  | 6 |  |
| panel:admtest | 16 |  |  |  | 6 |  |
| panel:adset | 16 |  |  |  | 6 |  |
| panel:adfilmInfo | 16 |  |  |  | 6 |  |
| panel:adm | 16 |  |  |  | 6 |  |
| panel:cloudsettings | 16 |  |  |  | 6 |  |
| panel:eatpick | 13 |  |  |  | 43 |  |
| panel:trashpick | 13 |  |  |  | 43 |  |
| panel:vchoice | 15 |  |  |  | 9 |  |
| panel:books | 20 |  |  |  | 38 |  |
| panel:invite | 1 |  |  |  | 15 |  |
| panel:quiz | 18 |  |  |  | 28 |  |
| panel:club | 13 |  |  |  | 43 |  |
| panel:contest | 13 |  |  |  | 43 | open error (이 창은 열 때 데이터가 필요할 수 있음): TypeError: Cannot read properties of null (reading 'i') |
| panel:contestdone | 13 |  |  |  | 43 | open error (이 창은 열 때 데이터가 필요할 수 있음): TypeError: Cannot read properties of null (reading 'ok') |
| panel:archive | 15 |  |  |  | 12 |  |
| panel:quotes | 20 |  |  |  | 16 |  |
| panel:wcup | 15 |  |  |  | 72 |  |
| panel:wcplay | 16 |  |  |  | 16 |  |
| panel:closedh | 15 |  |  |  | 13 |  |
| panel:recruit | 19 |  |  |  | 20 |  |
| panel:records | 17 |  |  |  | 23 |  |
| panel:admpre | 16 |  |  |  | 6 |  |
| panel:admgrade | 16 |  |  |  | 6 |  |
| panel:admclub | 16 |  |  |  | 6 |  |
| panel:admtone | 16 |  |  |  | 6 |  |
| panel:admui | 16 |  |  |  | 6 |  |
| panel:admdonate | 16 |  |  |  | 6 |  |
| panel:_admclub | 16 |  |  |  | 6 |  |
| panel:admmenu | 16 |  |  |  | 6 |  |
| panel:_admtone | 16 |  |  |  | 6 |  |
| panel:_admui | 16 |  |  |  | 6 |  |
| panel:_admdonate | 16 |  |  |  | 6 |  |
| state:toast | 13 |  |  |  | 44 |  |
| state:inv-bag | 17 |  |  |  | 15 |  |
| state:inv-bag-ticket | 17 |  |  |  | 15 |  |
| state:inv-bag-things | 18 |  |  |  | 17 |  |
| state:inv-notebook | 18 |  |  |  | 16 |  |
| state:inv-notebook-people | 18 |  |  |  | 61 |  |
| state:inv-notebook-etc | 18 |  |  |  | 16 |  |
| state:inv-notebook-photo | 18 |  |  |  | 16 |  |
| state:inv-film | 16 | 1 |  |  | 25 |  |
| state:acquire-card | 1 |  |  |  | 11 |  |
| state:acquire-item | 1 |  |  |  | 11 |  |
| state:detail-item | 1 |  |  |  | 8 |  |
| state:acquire-welcome | 1 |  |  |  | 7 |  |
| state:npc-intro | 13 |  |  |  | 43 |  |
| state:npc-menu | 15 |  |  |  | 50 |  |
| state:phone-pov | 14 |  |  |  | 4 |  |
| state:editor-캐릭터 | 8 |  |  |  | 114 |  |
| state:editor-액세서리 | 8 |  |  |  | 44 |  |
| state:editor-색상 | 8 |  |  |  | 82 |  |
| state:editor-name | 8 |  |  |  | 56 |  |
| hall-hud | 6 |  |  |  | 20 | booth "입장하기" tap: pressed, entered hall: true |
| first:entry | 2 |  | 1 |  | 12 |  |
| first:gift-notice | 10 |  |  |  | 33 |  |
| first:gift-detail | 8 |  |  | 2 | 34 |  |
| first:after-gift-detail | 14 |  |  | 2 | 25 | onboard form: false / dialogs: vc-modal |
| state:account-new | 4 |  |  |  | 11 |  |
| state:account-load | 4 |  |  |  | 11 |  |
| state:film-info | 10 |  |  |  | 17 |  |
| state:editor-액세서리-모자 | 8 |  |  |  | 47 |  |
| state:editor-액세서리-가방 | 8 |  |  |  | 50 |  |
| state:editor-액세서리-신발 | 8 |  |  |  | 53 |  |
| state:editor-색상-하의 | 8 |  |  |  | 82 |  |
| state:editor-색상-모자 | 8 |  |  |  | 82 |  |
| state:editor-색상-안경 | 8 |  |  |  | 48 |  |
| state:editor-색상-가방 | 8 |  |  |  | 48 |  |
| state:editor-색상-신발 | 8 |  |  |  | 48 |  |
| hall:viewmode | 10 |  |  |  | 11 |  |
| hall:seatmap | 67 |  |  |  | 20 |  |
| state:toast-limit | 8 |  |  |  | 28 |  |
| state:register-prompt | 2 |  |  |  | 6 |  |
| state:account-manage | 12 |  |  |  | 27 |  |
| state:help | 10 |  |  |  | 9 |  |
| state:film-end | 9 |  |  |  | 11 |  |
| state:film-info-from-list | 11 |  |  |  | 19 |  |
| state:order-vendor | 12 |  |  |  | 22 |  |
| hall:order-usher | 13 |  |  |  | 44 |  |
| hall:bag-ticket | 12 |  |  | 1 | 26 |  |
| hall:ticket-detail | 7 |  |  | 1 | 35 |  |
| club:hud | 6 |  |  |  | 21 |  |
| club:directory | 11 |  |  |  | 24 |  |
| club:video-stop-toast | 6 |  |  |  | 22 |  |
| club:order-cbcafe | 13 |  |  |  | 34 |  |
| club:order-cbwine | 11 |  |  |  | 26 |  |
| club:order-cbsnack | 9 |  |  |  | 18 |  |

### mobile · hud:상영작
- 가려짐: button "상영작 모집" ← dialog.vc-modal "상영작 안내티켓을 받고 상영관 좌석에"

### mobile · panel:shop
- 겹침: button.vc-order-card "캐러멜 막대사탕" ↔ button.secondary "취소" (100%)
- 겹침: span#order-desc-sucette.vc-order-description "버터 캐러멜을 납작한 물방울 모양으로" ↔ button.secondary "취소" (90%)

### mobile · panel:tt
- 가려짐: button "상영작 모집" ← dialog.vc-modal "상영작 안내티켓을 받고 상영관 좌석에"

### mobile · state:inv-film
- 가려짐: button "상영작 모집" ← dialog.vc-modal "상영작 안내티켓을 받고 상영관 좌석에"

### mobile · first:entry
- 넘침: {"surface": "div#qa338v.qa406.q422 \"입장 캐릭터 확인\"", "clipped": "div.stage \"\"", "contentWidth": 242, "boxWidth": 220}

### mobile · first:gift-detail
- 겹침: button.iv-card "첫 방문 기념 초콜릿 크게 보기" ↔ button.iv-delete "첫 방문 기념 초콜릿 버리기" (100%)
- 겹침: img "" ↔ button.iv-delete "첫 방문 기념 초콜릿 버리기" (41%)

### mobile · first:after-gift-detail
- 겹침: button.iv-card "첫 방문 기념 초콜릿 크게 보기" ↔ button.iv-delete "첫 방문 기념 초콜릿 버리기" (100%)
- 겹침: img "" ↔ button.iv-delete "첫 방문 기념 초콜릿 버리기" (41%)

### mobile · hall:bag-ticket
- 겹침: button.iv-card "1관 · 입장 티켓 크게 보기" ↔ button.iv-delete "1관 · 입장 티켓 버리기" (100%)

### mobile · hall:ticket-detail
- 겹침: button.iv-card "1관 · 입장 티켓 크게 보기" ↔ button.iv-delete "1관 · 입장 티켓 버리기" (100%)

## m320 (320×568)

수집 110개 · 문제 기록 12개 · 페이지 오류 0건

| 화면 | 버튼 | 가려진 버튼 | 넘침 | 겹침 | 값 수집 요소 | 메모 |
|---|---|---|---|---|---|---|
| lobby-hud | 8 |  |  |  | 27 |  |
| hud:가방 | 12 |  |  |  | 15 |  |
| hud:수첩 | 13 |  |  |  | 16 |  |
| hud:상영작 | 9 |  |  |  | 25 |  |
| hud:캐릭터 | 8 |  |  |  | 114 |  |
| hud:카메라 | 3 |  |  |  | 0 |  |
| hud:채널 선택 | 13 |  |  |  | 42 |  |
| hud:로비 음악 끄기 | 13 |  |  |  | 44 |  |
| hud:설정 | 20 |  |  | 2 | 38 |  |
| hud:수집함 | 18 |  |  |  | 16 |  |
| hud:공유하기 | 13 |  |  |  | 44 |  |
| panel:booth | 15 |  |  |  | 17 |  |
| panel:shop | 21 | 2 |  | 4 | 56 |  |
| panel:vend | 15 |  |  |  | 9 |  |
| panel:tt | 14 |  |  |  | 25 |  |
| panel:posters | 13 |  |  |  | 43 |  |
| panel:dist | 17 |  |  |  | 12 |  |
| panel:cafe | 19 |  |  | 6 | 51 |  |
| panel:tix | 14 |  |  |  | 8 |  |
| panel:bag | 17 |  |  |  | 15 |  |
| panel:chan | 18 |  |  |  | 33 |  |
| panel:admlogin | 16 |  |  |  | 6 |  |
| panel:admposter | 16 |  |  |  | 6 |  |
| panel:admlobby | 16 |  |  |  | 6 |  |
| panel:admtest | 16 |  |  |  | 6 |  |
| panel:adset | 16 |  |  |  | 6 |  |
| panel:adfilmInfo | 16 |  |  |  | 6 |  |
| panel:adm | 16 |  |  |  | 6 |  |
| panel:cloudsettings | 16 |  |  |  | 6 |  |
| panel:eatpick | 13 |  |  |  | 43 |  |
| panel:trashpick | 13 |  |  |  | 43 |  |
| panel:vchoice | 15 |  |  |  | 9 |  |
| panel:books | 20 |  |  | 5 | 38 |  |
| panel:invite | 1 |  |  |  | 15 |  |
| panel:quiz | 18 |  |  |  | 28 |  |
| panel:club | 13 |  |  |  | 43 |  |
| panel:contest | 13 |  |  |  | 43 | open error (이 창은 열 때 데이터가 필요할 수 있음): TypeError: Cannot read properties of null (reading 'i') |
| panel:contestdone | 13 |  |  |  | 43 | open error (이 창은 열 때 데이터가 필요할 수 있음): TypeError: Cannot read properties of null (reading 'ok') |
| panel:archive | 15 |  |  |  | 12 |  |
| panel:quotes | 20 |  |  |  | 16 |  |
| panel:wcup | 15 |  | 1 | 3 | 72 |  |
| panel:wcplay | 16 |  |  |  | 16 |  |
| panel:closedh | 15 |  |  |  | 13 |  |
| panel:recruit | 19 |  |  |  | 20 |  |
| panel:records | 17 |  |  |  | 23 |  |
| panel:admpre | 16 |  |  |  | 6 |  |
| panel:admgrade | 16 |  |  |  | 6 |  |
| panel:admclub | 16 |  |  |  | 6 |  |
| panel:admtone | 16 |  |  |  | 6 |  |
| panel:admui | 16 |  |  |  | 6 |  |
| panel:admdonate | 16 |  |  |  | 6 |  |
| panel:_admclub | 16 |  |  |  | 6 |  |
| panel:admmenu | 16 |  |  |  | 6 |  |
| panel:_admtone | 16 |  |  |  | 6 |  |
| panel:_admui | 16 |  |  |  | 6 |  |
| panel:_admdonate | 16 |  |  |  | 6 |  |
| state:toast | 13 |  |  |  | 44 |  |
| state:inv-bag | 17 |  |  |  | 15 |  |
| state:inv-bag-ticket | 17 |  |  |  | 15 |  |
| state:inv-bag-things | 18 |  |  |  | 17 |  |
| state:inv-notebook | 18 |  |  |  | 16 |  |
| state:inv-notebook-people | 18 |  |  |  | 61 |  |
| state:inv-notebook-etc | 18 |  |  |  | 16 |  |
| state:inv-notebook-photo | 18 |  |  |  | 16 |  |
| state:inv-film | 14 |  |  |  | 25 |  |
| state:acquire-card | 1 |  |  |  | 11 |  |
| state:acquire-item | 1 |  |  |  | 11 |  |
| state:detail-item | 1 |  |  |  | 8 |  |
| state:acquire-welcome | 1 |  |  |  | 7 |  |
| state:npc-intro | 13 |  |  |  | 43 |  |
| state:npc-menu | 15 |  |  |  | 50 |  |
| state:phone-pov | 14 |  |  |  | 4 |  |
| state:editor-캐릭터 | 8 |  |  |  | 114 |  |
| state:editor-액세서리 | 8 |  |  |  | 44 |  |
| state:editor-색상 | 8 |  |  |  | 82 |  |
| state:editor-name | 8 |  |  |  | 56 |  |
| hall-hud | 6 |  |  |  | 20 | booth "입장하기" tap: pressed, entered hall: true |
| first:entry | 2 |  | 1 |  | 12 |  |
| first:gift-notice | 10 |  |  |  | 33 |  |
| first:gift-detail | 8 |  |  | 2 | 34 |  |
| first:after-gift-detail | 14 |  |  | 2 | 25 | onboard form: false / dialogs: vc-modal |
| state:account-new | 4 |  |  |  | 11 |  |
| state:account-load | 4 |  |  |  | 11 |  |
| state:film-info | 10 |  |  |  | 17 |  |
| state:editor-액세서리-모자 | 8 |  |  |  | 47 |  |
| state:editor-액세서리-가방 | 8 |  |  |  | 50 |  |
| state:editor-액세서리-신발 | 8 |  |  |  | 53 |  |
| state:editor-색상-하의 | 8 |  |  |  | 82 |  |
| state:editor-색상-모자 | 8 |  |  |  | 82 |  |
| state:editor-색상-안경 | 8 |  |  |  | 48 |  |
| state:editor-색상-가방 | 8 |  |  |  | 48 |  |
| state:editor-색상-신발 | 8 |  |  |  | 48 |  |
| hall:viewmode | 10 |  |  |  | 11 |  |
| hall:seatmap | 67 |  |  |  | 20 |  |
| state:toast-limit | 8 |  |  |  | 28 |  |
| state:register-prompt | 2 |  |  |  | 6 |  |
| state:account-manage | 12 |  |  |  | 27 |  |
| state:help | 10 |  |  |  | 9 |  |
| state:film-end | 9 |  |  |  | 11 |  |
| state:film-info-from-list | 11 | 1 |  | 2 | 19 |  |
| state:order-vendor | 12 |  |  |  | 22 |  |
| hall:order-usher | 13 | 1 |  | 2 | 44 |  |
| hall:bag-ticket | 12 |  |  | 1 | 26 |  |
| hall:ticket-detail | 7 |  |  | 1 | 35 |  |
| club:hud | 6 |  |  |  | 21 |  |
| club:directory | 11 |  |  |  | 24 |  |
| club:video-stop-toast | 6 |  |  |  | 22 |  |
| club:order-cbcafe | 13 |  |  |  | 34 |  |
| club:order-cbwine | 11 |  |  |  | 26 |  |
| club:order-cbsnack | 9 |  |  |  | 18 |  |

### m320 · hud:설정
- 겹침: button.vc-settings-row "아이디·비밀번호 관리등록된 아이디: " ↔ button.primary "닫기" (64%)
- 겹침: svg "" ↔ button.primary "닫기" (32%)

### m320 · panel:shop
- 가려짐: button.vc-order-card "리모나드 에투알" ← dialog.vc-modal "매점 주문원하는 메뉴를 선택해 주세요"
- 가려짐: button.vc-order-card "감초 봉봉" ← dialog.vc-modal "매점 주문원하는 메뉴를 선택해 주세요"
- 겹침: button.vc-order-card "리모나드 에투알" ↔ button.secondary "취소" (100%)
- 겹침: img.vc-order-img "" ↔ button.secondary "취소" (62%)
- 겹침: button.vc-order-card "감초 봉봉" ↔ button.primary "주문하기" (100%)
- 겹침: img.vc-order-img "" ↔ button.primary "주문하기" (62%)

### m320 · panel:cafe
- 겹침: button.vc-order-card "뱅 쇼" ↔ button.secondary "취소" (41%)
- 겹침: span#order-desc-vinchaud.vc-order-description "계피와 오렌지를 넣어 따뜻하게 데운 " ↔ button.secondary "취소" (17%)
- 겹침: button.vc-order-card "에클레르" ↔ button.primary "주문하기" (41%)
- 겹침: span#order-desc-eclair.vc-order-description "길쭉한 슈에 크림을 채우고 초콜릿을 " ↔ button.primary "주문하기" (17%)
- 겹침: button.vc-order-card "케이크" ↔ button.secondary "취소" (40%)
- 겹침: button.vc-order-card "크루아상" ↔ button.primary "주문하기" (40%)

### m320 · panel:books
- 겹침: span.bk-go "구매하기" ↔ a.rw.bk "봉인된 시간안드레이 타르코프스키 · " (100%)
- 겹침: span.bk-go "구매하기" ↔ a.rw.bk "영화란 무엇인가앙드레 바쟁 · 누벨바" (100%)
- 겹침: span.bk-go "구매하기" ↔ a.rw.bk "필름 아트데이비드 보드웰 · 크리스틴" (100%)
- 겹침: span.bk-go "구매하기" ↔ a.rw.bk "영화의 이해루이스 자네티 · 촬영·편" (100%)
- 겹침: span.bk-go "구매하기" ↔ a.rw.bk "Story로버트 맥키 · 할리우드 시" (100%)

### m320 · panel:wcup
- 넘침: {"surface": "div#pn \"영화 월드컵16편 중 더 좋아하는 영\"", "clipped": "span.wct \"시네마 천국\"", "contentWidth": 68, "boxWidth": 62}
- 겹침: span.wcn "10" ↔ p.sub "내 참여 0회 · 결과는 서버 연동 " (100%)
- 겹침: span.wct "라라랜드" ↔ p.sub "내 참여 0회 · 결과는 서버 연동 " (100%)
- 겹침: span.wcs "26" ↔ p.sub "내 참여 0회 · 결과는 서버 연동 " (100%)

### m320 · first:entry
- 넘침: {"surface": "div#qa338v.qa406.q422 \"입장 캐릭터 확인\"", "clipped": "div.stage \"\"", "contentWidth": 242, "boxWidth": 220}

### m320 · first:gift-detail
- 겹침: button.iv-card "첫 방문 기념 초콜릿 크게 보기" ↔ button.iv-delete "첫 방문 기념 초콜릿 버리기" (100%)
- 겹침: img "" ↔ button.iv-delete "첫 방문 기념 초콜릿 버리기" (60%)

### m320 · first:after-gift-detail
- 겹침: button.iv-card "첫 방문 기념 초콜릿 크게 보기" ↔ button.iv-delete "첫 방문 기념 초콜릿 버리기" (100%)
- 겹침: img "" ↔ button.iv-delete "첫 방문 기념 초콜릿 버리기" (60%)

### m320 · state:film-info-from-list
- 가려짐: button.en-btn.primary "입장하기" ← footer.vc-modal-footer "목록"
- 겹침: p "이상한 나라의 앨리스를 익숙하면서 낯" ↔ button.secondary "목록" (48%)
- 겹침: button.en-btn.primary "입장하기" ↔ button.secondary "목록" (24%)

### m320 · hall:order-usher
- 가려짐: button.vc-order-card "구운 땅콩" ← button.secondary "취소"
- 겹침: button.vc-order-card "구운 땅콩" ↔ button.secondary "취소" (100%)
- 겹침: img.vc-order-img "" ↔ button.secondary "취소" (75%)

### m320 · hall:bag-ticket
- 겹침: button.iv-card "1관 · 입장 티켓 크게 보기" ↔ button.iv-delete "1관 · 입장 티켓 버리기" (100%)

### m320 · hall:ticket-detail
- 겹침: button.iv-card "1관 · 입장 티켓 크게 보기" ↔ button.iv-delete "1관 · 입장 티켓 버리기" (100%)
