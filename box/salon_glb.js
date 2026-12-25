/* 살롱 1965 · 3D 모델 7종 + 올리브 카펫 (12/25, 콘솔 작업 console-salon-glb-20261225)
   - 새 물건(placements.json · catalog.json 에 살롱 전용 종류로 추가):
       bar_salon_001          ← models/salon/salon-asset-1-wine-bar.glb
       barstool_salon_001~003 ← models/salon/salon-asset-6-barstool.glb
       espresso_lever_001     ← models/salon/salon-asset-2-lever-espresso.glb (바 상판 북쪽 끝 위)
       desk_writing_001       ← models/salon/salon-asset-3-writing-desk.glb
   - 교체(반드시 id 기준 — 같은 종류를 쓰는 로비 · 다른 방 물건은 건드리지 않음):
       table_oval_286      → salon-asset-4-chess-table.glb    (책상 높이 = 앞 라운지 체어에 맞춤: 상판 0.585m)
       record_player_311   → salon-asset-5-lp-credenza.glb    (너비 1.8m)
       sofa_chester3_277   → salon-asset-7-olive-sofa.glb     (너비 2.7m, 방석 높이 0.586m = 기존 자리 표시점과 같음)
   - salon 바닥(shell_salon floor) → models/salon/olive-carpet.webp (무광)
   원본 GLB 는 가장 긴 변이 1 정도 → 비율 유지 확대 · 바닥 정렬(min.y = 0) · 전 면 castShadow/receiveShadow.
   index.html 에는 이 파일을 부르는 <script> 한 줄만 더했다. 나머지는 index.html 이 장면을 다 만든 뒤 넘겨주는
   window.boxReady(box) 의 물건 목록(ITEMS · COL · S · ITEMS[i].m · ITEMS[i].col)으로 처리한다. */
(function () {
  'use strict';
  const W = window, PI = Math.PI;

  const FILE = {
    bar: 'models/salon/salon-asset-1-wine-bar.glb',
    espresso: 'models/salon/salon-asset-2-lever-espresso.glb',
    desk: 'models/salon/salon-asset-3-writing-desk.glb',
    chess: 'models/salon/salon-asset-4-chess-table.glb',
    credenza: 'models/salon/salon-asset-5-lp-credenza.glb',
    stool: 'models/salon/salon-asset-6-barstool.glb',
    sofa: 'models/salon/salon-asset-7-olive-sofa.glb'
  };
  const CARPET = 'models/salon/olive-carpet.webp'; /* 1024×1024 · 한 장 = 3.6m (기존 살롱 카펫과 같은 간격) */
  const CARPET_T = 3.6;

  /* ---- 살롱 벽면 누벨바그 포스터 7종 (models/salon/posters/*.webp, 2026-12-25) ----
     살롱 안쪽 벽면 좌표: 서쪽 벽 x = -10.137 · 동쪽 벽 x = -1.76 · 북쪽(문) 벽 z = 1.65 (천장 4.0).
     x·z = 벽면 위 액자 중심, y = 액자 중심 높이, rot = 인쇄면(로컬 -Z)이 방 안쪽을 보도록 돌리는 각도.
     w = h × 원본 비율(WebP 를 그 비율 그대로 잘라 넣음 → 그림이 늘어나지 않음).
     1) 북쪽 벽(문과 코트걸이 사이 빈 벽): 고다르 2종(Une Femme Est Une Femme · À Bout de Souffle)을 나란히.
     2) 서쪽 벽(LP 수납장 위 ~ 잡지 거치대 앞 빈 벽): A Very Private Affair + La Chinoise.
     3) 동쪽 벽(집필 책상 위): Cahiers du Cinéma 122(주인공) · Vivre Sa Vie(l'Avant-Scène) · Kodak V620(작게). */
  const POSTER_DIR = 'models/salon/posters/';
  const POSTERS = [
    { key: 'a-bout-de-souffle', title: 'À Bout de Souffle', h: 1.55, rat: 711 / 1024, x: -4.901, y: 2.14, z: 1.65, rot: 0 },
    { key: 'une-femme-est-une-femme', title: 'Une Femme Est Une Femme', h: 1.55, rat: 683 / 1024, x: -3.446, y: 2.14, z: 1.65, rot: 0 },
    { key: 'very-private-affair', title: 'A Very Private Affair', h: 1.44, rat: 669 / 1024, x: -10.137, y: 2.22, z: -11.416, rot: -PI / 2 },
    { key: 'la-chinoise', title: 'La Chinoise', h: 1.30, rat: 784 / 1024, x: -10.137, y: 2.22, z: -10.0, rot: -PI / 2 },
    { key: 'cahiers-122', title: 'Cahiers du Cinéma No. 122', h: 1.15, rat: 563 / 814, x: -1.76, y: 2.14, z: -11.353, rot: PI / 2 },
    { key: 'vivre-sa-vie', title: "Vivre Sa Vie (l'Avant-Scène No. 19)", h: 1.0, rat: 500 / 737, x: -1.76, y: 2.14, z: -10.416, rot: PI / 2 },
    { key: 'kodak-v620', title: 'Kodak Film Verichrome V620', h: 0.8, rat: 330 / 500, x: -1.76, y: 2.14, z: -9.612, rot: PI / 2 }
  ];

  /* turn = 모델 앞면을 물건 상자 앞(-Z)으로 돌리는 각도
       와인 바    : 손님 쪽 긴 상판이 모델 -X → -π/2 (상자 앞 = 방 안쪽 +X). 열린 바텐더 자리(+X)는 벽 쪽.
       바 스툴    : 등받이 = 모델 -X · 앉는 쪽 = +X → +π/2
       에스프레소 · LP 수납장 · 소파 : 앞면 = 모델 +Z → π
       집필 책상  : 서랍 = 모델 -X → -π/2
       체스 테이블: 긴 축(모델 X)을 방 깊이 방향(상자 Z)으로 → +π/2 */
  const SPEC = {
    /* 새 물건: 크기는 catalog.json 의 w·h·d 를 그대로 목표로 삼아 비율 맞춰 넣는다(fitW = c.w) */
    add: {
      bar_salon_001: { file: 'bar', turn: -PI / 2 },
      barstool_salon_001: { file: 'stool', turn: PI / 2 },
      barstool_salon_002: { file: 'stool', turn: PI / 2 },
      barstool_salon_003: { file: 'stool', turn: PI / 2 },
      espresso_lever_001: { file: 'espresso', turn: PI },
      desk_writing_001: { file: 'desk', turn: -PI / 2 }
    },
    /* 교체: 실측 원본 치수에서 배율을 정한다. tableTop = 상판 윗면 높이(m), tableTopRaw = 모델 안 상판 윗면 y */
    replace: {
      table_oval_286: { file: 'chess', turn: PI / 2, tableTop: 0.585, tableTopRaw: 0.172 },
      record_player_311: { file: 'credenza', turn: PI, fitW: 1.8 },
      sofa_chester3_277: { file: 'sofa', turn: PI, fitW: 2.7 }
    }
  };
  /* 바 스툴 앉는 높이(실측: 모델 바닥 -0.501 → 방석 윗면 0.223, 0.724/1.001) */
  const STOOL_SEAT_RAW = 0.223 - (-0.501), STOOL_H_RAW = 1.001;

  let started = false;

  /* ---- 공용 유틸 (index.html 의 것과 같은 방식) ---- */
  const vbox = o => { const T = W.THREE, b = new T.Box3(), v = new T.Vector3(); o.updateWorldMatrix(true, true); o.traverse(m => { if (!m.isMesh) return; const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) b.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld)); }); return b; };

  /* 면 방향(normal)이 없는 GLB(trimesh 출력): 같은 자리 면끼리 50° 안이면 부드럽게, 넘으면 모서리를 살린다 */
  const creaseNormals = root => { const T = W.THREE; root.traverse(m => {
      if (!m.isMesh || m.geometry.attributes.normal) return;
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry, p = g.attributes.position, n = p.count, N = new Float32Array(n * 3), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), M = new Map(), key = i => Math.round(p.getX(i) * 4e3) + ',' + Math.round(p.getY(i) * 4e3) + ',' + Math.round(p.getZ(i) * 4e3), fn = [], K = [];
      for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); b.sub(a); c.sub(a); const q = b.clone().cross(c), l = q.length(); fn.push([q.x, q.y, q.z, l || 1e-9]); for (let k = 0; k < 3; k++) { const t = K[i + k] = key(i + k); if (!M.has(t)) M.set(t, []); M.get(t).push(i / 3) } }
      for (let i = 0; i < n; i++) { const f = fn[i / 3 | 0]; let x = 0, y = 0, z = 0; M.get(K[i]).forEach(j => { const h = fn[j]; if ((f[0] * h[0] + f[1] * h[1] + f[2] * h[2]) / (f[3] * h[3]) > .64) { x += h[0]; y += h[1]; z += h[2] } }); const l = Math.hypot(x, y, z) || 1; N[i * 3] = x / l; N[i * 3 + 1] = y / l; N[i * 3 + 2] = z / l }
      g.setAttribute('normal', new T.BufferAttribute(N, 3)); m.geometry = g }); return root };

  /* GLTFLoader 의 MeshStandardMaterial(금속도 1 · 거친면 1 → 어둡게 나옴)을 이 화면의 Phong 으로 (index.html gameLook 과 같은 값) */
  const prep = (root, b) => { const T = W.THREE, R = b.R, seen = new Map(); creaseNormals(root);
    root.traverse(m => { if (!m.isMesh) return; m.castShadow = true; m.receiveShadow = true;
      const src = m.material, one = x => { if (!x || !x.isMeshStandardMaterial) return x; if (seen.has(x)) return seen.get(x);
        const p = new T.MeshPhongMaterial({ name: x.name || '', color: x.color ? x.color.clone() : new T.Color(0xffffff), map: x.map || null, emissive: x.emissive ? x.emissive.clone() : new T.Color(0), emissiveMap: x.emissiveMap || null,
          transparent: x.transparent, opacity: x.opacity, side: x.side, depthWrite: x.depthWrite, flatShading: false, shininess: 14, specular: new T.Color(0x222222) });
        if (p.map) { p.map.encoding = T.sRGBEncoding; p.map.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); p.map.needsUpdate = true }
        seen.set(x, p); return p };
      m.material = Array.isArray(src) ? src.map(one) : one(src) }); return root };

  const INVIS = new W.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });

  /* 물건 상자(it.m)를 새 크기로 — 투명 충돌 · 카메라 막힘 · 길찾기 상자가 모두 이 상자를 씀 */
  const setBox = (it, w, h, d) => { const T = W.THREE, y0 = it.m.position.y - it.c.h / 2;
    it.c = Object.assign({}, it.c, { w, h, d });
    it.m.geometry = new T.BoxGeometry(w, h, d);
    it.m.position.y = y0 + h / 2;
    if (it.col) { it.col.w = w; it.col.d = d; it.col.y0 = y0; it.col.y1 = y0 + h }
    return y0 };

  function start(b) {
    if (started || !b || !W.THREE) return; started = true;
    const T = W.THREE;
    const loader = new T.GLTFLoader(), cache = {};
    const load = k => cache[k] || (cache[k] = new Promise((ok, no) => loader.load(FILE[k], gl => { try { ok(prep(gl.scene, b)) } catch (e) { no(e) } }, undefined, no)));
    const report = { models: {}, added: [], replaced: [], carpet: null, seats: [], warnings: [] };
    const r3 = v => Math.round(v * 1000) / 1000;

    /* 모델을 turn 만큼 돌려 잰 치수 → 배율 → 가운데 정렬 · 바닥 정렬 */
    const oriented = (root, turn) => { const inner = new T.Group(); inner.add(root); inner.rotation.y = turn; inner.updateMatrixWorld(true); const bb = vbox(inner); return { inner, size: bb.getSize(new T.Vector3()), min: bb.min.clone() } };
    const finish = (inner, scale) => { inner.scale.setScalar(scale); inner.updateMatrixWorld(true); const bb = vbox(inner), c = bb.getCenter(new T.Vector3()); inner.position.set(-c.x, -bb.min.y, -c.z); const g = new T.Group(); g.name = 'salon_glb'; g.add(inner); g.updateMatrixWorld(true); return { g, size: vbox(g).getSize(new T.Vector3()) } };

    const mount = (it, g) => {
      if (it.swap && it.swap.parent) it.swap.parent.remove(it.swap); /* TPL · salon_deco 가 미리 붙인 모양은 뺀다 */
      if (it.m.children) it.m.children.forEach(c => { if (c !== g) c.visible = false });
      it.m.material = INVIS;
      g.position.set(0, -it.c.h / 2, 0);
      it.m.add(g); it.swap = g;
      g.traverse(o => { if (o.isMesh) o.userData = { info: it.m.userData.info, host: it.m } }); /* 누르면 원래 상자를 누른 것과 같게 */
      return g };

    const jobs = [];
    const find = id => b.ITEMS.find(i => i.p.id === id);

    Object.keys(SPEC.replace).forEach(id => { const sp = SPEC.replace[id], it = find(id);
      if (!it) { report.warnings.push('교체 대상 없음: ' + id); return }
      jobs.push(load(sp.file).then(tpl => {
        const o = oriented(tpl.clone(true), sp.turn), s = sp.fitW ? sp.fitW / o.size.x : sp.tableTop / (sp.tableTopRaw - o.min.y);
        const f = finish(o.inner, s), w = r3(f.size.x), h = r3(f.size.y), d = r3(f.size.z);
        setBox(it, w, h, d); mount(it, f.g);
        report.replaced.push({ id, file: sp.file, turn: +sp.turn.toFixed(3), scale: +s.toFixed(4), w, h, d, x: it.p.x, z: it.p.z, rot: it.p.rot || 0, y0: r3(it.m.position.y - h / 2) });
        report.models[sp.file] = { scale: +s.toFixed(4), size: [w, h, d] } })) });

    Object.keys(SPEC.add).forEach(id => { const sp = SPEC.add[id], it = find(id);
      if (!it) { report.warnings.push('새 물건 없음: ' + id); return }
      jobs.push(load(sp.file).then(tpl => {
        const o = oriented(tpl.clone(true), sp.turn), s = it.c.w / o.size.x;
        const f = finish(o.inner, s), w = r3(f.size.x), h = r3(f.size.y), d = r3(f.size.z);
        if (Math.abs(h - it.c.h) > .02 || Math.abs(d - it.c.d) > .02) report.warnings.push(id + ' 치수 차이: catalog ' + it.c.w + '×' + it.c.h + '×' + it.c.d + ' vs 모델 ' + w + '×' + h + '×' + d);
        /* catalog 치수와 미세하게 다르면 실제 모델 치수로 상자를 맞춘다 */
        if (Math.abs(h - it.c.h) > .001 || Math.abs(d - it.c.d) > .001 || Math.abs(w - it.c.w) > .001) setBox(it, w, h, d);
        mount(it, f.g);
        report.added.push({ id, kind: it.p.kind, file: sp.file, turn: +sp.turn.toFixed(3), scale: +s.toFixed(4), w, h, d, x: it.p.x, z: it.p.z, rot: it.p.rot || 0, y0: r3(it.m.position.y - h / 2) });
        report.models[sp.file] = { scale: +s.toFixed(4), size: [w, h, d] } })) });

    /* ---- 소파 자리 표시점: sofa_chester3 앵커(로컬 z +0.077)가 새 소파의 등받이 경사면에 걸려 높이를 잘못 잼 → 방석 위(local z -0.04)로 옮김 ---- */
    { const sofa = find('sofa_chester3_277');
      if (sofa) {
        const seats = b.seatsOf(sofa) || [];
        seats.forEach(a => { a.x += 0.117 }); /* 로컬 z +0.077 → -0.04 (world x = p.x - local z) */
        report.sofaSeats = seats.map(a => ({ name: a.name, x: r3(a.x), y: r3(a.y), z: r3(a.z), face: r3(a.face) }));
      }
    }

    /* ---- 바 스툴 앉기: anchors.json 은 못 고치므로(허용 파일 밖) 여기서 자리 표시점을 만들어 boxAct 로 잇는다
            (bar_stool 종류의 앵커는 게임 바 높이 0.975 기준이라 새 스툴 방석 0.76 과 안 맞음) ---- */
    const stoolSeats = new Map();
    const stoolIds = Object.keys(SPEC.add).filter(id => SPEC.add[id].file === 'stool');
    stoolIds.forEach(id => { const it = find(id); if (!it) return;
      const h = it.c.h, seatY = it.m.position.y - h / 2 + h * (STOOL_SEAT_RAW / STOOL_H_RAW);
      const a = { name: 'seat_1@' + it.p.id, base: 'seat_1', x: it.p.x, y: r3(seatY * 1000) / 1000, z: it.p.z, face: (it.p.rot || 0), back: true, of: it };
      stoolSeats.set(it, a); report.seats.push({ name: a.name, x: a.x, y: a.y, z: a.z, face: a.face, back: true }) });
    W.__salonSeatAnchors = Array.from(stoolSeats.values());
    { const prevAct = W.boxAct;
      W.boxAct = function (o, it, pt) { if (it && stoolSeats.has(it)) { try { b.goSit(stoolSeats.get(it)); return true } catch (e) { console.error('[salon_glb] stool sit', e) } } return prevAct ? prevAct.apply(this, arguments) : false } }

    /* ---- 살롱 바닥 = 올리브 카펫 (기존 카펫 재질의 map · emissiveMap 만 바꿈 — roomShade · 조도 · UV 그대로) ---- */
    const tex = new T.TextureLoader().load(CARPET, tx => { tx.wrapS = tx.wrapT = T.MirroredRepeatWrapping; tx.anisotropy = Math.min(8, b.R.capabilities.getMaxAnisotropy()); tx.encoding = T.sRGBEncoding; tx.needsUpdate = true;
      let tries = 0;
      const apply = () => { tries++; const done = new Set(), meshes = [];
        b.S.traverse(o => { if (!o.isMesh || !o.userData || !o.userData.info) return; const i = o.userData.info; if (i.room !== 'salon') return; const m = o.material; if (!m || !m.map) return;
          const src = (m.map.image && m.map.image.src) || ''; if (!/salon_carpet_olive/.test(src)) return; meshes.push(o);
          if (done.has(m)) return; done.add(m); m.map = tx; m.emissiveMap = tx; m.color.setHex(0xffffff); m.emissive.setHex(0xffffff); m.emissiveIntensity = 0.1; m.needsUpdate = true });
        if (meshes.length) { report.carpet = { file: CARPET, meshes: meshes.length, tile: CARPET_T, material: 'MeshLambertMaterial (무광 · specular 없음 = roughness 1.0 상당, metalness 0)' }; return }
        if (tries < 40) setTimeout(apply, 500); else report.warnings.push('살롱 바닥 재질을 찾지 못해 카펫 교체 실패') };
      apply() }, undefined, () => { report.warnings.push('카펫 텍스처를 읽지 못함: ' + CARPET) });

    /* ---- 살롱 벽면 포스터 7종: 기존 살롱 포스터(salon_deco BUILD.poster)와 같은 짜임새의 액자를 벽면에 바로 붙인다.
            어두운 월넛 액자 판(벽 속 0.8cm 박힘 · 벽 앞 3.2cm) → 안쪽 몰딩 4줄(앞 3.95cm) → 인쇄면(3.75cm, 몰딩에 2mm 들어간 모양).
            인쇄면은 메시 램버트(무광) + emissiveMap 0.16(기존 ARTM 과 같은 값) → 벽등 빛이 반사되어 번들거리지 않는다. */
    const FRM = new T.MeshLambertMaterial({ color: 0x3d2214 });  /* 액자 판 — 기존 포스터 테두리와 같은 월넛 */
    const MOLD = new T.MeshLambertMaterial({ color: 0x59351f }); /* 안쪽 몰딩 — 살짝 밝은 월넛 */
    const ptex = new T.TextureLoader();
    POSTERS.forEach(pp => {
      const w = Math.round(pp.h * pp.rat * 1000) / 1000, h = pp.h;
      const g = new T.Group(); g.name = 'salon_poster_' + pp.key;
      g.position.set(pp.x, pp.y, pp.z); g.rotation.y = pp.rot;
      const slab = new T.Mesh(new T.BoxGeometry(w, h, 0.040), FRM); slab.position.z = -0.012; g.add(slab);
      const bw = 0.018, bd = 0.008, bz = -0.0355;
      const top = new T.Mesh(new T.BoxGeometry(w - 0.004, bw, bd), MOLD); top.position.set(0, h / 2 - 0.002 - bw / 2, bz); g.add(top);
      const bot = new T.Mesh(new T.BoxGeometry(w - 0.004, bw, bd), MOLD); bot.position.set(0, -(h / 2 - 0.002 - bw / 2), bz); g.add(bot);
      const lft = new T.Mesh(new T.BoxGeometry(bw, h - 0.004 - 2 * bw, bd), MOLD); lft.position.set(-(w / 2 - 0.002 - bw / 2), 0, bz); g.add(lft);
      const rgt = new T.Mesh(new T.BoxGeometry(bw, h - 0.004 - 2 * bw, bd), MOLD); rgt.position.set(w / 2 - 0.002 - bw / 2, 0, bz); g.add(rgt);
      const tx = ptex.load(POSTER_DIR + pp.key + '.webp', t => { t.anisotropy = Math.min(8, b.R.capabilities.getMaxAnisotropy()); t.needsUpdate = true }, undefined, () => report.warnings.push('포스터 그림을 읽지 못함: ' + pp.key));
      tx.encoding = T.sRGBEncoding;
      const mat = new T.MeshLambertMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.16, color: 0xffffff });
      const print = new T.Mesh(new T.PlaneGeometry(w - 0.040, h - 0.040), mat); print.position.z = -0.0375; print.rotation.y = PI; g.add(print);
      b.S.add(g);
      (report.posters = report.posters || []).push({ key: pp.key, title: pp.title, w, h, x: pp.x, y: pp.y, z: pp.z, rot: +pp.rot.toFixed(3), face: pp.rot === 0 ? '-z (북쪽 문 벽)' : pp.rot > 0 ? '-x (동쪽 벽)' : '+x (서쪽 벽)' });
    });

    report.ready = Promise.all(jobs).then(() => { console.log('[salon_glb] 적용', JSON.stringify(report)); return report });
    W.__salonGlb = report;
  }

  /* index.html 이 장면을 다 만든 뒤 window.boxReady(window.__box) 를 부른다 (game_bridge.js 와 같은 규칙) */
  const prev = W.boxReady;
  W.boxReady = function (b) { if (prev) prev.apply(this, arguments); try { start(b) } catch (e) { console.error('[salon_glb]', e) } };
  if (W.__box) { try { start(W.__box) } catch (e) { console.error('[salon_glb]', e) } }
})();
