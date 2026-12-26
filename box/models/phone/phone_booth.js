/* 공중전화 박스(12/23 22:58 서인님): 12/24 10:52 부터 박스를 누르면 문만 열림(다시 누르면 닫힘), 안의 전화기를 누르면 확대 → 바깥을 누르거나 「나가기」 · Esc = 원래 화면. 캐릭터는 움직이지 않음
   가까이 볼 때: 수화기 누르기 = 들기/걸기 · 다이얼 숫자 누르기 = 돌아갔다 돌아옴. 통화 내용은 없음 — 기능을 붙일 때는 window 의 'phonebooth' 이벤트(open · close · lift · hang · dial)를 받으면 됨
   좌표는 박스 기준(앞 = -Z, 화면 왼쪽 = +X). index.html 은 frame · cam · tap · over · busy 만 부름 */
window.phoneBooth = (() => {
  const LOOK = [.0, 1.262, .30], HOLES = [25, 57, 90, 121, 149, 176.5, 202.5, 230.7, 260, 288.6], STOP = -41;
  const A = { busy: false }, V = (x, y, z) => new THREE.Vector3(x, y, z), ease = k => k * k * (3 - 2 * k), say = (type, d) => dispatchEvent(new CustomEvent('phonebooth', { detail: { type, ...d } }));
  let B, it, root, door, wheel, set, cord, st = 0 /* 0 평소 · 4 전화기 확대 · 5 카메라 빠지는 중 */, want = 0 /* 문: 1 열림 */, open = 0, close = 0, lift = 0, lifted = false, turn = 0, queue = [], spin = null;
  const setRest = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -.78, 0)), setHeld = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -1.05, .22));
  const w = a => { const c = Math.cos(root.rotation.y), s = Math.sin(root.rotation.y); return V(root.position.x + a[0] * c + a[a.length - 1] * s, root.position.y + (a.length > 2 ? a[1] : 0), root.position.z - a[0] * s + a[a.length - 1] * c) };
  const exit = document.createElement('button'); exit.type = 'button'; exit.className = 'pbx'; exit.textContent = '나가기'; exit.style.cssText = 'display:none;position:fixed;left:50%;z-index:4;min-height:44px;padding:0 20px;border:0;border-radius:22px;background:rgba(30,20,16,.82);color:#fff;font:14px/1 system-ui,sans-serif;cursor:pointer'; exit.onclick = () => leave();
  exit.style.setProperty('bottom', '112px', 'important'); exit.style.setProperty('top', 'auto', 'important'); exit.style.transform = 'translateX(-50%)';
  function find() { B = window.__box; if (!B) return false; const d = B.S.getObjectByName('pb_door'); if (!d) return false; it = B.ITEMS.find(i => i.p.kind === 'phone_booth'); if (!it) return false;
    door = d; for (root = d; root.parent !== B.S;) root = root.parent; wheel = root.getObjectByName('pb_wheel'); set = root.getObjectByName('pb_handset'); set.userData.rest = set.position.clone(); set.quaternion.copy(setRest);
    /* 조명이 박스 뒤쪽에서 오므로 윤기는 그림(matcap)으로 */
    const cap = (base, dark, spots) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); let r = g.createRadialGradient(52, 44, 6, 64, 64, 66); r.addColorStop(0, base); r.addColorStop(1, dark); g.fillStyle = r; g.fillRect(0, 0, 128, 128); spots.forEach(([x, y, w, h, q, col]) => { g.save(); g.translate(x, y); g.rotate(q); g.scale(w, h); r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, col); r.addColorStop(.45, col); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore() }); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return new THREE.MeshMatcapMaterial({ matcap: t }) };
    const lac = cap('#2b2826', '#0b0a0a', [[36, 48, 9, 30, .3, 'rgba(214,206,198,.62)'], [98, 78, 6, 26, .25, 'rgba(150,146,142,.40)'], [64, 20, 26, 7, 0, 'rgba(190,184,178,.34)']]), br = cap('#c69f5c', '#5f431d', [[42, 38, 20, 13, -.5, 'rgba(255,236,190,.75)'], [92, 90, 16, 9, -.6, 'rgba(226,186,120,.45)']]);
    root.traverse(m => { if (!m.isMesh) return; if (m.material.name === 'bakelite') m.material = lac; if (m.material.name === 'brass') m.material = br });
    const c = document.createElement('canvas'); c.width = 4; c.height = 16; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 16); gr.addColorStop(0, '#0d0c0b'); gr.addColorStop(.45, '#6d6861'); gr.addColorStop(.6, '#a39c92'); gr.addColorStop(1, '#0d0c0b'); g.fillStyle = gr; g.fillRect(0, 0, 4, 16);
    const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.rotation = Math.PI / 2; cord = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ map: tx })); cord.name = 'pb_cord'; set.parent.add(cord); pose(); document.body.append(exit); return true }
  function pose() { const k = ease(lift), r = set.userData.rest; set.position.set(r.x + .035 * k, r.y - .02 * k + .05 * Math.sin(Math.PI * k), r.z - .19 * k); set.quaternion.copy(setRest).slerp(setHeld, k);
    const a = V(.004, -.103, 0).applyQuaternion(set.quaternion).add(set.position), b = V(r.x - .062, 1.086, r.z + .010), L = .34, sag = Math.max(.035, (L - a.distanceTo(b)) * .42), y = Math.max(1.045, Math.min(a.y, b.y) - sag);
    const q = new THREE.CatmullRomCurve3([a, V(a.x, a.y - .03, a.z), V((a.x * .6 + b.x * .4), y, (a.z + b.z) / 2 - .012), V(b.x + .006, Math.max(1.05, b.y - .02), b.z), b]); cord.geometry.dispose(); cord.geometry = new THREE.TubeGeometry(q, 40, .0042, 7); cord.material.map.repeat.set(1, 1); const u = cord.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 62, u.getY(i)); }
  const within = o => { for (; o; o = o.parent) if (o === root) return true; return false }, up = (o, n) => { for (; o; o = o.parent) if (o === n) return true; return false };
  function leave() { if (st !== 4) return; queue = []; if (lifted) { lifted = false; say('hang') } st = 5; exit.style.display = 'none'; say('close') }
  function zoom() { if (st) return; st = 4; want = 1; A.busy = true; B.setGoal(B.pos.clone(), false); exit.style.display = 'block'; say('open') }
  /* 누른 자리 둘레로 다섯 줄을 쏘아 유리를 지나 처음 닿는 것이 전화기면 전화기를 누른 것(문살에 살짝 걸려도 되게) */
  const ray = new THREE.Raycaster(), isPhone = o => { for (; o && o !== root; o = o.parent) if (/^(phone|pb_wheel|pb_handset|pb_cord)$/.test(o.name)) return true; return false };
  function onPhone(pt) { const o = B.C.position, R = V(1, 0, 0).applyQuaternion(B.C.quaternion), U = V(0, 1, 0).applyQuaternion(B.C.quaternion); return [[0, 0], [.04, 0], [-.04, 0], [0, .04], [0, -.04], [.07, .05], [-.07, .05], [.07, -.05], [-.07, -.05]].some(([a, b]) => { ray.set(o, pt.clone().addScaledVector(R, a).addScaledVector(U, b).sub(o).normalize()); const h = ray.intersectObject(root, true).find(q => q.object.visible && !/glass/.test(q.object.material.name || '') && !/glass/.test(q.object.name)); return !!h && isPhone(h.object) }) }
  A.tap = h => { if (!root) return false; const o = h.object;
    if (st === 4) { if (up(o, set) || o === cord) { A.handset(); return true }
      const p = root.worldToLocal(h.point.clone()), c = wheel.getWorldPosition(V(0, 0, 0)), l = root.worldToLocal(c), dx = -(p.x - l.x), dy = p.y - l.y, r = Math.hypot(dx, dy);
      if (within(o) && p.z < .399 && Math.abs(p.x + .05) < .085 && Math.abs(p.y - 1.461) < .036) { say('slot'); return true } if (within(o) && p.z < .399 && Math.abs(p.x + .045) < .06 && Math.abs(p.y - 1.165) < .045) { say('tray'); return true } /* 동전 홈 · 잔돈 통(phone_play.js) */
      if (within(o) && r < .082) { if (r > .026) { const t = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360, n = HOLES.map((v, i) => [Math.abs((v - t + 540) % 360 - 180), i]).sort((a, b) => a[0] - b[0])[0]; if (n[0] < 17 && queue.length < 12) queue.push(n[1]) } return true }
      if (within(o) && Math.abs(p.x + .02) < .20 && p.y > 1.04 && p.y < 1.55 && p.z < .399) return true; leave(); return true }
    if (st) return true; if (within(o) || o === it.m) { if (onPhone(h.point)) zoom(); else want = want ? 0 : 1; return true } return false };
  addEventListener('keydown', e => { if (st === 4 && (e.key === 'Escape' || /^(s|arrowdown)$/i.test(e.key))) leave() });
  const to = (v, t, s) => v < t ? Math.min(t, v + s) : Math.max(t, v - s);
  A.frame = dt => { if (!root && !find()) return; if (it.m.parent !== B.S) { it = B.ITEMS.find(i => i.p.kind === 'phone_booth') || it } root.position.x = it.p.x; root.position.z = it.p.z; root.rotation.y = it.p.rot || 0;
    open = to(open, want, dt * 1.5);
    if (st === 4 && open > .5) close = to(close, 1, dt * 1.1);
    if (st === 5) { close = to(close, 0, dt * 1.4); if (!close) { st = 0; A.busy = false } }
    door.rotation.y = ease(open) * 1.55; /* 경첩 = 화면 오른쪽, 바깥으로 */
    const l = to(lift, lifted ? 1 : 0, dt * 2.2); if (l !== lift) { lift = l; pose() }
    if (!spin && queue.length) { spin = { n: queue.shift(), k: 0 }; say('spin') } if (spin) { const g = ((HOLES[spin.n] - STOP) % 360 + 360) % 360; spin.k += dt; const t1 = .22 + g / 520, t2 = .10 + g / 300; turn = spin.k < t1 ? g * ease(spin.k / t1) : g * Math.max(0, 1 - (spin.k - t1) / t2); wheel.rotation.z = turn * Math.PI / 180; if (spin.k >= t1 + t2) { say('dial', { digit: (spin.n + 1) % 10 }); spin = null } }
    B.P.visible = close < .45; document.body.classList.toggle('phoneview', st > 0) };
  A.cam = () => { if (!root || close <= 0) return; const C = B.C, a = C.aspect, t = Math.tan(C.fov * Math.PI / 360), d = Math.max(.60 / 2 / t, .40 / 2 / (t * a)), k = ease(close), L = w(LOOK), E = w([.045, 1.34, LOOK[2] - .04 - d]), q0 = C.quaternion.clone(), p0 = C.position.clone(); C.position.copy(E); C.lookAt(L); const q1 = C.quaternion.clone(); C.position.lerpVectors(p0, E, k); C.quaternion.copy(q0).slerp(q1, k); C.updateMatrixWorld();
    const z = root.worldToLocal(C.position.clone()).z; door.visible = !(close > .5 && z < -.30 && open < .9 && z > -.9) };
  /* 손가락 모양: 밖에서는 박스 전체, 안에서는 수화기 · 다이얼 */
  A.over = o => !!root && (st === 4 ? up(o, set) || up(o, wheel) || isPhone(o) : within(o) || o === it.m);
  A.handset = () => { if (st !== 4) return; lifted = !lifted; say(lifted ? 'lift' : 'hang') };
  Object.assign(A, { zoom: () => root && zoom(), leave, state: () => ({ st, open: +open.toFixed(2), close: +close.toFixed(2), lift: +lift.toFixed(2), turn: +turn.toFixed(0) }), root: () => root }); return A })();
