/* 12/25 03:42 서인님 「이 딤드와 레이아웃 너무 좋다. 기존 딤드를 이걸로 다 바꿔줘 · 엑스 버튼도 저 위치로 오버레이 전체 적용」
   기준 = 광고 화면(film_ui.js #bxAd): 색 rgb(11,6,8) · 불투명도 72% · 블러 26px, 닫기 = 화면 오른쪽 위 16px · 44px · 검정 55% */
(() => {
  const D = document, DIM = 'rgba(11,6,8,.72)', BLUR = '26px';
  D.head.insertAdjacentHTML('beforeend', `<style id="box-dim">
:root:root:root{--ds-color-semantic-overlay-detail:${DIM};--ds-color-semantic-overlay-modal-backdrop:${DIM};--cine-detail-backdrop:${DIM};--cine-detail-blur:${BLUR};--ds-rsp-modal-backdrop-blur:${BLUR}}
html body :is(#qa276gate,#qa305,#qa68photo)[id][id][id]{background:${DIM}!important;-webkit-backdrop-filter:blur(${BLUR})!important;backdrop-filter:blur(${BLUR})!important}
html body #bxAd .ad-ask{background:${DIM};-webkit-backdrop-filter:blur(${BLUR});backdrop-filter:blur(${BLUR})}
html body :is(.cine-overlay>.cine-overlay__close,#qa68photo[id][id][id] .ph-close,#cine-phone-pov .cine-pov-close){position:fixed!important;z-index:5;top:max(16px,env(safe-area-inset-top))!important;right:max(16px,env(safe-area-inset-right))!important;left:auto!important;bottom:auto!important;display:grid!important;place-items:center!important;width:44px!important;height:44px!important;margin:0!important;padding:0!important;border:0!important;border-radius:22px!important;background:rgba(0,0,0,.55)!important;color:#fff!important;cursor:pointer}
html body :is(.cine-overlay>.cine-overlay__close,#qa68photo .ph-close)>svg{display:block;width:20px;height:20px}
/* 12/26 06:45 서인님 「딤드가 다 날아갔어」: 창 바탕과 ::before 에 같은 딤드가 두 겹(72% + 72%) 깔려 까맣게 보이던 것 → ::before 한 겹만 */
html body .cine-overlay[data-cine-overlay="runtime"]:not(dialog)[class][class],html body .cine-overlay:not([data-cine-overlay]):not(dialog)#qa338v[id]{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
dialog[data-box-under]::backdrop{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
</style>`);
  const X = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  /* 닫기 버튼이 없는 오버레이에는 달아 줌: 누르면 그 화면의 「닫기」(없으면 보조 버튼, 하나뿐이면 그 버튼)와 같은 동작 */
  const out = r => { const b = [...r.querySelectorAll('.cine-overlay__actions button')].filter(e => !e.disabled && e.getClientRects().length); return b.find(e => /닫기|취소|나중에|괜찮아요|그만/.test(e.textContent)) || b.filter(e => e.dataset.style !== 'primary').pop() || b[0]; };
  const fit = () => D.querySelectorAll('.cine-overlay[data-cine-overlay="runtime"]:not([data-box-x])').forEach(r => { r.dataset.boxX = '1'; let x = r.querySelector('.cine-overlay__close') || (r.id === 'cine-phone-pov' && r.querySelector('.cine-pov-close'));
    if (!x) { x = D.createElement('button'); x.type = 'button'; x.className = 'cine-overlay__close'; x.setAttribute('aria-label', '닫기'); x.innerHTML = X; x.addEventListener('click', e => { e.stopPropagation(); const b = out(r); if (b) b.click(); }); }
    r.append(x); });
  /* 창 위에 창이 겹치면 딤드가 두 번 깔려 더 어두워지므로 맨 위 것만 보임 */
  let stack = []; const single = () => { const now = [...D.querySelectorAll('dialog[open]')]; stack = stack.filter(d => now.includes(d)).concat(now.filter(d => !stack.includes(d))); stack.forEach((d, i) => { const under = i < stack.length - 1; if (under !== d.hasAttribute('data-box-under')) d.toggleAttribute('data-box-under', under); }); };
  let on = 0; new MutationObserver(() => { if (on) return; on = 1; queueMicrotask(() => { on = 0; fit(); single(); }); }).observe(D.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] });

  /* 12/25 08:58 서인님 「경험 카드 그냥 부드럽게 페이드인」: 떠오르며 커지는 모션 삭제 → 배경 · 카드 · 글자가 제자리에서 함께 서서히 나타남 */
  D.head.insertAdjacentHTML('beforeend', `<style id="box-rise">
@keyframes bx-fade{from{opacity:0}}
dialog[data-box-rise][data-box-rise]::backdrop,dialog[data-box-rise][data-box-rise]::before{animation:bx-fade 1.1s ease-in-out both}dialog[data-box-rise] :is(.iv-full-art,.iv-full-title,.iv-full-desc,.iv-full-cap,.iv-full-buttons,.cine-overlay__close){animation:bx-fade 1.5s ease-in-out both}
html.ui545 body:has(dialog.iv-full-view[data-box-rise][open]) #ui545{display:block!important;opacity:0;pointer-events:none;transition:opacity .6s ease}
</style>`);
  /* 12/25 10:19 서인님 「기존 화면이 정지되고 공통 딤드 위로 카드가 은은히 페이드인」: 카드가 떠 있는 동안 3D 를 마지막 화면 그대로 멈춤(boxFreeze), 멈춘 시간만큼 연출 시계도 밀어 닫을 때 튀지 않게(boxHeld) */
  const W_ = window; addEventListener('resize', () => { W_.boxRedraw = 1; });
  const wait = setInterval(() => { const inv = window.UI545 && UI545.inv; if (!inv || typeof inv.overlay !== 'function') return; clearInterval(wait); const o0 = inv.overlay; inv.overlay = function (item, o) { const r = o0.apply(this, arguments);
    if (item && item.disc && o && o.reward) { const d = [...D.querySelectorAll('dialog.iv-full-view[open]')].pop(); if (d) { d.dataset.boxRise = ''; if (!W_.boxFreeze) { W_.boxFreeze = performance.now(); const t = setInterval(() => { if (D.querySelector('dialog[data-box-rise][open]')) return; clearInterval(t); W_.boxHeld = (W_.boxHeld || 0) + performance.now() - W_.boxFreeze; W_.boxFreeze = 0; }, 60); } } } return r; }; }, 200);
})();
