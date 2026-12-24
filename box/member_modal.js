/* 12/24 11:25 서인님 「3층 루프탑은 회원만 입장할 수 있다고 나오게」 — 피그마 08 · Membership / 3 · 입장 안내 모달 / D · 루프탑 실내 / 에투알이 아닐 때(2178:475 · Modal / Structure 1012:8887 + Membership / Coupon 에투알 2178:129).
   창 · 머리글 · 버튼 = 게임의 공통 모달(ui545 cine-dialog-frame · cine-btn). 쿠폰과 도장만 여기서. 회원 조건을 모두 채우면 열어 주는 규칙은 아직 없음(안내만) */
window.boxMember = (() => {
  const J = k => { try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v.length : Object.keys(v || {}).length; } catch (e) { return 0; } }, P = 'models/member/';
  /* 도장: [그림, 이름, 목표, 지금 수]. 간식 구매 · 영화 관람 · 방문 횟수는 게임에 세는 기록이 없어 0 */
  const rows = () => [['friend', '친구', 5, J('aic.friends')], ['film', '영화 카드', 5, J('aic.cards')], ['snack', '간식 구매', 5, 0], ['exp', '경험 카드', 1, J('aic.discover')], ['watch', '영화 관람', 1, 0], ['visit', '방문 횟수', 3, 0]];
  const css = `#boxMember .bm-card{position:relative;box-sizing:border-box;width:100%;padding:26px 20px 24px;border-radius:19px;background:#661f2d;color:#ffe8b7;display:flex;flex-direction:column;align-items:center;gap:12px}
#boxMember .bm-card::before,#boxMember .bm-card::after{content:"";position:absolute;pointer-events:none}
#boxMember .bm-card::before{inset:8px;border:.5px solid rgba(255,232,183,.8);border-radius:12px}#boxMember .bm-card::after{inset:12px;border:.75px solid rgba(255,232,183,.52);border-radius:9px}
#boxMember .bm-name{height:42px;margin:12px 0;display:block}#boxMember .bm-cut{align-self:stretch;height:0;border:0;border-top:.5px solid rgba(229,218,202,.45);margin:0}
#boxMember .bm-lead{margin:0;font-size:14px;line-height:22px;font-weight:500;text-align:center;word-break:keep-all}
#boxMember .bm-grid{list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,76px);column-gap:26px;row-gap:20px;justify-content:center}
#boxMember .bm-grid li{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;line-height:14px;color:#f5ebdf;white-space:nowrap}#boxMember .bm-grid img{width:76px;height:76px;display:block}#boxMember .bm-grid span{display:block;text-align:center}
@media (max-width:400px){#boxMember .bm-grid{column-gap:16px}}`;
  let dlg = null;
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  function show() { if (dlg) return; const st = E('style'); st.textContent = css; const d = dlg = E('dialog', 'cine-dialog-frame'); d.id = 'boxMember'; d.dataset.cinePattern = 'general'; d.setAttribute('aria-labelledby', 'bmT');
    const head = E('header', 'cine-dialog-header'), hd = E('div', 'cine-dialog-heading'), t = E('h2', 'cine-dialog-title', '에투알 회원 카드를 보여 주세요'); t.id = 'bmT'; hd.append(t, E('p', 'cine-dialog-description', '에투알 회원부터 입장할 수 있어요.'));
    const x = E('button', 'cine-icon-hit'); x.type = 'button'; x.setAttribute('aria-label', '닫기'); x.innerHTML = '<span class="cine-icon-btn" data-style="plain" data-size="32" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m18 6-12 12M6 6l12 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'; head.append(hd, x);
    const body = E('div', 'cine-dialog-body'), card = E('div', 'bm-card'), nm = E('img', 'bm-name'); nm.src = P + 'etoile.webp'; nm.alt = 'Étoile'; const ul = E('ul', 'bm-grid');
    rows().forEach(([k, n, goal, now]) => { const li = E('li'), im = E('img'), s = E('span'); now = Math.min(now, goal); im.src = P + k + (now >= goal ? '_on' : '_off') + '.webp'; im.alt = ''; s.append(E('span', '', n), E('span', '', now + ' / ' + goal)); li.append(im, s); ul.append(li); });
    card.append(nm, E('hr', 'bm-cut'), E('p', 'bm-lead', '다음 미션을 완료하고 에투알 회원이 되세요.'), ul); body.append(card);
    const foot = E('footer', 'cine-dialog-footer'), ok = E('button', 'cine-btn pri', '확인'); ok.type = 'button'; ok.dataset.size = 'xlarge'; ok.dataset.style = 'primary'; foot.append(ok); d.append(st, head, body, foot); document.body.append(d);
    const close = () => { if (!dlg) return; dlg = null; try { d.close(); } catch (e) {} d.remove(); }; x.onclick = ok.onclick = close; d.addEventListener('cancel', e => { e.preventDefault(); close(); }); d.addEventListener('pointerdown', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); } }); d.showModal(); ok.focus({ preventScroll: true }); }
  return { show, rows, get open() { return !!dlg; } };
})();
