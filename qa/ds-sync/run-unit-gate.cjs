#!/usr/bin/env node
/*
 * 22-4: 단위 테스트 게이트 — "새 실패 0"을 명시적 기준선과 병합 대상(base)에 비교해 판정한다.
 *
 * 실패로 보는 것(fail closed)
 *   1. 기준선(known-test-failures.json)에 없는 실패.
 *   2. 기준선의 테스트가 통과하게 됐는데 기준선에서 안 지움(기준선은 줄어드는 방향으로만).
 *   3. --base-ref를 주면 base 트리에서도 같은 테스트를 돌려 비교한다:
 *      - base에서 통과하던 테스트가 head에서 실패 · 사라짐(삭제 · 이름 변경) → 실패. 의도한 삭제/개명은 기준선 파일 removedTests에 사유와 함께 적어야 한다.
 *      - head의 실패 이름 · 실패 수 · 기준선 이름이 base보다 늘어남 → 실패.
 *      - 테스트 총수가 base보다 줄어듦 → 실패(removedTests에 적힌 수만큼만 허용).
 *   4. skip / todo / cancelled가 1건이라도 있음(기준선 allowSkipped · allowTodo에 적힌 수 초과).
 *   5. 프로세스 실행 오류 · 신호 종료 · TAP 요약을 못 읽음 · 0개 실행 · 테스트 파일 중 하나라도 결과에 안 나타남.
 * 통과해도 "기존 실패 N건이 그대로 남아 있다"를 출력한다. 23건 실패는 합격이 아니다.
 *
 * 사용: node qa/ds-sync/run-unit-gate.cjs [저장소] [--base-ref <git ref>] [--self-test]
 */
'use strict';
const { spawnSync } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');

function runTests(root) {
  const qa = path.join(root, 'qa'); if (!fs.existsSync(qa)) return { error: 'qa 폴더가 없다' };
  const files = fs.readdirSync(qa).filter(f => f.endsWith('.test.cjs')).sort(); if (!files.length) return { error: '테스트 파일이 없다' };
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=tap', ...files.map(f => path.join('qa', f))], { cwd: root, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024, timeout: 15 * 60 * 1000 });
  if (r.error) return { error: '테스트 프로세스 실행 오류: ' + r.error.message };
  if (r.signal || r.status == null) return { error: '테스트 프로세스가 신호로 끝났다: ' + r.signal };
  return parseTap((r.stdout || '') + '\n' + (r.stderr || ''), files.map(f => ({ file: f, titles: titlesOf(fs.readFileSync(path.join(qa, f), 'utf8')) })));
}
/* 테스트 파일에 적힌 제목(문자열 리터럴만) — 파일이 실제로 실행됐는지 확인하는 데 쓴다 */
function titlesOf(src) { return [...src.matchAll(/\btest\(\s*(['"`])((?:\\.|(?!\1)[^\\])*)\1/g)].map(m => m[2].replace(/\\(['"`\\])/g, '$1')); }
function parseTap(out, files) {
  const num = k => { const m = out.match(new RegExp('^# ' + k + ' (\\d+)', 'm')); return m ? +m[1] : null };
  const s = { tests: num('tests'), pass: num('pass'), fail: num('fail'), skipped: num('skipped'), todo: num('todo'), cancelled: num('cancelled') };
  if (s.tests == null || s.pass == null || s.fail == null) return { error: 'TAP 요약을 읽지 못했다(미실행은 실패)\n' + out.slice(-1500) };
  if (s.tests === 0) return { error: '실행된 테스트가 0개다' };
  const line = /^(ok|not ok) \d+ - (.*?)(?:\s+# (SKIP|TODO)\b.*)?$/gm, passed = [], failed = [], directives = [];
  for (const m of out.matchAll(line)) { const name = m[2].trim(); if (m[3]) directives.push(m[3] + ': ' + name); (m[1] === 'ok' ? passed : failed).push(name) }
  const seen = new Set(passed.concat(failed)), missingFiles = (files || []).filter(f => f.titles.length && !f.titles.some(t => seen.has(t))).map(f => f.file);
  return { ...s, passed, failed, directives, missingFiles };
}

function judge(head, baseline, base) {
  const problems = [], B = new Set(baseline.names || []), F = new Set(head.failed), removed = baseline.removedTests || [];
  const added = head.failed.filter(n => !B.has(n)), fixed = (baseline.names || []).filter(n => !F.has(n));
  if (added.length) problems.push(`기준선에 없는 새 실패 ${added.length}건:\n` + added.map(n => '  + ' + n).join('\n'));
  if (fixed.length) problems.push(`기준선의 ${fixed.length}건이 이제 통과하거나 사라졌다 — known-test-failures.json에서 지워 커밋할 것:\n` + fixed.map(n => '  - ' + n).join('\n'));
  if (head.failed.length !== head.fail) problems.push(`실패 수(${head.fail})와 읽은 실패 이름 수(${head.failed.length})가 다르다`);
  if ((head.skipped || 0) > (baseline.allowSkipped || 0)) problems.push(`skip ${head.skipped}건(허용 ${baseline.allowSkipped || 0}) — 테스트를 건너뛰어 통과시키지 않는다`);
  if ((head.todo || 0) > (baseline.allowTodo || 0)) problems.push(`todo ${head.todo}건(허용 ${baseline.allowTodo || 0})`);
  if (head.cancelled) problems.push(`cancelled ${head.cancelled}건 — 끝까지 실행되지 않은 테스트가 있다`);
  if (head.directives.length > (baseline.allowSkipped || 0) + (baseline.allowTodo || 0)) problems.push('SKIP/TODO 지시가 붙은 테스트:\n' + head.directives.map(n => '  ~ ' + n).join('\n'));
  if (head.missingFiles.length) problems.push('결과에 나타나지 않은 테스트 파일(실행 안 됨):\n' + head.missingFiles.map(n => '  ? ' + n).join('\n'));
  if (base) {
    const all = new Set(head.passed.concat(head.failed)), R = new Set(removed.map(x => x.name));
    const gone = base.passed.filter(n => !all.has(n) && !R.has(n)), broke = base.passed.filter(n => F.has(n));
    if (gone.length) problems.push(`base에서 통과하던 테스트 ${gone.length}건이 사라졌다(삭제 · 개명은 removedTests에 사유와 함께 기록):\n` + gone.map(n => '  x ' + n).join('\n'));
    if (broke.length) problems.push(`base에서 통과하던 테스트 ${broke.length}건이 실패한다:\n` + broke.map(n => '  ! ' + n).join('\n'));
    const BF = new Set(base.failed), newNames = head.failed.filter(n => !BF.has(n)), grownBase = (baseline.names || []).filter(n => !BF.has(n));
    if (newNames.length) problems.push(`base에 없던 실패 이름 ${newNames.length}건:\n` + newNames.map(n => '  + ' + n).join('\n'));
    if (grownBase.length) problems.push(`기준선에 base에서 실패하지 않던 이름 ${grownBase.length}건이 들어 있다(기준선 증가 금지):\n` + grownBase.map(n => '  ^ ' + n).join('\n'));
    if (head.fail > base.fail) problems.push(`실패 수가 늘었다: base ${base.fail} → head ${head.fail}`);
    if (head.tests < base.tests - removed.length) problems.push(`테스트 수가 줄었다: base ${base.tests} → head ${head.tests} (removedTests ${removed.length}건만 허용)`);
    for (const x of removed) if (!x.reason) problems.push('removedTests에 사유가 없다: ' + x.name);
  }
  return problems;
}

function baseTree(root, ref) {
  const ok = spawnSync('git', ['rev-parse', '--verify', ref + '^{commit}'], { cwd: root, encoding: 'utf8' }); if (ok.error || ok.status !== 0) return { error: 'base ref를 찾지 못했다: ' + ref };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'unit-base-')), w = spawnSync('git', ['worktree', 'add', '--detach', '--force', dir, ok.stdout.trim()], { cwd: root, encoding: 'utf8' });
  if (w.error || w.status !== 0) return { error: 'base 트리를 꺼내지 못했다: ' + (w.stderr || (w.error && w.error.message)) };
  return { dir, sha: ok.stdout.trim(), cleanup: () => { spawnSync('git', ['worktree', 'remove', '--force', dir], { cwd: root }); fs.rmSync(dir, { recursive: true, force: true }) } };
}

function selfTest() {
  const res = []; const check = (name, pass) => { res.push(pass); console.log((pass ? 'PASS ' : 'FAIL ') + name) };
  const tap = (lines, sum) => lines.join('\n') + '\n' + Object.entries({ tests: 0, pass: 0, fail: 0, cancelled: 0, skipped: 0, todo: 0, ...sum }).map(([k, v]) => `# ${k} ${v}`).join('\n');
  const H = (lines, sum, files) => parseTap(tap(lines, sum), files), bl = { names: ['old fail'] };
  const base = H(['ok 1 - a', 'ok 2 - b', 'not ok 3 - old fail'], { tests: 3, pass: 2, fail: 1 });
  const same = H(['ok 1 - a', 'ok 2 - b', 'not ok 3 - old fail'], { tests: 3, pass: 2, fail: 1 });
  check('그대로면 통과', judge(same, bl, base).length === 0);
  check('새 실패는 실패', judge(H(['ok 1 - a', 'not ok 2 - b', 'not ok 3 - old fail'], { tests: 3, pass: 1, fail: 2 }), bl, base).some(p => /새 실패/.test(p)));
  check('새 실패를 기준선에 같이 넣어도 실패(base 대비 증가)', judge(H(['ok 1 - a', 'not ok 2 - b', 'not ok 3 - old fail'], { tests: 3, pass: 1, fail: 2 }), { names: ['old fail', 'b'] }, base).some(p => /기준선 증가 금지|통과하던 테스트/.test(p)));
  check('기준선 테스트가 통과하는데 안 지우면 실패', judge(H(['ok 1 - a', 'ok 2 - b', 'ok 3 - old fail'], { tests: 3, pass: 3, fail: 0 }), bl, base).some(p => /이제 통과/.test(p)));
  check('테스트 삭제는 실패', judge(H(['ok 1 - a', 'not ok 2 - old fail'], { tests: 2, pass: 1, fail: 1 }), bl, base).some(p => /사라졌다/.test(p)));
  check('삭제를 removedTests에 사유와 함께 적으면 통과', judge(H(['ok 1 - a', 'not ok 2 - old fail'], { tests: 2, pass: 1, fail: 1 }), { names: ['old fail'], removedTests: [{ name: 'b', reason: '기능 삭제(서인님 승인 #9 …)' }] }, base).length === 0);
  check('removedTests에 사유가 없으면 실패', judge(H(['ok 1 - a', 'not ok 2 - old fail'], { tests: 2, pass: 1, fail: 1 }), { names: ['old fail'], removedTests: [{ name: 'b' }] }, base).some(p => /사유가 없다/.test(p)));
  check('skip은 실패', judge(H(['ok 1 - a', 'ok 2 - b # SKIP 나중에', 'not ok 3 - old fail'], { tests: 3, pass: 1, fail: 1, skipped: 1 }), bl, base).some(p => /skip/.test(p)));
  check('todo는 실패', judge(H(['ok 1 - a', 'not ok 2 - b # TODO', 'not ok 3 - old fail'], { tests: 3, pass: 1, fail: 1, todo: 1 }), bl, base).some(p => /todo/.test(p)));
  check('cancelled는 실패', judge(H(['ok 1 - a', 'ok 2 - b', 'not ok 3 - old fail'], { tests: 3, pass: 2, fail: 1, cancelled: 1 }), bl, base).some(p => /cancelled/.test(p)));
  check('실행되지 않은 테스트 파일은 실패', judge(H(['ok 1 - a', 'ok 2 - b', 'not ok 3 - old fail'], { tests: 3, pass: 2, fail: 1 }, [{ file: 'x.test.cjs', titles: ['never ran'] }]), bl, base).some(p => /나타나지 않은/.test(p)));
  check('요약을 못 읽으면 오류', !!parseTap('garbage').error && !!parseTap(tap([], { tests: 0 })).error);
  check('제목 추출', JSON.stringify(titlesOf("test('a b',()=>{});test(\"c\\\"d\",()=>{})")) === JSON.stringify(['a b', 'c"d']));
  return res.every(Boolean);
}

module.exports = { runTests, parseTap, judge, titlesOf, selfTest };

if (require.main === module) {
  const argv = process.argv.slice(2), bi = argv.indexOf('--base-ref'), baseRef = bi >= 0 ? argv[bi + 1] : null;
  if (argv.includes('--self-test')) { const ok = selfTest(); console.log(ok ? '\n자체 검사 통과' : '\n자체 검사 실패'); process.exit(ok ? 0 : 1) }
  const root = path.resolve(argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--base-ref') || path.join(__dirname, '../..'));
  const fail = msg => { console.log('FAIL: ' + msg); process.exit(1) };
  const blPath = path.join(root, 'qa/ds-sync/known-test-failures.json'); if (!fs.existsSync(blPath)) fail('기준선 파일이 없다(미실행은 실패)');
  const baseline = JSON.parse(fs.readFileSync(blPath, 'utf8')), head = runTests(root); if (head.error) fail(head.error);
  console.log(`단위 테스트(head): ${head.tests}개 중 통과 ${head.pass} · 실패 ${head.fail} · skip ${head.skipped || 0} · todo ${head.todo || 0} · cancelled ${head.cancelled || 0} (기준선 ${baseline.names.length}건)`);
  let base = null;
  if (baseRef) { const t = baseTree(root, baseRef); if (t.error) fail(t.error); try { base = runTests(t.dir) } finally { t.cleanup() } if (base.error) fail('base 테스트 실행 실패: ' + base.error); console.log(`단위 테스트(base ${baseRef} ${t.sha.slice(0, 7)}): ${base.tests}개 중 통과 ${base.pass} · 실패 ${base.fail}`) }
  else console.log('(--base-ref 없음: base 대비 삭제 · 증가 비교는 하지 않았다. CI는 반드시 --base-ref를 넘긴다)');
  const problems = judge(head, baseline, base);
  if (problems.length) { for (const p of problems) console.log('\nFAIL: ' + p); process.exit(1) }
  console.log(`\nPASS(기준선${base ? ' · base' : ''} 대비): 새 실패 0 · 삭제 0 · skip/todo 0 — 기존 실패 ${baseline.names.length}건은 그대로 남아 있다(합격 아님, 해소 대상).`);
}
