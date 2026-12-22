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
  let cfgP; const halls = () => cfgP || (cfgP = fetch('../index.html').then(r => r.text()).then(t => { const m = t.match(/<script id="config">([\s\S]*?)<\/script>/); return new Function(m[1] + ';return CONFIG')().HALLS; }));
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

