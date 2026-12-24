/* 12/24 04:22 서인님: ① 이름표를 게임처럼 늘 보이게(내 이름표 포함) ② 내 말풍선 높이 ③ 앉아 있던 인물은 말을 걸면 일어나 마주 보고, 대화가 끝나면 다시 앉음
   이름표 그리기 = 게임의 ui545/nameplate-dom.js 그대로. 그 코드가 읽는 이름표 표시('avatar-tag' 스프라이트, 화면에는 안 그림)를 회색 공간 인물에게 달아 준다. 말풍선 코드(domBub)도 같은 표시를 읽어 이름표 위에 뜬다. */
(() => {
  const W = window, K = .875, V = new THREE.Vector3(), B = () => W.boxB, HALL = /^hall/;
  const roomId = o => { const r = B().roomAt(o.position.x, o.position.y + .3, o.position.z); return r ? r.id : ''; }, zone = id => id === 'balcony' ? 'lobby' : id; /* 2층은 로비와 트여 있음 */
  /* 머리 · 모자 꼭대기(월드 높이). 이름표 · 숨긴 다리 · 손에 든 것은 빼고 잼 */
  const topY = o => { const b = new THREE.Box3(), t = new THREE.Box3(); o.updateWorldMatrix(true, true); (function go(m) { if (!m.visible) return; if (m.isMesh) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); b.union(t.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld)); } m.children.forEach(go); })(o); return b.max.y; };
  let plateH = 0; const plate = () => { if (plateH) return plateH; const m = typeof cineMaster === 'function' && cineMaster(); return plateH = (m ? m.np.h : 27) / 1.15; }; /* 게임 nameTag 의 화면 배율(1/1.15) */
  const mat = () => new THREE.SpriteMaterial({ transparent: true });
  const makeTag = (o, name, mine) => { const t = new THREE.Sprite(mat()); t.material.visible = false; t.raycast = () => {}; t.name = 'avatar-tag'; t.center.set(.5, 0); t.userData = { px: [80, plate()], pad: [0, 0], npText: name, npMe: !!mine }; o.add(t); return t; };

  /* 사진에는 이름표가 함께 찍힘(게임과 같음): 찍는 순간에만 화면 이름표와 같은 모양을 그림으로 만들어 스프라이트에 붙임. 그림이 없으면 하얀 네모로 찍혔음 */
  const paint = t => { const u = t.userData, el = [...document.querySelectorAll('#cine-nameplate-layer > *')].find(e => e.textContent.trim() === String(u.npText || '').trim() || e.textContent.includes(u.npText)), cs = el && getComputedStyle(el), k = 4, h = plate(), fs = cs ? parseFloat(cs.fontSize) : 13, c = document.createElement('canvas'), x = c.getContext('2d'), font = `${cs ? cs.fontWeight : 500} ${fs * k}px ${cs ? cs.fontFamily : '"Noto Sans KR",sans-serif'}`; x.font = font; const w = x.measureText(u.npText || '').width / k + h * .9; c.width = Math.ceil(w * k); c.height = Math.ceil(h * k);
    x.fillStyle = 'rgba(48,26,34,.86)'; const R0 = c.height / 2; x.beginPath(); x.arc(R0, R0, R0, Math.PI / 2, Math.PI * 1.5); x.arc(c.width - R0, R0, R0, -Math.PI / 2, Math.PI / 2); x.fill(); x.font = font; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(u.npText || '', c.width / 2, c.height / 2 + k * .5);
    if (t.material.map) t.material.map.dispose(); t.material.map = new THREE.CanvasTexture(c); t.material.needsUpdate = true; const H = .15, ps = t.parent.getWorldScale(V).y || 1; t.scale.set(H * w / h / ps, H / ps, 1); };
  const shotHook = () => { const f = W.cineNameplateShot; if (!f || f.box) return; W.cineNameplateShot = on => { if (on) { try { B().NPCS.map(n => n.obj.userData.boxTag).concat(W.me && W.me.userData.boxTag).forEach(t => t && t.visible && t.parent && paint(t)); } catch (e) { console.error(e); } } f(on); }; W.cineNameplateShot.box = 1; };

  /* ── 이름표가 보이는 조건 = 게임 qa78Tick: 멀어지면 흐려짐(로비 14~18m, 박스 비율 .875), 상영관은 거리와 상관없이, 상영 중에는 내 것만. 벽으로 막힌 다른 방이면 숨김 */
  function plates() { const b = B(), me = W.me; if (!b || !me) return; const mine = zone(roomId(me)), inH = HALL.test(mine), play = document.body.classList.contains('qa135play') && !(typeof CINE_DONE !== 'undefined' && CINE_DONE);
    b.NPCS.forEach(n => { const o = n.obj, u = o.userData; if (!u.boxNpc) return; const t = u.boxTag || (u.boxTag = makeTag(o, n.name)); t.position.y = u.headTop;
      let a = 0; if (zone(roomId(o)) === mine) a = inH ? (play ? 0 : 1) : Math.max(0, Math.min(1, (18 * K - t.getWorldPosition(V).distanceTo(b.C.position)) / (4 * K))); t.material.opacity = a; t.visible = a > .01; });
    /* 내 캐릭터: 옷을 갈아입으면(몸이 바뀌면) 머리 높이를 다시 잼. 게임 말풍선이 읽는 headTop 이 없어 2.1m 로 떠 있었음 */
    const g = me.children[0], u = me.userData, ss = b.sitState && b.sitState(), key = g && g.uuid + g.scale.x.toFixed(2) + (ss ? (ss.k > .97 ? 's' : 'm' + Math.round(ss.k * 6)) : ''); /* 앉으면 몸이 낮아지므로 다시 잼(12/24 11:20 이름표가 떠 있던 것) */ if (g && g.isGroup && u.topOf !== key && g.children.length) { const y = topY(g); if (isFinite(y) && !(W.boxRig && W.boxRig.get(g))) { u.topOf = key; u.headTop = y - me.position.y + .005; } }
    if (u.headTop) { const t = u.boxTag && u.boxTag.parent === me ? u.boxTag : (u.boxTag = makeTag(me, u.displayName || '', true)); t.position.y = u.headTop; W.qa100Tag(); } }
  W.qa100Tag = () => { const t = W.me && W.me.userData.boxTag; if (!t) return; const nm = W.me.userData.displayName || ''; let em = ''; try { em = SNACKW.items.map(k => IT[k][0]).join('') || (EAT && !EAT.cancel ? IT[EAT.it.k][0] : ''); } catch (e) {} t.userData.npText = em ? nm + ' ' + em : nm; }; /* 게임과 같음: 먹는 동안 이름 옆에 간식 */

  /* ── 앉은 인물 일어나기 · 다시 앉기 (상영관 관객은 게임처럼 앉은 채로) */
  const UP = new Set(), ease = k => k * k * (3 - 2 * k);
  const pose = (n, up) => { const s = n.stand; s.body.children.forEach((c, i) => { if (c !== s.seated) c.position.y = s.ys[i] + (up ? s.dy : 0); }); s.legs.forEach(l => { l.visible = up; l.rotation.x = 0; }); s.seated.visible = !up; s.arms.forEach((a, i) => { if (s.free) a.rotation.x = up ? 0 : s.ax[i]; }); n.obj.userData.headTop = s.head + (up ? s.dy : 0); };
  function setup(n) { const o = n.obj, body = o.getObjectByName('body'), seated = o.getObjectByName('seated'), trunk = o.getObjectByName('qa18-body'), legs = [o.getObjectByName('leg0'), o.getObjectByName('leg1')]; if (!body || !seated || !trunk || !legs[0] || !legs[1]) return null;
    const arms = [o.getObjectByName('arm0'), o.getObjectByName('arm1')].filter(Boolean);
    return { body, seated, legs, arms, ax: arms.map(a => a.rotation.x), free: arms.every(a => a.rotation.x > -.7), ys: body.children.map(c => c.position.y), dy: -trunk.position.y, head: o.userData.headTop, seat: o.position.clone(), ry: o.rotation.y, was: o.userData.seat }; }
  /* 설 자리: 앉은 방향 앞 .6m 부터 좌우로 넓혀 가며, 가구에 안 걸리고 나와 .8m 넘게 떨어진 곳 */
  function spot(n) { const b = B(), s = n.stand, f = n.y; let near = null; for (const r of [.6, .75, .9]) for (const a of [0, .5, -.5, 1, -1, 1.5, -1.5]) { const x = s.seat.x + Math.sin(s.ry + a) * r, z = s.seat.z + Math.cos(s.ry + a) * r; if (!b.freeAt(x, f, z)) continue; const d = Math.hypot(x - b.pos.x, z - b.pos.z), q = new THREE.Vector3(x, f, z); if (d >= .8) return q; if (!near || d > near.d) near = { q, d }; } return near && near.d > .55 ? near.q : null; }
  const turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
  function rise(n) { const o = n.obj; if (n.busy) return false; if (n.stand && UP.has(n)) { n.dir = 1; return true; } if (!n.sit || HALL.test(roomId(o)) || !B().freeAt) return false; n.stand = setup(n); if (!n.stand) return false; const q = spot(n); if (!q) { n.stand = null; return false; } n.stand.to = q; n.k = 0; n.dir = 1; n.quiet = 0; o.userData.seat = null; UP.add(n); return true; }
  function standTick(dt) { const b = B(); UP.forEach(n => { const s = n.stand, o = n.obj, ses = typeof ACTOR_SESSION !== 'undefined' && ACTOR_SESSION, talking = ses && ses.target === o;
      if (n.dir > 0 && n.k >= 1) { if (talking || o.userData.b) n.quiet = 0; else if ((n.quiet += dt) > 1.2) { n.dir = -1; n.ry1 = o.rotation.y; } return; }
      if (talking && n.dir < 0) n.dir = 1;
      n.k = Math.max(0, Math.min(1, n.k + n.dir * dt / .5)); const e = ease(n.k), up = n.k > .3; if (up !== n.up) { n.up = up; pose(n, up); } if (W.boxSitPose) W.boxSitPose(s.seated, up ? 1 : 1 - n.k / .3 * .35);
      o.position.lerpVectors(s.seat, s.to, e); const me = Math.atan2(b.pos.x - s.to.x, b.pos.z - s.to.z); o.rotation.y = n.dir > 0 ? turn(s.ry, me, e) : turn(s.ry, n.ry1, e);
      n.top = o.position.y + o.userData.headTop * o.scale.y;
      if (n.dir < 0 && n.k <= 0) { pose(n, false); o.position.copy(s.seat); o.rotation.y = s.ry; o.userData.seat = s.was; n.up = false; n.stand = null; UP.delete(n); } }); }
  /* 게임 순서(다가가기 → 마주 보기 → 메뉴) 가운데, 다가간 뒤 메뉴가 뜨기 전에 일어난다. 내가 앉아 있을 때는 그대로 앉아서 대화 */
  const talk0 = W.boxTalk; W.boxTalk = (rec, seated) => { talk0(rec, seated); const ses = ACTOR_SESSION; if (!ses || ses.target !== rec.obj || !rec.sit || ses.boxRise) return; ses.boxRise = 1; const fin = ses.finish; let began = 0;
    ses.finish = () => { if (ACTOR_SESSION !== ses || B().sitState()) return fin(); if (!began) { began = 1; if (!rise(rec)) { began = 2; return fin(); } } if (began === 1 && rec.k >= 1) { began = 2; fin(); } }; };

  /* 12/25 04:10 서인님 「마들렌 할머니는 좌석이 20% 차면 일어나서 좌석을 옮기게」: 1층 카페 테이블 가운데 사람이 앉은 테이블이 20% 이상인 채 4초가 지나면, 일어나 빈 테이블(혼자 앉는 자리 먼저)로 걸어가 앉음. 20% 아래로 내려갔다가 다시 차면 또 옮김 */
  const MV = { n: null, armed: 1, wait: 0, a: null }; function cafeSeats() { const b = B(), T = b.ITEMS.filter(i => i.p.kind === 'table_cafe' && i.p.room === 'lobby').map(t => ({ t, s: [] })); b.ITEMS.forEach(i => { if (i.p.kind !== 'chair_thonet' || i.p.room !== 'lobby') return; const q = T.map(q => [Math.hypot(q.t.p.x - i.p.x, q.t.p.z - i.p.z), q]).sort((x, y) => x[0] - y[0])[0]; if (q && q[0] < 1.15) b.seatsOf(i).forEach(a => q[1].s.push(a)); }); const me = b.sitState(); T.forEach(q => { q.on = q.s.some(a => b.TAKEN.has(a.name) || me && me.seat === a.name); }); return T.filter(q => q.s.length); }
  function moveSeat(dt) { const b = B(); if (!b || !b.seatStand || !b.findPath) return; const m = MV, n = m.n || (m.n = b.NPCS.find(x => x.name === '마들렌 할머니')); if (!n) return; const o = n.obj;
    if (!m.go) { if ((m.tick = (m.tick || 0) + dt) < .5) return; const step = m.tick; m.tick = 0; const T = cafeSeats(), full = T.length && T.filter(q => q.on).length / T.length >= .2; if (!full) { m.armed = 1; m.wait = 0; return; } if (!m.armed || UP.has(n) || typeof ACTOR_SESSION !== 'undefined' && ACTOR_SESSION && ACTOR_SESSION.target === o) return; if ((m.wait += step) < 4) return;
      const near = (l, d) => l.map(a => [Math.hypot(a.x - o.position.x, a.z - o.position.z), a]).filter(q => q[0] < d).sort((x, y) => x[0] - y[0]).map(q => q[1])[0], from = near(T.flatMap(q => q.s).filter(a => b.TAKEN.has(a.name)), .7), free = T.filter(q => !q.on).sort((x, y) => x.s.length - y.s.length || Math.hypot(x.t.p.x - o.position.x, x.t.p.z - o.position.z) - Math.hypot(y.t.p.x - o.position.x, y.t.p.z - o.position.z)); if (!from) { m.armed = 0; return; }
      n.stand = setup(n); if (!n.stand) { m.armed = 0; return; } const to = spot(n); if (!to) { n.stand = null; m.wait = 0; return; }
      for (const q of free) { const a = q.s[0], st = b.seatStand(a), path = (b.findPath(to.clone(), st, false) || []).map(v => v.clone()); if (!path.length || path[path.length - 1].distanceTo(st) > .5) continue; const f0 = from.face, dx = o.position.x - from.x, dz = o.position.z - from.z, d = a.face - f0, c = Math.cos(d), s = Math.sin(d); m.go = { a, k: 0, ph: 0, to, path, ry0: o.rotation.y, end: new THREE.Vector3(a.x + dx * c + dz * s, a.y + o.position.y - from.y, a.z - dx * s + dz * c), ry1: o.rotation.y + d }; b.TAKEN.delete(from.name); b.TAKEN.add(a.name); o.userData.seat = null; m.armed = 0; m.wait = 0; UP.delete(n); return; }
      n.stand = null; m.armed = 0; return; }
    const g = m.go, s = n.stand, legs = v => s.legs.forEach((l, i) => { l.rotation.x = v ? Math.sin(g.t * 8) * .5 * (i ? -1 : 1) : 0; }); g.t = (g.t || 0) + dt; n.busy = 1;
    if (g.ph === 0) { g.k = Math.min(1, g.k + dt / .6); const e = ease(g.k); if (g.k > .3 && !g.up) { g.up = 1; pose(n, true); } o.position.lerpVectors(s.seat, g.to, e); if (g.k >= 1) g.ph = 1; }
    else if (g.ph === 1) { const q = g.path[0], dx = q.x - o.position.x, dz = q.z - o.position.z, d = Math.hypot(dx, dz), st = Math.min(d, 1.05 * dt); if (d > .02) { o.position.x += dx / d * st; o.position.z += dz / d * st; o.rotation.y = turn(o.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 7)); } legs(1); if (d - st < .05) { g.path.shift(); if (!g.path.length) { g.ph = 2; g.k = 0; g.p0 = o.position.clone(); g.r0 = o.rotation.y; legs(0); } } }
    else { g.k = Math.min(1, g.k + dt / .8); const e = ease(g.k); o.rotation.y = turn(g.r0, g.ry1, Math.min(1, e * 1.6)); o.position.lerpVectors(g.p0, g.end, e); if (g.k > .6 && g.up) { g.up = 0; pose(n, false); if (W.boxSitPose) W.boxSitPose(s.seated, 1); }
      if (g.k >= 1) { pose(n, false); if (W.boxSitPose) W.boxSitPose(s.seated, 1); o.position.copy(g.end); o.rotation.y = g.ry1; if (n.pos && n.pos !== o.position) n.pos.copy(g.end); const was = s.was; if (was && typeof was === 'object' && 'x' in was) { was.x = g.end.x; was.z = g.end.z; } o.userData.seat = was; n.stand = null; n.busy = 0; m.go = null; } }
    n.top = o.position.y + o.userData.headTop * o.scale.y; }

  let last = performance.now(), n = 0; (function loop() { requestAnimationFrame(loop); const now = performance.now(), dt = Math.min(.25, (now - last) / 1000); last = now; if (!B()) return; try { shotHook(); standTick(dt); moveSeat(dt); if (n++ % 6 === 0) plates(); } catch (e) { console.error(e); } })();
  W.boxStand = { UP, rise };
})();
