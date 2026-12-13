#!/usr/bin/env node
/*
 * 22-4: 공통 소유권 정적 검사 (DESIGN_SYSTEM.md 2 · 4절)
 *
 * 규칙: 간격 · 타이포 · 버튼 규격은 공통 마스터(ui545/components/*.css)가 소유한다.
 *       마스터 밖의 CSS(app.css · proto.css · pattern-dialog.css · index.html <style>)가
 *       마스터 클래스(.cine-*)를 **대상으로** 그 속성을 선언하면 위반이다.
 *
 * 무엇을 위반으로 세는가
 *   - 선택자의 맨 끝 요소(subject)에 마스터 클래스가 있고(:not(...) 안은 제외),
 *   - 소유 속성(gap · padding · margin · font-* · line-height · letter-spacing, 버튼은 height · min-height · border-radius 포함)을 선언하며,
 *   - 값이 구조값(0 · auto · 100% · inherit 등)만으로 이루어지지 않은 경우.
 *   각 위반에 !important / 리터럴 치수 / 토큰 직접 참조 여부를 함께 적는다.
 *
 * 통과 기준(fail closed)
 *   기본: 기준선(ownership-baseline.json)에 없는 **새 위반이 0**이고, 기준선에 적힌 위반이 **그대로 남아 있어야** 한다.
 *         위반을 고쳐서 기준선보다 줄었으면 실패한다 — `--update-baseline`으로 기준선을 줄여 커밋해야 한다(되돌아오지 못하게).
 *   --strict: 위반이 0이어야 한다(최종 목표). 기준선은 "아직 남은 빚" 목록이지 합격이 아니다.
 *   --self-test: 위반 fixture가 실제로 실패하고 정상 fixture가 통과하는지 증명한다.
 *
 * 한계(이 검사만으로 합격 처리 금지)
 *   - JS가 붙이는 inline style, 실제 계산값, Figma 바인딩 일치는 보지 않는다(동적 검사 · 22-2 판정 몫).
 *   - 마스터 클래스가 subject가 아닌 조상에만 있는 규칙(예: `.cine-dialog-body .foo{gap}`)은 화면 내용물 규칙이라 세지 않는다.
 *
 * 사용: node qa/ds-sync/ownership-check.cjs [저장소] [--strict] [--update-baseline] [--self-test] [--json] [--base-ref <git ref>]
 */
'use strict';
const fs = require('fs'), path = require('path');

const OWNED = /^(gap|row-gap|column-gap|padding(-(top|right|bottom|left|inline|block)(-(start|end))?)?|margin(-(top|right|bottom|left|inline|block)(-(start|end))?)?|font|font-family|font-size|font-weight|line-height|letter-spacing)$/;
const BUTTON_GEOMETRY = /^(height|min-height|border-radius)$/;
const BUTTON_CLASS = /^cine-(btn|icon-btn)$/;
const STRUCTURAL = /^(0|0px|0%|auto|100%|inherit|initial|unset|revert|normal|none)$/;
const FAMILY = [[/^cine-(dialog|modal|content|form|alert)/, 'Modal'], [/^cine-overlay/, 'Overlay'], [/^cine-hud/, 'Dock/HUD'], [/^cine-(slot|label-row|choice-row|tab|list|inventory|special)/, 'List'], [/^cine-(btn|icon-btn)/, 'Button']];
const familyOf = c => (FAMILY.find(([re]) => re.test(c)) || [null, 'Other'])[1];

function stripComments(css) { return css.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' ')); }

/* 아주 작은 CSS 파서: 중첩 at-rule을 따라가며 {선택자, 선언들, 줄}을 낸다. */
function parseRules(css) {
  const out = [], ctx = []; css = stripComments(css);
  const walk = (from, to) => {
    let i = from;
    while (i < to) {
      const open = css.indexOf('{', i); if (open < 0 || open >= to) break;
      let depth = 1, j = open + 1; for (; j < to && depth; j++) { const ch = css[j]; if (ch === '{') depth++; else if (ch === '}') depth--; }
      const head = css.slice(i, open).trim().replace(/^[;}\s]+/, ''), bodyFrom = open + 1, bodyTo = j - 1;
      if (/^@(media|supports|container|layer|document)\b/.test(head)) { ctx.push(head.replace(/\s+/g, ' ')); walk(bodyFrom, bodyTo); ctx.pop() }
      else if (!head.startsWith('@') && head) {
        const decls = []; let buf = '', paren = 0;
        for (let k = bodyFrom; k <= bodyTo; k++) { const ch = k < bodyTo ? css[k] : ';'; if (ch === '(') paren++; else if (ch === ')') paren--; if (ch === ';' && paren <= 0) { const m = buf.match(/^\s*([a-zA-Z-]+)\s*:\s*([\s\S]+?)\s*$/); if (m) decls.push({ prop: m[1].toLowerCase(), value: m[2].replace(/\s+/g, ' ') }); buf = ''; paren = 0 } else buf += ch }
        out.push({ selector: head.replace(/\s+/g, ' '), decls, at: ctx.join(' » '), line: css.slice(0, open).split('\n').length });
      }
      i = j;
    }
  };
  walk(0, css.length); return out;
}

function splitTop(s, sepRe) { const parts = []; let buf = '', d = 0; for (let i = 0; i < s.length; i++) { const ch = s[i]; if (ch === '(' || ch === '[') d++; else if (ch === ')' || ch === ']') d--; if (d === 0 && sepRe.test(ch)) { parts.push(buf); buf = '' } else buf += ch } parts.push(buf); return parts; }
/* 선택자 하나의 맨 끝 요소에서 클래스를 뽑는다. :not(...) 안의 클래스는 "제외 조건"이라 대상이 아니다. */
function subjectClasses(sel) {
  const compounds = splitTop(sel.trim().replace(/\s*([>+~])\s*/g, '$1'), /[\s>+~]/).filter(Boolean); let subject = compounds[compounds.length - 1] || '';
  subject = subject.replace(/::?[a-zA-Z-]+$/, m => (/^::?(before|after|placeholder|backdrop|marker|selection|first-line|first-letter)$/.test(m) ? '' : m));
  let s = ''; for (let i = 0; i < subject.length; i++) { if (subject.startsWith(':not(', i)) { let d = 1, k = i + 5; for (; k < subject.length && d; k++) { if (subject[k] === '(') d++; else if (subject[k] === ')') d-- } i = k - 1 } else s += subject[i] }
  return [...s.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].map(m => m[1]);
}

function masterClasses(componentCss) { const set = new Set(); for (const css of componentCss) for (const r of parseRules(css)) for (const m of r.selector.matchAll(/\.(cine-[\w-]+)/g)) set.add(m[1]); return set; }

function classify(value) {
  const important = /!important/i.test(value), v = value.replace(/!important/i, '').trim();
  const tokens = v.split(/[\s/,]+/).filter(Boolean), structural = tokens.length > 0 && tokens.every(t => STRUCTURAL.test(t));
  const noVar = v.replace(/var\([^()]*(\([^()]*\)[^()]*)*\)/g, ' '), literal = /(^|[\s(,/-])\d*\.?\d+(px|rem|em|%|vw|vh|dvh|cqw)?(?=$|[\s),/])/.test(noVar) && !structural;
  return { important, structural, literal, directToken: /var\(--/.test(v) };
}

function analyze(files, masters) {
  const violations = [];
  for (const f of files) for (const r of parseRules(f.css)) for (const sel of splitTop(r.selector, /,/).map(s => s.trim()).filter(Boolean)) {
    const hit = subjectClasses(sel).filter(c => masters.has(c)); if (!hit.length) continue;
    const isButton = hit.some(c => BUTTON_CLASS.test(c));
    for (const d of r.decls) {
      if (!(OWNED.test(d.prop) || (isButton && BUTTON_GEOMETRY.test(d.prop)))) continue;
      const c = classify(d.value); if (c.structural && !c.important) continue;
      violations.push({ file: f.name, line: f.lineOffset + r.line, at: r.at || '', selector: sel, prop: d.prop, value: d.value.replace(/\s*!important/i, '!important').replace(/\s+/g, ' ').trim(), master: hit[0], family: familyOf(hit[0]), important: c.important, literal: c.literal, directToken: c.directToken });
    }
  }
  return violations;
}

/* 지문 = 파일 · at-rule 문맥 · 선택자 · 속성 · 값(!important 포함). 값이나 문맥이 바뀌면 다른 위반으로 본다 — 기존 위반을 더 나쁘게 고치는 것도 새 위반이다. */
const keyOf = v => [v.file, v.at || '-', v.selector, v.prop, v.value == null ? '' : v.value].join(' | ');
function tally(vs) { const m = {}; for (const v of vs) m[keyOf(v)] = (m[keyOf(v)] || 0) + 1; return m; }

/* 소유자 = ui545/components/** 와 ui545/tokens/** . 그 밖에 런타임이 싣는 CSS는 전부 소비자(검사 대상)다.
 * 목록을 손으로 적지 않고 탐색한다: ui545/ 아래 모든 .css + 저장소 루트의 .css + 루트 .html의 <style>.
 * 그리고 실제 로드 경로(<link href> · @import · JS의 new URL('./x.css') / href='x.css')가 가리키는 CSS가 소유자 · 소비자 어느 쪽에도 없으면 실패한다. */
const OWNER_DIRS = ['ui545/components/', 'ui545/tokens/'];
const isOwner = rel => OWNER_DIRS.some(d => rel.startsWith(d));
function walkFiles(root, dir, out) { for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) { const rel = path.posix.join(dir, e.name); if (e.isDirectory()) { if (!/^(node_modules|\.git)$/.test(e.name)) walkFiles(root, rel, out) } else out.push(rel) } return out; }
function loadTree(root) {
  const read = p => fs.readFileSync(path.join(root, p), 'utf8'), exists = p => fs.existsSync(path.join(root, p));
  const all = walkFiles(root, 'ui545', []), rootEntries = fs.readdirSync(root, { withFileTypes: true }).filter(e => e.isFile()).map(e => e.name);
  const cssFiles = all.filter(f => f.endsWith('.css')).concat(rootEntries.filter(f => f.endsWith('.css'))).sort();
  const owners = cssFiles.filter(isOwner), consumers = cssFiles.filter(f => !isOwner(f));
  const files = consumers.map(p => ({ name: p, css: read(p), lineOffset: 0 }));
  const htmls = rootEntries.filter(f => f.endsWith('.html')).sort();
  for (const h of htmls) { const html = read(h); for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) files.push({ name: h + '<style>', css: m[1], lineOffset: html.slice(0, m.index).split('\n').length - 1 }) }
  /* 실제 로드 경로 수집 */
  const refs = new Map(), add = (from, ref) => { if (!ref || /^(https?:|data:|blob:|\/\/)/.test(ref)) return; const clean = ref.split(/[?#]/)[0]; if (!clean.endsWith('.css')) return; const rel = path.posix.normalize(clean.startsWith('/') ? clean.slice(1) : path.posix.join(path.posix.dirname(from), clean)); if (!refs.has(rel)) refs.set(rel, from) };
  for (const h of htmls) for (const m of read(h).matchAll(/<link\b[^>]*\bhref\s*=\s*["']([^"']+)["']/g)) add(h, m[1]);
  for (const c of cssFiles) for (const m of read(c).matchAll(/@import\s+(?:url\()?\s*["']?([^"')\s;]+)/g)) add(c, m[1]);
  const jsFiles = all.filter(f => /\.(js|mjs)$/.test(f)).concat(rootEntries.filter(f => /\.(js|mjs)$/.test(f)));
  for (const j of jsFiles.concat(htmls)) for (const m of read(j).matchAll(/["'`]([^"'`\s]*\.css)(?:\?[^"'`]*)?["'`]/g)) add(j, m[1]);
  /* JS에서 './components/'+file 처럼 조립하는 경우: 파일 이름만 있는 참조는 ui545/components · ui545 아래에서 찾는다 */
  const known = new Set(cssFiles), unresolved = [];
  for (const [rel, from] of refs) { if (known.has(rel)) continue; const base = path.posix.basename(rel), alt = cssFiles.filter(f => path.posix.basename(f) === base); if (alt.length) continue; if (!exists(rel)) unresolved.push(rel + ' ← ' + from); else unresolved.push(rel + ' ← ' + from + ' (분류되지 않은 위치)') }
  return { masters: masterClasses(owners.map(read)), files, owners, consumers, htmls, loaded: [...refs.keys()].sort(), unresolved };
}
/* 검사가 실제로 무언가를 읽었는지 — 못 읽었으면 통과가 아니라 실패 */
function coverageProblems(tree) {
  const p = [];
  if (tree.masters.size < 100) p.push('마스터 클래스를 충분히 읽지 못했다: ' + tree.masters.size);
  for (const need of ['ui545/app.css', 'ui545/proto.css', 'ui545/pattern-dialog.css']) if (!tree.consumers.includes(need)) p.push('필수 검사 대상이 없다: ' + need);
  /* 117-3(a0de38b): index.html 내부 style 46개는 순서 보존 모듈 ui545/legacy-inline/01~05 로 옮겨 그대로 로드한다 — 둘 중 하나는 반드시 읽어야 한다 */
  if (!tree.files.some(f => f.name === 'index.html<style>' || f.name.startsWith('ui545/legacy-inline/'))) p.push('index.html <style>(또는 ui545/legacy-inline)을 읽지 못했다');
  if (tree.owners.length < 8) p.push('소유자 CSS가 너무 적다: ' + tree.owners.length);
  for (const f of tree.files) if (f.css.trim() && !parseRules(f.css).length && /\{/.test(f.css)) p.push('규칙을 하나도 파싱하지 못했다: ' + f.name);
  for (const u of tree.unresolved) p.push('로드되는데 분류되지 않은 CSS: ' + u);
  return p;
}

function compare(vs, baseline) {
  const now = tally(vs), base = baseline.keys || {}, added = [], resolved = [];
  for (const k of Object.keys(now)) if ((now[k] || 0) > (base[k] || 0)) added.push(k + (base[k] ? ` (×${now[k]}, 기준선 ×${base[k]})` : ''));
  for (const k of Object.keys(base)) if ((now[k] || 0) < base[k]) resolved.push(k);
  return { added, resolved };
}

/* 기준선 자체가 병합 대상(base)의 기준선보다 커지면 실패 — 위반을 넣으면서 기준선도 같이 늘리는 우회를 막는다. */
function baselineGrowth(head, base) { const grown = [], hk = head.keys || {}, bk = base.keys || {}; for (const k of Object.keys(hk)) if (hk[k] > (bk[k] || 0)) grown.push(k + ` (×${hk[k]}, base ×${bk[k] || 0})`); return grown; }

function summary(vs) { const by = (f) => vs.reduce((m, v) => (m[f(v)] = (m[f(v)] || 0) + 1, m), {}); return { total: vs.length, byFamily: by(v => v.family), byFile: by(v => v.file), important: vs.filter(v => v.important).length, literal: vs.filter(v => v.literal).length, directToken: vs.filter(v => v.directToken && !v.literal).length }; }

function selfTest() {
  const dir = path.join(__dirname, 'fixtures/ownership'), read = f => fs.readFileSync(path.join(dir, f), 'utf8');
  const masters = masterClasses([read('master.css')]), run = f => analyze([{ name: f, css: read(f), lineOffset: 0 }], masters);
  const ok = run('screen-ok.css'), bad = run('screen-bad.css'), results = [];
  const check = (name, pass, detail) => { results.push(pass); console.log((pass ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')) };
  check('정상 fixture: 위반 0', ok.length === 0, ok.map(keyOf).join(' ; '));
  const has = (sel, prop, extra) => bad.some(v => v.selector === sel && v.prop === prop && (!extra || extra(v)));
  check('위반 fixture: 화면이 마스터 간격을 재정의하면 잡힌다', has('.screen-quiz .cine-dialog-body', 'gap'));
  check('위반 fixture: 타이포 재정의가 잡힌다', has('.screen-quiz .cine-dialog-title', 'font-size') && has('.screen-quiz .cine-dialog-title', 'letter-spacing'));
  check('위반 fixture: !important가 표시된다', has('#pn#pn .cine-choice-row', 'padding', v => v.important));
  check('위반 fixture: 토큰을 직접 참조해도 우회로 잡힌다', has('.screen-photo>.cine-dialog-footer', 'padding', v => v.directToken));
  check('위반 fixture: 버튼 높이 재정의가 잡힌다', has('.screen-phone .cine-btn', 'height'));
  check('위반 fixture: @media 안도 잡힌다', has('.screen-quiz .cine-dialog-body', 'padding'));
  check('위반 fixture: 구조값(0 · auto)과 :not(마스터)은 세지 않는다', !bad.some(v => /legacy-row|structural/.test(v.selector)));
  check('위반 fixture: 정확히 7건', bad.length === 7, String(bad.length));
  const base = { keys: tally(bad) }, plus = bad.concat([{ file: 'x.css', selector: '.new .cine-dialog-body', prop: 'gap' }]);
  const worse = bad.map(v => v.selector === '.screen-quiz .cine-dialog-body' && v.prop === 'gap' ? { ...v, value: '28px!important' } : v);
  check('기준선: 기존 위반의 값이 바뀌거나 !important가 붙으면 새 위반', compare(worse, base).added.length === 1 && compare(worse, base).resolved.length === 1);
  const moved = bad.map(v => v.prop === 'gap' && v.selector === '.screen-quiz .cine-dialog-body' ? { ...v, at: '@media(max-width:480px)' } : v);
  check('기준선: 같은 선언이 다른 @media로 옮겨져도 새 위반', compare(moved, base).added.length === 1);
  check('기준선: @media 문맥이 지문에 들어 있다', bad.some(v => v.prop === 'padding' && /max-width:480px/.test(v.at)));
  check('기준선 증가 금지: base보다 키가 늘면 실패', baselineGrowth({ keys: { a: 1, b: 1 } }, { keys: { a: 1 } }).length === 1);
  check('기준선 증가 금지: 같은 키의 수가 늘어도 실패', baselineGrowth({ keys: { a: 2 } }, { keys: { a: 1 } }).length === 1);
  check('기준선 증가 금지: 줄거나 같으면 통과', baselineGrowth({ keys: { a: 1 } }, { keys: { a: 1, b: 1 } }).length === 0);
  { const os = require('os'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'own-')), w = (p, c) => { fs.mkdirSync(path.dirname(path.join(tmp, p)), { recursive: true }); fs.writeFileSync(path.join(tmp, p), c) };
    for (const f of ['button', 'modal-master', 'hud-master', 'inventory', 'input', 'selection', 'media-master', 'world-feedback']) w('ui545/components/' + f + '.css', read('master.css'));
    w('ui545/tokens/tokens.css', ':root{--x:1px}'); w('ui545/app.css', '.a{color:red}'); w('ui545/proto.css', '.b{color:red}'); w('ui545/pattern-dialog.css', '.c{color:red}');
    w('ui545/new-screen.css', '.screen-new .cine-dialog-body{gap:9px}'); w('index.html', '<link rel="stylesheet" href="ui545/app.css"><link rel="stylesheet" href="ui545/ghost.css"><style>.d{color:red}</style>');
    const t = loadTree(tmp), found = analyze(t.files, t.masters);
    check('탐색: 목록에 없던 새 CSS 파일도 검사 대상에 들어간다', t.consumers.includes('ui545/new-screen.css') && found.some(v => v.file === 'ui545/new-screen.css'));
    check('탐색: 로드되는데 저장소에 없는 · 분류 안 된 CSS는 실패 사유', coverageProblems(t).some(x => /ghost\.css/.test(x)));
    fs.rmSync(path.join(tmp, 'ui545/app.css')); check('탐색: 필수 대상이 사라지면 실패 사유', coverageProblems(loadTree(tmp)).some(x => /app\.css/.test(x)));
    fs.rmSync(tmp, { recursive: true, force: true }) }
  check('기준선: 새 위반이 생기면 실패', compare(plus, base).added.length === 1);
  check('기준선: 위반이 줄었는데 기준선을 안 줄이면 실패', compare(bad.slice(1), base).resolved.length === 1);
  check('기준선: 그대로면 통과', (c => !c.added.length && !c.resolved.length)(compare(bad, base)));
  return results.every(Boolean);
}

module.exports = { parseRules, subjectClasses, masterClasses, analyze, compare, tally, summary, loadTree, coverageProblems, baselineGrowth, selfTest, keyOf };

if (require.main === module) {
  const argv = process.argv.slice(2), flag = f => argv.includes(f), root = path.resolve(argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--base-ref') || path.join(__dirname, '../..'));
  if (flag('--self-test')) { const ok = selfTest(); console.log(ok ? '\n자체 검사 통과' : '\n자체 검사 실패'); process.exit(ok ? 0 : 1) }
  const basePath = path.join(root, 'qa/ds-sync/ownership-baseline.json'), tree = loadTree(root), vs = analyze(tree.files, tree.masters), s = summary(vs);
  const cov = coverageProblems(tree);
  if (flag('--json')) { console.log(JSON.stringify({ summary: s, violations: vs }, null, 1)); process.exit(0) }
  if (flag('--update-baseline')) { fs.writeFileSync(basePath, JSON.stringify({ note: '22-4 공통 소유권 위반 기준선 — 아직 남은 빚 목록이다. 합격 목록이 아니다. 줄어드는 방향으로만 갱신한다(--update-baseline).', masters: tree.masters.size, summary: s, keys: Object.fromEntries(Object.entries(tally(vs)).sort()) }, null, 1) + '\n'); console.log('기준선 갱신: 위반 ' + s.total + '건'); process.exit(0) }
  console.log(`공통 소유권 정적 검사 — 마스터 클래스 ${tree.masters.size}개 · 소유자 CSS ${tree.owners.length}개 · 검사 대상 ${tree.files.length}개(CSS 파일 ${tree.consumers.length} + <style> ${tree.files.length - tree.consumers.length}) · 로드 경로 ${tree.loaded.length}개`);
  if (cov.length) { console.log('\nFAIL: 검사 범위 문제 ' + cov.length + '건(읽지 못한 것은 통과가 아니다)'); for (const c of cov) console.log('  ! ' + c); process.exit(1) }
  console.log(`위반 ${s.total}건 (!important ${s.important} · 리터럴 ${s.literal} · 토큰 직접 참조 ${s.directToken})`);
  console.log('계열별: ' + Object.entries(s.byFamily).map(([k, n]) => k + ' ' + n).join(' · '));
  console.log('파일별: ' + Object.entries(s.byFile).map(([k, n]) => k + ' ' + n).join(' · '));
  if (flag('--strict')) { if (s.total) { console.log('\nFAIL(--strict): 위반이 0이 아니다'); process.exit(1) } console.log('\nPASS(--strict): 위반 0'); process.exit(0) }
  if (!fs.existsSync(basePath)) { console.log('\nFAIL: 기준선 파일이 없다 — 검사를 통과로 볼 수 없다(' + path.relative(root, basePath) + ')'); process.exit(1) }
  const headBase = JSON.parse(fs.readFileSync(basePath, 'utf8')), c = compare(vs, headBase);
  /* --base-ref <git ref>: 병합 대상(base) 트리를 꺼내 **이 검사기로 직접** 분석해 비교한다. CI는 반드시 넘긴다.
   * 기준선 파일끼리만 비교하면 "위반을 넣으면서 기준선도 같이 늘리기"나 "기준선 최초 도입 때 끼워 넣기"를 못 막기 때문이다.
   * head의 위반 · 기준선 어느 쪽이든 base 트리에 없던 지문이 있으면 실패. */
  const bi = argv.indexOf('--base-ref');
  if (bi >= 0) { const cp = require('child_process'), os = require('os'), ref = argv[bi + 1];
    const ok = cp.spawnSync('git', ['rev-parse', '--verify', ref + '^{commit}'], { cwd: root, encoding: 'utf8' }); if (ok.error || ok.status !== 0) { console.log('\nFAIL: base ref를 찾지 못했다: ' + ref); process.exit(1) }
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'own-base-')), w = cp.spawnSync('git', ['worktree', 'add', '--detach', '--force', dir, ok.stdout.trim()], { cwd: root, encoding: 'utf8' });
    if (w.error || w.status !== 0) { console.log('\nFAIL: base 트리를 꺼내지 못했다: ' + (w.stderr || '')); process.exit(1) }
    let baseVs; try { const bt = loadTree(dir); baseVs = analyze(bt.files, bt.masters) } finally { cp.spawnSync('git', ['worktree', 'remove', '--force', dir], { cwd: root }); fs.rmSync(dir, { recursive: true, force: true }) }
    const baseKeys = { keys: tally(baseVs) }, g1 = baselineGrowth({ keys: tally(vs) }, baseKeys), g2 = baselineGrowth(headBase, baseKeys);
    if (g1.length) { console.log(`\nFAIL: base(${ref}) 트리에 없던 위반 ${g1.length}건`); for (const k of g1.slice(0, 40)) console.log('  + ' + k) }
    if (g2.length) { console.log(`\nFAIL: 기준선에 base(${ref}) 트리에 없던 위반 ${g2.length}건이 들어 있다 — 기준선은 줄어드는 방향으로만`); for (const k of g2.slice(0, 40)) console.log('  ^ ' + k) }
    if (g1.length || g2.length) process.exit(1);
    console.log(`\nbase(${ref} ${ok.stdout.trim().slice(0, 7)}) 트리 위반 ${baseVs.length}건 대비 증가 없음`) }
  else console.log('\n(--base-ref 없음: base 대비 증가 비교는 하지 않았다. CI는 반드시 --base-ref를 넘긴다)');
  if (c.added.length) { console.log(`\nFAIL: 새 위반 ${c.added.length}건`); for (const k of c.added.slice(0, 40)) console.log('  + ' + k) }
  if (c.resolved.length) { console.log(`\nFAIL: 기준선보다 ${c.resolved.length}건 줄었다 — --update-baseline으로 기준선을 줄여 커밋할 것`); for (const k of c.resolved.slice(0, 40)) console.log('  - ' + k) }
  if (c.added.length || c.resolved.length) process.exit(1);
  console.log(`\nPASS(기준선 대비): 새 위반 0 · 남은 빚 ${s.total}건 — 합격이 아니라 "늘지 않았다"는 뜻이다. 최종 목표는 --strict 0건.`);
}
