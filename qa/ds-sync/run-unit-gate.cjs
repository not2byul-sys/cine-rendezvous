#!/usr/bin/env node
/*
 * 22-4: 단위 테스트 게이트 — "새 실패 0"을 명시적 기준선과 비교해 판정한다.
 *   node --test qa/*.test.cjs 를 돌려 실패한 테스트 이름을 known-test-failures.json과 비교한다.
 *   - 기준선에 없는 실패가 하나라도 있으면 실패.
 *   - 기준선의 테스트가 통과하게 됐는데 기준선에서 안 지웠으면 실패(기준선은 줄어드는 방향으로만).
 *   - 테스트가 하나도 실행되지 않았거나 결과를 읽지 못하면 실패(미실행 = 실패).
 * 통과해도 "기존 실패 N건이 그대로 남아 있다"를 함께 출력한다. 23건 실패는 합격이 아니다.
 * 사용: node qa/ds-sync/run-unit-gate.cjs [저장소]
 */
'use strict';
const { spawnSync } = require('child_process'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '../..'));
const files = fs.readdirSync(path.join(root, 'qa')).filter(f => f.endsWith('.test.cjs')).sort().map(f => path.join('qa', f));
if (!files.length) { console.log('FAIL: 테스트 파일이 없다'); process.exit(1) }
const r = spawnSync(process.execPath, ['--test', '--test-reporter=tap', ...files], { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const out = (r.stdout || '') + (r.stderr || ''), num = k => { const m = out.match(new RegExp('^# ' + k + ' (\\d+)', 'm')); return m ? +m[1] : null };
const tests = num('tests'), pass = num('pass'), fail = num('fail');
if (tests == null || pass == null || fail == null || tests === 0) { console.log('FAIL: 테스트 결과를 읽지 못했다(미실행은 실패로 본다)\n' + out.slice(-2000)); process.exit(1) }
/* 최상위 테스트만(들여쓰기 없는 not ok) — 파일 단위 래퍼 줄은 제외 */
const failed = [...out.matchAll(/^not ok \d+ - (.*)$/gm)].map(m => m[1].trim()).filter(n => !/\.test\.cjs$/.test(n));
const base = JSON.parse(fs.readFileSync(path.join(root, 'qa/ds-sync/known-test-failures.json'), 'utf8')).names;
const set = a => new Set(a), F = set(failed), B = set(base);
const added = failed.filter(n => !B.has(n)), fixed = base.filter(n => !F.has(n));
console.log(`단위 테스트: ${tests}개 중 통과 ${pass} · 실패 ${fail} (기준선 ${base.length}건)`);
if (added.length) { console.log(`\nFAIL: 기준선에 없는 새 실패 ${added.length}건`); for (const n of added) console.log('  + ' + n) }
if (fixed.length) { console.log(`\nFAIL: 기준선의 ${fixed.length}건이 이제 통과한다 — known-test-failures.json에서 지워 커밋할 것`); for (const n of fixed) console.log('  - ' + n) }
if (failed.length !== fail) console.log(`\n주의: 실패 수(${fail})와 읽은 실패 이름 수(${failed.length})가 다르다`);
if (added.length || fixed.length || failed.length !== fail) process.exit(1);
console.log(`\nPASS(기준선 대비): 새 실패 0 — 기존 실패 ${base.length}건은 그대로 남아 있다(합격 아님, 해소 대상).`);
