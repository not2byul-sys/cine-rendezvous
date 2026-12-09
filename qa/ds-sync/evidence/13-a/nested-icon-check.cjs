#!/usr/bin/env node
/* 13-A 추가 증거(Basic 계약 1,644 밖): 안쪽 아이콘의 칠해지는 선이 Figma 변수를 따라가는지, 실제 견본 화면에서 확인한다.
 * Basic 계약은 인스턴스 안쪽(아이콘 Vector)을 다루지 않으므로 전파 검사 숫자에 들어가지 않는다. 이 스크립트는 그 빈자리를 따로 본다.
 * 방법: qa/ds-sync/g2-button-preview.html 의 실제 아이콘 버튼 · 이름 칸에서, 부모에 표시용 값을 넣었을 때
 *   stroke 가 있는 도형의 계산값(stroke · stroke-width)이 그 값 그대로 바뀌는지 본다(도형 수 · 크기는 그대로인지도).
 * 사용: NODE_PATH=<playwright> node qa/ds-sync/evidence/13-a/nested-icon-check.cjs [--root=저장소] [--out=보고서.md]
 */
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const args = Object.fromEntries(process.argv.slice(2).map(a => { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const root = path.resolve(args.root || path.join(__dirname, '../../../..'));
const CASES = [ // [선택자, 색 변수, 두께 변수(없으면 고정값), Figma 근거]
  ['.cine-icon-btn[data-style="glass"]', '--cine-cream', '--cine-hud-icon-stroke', 'I521:1018;791:9007;128:2307 stroke → semantic/cream(1659:965), strokeWeight → size/hud-icon-stroke(505:918)'],
  ['.cine-icon-btn[data-style="plain"]', '--cine-cream', '--cine-hud-icon-stroke', 'I506:883;791:9005;128:2935 stroke → semantic/cream(1659:965), strokeWeight → size/hud-icon-stroke(505:918)'],
  ['.cine-icon-btn[data-style="danger"]', '--ds-color-semantic-action-delete-ink', null, 'I1244:2041;1238:1967 stroke → semantic/action/delete-ink(1659:1414), strokeWeight 1(미바인딩)'],
  ['.cine-name-field__edit', '--cine-modal-ink', '--cine-hud-icon-stroke', 'I791:9023;128:1995 stroke → semantic/modal-ink(1659:968), strokeWeight → size/hud-icon-stroke(505:918)'],
];
(async () => {
  const browser = await chromium.launch(); const rows = [];
  for (const w of [1280, 390, 320]) { const page = await browser.newPage({ viewport: { width: w, height: 800 } });
    await page.route('**/*', r => (r.request().url().startsWith('file:') ? r.continue() : r.abort())); await page.goto('file://' + path.join(root, 'qa/ds-sync/g2-button-preview.html'), { waitUntil: 'load' }); await page.waitForTimeout(500);
    rows.push(...await page.evaluate(({ CASES, w }) => { const out = [];
      for (const [sel, cVar, wVar, basis] of CASES) { const els = [...document.querySelectorAll(sel)]; let shapes = 0, bad = []; 
        for (const el of els) { const scope = el.parentElement; const ps = [...el.querySelectorAll('svg [stroke]')]; shapes += ps.length; if (!ps.length) bad.push('칠해지는 선 없음');
          for (const p of ps) { const box0 = JSON.stringify(p.getBBox()); const b = getComputedStyle(p); const before = [b.stroke, b.strokeWidth];
            scope.style.setProperty(cVar, 'rgb(1, 2, 3)'); const c1 = getComputedStyle(p).stroke; scope.style.removeProperty(cVar); if (c1 !== 'rgb(1, 2, 3)') bad.push('색 미전파 ' + before[0] + ' → ' + c1);
            if (wVar) { scope.style.setProperty(wVar, '7.5px'); const w1 = getComputedStyle(p).strokeWidth; scope.style.removeProperty(wVar); if (w1 !== '7.5px') bad.push('두께 미전파 ' + before[1] + ' → ' + w1); }
            else if (before[1] !== '1px') bad.push('두께가 1px 이 아님: ' + before[1]);
            const a = getComputedStyle(p); if (a.stroke !== before[0] || a.strokeWidth !== before[1] || JSON.stringify(p.getBBox()) !== box0) bad.push('되돌린 뒤 값이 다름'); } }
        out.push({ w, sel, els: els.length, shapes, cVar, wVar: wVar || '1px(고정)', basis, result: els.length && !bad.length ? '통과' : '실패: ' + [...new Set(bad)].slice(0, 3).join(' / ') + (els.length ? '' : '요소 없음') }); }
      return out; }, { CASES, w })); await page.close(); }
  await browser.close();
  const L = ['# 13-A 추가 증거 — 안쪽 아이콘 선의 색 · 두께 전파(실제 견본 화면)', '', 'Basic 계약(1,644) 밖의 확인이다. 전파 검사 숫자에 더하지 않는다.', '', '| 폭 | 대상 | 요소 | 칠해지는 선 | 색 변수 | 두께 변수 | 결과 | Figma 근거 |', '|---:|---|---:|---:|---|---|---|---|'];
  for (const r of rows) L.push(`| ${r.w} | \`${r.sel}\` | ${r.els} | ${r.shapes} | \`${r.cVar}\` | \`${r.wVar}\` | ${r.result} | ${r.basis} |`);
  if (args.out) fs.writeFileSync(path.resolve(args.out), L.join('\n') + '\n'); console.log(L.join('\n'));
  process.exit(rows.every(r => r.result === '통과') ? 0 : 1);
})();
