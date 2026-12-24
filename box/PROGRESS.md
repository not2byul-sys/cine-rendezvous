# /box/ 기능 연결 진행 기록

대화가 끊기면 이 파일을 읽고 이어서 한다. 규칙: 게임 index.html · ui545/ · 관리자단 · box/models/ · build_confiserie.py · TONE 값 수정 금지, 푸시 · 병합 · 배포 금지, 시험 중 /api/ 전부 차단.
게임 코드는 `box/build_game_parts.cjs` 로 그대로 뽑아 `box/game_parts_1~4.js` 에 저장(직접 고치지 않음). 게임이 본체에서 받던 값은 `box/game_bridge.js`(앞) · `box/game_start.js`(뒤)가 이어 준다.

## box/index.html 에서 고친 줄 (기능 연결용, 3D 값은 건드리지 않음)
- tap() 안, `if (SIT && !MOVING) standUp();` 바로 아래 1줄: NPC 를 누르면 `window.boxTalk(npc)` 로 넘기고 끝냄(NPC 가 아니면 기존 동작 그대로).

## 필요한 3D (회색 공간에 없어서 못 한 것)
- (아직 없음)

## 1) NPC 대화 — 커밋: 아래 git log 의 "box: [1] NPC 대화"
확인한 것
- 게임 코드를 그대로 뽑아 씀: showActorMenu · actorMenuTick · cinePlaceNpcPopover · npcCard · dismissActor · sayB/say/sayX/bubble(말풍선, DOM) · 스크립트 npc-dialogue-steps-20261222 · cine-friend-20261221 · cine-film-talk-20261221 · qa263-npcmenu(chatLine · tell · actorChat) · qa194-js 의 말풍선 자리 훅 · A.actorBye/Praise/Hint/Wave/Clap/Follow.
- 이어 준 것(game_bridge.js): __box.NPCS 의 실제 NPC 34명을 게임이 쓰는 NPC 물체로(displayName · seat · headTop · lookSrc), 내 캐릭터 = 플레이어 묶음 P, 팝오버 버튼 누르기(#actorMenu [data-a]), 걷는 중 판정, 다가가기(boxTalk = 게임 selectAvatar 와 같은 순서), 그리기 직전 훅.
- 게임과 /box/ 를 같은 저장 데이터 · 같은 NPC(에밀 감독)로 1280x720 · 390x844 에서 비교: 처음 만남 · 구면 · 친구 · 영화 이야기 메뉴 — 버튼 글자 · 개수 · 크기 · 글자색 · 배경색 · 글자 크기/굵기 · 메뉴 위치/크기 모두 차이 0, 메뉴와 말풍선 모두 화면 안.
- 친구 · 영화 카드 · 찜한 패션이 수첩(친구 · 좋아하는 영화) 과 캐릭터 꾸미기(찜한 패션)에 나타나고 새로고침 뒤에도 남음.
- 멀리서 NPC 를 누르면 걸어가서 팝오버가 뜸. 기존 창 6개 · 매점 주문 정상. NPCS.filter(11) · NPCS.find · HELD.map 결과 그대로. 자바스크립트 오류 0, /api/ 호출 0. check_layout: narrow 2 / wall 0 / wallfloor 0.
게임과 다른 점
- 팝오버 아래 「선물하기 · 함께 사진찍기」 칩(게임 ctxbar)은 아직 없음 → 6단계.
- 대사는 무작위라 같은 줄이 안 나옴(같은 규칙). 게임에는 다른 NPC 의 혼잣말 말풍선도 같이 떠 있음.
- 게임의 selectAvatar 는 게임의 길찾기 · 충돌 · 카메라와 얽혀 있어 그대로 못 씀 → boxTalk 이 같은 순서(다가가기 → 마주 보기 → 팝오버)만 잇는다. 앉은 채로 대화 · 상영관 안 대화 · 카메라 줌인은 안 함.
- 꽃 파는 소녀의 「꽃을 사고 싶어요」 · 알프레도(퀴즈) · 마리(십자말) · 바스티앙 전용 대화는 5 · 7단계.
못 한 것
- 다른 접속자(remote) 대상 메뉴(박수 · 따라가기) 시험 못 함(서버 필요).

## 2단계 — 간식 먹기·포장지 모으기
- 게임 함수 그대로 추출(build_game_parts.cjs): startEat·eatTick·carryPose·setCarry·refreshMe·itemMesh·qa100Tick/Tag·eatLeft·QA341_EAT·qa121Keep (index.html 3306·3309·2960·3004·2879·5121줄 부근).
- box 연결: game_bridge.js에서 렌더 직전마다 eatTick/carryPose 실행(box 팔 애니메이션을 덮어쓰므로), 시작 시 refreshMe 1회. snack_menu.js의 HELD.map은 인수 1개(저장용)만 새 간식 제외, 번호 받는 호출은 실제 순서.
- 확인: 시작 시 손에 간식 쥠, startEat → 팔 자세, 약 20초 후 HELD 감소·포장지 aic.wraps 기록, 새 간식(marron)도 먹힘 + aic.heldLocal 불변. JS 오류 0, API 0.
- 게임과 다른 점/못 한 것: 게임과의 나란히 비교 이미지는 만들지 못함(box 단독 수치 확인만). 새 간식 13종은 itemMesh 모델이 없어 손에 쥐는 3D 없음 → **필요한 3D**: 새 간식 13종 손 모델·포장지 그림. startEat 뒤쪽 D08 에스키모 덧씌우기·cineEatSwap·PANELS.eatpick·앉아서 먹기(JOB/tableSpot) 미연결.
- 가방 창의 「먹기」 버튼 클릭 경로는 자동 시험에서 카드 선택 실패로 확인 못 함(startEat 직접 호출로만 확인).

### 2단계 추가 수정 (가방 「먹기」 실제 클릭 · 바꿔 먹기 · 그만 먹기)
- **가방 UI로 확인**(dialog[open] .iv-card → 크게 보기 → 「먹기」 → 다 먹음): 기존 간식(에스키모 노르) · 새 간식(설탕 절임 밤) 각각 통과. 먹은 뒤 가방에서 줄고, 기존 간식은 aic.wraps(포장지)에 쌓이며 aic.heldLocal 갱신, 새 간식은 box.snacks에서만 빠지고 aic.heldLocal·aic.wraps에 안 섞임. 새로고침 후 다시 나타나지 않음.
- 연결함: cineEatSwap·cineEatSwapThen·cineBagTip(script cine222-swap 통째), QA342(qa342-lock). 먹는 중 가방에서 다른 간식 「먹기」 → 먹던 건 남은 양(left)대로 가방으로, 새 간식 시작(확인: glacier 0.57 남김, cake 먹음).
- 연결함: 「그만 먹기」 칩 — 게임 qa20Ctx(액션 바 #ctxbar)를 그대로 추출, hudUpd를 그 호출로 대체(game_bridge.js), A.qa341stop은 build_game_parts.cjs에 새로 넣은 "A 표에서 이름으로 항목만 뽑기"로 글자 그대로. #ctxbar 클릭 위임 추가. 팝오버 칩(선물하기·함께 사진찍기, ACTOR_CTX)은 6단계 전까지 숨김.
- 앉아서 먹기: 게임 startEat는 앉은 자리와 무관하게 동작 — box 소파에 앉은 채 startEat 시작·팔 동작 확인(수치). 단, 이 소파 시점 카메라가 가려져 화면 캡처는 확인 못 함.
- **연결 못 한 것과 이유**
  - 에스키모 덧씌우기(D08 상영 중 에스키모): award()가 cine-discover-20261222 스크립트 통째의 안쪽 함수라 이 줄만 떼면 동작 안 함 + 조건이 상영관(curZone 'H')이라 4단계 전엔 일어날 수 없음 → 8단계(수집함 발견)에서 스크립트를 통째로 뽑을 때 함께 연결.
  - 먹을 것 고르는 창(PANELS.eatpick): 게임 안에서도 열어주는 곳이 없음(index.html에는 정의 3372줄뿐, 호출 0건) — startEat(i 없이) 경로에서만 호출되는 죽은 코드. 연결 안 함.
  - 게임의 「앉아서 먹기」(qa263SitEat/tableSpot/goSpot, 5868~5888줄): 게임 자리(spot·SPOTS·NEARSP)에 묶여 있어 box 자리(goSit/SIT)와 맞지 않음. 방법 후보: 4단계에서 box 좌석 정보를 게임 spot 모양으로 감싸 주기. 게임에서도 「앉아서 먹기」 버튼은 12/22 05:12에 삭제돼 있고(hudUpd), 앉아서 먹는 건 이미 가진 간식을 차례로 먹는 sitEat뿐.
- 게임과 다른 점: 머리 위 이름표의 간식 표시(qa100Tag)는 box에 플레이어 이름표가 없어 안 보임. 카메라 구도는 box 카메라 그대로(요청대로 불변).
- 확인: check_layout narrow 2 / wall 0 / wallfloor 0, 1단계 메뉴(처음/구면/친구/영화) 게임과 차이 없음, 기존 창 6개·매점 주문·NPCS.filter 11·HELD.map 정상, JS 오류 0, API 0.

## 가구 메뉴 제거 (3단계 전, 별도 커밋)
- box/index.html: 메뉴 요소(menu)와 openMenu 함수 삭제. 호출 4곳 삭제 — contextmenu(오른쪽 클릭: 기본 메뉴만 막음), 길게 누르기(pointerup 안), 배치 편집 끌기 끝(D.pending), tap()의 가구 누르기(가구는 return = 아무 일 없음, 걷지 않음).
- 메뉴 「이동」 전용이던 MOVING 변수와 그 분기, __box.startMove, 길게 누르기 판정용 downT, 도움말 문구(크기 확인·이동·삭제), Escape·배치 편집 버튼의 menu 줄 정리. 배치 편집(EDIT) 끌기 이동은 그대로(placements.json · EDIT_KEY 저장 건드리지 않음).
- 확인: 1280x720 왼쪽·오른쪽 클릭 / 390x844 짧게·길게 누르기 — 트리·화분·매표소·매점 모두 메뉴 없음, 캐릭터 이동 없음, JS 오류 0. 소파 누르기 앉기·바닥 걷기·매점 주문·check_layout(narrow 2/wall 0/wallfloor 0) 정상.

## 마우스 손가락 모양 (3단계 전, 별도 커밋)
- 게임 index.html 2629~2631줄 pointermove(cv.style.cursor)와 같은 방식. 게임의 INTER/HALLN 대신 /box/ tap()이 실제로 반응하는 대상으로 판정: NPC · 앉을 수 있는 소파/의자(좌석 앵커 포함) · 문 · 계단(계단 면·옆벽·난간·계단 통로).
- box/index.html 고친 곳: 기존 pointermove 안 `hover(e)` 뒤에 `cursorAt(e)` 호출 1곳 + 함수 cursorAt 추가(툴팁 위쪽). 마우스(e.pointerType==='mouse')만, requestAnimationFrame으로 프레임당 1번. 캔버스가 아닌 곳(버튼 창·메뉴 위)·끌어 돌리는 중·핀치·전환 중·배치 편집 모드에서는 기본값.
- 확인(1280x720, canvas.style.cursor): NPC(에밀 감독)·소파(sofa_round)·문 3곳 = pointer / 바닥·벽·트리·매표소·화분·출입구 가구 = 기본값 / 끌기 중·하단 버튼 위 = 기본값. pointer 곳 클릭: NPC → 대화 팝오버, 소파 → 앉음, 바닥 → 걸음. 이름 있는 저장 캐릭터와 기본 캐릭터 둘 다 NPC pointer·대화 확인. JS 오류 0, check_layout 통과.

## 3단계 — 매표소(티켓 구매 · 펀칭 · 가방 티켓 탭)
- 게임 위치: PANELS.booth(2434~2437줄) · API.buyTicket/punch(156~165줄) · A.buy/A.enter(2459~2473줄) · punchHere/showPunch/qa363Stow(2590~2596줄) · qa24Enter(2599줄) · cine296Go/cineStaffTap(cine292-staff 스크립트 7345~) · openPanel(1367줄) · cineServerNow/cineServiceDay. 전부 build_game_parts.cjs로 글자 그대로 추출(새로 만든 것 없음).
- build_game_parts.cjs: 「큰 객체에서 이름으로 항목만 뽑기」 GRAFT 추가(PANELS.booth, API.buyTicket/punch, A.buy/enter) · cine292-staff 스크립트 통째 · STOP에 enterHall·paintSeats 추가.
- game_bridge.js: W.boxBooth(=게임 cineStaffTap('booth') 호출), W.enterHall(4단계 전까지 안내 토스트만), W.paintSeats=none(상영관 좌석 칠하기, 4단계).
- box/index.html 고친 곳(2곳): tap()에서 매표소(booth_ticket) 누르면 window.boxBooth() · 손가락 모양 판정에 booth_ticket 추가.
- 확인(실제 클릭, 저장 캐릭터 · 기본 캐릭터 · 1280x720 · 390x844): 매표소 누르기(손가락 모양) → 매표소 창 → 「구매하기」 → 「티켓이 준비됐어요」 오버레이(나중에/구매하기) → ① 구매하기: 펀칭 후 입장 시도 ② 나중에: 가방에 보관 → 매표소를 다시 누르면 보유 티켓+「입장하기」 → 펀칭. 가방 → 티켓 탭에 티켓 표시, 크게 보기, 펀칭 뒤 구멍 표시, 새로고침 후에도 유지(aic.tickets · 지난 티켓 aic.tkarch). 게임과 나란히 비교(ready · 가방 티켓 탭 · 티켓 크게 보기) 차이 없음. JS 오류 0, API 0, check_layout narrow 2/wall 0/wallfloor 0, 1단계 메뉴 · 먹기/그만 먹기 · 손가락 모양 재확인.
- 게임과 다른 점 / 못 한 것
  - 매표소 직원(미시즈 퍼재컬리)과 1관·2관 검표원(올드 톰·맥스) 아바타가 box 장면에 없음 → 게임은 직원을 눌러 「봉수아! 어서오세요」 + 팝오버(1관 티켓 구매하기/상영표 보기/닫기)로 열지만, box는 게임의 「직원이 없으면 매표소 창을 바로 연다」 분기(cineStaffTap)로 매표소 창이 열림. 「티켓 주기」(검표원 앞에서 펀칭)도 같은 이유로 못 함 — 게임의 cine296Go가 검표원이 없으면 바로 펀칭 오버레이로 가는 분기를 탐. **필요한 3D/배치**: 매표소 안 직원 1명, 로비 1관 입구 검표원 1명(2관은 2층).
  - 펀칭 오버레이(구멍 뚫리는 순간)는 화면 캡처로 잡지 못함(테스트 렌더링이 느려 오버레이가 지나감). 오버레이가 뜨고 펀칭된 티켓이 보이는 것은 DOM 기록으로, 결과(구멍 난 티켓)는 가방 캡처로 확인.
  - 펀칭 뒤 상영관 입장(enterHall) · 좌석 칠하기(paintSeats) = 4단계. 지금은 「상영관 입장은 아직 회색 공간에 연결되지 않았어요」 토스트.
  - 게임에서 티켓을 얻으면 가방 아이콘 위에 뜨는 빨간 점은 게임의 「첫 방문 선물 안내」 규칙(vc-first-gift-unread) 때문 — 9단계(첫 방문 안내)에서 함께.
  - 검표원에게 티켓 없이 갔을 때의 「매표소 가기」 칩(qa17NoTicket)도 검표원 NPC가 필요해 못 함.
  - 기본 캐릭터 390x844에서 「구매하기→바로 펀칭」 경로는 돌리지 않음(같은 코드의 나머지 3가지 조합은 확인).

## 4단계 — 상영관(입장 · 좌석 · 영화 보기 · 나가기) 12/24
- 게임에서 그대로 뽑은 것(build_game_parts.cjs): openCine · syncCine · closeCine · playFilm · setFull · A.cstand/exithall/csnd/cfull/ctxbooth, 스크립트 qa110-preshow · qa127-seatmap · qa133-cine-js · qa149-lock-js · qa157-vol-js · qa219-hall(멈춤/이어보기) · qa284-title · qa293-away · qa340-cine · qa371-hud · cine205-ytui · cine195-leave · cine183-snack. 휴대폰 좌석표만 8줄 × 8석으로 바꿔 씀(회색 공간 좌석 수에 맞춤).
- 새 파일 box/game_hall.js: 게임이 3D 쪽에서 받던 값만 이어 줌 — 구역(H1/H2), 좌석 · 스크린 자리, 소등 3초 · 점등 4초, 벨벳 커튼 3초, 상영관 독바, 티켓 확인(문).
- box/index.html: portalGo 에 티켓 확인, tap 에 상영 중 누르기, hallLight 에 소등 값, 공간 이동 때 앉기 해제, __box.TAKEN/reseat.
- 확인(1280x720 · 390x844): 티켓 없이 문 → 안내 + 「매표소 가기」 / 구매 → 펀칭 → 걸어서 입장 → 착석 → 관람 안내창 → 소등 · 커튼 → 영화 재생 → 멈춤 · 이어보기 → 상영 중 누르기 확인창 → 나가기 확인창 → 로비. JS 오류 0, /api 0.
- 못 한 것: 유튜브 재생(뉴스 등)은 시험 환경에서 막혀 미확인. 실제 휴대폰 미확인. 안내원 · 리액션은 6단계(누르면 안내만). 2관은 게임처럼 준비 중. 검표원 아바타 없음.

## 매점 기존 간식 → 씨네필 클럽(12/24 00:21 서인님)
- 매점 주문 창 = 새 간식 13종만. 클럽 기존 메뉴는 유지하고 뒤에 붙임: 냉장고(+에스키모 노르 · 리모나드 에투알), 스낵바=셀프 바 3곳(+쇼콜라 리볼리 · 과일 봉봉 · 카라멜 베베르 · 감초 봉봉 · 캐러멜 막대사탕).
- 창은 게임 cine216-self 의 clubSelf(무료 · 5개 한도 · 가방에 담기) 그대로. snack_menu.js boxSelf/boxSelfKind, index.html tap · 손가락 모양 · 가까이 가면 「꺼내 먹기」.

## 직원 배치 12/24 (클로드)
- models/game/staff.json(export_staff.py 가 게임에서 그대로 뽑음): 매점 미스 모지 · 카페 미스 콜레트 · 매표소 미시즈 퍼재컬리 · 검표원 올드 톰(1관) · 맥스(2관) · 상영관 안내원 자닌(1 · 2관).
- box/index.html: 인물(cast) 바로 아래 「③-2 직원」 한 묶음만 추가. 카운터 직원 자리 = anchors.json counter_* 의 staff + AT(옆 · 높이). VSTAFF.shop/cafe · BOOTHST · STAFF[1/2] 와 counterStaff/boothStaff/ticketHall 표시를 달아 게임 메뉴가 나옴(주문하기 · 1관 티켓 구매하기 등).
- 확인(1280x720 · 390x844): 직원 누르기 메뉴, 매표소 → 구매 → 입장 → 관람 → 나가기, NPC 대화, JS 오류 0, /api 0, check_layout 기준선 그대로.
- 남은 연결(콘솔): 검표원 「티켓 주기」, 안내원 부르기, 매점 · 카페 카운터 누르기.

## 5단계 — 간식 준비 과정 · 카페 주문 · 꽃 사기 (12/24)
### [5-1] 간식 준비 과정
- 게임 코드 그대로 뽑음: A.obuy(index.html 3379줄) · 스크립트 cine-order-queue(7218줄, 대기열 · 준비 시간 · 칩 받기 · 60초 자동 보관 · aic.orderQ 복원). build_game_parts.cjs 의 APROPS 에 'obuy', NEST 에 ['cine-order-queue','*'] 추가. box/index.html 에 ui545/snack-pickup.js 한 줄(고친 줄 ①). snack_menu.js 의 임시 A.obuy 삭제.
- game_bridge.js: 매 프레임 cineOrderTick() 호출(게임 메인 루프가 하던 일) — 빠지면 칩이 「준비 중」에서 안 넘어감.
- 새 간식 13종은 게임 기록에 안 섞임: snack_menu.js 가 localStorage 의 aic.orderQ 를 쓰고 읽을 때만 가로채, 새 간식은 box.orderQ 로 따로 저장하고 읽을 때 합침(게임 코드는 그대로 aic.orderQ 를 읽고 씀). 확인: 주문 직후 aic.orderQ 원본 = [] / box.orderQ = 새 간식, aic.heldLocal · aic.wraps 에 새 간식 없음, box.snacks 에만.
- 확인(실제 클릭: 카운터 「주문」 → 창에서 카드 → 「주문하기」): 준비 칩(준비 중 → 완료, 이름 · 상품 그림) → 칩 누르기 = 먹기(먹는 중이면 가방 보관 + 알림) → 다 먹고 가방에서 줄어듦 · 「그만 먹기」 칩 · 60초 지나면 자동 가방 보관 + 알림 「수령하지 않은 간식을 가방에 넣어드렸어요.」 · 새로고침 뒤 칩 복원(준비 중이던 것은 남은 시간 그대로, 이미 지난 것은 완료). 매점+카페 함께 주문 · 먹는 중 다른 칩 받기 확인. 저장 캐릭터 1280x720 · 390x844, 기본 캐릭터 1280x720.
### [5-2] 카페 주문
- 메뉴 = 게임 MENU.cafe 그대로(espresso · creme · vinchaud · eclair · cake · croi). 창 = 게임 opanel('cafe') 그대로(제목 「카페 주문」).
- box/index.html 고친 줄(3곳): ② 가까이 가면 나오는 「주문」 표시(hint)의 누르기 = counter_cafe → boxOrderCafe, ③ tap() 에서 매점 · 카페 카운터(bar_snack · bar_cafe) 누르면 boxCounter, ④ 손가락 모양 판정에 boxCounterKind 추가. snack_menu.js: boxOrderCafe · boxCounterKind · boxCounter + 카운터의 눈에 안 보이는 상자에 userData.hit(보이는 카운터 모델은 장식이라 누르기에서 빠져 있었음).
- 확인: 1280x720(마우스) · 390x844(터치)에서 카페 · 매점 카운터를 직접 누르면 창이 열림, 그 위에서 손가락 모양. 가까이 가서 「주문」 표시를 눌러도 열림.
### [5-3] 꽃 사기
- 새 코드 없음 — 위 A.obuy 가 꽃(v==='vendor') 분기를 그대로 가짐. 꽃 파는 소녀 팝오버(인사하기/꽃을 사고 싶어요/다음에 봐요 → 인사 뒤 대화하기/꽃을 사고 싶어요/다음에 봐요) · 꽃 주문 창 · 받은 뒤 알림 「장미꽃 한 송이를 받았어요. “알프레도 할아버지와 대화하면…”」 · 손에 든 꽃 + 「가방에 넣기」 칩 · 나머지는 가방(「나머지 N개는 가방에 넣었어요」) 확인. 게임과 나란히 비교(창 · 알림) 차이 없음.
### 게임과 다른 점 / 못 한 것
- 직원(미스 모지 · 미스 콜레트 · 미시즈 퍼재컬리 · 올드 톰 · 맥스 · 자닌)은 만들지 않음 → 주문 때 직원 말풍선(「주문 받았어요」 · 「간식을 준비할게요」 · 꽃 소녀 안내 말풍선)은 건너뜀(게임 코드는 VSTAFF[v] 가 있으면 말하도록 그대로라, 직원이 생기면 VSTAFF.shop/cafe/vendor 에 넣어 주면 됨). 게임은 직원 앞으로 걸어가 팝오버로 주문 창을 열지만 box는 카운터를 눌러 바로 창이 열림.
- 매점 주문 창 메뉴는 새 간식 13종(기존 요청) — 게임과 달라서 창 비교는 카페(같은 메뉴)로 함. 준비 칩 · 받기 · 자동 보관 규칙은 같은 코드.
- 게임은 첫 방문 선물(오픈 초콜릿)이 가방에 먼저 들어 있어 꽃을 사면 「나머지 1개는 가방에 넣었어요」가 뜨는 등 가방 개수가 다름 → 9단계.
- 확인 못 함: 먹는 중 칩을 눌러 가방에 넣을 때 나오는 말풍선형 안내(cineBagTip 「가방에 넣었어요!」)를 화면으로 못 잡음(결과만 확인). 390x844 기본 캐릭터 · 390x844 꽃 구매 전체 흐름은 돌리지 않음(꽃은 390x844 게임과의 창 비교 캡처만). 새 간식의 손 모양 · 포장지 그림은 기존대로 없음. 칩 위 「받기/보관」 호버 버튼은 시험하지 않음(칩 누르기만).
- 앞 단계 확인: 매표소 구매 · 펀칭 · 가방 티켓 탭 · 새로고침 유지, 구매 → 상영관 입장 → 착석 → 관람 시작 → 나가기 → 로비(L0), 클럽 냉장고 · 스낵바 창, NPC 팝오버(처음 만남 게임과 차이 없음), 「그만 먹기」 · 가방에서 먹기. JS 오류 0 · /api 0 · check_layout narrow 2 / wall 0 / wallfloor 0.

## 5단계 합치기 + 간식 최종안 12/24 03:09 (클로드)
- 콘솔 5단계 패치 4개를 직원 배치 · 2관 개봉예정작이 들어간 최신본에 합침. 위 「직원은 만들지 않음」은 지난 내용: 직원 6명이 이미 있고, 주문하면 매점 · 카페 직원이 「간식을 준비할게요!」라고 말함(확인).
- 메뉴(snack_menu.js): 매점 10종(에스키모 바 · 소금 버터 캐러멜 · 시럽 워터 뺌), 카페 5종(뱅 쇼 뺌), 클럽 냉장고 = allonge · chocchaud, 클럽 스낵바 = crokm · cake · croi · liegeois, 3층 라운지 와인바(wine_bar) = wine · wwine · vinchaud · cheese(게임 clubSelf 창 · 무료 · 5개 한도), 상영관 안내원 = 게임 MENU.ouv 그대로(다른 곳에서는 안 팜).
- 게임에 이름표가 없는 메뉴(노션 등록 상태 「이미지만 있음」)와 살롱의 키르 · 샴페인은 아직 넣지 않음.
- 확인(1280x720 · 390x844 실제 클릭): 매점 · 카페 주문 → 준비 칩 → 먹기 → 먹는 중 가방 보관(「가방에 넣었어요!」 말풍선 보임), 라운지 · 냉장고 · 스낵바 창, 390x844 꽃 구매, 직원 메뉴, 매표소 → 상영관 → 나가기. JS 오류 0 · /api 0.
- 12/24 04:02 서인님: NPC 대화의 소문 · 힌트를 수첩에 적기와 알림은 이번 버전에서 뺌 — build_game_parts.cjs 의 fix()(NOMEMO)가 뽑을 때 지움. 대사는 그대로.
- 12/24 04:12 말풍선 높이: box/index.html hintFrame() 이 인물마다 빈 표시 'avatar-tag'(화면 이름표와 같은 자리 · 높이)를 달고 이름표가 보일 때만 켬 → 게임 말풍선 코드가 이름표 위 8px 에 띄움. 이름표가 없으면 머리 위 8px(게임과 같은 규칙).
- 12/24 04:22 서인님: box/npc_extra.js(새 파일) — ① 이름표를 게임 ui545/nameplate-dom.js 로 늘 표시(내 이름표 「나」 포함, 거리 · 상영 중 규칙은 게임 qa78Tick) ② 내 캐릭터 headTop 을 재서 말풍선이 머리 위에 뜸(전에는 값이 없어 2.1m) ③ 앉은 인물은 말을 걸면 일어나(서 있는 다리 = 모델에 있던 것) 마주 보고, 대화가 끝나면 1.2초 뒤 다시 앉음. 상영관 관객은 앉은 채로, 내가 앉아 있을 때도 앉은 채로.
  box/index.html: hintFrame 에서 인물 이름 줄과 04:12 빈 표시를 뺌, __box.freeAt 추가, 스크립트 2개 불러오기.

## 12/24 05:30 상영관 · 아지트 · 영사실 = 원래 게임 그대로(기능 콘솔 작업과 별개)
- 새 파일 `box/raw_rooms.js` · `box/export_rooms.py` · `models/game/room_club.json` · `room_booth.json`. `halls.json` 은 벽 무늬 위치(uv)가 빠지던 것을 고쳐 다시 뽑음(`export_halls.py`).
- 이 방들 안에서는 색 계산 · 조명이 게임 값(선형 출력). 나가면 회색박스 값으로 되돌림. 이 묶음은 `userData.raw` 라 `srgbMaps` 가 건너뜀.
- 아지트 충돌 · 앉는 자리 · 나가는 문을 게임 자리로 맞춤(`build_world.py`). 커피 자판기는 게임에서 꺼져 있어 뺌. 다른 방 배치는 그대로.
- 아지트 스크린: 게임과 같은 필름 목록을 이어서 상영(소리 끔). 소리 · 영사기 눌러 멈추기 · 책장 · 신문 등 누르는 기능은 아직 연결 안 함.
- 가까이 가면 뜨던 안내 표시는 전부 뺌(누르기는 그대로).

## 12/24 06:25 의자 크기 · 회색박스 표시 삭제 · 로비 오브제 3D
- 의자 · 소파 · 테이블 = 게임 실측 × 캐릭터 키 비율(1.40/1.49). `build_world.py` 의 `game_size()`. 루프탑 전용 가구는 게임에 원본이 없어 그대로.
- 회색박스 때의 버튼 · 물건 이름표 · 도움말 · 검사 상자 · 토스트 · 배치 편집을 코드째 지움. 저장된 옛 배치(`box2.placements`)는 더 읽지 않음. 공중전화 「나가기」 버튼은 기능이라 남김.
- 앞이 탁자로 막힌 의자는 옆에서 앉음(`seatStand`).
- 로비 오브제 `box/models/lobby/*.glb`: 원본에 면 방향 값이 없어 `creaseNormals` 로 계산. 간이책장(`magazine_stand.glb`)은 로비 소파 옆 벽(06:27).

## 6단계 — 직원 응대 · 선물 · 함께 사진 · 앉아서 대화 · 리액션 · 안내원 (12/24, 클로드)
box/index.html 에서 고친 줄(2줄): ① tap() 의 `if (SIT) standUp();` → `if (SIT && !(window.boxSeatTalk && boxSeatTalk(h))) standUp();` ② ③-2 직원 줄의 표시 달기 try 블록 끝에 안내원 자닌(ouv1·ouv2) 분기 1개(QA230OUV 자리 · arms/legs 연결).
game_hall.js: 스텁 중 `usherCall · qa194react · qa230buy` 3개 삭제(게임 코드가 대신 들어옴). build_game_parts.cjs 에 추출 규칙 추가(게임 index.html 은 읽기만).
- [6-1] 직원 누르기: 매표소·매점·카페 직원 = 게임 cineStaffTap(카운터 앞으로 걸어가 인사 + 팝오버), 1관 검표원 올드 톰 = 게임 guide(걸어가 「입장하시겠어요?」 + 팝오버 「입장하기」 → 펀칭 → 입장; 티켓 없으면 「티켓이 없네요」). 문으로 바로 입장도 그대로. guide 함수는 게임 상영관 빌드 안에 있어 그 본문만 글자 그대로 뽑아 STAFF[id] 에 연결.
- [6-2] 선물하기: 팝오버가 열린 동안 독바 위 「선물하기」 칩(hudUpd 가 ACTOR_CTX 를 숨기던 것을 연결된 칩만 보이게). 게임 qa295-gift(손에 든 것·가방·카드·패키지 고르기 창, 호감도) 추출. boxTalk 이 GIFT_TARGET 을 지정. 새 간식을 선물하면 HELD·box.snacks 에서 빠지고 aic.heldLocal 에는 섞이지 않음.
- [6-3] 함께 사진찍기: 칩 → 게임 A.actorPhotoCam(두 사람 나란히 카메라) → qa20Photo → 「수집함에 넣기」 → aic.photos 저장, 새로고침 뒤에도 유지. A.actorPhoto(친구 대화 단계에서 부름)도 추출. qa306(동행 촬영)은 지금 팝오버에서 부르지 않는 옛 흐름이라 가져오지 않음.
- [6-4] 앉아서 대화: 앉은 채 3.2m 안의 NPC 를 누르면 일어나지 않고 바로 팝오버(게임 seatNear). 3.2m 밖이면 기존처럼 일어나 걸어감. **못 한 것**: 「같이 앉을래요?」(sit-together-20261222: 마주 보는 빈 자리 두 개가 있는 테이블로 함께 가 앉기)·「앉아서 대화하기」 칩은 게임의 테이블 자리표(cineTables·SPOTS)와 길찾기(goSit·npcSit·qa11Route·blocked)에 기대는데 box 에는 없음 → box 의 의자·테이블 자리(seatsOf)로 이어야 함(새 연결 필요, 승인 시 진행).
- [6-5] 리액션: 독바 「리액션」 = 게임 cine194-react(이모지 14개 → 내 머리 위 말풍선). 다른 접속자 전송(cineChatSend)은 box 에 없어 호출만 비어 있음(게임 코드도 있으면 부르는 형태).
- [6-6] 안내원: 독바 「안내원」과 자닌 누르기(서 있을 때/멈춘 뒤) = 게임 A.usherCall → 영화 잠시멈춤 → 자닌이 손전등·바구니를 들고 내 자리로 와 「간식을 구매하시겠어요?」 + 안내원 메뉴(MENU.ouv 그대로) → 구매하면 가방에 → 독바 「간식」에서 바로 먹기/그만 먹기. 자닌의 걷는 높이는 box 바닥(0) 기준.
- 게임과 다른 점/못 한 것: 게임과 나란히 비교 이미지는 만들지 못함(box 단독 확인). 관람 중(재생 중) 화면을 누르면 게임_hall 의 「멈출까요?」가 먼저 받아 자닌을 직접 누를 수 없음 → 그때는 독바 「안내원」으로. 휴대폰 터치로는 직원 누르기·선물·사진·안내원 흐름을 확인(390x844), 마우스는 1280x720. 기본 캐릭터(닉네임 없음)로는 선물 흐름만 확인.
- 확인: check_layout narrow 2 / wall 0 / wallfloor 0, 주문·준비 칩·60초 자동 가방·클럽 냉장고/스낵바·꽃 사기 재확인, JS 오류 0, /api 0.


## 6단계 합치기 12/24 07:10 (클로드)
- 콘솔 패치 7개를 최신본에 얹음. `game_parts_*.js` 는 패치 대신 `build_game_parts.cjs` 로 다시 뽑음(소문 · 힌트 수첩 기록 제거 규칙 유지).
- 고친 것: ① 카운터가 직원보다 먼저 눌리던 것(직원 몸을 누르면 팝오버, 카운터를 누르면 주문 창) ② 함께 찍은 사진에 하얀 네모(이름표 자리표)가 찍히던 것 ③ 휴대폰 세로에서 상대가 사진에 안 나오던 것(게임 QA49CAM 을 orbitCam 에 연결) ④ 앉은 채 대화의 seated 값이 npc_extra.js 에서 빠지던 것 ⑤ 상영관 리액션 말풍선이 영화 화면에 가려 잘리던 것.
- 다음 단계 기준 브랜치: `box-space-20261222` 최신. 화면 안내 표시(.hint) · 토스트(회색박스 것) · 배치 편집은 없어졌으니 다시 만들지 말 것.

## 12/24 08:20 크기 기준 = 카페 의자 · 직원 유니폼 (클로드)
- 서인님 07:23: 모든 크기의 기준은 카페 의자. 의자가 실제 84cm · 장면 1.09m 이므로 **새 물건은 실제 치수 × 1.3** 으로 넣는다(`build_world.py` 의 `REAL`, `FCH`). 캐릭터 키를 기준으로 하지 않는다.
- 그대로 둔 것: 문 · 계단 · 벽, 매표소, 전화 박스, 와인 바, 트리, 원형 소파, 상영관 · 아지트 · 영사실. 카페 · 매점 부스는 07:20 지시대로 1.1배.
- 자리 다시 잡기는 `box/relayout.py`(겹침 · 벽 · 통로). 아지트 등에 같은 종류가 있으면 `_raw` 종류로 예전 크기를 유지.
- 매점 · 카페 직원은 0.29m 단상 위. 직원 전원 버건디 유니폼(`uniform()`). 까맣게 보이던 것은 staff.json 의 색 값이 1을 넘어 잘못 저장돼 있던 것.

## 12/24 08:50 로비 의자 · 원탁 · 소파 3D 교체 (클로드)
- 서인님 08:15: `box/models/lobby/` 의 `chair_cane`(카페 의자) · `table_marble`(카페 원탁, 응접 탁자) · `sofa_chairman`(3인 소파) · `armchair_red`(3인 소파 양옆, 새 종류 `sofa_arm_red`) · `armchair_green`(응접 암체어 8개). 높이는 그대로, 가로 · 깊이만 모델 비율.
- 그림자(접촉 · 창문 빛)는 9ef9c50 코드가 이미 들어 있어 새 가구에도 자동 적용됨. 따로 바꾼 값 없음.

## 12/24 09:20 벽등 1.5배 · 조명 켜기 · 배치 옮기기 (클로드)
- 벽등 ×1.5(`REAL`), 카페 · 매표소 · 액자 · 화분과 닿던 것은 옆으로 옮김. 벽등과 소파 옆 스탠드는 `lampGlow` 로 켜져 보임(09:02 「너무 강해」로 세기를 절반 아래로 줄임).
- 배치 옮기기: 주소에 `?edit=1` 일 때만. 옮긴 자리는 그 브라우저에만 저장(`box.edit`). 서인님이 「목록 복사」로 준 줄(`id x= z= rot= y=`)을 `build_world.py` 끝(relayout 다음)에 반영해야 공식 배치가 됨. 임시 도구라 끝나면 지워도 됨.

## 12/24 09:20 살롱 바닥 · 벽 (클로드)
- 서인님 09:11: 바닥 = 보내 주신 올리브 카펫(`models/tex/salon_carpet_olive.webp`, 한 장 3.6m), 벽 = 살롱 입구(로비)와 같은 나무벽(`walnutSource`, 한 장 2.4m). 천장 · 가구는 그대로.

## 12/24 09:30 영사실 문 · 아지트 안내판 (클로드)
- 영사실 문이 하얀 상자로 보이던 것: `raw_rooms.js` 의 재질 합치기에서 게임의 투명 판정 상자(`material.visible=false`)가 보이는 재질과 섞인 탓 → 합치기에서 제외.
- 아지트 · 영사실 문은 다가가면 투명 문짝이 비켜나 눌러도 반응이 없던 것 → 문 구멍 자리를 누르면 문으로 처리(`tap`).
- 09:19 「아지트의 사이니지 다 삭제」: 복도로 나가기 · CABINE SALLE 1 · SELF BUFFET 무료 · FRIGO 무료 삭제. 다시 살리지 말 것.

## 12/24 09:55 서인님이 옮긴 배치 저장 · 샹들리에 (클로드)
- 서인님이 `?edit=1` 에서 옮긴 34개 = `world/edit_applied.json`. `build_world.py` 가 맨 끝에 그대로 덮어씀. **자동 재배치로 바꾸지 말 것.** 응접 암체어 세트 2개만 요청대로 좌우 · 앞뒤 대칭으로 정렬.
- 편집: 카페 · 매점(직원 · 단상 포함) · 전화박스도 이동. 탁자 세트(`group`)는 같이 움직임(「세트로 옮기기」 버튼으로 끔). 저장 이름은 `box.edit2`.
- 샹들리에 = 원래 게임 크기 · 줄 길이 × .875(가운데 몸체 1.31m · 전체 2.77m, 양옆 .92m · 2.08m). 의자 기준 ×1.3 을 적용하지 않음.

## 12/24 10:15 소파 뒤 포스터 · 두 번째 배치 저장 (클로드)
- 서인님 10:06: 소파 뒤 액자 왼쪽부터 `models/posters/about` · `cleo` · `cahiers`(index.html 의 `POSTER`, 종류 `poster_frame`). 액자는 셋 다 같은 모양(호두나무 테 + 흰 여백지)을 코드로 만듦.
- 편집 화면에서 다시 옮긴 42개를 `edit_applied.json` 에 덮어씀. 암체어 세트도 옮긴 자리 그대로.
