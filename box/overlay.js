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
})();
