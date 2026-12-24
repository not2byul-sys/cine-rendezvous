/* 12/24 04:22 서인님: ① 이름표를 게임처럼 늘 보이게(내 이름표 포함) ② 내 말풍선 높이 ③ 앉아 있던 인물은 말을 걸면 일어나 마주 보고, 대화가 끝나면 다시 앉음
   이름표 그리기 = 게임의 ui545/nameplate-dom.js 그대로. 그 코드가 읽는 이름표 표시('avatar-tag' 스프라이트, 화면에는 안 그림)를 회색 공간 인물에게 달아 준다. 말풍선 코드(domBub)도 같은 표시를 읽어 이름표 위에 뜬다. */
(() => {
  const W = window, K = .875, V = new THREE.Vector3(), B = () => W.boxB, HALL = /^hall/;
  const roomId = o => { const r = B().roomAt(o.position.x, o.position.y + .3, o.position.z); return r ? r.id : ''; }, zone = id => id === 'balcony' ? 'lobby' : id; /* 2층은 로비와 트여 있음 */
  /* 머리 · 모자 꼭대기(월드 높이). 이름표 · 숨긴 다리 · 손에 든 것은 빼고 잼 */
  const topY = o => { const b = new THREE.Box3(), t = new THREE.Box3(); o.updateWorldMatrix(true, true); (function go(m) { if (!m.visible) return; if (m.isMesh) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); b.union(t.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld)); } m.children.forEach(go); })(o); return b.max.y; };
  let plateH = 0; const plate = () => { if (plateH) return plateH; const m = typeof cineMaster === 'function' && cineMaster(); return plateH = (m ? m.np.h : 27) / 1.15; }; /* 게임 nameTag 의 화면 배율(1/1.15) */
  const mat = () => new THREE.SpriteMaterial({ transparent: true });
  const makeTag = (o, name, mine) => { const t = new THREE.Sprite(mat()); t.material.visible = false; t.raycast = () => {}; t.name = 'avatar-tag'; t.center.set(.5, 0); t.userData = { px: [80, plate()], pad: [0, 0], npText: name, npMe: !!mine }; o.add(t); return t; };

  /* 사진에는 이름표가 함께 찍힘(게임과 같음): 찍는 순간에만 화면 이름표와 같은 모양을 그림으로 만들어 스프라이트에 붙임. 그림이 없으면 하얀 네모로 찍혔음 */
  const paint = t => { const u = t.userData, el = [...document.querySelectorAll('#cine-nameplate-layer > *')].find(e => e.textContent.trim() === String(u.npText || '').trim() || e.textContent.includes(u.npText)), cs = el && getComputedStyle(el), k = 4, h = plate(), fs = cs ? parseFloat(cs.fontSize) : 13, c = document.createElement('canvas'), x = c.getContext('2d'), font = `${cs ? cs.fontWeight : 500} ${fs * k}px ${cs ? cs.fontFamily : '"Noto Sans KR",sans-serif'}`; x.font = font; const w = x.measureText(u.npText || '').width / k + h * .9; c.width = Math.ceil(w * k); c.height = Math.ceil(h * k);
    x.fillStyle = 'rgba(48,26,34,.86)'; const R0 = c.height / 2; x.beginPath(); x.arc(R0, R0, R0, Math.PI / 2, Math.PI * 1.5); x.arc(c.width - R0, R0, R0, -Math.PI / 2, Math.PI / 2); x.fill(); x.font = font; x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(u.npText || '', c.width / 2, c.height / 2 + k * .5);
    if (t.material.map) t.material.map.dispose(); t.material.map = new THREE.CanvasTexture(c); t.material.needsUpdate = true; const H = .15, ps = t.parent.getWorldScale(V).y || 1; t.scale.set(H * w / h / ps, H / ps, 1); };
  const shotHook = () => { const f = W.cineNameplateShot; if (!f || f.box) return; W.cineNameplateShot = on => { if (on) { try { B().NPCS.map(n => n.obj.userData.boxTag).concat(W.me && W.me.userData.boxTag).forEach(t => t && t.visible && t.parent && paint(t)); } catch (e) { console.error(e); } } f(on); }; W.cineNameplateShot.box = 1; };

  /* ── 이름표가 보이는 조건 = 게임 qa78Tick: 멀어지면 흐려짐(로비 14~18m, 박스 비율 .875), 상영관은 거리와 상관없이, 상영 중에는 내 것만. 벽으로 막힌 다른 방이면 숨김 */
  function plates() { const b = B(), me = W.me; if (!b || !me) return; const mine = zone(roomId(me)), inH = HALL.test(mine), play = document.body.classList.contains('qa135play') && !(typeof CINE_DONE !== 'undefined' && CINE_DONE);
    b.NPCS.forEach(n => { const o = n.obj, u = o.userData; if (!u.boxNpc) return; const t = u.boxTag || (u.boxTag = makeTag(o, n.name)); t.position.y = u.headTop;
      let a = 0; if (zone(roomId(o)) === mine) a = inH ? (play ? 0 : 1) : Math.max(0, Math.min(1, (18 * K - t.getWorldPosition(V).distanceTo(b.C.position)) / (4 * K))); t.material.opacity = a; t.visible = a > .01; });
    /* 내 캐릭터: 옷을 갈아입으면(몸이 바뀌면) 머리 높이를 다시 잼. 게임 말풍선이 읽는 headTop 이 없어 2.1m 로 떠 있었음 */
    const g = me.children[0], u = me.userData, ss = b.sitState && b.sitState(), key = g && g.uuid + g.scale.x.toFixed(2) + (ss ? (ss.k > .97 ? 's' : 'm' + Math.round(ss.k * 6)) : ''); /* 앉으면 몸이 낮아지므로 다시 잼(12/24 11:20 이름표가 떠 있던 것) */ if (g && g.isGroup && u.topOf !== key && g.children.length) { const y = topY(g); if (isFinite(y) && !(W.boxRig && W.boxRig.get(g))) { u.topOf = key; u.headTop = y - me.position.y + .005; } }
    if (u.headTop) { const t = u.boxTag && u.boxTag.parent === me ? u.boxTag : (u.boxTag = makeTag(me, u.displayName || '', true)); t.position.y = u.headTop; W.qa100Tag(); } }
  W.qa100Tag = () => { const t = W.me && W.me.userData.boxTag; if (!t) return; const nm = W.me.userData.displayName || ''; let em = ''; try { em = SNACKW.items.map(k => IT[k][0]).join('') || (EAT && !EAT.cancel ? IT[EAT.it.k][0] : ''); } catch (e) {} t.userData.npText = em ? nm + ' ' + em : nm; }; /* 게임과 같음: 먹는 동안 이름 옆에 간식 */

  /* ── 앉은 인물 일어나기 · 다시 앉기 (상영관 관객은 게임처럼 앉은 채로) */
  const UP = new Set(), ease = k => k * k * (3 - 2 * k);
  const pose = (n, up) => { const s = n.stand; s.body.children.forEach((c, i) => { if (c !== s.seated) c.position.y = s.ys[i] + (up ? s.dy : 0); }); s.legs.forEach(l => { l.visible = up; l.rotation.x = 0; }); s.seated.visible = !up; s.arms.forEach((a, i) => { if (s.free) a.rotation.x = up ? 0 : s.ax[i]; }); n.obj.userData.headTop = s.head + (up ? s.dy : 0); };
  function setup(n) { const o = n.obj, body = o.getObjectByName('body'), seated = o.getObjectByName('seated'), trunk = o.getObjectByName('qa18-body'), legs = [o.getObjectByName('leg0'), o.getObjectByName('leg1')]; if (!body || !seated || !trunk || !legs[0] || !legs[1]) return null;
    const arms = [o.getObjectByName('arm0'), o.getObjectByName('arm1')].filter(Boolean);
    return { body, seated, legs, arms, ax: arms.map(a => a.rotation.x), free: arms.every(a => a.rotation.x > -.7), ys: body.children.map(c => c.position.y), dy: -trunk.position.y, head: o.userData.headTop, seat: o.position.clone(), ry: o.rotation.y, was: o.userData.seat }; }
  /* 설 자리: 앉은 방향 앞 .6m 부터 좌우로 넓혀 가며, 가구에 안 걸리고 나와 .8m 넘게 떨어진 곳 */
  function spot(n) { const b = B(), s = n.stand, f = n.y; let near = null; for (const r of [.6, .75, .9]) for (const a of [0, .5, -.5, 1, -1, 1.5, -1.5]) { const x = s.seat.x + Math.sin(s.ry + a) * r, z = s.seat.z + Math.cos(s.ry + a) * r; if (!b.freeAt(x, f, z)) continue; const d = Math.hypot(x - b.pos.x, z - b.pos.z), q = new THREE.Vector3(x, f, z); if (d >= .8) return q; if (!near || d > near.d) near = { q, d }; } return near && near.d > .55 ? near.q : null; }
  const turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
  function rise(n) { const o = n.obj; if (n.stand && UP.has(n)) { n.dir = 1; return true; } if (!n.sit || HALL.test(roomId(o)) || !B().freeAt) return false; n.stand = setup(n); if (!n.stand) return false; const q = spot(n); if (!q) { n.stand = null; return false; } n.stand.to = q; n.k = 0; n.dir = 1; n.quiet = 0; o.userData.seat = null; UP.add(n); return true; }
  function standTick(dt) { const b = B(); UP.forEach(n => { const s = n.stand, o = n.obj, ses = typeof ACTOR_SESSION !== 'undefined' && ACTOR_SESSION, talking = ses && ses.target === o;
      if (n.dir > 0 && n.k >= 1) { if (talking || o.userData.b) n.quiet = 0; else if ((n.quiet += dt) > 1.2) { n.dir = -1; n.ry1 = o.rotation.y; } return; }
      if (talking && n.dir < 0) n.dir = 1;
      n.k = Math.max(0, Math.min(1, n.k + n.dir * dt / .5)); const e = ease(n.k), up = n.k > .3; if (up !== n.up) { n.up = up; pose(n, up); } if (W.boxSitPose) W.boxSitPose(s.seated, up ? 1 : 1 - n.k / .3 * .35);
      o.position.lerpVectors(s.seat, s.to, e); const me = Math.atan2(b.pos.x - s.to.x, b.pos.z - s.to.z); o.rotation.y = n.dir > 0 ? turn(s.ry, me, e) : turn(s.ry, n.ry1, e);
      n.top = o.position.y + o.userData.headTop * o.scale.y;
      if (n.dir < 0 && n.k <= 0) { pose(n, false); o.position.copy(s.seat); o.rotation.y = s.ry; o.userData.seat = s.was; n.up = false; n.stand = null; UP.delete(n); } }); }
  /* 게임 순서(다가가기 → 마주 보기 → 메뉴) 가운데, 다가간 뒤 메뉴가 뜨기 전에 일어난다. 내가 앉아 있을 때는 그대로 앉아서 대화 */
  const talk0 = W.boxTalk; W.boxTalk = (rec, seated) => { talk0(rec, seated); const ses = ACTOR_SESSION; if (!ses || ses.target !== rec.obj || !rec.sit || ses.boxRise) return; ses.boxRise = 1; const fin = ses.finish; let began = 0;
    ses.finish = () => { if (ACTOR_SESSION !== ses || B().sitState()) return fin(); if (!began) { began = 1; if (!rise(rec)) { began = 2; return fin(); } } if (began === 1 && rec.k >= 1) { began = 2; fin(); } }; };

  let last = performance.now(), n = 0; (function loop() { requestAnimationFrame(loop); const now = performance.now(), dt = Math.min(.25, (now - last) / 1000); last = now; if (!B()) return; try { shotHook(); standTick(dt); if (n++ % 6 === 0) plates(); } catch (e) { console.error(e); } })();
  W.boxStand = { UP, rise };
})();
