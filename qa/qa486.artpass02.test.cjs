const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

/* 3D Art Pass 02(ChatGPT lobby-art-pass-02.diff, 11/30) — 디자인 값은 diff 그대로 */
test('Art Pass 02·03: wall panels, lobby light and lamp glow use the diff values', () => {
  assert(source.includes('panelWidthMeters:.30,roughness:.85,metalness:0}'));/* Art Pass 03: .23 → .30 */
  assert(source.includes('LP_mix(LPW.base,LPW.grainDark,(.5-tone)*.32)'));/* Art Pass 03: .48 → .32 */
  assert(source.includes("c.fillStyle=LP_a(LPW.seam,.29);c.fillRect(i*bw,0,1.4,H);c.fillStyle=LP_a(LPW.grainLight,.10)"));/* Art Pass 03 */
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

/* 3D Art Pass 03(ChatGPT ArtPass03 diff, 11/30) */
test('Art Pass 03: softer floor contrast, dimmer ceiling, open lounge table without the lower shelf', () => {
  assert(source.includes('A=LP_mix(LPFL.cream,LPFL.dark,.05),Bc=LP_mix(LPFL.dark,LPFL.cream,.22)'));
  assert(source.includes("cm.material=new THREE.MeshLambertMaterial({map:PLAS,color:0x777777,emissive:0x9fa4ac,emissiveMap:PLAS})"));
  assert(source.includes('el(.62,1.12,.032,TW,.56);el(.54,1.02,.028,TE,.53);'));
  assert(!source.includes('el(.48,.96,.04,TE,.2)'));
});

test('Art Pass 03: saved Madeleine table is moved off the café round table only near (4.61, 11.40), and she sits at her own table', () => {
  assert(source.includes('function art03FixCafeOverlap(){'));
  assert(source.includes('if(Math.abs(oldX-4.61)>.25||Math.abs(oldZ-11.40)>.25)return false;'));
  assert(source.includes('const nx=2.35,nz=11.40;'));
  assert(/layDup\(src,d\.id,d\);[^}]*\}\}\);art03FixCafeOverlap\(\)\}/.test(source));
  assert(source.includes("mt=LAYI.find(it=>it.id==='lobby-table-2'&&!it.del&&it.lvl===0)"));
  assert(source.includes("seat('마들렌 할머니',ms||near(T.x,T.z-.85,'chair')"));
});
