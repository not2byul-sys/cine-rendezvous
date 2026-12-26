/* 소리 · 벽 그림 바꿔 끼우기(12/26 07:33 · 07:37 서인님 「미니게임 사운드를 관리자에서 업로드하면 적용」 「모든 공간의 포스터와 벽 이미지도」)
   media_slots.json = 바꿀 수 있는 자리 목록(관리자 페이지가 그대로 읽음), media_map.json = 실제로 끼운 파일(자리 id → media_custom/ 파일).
   파일이 없는 자리는 원래 소리(합성음) · 원래 그림 그대로. 관리자 페이지에서는 고른 파일을 저장하지 않고 이 화면에서만 바꿔 봄(pov_check.js) */
window.boxMedia = (() => {
  const W = window, MAP = { images: {}, sounds: {} }, BUF = {}, RUN = {}, PIC = new Map(), quiet = () => typeof CinemaAudio !== 'undefined' && CinemaAudio.muted; let AC = null;
  const ctx = () => { if (!AC) { const C = W.AudioContext || W.webkitAudioContext; if (!C) return null; AC = new C(); } if (AC.state === 'suspended') AC.resume().catch(() => {}); return AC; };
  const decode = (id, data) => { const c = ctx(); return c ? (BUF[id] = new Promise((ok, no) => { const p = c.decodeAudioData(data, ok, no); p && p.catch && p.catch(no); }).then(b => (BUF[id] = b)).catch(e => { delete BUF[id]; delete MAP.sounds[id]; throw e; })) : Promise.reject(Error('소리를 낼 수 없는 브라우저예요')); };
  const fetchSnd = id => { if (BUF[id] || typeof MAP.sounds[id] !== 'string') return; BUF[id] = fetch(MAP.sounds[id]).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(d => decode(id, d)).catch(e => { delete BUF[id]; delete MAP.sounds[id]; console.warn('media', id, e); }); };
  const node = (id, v, loop, out) => { const c = AC, s = c.createBufferSource(), g = c.createGain(); s.buffer = BUF[id]; s.loop = !!loop; g.gain.value = v; s.connect(g); g.connect(out || c.destination); s.start(); return { s, g, end(t = .12) { try { g.gain.setTargetAtTime(0, c.currentTime, t / 3); s.stop(c.currentTime + t); } catch (e) {} } }; };
  /* 돌려주는 값 = 끼운 파일이 있는지(있으면 부른 쪽은 합성음을 내지 않음). hold = 붓기 · 뜯기처럼 동작하는 동안 이어지는 소리: 계속 부르는 동안만 나고 멈추면 잦아듦 */
  const sfx = (id, v = 1, hold = 0) => { if (!MAP.sounds[id]) return false; if (quiet()) return true; fetchSnd(id); const b = BUF[id]; if (!b || b.then) return true; ctx(); v = Math.max(.1, Math.min(1, v)); if (!hold) { node(id, v); return true; }
    const r = RUN[id]; if (r) { r.till = performance.now() + hold; return true; } const q = RUN[id] = node(id, v, 1); q.till = performance.now() + hold; const t = setInterval(() => { if (performance.now() < q.till && !quiet()) return; clearInterval(t); delete RUN[id]; q.end(.18); }, 50); return true; };
  /* 음악: 소리 상자(gain)에 이어 붙여 되풀이 */
  const track = (id, c, out) => { if (!MAP.sounds[id]) return null; fetchSnd(id); let s = null, off = false; Promise.resolve(BUF[id]).then(() => { if (off || !BUF[id] || BUF[id].then) return; s = c.createBufferSource(); s.buffer = BUF[id]; s.loop = true; s.connect(out); s.start(); }).catch(() => {}); return { end() { off = true; if (s) try { s.stop(c.currentTime + .5); } catch (e) {} } }; };

  /* ── 벽 그림: 자리마다 그림 판(mesh)을 적어 두고, 끼운 파일이 있으면 판 비율에 맞춰 가운데를 잘라 넣음 ── */
  const size = m => { m.updateWorldMatrix(true, false); const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox, s = m.getWorldScale(new THREE.Vector3()), d = [(b.max.x - b.min.x) * s.x, (b.max.y - b.min.y) * s.y, (b.max.z - b.min.z) * s.z], thin = d.indexOf(Math.min(...d)); return thin === 1 ? [d[0], d[2]] : [thin === 0 ? d[2] : d[0], d[1]]; };
  const put = (id, src) => { const q = PIC.get(id); if (!q) return Promise.resolve(false); return new Promise((ok, no) => { const im = new Image(); im.onload = () => { const m = q.mesh, a = m.material.map, t = new THREE.Texture(im), [w, h] = size(m), r = im.naturalWidth / im.naturalHeight, k = w / h; if (!q.old) q.old = { map: a, em: m.material.emissiveMap, vis: m.visible };
        t.encoding = a ? a.encoding : THREE.sRGBEncoding; t.anisotropy = a ? a.anisotropy : 4; t.flipY = a ? a.flipY : true; t.repeat.set(Math.min(1, k / r), Math.min(1, r / k)); t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2); t.needsUpdate = true; m.material.map = t; if ('emissiveMap' in m.material && (q.old.em || !a)) m.material.emissiveMap = t; m.material.needsUpdate = true; m.visible = true; ok(true); }; im.onerror = () => no(Error('그림을 읽지 못했어요')); im.src = src; }); };
  const back = id => { const q = PIC.get(id); if (q && q.old) { q.mesh.material.map = q.old.map; if ('emissiveMap' in q.mesh.material) q.mesh.material.emissiveMap = q.old.em; q.mesh.material.needsUpdate = true; q.mesh.visible = q.old.vis; } };
  const pic = (id, mesh, src) => { PIC.set(id, { mesh, src }); if (MAP.images[id]) put(id, MAP.images[id]).catch(e => console.warn('media', id, e)); };
  /* 관리자에서 비밀번호로 바로 적용한 파일(functions/api/media.js)이 있으면 그것을 먼저 씀 */
  const read = (u, o) => fetch(u, o).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  const ready = Promise.all([read('media_map.json', { cache: 'no-cache' }), read('/api/media', { cache: 'no-store' })]).then(L => { W.boxMedia.npc = L[1] && L[1].npc || {}; W.boxMedia.char = L[1] && L[1].char || null; W.boxMedia.cont = L[1] && L[1].cont || null; L.forEach(j => { Object.assign(MAP.images, j.images); Object.assign(MAP.sounds, j.sounds); }); PIC.forEach((q, id) => { if (MAP.images[id]) put(id, MAP.images[id]).catch(() => {}); }); }).catch(() => {});
  /* 첫 누르기 뒤에 소리 파일을 미리 받아 둠(처음 낼 때 늦지 않게). 음반은 틀 때 받음 */
  addEventListener('pointerdown', () => ready.then(() => Object.keys(MAP.sounds).forEach(id => { if (!/^lp_/.test(id)) fetchSnd(id); })), { once: true, passive: true });
  /* 공중전화는 전화기 코드가 알리는 때에 맞춤(phone_booth.js) */
  let tone = null; const dial = on => { if (on && !tone && MAP.sounds.phone_tone && !quiet()) { ctx(); tone = track('phone_tone', AC, AC.destination); } else if (!on && tone) { tone.end(); tone = null; } };
  addEventListener('phonebooth', e => { const t = e.detail.type; if (t === 'lift') { sfx('phone_lift'); dial(true); } else if (t === 'hang') { sfx('phone_hang'); dial(false); } else if (t === 'spin') { dial(false); sfx('phone_dial'); } else if (t === 'close') dial(false); });
  return { syn: {}, MAP, PIC, pic, put, back, sfx, track, size, ready, has: id => !!MAP.sounds[id], async sound(id, data) { delete BUF[id]; if (!data) { delete MAP.sounds[id]; return; } MAP.sounds[id] = 1; await decode(id, data); } };
})();
window.boxSfx = boxMedia.sfx;
