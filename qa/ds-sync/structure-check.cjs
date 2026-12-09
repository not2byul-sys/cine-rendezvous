#!/usr/bin/env node
/* 디자인 시스템 구조 검사 (1차 버전 · 2026-12-09, 노션 12.7 / CLAUDE.md 10절)
 *
 * 무엇을 막나: "화면 값은 같은데 토큰을 쓰지 않은" 부품 CSS.
 * 부품 CSS(ui545/components/*.css)의 모든 선언을 읽어 아래를 위반으로 센다.
 *   A. 정의되지 않은 var() 참조            (tokens.css · 부품 CSS 어디에도 정의가 없음)
 *   B. 리터럴 fallback  var(--x, #fff)     (미정의 토큰을 가린다)
 *   C. 디자인 리터럴                        (색 · 길이 · 글자 굵기 · 글꼴 이름 · 숫자) — 토큰이어야 할 값
 * 참고(판정 아님, r3 바인딩 자료가 나오면 판정):
 *   D. 값 이름 primitive 참조 (--ds-p-number-42, --ds-p-color-f5ebdf 처럼 값이 이름인 토큰)
 *   E. Master 파일이 Basic 클래스(.cine-btn · .cine-input · .cine-icon-btn)를 쓰는 횟수
 * 2차(2026-12-09, r3 바인딩 자료 이후) — Basic 3개(button · input · icon-button)에 한해:
 *   F. 바인딩 밖 토큰: Figma가 그 부품에 묶어 두지 않은 토큰을 CSS가 참조
 *   G. 바인딩 미사용: Figma가 묶어 둔 변수를 CSS가 한 번도 참조하지 않음
 *   (Figma 변수 ID → CSS 이름은 ui545/tokens/tokens.map.json, 부품별 ID 집합은 qa/ds-sync/r3/basic-bound-ids.json)
 *   tokens.map.json 이 없는 저장소 상태에서는 F·G를 건너뛰지 않고 실패로 처리한다. --no-bindings · --allow-empty 는 진단용이며 종료 코드는 항상 1(승인 판정에 쓸 수 없음).
 *   F·G는 탐지용이다(파일 전체의 토큰 집합 비교). 승인 기준은 3차 전파 검사(binding-propagation-check.cjs): 변형 · 상태 · 속성마다 그 변수가 실제로 쓰이는지 확인.
 * 부품 CSS가 하나도 없으면 실패(검사 대상 누락을 통과로 보지 않음, --allow-empty 로만 허용).
 * Master 층(탐지 수준, r3/master-bound-ids.json): 부품 CSS 중 Basic 3개를 뺀 나머지를 한 덩어리로 보고
 *   H. Master 바인딩 밖 토큰 / I. Master 바인딩 미사용 / J. Basic 직접 인스턴스 수(Figma) 대비 Basic 클래스 사용 수
 *   패밀리 → 선택자 대응이 아직 없어 파일 전체 집합 비교다. 승인 기준은 master 속성 계약이 나온 뒤의 전파 검사.
 * 아직 없는 것(3차): 속성 단위 대조(어느 속성이 어느 변수인지) · 모드별 값 · Master → Basic 인스턴스 기준 재사용 · 패턴 → 마스터 · 화면 → 패턴.
 *
 * 사용법:
 *   node qa/ds-sync/structure-check.cjs [--root=저장소경로] [--out=보고서.md] [--allow=예외.json] [--map=tokens.map.json] [--bound=basic-bound-ids.json] [--no-bindings] [--allow-empty]
 *   node qa/ds-sync/structure-check.cjs --self-test     위반 예시는 실패, 정상 예시는 통과하는지 증명
 * 종료 코드: 위반(A·B·C, 예외 제외)이 0이면 0, 있으면 1.
 */
const fs = require('fs');
const path = require('path');

const args = Object.fromEntries(process.argv.slice(2).map(a => { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const BASIC = ['button.css', 'input.css', 'icon-button.css'];
const BASIC_CLASS = /\.cine-(?:btn|input|icon-btn)\b/g;

/* CSS → 선언 목록. 괄호 · 따옴표 안의 ; { } 는 구분자로 보지 않는다(data: URL 등). */
function parse(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const out = []; let i = 0;
  (function block(ctx) {
    let buf = '', depth = 0, quote = '';
    const flush = () => { const d = buf.trim(); buf = ''; if (!d || !ctx.length) return; const k = d.indexOf(':'); if (k < 0) return; out.push({ ctx: ctx.join(' » '), prop: d.slice(0, k).trim(), val: d.slice(k + 1).trim() }); };
    while (i < css.length) {
      const ch = css[i++];
      if (quote) { buf += ch; if (ch === quote && css[i - 2] !== '\\') quote = ''; continue; }
      if (ch === '"' || ch === "'") { quote = ch; buf += ch; continue; }
      if (ch === '(') { depth++; buf += ch; continue; }
      if (ch === ')') { depth = Math.max(0, depth - 1); buf += ch; continue; }
      if (depth) { buf += ch; continue; }
      if (ch === '{') { const head = buf.trim().replace(/\s+/g, ' '); buf = ''; block(ctx.concat(head)); continue; }
      if (ch === '}') { flush(); return; }
      if (ch === ';') { flush(); continue; }
      buf += ch;
    }
    flush();
  })([]);
  return out;
}

/* 값 안의 var()를 찾아 [이름, fallback] 을 돌려주고, var() 를 뺀 나머지 문자열을 만든다. */
function splitVars(val) {
  const vars = []; let rest = '';
  for (let i = 0; i < val.length;) {
    if (val.startsWith('var(', i)) {
      let j = i + 4, d = 1; while (j < val.length && d) { if (val[j] === '(') d++; else if (val[j] === ')') d--; j++; }
      const inner = val.slice(i + 4, j - 1); let k = -1, dd = 0;
      for (let t = 0; t < inner.length; t++) { if (inner[t] === '(') dd++; else if (inner[t] === ')') dd--; else if (inner[t] === ',' && !dd) { k = t; break; } }
      const name = (k < 0 ? inner : inner.slice(0, k)).trim(); const fb = k < 0 ? null : inner.slice(k + 1).trim();
      vars.push({ name, fb });
      if (fb !== null) { const sub = splitVars(fb); for (const v of sub.vars) vars.push(v); vars[vars.length - sub.vars.length - 1].fbRest = sub.rest.trim(); }
      rest += ' § '; i = j;
    } else rest += val[i++];
  }
  return { vars, rest };
}

const KEYWORD = /^(?:0|none|auto|inherit|initial|unset|normal|transparent|currentcolor|§|\s)*$/i;
/* var() 를 뺀 나머지에서 디자인 리터럴을 찾는다. */
function literals(prop, rest) {
  const found = []; let s = rest.replace(/\*\s*1px/g, ' ').replace(/url\([^)]*\)/g, ' ');
  if (KEYWORD.test(s)) return found;
  for (const m of s.matchAll(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\([^)]*\)/g)) found.push(['색', m[0]]);
  s = s.replace(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\([^)]*\)/g, ' ');
  for (const m of s.matchAll(/(?<![\w.#-])-?\d*\.?\d+(?:px|rem|em)\b/g)) if (parseFloat(m[0]) !== 0) found.push(['길이', m[0]]);
  const p = prop.toLowerCase();
  if (/(^|-)font-weight$|weight$/.test(p)) for (const m of s.matchAll(/(?<![\w.-])[1-9]00\b/g)) found.push(['글자 굵기', m[0]]);
  if (/(^|-)font-family$|family/.test(p)) { const fam = s.split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(x => x && x !== '§' && !/^(?:sans-serif|serif|monospace|system-ui|inherit)$/i.test(x)); for (const f of fam) found.push(['글꼴 이름', f]); }
  if (/^(?:opacity|line-height|letter-spacing)$/.test(p) || /(?:opacity|-line$|spacing)$/.test(p)) for (const m of s.matchAll(/(?<![\w.#-])-?\d*\.?\d+(?![\w.%])/g)) if (parseFloat(m[0]) !== 0 && parseFloat(m[0]) !== 1) found.push(['숫자', m[0]]);
  return found;
}

function check(files, defined, allow, bind) {
  const rows = []; const viol = [];
  // 예외는 파일 · 종류 · 선택자 · 속성 · 값이 모두 글자 그대로 같을 때만 적용한다(정규식 · 일부만 지정 금지)
  const isAllowed = v => allow.some(a => a.file === v.file && a.kind === v.kind && a.ctx === v.ctx && a.prop === v.prop && a.value === v.value);
  for (const f of files) {
    const decls = parse(f.css); const c = { file: f.name, decl: decls.length, A: 0, B: 0, C: 0, D: 0, E: 0, allowed: 0 };
    const add = (kind, d, value) => { const v = { file: f.name, kind, ctx: d.ctx, prop: d.prop, value }; if (isAllowed(v)) { c.allowed++; return; } c[kind[0]]++; viol.push(v); };
    for (const d of decls) {
      const { vars, rest } = splitVars(d.val);
      for (const v of vars) {
        if (!defined.has(v.name)) add('A 미정의 var', d, v.name);
        if (v.fb !== null && v.fbRest !== undefined && v.fbRest.replace(/§/g, '').trim() !== '') add('B 리터럴 fallback', d, v.name + ' → ' + v.fb);
        if (/^--ds-p-/.test(v.name)) c.D++;
      }
      for (const [k, lit] of literals(d.prop, rest)) add('C 리터럴(' + k + ')', d, lit);
    }
    if (!BASIC.includes(f.name)) c.E = (f.css.replace(/\/\*[\s\S]*?\*\//g, '').match(BASIC_CLASS) || []).length;
    c.F = 0; c.G = 0;
    if (bind && bind.files[f.name]) {
      const expect = new Map(); const external = [];
      for (const id of bind.files[f.name].ids) { const v = bind.map.variables[id]; if (v) expect.set(v.name, v.path); else external.push(id); }
      const used = new Set();
      for (const d of decls) for (const v of splitVars(d.val).vars) if (bind.tokenNames.has(v.name)) used.add(v.name);
      for (const n of used) if (!expect.has(n)) { const v = { file: f.name, kind: 'F 바인딩 밖 토큰', ctx: '(파일 전체)', prop: '-', value: n }; if (isAllowed(v)) c.allowed++; else { c.F++; viol.push(v); } }
      for (const [n, p] of expect) if (!used.has(n)) { const v = { file: f.name, kind: 'G 바인딩 미사용', ctx: '(파일 전체)', prop: p, value: n }; if (isAllowed(v)) c.allowed++; else { c.G++; viol.push(v); } }
      c.external = external;
    }
    rows.push(c);
  }
  return { rows, viol };
}

// 이름에는 한글 등 비ASCII 글자가 올 수 있다(Figma webSyntax 그대로)
const definedIn = css => new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(?:^|[{;\s])(--[^\s:;(){},]+)\s*:/g)].map(m => m[1]));

if (args['self-test']) {
  const tokens = ':root{--cine-cream:#f5ebdf;--cine-space-12:12px;--type-weight-medium:500}';
  const bad = '.x{--a:#fff;color:var(--nope);padding:12px;background:var(--cine-cream,#f5ebdf);font-weight:600;border:1px solid rgba(0,0,0,.2)}';
  const good = '.x{--x-pad:var(--cine-space-12);color:var(--cine-cream);padding:0 var(--x-pad);display:flex;width:100%;margin:0;height:calc(var(--cine-space-12) * 1px);font-weight:var(--type-weight-medium);background:linear-gradient(transparent,transparent),var(--cine-cream)}';
  const run = css => { const def = new Set([...definedIn(tokens), ...definedIn(css)]); return check([{ name: 'sample.css', css }], def, []); };
  const b = run(bad), g = run(good); const kinds = new Set(b.viol.map(v => v.kind[0]));
  const fakeBind = { map: { variables: { 'VariableID:1:1': { name: '--cine-cream', path: 'semantic/cream' }, 'VariableID:1:2': { name: '--cine-space-12', path: 'space/12' } } }, files: { 'button.css': { ids: ['VariableID:1:1', 'VariableID:1:2'] } }, tokenNames: new Set(['--cine-cream', '--cine-space-12', '--type-weight-medium']) };
  const runB = css => check([{ name: 'button.css', css }], new Set([...definedIn(tokens), ...definedIn(css)]), [], fakeBind);
  const fb = runB('.b{color:var(--cine-cream);font-weight:var(--type-weight-medium)}'), fg = runB('.b{color:var(--cine-cream);padding:var(--cine-space-12)}');
  const fk = new Set(fb.viol.map(v => v.kind[0]));
  console.log('바인딩 위반 예시: ' + fb.viol.map(v => v.kind + ' ' + v.value).join(' | ') + ' / 바인딩 정상 예시: ' + fg.viol.length + '건');
  const ok = kinds.has('A') && kinds.has('B') && kinds.has('C') && b.viol.length >= 6 && g.viol.length === 0 && fk.has('F') && fk.has('G') && fg.viol.length === 0;
  console.log('위반 예시: ' + b.viol.length + '건 (' + b.viol.map(v => v.kind + ' ' + v.value).join(' | ') + ')');
  console.log('정상 예시: ' + g.viol.length + '건' + (g.viol.length ? ' ' + JSON.stringify(g.viol) : ''));
  console.log(ok ? '자체 검증 통과: 위반 예시는 실패, 정상 예시는 통과' : '자체 검증 실패');
  process.exit(ok ? 0 : 1);
}

const root = path.resolve(args.root || path.join(__dirname, '../..'));
const compDir = path.join(root, 'ui545/components');
const read = p => fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
const files = fs.existsSync(compDir) ? fs.readdirSync(compDir).filter(f => f.endsWith('.css')).sort().map(f => ({ name: f, css: read(path.join(compDir, f)) })) : [];
const tokenDefs = definedIn(read(path.join(root, 'ui545/tokens/tokens.css')));
const defined = new Set([...tokenDefs, ...files.flatMap(f => [...definedIn(f.css)])]);
const legacyDefs = new Set([...definedIn(read(path.join(root, 'ui545/app.css'))), ...definedIn(read(path.join(root, 'ui545/proto.css')))]);
const allow = args.allow ? JSON.parse(read(path.resolve(args.allow)) || '[]') : [];
let bind = null, fatal = [];
if (!files.length && !args['allow-empty']) fatal.push('부품 CSS가 없음: ' + compDir);
if (!args['no-bindings']) {
  const mapPath = path.resolve(args.map || path.join(root, 'ui545/tokens/tokens.map.json')), boundPath = path.resolve(args.bound || path.join(__dirname, 'r3/basic-bound-ids.json'));
  if (!fs.existsSync(mapPath)) fatal.push('tokens.map.json 없음(12-2 토큰이 들어온 저장소 상태에서 실행): ' + mapPath);
  else if (!fs.existsSync(boundPath)) fatal.push('basic-bound-ids.json 없음: ' + boundPath);
  else {
    const map = JSON.parse(read(mapPath)), bfiles = (JSON.parse(read(boundPath)).files) || {};
    if (!map.variables || !Object.keys(map.variables).length) fatal.push('tokens.map.json 에 변수가 없음');
    for (const b of BASIC) { if (!bfiles[b] || !(bfiles[b].ids || []).length) fatal.push('바인딩 ID 집합이 비어 있음: ' + b); if (!files.some(f => f.name === b)) fatal.push('필수 Basic 부품 CSS 없음: ' + b); }
    bind = { map, files: bfiles, tokenNames: new Set(Object.values(map.variables || {}).map(v => v.name).concat(map.asisKeep || [], map.asisFrozen || [])) };
  }
}
// 예외는 좁게: 파일 · 종류 · 선택자 · 속성 · 값 · 사유 · 승인자가 모두 있어야 한다
for (const a of allow) if (!a || !a.file || !a.kind || !a.ctx || !a.prop || !a.value || !a.reason || !a.approvedBy) fatal.push('예외 형식 오류(file · kind · ctx · prop · value · reason · approvedBy 필수): ' + JSON.stringify(a));
if (fatal.length) { console.error('구조 검사 실패(검사 대상 누락):\n- ' + fatal.join('\n- ')); process.exit(1); }
const { rows, viol } = check(files, defined, allow, bind);
// Master 층(탐지): Basic이 아닌 부품 CSS 전체 ↔ Master 49패밀리의 바인딩 변수 합집합
let master = null;
if (bind) {
  const mp = path.resolve(args.master || path.join(__dirname, 'r3/master-bound-ids.json'));
  if (!fs.existsSync(mp)) { console.error('구조 검사 실패(검사 대상 누락):\n- master-bound-ids.json 없음: ' + mp); process.exit(1); }
  const mb = JSON.parse(read(mp)); if (!(mb.families || []).length) { console.error('구조 검사 실패: master-bound-ids.json 이 비어 있음'); process.exit(1); }
  const expect = new Map(), ext = new Set(mb.externalIds || []);
  for (const f of mb.families) for (const id of f.tokenIds) { const v = bind.map.variables[id]; if (v) expect.set(v.name, v.path); }
  const basicNames = new Set(); for (const b of BASIC) for (const id of bind.files[b].ids) { const v = bind.map.variables[id]; if (v) basicNames.add(v.name); }
  const used = new Set(); let basicUse = 0;
  for (const f of files) if (!BASIC.includes(f.name)) { for (const d of parse(f.css)) for (const v of splitVars(d.val).vars) if (bind.tokenNames.has(v.name)) used.add(v.name); basicUse += (f.css.replace(/\/\*[\s\S]*?\*\//g, '').match(BASIC_CLASS) || []).length; }
  const H = [...used].filter(n => !expect.has(n) && !basicNames.has(n)), I = [...expect.keys()].filter(n => !used.has(n));
  const need = mb.families.reduce((a, f) => a + (f.basicInstances || 0), 0);
  for (const n of H) viol.push({ file: '(Master 전체)', kind: 'H Master 바인딩 밖 토큰', ctx: '(Master CSS 전체)', prop: '-', value: n });
  for (const n of I) viol.push({ file: '(Master 전체)', kind: 'I Master 바인딩 미사용', ctx: '(Master CSS 전체)', prop: expect.get(n), value: n });
  if (basicUse < need) viol.push({ file: '(Master 전체)', kind: 'J Basic 재사용 부족', ctx: '(Master CSS 전체)', prop: 'Figma 직접 인스턴스 ' + need, value: 'Basic 클래스 사용 ' + basicUse });
  master = { families: mb.families.length, expect: expect.size, used: used.size, H: H.length, I: I.length, need, basicUse, ext: ext.size };
}
const sum = k => rows.reduce((n, r) => n + r[k], 0);
const L = [];
L.push('# 구조 검사 결과 (1·2차)', '', '- 대상: `' + path.relative(process.cwd(), compDir) + '` 부품 CSS ' + files.length + '개, 토큰 정의 ' + tokenDefs.size + '개(`ui545/tokens/tokens.css`)', '- 위반 합계(A·B·C·F·G·H·I·J): **' + viol.length + '건** · 예외 처리 ' + sum('allowed') + '건', '', '| 파일 | 선언 | A 미정의 var | B 리터럴 fallback | C 디자인 리터럴 | F 바인딩 밖 토큰 | G 바인딩 미사용 | D 값 이름 primitive 참조(참고) | E Basic 클래스 사용(참고) |', '|---|---|---|---|---|---|---|---|---|');
for (const r of rows) L.push('| ' + r.file + ' | ' + r.decl + ' | ' + r.A + ' | ' + r.B + ' | ' + r.C + ' | ' + (BASIC.includes(r.file) && bind ? r.F : '—') + ' | ' + (BASIC.includes(r.file) && bind ? r.G : '—') + ' | ' + r.D + ' | ' + (BASIC.includes(r.file) ? '—' : r.E) + ' |');
L.push('| **합계** | ' + sum('decl') + ' | ' + sum('A') + ' | ' + sum('B') + ' | ' + sum('C') + ' | ' + sum('F') + ' | ' + sum('G') + ' | ' + sum('D') + ' | ' + sum('E') + ' |', '');
if (master) L.push('- Master 층(탐지): 패밀리 ' + master.families + ' · Figma가 묶은 변수 ' + master.expect + '개 · Master CSS가 쓰는 토큰 ' + master.used + '개 → **H 바인딩 밖 ' + master.H + ' · I 미사용 ' + master.I + '** · Basic 직접 인스턴스 ' + master.need + '개 대비 Basic 클래스 사용 ' + master.basicUse + '회 · 외부 변수 ' + master.ext + '종(판정 제외)');
for (const r of rows) if (r.external && r.external.length) L.push('- ' + r.file + ': 외부 라이브러리 변수 ' + r.external.length + '개(로컬 r3 밖, 판정 제외) ' + r.external.join(', '));
const byKind = {}; for (const v of viol) byKind[v.kind] = (byKind[v.kind] || 0) + 1;
L.push('종류별: ' + Object.entries(byKind).map(([k, n]) => k + ' ' + n).join(' · '), '');
const undef = [...new Set(viol.filter(v => v.kind[0] === 'A').map(v => v.value))];
if (undef.length) L.push('미정의 var 이름: ' + undef.map(n => '`' + n + '`' + (legacyDefs.has(n) ? '(app.css/proto.css에만 정의)' : '')).join(', '), '');
L.push('## 위반 목록', '', '| 파일 | 종류 | 선택자 | 속성 | 값 |', '|---|---|---|---|---|');
for (const v of viol) L.push('| ' + v.file + ' | ' + v.kind + ' | `' + v.ctx.replace(/\|/g, '\\|') + '` | `' + v.prop + '` | `' + String(v.value).replace(/\|/g, '\\|') + '` |');
const report = L.join('\n') + '\n';
if (args.out) fs.writeFileSync(path.resolve(args.out), report);
console.log(L.slice(0, 8 + rows.length + 7).join('\n'));
const diag = args['no-bindings'] || args['allow-empty'];
console.log(viol.length ? '\n구조 검사 실패: 위반 ' + viol.length + '건' : diag ? '\n위반 0건이지만 진단 모드(--no-bindings/--allow-empty)라 승인 판정으로 쓸 수 없음' : '\n구조 검사 통과');
process.exit(viol.length || diag ? 1 : 0);
