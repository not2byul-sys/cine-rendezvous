/* 12/25 01:46 서인님: 간식을 들고 카페 테이블에 앉으면 테이블에 놓이고, 공중전화처럼 테이블 가까이 보기로 바뀜.
   각설탕을 곁들이는 음료(SUGAR)만 설탕통 뚜껑 열기 → 각설탕 넣기(최대 3) → 젓기 → 마시기. 나머지는 그냥 먹기.
   카페 메뉴는 앉아서 먹음: 서 있으면 「먹기」 대신 「자리에서 먹기」 → 가까운 빈 테이블로 걸어가 앉음(로비 · 2층 · 살롱에서만. 아지트 · 상영관은 그 자리에서 먹기 그대로).
   먹는 시간 · 남은 양 · 가방 기록은 게임의 startEat / eatTick 그대로 쓰고, 여기서는 보이는 모양과 시점만 맡음 */
(() => {
  const W = window, X = () => W.__box, SUGAR = new Set(['espresso', 'creme', 'tea_black', 'tea_mint', 'citron_presse']), MAX = 3, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, now = () => (performance.now() - (W.boxHeld || 0)) / 1000 /* 카드가 떠 있는 동안은 멈춤(overlay.js) */;
  const cafe = k => MENU.cafe.includes(k), inHand = () => !QA115_OFF && HELD.length && !isFlower(HELD[0].k) && (cafe(HELD[0].k) || MENU.shop.includes(HELD[0].k)) /* 12/25 19:07 서인님: 먹는 1인칭은 로비 1층(카페 · 매점) 간식만 */ ? HELD[0] : null, eat = () => typeof EAT !== 'undefined' && EAT && !EAT.cancel ? EAT : null;
  /* 12/26 07:33 서인님 「저 테이블에도 각설탕 · 간식」: 로비 소파 앞 대리석 탁자. 길어서 가운데가 아니라 앉은 자리 바로 앞(spot)을 상차림 가운데로 씀 */
  const LONG = t => t.p.kind === 'table_coffee' && t.p.room === 'lobby', small = t => t.p.kind === 'table_pouf' || t.p.kind === 'table_tea' || LONG(t); /* 12/27 서인님: 살롱 2인 티테이블(지름 .59)도 작은 탁자로 — 접시 · 설탕통을 안쪽으로 */
  const spot = (t, a) => { if (!LONG(t)) return new THREE.Vector3(t.p.x, 0, t.p.z); t.m.updateWorldMatrix(true, false); const v = t.m.worldToLocal(new THREE.Vector3(a.x, t.m.position.y, a.z)), cl = (x, h) => Math.max(-h, Math.min(h, x)); v.set(cl(v.x, Math.max(0, t.c.w / 2 - .31)), 0, cl(v.z, Math.max(0, t.c.d / 2 - .31))); return t.m.localToWorld(v).setY(0); };
  const tableOf = i => { if (!i) return null; const k = i.p.kind === 'chair_thonet' ? 'table_cafe' : i.p.kind === 'sofa_pouf' ? 'table_pouf' : i.p.kind === 'chair_lounge' && i.p.room === 'salon' ? 'table_tea' : /^sofa_(chester[13]|arm_red)$/.test(i.p.kind) && i.p.room === 'lobby' ? 'table_coffee' : ''; return k ? X().ITEMS.find(t => t.p.kind === k && t.p.room === i.p.room && Math.hypot(t.p.x - i.p.x, t.p.z - i.p.z) < (k === 'table_coffee' ? 2.6 : 1.15)) || null : null; }; /* 12/27 서인님: 살롱 chair_lounge(287~290) → table_tea(같은 테이블 .98m, 옆 테이블 2.59m · 1인 열람석 4.79m는 1.15 밖) */
  const zone = () => { const p = X().pos, r = X().roomAt(p.x, p.y + .1, p.z); return r && r.id; }, need = k => cafe(k) && !T && /^(lobby|balcony|salon)$/.test(zone()) && !!seat();
  const seat = () => { const b = X(), L = []; b.ITEMS.forEach(i => { const t = tableOf(i); if (!t) return; b.seatsOf(i).forEach(a => { if (b.TAKEN.has(a.name)) return; const mate = b.ITEMS.some(o => o !== i && tableOf(o) === t && b.seatsOf(o).some(q => b.TAKEN.has(q.name))); L.push({ a, d: Math.hypot(a.x - b.pos.x, a.z - b.pos.z) + (mate ? 6 : 0) + (i.p.kind === 'sofa_pouf' ? 3 : 0) /* 12/25 07:50 서인님: 카페 자리가 없으면 매점 앞 스툴에서 */ + (Math.abs(a.y - b.pos.y) > 1.5 ? 60 : 0) }); }); }); L.sort((p, q) => p.d - q.d); return L[0] && L[0].a; };
  let T = null, GO = 0, V = null, CAM0 = null; const LAST = { p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 60 }; const port0 = () => innerWidth < innerHeight;

  /* 설탕통(로비 물건과 같은 모양 · 뚜껑만 따로) · 각설탕 · 숟가락 */
  const parts = () => { if (V) return V; const M = (c, s, o) => new THREE.MeshPhongMaterial({ color: c, specular: s, shininess: 40, toneMapped: false, ...o }), brass = M(0xb98e50, 0x705134), lip = M(0xecd18c, 0x705134), glass = M(0xfff7df, 0xffffff, { transparent: true, opacity: .3, depthWrite: false, side: THREE.DoubleSide }), white = M(0xf3ead8, 0x14100a, { emissive: 0x2a251c });
    const body = new THREE.Group(), lid = new THREE.Group(), put = (g, geo, m, y, x = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; }, lathe = p => new THREE.LatheGeometry(p.map(([r, y]) => new THREE.Vector2(r, y)), 40);
    put(body, new THREE.CylinderGeometry(.036, .036, .007, 32), brass, .0035); put(body, lathe([[.033, .007], [.044, .019], [.047, .084]]), glass, 0); put(body, new THREE.TorusGeometry(.047, .003, 8, 40), brass, .086).rotation.x = Math.PI / 2; [-1, 1].forEach(s => put(body, new THREE.TorusGeometry(.011, .002, 6, 16), brass, .068, s * .05));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) { const a = j * .9 + i * .41, r = j ? .026 : 0; put(body, new THREE.BoxGeometry(.017, .017, .017), white, .019 + i * .018, r * Math.sin(a), r * Math.cos(a)).rotation.set(.09, a, .08); }
    put(lid, new THREE.CylinderGeometry(.049, .049, .005, 40), brass, .0025); put(lid, lathe([[.045, .005], [.04, .013], [.024, .022], [0, .025]]), glass, 0); put(lid, new THREE.CylinderGeometry(.008, .008, .011, 16), brass, .029); put(lid, new THREE.SphereGeometry(.008, 14, 10), lip, .037);
    const cube = new THREE.Mesh(new THREE.BoxGeometry(.018, .018, .018), white), spoon = new THREE.Group(); put(spoon, new THREE.CylinderGeometry(.0022, .003, .13, 10), brass, .075); const bowl = put(spoon, new THREE.SphereGeometry(.012, 16, 10), brass, .006); bowl.scale.set(.8, 1.15, .32);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.018, .0011, 6, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); ring.rotation.x = Math.PI / 2; return V = { body, lid, cube, spoon, ring }; };

  /* 12/25 04:45 서인님 「양이 조금씩 줄어들게 · 포크나 티스푼을 들고 있게」 ── 남은 양: 음식 = 한쪽부터 잘려 나감, 음료 = 잔 속 높이가 내려감 */
  const isDrink = k => SUGAR.has(k) || /^(allonge|lemon|chocchaud|liegeois|kir|champagne|wine|wwine|vinchaud)$|jus|soda|iced|milk|tea_|latte|eau_|orange|lemonade|sparkling|sirop|citron_presse|coffee|cola|vienna|espresso|creme$/.test(k), portion = (root, dk) => { const inv = new THREE.Matrix4(), M = new THREE.Matrix4(), bx = new THREE.Box3(), tmp = new THREE.Box3(), L = []; root.updateWorldMatrix(true, true); inv.copy(root.matrixWorld).invert(); root.traverse(o => { if (!o.isMesh || !o.visible || o.name === 'grip') return; const x = [].concat(o.material)[0]; if (x.visible === false) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); tmp.copy(o.geometry.boundingBox).applyMatrix4(M.multiplyMatrices(inv, o.matrixWorld)); L.push({ o, x, b: tmp.clone(), s: tmp.getSize(new THREE.Vector3()), p: o.position.clone(), k: o.scale.clone() }); bx.union(tmp); });
    const H = bx.max.y - bx.min.y, W0 = Math.max(bx.max.x - bx.min.x, .01), u = W0 / .32, see = q => q.x.transparent && q.x.opacity < .8, disc = !dk ? [] : L.filter(q => q.s.y < .02 * u && q.s.x > .34 * W0 && q.s.x < .72 * W0 && q.b.min.y > bx.min.y + H * .55 && !q.x.map), jar = dk && L.some(see) && L.find(q => !see(q) && q.s.y > H * .4 && q.s.y < H * .9 && q.s.x > W0 * .5 && q.b.min.y > bx.min.y + .004);
    if (disc.length || jar) { const y0 = disc.length ? Math.min(...disc.map(q => q.b.min.y)) : jar.b.max.y - H * .08, mv = L.filter(q => q !== jar && !see(q) && q.b.min.y >= y0 - H * .1 && q.s.y < H * .4 || see(q) && q.s.y < H * .4), solid = disc.length && disc[0].o.geometry.type === 'CylinderGeometry' /* 속이 찬 잔(게임 모형): 내려가는 대신 안쪽으로 줄어듦 */, deep = disc.length ? solid ? 0 : H * .6 : jar.s.y, sh = solid ? .62 : .42; return { drink: 1, at: 1, set(v) { const e = 1 - v; mv.forEach(q => { q.o.position.y = q.p.y - e * deep; if (disc.includes(q)) { q.o.scale.x = q.k.x * (1 - sh * e); q.o.scale[Math.abs(q.k.z - q.k.x) < 1e-6 ? 'z' : 'x'] = q.k.z * (1 - sh * e); } q.o.visible = v > .04; }); if (jar) { jar.o.scale.y = jar.k.y * Math.max(.02, v); jar.o.position.y = jar.p.y + jar.b.min.y * (1 - Math.max(.02, v)); jar.o.visible = v > .03; } } }; }
    if (dk) return { drink: 1, at: 1, set() {} }; /* 속이 안 보이는 병 · 잔은 자르지 않고 그대로 */
    const pl = new THREE.Plane(), food = L.filter(q => !(q.x.alphaTest > 0) && !(q.s.y < .1 * W0 && q.b.min.y < bx.min.y + .006)), fb = new THREE.Box3(); food.forEach(q => { fb.union(q.b); const c = x => { const n = x.clone(); ['onBeforeCompile', 'customProgramCacheKey'].forEach(k => { if (Object.prototype.hasOwnProperty.call(x, k)) n[k] = x[k]; }); n.userData = { ...x.userData }; n.clippingPlanes = [pl]; n.side = THREE.DoubleSide; n.toneMapped = x.toneMapped; return n; }; q.o.material = Array.isArray(q.o.material) ? q.o.material.map(c) : c(q.o.material); }); X().R.localClippingEnabled = true; if (fb.isEmpty()) fb.copy(bx); const nx = new THREE.Vector3(), pt = new THREE.Vector3(), nm = new THREE.Matrix3(); let cut = 0;
    return { drink: 0, at: 1, set(v) { cut = 1 - v; }, sync() { root.updateWorldMatrix(true, false); pt.set(fb.min.x - .002 + (fb.max.x - fb.min.x + .004) * cut, 0, 0).applyMatrix4(root.matrixWorld); nx.set(1, 0, 0).applyMatrix3(nm.getNormalMatrix(root.matrixWorld)).normalize(); pl.setFromNormalAndCoplanarPoint(nx, pt); }, edge(o) { return o.set(fb.min.x + (fb.max.x - fb.min.x) * Math.min(.92, cut + .04), fb.min.y + (fb.max.y - fb.min.y) * .55, (fb.min.z + fb.max.z) / 2).applyMatrix4(root.matrixWorld); } }; };
  const BITES = 7, stepLeft = v => Math.ceil(Math.max(0, v) * BITES - .001) / BITES, noFork = k => /croi|pain_choc|sable/.test(k), hot = k => SUGAR.has(k);
  /* 손 + 포크 / 티스푼. 끝(원점)이 음식에 닿는 자리, +Y = 손잡이 쪽 */
  const utensil = (fork, hand, bare) => { const g = new THREE.Group(), M = new THREE.MeshPhongMaterial({ color: 0xc9a869, specular: 0xffeec4, shininess: 90, toneMapped: false }), put = (geo, m, x, y, z, rx = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); g.add(o); return o; };
    if (bare) {} else if (fork) { [-1.5, -.5, .5, 1.5].forEach(i => put(new THREE.CylinderGeometry(.0011, .0007, .03, 6), M, i * .0042, .015, 0)); const s = put(new THREE.SphereGeometry(.0095, 16, 10), M, 0, .034, .0005); s.scale.set(1, .72, .24); } else { const s = put(new THREE.SphereGeometry(.0105, 18, 12), M, 0, .012, 0); s.scale.set(.8, 1.2, .3); }
    if (!bare) put(new THREE.CylinderGeometry(.0026, .0018, .12, 10), M, 0, .095, 0), put(new THREE.SphereGeometry(.0042, 10, 8), M, 0, .157, 0).scale.set(1.2, 1, .5);
    if (hand) { const me = W.me, arm = me && me.userData.arms && me.userData.arms[1]; let sleeve = 0x8a2b3a, skin = 0xddbda1; if (arm) { const c = []; arm.traverse(o => { if (o.isMesh && o.visible && o.material && o.material.color) c.push(o); }); if (c[0]) sleeve = c[0].material; const h = c.map(o => { o.geometry.computeBoundingBox(); return [o.geometry.boundingBox.min.y + o.position.y, o]; }).sort((p, q) => p[0] - q[0])[0]; if (h) skin = h[1].material.color.clone(); }
      const S = new THREE.MeshPhongMaterial({ color: skin, emissive: new THREE.Color(skin).multiplyScalar(.2), specular: 0x111111, toneMapped: false }), C = sleeve.isMaterial ? new THREE.MeshPhongMaterial({ color: sleeve.color, map: sleeve.map || null, emissive: sleeve.emissive || 0, emissiveMap: sleeve.emissiveMap || null, specular: 0x111111, toneMapped: false }) : new THREE.MeshPhongMaterial({ color: sleeve, toneMapped: false });
      const h = put(new THREE.SphereGeometry(.026, 24, 18), S, .004, .128, .006); h.scale.set(1, 1.08, .92); const th = put(new THREE.SphereGeometry(.0105, 14, 10), S, -.012, .108, .012); th.scale.set(.85, 1.5, .85); const a = put(new THREE.CylinderGeometry(.036, .028, .16, 24), C, .035, .215, .03, .28, -.34); a.name = 'sleeve'; }
    g.traverse(o => { o.userData.deco = true; }); return g; };
  /* 서서 · 다른 자리에서 먹을 때(3인칭): 들고 있는 것도 조금씩 줄고, 카페 음식이면 반대 손에 포크/티스푼 */
  const HP = new WeakMap(); let TOOL = null; const third = () => { const E = eat(), u = W.me && W.me.userData, cr = u && u.carry, m = E && !T && cr && cr.ms && cr.ms[0]; if (!m) { if (TOOL) { TOOL.parent && TOOL.parent.remove(TOOL); TOOL = null; } return; } let p = HP.get(m); if (!p) { try { p = portion(m, isDrink(E.it.k)); } catch (e) { p = { set() {} }; console.error('portion', e); } HP.set(m, p); } p.set(stepLeft(eatLeft(E.it))); if (m.userData.b) m.scale.setScalar(m.userData.b); if (p.sync) p.sync();
    const k = E.it.k, want = cafe(k) && !(noFork(k) || p.drink && !hot(k)); if (want && u.arms && u.arms[0]) { const arm = u.arms[0]; if (!TOOL) { TOOL = new THREE.Group(); const t = utensil(!p.drink, false); t.scale.setScalar(2.1); t.rotation.set(-1.5, 0, 0); TOOL.add(t); const b = new THREE.Box3(); let lo = 0; arm.children.forEach(c => { if (c.isMesh && c.visible) { c.geometry.computeBoundingBox(); lo = Math.min(lo, c.position.y + c.geometry.boundingBox.min.y); } }); TOOL.position.set(0, lo + .06, .04); t.position.set(0, 0, .2); t.rotation.set(-PI2, 0, 0); arm.add(TOOL); } arm.rotation.x = -1.02 + .16 * Math.sin((now() - E.t0) * 1.85); } };
  const PI2 = Math.PI / 2;
  /* 12/27 서인님 「설탕통을 열 때 유리 뚜껑 여는 소리」: 설탕통 유리 뚜껑이 닫혀 있을 때만 울림(관리자 사운드 슬롯 sugar_lid) */
  const lidOpen = () => { try { W.boxSfx && boxSfx('sugar_lid', .85); } catch (e) {} };

  /* 12/25 05:19 서인님 「테이블을 터치하면 간식 유무와 상관없이 각설탕을 볼 수 있게 · 하나 손으로 집어먹기 · 먹으면 경험 카드」
     B = 간식 없이 설탕통만 가까이 보기, N = 집어 먹는 동작(간식을 올려 둔 동안에도 씀) */
  let B_ = null, N = null, WANT = null; const DISC = ['D14', '커피보다 먼저', '카페 테이블', '각설탕 한 알을 깨물던 순간', '옆자리에서 신문 한 장이 넘어갔다. 나는 그 소리에 맞춰 각설탕을 아작, 깨물었다.'];
  (function add() { const c = W.cineDiscover; if (!c) return setTimeout(add, 500); if (!c.DEF.some(d => d[0] === 'D14')) { c.DEF.push(DISC); c.total = c.DEF.length; } })();
  const bowlOf = t => { let q = null; (t.swap || t.m).traverse(o => { if (o.name === 'sugar') q = o; }); return q; };
  const bowlIn = (a, table) => { const bowl = bowlOf(table); if (!bowl || B_ || T) return false; const b = X(), p = parts(), t = spot(table, a), d = new THREE.Vector3(t.x - a.x, 0, t.z - a.z).normalize(), r = new THREE.Vector3(-d.z, 0, d.x), g = new THREE.Group(), b0 = bowl.getWorldPosition(new THREE.Vector3()); g.add(p.body, p.lid); g.traverse(o => { o.userData.deco = true; }); W.boxBright && boxBright(g); bowl.visible = false; b.S.add(g);
    B_ = { a, table, bowl, g, d, r, y: b0.y, b0, b1: t.clone().addScaledVector(d, small(table) ? -.1 : -.2).addScaledVector(r, port0() ? -.03 : -.05).setY(b0.y), t0: now(), out: 0, open: 0 }; hudUpd(); return true; };
  const bowlOut = () => { if (B_ && !B_.out) { B_.out = now(); if (N) { restoreSugar(); N.g.parent && N.g.parent.remove(N.g); N = null; } hudUpd(); } };
  const nibble = (picked) => { if(directSugar&&B_&&eatenSugar>=3)return; if (N || (T ? T.out || T.ani || T.phase !== 'ready' || !(T.sugar || T.bowl) : !B_ || B_.out)) return; const p = parts(), H = B_ || T; if (T && !T.sugar && !T.lent) { T.lent = 1; T.b0 = T.bowl.getWorldPosition(new THREE.Vector3()); p.body.position.copy(T.b0); T.open = 0; T.bowl.visible = false; T.g.add(p.body, p.lid); [p.body, p.lid].forEach(q => q.traverse(o => { o.userData.deco = true; })); W.boxBright && boxBright(T.g); }
    const piece=directSugar&&B_?(picked||pickSugar(innerWidth/2,innerHeight/2)):null;
    if(directSugar&&B_&&(!piece||!piece.visible))return;
    const g = new THREE.Group(), hand = utensil(false, false, true), cube = (piece||p.cube).clone(); hand.children.forEach(c => { c.position.y -= .096; c.position.z -= .008; }); hand.scale.setScalar(.8); const sl = hand.getObjectByName('sleeve'); if (sl) { sl.position.add(new THREE.Vector3(0, .3, 0).applyQuaternion(sl.quaternion)); sl.scale.y = 4.75; } /* 소매 끝이 화면 안에서 잘려 보이지 않게 길게 */ cube.visible = true; hand.traverse(o => { if (o.isMesh) o.visible = false; }); /* 손은 안 보임 */ g.add(hand, cube); g.traverse(o => { o.userData.deco = true; }); X().S.add(g); N = { g, hand, cube, H, piece, source:piece?.getWorldPosition(new THREE.Vector3()), t: now(), lid: H.open ? 0 : .6, o0: H.open ? 1 : 0 }; if (N.lid) lidOpen(); hudUpd(); };
  const nibTick = n => { if (!N) return;
    if(N.drag){if(N.piece)N.piece.visible=false;N.H.open=1;N.g.visible=true;N.cube.visible=true;N.cube.position.copy(N.drag);return;}
 const p = V, H = N.H, b = X(), u = n - N.t - N.lid, top = NA.copy(p.body.position).setY(p.body.position.y + .078), mouth = NB.copy(b.C.position).addScaledVector(H.d, .2).addScaledVector(H.r, .03).setY(b.C.position.y - .15), rest = NC.copy(top).addScaledVector(H.r, .34).addScaledVector(H.d, -.02).setY(top.y + .05); if (N.lid && u < 0) H.open = Math.max(H.open, ease((u + N.lid) / .55)); else if (N.lid) H.open = 1;
    const h = N.hand; N.g.visible = u > -.1; if (u < .55) h.position.lerpVectors(rest, top, ease(u / .55)); else if (u < .8) h.position.copy(top).setY(top.y - .012 * Math.sin(Math.PI * (u - .55) / .25)); else if (u < 1.75) { const e = ease((u - .8) / .95); h.position.lerpVectors(N.from || top, mouth, e); h.position.y += Math.sin(e * Math.PI) * .03; } else if (u < 2.05) h.position.copy(mouth); else h.position.lerpVectors(mouth, rest, ease((u - 2.05) / .6));
    h.quaternion.setFromUnitVectors(UP, ND.copy(H.r).multiplyScalar(.82).addScaledVector(H.d, -.3).add(NE.set(0, .36, 0)).normalize()); N.cube.visible = u > .6 && u < 1.95; N.cube.position.copy(h.position); N.cube.quaternion.copy(h.quaternion);
    if(N.piece){
      N.piece.visible=u<=.6;
      N.cube.quaternion.copy(N.piece.quaternion);
      if(!N.from&&u>.6&&u<1.23){
        const t=ease((u-.6)/.63);
        N.cube.position.lerpVectors(N.source,top,t);
        N.cube.position.y+=.027*t;
      }else if(!N.from&&u>=1.23&&u<1.95){
        const t=ease((u-1.23)/.72);
        N.cube.position.lerpVectors(top,mouth,t);
        N.cube.position.y+=.027*(1-t)+.018*Math.sin(Math.PI*t);
      }
    }
    if (u > 1.95 && !N.ate) { N.ate = 1; if(N.piece)eatenSugar++; try { if (!(W.boxSfx && boxSfx('sugar_bite', .6))) CinemaAudio.effect('punch_'); } catch (e) {} } if (u > 2.7) { N.g.parent && N.g.parent.remove(N.g); N = null; if (H === T && !T.sugar) T.shut = n; const z = zone(); hudUpd(); try { cineDiscover.award('D14', { place: { lobby: '1층 카페 테이블', balcony: '2층 카페 테이블', salon: '살롱 테이블' }[z] || '카페 테이블' }); } catch (e) { console.error(e); } } };
  const NA = new THREE.Vector3(), NB = new THREE.Vector3(), NC = new THREE.Vector3(), ND = new THREE.Vector3(), NE = new THREE.Vector3();
  const lidOn = (o, b1, l1) => { const p = V; p.lid.position.copy(p.body.position).setY(p.body.position.y + .087).lerp(NE.copy(l1), o); p.lid.position.y += Math.sin(o * Math.PI) * .085; p.lid.rotation.z = Math.sin(o * Math.PI) * .35; };
  const bowlFrame = (b, st, n) => { const H = B_; if (!H.out && st && st.dir > 0 && st.k >= 1 && inHand()) { const a = b.anchorByName(st.seat); if (a && a.of && tableOf(a.of) === H.table) { B_ = null; if (N) { restoreSugar(); N.g.parent && N.g.parent.remove(N.g); N = null; } H.g.parent && H.g.parent.remove(H.g); H.bowl.visible = true; CAM0 = { p: LAST.p.clone(), q: LAST.q.clone(), f: LAST.f, t: n }; enter(a, H.table, a.of, 1); return frame(); } } if (!H.out && (!st || st.dir < 0 || inHand())) bowlOut(); const k = H.out ? 0 : 1; /* 12/25 11:00 서인님 「테이블 · 각설탕을 터치하면 카메라 무빙 없이 컷으로 POV」 */ if (H.out && n - H.out > .02) { B_ = null; H.g.parent && H.g.parent.remove(H.g); H.bowl.visible = true; b.P.visible = true; b.C.fov = 60; b.C.updateProjectionMatrix(); hudUpd(); return; }
    const port = innerWidth < innerHeight, p = V; cp.copy(H.b1).addScaledVector(H.d, port ? -.42 : -.36).setY(H.y + (port ? .4 : .32)); lk.copy(H.b1).addScaledVector(H.r, .03).setY(H.y + .05); mt.lookAt(cp, lk, UP); qa.setFromRotationMatrix(mt); b.C.position.lerp(cp, k); b.C.quaternion.slerp(qa, k); b.C.fov = 60 + ((port ? 52 : 44) - 60) * k; b.C.near = .02; b.C.updateProjectionMatrix(); b.P.visible = k < .45; LAST.p.copy(b.C.position); LAST.q.copy(b.C.quaternion); LAST.f = b.C.fov;
    nibTick(n); p.body.position.lerpVectors(H.b0, H.b1, k); if (H.out) H.open = Math.min(H.open, k); lidOn(H.open, H.b1, ND.copy(p.body.position).addScaledVector(H.r, port ? -.1 : -.13).addScaledVector(H.d, .02)); };
  /* 12/25 06:50 서인님 「가방에 커피가 있는 채로 테이블에 앉으면 버튼으로 물어보기」: 음료 먼저, 없으면 카페 음식 */
  const bagItem = () => { if (T || inHand() || eat()) return null; const L = HELD.filter(x => cafe(x.k) && !isFlower(x.k)); return L.find(x => hot(x.k)) || L.find(x => isDrink(x.k)) || L[0] || null; };
  const atTable = () => { const s = mySeat(); return s && X().sitState().k >= 1 && s.of && tableOf(s.of) ? s : null; };
  const askBag = add => { const it = atTable() && bagItem(); if (it) add('boxBagOut', (IT[it.k] ? IT[it.k][1] : it.k) + ' 꺼내 ' + (isDrink(it.k) ? '마시기' : '먹기')); return !!it; }; let sat = null;
  const mySeat = () => { const st = X().sitState(); return st && st.dir > 0 ? X().anchorByName(st.seat) : null; };
  const sugarTap = (it, pt) => { if (!(/^table_(cafe|pouf|tea)$/.test(it.p.kind) || LONG(it)) || !bowlOf(it) || T || B_ || W.ACTOR_SESSION) return false; const b = X(), s = mySeat(); if (s) { if (!s.of || tableOf(s.of) !== it) return false; if (b.sitState().k >= 1) bowlIn(s, it); else WANT = { it, t: now() }; return true; }
    const L = []; b.ITEMS.forEach(i => { if (tableOf(i) === it) b.seatsOf(i).forEach(a => { if (!b.TAKEN.has(a.name)) L.push(a); }); }); if (!L.length) return false; L.sort((p, q) => Math.hypot(p.x - b.pos.x, p.z - b.pos.z) - Math.hypot(q.x - b.pos.x, q.z - b.pos.z)); b.goSit(L[0]); WANT = { it, t: now() }; return true; };
  const TOOLS = false; /* 12/25 서인님 「POV 에서 손은 안 보여도 됨 · 그냥 간식만 움직임」: 1인칭에서는 포크 · 티스푼도 손도 없이 간식(잔)만 입 쪽으로 */
  const enter = (a, table, chair, from) => { const b = X(), it = inHand(), k = it.k, t = spot(table, a), d = new THREE.Vector3(t.x - a.x, 0, t.z - a.z).normalize(), r = new THREE.Vector3(-d.z, 0, d.x); let bowl = null; const root = table.swap || table.m; root.updateWorldMatrix(true, true); root.traverse(o => { if (o.name === 'sugar') bowl = o; });
    let y; if (bowl) y = bowl.getWorldPosition(new THREE.Vector3()).y; else { const h = new THREE.Raycaster(new THREE.Vector3(t.x, b.pos.y + 2, t.z), new THREE.Vector3(0, -1, 0)).intersectObject(root, true)[0]; y = h ? h.point.y : b.pos.y + .75; }
    const g = new THREE.Group(), food = new THREE.Group(), m = itemMesh(k), gp = m.getObjectByName('grip'); if (gp) gp.parent.remove(gp); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); const bb = new THREE.Box3().setFromObject(m), s = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), q = (s.y > Math.max(s.x, s.z) ? .2 : .18) / Math.max(s.x, s.y, s.z, .01);
    m.position.set(-c.x, -bb.min.y, -c.z); const inner = new THREE.Group(); inner.add(m); inner.scale.setScalar(q); food.add(inner); food.rotation.y = Math.atan2(-d.x, -d.z); const sm = small(table) /* 작은 탁자(지름 .62): 접시 · 설탕통 · 뚜껑을 안쪽으로 */, aside = bowl && !SUGAR.has(k) /* 12/25 09:07 서인님 「간식을 놓으면 각설탕이 안 보여」: 간식은 오른쪽, 설탕통은 왼쪽 뒤로 비켜 둘 다 보이게 */, base = t.clone().addScaledVector(d, sm ? -.14 : -.21).addScaledVector(r, aside ? .05 : 0).setY(y + .001); food.position.copy(base); g.add(food);
    T = { from: from ? 1 : 0, a, it, k, table, g, food, inner, base, d, r, y, h: s.y * q, sugar: SUGAR.has(k), n: 0, open: 0, phase: 'ready', t0: now(), on: 0, out: 0, ani: null, bowl, auto: GO && now() - GO < 60 }; GO = 0;
    const PL = W.boxEatPlay && boxEatPlay.has(k); if (PL && eat()) { EAT = null; try { qa100Tag(); } catch (e) {} } /* 12종은 손으로 하는 미니게임(eat_play.js) */ T.por = PL ? { drink: 1, at: 1, set() {} } : portion(m, isDrink(k)); T.por.set(stepLeft(eatLeft(it))); if (TOOLS && !(noFork(k) || T.por.drink && !T.sugar)) { T.tool = utensil(!T.por.drink, false) /* 12/25 09:07 서인님 「손은 안보여도 돼 · 1인칭 게임처럼」 */; g.add(T.tool); if (!T.por.drink) { let c = 0xd9a862; m.traverse(o => { if (o.isMesh && o.material.color && !o.material.map && !o.material.alphaTest) c = o.material.color; }); T.bit = new THREE.Mesh(new THREE.DodecahedronGeometry(.0125, 0), new THREE.MeshPhongMaterial({ color: c, specular: 0x111111, toneMapped: false })); T.bit.scale.set(1.2, .8, 1); T.bit.visible = false; T.tool.add(T.bit); } }
    if (T.sugar) { const p = parts(); T.b0 = bowl ? bowl.getWorldPosition(new THREE.Vector3()) : base.clone().addScaledVector(r, .2); T.b1 = t.clone().addScaledVector(d, sm ? -.03 : port0() ? -.05 : -.15).addScaledVector(r, sm ? (port0() ? .14 : .18) : port0() ? .135 : .2).setY(y); T.l1 = t.clone().addScaledVector(d, sm ? -.19 : port0() ? -.31 : -.29).addScaledVector(r, sm ? .14 : port0() ? .115 : .15).setY(y); g.add(p.body, p.lid, p.cube, p.spoon, p.ring); p.cube.visible = p.spoon.visible = false; p.ring.material.opacity = 0; if (bowl) bowl.visible = false; }
    else if (aside) { const p = parts(); T.lent = 1; T.b0 = bowl.getWorldPosition(new THREE.Vector3()); T.b1 = t.clone().addScaledVector(d, port0() ? sm ? .1 : .06 : sm ? .04 : -.02).addScaledVector(r, port0() ? -.095 : sm ? -.17 : -.2).setY(y); p.body.position.copy(T.b0); bowl.visible = false; g.add(p.body, p.lid); }
    g.traverse(o => { o.userData.deco = true; }); W.boxBright && boxBright(g); b.S.add(g); if (eat()) T.phase = 'eat';
    if (PL) try { const S = T; S.auto = 0; S.play = boxEatPlay.start({ t: S, parts, utensil, cam: b.C, canvas: b.R.domElement, live: () => T === S && !S.out && S.phase === 'ready' && !N && !(W.boxModal && boxModal()) && !W.boxFreeze, hint: tell, tip: () => { TIP = !TIP; }, changed: () => hudUpd(), lid: v => { S.lidTo = v; if (v && !S.lidSnd) { S.lidSnd = 1; lidOpen(); } else if (!v) S.lidSnd = 0; }, ateSugar: sugarCard,
      finish: () => { try { boxEatPlay.done && boxEatPlay.done(k); } catch (e) {} S.fining = 1; begin(); S.fining = 0; if (eat()) { EAT.it.left = .001; EAT.until = 0; } } }); food.visible = false; g.add(S.play.G); if (S.tool) S.tool.visible = false; } catch (e) { console.error('eat_play', e); T.play = null; T.por = portion(m, isDrink(k)); }
    hudUpd(); };
  /* 다음에 할 일을 한 줄로(공통 알림 모양). 가까이 보기를 나가면 사라짐 */
  let tellEl = null; const tell = s => { if (!tellEl) { tellEl = document.createElement('div'); tellEl.id = 'bxEatTell'; tellEl.className = 'cine-notice-toast'; tellEl.setAttribute('role', 'status'); tellEl.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:calc(max(12px,env(safe-area-inset-top)) + 52px);bottom:auto;z-index:38;pointer-events:none'; const q = document.createElement('span'); q.className = 'cine-notice-toast__text'; tellEl.append(q); document.body.appendChild(tellEl); } tellEl.hidden = !s; tellEl.style.display = s ? '' : 'none'; if (s) tellEl.firstChild.textContent = s; };
  const sugarCard = () => { const z = zone(); try { cineDiscover.award('D14', { place: { lobby: '1층 카페 테이블', balcony: '2층 카페 테이블', salon: '살롱 테이블' }[z] || '카페 테이블' }); } catch (e) { console.error(e); } };
  const leave = () => { if (!T || T.out) return; T.out = now(); if (eat()) { EAT = null; try { qa100Tag(); } catch (e) {} } try { refreshMe(); } catch (e) {} hudUpd(); };
  const gone = () => { const t = T; T = null; if (t.play) { t.play.end(); tell(''); } if (N) { restoreSugar(); N.g.parent && N.g.parent.remove(N.g); N = null; } t.g.parent && t.g.parent.remove(t.g); if (t.bowl) t.bowl.visible = true; const b = X(); b.P.visible = true; b.C.fov = 60; b.C.updateProjectionMatrix(); hudUpd(); };
  const begin = () => { if (!T) return; T.phase = 'eat'; T.e0 = now(); if (W.CINE_ORDQ && CINE_ORDQ.state().hand) A.boxEat(); else startEat(0); hudUpd(); };

  Object.assign(A, {
    boxBarDrink() { const b = X(); if (!b) return; BAR = null; stowForBar(); const st = b.sitState();
      if (st && st.dir > 0) { if (/^seat_\d+@barstool_salon_/.test(st.seat || '')) { BARGO = { seat: st.seat, t: now() }; hudUpd(); return; } b.standUp(); hudUpd(); setTimeout(() => { const a2 = barSeat(); a2 ? sitAtBar(a2) : barNoSeat(); }, 380); return; }
      const a = barSeat(); a ? sitAtBar(a) : barNoSeat(); },
    boxBagOut() { const it = bagItem(); if (!it) return; const i = HELD.indexOf(it); HELD.splice(i, 1); HELD.unshift(it); QA115_OFF = false; QA88_N = HELD.length; WANT = null; refreshMe(); hudUpd(); },
    boxNib() { nibble(); }, boxPlayGo() { if (T && T.play && !T.out && T.phase === 'ready' && !N) T.play.go(); }, boxNibOut() { bowlOut(); }, boxNibUp() { bowlOut(); X().standUp(); },
    boxTableGo() { const a = seat(); if (!a) { toast('지금은 빈 자리가 없어요'); return; } GO = now(); X().goSit(a); hudUpd(); },
    boxSugar() { if (N || !T || T.play || !T.sugar || T.phase !== 'ready' || T.ani || T.n >= MAX) return; T.ani = { k: T.open ? 'cube' : 'lid', t: now() }; hudUpd(); },
    boxStir() { if (N || !T || T.play || T.phase !== 'ready' || T.ani) return; if (T.n) { T.ani = { k: 'stir', t: now() }; hudUpd(); } else begin(); },
    boxTableEat() { if (T && !T.play && !N && T.phase === 'ready' && !T.ani) begin(); },
    boxEatDone() { const E = eat(); if (!E || !T || T.out) return; E.it.left = 0; E.until = 0; hudUpd(); }, boxSkip() { skip(); },
    boxTableUp() { leave(); X().standUp(); } });

  const tableCtx = add => { if (T.out) return true; if (T.play) { if (T.phase === 'ready' && !N) { add('boxPlayGo', T.play.auto ? (isDrink(T.k) ? '그만 마시기' : '그만 먹기') : isDrink(T.k) ? '마시기' : '먹기'); add('boxTableUp', '일어나기'); } return true; } if (T.phase === 'eat') { add('boxEatDone', isDrink(T.k) ? '다 마시기' : '다 먹기'); add('qa341stop', '그만 먹기'); add('boxTableUp', '일어나기'); return true; } if (T.ani || N) { add('boxSkip', '건너뛰기'); return true; }
    if (T.sugar) { if (T.n < MAX) add('boxSugar', T.n ? `설탕 더 넣기 ${T.n}/${MAX}` : '설탕 넣기'); add('boxStir', T.n ? '저어 마시기' : '그냥 마시기'); } else add('boxTableEat', isDrink(T.k) ? '마시기' : '먹기'); add('boxTableUp', '일어나기'); return true; };

  /* 12/27 서인님 「여기 와인바를 터치하면 가방에 넣기가 아니라 바에서 마시기 버튼으로 · 손에 무언가 들고 있으면 '잠시 손에 든 간식을 가방에 넣었어요.' 알림 후 바에 앉아 와인을 마시게」: 살롱 와인 바를 누르면 고른 것으로 기억 → 액션바 「바에서 마시기」 → 손에 든 것 가방으로 · 빈 스툴에 앉아 레드 와인 마시기. 다른 곳을 누르거나 멀어지면 선택 해제 */
  let BAR = null, BARGO = 0; const WINE = 'wine', BAR_NEAR = 7;
  const barItem = () => X().ITEMS.find(i => i.p.kind === 'bar_salon' && i.p.room === 'salon') || null;
  const barTap = rc => { if (zone() !== 'salon' || T || B_) return false; const bar = barItem(); if (bar) { const h = rc.intersectObject(bar.m, false)[0]; if (h && h.distance <= BAR_NEAR) { if (!BAR || BAR.it !== bar) { BAR = { it: bar, t: now() }; hudUpd(); } return true; } } if (BAR) { BAR = null; hudUpd(); } return false; };
  const barSeat = () => { const b = X(); let best = null, bd = 1e9; b.ITEMS.forEach(i => { if (i.p.kind !== 'barstool_salon' || i.p.room !== 'salon') return; b.seatsOf(i).forEach(a => { if (b.TAKEN.has(a.name)) return; const d = Math.hypot(a.x - b.pos.x, a.z - b.pos.z); if (d < bd) { bd = d; best = a; } }); }); return best; };
  const stowForBar = () => { const eating = typeof EAT !== 'undefined' && EAT && !EAT.cancel ? EAT : null, held = typeof HELD !== 'undefined' && HELD.length && !QA115_OFF; if (!eating && !held) return false;
    if (eating) { EAT.cancel = 1; EAT.until = 0; }
    if (typeof HELD !== 'undefined' && HELD.length) { QA115_OFF = true; QA88_N = Math.max(QA88_N, HELD.length); }
    try { W.boxHandFree && boxHandFree(); } catch (e) {}
    try { refreshMe(); } catch (e) {} hudUpd();
    try { toast('잠시 손에 든 간식을 가방에 넣었어요.'); } catch (e) {}
    return true; };
  const pourWine = () => { if (typeof HELD === 'undefined' || typeof EAT === 'undefined' || !W.me) return; const i = HELD.findIndex(x => x.k === WINE && x.__bar); if (i > 0) HELD.unshift(HELD.splice(i, 1)[0]); else if (i < 0) HELD.unshift({ k: WINE, __bar: 1 });
    QA115_OFF = false; QA88_N = HELD.length; refreshMe(); startEat(0); hudUpd(); };
  const sitAtBar = a => { BARGO = { seat: a.name, t: now() }; X().goSit(a); hudUpd(); };
  const barNoSeat = () => { try { toast('지금은 바에 빈 자리가 없어요'); } catch (e) {} hudUpd(); };
  /* 매 프레임(index.html frame 끝 = 카메라가 정해진 뒤) */
  const TA = new THREE.Vector3(), TB = new THREE.Vector3(), TC = new THREE.Vector3(), cp = new THREE.Vector3(), lk = new THREE.Vector3(), qa = new THREE.Quaternion(), mt = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);
  const frame = () => { const b = X(); if (!b || !W.me || typeof HELD === 'undefined') return; const st = b.sitState(), n = now();
    if (GO && !T && n - GO > 1.2 && !W.boxMoving() && !st) GO = 0;
    if (BAR && (n - BAR.t > 120 || zone() !== 'salon' || !BAR.it || Math.hypot(b.pos.x - BAR.it.p.x, b.pos.z - BAR.it.p.z) > BAR_NEAR || T || B_)) { BAR = null; hudUpd(); }
    if (BARGO) { if (st && st.dir > 0 && st.k >= 1 && st.seat === BARGO.seat) { BARGO = 0; pourWine(); } else if (n - BARGO.t > 45) BARGO = 0; }
    { const s = atTable(), k = s ? s.name : null; if (k !== sat) { sat = k; hudUpd(); } }
    if (WANT && n - WANT.t > 60) WANT = null; if (B_) { bowlFrame(b, st, n); return; } if (WANT && !T && st && st.dir > 0 && st.k >= 1 && !b.isFading() && !inHand()) { const a = b.anchorByName(st.seat), w = WANT; WANT = null; if (a && a.of && tableOf(a.of) === w.it && bowlIn(a, w.it)) return; }
    if (!T) { if (st && st.dir > 0 && st.k >= 1 && inHand() && !W.ACTOR_SESSION) { const a = b.anchorByName(st.seat), t = a && a.of && tableOf(a.of); if (t && !b.isFading()) enter(a, t, a.of); } if (!T) { try { third(); } catch (e) { console.error(e); } return; } }
    if (!T.out && (!st || st.dir < 0)) leave(); if (!T.out && T.phase === 'ready' && inHand() !== T.it) { /* 12/25 09:07 서인님 「음식을 바꿔 먹을 때 줌아웃됐다가 다시 줌인되는 게 정신없어」: 가까이 본 채로 음식만 바꿔 놓음 */
      const a = b.anchorByName(st.seat), t = a && a.of && tableOf(a.of); if (inHand() && t === T.table) { const o = T; T = null; if (o.play) { o.play.end(); tell(''); } CAM0 = null; if (N) { restoreSugar(); N.g.parent && N.g.parent.remove(N.g); N = null; } o.g.parent && o.g.parent.remove(o.g); if (o.bowl) o.bowl.visible = true; enter(a, t, a.of, 1); }
      else if (!inHand() && n - (T.miss = T.miss || n) < .9) {} else leave(); } else if (T) T.miss = 0;
    if (!T.out && T.phase === 'eat' && !eat()) { if (HELD.includes(T.it) && !QA115_OFF) { T.phase = 'ready'; T.auto = 0; hudUpd(); } else if (!T.fin) T.fin = n; else if (n - T.fin > .9) leave(); }
    const k = T.out ? 0 : 1 /* 11:00: 컷으로 전환(돌아올 때도) */, cr = W.me.userData.carry; if (cr && cr.g) cr.g.visible = !!T.out; if (T.out && n - T.out > .02) { gone(); return; }
    if (T.auto && !(W.boxModal && boxModal()) && !T.sugar && T.phase === 'ready' && n - T.t0 > 1) { T.auto = 0; begin(); }
    /* 시점: 앉은 눈높이에서 테이블을 가까이 */
    const port = innerWidth < innerHeight; cp.copy(T.base).addScaledVector(T.d, port ? -.5 : -.44).setY(T.y + (port ? .5 : .4)); lk.copy(T.base).addScaledVector(T.d, .05).addScaledVector(T.r, T.sugar ? .045 : T.b1 ? .012 : 0).setY(T.y + .05); mt.lookAt(cp, lk, UP); qa.setFromRotationMatrix(mt); b.C.position.lerp(cp, k); b.C.quaternion.slerp(qa, k); b.C.fov = 60 + ((port ? T.b1 ? 58 : 52 : 44) - 60) * k; if (CAM0) { const e = ease((n - CAM0.t) / .45); if (e >= 1) CAM0 = null; else { b.C.position.lerpVectors(CAM0.p, cp, e); b.C.quaternion.copy(CAM0.q).slerp(qa, e); b.C.fov = CAM0.f + (b.C.fov - CAM0.f) * e; } } b.C.near = .02; b.C.updateProjectionMatrix(); b.P.visible = k < .45;
    /* 음식: 내려놓기 → 한 모금 / 한 입마다 앞으로 들어 올림 */
    third(); const E = eat(), f = T.food; f.position.copy(T.base); f.position.y += .07 * (1 - ease((n - T.t0) / .45)); let lift = 0; if (T.phase === 'eat' && E && !T.fin) { const c = (n - E.t0) % 3.4; lift = c < .7 ? ease(c / .7) : c < 1.7 ? 1 : 1 - ease((c - 1.7) / .7); }
    const drink = isDrink(T.k); f.position.lerp(lk.copy(b.C.position).addScaledVector(T.d, .2).setY(b.C.position.y - .13 - T.h * .35), lift * .72); f.rotation.x = 0; T.inner.rotation.x = -lift * (drink ? .5 : .16) * -1; f.visible = !T.fin; const left = E ? eatLeft(T.it) : T.it.left == null ? 1 : T.it.left; const cyc = E && T.phase === 'eat' && !T.fin ? (n - E.t0) % 3.4 : -1, forked = T.tool && !T.por.drink;
    /* 한 입(모금)에 한 조각씩: 포크가 닿는 순간 / 잔을 기울이는 순간 줄어듦 */ const tgt = stepLeft(left); if (T.lv == null) T.lv = tgt; if (cyc < 0 || T.lv - tgt > 1.6 / BITES || cyc > .8 && cyc < 1.6) T.want = tgt; T.lv += ((T.want == null ? T.lv : T.want) - T.lv) * Math.min(1, .22); if (T.fin) T.lv = 0; T.por.set(T.lv);
    if (forked) { if (forked) { f.position.copy(T.base); f.position.y += .07 * (1 - ease((n - T.t0) / .45)); T.inner.rotation.x = 0; } } f.updateWorldMatrix(true, true); if (T.por.sync) T.por.sync();
    if (T.tool) { const t = T.tool, show = T.out ? 0 : ease((n - T.t0 - .3) / .5), rest = TA.copy(T.base).addScaledVector(T.r, .15).addScaledVector(T.d, -.03).setY(T.y + .045), tip = TB; t.visible = !(T.ani && T.ani.k === 'stir'); let busy = 0;
      if (forked) { T.por.edge(tip); const mouth = TC.copy(b.C.position).addScaledVector(T.d, .17).setY(b.C.position.y - .085); if (cyc < 0) t.position.copy(rest); else if (cyc < .7) t.position.lerpVectors(rest, tip, ease(cyc / .7)); else if (cyc < .95) t.position.copy(tip).setY(tip.y - .012 * ease((cyc - .7) / .25)); else if (cyc < 1.75) t.position.lerpVectors(tip, mouth, ease((cyc - .95) / .8)); else if (cyc < 2) t.position.copy(mouth); else t.position.lerpVectors(mouth, rest, ease((cyc - 2) / .9)); T.bit.visible = cyc > .85 && cyc < 1.85; T.bit.position.set(0, .012, .004); busy = cyc >= 0 ? Math.sin(Math.PI * Math.min(1, cyc / 2.9)) : 0; }
      else { const cup = TB.copy(T.base).setY(T.y + T.h * .8), c = cyc < 0 ? 9 : cyc, dip = c > 2.3 && c < 3.3 ? Math.sin(Math.PI * (c - 2.3)) : 0; t.position.lerpVectors(rest, cup, ease(dip)); if (dip > .6) { t.position.x += Math.cos(n * 9) * .008; t.position.z += Math.sin(n * 9) * .008; } }
      t.position.y += .12 * (1 - show); TA.copy(T.r).multiplyScalar(.62).addScaledVector(T.d, -.5 + .12 * busy).add(TC.set(0, .62, 0)).normalize(); t.quaternion.setFromUnitVectors(UP, TA); }
    if (!T.sugar) { if (T.lent) { if (T.b1) V.body.position.lerpVectors(T.b0, T.b1, T.from ? 1 : ease((n - T.t0 - .1) / .55)); nibTick(n); if (T.shut) T.open = 1 - ease((n - T.shut) / .5); if (T.shut && n - T.shut > .5) { T.shut = 0; T.open = 0; } lidOn(T.open, T.b0, ND.copy(V.body.position).addScaledVector(T.r, T.b1 ? .03 : .11).addScaledVector(T.d, T.b1 ? .115 : 0)); } return; } nibTick(n); const p = V, top = T.y + T.h * .84, mv = ease((n - T.t0 - .25) / .55); p.body.position.lerpVectors(T.b0, T.b1, mv); const A0 = T.ani, u = A0 ? n - A0.t : 0, lidAt = o => { p.lid.position.copy(p.body.position).setY(T.y + .087).lerp(lk.copy(T.l1).setY(T.y), o); p.lid.position.y += Math.sin(o * Math.PI) * .085; p.lid.rotation.z = Math.sin(o * Math.PI) * .35; };
    if (A0 && A0.k === 'lid') { if (!A0.snd) { A0.snd = 1; lidOpen(); } T.open = ease(u / .55); if (u > .6) { T.open = 1; T.ani = { k: 'cube', t: n }; } } else if (T.close) T.open = 1 - ease((n - T.close) / .55); if (T.play && !N) T.open += ((T.lidTo || 0) - T.open) * .16; lidAt(T.open);
    if (A0 && A0.k === 'cube') { const v = Math.min(1, u / .6), e = ease(v); p.cube.visible = true; p.cube.position.copy(p.body.position).setY(T.y + .075).lerp(lk.copy(T.base).setY(top), e); p.cube.position.y += Math.sin(v * Math.PI) * .11; p.cube.rotation.set(v * 3, v * 2, 0); if (v === 1) { p.cube.visible = false; T.n++; T.plop = n; T.ani = null; hudUpd(); } }
    if (T.plop) { const v = (n - T.plop) / .7; p.ring.position.copy(T.base).setY(top + .002); p.ring.scale.setScalar(.4 + v * 1.1); p.ring.material.opacity = Math.max(0, .6 * (1 - v)); if (v > 1) T.plop = 0; }
    if (A0 && A0.k === 'stir') { const v = u / 2.6, w = u * 7.4; p.spoon.visible = v < 1; const din = ease(u / .35) * (1 - ease((u - 2.3) / .3)); p.spoon.position.copy(T.base).addScaledVector(T.r, Math.cos(w) * .017).addScaledVector(T.d, Math.sin(w) * .017).setY(top - .035 + (1 - din) * .1); p.spoon.rotation.set(Math.sin(w) * .16 * T.d.z + .22, 0, -Math.cos(w) * .16 - .3); p.ring.position.copy(T.base).setY(top + .002); p.ring.scale.setScalar(.9 + .12 * Math.sin(w)); p.ring.material.opacity = .28 * din; if (!T.close && u > 1.6) T.close = n; if (v >= 1) { p.spoon.visible = false; p.ring.material.opacity = 0; T.ani = null; begin(); } }
  };
  /* 눌러서도: 설탕통 = 설탕 넣기 · 잔/접시 = 저어 마시기/먹기. 가까이 보는 동안 다른 곳 누르기는 무시 */
  const skip = () => { const n = now(); if (N) { if (n - N.t > .2) { N.t = n - 3 - N.lid; hudUpd(); } return true; } const a = T && T.ani; if (!a) return false; if (n - a.t > .15) { if (a.k === 'stir') T.ani.t = n - 2.8; else if (a.k === 'lid') { T.open = 1; T.ani = { k: 'cube', t: n - .8 }; } else T.ani.t = n - .8; hudUpd(); } return true; };
  const tap = rc => { if (B_) { if (!B_.out && !skip() && !rc.intersectObjects([V.body, V.lid], true).length) bowlOut(); return true; } if (!T) return barTap(rc); if (T.out) return true; if (skip()) return true; if (T.play && T.sugar) { TIP = false; return true; } const jar = T.sugar || T.lent ? [V.body, V.lid] : T.bowl ? [T.bowl] : [], onJar = T.phase === 'ready' && !T.ani && jar.length && rc.intersectObjects(jar, true).length > 0; TIP = onJar && !TIP; if (onJar || T.play) return true; if (T.phase === 'ready' && rc.intersectObject(T.food, true).length) T.sugar ? A.boxStir() : A.boxTableEat(); return true; };
  /* 12/25 18:44 서인님 「각설탕을 터치하면 각설탕 위치에 액션 버튼(각설탕 먹기)」: 아래 액션 바에는 두지 않고 설탕통 바로 위에 띄움. 버튼 모양 = 공통 부품(HUD / Action) */
  const querySugar=new URLSearchParams(location.search);
  const directSugar=querySugar.get('admin')==='1'&&querySugar.get('pov')==='sugar'&&querySugar.get('ux')==='play';
  let eatenSugar=0;
  function pickSugar(x,y){
    const cam=X().C;
    cam.updateMatrixWorld();V.body.updateMatrixWorld(true);
    const pieces=V.body.children.filter(o=>o.visible&&o.geometry?.type==='BoxGeometry');
    const ray=new THREE.Raycaster();
    ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},cam);
    const hit=ray.intersectObjects(pieces,false)[0];
    if(hit)return hit.object;
    // Between cubes or on the lid: use the nearest visible projected centre.
    let best,dist=Infinity;
    for(const o of pieces){
      const p=o.getWorldPosition(new THREE.Vector3()).project(cam);
      const d=Math.hypot((1+p.x)*innerWidth/2-x,(1-p.y)*innerHeight/2-y);
      if(d<dist){best=o;dist=d}
    }
    return best;
  }
  function restoreSugar(){
    if(N?.piece&&!N.ate)N.piece.visible=true;
  }
  let hitSugar, grip, tasted=false;
  function sugarPoint(){
    if(!directSugar)return;
    if(eatenSugar>=3||!B_||B_.out||W.boxModal?.()||N&&!N.drag){
      if(hitSugar)hitSugar.hidden=true;
      if(!B_){grip=null;tasted=false}
      return;
    }
    const cam=X().C;
    if(!hitSugar){
      const style=document.createElement('style');
      style.textContent=`
#sugarReach{position:fixed;z-index:39;border:0;padding:0;background:transparent;border-radius:46%;transform:translate(-50%,-50%);display:grid;place-items:center;cursor:grab;touch-action:none;pointer-events:auto;-webkit-tap-highlight-color:transparent}
#sugarReach[hidden]{display:none!important}
#sugarReach:before,#sugarReach:after{content:'';position:absolute;box-sizing:border-box;border:1px solid #f1dfb78a;border-radius:50%;width:22px;height:22px;box-shadow:0 0 9px #76552b25;transition:transform .22s}
#sugarReach:before{background:radial-gradient(circle,#f7e7c7a8 0 2px,#8d724a22 4px,transparent 10px)}
#sugarReach:after{animation:sugarRipple 2.6s ease-out infinite}
@keyframes sugarRipple{from{transform:scale(.82);opacity:.56}to{transform:scale(2.35);opacity:0}}
#sugarReach:is(:hover,:focus-visible):before{transform:scale(1.10)}
#sugarReach span{position:absolute;bottom:calc(50% + 32px);padding:9px 17px;border-radius:24px;background:#201318e8;color:#fff3df;font:500 14px/20px var(--type-family-ui,sans-serif);white-space:nowrap;opacity:0;transition:opacity .16s;pointer-events:none}
#sugarReach:is(:hover,:focus-visible) span{opacity:1}
#sugarReach:active{cursor:grabbing}
#sugarReach.dragging{opacity:0}
@media(prefers-reduced-motion:reduce){#sugarReach:after{animation:none}}`;
      document.head.append(style);
      const h=hitSugar=document.createElement('button');h.type='button';h.id='sugarReach';
      h.innerHTML='<span>각설탕 먹기</span>';document.body.append(h);
      for(const ev of ['mousedown','mouseup','touchstart','touchend','pointerdown','pointerup','pointermove','click'])h.addEventListener(ev,e=>e.stopPropagation());
      h.onpointerdown=e=>{if(!e.isPrimary||e.button!==0||N)return;grip={piece:pickSugar(e.clientX,e.clientY),id:e.pointerId,x:e.clientX,y:e.clientY};h.setPointerCapture(e.pointerId)};
      h.onpointermove=e=>{
        if(!grip||grip.id!==e.pointerId||!B_)return;
        if(!N&&Math.hypot(e.clientX-grip.x,e.clientY-grip.y)>6){
          nibble(grip.piece);if(!N)return;N.piece.visible=false;
          N.drag=V.body.position.clone();N.drag.y+=.09;grip.depth=N.drag.clone().project(X().C).z;h.classList.add('dragging');
        }
        if(N?.drag)N.drag.set(e.clientX/innerWidth*2-1,1-2*e.clientY/innerHeight,grip.depth).unproject(X().C);
      };
      const end=(e,cancel)=>{
        if(!grip||grip.id!==e.pointerId)return;
        const picked=grip.piece;grip=null;h.classList.remove('dragging');
        if(N?.drag){
          if(cancel){restoreSugar();N.g.parent?.remove(N.g);N=null;hudUpd();return}
          N.from=N.drag;N.drag=null;N.t=now()-N.lid-.8;
        }else if(!cancel&&!N)nibble(picked);
        if(N){h.hidden=true;tasted=true}
      };
      h.onpointerup=e=>end(e,false);h.onlostpointercapture=h.onpointercancel=e=>end(e,true);
      h.onclick=e=>{if(!e.detail&&!N&&B_){nibble();tasted=true;h.hidden=true}};
    }
    if(N?.drag)return;
    cam.updateMatrixWorld();
    const pt=tipP.copy(V.body.position);pt.y+=.052;
    const depth=Math.abs(pt.applyMatrix4(cam.matrixWorldInverse).z);
    pt.applyMatrix4(cam.projectionMatrix);
    const scale=innerHeight*cam.projectionMatrix.elements[5]/(2*Math.max(.01,depth));
    hitSugar.hidden=false;
    const title=tasted?'한 알 더 먹기':'각설탕 먹기';
    if(hitSugar.firstChild.textContent!==title)hitSugar.firstChild.textContent=title;
    Object.assign(hitSugar.style,{left:((1+pt.x)*innerWidth/2)+'px',top:((1-pt.y)*innerHeight/2)+'px',width:Math.max(60,.104*scale)+'px',height:Math.max(68,.136*scale)+'px'});
  }
  let TIP = false, tipEl = null; const tipP = new THREE.Vector3(); const tip = () => { sugarPoint(); if (!T && !B_) TIP = false; const on = !N && !(W.boxModal && boxModal()) && (B_ ? !B_.out && now() - B_.t0 > .3 : TIP && T && !T.out && T.phase === 'ready' && !T.ani);
    if (!on) { if (tipEl) tipEl.hidden = true; return; } if (!tipEl) { tipEl = document.createElement('button'); tipEl.type = 'button'; tipEl.id = 'bxSugarTip'; tipEl.className = 'cine-hud-action'; tipEl.dataset.style = 'liquid'; tipEl.dataset.size = 'medium'; tipEl.textContent = '각설탕 먹기'; tipEl.style.cssText = 'position:fixed;left:0;top:0;z-index:38;margin:0'; tipEl.addEventListener('click', e => { e.stopPropagation(); TIP = false; T && T.play && T.play.jar() ? T.play.sugarIn() : nibble(); }); document.body.appendChild(tipEl); }
    { const tx = T && T.play && T.play.jar() ? T.play.coffee ? '커피에 넣기' : '음료에 넣기' : '각설탕 먹기'; /* 12/25 20:12 서인님: 설탕을 타는 음료면 넣기, 아니면 먹기 */ if (tipEl.textContent !== tx) tipEl.textContent = tx; }
    tipEl.hidden = false; const b = X(); if (T && !T.sugar && !T.lent) T.bowl.getWorldPosition(tipP); else tipP.copy(V.body.position); tipP.y += .125; b.C.updateMatrixWorld(); tipP.project(b.C); const w = tipEl.offsetWidth, h = tipEl.offsetHeight, x = Math.max(8, Math.min(innerWidth - w - 8, (tipP.x + 1) / 2 * innerWidth - w / 2)), y = Math.max(8, (1 - tipP.y) / 2 * innerHeight - h); tipEl.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; };
  W.boxTable = { frame() { frame(); if (T && T.play && !T.out) { T.food.visible = false; if (T.fin) { T.play.G.visible = false; tell(''); } else T.play.frame(now()); if (W.boxModal && boxModal()) tell(''); } tip(); }, play: () => T && T.play, tap, need, sugarTap, bowl: () => B_ && { nib: !!N, full:directSugar&&eatenSugar>=3, open: B_.open }, get on() { return !!T || !!B_; }, state: () => T && { drink: T.por.drink, tool: !!T.tool, bowl: !!T.bowl, k: T.k, phase: T.phase, n: T.n, ani: T.ani && T.ani.k, out: !!T.out } };
  const prev = W.boxCtx; W.boxCtx = add => T ? tableCtx(add) : B_ ? (B_.out || (N ? add('boxSkip', '건너뛰기') : (askBag(add) || add('boxNibOut', directSugar?'그만 먹기':'그만 보기'), add('boxNibUp', '일어나기'))), true) : BAR ? (add('boxBarDrink', '바에서 마시기'), true) : (askBag(add), prev(add));
  /* 가방 등 다른 곳에서 카페 메뉴를 먹으려 할 때도 자리로 */
  const se = startEat; W.startEat = function (i) { if (T && T.play && !T.out && !T.fining && !T.fin && (i == null || HELD[i] === T.it)) return; /* 미니게임 중에는 저절로 먹지 않음 */ const it = HELD[i == null ? 0 : i]; if (!T && it && need(it.k)) { const j = HELD.indexOf(it); if (j > 0) { HELD.splice(j, 1); HELD.unshift(it); } QA115_OFF = false; QA88_N = HELD.length; try { closePanel(); } catch (e) {} refreshMe(); A.boxTableGo(); return; } return se.apply(this, arguments); };
})();
