#!/usr/bin/env node
/* 토큰 추가 단계의 안전 검사(노션 12.6): AS-IS(12/03 r2 기준 tokens.css 사본)의 옛 이름 583개가
 * 새 tokens.css에서도 같은 계산값(PC · Mobile)을 갖는지 대조한다.
 *   - 현재 런타임 코드가 쓰는 이름의 값이 달라지면 실패(종료 코드 1).
 *   - 코드가 쓰지 않는 이름의 값 변화는 Figma 값(TO-BE)으로 간 것이므로 목록만 낸다.
 * "쓰는 이름" 판정: 런타임 파일(css · js · html) 안에 그 이름이 글자 그대로 나오면 쓰는 것으로 본다(var() 뿐 아니라 JS의 getPropertyValue · setProperty 문자열도 포함).
 * 한계(이 검사가 보지 않는 것): ① 이름을 문자열 조합으로 만들어 쓰는 JS ② qa · scripts · design-system · editor · lab 등 런타임 밖 경로 ③ :root 와 480px 이하 두 경우만 계산(속성 스코프 [data-cine-*] 안의 재정의는 tokens-modes-check 가 본다) ④ 화면 결과 — 화면은 330화면 비교가 따로 확인한다.
 * 쓰는 이름의 값을 어느 한쪽에서라도 풀 수 없으면(미정의 참조) 실패로 처리한다.
 * 사용: node qa/ds-sync/tokens-asis-drift.cjs [--json]
 */
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const ROOT = path.join(__dirname, '../..'), MOBILE = '@media (max-width:480px)';
function parse(css) {
  const root = new Map(), mobile = new Map(); let block = null;
  for (const line of css.split('\n')) {
    if (/\{$/.test(line)) { block = line; continue; }
    if (/^\}+$/.test(line)) { block = null; continue; }
    const m = line.match(/^ {2}(--[^\s:;(){}]+):(.*);$/); if (!m || !block) continue;
    if (block === ':root{') root.set(m[1], m[2]); else if (block === MOBILE + '{:root{') mobile.set(m[1], m[2]);
  }
  return { root, mobile };
}
function resolve(t, name, mob, depth = 0) {
  const v = mob && t.mobile.has(name) ? t.mobile.get(name) : t.root.get(name);
  if (v === undefined || depth > 24) return undefined;
  let m = v.match(/^var\((--[^\s,()]+)\)$/); if (m) return resolve(t, m[1], mob, depth + 1);
  m = v.match(/^calc\(var\((--[^\s,()]+)\) \* 1px\)$/); if (m) { const r = resolve(t, m[1], mob, depth + 1); return r === undefined ? undefined : r + 'px'; }
  return v;
}
function run() {
  const asis = parse(fs.readFileSync(path.join(ROOT, 'scripts/design-tokens/asis-r2.css'), 'utf8'));
  const now = parse(fs.readFileSync(path.join(ROOT, 'ui545/tokens/tokens.css'), 'utf8'));
  const files = execSync('git ls-files', { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 }).split('\n')
    .filter(f => /\.(css|js|html)$/.test(f) && !/^(qa|scripts|vendor|node_modules|design-handoff|functions|design-system|editor|lab)/.test(f) && f !== 'ui545/tokens/tokens.css');
  const direct = new Map();
  for (const f of files) for (const m of fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/--[A-Za-z0-9_\u0080-\uffff-]+/g)) if (asis.root.has(m[0])) direct.set(m[0], (direct.get(m[0]) || 0) + 1);
  const missing = [], drift = [], unresolved = [];
  for (const n of asis.root.keys()) {
    if (!now.root.has(n)) { missing.push(n); continue; }
    const a = [resolve(asis, n, false), resolve(asis, n, true)], b = [resolve(now, n, false), resolve(now, n, true)];
    if (direct.has(n) && [...a, ...b].some(x => x === undefined || /var\(/.test(x))) unresolved.push(n);
    if (a[0] !== b[0] || a[1] !== b[1]) drift.push({ name: n, asis: a[0] === a[1] ? a[0] : a.join(' / '), now: b[0] === b[1] ? b[0] : b.join(' / '), uses: direct.get(n) || 0 });
  }
  return { total: asis.root.size, missing, drift, usedDrift: drift.filter(d => d.uses), unresolved, direct: direct.size, files: files.length };
}
module.exports = { run, parse, resolve };
if (require.main === module) {
  const r = run();
  const fail = r.missing.length || r.usedDrift.length || r.unresolved.length || !r.direct || !r.files;
  if (process.argv.includes('--json')) { console.log(JSON.stringify(r, null, 1)); process.exit(fail ? 1 : 0); }
  console.log(`AS-IS 이름 ${r.total}개 · 조사한 런타임 파일 ${r.files}개 · 현재 코드가 쓰는 이름 ${r.direct}개`);
  if (r.unresolved.length) console.log('값을 풀 수 없는 이름: ' + r.unresolved.join(', '));
  console.log(`없어진 이름: ${r.missing.length}${r.missing.length ? ' → ' + r.missing.join(', ') : ''}`);
  console.log(`계산값이 달라진 이름: ${r.drift.length}개 (코드가 쓰는 것 ${r.usedDrift.length}개)`);
  for (const d of r.usedDrift) console.log(`  [사용 ${d.uses}] ${d.name}: ${d.asis} → ${d.now}`);
  console.log(fail ? '실패: 코드가 쓰는 옛 이름의 값이 달라짐(고정 목록 또는 생성 규칙 확인)' : '통과: 코드가 쓰는 옛 이름의 계산값은 모두 그대로');
  process.exit(fail ? 1 : 0);
}
