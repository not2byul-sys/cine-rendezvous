/* 12/24 19:40 서인님: ① 매점 · 카페 쟁반(메뉴를 하나씩 올려 줌) ② 매표소 · 맥스 티켓 창(가로 목록 · 여러 장) ③ 상영관에 들어서면 안내원이 랜턴을 들고 와 함께보기 / 혼자보기를 물음.
   불러오는 순서: 게임 코드(game_parts · ui545)와 snack_menu.js 다음 */
(() => {
  const W = window, D = document, B = () => W.boxB, E = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const say1 = (st, t, s = 4) => { try { (typeof sayB === 'function' ? sayB : say)(st, t, s); } catch (e) {} }, name = k => (IT[k] || [])[1] || k;

  /* ---------- ① 쟁반: 주문한 메뉴는 카운터마다 줄을 서고, 맨 앞 하나만 쟁반에 올라온다. 가져가야 다음 것이 올라옴(자동 보관 없음) ---------- */
  const KEY = 'aic.orderQ', V = { shop: 'bar_snack', cafe: 'bar_cafe' }, AT = { shop: ['confiserie', -1.36, .882, -.70, .25], cafe: ['cafe', -1.415, .902, -.70, .2] }, Q = [], TR = {}; let seq = 0, HAND = null, SEL = null, GO = null;
  const prep = k => { let s = 5; try { s = CineOrderPickup204.prepareSeconds(k); } catch (e) {} return Math.min(10, s === 30 ? 5 : s) * 1000; };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(Q.map(e => ({ id: e.id, k: e.k, v: e.v, left: e.left })))); } catch (e) {} };
  const front = v => Q.find(e => e.v === v), ready = v => { const e = front(v); return e && e.at && Date.now() >= e.at ? e : null; };
  W.cineOrderPending = () => Q.length; W.cineOrderHas = k => Q.some(e => e.k === k); W.cineOrderQueued = v => v in V; W.cineOrderPrep = () => null; W.cineOrderCtx = () => {}; Object.assign(A, { ordEat() {}, ordBag() {} });
  W.cineOrderEnqueue = (v, items) => { items.forEach(k => Q.push({ id: 'o' + Date.now().toString(36) + (++seq), k, v })); save(); say1(VSTAFF[v], items.length > 1 ? '준비되는 대로 쟁반에 하나씩 올려 드릴게요!' : '준비되면 쟁반에 올려 드릴게요!'); hudUpd(); };
  const mat = (c, s = 60) => new THREE.MeshPhongMaterial({ color: new THREE.Color(c).convertSRGBToLinear(), specular: 0x8a6a3a, shininess: s });
  /* 놋쇠 쟁반: 둥근 네모 판 + 말린 테 + 양쪽 손잡이, 카페만 종이 받침 */
  const tray = (hw, paper) => { const g = new THREE.Group(), hd = .155, R = .06, brass = mat(0xb98f4c), lip = mat(0xdab56c), shape = (w, d, r) => { const s = new THREE.Shape(); s.moveTo(-w + r, -d); s.lineTo(w - r, -d); s.absarc(w - r, -d + r, r, -Math.PI / 2, 0); s.lineTo(w, d - r); s.absarc(w - r, d - r, r, 0, Math.PI / 2); s.lineTo(-w + r, d); s.absarc(-w + r, d - r, r, Math.PI / 2, Math.PI); s.lineTo(-w, -d + r); s.absarc(-w + r, -d + r, r, Math.PI, Math.PI * 1.5); return s; };
    const add = (geo, m, y) => { const o = new THREE.Mesh(geo, m); o.rotation.x = -Math.PI / 2; o.position.y = y; g.add(o); return o; }; add(new THREE.ExtrudeGeometry(shape(hw, hd, R), { depth: .008, bevelEnabled: false, curveSegments: 10 }), brass, 0);
    const pts = shape(hw, hd, R).getPoints(10).map(p => new THREE.Vector3(p.x, .017, p.y)); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 90, .008, 8, true), lip));
    [-1, 1].forEach(s => { const h = new THREE.Mesh(new THREE.TorusGeometry(.045, .006, 8, 16, Math.PI), lip); h.position.set(s * (hw + .002), .018, 0); h.rotation.set(Math.PI / 2, 0, s > 0 ? -Math.PI / 2 : Math.PI / 2); g.add(h); });
    if (paper) add(new THREE.CircleGeometry(.105, 32), new THREE.MeshLambertMaterial({ color: 0xf1eadc }), .0095); return g; };
  const build = () => { const b = B(); if (!b || !b.ITEMS) return; for (const v in V) if (!TR[v]) { const it = b.ITEMS.find(i => i.p.kind === V[v]); if (!it || !it.ext) continue; let host; it.ext.traverse(o => { if (o.name === AT[v][0]) host = o; }); if (!host) continue;
      // bar_snack.glb 앞줄의 조명과 돔을 정렬하고 사탕병을 옆 진열대 앞으로 이동
      if (v === 'shop') it.ext.traverse(o => {
        if (!o.isMesh || !['confiserie_props','treat_food','treat_glass_stand','treat_glass_dome'].includes(o.name)) return;
        const geo = o.geometry.clone(), p = geo.attributes.position;
        for(let i=0;i<p.count;i++){
          const x=p.getX(i), z=p.getZ(i);
          if(z>=-.4) continue;
          if(o.name==='confiserie_props'){
            if(x<0){p.setX(i,x-.08);p.setZ(i,z-.055)}
          } else if(x<-.65){p.setX(i,x-.466);p.setZ(i,z+.33)}
          else p.setX(i,x+(x<.08?-.055:-.075));
        }
        geo.computeBoundingBox();geo.computeBoundingSphere();o.geometry=geo;
      });
      it.ext.updateMatrixWorld(true); const [, x, y, z, hw] = AT[v], g = tray(hw, v === "cafe"), sc = host.getWorldScale(new THREE.Vector3()).x; g.position.copy(host.localToWorld(new THREE.Vector3(x, y, z))); g.rotation.y = (it.p.rot || 0) + Math.PI; g.scale.setScalar(sc); g.name = 'box-tray-' + v; g.traverse(o => { o.userData.deco = true; });
      const hit = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + .08, .42, .4), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = .2; hit.userData.deco = true; g.add(hit); b.S.add(g); TR[v] = { base: v === "shop" ? .008 : .012, g, hit, it: null, id: null }; } };
  /* 쟁반 위 메뉴: 손에 드는 모양과 같은 것을 쟁반 크기에 맞춤 */
  const put = (T, e) => { if (T.it) { T.g.remove(T.it); T.it = null; } T.id = e ? e.id : null; if (!e) return; let m; try { m = itemMesh(e.k); } catch (x) { return; } const gp = m.getObjectByName('grip'); if (gp) gp.parent.remove(gp); const h = new THREE.Group(); h.add(m); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); const bb = new THREE.Box3().setFromObject(m), s = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), k = .27 / Math.max(s.x, s.y, s.z, .01); m.position.set(-c.x, -bb.min.y, -c.z); h.scale.setScalar(k); h.position.y = T.base; h.traverse(o => { o.userData.deco = true; }); T.g.add(h); T.it = h; T.pop = performance.now(); };
  const busy = () => (typeof EAT !== 'undefined' && EAT && !EAT.cancel) || !!HAND;
  const drop = e => { const i = Q.indexOf(e); if (i >= 0) Q.splice(i, 1); if (SEL === e) SEL = null; save(); }, handOff = () => { HAND = null; hudUpd(); };
  const take = e => { if (busy()) { SEL = e; SEL.t = performance.now(); hudUpd(); return; } const it = { k: e.k }; if (e.left != null) it.left = e.left; drop(e); HELD.unshift(it); QA115_OFF = false; QA88_N = HELD.length; HAND = it; refreshMe(); hudUpd(); };
  const near = v => { const b = B(), T = TR[v]; return Math.hypot(b.pos.x - T.g.position.x, b.pos.z - T.g.position.z) < 1.9; };
  W.boxTrayTap = rc => { const b = B(); if (!b || !W.me || b.sitState()) return false; for (const v in TR) { const T = TR[v], h = rc.intersectObject(T.hit, false)[0]; if (!h || h.distance > 14 || Math.abs(T.g.position.y - b.pos.y) > 2) continue; const e = ready(v); if (!e) continue; try { dismissActor(); } catch (x) {}
      if (near(v)) take(e); else { const r = T.g.rotation.y, d = 1.15; GO = { v, id: e.id, t: performance.now() }; W.walkTo(W.me, T.g.position.x + Math.sin(r) * d, T.g.position.z + Math.cos(r) * d); } return true; } return false; };
  Object.assign(A, { boxEat() { const i = HELD.indexOf(HAND); HAND = null; if (i >= 0) startEat(i); hudUpd(); }, boxBag() { QA115_OFF = true; HAND = null; refreshMe(); hudUpd(); try { cineBagTip('가방에 넣었어요!'); } catch (e) {} },
    boxTrayBag() { const e = SEL; if (!e) return; const it = { k: e.k }; if (e.left != null) it.left = e.left; drop(e); HELD.push(it); QA88_N = HELD.length; hudUpd(); try { cineBagTip('가방에 넣었어요!'); } catch (x) {} }, boxTrayDrop() { const e = SEL; if (!e) return; drop(e); hudUpd(); toast(name(e.k) + objectParticle(name(e.k)) + ' 버렸어요'); } });
  /* 액션 버튼(게임 qa20Ctx 맨 앞에서 부름) */
  W.boxCtx = add => { if (SEL) return true; /* 먹는 중 = 교체 창(#bxSwap)이 대신 물음 */ if (HAND) { add('boxEat', '먹기'); add('boxBag', '가방에 넣기'); return true; } return false; };
  /* 12/24 20:45 서인님 「먹고 있는 중에 새 메뉴를 터치하면 교체할지 묻는 UI」: 지금 먹는 것(남은 양 고리) → 새 메뉴를 그림으로 보여 주고 바꿔 먹기 · 가방에 넣기 · 버리기.
     화면을 막지 않는 카드라 계속 먹으면서 고를 수 있고, 멀어지거나 X · Esc 면 새 메뉴는 쟁반에 그대로. 다 먹으면 저절로 새 메뉴를 손에 듦 */
  D.head.insertAdjacentHTML('beforeend', `<style>
#bxSwap{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 100px);z-index:58;width:min(392px,calc(100vw - 24px));box-sizing:border-box;padding:18px 18px 16px;border-radius:22px;background:rgba(43,18,24,.92);box-shadow:inset 0 0 0 1px rgba(245,219,170,.26),0 16px 44px rgba(0,0,0,.42);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#f5ebdf;font-family:var(--type-family-ui);transform:translate(-50%,14px) scale(.98);opacity:0;transition:opacity .2s ease,transform .24s cubic-bezier(.2,.8,.3,1)}
#bxSwap.on{opacity:1;transform:translate(-50%,0)}
#bxSwap .sw-x{position:absolute;top:4px;right:4px;width:44px;height:44px;padding:0;border:0;background:none;color:rgba(245,235,223,.72);cursor:pointer}
#bxSwap .sw-row{display:flex;align-items:center;justify-content:center;gap:14px}
#bxSwap .sw-it{width:96px;text-align:center}#bxSwap .sw-pic{position:relative;width:76px;height:76px;margin:0 auto;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#e9c178 calc(var(--k,1)*360deg),rgba(245,235,223,.16) 0)}
#bxSwap .sw-pic::before{content:"";position:absolute;inset:4px;border-radius:50%;background:#4a2a31}#bxSwap .sw-new .sw-pic{background:rgba(245,235,223,.28)}#bxSwap .sw-new .sw-pic::before{background:#f3e7d2}
#bxSwap .sw-pic img{position:relative;width:52px;height:52px;object-fit:contain}
#bxSwap .sw-cap{display:block;margin-top:8px;font-size:11px;line-height:16px;color:rgba(245,235,223,.66)}#bxSwap .sw-nm{display:block;font-size:13px;line-height:18px;font-weight:600;word-break:keep-all}
#bxSwap .sw-ar{flex:none;margin-bottom:42px;color:#e9c178}
#bxSwap p{margin:12px 0 14px;text-align:center;font-size:13px;line-height:20px;color:rgba(245,235,223,.86);word-break:keep-all}
#bxSwap p b{display:block;font-size:15px;line-height:22px;font-weight:600;color:#f5ebdf}#bxSwap p span{display:block;font-size:12px;line-height:18px;color:rgba(245,235,223,.7)}
#bxSwap .sw-act{display:grid;grid-template-columns:1.35fr 1.15fr .8fr;gap:8px}
#bxSwap .sw-act button{min-height:46px;padding:0 6px;border:0;border-radius:12px;font:600 14px/20px var(--type-family-ui);cursor:pointer;background:rgba(245,235,223,.14);color:#f5ebdf;transition:background .16s ease,transform .1s ease}#bxSwap .sw-act .p{background:#f0dfb8;color:#3b151d}#bxSwap .sw-act .d{background:none;color:rgba(245,235,223,.74);font-weight:500}
#bxSwap .sw-act button:active{transform:scale(.97)}#bxSwap button:focus-visible{outline:2px solid #fff;outline-offset:2px}@media(hover:hover){#bxSwap .sw-act button:hover{background:rgba(245,235,223,.24)}#bxSwap .sw-act .p:hover{background:#fbeecb}#bxSwap .sw-act .d:hover{background:rgba(245,235,223,.1)}}
@media(prefers-reduced-motion:reduce){#bxSwap{transition:none}}</style>`);
  const eating = () => typeof EAT !== 'undefined' && EAT && !EAT.cancel ? EAT : null, ro = k => { const n = name(k), c = n.charCodeAt(n.length - 1), j = c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 : 0; return n + (j && j !== 8 ? '으로' : '로'); };
  let CARD = null; const shutCard = () => { if (!CARD) return; const c = CARD; CARD = null; c.classList.remove('on'); setTimeout(() => c.remove(), 240); };
  const openCard = e => { shutCard(); const E0 = eating(), cur = E0 ? E0.it.k : HAND ? HAND.k : null; if (!cur) return; const c = E('section'); c.id = 'bxSwap'; c.e = e; c.setAttribute('role', 'dialog'); c.setAttribute('aria-labelledby', 'bxSwapT'); const item = (k, cap, cls) => { const d = E('div', 'sw-it ' + cls), p = E('span', 'sw-pic'), im = E('img'); im.alt = ''; im.src = W.qa115Thumb(k); p.append(im); d.append(p, E('span', 'sw-cap', cap), E('span', 'sw-nm', name(k))); return d; };
    const row = E('div', 'sw-row'), ar = E('span', 'sw-ar'); ar.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>'; row.append(item(cur, E0 ? '먹는 중' : '들고 있음', 'sw-cur'), ar, item(e.k, '새 메뉴', 'sw-new'));
    const p = E('p'); p.append(E('b', '', ro(e.k) + (E0 ? ' 바꿔 먹을까요?' : ' 바꿔 들까요?')), E('span', '', E0 ? '먹던 건 남은 만큼 가방에 넣어 둘게요.' : '들고 있던 건 가방에 넣어 둘게요.')); p.id = 'bxSwapT';
    const act = E('div', 'sw-act'); [[E0 ? '바꿔 먹기' : '바꿔 들기', 'p', 'boxTraySwap'], ['가방에 넣기', '', 'boxTrayBag'], ['버리기', 'd', 'boxTrayDrop']].forEach(([t, k, a]) => { const b = E('button', k, t); b.type = 'button'; b.dataset.x = a; b.onclick = () => A[a](); act.append(b); });
    const x = E('button', 'sw-x'); x.type = 'button'; x.setAttribute('aria-label', '닫기'); x.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'; x.onclick = () => { SEL = null; hudUpd(); }; c.append(x, row, p, act);
    ['pointerdown', 'pointerup', 'click', 'wheel'].forEach(t => c.addEventListener(t, q => q.stopPropagation())); D.body.append(c); CARD = c; requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('on'))); };
  D.addEventListener('keydown', q => { if (q.key === 'Escape' && CARD) { SEL = null; hudUpd(); } });
  A.boxTraySwap = () => { const e = SEL; if (!e) return; const it = { k: e.k }; if (e.left != null) it.left = e.left;
    if (eating()) { if (cineEatSwapThen(() => { drop(e); HELD.unshift(it); QA115_OFF = false; QA88_N = HELD.length; refreshMe(); startEat(0); hudUpd(); })) { SEL = null; hudUpd(); } else toast('지금은 바꿀 수 없어요'); return; }
    if (HAND) { const i = HELD.indexOf(HAND); if (i >= 0) { HELD.splice(i, 1); HELD.push(HAND); } HAND = null; SEL = null; take(e); try { cineBagTip('가방에 넣었어요!'); } catch (x) {} } };
  const cardTick = () => { if (!SEL) { shutCard(); return; } if (!busy()) { const e = SEL; SEL = null; shutCard(); take(e); return; } /* 그사이 다 먹었으면 바로 손에 듦 */ if (!CARD || CARD.e !== SEL) openCard(SEL); const q = eating(); if (CARD && q) { const n = performance.now() / 1000; CARD.querySelector('.sw-cur .sw-pic').style.setProperty('--k', Math.max(0, Math.min(1, (q.until - n) / QA341_EAT)).toFixed(3)); } };
  W.cineOrderTick = () => { build(); cardTick(); const now = Date.now(), t = performance.now(); if (HAND && (HELD.indexOf(HAND) < 0 || QA115_OFF || (typeof EAT !== 'undefined' && EAT))) handOff(); if (SEL && (Q.indexOf(SEL) < 0 || !TR[SEL.v] || !near(SEL.v))) { SEL = null; hudUpd(); }
    if (GO) { const e = ready(GO.v); if (!e || e.id !== GO.id || t - GO.t > 20000) GO = null; else if (near(GO.v)) { GO = null; const b = B(), T = TR[e.v]; b.P.rotation.y = Math.atan2(T.g.position.x - b.pos.x, T.g.position.z - b.pos.z); take(e); } else if (t - GO.t > 1500 && !W.boxMoving()) GO = null; }
    for (const v in V) { const e = front(v), T = TR[v]; if (e && !e.at) e.at = now + prep(e.k); if (!T) continue; const r = ready(v); if ((r ? r.id : null) !== T.id) { put(T, r); if (r) { try { beep(); } catch (x) {} say1(VSTAFF[v], name(r.k) + ' 나왔어요!', 3); } } if (T.it && T.pop) { const k = Math.min(1, (t - T.pop) / 260); T.it.position.y = T.base + .08 * (1 - k) * (1 - k); if (k === 1) T.pop = 0; } } };
  try { JSON.parse(localStorage.getItem(KEY) || '[]').forEach(o => { if (o && IT[o.k] && o.v in V) Q.push({ id: o.id || 'r' + (++seq), k: o.k, v: o.v, left: o.left == null ? undefined : o.left, at: 1 }); }); } catch (e) {}
  W.CINE_ORDQ = { Q, TR, state: () => ({ hand: HAND && HAND.k, sel: SEL && SEL.k }) };

  /* ---------- ② 티켓 창: 게임의 공통 모달 + 수첩 「친구」와 같은 가로 목록. 여러 편을 골라 한 번에 구매 → 가방에 저장(펀칭은 입장할 때) ---------- */
  D.head.insertAdjacentHTML('beforeend', `<style>
.bx-tks{display:grid;gap:var(--spacing-10)}
.bx-tk.cine-list-row{width:100%;text-align:left;cursor:pointer;font:inherit;box-shadow:inset 0 0 0 0 var(--ds-pal-primary-500,#84202f);transition:box-shadow .16s ease,opacity .16s ease}
.bx-tk[aria-checked="true"]{box-shadow:inset 0 0 0 2px #84202f}.bx-tk[disabled]{opacity:.55;cursor:default}.bx-tk:focus-visible{outline:2px solid #f5ebdf;outline-offset:2px}
.bx-tk img{flex:none;width:92px;height:62px;border-radius:var(--radius-8);object-fit:cover;object-position:50% 28%;background:#2a1519}
.bx-tk.cine-list-row[data-style="bubble"] .cine-friend-name{display:block;font-size:var(--type-size-15);line-height:22px;font-weight:600;color:var(--ds-pal-primary-900,#2c1319);word-break:keep-all}
.bx-tk.cine-list-row[data-style="bubble"] .cine-list-row__description{font-size:var(--type-size-12);line-height:18px;color:#6d4a50}
.bx-tk__ck{flex:none;width:24px;height:24px;border-radius:50%;border:1.5px solid rgba(60,20,28,.38);display:grid;place-items:center;color:transparent}.bx-tk[aria-checked="true"] .bx-tk__ck{background:#84202f;border-color:#84202f;color:#fff}.bx-tk__own{flex:none;font-size:var(--type-size-12);color:#6d4a50}
/* 상영작 사진을 칸에 꽉 채움(12/24 19:40) */
.cine-screening .cine-screening__art>img{width:100%;height:100%;max-width:none;aspect-ratio:auto;object-fit:cover;object-position:50% 50%}
.vc-modal .cine-screening[data-kind="available"] .cine-screening__art{flex:none;width:100%;height:auto;aspect-ratio:189/293;justify-content:center;background:rgba(0,0,0,.18)}
.cine-screening .cine-screening__art img{width:100%;height:100%;max-width:none;object-fit:cover}
</style>`);
  const CK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  W.boxTickets = () => { try { dismissActor(); } catch (e) {} const films = UI545.inv.films().filter(f => !f.closed && f.hallId), own = h => { refTK(); return TK.some(k => k.hall === h && k.end > nowS()); }, pick = new Set(), root = E('div', 'vc-inventory'), list = E('div', 'cine-notebook__rows bx-tks'); let buyBtn = null;
    const paint = () => { if (!buyBtn) return; buyBtn.disabled = !pick.size; buyBtn.textContent = pick.size > 1 ? pick.size + '장 구매하기' : '구매하기'; };
    films.forEach(f => { const has = own(f.hallId), r = E('button', 'cine-list-row cine-friend-row bx-tk'); r.type = 'button'; r.dataset.style = 'bubble'; r.dataset.cineSurface = 'light'; r.dataset.hall = f.hallId; r.setAttribute('role', 'checkbox'); r.setAttribute('aria-checked', 'false'); const im = E('img'); im.alt = ''; im.src = f.src || ''; const c = E('div', 'cine-list-row__text'); c.append(E('strong', 'cine-friend-name', f.title), E('p', 'cine-list-row__description', [f.hall, f.credit, f.duration].filter(Boolean).join(' · ')));
      r.append(im, c); if (has) { r.disabled = true; r.append(E('span', 'bx-tk__own', '보유 중')); } else { const k = E('span', 'bx-tk__ck'); k.innerHTML = CK; r.append(k); r.onclick = () => { const on = !pick.has(f.hallId); on ? pick.add(f.hallId) : pick.delete(f.hallId); r.setAttribute('aria-checked', String(on)); paint(); }; } list.append(r); });
    root.append(list); const buy = () => { const n = [...pick].sort().map(h => { const sc = hallSC(hallCfg(h)); SC[sc.id] = sc; return API.buyTicket(sc); }).filter(r => r.ok).length; if (!n) return false; refTK(); setTimeout(() => { hudUpd(); toast('티켓 ' + n + '장을 가방에 넣었어요'); try { cineBagTip('티켓을 넣었어요!'); } catch (e) {} }, 0); };
    const d = UI545.modal.open({ contentPattern: true, title: '티켓 구매하기', description: '보고 싶은 영화를 골라 주세요. 여러 편을 함께 고를 수 있어요.', content: root, buttons: [{ label: '취소', cancel: true }, { label: '구매하기', primary: true, disabled: true, onClick: buy }] }); buyBtn = d.querySelector('.vc-modal-footer button.primary'); paint(); };
  PANELS.booth = W.boxTickets; A.boxBuy = W.boxTickets; if (UI545._prodBooth) UI545._prodBooth = W.boxTickets;
  /* 직원 팝오버: 매표소 = 「티켓 구매하기」 하나. 검표원 = 티켓이 있으면 입장하기(맥스는 2 · 3 · 4관), 맥스에게는 구매도 가능 */
  const mine = h => TK.find(k => k.hall === h && k.end > nowS()), halls = u => u.ticketHall === 2 ? [2, 3, 4] : [u.ticketHall];
  W.boxStaffBtns = (u, bt) => { if (!u.ticketHall) return ''; const L = halls(u).filter(mine); return L.map(h => bt('boxIn' + h, '', L.length > 1 || h > 2 ? h + '관 입장하기' : '입장하기')).join('') + (u.ticketHall === 2 ? bt('boxBuy', '', '티켓 구매하기') : ''); };
  [1, 2, 3, 4].forEach(h => { A['boxIn' + h] = () => { refTK(); const tk = mine(h); dismissActor(); if (tk) qa24Enter(tk, { staff: 1 }); }; });
  const max = () => { const st = STAFF[2]; if (!st) return; refTK(); const u = st.userData; u.ticketHall = 2; if (W.me) st.rotation.y = Math.atan2(W.me.position.x - st.position.x, W.me.position.z - st.position.z); say1(st, [2, 3, 4].some(mine) ? '어서 오세요. 입장하시겠어요?' : '어서 오세요. 티켓은 여기서도 구매하실 수 있어요.', 5); try { dismissActor(); ACTOR_SESSION = { target: st, phase: 'menu', saved: { path: [], spot: u.spot, after: u.after, roamActive: u.roamActive } }; showActorMenu(st, true); } catch (e) {} };
  const wait = setInterval(() => { if (!STAFF[2]) return; clearInterval(wait); STAFF[3] = STAFF[4] = STAFF[2]; [2, 3, 4].forEach(h => { __guide198[h] = max; }); }, 300);

  /* ---------- ③ 상영관: 들어서면 상영 중인 영화가 보이고, 안내원이 랜턴을 들고 다가와 물음 ---------- */
  D.head.insertAdjacentHTML('beforeend', `<style>
#bxTalk{position:fixed;left:50%;bottom:max(28px,calc(env(safe-area-inset-bottom) + 20px));z-index:60;width:min(620px,calc(100vw - 32px));transform:translate(-50%,16px);opacity:0;transition:opacity .28s ease,transform .28s ease;font-family:var(--type-family-ui);color:#f5ebdf}
#bxTalk.on{opacity:1;transform:translate(-50%,0)}
#bxTalk .bx-box{position:relative;padding:26px 24px 20px 152px;border-radius:20px;background:rgba(43,18,24,.9);box-shadow:inset 0 0 0 1px rgba(245,219,170,.28),0 18px 50px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
#bxTalk .bx-face{position:absolute;left:16px;bottom:0;width:124px;height:158px;object-fit:contain;object-position:50% 100%;border-bottom-left-radius:16px;pointer-events:none}
#bxTalk .bx-name{position:absolute;top:-14px;left:152px;padding:4px 12px;border-radius:99px;background:#f0dfb8;color:#3b151d;font-size:13px;line-height:20px;font-weight:600}
#bxTalk .bx-text{margin:0;min-height:72px;font-size:15px;line-height:24px;word-break:keep-all;overflow-wrap:break-word}
#bxTalk .bx-acts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
#bxTalk button{min-height:48px;padding:0 14px;border:0;border-radius:12px;font:600 15px/22px var(--type-family-ui);cursor:pointer;transition:background .16s ease,transform .1s ease}#bxTalk button:active{transform:scale(.98)}#bxTalk button:focus-visible{outline:2px solid #fff;outline-offset:2px}
#bxTalk .a{background:#f0dfb8;color:#3b151d}#bxTalk .b{background:rgba(245,235,223,.14);color:#f5ebdf}@media(hover:hover){#bxTalk .a:hover{background:#fbeecb}#bxTalk .b:hover{background:rgba(245,235,223,.24)}}
@media(max-width:560px){#bxTalk .bx-box{padding:24px 16px 16px 112px}#bxTalk .bx-face{left:4px;width:104px;height:134px;bottom:78px}#bxTalk .bx-name{left:112px}#bxTalk .bx-text{min-height:120px;font-size:14px;line-height:22px}#bxTalk .bx-acts{margin-left:-96px}}
body.bx-talk #ui545 .vc-dock,body.bx-talk #ctxbar,body.bx-talk #cine #watch,body.bx-talk #cine-pp{visibility:hidden}@media(prefers-reduced-motion:reduce){#bxTalk{transition:none}}
</style>`);
  let LIVE = 0, TALK = null, run = 0; W.boxLive = () => LIVE; W.boxTalkOpen = () => !!TALK;
  const pseudo = h => ({ kind: 'cine', hall: h, idx: -1, live: 1 }); W.boxLiveSeat = s => s || pseudo(LIVE);
  const T0 = W.qa284Title; W.qa284Title = (...a) => LIVE ? Promise.resolve() : T0(...a); /* 함께보기로 중간에 들어가면 제목 카드 없이 바로 */
  /* 함께보기 = 하루 종일 이어서 상영: 같은 시각에는 누구나 같은 장면(게임 liveStart). 3초 넘게 어긋나거나 잠시멈췄다 이어 보면 지금 장면으로 맞춤 */
  setInterval(() => { try { if (!LIVE || !curSp || !curSc || CINE_DONE || W.QA421P || !yt || !yt.getPlayerState || yt.getPlayerState() !== 1) return; const s = liveStart(curSc.film), at = nowS() - s; if (Math.abs(yt.getCurrentTime() - at) < 3) return; [ODS[curSp.hall], curSc, ytWant].forEach(o => { if (!o) return; const d = o.end - o.start; o.start = s; if (d > 0) o.end = s + d; }); yt.seekTo(at, true); } catch (e) {} }, 2500);
  const startLive = h => { const f = nowFilm(hallCfg(h)); if (curSp) closeCine(); LIVE = h; W.CINE_FIN = 0; W.QA234CT = W.QA234CT || {}; QA234CT[h] = 1; W.QA234OFF = { h, f: f.id, e: Math.max(0, nowS() - liveStart(f)) }; try { CinemaAudio.unlock(); } catch (e) {} openCine(pseudo(h)); hudUpd(); };
  const stopLive = () => { if (!LIVE) return; LIVE = 0; if (curSp) closeCine(); W.QA234OFF = null; W.QA234CT = {}; hudUpd(); }; W.boxLiveStop = stopLive;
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
  const closeTalk = () => { if (!TALK) return; const t = TALK; TALK = null; D.body.classList.remove('bx-talk'); t.classList.remove('on'); setTimeout(() => t.remove(), 300); };
  const talk = (O, text, acts) => { closeTalk(); const r = E('section'); r.id = 'bxTalk'; r.setAttribute('role', 'dialog'); r.setAttribute('aria-labelledby', 'bxTalkN'); r.setAttribute('aria-describedby', 'bxTalkT'); const bx = E('div', 'bx-box'), im = E('img', 'bx-face'), n = E('div', 'bx-name', '안내원 자닌'), p = E('p', 'bx-text', text), ac = E('div', 'bx-acts'); im.alt = ''; const src = portrait(O); if (src) im.src = src; else im.hidden = true; n.id = 'bxTalkN'; p.id = 'bxTalkT';
    acts.forEach(([t, c, f]) => { const b = E('button', c, t); b.type = 'button'; b.onclick = () => { closeTalk(); f(); }; ac.append(b); }); bx.append(im, n, p, ac); r.append(bx); ['pointerdown', 'pointerup', 'click', 'wheel'].forEach(t => r.addEventListener(t, e => e.stopPropagation())); D.body.append(r); D.body.classList.add('bx-talk'); TALK = r; requestAnimationFrame(() => requestAnimationFrame(() => r.classList.add('on'))); r.tabIndex = -1; r.style.outline = 'none'; r.focus({ preventScroll: true }); };
  const home = O => { const u = O.u; if (O.lan) { u.remove(O.lan); O.lan = null; } if (u.userData.arms) u.userData.arms[0].rotation.x = 0; u.position.set(O.hx, O.hy, O.hz); u.rotation.y = 0; legs(u); O.busy = false; };
  W.boxLantern = () => { const L = W.QA230OUV || {}; for (const k in L) if (L[k].lan) return L[k].lan; return null; };
  W.boxHallEnter = async h => { const my = ++run; closeTalk(); if (!h) { stopLive(); Object.values(W.QA230OUV || {}).forEach(O => { if (O.lan) home(O); }); return; } startLive(h);
    const O = W.QA230OUV && QA230OUV[h], b = B(); if (!O || !W.me) return; O.busy = true; const u = O.u, y = b.pos.y, x0 = O.cx + .18, z0 = b.pos.z; if (O.lan) u.remove(O.lan); O.lan = lantern(u); u.position.set(x0 + 2.2, y, z0 - 3.4); u.visible = true;
    if (!await walk(u, [[x0 + .5, z0 - 1.9], [x0, z0 - 1.05]], my)) return; u.rotation.y = Math.atan2(b.pos.x - u.position.x, b.pos.z - u.position.z);
    const back = t => { say1(u, t, 4); setTimeout(async () => { if (my !== run) return; if (await walk(u, [[x0, u.position.z - .6], [x0, -13.2], [O.hx + .5, -13.2]], my)) home(O); }, 2600); };
    talk(O, '현재 영화가 상영 중입니다. ‘함께보기’를 선택하시면 다른 유저들과 함께 관람하실 수 있고, ‘혼자보기’를 선택하시면 처음부터 다시 보실 수 있어요. 어떻게 보시겠어요?', [['함께보기', 'a', () => { hudUpd(); back('편한 자리에 앉아 주세요. 즐거운 관람 되세요.'); }], ['혼자보기', 'b', () => { stopLive(); back('자리에 앉으시면 처음부터 상영해 드릴게요.'); }]]); };
})();
