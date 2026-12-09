#!/usr/bin/env node
/* 토큰 추가 단계의 안전 검사(노션 12.6): AS-IS(12/03 r2 기준 tokens.css 사본)의 옛 이름 583개가
 * 새 tokens.css에서도 같은 계산값(PC · Mobile)을 갖는지 대조한다.
 *   - 현재 런타임 코드가 쓰는 이름의 값이 달라지면 실패(종료 코드 1).
 *   - 코드가 쓰지 않는 이름의 값 변화는 Figma 값(TO-BE)으로 간 것이므로 목록만 낸다.
 * "쓰는 이름" 판정: 런타임 파일(css · js · html) 안에 그 이름이 글자 그대로 나오면 쓰는 것으로 본다(var() 뿐 아니라 JS의 getPropertyValue · setProperty 문자열도 포함).
 * 한계(이 검사가 보지 않는 것): ① 이름을 문자열 조합으로 만들어 쓰는 JS ② qa · scripts · design-system · editor · lab 등 런타임 밖 경로 ③ :root 와 480px 이하 두 경우만 계산(속성 스코프 [data-cine-*] 안의 재정의는 tokens-modes-check 가 본다) ④ 화면 결과 — 화면은 330화면 비교가 따로 확인한다.
 * 쓰는 이름의 값을 어느 한쪽에서라도 풀 수 없으면(미정의 참조) 실패로 처리한다.
 * TO-BE 전환(13-A~): Figma 바인딩 근거로 새 값을 쓰기 시작한 옛 이름은 scripts/design-tokens/tobe-adopted.json 에 적는다
 *   (이름 · 쓰는 파일 · 선택자 · 속성 · 변수 ID · 전/후 값 · 근거 · 승인자). 허용되는 것은 "그 파일의 그 선택자 · 속성에서만 쓰는 경우"뿐이다.
 *   같은 이름을 다른 런타임 파일 · 다른 선언이 하나라도 쓰거나, 전/후 값이 목록과 다르면 계속 실패한다.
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
/* 파일 안에서 그 이름을 쓰는 선언을 [선택자, 속성] 으로 모은다(주석 제외, 단순 규칙 블록 기준) */
function usesIn(css, name) {
  const out = []; const body = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of body.matchAll(/([^{}]+)\{([^{}]*)\}/g)) for (const d of m[2].split(';')) { const k = d.indexOf(':'); if (k < 0) continue; if (new RegExp(name.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + '(?![A-Za-z0-9_-])').test(d.slice(k + 1))) out.push([m[1].trim().replace(/\s+/g, ' '), d.slice(0, k).trim()]); }
  return out;
}
function run(opts = {}) {
  const asis = parse(fs.readFileSync(path.join(ROOT, 'scripts/design-tokens/asis-r2.css'), 'utf8'));
  const now = parse(fs.readFileSync(path.join(ROOT, 'ui545/tokens/tokens.css'), 'utf8'));
  const files = execSync('git ls-files', { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 }).split('\n')
    .filter(f => /\.(css|js|html)$/.test(f) && !/^(qa|scripts|vendor|node_modules|design-handoff|functions|design-system|editor|lab)/.test(f) && f !== 'ui545/tokens/tokens.css');
  const direct = new Map(), where = new Map();
  for (const f of files) for (const m of fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/--[A-Za-z0-9_\u0080-\uffff-]+/g)) if (asis.root.has(m[0])) { direct.set(m[0], (direct.get(m[0]) || 0) + 1); if (!where.has(m[0])) where.set(m[0], new Set()); where.get(m[0]).add(f); }
  const missing = [], drift = [], unresolved = [];
  for (const n of asis.root.keys()) {
    if (!now.root.has(n)) { missing.push(n); continue; }
    const a = [resolve(asis, n, false), resolve(asis, n, true)], b = [resolve(now, n, false), resolve(now, n, true)];
    if (direct.has(n) && [...a, ...b].some(x => x === undefined || /var\(/.test(x))) unresolved.push(n);
    if (a[0] !== b[0] || a[1] !== b[1]) drift.push({ name: n, asis: a[0] === a[1] ? a[0] : a.join(' / '), now: b[0] === b[1] ? b[0] : b.join(' / '), uses: direct.get(n) || 0 });
  }
  // TO-BE 전환 목록: 이름을 쓰는 런타임 파일이 목록의 파일뿐이고, 그 파일 안의 사용이 목록의 (선택자, 속성)뿐이며, 전/후 값이 목록과 같을 때만 허용
  const adoptPath = opts.adoptedPath || path.join(ROOT, 'scripts/design-tokens/tobe-adopted.json'); const adopted = opts.adopted || (fs.existsSync(adoptPath) ? JSON.parse(fs.readFileSync(adoptPath, 'utf8')).entries || [] : []);
  const adoptedOk = [], adoptProblems = [];
  for (const a of adopted) if (!a.name || !a.file || !a.selector || !a.property || !a.variableId || !a.asis || !a.tobe || !a.evidence || !a.approvedBy) adoptProblems.push('TO-BE 전환 목록 형식 오류(name · file · selector · property · variableId · asis · tobe · evidence · approvedBy 필수): ' + JSON.stringify(a).slice(0, 90));
  const usedDrift = [];
  for (const d of drift.filter(x => x.uses)) { const list = adopted.filter(a => a.name === d.name); if (!list.length) { usedDrift.push(d); continue; }
    const fs2 = [...(where.get(d.name) || [])]; const extraFiles = fs2.filter(f => !list.some(a => a.file === f)); let bad = extraFiles.length ? '목록에 없는 파일이 씀: ' + extraFiles.join(', ') : '';
    for (const f of fs2) { if (bad) break; const uses = usesIn(fs.readFileSync(path.join(ROOT, f), 'utf8'), d.name); const extra = uses.filter(([sel, prop]) => !list.some(a => a.file === f && a.selector === sel && a.property === prop)); if (extra.length || !uses.length) bad = '목록에 없는 선언이 씀: ' + f + ' ' + (extra.map(u => u.join(' { ') + ' }').join(' / ') || '(선언 밖 사용)'); }
    if (!bad && list.some(a => a.asis !== d.asis || a.tobe !== d.now)) bad = '전/후 값이 목록과 다름: ' + d.asis + ' → ' + d.now;
    if (bad) usedDrift.push({ ...d, adoptedProblem: bad }); else adoptedOk.push({ ...d, files: fs2 }); }
  return { total: asis.root.size, missing, drift, usedDrift, adoptedOk, adoptProblems, unresolved, direct: direct.size, files: files.length };
}
module.exports = { run, parse, resolve, usesIn };
if (require.main === module) {
  const r = run();
  const fail = r.missing.length || r.usedDrift.length || r.adoptProblems.length || r.unresolved.length || !r.direct || !r.files;
  if (process.argv.includes('--json')) { console.log(JSON.stringify(r, null, 1)); process.exit(fail ? 1 : 0); }
  console.log(`AS-IS 이름 ${r.total}개 · 조사한 런타임 파일 ${r.files}개 · 현재 코드가 쓰는 이름 ${r.direct}개`);
  if (r.unresolved.length) console.log('값을 풀 수 없는 이름: ' + r.unresolved.join(', '));
  console.log(`없어진 이름: ${r.missing.length}${r.missing.length ? ' → ' + r.missing.join(', ') : ''}`);
  console.log(`계산값이 달라진 이름: ${r.drift.length}개 (코드가 쓰는 것 ${r.usedDrift.length}개)`);
  for (const d of r.usedDrift) console.log(`  [사용 ${d.uses}] ${d.name}: ${d.asis} → ${d.now}` + (d.adoptedProblem ? ' — TO-BE 전환 목록에 있으나 허용 범위 밖: ' + d.adoptedProblem : ''));
  for (const d of r.adoptedOk) console.log(`  [TO-BE 전환 · 허용] ${d.name}: ${d.asis} → ${d.now} (쓰는 곳 ${d.files.join(', ')})`);
  for (const p of r.adoptProblems) console.log('  ' + p);
  console.log(fail ? '실패: 코드가 쓰는 옛 이름의 값이 달라짐(고정 목록 또는 생성 규칙 확인)' : '통과: 코드가 쓰는 옛 이름의 계산값은 모두 그대로');
  process.exit(fail ? 1 : 0);
}
