#!/usr/bin/env node
/*
 * 22-4 (2차): 공통 소유권 동적 검사 — 실제 화면에서 "누가 최종 결정하는가"
 *
 * 정적 검사(ownership-check.cjs)는 CSS 글자만 본다. 그래서 아래는 못 잡는다.
 *   - `.vc-modal-footer button{padding:…}` 처럼 선택자에 마스터 클래스가 없는 레거시 규칙이 `.cine-btn` 을 이기는 경우
 *   - JS가 붙이는 inline style
 *   - 마스터보다 명시도가 높거나 !important 라서 실제로 이기는 화면 규칙
 * 이 검사는 실제 브라우저(CDP `CSS.getMatchedStylesForNode`)로 화면에 보이는 마스터 요소(.cine-*)마다
 * 소유 속성(간격 · 타이포, 버튼은 높이 · 모서리 포함)의 **캐스케이드 승자**를 구하고,
 * 승자가 공통 마스터(ui545/components · ui545/tokens)가 아니면 위반으로 적는다.
 *
 * 위반 종류
 *   consumer : 마스터 밖 CSS 규칙이 최종값을 결정
 *   inline   : style 속성(JS 포함)이 최종값을 결정
 * 세지 않는 것: 브라우저 기본값이 승자인 경우, 구조값(0 · auto · 100% · inherit 등)만 선언한 경우.
 *
 * 통과 기준(fail closed) — 정적 검사와 같다
 *   - 기준선(dynamic-ownership-baseline.json)에 없는 새 위반 0
 *   - 기준선에 적힌 위반이 더 관찰되지 않으면 실패(기준선을 줄여 커밋해야 한다)
 *   - 기준선이 병합 대상(base)보다 늘면 실패
 *   - 관찰 요소 0, 수집 오류, 요소 수 상한 초과(잘림)는 실패 — 못 본 것은 통과가 아니다
 *   - --strict: 위반 0 (최종 목표)
 *
 * 한계(이 검사만으로 합격 처리 금지)
 *   - 승자 계산은 CDP가 주는 캐스케이드 순서 + !important + inline 만 본다. @layer 안의 !important 역전, 애니메이션 · 전환 중 값은 보지 않는다.
 *   - 경로표가 여는 화면 · 상태에서 보이는 요소만 본다(hover · focus · 눌림 상태는 보지 않는다).
 *   - 값이 Figma 텍스트 스타일과 같은지는 보지 않는다(22-2 판정 몫).
 *
 * 사용
 *   수집: g4-screen-run.cjs 가 환경변수 DS_DYNAMIC_DIR 이 있으면 화면마다 collect()를 불러 <dir>/<결과이름>.json 에 쓴다
 *   판정: node qa/ds-sync/dynamic-ownership.cjs --from <dir> [--base-ref <git ref>] [--strict] [--update-baseline] [--json]
 *   자체 검사: node qa/ds-sync/dynamic-ownership.cjs --self-test   (Playwright 필요)
 */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');

const BASELINE = 'qa/ds-sync/dynamic-ownership-baseline.json';
const OWNER_DIRS = ['/ui545/components/', '/ui545/tokens/'];
const MAX_ELEMENTS = 1500;
const STRUCTURAL = /^(0|0px|0%|auto|100%|inherit|initial|unset|revert|normal|none)$/;
const BUTTON_CLASS = /^cine-(btn|icon-btn)$/;
const SIDES = ['top', 'right', 'bottom', 'left'], CORNERS = ['top-left', 'top-right', 'bottom-right', 'bottom-left'];
const BASE_LONGHANDS = ['row-gap', 'column-gap', ...SIDES.map(s => 'padding-' + s), ...SIDES.map(s => 'margin-' + s), 'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing'];
const BUTTON_LONGHANDS = ['height', 'min-height', ...CORNERS.map(c => `border-${c}-radius`)];
/* 축약 속성 → 우리가 보는 개별 속성. CDP가 longhandProperties 를 안 줄 때(var() 포함 등)의 대비책이기도 하다. */
const SHORTHANDS = {
  gap: ['row-gap', 'column-gap'],
  padding: SIDES.map(s => 'padding-' + s), margin: SIDES.map(s => 'margin-' + s),
  'padding-block': ['padding-top', 'padding-bottom'], 'padding-inline': ['padding-left', 'padding-right'],
  'margin-block': ['margin-top', 'margin-bottom'], 'margin-inline': ['margin-left', 'margin-right'],
  font: ['font-family', 'font-size', 'font-weight', 'line-height'],
  'border-radius': CORNERS.map(c => `border-${c}-radius`),
};
/* 논리 속성 → 물리 속성(가로쓰기 · 왼쪽에서 오른쪽 기준. 이 서비스는 세로쓰기 · RTL 을 쓰지 않는다). */
const LOGICAL = {};
for (const k of ['padding', 'margin']) { LOGICAL[`${k}-block-start`] = `${k}-top`; LOGICAL[`${k}-block-end`] = `${k}-bottom`; LOGICAL[`${k}-inline-start`] = `${k}-left`; LOGICAL[`${k}-inline-end`] = `${k}-right`; }
Object.assign(LOGICAL, { 'border-start-start-radius': 'border-top-left-radius', 'border-start-end-radius': 'border-top-right-radius', 'border-end-end-radius': 'border-bottom-right-radius', 'border-end-start-radius': 'border-bottom-left-radius', 'block-size': 'height', 'min-block-size': 'min-height' });

const isStructural = v => String(v).trim().split(/\s+/).every(t => STRUCTURAL.test(t));
const norm = s => String(s).replace(/\s+/g, ' ').trim();

/* 규칙 하나(또는 inline style)의 선언들을 "개별 속성 → {선언한 이름, 값, important}" 로 편다. */
function declsOf(style) {
  const props = (style && style.cssProperties || []).filter(p => !p.disabled && p.parsedOk !== false);
  const authored = props.some(p => p.text != null), out = new Map();
  for (const p of props) {
    if (authored && p.text == null) continue;                      /* 작성한 규칙: 브라우저가 풀어 쓴 사본은 건너뛴다(원본에서 편다) */
    const name = p.name.toLowerCase(), d = { declName: name, declValue: norm(p.value).replace(/\s*!important$/i, ''), important: !!p.important || /!important\s*$/i.test(p.value) };
    if (SHORTHANDS[name]) for (const lh of SHORTHANDS[name]) out.set(lh, d);
    else out.set(LOGICAL[name] || name, d);
  }
  return out;
}

/* 요소 하나의 소유 속성별 캐스케이드 승자. matched = CSS.getMatchedStylesForNode 결과, sheets = styleSheetId → header */
function winners(matched, sheets, longhands) {
  const layers = [];
  for (const m of matched.matchedCSSRules || []) {
    const r = m.rule; if (r.origin === 'injected' || r.origin === 'inspector') continue;
    const h = sheets[r.styleSheetId];
    layers.push({ origin: r.origin, selector: norm(r.selectorList ? r.selectorList.text : ''), media: (r.media || []).filter(x => x.source === 'mediaRule').map(x => norm(x.text)).join(' and '), file: r.origin === 'user-agent' ? 'user-agent' : fileLabel(h), owner: isOwner(h), decls: declsOf(r.style) });
  }
  if (matched.inlineStyle) layers.push({ origin: 'inline', selector: '', media: '', file: 'inline', owner: false, decls: declsOf(matched.inlineStyle) });
  const out = {};
  for (const lh of longhands) {
    let win = null;
    for (const l of layers) { const d = l.decls.get(lh); if (!d) continue; if (!win || d.important || !win.d.important) win = { l, d }; }
    if (win) out[lh] = win;
  }
  return out;
}
const fileLabel = h => { if (!h) return 'unknown-stylesheet'; if (h.isConstructed) return 'constructed-stylesheet'; let p = h.sourceURL || ''; try { p = new URL(p).pathname } catch (e) { } p = p.replace(/^\//, ''); return h.isInline ? (p || 'index.html') + '<style>' : (p || 'unknown-stylesheet'); };
const isOwner = h => !!h && !h.isInline && OWNER_DIRS.some(d => { try { return new URL(h.sourceURL).pathname.includes(d) } catch (e) { return false } });

/* 위반 지문: 정적 검사와 같은 모양(파일 | @규칙 | 선택자 | 속성 | 값). inline 은 값의 숫자를 N 으로 바꿔 폭마다 달라지는 계산값에 흔들리지 않게 한다. */
function fingerprint(w, el) {
  if (w.l.origin === 'inline') return ['inline', '-', el.tag + '.' + el.masters.join('.'), w.d.declName, w.d.declValue.replace(/-?\d+(\.\d+)?/g, 'N') + (w.d.important ? '!important' : '')].join(' | ');
  return [w.l.file, w.l.media ? '@media ' + w.l.media : '-', w.l.selector, w.d.declName, w.d.declValue + (w.d.important ? '!important' : '')].join(' | ');
}
function violationsOf(matched, sheets, el) {
  const lhs = el.masters.some(c => BUTTON_CLASS.test(c)) ? BASE_LONGHANDS.concat(BUTTON_LONGHANDS) : BASE_LONGHANDS, win = winners(matched, sheets, lhs), out = new Map();
  for (const [lh, w] of Object.entries(win)) {
    if (w.l.origin === 'user-agent' || w.l.owner || isStructural(w.d.declValue)) continue;
    const fp = fingerprint(w, el), v = out.get(fp) || { fp, type: w.l.origin === 'inline' ? 'inline' : 'consumer', longhands: [], masters: el.masters };
    v.longhands.push(lh); out.set(fp, v);
  }
  return [...out.values()];
}

/* 페이지에 CDP 를 붙인다. styleSheetAdded 를 놓치지 않게 CSS.enable 전에 듣는다. */
async function attach(page) {
  const cdp = await page.context().newCDPSession(page), sheets = {};
  cdp.on('CSS.styleSheetAdded', e => { sheets[e.header.styleSheetId] = e.header });
  await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  return { cdp, sheets };
}

/* 지금 화면에 보이는 마스터 요소를 모아 위반을 낸다. masters = 마스터 클래스 이름 배열. */
/* 수집하는 동안 게임의 그리기 루프(requestAnimationFrame)를 잠깐 세운다. GPU 없는 환경에서는 3D 한 장 그리는 데 메인 스레드가 오래 묶여
 * CDP 호출 하나하나가 그 뒤에 줄을 서기 때문이다(요소당 1초 이상). 세우는 동안 DOM · 스타일은 그대로이고, 끝나면 밀린 콜백을 그대로 돌려준다. */
const PAUSE = `(()=>{if(window.__dsDynRaf)return;const real=window.requestAnimationFrame.bind(window),q=[];window.__dsDynRaf={real,q};window.requestAnimationFrame=cb=>{q.push(cb);return -1}})()`;
const RESUME = `(()=>{const s=window.__dsDynRaf;if(!s)return;window.requestAnimationFrame=s.real;delete window.__dsDynRaf;for(const cb of s.q)s.real(cb)})()`;
async function collect(session, masters) {
  const { cdp } = session; await cdp.send('Runtime.evaluate', { expression: PAUSE });
  try { return await collectNow(session, masters) } finally { await cdp.send('Runtime.evaluate', { expression: RESUME }).catch(() => { }) }
}
async function collectNow(session, masters) {
  const { cdp, sheets } = session, group = 'ds-dyn-' + Date.now();
  const pick = `(()=>{const M=new Set(${JSON.stringify(masters)});const scopes=[document,...[...document.querySelectorAll('*')].map(e=>e.shadowRoot).filter(Boolean)];const seen=new Set(),els=[],desc=[];let total=0;
    for(const d of scopes)for(const e of d.querySelectorAll('[class*="cine-"]')){const ms=[...e.classList].filter(c=>M.has(c)).sort();if(!ms.length||!e.getClientRects().length)continue;total++;
      let sig=e.tagName+'.'+[...e.classList].sort().join('.')+[...e.attributes].filter(a=>a.name.startsWith('data-')||a.name==='style'||a.name==='disabled'||a.name.startsWith('aria-')).map(a=>'['+a.name+'='+(a.name==='style'?a.value:a.value.slice(0,40))+']').sort().join('');
      for(let p=e.parentElement||(e.getRootNode().host);p;p=p.parentElement||(p.getRootNode&&p.getRootNode().host))sig+='<'+p.tagName+'.'+[...p.classList].sort().join('.')+(p.id?'#'+p.id:'');
      if(seen.has(sig))continue;seen.add(sig);els.push(e);desc.push({tag:e.tagName.toLowerCase(),masters:ms})}
    window.__dsDynEls=els;return JSON.stringify({total,desc})})()`;
  const r1 = await cdp.send('Runtime.evaluate', { expression: pick, returnByValue: true });
  if (r1.exceptionDetails) throw new Error('요소 수집 실패: ' + (r1.exceptionDetails.exception && r1.exceptionDetails.exception.description || r1.exceptionDetails.text));
  const { total, desc } = JSON.parse(r1.result.value), truncated = desc.length > MAX_ELEMENTS;
  const arr = await cdp.send('Runtime.evaluate', { expression: 'window.__dsDynEls', objectGroup: group });
  const props = (await cdp.send('Runtime.getProperties', { objectId: arr.result.objectId, ownProperties: true })).result.filter(p => /^\d+$/.test(p.name));
  await cdp.send('DOM.getDocument', { depth: 0 });
  const found = new Map(); let inspected = 0;
  /* 호출을 한꺼번에 보내 왕복 대기를 줄인다(브라우저는 순서대로 처리한다) */
  const results = await Promise.all(props.slice(0, MAX_ELEMENTS).map(async p => { const el = desc[+p.name], { nodeId } = await cdp.send('DOM.requestNode', { objectId: p.value.objectId }); if (!nodeId) throw new Error('노드를 찾지 못했다: ' + el.tag + '.' + el.masters.join('.')); return { el, matched: await cdp.send('CSS.getMatchedStylesForNode', { nodeId }) } }));
  for (const { el, matched } of results) {
    inspected++;
    for (const v of violationsOf(matched, sheets, el)) { const cur = found.get(v.fp); if (cur) { cur.count++; for (const m of v.masters) if (!cur.masters.includes(m)) cur.masters.push(m); for (const l of v.longhands) if (!cur.longhands.includes(l)) cur.longhands.push(l) } else found.set(v.fp, { ...v, masters: v.masters.slice(), count: 1 }) }
  }
  await cdp.send('Runtime.releaseObjectGroup', { objectGroup: group }).catch(() => { });
  await cdp.send('Runtime.evaluate', { expression: 'delete window.__dsDynEls' }).catch(() => { });
  return { visible: total, inspected, truncated, violations: [...found.values()] };
}

/* 여러 화면의 관찰을 지문별로 합친다. screens = [{key:'id@폭', visible, inspected, truncated, error?, violations}] */
function merge(screens) {
  const by = new Map();
  for (const s of screens) for (const v of s.violations || []) { const cur = by.get(v.fp) || { fp: v.fp, type: v.type, masters: [], longhands: [], seen: [] }; for (const m of v.masters) if (!cur.masters.includes(m)) cur.masters.push(m); for (const l of v.longhands) if (!cur.longhands.includes(l)) cur.longhands.push(l); if (!cur.seen.includes(s.key)) cur.seen.push(s.key); by.set(v.fp, cur) }
  return [...by.values()].sort((a, b) => a.fp < b.fp ? -1 : 1);
}

/* 판정. baseline = {violations:[{fp,…}]}, base = 병합 대상의 기준선(없으면 null — 첫 도입) */
function judge(screens, baseline, base, opt = {}) {
  const problems = [], merged = merge(screens), obs = new Set(merged.map(v => v.fp)), known = new Set((baseline.violations || []).map(v => v.fp));
  if (!screens.length) problems.push('관찰한 화면이 0개다 — 미실행은 통과가 아니다');
  const errored = screens.filter(s => s.error); if (errored.length) problems.push(`수집 오류 ${errored.length}개 화면:\n` + errored.slice(0, 20).map(s => `  ! ${s.key} — ${s.error}`).join('\n'));
  const cut = screens.filter(s => s.truncated); if (cut.length) problems.push(`요소 수 상한(${MAX_ELEMENTS}) 초과로 잘린 화면 ${cut.length}개: ` + cut.map(s => s.key).join(', '));
  if (screens.length && !screens.some(s => s.inspected > 0)) problems.push('검사한 마스터 요소가 0개다');
  /* 승인 예외(approvedAdditions): 정확한 fp · 마스터 · longhand · 사유 · 승인 댓글 링크 · 후속 작업이 있어야 한다. 개수는 보고에 표시하고 --strict 는 그대로 실패 */
  const approved = new Map(), apBad = [];
  for (const a of baseline.approvedAdditions || []) {
    const why = !a || !a.fp ? '형식' : !String(a.reason || '').trim() ? '사유 없음' : !/^https:\/\/github\.com\/.+#issuecomment-\d+$/.test(String(a.approvalRef || '')) ? '승인 댓글 링크 없음' : !String(a.followUp || '').trim() ? '후속 작업 없음' : !Array.isArray(a.masters) || !a.masters.length ? '마스터 범위 없음' : !Array.isArray(a.longhands) || !a.longhands.length ? 'longhand 범위 없음' : approved.has(a.fp) ? '중복' : '';
    if (why) { apBad.push(`${why}: ${a && a.fp}`); continue }
    approved.set(a.fp, a);
  }
  for (const v of merged) { const a = approved.get(v.fp); if (a && (a.masters.join(' ') !== v.masters.join(' ') || a.longhands.join(' ') !== (v.longhands || []).join(' '))) apBad.push(`관찰된 마스터 · longhand 가 승인 범위와 다름: ${v.fp}`) }
  if (apBad.length) problems.push(`승인 예외 기록 오류 ${apBad.length}건:\n` + apBad.map(x => '  ! ' + x).join('\n'));
  const added = merged.filter(v => !known.has(v.fp) && !approved.has(v.fp)), resolved = [...known].filter(fp => !obs.has(fp)), unusedApproved = [...approved.keys()].filter(fp => !obs.has(fp));
  if (unusedApproved.length) problems.push(`승인 예외가 더 관찰되지 않는다 ${unusedApproved.length}건 — 목록에서 지울 것:\n` + unusedApproved.map(fp => '  - ' + fp).join('\n'));
  if (added.length) problems.push(`기준선에 없는 새 위반 ${added.length}건:\n` + added.map(v => `  + ${v.fp}  (${v.type}, ${v.masters.join(' ')}, ${v.seen.slice(0, 3).join(' ')}${v.seen.length > 3 ? ' 외 ' + (v.seen.length - 3) : ''})`).join('\n'));
  if (resolved.length) problems.push(`기준선에 있지만 더 관찰되지 않는 위반 ${resolved.length}건 — --update-baseline 으로 기준선을 줄여 커밋할 것:\n` + resolved.map(fp => '  - ' + fp).join('\n'));
  if (base) {
    /* 키 이관(keyMigrations): 같은 위반이 표기만 바뀐 경우(literal→같은 값 토큰 · 파일 위치 이동) 또는 같은 요소 · 속성에서 화면 규칙 승자만 옮겨 간 경우.
       from 은 base 기준선에 있어야 하고, 같은 속성이어야 하며, 사유가 있어야 한다. from 하나는 to 하나에만 쓴다(1:1) — 개수는 늘 수 없다. */
    const b = new Set((base.violations || []).map(v => v.fp)), prop = fp => (String(fp).split(' | ')[3] || '').trim(), used = new Set(), mig = new Map(), bad = [];
    for (const m of baseline.keyMigrations || []) {
      const bv = (base.violations || []).find(v => v.fp === (m && m.from)), kv = (baseline.violations || []).find(v => v.fp === (m && m.to)), same = (x, y) => (x || []).join(' ') === (y || []).join(' ');
      const why = !m || !m.from || !m.to ? '형식' : !String(m.reason || m.why || '').trim() ? '사유 없음' : !b.has(m.from) ? 'from 이 base 기준선에 없음' : mig.has(m.to) ? 'to 중복(1:1 아님)' : used.has(m.from) ? 'from 중복(1:1 아님)' : prop(m.from) !== prop(m.to) ? '속성이 다름' : b.has(m.to) ? 'to 가 이미 base 에 있음' : !known.has(m.to) ? 'to 가 기준선에 없음' : known.has(m.from) || obs.has(m.from) ? 'from 이 아직 남아 있음(이관이 아니라 추가)' : !same(bv && bv.masters, kv && kv.masters) ? '마스터 범위가 다름' : !same(bv && bv.longhands, kv && kv.longhands) ? 'longhand 범위가 다름' : '';
      if (why) { bad.push(`${why}: ${m && m.from} → ${m && m.to}`); continue }
      used.add(m.from); mig.set(m.to, m.from);
    }
    if (bad.length) problems.push(`키 이관 기록 오류 ${bad.length}건:\n` + bad.map(x => '  ! ' + x).join('\n'));
    const grown = [...known].filter(fp => !b.has(fp) && !mig.has(fp) && !approved.has(fp));
    if (grown.length) problems.push(`기준선이 병합 대상(base)보다 늘었다 ${grown.length}건:\n` + grown.map(fp => '  + ' + fp).join('\n'));
  }
  if (opt.strict && merged.length) problems.push(`--strict: 위반 ${merged.length}건이 남아 있다`);
  return { problems, merged, added, resolved, approved: [...approved.keys()].filter(fp => obs.has(fp)) };
}

const tally = merged => { const t = { consumer: 0, inline: 0, files: {} }; for (const v of merged) { t[v.type]++; const f = v.fp.split(' | ')[0]; t.files[f] = (t.files[f] || 0) + 1 } return t; };

/* ── 자체 검사: 작은 fixture 페이지를 실제 브라우저로 열어 승자 계산이 맞는지 본다 ── */
async function selfTest() {
  let chromium; try { ({ chromium } = require('playwright')) } catch (e) { console.log('FAIL: playwright 를 찾지 못했다(NODE_PATH) — 미실행은 통과가 아니다'); return false }
  const dir = path.join(__dirname, 'fixtures/dynamic'), MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8' };
  const srv = await new Promise(r => { const s = http.createServer((q, res) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end() } res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); res.end(fs.readFileSync(f)) }).listen(0, '127.0.0.1', () => r(s)) });
  const b = await chromium.launch(); let ok = true; const check = (name, cond, extra) => { console.log((cond ? 'PASS' : 'FAIL') + ': ' + name + (cond || !extra ? '' : ' — ' + extra)); if (!cond) ok = false };
  try {
    const p = await b.newPage(), s = await attach(p); await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await p.waitForFunction(() => document.fonts.status === 'loaded');
    const masters = ['cine-btn', 'cine-dialog-footer', 'cine-label-row'], run = async () => { const r = await collect(s, masters); return { r, fps: r.violations.map(v => v.fp).sort() } };
    const { r, fps } = await run(), has = re => fps.some(f => re.test(f)), none = re => !fps.some(f => re.test(f));
    check('보이는 마스터 요소를 검사한다', r.inspected >= 8 && !r.truncated, 'inspected ' + r.inspected);
    check('마스터만 결정하는 요소는 위반 0', none(/#clean|\.clean/));
    check('레거시 규칙(선택자에 마스터 클래스 없음)이 이기면 위반', has(/^app\.css \| - \| \.legacy-footer button \| padding \| 9px 3px$/));
    check('명시도는 낮지만 !important 로 이기면 위반', has(/^app\.css \| - \| \.imp button \| font-size \| 13px!important$/));
    check('inline style 이 결정하면 위반(숫자는 N)', has(/^inline \| - \| button\.cine-btn \| gap \| Npx$/));
    check('@media 안의 화면 규칙이 이기면 @media 와 함께 적는다', has(/^app\.css \| @media [^|]*min-width[^|]* \| \.wide \.cine-label-row \| letter-spacing \| 1px$/));
    check('index.html <style> 규칙이 이기면 위반', has(/^index\.html<style> \| - \| \.inpage \.cine-btn \| line-height \| 31px$/));
    check('화면 규칙이 있어도 마스터가 이기면 위반 아님', none(/\.loses/));
    check('구조값(0 · auto)만 선언한 화면 규칙은 위반 아님', none(/\.structural/));
    check('보이지 않는 요소는 세지 않는다', none(/\.hidden-host/));
    check('버튼이 아니면 height 는 소유 속성이 아니다', none(/\.cine-label-row \| height/));
    check('버튼의 height · border-radius 는 소유 속성이다', has(/^app\.css \| - \| \.geo \.cine-btn \| height \| 33px$/) && has(/^app\.css \| - \| \.geo \.cine-btn \| border-radius \| 3px$/));
    check('shadow root 안의 마스터 요소도 검사한다', has(/\.in-shadow \.cine-btn \| padding \| 7px$/));
    check('위반 총수가 기대와 같다(8건)', fps.length === 8, fps.join('\n'));
    /* 판정 규칙 */
    const scr = [{ key: 'fx@1280', ...r }], bl = { violations: fps.map(fp => ({ fp })) };
    check('기준선과 같으면 통과', judge(scr, bl, bl).problems.length === 0);
    check('새 위반이 생기면 실패', judge(scr, { violations: bl.violations.slice(1) }, null).problems.some(x => /새 위반 1건/.test(x)));
    check('기준선 항목이 더 관찰되지 않으면 실패', judge(scr, { violations: bl.violations.concat([{ fp: 'x | - | .gone | gap | 1px' }]) }, null).problems.some(x => /더 관찰되지 않는/.test(x)));
    check('기준선이 base 보다 늘면 실패', judge(scr, bl, { violations: bl.violations.slice(1) }).problems.some(x => /base\)보다 늘었다/.test(x)));
    { const f0 = bl.violations[0].fp, t0 = f0.replace(/ \| ([^|]+)$/, ' | var(--x-same)'), b0 = { violations: bl.violations }, m0 = { violations: [{ fp: t0 }].concat(bl.violations.slice(1)) };
      const scr0 = [{ key: 'fx@1280', ...r, violations: r.violations.map(v => v.fp === f0 ? { ...v, fp: t0 } : v) }];
      check('키 이관(사유 · base 의 from · 같은 속성)은 기준선 증가로 세지 않는다', judge(scr0, { ...m0, keyMigrations: [{ from: f0, to: t0, reason: '같은 값 토큰' }] }, b0).problems.length === 0);
      check('사유 없는 키 이관은 실패', judge(scr0, { ...m0, keyMigrations: [{ from: f0, to: t0 }] }, b0).problems.some(x => /키 이관 기록 오류/.test(x)));
      check('키 이관 없이 이름만 바뀌면 기준선 증가로 실패', judge(scr0, m0, b0).problems.some(x => /base\)보다 늘었다/.test(x)));
      { const f1 = bl.violations[1].fp, scr1 = [{ ...scr0[0], violations: scr0[0].violations.filter(v => v.fp !== f1) }], m1 = { violations: m0.violations.filter(v => v.fp !== f1) };
        check('to 하나에 이관 두 개면(1:1 아님) 실패', judge(scr1, { ...m1, keyMigrations: [{ from: f0, to: t0, reason: 'a' }, { from: f1, to: t0, reason: 'b' }] }, b0).problems.some(x => /to 중복/.test(x))); }
      check('from 이 기준선에 그대로 남아 있으면(추가) 실패', judge(scr0, { violations: m0.violations.concat([{ fp: f0 }]), keyMigrations: [{ from: f0, to: t0, reason: 'a' }] }, b0).problems.some(x => /아직 남아/.test(x)));
      const ap = { fp: t0, masters: (r.violations.find(v => v.fp === f0) || {}).masters || [], longhands: (r.violations.find(v => v.fp === f0) || {}).longhands || [], reason: '승인', approvalRef: 'https://github.com/o/r/issues/9#issuecomment-1', followUp: '후속' };
      check('승인 예외(링크 · 사유 · 후속 · 범위)는 새 위반으로 세지 않고, --strict 는 그대로 실패', judge(scr0, { violations: bl.violations.slice(1), approvedAdditions: [ap] }, b0).problems.length === 0 && judge(scr0, { violations: bl.violations.slice(1), approvedAdditions: [ap] }, b0, { strict: true }).problems.some(x => /--strict/.test(x)));
      check('승인 댓글 링크 없는 승인 예외는 실패', judge(scr0, { violations: bl.violations.slice(1), approvedAdditions: [{ ...ap, approvalRef: '' }] }, b0).problems.some(x => /승인 예외 기록 오류/.test(x)));
      check('from 하나를 두 번 쓰면(1:1 아님) 실패', judge(scr0, { violations: m0.violations.concat([{ fp: t0 + 'b' }]), keyMigrations: [{ from: f0, to: t0, reason: 'a' }, { from: f0, to: t0 + 'b', reason: 'b' }] }, b0).problems.some(x => /1:1/.test(x))); }
    check('관찰 화면 0개면 실패', judge([], { violations: [] }, null).problems.some(x => /0개/.test(x)));
    check('수집 오류가 있으면 실패', judge([{ key: 'a@1', error: 'boom', violations: [] }], { violations: [] }, null).problems.some(x => /수집 오류/.test(x)));
    check('잘린 화면이 있으면 실패', judge([{ key: 'a@1', inspected: 5, truncated: true, violations: [] }], { violations: [] }, null).problems.some(x => /잘린/.test(x)));
    check('--strict 는 위반이 남아 있으면 실패', judge(scr, bl, bl, { strict: true }).problems.some(x => /--strict/.test(x)));
    /* 승자 계산 검증: 승자 선언을 실제로 바꾸면 계산값이 따라 바뀐다(마스터 변경 전파) */
    const prop = await p.evaluate(() => { const el = document.querySelector('#clean'), before = getComputedStyle(el).paddingLeft; const sheet = [...document.styleSheets].find(x => /components\/master\.css$/.test(x.href)), rule = [...sheet.cssRules].find(x => x.selectorText === '.cine-btn'); const old = rule.style.getPropertyValue('padding'); rule.style.setProperty('padding', '0 37px'); const mid = getComputedStyle(el).paddingLeft, loser = getComputedStyle(document.querySelector('.legacy-footer .cine-btn')).paddingLeft; rule.style.setProperty('padding', old); return { before, mid, after: getComputedStyle(el).paddingLeft, loser } });
    check('마스터 규칙을 바꾸면 마스터가 승자인 요소에 전파되고, 되돌리면 원래 값', prop.mid === '37px' && prop.before === prop.after && prop.before !== '37px', JSON.stringify(prop));
    check('화면 규칙이 승자인 요소에는 마스터 변경이 전파되지 않는다(= 위반의 실제 피해)', prop.loser === '3px', JSON.stringify(prop));
  } catch (e) { console.log('FAIL: 자체 검사 실행 오류 — ' + e.message); ok = false } finally { await b.close(); srv.close() }
  return ok;
}

if (require.main === module) (async () => {
  const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null }, fail = m => { console.log('FAIL: ' + m); process.exit(1) };
  if (argv.includes('--self-test')) { const ok = await selfTest(); console.log(ok ? '\n자체 검사 통과' : '\n자체 검사 실패'); process.exit(ok ? 0 : 1) }
  const from = opt('--from'), root = path.join(__dirname, '../..'), blPath = path.join(root, BASELINE);
  if (!from || !fs.existsSync(from)) fail('--from <수집 결과 폴더> 가 필요하다(g4-screen-run 을 DS_DYNAMIC_DIR 과 함께 실행) — 미실행은 통과가 아니다');
  const files = fs.readdirSync(from).filter(f => f.endsWith('.json')); if (!files.length) fail('수집 결과가 없다: ' + from);
  let screens = []; for (const f of files) { const j = JSON.parse(fs.readFileSync(path.join(from, f), 'utf8')); screens = screens.concat(j.screens || []) }
  const seenKey = new Map(); for (const s of screens) if (!seenKey.has(s.key)) seenKey.set(s.key, s); screens = [...seenKey.values()];
  if (argv.includes('--update-baseline')) {
    const merged = merge(screens), bad = screens.filter(s => s.error || s.truncated); if (bad.length) fail('수집 오류 · 잘림이 있는 결과로는 기준선을 만들 수 없다: ' + bad.map(s => s.key).join(', '));
    fs.writeFileSync(blPath, JSON.stringify({ note: '22-4 공통 소유권 동적 검사 기준선 — 실제 화면에서 마스터 밖 규칙 · inline style 이 마스터 요소의 간격 · 타이포 · 버튼 규격을 최종 결정하는 곳. 합격 목록이 아니라 남은 빚이다. 줄어드는 방향으로만 고친다.', screens: screens.length, tally: tally(merged), violations: merged.map(v => ({ fp: v.fp, type: v.type, masters: v.masters.sort(), longhands: v.longhands.sort(), seen: v.seen.length })) }, null, 1) + '\n');
    console.log(`기준선 갱신: 위반 ${merged.length}건 (화면 ${screens.length}개)`); process.exit(0);
  }
  if (!fs.existsSync(blPath)) fail('기준선 파일이 없다: ' + BASELINE);
  const baseline = JSON.parse(fs.readFileSync(blPath, 'utf8')); let base = null; const baseRef = opt('--base-ref');
  if (baseRef) { const { spawnSync } = require('child_process'), git = a => spawnSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); if (git(['rev-parse', '--verify', baseRef + '^{commit}']).status !== 0) fail('base ref를 찾지 못했다: ' + baseRef); const s = git(['show', baseRef + ':' + BASELINE]); if (s.status === 0) base = JSON.parse(s.stdout); else console.log('base 에 기준선 파일이 없다 — 첫 도입으로 본다(기준선 전체는 검수자가 근거와 대조할 것)') }
  const res = judge(screens, baseline, base, { strict: argv.includes('--strict') }), t = tally(res.merged);
  if (argv.includes('--json')) console.log(JSON.stringify({ screens: screens.length, tally: t, added: res.added.map(v => v.fp), resolved: res.resolved, problems: res.problems }, null, 1));
  else { console.log(`공통 소유권 동적 검사: 화면 ${screens.length}개, 검사한 마스터 요소 ${screens.reduce((a, s) => a + (s.inspected || 0), 0)}개, 위반 ${res.merged.length}건 (화면 규칙 ${t.consumer} · inline ${t.inline}), 기준선 ${(baseline.violations || []).length}건 · 승인 예외 ${res.approved.length}건${res.approved.length ? ':\n' + res.approved.map(fp => '  ~ ' + fp).join('\n') : ''}`); for (const [f, n] of Object.entries(t.files).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${f}`) }
  /* GitHub Actions 에서는 결과를 주석(annotation)으로도 남긴다 — 로그를 못 읽는 검수자도 check-run 주석으로 원인을 볼 수 있게. 한 단계에 10개까지만 보이므로 앞의 것만. */
  const gha = process.env.GITHUB_ACTIONS === 'true', esc = m => String(m).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A'), note = (lvl, m) => { if (gha) console.log(`::${lvl} title=ds-gate-dynamic::${esc(m)}`) };
  note('notice', `화면 ${screens.length} · 요소 ${screens.reduce((a, s) => a + (s.inspected || 0), 0)} · 위반 ${res.merged.length} (기준선 ${(baseline.violations || []).length}) · 새 위반 ${res.added.length} · 사라진 기준선 ${res.resolved.length}`);
  if (res.problems.length) { for (const p of res.problems) console.log('\nFAIL: ' + p); for (const v of res.added.slice(0, 5)) note('error', '새 위반: ' + v.fp + ' (' + v.seen.slice(0, 2).join(' ') + ')'); for (const fp of res.resolved.slice(0, 3)) note('error', '기준선에 있지만 관찰 안 됨: ' + fp); for (const p of res.problems.filter(x => !/^기준선에 (없는|있지만)/.test(x)).slice(0, 2)) note('error', p.slice(0, 600)); process.exit(1) }
  console.log('\nPASS(기준선 대비): 새 위반 0. 기준선은 남은 빚이지 합격이 아니다.');
})();

module.exports = { attach, collect, merge, judge, tally, selfTest, declsOf, winners, BASELINE, MAX_ELEMENTS };
