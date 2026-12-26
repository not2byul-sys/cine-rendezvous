/* 12/27 02:40 · 02:41 · 02:44 서인님: 아지트 식탁에 간식을 자유롭게 놓고, 누르면 카페처럼 가까이 보며 먹음. 스낵바는 가방에 담지 않고 고르면 바로 먹음 */
(function () {
  const W = window, CX = 500, Y = .712, DRINK = new Set(['chocchaud', 'liegeois', 'soda_mint']), KEYS = ['chocchaud', 'crokm', 'liegeois', 'soda_mint', 'bebert', 'glacier'];
  const AT = [[-5.98, 3.6, .5], [-5.68, 3.82, -.8], [-5.38, 3.58, 1.9], [-5.1, 3.8, .2], [-4.76, 3.6, -1.3], [-4.5, 3.84, 2.4]];
  const F = []; let P = null, G = null;
  const now = () => performance.now() / 1000, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const wait = setInterval(() => {
    const b = W.__box; if (!b || !W.boxHide || !W.boxPov || !W.boxTable || !W.boxCtx || !W.boxSnack3D) return; clearInterval(wait);
    G = new THREE.Group(); G.name = 'hideout_food'; b.S.add(G);
    const plate = new THREE.MeshLambertMaterial({ color: 0xece4d6 }), dish = new THREE.CylinderGeometry(.09, .075, .01, 24);
    KEYS.forEach((k, i) => {
      const [x, z, ry] = AT[i], g = new THREE.Group(), food = new THREE.Group(), m = itemMesh(k), gp = m.getObjectByName('grip'); if (gp) gp.parent.remove(gp);
      m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); const bb = new THREE.Box3().setFromObject(m), s = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3()), q = .15 / Math.max(s.x, s.y, s.z, .01);
      m.position.set(-c.x, -bb.min.y, -c.z); const inner = new THREE.Group(); inner.add(m); inner.scale.setScalar(q); food.add(inner); food.position.y = .006; food.rotation.y = ry;
      const d = new THREE.Mesh(dish, plate); d.position.y = .001; g.add(d, food); g.position.set(CX + x, Y, z); g.traverse(o => { o.userData.deco = true; }); G.add(g); F.push({ k, g, food, q, inner, left: 3, t: 0 });
    });
    W.boxBright && boxBright(G);
    const open = f => { if (P) close(); f.left = 3; f.food.visible = true; f.inner.scale.setScalar(f.q); const p = f.g.position, d = new THREE.Vector3(b.pos.x - p.x, 0, b.pos.z - p.z); if (d.lengthSq() < .01) d.set(0, 0, -1); d.normalize();
      P = { f, d, from: b.pos.clone(), t: 0, bite: 0 }; b.P.visible = false; hudUpd(); };
    const close = () => { if (!P) return; const f = P.f; f.food.position.set(0, .006, 0); P = null; b.P.visible = true; b.C.fov = 60; b.C.updateProjectionMatrix(); hudUpd(); };
    const eat = () => { if (!P || P.bite || P.f.left <= 0) return; P.bite = now(); hudUpd(); };
    Object.assign(A, { boxHideEat: eat, boxHideStop: close });
    const inClub = () => b.roomAt ? (b.pos.x > 480 && b.pos.x < 520) : true;
    const tap0 = W.boxPov.tap; W.boxPov.tap = rc => { if (P) { if (rc.intersectObject(P.f.g, true).length) eat(); return true; } if (inClub()) { const h = F.find(f => f.g.visible && rc.intersectObject(f.g, true).length); if (h) { open(h); return true; } } return tap0(rc); };
    const ctx0 = W.boxCtx; W.boxCtx = add => { if (!P) return ctx0(add); if (!P.bite && P.f.left > 0) add('boxHideEat', DRINK.has(P.f.k) ? '마시기' : '먹기'); add('boxHideStop', '그만 보기'); return true; };
    const cp = new THREE.Vector3(), lk = new THREE.Vector3(), to = new THREE.Vector3();
    const frame0 = W.boxTable.frame; W.boxTable.frame = () => { frame0(); F.forEach(f => { if (f.t && now() - f.t > 30) { f.t = 0; f.left = 3; f.food.visible = true; f.inner.scale.setScalar(f.q); } });
      if (!P) return; if (b.pos.distanceTo(P.from) > .25) { close(); return; }
      const f = P.f, p = f.g.position, port = innerWidth < innerHeight; cp.copy(p).addScaledVector(P.d, port ? .46 : .36); cp.y += port ? .42 : .3; lk.copy(p); lk.y += .05; b.C.position.copy(cp); b.C.lookAt(lk); b.C.fov = port ? 52 : 44; b.C.updateProjectionMatrix();
      if (P.bite) { const c = now() - P.bite, lift = c < .6 ? ease(c / .6) : c < 1.1 ? 1 : 1 - ease((c - 1.1) / .5);
        to.copy(p).lerp(cp, .5); to.y -= .05; f.food.position.copy(to.sub(p)).multiplyScalar(lift); f.food.position.y += .006 * (1 - lift);
        if (c > .8 && !P.cut) { P.cut = 1; f.left--; if (f.left > 0) f.inner.scale.setScalar(f.q * (.55 + .15 * f.left)); else f.food.visible = false; }
        if (c > 1.6) { P.bite = 0; P.cut = 0; f.food.position.set(0, .006, 0); if (f.left <= 0) { f.t = now(); close(); } else hudUpd(); } } };
    /* 스낵바: 고르면 식탁의 그 간식을 가까이 봄(가방에 담지 않음) */
    W.boxHideBar = () => { const L = ((W.boxPlace && boxPlace.bar) || KEYS).filter(k => F.some(f => f.k === k));
      if (!(typeof openCinemaOrder === 'function' && W.UI545 && UI545.modal)) return false;
      try { closePanel(); } catch (e) {}
      openCinemaOrder({ modal: UI545.modal, title: '스낵바', items: L.map(k => ({ id: k, name: IT[k][1], desc: (W.QA115_DESC || {})[k] || '', src: qa115Thumb(k) || '' })), intro: '무료예요. 고르면 바로 먹어요.', maxSelection: 1, submitLabel: '먹기', onSubmit: ids => { const f = F.find(x => x.k === ids[0]); if (!f) return false; setTimeout(() => open(f), 250); return true; } }); return true; };
    W.boxHideFood = { F, open: k => open(F.find(f => f.k === k)), close, get on() { return !!P; } };
  }, 800);
})();
