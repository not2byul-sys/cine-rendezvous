/* 티켓 손맛(12/26 05:54 서인님 「티켓 인쇄 · 펀칭 진행」)
   ① 인쇄: 구매하면 발권기에서 티켓이 찍혀 나오고, 아래로 당겨 뽑으면 가방으로 들어감. 티켓은 이미 발급된 뒤라 중간에 닫아도 없어지지 않음
   ② 펀칭: 검표원에게 입장할 때 저절로 탁! 찍히는 리드미컬한 애니메이션(12/27 서인님: 유저가 누르는 게 아니라 자동으로 · 점선 동그라미 없음 · 펀칭기 더 크게). 티켓이 올라오고 → 겨눈 뒤 → 탁(구멍 · 종이 조각 · 반동) → 바로 입장. 화면을 누르면 건너뛴다 */
(() => {
  const W = window, D = document, E = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }, wait = ms => new Promise(r => setTimeout(r, ms)), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  D.head.insertAdjacentHTML('beforeend', `<style>
#bxPrint{position:fixed;inset:0;z-index:70;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgb(11 6 8/.72);-webkit-backdrop-filter:blur(26px);backdrop-filter:blur(26px);touch-action:none;user-select:none;-webkit-user-select:none;--w:min(440px,86vw)}
#bxPrint .m{position:relative;z-index:2;width:calc(var(--w) + 56px);max-width:96vw;height:84px;box-sizing:border-box;border-radius:16px 16px 10px 10px;background:linear-gradient(#6b2434,#4c1724);box-shadow:inset 0 0 0 1px #d8b0754d,inset 0 2px 0 #ffffff1f,0 14px 30px #0008;display:flex;align-items:flex-start;justify-content:center}
#bxPrint .m b{margin-top:16px;font:600 17px/20px Georgia,serif;letter-spacing:.22em;color:#e2c08a}
#bxPrint .m i{position:absolute;left:18px;right:18px;bottom:12px;height:16px;border-radius:8px;background:linear-gradient(#e6c892,#a9834a 55%,#cfa86a);box-shadow:0 1px 2px #0007}
#bxPrint .m i::after{content:"";position:absolute;left:8px;right:8px;top:5px;height:6px;border-radius:3px;background:#150a0c;box-shadow:inset 0 1px 2px #000}
#bxPrint .o{position:relative;width:var(--w);height:calc(var(--w)*.5 + 170px);margin-top:-19px;clip-path:inset(0 -60vw -60vh -60vw)}
#bxPrint .t{position:absolute;left:0;top:0;width:100%;cursor:grab;touch-action:none;will-change:transform;filter:drop-shadow(0 8px 14px #0007)}#bxPrint .t:active{cursor:grabbing}#bxPrint .t *{pointer-events:none}#bxPrint .t>*,#bxPrint .t svg{display:block;width:100%!important;max-width:none!important;height:auto!important}
.bx-play-tell{margin:0;min-height:22px;font:500 15px/22px var(--type-family-ui);color:#fff4e4;text-align:center;word-break:keep-all}
.bx-play-go{all:unset;box-sizing:border-box;cursor:pointer;margin-top:16px;height:44px;padding:0 20px;border-radius:22px;background:#f1e2c8;color:#4a1a26;font:600 15px/44px var(--type-family-ui);pointer-events:auto}.bx-play-go:focus-visible{outline:2px solid #fff4e4;outline-offset:2px}
.bx-punch{position:absolute;inset:0;z-index:5;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}
.bx-punch .bx-fl{position:absolute;z-index:1;box-sizing:border-box;border:2px solid #fff1d8;border-radius:50%;opacity:0;pointer-events:none}
.bx-punch .bx-ch{position:absolute;z-index:4;border-radius:50%;opacity:0;pointer-events:none;background-image:linear-gradient(135deg,rgba(255,255,255,.2),rgba(255,255,255,0) 42%,rgba(80,35,25,.18));box-shadow:0 1.5px 3px rgba(0,0,0,.5),0 0 0 1px rgba(255,244,228,.4),inset 0 0 0 1px rgba(105,55,40,.3);will-change:transform,opacity}
.bx-punch .bx-tool{position:absolute;z-index:2;left:0;top:0;overflow:visible;pointer-events:none;transform-origin:0 0;filter:drop-shadow(0 10px 14px rgba(0,0,0,.5));will-change:transform,opacity}
.bx-punch .bx-tool .bx-half{transform-box:view-box;transform-origin:90px 108px;transition:transform .085s cubic-bezier(.3,0,.2,1)}
.bx-punch .bx-tool .bx-hd-bg{fill:none;stroke:#4d3a1e;stroke-width:15.5;stroke-linecap:round}
.bx-punch .bx-tool .bx-hd{fill:none;stroke:url(#bxpy-st);stroke-width:12;stroke-linecap:round}
.bx-punch .bx-tool .bx-grip{fill:none;stroke:url(#bxpy-g);stroke-width:13.5;stroke-linecap:round}
.bx-punch .bx-tool .bx-band{fill:none;stroke:url(#bxpy-b);stroke-width:15.5;stroke-linecap:butt}
.bx-punch .bx-tool .bx-jaw{fill:url(#bxpy-st);stroke:#59421f;stroke-width:1.9;stroke-linejoin:round}
.bx-punch .bx-tool .bx-hub{fill:url(#bxpy-st);stroke:#59421f;stroke-width:1.9}
.bx-punch .bx-tool .bx-shine{fill:none;stroke:#fff6dd;stroke-opacity:.55;stroke-width:2;stroke-linecap:round}
.bx-punch .bx-tool .bx-engrave{fill:none;stroke:#9a7740;stroke-opacity:.5;stroke-width:1.1;stroke-linecap:round}
.bx-punch.open .bx-tool .bx-half.a{transform:rotate(3.2deg)}.bx-punch.open .bx-tool .bx-half.b{transform:rotate(-2.4deg)}
.bx-punch.open2 .bx-tool .bx-half.a{transform:rotate(4.4deg)}.bx-punch.open2 .bx-tool .bx-half.b{transform:rotate(-3.2deg)}
.bx-punch.bite .bx-tool .bx-half.a{transform:rotate(-4.4deg)}.bx-punch.bite .bx-tool .bx-half.b{transform:rotate(3.4deg)}
@media (prefers-reduced-motion:reduce){.bx-punch .bx-tool .bx-half{transition:none}}</style>`);
  const fx = k => { try { CinemaAudio.effect(k); } catch (e) {} }, noise = (d, f, v) => { try { if (!CinemaAudio.muted) { CinemaAudio.unlock(); CinemaAudio.noise(d, f, v); } } catch (e) {} };

  /* ── ① 인쇄 ── */
  W.boxPrintPlay = async L => { L = L.filter(Boolean); if (!L.length || !W.cinemaTicketPreview || D.getElementById('bxPrint')) return; const root = E('div'); root.id = 'bxPrint'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', '티켓 뽑기');
    const m = E('div', 'm'); m.append(E('b', '', 'BILLETTERIE'), E('i')); const o = E('div', 'o'), tell = E('p', 'bx-play-tell'), go = E('button', 'bx-play-go'); tell.setAttribute('role', 'status'); go.type = 'button'; root.append(m, o, tell, go); D.body.append(root); let auto = false; go.focus({ preventScroll: true });
    ['pointerdown', 'pointerup', 'click', 'wheel'].forEach(t => root.addEventListener(t, e => e.stopPropagation())); const key = e => { e.stopPropagation(); if (e.key === 'Escape') auto = true; }; root.addEventListener('keydown', key); go.onclick = () => { auto = true; };
    for (let n = 0; n < L.length; n++) { const tk = L[n], t = E('div', 't'); t.append(cinemaTicketPreview({ title: tk.title, hallId: tk.hall, hall: tk.hn }, tk)); o.replaceChildren(t); go.textContent = L.length - n > 1 ? '한 번에 받기' : '티켓 받기'; tell.textContent = L.length > 1 ? `${n + 1} / ${L.length}장 인쇄 중` : '인쇄 중'; let y = -104; const put = (p, px = 0, x = 0, r = 0) => { t.style.transform = `translate(${x}px,calc(${p}% + ${px}px)) rotate(${r}deg)`; }; put(y);
      if (!calm() && !auto) { await wait(260); for (let i = 1; i <= 9 && !auto; i++) { y = -104 + i * 11; put(y); if (!(W.boxSfx && boxSfx('ticket_print', 1, 260))) noise(.05, i % 2 ? 1500 : 1900, .12); await wait(105); } } y = -5; put(y); if (!(W.boxMedia && boxMedia.has('ticket_print'))) fx('punch_'); tell.textContent = '티켓을 아래로 당겨 뽑아 보세요';
      await new Promise(done => { let from = null, torn = false, lx = 0, ly = 0, end = false; const fin = () => { if (end) return; end = true; clearInterval(tm); done(); }, tear = () => { if (torn) return; torn = true; if (!(W.boxSfx && boxSfx('ticket_tear'))) noise(.12, 3600, .22); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} };
        const tm = setInterval(() => { if (auto && !from) { t.style.transition = 'transform .28s ease-in'; put(y, 96); tear(); setTimeout(fin, 300); clearInterval(tm); } }, 60);
        t.onpointerdown = e => { if (end || auto) return; from = [e.clientX, e.clientY]; t.style.transition = ''; try { t.setPointerCapture(e.pointerId); } catch (x) {} };
        t.onpointermove = e => { if (!from) return; const dx = e.clientX - from[0], dy = e.clientY - from[1]; if (!torn && dy > 74) tear(); lx = torn ? dx : dx * .06; ly = torn ? dy : Math.max(-4, dy * .45); put(y, ly, lx, torn ? Math.max(-9, Math.min(9, dx * .04)) : 0); };
        t.onpointerup = t.onpointercancel = () => { if (!from) return; from = null; if (torn) fin(); else { t.style.transition = 'transform .22s cubic-bezier(.3,1.5,.6,1)'; put(y); } }; });
      await new Promise(r => { try { qa363Stow(t, r); } catch (e) { r(); } }); if (auto) await wait(60); }
    root.style.transition = 'opacity .2s'; root.style.opacity = 0; await wait(200); root.remove(); };

  /* ── ② 펀칭(12/27 서인님: "유저가 하는게 안맞잖아… 점선 동그라미도 없게, 좀 더 리드미컬하게 탁 펀칭하고 들어가게" · "펀칭기가 좀 더 크지 않아? 실제로는?"):
     저절로 진행되는 리드미컬한 펀칭 — 티켓이 부드럽게 올라오고 → 펀칭기가 들어와 겨눈 뒤 → 탁! (구멍 · 종이 조각 · 반동 · ticket_punch 소리) → 여운 뒤 바로 입장.
     화면을 누르면 건너뛰어 곧바로 결과로 간다. 끝나면 게임(qa24Enter)이 구멍 · 저장 · 입장을 그대로 이어감 ── */
  /* 12/27 서인님 "펀칭기 너무 무서워" → 얇고 세련된 빈티지 황동 펀칭기: 날렵한 턱 · 가느다란 곡선 손잡이 · 작은 황동 리벳 · 버건디 슬림 그립 · 샴페인 골드 그라데이션 (200×320) */
  const MX = 42, MY = 87.5 /* 펀칭기 입(구멍 중심)의 SVG 좌표 */, PLIER =
    '<svg class="bx-tool" viewBox="0 0 200 320" aria-hidden="true"><defs><linearGradient id="bxpy-st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3d4"/><stop offset=".35" stop-color="#ecd29a"/><stop offset=".68" stop-color="#c9a25f"/><stop offset="1" stop-color="#9b753c"/></linearGradient><linearGradient id="bxpy-ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#faf6ee"/><stop offset=".5" stop-color="#d9d3c7"/><stop offset="1" stop-color="#9c958a"/></linearGradient><linearGradient id="bxpy-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#93364c"/><stop offset=".55" stop-color="#631d30"/><stop offset="1" stop-color="#3a0f1b"/></linearGradient><linearGradient id="bxpy-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc9c"/><stop offset=".5" stop-color="#c99b4d"/><stop offset="1" stop-color="#7d5a22"/></linearGradient></defs><g class="bx-half b"><path class="bx-hd-bg" d="M90 108C124 162 152 218 164 282"/><path class="bx-hd" d="M90 108C124 162 152 218 164 282"/><path class="bx-grip" d="M90 108C124 162 152 218 164 282" pathLength="100" stroke-dasharray="34 66" stroke-dashoffset="-66"/><path class="bx-band" d="M90 108C124 162 152 218 164 282" pathLength="100" stroke-dasharray="4 96" stroke-dashoffset="-63.5"/><circle class="bx-hub" cx="90" cy="108" r="11"/><path class="bx-jaw" d="M98 114C84 103 66 93 48 90L26 89C17 89 12 92 13 97C15 102.5 25 106.5 38 108.5C58 112 76 120 90 129L100 124Z"/><ellipse cx="42" cy="87.5" rx="5" ry="2.4" fill="url(#bxpy-ag)" stroke="#6d675d" stroke-width="1"/></g><g class="bx-half a"><path class="bx-hd-bg" d="M90 108C79 166 84 232 112 288"/><path class="bx-hd" d="M90 108C79 166 84 232 112 288"/><path class="bx-grip" d="M90 108C79 166 84 232 112 288" pathLength="100" stroke-dasharray="34 66" stroke-dashoffset="-66"/><path class="bx-band" d="M90 108C79 166 84 232 112 288" pathLength="100" stroke-dasharray="4 96" stroke-dashoffset="-63.5"/><circle class="bx-hub" cx="90" cy="108" r="11"/><path class="bx-jaw" d="M96 98C84 78 64 67 40 68C27 69 15 73 13 79C11 83.5 16 86 24 86L48 86C64 88 78 96 90 108L100 104Z"/><path class="bx-shine" d="M44 73C58 71.5 72 76 84 87"/><path class="bx-engrave" d="M52 78C64 77.5 76 82 85 91"/></g><circle cx="90" cy="108" r="7.6" fill="url(#bxpy-b)" stroke="#6b4d21" stroke-width="1.6"/><path d="M86 108h8M90 104v8" fill="none" stroke="#7a5a27" stroke-width="1.8" stroke-linecap="round"/><circle cx="87.4" cy="105.4" r="1.3" fill="#fff8e0" opacity=".8"/></svg>';
  W.boxPunchPlay = (host, tk) => new Promise(done => {
    const c = host && host.querySelector('.cine-ticket');
    if (!c || !c.getBoundingClientRect().width) { setTimeout(done, 450); return; }
    if (!(tk.punch && tk.punch.version === 2)) tk.punch = CineTicket1965.newPunch();
    const L = E('div', 'bx-punch'); L.dataset.stage = 'rise'; L.setAttribute('aria-hidden', 'true');
    L.innerHTML = '<span class="bx-fl"></span><span class="bx-ch"></span>' + PLIER;
    host.append(L);
    const lb = L.getBoundingClientRect(), s = (c.querySelector('svg') || c).getBoundingClientRect();
    /* 구멍 중심 — ticket1965 retro 가 그리는 펀칭 자리와 같은 식(승인된 자리 tk.punch) */
    const hx = s.left - lb.left + s.width * Math.min(397, tk.punch.x) / 520, hy = s.top - lb.top + s.height * tk.punch.y / 260;
    const d = s.width * 29 / 520, tool = L.querySelector('.bx-tool'), flash = L.querySelector('.bx-fl'), chad = L.querySelector('.bx-ch');
    const dress = (el, size) => { el.style.left = hx - size / 2 + 'px'; el.style.top = hy - size / 2 + 'px'; el.style.width = el.style.height = size + 'px'; };
    dress(flash, d); dress(chad, d);
    chad.style.backgroundColor = ((W.CineTicketRetro1965 && (CineTicketRetro1965.THEMES[(+tk.hall) || 1] || CineTicketRetro1965.THEMES[1]) || {}).paper) || '#EAC2B3';
    /* 12/27: 슬림 빈티지 펀칭기 — 뭉툭한 공구 느낌을 덜어낸 얇은 실루엣 200×320(전 240×360), 티켓 폭 400 기준 k=1.
       화면 밖으로 잘리지 않게: 오른쪽 자리가 좁으면(휴대폰) 손잡이를 살짝 세워(시계 방향) 들고, 그래도 넘치면 그때만 줄임 */
    let k = Math.max(.6, Math.min(1.09, s.width / 400)), rot0 = 0;
    const roomR = lb.width - hx - 20, roomB = lb.height - hy - 8;
    const extR = r => (200 - MX) * Math.cos(r * Math.PI / 180) - (320 - MY) * Math.sin(r * Math.PI / 180);
    while (rot0 < 20 && extR(rot0) * k > roomR) rot0 += 2;
    if (extR(rot0) * k > roomR) k = Math.max(.42, roomR / extR(rot0));
    const downExt = (320 - MY) * Math.cos(rot0 * Math.PI / 180) + (200 - MX) * Math.sin(rot0 * Math.PI / 180);
    if (downExt * k > roomB) k = Math.max(.42, Math.min(k, roomB / downExt));
    tool.style.width = 200 * k + 'px'; tool.style.height = 320 * k + 'px';
    const at = (mx, my, rot) => `translate(${mx}px,${my}px) rotate(${rot0 + rot}deg) scale(${k}) translate(${-MX}px,${-MY}px)`;
    const reduced = calm(), anim = (el, fr, o) => { try { return el.animate(fr, o); } catch (e) { return null; } };
    let ended = false, skipped = false, curT = null, tk0 = c, punchedEl = null; const timers = [];
    const later = (ms, f) => { timers.push(setTimeout(() => { if (!ended && !skipped) f(); }, ms)); };
    const toolTo = (frames, ms, easing) => { if (curT) try { curT.cancel(); } catch (e) {} curT = anim(tool, frames, { duration: ms, easing, fill: 'both' }); };
    tool.style.opacity = '0'; tool.style.transform = at(hx + 200 * k, hy + 150 * k, 16);
    const impact = () => {
      L.dataset.stage = 'hit'; try { fx('punch'); } catch (e) {} try { navigator.vibrate && navigator.vibrate(22); } catch (e) {}
      /* 구멍은 진짜 펀칭된 티켓(마스크 구멍 뚫린 렌더)으로 갈아 끼워 — 구멍으로 배경이 그대로 비쳐 보이고, 게임이 이어서 하는 교체와도 같은 그림 */
      try { const old = host.querySelector('.cine-ticket'), nu = window.cinemaTicketPreview && cinemaTicketPreview({ hall: tk.hn || '', hallId: tk.hall, title: tk.title || '' }, { ...tk, punched: true, punch: tk.punch }); if (old && nu) { old.replaceWith(nu); punchedEl = nu; tk0 = nu; } } catch (e) {}
      if (reduced) return;
      anim(flash, [{ opacity: .95, transform: 'scale(.3)' }, { opacity: 0, transform: 'scale(1.9)' }], { duration: 320, easing: 'cubic-bezier(.15,.7,.3,1)' });
      /* 12/27 서인님: 펀칭한 구멍 조각이 떨어지는 게 보이게 — 구멍과 같은 크기·티켓 색의 둥근 종이 조각이 구멍 자리에서 살랑살랑 좌우로 흔들리며 돌아 아래로 떨어진다 (펀칭기 위 z-index 4, 760ms) */
      const ck = [], cn = 14;
      for (let i = 0; i <= cn; i++) { const p = i / cn, sway = Math.sin(p * Math.PI * 3.2) * 8 * (1 - p * .55), fall = 94 * Math.pow(p, 1.25), spin = 150 * p + 16 * Math.sin(p * Math.PI * 4);
        ck.push({ transform: `translate(${(sway * k).toFixed(1)}px,${(fall * k).toFixed(1)}px) rotate(${spin.toFixed(0)}deg) scale(${(1 - p * .12).toFixed(3)})`, opacity: p < .5 ? 1 : Math.max(0, 1 - (p - .5) / .42) }); }
      anim(chad, ck, { duration: 760, easing: 'linear', fill: 'both' });
      anim(tk0, [{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(-2px,2.5px) scale(.988)', offset: .22 }, { transform: 'translate(1.5px,-1px) scale(1.003)', offset: .56 }, { transform: 'translate(0,0) scale(1)' }], { duration: 280, easing: 'cubic-bezier(.3,.1,.3,1)' });
    };
    const finish = () => {
      if (ended) return; ended = true; timers.forEach(clearTimeout); timers.length = 0;
      if (curT) try { curT.cancel(); } catch (e) {}
      try { tk0.getAnimations().forEach(a => a.cancel()); const tkc = host.querySelector('.cine-ticket'); tkc && tkc.getAnimations().forEach(a => a.cancel()); } catch (e) {}
      tool.style.opacity = '0'; L.style.transition = 'opacity .16s linear'; L.style.opacity = '0';
      setTimeout(() => { try { L.remove(); } catch (e) {} }, 190);
      done();
    };
    const skipAll = () => {
      if (ended || skipped) return; skipped = true; timers.forEach(clearTimeout); timers.length = 0;
      if (curT) try { curT.cancel(); } catch (e) {}
      try { tk0.getAnimations().forEach(a => a.cancel()); } catch (e) {}
      L.classList.remove('open', 'open2'); L.classList.add('bite');
      if (!punchedEl) impact();
      tool.style.opacity = '0';
      finish();
    };
    L.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); skipAll(); }, { passive: false });
    ['pointerup', 'click', 'pointermove', 'wheel'].forEach(t => L.addEventListener(t, e => e.stopPropagation()));
    if (reduced) { /* 움직임 최소화 설정: 펀칭기 · 반동 없이 구멍과 소리만 짧게 */
      tool.style.transform = at(hx, hy, 0); tool.style.opacity = '1'; L.classList.add('bite');
      later(110, () => { impact(); tool.style.opacity = '0'; L.dataset.stage = 'after'; });
      later(430, finish);
    } else {
      L.dataset.stage = 'rise'; L.classList.add('open');
      anim(tk0, [{ transform: 'translateY(26px) scale(.965)', opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'both' });
      toolTo([{ transform: at(hx + 205 * k, hy + 150 * k, 18), opacity: 0 }, { transform: at(hx + 36 * k, hy + 4 * k, 7), opacity: 1, offset: .4 }, { transform: at(hx + 14 * k, hy - 16 * k, -2), opacity: 1 }], 380, 'cubic-bezier(.2,.8,.22,1)');
      later(380, () => { /* 짧은 호흡 — 겨누며 살짝 물러섬 */
        L.dataset.stage = 'wind'; L.classList.add('open2');
        toolTo([{ transform: at(hx + 14 * k, hy - 16 * k, -2), opacity: 1 }, { transform: at(hx + 24 * k, hy - 30 * k, -7), opacity: 1 }], 165, 'cubic-bezier(.2,.6,.3,1)');
      });
      later(545, () => { /* 탁! — 턱을 다물며 내리찍음 */
        L.dataset.stage = 'strike'; L.classList.remove('open', 'open2'); L.classList.add('bite');
        toolTo([{ transform: at(hx + 24 * k, hy - 30 * k, -7), opacity: 1 }, { transform: at(hx, hy, 1.5), opacity: 1 }], 68, 'cubic-bezier(.55,.02,.85,.45)');
      });
      later(613, () => {
        impact();
        later(130, () => { L.dataset.stage = 'back'; L.classList.remove('bite');
          toolTo([{ transform: at(hx, hy, 1.5), opacity: 1 }, { transform: at(hx + 18 * k, hy - 15 * k, -5), opacity: 1 }], 125, 'cubic-bezier(.2,1.2,.4,1)');
        });
        later(255, () => { L.dataset.stage = 'out';
          toolTo([{ transform: at(hx + 18 * k, hy - 15 * k, -5), opacity: 1 }, { transform: at(hx + 165 * k, hy + 128 * k, 20), opacity: 0 }], 270, 'cubic-bezier(.45,0,.75,.6)');
        });
        later(525, () => { L.dataset.stage = 'after'; });
        later(790, finish);
      });
    }
  });
})();
