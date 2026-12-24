/* 8단계 연결용 box 쪽 자리: 크리스마스 점등 · 경험 카드. 게임 코드는 game_parts_*.js(build_game_parts.cjs 가 그대로 뽑음)에 있고,
   여기에는 게임 세계 값(트리 위치 · 조명 · 구역)을 회색 공간 것으로 이어 주는 줄만 둔다. 불러오는 순서: game_hall.js 다음 · game_parts_1.js 앞(게임 코드가 불러질 때 필요한 값을 먼저 놓아야 해서).
   구역은 게임 curZone 을 바꾸지 않고 여기서 __box.roomAt 으로 판단한다. */
(() => {
  const W = window, B = () => W.boxB;
  const ZONE = { lobby: 'L0', salon: 'L0', balcony: 'L1', lounge: 'R', rooftop: 'R', club: 'B', corridor: 'K', booth: 'P', hall1: 'H1', hall2: 'H2' };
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
      } catch (e) { console.error(e) } };
    /* 박스는 매 프레임 그리기 직전에 낮·밤 조명 값을 다시 쓰므로, 점등식 시계(게임 qa13TreeTick)도 그리기 직전에 돌려야 어두워진 값이 화면에 남는다 */
    const hookR = () => { const b = B(); if (!b) return setTimeout(hookR, 200); const o = b.R.render.bind(b.R); b.R.render = function (...a) { frame(); return o(...a) } }; hookR(); }

  /* 트리 누르기(index.html tap → boxAct) */
  W.boxAct = (o, it) => { if (it && it.p.kind === 'tree_xmas') { W.boxTreeTap(); return true } return false };
  { const mark = () => { const b = B(); if (!b || !b.ITEMS.length) return setTimeout(mark, 500); b.ITEMS.forEach(i => { if (i.p.kind === 'tree_xmas') i.m.userData.hit = true }) }; mark(); }
})();
