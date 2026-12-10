// 22-4: 공통 소유권 정적 검사(qa/ds-sync/ownership-check.cjs)를 단위 테스트에 연결 — 자체 검사 + 기준선 대비 새 위반 0
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const O = require('./ds-sync/ownership-check.cjs'), root = path.join(__dirname, '..');
test('22-4 공통 소유권 검사: 위반 fixture는 실패하고 정상 fixture는 통과한다', () => {
  const log = console.log; const lines = []; console.log = s => lines.push(String(s)); let ok; try { ok = O.selfTest() } finally { console.log = log }
  assert.ok(ok, lines.filter(l => l.startsWith('FAIL')).join('\n'));
});
test('22-4 공통 소유권 검사: 실제 트리에서 기준선에 없는 새 위반 0, 기준선은 줄어드는 방향으로만', () => {
  const basePath = path.join(root, 'qa/ds-sync/ownership-baseline.json'); assert.ok(fs.existsSync(basePath), '기준선 파일 없음 — 미실행은 실패');
  const tree = O.loadTree(root); assert.ok(tree.masters.size >= 100, '마스터 클래스를 읽지 못함: ' + tree.masters.size); assert.ok(tree.files.length >= 4, '검사 파일을 읽지 못함');
  const vs = O.analyze(tree.files, tree.masters), c = O.compare(vs, JSON.parse(fs.readFileSync(basePath, 'utf8')));
  assert.deepStrictEqual(c.added, [], '새 위반:\n' + c.added.join('\n'));
  assert.deepStrictEqual(c.resolved, [], '기준선보다 줄었음 — node qa/ds-sync/ownership-check.cjs --update-baseline 후 커밋:\n' + c.resolved.join('\n'));
});
