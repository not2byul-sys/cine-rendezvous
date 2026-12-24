/* 4단계 상영관(12/24): 펀칭한 티켓으로 입장 → 좌석에 앉기 → 관람 안내 → 소등 · 커튼 → 뉴스 → 영화 → 멈춤/이어보기 · 나가기.
   화면과 순서는 전부 게임 코드(game_parts · build_game_parts.cjs 로 그대로 뽑음)가 정하고, 여기서는 게임이 3D 쪽에서 받던 값(구역 · 좌석 · 스크린 자리 · 불 · 커튼)만 회색 공간 것으로 이어 준다.
   불러오는 순서: game_bridge.js → 이 파일 → game_parts_1~4.js */
(() => {
  const SOON2 = '2관은 12월 31일에 「아침식사」로 문을 열어요'; /* 12/24 02:14 서인님 */
  const soonMsg = h => h === 2 ? SOON2 : h + '관은 상영작을 모집하고 있어요'; /* 12/24 12:18 서인님 「2층에 관을 3개」: 3 · 4관은 문과 간판만, 상영작이 정해지면 엶 */
  window.soonT = h => h.id === 2 ? '아침식사' : '준비 중입니다'; window.soonD = h => h.id === 2 ? '12월 31일 개봉예정작' : '상영작을 모집하고 있어요'; window.soonI = h => h.id === 2 ? '../media/breakfast-thumb-20261224.jpg' : ''; /* ui545 상영작 정보 창이 읽음 */
  const W = window, D = document, none = () => {}, B = () => W.boxB, hallNo = () => { const b = B(); if (!b) return 0; const r = b.roomAt(b.pos.x, b.pos.y + .1, b.pos.z), m = r && /^hall(\d)/.exec(r.id); return m ? +m[1] : 0; };
  /* 게임 화면에 있던 상영 요소(index.html 13 · 16 · 18줄과 같은 이름) */
  const X = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  D.body.insertAdjacentHTML('beforeend', `<div id="hb"><span id="qa157vol" title="영화 소리 크기"><input type="range" min="0" max="100" step="1" aria-label="영화 소리 크기"></span><button data-a="csnd" id="qa133snd" title="소리" aria-label="소리"></button><button data-a="cfull" id="qa133full" title="크게 보기" aria-label="크게 보기"></button><button data-a="cstop" id="cx" title="그만보기" aria-label="그만보기"></button></div><div class="chip" id="ctitle"><b id="ctt" hidden></b><button id="cyt" type="button" title="유튜브에서 보기" aria-label="유튜브에서 보기"><span id="qa-yt-label"></span>${X}<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg></button></div><div id="cine" hidden><div id="yt"></div><video id="vf" hidden playsinline muted></video><div id="cmsg" hidden></div><div id="shield"></div><button class="p" id="watch" hidden>영화 보기</button></div><div id="sitbox" hidden></div><div id="hint" hidden></div><div id="punch" hidden></div><div id="ctl" hidden style="display:none!important"><span class="cr" id="cr"></span><button id="snd">🔇 소리</button><button id="full">⛶ 크게 보기</button><button id="ext">↗</button><button id="stand">일어나기</button></div>`);
  /* 상영작 불러오기 표시(#qa340cine) 모양 = 게임 첫 로딩의 영사기 그림 · 진행률 */
  W.QA340HTML = '<div class="qa340ld"><svg viewBox="0 0 48 44" aria-hidden="true"><circle cx="13" cy="10" r="8"/><circle cx="31" cy="10" r="8"/><g class="h"><circle cx="13" cy="10" r="2"/><circle cx="31" cy="10" r="2"/><circle cx="13" cy="5.6" r="1.3"/><circle cx="13" cy="14.4" r="1.3"/><circle cx="8.6" cy="10" r="1.3"/><circle cx="17.4" cy="10" r="1.3"/><circle cx="31" cy="5.6" r="1.3"/><circle cx="31" cy="14.4" r="1.3"/><circle cx="26.6" cy="10" r="1.3"/><circle cx="35.4" cy="10" r="1.3"/></g><rect x="7" y="18" width="28" height="15" rx="2"/><path d="M35 22l9-4v15l-9-4zM20 33l-6 10h3l4-7 4 7h3l-6-10z"/></svg><div class="b"><i></i></div><span class="n">0%</span></div>';
  W.qa340Run = (box, done) => { const bar = box.querySelector('.b i'), n = box.querySelector('.n'); let p = 0; const set = v => { p = v; bar.style.width = p + '%'; n.textContent = Math.round(p) + '%'; }; const t = setInterval(() => { if (!box.isConnected) { clearInterval(t); return; } if (done()) { set(100); clearInterval(t); return; } set(p + (92 - p) * .06); }, 120); };

  /* 게임이 쓰던 카메라 · 창 크기 값은 회색 공간 카메라가 대신함 */
  Object.assign(W, { seatedHall: 0, QA85_CINE: false, CUSE: false, FOVT: 0, camYaw: 0, camYawS: 0, yawV: 0, snapCam: false, EXIT: {}, SCW: 13, SCH: 7.3, rs: none, releaseSeatCamera: none, drawScreens: none, targetY: () => 0 });
  W.curZone = () => { const h = hallNo(); return h ? 'H' + h : 'L0'; };

  /* 좌석 · 스크린: 회색 공간 배치 목록에서. 좌석 번호 = 앞줄부터, 줄마다 왼쪽부터(게임과 같음) */
  const HALL = {};
  const build = () => { const b = B(); if (!b || !b.ITEMS || HALL.ok) return; for (const h of [1, 2, 3, 4]) { const it = b.ITEMS.filter(i => i.p.kind === 'seat_cinema' && i.p.room === 'hall' + h).sort((p, q) => p.p.z - q.p.z || p.p.x - q.p.x), sc = b.ITEMS.find(i => i.p.kind === 'screen' && i.p.room === 'hall' + h); if (!it.length || !sc) return;
      HALLN[h] = { seats: it.map((i, k) => { const a = b.seatsOf(i)[0]; return { kind: 'cine', hall: h, idx: k, x: a.x, y: a.y, z: a.z, rot: Math.PI, name: a.name, get taken() { return mine() === this ? W.me : b.TAKEN.has(a.name) ? true : null; }, set taken(v) {} }; }), scr: { position: new THREE.Vector3(sc.m.position.x, 5.25, -15.36) }, w: 14, h: 7.875 /* 12/24 13:26 서인님 「스크린 크기가 안맞아」: 충돌용 상자(13 × 7.3)가 아니라 눈에 보이는 스크린 틀(커튼 사이)에 꽉 맞춤 */ }; } HALL.ok = true; EXIT[1] = EXIT[2] = EXIT[3] = EXIT[4] = null; /* 게임 로비 좌표 대신 상영관 나가기 포털(W.exitHall)로 */ };
  let moving = null; const mine = () => { const b = B(), s = b && b.sitState(); if (!s || s.dir < 0) return null; const h = hallNo(); return h && HALLN[h] ? HALLN[h].seats.find(q => q.name === s.seat) || null : null; };
  const bySeat = sp => B().seatsOf(B().ITEMS.find(i => B().seatsOf(i).some(a => a.name === sp.name))).find(a => a.name === sp.name);
  W.pickSeat = (hid, sp) => { if (sp.taken && sp.taken !== W.me) { toast('이미 누가 앉아 있어요'); return; } if (mine() === sp) return; moving = sp; B().goSit(bySeat(sp)); };
  W.sit = none; /* cine183-snack 이 감싼다: 앉은 뒤 관람 안내창 */
  W.standUp = () => { if (curSp) closeCine(); W.QA421P = null; B().standUp(); };
  W.exitHall = k => { if (curSp) closeCine(); W.closePanel(); B().portalGo(k === 1 ? 'portal_lobby_from_hall1' : 'portal_balcony_from_hall' + k); };

  /* 입장: 펀칭한 티켓이 있으면 상영관 문까지 걸어가 들어감. 티켓 없이 문에 닿으면 게임과 같은 안내 + 「매표소 가기」 */
  const pass = h => { W.refTK(); const t = nowS(); return W.TK.find(k => k.hall === h && k.end > t && k.punched); };
  W.boxHallPass = h => !CLOSEDH.has(h) && !!pass(h);
  W.enterHall = id => { W.refTK(); const tk = W.TK.find(k => k.id === id); if (!tk) { toast('티켓을 찾을 수 없어요'); return; } if (CLOSEDH.has(tk.hall)) { toast(soonMsg(tk.hall)); return; } const d = B().DOORS.find(d => d.d.portal === 'portal_hall' + tk.hall + '_in'); if (d) d.want = 1, B().setGoal(new THREE.Vector3(d.g.position.x, d.y0, d.g.position.z), true); };
  W.boxGate = name => { const m = /^portal_hall(\d)_in$/.exec(name); if (!m || W.boxFree) return true; const h = +m[1]; if (CLOSEDH.has(h)) { toast(soonMsg(h)); return false; } if (pass(h)) return true; const own = W.TK.find(k => k.hall === h && k.end > nowS()); if (own) { qa24Enter(own); return false; } toast('티켓이 없네요. 매표소에서 티켓을 구입해 주세요.'); qa17NoTicket(null); return false; };
  Object.defineProperty(W, 'QA17_BOOTH', { configurable: true, get: () => { const b = B(), a = b && b.anchorByName('counter_ticket'); return a && { x: a.x, z: a.z, zone: 'L0' }; } });
  /* 상영 중에 다른 곳을 누르면 먼저 멈추고 물어봄(게임 cine195Ask) */
  W.boxCineTap = () => { if (!hallNo() || !curSp || CINE_DONE) return !!W.QA234SEQ; if (!W.QA421P) cine195Ask(); return true; };

  /* 하단 버튼 줄: 게임 hudUpd 의 상영관 부분과 같은 구성. 안내원 · 리액션은 6단계 */
  const lobby = D.getElementById('act').innerHTML, btn = (a, t, x = '') => `<button class="fx" type="button" data-a="${a}"${x}><span>${t}</span></button>`; let last = '';
  const later = t => () => toast(t + ' 회색 공간에 아직 연결되지 않았어요');
  Object.assign(W.A, { cstop: none });
  const base = W.hudUpd; W.hudUpd = () => { base(); const h = hallNo(), act = D.getElementById('act'); let s = lobby;
    if (h) { const on = !!curSp || !!W.QA234SEQ, st = !!mine(); s = btn('bag', '가방') + (st ? (W.QA421P && curSp ? btn('qa219play', '이어보기') : btn(on ? 'qa219stop' : 'qa219play', on ? '잠시멈춤' : '영화 보기')) : btn('qa371map', '좌석표')) + btn('qa219eat', '간식') + (st ? btn('usherCall', '안내원') + btn('qa194react', '리액션') : '') + btn('exithall', '나가기', ` data-k="${h}" aria-label="나가기"`); }
    if (s !== last) { last = s; act.innerHTML = s; } };

  /* 커튼: 게임의 벨벳 커튼(80 × 34칸 천)을 같은 식으로 접음. 0 = 닫힘 · 1 = 벽 쪽으로 걷힘, 3초 */
  const CUR = {}; W.QA230CUR = {}; [1, 2, 3, 4].forEach(h => { W.QA230CUR[h] = () => (CUR[h] ? CUR[h].k : 1); });
  const NU = 80, NV = 34, findCurtain = h => { const b = B(), room = W.HALLMESH && HALLMESH['hall' + h]; /* 이름으로 찾으면 검표원 모형(같은 이름)이 먼저 잡혀 커튼 · 소등이 안 먹던 것(12/24 13:20) */ if (!room) return; const L = []; room.traverse(m => { if (m.isMesh && m.geometry.attributes.position.count === (NU + 1) * (NV + 1)) L.push(m); }); if (L.length < 2) return;
    const parts = L.map(m => { m.geometry = m.geometry.clone(); const p = m.geometry.attributes.position, x0 = p.getX(0), x1 = p.getX(NU); /* 바깥 끝 → 가운데 끝 */ return { m, p, o: Float32Array.from(p.array), x0, sd: Math.sign(x0 - x1) }; }); const cx = (parts[0].x0 + parts[1].x0) / 2;
    parts.forEach(q => { q.xw = Math.abs(q.x0 - cx); q.cx = cx; }); const wl = m => { for (; m && m !== room; m = m.parent) if (m.userData.wallLamp) return 1; return 0; }; /* 벽등은 상영이 시작되면 완전히 끔(12/24 12:55) */
    const scr = []; room.traverse(m => { if (m.isMesh && Math.abs(m.position.z + 17.55) < .02 && Math.abs(m.position.x) < .1) scr.push(m); }); const glow = []; room.traverse(m => { if (scr.includes(m) || !m.material || Array.isArray(m.material)) return; if (m.isSprite || m.material.isMeshBasicMaterial) { m.material = m.material.clone(); glow.push([m.material, m.material.color.clone(), m.material.opacity, m.isSprite || m.material.blending === THREE.AdditiveBlending, wl(m)]); } else if (wl(m) && m.material.emissive) { m.material = m.material.clone(); glow.push([m.material, m.material.emissive.clone(), 1, false, 2]); } });
    scr.forEach(m => { m.userData.lit = m.material; m.userData.dark = new THREE.MeshBasicMaterial({ color: 0 }); }); const ceil = []; room.traverse(m => { const x = m.isMesh && m.material; if (x && x.emissive && x.emissive.getHex() === 0x4a3c2c) { m.material = x.clone(); ceil.push([m.material, x.color.clone(), x.emissive.clone()]); } }); /* 천장: 상영 중 어둡게(운영 버전 QA157) */ CUR[h] = { k: 0, parts, scr, glow, ceil, lf: -1 }; };
  const fold = (c, e) => c.parts.forEach(({ m, p, o, sd, xw, cx }) => { const xi = -.06 + (xw - .35 + .06) * e, w = xw - xi, amp = .04 + .12 * (1 - Math.min(1, w / xw)); for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const k = (j * (NU + 1) + i) * 3, u = i / NU; p.array[k] = cx + sd * (xw - w * u); p.array[k + 2] = o[k + 2] + (.04 - amp) * Math.cos(u * Math.PI * 20); } p.needsUpdate = true; m.geometry.computeVertexNormals(); });

  /* 한글 자막(12/24 12:55 서인님): 영상에 한국어 자막이 있으면 그것을, 없으면 유튜브 자동 자막을 한국어로 자동 번역해 띄움 */
  let capYT = null, capAt = 0; const capKo = () => { try { const p = yt, cur = p.getOption('captions', 'track'); if (!cur || !cur.languageCode || cur.languageCode === 'ko' || performance.now() - capAt < 2500) return; const ko = (p.getOption('captions', 'tracklist') || []).find(t => t.languageCode === 'ko' && t.kind !== 'asr'); capAt = performance.now(); p.setOption('captions', 'track', ko || { languageCode: cur.languageCode, kind: cur.kind, vss_id: cur.vss_id, translationLanguage: { languageCode: 'ko', languageName: '한국어' } }); } catch (e) {} };
  setInterval(() => { try { if (typeof yt === 'undefined' || !yt || yt === capYT || !yt.addEventListener || !yt.getOption) return; capYT = yt; yt.addEventListener('onApiChange', capKo); capKo(); } catch (e) {} }, 500);
  /* 유튜브 화면은 위아래 60px 를 잘라 제목 · 로고를 숨기는데, 자막도 거기 있어 가려졌음 → 재생이 4.5초 이상 이어지는 동안만 꽉 맞춰 자막이 보이게, 멈추면 곧바로 다시 자름 */
  D.head.insertAdjacentHTML('beforeend', '<style>html body.boxcap #cine#cine#cine iframe#yt{top:0!important;height:100%!important}</style>'); let playAt = 0;
  const capFit = now => { let on = false; try { on = !!curSp && typeof yt !== 'undefined' && yt && yt.getPlayerState && yt.getPlayerState() === 1; } catch (e) {} if (!on) playAt = 0; else if (!playAt) playAt = now; D.body.classList.toggle('boxcap', !!playAt && now - playAt > 4500); };
  let HL = 1, seated = null, t0 = performance.now(), inside = 0;
  /* 스크린 위에 영상을 맞춤(게임 place 와 같은 계산, 스크린 자리만 회색 공간 것) */
  const v = new THREE.Vector3(); W.place = () => { const s = D.getElementById('cine').style; if (FULL) { s.left = s.top = '0px'; s.width = '100vw'; s.height = '100vh'; return; } const H = HALLN[curSp.hall], q = [[-1, 1], [1, -1]].map(([a, c]) => { v.set(a * H.w / 2, c * H.h / 2, .03).add(H.scr.position).project(B().C); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }); s.left = q[0][0] + 'px'; s.top = q[0][1] + 'px'; s.width = q[1][0] - q[0][0] + 'px'; s.height = q[1][1] - q[0][1] + 'px'; const w = D.getElementById('watch').style; w.left = w.top = ''; };
  (function tick() { requestAnimationFrame(tick); const now = performance.now(), dt = Math.min(.3, (now - t0) / 1000); t0 = now; capFit(now); try { const b = B(); if (!b || typeof curSp === 'undefined') return; build(); const h = hallNo(); D.body.classList.toggle('inhall', !!h); if (inside !== h) { inside = h; if (h) QA17_NOTK = false; W.hudUpd(); }
      if (W.me && !Object.getOwnPropertyDescriptor(W.me.userData, 'seat').get) Object.defineProperty(W.me.userData, 'seat', { configurable: true, get: mine, set: sp => { if (sp && sp.kind === 'cine') b.reseat(bySeat(sp)); } });
      const s = h ? mine() : null; if (s !== seated) { const was = seated; seated = s; moving = null; W.hudUpd(); if (s && (!was || !curSp)) W.sit(W.me, s); else if (!s && (curSp || W.QA234SEQ)) { try { A.cstand && W.QA234SEQ && A.qa219stop(); } catch (e) {} if (curSp) closeCine(); } }
      if (!h) { if (HL !== 1) { HL = 1; W.boxHLF = 1; } return; } if (!CUR[h]) findCurtain(h); const c = CUR[h];
      const open = W.CINE_FIN === h ? 0 : (W.QA234CT || {})[h] || (curSp && curSp.hall === h) ? 1 : 0; if (c && Math.abs(open - c.k) > 1e-3) { c.k += Math.sign(open - c.k) * Math.min(Math.abs(open - c.k), dt / 3); fold(c, c.k * c.k * (3 - 2 * c.k)); }
      const lit = !(curSp && curSc && curSp.hall === h && !CINE_DONE) && !(W.QA234SEQ && W.QA234SEQ.hall === h && W.QA234SEQ.dark) && W.CINE183DARK !== h; HL = lit ? Math.min(1, HL + dt / 4) : Math.max(0, HL - dt / 3); W.boxHLF = HLF = HL;
      if (c && c.lf !== HL) { c.lf = HL; c.ceil.forEach(([m, col, em]) => { m.color.copy(col).multiplyScalar(.35 + .65 * HL); m.emissive.copy(em).multiplyScalar(.08 + .92 * HL); }); const k = .1 + .9 * HL; c.glow.forEach(([m, col, op, add, lamp]) => { if (!lamp) return; /* 통로 발밑등은 상영 중에도 그대로(운영 버전과 같음) */ if (add) m.opacity = op * HL; else (lamp === 2 ? m.emissive : m.color).copy(col).multiplyScalar(lamp ? .03 + .97 * HL : k); }); } if (c) c.scr.forEach(m => { const d = open || c.k > .01; m.material = d ? m.userData.dark : m.userData.lit; });
      if (curSp) W.place(); } catch (e) { if (!W.__hallErr) { W.__hallErr = 1; console.error(e); } } })();
})();
