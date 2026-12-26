/* 12/27 02:48 · 02:50 서인님: 아지트 진열장 = 둥근 필름통(누르면 가까이 보기 · 뚜껑 열림 · 셋에만 필름 · 상영하기 = 영사기로 가져가 틀기), 스크린 = 영화 정보 */
(function () {
  const W = window, D = document, CX = 500, Z = -6.14;
  const AT = [[-6.48, 2.31], [-5.86, 2.31], [-5.25, 2.31], [-4.64, 2.31], [-4.03, 2.31], [-6.48, 1.83], [-5.86, 1.83], [-5.25, 1.83], [-4.64, 1.83], [-4.03, 1.83], [-6.47, 1.35], [-5.86, 1.35], [-5.25, 1.35]];
  /* 12/27 03:18 서인님 「원래 필름통의 칼라는 유지」: 진열장에 있던 색 그대로, 칸 순서대로 */
  const COLOR = [0xffffff, 0xd8ec34, 0xffffff, 0xffe640, 0xffffff, 0xff9822, 0xffeaa6, 0xffe650, 0xb9ccff, 0x4a4a40, 0xffa8cc, 0xffeec2, 0xffffff];
  /* 12/27 피클: 《비(Regen, 1929)》도 진열장 필름통에서 「상영하기」 — 빈 칸 중 어두운 색(9번 · 2행 4번째 · #4a4a40)에 연결 */
  const HAS = { 1: 0, 8: 1, 9: 3, 10: 2 }, TITLE = ['Le Voyage dans la Lune', "L'Arrivée d'un train en gare de La Ciotat", 'Le Retour à la Raison', 'Regen'];
  const now = () => performance.now() / 1000, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const tex = draw => { const c = D.createElement('canvas'); c.width = c.height = 256; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t; };
  const lidTex = () => tex(g => { g.fillStyle = '#e9e9e6'; g.fillRect(0, 0, 256, 256); [[120, '#c4c4c0'], [106, '#ffffff'], [66, '#cfcfca'], [60, '#f6f1e2']].forEach(([r, c]) => { g.fillStyle = c; g.beginPath(); g.arc(128, 128, r, 0, 7); g.fill(); }); g.fillStyle = '#4a2f24'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 26px Georgia,serif'; g.fillText('FILM', 128, 130); });
  const reelTex = s => tex(g => { g.fillStyle = '#1d1a18'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.strokeStyle = '#3a332e'; for (let r = 62; r < 122; r += 6) { g.beginPath(); g.arc(128, 128, r, 0, 7); g.stroke(); } g.fillStyle = '#efe6cf'; g.beginPath(); g.arc(128, 128, 84, 0, 7); g.fill(); g.fillStyle = '#3b2319'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'italic 600 24px Georgia,serif';
    const L = []; let line = ''; s.split(' ').forEach(w => { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > 136 && line) { L.push(line); line = w; } else line = t; }); L.push(line); L.forEach((q, i) => g.fillText(q, 128, 128 + (i - (L.length - 1) / 2) * 27)); });
  let P = null, C = null, one = null, lids = null, bodies = null;
  const wait = setInterval(() => {
    const b = W.__box; if (!b || !b.walk || !W.boxClubFilm || !W.boxHide || !W.boxPov || !W.boxTable || !W.boxCtx) return; clearInterval(wait);
    const T = THREE, metal = new T.MeshPhongMaterial({ color: 0xe6dcc4, specular: 0x333333, shininess: 30 }), face = new T.MeshPhongMaterial({ map: lidTex(), specular: 0x333333, shininess: 30 }), dark = new T.MeshLambertMaterial({ color: 0x3a3835 });
    const G = new T.Group(); G.name = 'hideout_film'; b.S.add(G);
    const ring = new T.CylinderGeometry(.17, .17, .085, 32, 1, true); ring.rotateX(Math.PI / 2);
    const disc = new T.CircleGeometry(.172, 32), M = new T.Matrix4();
    bodies = new T.InstancedMesh(ring, metal, AT.length); lids = new T.InstancedMesh(disc, face, AT.length);
    const put = (i, s) => { const [x, y] = AT[i]; M.makeScale(s, s, s).setPosition(CX + x, y, Z); bodies.setMatrixAt(i, M); M.makeScale(s, s, s).setPosition(CX + x, y, Z + .043); lids.setMatrixAt(i, M); bodies.instanceMatrix.needsUpdate = lids.instanceMatrix.needsUpdate = true; };
    AT.forEach((q, i) => { put(i, 1); lids.setColorAt(i, new T.Color(COLOR[i])); }); G.add(bodies, lids);
    /* 가까이 보는 통 하나(열리는 것) */
    one = new T.Group(); const shell = new T.Mesh(ring, metal), back = new T.Mesh(disc, dark), lid = new T.Group(), top = new T.Mesh(disc, face), under = new T.Mesh(disc, metal), reel = new T.Mesh(new T.CircleGeometry(.15, 32), new T.MeshBasicMaterial({ toneMapped: false, color: 0xd8d0c4 }));
    shell.material = metal.clone(); shell.material.side = T.DoubleSide; back.position.z = -.042; under.rotation.y = Math.PI; top.position.z = .001; top.material = face.clone(); lid.add(top, under); lid.position.z = .044; reel.position.z = -.02; one.add(shell, back, reel, lid); one.visible = false; G.add(one);
    const carry = new T.Group(), c1 = new T.Mesh(ring, metal), c2 = new T.Mesh(disc, face.clone()); c2.position.z = .043; carry.add(c1, c2); carry.scale.setScalar(.7); carry.visible = false; G.add(carry);
    G.traverse(o => { o.userData.deco = true; }); W.boxBright && boxBright(G);
    const reels = TITLE.map(reelTex);
    const open = i => { if (P || C) return; const [x, y] = AT[i], f = HAS[i]; put(i, .0001); top.material.color.setHex(COLOR[i]); c2.material.color.setHex(COLOR[i]); one.position.set(CX + x, y, Z + .03); one.visible = true; lid.position.set(0, 0, .044); lid.rotation.set(0, 0, 0); reel.visible = f != null; if (f != null) { reel.material.map = reels[f]; reel.material.needsUpdate = true; }
      P = { i, f, t: now(), shut: 0, from: b.pos.clone() }; b.P.visible = false; hudUpd(); };
    const leave = () => { if (!P) return; put(P.i, 1); one.visible = false; P = null; b.P.visible = true; b.C.fov = 60; b.C.updateProjectionMatrix(); hudUpd(); };
    const close = () => { if (P && !P.shut) { P.shut = now(); hudUpd(); } };
    const show = () => { if (!P || P.f == null) return; const k = P.f; leave(); b.walk(CX, 3.1); C = { k, t: now() }; carry.visible = true; hudUpd(); };
    Object.assign(A, { boxCanShow: show, boxCanClose: close });
    const front = (rc, d) => { const L = rc.intersectObjects(b.S.children, true); for (const h of L) { if (h.distance >= d - .01) return false; const o = h.object; if (!o.isMesh || o.userData.deco || (o.material && o.material.opacity < .5 && !o.userData.hit) || o.material && o.material.visible === false) continue; let v = true; for (let x = o; x; x = x.parent) if (!x.visible) { v = false; break; } if (v) return true; } return false; }; /* 12/27 03:53 서인님: 앞에 NPC 등이 있으면 그쪽을 누른 것 */
    W.boxHideFront = front;
    const tap0 = W.boxPov.tap; W.boxPov.tap = rc => { if (P) return true; if (b.pos.x > 480 && b.pos.x < 520) { const h = rc.intersectObjects([lids, bodies])[0]; if (h && h.instanceId != null && !front(rc, h.distance)) { open(h.instanceId); return true; } } return tap0(rc); };
    const ctx0 = W.boxCtx; W.boxCtx = add => { if (!P) return ctx0(add); if (P.f != null && !P.shut) { add('boxCanShow', '상영하기'); add('boxCanClose', '닫기'); } return true; };
    const cp = new T.Vector3(), lk = new T.Vector3();
    const frame0 = W.boxTable.frame; W.boxTable.frame = () => { frame0();
      if (C) { carry.position.copy(b.pos); carry.position.y += .78; carry.rotation.y = b.P.rotation.y; carry.translateZ(.3); const d = Math.hypot(b.pos.x - CX, b.pos.z - 3.1); if (d < .45 || now() - C.t > 12) { W.boxClubFilm.show(C.k); carry.visible = false; C = null; } }
      if (!P) return; if (b.pos.distanceTo(P.from) > .25) { leave(); return; }
      const port = innerWidth < innerHeight; cp.copy(one.position); cp.z += port ? .95 : .72; cp.y += .1; lk.copy(one.position); lk.x += .06; b.C.position.copy(cp); b.C.lookAt(lk); b.C.fov = port ? 50 : 44; b.C.updateProjectionMatrix();
      const v = P.shut ? 1 - ease((now() - P.shut) / .55) : ease((now() - P.t - .25) / .6); lid.position.set(.3 * v, 0, .044 + .05 * Math.sin(Math.PI * Math.min(1, v))); lid.rotation.y = .5 * v;
      if (P.f == null && !P.shut && now() - P.t > 1.9) P.shut = now(); if (P.shut && now() - P.shut > .7) leave(); };

    /* 스크린: 올리면 「영화 정보 보기」, 누르면 떠 있는 정보 카드(사진 없음). 영사기를 누르면 전처럼 켜고 끔 */
    D.head.insertAdjacentHTML('beforeend', '<style>#bxFilmTip{position:fixed;left:0;top:0;z-index:38;pointer-events:none;margin:0}#bxFilmCard{position:fixed;z-index:39;box-sizing:border-box;width:min(320px,calc(100vw - 24px));padding:20px;border-radius:20px;background:rgba(42,19,26,.94);border:1px solid rgba(245,235,223,.16);color:#f5ebdf;font-family:var(--type-family-ui);word-break:keep-all;box-shadow:0 18px 50px rgba(0,0,0,.45)}#bxFilmCard h3{margin:0 40px 4px 0;font-size:17px;line-height:26px}#bxFilmCard p{margin:0 0 6px;font-size:13px;line-height:20px;color:rgba(245,235,223,.78)}#bxFilmCard button{position:absolute;right:8px;top:8px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:22px;cursor:pointer}</style>');
    const tip = D.createElement('div'); tip.id = 'bxFilmTip'; tip.className = 'cine-hud-action'; tip.dataset.style = 'liquid'; tip.dataset.size = 'medium'; tip.textContent = '영화 정보 보기'; tip.hidden = true; D.body.append(tip);
    let card = null; const shut = () => { card && card.remove(); card = null; };
    const info = () => { shut(); const q = W.boxClubFilm.now; card = D.createElement('div'); card.id = 'bxFilmCard'; card.className = 'cine-film-info'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', '영화 정보');
      const e = (t, x) => { const n = D.createElement(t); n.textContent = x; card.append(n); return n; }; e('h3', q.title); e('p', q.orig); e('p', q.meta); /* 12/27 피클: CLUB_CARDS 가 line(문자열)로 바뀐 뒤 비던 본문 — line·lines 둘 다 안전하게 */ e('p', [].concat(q.line != null ? q.line : [], q.lines != null ? q.lines : []).join(' ').trim()); const x = e('button', '×'); x.type = 'button'; x.setAttribute('aria-label', '닫기'); x.onclick = shut; D.body.append(card);
      if (innerWidth < 700) { card.style.left = '12px'; card.style.bottom = 'calc(env(safe-area-inset-bottom,0px) + 140px)'; } else { card.style.right = '24px'; card.style.top = '88px'; } };
    const onScr = rc => W.boxClubFilm.inside && rc.intersectObject(W.boxClubFilm.scr, false)[0];
    const fTap = W.boxClubFilm.tap.bind(W.boxClubFilm); W.boxClubFilm.tap = (rc, h) => { const q = onScr(rc); if (q && !front(rc, q.distance) && (!h || q.distance < h.distance + .6)) { tip.hidden = true; info(); return true; } shut(); return fTap(rc, h); };
    const rc = new T.Raycaster(), mv = new T.Vector2(); addEventListener('pointermove', ev => { mv.set(ev.clientX / innerWidth * 2 - 1, -ev.clientY / innerHeight * 2 + 1); rc.setFromCamera(mv, b.C); const on = ev.pointerType === 'mouse' && ev.target === b.R.domElement && !P && !card && W.boxClubFilm.inside && (onScr(rc)); /* 12/27 03:48 서인님: 누를 수 있는 것에 올리면 손가락 */ const cv = b.R.domElement; if (ev.pointerType === 'mouse' && ev.target === cv && !P && !card && b.pos.x > 480 && b.pos.x < 520 && (on || rc.intersectObjects([lids, bodies]).length || (W.boxHideFood && boxHideFood.hit && boxHideFood.hit(rc)))) cv.style.cursor = 'pointer'; tip.hidden = !on; if (on) tip.style.transform = `translate(${Math.min(innerWidth - 160, ev.clientX + 12)}px,${ev.clientY + 14}px)`; });
    setInterval(() => { if (!W.boxClubFilm.inside) { shut(); tip.hidden = true; } }, 500);
    W.boxHideFilm = { open, show, close, AT, get on() { return !!P; }, get carrying() { return !!C; }, info };
  }, 900);
})();
