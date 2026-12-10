// 22-4: 공통 소유권 정적 검사(qa/ds-sync/ownership-check.cjs)를 단위 테스트에 연결 — 자체 검사 + 기준선 대비 새 위반 0
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const O = require('./ds-sync/ownership-check.cjs'), root = path.join(__dirname, '..');
test('22-4 공통 소유권 검사: 위반 fixture는 실패하고 정상 fixture는 통과한다', () => {
  const log = console.log; const lines = []; console.log = s => lines.push(String(s)); let ok; try { ok = O.selfTest() } finally { console.log = log }
  assert.ok(ok, lines.filter(l => l.startsWith('FAIL')).join('\n'));
});
test('22-4 공통 소유권 검사: 실제 트리에서 기준선에 없는 새 위반 0, 기준선은 줄어드는 방향으로만', () => {
  const basePath = path.join(root, 'qa/ds-sync/ownership-baseline.json'); assert.ok(fs.existsSync(basePath), '기준선 파일 없음 — 미실행은 실패');
  const tree = O.loadTree(root); assert.deepStrictEqual(O.coverageProblems(tree), [], '검사 범위 문제(읽지 못한 것은 통과가 아니다)');
  const vs = O.analyze(tree.files, tree.masters), c = O.compare(vs, JSON.parse(fs.readFileSync(basePath, 'utf8')));
  assert.deepStrictEqual(c.added, [], '새 위반:\n' + c.added.join('\n'));
  assert.deepStrictEqual(c.resolved, [], '기준선보다 줄었음 — node qa/ds-sync/ownership-check.cjs --update-baseline 후 커밋:\n' + c.resolved.join('\n'));
});
test('22-4 단위 테스트 게이트 · 실제 화면 구조 게이트: 판정 규칙 자체 검사(새 실패 · 삭제 · skip/todo · 미실행 · 기준선 증가는 실패)', () => {
  const quiet = fn => { const log = console.log, lines = []; console.log = s => lines.push(String(s)); try { return [fn(), lines] } finally { console.log = log } };
  for (const m of ['./ds-sync/run-unit-gate.cjs', './ds-sync/run-structure-gate.cjs']) { const [ok, lines] = quiet(() => require(m).selfTest()); assert.ok(ok, m + '\n' + lines.filter(l => l.startsWith('FAIL')).join('\n')) }
});
test('22-4 bridge 검사: 컴포넌트 파일 안의 화면 전용 다리(화면 ID · body 상태 · !important 규격 선언) — fixture 자체 검사 + 실제 트리에서 새 bridge 0', () => {
  const B = require('./ds-sync/bridge-check.cjs'), log = console.log, lines = []; console.log = s => lines.push(String(s)); let ok; try { ok = B.selfTest() } finally { console.log = log }
  assert.ok(ok, lines.filter(l => l.startsWith('FAIL')).join('\n'));
  const blPath = path.join(root, B.BASELINE); assert.ok(fs.existsSync(blPath), 'bridge 기준선 파일 없음 — 미실행은 실패');
  const files = B.loadOwners(root); assert.deepStrictEqual(B.coverageProblems(files), [], '검사 범위 문제');
  const res = B.judge(B.analyze(files), JSON.parse(fs.readFileSync(blPath, 'utf8')), null);
  assert.deepStrictEqual(res.added, [], '새 bridge:\n' + res.added.join('\n'));
  assert.deepStrictEqual(res.resolved, [], '기준선보다 줄었음 — node qa/ds-sync/bridge-check.cjs --update-baseline 후 커밋:\n' + res.resolved.join('\n'));
});
test('22-A P0 회귀: 닫힌 dialog 는 공통 모달 마스터에서 숨긴다(.cine-dialog-frame{display:flex} 가 브라우저 기본 숨김을 이기지 않게)', () => {
  const css = fs.readFileSync(path.join(root, 'ui545/components/modal-master.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = O.parseRules(css), frame = rules.find(r => r.selector === '.cine-dialog-frame' && r.decls.some(d => d.prop === 'display' && d.value !== 'none'));
  assert.ok(frame, '전제: .cine-dialog-frame 이 display 를 정한다(이 전제가 바뀌면 테스트를 다시 볼 것)');
  const hide = rules.find(r => /^dialog\.cine-dialog-frame:not\(\[open\]\)$/.test(r.selector.replace(/\s+/g, '')) && r.decls.some(d => d.prop === 'display' && /^none(!important)?$/.test(d.value.replace(/\s+/g, ''))));
  assert.ok(hide, '닫힌 dialog 를 숨기는 규칙이 없다: dialog.cine-dialog-frame:not([open]){display:none}');
});
