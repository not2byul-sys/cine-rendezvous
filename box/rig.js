/* 12/24 23:03 서인님 「캐릭터는 A로」: 지금 캐릭터(얼굴 · 옷 · 모자 그대로)에 관절을 넣는다. 게임 코드와 모형 파일은 고치지 않음.
   - 팔꿈치 · 무릎: 팔다리 모형을 관절 둘레에서 잘게 나눈 뒤, 관절 아래 점들을 부드럽게 돌림(뼈대 스키닝을 CPU 로). 걷기 코드가 정한 팔다리 각도를 읽어 굽힘을 스스로 정하므로 걷기 · 안내 · 앉기 코드는 그대로.
   - 허리: 몸통 · 팔을 spine 묶음에 넣어 숨쉬기 · 걸을 때 비틀림. 치마 · 다리는 골반에 남음
   - 목: 가까이 온 나를 돌아봄(상영관 관객은 제외)
   - 물건을 든 팔: 손 위치는 1mm도 바꾸지 않고 팔꿈치만 아래로 살짝 처지게(bulge) */
(() => {
  const W = window, RIG = new WeakMap(), ss = t => { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }, cl = (v, a, b) => v < a ? a : v > b ? b : v;
  /* 관절 높이마다 삼각형을 가로로 자름(위치 · 법선 · 무늬 좌표를 함께 보간) */
  function slice(geo, ys) { const g = geo.index ? geo.toNonIndexed() : geo, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, S = 8; let T = [];
    for (let i = 0; i < P.count; i++) T.push([P.getX(i), P.getY(i), P.getZ(i), N ? N.getX(i) : 0, N ? N.getY(i) : 1, N ? N.getZ(i) : 0, U ? U.getX(i) : 0, U ? U.getY(i) : 0]);
    const mix = (a, b, y) => { const t = (y - a[1]) / (b[1] - a[1]), o = new Array(S); for (let k = 0; k < S; k++) o[k] = a[k] + (b[k] - a[k]) * t; o[1] = y; return o; };
    for (const y of ys) { const O = []; for (let i = 0; i < T.length; i += 3) { const t = [T[i], T[i + 1], T[i + 2]], up = t.map(v => v[1] > y + 1e-5), dn = t.map(v => v[1] < y - 1e-5); if (!up.includes(true) || !dn.includes(true)) { O.push(...t); continue; }
        const A = [], C = []; for (let k = 0; k < 3; k++) { const a = t[k], b = t[(k + 1) % 3]; if (a[1] >= y - 1e-5) A.push(a); if (a[1] <= y + 1e-5) C.push(a); if ((up[k] && dn[(k + 1) % 3]) || (dn[k] && up[(k + 1) % 3])) { const m = mix(a, b, y); A.push(m); C.push(m); } }
        for (const q of [A, C]) for (let k = 1; k + 1 < q.length; k++) O.push(q[0], q[k], q[k + 1]); } T = O; }
    const n = T.length, p = new Float32Array(n * 3), m = new Float32Array(n * 3), u = new Float32Array(n * 2); T.forEach((v, i) => { p.set(v.slice(0, 3), i * 3); m.set(v.slice(3, 6), i * 3); u.set(v.slice(6), i * 2); });
    const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(p, 3)); o.setAttribute('normal', new THREE.BufferAttribute(m, 3)); if (U) o.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return o; }
  /* 팔다리 하나: G = 어깨 · 골반 묶음, jy = 관절 높이, end = 손 · 발 높이 */
  const w = .075, CUT = [w, .05, .025, 0, -.025, -.05, -w];
  function limb(G, jy, end) { if (!G) return null; const parts = []; G.children.slice().forEach(m => { if (!m.isMesh || !m.geometry || !m.geometry.attributes.position || Array.isArray(m.material) || m.children.length) return; m.updateMatrix(); let g = m.geometry.clone().applyMatrix4(m.matrix); g.computeBoundingBox(); const b = g.boundingBox; if (b.max.y > jy - w && b.min.y < jy + w) g = slice(g, CUT.map(c => jy + c));
      m.geometry = g; m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); m.updateMatrix(); g.computeBoundingSphere(); g.boundingSphere.radius += .3; g.computeBoundingBox = () => { g.boundingBox = b.clone(); }; g.boundingBox = b.clone(); parts.push({ g, p0: g.attributes.position.array.slice(), n0: g.attributes.normal.array.slice() }); });
    return parts.length ? { G, jy, end, parts, own: G.children.length, bend: 0, bulge: 0, at: 0, bt: 0, prev: G.rotation.x, vel: 0 } : null; }
  function deform(L) { if (Math.abs(L.bend - L.at) < .008 && Math.abs(L.bulge - L.bt) < .002 && !(L.bend === 0 && L.at) && !(L.bulge === 0 && L.bt)) return; L.at = L.bend; L.bt = L.bulge; const sy = L.G.scale.y || 1, j = L.jy;
    for (const { g, p0, n0 } of L.parts) { const p = g.attributes.position.array, n = g.attributes.normal.array; for (let i = 0; i < p.length; i += 3) { const y = p0[i + 1], z = p0[i + 2], k = ss((j + w - y) / (2 * w)); let Y = y, Z = z, ny = n0[i + 1], nz = n0[i + 2];
          if (k > 0 && L.bend) { const a = L.bend * k, c = Math.cos(a), s = Math.sin(a), d = (y - j) * sy; Y = j + (d * c - z * s) / sy; Z = d * s + z * c; const q = ny; ny = q * c - nz * s; nz = q * s + nz * c; }
          if (L.bulge) { const t = cl(y / L.end, 0, 1); Z += L.bulge * Math.sin(Math.PI * t); }
          p[i + 1] = Y; p[i + 2] = Z; n[i + 1] = ny; n[i + 2] = nz; }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; } }
  function setup(o) { const get = n => o.getObjectByName(n), trunk = get('qa18-body'), body = get('body') || (trunk && trunk.parent); if (!trunk || !body) return null;
    const legs = [limb(get('leg0'), -.22, -.48), limb(get('leg1'), -.22, -.48)], arms = [limb(get('arm0'), -.25, -.5), limb(get('arm1'), -.25, -.5)], seated = get('seated'), head = body.children.find(c => c !== trunk && c !== seated && c.isGroup && c.children.length > 6) || null;
    /* 허리: 골반(치마 · 다리)은 두고 그 위만 묶음 */ const wy = .764, sp = new THREE.Group(), bx = new THREE.Box3(); sp.name = 'spine'; trunk.children.slice().forEach(c => { if (/^leg[01]$/.test(c.name)) return; if (c.isMesh && c.geometry) { c.updateMatrix(); if (!c.geometry.boundingBox) c.geometry.computeBoundingBox(); bx.copy(c.geometry.boundingBox).applyMatrix4(c.matrix); if (bx.max.y <= wy + .01) return; } sp.add(c); }); trunk.add(sp);
    return { o, body, trunk, seated, head, sp, wy, legs, arms, walk: 0, ph: Math.random() * 6, hy: 0, h0: head && head.position.clone(), b0: body.position.y }; }
  const V = new THREE.Vector3(), VH = new THREE.Vector3();
  function tick(r, dt, t, isMe) { const L = r.legs, A = r.arms, f = 1 - Math.exp(-dt * 16), legsOn = L[0] && L[0].G.visible; let sp = 0, sw = 0;
    L.forEach((l, i) => { if (!l) return; const x = l.G.rotation.x, v = cl((x - l.prev) / dt, -7, 7); l.prev = x; l.vel += (v - l.vel) * f; if (!legsOn) return; sp = Math.max(sp, Math.abs(l.vel)); if (!i) sw = x; l.bend += (cl(-l.vel * .2, 0, .85) + cl(x, 0, .5) * .25 - l.bend) * f; if (l.bend < .004) l.bend = 0; deform(l); });
    r.walk += (cl(sp / 2.5, 0, 1) - r.walk) * (1 - Math.exp(-dt * 6)); if (r.walk < .004) r.walk = 0; let hold = false;
    A.forEach(a => { if (!a) return; const x = a.G.rotation.x, busy = x < -.62 || Math.abs(a.G.rotation.y) > .2 || a.G.children.length > a.own; if (busy) hold = true; const to = busy ? 0 : -(.17 + r.walk * .4 + cl(-x, 0, .5) * .75); a.bend += (to - a.bend) * f; if (Math.abs(a.bend) < .004) a.bend = 0; a.bulge += ((busy ? -.055 : 0) - a.bulge) * f; if (Math.abs(a.bulge) < .001) a.bulge = 0; deform(a); });
    /* 허리 · 골반 */ const am = hold ? 0 : 1, tw = -sw * .28 * r.walk * am, lean = (.055 * r.walk + Math.sin(t * 1.7 + r.ph) * .010) * am, roll = Math.sin(t * .6 + r.ph) * .008 * (1 - r.walk) * am; r.sp.rotation.set(lean, tw, roll); r.sp.updateMatrix(); V.set(0, r.wy, 0).applyEuler(r.sp.rotation); r.sp.position.set(-V.x, r.wy - V.y, -V.z);
    r.body.position.y = r.b0 - (legsOn ? Math.abs(sw) * .05 * r.walk : 0);
    /* 목: 허리를 따라가되 앞을 봄. 다른 인물은 가까이 온 나를 돌아봄 */ if (r.head) { const kY = r.trunk.scale.y, dy = r.h0.y - r.wy * kY; V.set(0, dy, 0).applyEuler(r.sp.rotation); r.head.position.set(r.h0.x + V.x, r.wy * kY + V.y + r.trunk.position.y, r.h0.z + V.z); if (r.trunk.position.y) r.head.position.y = r.h0.y + V.y - dy;
      let to = 0; if (!isMe && W.boxB) { r.o.getWorldPosition(VH); const b = W.boxB, dx = b.pos.x - VH.x, dz = b.pos.z - VH.z, d = Math.hypot(dx, dz); if (Math.abs(VH.x) < 60 && d < 3.4 && d > .3 && Math.abs(VH.y - b.pos.y) < 1.6) { const a = Math.atan2(dx, dz) - r.o.rotation.y, q = Math.atan2(Math.sin(a), Math.cos(a)); if (Math.abs(q) < 1.5) to = cl(q * .8, -.72, .72); } else if (Math.abs(VH.x) < 60) to = Math.sin(t * .35 + r.ph * 3) * .16; }
      r.hy += (to - r.hy) * (1 - Math.exp(-dt * 4)); r.head.rotation.y = r.hy - tw * .6 * (isMe ? 0 : 1); } }
  /* 앉고 일어설 때: 다리가 차츰 접힘(게임 sitLegPose). index.html meAnim · npc_extra 가 부름 */
  W.boxSitPose = (seated, k) => { try { if (seated) sitLegPose({ seatedLegs: seated }, ss(k)); } catch (e) {} };
  const run = (o, dt, t, isMe) => { let r = RIG.get(o); if (r === undefined) { r = null; try { r = setup(o); } catch (e) { console.error('rig', e); } RIG.set(o, r); } if (r) tick(r, dt, t, isMe); };
  let last = performance.now(); (function loop() { requestAnimationFrame(loop); const n = performance.now(), dt = cl((n - last) / 1000, .001, .1); last = n; const b = W.boxB || W.__box, X = W.__box; if (!X || !X.C) return; try { const m = W.boxRig.me(); if (m) run(m, dt, n / 1000, true); const c = X.C.position; (X.NPCS || []).forEach(q => { const p = q.obj.position; if (q.obj.visible && Math.hypot(p.x - c.x, p.z - c.z) < 16 && Math.abs(p.y - c.y) < 6) run(q.obj, dt, n / 1000, false); }); } catch (e) { if (!loop.e) { loop.e = 1; console.error('rig', e); } } })();
  W.boxRig = { get: o => RIG.get(o), me: () => { const P = (W.boxB || W.__box || {}).P; return P && P.children.find(c => c.isGroup && c.getObjectByName('qa18-body')); } };
})();
