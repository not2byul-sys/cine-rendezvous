/* 12/23 09:37 서인님 「응 너가해」: 게임의 가방 창(ui545/inv.js)을 파일 그대로 쓴다. 이 파일은 그 창이 게임 본체에서 받던 정보만 이어 준다.
   창 모양 · 동작은 ui545/inv.js, 간식 이름 · 사진 = world/bag.json(게임 index.html 에서 뽑음), 보유 기록 = 게임과 같은 저장 키(aic.*).
   inv.js 보다 먼저 불러야 한다. */
(() => {
  const D = document, W = window, J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const btn = () => D.querySelector('#ui545 .vc-dock .cine-hud-item[aria-label="가방"]');
  const press = on => btn() && btn().setAttribute('aria-pressed', String(!!on));
  const modal = createCinemaModal({ mount: D.body, onChange: open => { if (!open) press(false); } });
  /* 처음 닫을 때 뜨는 아이디 등록 안내는 아직 안 붙임 → 게임의 「한 번 물어봄」 기록(aic.regAsk.*)이 남지 않게 뺀다 */
  const open = modal.open; modal.open = o => open({ ...o, onClose: o.listPattern === 'inventory' ? undefined : o.onClose });
  const U = W.UI545 = { root: D.getElementById('ui545'), modal, setActive: k => press(k === 'bag'), ticketView: t => ({ hall: t.hall, punched: !!t.punched, punch: t.punch, visitorNo: t.visitorNo, month: t.month, day: t.day, purchasedAt: t.purchasedAt }) };

  W.store = { get: k => J(k, null), set: put };
  W.toast = t => W.__box && W.__box.toast && W.__box.toast(t);
  W.isFlower = k => k === 'rose1' || k === 'rosebouquet' || k === 'openchoc';
  /* 손에 든 것 */
  W.HELD = [];
  const readHeld = () => { W.HELD = (J('aic.heldRestore', null) || J('aic.heldLocal', []) || []).filter(x => x && x.k && !/^pop/.test(x.k)).map(x => ({ k: x.k, left: x.left, gift: x.g ? 1 : undefined })); };
  W.refreshMe = () => { const v = W.HELD.map(x => ({ k: x.k, left: x.left, g: x.gift ? 1 : undefined })); put('aic.heldLocal', v); if (localStorage.getItem('aic.heldRestore')) put('aic.heldRestore', v); };
  W.hudUpd = () => {};
  W.startEat = () => W.toast('먹기는 아직 연결되지 않았어요');
  /* 티켓 = 게임 API.tickets() 규칙: 오늘 산 것 중 상영이 안 끝났거나 펀칭한 것, 문 닫은 2관 제외(읽기만) */
  W.TK = [];
  W.refTK = () => { const n = Date.now() / 1000, d = new Date().setHours(0, 0, 0, 0) / 1000; W.TK = J('aic.tickets', []).filter(x => (x.end > n || x.punched || x.punchX != null || x.punch) && (x.start || 0) >= d && x.end <= d + 86460 && x.hall !== 2); };
  /* 티켓 번호 = 게임 함수 그대로(사용자 고유 ID 로 계산) */
  function cineVisitUid(){try{const o=JSON.parse(localStorage.getItem('aic.acct')||'null'),a=o&&(o.id||o.name||o.nick);if(a)return 'a:'+String(a).replace(/[^\w.@-]/g,'_').slice(0,60)}catch(e){}try{let u=JSON.parse(localStorage.getItem('aic.uid')||'null');if(!u||String(u).length<8){u='u'+Math.random().toString(36).slice(2,12)+Date.now().toString(36);localStorage.setItem('aic.uid',JSON.stringify(u))}return String(u)}catch(e){return null}}
  function cineVisitorNo(){/* 칸반 98 최종(#9 7670843807, 서인님): 사용자 고유 내부 ID(uid)의 결정적 해시 → 8자리 기념번호(앞자리 0 유지). 같은 uid 는 늘 같은 번호, ID 원문은 노출하지 않음, 서버 요청 · DB 없음. 전역 유일 · 순차 아님 */try{const u=cineVisitUid();if(!u)return null;let h1=0x811c9dc5,h2=0x9e3779b9;for(let i=0;i<u.length;i++){const c=u.charCodeAt(i);h1=Math.imul(h1^c,0x01000193)>>>0;h2=Math.imul(h2^c,0x85ebca6b)>>>0;h2=(h2^(h2>>>13))>>>0}return String((h1%10000)*10000+(h2%10000)).padStart(8,'0')}catch(e){return null}}
  W.cineVisitorNo = cineVisitorNo;
  /* 사진 */
  let photos = [];
  const readPhotos = () => { const v = J('aic.photos', []); photos = Array.isArray(v) ? v.filter(p => p && typeof p.src === 'string' && p.src.startsWith('data:image/')) : []; };
  W.qa68List = () => photos; W.qa68Persist = () => put('aic.photos', photos);
  W.qa68Blob = src => { const [h, b] = src.split(','), bin = atob(b), u = Uint8Array.from(bin, c => c.charCodeAt(0)); return new Blob([u], { type: (h.match(/data:([^;]+)/) || [])[1] || 'image/jpeg' }); };
  W.qa68Download = blob => { const a = D.createElement('a'), url = URL.createObjectURL(blob); a.href = url; a.download = 'cine-rendezvous-' + new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '') + (blob.type === 'image/png' ? '.png' : '.jpg'); a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000); };

  const ready = fetch('world/bag.json').then(r => r.json()).then(j => { W.IT = j.names; W.QA287SNACK = Object.fromEntries(Object.entries(j.photos).map(([k, p]) => [k, '../' + p])); });
  btn().onclick = () => ready.then(() => { readHeld(); readPhotos(); U.inv.open('bag', null); });
})();
