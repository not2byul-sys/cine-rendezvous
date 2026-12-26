/* 12/23 10:34 서인님 「HUD 나머지도 모두 적용해줘」: 게임의 버튼 줄 · 창을 파일 그대로(ui545/app.js · inv.js · panels.js · more.js · editor.js) 돌리기 위해,
   그 파일들이 게임 본체에서 받던 값만 회색 공간 것으로 이어 준다. 모양과 동작은 게임 파일이 정한다.
   불러오는 순서: game_bridge.js → game_parts_1~4.js(게임에서 그대로 뽑은 함수) · ui545 파일 → game_start.js */
(() => {
  const W = window, D = document, J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const none = () => {};

  /* 게임 화면에 있던 숨은 요소: 채널 표시, 버튼 목록(app.js 가 이 목록을 그대로 비춘다), 알림, 음악 버튼 */
  const DOCK = [['bag', '가방'], ['diary', '수첩'], ['tt', '상영작'], ['avatar', '캐릭터'], ['camshot', '카메라']];
  D.body.insertAdjacentHTML('beforeend', '<div id="chip"><b id="chtx">로비</b><span id="cnt">01</span></div><div class="bar"><div id="act">' + DOCK.map(([a, t]) => `<button class="fx" type="button" data-a="${a}"><span>${t}</span></button>`).join('') + '</div></div><button id="lobbyMusic" type="button" style="display:none"></button><div id="toast" role="status" aria-live="polite" aria-atomic="true" hidden></div><div id="pn" hidden></div>');

  /* 회색 공간의 3D. index.html 이 준비되면 boxReady 로 넘겨 준다 */
  const fakeS = { add: none, remove: none, traverse: none, children: [], real: null, _obr: null };
  /* 그리기 직전 훅(말풍선 자리 맞춤)은 진짜 장면이 생기면 거기에 붙인다 */
  Object.defineProperty(fakeS, 'onBeforeRender', { get: () => fakeS._obr, set: f => { fakeS._obr = f; if (fakeS.real) fakeS.real.onBeforeRender = f; } });
  Object.assign(W, { S: fakeS, C: null, me: null, INTER: [], AVATAR_HITS: [], LAYI: [], SPOTS: [], ACTOR_SESSION: null, EAT: null, space: 0, curSp: null, curSc: null, CINE_DONE: false, ORD: null, opanel: none, QA115_OFF: false });
  let real = null; const LIN = { outputEncoding: 3000 };
  Object.defineProperty(W, 'R', { configurable: true, get: () => W.THREE.__gameColor || !real ? LIN : real, set: v => { real = v; } });
  W.boxReady = b => {
    /* 그리기 직전마다: 걷기 자세(box) 뒤에 게임의 먹기 · 손에 쥐기 자세를 얹는다(둘 다 팔을 움직이므로 순서가 중요) */
    if (!b.R.__boxFrame) { b.R.__boxFrame = true; const orig = b.R.render.bind(b.R); let last = performance.now();
      b.R.render = function (...a) { const n = performance.now(), dt = Math.min(.1, (n - last) / 1000); last = n;
        try { if (W.me && typeof eatTick === 'function' && W.me.userData.arms) { if (!W.__carryInit && W.me.children.length) { W.__carryInit = true; refreshMe(); } const A0 = W.me.userData.arms[0], sx = A0.rotation.x; eatTick(dt, n / 1000); const bag = HELD.splice(1); try { carryPose(n / 1000); } finally { HELD.push(...bag); } /* 손에는 늘 1개 — 가방에 3개 이상이면 게임의 손 자세가 풀려 컵이 따로 뜨던 것 */ A0.rotation.x = sx; /* 12/25 01:39 서인님: 간식을 든 오른팔만 고정, 왼팔은 걸을 때처럼 흔들림(가방에 간식이 더 있으면 왼팔도 들리던 것) */ } } catch (e) { console.error(e); }
        return orig(...a); }; }
    fakeS.real = b.S; if (fakeS._obr) b.S.onBeforeRender = fakeS._obr; W.S = b.S; W.C = b.C; W.R = b.R; W.boxB = b;
    const cam = (k, scale) => ({ configurable: true, get: () => b.cam3()[k] / scale, set: v => b.setCam(b.cam3().yaw, k === 'pitch' ? v : b.cam3().pitch, k === 'dist' ? v * scale : b.cam3().dist) });
    Object.defineProperty(W, 'camDistT', cam('dist', b.KS)); Object.defineProperty(W, 'camPitchT', cam('pitch', 1));
  };

  if (W.__box) W.boxReady(W.__box);

  W.curZone = () => 'L0'; for (const k of ['closePanel', 'setCarry', 'panel']) W[k] = none;
  /* 게임 hudUpd 의 액션 바(#ctxbar) 부분 = qa20Ctx 그대로. 팝오버 칩(선물하기 · 함께 사진찍기)은 6단계 전까지 숨김 */
  W.selSeat = null; W.paintSeats = none; /* 상영관 좌석 칠하기 = 4단계 */
  W.boxBooth = () => cineStaffTap('booth', { x: -5.9, z: 0, zone: 'L0' }); /* 게임 매표소 누르기와 같은 호출(1457줄). 매표소 직원 아바타가 box에 없어 게임의 「직원 없으면 매표소 창」 분기로 감 */
  W.enterHall = () => { try { toast('상영관 입장은 아직 회색 공간에 연결되지 않았어요'); } catch (e) {} }; /* 4단계에서 게임 enterHall 로 교체 */
  W.hudUpd = () => { if (typeof qa20Ctx !== 'function' || !W.me) return; const c = W.ACTOR_CTX; W.ACTOR_CTX = (c || []).filter(x => W.A[x[0]]); /* 팝오버 위 칩(선물하기 · 함께 사진찍기)은 연결된 것만 */ try { qa20Ctx('L0', false, null, false); } catch (e) { console.error(e); } finally { W.ACTOR_CTX = c; } };
  W.nameTag = () => new THREE.Group(); W.npcLook = () => ({});

  /* NPC 대화: 회색 공간의 실제 NPC(__box.NPCS)를 게임 대화 코드(game_parts · 게임에서 그대로 뽑음)가 다루게 이어 준다 */
  const npcExtra = { '꽃 파는 소녀': { trayVendor: true }, '알프레도 할아버지': { buff: true } };
  const linkNpc = rec => { const o = rec.obj, u = o.userData; if (u.boxNpc) return; const h = (rec.top - o.position.y) / (o.scale.y || 1);
    Object.assign(u, { boxNpc: true, npc: true, displayName: rec.name, seat: rec.sit ? { kind: 'box' } : null, path: [], headTop: h, lookSrc: typeof LOOK !== 'undefined' ? LOOK[rec.name] : undefined }, npcExtra[rec.name]); o.visible = true; W.NPCS.push(o); };
  setInterval(() => { if (W.boxB) W.boxB.NPCS.forEach(linkNpc); }, 300);
  /* 걷는 중인지: 위치가 바뀌는 동안 · 길찾기 시작 직후 */
  let lastP = null, lastMove = 0, grace = 0; W.boxMoving = () => performance.now() < grace || performance.now() - lastMove < 700;
  (function watch() { requestAnimationFrame(watch); const b = W.boxB; if (!b) return; const p = b.pos; if (lastP && (Math.abs(p.x - lastP[0]) + Math.abs(p.z - lastP[1])) > .002) lastMove = performance.now(); lastP = [p.x, p.z]; })();
  W.walkTo = (c, x, z, zone) => { /* L1 = 2층(2관 검표원 맥스) */ const b = W.boxB; if (!b) return; grace = performance.now() + 500; b.setGoal(new THREE.Vector3(x, zone === 'L1' ? 4.5 : b.pos.y, z), true); };
  /* 게임의 selectAvatar 는 게임의 길찾기 · 충돌 · 카메라와 얽혀 있어서, 같은 순서(다가가기 → 마주 보기 → 팝오버)만 여기서 잇는다 */
  W.boxTalk = (rec, seated) => { const g = rec.obj, b = W.boxB; if (!W.me || !b) return;
    if (/^ouv\d$/.test(rec.staff || '')) { const O = window.QA230OUV && QA230OUV[+rec.staff[3]]; if (O && !O.busy && W.boxUsherMenu) A.usherCall(); return } /* 12/24 19:40: 안내원 메뉴는 지금은 숨김 */ /* 안내원 자닌 누르기 = 게임 안내원 누르기(hitbox act): 부르기 */
    if (rec.staff === 'shop' || rec.staff === 'cafe' || rec.staff === 'booth') { cineStaffTap(rec.staff, { x: 0, z: 0 }); return } /* 직원 누르기 = 게임 selectAvatar: 카운터 앞으로 가 인사 + 팝오버(cineStaffTap 이 도착 자리를 직원 위치에서 계산) */
    if (!g.userData.boxNpc && !g.userData.ticketHall) return;
    /* 앉은 채 대화(게임 selectAvatar 의 seatNear): 일어나지 않고 바로 메뉴 */ if (ACTOR_SESSION && ACTOR_SESSION.target === g) return;
    dismissActor(); GIFT_TARGET = g; /* 게임 selectAvatar 가 선물 받을 사람으로 기억해 두는 값 */ const u = g.userData, session = { target: g, phase: 'approach', saved: {} }; ACTOR_SESSION = session;
    session.finish = () => { if (ACTOR_SESSION !== session) return; if (u.ticketHall) { ACTOR_SESSION = null; __guide198[u.ticketHall](); return } /* 검표원 = 게임 guide(티켓 있으면 입장 팝오버) */ const dx = g.position.x - b.pos.x, dz = g.position.z - b.pos.z; if (!seated) b.P.rotation.y = Math.atan2(dx, dz); if (!u.seat) g.rotation.y = Math.atan2(-dx, -dz); session.phase = 'menu'; showActorMenu(g, true); };
    const dx = b.pos.x - g.position.x, dz = b.pos.z - g.position.z, dd = Math.hypot(dx, dz) || 1;
    if (seated) { session.finish(); return }
    /* 12/26 07:27 서인님 「너무 가까이 붙음」: 마주 서는 거리를 정해 두고, 멀면 다가가고 가까우면 물러섬. 막힌 쪽이면 옆으로 조금씩 돌려 빈자리를 찾음 */
    const gap = W.boxTalkGap(g); if (dd > gap + .35 || dd < gap - .12) { const a0 = Math.atan2(dx, dz); for (const da of [0, .4, -.4, .8, -.8, 1.2, -1.2, 1.7, -1.7]) { const x = g.position.x + Math.sin(a0 + da) * gap, z = g.position.z + Math.cos(a0 + da) * gap; if (b.freeAt(x, b.pos.y, z)) { W.walkTo(W.me, x, z, b.pos.y > 3 ? 'L1' : 'L0'); break; } } const p0 = b.pos.clone(); setTimeout(() => { if (ACTOR_SESSION === session && session.phase === 'approach' && b.pos.distanceTo(p0) < .2) session.finish(); }, 1800); /* 12/27 03:53 서인님: 다가갈 길이 막혀 못 움직이면 그 자리에서 마주 보고 팝오버 */ } };
  /* 대화 중 이동: 인사를 나눈 뒤면 상대가 짧게 인사하고 끝남. 앉은 채 대화는 일어날 때 끝남 */
  W.boxTalkLeave = () => { const s = W.ACTOR_SESSION; if (!s || !s.target) return; const g = s.target, u = g.userData, met = s.phase === 'menu' && !u.ticketHall && !u.counterStaff && u.dlg && u.dlg.ses === s && u.dlg.step > 1; A.actorBye(); if (met) setTimeout(() => { try { if (!W.ACTOR_SESSION && g.visible) sayB(g, '다음에 봐요.', 2); } catch (e) {} }, 120); };
  /* 마주 서는 거리: 보통 1.25m, 컵 · 신문 · 담배처럼 팔을 앞으로 뻗은 인물은 1.5m */
  W.boxTalkGap = g => { const up = ['arm0', 'arm1'].some(n => { const a = g.getObjectByName(n); return a && a.rotation.x < -.6; }); return up ? 1.5 : 1.25; };
  W.boxSeatTalk = h => { const b = W.boxB; if (!b || !b.sitState() || !W.me) return false; let rec = null; for (let x = h.object; x && !rec; x = x.parent) rec = b.NPCS.find(n => n.obj === x); if (!rec || !rec.obj.userData.boxNpc) return false;
    if (Math.hypot(rec.obj.position.x - b.pos.x, rec.obj.position.z - b.pos.z) >= 3.2) return false; W.boxTalk(rec, true); return true; };
  (function loop() { requestAnimationFrame(loop); try { if (W.ACTOR_SESSION) { actorMenuTick(); cinePlaceNpcPopover(); } if ((W.__hf = (W.__hf || 0) + 1) % 10 === 0) W.hudUpd(); if (W.cineOrderTick) W.cineOrderTick(); /* 게임 메인 루프가 매 프레임 부르는 주문 대기열 시계 */ } catch (e) { console.error(e); } })();
  /* 게임 로비에 있는 인물 수(카드 자리 개수 계산용) · 이름으로 찾으면 그 인물을 만들어 준다(친구 얼굴 사진용) */
  W.NPCS = []; const NAMES = () => ['조 길리스', '세실리아', '마리아 폰 트랩', '파트리샤', '필리스 디트릭슨', '알프레도 할아버지', '에밀 감독', '클로에', '마들렌 할머니', '로맹', '꽃 파는 소녀'];
  W.NPCS.filter = f => NAMES().map(n => ({ visible: true, userData: { displayName: n } })).filter(f);
  W.NPCS.find = f => { const n = Object.keys(W.boxLOOK ? W.boxLOOK() : {}).find(n => f({ userData: { displayName: n } })); return n ? W.boxMakeNpc(n) : undefined; };

  /* 손에 든 것 · 티켓(읽기: 게임 API.tickets 와 같은 규칙, 문 닫은 2관 제외) */
  W.HELD = []; W.holdAdd = L => L.forEach(k => W.HELD.push({ k }));
  const tickets = () => { const n = Date.now() / 1000, d = new Date().setHours(0, 0, 0, 0) / 1000; return J('aic.tickets', []).filter(x => (x.end > n || x.punched || x.punchX != null || x.punch) && (x.start || 0) >= d && x.end <= d + 86460); };
  W.API = { tickets }; W.TK = []; W.refTK = () => { W.TK = tickets(); }; /* 2관도 열려 있음(12/24 13:08) */

  /* 아직 회색 공간에 없는 기능은 눌렀을 때 그렇다고 알려 준다 */
  const later = t => () => { try { toast(t + ' 회색 공간에 아직 연결되지 않았어요'); } catch (e) {} };
  W.$ = id => D.getElementById(id);
  W.qa270 = { openBag: none, openBook: none, close: none, thumb: k => (/^rose/.test(k) ? 'models/game/' + k + '.png' : '') }; /* inv.js 가 실제 창으로 바꿔 끼운다 */
  W.PANELS = { bag: none, tt: none, booth: later('티켓 구매는') };
  W.A = { bag: () => W.qa270.openBag(), book: () => W.qa270.openBook(), diary: () => (W.qa270.openDiary || W.qa270.openBook)(), avatar: () => qa40Open(), recruit: later('상영작 모집은'), bgm: () => { BGM.on = !BGM.on; store.set('aic.bgm', BGM.on ? 1 : 0); BGM.start(); BGM.vol(); toast(BGM.on ? '배경음악을 켰어요' : '배경음악을 껐어요'); },
    chsel: d => { D.getElementById('cnt').textContent = String(+d.i + 1).padStart(2, '0'); } };
  D.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#act [data-a], #actorMenu [data-a], #ctxbar [data-a]'); if (b && W.A[b.dataset.a]) W.A[b.dataset.a](b.dataset); });
})();
