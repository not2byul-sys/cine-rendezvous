/* 7단계 퀴즈 · 미션 연결용 box 쪽 자리(게임 코드는 game_parts_*.js 에 build_game_parts.cjs 가 그대로 뽑아 둠).
   여기에는 게임 세계(로비 책장 · 비밀문)에 기대던 부분을 box 의 자리로 이어 주는 값만 둔다. */
(() => {
  const W = window;
  /* 알프레도: 게임이 쓰는 BUFF = box 로비에 서 있는 알프레도 할아버지 */
  setInterval(() => { if (W.BUFF || !W.boxB) return; const n = W.boxB.NPCS.find(n => n.name === '알프레도 할아버지'); if (n && n.obj.userData.boxNpc) W.BUFF = n.obj; }, 300);
  /* 아지트의 마리 · 바스티앙: 이미 서 있는 인물에 게임의 표시를 달아 줌(대화하기 대사 = CineMarie.line · CineSnob.line, 팝오버 「도와주기」) */
  setInterval(() => { if (!W.boxB) return; for (const [nm, key, prop] of [['마리', 'CineMarieNpc', 'marieQuest'], ['바스티앙', 'CineSnobNpc', 'snobNpc']]) { if (W[key]) continue; const n = W.boxB.NPCS.find(n => n.name === nm); if (n && n.obj.userData.boxNpc) { n.obj.userData[prop] = 1; W[key] = n.obj; } } }, 300);
  /* 게임의 책장 비밀문 연출(trapShow · qa52Direct)은 게임 장면 물체라 box 에서는 쓰지 않음 → 「아지트 가기」 · 초대장 수락은 box 의 아지트 문(door_lobby_club) 앞까지 걸어감 */
  W.trapShow = () => {}; W.qa52Direct = () => false;
  W.TRAP.x = -8.9; W.TRAP.z = 4.025; /* box 로비 서쪽 벽 아지트 문(rooms.json door_lobby_club at -10.24, c 4.03) 앞 */
  /* 게임의 window.MYNAME(내 닉네임: 초대장 카드에 찍힘) = 내 캐릭터 이름 */
  if (!('MYNAME' in W)) Object.defineProperty(W, 'MYNAME', { get: () => (W.me && W.me.userData.displayName) || '', set: () => {}, configurable: true });
  /* 초대장이 없으면 아지트 문이 안 열리는 게임 규칙. 기본값은 꺼짐(누구나 들어감). 켜기: 주소 끝에 ?clublock=1 또는 콘솔에서 BOX_CLUB_LOCK = true */
  W.BOX_CLUB_LOCK = /[?&]clublock=1/.test(location.search);
  W.boxClubLocked = () => { if (!W.BOX_CLUB_LOCK || hasInv()) return false; try { toast('초대장이 있어야 들어갈 수 있어요. 알프레도 할아버지와 대화해 보세요'); } catch (e) {} return true; }; /* 게임 openClubDoor 의 안내 */
})();
