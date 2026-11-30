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
  assert(source.includes('const LOBBY_HEMI=.82,LOBBY_DL=.205,'));/* Art Pass 04: .735·.185 → .82·.205 */
  assert(source.includes('const LP_LAMP=.50,LP_GLOW=.86;'));/* Art Pass 04: .483·.9 → .50·.86 */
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
  assert(source.includes('A=LP_mix(LP_grade(LPFL.cream,"#F1ECE5",.24),LP_grade(LPFL.dark,"#C8BAAA",.30),.05),Bc=LP_mix(LP_grade(LPFL.dark,"#C8BAAA",.30),LP_grade(LPFL.cream,"#F1ECE5",.24),.22)'));/* Art Pass 04: 기준색 보정 추가 */
  assert(source.includes("cm.material=new THREE.MeshLambertMaterial({map:AP04_PLASTER,color:0x9a9a9a,emissive:0x777a80,emissiveMap:AP04_PLASTER})"));/* Art Pass 04: 천장 아이보리 회반죽 */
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

/* 3D Art Pass 04(ChatGPT ArtPass04 diff, 11/30) — 디자인 값은 diff 그대로, 벽 범위·바닥 높이·걷는 좌표는 그대로 */
test('Art Pass 04: walls keep their 0~8.8 extents (lower panel, upper ivory) and the entrance blocks keep their 3.88 height', () => {
  assert(source.includes("[[0,2.25,MU2],[2.25,4.3,AP04_IVORY],[4.3,5.55,MU2],[5.55,8.8,AP04_IVORY]].forEach(([a,b,m])=>wseg(-LW,LW,a,b,LB-.2,m));"));
  assert(source.includes("[[0,2.25,MU2],[2.25,4.3,AP04_IVORY],[4.3,5.55,MU2],[5.55,8.8,AP04_IVORY]].forEach(([a,b,m])=>wsegX(LB,LD,a,b,x,m));"));
  assert(source.includes('B(.1,.2,LD,FRAME,face,.1,LD/2);B(.1,.25,BF-LB,FRAME,face,4.32,(BF+LB)/2);'));
  assert(source.includes('{const fh=5.6*Math.sqrt(1.3);wseg(-LW,LW,fh,8.8,LD,AP04_IVORY,.3)}'));
  assert(source.includes('[-5.3,5.3].forEach(x=>{B(7.0,2.25,BF,MU2,x,1.125,BF/2);B(7.0,1.63,BF,AP04_IVORY,x,3.065,BF/2);'));/* 2.25+1.63 = 예전 3.88 */
  assert(!source.includes('B(7.0,3.88,BF,MU2,-5.3,1.94,BF/2)'));
});

test('Art Pass 04: admin palette still drives wall, frame and floor colours (graded toward the Deco targets)', () => {
  assert(source.includes("const LP_grade=(h,target,k)=>"));
  assert(source.includes('P.wall.base=LP_grade(c.wallWood,"#805B49",.58);P.wall.grainLight=LP_shade(P.wall.base,.15);P.wall.grainDark=LP_shade(P.wall.base,-.15);P.wall.seam=LP_shade(P.wall.base,-.20);'));
  assert(source.includes('P.woodFrame.base=LP_grade(c.wallDark,"#5B4037",.42);'));
  assert(source.includes('P.floor.dark=c.floorPink;P.floor.cream=LP_shade(c.floorCream,.04)'));
});

test('Art Pass 04: lobby light colours, lamp tint, café cushion and lounge leather use the diff values', () => {
  assert.equal(source.split('HEMI.groundColor.setHex(0xb0a9a2)').length - 1, 1);
  assert(source.includes("k>0?0x9a7a5e:0xb0a9a2)"));
  assert(!source.includes('0xa8998a'));
  assert(source.includes('return new THREE.Color(...v.map(x=>1+(x/mx-1)*.46))'));
  assert(source.includes('o.color.lerp(new THREE.Color(0xfff8f2),.78)'));
  assert(source.includes('CUS=qaCM(0x9c4256)'));
  assert(source.includes('LT=new THREE.MeshPhongMaterial({color:0x59734e,'));
});
