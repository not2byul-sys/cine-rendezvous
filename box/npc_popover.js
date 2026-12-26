/* 12/26 09:40 서인님 「NPC 팝오버 규칙」(노션 208): ① 다가가면 인사는 자동 ② 질문은 언제든 다시 고를 수 있게 늘 같은 자리에 ③ 이름 옆에 지인(두 번째 만남부터) · 친구
   ④ 인물의 말풍선은 두 줄까지. 넘치면 다음 말풍선으로 이어서 말함. 직원 · 검표원 · 꽃 파는 소녀 · 알프레도의 메뉴는 그대로. 불러오는 순서: npc_lines 다음 */
(() => { const W = window, D = document;
  /* 관리자 「인물」에서 고친 대화(npc_custom.json, 비밀번호로 바로 적용한 것은 /api/media 의 npc) = { 이름: { job 하는 일, why 극장에 온 이유, films [좋아하는 영화 두 편] } }. 적지 않은 것은 원래 말.
     「극장엔 어떤 일로 오셨어요?」는 여기에 글이 있는 인물에게만 보임(초안은 npc_people.json 의 draft, 게임은 읽지 않음) */
  const OVER = W.boxNpcOver = {}, WHY = W.boxWhy = new Proxy({}, { get: (o, n) => (OVER[n] || {}).why || o[n] }); W.boxNpcFilm = n => { const L = ((OVER[n] || {}).films || []).map(t => W.cineFilmRec && cineFilmRec(t)).filter(Boolean); return L.length ? L : null; };
  W.boxNpcBase = {}; const put = j => { Object.keys(j || {}).forEach(n => { W.boxNpcBase[n] = j[n]; if (!(W.boxNpcEdit || {})[n]) OVER[n] = j[n]; }); }; W.boxNpcOverReady = fetch('npc_custom.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})).then(async j => { put(j); try { await boxMedia.ready; put(boxMedia.npc); } catch (e) {} });
  const who = g => { const u = g && g.userData; return !!u && u.npc && !u.remote && !u.trayVendor && !u.buff && !u.counterStaff && !u.boothStaff && !u.ticketHall && !(typeof STAFF !== 'undefined' && Object.values(STAFF).includes(g)); };
  const st = D.createElement('style'); st.textContent = `
html.ui545 #actorMenu.cine-npc-menu.bx-ask{min-width:200px;max-width:min(280px,calc(100vw - 24px));max-height:min(480px,calc(100dvh - 180px))!important}
@media(max-width:699px){html.ui545 #actorMenu.cine-npc-menu.bx-ask{margin-top:-52px!important}} /* 아래 「선물하기 · 함께 사진찍기」를 가리지 않게 */
#actorMenu.bx-ask .cine-npc-choice{height:auto}
#actorMenu.bx-ask .cine-choice-label,#actorMenu.bx-ask .cine-choice-text{white-space:normal;word-break:keep-all;overflow:visible}
#actorMenu .bx-who{order:-1;flex:none;display:flex;align-items:baseline;gap:var(--spacing-6);padding:var(--spacing-6) var(--ds-dim-size-npc-choice-row-padding-x) var(--spacing-8);margin-bottom:var(--spacing-4);border-bottom:1px solid color-mix(in srgb,currentColor 18%,transparent);color:var(--ds-color-semantic-liquid-ink);font:600 14px/20px var(--type-family-ui)}
#actorMenu .bx-who small{font:400 12px/20px var(--type-family-ui);opacity:.7}`; D.head.append(st);

  /* ── 선택지 ── */
  const old = W.cineDlgBtns; W.cineDlgBtns = (g, bt) => { if (!who(g)) return old(g, bt); const u = g.userData, n = u.displayName, now = cineMeetStage(n), f = u.cineFilm && u.cineFilm.ses === ACTOR_SESSION ? u.cineFilm : null;
    if (f && (f.step === 1 || f.step === 2)) { u.dlg = { ses: ACTOR_SESSION, step: 3, film: 1 }; return old(g, bt); } /* 영화를 물은 뒤: 이유 → 카드로 이어지는 흐름 그대로 */
    return (now !== 'friend' && WHY[n] ? bt('dlgWhy', '', '극장엔 어떤 일로 오셨어요?') : '') + bt('dlgJob', '', '여기서 어떤 일을 하세요?') + bt('dlgFilmAsk', '', '어떤 영화를 좋아하세요?') + bt('dlgPlace', '', '이 공간 참 근사하네요') + bt('actorPraise', '', '패션이 멋져요')
      + (now === 'known' ? cineFriendBtn(g, bt) : '') + (u.qaTalkedSes === ACTOR_SESSION ? bt('dlgMore', '', '대화 이어가기') : bt('dlgTalk', '', '대화하기')); };
  const menu0 = showActorMenu; showActorMenu = function (g) { const r = menu0.apply(this, arguments), m = D.getElementById('actorMenu'), s = ACTOR_SESSION; if (!m) return r; const on = who(g) && !!s && s.target === g; m.classList.toggle('bx-ask', on); if (!on) return r;
    const n = g.userData.displayName, now = cineMeetStage(n), h = D.createElement('div'); h.className = 'bx-who'; h.setAttribute('role', 'presentation'); h.append(n); if (now !== 'first') { const t = D.createElement('small'); t.textContent = now === 'friend' ? '친구' : '지인'; h.append(t); } m.prepend(h);
    if (s.boxHi || s.phase !== 'menu') return r; s.boxHi = 1; m.setAttribute('data-talking', ''); A.dlgGreet(); return r; };

  /* ── 말풍선 두 줄 ── */
  let probe = null; const memo = new Map(); const rows = t => { if (!probe || !probe.isConnected) { probe = D.createElement('div'); probe.className = 'cine-speech cine-speech--world'; probe.setAttribute('aria-hidden', 'true'); probe.style.cssText = 'visibility:hidden;left:0;top:0;position:fixed'; D.body.append(probe); }
    const k = innerWidth + '|' + t; if (memo.has(k)) return memo.get(k); probe.textContent = t; const c = getComputedStyle(probe), v = Math.round((probe.offsetHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom)) / (parseFloat(c.lineHeight) || 20)); if (memo.size > 800) memo.clear(); memo.set(k, v); return v; };
  const fits = t => rows(t.trim()) <= 2;
  /* 한 문장이 두 줄을 넘으면 가운데에 가까운 띄어쓰기(쉼표 뒤를 먼저)에서 나눔. 《》「」 안에서는 되도록 나누지 않음 */
  const cut = s => { if (fits(s)) return [s]; const w = s.trim().split(' '); let best = null, open = 0; for (let i = 1, a = w[0]; i < w.length; a += ' ' + w[i++]) { open += (w[i - 1].match(/[《「‘(]/g) || []).length - (w[i - 1].match(/[》」’)]/g) || []).length; if (!fits(a)) break; const b = w.slice(i).join(' '), c = Math.abs(a.length - b.length) - (/[,…]$/.test(a) ? 14 : 0) + (open > 0 ? 40 : 0); if (!best || c < best[0]) best = [c, a, b]; } return best ? [best[1], ...cut(best[2])] : [s]; };
  const split = t => { t = t.replace(/\s+/g, ' ').trim(); if (fits(t)) return [t]; const out = []; let cur = ''; for (const s of t.match(/[^.!?…]+[.!?…]*["'”’」』)》]*\s*|[.!?…]+\s*/g) || [t]) { if (fits(cur + s)) { cur += s; continue; } if (cur.trim()) out.push(cur.trim()); const p = cut(s.trim()); out.push(...p.slice(0, -1)); cur = p[p.length - 1] + ' '; } if (cur.trim()) out.push(cur.trim()); return out; };
  const npc = c => !!c && c !== me && c.userData && !c.userData.remote, read = t => Math.max(1500, 500 + t.length * 85);
  const say0 = sayB; sayB = function (c, t, dur) { if (c && c.userData) c.userData.boxPg = (c.userData.boxPg || 0) + 1; const s = ACTOR_SESSION; if (c === me && s && s.target) s.target.userData.boxPg = (s.target.userData.boxPg || 0) + 1; if (!npc(c) || !String(t || '').trim()) return say0.apply(this, arguments);
    const P = split(noEmo(txT(t))); if (P.length < 2) return say0.apply(this, arguments); const u = c.userData, k = u.boxPg, talk = s && s.target === c; let left = (dur || 5) * 1000; const ms = P.map(read), end = performance.now() + ms.slice(0, -1).reduce((a, b) => a + b, 0) + Math.min(3200, Math.max(900, P[P.length - 1].length * 55));
    const go = i => { if (i && (u.boxPg !== k || !c.visible || talk && ACTOR_SESSION !== s)) return; const last = i === P.length - 1; say0(c, P[i], last ? Math.max(3, left / 1000) : ms[i] / 1000 + .4); if (talk) u.boxSaid = end; if (!last) { left -= ms[i]; setTimeout(go, ms[i], i + 1); } }; go(0); };
  const one0 = say; say = function (c, t, raw) { return npc(c) && t && !fits(noEmo(raw ? String(t) : txT(t))) ? sayB(c, t, 6) : one0.apply(this, arguments); };
  W.boxSpeech = { split };
})();
