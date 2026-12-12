'use strict';
// QA486: 선물 답례 획득 화면은 기존 획득 오버레이(#qa338v.rw)를 그대로 쓰고, 이미지 자리에서만 3D로 돈다.
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
test('QA486: 선물 답례는 소품 이름을 spin으로 넘기고, 기존 획득 화면 구성(제목·수집하기)을 바꾸지 않는다',()=>{
  assert.ok(html.includes('view({rw:1,img:src,spin:back&&back.nm,title,'));
  /* 12/11 서인님 지시: 버튼 문구 「닫기」 + 보관 토스트 */assert.ok(html.includes("['닫기',()=>{window.QA421LAST=title||''"));
});
test('QA486: view()는 spin이 있으면 이미지 위에 3D를 얹고, 못 얹으면 기존 이미지 그대로 둔다',()=>{
  assert.ok(html.includes("QA336.spin(w.querySelector('.in img'),o.spin)"));
  assert.ok(html.includes('const spin=(g,nm)=>'));
  assert.ok(html.includes("g.style.visibility='hidden'"));
});
test('QA486: 3D는 화면이 닫히면 스스로 멈추고 WebGL을 정리한다',()=>{
  assert.ok(html.includes('if(!g.isConnected||!cv.isConnected){done();return}'));
  assert.ok(html.includes('r.forceContextLoss()'));
});
test('QA486: 손 흔들기 버튼은 없고 박수는 남아 있다',()=>{
  assert.ok(!html.includes("add('ctxwave'"));
  assert.ok(!html.includes("bt('actorWave'"));
  assert.ok(html.includes("bt('actorClap','','박수')"));
});
