/* 12/26 04:35 서인님 「내 게임 아이디는 모든 장소 열기」(노션 154): 저장된 게임 아이디가 맞으면 상영관(닫힌 관 포함) · 살롱 · 3층을 조건 없이 통과. 아이디는 그대로 적지 않고 숫자로 비교, 비밀번호는 쓰지 않음 */
(() => { let on = false; const key = s => { let v = 2166136261; for (const c of 'cine:' + s) v = Math.imul(v ^ c.charCodeAt(0), 16777619) >>> 0; return v; };
  Object.defineProperty(window, 'boxFree', { configurable: true, get: () => { if (on) return true; try { const a = JSON.parse(localStorage.getItem('aic.acct') || 'null'); return !!a && key(String(a.id || '').toLowerCase()) === 213878787; } catch (e) { return false; } }, set: v => { on = !!v; } }); })();
/* 12/24 11:25 서인님 「3층 루프탑은 회원만 입장할 수 있다고 나오게」 — 피그마 08 · Membership / 3 · 입장 안내 모달 / D · 루프탑 실내 / 에투알이 아닐 때(2178:475 · Modal / Structure 1012:8887 + Membership / Coupon 에투알 2178:129).
   창 · 머리글 · 버튼 = 게임의 공통 모달(ui545 cine-dialog-frame · cine-btn). 쿠폰과 도장만 여기서. 회원 조건을 모두 채우면 열어 주는 규칙은 아직 없음(안내만) */
window.boxMember = (() => {
  const J = k => { try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v.length : Object.keys(v || {}).length; } catch (e) { return 0; } }, P = 'models/member/';
  /* 12/25 05:45 서인님 「살롱도 기존 등급제 적용」: 살롱 = 랑데부 회원(상영관 입장 · 간식 구매 · NPC 대화 각 1회, 노션 「멤버십 회원 등급과 공간 입장」 1번 표). 문구 = 5번 표, 쿠폰 = 피그마 2178:53.
     간식 누적 = aic.snackbuys(매점 · 카페에서 주문한 개수). 기록이 생기기 전에 산 것은 모은 포장지 수 · 가방에 있는 수로 대신 인정. 한 번 오른 등급은 내려가지 않음(aic.rank) */
  const rec = k => window.boxRecord ? boxRecord[k]() : 0; /* 12/25 17:07: 영화 카드 = 좋아하는 + 보고 싶은 영화(같은 영화는 한 번), 관람 = 펀칭한 티켓, 방문 = 들어온 날의 수(collect.js) */
  const num = k => { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } }, setN = (k, v) => { try { localStorage.setItem(k, String(v)); } catch (e) {} };
  const snacks = () => { let w = 0, h = 0; try { w = Object.values(qa121Api.get()).reduce((a, b) => a + (+b || 0), 0); } catch (e) {} try { h = HELD.filter(x => !x.gift && !isFlower(x.k)).length; } catch (e) {} return Math.max(num('aic.snackbuys'), w, h); };
  const bought = n => setN('aic.snackbuys', snacks() + n);
  const entered = hall => { if (+hall >= 1 && +hall <= 6 && !num('aic.salonEntry')) setN('aic.salonEntry', 1); };
  const talked = () => {
    try { return Number(Object.values(JSON.parse(localStorage.getItem('aic.meet') || '{}')).some(r => r && r.salonTalk === 1)); }
    catch (_) { return 0; }
  };
  const rdv = () => [
    ['entry', '영화관 입장', 1, num('aic.salonEntry')],
    ['snack', '간식 구매', 1, num('aic.snackbuys')],
    ['talk', 'NPC와 대화하기', 1, talked()]
  ];
  const full = () => rdv().every(r => r[3] >= r[2]);
  /* 도장: [그림, 이름, 목표, 지금 수]. 영화 관람 · 방문 횟수 = collect.js 의 기록 */
  const rows = () => [['friend', '친구', 5, J('aic.friends')], ['film', '영화 카드', 5, rec('film')], ['snack', '간식 구매', 5, snacks()], ['exp', '경험 카드', 1, J('aic.discover')], ['watch', '영화 관람', 1, rec('watch')], ['visit', '방문 횟수', 3, rec('visit')]];
  const simple = new URLSearchParams(window.location.search).get('coupon') === 'simple';
  // Outline seals share the artwork's 100-unit circular frame.
  const motifs = {
    entry:'M24 74H76 M29 73V27H71V73 M36 72V34H64V72 M50 34V72 M44 53V59 M56 53V59 M42 20H58',
    talk:'M33 61H28Q21 61 21 54V34Q21 27 28 27H62Q69 27 69 34V54Q69 61 62 61H45L33 71Z M76 41Q80 42 80 48V63Q80 69 73 69H69V77L58 69H51 M34 44H35 M44 44H45 M54 44H55',
    friend:'M50 39L39 28 17 50 39 72 61 50 55 44 M50 61L61 72 83 50 61 28 39 50 45 56',
    film:'M38 68a12 12 0 1 0 24 0 12 12 0 1 0-24 0 M50 65a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M39 60L16 39M44 54L33 22M56 54L67 22M61 60L84 39',
    snack:'M24 34H57M70 34H76L50 60Z M50 60V77M38 77H62 M63 29a5 5 0 1 0 0 10 5 5 0 1 0 0-10 M66 29L72 20',
    exp:'M24 50Q33 23 58 30 M19 66C28 41 60 54 68 23 M32 77C40 49 73 63 81 34 M42 70Q65 77 76 50',
    watch:'M17 50H83 M35 50a15 15 0 0 1 30 0 M50 28V18M34 34L27 26M66 34L73 26 M35 61H65 M27 71H73',
    visit:'M25 76V48a25 25 0 0 1 50 0V76 M20 76H80 M50 23Q50 46 32 56Q40 63 38 76 M50 23Q50 46 68 56Q60 63 62 76'
  };
  function outline(key, ink) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="'+ink+'" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><circle cx="50" cy="50" r="48"/><path d="'+motifs[key]+'"/></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  function missionSeal(key, complete) {
    if (!complete) return outline(key, '#742938');
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#5c1d26"/><circle cx="50" cy="50" r="45" stroke="#d5b078" stroke-width="2" fill="none"/><path fill="none" stroke="#f2d198" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" d="'+motifs[key]+'"/></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
  const css = `
:is(#boxMember,#boxMemberCard) .bm-card{
 --paper:#611e30;--ink:#fff1d5;--rule:#e8c68880;--accent:#f2d198;
 color:var(--ink);background:linear-gradient(120deg,#ffffff08,transparent 52%),var(--paper);
 width:100%;box-sizing:border-box;border-radius:18px;flex:none;
 -webkit-mask:radial-gradient(circle at 0 var(--bm-head-height,92px),transparent 7px,#000 8px) left/51% 100% no-repeat,radial-gradient(circle at 100% var(--bm-head-height,92px),transparent 7px,#000 8px) right/51% 100% no-repeat;
 mask:radial-gradient(circle at 0 var(--bm-head-height,92px),transparent 7px,#000 8px) left/51% 100% no-repeat,radial-gradient(circle at 100% var(--bm-head-height,92px),transparent 7px,#000 8px) right/51% 100% no-repeat;
}
:is(#boxMember,#boxMemberCard) .bm-card[data-g="rdv"]{--bm-head-height:72px;--paper:#f7efdf;--ink:#501c28;--rule:#783d304f;--accent:#742938}
:is(#boxMember,#boxMemberCard) .bm-head{height:var(--bm-head-height,92px);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:7px}
:is(#boxMember,#boxMemberCard) .bm-place{display:flex;align-items:center;gap:10px;font:600 10px/14px Georgia,serif;letter-spacing:2px}
:is(#boxMember,#boxMemberCard) .bm-place::before,:is(#boxMember,#boxMemberCard) .bm-place::after{content:"";width:24px;height:1px;background:var(--rule)}
:is(#boxMember,#boxMemberCard) .bm-name{height:36px;max-width:80%;object-fit:contain}
:is(#boxMember,#boxMemberCard) .bm-grid{list-style:none;margin:0 14px;padding:20px 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 4px;border-top:1px dashed var(--rule)}
:is(#boxMember,#boxMemberCard) .bm-grid li{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:13px;line-height:18px;font-weight:500;text-align:center;word-break:keep-all}
:is(#boxMember,#boxMemberCard) .bm-grid img{display:block;width:min(76%,68px);aspect-ratio:1;margin-bottom:3px}
:is(#boxMember,#boxMemberCard) .bm-grid li:not(.bm-done) img{opacity:.51;filter:grayscale(.65)}
:is(#boxMember,#boxMemberCard) .bm-card:not(.bm-simple) .bm-grid li:not(.bm-done) img{opacity:.32;filter:none}
:is(#boxMember,#boxMemberCard) .bm-status{font-size:12px;line-height:20px;font-variant-numeric:tabular-nums;opacity:.84}
:is(#boxMember,#boxMemberCard) .bm-done .bm-status{color:var(--paper);background:var(--accent);padding:0 8px;border-radius:20px;opacity:1}
/* Optional compact edition: lettering, original seals and counts. */
:is(#boxMember,#boxMemberCard) .bm-card.bm-simple{background:var(--paper);-webkit-mask:none;mask:none;border-radius:16px}
:is(#boxMember,#boxMemberCard) .bm-simple .bm-head{height:auto;padding:24px 0 20px}
:is(#boxMember,#boxMemberCard) .bm-simple .bm-name{height:32px}
:is(#boxMember,#boxMemberCard) .bm-simple .bm-grid{border:0;padding:0 0 24px;row-gap:20px}
:is(#boxMember,#boxMemberCard) .bm-simple .bm-grid img{width:min(72%,60px);margin-bottom:6px}
:is(#boxMember,#boxMemberCard) .bm-simple .bm-grid li{gap:2px}
:is(#boxMember,#boxMemberCard) .bm-simple .bm-done .bm-status{background:none;color:var(--accent);padding:0;font-weight:600}
@media(max-width:360px){:is(#boxMember,#boxMemberCard) .bm-grid{margin:0 10px}:is(#boxMember,#boxMemberCard) .bm-grid li{font-size:12px}}
`;
  let dlg = null;
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  /* 쿠폰 한 장(안내 창 · 수첩 「내 정보」 공용) */
  function coupon(R) {
    const card = E('div', 'bm-card'), nm = E('img', 'bm-name'); nm.src = P + (R ? 'rendezvous.webp' : 'etoile.webp'); nm.alt = R ? 'Rendez-vous' : 'Étoile'; if (R) card.dataset.g = 'rdv'; const ul = E('ul', 'bm-grid');
    const entries = R ? rdv() : rows();
    const banner = E('div','bm-head');
    if (simple) { card.classList.add('bm-simple'); banner.append(nm); }
    else if (R) banner.append(nm);
    else banner.append(E('span','bm-place','LE TOIT'), nm);
    let count = 0;
    entries.forEach(([k, n, goal, value]) => {
      const li = E('li'), im = E('img'), now = Math.min(value,goal), complete = now >= goal;
      const pending = false;
      if (complete) { li.className = 'bm-done'; count++; }
      im.src = R && k !== 'snack' ? missionSeal(k,complete) : complete || simple ? P + k + (complete ? '_on' : '_off') + '.webp' : outline(k, R ? '#742938' : '#f2d198'); im.alt = '';
      const status = E('span','bm-status',complete ? '✓ 완료' : pending ? '집계 전' : now + ' / ' + goal);
      li.append(im,E('span','',pending ? n + ' ' + goal + '회' : n),status);
      ul.append(li);
    });
    card.append(banner,ul);
    return { card, ul, entries, count };
  }
  function show(kind, go) { if (dlg) return; const R = kind === 'rdv', done = (R || kind === 'etoile') && !!go;  const st = E('style'); st.textContent = css; const d = dlg = E('dialog', 'cine-dialog-frame'); d.id = 'boxMember'; d.dataset.cinePattern = 'general'; d.setAttribute('aria-labelledby', 'bmT');
    const head = E('header', 'cine-dialog-header'), hd = E('div', 'cine-dialog-heading'), t = E('h2', 'cine-dialog-title', done && !R ? '에투알 회원이 되셨어요' : done ? '랑데부 회원이 되셨어요' : R ? '랑데부 회원 전용 공간' : '루프탑 입장 안내'); t.id = 'bmT'; hd.append(t, E('p', 'cine-dialog-description', done && !R ? '이제 에투알 회원 메뉴를 주문할 수 있어요.' : done ? '이제 살롱에 들어갈 수 있어요.' : R ? '세 가지 미션을 마치면 랑데부 회원이 돼요.' : '루프탑은 에투알 회원 전용 공간이에요.'));
    const x = E('button', 'cine-icon-hit'); x.type = 'button'; x.setAttribute('aria-label', '닫기'); x.innerHTML = '<span class="cine-icon-btn" data-style="plain" data-size="32" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m18 6-12 12M6 6l12 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'; head.append(hd, x);
    const body = E('div', 'cine-dialog-body'), { card, ul, entries, count } = coupon(R);
    ul.setAttribute('aria-label', count === entries.length ? '모든 미션 완료' : '미션 ' + count + ' / ' + entries.length + ' 완료');
    body.append(card);
    const foot = E('footer', 'cine-dialog-footer'), ok = E('button', 'cine-btn pri', done && R ? '살롱 들어가기' : '확인'); ok.type = 'button'; ok.dataset.size = 'xlarge'; ok.dataset.style = 'primary'; foot.append(ok); d.append(st, head, body, foot); document.body.append(d);
    const close = () => { if (!dlg) return; dlg = null; try { d.close(); } catch (e) {} d.remove(); }; x.onclick = close; ok.onclick = () => { close(); if (done) go(); }; d.addEventListener('cancel', e => { e.preventDefault(); close(); }); d.addEventListener('pointerdown', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); } }); d.showModal(); ok.focus({ preventScroll: true }); }
  /* 살롱 문: 회원이면 바로, 처음 다 모았으면 완성 창 → 들어가기, 아니면 쿠폰 창 */
  const salon = go => { if (window.boxFree || num('aic.rank') >= 1) return true; if (full()) { setN('aic.rank', 1); show('rdv', go); } else show('rdv'); return false; };
  /* 에투알: 여섯 가지를 다 채우면 한 번만 */ const etoile = () => { if (num('aic.rank') >= 2 || dlg || !rows().every(r => r[3] >= r[2])) return; setN('aic.rank', 2); show('etoile', () => {}); };
  const cardFor = () => { const h = E('div'); h.id = 'boxMemberCard'; const st = E('style'); st.textContent = css; const r = num('aic.rank'), c = coupon(r < 1); h.append(st, c.card); return { el: h, rank: r, left: c.entries.length - c.count }; };
  return { cardFor, show, rows, salon, etoile, bought, entered, get open() { return !!dlg; } };
})();
