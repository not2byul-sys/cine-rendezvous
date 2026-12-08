#!/usr/bin/env node
/*
 * 디자인 시스템 · CSS 싱크 C02 — 화면별 computed style 전후 비교
 * 사용: node qa/ds-sync/compare.cjs <기준 폴더> <비교 폴더> [--tolerance=0.5] [--out=보고서.md]
 *   폴더는 `node qa/ui-scan/scan.cjs --pc=1280x720 --styles --out=<폴더>` 결과(pc/, mobile/ 아래 *.styles.json).
 * 종료 코드: 차이 0건이면 0, 있으면 1. 구조 리팩토링(C03~C05)은 0건이어야 통과.
 */
'use strict';
const fs = require('fs'), path = require('path');
const [A, B] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const ARG = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => { const m = a.match(/^--([^=]+)(?:=(.*))?$/); return [m[1], m[2] === undefined ? true : m[2]]; }));
if (!A || !B) { console.error('사용: node qa/ds-sync/compare.cjs <기준 폴더> <비교 폴더>'); process.exit(2); }
const TOL = +(ARG.tolerance || 0.5);
const list = d => { const o = {}; for (const dev of ['pc', 'mobile', 'm320']) { const p = path.join(d, dev); if (!fs.existsSync(p)) continue; for (const f of fs.readdirSync(p)) if (f.endsWith('.styles.json')) o[dev + '/' + f] = path.join(p, f); } return o; };
const fa = list(A), fb = list(B);
const num = v => { const m = /^(-?\d+(?:\.\d+)?)px$/.exec(v); return m ? +m[1] : null; };
const same = (x, y) => { if (x === y) return true; const a = num(x), b = num(y); return a !== null && b !== null && Math.abs(a - b) <= TOL; };
/* 기준 폴더의 volatile.json: 같은 코드로 두 번 찍어도 달라지는 화면(무작위 문제·대진 등). 차이가 나도 실패로 세지 않고 따로 적는다. */
let VOL = []; try { VOL = JSON.parse(fs.readFileSync(path.join(A, 'volatile.json'), 'utf8')).screens || []; } catch (e) {}
const report = [], summary = { screens: 0, identical: 0, changed: 0, onlyBase: [], onlyNew: [], elementDiffs: 0, propDiffs: 0 };
for (const k of Object.keys(fa).sort()) {
  if (!fb[k]) { summary.onlyBase.push(k); continue; }
  summary.screens++;
  const a = JSON.parse(fs.readFileSync(fa[k], 'utf8')), b = JSON.parse(fs.readFileSync(fb[k], 'utf8'));
  /* 같은 path 가 여러 번 나오면 등장 순서로 짝짓는다 */
  const index = els => { const m = new Map(), n = new Map(); for (const e of els) { const i = n.get(e.path) || 0; n.set(e.path, i + 1); m.set(e.path + ' #' + i, e); } return m; };
  const ma = index(a.elements), mb = index(b.elements), diffs = [];
  for (const [key, ea] of ma) {
    const eb = mb.get(key);
    if (!eb) { diffs.push({ key, kind: '사라짐' }); continue; }
    const d = [];
    ['left', 'top', 'width', 'height'].forEach((n, i) => { if (Math.abs(ea.rect[i] - eb.rect[i]) > TOL) d.push(`rect.${n}: ${ea.rect[i]} → ${eb.rect[i]}`); });
    for (const part of ['style', '::before', '::after']) {
      const sa = ea[part] || {}, sb = eb[part] || {};
      if (!!ea[part] !== !!eb[part] && part !== 'style') { d.push(`${part}: ${ea[part] ? '있음' : '없음'} → ${eb[part] ? '있음' : '없음'}`); continue; }
      for (const p of new Set([...Object.keys(sa), ...Object.keys(sb)])) if (!same(sa[p], sb[p])) d.push(`${part === 'style' ? '' : part + ' '}${p}: ${sa[p]} → ${sb[p]}`);
    }
    const norm = t => (t || '').replace(/(127\.0\.0\.1|localhost):\d+/g, '$1:PORT');
    if (norm(ea.text) !== norm(eb.text)) d.push(`text: "${ea.text || ''}" → "${eb.text || ''}"`);
    if (d.length) diffs.push({ key, kind: '변경', d });
  }
  for (const key of mb.keys()) if (!ma.has(key)) diffs.push({ key, kind: '새로 생김' });
  if (!diffs.length) { summary.identical++; continue; }
  if (VOL.includes(k.replace('.styles.json', ''))) { (summary.volatile = summary.volatile || []).push(k.replace('.styles.json', '') + ' (요소 ' + diffs.length + ')'); continue; }
  summary.changed++; summary.elementDiffs += diffs.length; summary.propDiffs += diffs.reduce((s, x) => s + (x.d ? x.d.length : 1), 0);
  report.push(`### ${k.replace('.styles.json', '')} — 요소 ${diffs.length}개 차이 (기준 ${a.count} / 비교 ${b.count})`);
  for (const x of diffs.slice(0, 40)) { report.push(`- **${x.kind}** \`${x.key}\``); for (const l of (x.d || []).slice(0, 12)) report.push(`  - ${l}`); if (x.d && x.d.length > 12) report.push(`  - … 외 ${x.d.length - 12}개`); }
  if (diffs.length > 40) report.push(`- … 외 요소 ${diffs.length - 40}개`);
  report.push('');
}
for (const k of Object.keys(fb)) if (!fa[k]) summary.onlyNew.push(k);
const head = [`# computed style 비교`, ``, `- 기준: ${A}`, `- 비교: ${B}`, `- 허용 오차: ${TOL}px`, `- 화면 ${summary.screens}개 중 동일 ${summary.identical} · 차이 ${summary.changed} (요소 ${summary.elementDiffs}, 속성 ${summary.propDiffs})`, summary.onlyBase.length ? `- 기준에만 있는 화면: ${summary.onlyBase.join(', ')}` : '', summary.onlyNew.length ? `- 비교에만 있는 화면: ${summary.onlyNew.join(', ')}` : '', summary.volatile ? `- 실행마다 내용이 달라져 판정에서 뺀 화면: ${summary.volatile.join(', ')}` : '', ''].filter(l => l !== '');
const text = [...head, '', ...report].join('\n');
if (ARG.out) fs.writeFileSync(ARG.out, text);
console.log(ARG.out ? head.join('\n') : text);
process.exit(summary.changed || summary.onlyBase.length || summary.onlyNew.length ? 1 : 0);
