#!/usr/bin/env node
/* 구조 검사 3차(노션 12-3): "이 속성이 정말 그 Figma 토큰을 쓰는가"를 실제 브라우저에서 확인한다.
 *
 * 방법(전파 검사): Figma가 어떤 변형의 어떤 속성에 묶어 둔 변수가 있으면,
 *   ① 지금 그 속성의 계산값이 그 변수의 값과 같고(기준값 일치)
 *   ② 그 CSS 변수 값을 표시용 값(sentinel)으로 바꾸면 그 속성의 계산값에 그 값이 그대로 나타나야 한다(전파).
 *   값만 같게 적어 둔 경우(리터럴, 값이 같은 다른 토큰)나 배율 · 다른 경로를 거친 경우는 실패한다.
 * 입력:
 *   --contract=<basic-property-contract.json>  Figma 바인딩에서 뽑은 속성 계약(변형 → CSS 대상 → 속성 → 변수 ID). ChatGPT 작성.
 *   --root=<저장소>  ui545/tokens/tokens.css · tokens.map.json · ui545/components/{button,input,icon-button}.css
 *   계약은 잠금 파일(qa/ds-sync/r3/basic-contract.lock.json: sha256 · 변형 · 줄 · ID 참조 수)과 같아야 한다(--update-lock 으로만 갱신).
 * 검사 조건(모든 조합에서 통과해야 통과):
 *   폭 1280 · 481 · 480 · 390 · 320 × 바탕 [기본, light 안, light 안의 dark 안]
 *   표시용 값은 변형을 감싼 요소(모든 data-cine-* 스코프의 안쪽)에 넣는다. 그래서 바깥 스코프(light/dark)에 막히지 않고,
 *   부품 CSS가 :root 의 다른 별칭을 거쳐 쓰는 경우(묶인 변수를 직접 참조하지 않음)는 전파되지 않아 실패한다.
 *   모서리 · 테두리는 Figma 속성이 가리키는 면(예: topLeftRadius → border-top-left-radius)만 본다.
 *   채우기가 여러 겹이면 겹마다 전파되어야 하고, Figma의 아래 → 위 순서가 CSS의 뒤 → 앞 순서와 같아야 한다.
 *   효과(box-shadow / backdrop-filter)는 변수마다 둘 중 한 곳에 표시용 값이 나타나야 한다(어느 쪽인지 기록).
 * 결과: ok · 미전파 · 값 다름(바뀌었지만 표시용 값이 그대로 나타나지 않음) · 기준값 불일치 · 순서 다름 · 스코프에 막힘 · 이름 없음(외부 변수 등) · 대상 없음 · 변수 미정의
 * 한계: 계약에 있는 "직접 바인딩"만 본다. 미바인딩 값 · 스타일 상속 · 접근성 예외 · 실제 게임 DOM · 실제 조작(클릭 · 키보드)은 범위 밖(13-B · 14-B · 15).
 *   요소는 계약의 선택자로 만든 것이라 실제 렌더러 DOM과 같다는 보장은 없다(name field의 수정 버튼은 button 으로 만든다).
 *   상태: hover/pressed/focus는 브라우저 강제 상태, disabled는 disabled 속성, error는 aria-invalid="true".
 * 사용: NODE_PATH=<playwright> node qa/ds-sync/binding-propagation-check.cjs --contract=… --root=… [--out=보고서.md] [--update-lock]
 *       node qa/ds-sync/binding-propagation-check.cjs --self-test
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { chromium } = require('playwright');
const args = Object.fromEntries(process.argv.slice(2).map(a => { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const FILES = ['button.css', 'input.css', 'icon-button.css'];
const STATE = { hover: ['hover'], pressed: ['hover', 'active'], focus: ['focus', 'focus-visible'] };
const WIDTHS = [1280, 481, 480, 390, 320];
const SURFACES = [[], ['light'], ['light', 'dark']];
const SIDE = { topLeftRadius: 'border-top-left-radius', topRightRadius: 'border-top-right-radius', bottomLeftRadius: 'border-bottom-left-radius', bottomRightRadius: 'border-bottom-right-radius', strokeTopWeight: 'border-top-width', strokeRightWeight: 'border-right-width', strokeBottomWeight: 'border-bottom-width', strokeLeftWeight: 'border-left-width' };
const BAD = ['no-propagation', 'wrong-value', 'baseline-mismatch', 'order', 'scope-blocked', 'no-name', 'no-target', 'undefined-var'];
const LABEL = { ok: '통과', 'no-propagation': '미전파', 'wrong-value': '값 다름', 'baseline-mismatch': '기준값 불일치', order: '순서 다름', 'scope-blocked': '스코프에 막힘', 'no-name': '이름 없음', 'no-target': '대상 없음', 'undefined-var': '변수 미정의' };

async function run({ css, variants, vars, widths = WIDTHS, surfaces = SURFACES }) {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: widths[0], height: 720 } });
  await page.setContent('<!doctype html><html><head><style>' + css + '</style><style>*,*::before,*::after{transition:none!important;animation:none!important}</style></head><body></body></html>');
  // 1) 바탕 조건마다 변형 요소를 만든다(계약의 선택자에서 태그 · 클래스 · 속성을 읽어 그대로)
  const built = await page.evaluate(({ vs, surfaces }) => {
    const make = (sel, isRoot) => { const m = sel.match(/^([a-z]+)?((?:\.[\w-]+)*)((?:\[[^\]]+\])*)$/); if (!m) return null; const cls = m[2].split('.').filter(Boolean); const tag = m[1] || ((isRoot && cls.some(c => /^cine-(icon-)?btn$/.test(c))) || cls.some(c => /__edit$/.test(c)) ? 'button' : isRoot ? 'div' : 'span'); const el = document.createElement(tag); el.className = cls.join(' '); for (const a of m[3].matchAll(/\[([\w-]+)="([^"]*)"\]/g)) el.setAttribute(a[1], a[2]); return el; };
    const ids = [];
    surfaces.forEach((chain, s) => {
      let host = document.body; for (const mode of chain) { const w = document.createElement('div'); w.setAttribute('data-cine-surface', mode); host.appendChild(w); host = w; }
      vs.forEach((v, i) => {
        const root = make(v.selector, true); if (!root) return;
        root.id = 'v' + s + '_' + i; if (root.tagName === 'INPUT' || root.tagName === 'TEXTAREA') root.placeholder = 'placeholder'; else if (!v.targets.some(t => t !== v.selector)) root.textContent = 'Label';
        if (v.state === 'disabled') { if ('disabled' in root) root.disabled = true; root.setAttribute('aria-disabled', 'true'); }
        if (v.state === 'error') root.setAttribute('aria-invalid', 'true');
        const wrap = document.createElement('div'); wrap.id = 'w' + s + '_' + i; wrap.style.cssText = 'padding:8px'; wrap.appendChild(root); host.appendChild(wrap);
        for (const t of v.targets) {
          if (!t.startsWith(v.selector)) continue;
          const pseudo = (t.match(/::[\w-]+$/) || [''])[0]; const rest = t.slice(v.selector.length, t.length - pseudo.length).trim(); if (!rest) continue;
          let parent = root;
          for (const part of rest.split(/\s+/)) { let ch = null; try { ch = parent.querySelector(':scope > ' + part); } catch (e) {} if (!ch) { if (/^svg/.test(part)) { ch = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', 'M0 0L8 8'); ch.appendChild(p); } else ch = make(part); if (!ch) break; if (!ch.childNodes.length && ch.tagName !== 'svg') ch.textContent = 'Label'; parent.appendChild(ch); } parent = ch; }
        }
        ids.push(root.id);
      });
    });
    return ids;
  }, { vs: variants.map(v => ({ selector: v.selector, state: v.state, targets: [...new Set(v.contracts.map(c => c.cssTarget))] })), surfaces });
  // 2) 상태 강제(hover · pressed · focus)
  const cdp = await page.context().newCDPSession(page); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  for (const id of built) { const f = STATE[variants[+id.split('_')[1]].state]; if (!f) continue; const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '#' + id }); if (nodeId) await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: f }); }
  // 3) 검사 단위: 계약 한 줄 × 변수 ID
  const jobs = [];
  variants.forEach((v, i) => v.contracts.forEach((c, ci) => c.variableIds.forEach((id, k) => jobs.push({ i, ci, k, layers: c.variableIds.length, target: c.cssTarget, sel: v.selector, prop: c.cssProperty, fprop: c.figmaProperty || '', id, name: vars[id] ? vars[id].name : null, unit: vars[id] ? vars[id].unit : null, path: vars[id] ? vars[id].path : '' }))));
  const perJob = jobs.map(() => ({})); let contexts = 0;
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 720 });
    const res = await page.evaluate(({ jobs, nS, SIDE }) => {
      if (!window.__reg) { window.__reg = 1; CSS.registerProperty({ name: '--probe-px', syntax: '<length>', inherits: false, initialValue: '-99999px' }); CSS.registerProperty({ name: '--probe-color', syntax: '<color>', inherits: false, initialValue: 'transparent' }); CSS.registerProperty({ name: '--probe-num', syntax: '<number>', inherits: false, initialValue: '-99999' }); }
      const de = document.documentElement;
      const fields = (el, pseudo, j) => {
        const cs = getComputedStyle(el, pseudo || null);
        if (SIDE[j.fprop] && /^border-/.test(j.prop)) return [[SIDE[j.fprop], cs.getPropertyValue(SIDE[j.fprop])]];
        if (j.prop === 'background') return [['background-image', cs.backgroundImage], ['background-color', cs.backgroundColor]];
        if (j.prop === 'border-color') return ['top', 'right', 'bottom', 'left'].map(s => ['border-' + s + '-color', cs.getPropertyValue('border-' + s + '-color')]);
        if (j.prop === 'border-width') return ['top', 'right', 'bottom', 'left'].map(s => ['border-' + s + '-width', cs.getPropertyValue('border-' + s + '-width')]);
        if (j.prop === 'border-radius') return ['top-left', 'top-right', 'bottom-right', 'bottom-left'].map(s => ['border-' + s + '-radius', cs.getPropertyValue('border-' + s + '-radius')]);
        return j.prop.split('/').map(p => p.trim()).map(p => [p, cs.getPropertyValue(p)]);
      };
      const sentinel = j => j.unit === 'color' ? ['rgb(1, 2, 3)', 'rgb(1, 2, 3)'] : j.unit === 'px' ? ['777px', '777px'] : j.unit === 'str' ? ["'SentinelA'", 'SentinelA'] : /weight/.test(j.prop) ? ['900', '900'] : /^opacity\//.test(j.path) ? ['50', '0.5'] : ['77', '77'];
      const sentinelN = (j, n) => j.unit === 'color' ? 'rgb(' + (n + 1) + ', 2, 3)' : (700 + n) + 'px';
      // 표시용 값은 변형을 감싼 요소(모든 data-cine-* 스코프의 안쪽)에 넣는다 — 그 요소에서 실제로 유효한 정의 자리이고, 바깥 스코프에 막히지 않는다.
      // 넣었는데도 대상 요소의 변수 값이 표시용 값이 아니면, 부품 CSS가 그 변수를 안쪽에서 다시 정의하고 있는 것(스코프에 막힘).
      const out = [];
      for (let s = 0; s < nS; s++) out.push(jobs.map(j => {
        const rootEl = document.getElementById('v' + s + '_' + j.i); if (!rootEl) return 'no-target';
        const pseudo = (j.target.match(/::[\w-]+$/) || [''])[0]; const rest = j.target.slice(j.sel.length, j.target.length - pseudo.length).trim();
        let el = rootEl; if (rest) { try { el = rootEl.querySelector(rest); } catch (e) { el = null; } } if (!el) return 'no-target';
        if (!j.name) return 'no-name';
        if (!getComputedStyle(el).getPropertyValue(j.name).trim()) return 'undefined-var';
        const scope = document.getElementById('w' + s + '_' + j.i);
        const before = fields(el, pseudo, j); const [sv, expect] = sentinel(j);
        // ① 기준값: 겹 · 효과가 아닌 단일 값 속성은 지금 계산값이 변수 값과 같아야 한다
        let base = true;
        if (j.layers === 1 && j.prop !== 'background' && !/box-shadow/.test(j.prop) && (j.unit === 'px' || j.unit === 'color')) {
          const pp = j.unit === 'px' ? '--probe-px' : '--probe-color'; el.style.setProperty(pp, 'var(' + j.name + ')'); const tv = getComputedStyle(el).getPropertyValue(pp).trim(); el.style.removeProperty(pp);
          base = before.every(([, v]) => j.unit === 'px' ? Math.abs(parseFloat(v) - parseFloat(tv)) < 0.02 : v.trim() === tv);
        }
        // ② 전파: 표시용 값이 해당 속성(면)에 그대로 나타나야 한다
        scope.style.setProperty(j.name, sv); const reached = getComputedStyle(el).getPropertyValue(j.name).trim() === sv; const after = fields(el, pseudo, j); scope.style.removeProperty(j.name);
        if (!reached) return 'scope-blocked';
        const changed = after.some(([, v], n) => v !== before[n][1]);
        const hit = after.filter(([, v]) => v.includes(expect));
        const all = SIDE[j.fprop] || j.prop === 'background' || /\//.test(j.prop) ? hit.length >= 1 : hit.length === after.length;
        if (!changed) return 'no-propagation';
        if (!all) return 'wrong-value';
        if (!base) return 'baseline-mismatch';
        return 'ok' + (/\//.test(j.prop) ? ':' + hit.map(h => h[0]).join('+') : '');
      }));
      // ③ 겹 순서: 채우기가 여러 겹이면 Figma 아래 → 위(variableIds 순서)가 CSS 뒤 → 앞과 같아야 한다
      const order = {};
      for (let s = 0; s < nS; s++) { const groups = {}; jobs.forEach((j, n) => { if (j.layers > 1 && j.prop === 'background') (groups[j.i + '/' + j.ci] = groups[j.i + '/' + j.ci] || []).push(n); });
        for (const g of Object.values(groups)) { const js = g.map(n => jobs[n]); if (js.some(j => !j.name)) continue; const rootEl = document.getElementById('v' + s + '_' + js[0].i); if (!rootEl) continue; const sets = []; let okScope = true;
          const sc = document.getElementById('w' + s + '_' + js[0].i); js.forEach((j, n) => { sc.style.setProperty(j.name, sentinelN(j, n)); sets.push([sc, j.name]); });
          const cs = getComputedStyle(rootEl); const str = cs.backgroundImage + ' | ' + cs.backgroundColor; for (const [sc, nm] of sets) sc.style.removeProperty(nm);
          if (!okScope) continue; const pos = js.map((j, n) => str.indexOf(sentinelN(j, n))); if (pos.some(p => p < 0)) continue;
          const good = pos.every((p, n) => n === 0 || p < pos[n - 1]); if (!good) for (const n of g) order[s + ':' + n] = 1; } }
      return { out, order };
    }, { jobs, nS: surfaces.length, SIDE });
    res.out.forEach((arr, s) => arr.forEach((r, n) => { contexts++; const key = res.order[s + ':' + n] && r.startsWith('ok') ? 'order' : r; (perJob[n][key] = perJob[n][key] || []).push(w + (surfaces[s].length ? ' ' + surfaces[s].join('>') : '')); }));
  }
  await browser.close();
  return { contexts, rows: jobs.map((j, n) => { const keys = Object.keys(perJob[n]); const bad = BAD.find(b => keys.includes(b)); return { ...j, result: bad || 'ok', detail: keys.map(k => k + '×' + perJob[n][k].length).join(' '), where: bad ? perJob[n][bad].slice(0, 3).join(', ') : '', variant: variants[j.i].variantName || variants[j.i].selector, state: variants[j.i].state, family: variants[j.i].family }; }) };
}

(async () => {
  if (args['self-test']) {
    const tokens = ':root{--t-bg:#102030;--t-ov:#405060;--t-other:#102030;--t-pad:12px;--t-num:12;--t-w:600;--t-r:8px;--s-ink:#fff}[data-cine-surface="dark"]{--s-ink:#fff}[data-cine-surface="light"]{--s-ink:#000}@media (max-width:480px){:root{--t-pad:10px}}';
    const S = '.cine-btn[data-k="a"]';
    const variants = [{ family: 'x', selector: S, state: 'default', contracts: [{ cssTarget: S, cssProperty: 'background', figmaProperty: 'fills', variableIds: ['bg', 'ov'] }, { cssTarget: S, cssProperty: 'padding-left', figmaProperty: 'paddingLeft', variableIds: ['pad'] }, { cssTarget: S, cssProperty: 'font-weight', figmaProperty: 'fontWeight', variableIds: ['w'] }, { cssTarget: S, cssProperty: 'border-radius', figmaProperty: 'topLeftRadius', variableIds: ['r'] }, { cssTarget: S, cssProperty: 'color', figmaProperty: 'fills', variableIds: ['ink'] }, { cssTarget: S, cssProperty: 'gap', figmaProperty: 'itemSpacing', variableIds: ['ext'] }] }];
    const vars = { bg: { name: '--t-bg', unit: 'color' }, ov: { name: '--t-ov', unit: 'color' }, pad: { name: '--t-pad', unit: 'px' }, w: { name: '--t-w', unit: 'num' }, r: { name: '--t-r', unit: 'px' }, ink: { name: '--s-ink', unit: 'color' } };
    const go = async body => (await run({ css: tokens + body, variants, vars })).rows.map(r => r.result).join(',');
    const good = await go('.cine-btn{background:linear-gradient(var(--t-ov),var(--t-ov)),var(--t-bg);padding-left:var(--t-pad);font-weight:var(--t-w);border-top-left-radius:var(--t-r);color:var(--s-ink);display:flex}');
    const bad = await go('.cine-btn{background:linear-gradient(var(--t-bg),var(--t-bg)),var(--t-ov);padding-left:calc(var(--t-pad) * 2);font-weight:600;border-top-right-radius:var(--t-r);color:#fff;display:flex}');
    console.log('정상 예시: ' + good); console.log('위반 예시(겹 순서 뒤바뀜 · 배율 · 리터럴 · 다른 면 · 리터럴 색): ' + bad);
    const ok = good === 'ok,ok,ok,ok,ok,ok,no-name' && bad === 'order,order,wrong-value,no-propagation,no-propagation,no-propagation,no-name';
    console.log(ok ? '자체 검증 통과' : '자체 검증 실패'); process.exit(ok ? 0 : 1);
  }
  const fatal = [];
  const root = path.resolve(args.root || path.join(__dirname, '../..'));
  const need = [args.contract && path.resolve(args.contract), path.join(root, 'ui545/tokens/tokens.css'), path.join(root, 'ui545/tokens/tokens.map.json'), ...FILES.map(f => path.join(root, 'ui545/components', f))];
  if (!args.contract) fatal.push('--contract 필요');
  for (const p of need) if (p && !fs.existsSync(p)) fatal.push('파일 없음: ' + p);
  if (fatal.length) { console.error('전파 검사 실패(입력 누락):\n- ' + fatal.join('\n- ')); process.exit(1); }
  const raw = fs.readFileSync(need[0]); const contract = JSON.parse(raw), map = JSON.parse(fs.readFileSync(need[2], 'utf8'));
  const variants = contract.variants || [];
  // 계약 무결성: 잠금 파일과 같아야 하고, 같은 (노드 · Figma 속성 · 대상 · CSS 속성)이 두 번 나오면 안 된다
  const seen = new Set(); let lines = 0, refs = 0, dup = 0;
  for (const v of variants) for (const c of v.contracts || []) { lines++; refs += (c.variableIds || []).length; const k = [v.variantId, c.nodeId, c.figmaProperty, c.cssTarget, c.cssProperty].join('|'); if (seen.has(k)) dup++; seen.add(k); if (!c.cssTarget || !c.cssProperty || !(c.variableIds || []).length) fatal.push('계약 줄 형식 오류: ' + JSON.stringify(c).slice(0, 120)); }
  const lockNow = { sha256: crypto.createHash('sha256').update(raw).digest('hex'), figmaSnapshot: contract.figmaSnapshot || null, variants: variants.length, lines, variableRefs: refs };
  const lockPath = path.join(__dirname, 'r3/basic-contract.lock.json');
  if (args['update-lock']) fs.writeFileSync(lockPath, JSON.stringify(lockNow, null, 1) + '\n');
  if (!fs.existsSync(lockPath)) fatal.push('basic-contract.lock.json 없음(--update-lock 으로 처음 한 번 만든다)');
  else if (JSON.stringify(JSON.parse(fs.readFileSync(lockPath, 'utf8'))) !== JSON.stringify(lockNow)) fatal.push('계약이 잠금 파일과 다름: ' + JSON.stringify(lockNow));
  if (dup) fatal.push('계약에 중복 줄 ' + dup + '개');
  if (!variants.length || !lines || !Object.keys(map.variables || {}).length) fatal.push('계약 또는 변수 표가 비어 있음');
  if (fatal.length) { console.error('전파 검사 실패(입력 검증):\n- ' + fatal.slice(0, 12).join('\n- ')); process.exit(1); }
  const css = [need[1], ...need.slice(3)].map(p => fs.readFileSync(p, 'utf8')).join('\n');
  const { rows, contexts } = await run({ css, variants, vars: map.variables });
  const fams = [...new Set(rows.map(r => r.family))];
  const cnt = (f, k) => rows.filter(r => (!f || r.family === f) && (!k || r.result === k)).length;
  const cols = ['ok', ...BAD];
  const L = ['# 전파 검사 결과 (구조 검사 3차)', '', `- 계약: \`${path.basename(need[0])}\` (Figma 스냅샷 ${String(contract.figmaSnapshot || '').slice(0, 7)}, sha256 ${lockNow.sha256.slice(0, 12)}) · 변형 ${variants.length} · 계약 ${lines}줄 · 검사 ${rows.length}건(변수 ID 단위)`, `- 토큰: ${map.revision} ${String(map.rawSnapshotCommit || '').slice(0, 7)} · 조건: 폭 ${WIDTHS.join('/')} × 바탕 ${SURFACES.map(s => s.join('>') || '기본').join(' · ')} = 조합 ${contexts}건`, '', '| 부품 | 검사 | ' + cols.map(c => LABEL[c]).join(' | ') + ' |', '|---|---:|' + cols.map(() => '---:').join('|') + '|'];
  for (const f of fams) L.push(`| ${f} | ${cnt(f)} | ${cols.map(c => cnt(f, c)).join(' | ')} |`);
  L.push(`| **합계** | ${cnt()} | ${cols.map(c => cnt(null, c)).join(' | ')} |`, '');
  const byProp = {}; for (const r of rows) if (r.result !== 'ok') { const k = r.family + ' · ' + r.prop + (SIDE[r.fprop] ? '(' + r.fprop + ')' : '') + ' · ' + LABEL[r.result]; byProp[k] = (byProp[k] || 0) + 1; }
  L.push('## 실패 묶음(부품 · 속성 · 종류)', '', ...Object.entries(byProp).sort((a, b) => b[1] - a[1]).map(([k, n]) => `- ${k}: ${n}`), '', '## 실패 목록', '', '| 부품 | 변형 | 상태 | 대상 | 속성 | 변수 | 결과 | 처음 걸린 조건 |', '|---|---|---|---|---|---|---|---|');
  for (const r of rows) if (r.result !== 'ok') L.push(`| ${r.family} | ${r.variant} | ${r.state} | \`${r.target}\` | ${r.prop}${SIDE[r.fprop] ? ' · ' + r.fprop : ''} | \`${r.name || r.id}\` | ${LABEL[r.result]} | ${r.where} |`);
  if (args.out) fs.writeFileSync(path.resolve(args.out), L.join('\n') + '\n');
  console.log(L.slice(0, 8 + fams.length + 2).join('\n'));
  const fail = cnt() - cnt(null, 'ok');
  console.log(fail ? `\n전파 검사 실패: ${fail}건` : '\n전파 검사 통과'); process.exit(fail ? 1 : 0);
})();
