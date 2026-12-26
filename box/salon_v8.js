/* 12/26 04:35 서인님 승인: 살롱 v8(PR #66 · 피클) 3D 9종 중 8종과 그림 3장을 연결. 자리 · 충돌 · 앉기는 원래 상자 그대로, 보이는 모양만 교체.
   원본은 models/salon_v8/glb, 게임은 가볍게 줄인 models/salon_v8/web 을 씀(면 수 · 그림 용량). .
   3D 를 읽기 전 · 못 읽었을 때는 salon_deco.js 의 코드 모양이 그대로 보임 */
window.boxSalonV8 = ({ ITEMS, loadGlb, fitGLB, tag, clearBox, lampGlow, shadeRoom, aniso, turntable }) => {
  const PI = Math.PI, T = THREE, N = i => +(i.p.id.match(/\d+$/) || [0])[0];
  /* n = 자리 번호별로 고르는 모형. turn = 앞을 상자 앞(-Z)으로. fill = 상자 크기에 맞춤(위에 놓인 물건이 뜨지 않게) · two = 나란히 2개 */
  const PICK = i => { const k = i.p.kind, n = N(i);
    const KEEP = 1; /* 로비 크기를 바꿔도 살롱은 그대로 두는 배율. 12/26 07:12 서인님: 로비 가구를 처음 크기로 되돌려 지금은 1 */
    if (k === 'sofa_chester3') return { f: 'cognac-sofa', turn: PI, k: KEEP };
    if (k === 'sofa_chester1') return { f: 'cognac-armchair', turn: PI };
    /* 12/26 07:07 서인님: 살롱 v9(피클 assets/salon-v9-20261226). 감상 의자 · 발받침 · 2인 티테이블 2조 · 서가 */
    if (k === 'chair_lounge' && /^(287|288|289|290)$/.test(n)) return { f: 'v9/tea-chair', turn: PI, shine: 10, k: .85 };
    if (k === 'chair_lounge' && n === 299) return { f: 'v9/listening-chair', turn: PI, shine: 32 };
    if (k === 'ottoman') return { f: 'v9/listening-ottoman', turn: PI, shine: 32 };
    if (k === 'table_tea') return { f: 'v9/tea-bistro-table', turn: 0, shine: 38, tea: 1 };
    if (k === 'chair_lounge') return { f: /^(287|288|299)$/.test(n) ? 'sage-armchair' : 'cognac-armchair', turn: PI };
    if (k === 'table_coffee') return { f: 'oval-coffee-table', turn: 0, fill: 1, k: KEEP };
    if (k === 'table_oval') return { f: 'oval-coffee-table', turn: PI / 2, fill: 1 };
    if (k === 'bookcase') return { f: 'v9/culture-bookcase', turn: PI, shine: 11 };
    if (k === 'magazine_rack') return { f: 'magazine-rack', turn: PI };
    if (k === 'record_player') return { f: 'lp-display', turn: PI, top: 1 };
    /* 12/26 05:05 바 · 스툴 · 책상 = 콘솔 브랜치(console-salon-glb-20261225)의 3D, 책상 의자 = v8 */
    if (k === 'bar_salon') return { f: 'wine-bar', turn: -PI / 2 };
    if (k === 'barstool_salon') return { f: 'bar-stool', turn: PI / 2 };
    if (k === 'espresso_lever') return { f: 'lever-espresso', turn: PI };
    if (k === 'desk_writing') return { f: 'writing-desk', turn: -PI / 2 };
    if (k === 'chair_desk') return { f: 'desk-chair', turn: PI };
    if (k === 'chandelier_salon' || k === 'pendant_big') return { f: 'drum-chandelier', turn: 0, ceil: 1 };
    return null; };
  const got = {}, load = f => got[f] || (got[f] = loadGlb(f.startsWith('v9/') ? 'box/models/salon_v9/web/' + f.slice(3) : 'box/models/salon_v8/web/' + f).then(o => { if (f === 'drum-chandelier') o.traverse(m => { if (m.isMesh) { const k = m.material; k.emissive.setRGB(.4, .34, .24); k.emissiveMap = k.map; k.shininess = 60; k.userData.lamp = 1; } }); return o; }));
  const put = (it, d, src) => { const c = it.c, g = new T.Group();
    if (d.two) for (const s of [-1, 1]) { const { fix, size } = fitGLB(src.clone(), { w: c.w / 2, h: 0, d: 0, rotY: d.turn }); fix.position.set(s * c.w / 4, -c.h / 2, c.d / 2 - size.z / 2); g.add(fix); }
    else if (d.ceil) { const w = 1.5, { fix, size } = fitGLB(src.clone(), { w, h: 0, d: 0, rotY: 0 }), top = 3.9 - it.m.position.y; fix.position.y = top - size.y; g.add(fix); lampGlow.ball(g, 2.3, 0, top - size.y * .55, 0); }
    else { const kk = d.k || 1, { fix, size } = fitGLB(src.clone(), { w: c.w * kk, h: c.h * kk, d: c.d * kk, rotY: d.turn }); const o = new T.Group(); o.add(fix); if (d.fill) o.scale.set(c.w * kk / size.x, c.h * kk / size.y, c.d * kk / size.z); o.position.y = -c.h / 2; g.add(o); if (d.shine) o.traverse(m => { if (m.isMesh && m.material.shininess != null) { m.material.shininess = d.shine; m.castShadow = m.receiveShadow = true; } }); if (d.tea) tea(g, size.y * .87 - c.h / 2); if (d.top) { const t = turntable(); t.position.set(-c.w * .2, size.y - c.h / 2, 0); g.add(t); } }
    if (it.swap) it.m.remove(it.swap); tag(g, it.m.userData.info, it.m); it.m.add(g); it.swap = g; it.v8 = 1; it.m.material = clearBox(); if (it.m.children[0] && !it.m.children[0].isGroup) it.m.children[0].visible = false; };
  /* 티테이블 위: 유리 설탕통 · 티스푼 2 · 케이크 포크 2(주전자는 탁자 모형에 이미 있음) */
  const tea = (g, y) => { const lay = (f, len, x, z, r, fn) => load('v9/' + f).then(src => { const { fix, size } = fitGLB(src.clone(), { w: f === 'sugar-bowl-bistro' ? len : 0, h: 0, d: f === 'sugar-bowl-bistro' ? 0 : len, rotY: 0 }), o = new T.Group(); o.add(fix); o.position.set(x, y + .002, z); o.rotation.y = r; fn && fn(o); o.traverse(m => { m.userData.deco = true; }); g.add(o); }).catch(e => console.error('salon_v9', f, e));
    lay('sugar-bowl-bistro', .15, .02, .19, 0, o => { o.name = 'sugar'; /* 12/27 서인님: 살롱 티테이블 POV — 각설탕통 찾기(table_time bowlOf) */ o.traverse(m => { if (!m.isMesh) return; m.geometry = skirt(m.geometry); const k = m.material = m.material.clone(); k.transparent = true; k.opacity = .8; k.shininess = 90; }); }); for (const s of [-1, 1]) { lay('teaspoon', .12, s * .2, -.05, s * .12, o => o.traverse(m => { if (m.isMesh) m.material.shininess = 75; })); lay('cakefork', .13, s * .2, .06, s * -.1 + (s > 0 ? PI : 0), o => o.traverse(m => { if (m.isMesh) m.material.shininess = 75; })); } };
  /* 설탕통 바닥에 붙은 넓은 받침(모형 찌꺼기)은 잘라 냄 */
  const skirt = g0 => { if (skirt.g) return skirt.g; const g = g0.index ? g0.toNonIndexed() : g0.clone(), p = g.attributes.position; g.computeBoundingBox(); const y0 = g.boundingBox.min.y + .012 * (g.boundingBox.max.y - g.boundingBox.min.y), keep = []; for (let i = 0; i < p.count; i += 3) if (!(p.getY(i) < y0 && p.getY(i + 1) < y0 && p.getY(i + 2) < y0)) keep.push(i, i + 1, i + 2); g.setIndex(keep); return skirt.g = g; };
  /* 평소 책상 위의 타자기: 「타자기로 편지 쓰기」를 여는 동안에는 숨기고 그쪽의 움직이는 타자기를 보여 줌(desk_play.js 는 그대로) */
  const typewriter = async () => { const it = ITEMS.find(i => i.p.kind === 'desk_writing' && i.p.room === 'salon'); if (!it || !window.boxDesk) return; const src = await load('v9/typewriter-burgundy'), root = it.swap || it.m; root.updateWorldMatrix(true, true); const c = new T.Box3().setFromObject(root).getCenter(new T.Vector3()), h = new T.Raycaster(new T.Vector3(c.x, 3, c.z + .48), new T.Vector3(0, -1, 0)).intersectObject(root, true).find(h => h.object.isMesh), { fix } = fitGLB(src.clone(), { w: 0, h: 0, d: .4, rotY: 0 }), o = new T.Group(); o.add(fix); o.name = 'salon_typewriter'; o.position.set(c.x, (h ? h.point.y : .8) + .001, c.z); o.rotation.y = PI / 2; o.traverse(m => { m.userData.deco = true; m.raycast = () => {}; if (m.isMesh) { m.material.shininess = 55; m.castShadow = true; } }); it.m.parent.add(o);
    const s0 = boxDesk.start; boxDesk.start = q => { o.visible = false; const r = s0(q), e0 = r.end; r.end = function () { setTimeout(() => { o.visible = true; }, 1000); return e0.apply(this, arguments); }; return r; }; };
  /* 1960년대풍 그림 4점: 그림 속 액자는 잘라 내고 얇은 황동 · 월넛 액자를 입체로 */
  const ART = { art_salon_001: ['art-03-color-field', 1], art_salon_002: ['art-04-op-art', 0], art_salon_003: ['art-02-informel-black', 0], art_salon_004: ['art-01-ultramarine', 1] }, BR = new T.MeshPhongMaterial({ color: 0xa9834a, specular: 0x8a6a40, shininess: 50 });
  const arts = Object.keys(ART).map(async id => { const it = ITEMS.find(i => i.p.id === id); if (!it) return; const [f, brass] = ART[id], t = await new Promise((ok, no) => new T.TextureLoader().load('models/salon_v9/art/' + f + '.webp', ok, undefined, no)); t.anisotropy = aniso; const { w, h, d } = it.c, F = .022, g = new T.Group(), b = (x, y, ww, hh) => { const m = new T.Mesh(new T.BoxGeometry(ww, hh, d), brass ? BR : WD); m.position.set(x, y, 0); m.castShadow = true; g.add(m); }; b(0, h / 2 - F / 2, w, F); b(0, -h / 2 + F / 2, w, F); b(-w / 2 + F / 2, 0, F, h - F * 2); b(w / 2 - F / 2, 0, F, h - F * 2);
    const p = new T.Mesh(new T.PlaneGeometry(w - F * 2, h - F * 2), lam(t, .16)); p.position.z = -d / 2 + .012; p.rotation.y = PI; boxPrint(p); g.add(p); window.boxMedia && boxMedia.pic(id, p, f); if (it.swap) it.m.remove(it.swap); tag(g, it.m.userData.info, it.m); it.m.add(g); it.swap = g; it.v8 = 1; it.m.material = clearBox(); if (it.m.children[0] && !it.m.children[0].isGroup) it.m.children[0].visible = false; });
  const L = ITEMS.filter(i => i.p.room === 'salon').map(i => [i, PICK(i)]).filter(q => q[1]), tex = f => new Promise((ok, no) => new T.TextureLoader().load('models/salon_v8/textures/' + f + '.webp', t => { t.anisotropy = aniso; ok(t); }, undefined, no));
  /* 그림은 흰 바탕을 뺀 안쪽만 잘라 씀(px, 768×1024) */
  const cut = (geo, [x0, y0, x1, y1]) => { const u = geo.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (x0 + (x1 - x0) * u.getX(i)) / 768, 1 - (y1 + (y0 - y1) * u.getY(i)) / 1024); return geo; };
  const lam = (map, k) => new T.MeshLambertMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: k });
  const rug = tex('persian-rug').then(t => { const it = ITEMS.find(i => i.p.kind === 'rug' && i.p.room === 'salon'); if (!it) return; const g = new T.Group(), m = new T.Mesh(cut(new T.PlaneGeometry(it.c.w, it.c.d), [24, 24, 745, 1001]), lam(t, .12)); m.rotation.x = -PI / 2; m.position.y = -it.c.h / 2 + .016; g.add(m); if (it.swap) it.m.remove(it.swap); tag(g, it.m.userData.info, it.m); it.m.add(g); it.swap = g; it.v8 = 1; });
  /* 백바 선반: 왼쪽 벽, 바 뒤 */
  const bar = tex('backbar-shelf').then(t => { const it = ITEMS.find(i => i.p.kind === 'bar_salon'); if (!it) return; const h = 1.9, w = h * 462 / 814, d = .2, brass = new T.MeshPhongMaterial({ color: 0xa9834a, specular: 0x8a6a40, shininess: 50 }), g = new T.Group(), o = new T.Mesh(new T.BoxGeometry(w, h, d), brass), f = new T.Mesh(cut(new T.PlaneGeometry(w, h), [155, 110, 613, 920]), lam(t, .22)); f.rotation.y = PI; f.position.z = -d / 2 - .002; g.add(o, f); g.position.set(0, 1.3 + h / 2 - it.m.position.y, 10.13 + it.p.x - d / 2); g.userData.deco = true; return () => { tag(g, it.m.userData.info, it.m); it.m.add(g); }; });
  /* 12/26 05:11 서인님 「누벨바그 포스터로 바꿔줘」: 콘솔 브랜치의 7종. 왼쪽 소파 위 2 · 오른쪽 의자 위 3 · 책상 위 2. 월넛 액자, 그림 비율 그대로 */
  const PO = { poster_315: ['a-bout-de-souffle'], poster_316: ['une-femme-est-une-femme'], gallery_314: ['very-private-affair', 'vivre-sa-vie', 'la-chinoise'], poster_salon_001: ['cahiers-122'], poster_salon_002: ['kodak-v620'] }, WD = new T.MeshPhongMaterial({ color: 0x3a2013, specular: 0x1a1512, shininess: 18 });
  const art = k => new Promise((ok, no) => new T.TextureLoader().load('models/posters/salon/' + k + '.webp', t => { t.anisotropy = aniso; ok(t); }, undefined, no));
  const posters = Object.keys(PO).map(async id => { const it = ITEMS.find(i => i.p.id === id); if (!it) return; const L = await Promise.all(PO[id].map(art)), g = new T.Group(), n = L.length, H = it.c.h, F = .05;
    L.forEach((t, i) => { const q = t.image.width / t.image.height, w = Math.min((H - F * 2) * q, it.c.w / n - F * 2 - (n > 1 ? .04 : 0)), h = w / q, X = n > 1 ? -(i - (n - 1) / 2) * it.c.w / n : 0, b = new T.Mesh(new T.BoxGeometry(w + F * 2, h + F * 2, .04), WD), p = new T.Mesh(new T.PlaneGeometry(w, h), lam(t, .16)); b.position.set(X, 0, it.c.d / 2 - .02); p.position.set(X, 0, it.c.d / 2 - .0415); p.rotation.y = PI; boxPrint(p); g.add(b, p); window.boxMedia && boxMedia.pic(n > 1 ? id + '_' + (i + 1) : id, p, PO[id][i]); });
    if (it.swap) it.m.remove(it.swap); tag(g, it.m.userData.info, it.m); it.m.add(g); it.swap = g; it.v8 = 1; it.m.material = clearBox(); if (it.m.children[0] && !it.m.children[0].isGroup) it.m.children[0].visible = false; });
  return Promise.all([...posters, ...arts, rug, bar.then(f => f && f()), ...L.map(([it, d]) => load(d.f).then(src => put(it, d, src)).catch(e => console.error('salon_v8', d.f, e)))].map(p => p.catch(e => console.error('salon_v8', e)))).then(typewriter).catch(e => console.error('salon_v9', e));
};
