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
.bx-punch .bx-fl{position:absolute;box-sizing:border-box;border:2px solid #fff1d8;border-radius:50%;opacity:0;pointer-events:none}
.bx-punch .bx-ch{position:absolute;border-radius:50%;opacity:0;pointer-events:none;box-shadow:0 1px 2px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.3)}
.bx-punch .bx-tool{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;transform-origin:0 0;filter:drop-shadow(0 12px 16px rgba(0,0,0,.55));will-change:transform,opacity}
.bx-punch .bx-tool .bx-half{transform-box:view-box;transform-origin:106px 118px;transition:transform .085s cubic-bezier(.3,0,.2,1)}
.bx-punch .bx-tool .bx-bar-bg{fill:none;stroke:#3a3c42;stroke-width:34;stroke-linecap:round}
.bx-punch .bx-tool .bx-bar{fill:none;stroke:url(#bxpy-st);stroke-width:29;stroke-linecap:round}
.bx-punch .bx-tool .bx-grip{fill:none;stroke:url(#bxpy-g);stroke-width:31;stroke-linecap:round}
.bx-punch .bx-tool .bx-grip-band{fill:none;stroke:url(#bxpy-b);stroke-width:33;stroke-linecap:butt}
.bx-punch .bx-tool .bx-jaw{fill:url(#bxpy-st);stroke:#3f4147;stroke-width:3;stroke-linejoin:round}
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
  const MX = 46, MY = 92 /* 펀칭기 입(구멍 중심)의 SVG 좌표 */, PLIER =
    '<svg class="bx-tool" viewBox="0 0 240 360" aria-hidden="true"><defs>' +
      '<linearGradient id="bxpy-st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7f8fa"/><stop offset=".38" stop-color="#c6cad1"/><stop offset=".74" stop-color="#8d929b"/><stop offset="1" stop-color="#63676f"/></linearGradient>' +
      '<linearGradient id="bxpy-st2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eceef1"/><stop offset=".5" stop-color="#a9aeb6"/><stop offset="1" stop-color="#5b5f67"/></linearGradient>' +
      '<linearGradient id="bxpy-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f3249"/><stop offset=".55" stop-color="#621c30"/><stop offset="1" stop-color="#3e101d"/></linearGradient>' +
      '<linearGradient id="bxpy-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc9c"/><stop offset=".5" stop-color="#c99b4d"/><stop offset="1" stop-color="#7d5a22"/></linearGradient>' +
    '</defs>' +
    '<g class="bx-half b"><path class="bx-bar-bg" d="M110 128C150 180 196 250 226 312"/><path class="bx-bar" d="M110 128C150 180 196 250 226 312"/><path class="bx-grip" d="M196 268L228 316"/><path class="bx-grip-band" d="M190 258L198 268"/><path class="bx-jaw" d="M14 92L96 92C110 96 126 104 140 112C150 120 146 134 132 138C112 143 74 138 42 130C22 124 10 106 14 92Z"/><ellipse cx="46" cy="92" rx="12" ry="4" fill="#2c2e33" opacity=".6"/></g>' +
    '<g class="bx-half a"><path class="bx-bar-bg" d="M104 126C96 192 106 254 130 302L146 342"/><path class="bx-bar" d="M104 126C96 192 106 254 130 302L146 342"/><path class="bx-grip" d="M120 286L147 342"/><path class="bx-grip-band" d="M112 284L127 288"/><path class="bx-jaw" d="M132 56L128 50C106 38 66 36 38 44C20 49 10 62 14 74C17 82 28 84 44 81L88 87C102 92 112 99 120 105L140 94C146 80 142 66 132 56Z"/><path d="M38 50C64 43 96 44 120 54" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/><rect x="38" y="76" width="16" height="12" rx="3.5" fill="url(#bxpy-st2)" stroke="#4b4d53" stroke-width="2.5"/></g>' +
    '<circle cx="106" cy="118" r="19" fill="#3b3d42"/><circle cx="106" cy="118" r="15" fill="url(#bxpy-b)" stroke="#64491f" stroke-width="2.5"/><path d="M99 118h14M106 111v14" stroke="#7a5a27" stroke-width="3" stroke-linecap="round"/></svg>';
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
    dress(flash, d); dress(chad, d * .92);
    chad.style.background = ((W.CineTicketRetro1965 && (CineTicketRetro1965.THEMES[(+tk.hall) || 1] || CineTicketRetro1965.THEMES[1]) || {}).paper) || '#EAC2B3';
    /* 12/27: 실제 비율에 가깝게 더 큼직하고 묵직하게 — 티켓 폭의 약 0.9배(전 150×230 → 240×360).
       화면 밖으로 잘리지 않게: 오른쪽 자리가 좁으면(휴대폰) 손잡이를 살짝 세워(시계 방향) 들고, 그래도 넘치면 그때만 줄임 */
    let k = Math.max(.6, Math.min(1.09, s.width / 400)), rot0 = 0;
    const roomR = lb.width - hx - 20, roomB = lb.height - hy - 8;
    const extR = r => (240 - MX) * Math.cos(r * Math.PI / 180) - (360 - MY) * Math.sin(r * Math.PI / 180);
    while (rot0 < 20 && extR(rot0) * k > roomR) rot0 += 2;
    if (extR(rot0) * k > roomR) k = Math.max(.42, roomR / extR(rot0));
    const downExt = (360 - MY) * Math.cos(rot0 * Math.PI / 180) + (240 - MX) * Math.sin(rot0 * Math.PI / 180);
    if (downExt * k > roomB) k = Math.max(.42, Math.min(k, roomB / downExt));
    tool.style.width = 240 * k + 'px'; tool.style.height = 360 * k + 'px';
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
      const dx = (26 + Math.random() * 12) * k, dy = 98 * k;
      anim(chad, [
        { transform: 'translate(0,0) rotate(0deg) scale(.45)', opacity: 1, offset: 0 },
        { transform: `translate(${dx * .55}px,${-16 * k}px) rotate(80deg) scale(1)`, opacity: 1, offset: .26 },
        { transform: `translate(${dx * .92}px,${dy * .46}px) rotate(190deg) scale(.97)`, opacity: .95, offset: .62 },
        { transform: `translate(${dx}px,${dy}px) rotate(260deg) scale(.9)`, opacity: 0, offset: 1 }
      ], { duration: 780, easing: 'cubic-bezier(.25,.4,.45,1)', fill: 'both' });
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
