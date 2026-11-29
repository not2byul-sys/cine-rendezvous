// QA479: 획득 소품 2차(영화 인물 46 + 기존 16 갱신)
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),js=fs.readFileSync(path.join(__dirname,'..','qa479-props.js'),'utf8');
const added=[...js.matchAll(/^add\('([^']+)'/gm)].map(m=>m[1]);
test('소품 파일은 QA336 뒤에 한 번만 불러온다',()=>{assert.equal(html.split('<script src="qa479-props.js"></script>').length,2);assert.ok(html.indexOf('id="qa336-props"')<html.indexOf('qa479-props.js'))});
test('QA336·만남 기록이 새 소품을 받을 수 있게 열려 있다',()=>{assert.ok(html.includes('window.QA336={img,open,has:nm=>!!B[nm],B'));assert.ok(html.includes('window.QA270PROPS=PROPS;'))});
test('소품은 60개이고 이름이 겹치지 않는다',()=>{assert.equal(added.length,60);assert.equal(new Set(added).size,60)});
test('영화 인물 43명에게 새 소품이 배정되고, 배정된 소품은 모두 만들어져 있다',()=>{const map=js.match(/Object\.assign\(PR,\{([\s\S]*?)\}\)/)[1];const pairs=[...map.matchAll(/'([^']+)':'([^']+)'/g)];assert.equal(pairs.length,43);pairs.forEach(([,n,p])=>assert.ok(added.includes(p),n+' → '+p))});
test('기존 16종은 같은 이름으로 갱신된다(주인은 그대로)',()=>{const old=html.match(/const PROPS=\{([^}]*)\}/)[1];const vals=[...old.matchAll(/:'([^']+)'/g)].map(m=>m[1]);assert.equal(vals.length,16);vals.forEach(v=>assert.ok(added.includes(v),v))});
test('문법 오류가 없다',()=>{new Function(js)});
test('QA480: 색 보정(채도↓·어두운 색↑·따뜻한 팔레트)과 단색 바탕 보기가 들어 있다',()=>{assert.ok(js.includes('const grade=(r,g,b,snap)=>'));assert.ok(js.includes("m.color=tone(c)"));assert.ok(!js.includes('qa480bg'),'단색 바탕은 QA482에서 뺌');assert.ok(html.includes('m.rotation.set(-.1,-.22,0)'))});
test('QA481: 상영관 전용 파리지앵 오딜 — 1관에만 앉고 로비 교체 명단에서 빠지며, 두 눈 로켓을 준다',()=>{assert.ok(html.includes("function qa481Seat()"));assert.ok(html.includes("&&n!=='오딜'"));assert.ok(html.includes("CHARINFO['오딜']"));assert.ok(js.includes("PR['오딜']='두 눈이 그려진 로켓'"));assert.ok(added.includes('두 눈이 그려진 로켓'))});
test('QA481: 누런 기 제거 — 조명은 중립 흰색, 밝은 크림색은 중립 쪽으로',()=>{assert.ok(html.includes('new THREE.HemisphereLight(0xffffff,0x9a9692,.74)'));assert.ok(js.includes('누런 기 제거'))});
