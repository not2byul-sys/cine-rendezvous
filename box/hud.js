/* 12/23 06:30 게임의 버튼·메뉴를 회색 공간에도 — 게임의 ui545 부품(CSS·proto.js)을 그대로 읽어 쓴다. 게임 파일은 고치지 않는다.
   아래 조립 순서는 ui545/app.js(HUD: 로비)와 같다. 1단계: 버튼 모양·자리, 채널 목록 열기, 음악 버튼 켜짐 표시. 메뉴 창은 다음 단계. */
(() => {
  const D = document, E = (t, c) => { const n = D.createElement(t); if (c) n.className = c; return n; };
  const assets = window.CINEMA_HUD_ASSETS || {};
  for (const k of ['chevron', 'music', 'mute', 'help', 'settings']) {
    const a = assets[k];
    if (a?.startsWith('data:image/svg+xml;base64,')) assets[k] = 'data:image/svg+xml;base64,' + btoa(atob(a.split(',')[1]).replace(/stroke-width="[^"]+"/g, 'stroke-width="1.33"'));
  }
  const root = E('div'); root.id = 'ui545'; root.dataset.hide = 'false'; D.body.appendChild(root);
  let hud;
  hud = createCinemaHUD(root, { channels: ['01', '02', '03', '04', '05'], capacity: 30, onAction: (key, v) => {
    if (key === 'channel-select') hud.setChannel('로비 ' + v);
    if (key === 'music') hud.setPressed('music', music.getAttribute('aria-pressed') !== 'true');
  } });
  const base = hud.element, dock = base.querySelector('.vc-dock'), sys = base.querySelector('.vc-system'), chan = base.querySelector('.vc-channel');
  sys.querySelector('[data-action=help]')?.remove();
  sys.querySelectorAll('button').forEach(b => b.classList.add('cine-hud-glass-control'));
  const music = sys.querySelector('[data-action=music]');
  const tools = E('div', 'vc-lobby-tools'); chan.before(tools); tools.append(chan);
  sys.querySelector('[data-action=settings]').before(music);
  sys.querySelector('[data-action=mute]').hidden = true;
  base.querySelector('.vc-action')?.remove(); base.querySelector('.vc-toast')?.remove();
  const donate = E('button', 'vc-glass cine-hud-glass-control cine-donate-btn'); donate.type = 'button';
  donate.title = '극장 운영 기금 보태기'; donate.setAttribute('aria-label', donate.title);
  donate.innerHTML = '<span class="cine-donate-btn__icon" aria-hidden="true">🎞️</span>'; sys.prepend(donate);
  hud.setChannel('로비 01');
  dock.replaceChildren(...[['bag', '가방'], ['notebook', '수집함'], ['diary', '수첩'], ['film', '상영작'], ['character', '캐릭터'], ['camera', '카메라']].map(([icon, label]) => {
    const n = E('button', 'cine-hud-item'); n.type = 'button'; n.setAttribute('aria-label', label); n.setAttribute('aria-pressed', 'false');
    n.append(window.cinemaDockIcon(icon)); const s = E('span'); s.textContent = label; n.append(s); return n;
  }));
})();

let gameP; const gameSrc = () => gameP || (gameP = fetch('../index.html').then(r => r.text()));
/* 1단계: 퀵메뉴 · 설정 · 후원 창 연결 — 게임이 이 브라우저에 저장한 값(localStorage aic.*)을 읽어 보여 준다. 3D 코드는 건드리지 않는다. */
(() => {
  const D = document, E = (t, c, x) => { const n = D.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const modal = createCinemaModal({ mount: D.body }), isOpen = () => !!D.querySelector('dialog[open]');
  const stack = () => E('div', 'cine-content-stack'), empty = t => E('p', 'cine-content-description__body', t);
  const grid = () => { const g = E('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--spacing-8)'; return g; };
  const img = (src, alt) => { const i = E('img'); i.src = src; i.alt = alt || ''; i.style.cssText = 'width:100%;border-radius:var(--radius-8)'; return i; };
  const section = (title, body) => { const s = E('div', 'cine-content-section'); if (title) s.append(E('h3', '', title)); s.append(body); return s; };
  const list = (rows, none) => { if (!rows.length) return empty(none); const u = E('div', 'cine-content-stack'); rows.forEach(r => u.append(E('p', 'cine-content-description__body', r))); return u; };
  const name = x => typeof x === 'string' ? x : (x && (x.nm || x.n || x.name || x.title)) || '';

  /* 입력 차단: 창이 열려 있는 동안 3D 이동 · 드래그 · 클릭 · 키 입력이 월드로 가지 않게 한다 (Esc는 창 닫기) */
  for (const t of ['pointerdown', 'pointermove', 'pointerup', 'click', 'wheel', 'touchstart', 'touchmove'])
    addEventListener(t, e => { if (isOpen()) e.stopImmediatePropagation(); }, true);
  addEventListener('keydown', e => { if (isOpen() && e.key !== 'Escape') e.stopImmediatePropagation(); }, true);

  const show = (title, content, extra) => modal.open({ listPattern: 'content', title, content, buttons: [], ...extra });

  const bag = () => {
    const c = stack(), held = J('aic.heldLocal', []), tk = J('aic.tickets', []), ph = J('aic.photos', []).filter(p => p && /^data:image\//.test(p.src || ''));
    c.append(section('손에 든 것', list(held.map(h => h.k + (h.gift ? ' (선물)' : '')), '간식·꽃이 없어요.')));
    c.append(section('티켓', list(tk.map(t => (t.title || t.film || t.id || '티켓') + (t.punched ? ' · 사용함' : '')), '티켓이 없어요.')));
    const g = grid(); ph.forEach(p => g.append(img(p.src, '사진'))); c.append(section('사진', ph.length ? g : empty('찍은 사진이 없어요.')));
    show('가방', c);
  };
  const collection = () => {
    const c = stack(), keeps = J('aic.keeps', []), wraps = J('aic.wraps', {}), disc = J('aic.discover', []);
    c.append(section('발견', list((Array.isArray(disc) ? disc : Object.keys(disc)).map(name).filter(Boolean), '아직 발견한 것이 없어요.')));
    c.append(section('소품', list([...keeps.map(k => name(k) + (k.from ? ' · ' + k.from : '')), ...Object.entries(wraps).filter(([, n]) => n > 0).map(([k, n]) => '포장지 ' + k + ' ×' + n)], '모은 소품이 없어요.')));
    show('수집함', c);
  };
  const diary = () => {
    const c = stack(), cards = J('aic.cards', []).filter(x => x && typeof x.src === 'string'), memos = J('aic.memos', []), fav = J('aic.cinefav', []), wish = J('aic.cinewish', []);
    const g = grid(); cards.forEach(x => g.append(img(x.src, x.n))); c.append(section('카드', cards.length ? g : empty('모은 카드가 없어요.')));
    c.append(section('씨네필', list([...(Array.isArray(fav) ? fav : []).map(x => '♥ ' + name(x)), ...(Array.isArray(wish) ? wish : []).map(x => '☆ ' + name(x))].filter(s => s.length > 2), '아직 적은 영화가 없어요.')));
    c.append(section('소문', list(memos.slice().reverse().map(m => (m.kind ? m.kind + ' · ' : '') + m.t), 'NPC에게 말을 걸면 들은 소문과 힌트가 적혀요.')));
    show('수첩', c);
  };
  let cfgP; const halls = () => cfgP || (cfgP = gameSrc().then(t => { const m = t.match(/<script id="config">([\s\S]*?)<\/script>/); return new Function(m[1] + ';return CONFIG')().HALLS; }));
  const films = async () => {
    const c = stack(); show('상영작', c);
    try {
      (await halls()).forEach(h => h.films.forEach(f => { const s = E('div', 'cine-content-section'); s.append(E('h3', '', h.name + ' · ' + f.title)); [f.credit, f.syn, f.source].filter(Boolean).forEach(t => s.append(empty(t))); if (f.thumb) s.prepend(img('../' + f.thumb, f.title)); c.append(s); }));
    } catch (e) { c.append(empty('상영작을 불러오지 못했어요.')); }
  };
  const character = () => {
    const c = stack(), nick = (localStorage.getItem('aic.nick') || '').trim(), look = localStorage.getItem('aic.look'), favs = J('aic.favlooks', []);
    c.append(section('내 캐릭터', list([nick ? '이름: ' + nick : '이름이 아직 없어요.', look ? '저장된 모습이 있어요.' : '기본 모습이에요.', '찜한 모습 ' + (Array.isArray(favs) ? favs.length : 0) + '개'], '')));
    show('캐릭터', c);
  };
  const camera = () => {
    const shot = window.__box && window.__box.shot && window.__box.shot();
    if (!shot) { show('카메라', empty('사진을 찍지 못했어요.')); return; }
    const c = stack(); c.append(img(shot, '찍은 사진'));
    show('카메라', c, { buttons: [{ label: '닫기', cancel: true }, { label: '가방에 넣기', primary: true, onClick: () => {
      const L = J('aic.photos', []); if (L.length >= 10) throw new Error('사진은 10장까지 넣을 수 있어요. 가방에서 먼저 정리해 주세요.');
      L.push({ src: shot, t: Date.now() }); try { localStorage.setItem('aic.photos', JSON.stringify(L)); } catch (e) { throw new Error('저장 공간이 부족해요.'); }
    } }] });
  };
  const donate = () => {
    const b = E('div', 'cine-donate'); b.append(E('p', 'cine-donate__lead', '보내 주신 마음, 감사히 받겠습니다. 🎞️'));
    const card = E('div', 'cine-donate__card'); card.append(img('../media/donate/kakaopay-qr.svg', '카카오페이 송금 QR'), E('span', '', '씨네 랑데부')); b.append(card, E('p', 'cine-donate__note', '운영 기금은 서버 운영과 콘텐츠 제작에 쓰여요.'));
    modal.open({ contentPattern: true, title: '극장 운영 기금 보태기', content: b, buttons: [{ label: '닫기', cancel: true }, { label: '카카오페이로 보내기', primary: true, onClick: () => { window.open('https://qr.kakaopay.com/281006011000003559094852', '_blank', 'noopener'); return false; } }] });
  };
  const settings = () => {
    const c = stack(), acct = J('aic.acct', null), id = acct && (acct.id || acct.name || acct.n), q = localStorage.getItem('aic.quality') || 'auto';
    const row = E('div', 'vc-quality-chips'); row.setAttribute('role', 'group');
    for (const [v, t] of [['auto', '자동'], ['high', '높음'], ['mid', '보통'], ['low', '낮음']]) { const b = E('button', 'cine-chip', t); b.type = 'button'; b.dataset.size = 'small'; b.setAttribute('aria-pressed', String(q === v)); b.onclick = () => { localStorage.setItem('aic.quality', v); [...row.children].forEach(x => x.setAttribute('aria-pressed', String(x === b))); }; row.append(b); }
    c.append(section('화질', row), section('아이디·비밀번호', list([id ? '등록된 아이디: ' + id : '등록된 아이디가 없어요.'], '')));
    const load = E('button', 'cine-btn', '기록 불러오기'); load.type = 'button'; load.dataset.size = 'large'; load.dataset.style = 'secondary'; load.onclick = loadForm; c.append(load);
    const don = E('button', 'cine-btn', '극장 후원'); don.type = 'button'; don.dataset.size = 'large'; don.dataset.style = 'secondary'; don.onclick = donate; c.append(don);
    show('설정', c);
  };
  const KEYS = ['aic.friends', 'aic.tkarch', 'aic.discover', 'aic.tkissued', 'aic.favlooks', 'aic.cinefav', 'aic.cinewish', 'aic.cards', 'aic.keeps', 'aic.wraps', 'aic.meet', 'aic.memos', 'aic.club', 'aic.quiz', 'aic.visits', 'aic.cardday', 'aic.nick', 'aic.tickets'];
  const loadForm = () => {
    const c = stack(), idI = E('input'), pinI = E('input'); idI.placeholder = '아이디(닉네임)'; pinI.placeholder = '비밀번호 4자리'; pinI.type = 'password'; pinI.inputMode = 'numeric'; pinI.maxLength = 4; idI.maxLength = 16;
    c.append(idI, pinI);
    modal.open({ form: true, title: '기록 불러오기', content: c, buttons: [{ label: '뒤로', onClick: () => { settings(); return false; } }, { label: '불러오기', primary: true, onClick: async () => {
      const id = idI.value.trim(), pin = pinI.value; const r = await fetch('/api/save', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'load', id, pin }) }).then(x => x.json()).catch(() => ({ error: 'net' }));
      if (!r.ok) throw new Error({ wrong: '아이디 또는 비밀번호가 맞지 않아요.', none: '등록된 아이디가 없어요.', locked: '잠시 후 다시 시도해 주세요.', bad_input: '아이디와 4자리 비밀번호를 확인해 주세요.' }[r.error] || '불러오지 못했어요.');
      KEYS.forEach(k => localStorage.removeItem(k)); Object.entries(r.data || {}).forEach(([k, v]) => { if (KEYS.includes(k)) localStorage.setItem(k, v); });
      if (r.data && r.data.held) localStorage.setItem('aic.heldLocal', r.data.held); localStorage.setItem('aic.acct', JSON.stringify({ id, pin }));
    } }] });
  };

  const wire = () => {
    const items = [...D.querySelectorAll('#ui545 .vc-dock .cine-hud-item')], fns = [bag, collection, diary, films, character, camera];
    if (items.length !== 6) return requestAnimationFrame(wire);
    items.forEach((b, i) => b.onclick = fns[i]);
    D.querySelector('#ui545 .cine-donate-btn').onclick = donate;
    D.querySelector('#ui545 [data-action=settings]').onclick = settings;
  };
  wire();
  /* 창이 열려 있는 동안 해당 퀵메뉴 버튼 눌림 표시 */
  D.addEventListener('close', () => D.querySelectorAll('#ui545 .vc-dock .cine-hud-item').forEach(b => b.setAttribute('aria-pressed', 'false')), true);
})();


/* 2단계(NPC 대화): 게임 a83d975 기준 팝오버 대화(인사 → 대화하기 → 대화 이어가기 · 영화 · 패션 · 친구). 대사·인물 데이터는 게임 index.html 의 상수를 읽어 쓰고,
   진행 기록은 게임과 같은 저장 키(aic.greeted · metday · greetday · friends · friendno · praised · favlooks · memos · cinefav · cinewish)에 쓴다. */
(() => {
  const D = document, E = (t, c, x) => { const n = D.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const W = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const pick = a => a[Math.random() * a.length | 0];
  const today = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);

  /* 게임 상수 읽기 */
  const ev = (t, code) => { try { return new Function('S', 'with (S) { return ' + code + ' }')(new Proxy({}, { has: (_, k) => typeof k === 'string', get: (_, k) => k === Symbol.unscopables ? undefined : k in globalThis ? globalThis[k] : (lit(t, k) ?? 0) })); } catch (e) { return null; } };
  const lit = (t, name) => {
    const m = new RegExp('\\bconst ' + name + '\\s*=').exec(t); if (!m) return null;
    let q = '', d = 0, start = -1; const v0 = m.index + m[0].length;
    for (let i = v0; i < t.length; i++) {
      const c = t[i], n = t[i + 1];
      if (q) { if (c === '\\') i++; else if (c === q) q = ''; continue; }
      if (c === '/' && n === '*') { i = t.indexOf('*/', i + 2) + 1; continue; }
      if (c === '/' && n === '/') { i = t.indexOf('\n', i); continue; }
      if (c === '"' || c === "'" || c === '`') { q = c; continue; }
      if ('[{('.includes(c)) { if (d === 0) start = i; d++; }
      else if (')]}'.includes(c)) { d--; if (d === 0) return ev(t, t.slice(start, i + 1)); }
      else if (d === 0 && start < 0 && (c === ';' || c === ',')) return ev(t, t.slice(v0, i).replace(/\/\*[\s\S]*?\*\//g, ''));
    }
    return null;
  };
  let dataP;
  const data = () => dataP || (dataP = gameSrc().then(t => {
    const o = {}; for (const k of ['RUMORS', 'ODD_RUMORS', 'OWNER_RUMORS', 'THEATER_INFO', 'CHARINFO', 'QA408TALK', 'QA18_GIFT', 'LOOK', 'FILMS']) o[k] = lit(t, k);
    return o;
  }));
  const FAV_KEYS = ['coat', 'open', 'shirt', 'pants', 'skirt', 'dress', 'legs', 'shoe', 'scarf', 'hat', 'hatc', 'tie', 'vest', 'apron', 'sweater', 'pat', 'dbl', 'btn', 'belt', 'bow', 'bib', 'pockets', 'dots', 'dressPat', 'skirtPat', 'pantsPat', 'tneck', 'fair', 'shear', 'nobtn', 'shoeStyle'];
  const clothes = (G, n) => { const o = (G.LOOK && G.LOOK[n]) || {}, w = {}; FAV_KEYS.forEach(k => { if (o[k] != null) w[k] = o[k]; }); return w; };

  /* 말풍선 · 알림 (월드 좌표 → 화면) */
  const bubbles = [];
  const say = (who, text, sec) => { const el = E('div', 'hint', text); el.style.display = 'block'; el.style.whiteSpace = 'normal'; el.style.maxWidth = '260px'; el.style.pointerEvents = 'none'; D.body.appendChild(el); bubbles.push({ who, el, until: performance.now() + (sec || 4) * 1000 }); };
  const anchorOf = who => { const b = window.__box; if (who === 'me') return { x: b.pos.x, y: b.pos.y + 1.6, z: b.pos.z }; return { x: who.obj.position.x, y: who.top + .12, z: who.obj.position.z }; };
  (function loop() {
    requestAnimationFrame(loop); const now = performance.now();
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i]; if (now > b.until || !window.__box) { b.el.remove(); bubbles.splice(i, 1); continue; }
      const [x, y] = window.__box.scr(anchorOf(b.who)); b.el.style.left = x + 'px'; b.el.style.top = (y - 18) + 'px';
    }
    /* 대화 메뉴 = NPC 옆(화면 안으로 고정). 게임은 게임 코드가 자리를 잡으므로 여기서 직접 놓는다 */
    const m = D.getElementById('actorMenu'); if (m && S && window.__box) { const [x, y] = window.__box.scr({ x: S.g.obj.position.x, y: S.g.top - .35, z: S.g.obj.position.z }), w = m.offsetWidth, h = m.offsetHeight;
      const left = x + 56 + w < innerWidth - 8 ? x + 56 : x - 56 - w; Object.assign(m.style, { position: 'fixed', zIndex: 30, left: Math.max(8, Math.min(innerWidth - w - 8, left)) + 'px', top: Math.max(64, Math.min(innerHeight - h - 96, y - h / 2)) + 'px' }); }
  })();
  const toast = t => { const el = E('div', 'hint', t); Object.assign(el.style, { display: 'block', position: 'fixed', left: '50%', top: '84px', transform: 'translateX(-50%)', pointerEvents: 'none' }); D.body.appendChild(el); setTimeout(() => el.remove(), 3200); };

  /* 만남 단계 · 친구 */
  const friends = () => J('aic.friends', []), isFriend = n => friends().some(x => x && x.n === n);
  const stage = n => { if (isFriend(n)) return 'friend'; const d = J('aic.metday', {})[n]; if (d) return d < today() ? 'known' : 'first'; return J('aic.greeted', []).includes(n) ? 'known' : 'first'; };
  const temper = nm => { let h = 2166136261; for (const ch of String(nm || '')) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return [.8, .5, .3][h % 3]; };
  const NO = () => J('aic.friendno', {});
  const chance = n => Math.min(1, temper(n) + .15 * ((NO()[n] || {}).n || 0));

  /* 세션 */
  let S = null; /* { g, step, film, busy, cf, token } */
  const myName = () => (localStorage.getItem('aic.nick') || '').trim();
  const sigOf = (G, n) => JSON.stringify(clothes(G, n));
  const praised = (G, n) => { const r = J('aic.praised', {})[n]; return !!r && r === sigOf(G, n); };

  const menuEl = () => D.getElementById('actorMenu');
  const closeMenu = () => { const m = menuEl(); if (m) m.remove(); };
  const bye = () => { closeMenu(); S = null; };
  const choice = (a, label) => { const b = E('button', 'cine-npc-choice'); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.dataset.a = a; b.dataset.role = a === 'bye' ? 'farewell' : 'standard'; const l = E('span', 'cine-choice-label'); l.append(E('span', 'cine-choice-text', label)); b.append(l); return b; };
  const buttons = G => {
    const g = S.g, n = g.name, st = stage(n), out = [];
    if (n === '꽃 파는 소녀') { out.push(S.step <= 1 ? ['missionGreet', '인사하기'] : ['missionTalk', '대화하기']); out.push(['bye', '다음에 봐요']); return out; }
    const friendBtn = st === 'known' && (NO()[n] || {}).day !== today() ? ['friend', '친구가 되고 싶어요'] : null, praise = praised(G, n) ? null : ['praise', '패션이 멋져요'];
    const filmNow = S.step === 3 && S.film && st !== 'friend';
    if (S.step <= 1) out.push(['greet', st === 'first' ? '인사하기' : '안부인사']);
    else if (S.step === 2) {
      out.push(['talk', '대화하기']);
      if (st === 'friend') { if (G.FILMS) out.push(['filmHear', '《' + favFilm(G, n)[0] + '》에 대해 듣기']); } else out.push(['filmAsk', '어떤 영화를 좋아하세요?']);
      if (praise) out.push(praise); if (friendBtn) out.push(friendBtn);
    } else {
      out.push([filmNow ? 'filmMore' : 'more', '대화 이어가기']);
      if (S.step === 3 && st === 'friend') out.push(['secret', '비밀 이야기 하기']);
      if (filmNow) out.push(['filmLike', '와 저도 정말 좋아해요'], ['filmWish', '저도 보고싶네요']);
      if (praise) out.push(praise); if (friendBtn) out.push(friendBtn);
    }
    out.push(['bye', '다음에 봐요']); return out;
  };
  const render = async () => {
    if (!S) return; const G = await data(); if (!S) return;
    let m = menuEl(); if (!m) { m = E('div', 'cine-npc-menu'); m.id = 'actorMenu'; m.setAttribute('role', 'menu'); D.body.appendChild(m); }
    m.dataset.dialogue = 'npc'; m.setAttribute('aria-label', S.g.name + '에게 대답하기'); m.replaceChildren(...buttons(G).map(([a, l]) => choice(a, l)));
    m.onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) act(b.dataset.a); };
    ['pointerdown', 'pointerup', 'click'].forEach(t => m.addEventListener(t, e => e.stopPropagation()));
  };
  const lock = () => { const m = menuEl(); if (m) m.querySelectorAll('button:not([data-a=bye])').forEach(b => { b.disabled = true; b.setAttribute('aria-disabled', 'true'); }); };
  const face = g => { if (!g.sit) g.obj.rotation.y = Math.atan2(window.__box.pos.x - g.obj.position.x, window.__box.pos.z - g.obj.position.z); };
  /* 같은 세션일 때만 이어서 실행 */
  const later = (ms, fn) => { const s = S; setTimeout(() => { if (S === s && s) fn(s); }, ms); };
  const done = () => { if (S) { S.busy = false; render(); } };

  const favFilm = (G, n) => { let h = 2166136261; for (const ch of String(n || '')) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return G.FILMS[h % G.FILMS.length]; };
  const items = s => String(s || '').split(/[,，、]\s*/).map(x => x.trim()).filter(Boolean);
  const reason = f => { const [t, y, c, o, ch] = f, O = items(o), C = items(ch); const L = []; if (O[0]) L.push(O[0] + ' 장면이 아직도 눈에 선해요.'); if (C[0]) L.push(C[0] + (C[1] ? '와 ' + C[1] + '의 장면이 오래 남았어요.' : ' 장면이 오래 남았어요.')); L.push(y + '년 영화인데 지금 봐도 하나도 낡지 않았어요. 그게 늘 신기해요.'); L.push('처음 보고 극장을 나서서 한참을 걸었어요. 그런 영화는 흔하지 않거든요.'); return pick(L); };
  const chatLine = (G, g) => {
    const n = g.name, r = Math.random(), q = G.QA18_GIFT && G.QA18_GIFT[n];
    if (q && q[1] && r < .2) return { t: q[1], kind: '힌트' };
    const F = G.QA408TALK && G.QA408TALK[n]; if (F && r < .36) return { t: pick(F) };
    if (r < .45) return { t: pick(Math.random() < .4 ? G.OWNER_RUMORS : G.ODD_RUMORS), kind: '소문' };
    if (r < .6) return { t: pick(G.RUMORS), kind: '힌트' };
    const info = (G.CHARINFO && G.CHARINFO[n]) || '', own = info.split(/(?<=[.!?])\s+/).filter(l => l && l.length > 6 && l !== info);
    if (own.length && r < .88) return { t: pick(own) };
    return { t: pick(G.THEATER_INFO), kind: '안내' };
  };
  const tell = (G, g, delay, then) => later(delay, () => {
    if (!g.obj.visible) return; face(g); const L = chatLine(G, g), t = L.t; say(g, t, Math.max(6, Math.min(14, t.length / 8)));
    if (L.kind === '소문' || L.kind === '힌트') { const M = J('aic.memos', []), nk = v => String(v || '').replace(/[\s.,!?…“”"']/g, ''); if (!M.some(x => nk(x.t) === nk(t))) { M.push({ t, kind: L.kind, from: g.name, at: Date.now() }); W('aic.memos', M.slice(-300)); setTimeout(() => toast(g.name + '에게 들은 ' + L.kind + (L.kind === '소문' ? '을' : '를') + ' 수첩에 적었어요'), 1200); } }
    later(1200, then || done);
  });
  const award = (G, g, kind) => {
    const f = S.cf && S.cf.f; if (!f) return; const key = kind === 'fav' ? 'aic.cinefav' : 'aic.cinewish', L = J(key, []);
    if (L.some(x => x.n === f[0])) { toast('이미 모은 영화 카드예요'); return; }
    L.push({ n: f[0], t: Date.now(), no: G.FILMS.indexOf(f) + 1, from: g.name, why: S.cf.why || '' }); W(key, L);
    toast('수첩 「' + (kind === 'fav' ? '좋아하는 영화' : '보고 싶은 영화') + '」에 넣었어요');
  };
  const talk = (mine, npcFn, after) => { S.busy = true; lock(); say('me', mine, 2.6); later(1500, s => { face(s.g); const t = npcFn(s.g); if (t) say(s.g, t, Math.max(4, Math.min(12, t.length / 8))); try { after && after(s.g); } catch (e) { console.warn(e); } done(); }); };

  const act = async a => {
    if (!S || S.busy) return; const G = await data(), g = S.g, n = g.name, st = stage(n);
    if (a === 'bye') { bye(); return; }
    if (a === 'greet') {
      S.busy = true; lock();
      say('me', st === 'first' ? pick(['안녕하세요, 처음 뵙네요.', '안녕하세요! 여기 자주 오세요?', '안녕하세요, 오늘 처음 인사드려요.']) : st === 'known' ? pick(['안녕하세요, 또 뵙네요. 잘 지내셨어요?', '오늘도 오셨네요, 반가워요.', '또 만났네요! 요즘 어떻게 지내세요?']) : pick(['안녕! 잘 지냈어?', '반가워! 오늘도 왔구나.', '보고 싶었어!']), 2.8);
      later(2000, s => {
        face(g); const L = J('aic.greeted', []); if (!L.includes(n)) { L.push(n); W('aic.greeted', L); }
        const M = J('aic.metday', {}); if (!M[n] && st === 'first') { M[n] = today(); W('aic.metday', M); } const Gd = J('aic.greetday', {}); Gd[n] = today(); W('aic.greetday', Gd);
        const my = myName();
        say(g, st === 'first' ? pick(['안녕하세요! 반가워요.', '반가워요! 어서 와요.', '안녕하세요, 좋은 하루예요.']) : st === 'known' ? pick(['어머, 또 만났네요! 잘 지냈어요.', '반가워요! 오늘도 극장에 오셨군요.', '네, 덕분에요. 다시 보니 좋네요.']) : pick([(my ? my + ', ' : '') + '왔구나! 보고 싶었어.', (my ? my + '! ' : '') + '오늘은 무슨 영화 볼 거야?', (my ? my + ', ' : '') + '반가워! 오늘 하루는 어땠어?']), 2.8);
        s.step = 2; s.film = 0;
        if (st === 'first' && G.CHARINFO && G.CHARINFO[n]) later(2600, () => { say(g, G.CHARINFO[n], Math.max(6, Math.min(14, G.CHARINFO[n].length / 8))); later(1200, done); }); else later(1200, done);
      }); return;
    }
    if (a === 'missionGreet') { S.busy = true; lock(); say('me', pick(['안녕하세요!', '안녕하세요, 꽃이 참 예쁘네요.']), 2.4); later(1500, s => { face(g); say(g, pick(['안녕하세요! 꽃 사세요. 장미 한 송이면 마음을 전할 수 있어요.', '어서 와요! 오늘 아침에 들어온 꽃이에요. 소중한 사람에게 한 송이 어때요?', '반가워요. 향기로 알 수 있어요, 이 장미가 제일 싱싱해요. 하나 골라 보세요.']), 6); s.step = 2; later(1200, done); }); return; }
    if (a === 'missionTalk') { const L = ['장미는 아침에 들여와요. 이슬이 마르기 전 향기가 제일 좋거든요.', '앞은 잘 안 보여도 손끝으로 알아요. 꽃잎이 단단한 게 싱싱한 꽃이에요.', '로비에 꽃을 기다리는 사람이 있대요. 장미 한 송이면 마음이 전해질 거예요.', '꽃다발은 특별한 날에, 한 송이는 수줍은 날에 어울려요.', '이 극장에선 꽃을 든 사람이 늘 누군가를 기다리고 있어요.']; S.busy = true; lock(); say('me', pick(['더 들려주세요.', '꽃 이야기 더 해 주세요.', '그래요?']), 2.2); later(1500, s => { face(g); g.flowerI = ((g.flowerI == null ? -1 : g.flowerI) + 1) % L.length; const t = L[g.flowerI]; say(g, t, Math.max(5, Math.min(12, t.length / 8))); later(1200, done); }); return; }
    if (a === 'talk') { S.busy = true; lock(); say('me', pick(['이야기 나눠도 될까요?', '어떤 분인지 궁금해요.', '여기엔 어떻게 오셨어요?', '요즘 어떻게 지내세요?']), 2.4); S.step = 3; tell(G, g, 1500); return; }
    if (a === 'more') { S.busy = true; lock(); S.step = 4; say('me', pick(['더 들려주세요.', '그래서요?', '또 어떤 이야기가 있어요?']), 2.2); tell(G, g, 900); return; }
    if (a === 'secret') { S.busy = true; lock(); S.step = 4; say('me', '우리끼리만 아는 비밀 이야기 있어?', 2.4); later(1500, s => { face(g); const P = G.RUMORS, i = (g.secretI = (g.secretI == null ? Math.random() * P.length | 0 : g.secretI + 1) % P.length), t = '너한테만 말하는 건데… ' + P[i]; say(g, t, Math.max(6, Math.min(14, t.length / 8))); const M = J('aic.memos', []), nk = v => String(v || '').replace(/[\s.,!?…“”"']/g, ''); if (!M.some(x => nk(x.t) === nk(P[i]))) { M.push({ t: P[i], kind: '힌트', from: n, at: Date.now() }); W('aic.memos', M.slice(-300)); setTimeout(() => toast(n + '에게 들은 힌트를 수첩에 적었어요'), 1200); } later(1200, done); }); return; }
    if (a === 'filmAsk') { S.step = 3; S.film = 1; talk('어떤 영화를 좋아하세요?', gg => { const f = favFilm(G, gg.name); S.cf = { step: 1, f }; return '저는 《' + f[0] + '》를 좋아해요. ' + f[1] + '년 영화예요.'; }); return; }
    if (a === 'filmHear') { const f0 = favFilm(G, n); S.step = 3; S.film = 0; talk('《' + f0[0] + '》 이야기 들려주세요.', () => { S.cf = { step: 2, f: f0, why: reason(f0) }; return S.cf.why; }); return; }
    if (a === 'filmMore') { S.step = 4; if (S.cf && S.cf.f) talk('더 들려주세요.', () => { S.cf.why = reason(S.cf.f); S.cf.step = 2; return S.cf.why; }); else act('more'); return; }
    if (a === 'filmLike') { S.step = 4; talk('와, 그 영화 저도 좋아해요!', () => pick(['정말요? 반가워요! 우리 취향이 통했네요.', '그렇죠? 이 얘기를 할 사람이 생겨서 기뻐요.']), gg => { award(G, gg, 'fav'); S.cf = null; }); return; }
    if (a === 'filmWish') { S.step = 4; talk('저도 보고 싶어요!', () => pick(['꼭 보세요! 보고 나서 이야기 나눠요.', '후회하지 않을 거예요. 다 보면 감상 들려줘요.']), gg => { award(G, gg, 'wish'); S.cf = null; }); return; }
    if (a === 'praise') {
      say('me', '패션이 멋져요 💖', 3);
      const P = J('aic.praised', {}); P[n] = sigOf(G, n); W('aic.praised', P);
      const F = J('aic.favlooks', []); if (!F.some(x => x.n === n)) { F.push({ n, o: clothes(G, n), t: Date.now() }); W('aic.favlooks', F); toast('이 패션을 캐릭터 설정에 찜해두었어요.'); }
      later(1400, s => { face(g); say(g, pick(['고마워요! 오늘 옷은 직접 골랐어요.', '어머, 눈썰미가 좋으시네요. 아끼는 옷이에요.', '그렇게 말해 주니 기분이 좋아요!']), 4); render(); }); render(); return;
    }
    if (a === 'friend') {
      S.busy = true; lock(); say('me', '저, 친구가 되고 싶어요!', 2.6);
      later(1500, s => {
        face(g);
        if (Math.random() >= chance(n)) { const N = NO(), r = N[n] || { n: 0 }; r.n = (r.n || 0) + 1; r.day = today(); N[n] = r; W('aic.friendno', N); say(g, pick(['음… 우리 조금만 더 친해진 다음에요.', '아직은 조금 이른 것 같아요. 다음에 또 이야기해요.', '고마워요. 그래도 조금 더 알아가고 싶어요.']), 5); setTimeout(() => toast('조금 더 친해져야 친구가 될 수 있어요.'), 900); done(); return; }
        say(g, pick(['좋아요! 이제 우리 친구예요.', '기다리고 있었어요. 앞으로 극장에서 자주 봐요!', '물론이죠. 다음 상영 때 같이 봐요.']), 5);
        const L = friends(); if (!L.some(x => x.n === n)) { L.push({ n, t: Date.now() }); W('aic.friends', L); }
        setTimeout(() => toast(n + '님과 친구가 되었어요 · 수첩 「친구」'), 900); done();
      }); return;
    }
  };

  /* NPC 누르기 → 다가가 팝오버 */
  const startTalk = rec => {
    if (S && S.g === rec) return; bye(); const B = window.__box, dx = B.pos.x - rec.obj.position.x, dz = B.pos.z - rec.obj.position.z, dd = Math.hypot(dx, dz) || 1;
    S = { g: rec, step: J('aic.greetday', {})[rec.name] === today() ? 2 : 1, film: 0, busy: false, cf: null, t0: performance.now() };
    const s = S, near = () => Math.hypot(B.pos.x - rec.obj.position.x, B.pos.z - rec.obj.position.z) < 2.2 && Math.abs(B.pos.y - rec.y) < 1.5;
    if (!near()) B.setGoal(new THREE.Vector3(rec.obj.position.x + dx / dd * 1.1, rec.y, rec.obj.position.z + dz / dd * 1.1), true);
    const iv = setInterval(() => { if (S !== s) { clearInterval(iv); return; } if (near()) { clearInterval(iv); face(rec); render(); } else if (performance.now() - s.t0 > 15000) { clearInterval(iv); S = null; } }, 200);
  };
  window.boxNpcTap = startTalk;
  addEventListener('keydown', e => { if (e.key === 'Escape' && menuEl() && !D.querySelector('dialog[open]')) bye(); });
})();

