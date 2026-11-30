// QA483: 캐릭터를 맑지만 튀지 않게 — 재질 색 보정, 미리보기 조명은 중립 흰빛으로 밝게
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
test('캐릭터 재질을 0.9배로 어둡게 누르지 않는다',()=>{const f=html.match(/function clayify\(m\)\{[\s\S]*?m\.needsUpdate=true\}/)[0];assert.ok(!f.includes('m.color.multiplyScalar(.9)'));assert.ok(f.includes('QA483'));assert.ok(f.includes('c.setRGB(r,g,b)'))});
test('캐릭터 미리보기 세 곳의 조명은 누런 빛(0xfff4e0)이 아니라 중립 흰빛이다',()=>{assert.equal(html.split('new THREE.HemisphereLight(0xfff4e0,0x7a5a48').length,1);/* QA484: .78/.5는 얼굴이 하얗게 떠서 세 곳 모두 .62/.4로 통일 */assert.equal(html.split('new THREE.HemisphereLight(0xffffff,0x8a8480,.62)').length,4);assert.ok(!html.includes('0x8a8480,.78)'))});
