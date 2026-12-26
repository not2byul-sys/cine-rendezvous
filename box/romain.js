/* 로맹의 동전(12/26 13:43 · 13:48 서인님): 예전 「잃어버린 연락처 · 전화 토큰 · 비밀의 루프탑」을 대신함.
   여자친구가 오지 않음 → 전화할 동전이 없음 → 동전 찾기(초콜릿 자판기 밑 · 매표소 옆 화분 밑 · 공중전화 잔돈 통, 한 곳이면 됨) → 건네기
   → 다음에 말을 걸면 「씨네필 아지트에 갔대요」 → 아지트에 가 본 사람이 알려 주면 고맙다고 함 → 다음에 로비에 오면 없고, 아지트에서 마리와 함께 있음.
   기록 = aic.romain { p: new · coin · got · gave · seek · told · met } (계정에도 저장) */
(() => {
  const W = window, D = document, X = () => W.__box, KEY = 'aic.romain', NAME = '로맹';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }, st = () => read().p || 'new', set = (p, x) => { try { localStorage.setItem(KEY, JSON.stringify({ ...read(), ...x, p })); } catch (e) {} try { hudUpd(); } catch (e) {} };
  const rec = n => X().NPCS.find(r => r.name === n), who = () => (rec(NAME) || {}).obj, room = () => { const b = X(), r = b && b.roomAt(b.pos.x, b.pos.y + .1, b.pos.z); return r ? r.id : ''; }, been = () => !!read().club || !!localStorage.getItem('aic.clubDoor') || room() === 'club';
  const SAY = {
    why: '여자친구를 만나기로 했는데, 아직 안 오네요.', call: '전화를 해 보고 싶은데, 동전이 없어서 걸 수가 없어요.', hint: '초콜릿 자판기 밑이나 매표소 옆 화분 밑에 떨어져 있을지도 몰라요. 공중전화 잔돈 통에도 가끔 남아 있고요.',
    thanks: '정말 고마워요! 이제 전화를 걸 수 있겠어요.', lost: '여자친구 집에 전화했더니 씨네필 아지트에 갔대요. 그런데 거기가 어딘지 모르겠어요.', go: '오, 감사합니다! 바로 가 볼게요.', wait: '이제 가 보려고요. 알려 주셔서 정말 고마워요.', met: '덕분에 만났어요. 마리가 여기서 십자말을 풀고 있더라고요.' };

  /* ── 대화: 인물 메뉴 맨 위에 한 줄 ── */
  let talk = null, timer = 0; const on = () => typeof ACTOR_SESSION !== 'undefined' && ACTOR_SESSION && ACTOR_SESSION.target === who();
  const turn = (answer, next, after) => { if (!on() || timer) return; const ses = ACTOR_SESSION; talk = { ses, step: 'wait' }; menu(); timer = setTimeout(() => { timer = 0; if (ACTOR_SESSION !== ses) { talk = null; return; } talk = { ses, step: next }; sayB(who(), answer, Math.max(7, answer.length / 6)); after && after(); menu(); }, 700); };
  const choice = () => { const s = talk && talk.ses === ACTOR_SESSION ? talk.step : null, p = st(); if (s === 'wait' || s === 'end') return null;
    if (s === 'call') return ['연락은 해 보셨어요?', () => turn(SAY.call, 'accept')];
    if (s === 'accept') return ['동전을 찾아볼게요', () => { set('coin'); toast('새 미션 · 로맹의 동전 찾기', 3200); turn(SAY.hint, 'hint'); }];
    if (s === 'where') return been() ? ['책장 뒤로 내려가면 돼요', () => turn(SAY.go, 'end', () => set('told', { at: Date.now() }))] : ['제가 찾아볼게요', () => { set('seek'); toast('새 미션 · 씨네필 아지트 찾기', 3200); turn('고마워요. 찾으면 꼭 알려 주세요.', 'end'); }];
    if (p === 'new') return [s === 'job' ? '여자친구분은 아직 안 오셨어요?' : '극장엔 어떤 일로 오셨어요?', () => turn(SAY.why, 'call')];
    if (p === 'got' || p === 'coin' && W.boxCoin && boxCoin.num()) return ['동전 건네기', () => turn(SAY.thanks, 'end', () => { if (p === 'coin') boxCoin.add(-1); set('gave', { ses: Date.now() }); toast('로맹에게 동전을 건넸어요'); })];
    if (p === 'coin') return ['동전은 어디에 있을까요?', () => turn(SAY.hint, 'hint')];
    if (p === 'gave') return ['전화는 해 보셨어요?', () => turn(SAY.lost, 'where')];
    if (p === 'seek') return been() ? ['씨네필 아지트를 찾았어요', () => turn('정말요? 어디예요?', 'where')] : ['아지트가 어디라고 했죠?', () => turn('저도 몰라요. 극장 어딘가 숨어 있다고만 들었어요. 알프레도 할아버지가 잘 아신대요.', 'end')];
    if (p === 'told') return room() === 'club' ? null : ['아지트에는 안 가세요?', () => turn(SAY.wait, 'end')];
    return null; };
  function menu() { const m = D.getElementById('actorMenu'); if (!m || !on()) return; m.querySelectorAll('[data-romain]').forEach(x => x.remove()); const q = choice(), s_ = talk && talk.ses === ACTOR_SESSION ? talk.step : '';
    /* 12/26 14:42 서인님 「대답을 듣고 나서 뭘 눌러야 할지 모르겠어」: 이야기가 이어지는 동안에는 이어 갈 한 줄과 「다음에 봐요」만 보이고, 미션 줄에는 표시를 붙임 */ const only = !!q && /^(job|call|accept|where)$/.test(s_) || s_ === 'wait'; m.querySelectorAll('button').forEach(b => { if (!b.dataset.romain) b.style.display = only && !/다음에 봐요/.test(b.textContent) ? 'none' : ''; }); if (!q) return; const x = D.createElement('button'), l = D.createElement('span'), t = D.createElement('span'); x.className = 'cine-npc-choice'; l.className = 'cine-choice-label'; t.className = 'cine-choice-text'; t.textContent = q[0]; { const k = D.createElement('span'); k.textContent = '미션'; k.style.cssText = 'display:inline-block;margin-right:8px;padding:0 7px;border-radius:99px;background:#f0e3c8;color:#4a1f28;font-size:11px;line-height:18px;vertical-align:1px'; t.prepend(k); } x.type = 'button'; x.dataset.romain = '1'; x.dataset.role = 'standard'; x.setAttribute('role', 'menuitem'); l.append(t); x.append(l); x.addEventListener('click', e => { e.stopPropagation(); q[1](); }); m.prepend(x); }

  /* 하는 일을 물으면 「여자친구를 기다린다」고 하므로, 그 말에 이어 묻게 */
  addEventListener('load', () => { const job = A.dlgJob; A.dlgJob = function () { const mine = on() && st() === 'new'; if (mine) { talk = { ses: ACTOR_SESSION, step: 'job' }; setTimeout(menu, 50); } return job.apply(this, arguments); }; });

  /* ── 초콜릿 자판기: 1960년대 프랑스의 작은 금속 자판기. 상표는 매점에서 파는 가상의 「리볼리」 ── */
  const AT = { x: 9.86, z: 7.2 };
  const machine = () => { const T = THREE, g = new T.Group(), M = (c, sh = 40, sp = 0x333333) => new T.MeshPhongMaterial({ color: c, shininess: sh, specular: sp }), RED = M(0x8e1f2b, 80, 0x7a5a5a), CR = M(0xefe4cc, 50), BR = M(0xb98f4c, 90, 0xf0d9a0), DK = M(0x2a2320, 60), add = (geo, m, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; }, box = (w, h, d, m, x, y, z) => add(new T.BoxGeometry(w, h, d), m, x, y, z), cyl = (r, R, h, m, x, y, z) => add(new T.CylinderGeometry(r, R, h, 28), m, x, y, z);
    cyl(.15, .17, .03, DK, 0, .015, 0); cyl(.028, .034, .62, BR, 0, .34, 0); cyl(.07, .04, .04, BR, 0, .665, 0);
    const s = new T.Shape(), w = .2, h = .72, r = .07; s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, 0); const body = new T.ExtrudeGeometry(s, { depth: .17, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 3, curveSegments: 10 }); add(body, RED, 0, .69, -.085);
    const c = D.createElement('canvas'); c.width = 512; c.height = 800; const x = c.getContext('2d'); x.fillStyle = '#efe4cc'; x.fillRect(0, 0, 512, 800); x.strokeStyle = '#b98f4c'; x.lineWidth = 10; x.strokeRect(14, 14, 484, 772); x.fillStyle = '#8e1f2b'; x.fillRect(30, 34, 452, 170); x.fillStyle = '#f3e7cd'; x.textAlign = 'center'; x.font = 'italic 700 92px "Playfair Display",Georgia,serif'; x.fillText('Rivoli', 256, 128); x.font = '600 34px Georgia,serif'; x.fillText('CHOCOLAT AU LAIT', 256, 182);
    for (let i = 0; i < 3; i++) { const X0 = 50 + i * 142; x.fillStyle = '#2a1a16'; x.fillRect(X0, 240, 128, 330); for (let k = 0; k < 6; k++) { x.fillStyle = ['#c9a24a', '#8e1f2b', '#2f5a4a'][i]; x.fillRect(X0 + 10, 252 + k * 52, 108, 44); x.fillStyle = 'rgba(255,255,255,.28)'; x.fillRect(X0 + 10, 252 + k * 52, 108, 9); x.fillStyle = '#f7ecd2'; x.font = '600 20px Georgia,serif'; x.fillText('RIVOLI', X0 + 64, 282 + k * 52); } x.fillStyle = 'rgba(255,255,255,.1)'; x.beginPath(); x.moveTo(X0, 240); x.lineTo(X0 + 54, 240); x.lineTo(X0, 420); x.fill(); }
    x.fillStyle = '#5a2a22'; x.font = '600 30px Georgia,serif'; x.fillText('INTRODUIRE 0,20 F', 256, 632); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; const f = add(new T.PlaneGeometry(.35, .547), new T.MeshPhongMaterial({ map: t, shininess: 70, specular: 0x444444 }), 0, 1.07, .096);
    for (let i = -1; i <= 1; i++) { box(.075, .05, .02, BR, i * .097, .775, .1); box(.05, .008, .02, DK, i * .097, .768, .112); cyl(.012, .012, .03, BR, i * .097, .85, .105).rotation.x = Math.PI / 2; } box(.36, .03, .05, BR, 0, .715, .1);
    g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; o.userData.deco = true; }); return g; };

  /* ── 동전 ── */
  const SPOT = () => { const b = X(), pl = b.ITEMS.find(i => i.p.id === 'plant_small_003'), ph = b.ITEMS.find(i => i.p.kind === 'phone_booth'); return [{ id: 'vend', room: 'lobby', x: AT.x, z: AT.z, go: [AT.x - 1, AT.z], b: '자판기 밑 보기', y: .03 }, pl && { id: 'plant', room: 'lobby', x: pl.p.x, z: pl.p.z, go: [pl.p.x + .95, pl.p.z], b: '화분 밑 보기', y: .03 }, ph && { id: 'phone', room: 'salon', x: ph.p.x, z: ph.p.z, go: [ph.p.x + 1.35, ph.p.z], b: '잔돈 통 보기', y: 1 }].filter(Boolean); };
  const near = () => { if (!X() || !W.boxCoin || W.phoneBooth && phoneBooth.busy) return null; /* 동전 찾기는 미션과 상관없이 늘 가능(phone_play.js) */ const p = X().pos, r = room(); return SPOT().find(s => s.room === r && Math.hypot(p.x - s.x, p.z - s.z) < 2.1) || null; };
  let busy = false; const found = s => { if (busy) return; if (boxCoin.at(s.id) !== 'yes') { boxCoin.none(s.id); return; } busy = true; const b = X(), g = boxCoin.coin(.055, true), m = g.children[0]; const a = Math.atan2(b.pos.x - s.x, b.pos.z - s.z), x0 = s.x + Math.sin(a) * .35, z0 = s.z + Math.cos(a) * .35; g.position.set(x0, s.y, z0); g.traverse(o => { o.userData.deco = true; }); b.S.add(g); try { me.rotation.y = Math.atan2(s.x - b.pos.x, s.z - b.pos.z); } catch (e) {} try { CinemaAudio.effect('click'); } catch (e) {}
    const t0 = performance.now(), step = () => { const k = Math.min(1, (performance.now() - t0) / 1300), e = 1 - Math.pow(1 - k, 3); g.position.set(x0 + (b.pos.x - x0) * .35 * e, s.y + (b.pos.y + 1.05 - s.y) * e, z0 + (b.pos.z - z0) * .35 * e); g.rotation.y = e * 9; if (k < 1) return requestAnimationFrame(step); setTimeout(() => { b.S.remove(g); m.geometry.dispose(); busy = false; boxCoin.got(); }, 350); }; requestAnimationFrame(step); };
  const look = s => { const b = X(); Math.hypot(b.pos.x - s.x, b.pos.z - s.z) < 1.7 ? found(s) : W.boxGo(s.go[0], s.go[1], () => found(s)); };

  /* ── 자리 옮기기: 알려 준 뒤 로비를 떠나면(또는 다시 접속하면) 아지트의 마리 옆으로 ── */
  const ring = r => r.col || (r.col = X().cast.COL.find(c => c.npc && Math.hypot(c.x - r.obj.position.x, c.z - r.obj.position.z) < .05 && Math.abs((c.y0 || 0) - r.y) < 1));
  const move = () => { const r = rec(NAME), m = rec('마리'); if (!r || !m || r.club) return; const a = m.obj.rotation.y, p = m.obj.position, c = ring(r); let s = null; if (c) c.x += 9999;
    for (const d of [.72, .85, 1]) for (const q of [Math.PI / 2, -Math.PI / 2, 2.2, -2.2]) { if (s) break; const x = p.x + Math.sin(a + q) * d, z = p.z + Math.cos(a + q) * d; if (!boxCast.why(x, m.y, z, r)) s = [x, z]; } if (!s) s = boxCast.near(p.x, m.y, p.z, r) || [p.x + .8, p.z]; const o = r.obj, dy = o.position.y - r.y; r.y = m.y; o.position.set(s[0], m.y + dy, s[1]); const face = Math.atan2(p.x - s[0], p.z - s[1]), t = Math.atan2(Math.sin(face - a), Math.cos(face - a)); o.rotation.y = a + t * .45; if (r.pos) r.pos.copy(o.position); if (c) { c.x = s[0]; c.z = s[1]; if (c.y0 != null) { const h = (c.y1 || 1.4) - c.y0; c.y0 = m.y; c.y1 = m.y + h; } } r.home = o.rotation.y; r.keep = 1; r.club = 1; if (boxCast.SPOT[NAME]) boxCast.SPOT[NAME] = s; };

  const wait = setInterval(() => { const b = X(); if (!b || !W.me || !W.boxCast || !W.boxCtx || !W.boxAct || !W.boxGo || !W.boxNpcReady || !rec(NAME) || !rec('마리') || typeof showActorMenu !== 'function') return; clearInterval(wait);
    const g = machine(); g.position.set(AT.x, 0, AT.z); g.rotation.y = -Math.PI / 2; W.boxBright && boxBright(g); b.S.add(g); b.cast.COL.push({ kind: 'box', x: AT.x, z: AT.z, w: .34, d: .42, y0: 0, y1: 1.45 }); try { hitbox(AT.x, .72, AT.z, .36, 1.44, .46, { info: '초콜릿 자판기예요.', fn: () => look(SPOT()[0]), pt: { x: AT.x - 1, z: AT.z, zone: 'L0' } }); } catch (e) { console.error('romain', e); }
    const sm = showActorMenu; showActorMenu = function (t) { const r = sm.apply(this, arguments); try { if (t === who() && !t.userData.qaMorePending) menu(); } catch (e) { console.error('romain', e); } return r; };
    A.romainCoin = () => { const s = near(); if (s) look(s); }; const ctx = W.boxCtx; W.boxCtx = add => { if (ctx(add)) return true; const s = near(); if (s && !busy) add('romainCoin', s.b); return false; };
    /* 화분은 누르면 원래 물 주기가 열리므로, 동전을 찾는 동안에는 밑부터 봄 */ const act = W.boxAct; W.boxAct = (o, i, pt) => { if (st() === 'coin' && i && i.p.id === 'plant_small_003') { look(SPOT().find(s => s.id === 'plant')); return true; } return act(o, i, pt); };
    let was = '', first = 1; setInterval(() => { const r = room(), n = near(); if (r === 'club' && !read().club) set(st(), { club: 1 }); const k = n ? n.id : ''; if (k !== was) { was = k; try { hudUpd(); } catch (e) {} } const p = st(); if ((p === 'told' || p === 'met') && !rec(NAME).club && (first || r && r !== 'lobby' && r !== 'balcony') && !on()) move(); first = 0;
      if (p === 'told' && r === 'club' && rec(NAME).club && !on() && Math.hypot(b.pos.x - who().position.x, b.pos.z - who().position.z) < 4 && !D.querySelector('dialog[open]')) { set('met'); sayB(who(), SAY.met, 7); } }, 500); }, 600);
  W.boxRomain = { st, set, found, move, SPOT };
})();
