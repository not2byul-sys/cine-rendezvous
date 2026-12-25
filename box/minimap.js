/* 12/25 19:51 서인님 「좌측 하단에 작은 미니맵. 상영관 5 · 로비 1, 2층 · 살롱을 오갈 수 있게」
   누르면 그 공간으로 이동(원래 문을 지날 때와 같은 전환 · 로딩). 상영관은 펀칭한 티켓이 있으면 바로 안으로, 없으면 그 관 문 앞까지 가고 검표원이 안내함(입장 규칙은 game_hall.js boxGate 그대로) */
(() => {
  const W = window, D = document, X = () => W.__box, KEY = 'box.minimap';
  D.head.insertAdjacentHTML('beforeend', `<style>
#bxMap{position:fixed;left:max(16px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));z-index:36;width:156px;box-sizing:border-box;padding:8px;border-radius:16px;border:1px solid rgba(255,244,228,.14);background:rgba(46,26,32,.54);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);color:#fff4e4;font-family:var(--type-family-ui);user-select:none}
#bxMap[hidden]{display:none}#bxMap .f{position:relative;display:grid;gap:2px;grid-template-columns:repeat(3,1fr)}#bxMap .f+.f{margin-top:6px}
#bxMap button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;height:24px;border-radius:5px;background:rgba(255,244,228,.09);font-size:11px;font-weight:500;line-height:1;letter-spacing:-.01em;color:rgba(255,244,228,.82);transition:background-color .15s}
#bxMap .l{grid-column:1/-1;height:26px}#bxMap button[aria-current=true]{background:#f1e2c8;color:#4a1a26;font-weight:700}
@media(hover:hover){#bxMap .f button:not([aria-current=true]):hover{background:rgba(255,244,228,.22)}}#bxMap button:focus-visible{outline:1px solid #fff4e4;outline-offset:1px}
#bxMap i{position:absolute;left:0;top:0;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:#a4233b;box-shadow:0 0 0 1.5px #fff8ea;pointer-events:none}
#bxMap .t{display:none}
@media(max-width:760px){#bxMap{bottom:calc(max(12px,env(safe-area-inset-bottom)) + 76px)}#bxMap .t{display:flex;width:44px;height:44px;border-radius:12px;background:none}#bxMap:not(.on){width:auto;padding:0}#bxMap:not(.on) .f{display:none}#bxMap.on .t{position:absolute;right:-48px;bottom:0;background:rgba(46,26,32,.54)}#bxMap button.r,#bxMap .l{height:36px}}
body.cineseat #bxMap,body.bx-talk #bxMap,body.layed #bxMap,body.qa338cam #bxMap,body.hall-edit #bxMap,html.ui545-cover #bxMap{display:none!important}</style>`);
  const el = D.createElement('nav'); el.id = 'bxMap'; el.hidden = true; el.setAttribute('aria-label', '극장 지도');
  const b = (k, t, c = '') => `<button type="button" class="r ${c}" data-k="${k}" aria-label="${t}${/^\d/.test(t) && !/층/.test(t) ? ' 앞' : ''}(으)로 이동">${t}</button>`;
  el.innerHTML = `<div class="f" data-f="2">${b('hall3', '3관')}${b('hall4', '4관')}${b('hall5', '5관')}${b('balcony', '로비 2층', 'l')}</div><div class="f" data-f="1">${b('salon', '살롱')}${b('hall1', '1관')}${b('hall2', '2관')}${b('lobby', '로비 1층', 'l')}</div><button type="button" class="t" aria-label="극장 지도 열고 닫기"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3.5 6.5v13L9 17l6 3 5.5-2.5v-13L15 7z"/><path d="M9 4v13M15 7v13"/></svg></button><i></i>`;
  D.body.append(el); const dot = el.querySelector('i'); ['pointerdown', 'pointerup', 'click', 'wheel'].forEach(t => el.addEventListener(t, e => e.stopPropagation()));
  const room = () => { const x = X(), r = x && x.roomAt(x.pos.x, x.pos.y + .1, x.pos.z); return r || null; };
  /* 서는 자리: 문이나 안쪽을 바라보게(벽에 붙어 서면 시점이 머리 위로 올라감) */
  W.boxSpots = {}; [['lobby', 0, 0, 16.6], ['salon', -7.2, 0, -2.4], ['hall1', -1.25, 0, 5.4], ['hall2', 4.7, 0, 5.4], ['balcony', 1.9, 4.5, 1.6], ['hall3', -6.2, 4.5, .7], ['hall4', 0, 4.5, .7], ['hall5', 6.2, 4.5, .7]].forEach(([k, x, y, z]) => { W.boxSpots['map_' + k] = { name: 'map_' + k, base: 'map_' + k, x, y, z, face: Math.PI }; });
  let busy = 0; const go = k => { const x = X(), r = room(); if (!x || x.isFading() || performance.now() < busy) return; const h = /^hall(\d)$/.exec(k); if (r && r.id === k && !h) return; if (h && r && r.id === k) return; busy = performance.now() + 1200;
    try { dismissActor(); } catch (e) {} try { if (typeof curSp !== 'undefined' && curSp) closeCine(); W.QA421P = null; } catch (e) {} try { closePanel(); } catch (e) {} el.classList.remove('on');
    if (k === 'salon' && W.boxMember && !boxMember.salon(() => x.portalGo('map_salon'))) return; /* 12/26 살롱도 문과 같은 입장 조건 */
    if (h && (W.boxFree || W.boxHallPass && boxHallPass(+h[1]))) return x.portalGo('portal_hall' + h[1] + '_in');
    x.portalGo('map_' + k); if (h) { const t = setInterval(() => { if (X().isFading()) return; clearInterval(t); const q = room(); if (q && /^(lobby|balcony)$/.test(q.id) && W.boxGate) setTimeout(() => boxGate('portal_hall' + h[1] + '_in'), 500); }, 200); } };
  el.addEventListener('click', e => { const q = e.target.closest('button'); if (!q) return; if (q.classList.contains('t')) { el.classList.toggle('on'); return; } go(q.dataset.k); });
  const RECT = { lobby: [-10.24, 10.24, 1.75, 22.2], balcony: [-10.24, 10.24, -3.5, 4.88], salon: [-10.24, -1.66, -15.5, 1.75] };
  setInterval(() => { const x = X(); if (!x || !W.me || !x.pos) { el.hidden = true; return; } const pov = (W.boxTable && boxTable.on) || (W.boxPov && boxPov.on) || (W.boxModal && boxModal()); el.hidden = !!pov; if (el.hidden) return; const r = room(), id = r && r.id; el.querySelectorAll('[data-k]').forEach(q => { const v = String(q.dataset.k === id); if (q.getAttribute('aria-current') !== v) q.setAttribute('aria-current', v); });
    const q = id && el.querySelector(`[data-k="${id}"]`), R = RECT[id] || (r && r.rect); if (!q || !R || !q.offsetWidth) { dot.style.display = 'none'; return; } const u = Math.max(.04, Math.min(.96, (x.pos.x - R[0]) / (R[1] - R[0]))), v = .88 /* 글자를 가리지 않게 아래 변을 따라 */; const f = q.offsetParent === el ? { offsetLeft: 0, offsetTop: 0 } : q.offsetParent; dot.style.display = ''; dot.style.transform = `translate(${(f.offsetLeft + q.offsetLeft + q.offsetWidth * u).toFixed(1)}px,${(f.offsetTop + q.offsetTop + q.offsetHeight * v).toFixed(1)}px)`; }, 160);
  W.boxMap = { go, el };
})();
