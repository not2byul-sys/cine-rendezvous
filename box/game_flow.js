/* 12/24 19:40 서인님: ① 매점 · 카페 쟁반(메뉴를 하나씩 올려 줌) ② 매표소 · 맥스 티켓 창(가로 목록 · 여러 장) ③ 상영관에 들어서면 안내원이 랜턴을 들고 와 함께보기 / 혼자보기를 물음.
   불러오는 순서: 게임 코드(game_parts · ui545)와 snack_menu.js 다음 */
(() => {
  const W = window, D = document, B = () => W.boxB, E = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const say1 = (st, t, s = 4) => { try { (typeof sayB === 'function' ? sayB : say)(st, t, s); } catch (e) {} }, name = k => (IT[k] || [])[1] || k;

  /* ---------- ① 쟁반: 주문한 메뉴는 카운터마다 줄을 서고, 맨 앞 하나만 쟁반에 올라온다. 가져가야 다음 것이 올라옴(자동 보관 없음) ---------- */
  const KEY = 'aic.orderQ', V = { shop: 'bar_snack', cafe: 'bar_cafe' }, AT = { shop: ['confiserie', -1.36, .882, -.34, .25], cafe: ['cafe', -1.415, .902, -.34, .2] }, Q = [], TR = {}; let seq = 0, HAND = null, GO = null;
  /* 12/24 22:52 서인님 「10초~5분, 비싼 메뉴일수록 길게」: 가격 데이터가 없어 노션 이용 등급과 손이 가는 정도로 매긴 순서(초) */
  const SEC = { eau_gazeuse: 10, orangeade: 20, dragee: 30, fruitc: 20, caramel_sel: 50, noisette: 40, pastille: 60, nougat: 90, pate_fruit: 180, marron: 300, lemon: 20, reglisse: 20, sucette: 20, bebert: 30, caramel_reglisse: 30, cone: 40, glacier: 40, baton_glace: 40, esquimau: 50,
    espresso: 10, tea_black: 20, tea_mint: 30, creme: 40, jus_orange: 60, citron_presse: 80, croi: 100, pain_choc: 130, eclair: 160, cake: 200, almond_cake: 220, apple_pie: 240, sable: 300, allonge: 30, milk_tea: 50, lemonade: 60, syrup_soda: 40 };
  const prep = k => (SEC[k] || 30) * 1000;
  /* 12/24 23:03 서인님 「등급 표기」: 메뉴 이용 등급 = 노션 간식 테이블(미정은 잠그지 않음). 회원 등급 기능이 아직 없어 지금은 모두 「랑데부」로 봄 → 에투알부터 잠김. 등급이 생기면 cineMyGrade 만 바꾸면 됨 */
  const RANK = ['게스트', '랑데부', '에투알', '에투알 파리'], GR = { /* 12/25 19:07 서인님 「12종만 남기고 나머지는 모두 에투알로 비활성(삭제 안 함)」. 남긴 12종 = 에스프레소 · 크림커피 · 에클레르 · 크루아상(게스트) / 홍차 · 생레몬 워터 · 아몬드 잼 케이크 · 당의과 · 캔디 틴 · 콘 · 에스키모 노르 · 오렌지 탄산(랑데부) */
    tea_black: 1, citron_presse: 1, almond_cake: 1, dragee: 1, pastille: 1, cone: 1, glacier: 1, orangeade: 1,
    /* 매점 */ fruitc: 2, reglisse: 2, sucette: 2, bebert: 2, esquimau: 2, eau_gazeuse: 2, pate_fruit: 2, lemon: 2, nougat: 2, marron: 2, noisette: 2, baton_glace: 2,
    /* 카페 */ cake: 2, sable: 2, tea_mint: 2, pain_choc: 2, apple_pie: 2, jus_orange: 2, allonge: 2, milk_tea: 2, lemonade: 2, syrup_soda: 2 }; /* 12/25 04:45 서인님: 애플파이 · 아몬드 잼 케이크 · 과일 젤리 큐브 · 설탕 절임 밤 = 랑데부 회원부터 */
  W.cineMyGrade = W.cineMyGrade || (() => +localStorage.getItem('aic.rank') >= 2 ? '에투알' : '랑데부'); W.cineMenuGrade = k => GR[k] || 0; W.cineMenuLock = (v, k) => v in V && (GR[k] || 0) > RANK.indexOf(W.cineMyGrade()) ? RANK[GR[k]] : '';
  W.cineMenuWait = (v, k) => { if (!(v in V)) return ''; const s = SEC[k] || 30, m = Math.floor(s / 60), r = s % 60; return [m && m + '분', r && r + '초'].filter(Boolean).join(' '); };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(Q.map(e => ({ id: e.id, k: e.k, v: e.v, left: e.left, at: e.at, d: e.d })))); } catch (e) {} };
  /* 메뉴마다 따로 셈. 다 된 것은 3단 트레이 빈자리에 바로 올라감(최대 5개) */ const on = (v, id) => TR[v] ? TR[v].slots.find(q => q && (id ? q.e.id === id : true)) : null;
  W.cineOrderPending = () => Q.length; W.cineOrderHas = k => Q.some(e => e.k === k); W.cineOrderQueued = v => v in V; W.cineOrderPrep = () => null; W.cineOrderCtx = () => {}; Object.assign(A, { ordEat() {}, ordBag() {} });
  W.cineOrderEnqueue = (v, items) => { const n = Date.now(); try { boxMember.bought(items.length); } catch (e) {} /* 회원 등급용 누적 구매 수 */ items.forEach(k => Q.push({ id: 'o' + n.toString(36) + (++seq), k, v, d: prep(k), at: n + prep(k) })); save(); say1(VSTAFF[v], items.length > 1 ? '준비되는 대로 트레이에 올려 드릴게요!' : '준비되면 트레이에 올려 드릴게요!'); hudUpd(); };
  const mat = (c, s = 60) => new THREE.MeshPhongMaterial({ color: new THREE.Color(c).convertSRGBToLinear(), specular: 0x8a6a3a, shininess: s });
  /* 놋쇠 쟁반: 둥근 네모 판 + 말린 테 + 양쪽 손잡이, 카페만 종이 받침 */
  const tray = (hw, paper) => { const g = new THREE.Group(), hd = .155, R = .06, brass = mat(0xb98f4c), lip = mat(0xdab56c), shape = (w, d, r) => { const s = new THREE.Shape(); s.moveTo(-w + r, -d); s.lineTo(w - r, -d); s.absarc(w - r, -d + r, r, -Math.PI / 2, 0); s.lineTo(w, d - r); s.absarc(w - r, d - r, r, 0, Math.PI / 2); s.lineTo(-w + r, d); s.absarc(-w + r, d - r, r, Math.PI / 2, Math.PI); s.lineTo(-w, -d + r); s.absarc(-w + r, -d + r, r, Math.PI, Math.PI * 1.5); return s; };
    const add = (geo, m, y) => { const o = new THREE.Mesh(geo, m); o.rotation.x = -Math.PI / 2; o.position.y = y; g.add(o); return o; }; add(new THREE.ExtrudeGeometry(shape(hw, hd, R), { depth: .008, bevelEnabled: false, curveSegments: 10 }), brass, 0);
    const pts = shape(hw, hd, R).getPoints(10).map(p => new THREE.Vector3(p.x, .017, p.y)); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 90, .008, 8, true), lip));
    [-1, 1].forEach(s => { const h = new THREE.Mesh(new THREE.TorusGeometry(.045, .006, 8, 16, Math.PI), lip); h.position.set(s * (hw + .002), .018, 0); h.rotation.set(Math.PI / 2, 0, s > 0 ? -Math.PI / 2 : Math.PI / 2); g.add(h); });
    /* 12/24 23:03 서인님 「3단 디저트 트레이 · 빈자리 바로 채우기」: 아래 2 · 가운데 2 · 위 1 */
    const y2 = .205, y3 = .4, rod = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, y3 + .19, 10), lip); rod.position.y = (y3 + .19) / 2; g.add(rod); const knob = new THREE.Mesh(new THREE.TorusGeometry(.026, .005, 8, 20), lip); knob.position.y = y3 + .21; g.add(knob);
    [[y2, .172, .115], [y3, .1, .09]].forEach(([y, a, b]) => { const e = new THREE.Shape(); e.absellipse(0, 0, a, b, 0, Math.PI * 2); add(new THREE.ExtrudeGeometry(e, { depth: .006, bevelEnabled: false, curveSegments: 28 }), brass, y); const p2 = e.getPoints(28).map(p => new THREE.Vector3(p.x, y + .012, p.y)); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p2, true), 60, .006, 8, true), lip)); if (paper) { const d = new THREE.Shape(); d.absellipse(0, 0, a - .014, b - .014, 0, Math.PI * 2); add(new THREE.ShapeGeometry(d, 28), new THREE.MeshLambertMaterial({ color: 0xf1eadc }), y + .0075); } });
    g.userData.at = [[-hw * .52, .009, 0, .17], [hw * .52, .009, 0, .17], [-.09, y2 + .008, 0, .145], [.09, y2 + .008, 0, .145], [0, y3 + .008, .038, .13]]; return g; };
  const build = () => { const b = B(); if (!b || !b.ITEMS) return; for (const v in V) if (!TR[v]) { const it = b.ITEMS.find(i => i.p.kind === V[v]); if (!it || !it.ext) continue; let host; it.ext.traverse(o => { if (o.name === AT[v][0]) host = o; }); if (!host) continue;
      /* 앞줄 정리 · 직원 공간 40cm 줄이기는 bar_*.glb 에 반영돼 있음(12/25 03:06) */
      it.ext.updateMatrixWorld(true); const [, x, y, z, hw] = AT[v], g = tray(hw, v === "cafe"), sc = host.getWorldScale(new THREE.Vector3()).x; g.position.copy(host.localToWorld(new THREE.Vector3(x, y, z))); g.rotation.y = (it.p.rot || 0) + Math.PI; g.scale.setScalar(sc); g.name = 'box-tray-' + v; g.traverse(o => { o.userData.deco = true; });
      const hit = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + .08, .62, .4), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = .3; hit.userData.deco = true; g.add(hit); W.boxReceive && boxReceive(g); W.boxBright && boxBright(g); b.S.add(g); TR[v] = { g, hit, slots: [null, null, null, null, null] }; } };
  /* 쟁반 위 메뉴: 손에 드는 모양과 같은 것을 쟁반 크기에 맞춤 */
  const off = (T, i) => { const q = T.slots[i]; if (q && q.h) T.g.remove(q.h); T.slots[i] = null; };
  const put = (T, i, e) => { const [x, y, z, size] = T.g.userData.at[i], q = T.slots[i] = { e, h: null, y, t: performance.now() }; let m; try { m = itemMesh(e.k); } catch (_) { return; } const gp = m.getObjectByName('grip'); if (gp) gp.parent.remove(gp); const h = new THREE.Group(); h.add(m); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); const bb = new THREE.Box3().setFromObject(m), s = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), k = size / Math.max(s.x, s.y, s.z, .01); m.position.set(-c.x, -bb.min.y, -c.z); h.scale.setScalar(k); h.position.set(x, y, z); h.traverse(o => { o.userData.deco = true; }); W.boxReceive && boxReceive(h); W.boxBright && boxBright(h); T.g.add(h); q.h = h; };
  const busy = () => (typeof EAT !== 'undefined' && EAT && !EAT.cancel) || !!HAND;
  const drop = e => { const i = Q.indexOf(e); if (i >= 0) Q.splice(i, 1); save(); }, handOff = () => { HAND = null; hudUpd(); };
  const take = e => { if (busy()) { swapTo(e); return; } const it = { k: e.k }; if (e.left != null) it.left = e.left; drop(e); HELD.unshift(it); QA115_OFF = false; QA88_N = HELD.length; HAND = it; refreshMe(); hudUpd(); };
  /* 12/25 04:23 서인님 「커피머신 누르면 커피가 나오게」: 아지트 머신 앞으로 걸어가 에스프레소 한 잔(2.4초)을 내려 손에 듦. 무료 */
  let BR = 0; W.boxBrew = () => { const b = B(), q = W.boxBrewAt; if (!b || !q || !W.me || BR || b.sitState()) return; let room = 5; try { room = snackRoom(); } catch (e) {} if (room <= 0) { toast(typeof SNACK_LIMIT_MSG !== 'undefined' ? SNACK_LIMIT_MSG : '더 들 수 없어요'); return; } if (busy() && eating()) { toast('지금 먹고 있는 걸 다 먹은 뒤에 마실 수 있어요'); return; }
    const tx = q.x + .95, far = () => Math.hypot(b.pos.x - tx, b.pos.z - q.z); BR = 1; const t0 = performance.now(); if (far() > .45) W.walkTo(W.me, tx, q.z);
    const wait = setInterval(() => { const moving = W.boxMoving && W.boxMoving(); if (far() > .7 && (moving || performance.now() - t0 < 600) && performance.now() - t0 < 12000) return; clearInterval(wait); if (far() > 1.1) { BR = 0; return; } pour(); }, 100);
    const pour = () => { const g = new THREE.Group(); g.position.set(q.x + .2, q.y + .035, q.z - .035); let cup; try { cup = itemMesh('espresso'); const gp = cup.getObjectByName('grip'); if (gp) gp.parent.remove(gp); const bb = new THREE.Box3().setFromObject(cup), s = bb.getSize(new THREE.Vector3()), k = .11 / Math.max(s.x, s.y, s.z), h = new THREE.Group(); cup.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); h.add(cup); h.scale.setScalar(k); g.add(h); } catch (e) {}
      const jet = [-.011, .011].map(z => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.0035, .003, .13, 8), new THREE.MeshBasicMaterial({ color: 0x4a2814 })); m.position.set(0, .15, z); g.add(m); return m; }), puff = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.SphereGeometry(.018, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff4e4, transparent: true, opacity: 0, depthWrite: false })); g.add(m); return m; }); g.traverse(o => { o.userData.deco = true; }); b.S.add(g); const t1 = performance.now();
      (function run() { const t = (performance.now() - t1) / 1000; jet.forEach(m => { const on = t > .35 && t < 1.95; m.visible = on; m.scale.y = Math.min(1, Math.max(.05, (t - .35) / .25)); m.position.y = .215 - .065 * m.scale.y; }); puff.forEach((m, i) => { const u = ((t - .7) / 1.2 + i / 3) % 1; m.material.opacity = t > .7 ? .07 * Math.sin(Math.PI * Math.max(0, u)) : 0; m.position.set(Math.sin(i * 2 + t * 2) * .012, .09 + u * .14, Math.cos(i * 3 + t * 2) * .012); m.scale.setScalar(.6 + u); }); if (t < 2.4) return requestAnimationFrame(run); b.S.remove(g); BR = 0; take({ k: 'espresso' }); toast('에스프레소를 내렸어요'); })(); }; };
  const near = v => { const b = B(), T = TR[v]; return Math.hypot(b.pos.x - T.g.position.x, b.pos.z - T.g.position.z) < 1.9; };
  W.boxTrayOver = (rc, h) => Object.values(TR).some(T => T.slots.some(q => q && q.h) && (q => q && q.distance < 14 && (!h || q.distance < h.distance + .6))(rc.intersectObject(T.hit, false)[0]));
  W.boxTrayTap = rc => { const b = B(); if (!b || !W.me || b.sitState()) return false; for (const v in TR) { const T = TR[v], h = rc.intersectObject(T.hit, false)[0]; if (!h || h.distance > 14 || Math.abs(T.g.position.y - b.pos.y) > 2) continue; /* 누른 자리에서 가장 가까운 메뉴 */ let e = null, bd = 1e9; T.slots.forEach(q => { if (!q || !q.h) return; const d = rc.ray.distanceToPoint(q.h.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, .07, 0))); if (d < bd) { bd = d; e = q.e; } }); if (!e) continue; try { dismissActor(); } catch (x) {}
      if (near(v)) take(e); else { const r = T.g.rotation.y, d = 1.15; GO = { v, id: e.id, t: performance.now() }; W.walkTo(W.me, T.g.position.x + Math.sin(r) * d, T.g.position.z + Math.cos(r) * d); } return true; } return false; };
  Object.assign(A, { boxEat() { const i = HELD.indexOf(HAND); HAND = null; if (i >= 0) startEat(i); hudUpd(); }, boxBag() { QA115_OFF = true; HAND = null; refreshMe(); hudUpd(); try { cineBagTip('가방에 넣었어요!'); } catch (e) {} } });
  /* 액션 버튼(게임 qa20Ctx 맨 앞에서 부름) */
  W.boxHandFree = () => { HAND = null; };
  W.boxCtx = add => { if (HAND) { if (W.boxTable && boxTable.need(HAND.k)) add('boxTableGo', '자리에서 먹기'); else add('boxEat', '먹기'); add('boxBag', '가방에 넣기'); return true; } return false; };
  /* 12/25 01:46 서인님 「창 없이 바로 바꿔 들기」: 들고 있던(먹던) 것은 가방으로, 새 메뉴는 손으로. 짧은 알림에 「되돌리기」(4.5초) */
  D.head.insertAdjacentHTML('beforeend', `<style>.bx-undo{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 156px);transform:translateX(-50%);z-index:58}.bx-undo button{min-height:var(--spacing-32);padding:0 var(--spacing-8);border:0;background:none;color:inherit;font:inherit;font-weight:var(--type-weight-semibold);text-decoration:underline;text-underline-offset:3px;cursor:pointer}</style>`);
  const eating = () => typeof EAT !== 'undefined' && EAT && !EAT.cancel ? EAT : null; let UNDO = null; const shutUndo = () => { if (UNDO) { clearTimeout(UNDO.t); UNDO.el.remove(); UNDO = null; } };
  const undoBar = (e, it, old) => { shutUndo(); const el = E('div', 'cine-notice-toast bx-undo'), b = E('button', '', '되돌리기'); el.setAttribute('role', 'status'); b.type = 'button'; el.append(E('span', 'cine-notice-toast__text', name(old.k) + objectParticle(name(old.k)) + ' 가방에 넣었어요'), b); ['pointerdown', 'pointerup', 'click'].forEach(t => el.addEventListener(t, q => q.stopPropagation()));
    b.onclick = () => { shutUndo(); const i = HELD.indexOf(it), j = HELD.indexOf(old); if (i < 0 || j < 0 || eating()) return; HELD.splice(i, 1); HELD.splice(HELD.indexOf(old), 1); HELD.unshift(old); e.quiet = 1; Q.push(e); save(); QA115_OFF = false; QA88_N = HELD.length; HAND = old; refreshMe(); hudUpd(); }; D.body.append(el); UNDO = { el, t: setTimeout(shutUndo, 4500) }; };
  const swapTo = e => { const it = { k: e.k }; if (e.left != null) it.left = e.left; const old = eating() ? eating().it : HAND, set = () => { drop(e); HELD.unshift(it); QA115_OFF = false; QA88_N = HELD.length; HAND = it; refreshMe(); hudUpd(); undoBar(e, it, old); };
    if (eating()) { if (!cineEatSwapThen(set)) toast('지금은 바꿀 수 없어요'); return; } const i = HELD.indexOf(old); if (i >= 0) { HELD.splice(i, 1); HELD.push(old); } set(); };
  /* 12/24 22:52 · 22:53 서인님: 준비 중 = 점원 머리 위에 원형 메뉴(ui545/components/snack-pickup.css 의 칩 그대로) + 남은 시간. 준비 중 배경은 흰색 */
  D.head.insertAdjacentHTML('beforeend', `<style>
.bx-prep{position:fixed;left:0;top:0;z-index:20;width:max-content;pointer-events:none;transform-origin:50% 100%}.bx-prep[hidden]{display:none}
.bx-prep{--bx-t:calc(var(--ds-dim-order-thumbnail)*2);--bx-i:calc(var(--ds-dim-order-image-fit)*2)}.bx-prep .cine-order-pickup__items{flex-wrap:nowrap;--ds-dim-order-thumbnail:var(--bx-t);--ds-dim-order-image-fit:var(--bx-i)}/* 12/25 01:37 서인님: 썸네일 2배 */.bx-prep .cine-order-pickup__item{pointer-events:none}
.bx-prep .cine-order-pickup__item:not([data-ready="true"]) .cine-order-pickup__tile{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}
.bx-prep .cine-order-pickup__item:not([data-ready="true"]) .cine-order-pickup__tile>img{opacity:.5}
.bx-prep .cine-order-pickup__tile::after{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#84202f var(--cine-order-angle,0deg),rgba(132,32,47,.16) 0);-webkit-mask:radial-gradient(closest-side,#0000 calc(100% - 7px),#000 calc(100% - 6px));mask:radial-gradient(closest-side,#0000 calc(100% - 7px),#000 calc(100% - 6px))}
.bx-prep .cine-order-pickup__item[data-ready="true"] .cine-order-pickup__tile::after{display:none}
.bx-prep__more{align-self:center}
/* 12/25 19:58 서인님 「시계방향으로 돌면서 점점 컬러 이미지가 보이게 · 초가 너무 작아 안 보여」: 흑백 그림 위에 같은 컬러 그림을 겹치고, 테두리와 같은 각도까지만 부채꼴로 드러냄. 남은 시간 12 → 24px */
.bx-prep .cine-order-pickup__tile{position:relative}
.bx-prep .bx-prep__col{position:absolute;inset:0;border-radius:50%;display:flex;align-items:center;justify-content:center;-webkit-mask:conic-gradient(#000 var(--cine-order-angle,0deg),#0000 calc(var(--cine-order-angle,0deg) + 1.5deg));mask:conic-gradient(#000 var(--cine-order-angle,0deg),#0000 calc(var(--cine-order-angle,0deg) + 1.5deg));background:#fff}
.bx-prep .bx-prep__col>img{width:var(--ds-dim-order-image-fit);height:var(--ds-dim-order-image-fit);object-fit:contain}
.bx-prep .cine-order-pickup__status{font-size:24px;line-height:30px;font-weight:700;padding:3px 14px}
/* 12/25 20:00 서인님 「완료되면 점원이 찾아가라고 말하고, 가져갈 때까지 말풍선이 떠 있게」: 다른 사람이 말하면 지워지는 게임 말풍선 대신, 대기 원 바로 아래에 붙는 말풍선 */
.bx-prep{display:flex;flex-direction:column;align-items:center;gap:10px}.bx-prep[data-talk="1"]{padding-bottom:76px}.bx-prep .cine-order-pickup__items:empty{display:none}
.bx-prep__say{position:relative;margin:0 0 10px;max-width:260px;padding:11px 16px;border-radius:14px;background:#fffaf0;color:#2a1a14;font-family:var(--type-family-ui);font-size:17px;line-height:24px;font-weight:500;text-align:center;word-break:keep-all;box-shadow:0 4px 14px rgba(20,8,8,.22)}.bx-prep__say[hidden]{display:none}
.bx-prep__say::after{content:"";position:absolute;left:50%;bottom:-7px;width:14px;height:14px;margin-left:-7px;background:inherit;transform:rotate(45deg);border-radius:0 0 3px 0}</style>`);
  const HEAD = {}, clock = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const headTick = () => { const b = B(), X = W.__box; if (!b || !X || !X.NPCS) return; const now = Date.now(); for (const v in V) { let h = HEAD[v]; const L = Q.filter(e => e.v === v && !on(v, e.id)).sort((a, c) => a.at - c.at), n = X.NPCS.find(o => o.staff === v), hide = () => { if (h) h.el.hidden = true; };
      const RD = TR[v] ? TR[v].slots.filter(q => q && q.e && Date.now() >= q.e.at).map(q => q.e) : [], talk = n && n.obj.userData.b, sess = typeof ACTOR_SESSION !== 'undefined' && ACTOR_SESSION && n && ACTOR_SESSION.target === n.obj, tell = RD.length && !talk && !sess ? name(RD[0].k) + (RD.length > 1 ? ' 외 ' + (RD.length - 1) + '개' : '') + ' 나왔어요!\n찾아가 주세요.' : ''; if (!n || !L.length && !tell) { hide(); continue; }
      const p = n.obj.position, d = Math.hypot(p.x - X.C.position.x, p.z - X.C.position.z), tg = n.obj.userData.boxTag, top = tg ? new THREE.Box3().setFromObject(tg).max.y : n.top + .2, q = new THREE.Vector3(p.x, top + .02, p.z).project(X.C); /* 이름표 바로 위(말풍선 높이) */ if (q.z > 1 || d > 15 || Math.abs(p.y - b.pos.y) > 2.5) { hide(); continue; }
      if (!h) { const el = E('div', 'bx-prep'), row = E('div', 'cine-order-pickup__items'); el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'off'); const say = E('p', 'bx-prep__say'); say.style.whiteSpace = 'pre-line'; el.append(row, say); D.body.append(el); h = HEAD[v] = { el, row, say, sig: '' }; } h.say.hidden = !tell; if (tell && h.say.textContent !== tell) h.say.textContent = tell; h.el.dataset.talk = talk ? '1' : '0'; /* 점원이 말하는 동안엔 대기 원을 말풍선 위로 */
      const S4 = L.slice(0, 4), sig = S4.map(e => e.id).join() + L.length; if (sig !== h.sig) { h.sig = sig; h.row.replaceChildren(...S4.map(e => { const i = E('div', 'cine-order-pickup__item'), t = E('span', 'cine-order-pickup__tile'), im = E('img'); im.alt = name(e.k) + ' 준비 중'; im.src = W.qa115Thumb(e.k); { const c = E('span', 'bx-prep__col'), m2 = E('img'); m2.alt = ''; m2.src = im.src; c.append(m2); t.append(im, c); } i.append(t, E('span', 'cine-order-pickup__status')); return i; })); if (L.length > 4) h.row.append(E('span', 'cine-order-pickup__status bx-prep__more', '+' + (L.length - 4))); }
      S4.forEach((e, i) => { const c = h.row.children[i], left = e.at - now, ok = left <= 0, st = c.lastChild; c.dataset.ready = String(ok); c.firstChild.style.setProperty('--cine-order-angle', (1 - Math.max(0, left) / Math.max(1, e.d)) * 360 + 'deg'); st.hidden = ok; const tx = ok ? '' : clock(left); if (st.textContent !== tx) st.textContent = tx; });
      h.el.hidden = false; h.el.style.transform = `translate(${((q.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - q.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-100%) scale(${Math.min(Math.max(.6, Math.min(1, 5 / d)), (innerWidth - 24) / Math.max(1, h.el.offsetWidth)).toFixed(3)})`; } };
  /* 여러 개가 잇달아 나오면 앞 알림이 사라진 뒤 차례로 */ const RQ = []; let RT = 0; const ready = m => { RQ.push(m); if (!RT) pump(); }, pump = () => { const m = RQ.shift(); if (!m) { RT = 0; return; } try { toast(m); } catch (e) {} RT = setTimeout(pump, 5200); };
  W.cineOrderTick = () => { build(); headTick(); const t = performance.now(); if (HAND && (HELD.indexOf(HAND) < 0 || QA115_OFF || (typeof EAT !== 'undefined' && EAT))) handOff();
    if (GO) { const q = on(GO.v, GO.id), e = q && q.e; if (!e || t - GO.t > 20000) GO = null; else if (near(GO.v)) { GO = null; const b = B(), T = TR[e.v]; b.P.rotation.y = Math.atan2(T.g.position.x - b.pos.x, T.g.position.z - b.pos.z); take(e); } else if (t - GO.t > 1500 && !W.boxMoving()) GO = null; }
    const now = Date.now(); for (const v in V) { const T = TR[v]; if (!T) continue; T.slots.forEach((q, i) => { if (q && Q.indexOf(q.e) < 0) off(T, i); });
      const L = Q.filter(e => e.v === v && now >= e.at && !on(v, e.id)).sort((a, b) => a.at - b.at), fresh = []; for (let i = 0; i < 5 && L.length; i++) if (!T.slots[i]) { const e = L.shift(); put(T, i, e); if (e.quiet) delete e.quiet; else fresh.push(e); }
      if (fresh.length) { try { beep(); } catch (x) {}  /* 12/25 17:57 서인님: 다 되면 어디에 있든 알림 */ const nm_ = name(fresh[0].k) + (fresh.length > 1 ? ' 외 ' + (fresh.length - 1) + '개' : ''), c_ = fresh.length > 1 ? 0 : nm_.charCodeAt(nm_.length - 1) - 0xac00; try { ready('주문하신 ' + nm_ + (c_ >= 0 && c_ < 11172 && c_ % 28 ? '이' : '가') + ' 나왔어요. ' + (v === 'cafe' ? '카페' : '매점') + '에서 받아 주세요.'); } catch (x) {} }
      T.slots.forEach(q => { if (!q || !q.h || !q.t) return; const k = Math.min(1, (t - q.t) / 260); q.h.position.y = q.y + .08 * (1 - k) * (1 - k); if (k === 1) q.t = 0; }); } };
  try { JSON.parse(localStorage.getItem(KEY) || '[]').forEach(o => { if (o && IT[o.k] && o.v in V) Q.push({ id: o.id || 'r' + (++seq), k: o.k, v: o.v, left: o.left == null ? undefined : o.left, at: o.at || 1, d: o.d || 1 }); }); } catch (e) {}
  W.CINE_ORDQ = { Q, TR, state: () => ({ hand: HAND && HAND.k }) };

  /* ---------- ② 티켓 창: 게임의 공통 모달 + 수첩 「친구」와 같은 가로 목록. 여러 편을 골라 한 번에 구매 → 가방에 저장(펀칭은 입장할 때) ---------- */
  D.head.insertAdjacentHTML('beforeend', `<style>
.bx-tks{display:grid;gap:var(--spacing-10)}
.bx-tk.cine-list-row{position:relative;width:100%;text-align:left;font:inherit;box-shadow:inset 0 0 0 0 #84202f;transition:box-shadow .16s ease}
.bx-tk[data-on="true"]{box-shadow:inset 0 0 0 2px #84202f!important}
.bx-tk__pick{appearance:none;position:absolute;inset:0;z-index:1;padding:0;border:0;border-radius:inherit;background:transparent;cursor:pointer}.bx-tk__pick:focus-visible{outline:2px solid #84202f;outline-offset:-4px}
.bx-tk>img{flex:none;align-self:flex-start;width:92px;height:62px;border-radius:var(--radius-8);object-fit:cover;object-position:50% 28%;background:#2a1519}
.bx-tk.cine-list-row[data-style="bubble"] .cine-friend-name{display:block;font-size:var(--type-size-15);line-height:22px;font-weight:600;color:var(--ds-pal-primary-900,#2c1319);word-break:keep-all}
.bx-tk.cine-list-row[data-style="bubble"] .cine-list-row__description{font-size:var(--type-size-12);line-height:18px;color:#6d4a50}
.bx-tk.cine-list-row.cine-friend-row .cine-list-row__text{gap:2px!important}.bx-tk .cine-list-row__description{margin:0}.bx-tk.cine-list-row .cine-list-row__text>.bx-tk__info{appearance:none;align-self:flex-start;white-space:nowrap;position:relative;z-index:2;display:inline-flex;align-items:center;gap:2px;height:32px;margin:2px 0 -8px -8px;padding:0 6px 0 8px;border:0;border-radius:var(--radius-8);background:transparent;color:#84202f;font:600 var(--type-size-13)/20px var(--type-family-ui);cursor:pointer}.bx-tk__info:focus-visible{outline:2px solid #84202f}@media(hover:hover){.bx-tk__info:hover{background:rgba(132,32,47,.1)}}
.bx-tk__ck{flex:none;width:24px;height:24px;border-radius:50%;border:1.5px solid rgba(60,20,28,.38);display:grid;place-items:center;color:transparent}.bx-tk[data-on="true"] .bx-tk__ck{background:#84202f;border-color:#84202f;color:#fff}
/* 12/24 22:00 → 12/25 05:27 서인님: 산 영화 = 썸네일에 딤드 + 흰 「구매함」 도장. 오른쪽 반원 펀칭은 뺌. 제목은 한 줄(…) */
.bx-tk[data-own="true"]{cursor:default}.bx-tk__th{position:relative;flex:none;align-self:flex-start;display:block;width:92px;height:62px;border-radius:var(--radius-8);overflow:hidden;background:#2a1519}.bx-tk__th>img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 28%}.bx-tk__th::after{content:'';position:absolute;inset:0;background:rgba(11,6,8,.62)}
.bx-tk__own{position:absolute;z-index:1;left:50%;top:50%;padding:1px 7px;border:2px solid currentColor;border-radius:6px;outline:1px solid currentColor;outline-offset:-5px;color:#fff;font:700 var(--type-size-13)/22px var(--type-family-ui);letter-spacing:.04em;white-space:nowrap;transform:translate(-50%,-50%) rotate(-9deg)}
.bx-tk .cine-list-row__text{min-width:0}.bx-tk .cine-list-row__text>.cine-friend-name{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* 영화 소개(같은 창 안) */
.vc-modal .vc-modal-close[hidden]{display:none!important}
.bx-fd{display:flex;flex-direction:column;gap:var(--spacing-24)}.bx-fd>img{display:block;width:100%;height:auto;border-radius:var(--radius-12);background:#2a1519}
.bx-fd h3{margin:0 0 var(--spacing-8);font-size:var(--type-size-15);line-height:22px;font-weight:600;color:var(--cine-modal-ink)}.bx-fd p{margin:0;font-size:var(--type-size-15);line-height:24px;color:var(--cine-modal-ink);word-break:keep-all;overflow-wrap:break-word}
.bx-fd dl{margin:0;display:grid;gap:0}.bx-fd dl>div{display:grid;grid-template-columns:76px minmax(0,1fr);gap:var(--spacing-12);padding:10px 0;border-top:1px solid rgba(245,235,223,.14)}.bx-fd dl>div:last-child{border-bottom:1px solid rgba(245,235,223,.14)}.bx-fd dt,.bx-fd dd{margin:0;font-size:var(--type-size-14);line-height:21px}.bx-fd dt{color:var(--ds-color-semantic-text-description-on-dark)}.bx-fd dd{color:var(--cine-modal-ink);word-break:keep-all;overflow-wrap:anywhere}
/* 상영작 사진을 칸에 꽉 채움(12/24 19:40) */
.cine-screening .cine-screening__art>img{width:100%;height:100%;max-width:none;aspect-ratio:auto;object-fit:cover;object-position:50% 50%}
.vc-modal .cine-screening[data-kind="available"] .cine-screening__art{flex:none;width:100%;height:auto;aspect-ratio:189/293;justify-content:center;background:rgba(0,0,0,.18)}
.cine-screening .cine-screening__art img{width:100%;height:100%;max-width:none;object-fit:cover}
</style>`);
  const CK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const CV = d => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  /* 12/25 05:00 서인님: 영상 출처 삭제 · 주연 · 제작국가 · 기록 · 개봉 당시 포스터 문구(우리말 옮김). 문구 원문: emovieposter.com 원본 포스터 기록. 평점은 사이트 사용 허가가 필요해 넣지 않음 */
  const FACT = {
    '러브 어페어': { genre: '로맨스, 드라마', cast: '아이린 던, 샤를 부아예, 마리아 우스펜스카야', nation: '미국', note: '아카데미 작품상 등 6개 부문 후보', ad: '거부할 수 없는 사랑이 두 사람을 휩쓸었다!' },
    '하멜른의 피리 부는 사나이': { genre: '뮤지컬, 가족, 판타지', cast: '밴 존슨, 클로드 레인스, 로리 넬슨', nation: '미국', note: '1957년 미국 NBC 추수감사절 특집' },
    '로열 웨딩': { genre: '뮤지컬, 로맨스', cast: '프레드 아스테어, 제인 파월, 피터 로퍼드', nation: '미국', note: '아카데미 주제가상 후보', ad: 'MGM에서 가장 유쾌한 테크니컬러 뮤지컬!' },
    '소공녀': { genre: '드라마, 가족', cast: '셜리 템플, 리처드 그린, 애니타 루이즈', nation: '미국', note: '셜리 템플의 첫 테크니컬러 영화', ad: '위대한 고전이 찬란한 테크니컬러로 살아난다!' },
    '샤레이드': { genre: '미스터리, 로맨스, 코미디', cast: '캐리 그랜트, 오드리 헵번, 월터 매소', nation: '미국', note: '아카데미 주제가상 후보, 2022년 미국 국립영화등기부 등재', ad: '두 사람이 만나면, 뜻밖의 일을 기대해도 좋다.' }
  };
  /* 영화 소개 내용(티켓 창 · 상영 중 정보 패널이 같이 씀) */
  const fill = (root, f) => { const year = String((f.raw && f.raw.dir) || '').split(' · ')[1]; const ft = FACT[f.title] || {}; if (ft.ad) { const s = E('section'); s.append(E('h3', '', '개봉 당시 포스터 문구'), E('p', '', '“' + ft.ad + '”')); root.append(s); } if (f.syn) { const s = E('section'); s.append(E('h3', '', '줄거리'), E('p', '', f.syn)); root.append(s); }
      const s = E('section'), dl = E('dl'); [['감독', f.credit], ['주연', ft.cast], ['장르', ft.genre], ['제작국가', ft.nation], ['개봉', year && year + '년'], ['상영 시간', '상시'], ['상영관', f.hall], ['기록', ft.note]].forEach(([a, b]) => { if (!b) return; const r = E('div'); r.append(E('dt', '', a), E('dd', '', b)); dl.append(r); }); s.append(E('h3', '', '작품 정보'), dl); root.append(s); }; W.boxFilmFill = fill;
  W.boxTickets = () => { try { dismissActor(); } catch (e) {} const films = UI545.inv.films().filter(f => !f.closed && f.hallId), own = h => { refTK(); return TK.some(k => k.hall === h && k.end > nowS()); }, pick = new Set(), wide = f => /^[\w-]{11}$/.test(f.id || '') ? `https://i.ytimg.com/vi/${f.id}/mqdefault.jpg` : (f.info && f.info.thumb) || f.src || '' /* 관마다 그 영화의 16:9 그림(1관은 다른 영화 사진이 들어 있었음) */; let d = null, back = null, top = 0;
    const buy = () => { const n = [...pick].sort().map(h => { const sc = hallSC(hallCfg(h)); SC[sc.id] = sc; return API.buyTicket(sc); }).filter(r => r.ok).length; if (!n) return false; refTK(); setTimeout(() => { hudUpd(); toast('티켓 ' + n + '장을 가방에 넣었어요'); try { cineBagTip('티켓을 넣었어요!'); } catch (e) {} }, 0); };
    const drop = () => { if (back) back.remove(); back = null; if (d) d.style.height = ''; }, bodyOf = () => d.querySelector('.vc-modal-body');
    /* 목록 */
    const list = (reuse, at) => { drop(); const root = E('div', 'vc-inventory'), box = E('div', 'cine-notebook__rows bx-tks'); let go = null, buyBtn = null; const paint = () => { buyBtn.disabled = !pick.size; buyBtn.textContent = pick.size > 1 ? pick.size + '장 구매하기' : '구매하기'; };
      films.forEach(f => { const has = own(f.hallId), r = E('div', 'cine-list-row cine-friend-row bx-tk'); r.dataset.style = 'bubble'; r.dataset.cineSurface = 'light'; r.dataset.hall = f.hallId; const im = E('img'); im.alt = ''; im.src = wide(f); const c = E('div', 'cine-list-row__text'), i = E('button', 'bx-tk__info', '영화 소개 보기'); i.type = 'button'; i.setAttribute('aria-label', f.title + ' 영화 소개 보기'); i.insertAdjacentHTML('beforeend', CV('m9 6 6 6-6 6')); i.onclick = () => detail(f); if (at === f.hallId) go = i;
        c.append(E('strong', 'cine-friend-name', f.title), E('p', 'cine-list-row__description', [f.hall, f.credit, f.duration].filter(Boolean).join(' · ')), i);
        if (has) { r.dataset.own = 'true'; const th = E('span', 'bx-tk__th'); th.append(im, E('span', 'bx-tk__own', '구매함')); r.append(th, c); } else { const b = E('button', 'bx-tk__pick'), k = E('span', 'bx-tk__ck'), set = on => { r.dataset.on = String(on); b.setAttribute('aria-checked', String(on)); }; b.type = 'button'; b.setAttribute('role', 'checkbox'); b.setAttribute('aria-label', f.title + ' 티켓 고르기'); k.innerHTML = CK; set(pick.has(f.hallId)); b.onclick = () => { const on = !pick.has(f.hallId); on ? pick.add(f.hallId) : pick.delete(f.hallId); set(on); paint(); }; r.append(b, im, c, k); }
        box.append(r); });
      root.append(box); d = UI545.modal.open({ reuse, contentPattern: true, title: '티켓 구매하기', description: '보고 싶은 영화를 골라 주세요. 여러 편을 함께 고를 수 있어요.', content: root, buttons: [{ label: '취소', cancel: true }, { label: '구매하기', primary: true, onClick: buy }] }); buyBtn = d.querySelector('.vc-modal-footer button.primary'); paint(); if (go) { bodyOf().scrollTop = top; go.focus({ preventScroll: true }); } };
    /* 영화 소개: 창 크기는 그대로, X 자리에 같은 규격의 이전 버튼. Esc 도 목록으로 */
    const detail = f => { top = bodyOf().scrollTop; const H = d.getBoundingClientRect().height, has = own(f.hallId), on = pick.has(f.hallId), [orig, year] = String((f.raw && f.raw.dir) || '').split(' · '), root = E('div', 'bx-fd'), im = E('img'); im.alt = f.title + '의 한 장면'; im.src = wide(f); im.onerror = () => im.remove();
      if (/i\.ytimg\.com/.test(im.src)) { const q = new Image(); q.onload = () => { if (q.naturalWidth > 640) im.src = q.src; }; q.src = `https://i.ytimg.com/vi/${f.id}/maxresdefault.jpg`; } /* 큰 그림이 있으면 선명한 것으로 */
      root.append(im); fill(root, f);
      const ret = () => { list(true, f.hallId); return false; }, acts = [{ label: '목록으로', onClick: ret }]; if (!has) { const n = new Set([...pick, f.hallId]).size; acts.push({ label: n > 1 ? n + '장 구매하기' : '구매하기', primary: true, onClick: () => { pick.add(f.hallId); return buy(); } }); } /* 12/25 06:50 서인님: 선택하기 → 바로 구매(목록에서 고른 것이 있으면 함께) */
      drop(); UI545.modal.open({ reuse: true, contentPattern: true, hideClose: true, title: f.title, description: orig || '', content: root, buttons: acts }); d.style.height = H + 'px'; bodyOf().scrollTop = 0;
      const x = d.querySelector('.vc-modal-close'); back = x.cloneNode(true); back.hidden = false; back.disabled = false; back.setAttribute('aria-label', '목록으로 돌아가기'); back.querySelector('path').setAttribute('d', 'm15 5-7 7 7 7'); back.querySelector('path').setAttribute('stroke-linejoin', 'round'); back.onclick = ret; x.after(back); };
    list(false); const esc = e => { if (!back) return; e.preventDefault(); e.stopImmediatePropagation(); back.click(); }; d.addEventListener('cancel', esc, true); d.addEventListener('close', () => { drop(); d.removeEventListener('cancel', esc, true); }, { once: true }); };
  PANELS.booth = W.boxTickets; A.boxBuy = W.boxTickets; if (UI545._prodBooth) UI545._prodBooth = W.boxTickets;
  /* 직원 팝오버: 매표소 = 「티켓 구매하기」 하나. 검표원 = 올드 톰(1층 1 · 2관) · 맥스(2층 3 · 4 · 5관): 티켓이 있는 관마다 입장하기, 맥스에게는 구매도 가능 */
  const mine = h => TK.find(k => k.hall === h && k.end > nowS()), TEAM = { 1: [1], 2: [2], 3: [3], 4: [4], 5: [5] } /* 12/25 05:07: 관마다 한 명 */, halls = u => TEAM[u.ticketHall] || [];
  /* Gate staff only. Keep the shared actor menu, placement and action handlers. */
  const gateStyle = D.createElement('style');
  const gateMenu = 'html.ui545 body #actorMenu[id][id][id].cine-npc-menu[data-dialogue="npc"]:has(> .bx-gate-name)';
  gateStyle.textContent = `
${gateMenu}{
 box-sizing:border-box!important;width:158px!important;min-width:0!important;max-width:calc(100vw - 24px)!important;
 padding:10px 8px 5px!important;gap:0!important;border:1px solid #ffe5c334!important;
 border-radius:18px!important;background:rgba(52,30,24,.83)!important;color:#fff6e3!important;
 box-shadow:0 5px 24px #13060355!important;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)
}
${gateMenu} > .bx-gate-name{display:block;padding:3px 12px 0;line-height:22px;font-size:14px;font-weight:600;color:#fff6e3;text-align:left}
${gateMenu} > button[data-a]{
 margin:0!important;padding:0 12px!important;height:42px!important;min-height:42px!important;
 width:100%!important;max-width:none!important;border:0!important;border-radius:10px!important;
 box-shadow:none!important;background:transparent!important;text-align:left!important;
 color:#f5d5a6!important;align-items:center!important;justify-content:space-between!important
}
${gateMenu} > button[data-a] .cine-choice-label,${gateMenu} > button[data-a] .cine-choice-text{
 color:inherit!important;font-size:14px!important;line-height:20px!important;font-weight:500!important;text-align:left!important
}
${gateMenu} > button[data-a]::before{content:none!important}
${gateMenu} > button[data-a]:not([data-a="actorBye"])::after{content:'›'!important;position:static!important;background:none!important;width:auto!important;height:auto!important;color:inherit;font:18px/1 Georgia;opacity:.92}
${gateMenu} > button[data-a="actorBye"]{position:absolute!important;right:3px!important;top:1px!important;width:40px!important;min-width:0!important;padding:0!important;justify-content:center!important;color:#f4e4d1aa!important}
${gateMenu} > button[data-a="actorBye"] .cine-choice-label{position:absolute!important;clip-path:inset(50%);width:1px;height:1px}
${gateMenu} > button[data-a="actorBye"]::after{content:'×'!important;position:static!important;background:none!important;font:16px/1 sans-serif}
${gateMenu} > button[data-a]:is(:hover,:focus-visible){background:#ffffff12!important}
`;
  D.head.appendChild(gateStyle);
  W.boxStaffBtns = (u, bt) => {
    if (!u.ticketHall) return '';
    const entry = halls(u).filter(mine).map(h => bt('boxIn' + h, '', mine(h).punched ? h + '관 재입장' : '티켓 보여주기')).join('');
    const buy = u.ticketHall >= 3 ? bt('boxBuy', '', '티켓 구매하기') : '';
    return entry || buy ? '<span class="bx-gate-name" role="presentation">검표원</span>' + entry + buy : '';
  };
  [1, 2, 3, 4, 5].forEach(h => { A['boxIn' + h] = () => { refTK(); const tk = mine(h); dismissActor(); if (tk) qa24Enter(tk, { staff: 1 }); }; });
  const greet = lead => () => { const st = STAFF[lead]; if (!st) return; refTK(); const u = st.userData, has = TEAM[lead].some(mine); u.ticketHall = lead; if (W.me) st.rotation.y = Math.atan2(W.me.position.x - st.position.x, W.me.position.z - st.position.z); say1(st, has ? '어서 오세요. 입장하시겠어요?' : lead >= 3 ? '어서 오세요. 티켓은 여기서도 구매하실 수 있어요.' : '티켓이 없네요. 매표소에서 티켓을 구입해 주세요.', 5); if (!has && lead < 3) return; try { dismissActor(); ACTOR_SESSION = { target: st, phase: 'menu', saved: { path: [], spot: u.spot, after: u.after, roamActive: u.roamActive } }; showActorMenu(st, true); } catch (e) {} };
  Object.keys(TEAM).forEach(k => { const lead = +k, wait = setInterval(() => { if (!STAFF[lead]) return; clearInterval(wait); const g = greet(lead); TEAM[lead].forEach(h => { STAFF[h] = STAFF[lead]; __guide198[h] = g; }); }, 300); });

  /* ---------- ③ 상영관: 들어서면 상영 중인 영화가 보이고, 안내원이 랜턴을 들고 다가와 물음 ---------- */
  D.head.insertAdjacentHTML('beforeend', `<style>
body.bx-talk #ui545 .vc-dock,body.bx-talk #ctxbar,body.bx-talk #cine #watch,body.bx-talk #cine-pp{visibility:hidden}
</style>`);
  let LIVE = 0, TALK = null, run = 0; W.boxLive = () => LIVE; W.boxTalkOpen = () => !!TALK;
  const pseudo = h => ({ kind: 'cine', hall: h, idx: -1, live: 1 }); W.boxLiveSeat = s => s || pseudo(LIVE);
  const T0 = W.qa284Title; W.qa284Title = (...a) => LIVE ? Promise.resolve() : T0(...a); /* 함께보기로 중간에 들어가면 제목 카드 없이 바로 */
  /* 함께보기 = 하루 종일 이어서 상영: 같은 시각에는 누구나 같은 장면(게임 liveStart). 3초 넘게 어긋나거나 잠시멈췄다 이어 보면 지금 장면으로 맞춤 */
  setInterval(() => { try { if (!LIVE || !curSp || !curSc || CINE_DONE || W.QA421P || !yt || !yt.getPlayerState || yt.getPlayerState() !== 1) return; const s = liveStart(curSc.film), at = nowS() - s; if (Math.abs(yt.getCurrentTime() - at) < 3) return; [ODS[curSp.hall], curSc, ytWant].forEach(o => { if (!o) return; const d = o.end - o.start; o.start = s; if (d > 0) o.end = s + d; }); yt.seekTo(at, true); } catch (e) {} }, 2500);
  const startLive = h => { const f = nowFilm(hallCfg(h)); if (curSp) closeCine(); LIVE = h; W.CINE_FIN = 0; W.QA234CT = W.QA234CT || {}; QA234CT[h] = 1; W.QA234OFF = { h, f: f.id, e: Math.max(0, nowS() - liveStart(f)) }; try { CinemaAudio.unlock(); } catch (e) {} openCine(pseudo(h)); hudUpd(); };
  const stopLive = () => { if (!LIVE) return; LIVE = 0; if (curSp) closeCine(); W.QA234OFF = null; W.QA234CT = {}; hudUpd(); }; W.boxLiveStop = stopLive; W.boxLiveStart = startLive; /* 상영관 편집(hall_set.js)에서 상영작 틀어 보기 */
  /* 랜턴: 놋쇠 틀 + 유리 + 불빛 */
  const lantern = u => { const g = new THREE.Group(), br = mat(0xb98f4c), k = 1 / (u.scale.x || 1), cyl = (r, R, h, y, m) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, R, h, 16), m); o.position.y = y; g.add(o); };
    cyl(.075, .085, .03, 0, br); cyl(.062, .062, .15, .09, new THREE.MeshBasicMaterial({ color: 0xffdf9a, transparent: true, opacity: .55 })); cyl(.022, .03, .08, .06, new THREE.MeshBasicMaterial({ color: 0xfff6d8 })); cyl(.03, .08, .05, .19, br); for (let i = 0; i < 4; i++) { const o = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .16, 6), br); o.position.set(Math.cos(i * 1.571 + .785) * .07, .09, Math.sin(i * 1.571 + .785) * .07); g.add(o); } const h = new THREE.Mesh(new THREE.TorusGeometry(.055, .006, 8, 18), br); h.position.y = .26; g.add(h);
    const cv = D.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,214,140,.9)'); q.addColorStop(.35, 'rgba(255,190,100,.32)'); q.addColorStop(1, 'rgba(255,170,80,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); sp.scale.setScalar(1.1); sp.position.y = .09; g.add(sp);
    g.scale.setScalar(k * .8); g.position.set(-.34, .74, .4); g.name = 'box-lantern'; g.traverse(o => { o.userData.deco = true; }); u.add(g); if (u.userData.arms) u.userData.arms[0].rotation.x = -.95; return g; };
  const legs = (u, ph) => { const L = u.userData.legs; if (L) L.forEach((l, i) => { if (l) l.rotation.x = ph == null ? 0 : Math.sin(ph + (i ? Math.PI : 0)) * .45; }); };
  const walk = (u, pts, my) => new Promise(res => { let i = 0, ph = 0, last = performance.now(); (function st() { if (my !== run) { legs(u); res(false); return; } if (i >= pts.length) { legs(u); res(true); return; } requestAnimationFrame(st); const n = performance.now(), dt = Math.min(.1, (n - last) / 1000), [x, z] = pts[i], dx = x - u.position.x, dz = z - u.position.z, d = Math.hypot(dx, dz), sp = 2.3 * dt; last = n; if (d <= sp) { u.position.x = x; u.position.z = z; i++; return; } u.position.x += dx / d * sp; u.position.z += dz / d * sp; u.rotation.y = Math.atan2(dx, dz); ph += dt * 9; legs(u, ph); })(); });
  /* 얼굴 그림: 안내원 모형을 따로 비춰 한 번만 찍음 */
  let face = ''; const portrait = O => { if (face) return face; try { const b = B(), u = O.u, sc = new THREE.Scene(), c = u.clone(true), w = 372, h = 474, lan = c.getObjectByName('box-lantern'); c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); if (lan) lan.traverse(o => { if (o.isSprite) o.visible = false; }); sc.add(c, new THREE.HemisphereLight(0xfff1dc, 0x6a4a3a, .75)); const L = new THREE.DirectionalLight(0xffe2b8, .7); L.position.set(-1.5, 2, 3); sc.add(L); c.updateMatrixWorld(true); const bb = new THREE.Box3(); c.traverse(m => { if (m.isMesh && m.visible) bb.expandByObject(m); }); const H = Math.min(2.2, bb.max.y), cam = new THREE.PerspectiveCamera(24, w / h, .1, 20); cam.position.set(.35, H * .74, H * 1.75); cam.lookAt(0, H * .68, 0);
      const rt = new THREE.WebGLRenderTarget(w, h); rt.texture.encoding = b.R.outputEncoding; const old = b.R.getRenderTarget(), col = b.R.getClearColor(new THREE.Color()).clone(), al = b.R.getClearAlpha(); b.R.setRenderTarget(rt); b.R.setClearColor(0, 0); b.R.clear(); b.R.render(sc, cam); const px = new Uint8Array(w * h * 4); b.R.readRenderTargetPixels(rt, 0, 0, w, h, px); b.R.setRenderTarget(old); b.R.setClearColor(col, al); rt.dispose(); const cv = D.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'), im = x.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); x.putImageData(im, 0, 0); face = cv.toDataURL('image/webp', .9); } catch (e) { console.error(e); } return face; };
  /* 12/24 21:18 서인님: 안내 창 = 인물 대화 창(npc_talk.js). 사진 칸에는 안내원 모형 그림을 상영관 빛깔 바탕에 얹음 */
  const closeTalk = () => { if (!TALK) return; const f = TALK; TALK = null; f(); };
  let card = ''; const photo = O => new Promise(ok => { if (card) return ok(card); const src = portrait(O), im = new Image(); im.onerror = () => ok(src || undefined); im.onload = () => { const c = D.createElement('canvas'), w = c.width = 1184, h = c.height = 666, x = c.getContext('2d'); let g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a1019'); g.addColorStop(1, '#16070a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 24; i++) { const a = i * w / 24, q = x.createLinearGradient(a, 0, a + w / 24, 0); q.addColorStop(0, 'rgba(0,0,0,.3)'); q.addColorStop(.5, 'rgba(160,44,60,.2)'); q.addColorStop(1, 'rgba(0,0,0,.3)'); x.fillStyle = q; x.fillRect(a, 0, w / 24 + 1, h); } /* 커튼 주름 */
      g = x.createRadialGradient(w * .42, h * .72, 0, w * .42, h * .72, h * .9); g.addColorStop(0, 'rgba(255,196,112,.42)'); g.addColorStop(1, 'rgba(255,170,80,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); /* 랜턴 빛 */
      const H = h * 1.06, w2 = H * im.width / im.height; x.drawImage(im, (w - w2) / 2, h - H + h * .06, w2, H); card = c.toDataURL('image/webp', .9); ok(card); }; im.src = src; });
  const home = O => { const u = O.u; if (O.lan) { u.remove(O.lan); O.lan = null; } if (u.userData.arms) u.userData.arms[0].rotation.x = 0; u.position.set(O.hx, O.hy, O.hz); u.rotation.y = 0; legs(u); O.busy = false; };
  W.boxLantern = () => { const L = W.QA230OUV || {}; for (const k in L) if (L[k].lan) return L[k].lan; return null; };
  W.boxHallEnter = async h => { const my = ++run; closeTalk(); if (!h) { stopLive(); Object.values(W.QA230OUV || {}).forEach(O => { if (O.lan) home(O); }); return; } if (!W.boxFree && W.boxMember) W.boxMember.entered?.(h); startLive(h);
    const O = W.QA230OUV && QA230OUV[h], b = B(); if (!O || !W.me) return; O.busy = true; const u = O.u, y = b.pos.y, x0 = O.cx + .18, z0 = b.pos.z; if (O.lan) u.remove(O.lan); O.lan = lantern(u); u.position.set(x0 + 2.2, y, z0 - 3.4); u.visible = true;
    if (!await walk(u, [[x0 + .5, z0 - 1.9], [x0, z0 - 1.05]], my)) return; u.rotation.y = Math.atan2(b.pos.x - u.position.x, b.pos.z - u.position.z);
    const back = t => { say1(u, t, 4); setTimeout(async () => { if (my !== run) return; if (await walk(u, [[x0, u.position.z - .6], [x0, -13.2], [O.hx + .5, -13.2]], my)) home(O); }, 2600); };
    const together = () => { TALK = null; hudUpd(); back('편한 자리에 앉아 주세요. 즐거운 관람 되세요.'); }, alone = () => { TALK = null; stopLive(); back('자리에 앉으시면 처음부터 상영해 드릴게요.'); }, pic = await photo(O); if (my !== run) return;
    TALK = boxNpcTalk({ name: '안내원 자닌', photo: pic, face: '50%', lines: ['현재 영화가 상영 중입니다. 어떻게 보시겠어요?', '‘함께보기’는 다른 유저들과 함께, ‘혼자보기’는 처음부터 다시 보실 수 있어요.'], choices: [['함께보기', together], ['혼자보기', alone]], onSkip: together }); };
})();
