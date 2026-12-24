/* 12/24 19:40 서인님: ① 매점 · 카페 쟁반(메뉴를 하나씩 올려 줌) ② 매표소 · 맥스 티켓 창(가로 목록 · 여러 장) ③ 상영관에 들어서면 안내원이 랜턴을 들고 와 함께보기 / 혼자보기를 물음.
   불러오는 순서: 게임 코드(game_parts · ui545)와 snack_menu.js 다음 */
(() => {
  const W = window, D = document, B = () => W.boxB, E = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const say1 = (st, t, s = 4) => { try { (typeof sayB === 'function' ? sayB : say)(st, t, s); } catch (e) {} }, name = k => (IT[k] || [])[1] || k;

  /* ---------- ① 쟁반: 주문한 메뉴는 카운터마다 줄을 서고, 맨 앞 하나만 쟁반에 올라온다. 가져가야 다음 것이 올라옴(자동 보관 없음) ---------- */
  const KEY = 'aic.orderQ', V = { shop: 'bar_snack', cafe: 'bar_cafe' }, AT = { shop: ['confiserie', -1.36, .882, -.70, .25], cafe: ['cafe', -1.415, .902, -.70, .2] }, Q = [], TR = {}; let seq = 0, HAND = null, SEL = null, GO = null;
  /* 12/24 22:52 서인님 「10초~5분, 비싼 메뉴일수록 길게」: 가격 데이터가 없어 노션 이용 등급과 손이 가는 정도로 매긴 순서(초) */
  const SEC = { eau_gazeuse: 10, orangeade: 20, dragee: 30, noisette: 40, pastille: 60, nougat: 90, pate_fruit: 180, marron: 300,
    espresso: 10, tea_black: 20, tea_mint: 30, creme: 40, jus_orange: 60, citron_presse: 80, croi: 100, pain_choc: 130, eclair: 160, cake: 200, apple_pie: 240, sable: 300 };
  const prep = k => (SEC[k] || 30) * 1000;
  /* 12/24 23:03 서인님 「등급 표기」: 메뉴 이용 등급 = 노션 간식 테이블(미정은 잠그지 않음). 회원 등급 기능이 아직 없어 지금은 모두 「랑데부」로 봄 → 에투알부터 잠김. 등급이 생기면 cineMyGrade 만 바꾸면 됨 */
  const RANK = ['게스트', '랑데부', '에투알', '에투알 파리'], GR = { noisette: 1, dragee: 1, orangeade: 1, citron_presse: 1, pastille: 2, nougat: 2, pate_fruit: 3, marron: 3, sable: 3 };
  W.cineMyGrade = W.cineMyGrade || (() => '랑데부'); W.cineMenuLock = (v, k) => v in V && (GR[k] || 0) > RANK.indexOf(W.cineMyGrade()) ? RANK[GR[k]] : '';
  W.cineMenuWait = (v, k) => { if (!(v in V)) return ''; const s = SEC[k] || 30, m = Math.floor(s / 60), r = s % 60; return [m && m + '분', r && r + '초'].filter(Boolean).join(' '); };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(Q.map(e => ({ id: e.id, k: e.k, v: e.v, left: e.left, at: e.at, d: e.d })))); } catch (e) {} };
  /* 메뉴마다 따로 셈. 다 된 것은 3단 트레이 빈자리에 바로 올라감(최대 5개) */ const on = (v, id) => TR[v] ? TR[v].slots.find(q => q && (id ? q.e.id === id : true)) : null;
  W.cineOrderPending = () => Q.length; W.cineOrderHas = k => Q.some(e => e.k === k); W.cineOrderQueued = v => v in V; W.cineOrderPrep = () => null; W.cineOrderCtx = () => {}; Object.assign(A, { ordEat() {}, ordBag() {} });
  W.cineOrderEnqueue = (v, items) => { const n = Date.now(); items.forEach(k => Q.push({ id: 'o' + n.toString(36) + (++seq), k, v, d: prep(k), at: n + prep(k) })); save(); say1(VSTAFF[v], items.length > 1 ? '준비되는 대로 트레이에 올려 드릴게요!' : '준비되면 트레이에 올려 드릴게요!'); hudUpd(); };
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
      const hit = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + .08, .62, .4), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = .3; hit.userData.deco = true; g.add(hit); b.S.add(g); TR[v] = { g, hit, slots: [null, null, null, null, null] }; } };
  /* 쟁반 위 메뉴: 손에 드는 모양과 같은 것을 쟁반 크기에 맞춤 */
  const off = (T, i) => { const q = T.slots[i]; if (q && q.h) T.g.remove(q.h); T.slots[i] = null; };
  const put = (T, i, e) => { const [x, y, z, size] = T.g.userData.at[i], q = T.slots[i] = { e, h: null, y, t: performance.now() }; let m; try { m = itemMesh(e.k); } catch (_) { return; } const gp = m.getObjectByName('grip'); if (gp) gp.parent.remove(gp); const h = new THREE.Group(); h.add(m); m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); const bb = new THREE.Box3().setFromObject(m), s = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), k = size / Math.max(s.x, s.y, s.z, .01); m.position.set(-c.x, -bb.min.y, -c.z); h.scale.setScalar(k); h.position.set(x, y, z); h.traverse(o => { o.userData.deco = true; }); T.g.add(h); q.h = h; };
  const busy = () => (typeof EAT !== 'undefined' && EAT && !EAT.cancel) || !!HAND;
  const drop = e => { const i = Q.indexOf(e); if (i >= 0) Q.splice(i, 1); if (SEL === e) SEL = null; save(); }, handOff = () => { HAND = null; hudUpd(); };
  const take = e => { if (busy()) { SEL = e; SEL.t = performance.now(); hudUpd(); return; } const it = { k: e.k }; if (e.left != null) it.left = e.left; drop(e); HELD.unshift(it); QA115_OFF = false; QA88_N = HELD.length; HAND = it; refreshMe(); hudUpd(); };
  const near = v => { const b = B(), T = TR[v]; return Math.hypot(b.pos.x - T.g.position.x, b.pos.z - T.g.position.z) < 1.9; };
  W.boxTrayTap = rc => { const b = B(); if (!b || !W.me || b.sitState()) return false; for (const v in TR) { const T = TR[v], h = rc.intersectObject(T.hit, false)[0]; if (!h || h.distance > 14 || Math.abs(T.g.position.y - b.pos.y) > 2) continue; /* 누른 자리에서 가장 가까운 메뉴 */ let e = null, bd = 1e9; T.slots.forEach(q => { if (!q || !q.h) return; const d = rc.ray.distanceToPoint(q.h.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, .07, 0))); if (d < bd) { bd = d; e = q.e; } }); if (!e) continue; try { dismissActor(); } catch (x) {}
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
  /* 12/24 22:52 · 22:53 서인님: 준비 중 = 점원 머리 위에 원형 메뉴(ui545/components/snack-pickup.css 의 칩 그대로) + 남은 시간. 준비 중 배경은 흰색 */
  D.head.insertAdjacentHTML('beforeend', `<style>
.bx-prep{position:fixed;left:0;top:0;z-index:20;width:max-content;pointer-events:none;transform-origin:50% 100%}.bx-prep[hidden]{display:none}
.bx-prep .cine-order-pickup__items{flex-wrap:nowrap}.bx-prep .cine-order-pickup__item{pointer-events:none}
.bx-prep .cine-order-pickup__item:not([data-ready="true"]) .cine-order-pickup__tile{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}
.bx-prep .cine-order-pickup__item:not([data-ready="true"]) .cine-order-pickup__tile>img{opacity:.5}
.bx-prep .cine-order-pickup__tile::after{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#84202f var(--cine-order-angle,0deg),rgba(132,32,47,.16) 0);-webkit-mask:radial-gradient(closest-side,#0000 calc(100% - 4px),#000 calc(100% - 3px));mask:radial-gradient(closest-side,#0000 calc(100% - 4px),#000 calc(100% - 3px))}
.bx-prep .cine-order-pickup__item[data-ready="true"] .cine-order-pickup__tile::after{display:none}
.bx-prep__more{align-self:center}</style>`);
  const HEAD = {}, clock = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const headTick = () => { const b = B(), X = W.__box; if (!b || !X || !X.NPCS) return; const now = Date.now(); for (const v in V) { let h = HEAD[v]; const L = Q.filter(e => e.v === v && !on(v, e.id)).sort((a, c) => a.at - c.at), n = X.NPCS.find(o => o.staff === v), hide = () => { if (h) h.el.hidden = true; };
      if (!L.length || !n || (n.obj.userData.b)) { hide(); continue; } /* 말하는 동안은 말풍선이 그 자리를 씀 */
      const p = n.obj.position, d = Math.hypot(p.x - X.C.position.x, p.z - X.C.position.z), q = new THREE.Vector3(p.x, n.top + .34, p.z).project(X.C); if (q.z > 1 || d > 15 || Math.abs(p.y - b.pos.y) > 2.5) { hide(); continue; }
      if (!h) { const el = E('div', 'bx-prep'), row = E('div', 'cine-order-pickup__items'); el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'off'); el.append(row); D.body.append(el); h = HEAD[v] = { el, row, sig: '' }; }
      const S4 = L.slice(0, 4), sig = S4.map(e => e.id).join() + L.length; if (sig !== h.sig) { h.sig = sig; h.row.replaceChildren(...S4.map(e => { const i = E('div', 'cine-order-pickup__item'), t = E('span', 'cine-order-pickup__tile'), im = E('img'); im.alt = name(e.k) + ' 준비 중'; im.src = W.qa115Thumb(e.k); t.append(im); i.append(t, E('span', 'cine-order-pickup__status')); return i; })); if (L.length > 4) h.row.append(E('span', 'cine-order-pickup__status bx-prep__more', '+' + (L.length - 4))); }
      S4.forEach((e, i) => { const c = h.row.children[i], left = e.at - now, ok = left <= 0, st = c.lastChild; c.dataset.ready = String(ok); c.firstChild.style.setProperty('--cine-order-angle', (1 - Math.max(0, left) / Math.max(1, e.d)) * 360 + 'deg'); st.hidden = ok; const tx = ok ? '' : clock(left); if (st.textContent !== tx) st.textContent = tx; });
      h.el.hidden = false; h.el.style.transform = `translate(${((q.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - q.y) / 2 * innerHeight).toFixed(1)}px) translate(-50%,-100%) scale(${Math.max(.6, Math.min(1, 5 / d)).toFixed(3)})`; } };
  W.cineOrderTick = () => { build(); cardTick(); headTick(); const t = performance.now(); if (HAND && (HELD.indexOf(HAND) < 0 || QA115_OFF || (typeof EAT !== 'undefined' && EAT))) handOff(); if (SEL && (Q.indexOf(SEL) < 0 || !TR[SEL.v] || !near(SEL.v))) { SEL = null; hudUpd(); }
    if (GO) { const q = on(GO.v, GO.id), e = q && q.e; if (!e || t - GO.t > 20000) GO = null; else if (near(GO.v)) { GO = null; const b = B(), T = TR[e.v]; b.P.rotation.y = Math.atan2(T.g.position.x - b.pos.x, T.g.position.z - b.pos.z); take(e); } else if (t - GO.t > 1500 && !W.boxMoving()) GO = null; }
    const now = Date.now(); for (const v in V) { const T = TR[v]; if (!T) continue; T.slots.forEach((q, i) => { if (q && Q.indexOf(q.e) < 0) off(T, i); });
      const L = Q.filter(e => e.v === v && now >= e.at && !on(v, e.id)).sort((a, b) => a.at - b.at), fresh = []; for (let i = 0; i < 5 && L.length; i++) if (!T.slots[i]) { const e = L.shift(); put(T, i, e); fresh.push(e); }
      if (fresh.length) { try { beep(); } catch (x) {} say1(VSTAFF[v], name(fresh[0].k) + (fresh.length > 1 ? ' 외 ' + (fresh.length - 1) + '개' : '') + ' 나왔어요!', 3); }
      T.slots.forEach(q => { if (!q || !q.h || !q.t) return; const k = Math.min(1, (t - q.t) / 260); q.h.position.y = q.y + .08 * (1 - k) * (1 - k); if (k === 1) q.t = 0; }); } };
  try { JSON.parse(localStorage.getItem(KEY) || '[]').forEach(o => { if (o && IT[o.k] && o.v in V) Q.push({ id: o.id || 'r' + (++seq), k: o.k, v: o.v, left: o.left == null ? undefined : o.left, at: o.at || 1, d: o.d || 1 }); }); } catch (e) {}
  W.CINE_ORDQ = { Q, TR, state: () => ({ hand: HAND && HAND.k, sel: SEL && SEL.k }) };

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
/* 12/24 22:00 서인님: 산 영화 = 오른쪽 끝 반원 펀칭 + 「구매함」 도장(퀴즈 오답 글자색). 흐리게 하지 않고 눌리지만 않음 */
.bx-tk[data-own="true"]{cursor:default;padding-right:34px;-webkit-mask:radial-gradient(circle 15px at 100% 50%,#0000 14.5px,#000 15px);mask:radial-gradient(circle 15px at 100% 50%,#0000 14.5px,#000 15px)}
.bx-tk__own{flex:none;padding:3px 8px;border:2px solid currentColor;border-radius:6px;outline:1px solid currentColor;outline-offset:-5px;color:var(--ds-color-semantic-pov-choice-wrong-ink);font:700 var(--type-size-14)/22px var(--type-family-ui);letter-spacing:.04em;white-space:nowrap;transform:rotate(-9deg);-webkit-mask:radial-gradient(circle at 22% 30%,#0008 0 1px,#0000 1.4px),radial-gradient(circle at 74% 64%,#0008 0 1.2px,#0000 1.6px),linear-gradient(100deg,#000 0 46%,#000c 58%,#000 72%);mask:linear-gradient(100deg,#000 0 40%,#000b 56%,#000 74%)}
@media(max-width:560px){.bx-tk[data-own="true"]{padding-right:30px}.bx-tk__own{position:absolute;right:20px;bottom:12px;padding:2px 7px;font-size:var(--type-size-13);line-height:20px}.bx-tk[data-own="true"] .bx-tk__info svg{display:none}}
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
  W.boxTickets = () => { try { dismissActor(); } catch (e) {} const films = UI545.inv.films().filter(f => !f.closed && f.hallId), own = h => { refTK(); return TK.some(k => k.hall === h && k.end > nowS()); }, pick = new Set(), wide = f => /^[\w-]{11}$/.test(f.id || '') ? `https://i.ytimg.com/vi/${f.id}/mqdefault.jpg` : (f.info && f.info.thumb) || f.src || '' /* 관마다 그 영화의 16:9 그림(1관은 다른 영화 사진이 들어 있었음) */; let d = null, back = null, top = 0;
    const buy = () => { const n = [...pick].sort().map(h => { const sc = hallSC(hallCfg(h)); SC[sc.id] = sc; return API.buyTicket(sc); }).filter(r => r.ok).length; if (!n) return false; refTK(); setTimeout(() => { hudUpd(); toast('티켓 ' + n + '장을 가방에 넣었어요'); try { cineBagTip('티켓을 넣었어요!'); } catch (e) {} }, 0); };
    const drop = () => { if (back) back.remove(); back = null; if (d) d.style.height = ''; }, bodyOf = () => d.querySelector('.vc-modal-body');
    /* 목록 */
    const list = (reuse, at) => { drop(); const root = E('div', 'vc-inventory'), box = E('div', 'cine-notebook__rows bx-tks'); let go = null, buyBtn = null; const paint = () => { buyBtn.disabled = !pick.size; buyBtn.textContent = pick.size > 1 ? pick.size + '장 구매하기' : '구매하기'; };
      films.forEach(f => { const has = own(f.hallId), r = E('div', 'cine-list-row cine-friend-row bx-tk'); r.dataset.style = 'bubble'; r.dataset.cineSurface = 'light'; r.dataset.hall = f.hallId; const im = E('img'); im.alt = ''; im.src = wide(f); const c = E('div', 'cine-list-row__text'), i = E('button', 'bx-tk__info', '영화 소개 보기'); i.type = 'button'; i.setAttribute('aria-label', f.title + ' 영화 소개 보기'); i.insertAdjacentHTML('beforeend', CV('m9 6 6 6-6 6')); i.onclick = () => detail(f); if (at === f.hallId) go = i;
        c.append(E('strong', 'cine-friend-name', f.title), E('p', 'cine-list-row__description', [f.hall, f.credit, f.duration].filter(Boolean).join(' · ')), i);
        if (has) { r.dataset.own = 'true'; r.append(im, c, E('span', 'bx-tk__own', '구매함')); } else { const b = E('button', 'bx-tk__pick'), k = E('span', 'bx-tk__ck'), set = on => { r.dataset.on = String(on); b.setAttribute('aria-checked', String(on)); }; b.type = 'button'; b.setAttribute('role', 'checkbox'); b.setAttribute('aria-label', f.title + ' 티켓 고르기'); k.innerHTML = CK; set(pick.has(f.hallId)); b.onclick = () => { const on = !pick.has(f.hallId); on ? pick.add(f.hallId) : pick.delete(f.hallId); set(on); paint(); }; r.append(b, im, c, k); }
        box.append(r); });
      root.append(box); d = UI545.modal.open({ reuse, contentPattern: true, title: '티켓 구매하기', description: '보고 싶은 영화를 골라 주세요. 여러 편을 함께 고를 수 있어요.', content: root, buttons: [{ label: '취소', cancel: true }, { label: '구매하기', primary: true, onClick: buy }] }); buyBtn = d.querySelector('.vc-modal-footer button.primary'); paint(); if (go) { bodyOf().scrollTop = top; go.focus({ preventScroll: true }); } };
    /* 영화 소개: 창 크기는 그대로, X 자리에 같은 규격의 이전 버튼. Esc 도 목록으로 */
    const detail = f => { top = bodyOf().scrollTop; const H = d.getBoundingClientRect().height, has = own(f.hallId), on = pick.has(f.hallId), [orig, year] = String((f.raw && f.raw.dir) || '').split(' · '), root = E('div', 'bx-fd'), im = E('img'); im.alt = f.title + '의 한 장면'; im.src = wide(f); im.onerror = () => im.remove();
      if (/i\.ytimg\.com/.test(im.src)) { const q = new Image(); q.onload = () => { if (q.naturalWidth > 640) im.src = q.src; }; q.src = `https://i.ytimg.com/vi/${f.id}/maxresdefault.jpg`; } /* 큰 그림이 있으면 선명한 것으로 */
      root.append(im); if (f.syn) { const s = E('section'); s.append(E('h3', '', '줄거리'), E('p', '', f.syn)); root.append(s); }
      const s = E('section'), dl = E('dl'); [['감독', f.credit], ['개봉', year && year + '년'], ['상영 시간', f.duration], ['상영관', f.hall], ['영상 출처', f.info && f.info.source]].forEach(([a, b]) => { if (!b) return; const r = E('div'); r.append(E('dt', '', a), E('dd', '', b)); dl.append(r); }); s.append(E('h3', '', '작품 정보'), dl); root.append(s);
      const ret = () => { list(true, f.hallId); return false; }, acts = [{ label: '목록으로', onClick: ret }]; if (!has) acts.push({ label: on ? '선택 해제' : '선택하기', primary: true, onClick: () => { on ? pick.delete(f.hallId) : pick.add(f.hallId); return ret(); } });
      drop(); UI545.modal.open({ reuse: true, contentPattern: true, hideClose: true, title: f.title, description: [orig, has && '구매한 티켓이 있어요'].filter(Boolean).join(' · '), content: root, buttons: acts }); d.style.height = H + 'px'; bodyOf().scrollTop = 0;
      const x = d.querySelector('.vc-modal-close'); back = x.cloneNode(true); back.hidden = false; back.disabled = false; back.setAttribute('aria-label', '목록으로 돌아가기'); back.querySelector('path').setAttribute('d', 'm15 5-7 7 7 7'); back.querySelector('path').setAttribute('stroke-linejoin', 'round'); back.onclick = ret; x.after(back); };
    list(false); const esc = e => { if (!back) return; e.preventDefault(); e.stopImmediatePropagation(); back.click(); }; d.addEventListener('cancel', esc, true); d.addEventListener('close', () => { drop(); d.removeEventListener('cancel', esc, true); }, { once: true }); };
  PANELS.booth = W.boxTickets; A.boxBuy = W.boxTickets; if (UI545._prodBooth) UI545._prodBooth = W.boxTickets;
  /* 직원 팝오버: 매표소 = 「티켓 구매하기」 하나. 검표원 = 올드 톰(1층 1 · 2관) · 맥스(2층 3 · 4 · 5관): 티켓이 있는 관마다 입장하기, 맥스에게는 구매도 가능 */
  const mine = h => TK.find(k => k.hall === h && k.end > nowS()), TEAM = { 1: [1, 2], 3: [3, 4, 5] }, halls = u => TEAM[u.ticketHall] || [];
  W.boxStaffBtns = (u, bt) => { if (!u.ticketHall) return ''; return halls(u).filter(mine).map(h => bt('boxIn' + h, '', h + '관 입장하기')).join('') + (u.ticketHall === 3 ? bt('boxBuy', '', '티켓 구매하기') : ''); };
  [1, 2, 3, 4, 5].forEach(h => { A['boxIn' + h] = () => { refTK(); const tk = mine(h); dismissActor(); if (tk) qa24Enter(tk, { staff: 1 }); }; });
  const greet = lead => () => { const st = STAFF[lead]; if (!st) return; refTK(); const u = st.userData, has = TEAM[lead].some(mine); u.ticketHall = lead; if (W.me) st.rotation.y = Math.atan2(W.me.position.x - st.position.x, W.me.position.z - st.position.z); say1(st, has ? '어서 오세요. 입장하시겠어요?' : lead === 3 ? '어서 오세요. 티켓은 여기서도 구매하실 수 있어요.' : '티켓이 없네요. 매표소에서 티켓을 구입해 주세요.', 5); if (!has && lead === 1) return; try { dismissActor(); ACTOR_SESSION = { target: st, phase: 'menu', saved: { path: [], spot: u.spot, after: u.after, roamActive: u.roamActive } }; showActorMenu(st, true); } catch (e) {} };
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
  /* 12/24 21:18 서인님: 안내 창 = 인물 대화 창(npc_talk.js). 사진 칸에는 안내원 모형 그림을 상영관 빛깔 바탕에 얹음 */
  const closeTalk = () => { if (!TALK) return; const f = TALK; TALK = null; f(); };
  let card = ''; const photo = O => new Promise(ok => { if (card) return ok(card); const src = portrait(O), im = new Image(); im.onerror = () => ok(src || undefined); im.onload = () => { const c = D.createElement('canvas'), w = c.width = 1184, h = c.height = 666, x = c.getContext('2d'); let g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a1019'); g.addColorStop(1, '#16070a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 24; i++) { const a = i * w / 24, q = x.createLinearGradient(a, 0, a + w / 24, 0); q.addColorStop(0, 'rgba(0,0,0,.3)'); q.addColorStop(.5, 'rgba(160,44,60,.2)'); q.addColorStop(1, 'rgba(0,0,0,.3)'); x.fillStyle = q; x.fillRect(a, 0, w / 24 + 1, h); } /* 커튼 주름 */
      g = x.createRadialGradient(w * .42, h * .72, 0, w * .42, h * .72, h * .9); g.addColorStop(0, 'rgba(255,196,112,.42)'); g.addColorStop(1, 'rgba(255,170,80,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); /* 랜턴 빛 */
      const H = h * 1.06, w2 = H * im.width / im.height; x.drawImage(im, (w - w2) / 2, h - H + h * .06, w2, H); card = c.toDataURL('image/webp', .9); ok(card); }; im.src = src; });
  const home = O => { const u = O.u; if (O.lan) { u.remove(O.lan); O.lan = null; } if (u.userData.arms) u.userData.arms[0].rotation.x = 0; u.position.set(O.hx, O.hy, O.hz); u.rotation.y = 0; legs(u); O.busy = false; };
  W.boxLantern = () => { const L = W.QA230OUV || {}; for (const k in L) if (L[k].lan) return L[k].lan; return null; };
  W.boxHallEnter = async h => { const my = ++run; closeTalk(); if (!h) { stopLive(); Object.values(W.QA230OUV || {}).forEach(O => { if (O.lan) home(O); }); return; } startLive(h);
    const O = W.QA230OUV && QA230OUV[h], b = B(); if (!O || !W.me) return; O.busy = true; const u = O.u, y = b.pos.y, x0 = O.cx + .18, z0 = b.pos.z; if (O.lan) u.remove(O.lan); O.lan = lantern(u); u.position.set(x0 + 2.2, y, z0 - 3.4); u.visible = true;
    if (!await walk(u, [[x0 + .5, z0 - 1.9], [x0, z0 - 1.05]], my)) return; u.rotation.y = Math.atan2(b.pos.x - u.position.x, b.pos.z - u.position.z);
    const back = t => { say1(u, t, 4); setTimeout(async () => { if (my !== run) return; if (await walk(u, [[x0, u.position.z - .6], [x0, -13.2], [O.hx + .5, -13.2]], my)) home(O); }, 2600); };
    const together = () => { TALK = null; hudUpd(); back('편한 자리에 앉아 주세요. 즐거운 관람 되세요.'); }, alone = () => { TALK = null; stopLive(); back('자리에 앉으시면 처음부터 상영해 드릴게요.'); }, pic = await photo(O); if (my !== run) return;
    TALK = boxNpcTalk({ name: '안내원 자닌', photo: pic, face: '50%', lines: ['현재 영화가 상영 중입니다. 어떻게 보시겠어요?', '‘함께보기’는 다른 유저들과 함께, ‘혼자보기’는 처음부터 다시 보실 수 있어요.'], choices: [['함께보기', together], ['혼자보기', alone]], onSkip: together }); };
})();
