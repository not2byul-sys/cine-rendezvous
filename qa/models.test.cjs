// 247 — media/models 의 .glb 가 예산 · 이름 규칙을 지키는지, 목록(manifest)과 파일이 맞는지 검사.
// 실행: node --test qa/models.test.cjs
const test = require('node:test'); const assert = require('node:assert');
const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..'); const DIR = path.join(ROOT, 'media', 'models');
const BUDGET = { draws: 400, tris: 300000, materials: 40 };
const PREFIX = /^(static|col|cut|door|act)_/;
function readGlb(p) {
  const b = fs.readFileSync(p); assert.equal(b.toString('latin1', 0, 4), 'glTF', p + ' glb 아님');
  const len = b.readUInt32LE(12); return JSON.parse(b.toString('utf8', 20, 20 + len));
}
const man = fs.existsSync(path.join(DIR, 'manifest.json')) ? JSON.parse(fs.readFileSync(path.join(DIR, 'manifest.json'), 'utf8')) : {};

test('247 목록의 파일이 모두 있고, 목록에 없는 .glb 가 없다', () => {
  for (const [k, e] of Object.entries(man)) assert.ok(fs.existsSync(path.join(ROOT, e.file)), k + ' 파일 없음');
  const listed = new Set(Object.values(man).map(e => path.basename(e.file)));
  for (const f of fs.existsSync(DIR) ? fs.readdirSync(DIR) : []) if (f.endsWith('.glb')) assert.ok(listed.has(f), f + ' 가 manifest 에 없음');
});

for (const [k, e] of Object.entries(man)) test('247 ' + k + ': 예산 · 이름 규칙', () => {
  const g = readGlb(path.join(ROOT, e.file)); let draws = 0, tris = 0; const bad = [];
  for (const n of g.nodes || []) {
    if (n.mesh === undefined) continue;
    if (!PREFIX.test(n.name || '')) bad.push(n.name);
    for (const p of g.meshes[n.mesh].primitives) {
      draws++; const a = g.accessors[p.indices !== undefined ? p.indices : p.attributes.POSITION]; tris += Math.floor(a.count / 3);
    }
  }
  assert.deepEqual(bad, [], '이름 규칙 밖 메시');
  assert.ok(draws <= BUDGET.draws, '그리기 횟수 ' + draws);
  assert.ok(tris <= BUDGET.tris, '삼각형 ' + tris);
  assert.ok((g.materials || []).length <= BUDGET.materials, '재질 수');
  const used = g.extensionsUsed || [];
  for (const x of used) assert.ok(['EXT_meshopt_compression', 'KHR_mesh_quantization', 'KHR_materials_emissive_strength'].includes(x), '불러오기 장치가 없는 확장 ' + x);
});

test('247 index.html 이 불러오기 장치를 three 다음에 싣는다', () => {
  const s = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const i3 = s.indexOf('vendor/three.min.js'), ig = s.indexOf('vendor/GLTFLoader.js'), im = s.indexOf('qa247-models.js');
  assert.ok(i3 > 0 && ig > i3 && im > ig);
});
