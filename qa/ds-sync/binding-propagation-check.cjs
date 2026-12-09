#!/usr/bin/env node
/* 구조 검사 3차(노션 12-3): "이 속성이 정말 그 Figma 토큰을 쓰는가"를 실제 브라우저에서 확인한다.
 *
 * 방법(전파 검사): Figma가 어떤 변형의 어떤 속성에 묶어 둔 변수가 있으면, 그 CSS 변수 값을 일부러 다른 값으로 바꿨을 때
 *   해당 요소의 그 속성 계산값이 따라 바뀌어야 한다. 값만 같게 적어 둔 경우(리터럴, 값이 같은 다른 토큰)는 바뀌지 않으므로 실패한다.
 * 입력:
 *   --contract=<basic-property-contract.json>  ChatGPT가 Figma 바인딩에서 뽑은 속성 계약(변형 → CSS 대상 → 속성 → 변수 ID)
 *   --root=<저장소>  ui545/tokens/tokens.css · tokens.map.json · ui545/components/{button,input,icon-button}.css
 * 판정: 계약 한 줄 = (변형, 상태, CSS 대상, 속성, 변수 ID). 변수 ID마다 전파되면 통과.
 *   실패 종류 — 미전파(그 토큰을 안 씀) · 이름 없음(tokens.map.json에 없는 ID: 외부 라이브러리 변수 등) · 대상 없음(요소를 만들 수 없음)
 * 한계: 계약에 있는 "직접 바인딩"만 본다. 미바인딩 값 · 스타일 상속 · 페인트 순서 · 접근성 예외 · 실제 게임 DOM은 범위 밖(13-B · 14-B · 15).
 *   상태는 hover/pressed/focus를 브라우저의 강제 상태(:hover · :active · :focus)로, disabled는 disabled 속성, error는 aria-invalid="true"로 만든다.
 * 필수 입력이 없거나 계약 · 변수 표가 비어 있으면 통과가 아니라 실패.
 * 사용: NODE_PATH=<playwright> node qa/ds-sync/binding-propagation-check.cjs --contract=… --root=… [--out=보고서.md]
 *       node qa/ds-sync/binding-propagation-check.cjs --self-test   (맞는 토큰은 통과, 리터럴 · 값만 같은 다른 토큰은 실패함을 증명)
 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const args = Object.fromEntries(process.argv.slice(2).map(a => { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const FILES = ['button.css', 'input.css', 'icon-button.css'];
const STATE = { hover: ['hover'], pressed: ['hover', 'active'], focus: ['focus', 'focus-visible'] };

async function run({ css, variants, names }) {
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.setContent('<!doctype html><html><head><style>' + css + '</style><style>*,*::before,*::after{transition:none!important;animation:none!important}</style></head><body></body></html>');
  // 1) 변형마다 요소를 만든다(선택자에서 태그 · 클래스 · 속성을 읽어 그대로)
  const built = await page.evaluate(vs => {
    const make = sel => { const m = sel.match(/^([a-z]+)?((?:\.[\w-]+)*)((?:\[[^\]]+\])*)$/); if (!m) return null; const cls = m[2].split('.').filter(Boolean); const tag = m[1] || (cls.some(c => /btn/.test(c)) ? 'button' : 'div'); const el = document.createElement(tag); el.className = cls.join(' '); for (const a of m[3].matchAll(/\[([\w-]+)="([^"]*)"\]/g)) el.setAttribute(a[1], a[2]); return el; };
    return vs.map((v, i) => {
      const root = make(v.selector); if (!root) return { ok: false };
      root.id = 'v' + i; if (root.tagName === 'INPUT' || root.tagName === 'TEXTAREA') root.placeholder = 'placeholder'; else if (!v.targets.some(t => t !== v.selector)) root.textContent = 'Label';
      if (v.state === 'disabled') { if ('disabled' in root) root.disabled = true; root.setAttribute('aria-disabled', 'true'); }
      if (v.state === 'error') root.setAttribute('aria-invalid', 'true');
      const wrap = document.createElement('div'); wrap.style.cssText = 'padding:8px'; wrap.appendChild(root); document.body.appendChild(wrap);
      const made = {};
      for (const t of v.targets) {
        if (t === v.selector) { made[t] = true; continue; }
        const pseudo = (t.match(/::[\w-]+$/) || [''])[0]; const rest = t.slice(v.selector.length, t.length - pseudo.length).trim();
        if (!t.startsWith(v.selector)) { made[t] = false; continue; }
        if (!rest) { made[t] = true; continue; }
        let parent = root, ok = true;
        for (const part of rest.split(/\s+/)) { let ch = null; try { ch = parent.querySelector(':scope > ' + part); } catch (e) {} if (!ch) { if (/^svg/.test(part)) { ch = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', 'M0 0L8 8'); ch.appendChild(p); } else ch = make(part.replace(/^(?=\.)/, 'span')); if (!ch) { ok = false; break; } parent.appendChild(ch); } parent = ch; }
        made[t] = ok;
      }
      return { ok: true, made };
    });
  }, variants.map(v => ({ selector: v.selector, state: v.state, targets: [...new Set(v.contracts.map(c => c.cssTarget))] })));
  // 2) 상태 강제(hover · pressed · focus)
  const cdp = await page.context().newCDPSession(page); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  for (let i = 0; i < variants.length; i++) { const f = STATE[variants[i].state]; if (!f || !built[i].ok) continue; const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '#v' + i }); if (nodeId) await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: f }); }
  // 3) 전파 검사
  const jobs = [];
  variants.forEach((v, i) => v.contracts.forEach(c => c.variableIds.forEach(id => jobs.push({ i, target: c.cssTarget, sel: v.selector, prop: c.cssProperty, id, name: names[id] || null }))));
  const res = await page.evaluate(jobs => {
    const de = document.documentElement;
    const SENT = { color: ['rgb(1, 2, 3)', 'rgb(3, 2, 1)'], len: ['777px', '555px'], num: ['77', '55'], weight: ['900', '100'], str: ["'SentinelA'", "'SentinelB'"] };
    const kindOf = v => /^(#|rgb|hsl)/.test(v) ? 'color' : /px$/.test(v) ? 'len' : /^-?[\d.]+$/.test(v) ? 'num' : 'str';
    const read = (el, pseudo, prop) => { const cs = getComputedStyle(el, pseudo || null); return prop.split('/').map(p => p.trim()).map(p => p === 'background' ? cs.backgroundColor + '|' + cs.backgroundImage : p === 'border-radius' ? [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].join(' ') : p === 'border-width' ? [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].join(' ') : p === 'border-color' ? [cs.borderTopColor, cs.borderRightColor, cs.borderBottomColor, cs.borderLeftColor].join(' ') : cs.getPropertyValue(p)).join(' || '); };
    return jobs.map(j => {
      const rootEl = document.getElementById('v' + j.i); if (!rootEl) return 'no-target';
      const pseudo = (j.target.match(/::[\w-]+$/) || [''])[0]; const rest = j.target.slice(j.sel.length, j.target.length - pseudo.length).trim();
      let el = rootEl; if (rest) { try { el = rootEl.querySelector(rest); } catch (e) { el = null; } } if (!el) return 'no-target';
      if (!j.name) return 'no-name';
      const cur = getComputedStyle(de).getPropertyValue(j.name).trim(); if (!cur) return 'undefined-var';
      // 변수의 현재 값을 끝까지 풀어 종류를 정한다(형식이 등록되지 않은 사용자 속성은 var()가 치환된 문자열로 나온다)
      const k0 = kindOf(cur.replace(/^calc\((.*)\)$/, '$1').replace(/\s*\*\s*1px$/, 'px')); const k = /weight/.test(j.prop) ? 'weight' : k0;
      const before = read(el, pseudo, j.prop);
      let changed = false;
      for (const s of SENT[k]) { de.style.setProperty(j.name, s); const after = read(el, pseudo, j.prop); de.style.removeProperty(j.name); if (after !== before) { changed = true; break; } }
      return changed ? 'ok' : 'no-propagation';
    });
  }, jobs);
  await browser.close();
  return jobs.map((j, n) => ({ ...j, result: res[n], variant: variants[j.i].variantName || variants[j.i].selector, state: variants[j.i].state, family: variants[j.i].family }));
}

(async () => {
  if (args['self-test']) {
    const tokens = ':root{--t-bg:#102030;--t-other:#102030;--t-pad:12px;--t-num:12;--t-w:600}';
    const mk = body => tokens + body;
    const variants = [{ family: 'x', selector: '.cine-btn[data-k="a"]', state: 'default', contracts: [{ cssTarget: '.cine-btn[data-k="a"]', cssProperty: 'background', variableIds: ['bg'] }, { cssTarget: '.cine-btn[data-k="a"]', cssProperty: 'padding-left', variableIds: ['pad'] }, { cssTarget: '.cine-btn[data-k="a"]', cssProperty: 'font-weight', variableIds: ['w'] }, { cssTarget: '.cine-btn[data-k="a"]', cssProperty: 'gap', variableIds: ['ext'] }] }, { family: 'x', selector: '.cine-btn[data-k="a"]', state: 'hover', contracts: [{ cssTarget: '.cine-btn[data-k="a"]', cssProperty: 'background', variableIds: ['bg'] }] }];
    const names = { bg: '--t-bg', pad: '--t-pad', w: '--t-w' };
    const good = await run({ css: mk('.cine-btn{--l:var(--t-bg);background:var(--l);padding-left:var(--t-pad);font-weight:var(--t-w);display:flex}.cine-btn:hover{background:linear-gradient(var(--t-bg),var(--t-bg))}'), variants, names });
    const bad = await run({ css: mk('.cine-btn{background:#102030;padding-left:calc(var(--t-num) * 1px);font-weight:600;display:flex}.cine-btn:hover{background:var(--t-other)}'), variants, names });
    const g = good.map(r => r.result).join(','), b = bad.map(r => r.result).join(',');
    console.log('정상 예시: ' + g); console.log('위반 예시(리터럴 · 값만 같은 다른 토큰): ' + b);
    const ok = g === 'ok,ok,ok,no-name,ok' && b === 'no-propagation,no-propagation,no-propagation,no-name,no-propagation';
    console.log(ok ? '자체 검증 통과' : '자체 검증 실패'); process.exit(ok ? 0 : 1);
  }
  const fatal = [];
  const root = path.resolve(args.root || path.join(__dirname, '../..'));
  const need = [args.contract && path.resolve(args.contract), path.join(root, 'ui545/tokens/tokens.css'), path.join(root, 'ui545/tokens/tokens.map.json'), ...FILES.map(f => path.join(root, 'ui545/components', f))];
  if (!args.contract) fatal.push('--contract 필요');
  for (const p of need) if (p && !fs.existsSync(p)) fatal.push('파일 없음: ' + p);
  if (fatal.length) { console.error('전파 검사 실패(입력 누락):\n- ' + fatal.join('\n- ')); process.exit(1); }
  const contract = JSON.parse(fs.readFileSync(need[0], 'utf8')), map = JSON.parse(fs.readFileSync(need[2], 'utf8'));
  const names = Object.fromEntries(Object.entries(map.variables || {}).map(([id, v]) => [id, v.name]));
  const variants = contract.variants || [];
  if (!variants.length || !Object.keys(names).length || !variants.some(v => v.contracts && v.contracts.length)) { console.error('전파 검사 실패: 계약 또는 변수 표가 비어 있음'); process.exit(1); }
  const css = [need[1], ...need.slice(3)].map(p => fs.readFileSync(p, 'utf8')).join('\n');
  const rows = await run({ css, variants, names });
  const fams = [...new Set(rows.map(r => r.family))];
  const cnt = (f, k) => rows.filter(r => r.family === f && (!k || r.result === k)).length;
  const L = ['# 전파 검사 결과 (구조 검사 3차)', '', '- 계약: `' + path.basename(need[0]) + '` (Figma 스냅샷 ' + String(contract.figmaSnapshot || '').slice(0, 7) + ') · 변형 ' + variants.length + ' · 검사 ' + rows.length + '건(변수 ID 단위)', '- 토큰: ' + map.revision + ' ' + String(map.rawSnapshotCommit || '').slice(0, 7), '', '| 부품 | 검사 | 통과 | 미전파(그 토큰을 안 씀) | 이름 없음(외부 변수 등) | 대상 없음 | 변수 미정의 |', '|---|---:|---:|---:|---:|---:|---:|'];
  for (const f of fams) L.push(`| ${f} | ${cnt(f)} | ${cnt(f, 'ok')} | ${cnt(f, 'no-propagation')} | ${cnt(f, 'no-name')} | ${cnt(f, 'no-target')} | ${cnt(f, 'undefined-var')} |`);
  const tot = k => rows.filter(r => !k || r.result === k).length;
  L.push(`| **합계** | ${tot()} | ${tot('ok')} | ${tot('no-propagation')} | ${tot('no-name')} | ${tot('no-target')} | ${tot('undefined-var')} |`, '');
  const byProp = {}; for (const r of rows) if (r.result !== 'ok') { const k = r.family + ' · ' + r.prop + ' · ' + r.result; byProp[k] = (byProp[k] || 0) + 1; }
  L.push('## 실패 묶음(부품 · 속성 · 종류)', '', ...Object.entries(byProp).sort((a, b) => b[1] - a[1]).map(([k, n]) => `- ${k}: ${n}`), '', '## 실패 목록', '', '| 부품 | 변형 | 상태 | 대상 | 속성 | 변수 | 결과 |', '|---|---|---|---|---|---|---|');
  for (const r of rows) if (r.result !== 'ok') L.push(`| ${r.family} | ${r.variant} | ${r.state} | \`${r.target}\` | ${r.prop} | \`${r.name || r.id}\` | ${r.result} |`);
  if (args.out) fs.writeFileSync(path.resolve(args.out), L.join('\n') + '\n');
  console.log(L.slice(0, 8 + fams.length + 2).join('\n'));
  const fail = tot() - tot('ok');
  console.log(fail ? `\n전파 검사 실패: ${fail}건` : '\n전파 검사 통과'); process.exit(fail ? 1 : 0);
})();
