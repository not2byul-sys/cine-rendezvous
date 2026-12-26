/* 12/26 06:23 서인님 「POV 시점 플레이만 모아 검수하는 관리자 툴」: 관리자 페이지(브랜치 pov-check)가 이 화면을 옆에 띄우고 말을 걸 때만 동작.
   주소 ?admin=1&pov=<pov_list.json 의 id> = 그 플레이를 바로 시작. 이때 기록은 이 창 안에서만 쓰고 버림(내 게임 기록 · 저장 서버를 건드리지 않음).
   주소 ?admin=1&edit=1 · ?admin=1&hall=1~5 = 배치 편집(이 브라우저에 저장된 편집값을 그대로 씀). 저장 서버 호출만 막음.
   새 플레이를 만들면 pov_list.json 에 한 줄 더하면 관리자 목록에 저절로 나타남 */
(() => {
  const W = window, Q = new URLSearchParams(location.search); if (Q.get('admin') !== '1') return;
  const POV = Q.get('pov'), WALL = Q.get('wall') /* 벽 그림 보기(media_slots.json 의 자리 id) */, SPACE = Q.get('space') /* 공간 둘러보기 = 방 id */, NPC = Q.get('npc') /* 인물과 대화 = 이름 */, ITEM = Q.get('item') /* 상영작 · 간식 · 퀴즈 · 모달 */, CHAR_ = Q.get('char') /* 캐릭터 꾸미기 창의 종류 */, OK = /^https:\/\/([a-z0-9-]+\.)?cine-rendezvous\.pages\.dev$|^http:\/\/localhost(:\d+)?$/, wait = ms => new Promise(r => setTimeout(r, ms));
  /* 저장 서버로 나가는 것은 모두 막음 */
  const f0 = W.fetch; W.fetch = function (u) { return /\/api\/(?!media)/.test(String(u && u.url || u)) ? Promise.resolve(new Response('{"ok":false}', { status: 503, headers: { 'content-type': 'application/json' } })) : f0.apply(this, arguments); };
  try { navigator.sendBeacon = () => true; } catch (e) {}
  if (POV || WALL || SPACE || NPC || CHAR_) {
    const box = () => { const M = new Map(), api = { getItem: k => M.has(String(k)) ? M.get(String(k)) : null, setItem: (k, v) => { M.set(String(k), String(v)); }, removeItem: k => { M.delete(String(k)); }, clear: () => M.clear(), key: i => [...M.keys()][i] ?? null };
      return new Proxy(api, { get: (o, k) => k === 'length' ? M.size : k in o ? o[k] : M.has(k) ? M.get(k) : undefined, set: (o, k, v) => { M.set(String(k), String(v)); return true; }, deleteProperty: (o, k) => { M.delete(String(k)); return true; }, has: (o, k) => k in o || M.has(k), ownKeys: () => [...M.keys()], getOwnPropertyDescriptor: (o, k) => M.has(k) ? { value: M.get(k), enumerable: true, configurable: true, writable: true } : undefined }); };
    ['localStorage', 'sessionStorage'].forEach(n => Object.defineProperty(W, n, { value: box(), configurable: true }));
    const o0 = IDBFactory.prototype.open; IDBFactory.prototype.open = function (n, v) { return v === undefined ? o0.call(this, 'povcheck.' + n) : o0.call(this, 'povcheck.' + n, v); };
    /* 회원 · 자리 카드 때문에 막히지 않게 */
    localStorage.setItem('aic.nick', '검수'); localStorage.setItem('aic.rank', '1'); localStorage.setItem('aic.coin', '3'); localStorage.setItem('aic.discover', JSON.stringify(['D03', 'D10', 'D11', 'D14'].filter(k=>!(k==='D14' && POV==='sugar' && Q.get('ux')==='play')).map(id => ({ id, src: 'data:,', t: 1, pic: 1 })))); localStorage.setItem('aic.tarot.box', JSON.stringify({ zone: 'L0', x: 1.17, z: 15.43, place: '로비', arc: 'XVII 별', r: 3.7 }));
  }
  const hour = Q.get('hour'); if (hour != null) W.NYOVR = { hour: +hour };
  const tell = m => { if (W.parent !== W) W.parent.postMessage({ cine: 1, ...m }, '*'); }, X = () => W.__box;
  const until = async (f, ms, why) => { const t = performance.now(); for (;;) { let v; try { v = f(); } catch (e) {} if (v) return v; if (performance.now() - t > ms) throw Error(why); await wait(150); } };
  const roomId = () => { const p = X().pos, r = X().roomAt(p.x, p.y + .1, p.z); return r && r.id; };
  const room = async id => { await until(() => !X().isFading(), 9000, '화면 전환이 끝나지 않았어요'); if (roomId() !== id) { id === 'club' ? X().portalGo('portal_club_in') : boxMap.go(id); await until(() => roomId() === id && !X().isFading(), 25000, '자리로 이동하지 못했어요'); } await wait(300); };
  const quit = async () => { if (W.boxCharEd && document.getElementById('ui545-editor')) try { boxCharEd.close(); } catch (e) {} document.querySelectorAll('dialog[open]').forEach(d => { try { d.close(); } catch (e) {} }); ['bxPrint'].forEach(i => { const e = document.getElementById(i); e && e.remove(); }); if (W.boxPov && boxPov.on) { boxPov.close(); await until(() => !boxPov.on, 4000, '닫지 못했어요'); } if (X().sitState()) { try { EAT = null; HELD.length = 0; refreshMe(); } catch (e) {} try { A.boxTableUp(); } catch (e) {} if (X().sitState()) X().standUp(); await until(() => !X().sitState(), 6000, '일어나지 못했어요'); } };
  const seat = async () => { await room('lobby'); const i = X().ITEMS.find(i => i.p.id === 'chair_thonet_510') || X().ITEMS.find(i => i.p.kind === 'chair_thonet' && i.p.room === 'lobby'), a = X().seatsOf(i)[0]; X().pos.set(a.x, 0, a.z + .8); X().goSit(a); await until(() => { const s = X().sitState(); return s && s.k >= 1; }, 40000, '자리에 앉지 못했어요'); return i; };
  const ticket = () => { const sc = hallSC(hallCfg(1)); SC[sc.id] = sc; const r = API.buyTicket(sc); refTK(); return r.ok || TK.find(t => t.hall === 1); };
  const DO = {
    async look(i) { await room(i.room); const it = await until(() => { const t = X().ITEMS.find(q => q.p.id === i.item) || X().ITEMS.find(q => q.p.room === i.room && q.p.kind.startsWith(i.item.replace(/_\d+$/, ''))); return t && (t.swap || t.ext || t.c.wall || performance.now() > 25000) && t; }, 40000, '물건을 찾지 못했어요');
      const b = new THREE.Box3().setFromObject(it.swap || it.m), c = b.getCenter(new THREE.Vector3()), r = X().roomAt(c.x, X().pos.y + .1, c.z) || {}, R = r.rect || [-10, 10, 2, 22], mx = (R[0] + R[1]) / 2, mz = (R[2] + R[3]) / 2, s = b.getSize(new THREE.Vector3()); /* 방 가운데 쪽에 세움 */
      X().pos.set(s.x < s.z ? c.x + Math.sign(mx - c.x) * 1.1 : c.x, X().pos.y, s.x < s.z ? c.z : c.z + Math.sign(mz - c.z) * 1.1); await wait(200); boxPov.open(i.type, it, i.type === 'window' ? null : c.clone().setY(i.type === 'dome' ? 1.3 : c.y)); if (!boxPov.on) throw Error('시작하지 못했어요'); },
    async eat(i) { await seat(); EAT = null; HELD.length = 0; HELD.push({ k: i.k }); QA115_OFF = false; QA88_N = 1; refreshMe(); await until(() => { const s = boxTable.state(); return s && s.k === i.k; }, 9000, '간식이 놓이지 않았어요'); },
    async sugar() { const c = await seat(), t = X().ITEMS.find(t => t.p.kind === 'table_cafe' && t.p.room === c.p.room && Math.hypot(t.p.x - c.p.x, t.p.z - c.p.z) < 1.15); await wait(500); if (!boxTable.sugarTap(t)) throw Error('설탕통이 없는 자리예요'); },
    async print() { await room('lobby'); const t = ticket(); if (!t) throw Error('티켓을 만들지 못했어요'); boxPrintPlay([t]); },
    async punch() { dirty = 1; await room('lobby'); const t = ticket(); if (!t) throw Error('티켓을 만들지 못했어요'); qa24Enter(TK.find(q => !q.punched) || t, { staff: 1 }); },
    async phone(i) { await room(i.room); const it = X().ITEMS.find(q => q.p.kind === 'phone_booth'); X().pos.set(it.p.x + 1.5, 0, it.p.z); await wait(400); const m = W.phoneBooth; m.zoom(); await until(() => m.busy, 4000, '전화기 앞에 서지 못했어요'); },
    /* 발견 카드(12/26 09:45 서인님): 카드를 얻는 순간을 그대로 이어서 보여 줌. 얻는 조건은 게임 코드를 그대로 씀 */
    async card(i) { const id = i.card, L = () => JSON.parse(localStorage.getItem('aic.discover') || '[]'), had = () => L().some(x => x.id === id), look = t => DO.look(LIST.find(q => q.id === t)), off = async () => { boxPov.close(); }; localStorage.setItem('aic.discover', JSON.stringify(L().filter(x => x.id !== id)));
      const sky = async (h, ok) => { if (ok(X().foyerDay.value)) return; HR = HR || W.NYOVR || {}; W.NYOVR = { hour: h }; W.boxSkyNow = 1; await until(() => ok(X().foyerDay.value), 20000, '시각을 바꾸지 못했어요'); await wait(900); };
      if (id === 'D01') { await room('lobby'); X().pos.set(0, 0, 17.6); X().setCam(Math.PI, .2, 3.6); await wait(1200); const c = X().R.domElement, r = c.getBoundingClientRect(), p = X().scr(new THREE.Vector3(.5, 1.4, 22)); ['pointerdown', 'pointerup', 'click'].forEach(t => c.dispatchEvent(new (t === 'click' ? MouseEvent : PointerEvent)(t, { bubbles: true, clientX: r.left + p[0], clientY: r.top + p[1], pointerId: 1, isPrimary: true, button: 0 }))); }
      else if (id === 'D02') { await room('lobby'); localStorage.setItem('aic.tkissued', '9'); if (!ticket()) throw Error('티켓을 만들지 못했어요'); dirty = 1; }
      else if (/^D(03|10|11)$/.test(id)) { await room('balcony'); const sd = localStorage.getItem('aic.discseed'), a = X().ITEMS.filter(q => q.p.room === 'balcony').flatMap(q => X().seatsOf(q)).find(a => !X().TAKEN.has(a.name) && ['D03', 'D10', 'D11'][Math.abs(hash(sd + '|L1|' + a.x.toFixed(1) + '|' + a.z.toFixed(1))) % 3] === id); if (!a) throw Error('이번에는 이 카드가 숨은 자리가 없어요. 다시 시작해 주세요'); X().pos.set(a.x, X().pos.y, a.z + .8); X().goSit(a); await wait(2500); if (!X().sitState()) X().reseat(a); }
      else if (id === 'D04' || id === 'D05') { await sky(id === 'D05' ? 14 : 20, id === 'D05' ? v => v >= .6 : v => v < .3); await look('window'); await wait(2600); await off(); }
      else if (id === 'D06') { await room('lobby'); await until(() => W.__treeReady, 30000, '트리가 준비되지 않았어요'); dirty = 1; X().pos.set(-3.4, 0, 12); boxTreeTap(); }
      else if (id === 'D07') await look('shelf');
      else if (id === 'D08') { W.boxHallEnter = () => {}; dirty = 1; X().pos.set(200, 0, -1.6); await until(() => X().inHall() && HALLN[1], 9000, '상영관으로 이동하지 못했어요'); const s = HALLN[1].seats.find(s => !s.taken && s.idx >= 8) || HALLN[1].seats[0]; X().reseat(X().anchorByName(s.name)); await wait(1200); document.querySelectorAll('dialog[open]').forEach(d => d.close()); if (!curSp) openCine(s); await wait(1200); EAT = null; HELD.length = 0; HELD.push({ k: 'glacier' }); QA115_OFF = false; refreshMe(); startEat(0); }
      else if (id === 'D12') { await room('lobby'); const t = await until(() => W.cineTarot && cineTarot.mesh.parent && cineTarot.pos, 30000, '카드가 아직 놓이지 않았어요'), h = X().S.children.concat(W.S && W.S.children || []).find(o => o.userData && o.userData.act && o.userData.act.ctx === '카드 줍기') || INTER.find(o => o.userData && o.userData.act && o.userData.act.ctx === '카드 줍기'); if (!h) throw Error('카드를 찾지 못했어요'); X().pos.set(t.x + 1.6, 0, t.z + 1.4); X().setCam(-2.3, .75, 2.4); await wait(1400); W.boxGo(t.x + .6, t.z, h.userData.act.fn); }
      else if (id === 'D13') { await look('trash'); await wait(1400); A.povDump(); }
      else if (id === 'D14') { await DO.sugar(); await until(() => boxTable.bowl(), 15000, '설탕통을 열지 못했어요'); await wait(1600); A.boxNib(); }
      else if (id === 'D18') { await look('window'); await wait(900); A.povBreath(); await wait(1900); const c = document.getElementById('bxFog'); const ev = (t, x, y) => c.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x, clientY: y, pointerId: 1, isPrimary: true })), w = innerWidth, h = innerHeight; let on = 0; for (let k = 0; k <= 40; k++) { const a = k / 40 * Math.PI * 2, x = w / 2 + Math.min(w, h) * .011 * 16 * Math.sin(a) ** 3, y = h * .43 - Math.min(w, h) * .011 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); ev(on ? 'pointermove' : 'pointerdown', x, y); on = 1; await wait(22); } ev('pointerup', w / 2, h / 2); await wait(500); A.povKeep(); }
      else if (id === 'D19') { await look('trash'); await wait(1200); A.povPick(); }
      await until(had, id === 'D06' ? 60000 : 30000, '카드를 얻지 못했어요'); }
  };
  let HR = null; /* 카드 때문에 바꾼 시각은 다음 것을 고를 때 되돌림 */
  /* ── 소리 · 벽 그림(12/26 07:33 · 07:37 서인님): 관리자에서 고른 파일을 이 화면에서만 바꿔 봄 ── */
  let HOLD = null, SLOT = null; const holdOn = () => { if (!boxPov.held) { const f = boxPov.frame; boxPov.frame = () => { f(); HOLD && HOLD(); }; boxPov.held = 1; document.head.insertAdjacentHTML('beforeend', '<style>body.wall-check #act,body.wall-check #ctxbar,body.wall-check #toast,body.wall-check #ui545,body.wall-check .cine-hud,body.wall-check .bx-map,body.wall-check #bxMap{visibility:hidden!important}</style>'); } }; const wall = async id => { const me = ++run; tell({ s: 'wait', id }); try { SLOT = SLOT || (await (await f0('media_slots.json', { cache: 'no-store' })).json()).images; const s = SLOT.find(q => q.id === id); if (!s) throw Error('목록에 없는 자리예요'); await until(() => X() && W.me && W.boxMap && W.boxPov && W.boxLoaded, 90000, '게임이 준비되지 않았어요'); await boxLoaded; HOLD = null; await quit();
      if (s.room === 'lounge') X().pos.set(0, 9, 0); else if (s.room === 'corridor') X().pos.set(600, 0, 0); else await room(s.room); const q = await until(() => boxMedia.PIC.get(id), 30000, '벽 그림을 찾지 못했어요'); if (me !== run) return; const m = q.mesh; m.updateWorldMatrix(true, false); const c = new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()), n = new THREE.Vector3().fromBufferAttribute(m.geometry.attributes.normal, 0).transformDirection(m.matrixWorld), [w, h] = boxMedia.size(m), t = Math.tan(25 * Math.PI / 180);
      HOLD = () => { const C = X().C, d = Math.max(h / 2, w / 2 / C.aspect) / t * 1.4; C.position.copy(c).addScaledVector(n, d); C.up.set(0, 1, 0); C.lookAt(c); C.fov = 50; C.near = .02; C.updateProjectionMatrix(); C.updateMatrixWorld(); X().P.visible = false; X().NPCS.forEach(k => { if (k.obj.position.distanceTo(C.position) < d + .6 && k.obj.visible) { k.obj.visible = false; setTimeout(() => { k.obj.visible = true; }, 400); } }); };
      holdOn(); document.body.classList.add('wall-check'); await wait(500); if (me === run) tell({ s: 'on', id }); } catch (e) { console.error('pov_check', e); if (me === run) tell({ s: 'fail', id, why: e.message }); } };
  /* 공간 둘러보기(12/26 08:19 서인님): 잠긴 곳 없이 그 방에서 시작해 직접 걸어 다님 */
  const START = { corridor: [600, 0, 3.2], booth: [700.6, 0, 1.2], lounge: [0, 9, 1.6], hall1: [200, 0, -1.6], hall2: [300, 0, -1.6], hall3: [400, 0, -1.6], hall4: [900, 0, -1.6], hall5: [1000, 0, -1.6], hall6: [1100, 0, -1.6] };
  const space = async id => { const me = ++run; tell({ s: 'wait', id }); try { await until(() => X() && W.me && W.boxMap && W.boxPov && W.boxLoaded, 90000, '게임이 준비되지 않았어요'); await boxLoaded; HOLD = null; document.body.classList.remove('wall-check'); await quit(); const s = START[id]; if (s) { if (/^hall/.test(id)) W.boxHallEnter = () => {}; X().pos.set(...s); } else await room(id); await until(() => roomId() === id, 9000, '자리로 이동하지 못했어요'); if (me === run) tell({ s: 'on', id }); } catch (e) { console.error('pov_check', e); if (me === run) tell({ s: 'fail', id, why: e.message }); } };
  /* 인물과 대화(12/26 10:15 서인님 「NPC 관리를 관리자에」): 그 인물 앞에 세우고 처음 · 지인 · 친구 중 하나로 대화를 시작. 고치는 글은 저장하지 않고 이 화면에서만 써 봄 */
  const npc = async d => { LASTN = d; const n = String(d.npc), me = ++run; tell({ s: 'wait', id: n }); try { await until(() => X() && W.me && W.boxMap && W.boxPov && W.boxLoaded && W.boxNpcReady && W.boxTalk, 100000, '게임이 준비되지 않았어요'); await boxLoaded; HOLD = null; document.body.classList.remove('wall-check'); if (ACTOR_SESSION) A.actorBye(); await quit(); localStorage.setItem('aic.qa305won', '1'); W.boxHallEnter = () => {};
      const rec = X().NPCS.find(q => q.name === n) || boxCast.put(n); if (!rec) throw Error('지금은 이 인물을 세울 자리가 없어요'); const D = (k, f, z) => { let v; try { v = JSON.parse(localStorage.getItem(k)); } catch (e) {} localStorage.setItem(k, JSON.stringify(f(v || z))); }, st = d.stage; D('aic.metday', m => { delete m[n]; if (st !== 'first') m[n] = '2026-01-01'; return m; }, {}); D('aic.greeted', L => L.filter(q => q !== n), []); D('aic.friends', L => [...L.filter(q => q.n !== n), ...(st === 'friend' ? [{ n, t: 1 }] : [])], []); D('aic.friendno', m => { delete m[n]; return m; }, {});
      const o = rec.obj.position, r = X().roomAt(o.x, o.y + .3, o.z), id = r && r.id; if (id && /^(lobby|balcony|salon|club)$/.test(id)) await room(id); else X().pos.set(o.x, rec.y || 0, o.z + 1.4); if (me !== run) return; const y = rec.y || 0, a0 = rec.obj.rotation.y; let at = null; for (const R of [1.3, 1.6, 2, 2.5]) for (const da of [0, .4, -.4, .8, -.8, 1.3, -1.3, 1.9, -1.9, 2.6, 3.1]) { if (at) break; const x = o.x + Math.sin(a0 + da) * R, z = o.z + Math.cos(a0 + da) * R; if (X().freeAt(x, y, z)) at = [x, z]; }
      if (at) { X().pos.set(at[0], y, at[1]); X().setCam(Math.atan2(at[0] - o.x, at[1] - o.z) + .85, .28, 3); } await wait(500); boxTalk(rec, !at); await until(() => { const m = document.getElementById('actorMenu'); return ACTOR_SESSION && m && !m.hasAttribute('data-talking'); }, 30000, '대화를 시작하지 못했어요'); if (me === run) { tell({ s: 'on', id: n }); tell({ npcLook: await boxNpcSet.info(n) }); } } catch (e) { console.error('pov_check', e); if (me === run) tell({ s: 'fail', id: n, why: e.message }); } };
  const npcText = d => { const t = d.npcText, n = String(t.name); if (t.reset) { if (boxNpcBase[n]) boxNpcOver[n] = boxNpcBase[n]; else delete boxNpcOver[n]; } else { boxNpcOver[n] = { job: t.job || '', why: t.why || '', films: t.films || [], ...(t.wear && { wear: t.wear }), ...(t.pos && { pos: t.pos }), ...(t.off && { off: 1 }) }; } (W.boxNpcEdit = W.boxNpcEdit || {})[n] = 1; if (W.boxNpcReady) try { boxNpcSet.apply(n); } catch (e) { console.error(e); } if (ACTOR_SESSION && ACTOR_SESSION.target.userData.displayName === n && !ACTOR_SESSION.target.userData.qaMorePending) try { showActorMenu(ACTOR_SESSION.target, true); } catch (e) {} };
  /* 옷을 고칠 때: 그 인물을 앞에서 크게 봄 */
  const npcFace = n => { if (!W.boxNpcReady) return; if (!n) { HOLD = null; document.body.classList.remove('wall-check'); if (X()) X().P.visible = true; return; } const rec = () => X().NPCS.find(q => q.name === n); if (!rec()) return; if (ACTOR_SESSION) A.actorBye(); const R = new THREE.Raycaster(), o = rec().obj, c = new THREE.Vector3(o.position.x, (rec().sit ? o.position.y + .62 : rec().y + .74), o.position.z), v = new THREE.Vector3(), a0 = o.rotation.y; let D = null; for (const d of [2.1, 1.7, 1.4]) for (const da of [.35, -.35, 0, .7, -.7, 1, -1]) { if (D) break; v.set(Math.sin(a0 + da) * d, .3, Math.cos(a0 + da) * d); R.set(c, v.clone().normalize()); R.far = v.length() + .15; R.near = .4; if (!R.intersectObjects(X().ITEMS.map(q => q.swap || q.m), true).some(h => h.object.visible)) D = v.clone(); } D = D || new THREE.Vector3(Math.sin(a0) * 1.4, .6, Math.cos(a0) * 1.4);
    HOLD = () => { const C = X().C, r = rec(); C.position.copy(c).add(D); C.up.set(0, 1, 0); C.lookAt(c); C.fov = 42; C.near = .02; C.updateProjectionMatrix(); C.updateMatrixWorld(); X().P.visible = false; if (r) r.obj.visible = true; }; holdOn(); document.body.classList.add('wall-check'); };
  const npcMove = async d => { const n = String(d.npcMove.name); if (!W.boxNpcReady) return; const r = boxNpcSet.move(n, d.npcMove); tell({ npcAt: r }); if (r.pos && d.npcMove.here) { const p = X().pos, y = p.y; await wait(700); for (const R of [1.3, 1.6, 2, 2.5]) for (let a = 0; a < 6.3; a += .5) { const x = r.pos[0] + Math.sin(a) * R, z = r.pos[1] + Math.cos(a) * R; if (X().freeAt(x, y, z)) { p.set(x, y, z); return; } } } }; let LASTN = null;
  const npcSay = async k => { if (!ACTOR_SESSION && LASTN) await npc(LASTN); if (!ACTOR_SESSION) return; const u = ACTOR_SESSION.target.userData; if (k === 'film') { if (!u.cineBusy && !u.qaMorePending) { u.cineFilm = { step: 0 }; A.dlgFilmAsk(); } } else A[k === 'why' ? 'dlgWhy' : 'dlgJob'](); };
  /* 내용(상영작 · 간식 · 퀴즈 · 모달): 그 창을 열고 원래 값을 관리자에 보냄. 모달은 글을 더블클릭해 고침(content.js) */
  const item = async id => { const me = ++run; tell({ s: 'wait', id }); try { await until(() => X() && W.me && W.UI545 && W.boxPov && W.boxLoaded && W.boxContent && W.boxContent.modals, 90000, '게임이 준비되지 않았어요'); await boxContent.ready; await boxLoaded; HOLD = null; document.body.classList.remove('wall-check'); if (ACTOR_SESSION) A.actorBye(); await quit(); boxContent.edit(false); await boxContent.open(id); await wait(400); if (me !== run) return; if (/^modal-/.test(id)) boxContent.edit(true, tell); tell({ s: 'on', id }); tell({ cont: { id, ...boxContent.info(id) } }); } catch (e) { console.error('pov_check', e); if (me === run) tell({ s: 'fail', id, why: e.message }); } };
  /* 캐릭터 설정: 꾸미기 창을 그 종류로 열고, 목록(그림 포함)을 관리자에 보냄. 관리자에서 고치면 창을 다시 열어 바로 보여 줌 */
  let CAT = ''; const chars = async k => { const me = ++run; CAT = k; tell({ s: 'wait', id: 'char-' + k }); try { await until(() => X() && W.me && W.me.userData.displayName && W.boxLoaded && W.boxCharAdmin && W.UI545, 90000, '게임이 준비되지 않았어요'); await boxLoaded; HOLD = null; if (ACTOR_SESSION) A.actorBye(); await boxCharAdmin.open(k); if (me !== run) return; tell({ s: 'on', id: 'char-' + k }); const L = await boxCharAdmin.list(k); if (me === run) tell({ chars: { cat: k, items: L } }); } catch (e) { console.error('pov_check', e); if (me === run) tell({ s: 'fail', id: 'char-' + k, why: e.message }); } };
  const URLS = {}, SRC = /^(\/api\/media\?f=|media_custom\/)[\w.\/-]+$/ /* 이미 게임에 적용된 파일로 되돌릴 때 */; const media = async d => { const m = d.media, id = String(m.id); try { await boxMedia.ready; if (m.kind === 'image') { if (URLS[id]) URL.revokeObjectURL(URLS[id]); if (m.data) { const u = URLS[id] = URL.createObjectURL(new Blob([m.data])); boxMedia.MAP.images[id] = u; await boxMedia.put(id, u); } else { delete URLS[id]; delete boxMedia.MAP.images[id]; boxMedia.back(id); if (SRC.test(m.src || '')) { boxMedia.MAP.images[id] = m.src; await boxMedia.put(id, m.src); } } } else { await boxMedia.sound(id, m.data ? m.data.slice(0) : null); if (!m.data && SRC.test(m.src || '')) boxMedia.MAP.sounds[id] = m.src; } tell({ media: { id, ok: true } }); } catch (e) { tell({ media: { id, ok: false, why: '이 파일은 열 수 없어요' } }); } };
  const play = id => { const S = boxMedia.syn, [a, b] = id.split(/_(.*)/); try { if (id === 'ticket_print' && !boxMedia.has(id)) for (let i = 0; i < 9; i++) CinemaAudio.noise(.05, i % 2 ? 1500 : 1900, .12, i * .105); else if (id === 'ticket_tear' && !boxMedia.has(id)) { CinemaAudio.unlock(); CinemaAudio.noise(.12, 3600, .22); } else if (id === 'ticket_punch') CinemaAudio.effect('punch'); else if (id === 'sugar_bite') boxSfx(id) || CinemaAudio.effect('punch_'); else if (S[a]) S[a](b); else boxSfx(id); } catch (e) { console.error(e); } };
  let LIST = null, run = 0, dirty = 0; const start = async id => { if (dirty) { Q.set('pov', id); if (W.NYOVR && NYOVR.hour != null) Q.set('hour', NYOVR.hour); location.replace(location.pathname + '?' + Q); return; } /* 펀치 다음에는 상영관 입장이 이어지므로 새로 엶 */ const me = ++run; tell({ s: 'wait', id }); try {
      LIST = LIST || (await (await f0('pov_list.json', { cache: 'no-store' })).json()).groups.flatMap(g => g.items); const i = LIST.find(q => q.id === id); if (!i) throw Error('목록에 없는 플레이예요');
      await until(() => X() && W.me && W.boxMap && W.boxPov && W.boxTable && W.boxLoaded, 90000, '게임이 준비되지 않았어요'); await boxLoaded; await quit(); if (me !== run) return; if (HR) { W.NYOVR = HR; HR = null; W.boxSkyNow = 1; } await DO[i.do](i); if (me === run) tell({ s: 'on', id }); } catch (e) { console.error('pov_check', e); if (me === run) tell({ s: 'fail', id, why: e.message }); } };
  /* 배치 편집값 → 글(편집 화면의 「복사」와 같은 모양) */
  const layout = async () => { const J = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, out = [];
    { const e = J('box.edit3') || {}, m = J('box.edit3.more') || {}, d = J('box.doors3') || {}, y = v => v.y != null ? ` y=${v.y}` : '', L = Object.entries(e).filter(([id]) => !/^sign_/.test(id)).map(([id, v]) => `${id} x=${v.x} z=${v.z} rot=${v.rot}` + y(v)).concat((m.add || []).map(v => `복제 ${v.src} → x=${v.x} z=${v.z} rot=${v.rot}` + y(v)), (m.del || []).map(id => `삭제 ${id}`), Object.entries(d).map(([id, x]) => `${id} x=${x}`)); if (L.length) out.push({ kind: '로비 배치', n: L.length, text: L.join('\n') }); }
    { const s = J('box.hall4'), n = {}; let N = 0; if (s) { const b = await (await f0('world/hall.json', { cache: 'no-store' })).json(); Object.keys(b).forEach(k => Object.keys(b[k]).forEach(q => { if (s[k] && s[k][q] != null && s[k][q] !== b[k][q]) { (n[k] = n[k] || {})[q] = s[k][q]; N++; } })); } if (N) out.push({ kind: '상영관 배치', n: N, text: JSON.stringify(n) }); }
    return out; };
  addEventListener('message', async e => { if (!OK.test(e.origin) || !e.data || !e.data.cineAdmin) return; const d = e.data; if ((d.pov || d.wall || d.space || d.char || d.npc) && W.boxContent && boxContent.edit) { boxContent.edit(false); try { boxContent.shut(); } catch (e) {} } if (d.pov) { HOLD = null; document.body.classList.remove('wall-check'); start(d.pov); } if (d.wall) wall(d.wall); if (d.space) space(String(d.space)); if (d.media) media(d); if (d.charCfg !== undefined && W.boxCharSet) { boxCharSet(d.charCfg || W.boxCharBase || {}); if (CAT && document.getElementById('ui545-editor')) boxCharAdmin.open(CAT).catch(e => console.error(e)); } if (d.char) chars(String(d.char)); if (d.contCfg !== undefined && W.boxContent) { boxContent.set(d.contCfg || boxContent.base); } if (d.item) item(String(d.item)); if (d.itemEdit !== undefined && W.boxContent) boxContent.edit(d.itemEdit, tell); if (d.npcText) npcText(d); if (d.npc) npc(d); if (d.askAt && X()) { const q = X().pos; tell({ at: { room: roomId() || '', x: +q.x.toFixed(1), z: +q.z.toFixed(1), yaw: Math.round((X().cam3().yaw * 180 / Math.PI % 360 + 360) % 360) } }); } if (d.npcSay) npcSay(d.npcSay); if (d.npcMove) npcMove(d); if (d.npcFace !== undefined) npcFace(d.npcFace); if (d.play) play(String(d.play)); if (d.hour !== undefined) { W.NYOVR = d.hour == null ? {} : { hour: d.hour }; W.boxSkyNow = 1; } if (d.layout) tell({ layout: await layout() }); });
  if (POV) start(POV); else if (WALL) wall(WALL); else if (SPACE) space(SPACE); else if (ITEM) item(ITEM); else if (CHAR_) chars(CHAR_); else if (NPC) npc({ npc: NPC, stage: Q.get('stage') || 'first' }); else { const t = setInterval(() => { if (X() && W.me) { clearInterval(t); tell({ s: 'on' }); } }, 300); }
})();


// Isolated PlayUX review. Keep the scene, input and action state in the game.
(function(){
 const q=new URLSearchParams(location.search), id=q.get('pov');
 const scenes={sugar:['로비 카페','각설탕 먹기'],desk:['살롱 책상','타자 치기'],window:['정문 유리창','유리창 김서리기']};
 if(q.get('admin')!=='1'||q.get('ux')!=='play'||!Object.hasOwn(scenes,id))return;
 function mount(){
 const root=document.createElement('section');root.id='playReview';
 root.innerHTML=`<style>
 html.playReviewOn :is(#ctxbar,#bxSugarTip,#bxDeskTell,#bxEatTell,#ui545 .vc-hud){visibility:hidden!important;pointer-events:none!important}
 #pxVignette{position:fixed;inset:0;z-index:4;pointer-events:none;opacity:0;
 background:radial-gradient(ellipse farthest-corner at center,rgba(29,15,18,0) 50%,rgba(29,15,18,.06) 70%,rgba(29,15,18,.20) 100%);
 transition:opacity 600ms ease-in-out}
 html.playReviewOn #pxVignette{opacity:1}
 @media(prefers-reduced-motion:reduce){#pxVignette{transition:none}}
 #playReview{position:fixed;inset:0;z-index:40;pointer-events:none;color:#f7ecda;font:14px/1.55 var(--type-family-ui,sans-serif);letter-spacing:-.02em}
 #playReview[hidden]{display:none!important}
 #playReview *{box-sizing:border-box}
 #playReview :is(.pxPane,.pxHint,.pxDock){background:#201318dc;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid #ffecd325;border-radius:18px;box-shadow:0 6px 26px #15060e26}
 #playReview button:not(.pxPane){border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer;padding:11px 16px;border-radius:12px;white-space:nowrap;touch-action:manipulation}
 #playReview .pxPlace{color:inherit;font:inherit;padding:11px 16px;cursor:pointer}
 #playReview button:is(:hover,:focus-visible,[aria-pressed=true]){background:#ffffff12}
 #playReview button:focus-visible{outline:2px solid #f0cc90}
 #playReview [hidden]{display:none!important}
 #playReview .pxTop,#playReview .pxBottom{position:absolute;left:max(24px,env(safe-area-inset-left));right:max(24px,env(safe-area-inset-right));display:flex;align-items:center}
 #playReview .pxTop{top:max(20px,env(safe-area-inset-top));justify-content:space-between}
 #playReview .pxTop>*,#playReview .pxDock,#playReview .pxMenu{pointer-events:auto}
 #playReview .pxTop>div{display:flex;align-items:center;padding:0 3px}
 #playReview .pxMenu{position:absolute;top:calc(100% + 9px);left:0;display:grid;padding:5px;min-width:172px}
 #playReview .pxMenu button{text-align:left}
 #playReview .pxBottom{bottom:max(20px,env(safe-area-inset-bottom));flex-direction:column;gap:12px}
 #playReview .pxHint{padding:9px 18px;text-align:center;border-radius:30px;word-break:keep-all}
 #playReview .pxDock{display:flex;justify-content:center;gap:8px;padding:5px;flex-wrap:wrap;max-width:100%}
 @media(max-width:620px),(max-height:480px){
 #playReview .pxTop,#playReview .pxBottom{left:max(12px,env(safe-area-inset-left));right:max(12px,env(safe-area-inset-right))}
 #playReview .pxTop{top:max(12px,env(safe-area-inset-top))}
 #playReview .pxBottom{bottom:max(12px,env(safe-area-inset-bottom));gap:7px}
 #playReview button{padding:11px 10px;font-size:13px}
 #playReview .pxDock{gap:2px}
 #playReview .pxHint{padding:8px 14px;font-size:13px}}
 </style><div class="pxTop"><button class="pxPane pxPlace" aria-expanded="false"></button><div class="pxPane"><button class="pxCompare">기존 UI</button><button class="pxReset" aria-label="다시 시작"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3l3 3-3 3M15 6h-3a8 8 0 1 0 7.4 5"/></svg></button></div><nav class="pxMenu pxPane" hidden></nav></div><div class="pxBottom"><div class="pxHint" role="status"></div><div class="pxDock" hidden></div></div>`;
 const vignette=document.createElement('div');
 vignette.id='pxVignette';vignette.setAttribute('aria-hidden','true');
 if(id==='sugar'){
  const cardStyle=document.createElement('style');
  cardStyle.textContent='.iv-full-back.cine-special-media .cine-special-media__back-story{font-size:var(--type-size-15,15px);line-height:var(--type-line-height-22,22px)}';
  document.head.append(cardStyle);
 }
 document.body.append(vignette,root);if(id==='sugar')root.querySelector('.pxTop').hidden=true;
 const el=k=>root.querySelector('.px'+k),menu=el('Menu'),place=el('Place'),dock=el('Dock'),hint=el('Hint'),bottom=el('Bottom');
 let compare=false,last='',ate=false;
 const toggle=v=>{menu.hidden=!v;place.setAttribute('aria-expanded',String(v))};
 place.textContent=scenes[id][0]+'　⌄';place.onclick=()=>toggle(menu.hidden);
 for(const [key,[,title]] of Object.entries(scenes)){
  const b=document.createElement('button');b.textContent=title;b.setAttribute('aria-pressed',String(key===id));
  b.onclick=()=>{q.set('pov',key);location.search=q.toString()};menu.append(b);
 }
 const reset=()=>location.reload();el('Reset').onclick=reset;
 el('Compare').onclick=()=>{compare=!compare;el('Compare').textContent=compare?'PlayUX':'기존 UI';toggle(false);sync()};
 for(const ev of ['pointerdown','pointerup','click','touchstart','touchend','mousedown','mouseup'])root.addEventListener(ev,e=>e.stopPropagation());
 document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))toggle(false)},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
 function sync(){
 const bowl=id==='sugar'&&window.boxTable?.bowl(),p=window.boxPov?.state(),active=!!bowl||p?.type===id;
 root.hidden=!active||!!window.boxModal?.();
 if(!active){toggle(false);ate=false;compare=false;el('Compare').textContent='기존 UI'}
 if(bowl?.nib)ate=true;
 document.documentElement.classList.toggle('playReviewOn',!!active&&!compare);
 bottom.hidden=compare||root.hidden;
 if(bottom.hidden)return;
 const items=[];let msg='';
 {
 const tip=document.getElementById('bxSugarTip');
 
 window.boxCtx((k,t)=>{if(/^(desk|pov|boxNib|boxSkip)/.test(k))items.push([k,t])});
 if(bowl)msg=bowl.full&&!bowl.nib?'벌써 세 알째예요. 단 건 오늘 여기까지 해요.':bowl.nib||ate||!tip||tip.hidden?'':'설탕통을 누르거나 각설탕을 아래로 끌어 보세요';
 if(id==='desk'){const h=document.getElementById('bxDeskTell');if(h&&h.style.display!=='none')msg=h.textContent;}
 if(id==='window')msg=items.some(([k])=>k==='povWipe')?(p.wrote?'':'김이 서린 유리창에 손끝으로 그려 보세요'):'유리창에 입김을 불어 보세요';
 }
 if(hint.textContent!==msg)hint.textContent=msg;hint.hidden=!msg;
 const sig=JSON.stringify(items);if(sig===last)return;last=sig;
 dock.replaceChildren();dock.hidden=!items.length;
 for(const [key,title] of items){const b=document.createElement('button');b.textContent=title;
 b.onclick=()=>{if(key==='sugar')document.getElementById('bxSugarTip')?.click();else A[key]();window.hudUpd?.();sync()};dock.append(b)}
 }
 setInterval(sync,150);sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
