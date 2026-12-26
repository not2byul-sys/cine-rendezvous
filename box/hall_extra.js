/* 12/27 08:36 서인님: 상영관 스크린 가장자리 아주 약한 비네팅 · 혼자보기 재생 막대(원하는 장면으로 이동) */
(() => {
  const W = window, D = document;
  D.head.insertAdjacentHTML('beforeend', `<style>
#cine::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:3;background:radial-gradient(ellipse 72% 68% at 50% 50%,rgba(0,0,0,0) 62%,rgba(0,0,0,.28) 100%)}
#bxSeek{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(12px,env(safe-area-inset-bottom)) + var(--cine-hud-height,68px) + 14px);z-index:37;display:flex;align-items:center;gap:10px;box-sizing:border-box;width:min(560px,calc(100vw - 32px));height:40px;padding:0 14px;border-radius:20px;background:rgba(20,10,14,.62);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#f5ebdf;font:500 12px/16px var(--type-family-ui);font-variant-numeric:tabular-nums}
#bxSeek[hidden]{display:none}#bxSeek input{flex:1;min-width:0;height:24px;margin:0;accent-color:#e9c178;cursor:pointer}#bxSeek span{flex:none;opacity:.85}
</style>`);
  const bar = D.createElement('div'); bar.id = 'bxSeek'; bar.hidden = true; const a = D.createElement('span'), r = D.createElement('input'), z = D.createElement('span'); r.type = 'range'; r.min = '0'; r.step = '1'; r.setAttribute('aria-label', '재생 위치'); bar.append(a, r, z); D.body.append(bar);
  ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'wheel'].forEach(t => bar.addEventListener(t, e => e.stopPropagation()));
  const mm = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), q = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${q}` : `${m}:${q}`; };
  const on = () => { try { return !!W.boxSolo && curSp && curSc && !CINE_DONE && !W.QA234SEQ && W.me && W.me.userData.seat && yt && yt.getDuration && yt.getDuration() > 0; } catch (e) { return false; } };
  let drag = false;
  r.addEventListener('input', () => { drag = true; a.textContent = mm(+r.value); });
  r.addEventListener('change', () => { drag = false; try { const t = +r.value, now = nowS(); [ODS[curSp.hall], curSc, ytWant].forEach(o => { if (!o) return; const d = o.end - o.start; o.start = now - t; if (d > 0) o.end = o.start + d; }); if (W.QA421P) W.QA421P.t = now; yt.seekTo(t, true); } catch (e) { console.error(e); } });
  setInterval(() => { const v = on(); if (bar.hidden === v) bar.hidden = !v; if (!v || drag) return; try { const d = yt.getDuration(), t = yt.getCurrentTime(); if (+r.max !== Math.floor(d)) r.max = String(Math.floor(d)); r.value = String(Math.floor(t)); a.textContent = mm(t); z.textContent = mm(d); } catch (e) {} }, 500);
})();
