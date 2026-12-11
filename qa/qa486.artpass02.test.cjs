const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

/* 3D Art Pass 02(ChatGPT lobby-art-pass-02.diff, 11/30) — 디자인 값은 diff 그대로 */
test('Art Pass 02·03: wall panels, lobby light and lamp glow use the diff values', () => {
  assert(source.includes('panelWidthMeters:.16,roughness:.85,metalness:0}'));/* FrontendFix(11/30): .30 → .16 */
  assert(source.includes('LP_mix(LPW.base,LPW.grainDark,(.5-tone)*.9)'));/* FrontendFix: .32 → .9 */
  assert(source.includes("c.fillStyle=LP_a(LPW.seam,.85);c.fillRect(i*bw,0,1.8,H);c.fillStyle=LP_a(LPW.grainLight,.35)"));/* FrontendFix */
  assert(source.includes('const LOBBY_HEMI=.756,LOBBY_DL=.1575,'));/* Art Pass 04: .735·.185 → .82·.205 */
  assert(source.includes('const LP_LAMP=.483,LP_GLOW=1.1;'));/* Art Pass 04: .483·.9 → .50·.86 */
});

test('Art Pass 02: café and shop moved together with their order points', () => {
  assert(source.includes('shTo(_mShop,0,2.55+.79'));
  assert(source.includes('shScale(_mCafe,LOBBY_K/* 12/01: 매점과 같은 배율(진열장·카운터 높이·앞선 맞춤) */,bb.max.x,0,c.z);shTo(_mCafe,0,1.55-(bb.max.z-c.z)*LOBBY_K*.06/* 커진 만큼 계단 쪽으로 — 매점 쪽 끝은 그대로 */-.08'));
  assert(source.includes("shop:{name:'🍿 매점',pt:{x:5.0,z:14.0,zone:'L0'}}"));
  assert(source.includes("cafe:{name:'☕ 카페',pt:{x:5.0,z:9.85,zone:'L0'}}"));
  assert(source.includes('[[4.74,9.17],[4.74,11.87]].forEach'));
  /* 쿠션 위에 앉도록 앉는 높이를 쿠션 윗면까지 */
  assert(source.includes('[-.84,.84].forEach(dx=>thonet209Chair(x+dx,z,dx<0?Math.PI/2:-Math.PI/2))'));/* Art Pass 05~08(12/01): 승인 위치·의자로 갱신 */
});

test('Art Pass 02 integration: fixed collision boxes follow the moved café, palm and shop', () => {
  /* 이전: 매점 11.8~16.6 · 카페 7.0~11.4 · 야자 6.5~7.1 → 매점 -0.25, 카페·야자는 (중심 8.69 기준 .94배 + 0.65) */
  assert(source.includes('OBS.push([5.55,LW,13.24,18.04,0])'));
  assert(source.includes('OBS.push([5.55,LW,8.42,12.71,0])'));
  assert(source.includes('OBS.push([8.0,LW,7.81,8.31,0])'));
  assert(!source.includes('OBS.push([5.55,LW,7.0,11.4,0])'));
});

/* 3D Art Pass 03(ChatGPT ArtPass03 diff, 11/30) */
test('Art Pass 03: softer floor contrast, dimmer ceiling, open lounge table without the lower shelf', () => {
  assert(source.includes('A=LPFL.cream,Bc=LPFL.dark'));/* Art Pass 04: 기준색 보정 추가 */
  assert(source.includes("cm.material=new THREE.MeshLambertMaterial({map:PLAS,color:0x666666,emissive:0xbac1cd,emissiveMap:PLAS})"));/* FrontendFix(11/30): 천장 원래대로 */
  assert(source.includes('el(.62,1.12,.032,TW,.56);el(.54,1.02,.028,TE,.53);'));
  assert(!source.includes('el(.48,.96,.04,TE,.2)'));
});

test('Art Pass 03: saved Madeleine table is moved off the café round table only near (4.61, 11.40), and she sits at her own table', () => {
  assert(source.includes('function art03FixCafeOverlap(){'));
  assert(source.includes('if(Math.abs(oldX-4.61)>.25||Math.abs(oldZ-11.40)>.25)return false;'));
  assert(source.includes('const nx=2.35,nz=11.40;'));
  assert(/layDup\(src,d\.id,d\);[^}]*\}\}\);art03FixCafeOverlap\(\)\}/.test(source));
  /* 12/11 서인님 지시(칸반 47): 로비 테이블 세트를 기본 배치에서 삭제 → 카페 원탁(cafe-table-1)에 먼저 앉고, 테이블이 남아 있는 옛 배치에서는 자기 테이블 */
  assert(source.includes("mt=LAYI.find(it=>it.id==='cafe-table-1'&&!it.del&&it.lvl===0)"));
  assert(source.includes("||LAYI.find(it=>it.id==='lobby-table-2'&&!it.del&&it.lvl===0),ms="));
  assert(source.includes("seat('마들렌 할머니',ms||near(T.x,T.z-.85,'chair')"));
});

/* 3D Art Pass 04(ChatGPT ArtPass04 diff, 11/30) — 디자인 값은 diff 그대로, 벽 범위·바닥 높이·걷는 좌표는 그대로 */
test('FrontendFix: lobby walls, ceiling and entrance blocks are back to the production code (Art Pass 04 wall bands removed)', () => {
  assert(source.includes('wsegX(LB,LD,0,4.3,-LW,MU2);wsegX(LB,LD,4.3,8.8,-LW,MU2);'));
  assert(source.includes('wsegX(LB,LD,0,4.3,LW,MU2);wsegX(LB,LD,4.3,8.8,LW,MU2);'));
  /* 12/11 서인님 지시(칸반 47 · 살롱): 왼쪽 덩어리는 문 옆 기둥만 남기고 살롱으로 열림. 오른쪽은 그대로 */
  /* 12/11 15:35 서인님 참고 이미지: 입구를 줄이고 살롱 개구부를 넓힘 → 기둥 1.2 */
  assert(source.includes('B(1.2,3.88,BF,MU2,-2.4,1.94,BF/2);B(7.0,3.88,BF,MU2,5.3,1.94,BF/2);'));
  assert(!source.includes('AP04_IVORY') && !source.includes('AP04_TRIM') && !source.includes('AP04_PLASTER'));
});

test('FrontendFix: admin palette drives wall and frame colours directly again; floor keeps the Art Pass 04 grading', () => {
  assert(source.includes('P.wall.base=c.wallWood;P.wall.grainLight=LP_shade(c.wallWood,.17);P.wall.grainDark=LP_shade(c.wallWood,-.165);P.wall.seam=LP_shade(c.wallWood,-.22);P.woodFrame.base=c.wallDark;'));
  assert(source.includes('P.floor.dark=c.floorPink;P.floor.cream=LP_shade(c.floorCream,.04)'));
  assert(source.includes('A=LPFL.cream,Bc=LPFL.dark'));
});

test('Art Pass 04: lobby light colours, lamp tint, café cushion and lounge leather use the diff values', () => {
  assert.equal(source.split('HEMI.groundColor.setHex(0xa8998a)').length - 1, 1);
  assert(source.includes("k>0?0x9a7a5e:0xa8998a)"));
  assert(!source.includes('0xb0a9a2'));/* design-chatgpt(11/30): Art Pass 04 값 → 운영본 값 복원 */
  assert(source.includes('return new THREE.Color(...v.map(x=>1+(x/mx-1)*.7))'));
  assert(source.includes('o.color.lerp(new THREE.Color(0xfff4e8),.5)'));
  assert(!source.includes('CUS=qaCM('));/* Art Pass 05~08(12/01): 승인 위치·의자로 갱신 */
  assert(source.includes('LT:new THREE.MeshPhongMaterial({color:0x536044,'));/* 15e9d36(12/04): 얄크 118 공통 재질 객체(JALK118_MATERIALS)로 옮겨짐 — 색 값은 그대로 */
});
