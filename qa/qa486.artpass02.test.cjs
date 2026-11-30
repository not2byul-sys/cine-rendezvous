const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

/* 3D Art Pass 02(ChatGPT lobby-art-pass-02.diff, 11/30) — 디자인 값은 diff 그대로 */
test('Art Pass 02: wall panels, lobby light and lamp glow use the diff values', () => {
  assert(source.includes('panelWidthMeters:.23,roughness:.85,metalness:0}'));
  assert(source.includes('LP_mix(LPW.base,LPW.grainDark,(.5-tone)*.48)'));
  assert(source.includes("c.fillStyle=LP_a(LPW.seam,.45);c.fillRect(i*bw,0,1.8,H);c.fillStyle=LP_a(LPW.grainLight,.18)"));
  assert(source.includes('const LOBBY_HEMI=.735,LOBBY_DL=.185,'));
  assert(source.includes('const LP_LAMP=.483,LP_GLOW=.9;'));
});

test('Art Pass 02: café and shop moved together with their order points', () => {
  assert(source.includes('shTo(_mShop,0,1.65);'));
  assert(source.includes('shScale(_mCafe,LOBBY_K*.94,bb.max.x,0,c.z);shTo(_mCafe,0,.65)'));
  assert(source.includes("shop:{name:'🍿 매점',pt:{x:5.0,z:14.0,zone:'L0'}}"));
  assert(source.includes("cafe:{name:'☕ 카페',pt:{x:5.0,z:9.85,zone:'L0'}}"));
  assert(source.includes('[[4.7,8.35],[4.7,11.05]].forEach'));
  /* 쿠션 위에 앉도록 앉는 높이를 쿠션 윗면까지 */
  assert(source.includes('spot.seatHeight=Math.max(spot.seatHeight,.495+.215*.19)'));
});

test('Art Pass 02 integration: fixed collision boxes follow the moved café, palm and shop', () => {
  /* 이전: 매점 11.8~16.6 · 카페 7.0~11.4 · 야자 6.5~7.1 → 매점 -0.25, 카페·야자는 (중심 8.69 기준 .94배 + 0.65) */
  assert(source.includes('OBS.push([5.55,LW,11.55,16.35,0])'));
  assert(source.includes('OBS.push([5.55,LW,7.75,11.89,0])'));
  assert(source.includes('OBS.push([7.75,LW,7.28,7.85,0])'));
  assert(!source.includes('OBS.push([5.55,LW,7.0,11.4,0])'));
});
