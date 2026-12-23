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
