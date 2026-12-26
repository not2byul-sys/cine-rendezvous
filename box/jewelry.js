/* 쥬얼리 6부위(12/25 15:53 서인님): 머리띠 · 스카프 · 볼드한 귀걸이 · 목걸이 · 팔찌 · 시계. 부위마다 하나씩, 여섯 부위를 한꺼번에 착용할 수 있음.
   좌표 = 게임 캐릭터(머리 배율이 걸리기 전 머리 중심 y 1.6, 몸통 윤곽 rAt). 머리띠와 귀걸이는 고른 헤어스타일의 겉면에 맞춰 놓임 */
(() => {
  const T = THREE, W = window, V = (x, y, z) => new T.Vector3(x, y, z), PEARL = 0xf4ead9, RED = 0xb3202e, NAVY = 0x243257, INK = 0x1c1817, CREAM = 0xf3e6cc, YEL = 0xe0a02c;
  const DEF = {
    jband: ['머리띠', [['jw_b_red', '레드 머리띠', { c: RED, w: .095 }], ['jw_b_black', '블랙 와이드 머리띠', { c: INK, w: .23 }], ['jw_b_dot', '도트 머리띠', { c: NAVY, w: .21, tex: 'dotN' }], ['jw_b_pearl', '진주 머리띠', { pearl: 1, w: .03 }]]],
    jscarf: ['스카프', [['jw_s_dot', '레드 도트 스카프', { tex: 'dotR', c: RED }], ['jw_s_stripe', '네이비 스트라이프 스카프', { tex: 'stripe', c: NAVY }], ['jw_s_flower', '플라워 스카프', { tex: 'flower', c: YEL }]]],
    jear: ['귀걸이', [['jw_e_hoop', '골드 후프'], ['jw_e_pearl', '진주 드롭'], ['jw_e_mod', '모드 서클'], ['jw_e_ball', '레드 볼']]],
    jneck: ['목걸이', [['jw_n_pearl', '진주 목걸이'], ['jw_n_coin', '골드 코인 목걸이'], ['jw_n_beads', '볼드 비즈 목걸이']]],
    jbrac: ['팔찌', [['jw_r_gold', '골드 뱅글'], ['jw_r_red', '레드 뱅글'], ['jw_r_pearl', '진주 팔찌']]],
    jwatch: ['시계', [['jw_w_leather', '레더 시계'], ['jw_w_gold', '골드 시계'], ['jw_w_mod', '은시계']]]
  };
  const KEYS = Object.keys(DEF), INFO = {}; KEYS.forEach(k => DEF[k][1].forEach(r => { INFO[r[0]] = r[2] || {}; }));
  const has = (k, id) => !!DEF[k] && DEF[k][1].some(r => r[0] === id);
  /* 저장 글자: 고른 것만 「b_red.w_gold」처럼 한 칸에 */
  const pack = c => KEYS.map(k => c[k]).filter(v => v && v !== '-' && v !== 'none').map(v => v.slice(3)).join('.') || '-';
  const unpack = s => { const out = {}; KEYS.forEach(k => { out[k] = '-'; }); String(s || '').split('.').forEach(t => { const id = 'jw_' + t, k = KEYS.find(q => has(q, id)); if (k) out[k] = id; }); return out; };
  const C = {}, hex = n => '#' + n.toString(16).padStart(6, '0');
  const ART = {
    dot(x, bg) { x.fillStyle = bg; x.fillRect(0, 0, 128, 128); x.fillStyle = '#f6ecda'; [[32, 32], [96, 96]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 15, 0, 7); x.fill(); }); }, dotR(x) { ART.dot(x, hex(RED)); }, dotN(x) { ART.dot(x, hex(NAVY)); },
    stripe(x) { x.fillStyle = hex(CREAM); x.fillRect(0, 0, 128, 128); x.fillStyle = hex(NAVY); x.fillRect(0, 0, 36, 128); x.fillRect(64, 0, 36, 128); },
    flower(x) { x.fillStyle = hex(YEL); x.fillRect(0, 0, 128, 128); [[34, 36, '#f6ecda', '#b3452a'], [96, 98, '#c4502e', '#f6ecda']].forEach(([a, b, p, q]) => { x.fillStyle = p; for (let i = 0; i < 5; i++) { const t = i * Math.PI * .4; x.beginPath(); x.arc(a + Math.cos(t) * 14, b + Math.sin(t) * 14, 12, 0, 7); x.fill(); } x.fillStyle = q; x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill(); }); }
  };
  const tex = d => { const key = d + !!T.__gameColor; if (C[key]) return C[key]; const c = document.createElement('canvas'); c.width = c.height = 128; ART[d](c.getContext('2d')); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; if (!T.__gameColor) t.encoding = T.sRGBEncoding; return C[key] = t; };
  const cloth = (I, M) => { const m = I.tex ? new T.MeshPhongMaterial({ map: tex(I.tex), shininess: 22, emissive: 0x2a2a2a }) : M(I.c); m.side = T.DoubleSide; return m; };
  const shine = (M, c, s = 70) => { const m = M(c); m.shininess = s; m.specular = new T.Color(0x6a6258); return m; };
  const tag = (o, k) => { o.name = 'jw-' + k; return o; };
  /* 여러 점 위의 구슬을 한 덩어리로 */
  const beads = (pts, r, seg = 12) => { const b = new T.SphereGeometry(1, seg, seg - 4), bp = b.attributes.position, bi = b.index.array, P = [], N = [], I = []; pts.forEach((p, k) => { const R = Array.isArray(r) ? r[k % r.length] : r, o = P.length / 3; for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i); P.push(p.x + x * R, p.y + y * R, p.z + z * R); N.push(x, y, z); } for (const i of bi) I.push(i + o); }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); b.dispose(); return g; };
  const along = (pts, step, closed) => { const c = new T.CatmullRomCurve3(pts, closed); return c.getSpacedPoints(Math.max(4, Math.round(c.getLength() / step))).slice(0, closed ? -1 : undefined); };
  /* 머리띠: 정수리를 지나 양쪽 귀 뒤로 내려가는 면에서 머리카락 겉면을 재고 그 위에 두름 */
  const band = (wig, I) => {
    const tilt = .27, cy = 1.6, cz = -.05, ct = Math.cos(tilt), st = Math.sin(tilt), p = wig.geometry.attributes.position, N = 48, A = I.A || 1.08/* 12/27: 머리띠는 절반까지만 내려오고 끝은 머리 속에 */, half = I.w / 2, R = new Float32Array(N + 1);
    for (let i = 0; i <= N; i++) { const a = -A + 2 * A * i / N, s = Math.sin(a), c = Math.cos(a); R[i] = 1 / Math.sqrt((s / .4464) ** 2 + (c / .4992) ** 2); }
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) - cy, z = p.getZ(i) - cz, u = y * ct + z * st, w = -y * st + z * ct; if (Math.abs(w) > half + .035) continue; const a = Math.atan2(x, u), r = Math.hypot(x, u); if (Math.abs(a) > A + .1) continue; const k = (a + A) / (2 * A) * N; for (let j = Math.max(0, Math.floor(k - 1.2)); j <= Math.min(N, Math.ceil(k + 1.2)); j++) R[j] = Math.max(R[j], Math.min(r, .72)); }
    for (let n = 0; n < 5; n++) { const q = R.slice(); for (let i = 0; i <= N; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(N, i + 1)], m = (a + b + q[i] * 2) / 4; R[i] = n < 2 ? Math.max(q[i], m) : m; } }
    const at = (i, w, o) => { const a = -A + 2 * A * i / N, r = R[i] + o - (Math.min(i, N - i) < 4 ? (4 - Math.min(i, N - i)) * .016 : 0), x = Math.sin(a) * r, u = Math.cos(a) * r; return V(x, cy + u * ct - w * st, cz + u * st + w * ct); };
    if (I.pearl) { const L = []; for (let i = 0; i <= N; i++) L.push(at(i, 0, .018)); return beads(along(L, .062), .034); }
    const P = [], U = [], X = [], prof = [[-1, -.03], [-1, .012], [-.6, .026], [0, .032], [.6, .026], [1, .012], [1, -.03]], m = prof.length; for (let i = 0; i <= N; i++) { const e = Math.min(1, Math.min(i, N - i) / 7), k = .35 + .65 * Math.sqrt(e); prof.forEach(([w, o], j) => { const v = at(i, w * half * k, o); P.push(v.x, v.y, v.z); U.push(i / N * 12, j / (m - 1) * I.w * 9); if (i && j) { const b = i * m + j; X.push(b - m - 1, b - m, b - 1, b - m, b, b - 1); } }); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(X); g.computeVertexNormals(); return g;
  };
  const head = (o, wig, add, M, GOLD, covEar) => {
    const J = o.jw || {};
    if (J.jband && !o.hat) { const I = INFO[J.jband]; tag(add(band(wig, I), I.pearl ? shine(M, PEARL) : cloth(I, M), 0, 0, 0), 'jband'); }
    if (J.jear && !covEar) { [-1, 1].forEach(s => { /* 12/27 서인님: 귓볼에 착용. 머리가 귀를 덮으면 안 보임 */ const g = new T.Group(); g.position.set(s * .505, 1.515, .03); g.rotation.y = s * .5; tag(g, 'jear'); wig.parent.add(g); const k = J.jear, A = (geo, m, x_, y_, z_) => add(geo, m, x_, y_, z_, g); A(new T.SphereGeometry(.024, 10, 8), GOLD, 0, 0, 0);
      if (k === 'jw_e_hoop') A(new T.TorusGeometry(.092, .017, 10, 30), GOLD, 0, -.1, 0).rotation.y = Math.PI / 2 - s * .5/* 12/27: 앞에서는 세로줄, 옆에서는 동그랗게 */;
      if (k === 'jw_e_pearl') { A(new T.CylinderGeometry(.006, .006, .06, 6), GOLD, 0, -.04, 0); A(new T.SphereGeometry(.06, 18, 14), shine(M, PEARL), 0, -.12, 0); }
      if (k === 'jw_e_mod') { const d = (r, z, c) => { const q = A(new T.CylinderGeometry(r, r, .02, 28), M(c), 0, -.095, z); q.rotation.x = Math.PI / 2; }; d(.092, 0, 0xf6f0e4); d(.06, .006, INK); d(.028, .012, 0xf6f0e4); }
      if (k === 'jw_e_ball') { A(new T.SphereGeometry(.046, 16, 12), shine(M, RED), 0, -.05, 0); A(new T.SphereGeometry(.066, 18, 14), shine(M, RED), 0, -.155, 0); } }); }
  };
  const body = (o, add, M, rAt, AL, arms, GOLD, n) => {
    const J = o.jw || {}, cape = y => { const Q = [[.39, .46], [.72, .415], [1, .343], [1.09, .262], [1.13, .18]]; for (let i = 1; i < Q.length; i++) if (y <= Q[i][0]) { const t = (y - Q[i - 1][0]) / (Q[i][0] - Q[i - 1][0]); return Q[i - 1][1] + (Q[i][1] - Q[i - 1][1]) * t; } return .18; };
    const rr = y => Math.max(rAt(y), o.capeCut ? cape(y) : 0, y > 1.085 ? .212 : 0);
    if (J.jneck) { const k = J.jneck, big = k === 'jw_n_beads', r = big ? .029 : k === 'jw_n_coin' ? .01 : .019/* 12/27: 목걸이 전반적으로 20% 작게 */, loop = (top, drop) => Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2, f = Math.pow((1 + Math.cos(a)) / 2, 1.6), y = top - drop * f, q = rr(y) + r * .8; return V(Math.sin(a) * q * (1 - .28 * f), y, Math.cos(a) * q * .86 + (o.scarf || J.jscarf ? .02 * f : 0)); });
      const g = new T.Group(); tag(g, 'jneck'); n.add(g); const A = (geo, m, x = 0, y = 0, z = 0) => add(geo, m, x, y, z, g);
      if (k === 'jw_n_pearl') { A(beads(along(loop(1.14, .105), .04, true), r), shine(M, PEARL)); A(beads(along(loop(1.135, .19), .04, true), r), shine(M, PEARL)); }
      if (big) { const pts = along(loop(1.14, .135), .063, true), cs = [RED, YEL, 0x2f6a6a]; cs.forEach((c, i) => A(beads(pts.filter((_, j) => j % 3 === i), r, 14), shine(M, c, 40))); }
      if (k === 'jw_n_coin') { const L = loop(1.14, .2), v = L[0]; A(new T.TubeGeometry(new T.CatmullRomCurve3(L, true), 72, r, 6, true), GOLD); const c = A(new T.CylinderGeometry(.052, .052, .015, 28), GOLD, v.x, v.y - .055, v.z + .012); c.rotation.x = Math.PI / 2 - .12; const e = A(new T.TorusGeometry(.039, .005, 6, 28), shine(M, 0xe9c46a), v.x, v.y - .055, v.z + .022); e.rotation.x = -.12; } }
    if (J.jscarf) { const I = INFO[J.jscarf], m = cloth(I, M), g = new T.Group(); tag(g, 'jscarf'); n.add(g); const ring = new T.TorusGeometry(.182, .05, 10, 30), u = ring.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 9, u.getY(i) * 2.4); const a = add(ring, m, 0, 1.145, 0, g); a.rotation.x = Math.PI / 2; a.scale.z = 1.15;
      const kx = .085, kz = .205, kn = new T.SphereGeometry(.05, 14, 10); { const q = kn.attributes.uv; for (let i = 0; i < q.count; i++) q.setXY(i, q.getX(i) * 2, q.getY(i)); } add(kn, m, kx, 1.125, kz, g).scale.set(1, .95, .8);
      /* 매듭에서 갈라진 두 자락: 가슴 면을 따라 내려옴 */ [[-.35, .2, .1], [.55, .16, .092]].forEach(([dir, len, wd], j) => { const H = 8, K = 4, P = [], U = [], X = []; for (let h = 0; h <= H; h++) for (let w = 0; w <= K; w++) { const t = h / H, s = w / K - .5, wx = .028 + (wd - .028) * Math.min(1, t * 1.5), x = kx + dir * len * t + s * wx, y = 1.115 - len * t * (1 - .12 * j) - (.5 - Math.abs(s)) * .06 * t * t * 2, q = Math.max(rr(Math.min(y, 1.08)), .2), z = Math.sqrt(Math.max(.001, q * q - x * x)) * .84 + .034 + .01 * Math.cos(s * 9) + (1 - t) * .012 + j * .006; P.push(x, y, z); U.push(s * wx * 9, t * len * 9); if (h && w) { const b = h * (K + 1) + w; X.push(b - K - 2, b - 1, b - K - 1, b - K - 1, b - 1, b); } } const f = new T.BufferGeometry(); f.setAttribute('position', new T.Float32BufferAttribute(P, 3)); f.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); f.setIndex(X); f.computeVertexNormals(); add(f, m, 0, 0, 0, g); }); }
    const cuff = (i, k) => { const g = new T.Group(); g.position.y = -.372 - AL; const fit = o.shortSleeve ? .76 : .93; g.scale.set(fit, 1, fit)/* 12/27 서인님: 소매 굵기에 맞춰 밀착 */; tag(g, k); arms[i].add(g); return g; }, ringAt = (g, r, t, y, m, s = 28) => { const q = add(new T.TorusGeometry(r, t, 10, s), m, 0, y, 0, g); q.rotation.x = Math.PI / 2; return q; };
    if (J.jbrac) { const g = cuff(0, 'jbrac'), k = J.jbrac; if (k === 'jw_r_gold') [-.034, 0, .034].forEach(y => ringAt(g, .087, .0125, y, GOLD)); if (k === 'jw_r_red') { const q = ringAt(g, .083, .03, 0, shine(M, RED)); q.scale.z = 1.25; } if (k === 'jw_r_pearl') [-.024, .024].forEach(y => add(beads(Array.from({ length: 13 }, (_, i) => V(Math.sin(i / 13 * 6.2832) * .088, y, Math.cos(i / 13 * 6.2832) * .088)), .0235), shine(M, PEARL), 0, 0, 0, g)); }
    if (J.jwatch) { const g = cuff(1, 'jwatch'), k = J.jwatch, gold = k === 'jw_w_gold', mod = k === 'jw_w_mod', sm = gold ? GOLD : mod ? shine(M, 0xc4c8ce, 110) : M(0x6b3a22); add(new T.CylinderGeometry(.084, .085, mod ? .05 : .042, 24, 1, false), sm, 0, 0, 0, g); if (gold) [-.02, 0, .02].forEach(y => ringAt(g, .085, .005, y, shine(M, 0xe9c46a))); if (mod) [-.016, 0, .016].forEach(y => ringAt(g, .085, .004, y, M(0x8e939b)))/* 12/27 서인님: 은색 메탈 줄 · 하늘색 시계판(상표 없음) */;
      const f = new T.Group(); f.rotation.y = .75; f.position.set(Math.sin(.75) * .082, 0, Math.cos(.75) * .082); g.add(f); const D = (r, d, z, m) => { const q = add(mod ? new T.BoxGeometry(r * 1.85, d, r * 1.85) : new T.CylinderGeometry(r, r, d, 28), m, 0, 0, z, f); q.rotation.x = Math.PI / 2; return q; }; D(.056, .026, .008, mod ? sm : GOLD); D(.045, .006, .021, M(gold ? 0x2c2320 : mod ? 0x9fd3f0 : 0xf8f2e4));
      const hc = M(gold ? 0xf3e2b0 : 0x1c1817), hand = (l, w, a) => { const q = add(new T.BoxGeometry(w, l, .003), hc, Math.sin(a) * l / 2, Math.cos(a) * l / 2, .026, f); q.rotation.z = -a; }; hand(.024, .006, -1.05); hand(.034, .0045, .7); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; add(new T.BoxGeometry(.005, .009, .003), hc, Math.sin(a) * .036, Math.cos(a) * .036, .025, f).rotation.z = -a; } }
  };
  /* 카드 그림: 착용한 캐릭터에서 그 쥬얼리만 남겨 크게 */
  const thumbs = () => { qa40Render([]); const { r, sc, cam } = QA40.rr, out = {}, S = 200; r.setSize(S, S, false); const keep = [cam.aspect, cam.fov]; cam.aspect = 1;
    KEYS.forEach(k => DEF[k][1].forEach(([id]) => { try { const o = { ...qa44Build('m00', { hat: 'none', gl: 'none', bag: 'none', hs: 'part28' }, 'Paris'), me: 0, notag: 1, parent: sc, jw: { [k]: id } }; delete o.scarf; const a = mk('', 0, o); let done = 0; a.traverse(m => { if (!m.isMesh) return; let q = m; while (q && !/^jw-/.test(q.name)) q = q.parent; m.visible = !!q && !(k === 'jear' && q !== a.getObjectByName('jw-jear')); }); a.updateMatrixWorld(true);
      const bb = new T.Box3(); a.traverse(m => { if (m.isMesh && m.visible) bb.expandByObject(m); }); const c = bb.getCenter(V(0, 0, 0)), z = bb.getSize(V(0, 0, 0)), d = { jband: V(.35, .22, 1), jear: V(-.5, .02, 1), jscarf: V(.12, .25, 1), jneck: V(0, .45, 1), jbrac: V(-.25, .45, 1), jwatch: V(.8, .15, 1) }[k].normalize(), R = Math.max(z.x, z.y, z.z * .8) * .56; cam.position.copy(c).addScaledVector(d, R / Math.tan(cam.fov * Math.PI / 360) + z.z / 2); cam.near = .01; cam.lookAt(c); cam.updateProjectionMatrix(); r.render(sc, cam); out[id] = r.domElement.toDataURL('image/png'); sc.remove(a); a.traverse(q => { if (q.geometry) q.geometry.dispose(); }); } catch (e) { console.warn('jewel thumb', id, e); out[id] = ''; } }));
    r.setSize(180, 240, false); cam.aspect = 180 / 240; cam.near = .1; cam.updateProjectionMatrix(); return out; };
  W.boxJewel = { KEYS, DEF, has, pack, unpack, head, body, thumbs, label: k => DEF[k][0] };
})();
