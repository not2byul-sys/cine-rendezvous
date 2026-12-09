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
 *   계약은 잠금 파일(qa/ds-sync/r3/basic-contract.lock.json: sha256 · 변형 · 줄 · ID 참조 수)과 같아야 한다. 잠금은 검사 실행 중에 쓰이지 않는다(아래 --write-lock).
 * 검사 조건(모든 조합에서 통과해야 통과):
 *   폭 1280 · 481 · 480 · 390 · 320 × 바탕 [기본, light 안, light 안의 dark 안]
 *   표시용 값은 변형을 감싼 요소(모든 data-cine-* 스코프의 안쪽)에 넣는다. 그래서 바깥 스코프(light/dark)에 막히지 않고,
 *   부품 CSS가 :root 의 다른 별칭을 거쳐 쓰는 경우(묶인 변수를 직접 참조하지 않음)는 전파되지 않아 실패한다.
 *   모서리 · 테두리는 Figma 속성이 가리키는 면(예: topLeftRadius → border-top-left-radius)만 본다.
 *   채우기가 여러 겹이면 겹마다 전파되어야 하고, Figma의 아래 → 위 순서가 CSS의 뒤 → 앞 순서와 같아야 한다.
 *   효과(box-shadow / backdrop-filter)는 변수마다 둘 중 한 곳에 표시용 값이 나타나야 한다(어느 쪽인지 기록).
 * 결과: ok · 미전파 · 값 다름(바뀌었지만 표시용 값이 그대로 나타나지 않음) · 기준값 불일치 · 순서 다름 · 스코프에 막힘 · 바깥에서 물려받음(부품 바깥 조상의 스타일을 상속) · 이름 없음(외부 변수 등) · 대상 없음 · 변수 미정의
 * 한계: 계약에 있는 "직접 바인딩"만 본다. 미바인딩 값 · 스타일 상속 · 접근성 예외 · 실제 게임 DOM · 실제 조작(클릭 · 키보드)은 범위 밖(13-B · 14-B · 15).
 *   요소는 계약의 선택자로 만든 것이라 실제 렌더러 DOM과 같다는 보장은 없다(name field의 수정 버튼은 button 으로 만든다).
 *   상태: hover/pressed/focus는 브라우저 강제 상태, disabled는 disabled 속성, error는 aria-invalid="true".
 * 수정안(--amendment=<파일>, Basic): 원래 계약을 고치지 않고 그 위에 적용한다. metadata 줄(칠해지지 않는 컨테이너의 바인딩 등)은 원래 계약의
 *   한 줄과 정확히 맞아야 하고 사유 · 근거가 있어야 하며, 검사에서 빼고 따로 센다(통과 아님). addedContracts 줄은 검사 대상에 더한다.
 *   적용 뒤 개수 = 수정안의 expectedCounts, 수정안 = 잠금 파일(r3/basic-contract-amendment.lock.json).
 * Master 층(--master=<계약 폴더>): 계약 17개와 인덱스(master-property-contract-index.json)를 읽어, 실제 견본 화면
 *   <root>/qa/ds-sync/g2-button-preview.html 에서 검사한다(요소를 합성하지 않는다).
 *   - 입력 검증: 인덱스에 적힌 파일 지문(git blob) · 줄 수 · 총합, 계약의 토큰 이름 = 변수 표의 이름, 잠금 파일(r3/master-contract.lock.json).
 *   - 견본 찾기: 계약의 선택자와 맞는 요소 중 ① 그 묶음의 견본 영역(#<group>-matrix) 안 ② 다른 부품(cine-*) 안에 들어 있지 않은 것
 *     ③ fixtureSpec 의 Count · Active(자식 수 · 선택된 자식 위치), count(자식 수) ④ 같은 선택자를 쓰는 변형 수 = 남은 후보 수이면 순서대로 짝.
 *     그래도 여러 개면 전부 검사해 가장 나쁜 결과를 쓴다. 고른 방법은 보고서에 변형마다 적는다. 표시용 값은 견본 요소의 부모에 넣는다.
 *     --dom-index=<master-dom-cross-review.json> 을 주면 그 인덱스(견본 등록 목록 g2<Group> 의 index + 관측 선택자)가 기준이 된다.
 *     등록된 요소가 관측 선택자 · 계약 선택자와 맞지 않으면 그 변형은 '대상 없음'으로 실패한다. 자체 규칙과 같은 요소였는지도 보고서에 센다.
 *   - 조건: 폭 1280 · 481 · 480 · 390 · 320, 바탕은 견본 화면이 정한 그대로(다른 바탕으로 옮겨 보지 않는다).
 *   - 재사용: basicReuse · masterReuse · nestedReuse 의 기대 선택자가 견본 안에 실제로 있는지. Basic은 Basic 클래스인지와,
 *     Figma가 둔 Basic 변형의 속성(data-size · data-shape · data-style)이 같은지(다르면 '변형 다름', 속성이 없어 기본값에 기대면 '변형 속성 빠짐'). Tab은 선택 상태까지.
 *   - 보류(deferred) 줄은 통과로 치지 않고 따로 센다. 실패 · 보류 · 재사용 미확인이 하나라도 있으면 종료 코드 1.
 * 효과(그림자 · 블러): r3/basic-effect-roles.json(효과 스타일의 필드별 변수)로 변수마다 역할 자리(가로 · 세로 · 번짐 · 퍼짐 · 색, 안쪽/바깥)를 대조한다 → '역할 다름'.
 *   겹 수: box-shadow 의 안쪽/바깥 겹 수, backdrop-filter 의 blur 수, filter 의 blur 수가 Figma 효과 수와 같아야 하고, filter: drop-shadow() 는 있으면 실패 → '효과 겹 수 다름'.
 *   배경 블러는 역할 표의 환산 규칙(radius/2) 하나만 통과. 한계: 조상 요소 · ::before/::after 에 따로 얹은 그림자, text-shadow 는 보지 않는다(실제 화면 비교는 13-B).
 * 여러 겹 배경: 연결 · 순서에 더해, 화면에 실제로 그려진 색이 변수 값들을 겹친 색과 같은지 화면 캡처로 확인한다 → '합성 결과 다름'.
 *   캡처 동안만 글자 채움 · svg/img 를 가린다(상자 크기 전후 대조). 안쪽 표본점 5개가 모두 맞아야 한다. 글자 · 아이콘이 얹힌 실제 모습은 13-B 화면 검수.
 * 잠금: --write-lock=<basic|amendment|amendment-2…|master> --sha256=<승인한 지문 전체> --approved-by=<누가> 로만 기록하고, 기록 뒤 검사 없이 끝난다.
 *   수정안은 여러 개를 쉼표로 순서대로 넘긴다(--amendment=a.json,b.json). 잠긴 수정안 수만큼 같은 순서로 넘기지 않으면 실패. --lock-dir 은 자체 검증용.
 *   수정안의 줄 종류: metadata(검사에서 뺌) · retarget(같은 줄의 확인 대상만 바꿈, fromTarget 이 정확히 맞아야 함) · addedContracts(추가). 줄마다 variantId 를 줄 수 있다.
 * 묶인 ID 목록: --write-bound-ids=<r3/basic-bound-ids.json> — 수정안까지 적용한 계약에서 파생(구조 검사 F · G의 단일 원본).
 * 사용: NODE_PATH=<playwright> node qa/ds-sync/binding-propagation-check.cjs --contract=… --amendment=… --root=… [--out=보고서.md]
 *       NODE_PATH=<playwright> node qa/ds-sync/binding-propagation-check.cjs --master=<r3/prep> --contract=<basic-property-contract.json> --root=… [--out=보고서.md] [--rows=전체.csv]
 *       node qa/ds-sync/binding-propagation-check.cjs --self-test
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { chromium } = require('playwright');
const args = Object.fromEntries(process.argv.slice(2).map(a => { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const FILES = ['button.css', 'input.css', 'icon-button.css'];
// 잠금: 검사 실행은 잠금 파일을 쓰지 않는다. 쓰기는 별도 명령(--write-lock=<basic|amendment|amendment-2…|master> --sha256=<승인한 지문 전체> --approved-by=<누가>)으로만 하고, 쓰고 나면 검사 없이 끝난다.
const LOCK_DIR = args['lock-dir'] ? path.resolve(args['lock-dir']) : path.join(__dirname, 'r3');
const sameLock = (p, now) => { const o = JSON.parse(fs.readFileSync(p, 'utf8')); delete o.approvedBy; delete o.approvedAt; return JSON.stringify(o) === JSON.stringify(now); };
function lockStep(kind, file, now, digest, fatal) {
  const p = path.join(LOCK_DIR, file);
  if (args['write-lock'] === kind) { if (fatal.length) return; if (!args.sha256 || args.sha256 !== digest) { fatal.push(`잠금 쓰기 거부(${kind}): --sha256 이 실제 지문과 다름`); return; } if (!args['approved-by'] || args['approved-by'] === true) { fatal.push(`잠금 쓰기 거부(${kind}): --approved-by 필요`); return; } fs.writeFileSync(p, JSON.stringify({ ...now, approvedBy: args['approved-by'], approvedAt: new Date().toISOString().slice(0, 10) }, null, 1) + '\n'); console.log('잠금 기록: ' + file + ' (' + digest.slice(0, 12) + ', 승인 ' + args['approved-by'] + ')'); process.exit(0); }
  if (!fs.existsSync(p)) fatal.push(file + ' 없음(--write-lock=' + kind + ' 으로 승인된 지문을 기록한다)');
  else if (!sameLock(p, now)) fatal.push((kind === 'amendment' ? '수정안' : '계약') + '이 잠금 파일과 다름(' + file + '): ' + JSON.stringify(now));
}
const STATE = { hover: ['hover'], pressed: ['hover', 'active'], focus: ['focus', 'focus-visible'] };
const WIDTHS = [1280, 481, 480, 390, 320];
const SURFACES = [[], ['light'], ['light', 'dark']];
const SIDE = { topLeftRadius: 'border-top-left-radius', topRightRadius: 'border-top-right-radius', bottomLeftRadius: 'border-bottom-left-radius', bottomRightRadius: 'border-bottom-right-radius', strokeTopWeight: 'border-top-width', strokeRightWeight: 'border-right-width', strokeBottomWeight: 'border-bottom-width', strokeLeftWeight: 'border-left-width' };
const BAD = ['no-propagation', 'wrong-value', 'wrong-role', 'layer-count', 'blur-rule', 'baseline-mismatch', 'order', 'composite', 'scope-blocked', 'outside', 'no-name', 'no-target', 'undefined-var'];
const LABEL = { ok: '통과', 'no-propagation': '미전파', 'wrong-value': '값 다름', 'wrong-role': '역할 다름', 'layer-count': '효과 겹 수 다름', 'blur-rule': '블러 환산 규칙 미정', composite: '합성 결과 다름', 'baseline-mismatch': '기준값 불일치', order: '순서 다름', 'scope-blocked': '스코프에 막힘', outside: '바깥에서 물려받음', 'no-name': '이름 없음', 'no-target': '대상 없음', 'undefined-var': '변수 미정의' };

async function run({ css, variants, vars, widths = WIDTHS, surfaces = SURFACES, fixture, domIndex }) {
  if (fixture) surfaces = [[]]; // 실제 견본 화면은 그 화면이 정한 바탕 그대로 본다
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: widths[0], height: 720 } });
  if (fixture) { await page.route('**/*', r => (r.request().url().startsWith('file:') ? r.continue() : r.abort())); await page.goto('file://' + fixture, { waitUntil: 'load' }); await page.waitForTimeout(500); await page.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important}' }); }
  else await page.setContent('<!doctype html><html><head><style>' + css + '</style><style>*,*::before,*::after{transition:none!important;animation:none!important}</style></head><body></body></html>');
  // 1) 바탕 조건마다 변형 요소를 만든다(계약의 선택자에서 태그 · 클래스 · 속성을 읽어 그대로)
  // 1-b) 실제 견본 화면(Master): 계약의 선택자와 맞는 요소를 그 묶음의 견본 영역(#<group>-matrix)에서 찾는다. 합성하지 않는다.
  //   Tabs처럼 선택자가 같은 변형은 fixtureSpec의 Count · Active(자식 수 · 선택된 자식 위치)로 고른다. 남은 후보는 전부 검사하고 가장 나쁜 결과를 쓴다.
  let built = [], picked = null;
  if (fixture) picked = await page.evaluate(vs => { window.__pcR = {}; return vs.map((v, i) => { const how = [];
      let c; try { c = [...document.querySelectorAll(v.selector)]; } catch (e) { window.__pcR['0_' + i] = []; return { all: -1, used: 0, how: '선택자 오류' }; } const all = c.length;
      const keep = (f, tag) => { if (c.length < 2) return; const n = c.filter(f); if (n.length && n.length < c.length) { c = n; how.push(tag); } };
      const host = v.group && document.getElementById(v.group + '-matrix');
      if (host) keep(e => host.contains(e), '견본 영역');
      // 다른 부품(cine-*) 안에 들어 있지 않은, 따로 놓인 견본을 먼저 쓴다
      keep(e => { for (let p = e.parentElement; p && p !== host && p !== document.body; p = p.parentElement) if (/(^|\s)cine-/.test(p.getAttribute('class') || '')) return false; return true; }, '따로 놓인 견본');
      if (v.spec && v.spec.Count && v.spec.Active) { const n = c.filter(e => e.children.length === +v.spec.Count && [...e.children].findIndex(x => x.getAttribute('aria-selected') === 'true') === +v.spec.Active - 1); c = n; how.push('Count · Active'); }
      if (v.spec && v.spec.count != null && /^\d+$/.test(String(v.spec.count))) keep(e => e.children.length === +v.spec.count, 'count');
      // 같은 선택자를 쓰는 변형 수와 남은 후보 수가 같으면 계약 순서 = 화면 순서로 짝짓는다(예: Palette 색상 · 패턴)
      if (c.length > 1 && v.sibs > 1 && v.sibs === c.length) { c = [c[v.ord]]; how.push('순서 짝'); }
      // 교차 인덱스(ChatGPT · Codex가 맞춘 견본 위치)가 있으면 그것이 기준: 견본 등록 목록(g2<Group>)의 index 번째 요소가 관측 선택자와 맞아야 한다.
      let ix = '';
      if (v.dom) { const reg = (() => { try { return new Function('return typeof ' + v.dom.reg + ' !== "undefined" ? ' + v.dom.reg + ' : null')(); } catch (e) { return null; } })(); const rec = reg && reg[v.dom.index]; const el = rec && (rec.el || rec.b); let okSel = false; try { okSel = !!el && el.matches(v.dom.observed) && el.matches(v.selector); } catch (e) {}
        if (!okSel) { window.__pcR['0_' + i] = []; return { all, used: 0, how: '교차 인덱스와 화면이 다름', ix: 'bad' }; }
        ix = c.length === 1 && c[0] === el ? 'same' : c.includes(el) ? 'narrowed' : 'diff'; c = [el]; how.push('교차 인덱스'); }
      window.__pcR['0_' + i] = c; return { all, used: c.length, how: how.join(' → ') || (all === 1 ? '하나뿐' : '전부'), ix }; }); },
    variants.map((v, i, arr) => { const same = arr.filter(x => x.family === v.family && x.selector === v.selector); const dx = domIndex && domIndex[v.variantId]; return { selector: v.selector, spec: v.fixtureSpec || null, group: v.fixtureGroup || null, sibs: same.length, ord: same.indexOf(v), dom: dx ? { reg: 'g2' + dx.group[0].toUpperCase() + dx.group.slice(1), index: dx.index, observed: dx.observed } : null }; }));
  else built = await page.evaluate(({ vs, surfaces }) => {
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
        ids.push(root.id); (window.__pcR = window.__pcR || {})[s + '_' + i] = [root];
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
  variants.forEach((v, i) => v.contracts.forEach((c, ci) => c.variableIds.forEach((id, k) => jobs.push({ i, ci, k, layers: c.variableIds.length, fx: c.effectRoles || null, fxBlur: c.effectBlur || null, target: c.cssTarget, sel: v.selector, prop: c.cssProperty, fprop: c.figmaProperty || '', id, name: vars[id] ? vars[id].name : null, unit: vars[id] ? vars[id].unit : null, path: vars[id] ? vars[id].path : '' }))));
  const perJob = jobs.map(() => ({})); let contexts = 0;
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 720 });
    const res = await page.evaluate(({ jobs, nS, SIDE, BADL }) => {
      if (!window.__reg) { window.__reg = 1; CSS.registerProperty({ name: '--probe-px', syntax: '<length>', inherits: false, initialValue: '-99999px' }); CSS.registerProperty({ name: '--probe-color', syntax: '<color>', inherits: false, initialValue: 'transparent' }); CSS.registerProperty({ name: '--probe-num', syntax: '<number>', inherits: false, initialValue: '-99999' }); }
      const de = document.documentElement;
      const fields = (el, pseudo, j) => {
        const cs = getComputedStyle(el, pseudo || null);
        if (SIDE[j.fprop] && /^border-/.test(j.prop)) return [[SIDE[j.fprop], cs.getPropertyValue(SIDE[j.fprop])]];
        // 크기 속성은 배치 뒤 줄어든 값이 아니라 지정된 계산값을 본다(flex 수축 · 늘어남 때문에 생기는 거짓 실패 방지)
        if (!pseudo && /^(min-|max-)?(width|height)$/.test(j.prop) && el.computedStyleMap) { const m = el.computedStyleMap(), v = m.get(j.prop), sv0 = v ? v.toString() : '';
          // 실무 CSS 동등 규칙(12/10): Figma 고정 크기(height · width)를 CSS가 height:auto + min-height 로 옮긴 경우만 min-* 값을 본다(내용이 넘치면 늘어나는 방식).
          // height 에 다른 값(고정 리터럴 등)이 있으면 그 값을 그대로 보므로 min-* 가 가리지 못한다. 결과는 ok:min-height 로 따로 센다.
          if (/^(width|height)$/.test(j.prop) && sv0 === 'auto') { const mv = m.get('min-' + j.prop), ms = mv ? mv.toString() : ''; if (ms && ms !== 'auto' && ms !== '0px') return [['min-' + j.prop, ms]]; }
          return [[j.prop, sv0]]; }
        if (j.prop === 'background') return [['background-image', cs.backgroundImage], ['background-color', cs.backgroundColor]];
        if (j.prop === 'border-color') { const sides = ['top', 'right', 'bottom', 'left']; const vis = sides.filter(s => cs.getPropertyValue('border-' + s + '-style') !== 'none' && parseFloat(cs.getPropertyValue('border-' + s + '-width')) > 0); return (vis.length ? vis : sides).map(s => ['border-' + s + '-color', cs.getPropertyValue('border-' + s + '-color')]); }
        if (j.prop === 'border-width') return ['top', 'right', 'bottom', 'left'].map(s => ['border-' + s + '-width', cs.getPropertyValue('border-' + s + '-width')]);
        if (j.prop === 'border-radius') return ['top-left', 'top-right', 'bottom-right', 'bottom-left'].map(s => ['border-' + s + '-radius', cs.getPropertyValue('border-' + s + '-radius')]);
        return j.prop.split('/').map(p => p.trim()).map(p => [p, cs.getPropertyValue(p)]);
      };
      const sentinel = (j, el) => j.prop === 'opacity' && j.unit !== 'color' ? (parseFloat(getComputedStyle(el).getPropertyValue(j.name)) > 1 ? ['50', '0.5'] : ['0.5', '0.5']) : j.unit === 'color' ? ['rgb(1, 2, 3)', 'rgb(1, 2, 3)'] : j.unit === 'px' ? ['777px', '777px'] : j.unit === 'str' ? ["'SentinelA'", 'SentinelA'] : /weight/.test(j.prop) ? ['900', '900'] : /^opacity\//.test(j.path) ? ['50', '0.5'] : ['77', '77'];
      // 값 단위 일치: 777px 가 1777px 에, 900 이 1900 에 걸리지 않게 한다. 글꼴은 첫 번째 family 가 표시용 값이어야 한다.
      const has = (v, j, expect) => { v = String(v).trim(); if (j.unit === 'color') return v.includes(expect); if (j.unit === 'str') return v.split(',')[0].trim().replace(/^["']|["']$/g, '') === expect; return new RegExp('(^|[^\\d.\\w-])' + expect.replace(/\./g, '\\.') + (/px$/.test(expect) ? '' : '(px)?') + '(?![\\d.\\w%])').test(v); };
      const sentinelN = (j, n) => j.unit === 'color' ? 'rgb(' + (n + 1) + ', 2, 3)' : (700 + n) + 'px';
      // 표시용 값은 변형을 감싼 요소(모든 data-cine-* 스코프의 안쪽)에 넣는다 — 그 요소에서 실제로 유효한 정의 자리이고, 바깥 스코프에 막히지 않는다.
      // 넣었는데도 대상 요소의 변수 값이 표시용 값이 아니면, 부품 CSS가 그 변수를 안쪽에서 다시 정의하고 있는 것(스코프에 막힘).
      const out = []; const R = window.__pcR || {}; const tcache = new Map();
      // 대상: 변형 요소와 그 안에서 계약의 CSS 대상 선택자와 맞는 요소 전부
      const tgt = (j, rootEl) => { const k = j.target; let m = tcache.get(rootEl); if (!m) tcache.set(rootEl, m = new Map()); if (m.has(k)) return m.get(k); const base = k.replace(/::[\w-]+$/, ''); let r = []; try { r = [rootEl, ...rootEl.querySelectorAll('*')].filter(e => e.matches(base)); } catch (e) {} m.set(k, r); return r; };
      // 효과(그림자 · 블러): 변수마다 Figma가 준 역할(가로 · 세로 · 번짐 · 퍼짐 · 색)의 자리에 나타나야 한다.
      //   한 효과의 변수 전부에 서로 다른 표시용 값을 넣고, 같은 종류(안쪽/바깥) 그림자 겹 중 가장 잘 맞는 겹에서 자리별로 대조한다.
      //   배경 블러는 Figma 반지름 R 이 CSS blur(R) 또는 blur(R/2) 로 나타나면 통과(둘 중 어느 쪽이 규칙인지는 계약에서 정한다).
      const splitTop = str => { const out = []; let d = 0, cur = ''; for (const ch of str) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; };
      const parseShadow = str => (!str || str === 'none') ? [] : splitTop(str).map(l => { const inset = /(^|\s)inset(\s|$)/.test(l); const color = (l.match(/(?:rgba?|hsla?|color|oklch|oklab|lab|lch|hwb)\([^)]*\)/i) || [''])[0]; const lens = l.replace(color, ' ').replace(/(^|\s)inset(\s|$)/, ' ').trim().split(/\s+/).filter(Boolean); return { inset, color, offsetX: lens[0], offsetY: lens[1], radius: lens[2], spread: lens[3] }; });
      const fxEval = (el, scope, pseudo, j) => { const rank = { ok: 0, 'blur-rule': 1, 'layer-count': 1, 'wrong-role': 2, 'wrong-value': 2, 'no-propagation': 3, 'scope-blocked': 4 }; let worst = 'ok';
        // 겹 수: 화면의 그림자 겹 수(안쪽/바깥 각각)와 배경 블러 함수 수가 Figma 효과 수와 같아야 한다. 토큰으로 만든 그림자라도 계약에 없는 겹이 더 있으면 실패.
        const cs0 = getComputedStyle(el, pseudo || null), sh0 = parseShadow(cs0.boxShadow), bf0 = (cs0.backdropFilter || 'none') === 'none' ? [] : (cs0.backdropFilter.match(/[a-z-]+\(/g) || []);
        const fl0 = (cs0.filter || 'none') === 'none' ? [] : (cs0.filter.match(/[a-z-]+\(/g) || []);
        // 그림자는 box-shadow 로만 센다: filter: drop-shadow() 는 토큰으로 만들었어도 계약에 없는 그림자(겹 수 다름). filter 의 blur() 는 Figma 레이어 블러 수와 같아야 한다.
        const want = t => j.fx.filter(e => e.type === t).length; const countOk = sh0.filter(l => l.inset).length === want('INNER_SHADOW') && sh0.filter(l => !l.inset).length === want('DROP_SHADOW') && bf0.length === want('BACKGROUND_BLUR') && bf0.every(f => f === 'blur(') && !fl0.includes('drop-shadow(') && fl0.filter(f => f === 'blur(').length === want('LAYER_BLUR');
        // 한 효과는 한 겹에만 짝짓는다(같은 종류 효과가 여럿이면 앞에서부터, 아직 안 쓴 겹 중 가장 잘 맞는 겹)
        j.fx.forEach(e => { const mine = e.fields.filter(f => f.name === j.name); if (!mine.length) return;
          const names = [...new Set(e.fields.map(f => f.name))], sv = {}; names.forEach((n, k) => { sv[n] = e.fields.find(x => x.name === n).unit === 'color' ? 'rgb(' + (k + 11) + ', 2, 3)' : (700 + k) + 'px'; });
          const prev = names.map(n => [n, scope.style.getPropertyValue(n), scope.style.getPropertyPriority(n)]); names.forEach(n => scope.style.setProperty(n, sv[n]));
          const cs = getComputedStyle(el, pseudo || null), bs = cs.boxShadow, bf = cs.backdropFilter || '', fl = cs.filter || ''; const reached = getComputedStyle(el).getPropertyValue(j.name).trim() === sv[j.name];
          for (const [n, pv, pr] of prev) { if (pv) scope.style.setProperty(n, pv, pr); else scope.style.removeProperty(n); }
          const seen = (bs + ' ' + bf + ' ' + fl).includes(sv[j.name]); let r;
          if (!reached) r = 'scope-blocked';
          else if (/BLUR$/.test(e.type)) { const m = (e.type === 'LAYER_BLUR' ? fl : bf).match(/blur\(([\d.]+)px\)/), S = parseFloat(sv[j.name]); const full = m && Math.abs(+m[1] - S) < 0.01, half = m && Math.abs(+m[1] - S / 2) < 0.01;
            // 환산 규칙(Figma 블러 반지름 R → CSS blur): 'radius'(R 그대로) 또는 'radius/2'. 역할 표에 정해져 있어야 하고, 반대 식으로 쓰면 값 다름.
            const m0 = ((e.type === 'LAYER_BLUR' ? cs0.filter : cs0.backdropFilter) || '').match(/blur\(([\d.]+)px\)/);
            r = !m ? (seen ? 'wrong-role' : 'no-propagation') : !(full || half) ? (m0 && m0[1] === m[1] ? (seen ? 'wrong-role' : 'no-propagation') : 'wrong-value') : !j.fxBlur ? 'blur-rule' : (j.fxBlur === 'radius' ? full : half) ? 'ok' : 'wrong-value'; }
          else { const same = j.fx.filter(x => x.type === e.type), used = new Set(); let best = null; for (const x of same) { let b = null, bn = -1; const sv2 = x === e ? sv : null; parseShadow(bs).forEach((l, li) => { if (l.inset !== (e.type === 'INNER_SHADOW') || used.has(li)) return; const n = x === e ? x.fields.filter(f => l[f.field] === sv[f.name]).length : 0; if (n > bn) { bn = n; b = li; } }); if (x === e) { best = b === null ? null : parseShadow(bs)[b]; break; } if (b !== null) used.add(b); }
            r = best && mine.every(f => best[f.field] === sv[f.name]) ? 'ok' : seen ? 'wrong-role' : 'no-propagation'; }
          if (r === 'ok' && !countOk) r = 'layer-count';
          if (rank[r] > rank[worst]) worst = r; });
        return worst; };
      const one = (el, scope, pseudo, j, rootEl) => {
        if (!getComputedStyle(el).getPropertyValue(j.name).trim()) return 'undefined-var';
        if (j.fx) return fxEval(el, scope, pseudo, j);
        const before = fields(el, pseudo, j); const [sv, expect] = sentinel(j, el);
        // ① 기준값: 겹 · 효과가 아닌 단일 값 속성은 지금 계산값이 변수 값과 같아야 한다
        let base = true;
        { const raw = getComputedStyle(el).getPropertyValue(j.name).trim(); const pp = j.unit === 'px' ? '--probe-px' : j.unit === 'color' ? '--probe-color' : j.unit === 'str' ? null : '--probe-num'; let tv = raw;
          if (pp) { el.style.setProperty(pp, 'var(' + j.name + ')'); tv = getComputedStyle(el).getPropertyValue(pp).trim(); el.style.removeProperty(pp); }
          const single = j.layers === 1 && j.prop !== 'background' && !/box-shadow|filter/.test(j.prop) && !/\//.test(j.prop);
          const norm = t => t.split(',').map(x => x.trim().replace(/^["']|["']$/g, '').toLowerCase());
          if (!single) base = j.unit === 'px' || j.unit === 'color' ? before.some(([, v]) => j.unit === 'color' ? v.includes(tv) : has(v, j, tv)) : true; // 겹 · 효과: 변수의 지금 값이 그 속성 안에 값 단위로 들어 있어야 한다
          else if (j.unit === 'px') base = before.every(([, v]) => Math.abs(parseFloat(v) - parseFloat(tv)) < 0.02);
          else if (j.unit === 'color') base = before.every(([, v]) => v.trim() === tv);
          else if (j.unit === 'str') { const want = norm(raw); base = before.every(([, v]) => { const got = norm(v); return want.every((w, n) => got[n] === w); }); } // 글꼴: 토큰의 family 목록이 순서대로 앞에 와야 한다
          else { const n = parseFloat(tv); base = before.every(([, v]) => { const g = parseFloat(v); return Math.abs(g - n) < 0.001 || (j.prop === 'opacity' && n > 1 && Math.abs(g - n / 100) < 0.001); }); }
        }
        // ② 전파: 표시용 값이 해당 속성(면)에 그대로 나타나야 한다(넣기 전 값은 그대로 되돌린다)
        const pv = scope.style.getPropertyValue(j.name), pp2 = scope.style.getPropertyPriority(j.name);
        scope.style.setProperty(j.name, sv); const reached = getComputedStyle(el).getPropertyValue(j.name).trim() === sv; const after = fields(el, pseudo, j);
        if (pv) scope.style.setProperty(j.name, pv, pp2); else scope.style.removeProperty(j.name);
        if (!reached) return 'scope-blocked';
        const changed = after.some(([, v], n) => v !== before[n][1]);
        const hit = after.filter(([, v]) => has(v, j, expect));
        const all = SIDE[j.fprop] || j.prop === 'background' || /\//.test(j.prop) ? hit.length >= 1 : hit.length === after.length;
        if (!changed) return 'no-propagation';
        if (!all) return 'wrong-value';
        if (!base) return 'baseline-mismatch';
        // ③ 부품 안에서 연결됐는가: 변형 요소 자신에 넣어도 나타나야 한다. 부모에 넣을 때만 나타나면 부품 바깥의 스타일을 물려받은 것.
        // (대상 쪽 토큰 모드 범위가 변형 요소 안에 있으면 그 범위가 곧 부품 안쪽 자리다)
        const inEl = rootEl.contains(scope) ? scope : rootEl;
        const rv = inEl.style.getPropertyValue(j.name), rp = inEl.style.getPropertyPriority(j.name);
        inEl.style.setProperty(j.name, sv); const inside = fields(el, pseudo, j).filter(([, v]) => has(v, j, expect)).length >= 1;
        if (rv) inEl.style.setProperty(j.name, rv, rp); else inEl.style.removeProperty(j.name);
        if (!inside) return 'outside';
        return 'ok' + (/\//.test(j.prop) ? ':' + hit.map(h => h[0]).join('+') : after[0] && after[0][0] === 'min-' + j.prop ? ':min-' + j.prop : '');
      };
      // 표시용 값은 변형 요소의 부모(모든 data-cine-* 스코프의 안쪽)에 넣는다 — 바깥 스코프에 막히지 않는다.
      // 넣었는데도 대상 요소의 변수 값이 표시용 값이 아니면, 부품 CSS가 그 변수를 안쪽에서 다시 정의하고 있는 것(스코프에 막힘).
      for (let s = 0; s < nS; s++) out.push(jobs.map(j => {
        const roots = R[s + '_' + j.i] || []; if (!roots.length) return 'no-target';
        const pseudo = (j.target.match(/::[\w-]+$/) || [''])[0];
        // 표시용 값을 넣는 자리: 변형 요소의 부모. 단, 대상과 변형 요소 사이(변형 요소 포함)에 토큰 모드 범위(data-cine-surface · media · overlay)가 있으면
        // 그 가장 안쪽 범위에 넣는다(Figma 모드 전환을 코드가 같은 모드 범위로 옮긴 것 — 막힘이 아니다. 12/10 보완)
        const modeScope = (e, r) => { for (let p = e; p; p = p.parentElement) { if (/^(surface|media|overlay)$/.test(Object.keys(p.dataset || {}).map(k => k.replace(/^cine/, '').toLowerCase()).find(k => /^(surface|media|overlay)$/.test(k)) || '')) return p; if (p === r) break; } return r.parentElement || r; };
        const els = []; for (const r of roots) for (const e of tgt(j, r)) els.push([e, modeScope(e, r), r]);
        if (!els.length) return 'no-target';
        if (!j.name) return 'no-name';
        const rs = els.map(([e, sc, r]) => one(e, sc, pseudo, j, r));
        return BADL.find(b => rs.includes(b)) || rs[0];
      }));
      // ③ 겹 순서: 채우기가 여러 겹이면 Figma 아래 → 위(variableIds 순서)가 CSS 뒤 → 앞과 같아야 한다
      const order = {};
      for (let s = 0; s < nS; s++) { const groups = {}; jobs.forEach((j, n) => { if (j.layers > 1 && j.prop === 'background') (groups[j.i + '/' + j.ci] = groups[j.i + '/' + j.ci] || []).push(n); });
        for (const g of Object.values(groups)) { const js = g.map(n => jobs[n]); if (js.some(j => !j.name)) continue; const pseudo = (js[0].target.match(/::[\w-]+$/) || [''])[0];
          for (const rootEl of R[s + '_' + js[0].i] || []) { const sc = rootEl.parentElement || rootEl; for (const tEl of tgt(js[0], rootEl)) {
            const prev = js.map(j => [j.name, sc.style.getPropertyValue(j.name), sc.style.getPropertyPriority(j.name)]);
            js.forEach((j, n) => sc.style.setProperty(j.name, sentinelN(j, n)));
            const cs = getComputedStyle(tEl, pseudo || null); const str = cs.backgroundImage + ' | ' + cs.backgroundColor;
            for (const [nm, pv, pr] of prev) { if (pv) sc.style.setProperty(nm, pv, pr); else sc.style.removeProperty(nm); }
            const pos = js.map((j, n) => str.indexOf(sentinelN(j, n)));
            // 같은 토큰이 두 겹에 쓰였거나 한 겹이라도 안 보이면 순서를 확인할 수 없으므로 실패로 둔다
            const good = pos.every(p => p >= 0) && pos.every((p, n) => n === 0 || p < pos[n - 1]); if (!good) for (const n of g) order[s + ':' + n] = 1; } } } }
      return { out, order };
    }, { jobs, nS: surfaces.length, SIDE, BADL: BAD });
    res.out.forEach((arr, s) => arr.forEach((r, n) => { contexts++; const key = res.order[s + ':' + n] && r.startsWith('ok') ? 'order' : r; (perJob[n][key] = perJob[n][key] || []).push(w + (surfaces[s].length ? ' ' + surfaces[s].join('>') : '')); }));
  }
  // 3-b) 실제 합성: 채우기가 여러 겹인 곳은 화면에 실제로 그려진 색이 "변수 값들을 아래 → 위로 겹친 색"과 같아야 한다(흰 바탕, 요소 opacity 반영).
  //   겹 순서 · 연결이 맞아도 계약에 없는 겹이 더 있거나 섞기 방식이 다르면 여기서 걸린다. 합성 요소에서만 한다(Master 계약에는 여러 겹 배경 줄이 없다).
  let composite = { checked: 0, same: 0 };
  if (!fixture && jobs.some(j => j.layers > 1 && j.prop === 'background')) {
    await page.setViewportSize({ width: widths[0], height: 720 });
    // 글자 · 아이콘이 표본점에 걸리지 않게 캡처 동안만 가린다. 글자 색은 바꾸지 않고(currentColor 를 쓰는 테두리 · 배경이 그대로이도록)
    // 글자 채움만 투명하게 하며, 상자 크기 · 안쪽 여백 · 상태 · 효과 · 배경은 건드리지 않는다. 가리기 전후 상자 크기가 다르면 실패.
    const HIDE = '*,*::before,*::after{-webkit-text-fill-color:transparent!important;-webkit-text-stroke:0!important;text-shadow:none!important;caret-color:transparent!important}::placeholder{-webkit-text-fill-color:transparent!important}svg,img,picture,video,canvas{visibility:hidden!important}';
    const measure = () => page.evaluate(({ jobs, nS }) => { const R = window.__pcR || {}; const out = []; const groups = {}; jobs.forEach((j, n) => { if (j.layers > 1 && j.prop === 'background' && !/::/.test(j.target)) (groups[j.i + '/' + j.ci] = groups[j.i + '/' + j.ci] || []).push(n); });
      for (let s = 0; s < nS; s++) for (const g of Object.values(groups)) { const js = g.map(n => jobs[n]); if (js.some(j => !j.name)) continue; const rootEl = (R[s + '_' + js[0].i] || [])[0]; if (!rootEl) continue; let el = rootEl; try { el = [rootEl, ...rootEl.querySelectorAll('*')].find(e => e.matches(js[0].target)) || rootEl; } catch (e) {}
        const colors = js.map(j => { el.style.setProperty('--probe-color', 'var(' + j.name + ')'); const v = getComputedStyle(el).getPropertyValue('--probe-color').trim(); el.style.removeProperty('--probe-color'); return v; });
        let op = 1; for (let p = el; p && p.nodeType === 1; p = p.parentElement) op *= parseFloat(getComputedStyle(p).opacity);
        const r = el.getBoundingClientRect(), cs = getComputedStyle(el), L = r.left + scrollX, T = r.top + scrollY, bl = parseFloat(cs.borderLeftWidth), br = parseFloat(cs.borderRightWidth), bt = parseFloat(cs.borderTopWidth), bb = parseFloat(cs.borderBottomWidth);
        // 안쪽 표본점 5개: 왼쪽 · 가운데 · 오른쪽(가운데 높이), 가운데(위 1/4 · 아래 1/4). 둥근 모서리 · 원 안쪽에 들어오는 자리다.
        const pts = [[L + bl + 2, T + r.height / 2], [L + r.width / 2, T + r.height / 2], [L + r.width - br - 3, T + r.height / 2], [L + r.width / 2, T + bt + (r.height - bt - bb) / 4], [L + r.width / 2, T + bt + (r.height - bt - bb) * 3 / 4]].map(([x, y]) => [Math.round(x), Math.round(y)]);
        out.push({ s, g, colors, op, pts, rect: [r.left + scrollX, r.top + scrollY, r.width, r.height].map(v => Math.round(v * 100) / 100).join(',') }); }
      return out; }, { jobs, nS: surfaces.length });
    const shown = await measure(); const hideTag = await page.addStyleTag({ content: HIDE }); const plan = await measure();
    const { PNG } = require('playwright-core/lib/utilsBundle'); const png = PNG.sync.read(await page.screenshot({ fullPage: true })); await hideTag.evaluate(e => e.remove());
    const rgba = t => { const m = t.match(/^rgba?\(([^)]+)\)$/); if (!m) return null; const a = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number); return a.length >= 3 && a.every(x => !isNaN(x)) ? [a[0], a[1], a[2], a.length > 3 ? a[3] : 1] : null; };
    plan.forEach((q, qi) => { composite.checked++; let px = [255, 255, 255], okParse = true; for (const t of q.colors) { const c = rgba(t); if (!c) { okParse = false; break; } px = px.map((v, k) => v + (c[k] - v) * c[3]); } px = px.map(v => 255 + (v - 255) * q.op);
      const sameRect = shown[qi] && shown[qi].rect === q.rect; let note = '';
      if (!sameRect) note = '가리기 전후 상자 크기 다름 ' + (shown[qi] ? shown[qi].rect : '?') + ' → ' + q.rect; else if (!okParse) note = '변수 색을 읽지 못함';
      else for (const [x, y] of q.pts) { const o = (y * png.width + x) * 4; const got = x >= 0 && y >= 0 && x < png.width && y < png.height ? [png.data[o], png.data[o + 1], png.data[o + 2]] : null; if (!got || !got.every((v, k) => Math.abs(v - px[k]) <= 3)) { note = '화면 ' + (got ? got.join(',') : '?') + ' ≠ 기대 ' + px.map(v => Math.round(v)).join(',') + ' @' + x + ',' + y; break; } }
      if (!note) composite.same++; else for (const n of q.g) (perJob[n].composite = perJob[n].composite || []).push(widths[0] + (surfaces[q.s].length ? ' ' + surfaces[q.s].join('>') : '') + ' ' + note); }); }
  // 4) 재사용(Master 계약): Figma가 Basic · 다른 Master 인스턴스를 둔 자리에 코드도 그 부품을 쓰는가
  let reuse = [];
  if (fixture) { await page.setViewportSize({ width: widths[0], height: 720 });
    reuse = await page.evaluate(vs => { const R = window.__pcR || {}; const BASIC = { button: /(^|\s)cine-btn(\s|$)/, 'icon-button': /(^|\s)cine-icon-btn(\s|$)/, input: /(^|\s)cine-(field|input|textarea|name-field)[\w-]*(\s|$)/ }; const out = [];
      const find = (roots, sel) => { const r = []; for (const root of roots) { try { r.push(...[root, ...root.querySelectorAll('*')].filter(e => e.matches(sel))); } catch (e) {} } return r; };
      vs.forEach((v, i) => { const roots = R['0_' + i] || [];
        for (const [kind, list] of [['basic', v.basic], ['master', v.master], ['nested', v.nested]]) for (const u of list) { const sel = u.expectedSelector || u.selector || null; let result;
          if (!roots.length) result = 'no-target'; else if (!sel) result = 'unmapped'; else { const els = find(roots, sel); if (!els.length) result = 'missing'; else if (kind === 'basic' && u.basic && BASIC[u.basic.family] && !els.every(e => BASIC[u.basic.family].test(e.getAttribute('class') || ''))) result = 'not-basic'; else if (kind === 'basic' && u.basicAttrs && els.some(e => u.basicAttrs.some(([a, val]) => e.getAttribute(a) !== null && e.getAttribute(a) !== val))) result = 'variant'; else if (kind === 'basic' && u.basicAttrs && els.some(e => u.basicAttrs.some(([a]) => e.getAttribute(a) === null))) result = 'variant-missing'; else if (kind === 'nested' && typeof u.expectedSelected === 'boolean' && !els.every(e => (e.getAttribute('aria-selected') === 'true') === u.expectedSelected)) result = 'state'; else result = 'ok'; }
          out.push({ i, kind, nodeId: u.nodeId, sel, what: kind === 'basic' ? (u.basic ? u.basic.family + ' · ' + u.basic.name : '') : (u.master || ''), reason: u.reason || '', result }); } });
      return out; }, variants.map(v => ({ basic: v.basicReuse || [], master: v.masterReuse || [], nested: v.nestedReuse || [] })));
    reuse = reuse.map(r => ({ ...r, family: variants[r.i].family, variant: variants[r.i].variantName, file: variants[r.i].file })); }
  await browser.close();
  return { contexts, picked, reuse, composite, rows: jobs.map((j, n) => { const keys = Object.keys(perJob[n]); const bad = BAD.find(b => keys.includes(b)); return { ...j, result: bad || 'ok', detail: keys.map(k => k + '×' + perJob[n][k].length).join(' '), where: bad ? perJob[n][bad].slice(0, 3).join(', ') : '', compositeNote: (perJob[n].composite || [])[0] || '', variant: variants[j.i].variantName || variants[j.i].selector, state: variants[j.i].state, family: variants[j.i].family, file: variants[j.i].file || '' }; }) };
}

// Master 층: 계약 17개(인덱스 포함)를 입력으로, 실제 견본 화면(qa/ds-sync/g2-button-preview.html)에서 검사한다.
async function mainMaster() {
  const fatal = []; const die = t => { console.error(t + ':\n- ' + fatal.slice(0, 15).join('\n- ')); process.exit(1); };
  const root = path.resolve(args.root || path.join(__dirname, '../..')), dir = path.resolve(args.master);
  const fixture = path.join(root, 'qa/ds-sync/g2-button-preview.html'), mapP = path.join(root, 'ui545/tokens/tokens.map.json'), idxP = path.join(dir, 'master-property-contract-index.json');
  for (const p of [fixture, mapP, idxP, path.join(root, 'ui545/tokens/tokens.css')]) if (!fs.existsSync(p)) fatal.push('파일 없음: ' + p);
  // Basic 계약(--contract): 재사용 자리의 Basic이 Figma가 둔 변형(크기 · 모양 · 스타일)과 같은지 대조하는 데 쓴다. Basic 잠금 파일과 같아야 한다.
  const basicSel = {};
  if (!args.contract || !fs.existsSync(path.resolve(args.contract))) fatal.push('--contract=<basic-property-contract.json> 필요(재사용 자리의 Basic 변형 대조)');
  else { const braw = fs.readFileSync(path.resolve(args.contract)), bl = path.join(LOCK_DIR, 'basic-contract.lock.json'); if (!fs.existsSync(bl) || JSON.parse(fs.readFileSync(bl, 'utf8')).sha256 !== crypto.createHash('sha256').update(braw).digest('hex')) fatal.push('Basic 계약이 잠금 파일과 다름'); for (const v of JSON.parse(braw).variants || []) basicSel[v.family + '|' + v.variantName] = [...v.selector.matchAll(/\[([\w-]+)="([^"]*)"\]/g)].map(m => [m[1], m[2]]); }
  if (fatal.length) die('전파 검사 실패(입력 누락)');
  const idxRaw = fs.readFileSync(idxP), index = JSON.parse(idxRaw), map = JSON.parse(fs.readFileSync(mapP, 'utf8')), st = index.stats || {};
  const variants = [], seen = new Set(), reuseN = { basic: 0, master: 0, nested: 0 }; let lines = 0, deferred = 0, dup = 0, nameDiff = 0;
  for (const f of index.files || []) {
    const p = path.join(dir, 'master-property-contract-' + f.name + '.json'); if (!fs.existsSync(p)) { fatal.push('계약 파일 없음: ' + f.name); continue; }
    const buf = fs.readFileSync(p); const blob = crypto.createHash('sha1').update(Buffer.concat([Buffer.from('blob ' + buf.length + '\0'), buf])).digest('hex');
    if (blob !== f.blob) fatal.push('계약 파일이 인덱스의 지문과 다름: ' + f.name);
    const d = JSON.parse(buf), g0 = (String(d.fixture || '').match(/g2-([a-z]+)-fixture/) || [])[1] || null; let n = 0;
    for (const v of d.variants || []) {
      v.file = f.name; v.fixtureGroup = (v.fixtureSpec && v.fixtureSpec.group) || g0; v.contracts = v.contracts || []; v.deferred = v.deferred || [];
      for (const c of v.contracts) { n++; lines++; const k = [v.variantId, c.nodeId, c.figmaProperty, c.cssTarget, c.cssProperty].join('|'); if (seen.has(k)) dup++; seen.add(k);
        if (!c.cssTarget || !c.cssProperty || !(c.variableIds || []).length) fatal.push('계약 줄 형식 오류: ' + f.name + ' ' + JSON.stringify(c).slice(0, 100));
        (c.variableIds || []).forEach((id, i) => { const cn = (c.canonicalNames || [])[i], mn = map.variables[id] && map.variables[id].name; if (cn && mn && cn !== mn) nameDiff++; }); }
      n += v.deferred.length; deferred += v.deferred.length; for (const u of v.basicReuse || []) { const a = u.basic && basicSel[u.basic.family + '|' + u.basic.name]; if (a) u.basicAttrs = a; else if (args.contract) fatal.push('Basic 계약에 없는 변형: ' + JSON.stringify(u.basic)); } reuseN.basic += (v.basicReuse || []).length; reuseN.master += (v.masterReuse || []).length; reuseN.nested += (v.nestedReuse || []).length;
      variants.push(v);
    }
    if (n !== f.bindings) fatal.push(`계약 줄 수가 인덱스와 다름: ${f.name} ${n} ≠ ${f.bindings}`);
  }
  const fams = [...new Set(variants.map(v => v.familyId))];
  if (fams.length !== st.families || variants.length !== st.variants || lines !== st.mapped || deferred !== (st.deferred || 0) + (st.hidden || 0)) fatal.push(`총합이 인덱스와 다름: 패밀리 ${fams.length}/${st.families} · 변형 ${variants.length}/${st.variants} · 대응 ${lines}/${st.mapped} · 보류+숨김 ${deferred}/${(st.deferred || 0) + (st.hidden || 0)}`);
  if (dup) fatal.push('계약에 중복 줄 ' + dup + '개'); if (nameDiff) fatal.push('계약의 토큰 이름이 변수 표와 다른 곳 ' + nameDiff + '개');
  const lockNow = { indexSha256: crypto.createHash('sha256').update(idxRaw).digest('hex'), sourceCommit: index.sourceCommit || null, files: (index.files || []).length, families: fams.length, variants: variants.length, lines, deferred, reuse: reuseN };
  lockStep('master', 'master-contract.lock.json', lockNow, lockNow.indexSha256, fatal);
  if (fatal.length) die('전파 검사 실패(입력 검증)');
  // 교차 인덱스(선택): 변형마다 견본 등록 목록의 위치와 관측 선택자. 있으면 그 요소만 검사하고, 화면과 다르면 그 변형은 '대상 없음'으로 실패한다.
  let domIndex = null;
  if (args['dom-index']) { const dj = JSON.parse(fs.readFileSync(path.resolve(args['dom-index']), 'utf8')); domIndex = {}; for (const v of dj.variants || []) if (v.fixture && v.fixture.group != null && v.fixture.index != null && v.observedSelector) domIndex[v.variantId] = { group: v.fixture.group, index: v.fixture.index, observed: v.observedSelector }; const lack = variants.filter(v => !domIndex[v.variantId]).length; if (lack) { fatal.push('교차 인덱스에 없는 변형 ' + lack + '개'); die('전파 검사 실패(입력 검증)'); } }
  const { rows, contexts, picked, reuse } = await run({ variants, vars: map.variables, fixture, domIndex });
  const famName = id => variants.find(v => v.familyId === id).family; const famOf = {}; variants.forEach(v => { famOf[v.family] = v.familyId; });
  const cnt = (f, k) => rows.filter(r => (!f || r.family === f) && (!k || r.result === k)).length;
  const def = f => variants.filter(v => !f || v.family === f).reduce((a, v) => a + v.deferred.length, 0);
  const cols = ['ok', ...BAD]; const names = [...new Set(variants.map(v => v.family))];
  const one = picked.filter(x => x.used === 1).length, many = picked.filter(x => x.used > 1).length, none = picked.filter(x => x.used < 1).length;
  const L = ['# 전파 검사 결과 — Master 층 (구조 검사 3차)', '', `- 계약: 인덱스 sha256 ${lockNow.indexSha256.slice(0, 12)} · 원본 ${String(index.sourceCommit || '').slice(0, 7)} · 파일 ${lockNow.files} · 패밀리 ${fams.length} · 변형 ${variants.length} · 대응 ${lines}줄 · 보류(숨김 포함) ${deferred}줄`, `- 토큰: ${map.revision} ${String(map.rawSnapshotCommit || '').slice(0, 7)} · 견본: \`qa/ds-sync/g2-button-preview.html\`(실제 fixture, 합성 없음) · 조건: 폭 ${WIDTHS.join('/')} = 조합 ${contexts}건`, `- 견본 찾기: 변형 ${variants.length}개 중 1개로 정해짐 ${one} · 여러 개(전부 검사, 가장 나쁜 결과) ${many} · 없음 ${none}` + (domIndex ? ` · 교차 인덱스 적용(자체 규칙과 같은 요소 ${picked.filter(x => x.ix === 'same').length} · 후보 중에서 좁힘 ${picked.filter(x => x.ix === 'narrowed').length} · 다른 요소 ${picked.filter(x => x.ix === 'diff').length} · 화면과 불일치 ${picked.filter(x => x.ix === 'bad').length})` : ''), '- 보류 줄은 통과로 치지 않는다(계약에서 대응이 확정되면 검사 대상이 된다).', '', '| 부품(패밀리) | 검사 | ' + cols.map(c => LABEL[c]).join(' | ') + ' | 보류 |', '|---|---:|' + cols.map(() => '---:').join('|') + '|---:|'];
  for (const f of names) L.push(`| ${f} | ${cnt(f)} | ${cols.map(c => cnt(f, c)).join(' | ')} | ${def(f)} |`);
  L.push(`| **합계** | ${cnt()} | ${cols.map(c => cnt(null, c)).join(' | ')} | ${def()} |`, '');
  const RL = { ok: '확인', missing: '그 자리에 없음', 'not-basic': 'Basic 클래스 아님', variant: 'Basic 변형 다름', 'variant-missing': '변형 속성 빠짐', state: '선택 상태 다름', unmapped: '대응 미정', 'no-target': '견본 없음' }, RK = Object.keys(RL), KN = { basic: 'Master → Basic', master: 'Master → Master', nested: 'Tabs → Tab' };
  L.push('## 재사용 확인', '', '| 종류 | 건수 | ' + RK.map(k => RL[k]).join(' | ') + ' |', '|---|---:|' + RK.map(() => '---:').join('|') + '|');
  for (const k of Object.keys(KN)) L.push(`| ${KN[k]} | ${reuse.filter(r => r.kind === k).length} | ${RK.map(x => reuse.filter(r => r.kind === k && r.result === x).length).join(' | ')} |`);
  L.push('', '### 재사용이 확인되지 않은 자리', '', '| 종류 | 부품 | 변형 | 기대 부품 | 기대 선택자 | 결과 | 계약의 사유 |', '|---|---|---|---|---|---|---|');
  for (const r of reuse) if (r.result !== 'ok') L.push(`| ${KN[r.kind]} | ${r.family} | ${r.variant} | ${r.what} | ${r.sel ? '`' + r.sel + '`' : '-'} | ${RL[r.result]} | ${r.reason} |`);
  const miss = picked.map((x, i) => [x, variants[i]]).filter(([x]) => x.used < 1);
  if (miss.length) { L.push('', '## 견본을 찾지 못한 변형', ''); for (const [x, v] of miss) L.push(`- ${v.family} · ${v.variantName} · \`${v.selector}\` (화면 전체 일치 ${x.all})`); }
  L.push('', '## 견본을 고른 방법(화면에 같은 선택자가 여러 개인 변형)', '', '| 부품 | 변형 | 선택자 | 화면 전체 | 검사한 수 | 고른 방법 |', '|---|---|---|---:|---:|---|');
  picked.forEach((x, i) => { if (x.all !== 1 || x.ix === 'diff' || x.ix === 'bad') L.push(`| ${variants[i].family} | ${variants[i].variantName} | \`${variants[i].selector}\` | ${x.all} | ${x.used} | ${x.how} |`); });
  const byProp = {}; for (const r of rows) if (r.result !== 'ok') { const k = r.family + ' · ' + r.prop + ' · ' + LABEL[r.result]; byProp[k] = (byProp[k] || 0) + 1; }
  L.push('', '## 실패 묶음(부품 · 속성 · 종류)', '', ...Object.entries(byProp).sort((a, b) => b[1] - a[1]).map(([k, n]) => `- ${k}: ${n}`));
  const why = {}; for (const v of variants) for (const c of v.deferred) why[c.reason || '(사유 없음)'] = (why[c.reason || '(사유 없음)'] || 0) + 1;
  L.push('', '## 보류 사유(계약 원문)', '', ...Object.entries(why).sort((a, b) => b[1] - a[1]).map(([k, n]) => `- ${n}: ${k}`), '', '통과한 줄 · 실패한 줄 전체는 `--rows=` 로 낸 CSV에 있다.');
  { const mn = rows.filter(r => /ok:min-(height|width)/.test(r.detail || '')).length; if (mn) L.splice(3, 0, '- 크기 계약(height · width)을 `height:auto` + `min-*`로 연결해 통과한 줄: ' + mn + '줄(실무 CSS 동등 규칙, 고정 값이 있으면 인정 안 함)'); }
  if (args.out) fs.writeFileSync(path.resolve(args.out), L.join('\n') + '\n');
  if (args.rows) { const q = t => '"' + String(t == null ? '' : t).replace(/"/g, '""') + '"'; fs.writeFileSync(path.resolve(args.rows), ['family,variant,cssTarget,cssProperty,figmaProperty,variableId,token,result,detail,where'].concat(rows.map(r => [r.family, r.variant, r.target, r.prop, r.fprop, r.id.replace('VariableID:', ''), r.name || '', r.result, r.detail || '', r.where || ''].map(q).join(','))).join('\n') + '\n'); }
  console.log(L.slice(0, 6).join('\n')); console.log(`합계: 검사 ${cnt()} · ` + cols.map(c => LABEL[c] + ' ' + cnt(null, c)).join(' · ') + ` · 보류 ${def()}`);
  console.log('재사용: ' + Object.keys(KN).map(k => KN[k] + ' ' + reuse.filter(r => r.kind === k && r.result === 'ok').length + '/' + reuse.filter(r => r.kind === k).length).join(' · '));
  const fail = cnt() - cnt(null, 'ok') + def() + reuse.filter(r => r.result !== 'ok').length;
  console.log(fail ? `\n전파 검사 실패: ${fail}건(실패 + 보류 + 재사용 미확인)` : '\n전파 검사 통과'); process.exit(fail ? 1 : 0);
}

(async () => {
  if (args['self-test']) {
    const tokens = ':root{--t-bg:#102030;--t-ov:rgba(255,255,255,.2);--t-other:#102030;--e-blur:18px;--e-x:0px;--e-y:1px;--e-b0:0px;--e-sp:0px;--e-c1:rgba(255,255,255,.22);--e-b24:24px;--e-y8:8px;--e-c2:rgba(0,0,0,.28);--t-pad:12px;--t-num:12;--t-w:600;--t-r:8px;--s-ink:#fff}[data-cine-surface="dark"]{--s-ink:#fff}[data-cine-surface="light"]{--s-ink:#000}@media (max-width:480px){:root{--t-pad:10px}}';
    const S = '.cine-btn[data-k="a"]';
    const variants = [{ family: 'x', selector: S, state: 'default', contracts: [{ cssTarget: S, cssProperty: 'background', figmaProperty: 'fills', variableIds: ['bg', 'ov'] }, { cssTarget: S, cssProperty: 'padding-left', figmaProperty: 'paddingLeft', variableIds: ['pad'] }, { cssTarget: S, cssProperty: 'font-weight', figmaProperty: 'fontWeight', variableIds: ['w'] }, { cssTarget: S, cssProperty: 'border-radius', figmaProperty: 'topLeftRadius', variableIds: ['r'] }, { cssTarget: S, cssProperty: 'color', figmaProperty: 'fills', variableIds: ['ink'] }, { cssTarget: S, cssProperty: 'gap', figmaProperty: 'itemSpacing', variableIds: ['ext'] }] }];
    const vars = { bg: { name: '--t-bg', unit: 'color' }, ov: { name: '--t-ov', unit: 'color' }, pad: { name: '--t-pad', unit: 'px' }, w: { name: '--t-w', unit: 'num' }, r: { name: '--t-r', unit: 'px' }, ink: { name: '--s-ink', unit: 'color' } };
    const go = async body => (await run({ css: tokens + body, variants, vars })).rows.map(r => r.result).join(',');
    const good = await go('.cine-btn{background:linear-gradient(var(--t-ov),var(--t-ov)),var(--t-bg);padding-left:var(--t-pad);font-weight:var(--t-w);border-top-left-radius:var(--t-r);color:var(--s-ink);display:flex}');
    const bad = await go('.cine-btn{background:linear-gradient(var(--t-bg),var(--t-bg)),var(--t-ov);padding-left:calc(var(--t-pad) + 1000px);font-weight:600;border-top-right-radius:var(--t-r);color:#fff;display:flex}');
    const hv = [{ family: 'x', selector: S, state: 'default', contracts: [{ cssTarget: S, cssProperty: 'height', figmaProperty: 'height', variableIds: ['pad'] }] }];
    const goH = async body => (await run({ css: tokens + body, variants: hv, vars })).rows.map(r => r.result + '/' + (/ok:min-height/.test(r.detail) ? 'min' : '')).join(',');
    const hGot = [await goH('.cine-btn{display:flex;height:auto;min-height:var(--t-pad)}'), await goH('.cine-btn{display:flex;min-height:12px}'), await goH('.cine-btn{display:flex;height:20px;min-height:var(--t-pad)}'), await goH('.cine-btn{display:flex;height:var(--t-pad)}')].join(' | ');
    console.log('크기 계약(height) 예시(min-height 연결 · min-height 리터럴 · 고정 height가 가림 · height 연결): ' + hGot);
    console.log('정상 예시: ' + good); console.log('위반 예시(겹 순서 뒤바뀜 · 값을 더함(1777px) · 리터럴 · 다른 면 · 리터럴 색): ' + bad);
    // 실제 견본 화면 방식(Master): 견본 영역 안의 요소만 고르고, Count · Active로 가려내고, 재사용 자리를 확인하는지
    const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'pc-selftest-')); const fx = path.join(tmp, 'fixture.html');
    fs.writeFileSync(fx, '<!doctype html><html><head><style>:root{--t-pad:12px;--t-bg:#102030;--t-r:8px}.cine-x{padding-left:var(--t-pad);background-color:var(--t-bg);border-top-left-radius:var(--t-r);width:var(--t-pad)}.cine-tabs{display:flex;gap:var(--t-pad)}[data-cine-surface="light"]{--t-bg:#a0b0c0}.cine-m__in,.cine-n__in{background-color:var(--t-bg)}.cine-n{--t-bg:#111111}</style></head><body><div id="x-matrix"><div><div class="cine-x" data-k="good"><button class="cine-btn" data-size="large">a</button></div></div><div><div class="cine-x" data-k="bad" style="padding-left:12px"><span class="fake">a</span></div></div><div><div class="cine-tabs"><b aria-selected="true">1</b><b>2</b><b>3</b></div></div><div><div class="cine-tabs"><b>1</b><b aria-selected="true">2</b><b>3</b></div></div><div style="color:var(--t-bg)"><div class="cine-y">상속</div></div><div><div class="cine-m" data-cine-surface="light"><i class="cine-m__in">모드</i></div></div><div><div class="cine-n"><i class="cine-n__in">덮음</i></div></div><div><div class="cine-k"><b data-cine-surface="light"><i class="cine-m__in">안쪽 모드</i></b></div></div></div><div><div class="cine-x" data-k="good" style="padding-left:1px">견본 영역 밖</div></div></body></html>');
    const G = '.cine-x[data-k="good"]', B = '.cine-x[data-k="bad"]'; const c1 = (t, p, f, id) => ({ cssTarget: t, cssProperty: p, figmaProperty: f, variableIds: [id] });
    const mv = [{ family: 'm', variantName: 'good', selector: G, state: 'default', fixtureGroup: 'x', contracts: [c1(G, 'padding-left', 'paddingLeft', 'pad'), c1(G, 'background-color', 'fills', 'bg'), c1(G, 'border-top-left-radius', 'topLeftRadius', 'r'), c1(G, 'width', 'width', 'pad')], basicReuse: [{ nodeId: 'n1', basic: { family: 'button', name: 'x' }, expectedSelector: G + ' .cine-btn', basicAttrs: [['data-size', 'large']] }, { nodeId: 'n1b', basic: { family: 'button', name: 'x' }, expectedSelector: G + ' .cine-btn', basicAttrs: [['data-size', 'small']] }, { nodeId: 'n1c', basic: { family: 'button', name: 'x' }, expectedSelector: G + ' .cine-btn', basicAttrs: [['data-size', 'large'], ['data-shape', 'pill']] }] },
      { family: 'm', variantName: 'bad', selector: B, state: 'default', fixtureGroup: 'x', contracts: [c1(B, 'padding-left', 'paddingLeft', 'pad')], basicReuse: [{ nodeId: 'n2', basic: { family: 'button', name: 'x' }, expectedSelector: B + ' .cine-btn' }] },
      { family: 'm', variantName: 'tabs 3/2', selector: '.cine-tabs', state: 'default', fixtureGroup: 'x', fixtureSpec: { Count: '3', Active: '2' }, contracts: [c1('.cine-tabs', 'gap', 'itemSpacing', 'pad')], nestedReuse: [{ nodeId: 'n3', selector: '.cine-tabs > b:nth-child(2)', expectedSelected: true }] },
      { family: 'm', variantName: 'tabs 3/3', selector: '.cine-tabs', state: 'default', fixtureGroup: 'x', fixtureSpec: { Count: '3', Active: '3' }, contracts: [c1('.cine-tabs', 'gap', 'itemSpacing', 'pad')] },
      { family: 'm', variantName: 'inherit', selector: '.cine-y', state: 'default', fixtureGroup: 'x', contracts: [c1('.cine-y', 'color', 'fills', 'bg')] },
      { family: 'm', variantName: 'mode scope', selector: '.cine-m', state: 'default', fixtureGroup: 'x', contracts: [c1('.cine-m .cine-m__in', 'background-color', 'fills', 'bg')] },
      { family: 'm', variantName: 'class override', selector: '.cine-n', state: 'default', fixtureGroup: 'x', contracts: [c1('.cine-n .cine-n__in', 'background-color', 'fills', 'bg')] },
      { family: 'm', variantName: 'nested mode scope', selector: '.cine-k', state: 'default', fixtureGroup: 'x', contracts: [c1('.cine-k .cine-m__in', 'background-color', 'fills', 'bg')] }];
    const mr = await run({ variants: mv, vars, fixture: fx }); fs.rmSync(tmp, { recursive: true, force: true });
    const mGot = mr.rows.map(r => r.result).join(',') + ' | ' + mr.reuse.map(r => r.result).join(',') + ' | ' + mr.picked.map(x => x.all + '>' + x.used).join(',');
    console.log('실제 견본 화면 방식: ' + mGot);
    // 합성: 계약에 없는 겹이 하나 더 있으면(연결 · 순서는 맞아도) 화면 색이 달라 실패해야 한다
    const comp = await go('.cine-btn{background:linear-gradient(rgba(0,0,0,.5),rgba(0,0,0,.5)),linear-gradient(var(--t-ov),var(--t-ov)),var(--t-bg);padding-left:var(--t-pad);font-weight:var(--t-w);border-top-left-radius:var(--t-r);color:var(--s-ink);display:flex}');
    console.log('합성 위반 예시(계약에 없는 겹 추가): ' + comp);
    // 효과 역할: 안쪽 그림자의 가로 · 세로를 바꿔 쓰면 '역할 다름', 블러를 직접 적으면 '미전파'
    const E = '.cine-icon-btn[data-k="g"]', ev = { blur: { name: '--e-blur', unit: 'px' }, x: { name: '--e-x', unit: 'px' }, y: { name: '--e-y', unit: 'px' }, b0: { name: '--e-b0', unit: 'px' }, sp: { name: '--e-sp', unit: 'px' }, c1: { name: '--e-c1', unit: 'color' }, b24: { name: '--e-b24', unit: 'px' }, y8: { name: '--e-y8', unit: 'px' }, c2: { name: '--e-c2', unit: 'color' } };
    const F = (field, k) => ({ field, name: ev[k].name, unit: ev[k].unit });
    const roles = [{ type: 'BACKGROUND_BLUR', fields: [F('radius', 'blur')] }, { type: 'INNER_SHADOW', fields: [F('offsetX', 'x'), F('offsetY', 'y'), F('radius', 'b0'), F('spread', 'sp'), F('color', 'c1')] }, { type: 'DROP_SHADOW', fields: [F('offsetX', 'x'), F('offsetY', 'y8'), F('radius', 'b24'), F('spread', 'sp'), F('color', 'c2')] }];
    const fv = [{ family: 'x', selector: E, state: 'default', contracts: [{ cssTarget: E, cssProperty: 'box-shadow / backdrop-filter', figmaProperty: 'effects', variableIds: Object.keys(ev), effectRoles: roles, effectBlur: 'radius/2' }] }];
    const goF = async (body, rule) => { fv[0].contracts[0].effectBlur = rule === undefined ? 'radius/2' : rule; return (await run({ css: tokens + body, variants: fv, vars: ev })).rows.map(r => r.result).join(','); };
    const goF_unused = async body => (await run({ css: tokens + body, variants: fv, vars: ev })).rows.map(r => r.result).join(',');
    const fxGood = await goF('.cine-icon-btn{backdrop-filter:blur(calc(var(--e-blur) / 2));box-shadow:inset var(--e-x) var(--e-y) var(--e-b0) var(--e-sp) var(--e-c1),var(--e-x) var(--e-y8) var(--e-b24) var(--e-sp) var(--e-c2)}');
    const fxBad = await goF('.cine-icon-btn{backdrop-filter:blur(9px);box-shadow:inset var(--e-y) var(--e-x) var(--e-b0) var(--e-sp) var(--e-c1),var(--e-x) var(--e-y8) var(--e-b24) var(--e-sp) var(--e-c2)}');
    console.log('효과 정상 예시: ' + fxGood); console.log('효과 위반 예시(블러 직접 적음 · 안쪽 그림자 가로/세로 뒤바뀜): ' + fxBad);
    // 환산 규칙과 겹 수: 정해진 식의 반대로 쓰면 '값 다름', 규칙이 없으면 '규칙 미정', 토큰으로 만든 그림자라도 한 겹 더 있으면 '겹 수 다름'
    const SH = 'box-shadow:inset var(--e-x) var(--e-y) var(--e-b0) var(--e-sp) var(--e-c1),var(--e-x) var(--e-y8) var(--e-b24) var(--e-sp) var(--e-c2)';
    const fxFull = await goF('.cine-icon-btn{backdrop-filter:blur(var(--e-blur));' + SH + '}'), fxFullOk = await goF('.cine-icon-btn{backdrop-filter:blur(var(--e-blur));' + SH + '}', 'radius'), fxHalfBad = await goF('.cine-icon-btn{backdrop-filter:blur(calc(var(--e-blur) / 2));' + SH + '}', 'radius'), fxNoRule = await goF('.cine-icon-btn{backdrop-filter:blur(calc(var(--e-blur) / 2));' + SH + '}', null);
    const fxDup = await goF('.cine-icon-btn{backdrop-filter:blur(calc(var(--e-blur) / 2));' + SH + ',var(--e-x) var(--e-y8) var(--e-b24) var(--e-sp) var(--e-c2)}');
    const fxFilter = await goF('.cine-icon-btn{backdrop-filter:blur(calc(var(--e-blur) / 2));' + SH + ';filter:drop-shadow(var(--e-x) var(--e-y8) calc(var(--e-b24) / 2) var(--e-c2))}'), fxBf2 = await goF('.cine-icon-btn{backdrop-filter:blur(calc(var(--e-blur) / 2)) blur(calc(var(--e-blur) / 2));' + SH + '}');
    console.log('같은 토큰의 filter: drop-shadow 추가: ' + fxFilter + ' / 배경 블러 함수 하나 더: ' + fxBf2.split(',')[0]);
    console.log('환산 규칙 예시(R/2 규칙에 R · R 규칙에 R · R 규칙에 R/2 · 규칙 없음): ' + [fxFull, fxFullOk, fxHalfBad, fxNoRule].map(x => x.split(',')[0]).join(' | ') + ' / 같은 그림자 한 겹 추가: ' + fxDup);
    const LC9 = Array(9).fill('layer-count').join(','); const fxRule = fxFilter === LC9 && /^(layer-count|wrong-value)$/.test(fxBf2.split(',')[0]) && fxFull.split(',')[0] === 'wrong-value' && fxFullOk === 'ok,ok,ok,ok,ok,ok,ok,ok,ok' && fxHalfBad.split(',')[0] === 'wrong-value' && fxNoRule.split(',')[0] === 'blur-rule' && fxDup === 'layer-count,layer-count,layer-count,layer-count,layer-count,layer-count,layer-count,layer-count,layer-count';
    const fxOk = fxRule && fxGood === 'ok,ok,ok,ok,ok,ok,ok,ok,ok' && fxBad === 'no-propagation,wrong-role,wrong-role,ok,ok,ok,ok,ok,ok' && comp === 'composite,composite,ok,ok,ok,ok,no-name';
    // 잠금 · 수정안: 틀린 지문으로는 잠금을 못 쓰고, 수정안 누락 · 변조 · 줄 불일치는 실패하며, 맞으면 통과한다
    const { spawnSync } = require('child_process'); const T = fs.mkdtempSync(path.join(require('os').tmpdir(), 'pc-lock-')); const W = (f, t) => { fs.mkdirSync(path.dirname(path.join(T, f)), { recursive: true }); fs.writeFileSync(path.join(T, f), typeof t === 'string' ? t : JSON.stringify(t)); return path.join(T, f); };
    W('root/ui545/tokens/tokens.css', ':root{--a:1px;--b:2px}'); W('root/ui545/tokens/tokens.map.json', { revision: 't', variables: { 'V:1': { name: '--a', unit: 'px', path: 'a' }, 'V:2': { name: '--b', unit: 'px', path: 'b' } } });
    W('root/ui545/components/button.css', '.cine-btn{padding-left:var(--a);padding-right:var(--b)}.cine-btn__label{display:block;padding-left:var(--a)}'); W('root/ui545/components/input.css', ''); W('root/ui545/components/icon-button.css', ''); fs.mkdirSync(path.join(T, 'lock'));
    const cP = W('contract.json', { variants: [{ family: 'button', variantId: 'v1', variantName: 'x', selector: '.cine-btn', state: 'default', contracts: [{ nodeId: 'n1', figmaProperty: 'paddingLeft', cssTarget: '.cine-btn', cssProperty: 'padding-left', variableIds: ['V:1'] }, { nodeId: 'n2', figmaProperty: 'strokeTopWeight', cssTarget: '.cine-btn', cssProperty: 'border-top-width', variableIds: ['EXT'] }] }] });
    const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'); const cS = sha(cP);
    const am = { baseSha256: cS, variantId: 'v1', metadata: [{ nodeId: 'n2', figmaProperty: 'strokeTopWeight', variableIds: ['EXT'], reason: 'r', evidence: 'e' }], addedContracts: [{ nodeId: 'n3', figmaProperty: 'paddingRight', cssTarget: '.cine-btn', cssProperty: 'padding-right', variableIds: ['V:2'], provisionalCanonicalNames: ['--b'] }], expectedCounts: { variants: 1, contracts: 2, activeRefs: 2, metadata: 1 } };
    const aP = W('amend.json', am), aBad = W('amend-tampered.json', { ...am, metadata: [{ ...am.metadata[0], reason: '바뀜' }] }), aMis = W('amend-mismatch.json', { ...am, metadata: [{ ...am.metadata[0], nodeId: 'zz' }] });
    const sp = (...a) => { const r = spawnSync(process.execPath, [__filename, '--contract=' + cP, '--root=' + path.join(T, 'root'), '--lock-dir=' + path.join(T, 'lock'), ...a], { encoding: 'utf8' }); return r.status + (/잠금 쓰기 거부/.test(r.stderr) ? ':거부' : /--amendment 에 \d+개를 순서대로/.test(r.stderr) ? ':수정안 필수' : /한 줄과 맞지 않음/.test(r.stderr) ? ':줄 불일치' : /잠금 파일과 다름/.test(r.stderr) ? ':잠금과 다름' : ''); };
    const lk = [sp('--write-lock=basic', '--sha256=' + '0'.repeat(64), '--approved-by=t'), sp('--write-lock=basic', '--sha256=' + cS, '--approved-by=t'), sp('--amendment=' + aP, '--write-lock=amendment', '--sha256=' + sha(aP), '--approved-by=t'), sp(), sp('--amendment=' + aBad), sp('--amendment=' + aMis), sp('--amendment=' + aP)].join(' | ');
    // 수정안 두 번째(대상 변경): 잠금 뒤에는 둘 다 순서대로 넘겨야 하고, 원래 대상이 다르거나 순서가 바뀌면 실패한다
    const rt = { baseSha256: cS, retarget: [{ variantId: 'v1', nodeId: 'n1', figmaProperty: 'paddingLeft', variableIds: ['V:1'], fromTarget: '.cine-btn', toTarget: '.cine-btn .cine-btn__label', reason: 'r', evidence: 'e' }], expectedCounts: { variants: 1, contracts: 2, activeRefs: 2, metadata: 1 } };
    const rP = W('retarget.json', rt), rBad = W('retarget-bad.json', { ...rt, retarget: [{ ...rt.retarget[0], fromTarget: '.cine-btn .nope' }] });
    const lk2 = [sp('--amendment=' + aP + ',' + rP, '--write-lock=amendment-2', '--sha256=' + sha(rP), '--approved-by=t'), sp('--amendment=' + aP), sp('--amendment=' + aP + ',' + rBad), sp('--amendment=' + rP + ',' + aP).slice(0, 1), sp('--amendment=' + aP + ',' + rP)].join(' | ');
    console.log('수정안 2개 예시(기록 · 하나만 넘김 · 원래 대상 다름 · 순서 바뀜 · 정상): ' + lk2);
    const lk2Ok = lk2 === '0 | 1:수정안 필수 | 1:줄 불일치 | 1 | 0';
    fs.rmSync(T, { recursive: true, force: true }); console.log('잠금 · 수정안 예시(틀린 지문 · 기록 · 기록 · 수정안 없음 · 변조 · 줄 불일치 · 정상): ' + lk);
    const lkOk = lk2Ok && lk === '1:거부 | 0 | 0 | 1:수정안 필수 | 1:잠금과 다름 | 1:줄 불일치 | 0';
    const mOk = lkOk && fxOk && mGot === 'ok,ok,ok,ok,no-propagation,ok,no-target,outside,ok,scope-blocked,ok | ok,variant,variant-missing,missing,ok | 2>1,1>1,2>1,2>0,1>1,1>1,1>1,1>1';
    const ok = hGot === 'ok/min | no-propagation/ | no-propagation/ | ok/' && mOk && good === 'ok,ok,ok,ok,ok,ok,no-name' && bad === 'order,order,wrong-value,no-propagation,no-propagation,no-propagation,no-name';
    console.log(ok ? '자체 검증 통과' : '자체 검증 실패'); process.exit(ok ? 0 : 1);
  }
  if (args.master) return mainMaster();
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
  lockStep('basic', 'basic-contract.lock.json', lockNow, lockNow.sha256, fatal);
  if (dup) fatal.push('계약에 중복 줄 ' + dup + '개');
  if (!variants.length || !lines || !Object.keys(map.variables || {}).length) fatal.push('계약 또는 변수 표가 비어 있음');
  // 수정안(--amendment): 원래 계약은 그대로 두고, 그 위에 정확히 적용한다(계약 작성자 ChatGPT의 규칙).
  //   metadata 줄 = 원래 계약의 한 줄과 (노드 · Figma 속성 · 변수 ID)가 정확히 맞아야 하고, 사유 · 근거가 있어야 한다 → 검사에서 빼고 따로 센다(통과 아님).
  //   addedContracts 줄 = 검사 대상에 더한다. 적용 뒤 개수는 수정안의 expectedCounts 와 같아야 하고, 수정안도 잠금 파일과 같아야 한다.
  let amendInfo = null; const metaRows = [], retRows = [], amendAll = [];
  const amendFiles = args.amendment && args.amendment !== true ? String(args.amendment).split(',').map(x => x.trim()).filter(Boolean) : [];
  const lockName = n => 'basic-contract-amendment' + (n ? '-' + (n + 1) : '') + '.lock.json';
  // 잠긴 수정안 수만큼은 반드시 같은 순서로 넘겨야 한다(일부만 적용한 계약으로 통과/실패를 말하지 못하게)
  { let need = 0; while (fs.existsSync(path.join(LOCK_DIR, lockName(need)))) need++; if (amendFiles.length < need && !fatal.length) fatal.push(`수정안 잠금이 ${need}개 있으므로 --amendment 에 ${need}개를 순서대로 넘겨야 함(지금 ${amendFiles.length}개)`); }
  amendFiles.forEach((af, an) => { if (fatal.length) return;
    const araw = fs.readFileSync(path.resolve(af)), am = JSON.parse(araw); const before = metaRows.length, beforeR = retRows.length;
    if (am.baseSha256 !== lockNow.sha256) fatal.push('수정안이 가리키는 계약 지문이 지금 계약과 다름: ' + path.basename(af));
    const vOf = r => variants.find(x => x.variantId === (r.variantId || am.variantId)); const sameIds = (c, r) => JSON.stringify(c.variableIds) === JSON.stringify(r.variableIds);
    // metadata: 원래 계약의 한 줄과 정확히 맞아야 하고 사유 · 근거 필수 → 검사에서 빼고 따로 센다(통과 아님)
    for (const m of am.metadata || []) { const v = vOf(m); if (!v) { fatal.push('수정안의 변형이 계약에 없음: ' + (m.variantId || am.variantId)); continue; } if (!m.reason || !m.evidence) { fatal.push('사유 · 근거 없는 메타데이터 줄: ' + m.nodeId + ' ' + m.figmaProperty); continue; } const hit = v.contracts.filter(c => c.nodeId === m.nodeId && c.figmaProperty === m.figmaProperty && sameIds(c, m)); if (hit.length !== 1) { fatal.push(`메타데이터 줄이 원래 계약의 한 줄과 맞지 않음(${hit.length}줄): ${m.nodeId} ${m.figmaProperty}`); continue; } v.contracts.splice(v.contracts.indexOf(hit[0]), 1); metaRows.push({ family: v.family, variant: v.variantName, ...hit[0], reason: m.reason, evidence: m.evidence }); }
    // retarget: 같은 줄(노드 · Figma 속성 · 변수 · CSS 속성)의 "대상"만 바꾼다. 원래 대상이 정확히 맞아야 하고 사유 · 근거 필수. 다른 필드는 건드리지 않는다.
    for (const r of am.retarget || []) { const v = vOf(r); if (!v) { fatal.push('수정안의 변형이 계약에 없음: ' + (r.variantId || am.variantId)); continue; } if (!r.reason || !r.evidence || !r.fromTarget || !r.toTarget) { fatal.push('대상 변경 줄 형식 오류(fromTarget · toTarget · reason · evidence 필수): ' + r.nodeId); continue; } const hit = v.contracts.filter(c => c.nodeId === r.nodeId && c.figmaProperty === r.figmaProperty && sameIds(c, r) && c.cssTarget === r.fromTarget && (!r.cssProperty || c.cssProperty === r.cssProperty)); if (hit.length !== 1) { fatal.push(`대상 변경 줄이 원래 계약의 한 줄과 맞지 않음(${hit.length}줄): ${r.nodeId} ${r.figmaProperty} ${r.fromTarget}`); continue; } if (v.contracts.some(c => c !== hit[0] && c.nodeId === r.nodeId && c.figmaProperty === r.figmaProperty && c.cssTarget === r.toTarget && c.cssProperty === hit[0].cssProperty)) { fatal.push('대상 변경 결과가 이미 있는 줄과 겹침: ' + r.nodeId + ' ' + r.toTarget); continue; } hit[0].cssTarget = r.toTarget; retRows.push({ family: v.family, variant: v.variantName, nodeId: r.nodeId, figmaProperty: r.figmaProperty, cssProperty: hit[0].cssProperty, variableIds: hit[0].variableIds, from: r.fromTarget, to: r.toTarget, reason: r.reason, evidence: r.evidence }); }
    for (const a of am.addedContracts || []) { const v = vOf(a); if (!v) { fatal.push('수정안의 변형이 계약에 없음: ' + (a.variantId || am.variantId)); continue; } if (!a.cssTarget || !a.cssProperty || !(a.variableIds || []).length) { fatal.push('추가 줄 형식 오류: ' + JSON.stringify(a).slice(0, 100)); continue; } (a.variableIds || []).forEach((id, i) => { const mn = map.variables[id] && map.variables[id].name; if (!mn || mn !== (a.provisionalCanonicalNames || [])[i]) fatal.push(`추가 줄의 토큰 이름이 변수 표와 다름: ${id} ${(a.provisionalCanonicalNames || [])[i]} ≠ ${mn}`); }); if (v.contracts.some(c => c.nodeId === a.nodeId && c.figmaProperty === a.figmaProperty && c.cssTarget === a.cssTarget && c.cssProperty === a.cssProperty)) fatal.push('추가 줄이 이미 있는 줄과 겹침: ' + a.nodeId + ' ' + a.figmaProperty); else v.contracts.push(a); }
    let l2 = 0, r2 = 0; for (const x of variants) for (const c of x.contracts) { l2++; r2 += c.variableIds.length; }
    const got = { variants: variants.length, contracts: l2, activeRefs: r2, metadata: metaRows.length }, ex = am.expectedCounts || {};
    if (JSON.stringify(got) !== JSON.stringify({ variants: ex.variants, contracts: ex.contracts, activeRefs: ex.activeRefs, metadata: ex.metadata })) fatal.push('수정안 적용 뒤 개수가 expectedCounts 와 다름(' + path.basename(af) + '): ' + JSON.stringify(got));
    const info = { sha256: crypto.createHash('sha256').update(araw).digest('hex'), baseSha256: am.baseSha256, variantId: am.variantId, metadata: metaRows.length - before, added: (am.addedContracts || []).length, counts: got };
    if (!am.variantId) delete info.variantId; if (retRows.length - beforeR) info.retargeted = retRows.length - beforeR; info.file = path.basename(af);
    const forLock = { ...info }; delete forLock.file; amendAll.push(info);
    lockStep(an ? 'amendment-' + (an + 1) : 'amendment', lockName(an), forLock, info.sha256, fatal);
    lines = l2; });
  amendInfo = amendAll.length ? { sha256: amendAll[0].sha256, metadata: metaRows.length, added: amendAll.reduce((a, x) => a + x.added, 0), retargeted: retRows.length, all: amendAll } : null;
  // 효과 줄: 역할 표(r3/basic-effect-roles.json)에서 효과별 필드 → 변수를 붙인다. 표에 없거나 변수 집합이 계약과 다르면 실패.
  const rolesP = path.join(LOCK_DIR, 'basic-effect-roles.json'), rolesJson = fs.existsSync(rolesP) ? JSON.parse(fs.readFileSync(rolesP, 'utf8')) : null, rolesAll = rolesJson ? rolesJson.nodes || {} : null, rolesBlur = rolesJson && rolesJson.backgroundBlurCss && ['radius', 'radius/2'].includes(rolesJson.backgroundBlurCss.rule) ? rolesJson.backgroundBlurCss.rule : null; // 규칙이 없으면 블러 줄은 '블러 환산 규칙 미정'으로 실패한다
  for (const v of variants) for (const c of v.contracts) if (c.figmaProperty === 'effects' && !c.effectRoles) { const r = rolesAll && rolesAll[c.nodeId]; if (!r) { fatal.push('효과 역할 표에 없는 노드: ' + c.nodeId); continue; } const ids = new Set(r.effects.flatMap(e => Object.values(e.fields))); if (ids.size !== new Set(c.variableIds).size || c.variableIds.some(i => !ids.has(i))) { fatal.push('효과 역할 표의 변수 집합이 계약과 다름: ' + c.nodeId); continue; } c.effectBlur = rolesBlur; c.effectRoles = r.effects.map(e => ({ type: e.type, fields: Object.entries(e.fields).map(([field, id]) => ({ field, name: map.variables[id] ? map.variables[id].name : null, unit: map.variables[id] ? map.variables[id].unit : null })) })); }
  if (fatal.length) { console.error('전파 검사 실패(입력 검증):\n- ' + fatal.slice(0, 12).join('\n- ')); process.exit(1); }
  // 묶인 ID 목록(구조 검사 F · G 입력)은 수정안까지 적용한 이 계약에서만 만든다(단일 원본). 계약 · 수정안 지문을 함께 적는다.
  if (args['write-bound-ids']) { const fam = { button: 'button.css', input: 'input.css', 'icon-button': 'icon-button.css' }, out = { source: { contractSha256: lockNow.sha256, amendmentSha256: amendInfo ? amendInfo.sha256 : null, amendments: amendAll.map(x => x.sha256), figmaSnapshot: contract.figmaSnapshot || null }, note: '수정안까지 적용한 Basic 속성 계약에서 파생(binding-propagation-check.cjs --write-bound-ids). 손으로 고치지 않는다. metadata = 칠해지지 않는 컨테이너의 바인딩(판정 제외, 통과 아님).', files: {} };
    for (const f of Object.values(fam)) out.files[f] = { ids: [], metadata: [] };
    for (const v of variants) for (const c of v.contracts) for (const id of c.variableIds) if (!out.files[fam[v.family]].ids.includes(id)) out.files[fam[v.family]].ids.push(id);
    for (const m of metaRows) for (const id of m.variableIds) { const f = out.files[fam[m.family]]; if (!f.metadata.includes(id)) f.metadata.push(id); }
    for (const f of Object.values(out.files)) { f.ids.sort(); f.metadata.sort(); }
    fs.writeFileSync(path.resolve(args['write-bound-ids']), JSON.stringify(out, null, 1) + '\n'); console.log('묶인 ID 목록 기록: ' + Object.entries(out.files).map(([f, x]) => f + ' ' + x.ids.length + (x.metadata.length ? '(+메타 ' + x.metadata.length + ')' : '')).join(' · ')); process.exit(0); }
  const css = [need[1], ...need.slice(3)].map(p => fs.readFileSync(p, 'utf8')).join('\n');
  const { rows, contexts, composite } = await run({ css, variants, vars: map.variables });
  const fams = [...new Set(rows.map(r => r.family))];
  const cnt = (f, k) => rows.filter(r => (!f || r.family === f) && (!k || r.result === k)).length;
  const cols = ['ok', ...BAD];
  const L = ['# 전파 검사 결과 (구조 검사 3차)', '', `- 계약: \`${path.basename(need[0])}\` (Figma 스냅샷 ${String(contract.figmaSnapshot || '').slice(0, 7)}, sha256 ${lockNow.sha256.slice(0, 12)}) · 변형 ${variants.length} · 계약 ${lines}줄 · 검사 ${rows.length}건(변수 ID 단위)`, `- 여러 겹 배경의 실제 화면 색: ${composite.checked}곳 확인 · 변수 값을 겹친 색과 일치 ${composite.same}곳`, ...(amendInfo ? [`- 수정안 ${amendInfo.all.length}개: ` + amendInfo.all.map(x => `\`${x.file}\` (sha256 ${x.sha256.slice(0, 12)})`).join(' → ') + ` · 비표시 메타데이터 ${amendInfo.metadata}줄(검사에서 뺌, 통과로 치지 않음) · 추가 ${amendInfo.added}줄 · 대상 변경 ${amendInfo.retargeted}줄`] : []), `- 토큰: ${map.revision} ${String(map.rawSnapshotCommit || '').slice(0, 7)} · 조건: 폭 ${WIDTHS.join('/')} × 바탕 ${SURFACES.map(s => s.join('>') || '기본').join(' · ')} = 조합 ${contexts}건`, '', '| 부품 | 검사 | ' + cols.map(c => LABEL[c]).join(' | ') + ' |', '|---|---:|' + cols.map(() => '---:').join('|') + '|'];
  for (const f of fams) L.push(`| ${f} | ${cnt(f)} | ${cols.map(c => cnt(f, c)).join(' | ')} |`);
  L.push(`| **합계** | ${cnt()} | ${cols.map(c => cnt(null, c)).join(' | ')} |`, '');
  const byProp = {}; for (const r of rows) if (r.result !== 'ok') { const k = r.family + ' · ' + r.prop + (SIDE[r.fprop] ? '(' + r.fprop + ')' : '') + ' · ' + LABEL[r.result]; byProp[k] = (byProp[k] || 0) + 1; }
  L.push('## 실패 묶음(부품 · 속성 · 종류)', '', ...Object.entries(byProp).sort((a, b) => b[1] - a[1]).map(([k, n]) => `- ${k}: ${n}`), '', '## 실패 목록', '', '| 부품 | 변형 | 상태 | 대상 | 속성 | 변수 | 결과 | 처음 걸린 조건 |', '|---|---|---|---|---|---|---|---|');
  for (const r of rows) if (r.result !== 'ok') L.push(`| ${r.family} | ${r.variant} | ${r.state} | \`${r.target}\` | ${r.prop}${SIDE[r.fprop] ? ' · ' + r.fprop : ''} | \`${r.name || r.id}\` | ${LABEL[r.result]} | ${r.where} |`);
  { const seenC = new Set(), cl = []; for (const r of rows) if (r.compositeNote) { const k = r.variant + '|' + r.state; if (!seenC.has(k)) { seenC.add(k); cl.push(`| ${r.family} | ${r.variant} | ${r.state} | ${r.compositeNote} | ${LABEL[r.result]} |`); } }
    if (cl.length) L.push('', '## 여러 겹 배경 — 화면 색이 변수 값을 겹친 색과 다른 곳', '', '연결(전파)이 안 된 줄은 표의 결과가 미전파로 먼저 잡힌다. 아래는 그와 별개로 화면에 그려진 색 자체가 다른 변형이다(흰 바탕 · 폭 1280 기준, 처음 걸린 조건).', '', '| 부품 | 변형 | 상태 | 화면 색 ≠ 기대 색 | 그 줄의 결과 |', '|---|---|---|---|---|', ...cl); }
  if (retRows.length) { L.push('', '## 대상 변경(수정안) — 같은 줄의 확인 대상만 바꿈', '', '| 부품 | 변형 | 노드 | 속성 | 원래 대상 | 바꾼 대상 | 사유 | 근거 |', '|---|---|---|---|---|---|---|---|'); for (const r of retRows) L.push(`| ${r.family} | ${r.variant} | ${r.nodeId} | ${r.cssProperty} | \`${r.from}\` | \`${r.to}\` | ${r.reason} | ${String(r.evidence).slice(0, 60)} |`); }
  if (metaRows.length) { L.push('', '## 비표시 메타데이터(검사에서 뺀 줄 — 통과 아님)', '', '| 부품 | 변형 | 노드 | Figma 속성 | 변수 | 사유 | 근거 |', '|---|---|---|---|---|---|---|'); for (const m of metaRows) L.push(`| ${m.family} | ${m.variant} | ${m.nodeId} | ${m.figmaProperty} | \`${m.variableIds.join(', ')}\` | ${m.reason} | ${m.evidence.slice(0, 7)} |`); }
  { const mn = rows.filter(r => /ok:min-(height|width)/.test(r.detail || '')).length; if (mn) L.splice(3, 0, '- 크기 계약(height · width)을 `height:auto` + `min-*`로 연결해 통과한 줄: ' + mn + '줄(실무 CSS 동등 규칙, 고정 값이 있으면 인정 안 함)'); }
  if (args.out) fs.writeFileSync(path.resolve(args.out), L.join('\n') + '\n');
  console.log(L.slice(0, 9 + fams.length + 2 + (amendInfo ? 1 : 0)).join('\n'));
  const fail = cnt() - cnt(null, 'ok');
  console.log(fail ? `\n전파 검사 실패: ${fail}건` : '\n전파 검사 통과'); process.exit(fail ? 1 : 0);
})();
