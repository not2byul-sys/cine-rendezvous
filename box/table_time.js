/* 12/25 01:46 서인님: 간식을 들고 카페 테이블에 앉으면 테이블에 놓이고, 공중전화처럼 테이블 가까이 보기로 바뀜.
   각설탕을 곁들이는 음료(SUGAR)만 설탕통 뚜껑 열기 → 각설탕 넣기(최대 3) → 젓기 → 마시기. 나머지는 그냥 먹기.
   카페 메뉴는 앉아서 먹음: 서 있으면 「먹기」 대신 「자리에서 먹기」 → 가까운 빈 테이블로 걸어가 앉음(로비 · 2층 · 살롱에서만. 아지트 · 상영관은 그 자리에서 먹기 그대로).
   먹는 시간 · 남은 양 · 가방 기록은 게임의 startEat / eatTick 그대로 쓰고, 여기서는 보이는 모양과 시점만 맡음 */
(() => {
  const W = window, X = () => W.__box, SUGAR = new Set(['espresso', 'creme', 'tea_black', 'tea_mint', 'citron_presse']), MAX = 3, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, now = () => performance.now() / 1000;
  const cafe = k => MENU.cafe.includes(k), inHand = () => !QA115_OFF && HELD.length && !isFlower(HELD[0].k) ? HELD[0] : null, eat = () => typeof EAT !== 'undefined' && EAT && !EAT.cancel ? EAT : null;
  const tableOf = i => i && i.p.kind === 'chair_thonet' ? X().ITEMS.find(t => t.p.kind === 'table_cafe' && t.p.room === i.p.room && Math.hypot(t.p.x - i.p.x, t.p.z - i.p.z) < 1.15) : null;
  const zone = () => { const p = X().pos, r = X().roomAt(p.x, p.y + .1, p.z); return r && r.id; }, need = k => cafe(k) && !T && /^(lobby|balcony|salon)$/.test(zone()) && !!seat();
  const seat = () => { const b = X(), L = []; b.ITEMS.forEach(i => { const t = tableOf(i); if (!t) return; b.seatsOf(i).forEach(a => { if (b.TAKEN.has(a.name)) return; const mate = b.ITEMS.some(o => o !== i && tableOf(o) === t && b.seatsOf(o).some(q => b.TAKEN.has(q.name))); L.push({ a, d: Math.hypot(a.x - b.pos.x, a.z - b.pos.z) + (mate ? 6 : 0) + (Math.abs(a.y - b.pos.y) > 1.5 ? 60 : 0) }); }); }); L.sort((p, q) => p.d - q.d); return L[0] && L[0].a; };
  let T = null, GO = 0, V = null; const port0 = () => innerWidth < innerHeight;

  /* 설탕통(로비 물건과 같은 모양 · 뚜껑만 따로) · 각설탕 · 숟가락 */
  const parts = () => { if (V) return V; const M = (c, s, o) => new THREE.MeshPhongMaterial({ color: c, specular: s, shininess: 40, toneMapped: false, ...o }), brass = M(0xb98e50, 0x705134), lip = M(0xecd18c, 0x705134), glass = M(0xfff7df, 0xffffff, { transparent: true, opacity: .3, depthWrite: false, side: THREE.DoubleSide }), white = M(0xf3ead8, 0x14100a, { emissive: 0x2a251c });
    const body = new THREE.Group(), lid = new THREE.Group(), put = (g, geo, m, y, x = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; }, lathe = p => new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), 40);
    put(body, new THREE.CylinderGeometry(.036, .036, .007, 32), brass, .0035); put(body, lathe([[.033, .007], [.044, .019], [.047, .084]]), glass, 0); put(body, new THREE.TorusGeometry(.047, .003, 8, 40), brass, .086).rotation.x = Math.PI / 2; [-1, 1].forEach(s => put(body, new THREE.TorusGeometry(.011, .002, 6, 16), brass, .068, s * .05));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) { const a = j * .9 + i * .41, r = j ? .026 : 0; put(body, new THREE.BoxGeometry(.017, .017, .017), white, .019 + i * .018, r * Math.sin(a), r * Math.cos(a)).rotation.set(.09, a, .08); }
    put(lid, new THREE.CylinderGeometry(.049, .049, .005, 40), brass, .0025); put(lid, lathe([[.045, .005], [.04, .013], [.024, .022], [0, .025]]), glass, 0); put(lid, new THREE.CylinderGeometry(.008, .008, .011, 16), brass, .029); put(lid, new THREE.SphereGeometry(.008, 14, 10), lip, .037);
    const cube = new THREE.Mesh(new THREE.BoxGeometry(.018, .018, .018), white), spoon = new THREE.Group(); put(spoon, new THREE.CylinderGeometry(.0022, .003, .13, 10), brass, .075); const bowl = put(spoon, new THREE.SphereGeometry(.012, 16, 10), brass, .006); bowl.scale.set(.8, 1.15, .32);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.018, .0011, 6, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); ring.rotation.x = Math.PI / 2; return V = { body, lid, cube, spoon, ring }; };

  const enter = (a, table, chair) => { const b = X(), it = inHand(), k = it.k, t = new THREE.Vector3(table.p.x, 0, table.p.z), d = new THREE.Vector3(table.p.x - a.x, 0, table.p.z - a.z).normalize(), r = new THREE.Vector3(-d.z, 0, d.x); let bowl = null; const root = table.swap || table.m; root.updateWorldMatrix(true, true); root.traverse(o => { if (o.name === 'sugar') bowl = o; });
    let y; if (bowl) y = bowl.getWorldPosition(new THREE.Vector3()).y; else { const h = new THREE.Raycaster(new THREE.Vector3(t.x, b.pos.y + 2, t.z), new THREE.Vector3(0, -1, 0)).intersectObject(root, true)[0]; y = h ? h.point.y : b.pos.y + .75; }
    const g = new THREE.Group(), food = new THREE.Group(), m = itemMesh(k), gp = m.getObjectByName('grip'); if (gp) gp.parent.remove(gp); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); const bb = new THREE.Box3().setFromObject(m), s = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), q = (s.y > Math.max(s.x, s.z) ? .2 : .18) / Math.max(s.x, s.y, s.z, .01);
    m.position.set(-c.x, -bb.min.y, -c.z); const inner = new THREE.Group(); inner.add(m); inner.scale.setScalar(q); food.add(inner); food.rotation.y = Math.atan2(-d.x, -d.z); const base = t.clone().addScaledVector(d, -.21).setY(y + .001); food.position.copy(base); g.add(food);
    T = { a, it, k, table, g, food, inner, base, d, r, y, h: s.y * q, sugar: SUGAR.has(k), n: 0, open: 0, phase: 'ready', t0: now(), on: 0, out: 0, ani: null, bowl, auto: GO && now() - GO < 60 }; GO = 0;
    if (T.sugar) { const p = parts(); T.b0 = bowl ? bowl.getWorldPosition(new THREE.Vector3()) : base.clone().addScaledVector(r, .2); T.b1 = t.clone().addScaledVector(d, port0() ? -.05 : -.15).addScaledVector(r, port0() ? .135 : .2).setY(y); T.l1 = t.clone().addScaledVector(d, port0() ? -.31 : -.29).addScaledVector(r, port0() ? .115 : .15).setY(y); g.add(p.body, p.lid, p.cube, p.spoon, p.ring); p.cube.visible = p.spoon.visible = false; p.ring.material.opacity = 0; if (bowl) bowl.visible = false; }
    g.traverse(o => { o.userData.deco = true; }); W.boxBright && boxBright(g); b.S.add(g); if (eat()) T.phase = 'eat'; hudUpd(); };
  const leave = () => { if (!T || T.out) return; T.out = now(); if (eat()) { EAT = null; try { qa100Tag(); } catch (e) {} } try { refreshMe(); } catch (e) {} hudUpd(); };
  const gone = () => { const t = T; T = null; t.g.parent && t.g.parent.remove(t.g); if (t.bowl) t.bowl.visible = true; const b = X(); b.P.visible = true; b.C.fov = 60; b.C.updateProjectionMatrix(); hudUpd(); };
  const begin = () => { if (!T) return; T.phase = 'eat'; T.e0 = now(); if (W.CINE_ORDQ && CINE_ORDQ.state().hand) A.boxEat(); else startEat(0); hudUpd(); };

  Object.assign(A, {
    boxTableGo() { const a = seat(); if (!a) { toast('지금은 빈 자리가 없어요'); return; } GO = now(); X().goSit(a); hudUpd(); },
    boxSugar() { if (!T || !T.sugar || T.phase !== 'ready' || T.ani || T.n >= MAX) return; T.ani = { k: T.open ? 'cube' : 'lid', t: now() }; hudUpd(); },
    boxStir() { if (!T || T.phase !== 'ready' || T.ani) return; if (T.n) { T.ani = { k: 'stir', t: now() }; hudUpd(); } else begin(); },
    boxTableEat() { if (T && T.phase === 'ready' && !T.ani) begin(); },
    boxTableUp() { leave(); X().standUp(); } });

  const tableCtx = add => { if (T.out) return true; if (T.phase === 'eat') { add('qa341stop', '그만 먹기'); add('boxTableUp', '일어나기'); return true; } if (T.ani) return true;
    if (T.sugar) { if (T.n < MAX) add('boxSugar', T.n ? `설탕 더 넣기 ${T.n}/${MAX}` : '설탕 넣기'); add('boxStir', T.n ? '저어 마시기' : '그냥 마시기'); } else add('boxTableEat', '먹기'); add('boxTableUp', '일어나기'); return true; };

  /* 매 프레임(index.html frame 끝 = 카메라가 정해진 뒤) */
  const cp = new THREE.Vector3(), lk = new THREE.Vector3(), qa = new THREE.Quaternion(), mt = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);
  const frame = () => { const b = X(); if (!b || !W.me || typeof HELD === 'undefined') return; const st = b.sitState(), n = now();
    if (GO && !T && n - GO > 1.2 && !W.boxMoving() && !st) GO = 0;
    if (!T) { if (st && st.dir > 0 && st.k >= 1 && inHand() && !W.ACTOR_SESSION) { const a = b.anchorByName(st.seat), t = a && a.of && tableOf(a.of); if (t && !b.isFading()) enter(a, t, a.of); } if (!T) return; }
    if (!T.out && (!st || st.dir < 0)) leave(); if (!T.out && T.phase === 'ready' && inHand() !== T.it) leave();
    if (!T.out && T.phase === 'eat' && !eat()) { if (HELD.includes(T.it) && !QA115_OFF) { T.phase = 'ready'; T.auto = 0; hudUpd(); } else if (!T.fin) T.fin = n; else if (n - T.fin > .9) leave(); }
    const k = T.out ? 1 - ease((n - T.out) / .45) : ease((n - T.t0) / .7), cr = W.me.userData.carry; if (cr && cr.g) cr.g.visible = !!T.out; if (T.out && n - T.out > .45) { gone(); return; }
    if (T.auto && !(W.boxModal && boxModal()) && !T.sugar && T.phase === 'ready' && n - T.t0 > 1) { T.auto = 0; begin(); }
    /* 시점: 앉은 눈높이에서 테이블을 가까이 */
    const port = innerWidth < innerHeight; cp.copy(T.base).addScaledVector(T.d, port ? -.5 : -.44).setY(T.y + (port ? .5 : .4)); lk.copy(T.base).addScaledVector(T.d, .05).addScaledVector(T.r, T.sugar ? .045 : 0).setY(T.y + .05); mt.lookAt(cp, lk, UP); qa.setFromRotationMatrix(mt); b.C.position.lerp(cp, k); b.C.quaternion.slerp(qa, k); b.C.fov = 60 + ((port ? 52 : 44) - 60) * k; b.C.near = .02; b.C.updateProjectionMatrix(); b.P.visible = k < .45;
    /* 음식: 내려놓기 → 한 모금 / 한 입마다 앞으로 들어 올림 */
    const E = eat(), f = T.food; f.position.copy(T.base); f.position.y += .07 * (1 - ease((n - T.t0) / .45)); let lift = 0; if (T.phase === 'eat' && E && !T.fin) { const c = (n - E.t0) % 3.4; lift = c < .7 ? ease(c / .7) : c < 1.7 ? 1 : 1 - ease((c - 1.7) / .7); }
    const drink = T.sugar || /jus|soda|iced|milk|tea|latte|eau|orange|sirop/.test(T.k); f.position.lerp(lk.copy(b.C.position).addScaledVector(T.d, .2).setY(b.C.position.y - .13 - T.h * .35), lift * .72); f.rotation.x = 0; T.inner.rotation.x = -lift * (drink ? .5 : .16) * -1; f.visible = !T.fin; const left = E ? eatLeft(T.it) : T.it.left == null ? 1 : T.it.left; T.inner.children[0].scale.setScalar(drink ? 1 : 1); if (!drink) T.inner.scale.setScalar((T.q0 = T.q0 || T.inner.scale.x) * (.55 + .45 * left));
    if (!T.sugar) return; const p = V, top = T.y + T.h * .84, mv = ease((n - T.t0 - .25) / .55); p.body.position.lerpVectors(T.b0, T.b1, mv); const A0 = T.ani, u = A0 ? n - A0.t : 0, lidAt = o => { p.lid.position.copy(p.body.position).setY(T.y + .087).lerp(lk.copy(T.l1).setY(T.y), o); p.lid.position.y += Math.sin(o * Math.PI) * .085; p.lid.rotation.z = Math.sin(o * Math.PI) * .35; };
    if (A0 && A0.k === 'lid') { T.open = ease(u / .55); if (u > .6) { T.open = 1; T.ani = { k: 'cube', t: n }; } } else if (T.close) T.open = 1 - ease((n - T.close) / .55); lidAt(T.open);
    if (A0 && A0.k === 'cube') { const v = Math.min(1, u / .6), e = ease(v); p.cube.visible = true; p.cube.position.copy(p.body.position).setY(T.y + .075).lerp(lk.copy(T.base).setY(top), e); p.cube.position.y += Math.sin(v * Math.PI) * .11; p.cube.rotation.set(v * 3, v * 2, 0); if (v === 1) { p.cube.visible = false; T.n++; T.plop = n; T.ani = null; hudUpd(); } }
    if (T.plop) { const v = (n - T.plop) / .7; p.ring.position.copy(T.base).setY(top + .002); p.ring.scale.setScalar(.4 + v * 1.1); p.ring.material.opacity = Math.max(0, .6 * (1 - v)); if (v > 1) T.plop = 0; }
    if (A0 && A0.k === 'stir') { const v = u / 2.6, w = u * 7.4; p.spoon.visible = v < 1; const din = ease(u / .35) * (1 - ease((u - 2.3) / .3)); p.spoon.position.copy(T.base).addScaledVector(T.r, Math.cos(w) * .017).addScaledVector(T.d, Math.sin(w) * .017).setY(top - .035 + (1 - din) * .1); p.spoon.rotation.set(Math.sin(w) * .16 * T.d.z + .22, 0, -Math.cos(w) * .16 - .3); p.ring.position.copy(T.base).setY(top + .002); p.ring.scale.setScalar(.9 + .12 * Math.sin(w)); p.ring.material.opacity = .28 * din; if (!T.close && u > 1.6) T.close = n; if (v >= 1) { p.spoon.visible = false; p.ring.material.opacity = 0; T.ani = null; begin(); } }
  };
  /* 눌러서도: 설탕통 = 설탕 넣기 · 잔/접시 = 저어 마시기/먹기. 가까이 보는 동안 다른 곳 누르기는 무시 */
  const tap = rc => { if (!T) return false; if (T.out) return true; if (T.sugar && rc.intersectObjects([V.body, V.lid], true).length) A.boxSugar(); else if (T.phase === 'ready' && rc.intersectObject(T.food, true).length) T.sugar ? A.boxStir() : A.boxTableEat(); return true; };
  W.boxTable = { frame, tap, need, get on() { return !!T; }, state: () => T && { k: T.k, phase: T.phase, n: T.n, ani: T.ani && T.ani.k, out: !!T.out } };
  const prev = W.boxCtx; W.boxCtx = add => T ? tableCtx(add) : prev(add);
  /* 가방 등 다른 곳에서 카페 메뉴를 먹으려 할 때도 자리로 */
  const se = startEat; W.startEat = function (i) { const it = HELD[i == null ? 0 : i]; if (!T && it && need(it.k)) { const j = HELD.indexOf(it); if (j > 0) { HELD.splice(j, 1); HELD.unshift(it); } QA115_OFF = false; QA88_N = HELD.length; try { closePanel(); } catch (e) {} refreshMe(); A.boxTableGo(); return; } return se.apply(this, arguments); };
})();
