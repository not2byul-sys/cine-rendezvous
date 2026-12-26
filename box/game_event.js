/* 8단계 연결용 box 쪽 자리: 크리스마스 점등 · 경험 카드. 게임 코드는 game_parts_*.js(build_game_parts.cjs 가 그대로 뽑음)에 있고,
   여기에는 게임 세계 값(트리 위치 · 조명 · 구역)을 회색 공간 것으로 이어 주는 줄만 둔다. 불러오는 순서: game_hall.js 다음 · game_parts_1.js 앞(게임 코드가 불러질 때 필요한 값을 먼저 놓아야 해서).
   구역은 게임 curZone 을 바꾸지 않고 여기서 __box.roomAt 으로 판단한다. */
(() => {
  const W = window, B = () => W.boxB;
  const ZONE = { lobby: 'L0', salon: 'L0', balcony: 'L1', lounge: 'R', rooftop: 'R', club: 'B', corridor: 'K', booth: 'P', hall1: 'H1', hall2: 'H2', hall3: 'H3', hall4: 'H4', hall5: 'H5', hall6: 'H6' };
  const zoneAt = p => { const b = B(), r = b && b.roomAt(p.x, p.y + .1, p.z); return (r && ZONE[r.id]) || null }; /* 방 → 게임 구역 이름 */
  const inL0 = p => zoneAt(p) === 'L0'; /* 로비 · 살롱 */
  /* 게임 코드가 불러지는 순간(game_parts_1.js)에 필요한 값 */
  W.CINE_PURGE = []; if (W.S && !W.S.getObjectByName) W.S.getObjectByName = () => undefined;
  { const ow = W.walkTo; W.walkTo = function (c, ...a) { if (c && c !== W.me) return; return ow.call(this, c, ...a) } } /* 다른 인물을 걷게 하는 호출은 무시(회색 공간 인물은 제자리) */

  /* 8-2 크리스마스 점등: 게임 qa13 점등식(game_parts_1.js · 게임 코드 그대로)이 기대는 것을 회색 공간 트리 물건(tree_xmas)에서 읽어 이어 준다.
     게임의 트리는 월드 좌표에 서 있으므로, 박스 트리(물건 안쪽 그룹)를 장면 바로 아래로 옮기고 물건의 현재 자리·방향·크기를 매 프레임 따라가게 한다 */
  /* 게임 점등식은 로비 폭 LW=9 · 깊이 LD=20 안쪽 발광 재질만 어둡게 하므로, 회색 공간 로비의 나머지(깊이 20 ~ 22.4m: 정문 창가)는 아래에서 같은 규칙으로 따로 어둡게 */
  W.EMG = []; W.camDrag = false; W.walkToSpot = () => {}; /* 박스 인물은 제자리 · 게임의 발광 목록은 없음 */
  { const sy = () => { const b = B(); return b && b.cam3 }; /* 점등 자리로 가서 트리를 볼 때 게임이 돌리는 시점(camYaw) = 박스 시점. 박스 앞쪽 = (-sin yaw, -cos yaw) */
    Object.defineProperty(W, 'camYaw', { configurable: true, get: () => (sy() ? B().cam3().yaw - Math.PI : 0), set: v => { const b = B(); if (b && b.cam3) { const c = b.cam3(); b.setCam(v + Math.PI, c.pitch, c.dist) } } }); }
  const setup = () => {
    const b = B(); if (!b || !W.THREE || !W.me || typeof qa13SetupTree !== 'function') return false;
    const it = b.ITEMS.find(i => i.p.kind === 'tree_xmas'); if (!it || !it.swap) return false;
    const disp = it.swap.getObjectByName('lobby-christmas-display'), root = disp && disp.getObjectByName('xmas-tree-1965-glb'); if (!root || !root.getObjectByName('tree_star')) return false;
    const par = disp.parent; disp.updateMatrix(); const loc = disp.matrix.clone();
    const sync = () => { par.updateWorldMatrix(true, false); disp.matrix.multiplyMatrices(par.matrixWorld, loc); disp.matrix.decompose(disp.position, disp.quaternion, disp.scale); disp.matrixWorldNeedsUpdate = true; };
    W.S.traverse(o => { if (o !== disp && o.name === 'lobby-christmas-display') o.name = 'mini-christmas-display' }); /* 2층 작은 트리도 같은 이름이라 게임 점등식이 그쪽을 잡지 않게 */
    W.S.add(disp); sync(); disp.updateMatrixWorld(true);
    /* 게임 점등식이 찾는 모양: 전구 144개(InstancedMesh) · 별(ExtrudeGeometry) — 곧 BindGLB 가 실제 전구 180개 · tree_star 로 바꿔 숨김 */
    disp.add(new THREE.InstancedMesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial(), 144)); disp.add(new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(1, 0), new THREE.Vector2(0, 1)]), { depth: .01, bevelEnabled: false }), new THREE.MeshBasicMaterial()));
    const placeholders = disp.children.slice(-2); qa13SetupTree();
    return new Promise(ok => { new THREE.GLTFLoader().load('../media/models/xmas_tree_1965.glb', g => { /* 전구 자리(tree_light_001~180)만 게임 모델에서 읽음 */
      const L = []; g.scene.traverse(o => { if (o.isMesh && /^tree_light_\d+$/.test(o.name || '')) L.push(o) }); L.forEach(o => { const m = new THREE.Mesh(o.geometry, o.material); m.name = o.name; m.position.copy(o.position); root.add(m) });
      const done = disp.userData.qa13BindGLB && disp.userData.qa13BindGLB(root); placeholders.forEach(o => o.visible = false);
      const hit = W.S.getObjectByName('qa13-tree-click'); if (hit) hit.visible = false; /* 게임 누르기 상자: 박스는 물건 상자로 눌림 */
      disp.traverse(o => { if (o.isMesh || o.isPoints || o.isSprite) { if (!o.userData.host) o.userData.deco = true } });
      W.__treeSync = sync; W.__treeHit = hit; W.__treeDisp = disp; ok(!!done) }, undefined, () => ok(false)) });
  };
  let tried = 0; const wait = setInterval(() => { if (++tried > 120) clearInterval(wait); else if (W.me) { const r = setup(); if (r !== false) { clearInterval(wait); Promise.resolve(r).then(ok => { W.__treeReady = ok; }) } } }, 500);
  /* 트리 누르기 = 게임 approachObject(qa20Obj): 점등 자리로 걸어가 도착하면 「트리 점등」 실행 */
  W.boxTreeTap = () => { const h = W.__treeHit, a = h && h.userData.act; if (!a || !W.me || !W.__treeReady) return; const b = B();
    const go = () => { const d = Math.hypot(b.pos.x - a.pt.x, b.pos.z - a.pt.z); if (d > .6) { W.walkTo(W.me, a.pt.x, a.pt.z); const t0 = performance.now(), w = setInterval(() => { if (W.boxMoving() && performance.now() - t0 < 12000) return; clearInterval(w); a.fn(); W.hudUpd() }, 100) } else { a.fn(); W.hudUpd() } }; go(); };
  /* 12/25 00:47 서인님 「트리 작은 전구는 반짝이고 있게」: 점등식이 아닐 때 전구 180개가 저마다 다른 박자로 은은하게 반짝임. 점등식 중에는 게임 코드가 맡음 */
  let TWK = null; const twinkle = () => { const d = W.__treeDisp; if (!d || !W.__treeReady) return; const im = TWK ? TWK.im : d.getObjectByName('xmas-tree-lights-180'); if (!im) return;
    if (!TWK) { const n = im.count, m = new THREE.Matrix4(), v = new THREE.Vector3(), P = new Float32Array(n * 3), cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); [[0, 1], [.12, .8], [.35, .22], [1, 0]].forEach(([t, a]) => r.addColorStop(t, `rgba(255,255,255,${a})`)); x.fillStyle = r; x.fillRect(0, 0, 64, 64);
      for (let k = 0; k < n; k++) { im.getMatrixAt(k, m); v.setFromMatrixPosition(m); P.set([v.x, v.y, v.z], k * 3) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      const o = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(cv), size: .2, sizeAttenuation: true, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); o.name = 'tree-twinkle'; o.raycast = () => {}; o.userData.deco = true; o.frustumCulled = false; o.renderOrder = 9; d.add(o); TWK = { im, o, c: new THREE.Color(), at: 0 } }
    TWK.o.visible = !W.QA_TREE_ON; if (W.QA_TREE_ON) return; const t = performance.now(); if (t - TWK.at < 50) return; TWK.at = t; const a = TWK.o.geometry.attributes.color, s = t / 1000;
    for (let k = 0; k < im.count; k++) { /* 12/25 03:23 서인님 「은은하게 꺼졌다 켜졌다」: 전구마다 4~7초에 한 번 천천히 꺼졌다 켜짐 */ const q = .5 + .5 * Math.sin(s * (.9 + (k * 37 % 17) / 26) + k * 2.4), w = q * q * (3 - 2 * q), b = .1 + 1 * w; im.setColorAt(k, TWK.c.setRGB(b, .86 * b, .58 * b)); const h = .85 * w; a.setXYZ(k, h, .74 * h, .38 * h) } im.instanceColor.needsUpdate = true; a.needsUpdate = true };
  /* 점등식 동안: 인물 목록 = 로비·살롱의 실제 인물 · 박스 조명(벽등·스탠드 후광 · 창문 빛)도 게임이 낮추는 만큼 함께 낮추고, 끝나면 처음 값으로 */
  { const nf = W.NPCS.filter; W.NPCS.filter = function (f) { return W.QA_TREE_ON ? Array.prototype.filter.call(W.NPCS, c => inL0(c.position)).filter(f) : nf.call(W.NPCS, f) };
    let on = false, exm = [], ref = null, ref0 = 0, rots = null, halos = null, fdBase = 1, K = 1, fdHooked = false;
    const hookFoyer = () => { const b = B(); if (fdHooked || !b || !b.foyerDay) return; fdHooked = true; const fd = b.foyerDay; let base = fd.value; Object.defineProperty(fd, 'value', { configurable: true, get: () => base * K, set: v => { base = v } }); };
    const frame = () => { const b = B(); if (!b) return;
      try {
        if (W.QA_TREE_ON && !on) { /* 시작 순간: 처음 값 기록 */ on = true; hookFoyer(); ref = null; b.S.traverse(o => { if (!ref && o.isAmbientLight) { ref = o; ref0 = o.intensity } });
          exm = []; { const wp = new THREE.Vector3(); b.S.traverse(o => { if (!o.isMesh || !o.visible) return; for (let p = o; p; p = p.parent) if (p === W.__treeDisp) return; o.getWorldPosition(wp); if (wp.z < LD - .05 || wp.z > 22.4 || Math.abs(wp.x) > 10.4 || wp.y < -1) return; [].concat(o.material).forEach(m => { if (!m || exm.some(e => e[0] === m)) return; if (m.isMeshBasicMaterial) exm.push([m, 'color', m.color.clone()]); else if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) > 0) exm.push([m, 'emissive', m.emissive.clone()]) }) }) }
          halos = []; b.S.traverse(o => { if (o.isSprite && o.material && o.material.blending === THREE.AdditiveBlending && !o.userData.host) { const p = o.getWorldPosition(new THREE.Vector3()); if (Math.abs(p.x) < 10.4 && p.z > -15.6 && p.z < 22.4) halos.push([o.material, o.material.opacity]) } });
          rots = W.NPCS.filter(() => true).map(c => [c, c.rotation.y]); }
        if (W.QA_TREE_ON && !W.QA_TREE_STOPPING && !inL0(b.pos)) { try { A.qa13stop() } catch (e) {} } /* 로비를 벗어나면 점등식 중단(게임: 구역이 L0 가 아니면 끝) */
        if (typeof qa13TreeTick === 'function' || W.qa13TreeTick) W.qa13TreeTick();
        if (on) { const k = !W.QA_TREE_ON ? 1 : (ref && ref0 ? ref.intensity / ref0 : 1); K = k; halos.forEach(([m, o]) => m.opacity = o * k); exm.forEach(([m, key, c]) => m[key].copy(c).multiplyScalar(Math.max(.1, k)));
          if (!W.QA_TREE_ON) { on = false; K = 1; halos.forEach(([m, o]) => m.opacity = o); halos = null; exm.forEach(([m, key, c]) => m[key].copy(c)); exm = []; if (rots) rots.forEach(([c, r]) => c.rotation.y = r); rots = null; ref = null } }
        if (W.__treeSync) W.__treeSync();
        twinkle();
      } catch (e) { console.error(e) } };
    /* 박스는 매 프레임 그리기 직전에 낮·밤 조명 값을 다시 쓰므로, 점등식 시계(게임 qa13TreeTick)도 그리기 직전에 돌려야 어두워진 값이 화면에 남는다 */
    const hookR = () => { const b = B(); if (!b) return setTimeout(hookR, 200); const o = b.R.render.bind(b.R); b.R.render = function (...a) { frame(); return o(...a) } }; hookR(); }

  /* 8-3 경험 카드(발견): 게임 cine-discover 스크립트(game_parts_4.js · 그대로)의 발견 조건을 회색 공간 물건에 이어 준다.
     D01 정문 열림 · D03/10/11 앉기 · D04/05 정문 창 · D06 트리 점등식 · D07 책장 · D12 바닥 카드 · D13 휴지통. (D02 열 번째 티켓 · D08 상영 중 에스키모는 다른 작업이 맡아 이번에는 뺌)
     D09 에펠탑은 회색 공간 루프탑에 에펠탑 물건이 없어 연결하지 않음 */
  const award = (id, ex) => { try { return W.cineDiscover && W.cineDiscover.award(id, ex) } catch (e) { console.error(e) } };
  /* 걸어가서(도착하면) 실행: 게임 approachObject 와 같은 순서 */
  W.boxGo = (x, z, fn) => { const b = B(); if (!b || !W.me) return; const d = Math.hypot(b.pos.x - x, b.pos.z - z);
    if (d <= .8) { fn(); W.hudUpd(); return } W.walkTo(W.me, x, z); const t0 = performance.now(), w = setInterval(() => { if (W.boxMoving() && performance.now() - t0 < 12000) return; clearInterval(w); fn(); W.hudUpd() }, 100) };
  const front = it => { const day = B().foyerDay.value >= .45; W.boxGo(it.p.x, it.p.z - 1.1, () => award(day ? 'D05' : 'D04')) }; /* 게임 창가 보기: 낮이면 D05, 저녁 · 밤이면 D04 */
  /* 「오래된 서가의 먼지」 장소 = 실제로 만진 곳(12/26 13:31) */ W.boxShelfPlace = it => ({ lobby: '로비', salon: '살롱', balcony: '2층', club: '아지트', lounge: '3층 라운지' }[it && it.p.room] || '극장') + (/magazine/.test(it && it.p.kind) ? ' 잡지 선반' : ' 책장');
  const TAPK = { window_front: front,
    bookcase_club: it => W.boxGo(it.p.x + (it.p.x > 495 ? 1.2 : 0), it.p.z, () => award('D07', { place: W.boxShelfPlace(it) })), magazine_stand: it => W.boxGo(it.p.x + 1.1, it.p.z, () => award('D07', { place: W.boxShelfPlace(it) })),
    trash_bin: it => W.boxGo(it.p.x, it.p.z, () => { try { askTrash() } catch (e) { console.error(e) } }), trash_bin_raw: it => W.boxGo(it.p.x, it.p.z, () => { try { askTrash() } catch (e) { console.error(e) } }) };
  W.boxAct = (o, it, pt) => {
    if (!it) for (let x = o.parent; x && !it; x = x.parent) it = B().ITEMS.find(i => i.m === x && (TAPK[i.p.kind] || i.p.kind === 'tree_xmas')); /* 물건 안쪽 장식을 눌러도 그 물건 */
    if (!it && pt && o.isMesh && !(o.userData && o.userData.act)) { const c = pt; let bd = .9; B().ITEMS.forEach(i => { if (!TAPK[i.p.kind] || Math.abs(i.m.position.y - c.y) > 2.5) return; const d = Math.hypot(i.m.position.x - c.x, i.m.position.z - c.z); if (d < bd) { bd = d; it = i } }) } /* 물건과 따로 놓인 모양(휴지통 등)을 눌러도 바로 옆 그 물건 */
    if (it && it.p.kind === 'tree_xmas') { W.boxTreeTap(); return true }
    if (it && TAPK[it.p.kind]) { TAPK[it.p.kind](it); return true }
    const a = !it && o.userData && o.userData.act; if (a && a.pt && typeof a.fn === 'function' && o !== W.__treeHit) { W.boxGo(a.pt.x, a.pt.z, a.fn); return true } return false };
  W.boxHot = (o, it, pt) => { if (it && (it.p.kind === 'tree_xmas' || TAPK[it.p.kind])) return true; if (o === W.__treeHit || o.userData && o.userData.act) return true; for (let x = o.parent; x; x = x.parent) if (B().ITEMS.some(i => i.m === x && (TAPK[i.p.kind] || i.p.kind === 'tree_xmas'))) return true; return !!(it && (/^table_(cafe|pouf|club)$/.test(it.p.kind) || it.p.kind === 'table_coffee' && it.p.room === 'lobby')); };
  { const mark = () => { const b = B(); if (!b || !b.ITEMS.length) return setTimeout(mark, 500); b.ITEMS.forEach(i => { if (TAPK[i.p.kind]) i.m.userData.hit = true; if (i.p.kind === 'tree_xmas') { /* 12/27 06:21 서인님 「매표소를 눌렀는데 트리 점등」: 트리 상자(2.4×3.9×2.3m)가 뒤의 매표소를 가려서, 누르는 영역을 트리 모양(원뿔)으로 줄임 */ i.m.userData.hit = false; i.m.updateMatrixWorld(true); const c = new THREE.Mesh(new THREE.ConeGeometry(1, 3.4, 12), b.clearBox()), w = new THREE.Vector3(i.m.position.x, 1.85, i.m.position.z); c.position.copy(i.m.worldToLocal(w)); c.userData.hit = true; c.name = 'tree-tap'; i.m.add(c); } }) }; mark(); }
  /* D01: 정문이 열리는 순간(게임 entryDoorPlay 호출 자리) */
  W.entryDoorPlay = W.entryDoorPlay || (() => {});
  /* 바닥 타로카드 자리는 게임과 따로 저장(게임 좌표로 정한 자리가 회색 공간 가구 속에 들어가지 않게) */
  { const gi = Storage.prototype.getItem, si = Storage.prototype.setItem, k = x => x === 'aic.tarot' ? 'aic.tarot.box' : x; Storage.prototype.getItem = function (x) { return gi.call(this, k(x)) }; Storage.prototype.setItem = function (x, v) { return si.call(this, k(x), v) }; }
  /* D03·D10·D11: 앉았을 때(게임 sit(me, 자리)) · 자리 정보는 방 · 좌표 · 소파 여부로 */
  { let seat = null, door = false; const tick = () => { requestAnimationFrame(tick); const b = B(); if (!b || !W.me) return;
      try { const ss = b.sitState(), key = ss && ss.seat; if (key && key !== seat) { const a = b.anchorByName(key), z = zoneAt(b.pos);
          if (a) W.sit(W.me, { zone: z, x: a.x, z: a.z, kind: /sofa|armchair/.test(key) ? 'sofa' : 'chair', window: z === 'L0' && a.z > LD - 3, taken: W.me }) }
        seat = key || null;
        const fo = b.foyerOpen.value; if (fo > .35 && !door) { door = true; if (inL0(b.pos)) W.entryDoorPlay() } else if (fo < .1) door = false } catch (e) { console.error(e) } };
    requestAnimationFrame(tick); }
  /* D12 바닥 카드: 게임의 자리 뽑기(로비 · 아지트 · 루프탑 중 빈 바닥)가 쓰는 구역 · 막힘 · 자리 목록을 회색 공간 것으로. 준비되기 전에는 뽑지 않게 blocked 를 비워 둠(게임은 1초마다 다시 시도) */
  document.addEventListener('DOMContentLoaded', () => { W.blocked = null }); /* 게임 코드가 모두 불러진 뒤 비워 둠 */
  { const w = setInterval(() => { const b = B(); if (!b || !W.me || W.__treeReady === undefined || !b.ITEMS.length) return; clearInterval(w);
      setTimeout(() => { W.SPOTS = []; b.ITEMS.forEach(i => { try { b.seatsOf(i).forEach(a => W.SPOTS.push({ x: a.x, z: a.z })) } catch (e) {} });
        W.zoneOf = (x, z, l) => { const r = b.roomAt(x, l ? 5.5 : .1, z); return (r && ZONE[r.id]) || null };
        W.blocked = (x, z, l) => !b.freeAt(x, l ? 5.4 : 0, z) }, 4000) }, 500); }
})();
