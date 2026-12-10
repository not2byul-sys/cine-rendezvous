#!/usr/bin/env node
/*
 * 22-4: 실제 화면 구조 게이트 — g4-screen-run(실제 게임을 열어 Figma 04 Screens 계약과 대조)을 CI에 연결한다.
 *
 * 두 경로표(g4-screen-routes.cjs · g4-screen-routes-common.cjs)를 1280 · 390 · 320에서 실제로 열고,
 * 결과를 기준선(qa/regression/g4-known-failures.json)과 비교한다.
 *   - 기준선에 없는 실패(화면 id@폭) → 실패
 *   - 기준선의 실패가 통과하게 됐는데 안 지움 → 실패(줄어드는 방향으로만)
 *   - 경로표의 화면 × 3폭 중 관찰되지 않은 것 · 러너 오류 · 페이지 오류 → 실패(미실행은 통과가 아니다)
 *   - 기준선 항목에 사유(reason)가 없으면 실패
 * 통과해도 남은 실패 수를 출력한다. 구조가 맞다는 뜻이지 디자인 합격이 아니다(픽셀 · 타이포 · 판정은 22-2).
 *
 *   - --base-ref: 기준선이 base보다 늘었거나, base 경로표에 있던 화면이 사라졌으면 실패(삭제는 removedScreens에 사유 · 승인 근거 필수)
 *   - 경로표가 비었거나 관찰이 0건이면 실패
 *
 * 사용: NODE_PATH=<playwright> node qa/ds-sync/run-structure-gate.cjs [저장소] [--base-ref <git ref>] [--self-test]
 */
'use strict';
const { spawnSync } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const WIDTHS = [1280, 390, 320], TABLES = ['qa/regression/g4-screen-routes.cjs', 'qa/regression/g4-screen-routes-common.cjs'];
const keyOf = r => r.id + '@' + r.w;

/* base = { failures:[key…] | null(기준선 최초 도입), screenIds:[…] | null(경로표 최초 도입) } — 병합 대상의 기준선 · 경로표.
 * head의 기준선과 경로표만 믿으면 "새 실패를 기준선에 추가"하거나 "화면을 경로표에서 삭제"해서 통과할 수 있다. */
function judge(rows, errs, expectedIds, baseline, base) {
  const problems = [], known = new Map((baseline.failures || []).map(f => [f.key, f])), seen = new Map();
  if (!expectedIds.length) problems.push('경로표가 비어 있다 — 검사할 화면이 0개면 통과가 아니다');
  if (!rows.length) problems.push('관찰된 화면이 0건이다 — 미실행은 통과가 아니다');
  if (base) {
    if (base.failures) { const BF = new Set(base.failures), grown = [...known.keys()].filter(k => !BF.has(k)); if (grown.length) problems.push(`기준선이 base보다 ${grown.length}건 늘었다(기준선은 줄어드는 방향으로만):\n` + grown.map(k => '  ^ ' + k).join('\n')) }
    if (base.screenIds) { const removed = new Map((baseline.removedScreens || []).map(x => [x.id, x])), gone = base.screenIds.filter(id => !expectedIds.includes(id));
      const unapproved = gone.filter(id => !removed.has(id)), bad = gone.filter(id => removed.has(id) && !(removed.get(id).reason && removed.get(id).approvalRef));
      if (unapproved.length) problems.push(`base 경로표에 있던 화면 ${unapproved.length}개가 사라졌다(삭제는 removedScreens에 사유 · 승인 근거와 함께 기록):\n` + unapproved.map(k => '  x ' + k).join('\n'));
      if (bad.length) problems.push('removedScreens에 사유(reason) 또는 승인 근거(approvalRef)가 없다: ' + bad.join(', ')) }
  }
  for (const r of rows) { if (seen.has(keyOf(r))) problems.push('같은 화면 · 폭이 두 번 관찰됐다: ' + keyOf(r)); seen.set(keyOf(r), r) }
  const missing = []; for (const id of expectedIds) for (const w of WIDTHS) if (!seen.has(id + '@' + w)) missing.push(id + '@' + w);
  if (missing.length) problems.push(`관찰되지 않은 화면 ${missing.length}건(미실행은 실패):\n` + missing.map(k => '  ? ' + k).join('\n'));
  const failed = rows.filter(r => !r.pass), added = failed.filter(r => !known.has(keyOf(r))), fixed = [...known.keys()].filter(k => seen.has(k) && seen.get(k).pass);
  if (added.length) problems.push(`기준선에 없는 구조 실패 ${added.length}건:\n` + added.map(r => `  + ${keyOf(r)} ${r.name} — ${(r.errors || []).join(' / ')}`).join('\n'));
  if (fixed.length) problems.push(`기준선의 ${fixed.length}건이 이제 통과한다 — g4-known-failures.json에서 지워 커밋할 것:\n` + fixed.map(k => '  - ' + k).join('\n'));
  for (const f of known.values()) if (!f.reason) problems.push('기준선 항목에 사유가 없다: ' + f.key);
  const pageErrs = Object.entries(errs || {}).filter(([, e]) => e && e.length);
  if (pageErrs.length) problems.push('페이지 오류:\n' + pageErrs.map(([w, e]) => `  ! ${w}: ${e.join(' | ')}`).join('\n'));
  return { problems, failed: failed.length, total: rows.length };
}

function selfTest() {
  const res = [], check = (n, p) => { res.push(p); console.log((p ? 'PASS ' : 'FAIL ') + n) };
  const row = (id, w, pass) => ({ id, w, name: id, pass, errors: pass ? [] : ['x'] }), all = pass => WIDTHS.flatMap(w => [row('a', w, true), row('b', w, pass)]);
  const bl = { failures: WIDTHS.map(w => ({ key: 'b@' + w, reason: '표본 없음' })) };
  check('기준선과 같으면 통과', judge(all(false), {}, ['a', 'b'], bl).problems.length === 0);
  check('새 실패는 실패', judge(all(false).map(r => r.id === 'a' && r.w === 390 ? row('a', 390, false) : r), {}, ['a', 'b'], bl).problems.some(p => /기준선에 없는/.test(p)));
  check('기준선 실패가 통과하는데 안 지우면 실패', judge(all(true), {}, ['a', 'b'], bl).problems.some(p => /이제 통과/.test(p)));
  check('관찰 안 된 화면은 실패', judge(all(false).filter(r => !(r.id === 'a' && r.w === 320)), {}, ['a', 'b'], bl).problems.some(p => /관찰되지 않은/.test(p)));
  check('페이지 오류는 실패', judge(all(false), { 1280: ['TypeError'] }, ['a', 'b'], bl).problems.some(p => /페이지 오류/.test(p)));
  check('사유 없는 기준선은 실패', judge(all(false), {}, ['a', 'b'], { failures: WIDTHS.map(w => ({ key: 'b@' + w })) }).problems.some(p => /사유가 없다/.test(p)));
  check('중복 관찰은 실패', judge(all(false).concat([row('a', 1280, true)]), {}, ['a', 'b'], bl).problems.some(p => /두 번/.test(p)));
  check('관찰 0건은 실패', judge([], {}, ['a', 'b'], bl).problems.some(p => /0건/.test(p)));
  check('경로표가 비면 실패', judge([], {}, [], { failures: [] }).problems.some(p => /비어 있다/.test(p)));
  const B = { failures: bl.failures.map(f => f.key), screenIds: ['a', 'b'] };
  check('base와 같으면 통과', judge(all(false), {}, ['a', 'b'], bl, B).problems.length === 0);
  check('새 실패를 기준선에 추가해도 실패(base 대비 증가)', judge(all(false).map(r => r.id === 'a' && r.w === 390 ? row('a', 390, false) : r), {}, ['a', 'b'], { failures: bl.failures.concat([{ key: 'a@390', reason: '끼워 넣기' }]) }, B).problems.some(p => /base보다/.test(p)));
  check('경로표에서 화면을 지우면 실패', judge(WIDTHS.map(w => row('a', w, true)), {}, ['a'], { failures: [] }, B).problems.some(p => /사라졌다/.test(p)));
  check('삭제를 사유 · 승인 근거와 함께 적으면 통과', judge(WIDTHS.map(w => row('a', w, true)), {}, ['a'], { failures: [], removedScreens: [{ id: 'b', reason: '레거시', approvalRef: 'https://github.com/…#issuecomment-1' }] }, B).problems.length === 0);
  check('삭제 기록에 승인 근거가 없으면 실패', judge(WIDTHS.map(w => row('a', w, true)), {}, ['a'], { failures: [], removedScreens: [{ id: 'b', reason: '레거시' }] }, B).problems.some(p => /승인 근거/.test(p)));
  check('기준선 최초 도입(base에 기준선 없음)은 증가 비교를 건너뛴다', judge(all(false), {}, ['a', 'b'], bl, { failures: null, screenIds: ['a', 'b'] }).problems.length === 0);
  return res.every(Boolean);
}

module.exports = { judge, selfTest };

if (require.main === module) {
  const argv = process.argv.slice(2);
  if (argv.includes('--self-test')) { const ok = selfTest(); console.log(ok ? '\n자체 검사 통과' : '\n자체 검사 실패'); process.exit(ok ? 0 : 1) }
  const bi = argv.indexOf('--base-ref'), baseRef = bi >= 0 ? argv[bi + 1] : null;
  const root = path.resolve(argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--base-ref') || path.join(__dirname, '../..')), fail = m => { console.log('FAIL: ' + m); process.exit(1) };
  const blPath = path.join(root, 'qa/regression/g4-known-failures.json'); if (!fs.existsSync(blPath)) fail('기준선 파일이 없다(미실행은 실패)');
  const baseline = JSON.parse(fs.readFileSync(blPath, 'utf8')), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'g4-gate-'));
  let rows = [], errs = {}, expected = [];
  for (const [i, t] of TABLES.entries()) {
    /* 두 경로표에 같은 화면이 있으면(공통 표가 일부를 다시 싣는다) 앞 표에서 본 것은 건너뛴다 — 한 화면은 폭마다 한 번만 관찰한다 */
    const routes = require(path.join(root, t)).filter(r => !expected.includes(r.id)), ids = routes.map(r => r.id); expected = expected.concat(ids);
    const table = path.join(tmp, i + '.routes.cjs'); fs.writeFileSync(table, 'module.exports=' + JSON.stringify(routes) + ';');
    const out = path.join(tmp, i + '.json'), r = spawnSync(process.execPath, [path.join(root, 'qa/regression/g4-screen-run.cjs'), root, table, out], { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 25 * 60 * 1000, env: process.env });
    if (r.error) fail(t + ' 실행 오류: ' + r.error.message); if (r.signal || r.status == null) fail(t + ' 러너가 신호로 끝났다: ' + r.signal);
    if (r.status !== 0 && !fs.existsSync(out)) fail(t + ' 러너 실패(exit ' + r.status + ')\n' + ((r.stderr || '') + (r.stdout || '')).slice(-1500));
    if (!fs.existsSync(out)) fail(t + ' 결과 파일이 없다');
    const j = JSON.parse(fs.readFileSync(out, 'utf8')); rows = rows.concat(j.rows || []); for (const [w, e] of Object.entries(j.errs || {})) errs[t.split('/').pop() + ' ' + w] = e;
    console.log(`${t}: 관찰 ${(j.rows || []).length} · 통과 ${(j.rows || []).filter(x => x.pass).length}`);
  }
  if (new Set(expected).size !== expected.length) fail('한 경로표 안에 같은 화면 id가 두 번 있다');
  /* --base-ref: 병합 대상의 기준선 · 경로표를 git에서 읽어 비교한다. CI는 반드시 넘긴다. */
  let base = null;
  if (baseRef) { const git = a => spawnSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }), ok = git(['rev-parse', '--verify', baseRef + '^{commit}']); if (ok.error || ok.status !== 0) fail('base ref를 찾지 못했다: ' + baseRef);
    const show = p => { const r = git(['show', baseRef + ':' + p]); if (r.error || r.status == null) fail('git show 실행 실패: ' + p); return r.status === 0 ? r.stdout : null };
    const bl = show('qa/regression/g4-known-failures.json'); let ids = [], any = false;
    for (const [i, t] of TABLES.entries()) { const src = show(t); if (src == null) continue; any = true; const f = path.join(tmp, 'base' + i + '.cjs'); fs.writeFileSync(f, src); let mod; try { mod = require(f) } catch (e) { fail('base 경로표를 읽지 못했다: ' + t + ' — ' + e.message) } for (const r of mod) if (!ids.includes(r.id)) ids.push(r.id) }
    base = { failures: bl == null ? null : (JSON.parse(bl).failures || []).map(f => f.key), screenIds: any ? ids : null };
    console.log(`base(${baseRef} ${ok.stdout.trim().slice(0, 7)}): 기준선 ${base.failures ? base.failures.length + '건' : '없음(최초 도입 — 증가 비교 건너뜀, 18건은 검수자가 직접 확인)'} · 경로표 화면 ${base.screenIds ? base.screenIds.length + '개' : '없음'}`) }
  else console.log('(--base-ref 없음: base 대비 기준선 증가 · 화면 삭제 비교는 하지 않았다. CI는 반드시 --base-ref를 넘긴다)');
  const res = judge(rows, errs, expected, baseline, base);
  console.log(`실제 화면 구조: ${expected.length}화면 × ${WIDTHS.length}폭 = ${expected.length * WIDTHS.length} 중 관찰 ${res.total} · 실패 ${res.failed} (기준선 ${baseline.failures.length}건)`);
  if (res.problems.length) { for (const p of res.problems) console.log('\nFAIL: ' + p); process.exit(1) }
  console.log(`\nPASS(기준선 대비): 새 구조 실패 0 · 미관찰 0 · 페이지 오류 0 — 남은 실패 ${baseline.failures.length}건은 사유와 함께 남아 있다(합격 아님). 디자인 판정은 별도.`);
}
