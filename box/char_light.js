/* 캐릭터 공통 조명 토큰(12/25 14:55 서인님 「모든 NPC 를 내 캐릭터 기준으로 통일, 값을 바꾸면 일괄 적용」).
   내 캐릭터 · 손님 · 배역 · 직원 · 안내원 · 관객 · 아지트 인물이 모두 아래 CHAR_LIGHT 하나만 읽음. 인물마다 따로 값을 주지 않음.
   바로 보기: 콘솔에서 charLight.set({ glow: .3 }) → 지금 화면의 모든 캐릭터에 바로 적용(저장은 이 파일의 값을 고쳐야 됨) */
window.CHAR_LIGHT = {
  surface: 1.15,            /* 표면 밝기: 원래 옷 · 피부색 × 이 값 */
  glow: .24,                /* 자체 발광: 표면색 × 이 값 */
  glowTint: [1, .833, .646],/* 자체 발광의 따뜻한 정도(빨강 · 초록 · 파랑) */
  lamp: .62,                /* 벽등 · 샹들리에 빛을 받는 정도(가구와 같은 .62) */
  shine: 6,                 /* 옷 · 피부 광택(구두 · 가죽 · 금속은 재질 고유 값) */
  nightKeep: true,          /* 밤에도 낮 밝기 유지 */
  room: { surface: 1, glow: .875, print: 1.48, tint: [1, .95, .86] } /* 상영관 · 아지트는 색 계산이 달라 위 값에 곱하는 보정(무늬 있는 옷 = print) */
};
(() => {
  const W = window, T = THREE, K = W.CHAR_LIGHT, U = { value: K.lamp }, CONV = new WeakMap(); let ver = 1;
  const lit = m => m && (m.isMeshPhongMaterial || m.isMeshLambertMaterial) && m.emissive;
  /* 무광(Lambert) 인물도 내 캐릭터와 같은 재질 종류로: 빛을 받는 방식이 달라지지 않게 */
  const phong = m => { if (m.isMeshPhongMaterial) return m; if (CONV.has(m)) return CONV.get(m); const p = new T.MeshPhongMaterial(); T.Material.prototype.copy.call(p, m); ['map', 'alphaMap', 'emissiveMap', 'lightMap', 'aoMap'].forEach(k => { p[k] = m[k]; }); p.color.copy(m.color); p.emissive.copy(m.emissive); p.skinning = m.skinning; p.morphTargets = m.morphTargets; p.shininess = K.shine; p.specular.setHex(0); CONV.set(m, p); return p; };
  const glowOf = (m, raw) => { const t = raw ? K.room.tint : K.glowTint, g = K.glow * (raw ? K.room.glow * (m.map ? K.room.print : 1) : 1); return [m.color.r * g * t[0], m.color.g * g * t[1], m.color.b * g * t[2]]; };
  /* 재질 하나: 원래 색(userData.cl)에서 다시 계산하므로 여러 번 불러도 값이 쌓이지 않음 */
  const paint = m => { const u = m.userData, raw = !!u.isRaw, c = u.cl; if (!c) return; if (raw) { m.color.setRGB(...c).convertLinearToSRGB().multiplyScalar(K.surface / 1.15 * K.room.surface); } else m.color.setRGB(...c).multiplyScalar(Math.min(K.surface, Math.max(1, .98 / Math.max(...c, .01))) /* 흰색에 가까운 색은 날아가지 않게 */);
    if (m.map && m.emissiveMap !== m.map) { m.emissiveMap = m.map; m.needsUpdate = true; } m.emissive.setRGB(...glowOf(m, raw)); m.emissiveIntensity = 1; if (m.shininess != null && !(m.shininess >= 20)) { m.shininess = K.shine; m.specular && m.specular.setHex(0); } if (!raw && m.toneMapped === K.nightKeep) { m.toneMapped = !K.nightKeep; m.needsUpdate = true; } u.clv = ver; };
  const each = (root, f) => root.traverse(o => { if (!o.isMesh || !o.material) return; [].concat(o.material).forEach(f); [].concat(o.userData.rawKeep || []).forEach(f); });
  /* 인물을 만들 때 한 번: 원래 색을 적어 두고, 창문 · 전등 빛을 받게 하고, 토큰을 입힘 */
  const add = root => { root.traverse(o => { if (!o.isMesh || !o.material) return; const f = m => { if (!lit(m) || m.userData.isRaw) return m; const p = phong(m); if (!p.userData.cl) { p.userData.cl = p.color.toArray(); delete p.userData.c325; W.boxCharReceive && boxCharReceive(p); paint(p); } return p; }; o.material = Array.isArray(o.material) ? o.material.map(f) : f(o.material); }); try { typeof cine325Half === 'function' && cine325Half(root); } catch (e) {} };
  /* 나중에 옷감 · 구두로 바뀐 재질이나 다른 코드가 건드린 발광도 토큰 값으로 되돌림 */
  const check = m => { const u = m.userData; if (!u.cl || !m.emissive) return; if (u.shoeE != null && !u.clShoe) { u.clShoe = 1; u.cl = [1 / 1.15, 1 / 1.15, 1 / 1.15]; u.clv = 0; } if (u.clv !== ver) return paint(m); const e = glowOf(m, !!u.isRaw); if (Math.abs(m.emissive.r - e[0]) + Math.abs(m.emissive.g - e[1]) + Math.abs(m.emissive.b - e[2]) > .004) paint(m); };
  const all = () => { const b = W.__box; return b ? [b.P, ...b.NPCS.map(n => n.obj)] : []; };
  setInterval(() => all().forEach(r => each(r, check)), 400);
  W.charLight = { add, paint, lamp: U, get: () => JSON.parse(JSON.stringify(K)), set(o) { Object.assign(K, o); U.value = K.lamp; ver++; all().forEach(r => each(r, check)); return this.get(); } };
})();
