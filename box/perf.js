/* 성능(12/26 18:16 서인님): 겉모습은 그대로, 계산과 그리기만 줄임. index.html 이 boxPerf({S,C,R,pos}) 로 켬
   ① 위치 계산: three.js 는 1만 개가 넘는 조각의 위치를 매 프레임 다시 계산함 → 움직인 것과 그 아래만. 숨은 방은 20프레임에 한 번
   ② 그리기: 벽 · 바닥 너머라 안 보이는 조각은 건너뜀. 문이나 난간 너머로 보이는 것은 그대로 그림. 1픽셀이 안 되는 조각도 건너뜀
   끄고 비교하기: 주소에 ?noperf */
window.boxPerf = ({ S, C, R, pos, srgb }) => {
  const T = THREE, OWN = T.Object3D.prototype.updateMatrixWorld; if (/[?&]noperf/.test(location.search)) return { frame: () => srgb(S) };
  /* ── ① ── */
  let full = 0, n = 0; const mats = o => { const L = Array.isArray(o.material) ? o.material : [o.material]; for (const m of L) { if (!m) continue; if (m.map && m.emissive && !m.emissiveMap) { m.emissiveMap = m.map; m.needsUpdate = true; } for (const t of [m.map, m.emissiveMap]) if (t && t.encoding !== T.sRGBEncoding) { t.encoding = T.sRGBEncoding; m.needsUpdate = true; if (t.image) t.needsUpdate = true; } } };
  const walk = (o, par, raw) => { if (!o.visible && !full) return; let c = o.__pf; if (!c) c = o.__pf = { x: NaN, y: 0, z: 0, a: 0, b: 0, c: 0, d: 0, i: 0, j: 0, k: 0, v: 0, pv: -1, p: null, m: null, t: undefined };
    if (o.updateMatrixWorld !== OWN) { const f = o.updateMatrixWorld; f.call(o, true); c.v++; } /* 카메라 · 뼈대 등 자기 방식이 있는 것 */
    else { let mv = o.matrixWorldNeedsUpdate; if (o.matrixAutoUpdate) { const p = o.position, q = o.quaternion, s = o.scale; if (c.x !== p.x || c.y !== p.y || c.z !== p.z || c.a !== q._x || c.b !== q._y || c.c !== q._z || c.d !== q._w || c.i !== s.x || c.j !== s.y || c.k !== s.z) { c.x = p.x; c.y = p.y; c.z = p.z; c.a = q._x; c.b = q._y; c.c = q._z; c.d = q._w; c.i = s.x; c.j = s.y; c.k = s.z; o.updateMatrix(); mv = true; } }
      const pv = par ? par.__pf.v : 0; if (mv || c.pv !== pv || c.p !== par) { if (par) o.matrixWorld.multiplyMatrices(par.matrixWorld, o.matrix); else o.matrixWorld.copy(o.matrix); o.matrixWorldNeedsUpdate = false; c.pv = pv; c.p = par; c.v++; } }
    raw = raw || o.userData.raw; const M = o.material; if (M && !raw && (full || c.m !== M || c.t !== M.map)) { c.m = M; c.t = M.map; mats(o); } /* 재질 · 그림이 바뀐 순간 바로 */
    const L = o.children; for (let i = 0; i < L.length; i++) walk(L[i], o, raw); };
  S.autoUpdate = false; const update = () => { full = n % 20 === 0; walk(S, null, false); full = 0; };

  /* ── ② ── 벽 · 바닥 한 장 너머의 물건은, 카메라에서 본 그림자가 그 면의 구멍에 걸칠 때만 보임 */
  const DOOR = [[-8.75, -5.65, -.1, 2.95]], HOLE = [[-10.4, 10.4, 4.6, 22.4], [7.5, 10.4, 1.4, 5.6]], X0 = -10.24, X1 = -1.66, W0 = 1.75, F = 4.5; let on = false, room = 0, floor = 0, px = 0;
  const through = (d, a, r, u, v, cu, cv, H) => { /* d = 면까지, a = 물건까지(면에 수직인 거리), u · v = 면 위 좌표 */ const t0 = d / (a - r), t1 = d / (a + r), lo = (q, c) => Math.min((q - r - c) * t0, (q - r - c) * t1) + c, hi = (q, c) => Math.max((q + r - c) * t0, (q + r - c) * t1) + c, u0 = lo(u, cu), u1 = hi(u, cu), v0 = lo(v, cv), v1 = hi(v, cv); for (const h of H) if (u1 > h[0] && u0 < h[1] && v1 > h[2] && v0 < h[3]) return true; return false; };
  const sp = new T.Sphere(), cam = C.position; const hidden = () => { const c = sp.center, r = sp.radius, dx = c.x - cam.x, dy = c.y - cam.y, dz = c.z - cam.z; if (Math.abs(dx) - r > 60) return true; /* 옆 상영관 · 아지트 자리 */ const D2 = dx * dx + dy * dy + dz * dz; if (r * px < .5 * Math.sqrt(D2)) return true;
    if (Math.abs(c.x) > 12) return false; /* 로비 건물 안에서만 */
    if (room) { const inS = c.z + r < W0 && c.x - r > X0 - .3 && c.x + r < X1 && c.y + r < F - .1; if (room === 1 && inS && !through(cam.z - W0, cam.z - c.z, r, c.x, c.y, cam.x, cam.y, DOOR)) return true; if (room === 2 && c.z - r > W0 + .1 && c.z + r < 22.2 && c.y + r < 9 && !through(W0 - cam.z, c.z - cam.z, r, c.x, c.y, cam.x, cam.y, DOOR)) return true; }
    if (floor === 1 && c.y - r > F + .15 && c.z + r < 22.2 && !through(F - cam.y, c.y - cam.y, r, c.x, c.z, cam.x, cam.z, HOLE)) return true; if (floor === 2 && c.y + r < F - .15 && c.z + r < 22.2 && !through(cam.y - F, cam.y - c.y, r, c.x, c.z, cam.x, cam.z, HOLE)) return true; return false; };
  const FP = T.Frustum.prototype, base = FP.intersectsObject; FP.intersectsObject = function (o) { if (!on) return base.call(this, o); const g = o.geometry; if (g.boundingSphere === null) g.computeBoundingSphere(); sp.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); if (!this.intersectsSphere(sp)) return false; return !(sp.radius >= 0 && hidden()); };
  let state = c => { on = c === C; if (!on) return; const x = Math.abs(cam.x) < 10.2 && Math.abs(pos.x) < 10.3; room = !x ? 0 : cam.z > W0 + .2 && pos.z > W0 && cam.y < 8.9 ? 1 : cam.z < W0 - .2 && pos.z < W0 && cam.x < X1 - .1 && pos.x < X1 && cam.y < 4 && pos.y < 2 ? 2 : 0; floor = !x || cam.z < -3.4 && cam.y > F ? 0 : cam.y < F - .3 && pos.y < 2.5 ? 1 : cam.y > F + .3 && cam.y < 9 && pos.y > F - .3 && pos.y < 8 ? 2 : 0; px = R.domElement.height / (2 * Math.tan(C.fov * Math.PI / 360)); };
  const draw = R.render; R.render = function (s, c, ...a) { if (s !== S) { const k = on; on = false; try { return draw.call(R, s, c, ...a); } finally { on = k; } } update(); state(c); try { return draw.call(R, s, c, ...a); } finally { on = false; } };
  const state0 = state; return { frame: () => { n++; }, /* 시험용: 건너뛰기 켜고 끄기 */ cull: v => { state = v ? state0 : () => { on = false; }; } };
};
