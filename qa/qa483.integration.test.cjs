// QA483: 캐릭터를 맑지만 튀지 않게 — 재질 색 보정, 미리보기 조명은 중립 흰빛으로 밝게
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const html=require('./lib/index-source.cjs')();
test('캐릭터 재질을 0.9배로 어둡게 누르지 않는다',()=>{const f=html.match(/function clayify\(m\)\{[\s\S]*?m\.needsUpdate=true\}/)[0];assert.ok(!f.includes('m.color.multiplyScalar(.9)'));assert.ok(f.includes('QA483'));assert.ok(f.includes('c.setRGB(r,g,b)'))});
test('캐릭터 미리보기 세 곳의 조명은 누런 빛(0xfff4e0)이 아니라 중립 흰빛이다',()=>{assert.equal(html.split('new THREE.HemisphereLight(0xfff4e0,0x7a5a48').length,1);assert.equal(html.split('new THREE.HemisphereLight(0xffffff,0x8a8480,.64)').length,3)/* 302(12/16 서인님 「얼굴색 로비 기준 통일」): .78 → .64 */;assert.ok(html.includes('new THREE.HemisphereLight(0xffffff,0x8a8480,.46)'))});
