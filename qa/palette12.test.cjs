// 12/03 테배: ChatGPT의 이전 12색 복원(chatgpt-dev 7602231, 사용자 직접 지시 12/02 15:53)을 적용한 통합 상태를 고정한다.
// 기존 qa/palette20.test.cjs(12색 뒤 8색 추가, claude-dev 67992e3)는 같은 줄 충돌에서 12색을 우선하면서 이 테스트로 대체했다.
// 8색(#F05537 #C3DBC7 #C2A059 #F6C2AD #E3E0D3 #444E22 #152349 #9B732A)을 다시 붙이기로 하면 20색 기준으로 고친다.
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','editor','catalog.js'),'utf8');
test('의상 팔레트: 이전 12색 복원·순서 유지, 기본값 매핑 유지',()=>{
  const p=JSON.parse(src.match(/export const palette = (\[.*?\]);/)[1].replace(/'/g,'"'));
  assert.equal(p.length,12);
  assert.deepEqual(p,["#A92A36","#CD8237","#D6A12A","#3F5A34","#2F6A6A","#2A3A5E","#6C4A6F","#6A3A1E","#E9DCC3","#AB9DD1","#7C7773","#E9A8B8"]);
  assert(p.every(h=>/^#[0-9A-F]{6}$/.test(h)));
  assert(src.includes('top:palette[4],bottom:palette[0],hat:palette[8]'),'기본값 유지');
});
