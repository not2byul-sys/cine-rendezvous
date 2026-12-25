/* 12/26 06:23 서인님 「POV 시점 플레이만 모아 검수하는 관리자 툴」: 관리자 페이지(브랜치 pov-check)가 이 화면을 옆에 띄우고 말을 걸 때만 동작.
   주소 ?admin=1&pov=<pov_list.json 의 id> = 그 플레이를 바로 시작. 이때 기록은 이 창 안에서만 쓰고 버림(내 게임 기록 · 저장 서버를 건드리지 않음).
   주소 ?admin=1&edit=1 · ?admin=1&hall=1~5 = 배치 편집(이 브라우저에 저장된 편집값을 그대로 씀). 저장 서버 호출만 막음.
   새 플레이를 만들면 pov_list.json 에 한 줄 더하면 관리자 목록에 저절로 나타남 */
(() => {
  const W = window, Q = new URLSearchParams(location.search); if (Q.get('admin') !== '1') return;
  const POV = Q.get('pov'), OK = /^https:\/\/([a-z0-9-]+\.)?cine-rendezvous\.pages\.dev$|^http:\/\/localhost(:\d+)?$/, wait = ms => new Promise(r => setTimeout(r, ms));
  /* 저장 서버로 나가는 것은 모두 막음 */
  const f0 = W.fetch; W.fetch = function (u) { return /\/api\//.test(String(u && u.url || u)) ? Promise.resolve(new Response('{"ok":false}', { status: 503, headers: { 'content-type': 'application/json' } })) : f0.apply(this, arguments); };
  try { navigator.sendBeacon = () => true; } catch (e) {}
  if (POV) {
    const box = () => { const M = new Map(), api = { getItem: k => M.has(String(k)) ? M.get(String(k)) : null, setItem: (k, v) => { M.set(String(k), String(v)); }, removeItem: k => { M.delete(String(k)); }, clear: () => M.clear(), key: i => [...M.keys()][i] ?? null };
      return new Proxy(api, { get: (o, k) => k === 'length' ? M.size : k in o ? o[k] : M.has(k) ? M.get(k) : undefined, set: (o, k, v) => { M.set(String(k), String(v)); return true; }, deleteProperty: (o, k) => { M.delete(String(k)); return true; }, has: (o, k) => k in o || M.has(k), ownKeys: () => [...M.keys()], getOwnPropertyDescriptor: (o, k) => M.has(k) ? { value: M.get(k), enumerable: true, configurable: true, writable: true } : undefined }); };
    ['localStorage', 'sessionStorage'].forEach(n => Object.defineProperty(W, n, { value: box(), configurable: true }));
    const o0 = IDBFactory.prototype.open; IDBFactory.prototype.open = function (n, v) { return v === undefined ? o0.call(this, 'povcheck.' + n) : o0.call(this, 'povcheck.' + n, v); };
    /* 회원 · 자리 카드 때문에 막히지 않게 */
    localStorage.setItem('aic.nick', '검수'); localStorage.setItem('aic.rank', '1'); localStorage.setItem('aic.discover', JSON.stringify(['D03', 'D10', 'D11', 'D14'].map(id => ({ id, src: 'data:,', t: 1, pic: 1 }))));
  }
  const hour = Q.get('hour'); if (hour != null) W.NYOVR = { hour: +hour };
  const tell = m => { if (W.parent !== W) W.parent.postMessage({ cine: 1, ...m }, '*'); }, X = () => W.__box;
  const until = async (f, ms, why) => { const t = performance.now(); for (;;) { let v; try { v = f(); } catch (e) {} if (v) return v; if (performance.now() - t > ms) throw Error(why); await wait(150); } };
  const roomId = () => { const p = X().pos, r = X().roomAt(p.x, p.y + .1, p.z); return r && r.id; };
  const room = async id => { await until(() => !X().isFading(), 9000, '화면 전환이 끝나지 않았어요'); if (roomId() !== id) { id === 'club' ? X().portalGo('portal_club_in') : boxMap.go(id); await until(() => roomId() === id && !X().isFading(), 25000, '자리로 이동하지 못했어요'); } await wait(300); };
  const quit = async () => { document.querySelectorAll('dialog[open]').forEach(d => { try { d.close(); } catch (e) {} }); ['bxPrint'].forEach(i => { const e = document.getElementById(i); e && e.remove(); }); if (W.boxPov && boxPov.on) { boxPov.close(); await until(() => !boxPov.on, 4000, '닫지 못했어요'); } if (X().sitState()) { try { EAT = null; HELD.length = 0; refreshMe(); } catch (e) {} try { A.boxTableUp(); } catch (e) {} if (X().sitState()) X().standUp(); await until(() => !X().sitState(), 6000, '일어나지 못했어요'); } };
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
    async phone(i) { await room(i.room); const it = X().ITEMS.find(q => q.p.kind === 'phone_booth'); X().pos.set(it.p.x + 1.5, 0, it.p.z); await wait(400); const m = W.phoneBooth; m.zoom(); await until(() => m.busy, 4000, '전화기 앞에 서지 못했어요'); }
  };
  let LIST = null, run = 0, dirty = 0; const start = async id => { if (dirty) { Q.set('pov', id); if (W.NYOVR && NYOVR.hour != null) Q.set('hour', NYOVR.hour); location.replace(location.pathname + '?' + Q); return; } /* 펀치 다음에는 상영관 입장이 이어지므로 새로 엶 */ const me = ++run; tell({ s: 'wait', id }); try {
      LIST = LIST || (await (await f0('pov_list.json', { cache: 'no-store' })).json()).groups.flatMap(g => g.items); const i = LIST.find(q => q.id === id); if (!i) throw Error('목록에 없는 플레이예요');
      await until(() => X() && W.me && W.boxMap && W.boxPov && W.boxTable && W.boxLoaded, 90000, '게임이 준비되지 않았어요'); await boxLoaded; await quit(); if (me !== run) return; await DO[i.do](i); if (me === run) tell({ s: 'on', id }); } catch (e) { console.error('pov_check', e); if (me === run) tell({ s: 'fail', id, why: e.message }); } };
  /* 배치 편집값 → 글(편집 화면의 「복사」와 같은 모양) */
  const layout = async () => { const J = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, out = [];
    { const e = J('box.edit3') || {}, m = J('box.edit3.more') || {}, d = J('box.doors3') || {}, y = v => v.y != null ? ` y=${v.y}` : '', L = Object.entries(e).filter(([id]) => !/^sign_/.test(id)).map(([id, v]) => `${id} x=${v.x} z=${v.z} rot=${v.rot}` + y(v)).concat((m.add || []).map(v => `복제 ${v.src} → x=${v.x} z=${v.z} rot=${v.rot}` + y(v)), (m.del || []).map(id => `삭제 ${id}`), Object.entries(d).map(([id, x]) => `${id} x=${x}`)); if (L.length) out.push({ kind: '로비 배치', n: L.length, text: L.join('\n') }); }
    { const s = J('box.hall4'), n = {}; let N = 0; if (s) { const b = await (await f0('world/hall.json', { cache: 'no-store' })).json(); Object.keys(b).forEach(k => Object.keys(b[k]).forEach(q => { if (s[k] && s[k][q] != null && s[k][q] !== b[k][q]) { (n[k] = n[k] || {})[q] = s[k][q]; N++; } })); } if (N) out.push({ kind: '상영관 배치', n: N, text: JSON.stringify(n) }); }
    return out; };
  addEventListener('message', async e => { if (!OK.test(e.origin) || !e.data || !e.data.cineAdmin) return; const d = e.data; if (d.pov) start(d.pov); if (d.hour !== undefined) { W.NYOVR = d.hour == null ? {} : { hour: d.hour }; W.boxSkyNow = 1; } if (d.layout) tell({ layout: await layout() }); });
  if (POV) start(POV); else { const t = setInterval(() => { if (X() && W.me) { clearInterval(t); tell({ s: 'on' }); } }, 300); }
})();
