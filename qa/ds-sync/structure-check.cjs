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
 * 아직 없는 것(2차): Figma 바인딩 변수 ↔ CSS 참조 대조(r3/bindings 필요), 패턴 → 마스터 · 화면 → 패턴 재사용.
 *
 * 사용법:
 *   node qa/ds-sync/structure-check.cjs [--root=저장소경로] [--out=보고서.md] [--allow=예외.json]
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

function check(files, defined, allow) {
  const rows = []; const viol = [];
  const isAllowed = v => allow.some(a => (!a.file || a.file === v.file) && (!a.kind || a.kind === v.kind) && (!a.prop || a.prop === v.prop) && (!a.value || a.value === v.value) && (!a.ctx || new RegExp(a.ctx).test(v.ctx)));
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
    rows.push(c);
  }
  return { rows, viol };
}

const definedIn = css => new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(?:^|[{;\s])(--[\w-]+)\s*:/g)].map(m => m[1]));

if (args['self-test']) {
  const tokens = ':root{--cine-cream:#f5ebdf;--cine-space-12:12px;--type-weight-medium:500}';
  const bad = '.x{--a:#fff;color:var(--nope);padding:12px;background:var(--cine-cream,#f5ebdf);font-weight:600;border:1px solid rgba(0,0,0,.2)}';
  const good = '.x{--x-pad:var(--cine-space-12);color:var(--cine-cream);padding:0 var(--x-pad);display:flex;width:100%;margin:0;height:calc(var(--cine-space-12) * 1px);font-weight:var(--type-weight-medium);background:linear-gradient(transparent,transparent),var(--cine-cream)}';
  const run = css => { const def = new Set([...definedIn(tokens), ...definedIn(css)]); return check([{ name: 'sample.css', css }], def, []); };
  const b = run(bad), g = run(good); const kinds = new Set(b.viol.map(v => v.kind[0]));
  const ok = kinds.has('A') && kinds.has('B') && kinds.has('C') && b.viol.length >= 6 && g.viol.length === 0;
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
const { rows, viol } = check(files, defined, allow);
const sum = k => rows.reduce((n, r) => n + r[k], 0);
const L = [];
L.push('# 구조 검사 결과 (1차 버전)', '', '- 대상: `' + path.relative(process.cwd(), compDir) + '` 부품 CSS ' + files.length + '개, 토큰 정의 ' + tokenDefs.size + '개(`ui545/tokens/tokens.css`)', '- 위반 합계(A·B·C): **' + viol.length + '건** · 예외 처리 ' + sum('allowed') + '건', '', '| 파일 | 선언 | A 미정의 var | B 리터럴 fallback | C 디자인 리터럴 | D 값 이름 primitive 참조(참고) | E Basic 클래스 사용(참고) |', '|---|---|---|---|---|---|---|');
for (const r of rows) L.push('| ' + r.file + ' | ' + r.decl + ' | ' + r.A + ' | ' + r.B + ' | ' + r.C + ' | ' + r.D + ' | ' + (BASIC.includes(r.file) ? '—' : r.E) + ' |');
L.push('| **합계** | ' + sum('decl') + ' | ' + sum('A') + ' | ' + sum('B') + ' | ' + sum('C') + ' | ' + sum('D') + ' | ' + sum('E') + ' |', '');
const byKind = {}; for (const v of viol) byKind[v.kind] = (byKind[v.kind] || 0) + 1;
L.push('종류별: ' + Object.entries(byKind).map(([k, n]) => k + ' ' + n).join(' · '), '');
const undef = [...new Set(viol.filter(v => v.kind[0] === 'A').map(v => v.value))];
if (undef.length) L.push('미정의 var 이름: ' + undef.map(n => '`' + n + '`' + (legacyDefs.has(n) ? '(app.css/proto.css에만 정의)' : '')).join(', '), '');
L.push('## 위반 목록', '', '| 파일 | 종류 | 선택자 | 속성 | 값 |', '|---|---|---|---|---|');
for (const v of viol) L.push('| ' + v.file + ' | ' + v.kind + ' | `' + v.ctx.replace(/\|/g, '\\|') + '` | `' + v.prop + '` | `' + String(v.value).replace(/\|/g, '\\|') + '` |');
const report = L.join('\n') + '\n';
if (args.out) fs.writeFileSync(path.resolve(args.out), report);
console.log(L.slice(0, 8 + rows.length + 4).join('\n'));
console.log(viol.length ? '\n구조 검사 실패: 위반 ' + viol.length + '건' : '\n구조 검사 통과');
process.exit(viol.length ? 1 : 0);
