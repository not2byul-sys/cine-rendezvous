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
