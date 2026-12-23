/* 12/23 10:34 서인님 「HUD 나머지도 모두 적용해줘」: 게임의 버튼 줄 · 창을 파일 그대로(ui545/app.js · inv.js · panels.js · more.js · editor.js) 돌리기 위해,
   그 파일들이 게임 본체에서 받던 값만 회색 공간 것으로 이어 준다. 모양과 동작은 게임 파일이 정한다.
   불러오는 순서: game_bridge.js → game_parts_1~4.js(게임에서 그대로 뽑은 함수) · ui545 파일 → game_start.js */
(() => {
  const W = window, D = document, J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const none = () => {};

  /* 게임 화면에 있던 숨은 요소: 채널 표시, 버튼 목록(app.js 가 이 목록을 그대로 비춘다), 알림, 음악 버튼 */
  const DOCK = [['bag', '가방'], ['book', '수집함'], ['diary', '수첩'], ['tt', '상영작'], ['avatar', '캐릭터'], ['camshot', '카메라']];
  D.body.insertAdjacentHTML('beforeend', '<div id="chip"><b id="chtx">로비</b><span id="cnt">01</span></div><div class="bar"><div id="act">' + DOCK.map(([a, t]) => `<button class="fx" type="button" data-a="${a}"><span>${t}</span></button>`).join('') + '</div></div><button id="lobbyMusic" type="button" style="display:none"></button><div id="toast" role="status" aria-live="polite" aria-atomic="true" hidden></div><div id="pn" hidden></div>');

  /* 회색 공간의 3D. index.html 이 준비되면 boxReady 로 넘겨 준다 */
  Object.assign(W, { S: { add: none, remove: none, traverse: none, children: [] }, C: null, me: null, INTER: [], AVATAR_HITS: [], LAYI: [], SPOTS: [], ACTOR_SESSION: null, EAT: null, space: 0, curSp: null, curSc: null, CINE_DONE: false, ORD: null, opanel: none, QA115_OFF: false });
  let real = null; const LIN = { outputEncoding: 3000 };
  Object.defineProperty(W, 'R', { configurable: true, get: () => W.THREE.__gameColor || !real ? LIN : real, set: v => { real = v; } });
  W.boxReady = b => {
    W.S = b.S; W.C = b.C; W.R = b.R; W.boxB = b;
    const cam = (k, scale) => ({ configurable: true, get: () => b.cam3()[k] / scale, set: v => b.setCam(b.cam3().yaw, k === 'pitch' ? v : b.cam3().pitch, k === 'dist' ? v * scale : b.cam3().dist) });
    Object.defineProperty(W, 'camDistT', cam('dist', b.KS)); Object.defineProperty(W, 'camPitchT', cam('pitch', 1));
  };

  if (W.__box) W.boxReady(W.__box);

  W.curZone = () => 'L0'; for (const k of ['closePanel', 'dismissActor', 'hudUpd', 'walkTo', 'say', 'sayB', 'setCarry', 'npcCard', 'panel']) W[k] = none;
  W.nameTag = () => new THREE.Group(); W.npcLook = () => ({});
  /* 게임 로비에 있는 인물 수(카드 자리 개수 계산용) · 이름으로 찾으면 그 인물을 만들어 준다(친구 얼굴 사진용) */
  W.NPCS = []; const NAMES = () => ['조 길리스', '세실리아', '마리아 폰 트랩', '파트리샤', '필리스 디트릭슨', '알프레도 할아버지', '에밀 감독', '클로에', '마들렌 할머니', '로맹', '꽃 파는 소녀'];
  W.NPCS.filter = f => NAMES().map(n => ({ visible: true, userData: { displayName: n } })).filter(f);
  W.NPCS.find = f => { const n = Object.keys(W.boxLOOK ? W.boxLOOK() : {}).find(n => f({ userData: { displayName: n } })); return n ? W.boxMakeNpc(n) : undefined; };

  /* 손에 든 것 · 티켓(읽기: 게임 API.tickets 와 같은 규칙, 문 닫은 2관 제외) */
  W.HELD = []; W.refreshMe = none; W.holdAdd = L => L.forEach(k => W.HELD.push({ k }));
  const tickets = () => { const n = Date.now() / 1000, d = new Date().setHours(0, 0, 0, 0) / 1000; return J('aic.tickets', []).filter(x => (x.end > n || x.punched || x.punchX != null || x.punch) && (x.start || 0) >= d && x.end <= d + 86460); };
  W.API = { tickets }; W.TK = []; W.refTK = () => { W.TK = tickets().filter(t => t.hall !== 2); };

  /* 아직 회색 공간에 없는 기능은 눌렀을 때 그렇다고 알려 준다 */
  const later = t => () => { try { toast(t + ' 회색 공간에 아직 연결되지 않았어요'); } catch (e) {} };
  W.startEat = later('먹기는');
  W.$ = id => D.getElementById(id);
  W.qa270 = { openBag: none, openBook: none, close: none, thumb: k => (/^rose/.test(k) ? 'models/game/' + k + '.png' : '') }; /* inv.js 가 실제 창으로 바꿔 끼운다 */
  W.PANELS = { bag: none, tt: none, booth: later('티켓 구매는') };
  W.A = { bag: () => W.qa270.openBag(), book: () => W.qa270.openBook(), diary: () => (W.qa270.openDiary || W.qa270.openBook)(), avatar: () => qa40Open(), recruit: later('상영작 모집은'), bgm: () => { BGM.on = !BGM.on; store.set('aic.bgm', BGM.on ? 1 : 0); BGM.start(); BGM.vol(); toast(BGM.on ? '배경음악을 켰어요' : '배경음악을 껐어요'); },
    chsel: d => { D.getElementById('cnt').textContent = String(+d.i + 1).padStart(2, '0'); } };
  D.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#act [data-a]'); if (b && W.A[b.dataset.a]) W.A[b.dataset.a](b.dataset); });
})();
