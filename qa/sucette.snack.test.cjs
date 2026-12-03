/* 12/03: 1층 매점 신규 메뉴 「캐러멜 막대사탕」(Sucette au caramel) — 구매·섭취·수집 연동 */
const test=require('node:test');const assert=require('node:assert');const fs=require('fs');const path=require('path');
const root=path.join(__dirname,'..');const s=fs.readFileSync(path.join(root,'index.html'),'utf8');
test('캐러멜 막대사탕: 메뉴·이름·설명·3D·진열·수집·이미지가 모두 연결됨',()=>{
  assert(/shop:\[[^\]]*'sucette'\]/.test(s),'1층 매점 메뉴에 있음');
  assert(s.includes("sucette:['🍭','캐러멜 막대사탕']"),'이름');
  assert(/"sucette":"[^"]+"/.test(s),'설명');
  assert(s.includes("k==='sucette'||k==='sucette_w'"),'3D 모델(손에 든 것·진열용)');
  assert(s.includes("'sucette-pierrot'"),'피에로 사탕 진열대');
  assert(/sucette:\{nm:'막대사탕 포장지'/.test(s),'먹은 뒤 포장지 수집');
  assert(s.includes("P.sucette=B+'sucette_c.webp'")&&s.includes("G.sucette=B+'sucette_wrap_c.webp'"),'제품·수집 이미지 연결');
  for(const f of ['sucette_c.webp','sucette_pkg_c.webp','sucette_wrap_c.webp'])assert(fs.existsSync(path.join(root,'qa95_assets','snack',f)),f+' 있음');
  assert(!/Pierrot Gourmand/i.test(s.slice(s.indexOf('function qaSucArt'),s.indexOf('function itemMesh'))),'실제 상표명을 그리지 않음');
});
