/* POV 공통 HUD · 호버 툴팁 헬퍼 (12/27)
   기준: https://15b09c46.cine-rendezvous.pages.dev/box/?admin=1&pov=sugar&ux=play 의 PlayUX HUD + #sugarReach(원형 도트·호버 알약 툴팁).
   스타일·토큰은 box/pov_hud.css (--pov-*). 여기서는 동작만 맡는다.
   - POV가 열리면 html.pov-hud-on → 기존 HUD(#ctxbar, #ui545 .vc-hud 등) 숨김 + 비네트
   - boxCtx 가 넘긴 버튼 목록을 하단 .pov-dock 알약으로, 안내 문구를 .pov-hint 알약으로
   - POV 모듈은 povHud.register(이름, { active(), hint(), spots() }) 로 참여:
       active() : 지금 이 POV 화면인가 (true/false)
       hint()   : 하단 힌트 알약 문구 (빈 문자열이면 숨김)
       spots()  : [{ id, text, at:Vector3|()=>Vector3, act:'A 함수 이름', cursor }] — 원형 도트 + 호버 툴팁(누르면 W.A[act]())
   기존 게임 모션·카메라·상호작용 로직은 건드리지 않고 HUD 레이어만 공통화한다. */
(() => {
  const W = window, D = document, X = () => W.__box;
  if (W.povHud) return;
  const guard = (fn, d) => { try { return fn(); } catch (e) { console.warn('pov_hud', e); return d; } };

  /* ── DOM 마운트: 비네트 + 하단 HUD ── */
  let vig = D.getElementById('povVignette');
  if (!vig) { vig = D.createElement('div'); vig.id = 'povVignette'; vig.setAttribute('aria-hidden', 'true'); D.body.append(vig); }
  let hud = D.getElementById('povHud');
  if (!hud) {
    hud = D.createElement('section'); hud.id = 'povHud'; hud.hidden = true; hud.setAttribute('aria-label', 'POV 안내');
    hud.innerHTML = '<div class="pov-bottom"><div class="pov-hint" role="status" hidden></div><div class="pov-dock" role="toolbar" aria-label="지금 할 수 있는 일" hidden></div></div>';
    D.body.append(hud);
  }
  const hintEl = hud.querySelector('.pov-hint'), dockEl = hud.querySelector('.pov-dock');
  /* HUD 버튼에서 시작한 입력이 3D 화면(캔버스)으로 새지 않게 — 15b09c46 PlayUX 와 같은 처리 */
  for (const ev of ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'wheel']) hud.addEventListener(ev, e => e.stopPropagation());

  /* ── 어댑터 등록 ── */
  const adapters = new Map();
  const register = (name, a) => { adapters.set(name, a); sync(); };

  /* ── 도크(하단 버튼 알약): qa20Ctx 가 그리는 #ctxbar 버튼을 그대로 받아 옮긴다 (boxCtx 감싸기 불필요) ── */
  let dockSig = null;
  const renderDock = items => {
    const sig = items.map(([k, t, dis]) => k + '|' + t + '|' + (dis ? '1' : '')).join('\n');
    if (sig === dockSig) return; dockSig = sig;
    dockEl.replaceChildren(...items.map(([k, t, dis]) => {
      const b = D.createElement('button'); b.type = 'button'; b.dataset.povA = k; b.textContent = t;
      if (dis) b.disabled = true;
      return b;
    }));
    dockEl.hidden = !items.length;
  };
  const readCtx = () => {
    const cb = D.getElementById('ctxbar'); if (!cb || cb.hidden) return [];
    return Array.from(cb.querySelectorAll('button[data-a]')).map(b => [b.dataset.a, b.textContent, b.disabled]);
  };
  dockEl.addEventListener('click', e => {
    const b = e.target.closest('button[data-pov-a]'); if (!b || b.disabled) return;
    const fn = W.A && W.A[b.dataset.povA]; if (typeof fn === 'function') { fn(Object.assign({}, b.dataset, { a: b.dataset.povA })); guard(() => W.hudUpd && W.hudUpd()); }
  });

  /* ── 원형 도트 포인터 + 호버 알약 툴팁 ── */
  const spots = new Map(); /* id -> {el, tip} */
  let tmp = null;
  const spotEl = (id, text, cursor) => {
    let s = spots.get(id);
    if (!s) {
      const b = D.createElement('button'); b.type = 'button'; b.className = 'pov-spot'; b.dataset.povSpot = id;
      const t = D.createElement('span'); t.className = 'pov-tip'; b.append(t); b.hidden = true;
      for (const ev of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup']) b.addEventListener(ev, e => e.stopPropagation());
      b.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        const a = b.dataset.povAct, fn = a && W.A && W.A[a];
        if (typeof fn === 'function') { fn(b.dataset); guard(() => W.hudUpd && W.hudUpd()); }
      });
      D.body.append(b); s = { el: b, tip: t }; spots.set(id, s);
    }
    if (s.tip.textContent !== text) { s.tip.textContent = text; s.el.setAttribute('aria-label', text); }
    s.el.style.cursor = cursor || 'pointer';
    return s;
  };
  const project = (at, s) => {
    const b = X(), cam = b && b.C; if (!cam) return false;
    const p = typeof at === 'function' ? at() : at; if (!p) return false;
    if (!tmp) tmp = new W.THREE.Vector3();
    tmp.set(p.x, p.y, p.z);
    cam.updateMatrixWorld();
    tmp.project(cam);
    if (tmp.z > 1 || tmp.z < -1) return false;
    const x = (tmp.x + 1) / 2 * innerWidth, y = (1 - tmp.y) / 2 * innerHeight;
    if (x < -80 || y < -80 || x > innerWidth + 80 || y > innerHeight + 80) return false;
    s.el.style.left = Math.round(x) + 'px'; s.el.style.top = Math.round(y) + 'px';
    return true;
  };

  /* ── 상태 동기화 (매 프레임) ── */
  let curAdapter = null, curName = '';
  const sync = () => {
    let a = null, name = '';
    for (const [k, v] of adapters) { if (guard(() => !!v.active(), false)) { a = v; name = k; break; } }
    curAdapter = a; curName = name;
    const active = !!a;
    const cls = D.documentElement.classList;
    if (cls.contains('pov-hud-on') !== active) cls.toggle('pov-hud-on', active);
    const modal = !!(W.boxModal && W.boxModal());
    const on = active && !modal;
    if (hud.hidden === on) hud.hidden = !on;
    if (!on) {
      for (const s of spots.values()) if (!s.el.hidden) s.el.hidden = true;
      return;
    }
    /* hint */
    const h = String(guard(() => a.hint && a.hint() || '', '') || '');
    if (hintEl.textContent !== h) hintEl.textContent = h;
    if (hintEl.hidden !== !h) hintEl.hidden = !h;
    /* dock: #ctxbar 버튼을 알약 dock으로 */
    renderDock(readCtx());
    /* spots */
    const list = guard(() => a.spots && a.spots() || [], []) || [];
    const seen = new Set();
    for (const s0 of list) {
      if (!s0 || !s0.id) continue; seen.add(s0.id);
      const s = spotEl(s0.id, s0.text || '', s0.cursor);
      if (s.el.dataset.povAct !== (s0.act || '')) s.el.dataset.povAct = s0.act || '';
      const vis = project(s0.at, s);
      if (s.el.hidden === vis) s.el.hidden = !vis;
    }
    for (const [id, s] of spots) if (!seen.has(id) && !s.el.hidden) s.el.hidden = true;
  };

  /* 어댑터 안에서 자신의 상태가 바뀌면 바로 반영해도 된다 */
  const loop = () => { sync(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);

  W.povHud = { register, sync, get active() { return curName; } };
})();
