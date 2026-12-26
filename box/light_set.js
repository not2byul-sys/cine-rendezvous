/* 조명값 한곳(12/26 13:56 서인님 「캐릭터 자체 발광 0.22 · 조명값도 관리자에서 조정」): 관리자 「내용 → 조명」에서 바꾼 값(cont.light)을 게임에 입힘. 적지 않은 것은 기본값.
   [이름표, 묶음, 이름, 기본값, 최소, 최대, 간격, 미리 볼 곳] */
(() => { const W = window;
  const DEF = [
    ['glow', '캐릭터', '자체 발광', .22, 0, .6, .01, 'lobby'], ['surface', '캐릭터', '옷·피부 밝기', 1.15, .8, 1.5, .01, 'lobby'], ['lamp', '캐릭터', '전등 빛을 받는 정도', .62, 0, 1.2, .02, 'lobby'],
    ['day', '로비·2층·살롱', '낮의 벽·바닥 밝기', 1, .5, 1.4, .02, 'lobby'], ['night', '로비·2층·살롱', '밤의 벽·바닥 밝기', .5, .2, 1, .02, 'lobby'], ['bulb', '로비·2층·살롱', '전등이 비추는 세기', 1, 0, 2, .05, 'lobby'],
    ['hall', '상영관·아지트', '상영관 객석 밝기', 1, .4, 2, .05, 'hall1'], ['club', '상영관·아지트', '아지트 밝기', 1, .4, 2, .05, 'club'] ];
  const V = W.boxLit = {}; let last = 'glow';
  const set = c => { c = c || {}; const old = { ...V }; DEF.forEach(([k, , , d, a, b]) => { const n = +c[k]; V[k] = c[k] != null && Number.isFinite(n) ? Math.max(a, Math.min(b, n)) : d; if (old[k] != null && old[k] !== V[k]) last = k; }); W.charLight && charLight.set({ glow: V.glow, surface: V.surface, lamp: V.lamp }); };
  set(); W.boxLights = { DEF, set, info: () => Object.fromEntries(DEF.map(([k, g, name, v, min, max, step]) => [k, { g, name, v, min, max, step }])), get room() { return DEF.find(d => d[0] === last)[7]; } };
})();
