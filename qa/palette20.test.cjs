const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','editor','catalog.js'),'utf8');
test('의상 팔레트: 기존 12색·순서 유지 + 신규 8색이 뒤에 추가',()=>{
  const p=JSON.parse(src.match(/export const palette = (\[.*?\]);/)[1]);
  assert.equal(p.length,20);
  assert.deepEqual(p.slice(0,12),["#E5DBC5","#BE9A6B","#B39745","#AC5738","#813B43","#C18D89","#777A48","#8A9B84","#78929E","#79566C","#573521","#393638"]);
  assert.deepEqual(p.slice(12),["#F05537","#C3DBC7","#C2A059","#F6C2AD","#E3E0D3","#444E22","#152349","#9B732A"]);
  assert(p.every(h=>/^#[0-9A-F]{6}$/.test(h)));
  assert(src.includes('top:palette[4],bottom:palette[0],hat:palette[8]'),'기본값 유지');
});
