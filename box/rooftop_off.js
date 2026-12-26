/* 12/27 06:22 서인님 「루프탑은 아예 다 꺼놔. 전혀 그리지마」: 3층(라운지 · 루프탑, 바닥 높이 9m) 물건 · 벽 · 인물 · 조명을 모두 안 보이게. 2층 천장(3층 바닥판)은 남김. 3층 문은 그대로 잠김 */
(() => {
  const W = window, B = new THREE.Box3(); let n = 0;
  const off = () => { const b = W.__box; if (!b || !b.S || !b.ITEMS || !b.ITEMS.length) return;
    b.ITEMS.forEach(i => { if ((i.p.room === 'lounge' || i.p.room === 'rooftop') && i.m.visible) { i.m.visible = false; i.m.userData.deco = true; } });
    (b.NPCS || []).forEach(r => { if (r.obj && r.obj.position.y > 8.5 && r.obj.visible) r.obj.visible = false; });
    b.S.children.forEach(c => { if (!c.visible) return; if (c.isLight) { if (c.position.y > 8.9 && Math.abs(c.position.x) < 10.4 && c.position.z > -3.6 && c.position.z < 18.3) c.visible = false; return; } B.setFromObject(c); if (B.isEmpty()) return; if (B.min.y >= 8.95 && B.min.x > -10.5 && B.max.x < 10.5 && B.min.z > -3.8 && B.max.z < 18.5) c.visible = false; }); };
  const t = setInterval(() => { off(); if (++n > 40) clearInterval(t); }, 2000); /* 늦게 받아지는 3D 까지 80초 동안 */
})();
/* 12/27 06:35 서인님 「상영관도 다 그리지마 · 입장할 때 그려도 되는 거지」: 상영관 1~6관은 그 관에 들어가 있을 때만 그림 */
(() => {
  const W = window, C = { hall1: 200, hall2: 300, hall3: 400, hall4: 900, hall5: 1000, hall6: 1100 }, OWN = new Map(), B = new THREE.Box3(); let cur = null, n = 0;
  const hallOf = (x0, x1) => { for (const k in C) if (x0 > C[k] - 8.5 && x1 < C[k] + 8.5) return k; return null; };
  const scan = () => { const b = W.__box; if (!b || !b.S || !b.ITEMS || !b.ITEMS.length) return false;
    b.ITEMS.forEach(i => { if (C[i.p.room] && !OWN.has(i.m) && i.m.visible) OWN.set(i.m, i.p.room); });
    b.S.children.forEach(c => { if (OWN.has(c) || c.isLight || !c.visible) return; B.setFromObject(c); if (B.isEmpty()) return; const h = hallOf(B.min.x, B.max.x); if (h) OWN.set(c, h); });
    (b.NPCS || []).forEach(r => { if (r.obj && !OWN.has(r.obj) && r.obj.visible) { const h = hallOf(r.obj.position.x - .5, r.obj.position.x + .5); if (h) OWN.set(r.obj, h); } }); return true; };
  const apply = () => OWN.forEach((h, o) => { if (h === cur) { if (o.userData.hallOff) { o.userData.hallOff = 0; o.visible = true; } } else if (o.visible) { o.visible = false; o.userData.hallOff = 1; } }); /* 내가 끈 것만 다시 켬(게임이 숨긴 인물 · 물건은 그대로) */
  const t = setInterval(() => { if (scan()) apply(); if (++n > 40) clearInterval(t); }, 2000);
  const hook = setInterval(() => { const b = W.__box; if (!b || !W.boxTable || !b.roomAt) return; clearInterval(hook); const f0 = W.boxTable.frame;
    W.boxTable.frame = () => { f0(); const r = b.roomAt(b.pos.x, b.pos.y + .1, b.pos.z), id = r && C[r.id] ? r.id : null; if (id !== cur) { cur = id; scan(); apply(); } }; }, 500);
})();
