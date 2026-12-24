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
  const simple = new URLSearchParams(window.location.search).get('coupon') === 'simple';
  // Outline seals share the artwork's 100-unit circular frame.
  const motifs = {
    friend:'M49 30L38 19 7 50 38 81 68 50 56 38 M51 70L62 81 93 50 62 19 32 50 44 62 M44 36L38 30 18 50 38 70 57 50 51 44 M56 64L62 70 82 50 62 30 43 50 49 56',
    film:'M36 79a14 14 0 1 0 28 0a14 14 0 1 0-28 0 M48 79a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M44 73h2m8 0h2M44 85h2m8 0h2 M46 65L41 8M54 65L59 8M41 68L19 19M59 68L81 19M37 73L9 41M63 73L91 41M35 79L10 64M65 79L90 64',
    snack:'M23 29H58M72 29H77L50 58Z M50 58V79L37 83H63L50 79 M32 38H68M54 45L62 35M69 24L73 17 M59 29a6 6 0 1 0 12 0a6 6 0 1 0-12 0',
    exp:'M9 62Q15 51 34 46C58 40 76 28 65 10 M15 74Q19 56 44 50T74 15 M31 88Q28 67 55 60T87 30 M48 92Q40 75 65 69T92 50 M60 91Q51 79 73 76L84 72 M17 52C13 19 46 11 61 20M31 44Q35 24 56 30',
    watch:'M7 50H93M35 50A15 15 0 0 1 65 50 M50 35V7M43 36L31 12M57 36L69 12M38 41L16 24M62 41L84 24M35 45L9 39M65 45L91 39 M9 57H91M32 66V61H68V66M26 73V67H74V73M21 79V74H79V79M30 82H70',
    visit:'M14 73V50A36 36 0 0 1 86 50V73 M23 82V50A27 27 0 0 1 77 50V82 M18 78H82M26 85H74 M43 12H57L53 27H47Z M48 27Q48 50 28 58Q36 62 33 78 M52 27Q52 50 72 58Q64 62 67 78 M50 43V78 M36 63H64M41 52V78M59 52V78'
  };
  function outline(key, ink) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="'+ink+'" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><circle cx="50" cy="50" r="48"/><circle cx="50" cy="50" r="43" stroke-width="1"/><path d="'+motifs[key]+'"/></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  const css = `
#boxMember .bm-card{
 --paper:#611e30;--ink:#fff1d5;--rule:#e8c68880;--accent:#f2d198;
 color:var(--ink);background:linear-gradient(120deg,#ffffff08,transparent 52%),var(--paper);
 width:100%;box-sizing:border-box;border-radius:18px;flex:none;
 -webkit-mask:radial-gradient(circle at 0 var(--bm-head-height,92px),transparent 7px,#000 8px) left/51% 100% no-repeat,radial-gradient(circle at 100% var(--bm-head-height,92px),transparent 7px,#000 8px) right/51% 100% no-repeat;
 mask:radial-gradient(circle at 0 var(--bm-head-height,92px),transparent 7px,#000 8px) left/51% 100% no-repeat,radial-gradient(circle at 100% var(--bm-head-height,92px),transparent 7px,#000 8px) right/51% 100% no-repeat;
}
#boxMember .bm-card[data-g="rdv"]{--bm-head-height:72px;--paper:#f7efdf;--ink:#501c28;--rule:#783d304f;--accent:#742938}
#boxMember .bm-head{height:var(--bm-head-height,92px);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:7px}
#boxMember .bm-place{display:flex;align-items:center;gap:10px;font:600 10px/14px Georgia,serif;letter-spacing:2px}
#boxMember .bm-place::before,#boxMember .bm-place::after{content:"";width:24px;height:1px;background:var(--rule)}
#boxMember .bm-name{height:36px;max-width:80%;object-fit:contain}
#boxMember .bm-grid{list-style:none;margin:0 14px;padding:20px 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 4px;border-top:1px dashed var(--rule)}
#boxMember .bm-grid li{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:13px;line-height:18px;font-weight:500;text-align:center;word-break:keep-all}
#boxMember .bm-grid img{display:block;width:min(76%,68px);aspect-ratio:1;margin-bottom:3px}
#boxMember .bm-grid li:not(.bm-done) img{opacity:.51;filter:grayscale(.65)}
#boxMember .bm-card:not(.bm-simple) .bm-grid li:not(.bm-done) img{opacity:.52;filter:none}
#boxMember .bm-status{font-size:12px;line-height:20px;font-variant-numeric:tabular-nums;opacity:.84}
#boxMember .bm-done .bm-status{color:var(--paper);background:var(--accent);padding:0 8px;border-radius:20px;opacity:1}
/* Optional compact edition: lettering, original seals and counts. */
#boxMember .bm-card.bm-simple{background:var(--paper);-webkit-mask:none;mask:none;border-radius:16px}
#boxMember .bm-simple .bm-head{height:auto;padding:24px 0 20px}
#boxMember .bm-simple .bm-name{height:32px}
#boxMember .bm-simple .bm-grid{border:0;padding:0 0 24px;row-gap:20px}
#boxMember .bm-simple .bm-grid img{width:min(72%,60px);margin-bottom:6px}
#boxMember .bm-simple .bm-grid li{gap:2px}
#boxMember .bm-simple .bm-done .bm-status{background:none;color:var(--accent);padding:0;font-weight:600}
@media(max-width:360px){#boxMember .bm-grid{margin:0 10px}#boxMember .bm-grid li{font-size:12px}}
`;
  let dlg = null;
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  function show(kind, go) { if (dlg) return; const R = kind === 'rdv', done = R && !!go;  const st = E('style'); st.textContent = css; const d = dlg = E('dialog', 'cine-dialog-frame'); d.id = 'boxMember'; d.dataset.cinePattern = 'general'; d.setAttribute('aria-labelledby', 'bmT');
    const head = E('header', 'cine-dialog-header'), hd = E('div', 'cine-dialog-heading'), t = E('h2', 'cine-dialog-title', done ? '랑데부 회원이 되셨어요' : R ? '랑데부 회원 전용 공간' : '루프탑 입장 안내'); t.id = 'bmT'; hd.append(t, E('p', 'cine-dialog-description', done ? '이제 살롱에 들어갈 수 있어요.' : R ? '세 가지 미션을 마치면 랑데부 회원이 돼요.' : '루프탑은 에투알 회원 전용 공간이에요.'));
    const x = E('button', 'cine-icon-hit'); x.type = 'button'; x.setAttribute('aria-label', '닫기'); x.innerHTML = '<span class="cine-icon-btn" data-style="plain" data-size="32" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m18 6-12 12M6 6l12 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'; head.append(hd, x);
    const body = E('div', 'cine-dialog-body'), card = E('div', 'bm-card'), nm = E('img', 'bm-name'); nm.src = P + (R ? 'rendezvous.webp' : 'etoile.webp'); nm.alt = R ? 'Rendez-vous' : 'Étoile'; if (R) card.dataset.g = 'rdv'; const ul = E('ul', 'bm-grid');
    const entries = R ? rdv() : rows();
    const banner = E('div','bm-head');
    if (simple) { card.classList.add('bm-simple'); banner.append(nm); }
    else if (R) banner.append(nm);
    else banner.append(E('span','bm-place','LE TOIT'), nm);
    let count = 0;
    entries.forEach(([k, n, goal, value]) => {
      const li = E('li'), im = E('img'), now = Math.min(value,goal), complete = now >= goal;
      const pending = (k === 'watch' || k === 'visit') && !now;
      if (complete) { li.className = 'bm-done'; count++; }
      im.src = complete || simple ? P + k + (complete ? '_on' : '_off') + '.webp' : outline(k, R ? '#742938' : '#f2d198'); im.alt = '';
      const status = E('span','bm-status',complete ? '✓ 완료' : pending ? '집계 전' : now + ' / ' + goal);
      li.append(im,E('span','',pending ? n + ' ' + goal + '회' : n),status);
      ul.append(li);
    });
    card.append(banner,ul);
    ul.setAttribute('aria-label', count === entries.length ? '모든 미션 완료' : '미션 ' + count + ' / ' + entries.length + ' 완료');
    body.append(card);
    const foot = E('footer', 'cine-dialog-footer'), ok = E('button', 'cine-btn pri', done ? '살롱 들어가기' : '확인'); ok.type = 'button'; ok.dataset.size = 'xlarge'; ok.dataset.style = 'primary'; foot.append(ok); d.append(st, head, body, foot); document.body.append(d);
    const close = () => { if (!dlg) return; dlg = null; try { d.close(); } catch (e) {} d.remove(); }; x.onclick = close; ok.onclick = () => { close(); if (done) go(); }; d.addEventListener('cancel', e => { e.preventDefault(); close(); }); d.addEventListener('pointerdown', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); } }); d.showModal(); ok.focus({ preventScroll: true }); }
  /* 살롱 문: 회원이면 바로, 처음 다 모았으면 완성 창 → 들어가기, 아니면 쿠폰 창 */
  const salon = go => { if (window.boxFree || num('aic.rank') >= 1) return true; if (full()) { setN('aic.rank', 1); show('rdv', go); } else show('rdv'); return false; };
  return { show, rows, salon, bought, get open() { return !!dlg; } };
})();
