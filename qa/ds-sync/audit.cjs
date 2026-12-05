#!/usr/bin/env node
/*
 * 디자인 시스템 · CSS 싱크 C01 — CSS 구조·캐스케이드 감사 (읽기 전용, 코드 변경 없음)
 * 사용: NODE_PATH=<postcss가 있는 node_modules> node qa/ds-sync/audit.cjs [--json=파일]
 * postcss 가 없으면 설치 안내만 출력하고 끝난다(저장소 의존성에 추가하지 않음).
 */
'use strict';
const fs = require('fs'), path = require('path');
let postcss; try { postcss = require('postcss'); } catch (e) { console.error('postcss 필요: 임시 폴더에서 npm i postcss 후 NODE_PATH 로 지정'); process.exit(2); }
const ROOT = path.resolve(__dirname, '../..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const lineOf = i => html.slice(0, i).split('\n').length;

/* 1) 로드 순서: <link rel=stylesheet>, <style>, <script src> */
const order = [];
for (const m of html.matchAll(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*>|<style\b[^>]*>([\s\S]*?)<\/style>|<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
  const tag = m[0];
  if (/^<link/i.test(tag)) order.push({ type: 'link', href: (tag.match(/href=["']([^"']+)["']/) || [])[1], line: lineOf(m.index) });
  else if (/^<style/i.test(tag)) order.push({ type: 'style', id: (tag.match(/<style[^>]*\bid=["']([^"']+)["']/) || [])[1] || null, bytes: m[1].length, line: lineOf(m.index), css: m[1] });
  else order.push({ type: 'script', src: m[2], line: lineOf(m.index) });
}
/* JS 가 런타임에 넣는 <style>(textContent/innerHTML 에 CSS 를 쓰는 곳)과 @import */
const cssFiles = order.filter(o => o.type === 'link' && o.href && !/^https?:/.test(o.href)).map(o => o.href.split('?')[0]);
const jsFiles = order.filter(o => o.type === 'script' && !/^https?:/.test(o.src)).map(o => o.src.split('?')[0]);

const parse = (css, from) => { try { return postcss.parse(css, { from }); } catch (e) { return { __parseError: String(e.message).slice(0, 160) }; } };
const stat = (css, from) => {
  const root = parse(css, from); if (root.__parseError) return { from, parseError: root.__parseError };
  let rules = 0, decls = 0, imp = 0, idBump = 0, media = 0; const sel = new Map(), props = new Map(), imports = [], hexes = new Map(), pxLit = 0, vars = new Set(), defs = new Set();
  root.walkAtRules(a => { if (a.name === 'media') media++; if (a.name === 'import') imports.push(a.params); });
  root.walkRules(r => {
    if (r.parent && r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return;
    rules++;
    const ctx = r.parent && r.parent.type === 'atrule' ? '@' + r.parent.name + ' ' + r.parent.params + ' ' : '';
    for (const s of r.selectors || []) { const k = ctx + s.replace(/\s+/g, ' ').trim(); sel.set(k, (sel.get(k) || 0) + 1); if (/\[id\]|(#[\w-]+){2,}|:not\(#/.test(s)) idBump++; }
    r.walkDecls(d => {
      decls++; if (d.important) imp++;
      if (d.prop.startsWith('--')) defs.add(d.prop);
      for (const m of d.value.matchAll(/var\(\s*(--[\w-]+)/g)) vars.add(m[1]);
      for (const m of d.value.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) hexes.set(m[0].toLowerCase(), (hexes.get(m[0].toLowerCase()) || 0) + 1);
      for (const s of r.selectors || []) { const k = ctx + s.replace(/\s+/g, ' ').trim() + ' { ' + d.prop; props.set(k, (props.get(k) || 0) + 1); }
    });
  });
  const dupSel = [...sel].filter(([, n]) => n > 1), dupDecl = [...props].filter(([, n]) => n > 1);
  return { from, bytes: css.length, rules, decls, important: imp, importantPct: decls ? +(imp * 100 / decls).toFixed(1) : 0, idSpecificityBumps: idBump, mediaBlocks: media, imports,
    duplicateSelectors: dupSel.length, duplicateSelectorTop: dupSel.sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, n]) => n + '× ' + k.slice(0, 110)),
    sameSelectorSamePropRepeats: dupDecl.length, repeatTop: dupDecl.sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, n]) => n + '× ' + k.slice(0, 120) + ' }'),
    hexLiterals: [...hexes.values()].reduce((a, b) => a + b, 0), distinctHex: hexes.size, hexTop: [...hexes].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, n]) => k + '×' + n),
    _vars: vars, _defs: defs };
};

const sheets = [];
let inlineIdx = 0;
for (const o of order) {
  if (o.type === 'link' && o.href && !/^https?:/.test(o.href)) { const f = o.href.split('?')[0]; const fp = path.join(ROOT, f); if (fs.existsSync(fp)) sheets.push({ order: sheets.length + 1, kind: 'file', line: o.line, ...stat(fs.readFileSync(fp, 'utf8'), f) }); else sheets.push({ order: sheets.length + 1, kind: 'file', from: f, missing: true }); }
  else if (o.type === 'style') sheets.push({ order: sheets.length + 1, kind: 'inline', line: o.line, ...stat(o.css, 'index.html <style' + (o.id ? '#' + o.id : '') + '> #' + (++inlineIdx) + ' @L' + o.line) });
}
/* CSS 파일이 @import 하는 것 */
for (const s of [...sheets]) for (const im of s.imports || []) { const f = (im.match(/["']([^"']+)["']/) || [])[1]; if (!f) continue; const fp = path.join(ROOT, path.dirname(s.from), f); if (fs.existsSync(fp)) sheets.push({ order: s.order + 0.1, kind: 'import', importedBy: s.from, ...stat(fs.readFileSync(fp, 'utf8'), path.relative(ROOT, fp)) }); }

/* 2) 정의되지 않은 var() 참조 (모든 시트 + JS/HTML 의 setProperty 포함) */
const allDefs = new Set(), allVars = new Set();
for (const s of sheets) { for (const d of s._defs || []) allDefs.add(d); for (const v of s._vars || []) allVars.add(v); delete s._defs; delete s._vars; }
const jsText = jsFiles.map(f => { try { return fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch (e) { return ''; } }).join('\n') + html;
for (const m of jsText.matchAll(/setProperty\(\s*['"](--[\w-]+)['"]/g)) allDefs.add(m[1]);
for (const m of jsText.matchAll(/(--[\w-]+)\s*:/g)) allDefs.add(m[1]);
const undefinedVars = [...allVars].filter(v => !allDefs.has(v)).sort();

/* 3) HTML inline style 속성, JS 가 스타일을 직접 쓰는 곳 */
const count = (t, re) => (t.match(re) || []).length;
const jsStats = [{ file: 'index.html (inline script 포함)', text: html }, ...jsFiles.map(f => ({ file: f, text: (() => { try { return fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch (e) { return ''; } })() }))].map(({ file, text }) => ({
  file, bytes: text.length,
  styleAttr: count(text, /\sstyle=["']/g), styleProp: count(text, /\.style\.[a-zA-Z]+\s*=/g), cssText: count(text, /\.style\.cssText\s*\+?=/g), setProperty: count(text, /\.style\.setProperty\(/g),
  classList: count(text, /\.classList\.(add|remove|toggle)\(/g), className: count(text, /\.className\s*=/g), createStyle: count(text, /createElement\(\s*['"]style['"]\s*\)/g),
  getComputedStyle: count(text, /getComputedStyle\(/g), hiddenProp: count(text, /\.hidden\s*=/g), dataset: count(text, /\.dataset\.[a-zA-Z]+\s*=/g),
}));
/* JS 가 선택자로 붙잡는 클래스·ID (CSS 이름을 바꾸면 깨지는 계약) */
const hooks = new Map();
for (const { text } of [{ text: jsText }]) for (const m of text.matchAll(/(?:querySelector(?:All)?|closest|matches)\(\s*(['"`])((?:(?!\1).)+)\1/g)) for (const t of m[2].matchAll(/[.#][A-Za-z_][\w-]*/g)) hooks.set(t[0], (hooks.get(t[0]) || 0) + 1);
for (const m of jsText.matchAll(/getElementById\(\s*['"]([\w-]+)['"]/g)) hooks.set('#' + m[1], (hooks.get('#' + m[1]) || 0) + 1);

const totals = sheets.reduce((a, s) => { for (const k of ['bytes', 'rules', 'decls', 'important', 'idSpecificityBumps', 'duplicateSelectors', 'sameSelectorSamePropRepeats', 'hexLiterals']) a[k] = (a[k] || 0) + (s[k] || 0); return a; }, {});
totals.importantPct = totals.decls ? +(totals.important * 100 / totals.decls).toFixed(1) : 0;
const out = { commit: (() => { try { return require('child_process').execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim(); } catch (e) { return '?'; } })(), generatedAt: new Date().toISOString(),
  loadOrder: order.map(o => o.type === 'style' ? { type: 'style', id: o.id, bytes: o.bytes, line: o.line } : o), sheets, totals,
  undefinedVars, jsStyleContracts: jsStats, jsSelectorHooks: { distinct: hooks.size, classes: [...hooks].filter(([k]) => k[0] === '.').length, ids: [...hooks].filter(([k]) => k[0] === '#').length, top: [...hooks].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([k, n]) => k + '×' + n) } };
const arg = process.argv.find(a => a.startsWith('--json='));
if (arg) fs.writeFileSync(arg.slice(7), JSON.stringify(out, null, 1));
console.log(JSON.stringify({ commit: out.commit, totals, sheets: sheets.map(s => ({ order: s.order, kind: s.kind, from: s.from, bytes: s.bytes, rules: s.rules, decls: s.decls, important: s.important, pct: s.importantPct, idBumps: s.idSpecificityBumps, dupSel: s.duplicateSelectors, repeats: s.sameSelectorSamePropRepeats, parseError: s.parseError })), undefinedVars: undefinedVars.length, js: jsStats.map(j => ({ f: j.file, styleAttr: j.styleAttr, styleProp: j.styleProp, cssText: j.cssText, createStyle: j.createStyle, classList: j.classList })), hooks: out.jsSelectorHooks.distinct }, null, 1));
