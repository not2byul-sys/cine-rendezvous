#!/usr/bin/env node
/* 토큰 모드 검사(노션 12-2): tokens.css 의 모드 스코프가 실제 브라우저에서 기대한 값으로 풀리는지 확인한다.
 *   - Responsive: 320 · 390 · 480 · 481 · 1280 폭에서 PC/Mobile 값
 *   - Surface: dark / light, 그리고 light 안의 dark 안의 light(중첩) — 각 요소가 자기 모드 값을 갖는지
 *   - Overlay Geometry 6종 × 5폭, Media type 6종, Overlay × Media 조합(Overlay 변수가 Media 변수를 참조)
 * 기대값은 tokens.css 를 정적으로 읽어 계산하고, 실제값은 브라우저에서 var() 를 형식이 등록된 사용자 속성(<length> · <number> · <color>)에 넣어 읽는다.
 * 범위 밖: 부품(소비처)이 :root 에서 미리 계산해 둔 값은 하위 모드에서 다시 계산되지 않는다 — 그 검증은 부품 단계(13 · 14)의 일.
 * 사용: NODE_PATH=<playwright가 있는 node_modules> node qa/ds-sync/tokens-modes-check.cjs
 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '../..');
const css = fs.readFileSync(path.join(ROOT, 'ui545/tokens/tokens.css'), 'utf8');
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'ui545/tokens/tokens.map.json'), 'utf8'));
const MOBILE = '@media (max-width:480px)';

// 블록 단위로 읽기
const blocks = []; { let cur = null; for (const line of css.split('\n')) { if (/\{$/.test(line)) { const mob = line.startsWith(MOBILE); const sel = (mob ? line.slice(MOBILE.length + 1) : line).replace(/\{$/, ''); cur = { sel, mob, decls: new Map() }; blocks.push(cur); continue; } if (/^\}+$/.test(line)) { cur = null; continue; } const m = line.match(/^ {2}(--[^\s:;(){}]+):(.*);$/); if (m && cur) cur.decls.set(m[1], m[2]); } }
const attrOf = sel => { const m = sel.match(/^\[(data-cine-[a-z]+)="([a-z-]+)"\]$/); return m ? [m[1], m[2]] : null; };
// ctx = { mobile, attrs: { 'data-cine-surface': 'light', … } } 인 한 요소에서의 값
function lookup(name, ctx) {
  let v;
  for (const b of blocks) {
    if (b.mob && !ctx.mobile) continue;
    if (!b.decls.has(name)) continue;
    if (b.sel === ':root') { if (v === undefined || !v.attr) v = { val: b.decls.get(name), attr: false }; continue; }
    const a = attrOf(b.sel); if (a && ctx.attrs[a[0]] === a[1]) v = { val: b.decls.get(name), attr: true };
  }
  return v && v.val;
}
function resolve(name, ctx, depth = 0) {
  const v = lookup(name, ctx); if (v === undefined || depth > 24) return undefined;
  let m = v.match(/^var\((--[^\s,()]+)\)$/); if (m) return resolve(m[1], ctx, depth + 1);
  m = v.match(/^calc\(var\((--[^\s,()]+)\) \* 1px\)$/); if (m) { const r = resolve(m[1], ctx, depth + 1); return r === undefined ? undefined : r + 'px'; }
  return v;
}
const byCol = c => Object.values(map.variables).filter(v => v.collection.startsWith(c));
const rsp = byCol('04'), surface = byCol('05'), ovg = byCol('06'), ovm = byCol('07');
const overlayKinds = [...new Set(blocks.map(b => attrOf(b.sel)).filter(a => a && a[0] === 'data-cine-overlay').map(a => a[1]))];
const mediaKinds = [...new Set(blocks.map(b => attrOf(b.sel)).filter(a => a && a[0] === 'data-cine-media').map(a => a[1]))];
const surfaceKinds = [...new Set(blocks.map(b => attrOf(b.sel)).filter(a => a && a[0] === 'data-cine-surface').map(a => a[1]))];

const hexToRgba = h => { const n = h.slice(1); const p = i => parseInt(n.slice(i, i + 2), 16); return [p(0), p(2), p(4), n.length === 8 ? p(6) / 255 : 1]; };
const cssToRgba = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const a = m[1].split(/[,/\s]+/).filter(Boolean).map(Number); return [a[0], a[1], a[2], a.length > 3 ? a[3] : 1]; };

(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage();
  await page.setContent('<!doctype html><html><head><style>' + css + '</style><style>.p{position:absolute;left:0;top:0;height:1px}</style></head><body></body></html>');
  // 브라우저에서: 요소 사슬(바깥 → 안)을 만들고, 가장 안쪽 요소에서 이름별 실제값을 읽는다
  const read = (chain, items) => page.evaluate(({ chain, items }) => {
    let parent = document.body; const made = [];
    for (const attrs of chain) { const el = document.createElement('div'); for (const k in attrs) el.setAttribute(k, attrs[k]); parent.appendChild(el); made.push(el); parent = el; }
    // 등록한 사용자 속성(<length> · <number> · <color>)에 var() 를 넣어 읽는다 — 레이아웃 반올림이나 음수 폭 보정이 끼지 않는다
    if (!window.__reg) { window.__reg = 1; CSS.registerProperty({ name: '--probe-px', syntax: '<length>', inherits: false, initialValue: '-99999px' }); CSS.registerProperty({ name: '--probe-num', syntax: '<number>', inherits: false, initialValue: '-99999' }); CSS.registerProperty({ name: '--probe-color', syntax: '<color>', inherits: false, initialValue: 'transparent' }); }
    const p = document.createElement('div'); parent.appendChild(p);
    const out = items.map(([name, kind]) => { const prop = kind === 'color' ? '--probe-color' : kind === 'px' ? '--probe-px' : '--probe-num'; p.style.setProperty(prop, 'var(' + name + ')'); const v = getComputedStyle(p).getPropertyValue(prop).trim(); p.style.removeProperty(prop); return v; });
    p.remove();
    made[0].remove(); return out;
  }, { chain, items });
  const fails = []; let n = 0;
  async function check(label, chain, vars, mobile) {
    const ctx = { mobile, attrs: chain[chain.length - 1] };
    const items = vars.map(v => [v.name, v.unit]);
    const got = await read(chain, items);
    vars.forEach((v, i) => {
      n++; const exp = resolve(v.name, ctx); let ok;
      if (exp === undefined) ok = false;
      else if (v.unit === 'color') { const a = hexToRgba(exp), b = cssToRgba(got[i]); ok = !!b && a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && Math.abs(a[3] - b[3]) < 0.006; }
      else ok = /px$/.test(exp) === /px$/.test(got[i]) && Math.abs(parseFloat(exp) - parseFloat(got[i])) < 0.001;
      if (!ok) fails.push(`${label} ${v.name}: 기대 ${exp} · 실제 ${got[i]}`);
    });
  }
  for (const w of [1280, 481, 480, 390, 320]) {
    await page.setViewportSize({ width: w, height: 800 }); const mobile = w <= 480;
    await check(`[${w}] responsive`, [{}], rsp.filter(v => v.unit !== 'bool'), mobile);
    await check(`[${w}] responsive(bool)`, [{}], rsp.filter(v => v.unit === 'bool').map(v => ({ ...v, unit: 'num' })), mobile);
    for (const k of overlayKinds) await check(`[${w}] overlay=${k}`, [{ 'data-cine-overlay': k }], ovg, mobile);
    for (const k of overlayKinds) for (const m of mediaKinds) await check(`[${w}] overlay=${k} media=${m}`, [{ 'data-cine-overlay': k, 'data-cine-media': m }], ovg.concat(ovm), mobile);
  }
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const m of mediaKinds) await check(`media=${m}`, [{ 'data-cine-media': m }], ovm, false);
  await check('surface 기본(:root)', [{}], surface, false);
  for (const s of surfaceKinds) await check(`surface=${s}`, [{ 'data-cine-surface': s }], surface, false);
  await check('surface 중첩 light>dark', [{ 'data-cine-surface': 'light' }, { 'data-cine-surface': 'dark' }], surface, false);
  await check('surface 중첩 light>dark>light', [{ 'data-cine-surface': 'light' }, { 'data-cine-surface': 'dark' }, { 'data-cine-surface': 'light' }], surface, false);
  // 모드가 실제로 값을 바꾸는지(전부 같은 값이면 검사가 무의미) — light 와 dark 가 다른 변수가 하나 이상
  const differ = surface.filter(v => resolve(v.name, { mobile: false, attrs: { 'data-cine-surface': 'light' } }) !== resolve(v.name, { mobile: false, attrs: { 'data-cine-surface': 'dark' } })).length;
  await browser.close();
  console.log(`모드 검사: 확인 ${n}건 · 불일치 ${fails.length}건 · Overlay ${overlayKinds.length}종 · Media ${mediaKinds.length}종 · Surface ${surfaceKinds.join('/')}(light≠dark 변수 ${differ}개)`);
  for (const f of fails.slice(0, 40)) console.log('  ' + f);
  const bad = fails.length || overlayKinds.length !== 6 || mediaKinds.length !== 6 || surfaceKinds.length !== 2 || !differ;
  console.log(bad ? '실패' : '통과');
  process.exit(bad ? 1 : 0);
})();
