/* 12/24 11:25 서인님 「3층 루프탑은 회원만 입장할 수 있다고 나오게」 — 피그마 08 · Membership / 3 · 입장 안내 모달 / D · 루프탑 실내 / 에투알이 아닐 때(2178:475 · Modal / Structure 1012:8887 + Membership / Coupon 에투알 2178:129).
   창 · 머리글 · 버튼 = 게임의 공통 모달(ui545 cine-dialog-frame · cine-btn). 쿠폰과 도장만 여기서. 회원 조건을 모두 채우면 열어 주는 규칙은 아직 없음(안내만) */
window.boxMember = (() => {
  const J = k => { try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v.length : Object.keys(v || {}).length; } catch (e) { return 0; } }, P = 'models/member/';
  /* 12/25 05:45 서인님 「살롱도 기존 등급제 적용」: 살롱 = 랑데부 회원(친구 1 · 영화 카드 1 · 간식 구매 1, 노션 「멤버십 회원 등급과 공간 입장」 1번 표). 문구 = 5번 표, 쿠폰 = 피그마 2178:53.
     간식 누적 = aic.snackbuys(매점 · 카페에서 주문한 개수). 기록이 생기기 전에 산 것은 모은 포장지 수 · 가방에 있는 수로 대신 인정. 한 번 오른 등급은 내려가지 않음(aic.rank) */
  const num = k => { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } }, setN = (k, v) => { try { localStorage.setItem(k, String(v)); } catch (e) {} };
  const snacks = () => { let w = 0, h = 0; try { w = Object.values(qa121Api.get()).reduce((a, b) => a + (+b || 0), 0); } catch (e) {} try { h = HELD.filter(x => !x.gift && !isFlower(x.k)).length; } catch (e) {} return Math.max(num('aic.snackbuys'), w, h); };
  const bought = n => setN('aic.snackbuys', snacks() + n), rdv = () => [['friend', '친구', 1, J('aic.friends')], ['film', '영화 카드', 1, J('aic.cards')], ['snack', '간식 구매', 1, snacks()]];
  const full = () => rdv().every(r => r[3] >= r[2]);
  /* 도장: [그림, 이름, 목표, 지금 수]. 영화 관람 · 방문 횟수는 게임에 세는 기록이 없어 0 */
  const rows = () => [['friend', '친구', 5, J('aic.friends')], ['film', '영화 카드', 5, J('aic.cards')], ['snack', '간식 구매', 5, snacks()], ['exp', '경험 카드', 1, J('aic.discover')], ['watch', '영화 관람', 1, 0], ['visit', '방문 횟수', 3, 0]];
  const css = `#boxMember .bm-card{position:relative;box-sizing:border-box;width:100%;padding:26px 20px 36px;/* 12/25 02:04 서인님: 외곽 라인 삭제 · 하단 여백 +12 */border-radius:19px;background:#661f2d;color:#ffe8b7;display:flex;flex-direction:column;align-items:center;gap:12px}
#boxMember .bm-name{height:42px;margin:12px 0;display:block}#boxMember .bm-cut{align-self:stretch;height:0;border:0;border-top:.5px solid rgba(229,218,202,.45);margin:0}
#boxMember .bm-lead{margin:0;font-size:14px;line-height:22px;font-weight:500;text-align:center;word-break:keep-all}
#boxMember .bm-grid{list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,76px);column-gap:26px;row-gap:20px;justify-content:center}
#boxMember .bm-grid li{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;line-height:14px;color:#f5ebdf;white-space:nowrap}#boxMember .bm-grid img{width:76px;height:76px;display:block}#boxMember .bm-grid span{display:block;text-align:center}
#boxMember .bm-card[data-g="rdv"]{background:#faf5ea;color:#661f2d}#boxMember .bm-card[data-g="rdv"] .bm-cut{border-top-color:#542932}#boxMember .bm-card[data-g="rdv"] .bm-grid li{color:#661f2d}
@media (max-width:400px){#boxMember .bm-grid{column-gap:16px}}`;
  let dlg = null;
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  function show(kind, go) { if (dlg) return; const R = kind === 'rdv', done = R && !!go;  const st = E('style'); st.textContent = css; const d = dlg = E('dialog', 'cine-dialog-frame'); d.id = 'boxMember'; d.dataset.cinePattern = 'general'; d.setAttribute('aria-labelledby', 'bmT');
    const head = E('header', 'cine-dialog-header'), hd = E('div', 'cine-dialog-heading'), t = E('h2', 'cine-dialog-title', done ? '랑데부 회원이 되셨어요' : R ? '멤버십 회원만 들어갈 수 있어요' : '에투알 회원 카드만 입장할 수 있어요'); t.id = 'bmT'; hd.append(t, E('p', 'cine-dialog-description', done ? '이제 살롱에 들어갈 수 있어요.' : R ? '세 가지를 하나씩 모으면 살롱이 열려요.' : '에투알 회원부터 입장할 수 있어요.'));
    const x = E('button', 'cine-icon-hit'); x.type = 'button'; x.setAttribute('aria-label', '닫기'); x.innerHTML = '<span class="cine-icon-btn" data-style="plain" data-size="32" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m18 6-12 12M6 6l12 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'; head.append(hd, x);
    const body = E('div', 'cine-dialog-body'), card = E('div', 'bm-card'), nm = E('img', 'bm-name'); nm.src = P + (R ? 'rendezvous.webp' : 'etoile.webp'); nm.alt = R ? 'Rendez-vous' : 'Étoile'; if (R) card.dataset.g = 'rdv'; const ul = E('ul', 'bm-grid');
    (R ? rdv() : rows()).forEach(([k, n, goal, now]) => { const li = E('li'), im = E('img'), s = E('span'); now = Math.min(now, goal); im.src = P + k + (now >= goal ? '_on' : '_off') + '.webp'; im.alt = ''; s.append(E('span', '', n), E('span', '', now + ' / ' + goal)); li.append(im, s); ul.append(li); });
    card.append(nm, E('hr', 'bm-cut'), E('p', 'bm-lead', done ? '미션을 모두 완료했어요.' : '다음 미션을 완료하고 ' + (R ? '랑데부' : '에투알') + ' 회원이 되세요.'), ul); body.append(card);
    const foot = E('footer', 'cine-dialog-footer'), ok = E('button', 'cine-btn pri', done ? '살롱 들어가기' : '확인'); ok.type = 'button'; ok.dataset.size = 'xlarge'; ok.dataset.style = 'primary'; foot.append(ok); d.append(st, head, body, foot); document.body.append(d);
    const close = () => { if (!dlg) return; dlg = null; try { d.close(); } catch (e) {} d.remove(); }; x.onclick = close; ok.onclick = () => { close(); if (done) go(); }; d.addEventListener('cancel', e => { e.preventDefault(); close(); }); d.addEventListener('pointerdown', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); } }); d.showModal(); ok.focus({ preventScroll: true }); }
  /* 살롱 문: 회원이면 바로, 처음 다 모았으면 완성 창 → 들어가기, 아니면 쿠폰 창 */
  const salon = go => { if (window.boxFree || num('aic.rank') >= 1) return true; if (full()) { setN('aic.rank', 1); show('rdv', go); } else show('rdv'); return false; };
  return { show, rows, salon, bought, get open() { return !!dlg; } };
})();
