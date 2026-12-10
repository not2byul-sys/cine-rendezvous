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
 * 사용: node qa/ds-sync/ownership-check.cjs [저장소] [--strict] [--update-baseline] [--self-test] [--json]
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
  const out = []; css = stripComments(css);
  const walk = (from, to) => {
    let i = from;
    while (i < to) {
      const open = css.indexOf('{', i); if (open < 0 || open >= to) break;
      let depth = 1, j = open + 1; for (; j < to && depth; j++) { const ch = css[j]; if (ch === '{') depth++; else if (ch === '}') depth--; }
      const head = css.slice(i, open).trim().replace(/^[;}\s]+/, ''), bodyFrom = open + 1, bodyTo = j - 1;
      if (/^@(media|supports|container|layer|document)\b/.test(head)) walk(bodyFrom, bodyTo);
      else if (!head.startsWith('@') && head) {
        const decls = []; let buf = '', paren = 0;
        for (let k = bodyFrom; k <= bodyTo; k++) { const ch = k < bodyTo ? css[k] : ';'; if (ch === '(') paren++; else if (ch === ')') paren--; if (ch === ';' && paren <= 0) { const m = buf.match(/^\s*([a-zA-Z-]+)\s*:\s*([\s\S]+?)\s*$/); if (m) decls.push({ prop: m[1].toLowerCase(), value: m[2].replace(/\s+/g, ' ') }); buf = ''; paren = 0 } else buf += ch }
        out.push({ selector: head.replace(/\s+/g, ' '), decls, line: css.slice(0, open).split('\n').length });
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
      violations.push({ file: f.name, line: f.lineOffset + r.line, selector: sel, prop: d.prop, value: d.value, master: hit[0], family: familyOf(hit[0]), important: c.important, literal: c.literal, directToken: c.directToken });
    }
  }
  return violations;
}

const keyOf = v => [v.file, v.selector, v.prop].join(' | ');
function tally(vs) { const m = {}; for (const v of vs) m[keyOf(v)] = (m[keyOf(v)] || 0) + 1; return m; }

function loadTree(root) {
  const read = p => fs.readFileSync(path.join(root, p), 'utf8');
  const compDir = path.join(root, 'ui545/components'), comps = fs.readdirSync(compDir).filter(f => f.endsWith('.css')).sort().map(f => read('ui545/components/' + f));
  const files = ['ui545/app.css', 'ui545/proto.css', 'ui545/pattern-dialog.css'].filter(p => fs.existsSync(path.join(root, p))).map(p => ({ name: p, css: read(p), lineOffset: 0 }));
  const html = read('index.html'); for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) files.push({ name: 'index.html<style>', css: m[1], lineOffset: html.slice(0, m.index).split('\n').length - 1 });
  return { masters: masterClasses(comps), files };
}

function compare(vs, baseline) {
  const now = tally(vs), base = baseline.keys || {}, added = [], resolved = [];
  for (const k of Object.keys(now)) if ((now[k] || 0) > (base[k] || 0)) added.push(k + (base[k] ? ` (×${now[k]}, 기준선 ×${base[k]})` : ''));
  for (const k of Object.keys(base)) if ((now[k] || 0) < base[k]) resolved.push(k);
  return { added, resolved };
}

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
  check('기준선: 새 위반이 생기면 실패', compare(plus, base).added.length === 1);
  check('기준선: 위반이 줄었는데 기준선을 안 줄이면 실패', compare(bad.slice(1), base).resolved.length === 1);
  check('기준선: 그대로면 통과', (c => !c.added.length && !c.resolved.length)(compare(bad, base)));
  return results.every(Boolean);
}

module.exports = { parseRules, subjectClasses, masterClasses, analyze, compare, tally, summary, loadTree, selfTest, keyOf };

if (require.main === module) {
  const argv = process.argv.slice(2), flag = f => argv.includes(f), root = path.resolve(argv.find(a => !a.startsWith('--')) || path.join(__dirname, '../..'));
  if (flag('--self-test')) { const ok = selfTest(); console.log(ok ? '\n자체 검사 통과' : '\n자체 검사 실패'); process.exit(ok ? 0 : 1) }
  const basePath = path.join(root, 'qa/ds-sync/ownership-baseline.json'), tree = loadTree(root), vs = analyze(tree.files, tree.masters), s = summary(vs);
  if (flag('--json')) { console.log(JSON.stringify({ summary: s, violations: vs }, null, 1)); process.exit(0) }
  if (flag('--update-baseline')) { fs.writeFileSync(basePath, JSON.stringify({ note: '22-4 공통 소유권 위반 기준선 — 아직 남은 빚 목록이다. 합격 목록이 아니다. 줄어드는 방향으로만 갱신한다(--update-baseline).', masters: tree.masters.size, summary: s, keys: Object.fromEntries(Object.entries(tally(vs)).sort()) }, null, 1) + '\n'); console.log('기준선 갱신: 위반 ' + s.total + '건'); process.exit(0) }
  console.log(`공통 소유권 정적 검사 — 마스터 클래스 ${tree.masters.size}개 · 검사 파일 ${tree.files.length}개`);
  console.log(`위반 ${s.total}건 (!important ${s.important} · 리터럴 ${s.literal} · 토큰 직접 참조 ${s.directToken})`);
  console.log('계열별: ' + Object.entries(s.byFamily).map(([k, n]) => k + ' ' + n).join(' · '));
  console.log('파일별: ' + Object.entries(s.byFile).map(([k, n]) => k + ' ' + n).join(' · '));
  if (flag('--strict')) { if (s.total) { console.log('\nFAIL(--strict): 위반이 0이 아니다'); process.exit(1) } console.log('\nPASS(--strict): 위반 0'); process.exit(0) }
  if (!fs.existsSync(basePath)) { console.log('\nFAIL: 기준선 파일이 없다 — 검사를 통과로 볼 수 없다(' + path.relative(root, basePath) + ')'); process.exit(1) }
  const c = compare(vs, JSON.parse(fs.readFileSync(basePath, 'utf8')));
  if (c.added.length) { console.log(`\nFAIL: 새 위반 ${c.added.length}건`); for (const k of c.added.slice(0, 40)) console.log('  + ' + k) }
  if (c.resolved.length) { console.log(`\nFAIL: 기준선보다 ${c.resolved.length}건 줄었다 — --update-baseline으로 기준선을 줄여 커밋할 것`); for (const k of c.resolved.slice(0, 40)) console.log('  - ' + k) }
  if (c.added.length || c.resolved.length) process.exit(1);
  console.log(`\nPASS(기준선 대비): 새 위반 0 · 남은 빚 ${s.total}건 — 합격이 아니라 "늘지 않았다"는 뜻이다. 최종 목표는 --strict 0건.`);
}
