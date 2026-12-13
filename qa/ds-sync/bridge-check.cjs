#!/usr/bin/env node
/*
 * 22-4: 공통 컴포넌트 파일 안의 "화면 전용 다리(bridge)" 검사
 *
 * 왜 필요한가
 *   소유권 정적 검사(ownership-check.cjs)는 ui545/components/ 안을 소유자로 본다. 그래서 화면 전용 규칙을
 *   (`#qa127map` · `body.inhall` · `!important` 그대로) 컴포넌트 파일로 **옮기기만** 해도 위반이 0 으로 세어진다.
 *   그것은 해소가 아니라 이관이다. 이 검사는 컴포넌트 파일 안에 남아 있는 그런 규칙을 따로 세어
 *   **늘어나지 못하게** 하고 **줄어드는 것을 추적**한다. (이슈 #9 7593351754 제안 · 7593439382 ChatGPT 승인)
 *
 * 무엇을 세는가 — 소유자 CSS(ui545/components/*.css)의 규칙 가운데
 *   · 선택자에 화면 ID(`#이름`)가 있거나            → kind: id
 *   · 선택자에 body 상태(`body.inhall`, `body[data-…]`)가 있거나  → kind: body-state
 *   · 선언에 `!important` 가 붙었고                  → kind: important
 *   그 선언이 **실제 규격**(간격 · 타이포 · 크기 · 위치 · 격자 · 배치 구조(display · flex · 정렬) · 규격용 custom property `--*`)인 것.
 *
 * 세지 않는 것(정상 마스터 문법)
 *   variant · state(`[data-size="xlarge"]`, `:disabled`, `:hover`, `[aria-pressed="true"]`), `@media`,
 *   앱 범위(`html.ui545 …`, 앱 루트 `#ui545 …`), 상태 없는 `body …`, 속성 값 안의 `#`(`[href="#top"]`), 규격이 아닌 선언(색 · 그림자 등).
 *
 * 통과 기준(fail closed)
 *   기준선(bridge-baseline.json)에 없는 새 항목 0 / 기준선 항목이 사라졌으면 기준선을 줄여 커밋 /
 *   기준선이 병합 대상(base)보다 늘면 실패 / 소유자 CSS 를 못 읽으면 실패 / --strict 는 0건(최종 목표).
 *   기준선은 "아직 남은 다리" 목록이지 합격이 아니다.
 *
 * 사용: node qa/ds-sync/bridge-check.cjs [저장소] [--base-ref <git ref>] [--strict] [--update-baseline] [--self-test] [--json]
 */
'use strict';
const fs = require('fs'), path = require('path');
const O = require('./ownership-check.cjs');

const BASELINE = 'qa/ds-sync/bridge-baseline.json';
const OWNER_DIR = 'ui545/components/';
const SPEC = /^(gap|row-gap|column-gap|padding(-[a-z-]+)?|margin(-[a-z-]+)?|font|font-family|font-size|font-weight|line-height|letter-spacing|width|min-width|max-width|height|min-height|max-height|inline-size|block-size|border-radius|border-(top|bottom|start|end)-(left|right|start|end)-radius|inset(-[a-z-]+)?|top|right|bottom|left|transform|grid-template-columns|grid-template-rows|grid-template-areas|grid-template|grid-auto-rows|grid-auto-columns|grid-auto-flow|grid-column|grid-row|grid-area|grid|flex|flex-basis|flex-grow|flex-shrink|flex-direction|flex-wrap|flex-flow|display|position|align-items|align-self|align-content|justify-content|justify-items|justify-self|place-items|place-content|place-self|order|aspect-ratio|box-sizing|overflow|overflow-x|overflow-y)$/;
/* 규격을 바꾸는 통로인 custom property(--cine-dock-width 등)도 센다 — 값 대신 변수를 덮어 규격을 바꾸는 우회를 막는다(ChatGPT 7594038237). */
const isSpec = prop => SPEC.test(prop) || prop.startsWith('--');

/* 앱 전체를 감싸는 루트 ID 는 화면 ID 가 아니다(`html.ui545` 와 같은 앱 범위). 여기에 화면 ID 를 추가해 검사를 피하지 않는다. */
const APP_ROOT_IDS = new Set(['ui545']);
/* 선택자에서 [속성] 안의 내용을 지운 뒤 본다 — `[href="#top"]` 의 # 는 ID 가 아니다. */
const bare = sel => { let out = '', d = 0; for (const ch of sel) { if (ch === '[') d++; else if (ch === ']') { d--; continue } if (d === 0) out += ch } return out };
function kindsOfSelector(sel) {
  const s = bare(sel), kinds = [];
  if ([...s.matchAll(/#(-?[_a-zA-Z][\w-]*)/g)].some(m => !APP_ROOT_IDS.has(m[1]))) kinds.push('id');
  /* body.상태 · body[속성] · body:is(.상태) · body:where(…) · body:not(…) · body:has(…) 모두 body 상태다 */
  if (/(^|[\s>+~(,])body(\.[-_a-zA-Z][\w-]*|:[a-zA-Z-]+\()/.test(s) || /(^|[\s>+~(,])body\[/.test(sel)) kinds.push('body-state');
  return kinds;
}
const splitSelectors = sel => { const parts = []; let buf = '', d = 0; for (const ch of sel) { if (ch === '(' || ch === '[') d++; else if (ch === ')' || ch === ']') d--; if (ch === ',' && d === 0) { parts.push(buf.trim()); buf = '' } else buf += ch } if (buf.trim()) parts.push(buf.trim()); return parts };

/* files = [{name, css}] → [{key, file, at, selector, prop, value, kinds}] */
function analyze(files) {
  const out = [];
  for (const f of files) for (const r of O.parseRules(f.css)) for (const sel of splitSelectors(r.selector)) {
    const sk = kindsOfSelector(sel);
    for (const d of r.decls) {
      if (!isSpec(d.prop)) continue;
      const kinds = sk.slice(); if (/!\s*important\s*$/i.test(d.value)) kinds.push('important');
      if (!kinds.length) continue;
      const value = d.value.replace(/\s*!\s*important\s*$/i, '!important');
      out.push({ key: [f.name, r.at || '-', sel, d.prop, value].join(' | '), file: f.name, selector: sel, prop: d.prop, value, kinds });
    }
  }
  return out;
}
const tally = items => { const t = { total: 0, byKind: { id: 0, 'body-state': 0, important: 0 }, byFile: {} }, seen = new Set(); for (const v of items) { if (seen.has(v.key)) continue; seen.add(v.key); t.total++; for (const k of v.kinds) t.byKind[k]++; t.byFile[v.file] = (t.byFile[v.file] || 0) + 1 } return t };

function loadOwners(root) {
  const dir = path.join(root, OWNER_DIR); if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.css')).sort().map(f => ({ name: OWNER_DIR + f, css: fs.readFileSync(path.join(dir, f), 'utf8') }));
}
function coverageProblems(files) { const p = []; if (files.length < 8) p.push('소유자 CSS 가 너무 적다: ' + files.length); for (const f of files) if (/\{/.test(f.css) && !O.parseRules(f.css).length) p.push('규칙을 하나도 파싱하지 못했다: ' + f.name); return p }

/* 판정. baseline = {keys:[…]}, base = 병합 대상의 기준선 키 배열(없으면 null — 첫 도입) */
function judge(items, baseline, base, opt = {}) {
  const problems = [], now = [...new Set(items.map(v => v.key))], known = new Set(baseline.keys || []), nowSet = new Set(now);
  const added = now.filter(k => !known.has(k)), resolved = [...known].filter(k => !nowSet.has(k));
  if (added.length) problems.push(`기준선에 없는 새 bridge ${added.length}건(컴포넌트 파일에 화면 ID · body 상태 · !important 규격 선언을 새로 넣지 않는다):\n` + added.map(k => '  + ' + k).join('\n'));
  if (resolved.length) problems.push(`기준선보다 ${resolved.length}건 줄었다 — --update-baseline 으로 기준선을 줄여 커밋할 것:\n` + resolved.map(k => '  - ' + k).join('\n'));
  if (base) { const B = new Set(base);
    /* 키 이관: 같은 선언에서 !important 만 뺀 경우만 인정(줄어드는 방향). from 은 base 에 있고 기준선 · 현재 트리에 없어야 하며, to 하나에 하나, 사유 필수 */
    const mig = new Set(), bad = [];
    for (const m of baseline.keyMigrations || []) { const why = !m || !m.from || !m.to ? '형식' : !String(m.why || m.reason || '').trim() ? '사유 없음' : !B.has(m.from) ? 'from 이 base 에 없음' : m.to !== String(m.from).replace(/\s*!important$/, '') || m.to === m.from ? '!important 제거 외의 변경' : known.has(m.from) || nowSet.has(m.from) ? 'from 이 아직 남아 있음' : !known.has(m.to) ? 'to 가 기준선에 없음' : mig.has(m.to) ? 'to 중복' : ''; if (why) bad.push(why + ': ' + (m && m.from)); else mig.add(m.to) }
    if (bad.length) problems.push(`키 이관 기록 오류 ${bad.length}건:\n` + bad.map(x => '  ! ' + x).join('\n'));
    const grown = [...known].filter(k => !B.has(k) && !mig.has(k)); if (grown.length) problems.push(`기준선이 병합 대상(base)보다 ${grown.length}건 늘었다(줄어드는 방향으로만):\n` + grown.map(k => '  ^ ' + k).join('\n')) }
  if (opt.strict && now.length) problems.push(`--strict: bridge ${now.length}건이 남아 있다`);
  return { problems, added, resolved, now };
}

function selfTest() {
  const dir = path.join(__dirname, 'fixtures/bridge'), read = f => ({ name: OWNER_DIR + f, css: fs.readFileSync(path.join(dir, f), 'utf8') });
  let ok = true; const check = (name, cond, extra) => { console.log((cond ? 'PASS' : 'FAIL') + ': ' + name + (cond || !extra ? '' : ' — ' + extra)); if (!cond) ok = false };
  const good = analyze([read('master-ok.css')]), bad = analyze([read('master-bridge.css')]), keys = bad.map(v => v.key), has = re => keys.some(k => re.test(k));
  check('정상 마스터 문법(variant · state · @media · 앱 범위 html.ui545 · 앱 루트 #ui545 · 속성 값의 #)은 0건', good.length === 0, good.map(v => v.key).join('\n'));
  check('화면 ID 선택자의 규격 선언을 센다', has(/#qa127map\.cine-dialog-frame \| padding \| /) && bad.find(v => /#qa127map\.cine-dialog-frame \| padding/.test(v.key)).kinds.includes('id'));
  check('body 상태 선택자의 규격 선언을 센다', bad.some(v => v.kinds.includes('body-state') && /body\.inhall \.cine-seat-cell \| height \| 24px$/.test(v.key)));
  check('body[속성] 도 body 상태로 센다', bad.some(v => v.kinds.includes('body-state') && /body\[data-zone="hall"\] \.cine-dock \| gap/.test(v.key)));
  check('!important 가 붙은 규격 선언을 센다(선택자는 정상이어도)', bad.some(v => v.kinds.length === 1 && v.kinds[0] === 'important' && /\.cine-btn \| min-height \| 40px!important$/.test(v.key)));
  check('ID + !important 는 두 종류로 함께 적는다', bad.some(v => v.kinds.includes('id') && v.kinds.includes('important') && /\| margin \| 0!important$/.test(v.key)));
  check('같은 규칙의 규격이 아닌 선언(색 · 배경 · 투명도)은 세지 않는다', !has(/\| (color|background|opacity) \|/));
  check('!important 가 붙어도 규격이 아니면 세지 않는다', !has(/\| color \| .*!important/));
  check('선택자 목록은 선택자마다 따로 본다(정상 선택자는 제외)', has(/#legacy-pop \.cine-label-row \| gap/) && !has(/\| \.cine-label-row\[data-layout="stacked"\] \| gap/));
  check('앱 루트 #ui545 뒤에 화면 ID 가 또 있으면 센다', kindsOfSelector('#ui545 #qa127map .cine-x').includes('id') && !kindsOfSelector('#ui545 .vc-hud .cine-hud-item').includes('id'));
  check('body:is(.상태) · body:where(…) · body:not(…) 우회도 body 상태로 센다', ['body:is(.inhall) .cine-x', 'html.ui545 body:where(.inhall) .cine-x', 'body:not(.lobby) .cine-x', 'body:has(.open) .cine-x'].every(x => kindsOfSelector(x).includes('body-state')) && !kindsOfSelector('body .cine-x').length && !kindsOfSelector('.nobody.inhall .cine-x').length);
  check('배치 구조 선언(display · flex-direction · 정렬)도 센다', bad.some(v => /body:is\(\.inhall\) \.cine-dock \| display \| grid$/.test(v.key)) && bad.some(v => /\| flex-direction \| column$/.test(v.key)) && bad.some(v => /\| align-items \| center$/.test(v.key)));
  check('규격용 custom property 를 덮는 것도 센다', bad.some(v => /#qa-hall \.cine-dock \| --cine-dock-width \| 302px$/.test(v.key)) && bad.some(v => v.kinds.join() === 'important' && /\.cine-dock \| --cine-dock-gap \| 8px!important$/.test(v.key)));
  check('정상 선택자의 custom property 정의는 세지 않는다', !good.length);
  check('@media 안의 bridge 는 @media 와 함께 적는다', has(/\| @media [^|]*max-width[^|]* \| #qa127map \.cine-seat-cell \| font-size \| 9px$/));
  check('bridge 총수가 기대와 같다(14건)', keys.length === 14, keys.join('\n'));
  const bl = { keys };
  check('기준선과 같으면 통과', judge(bad, bl, keys).problems.length === 0);
  check('새 bridge 가 생기면 실패', judge(bad, { keys: keys.slice(1) }, null).problems.some(p => /새 bridge 1건/.test(p)));
  check('bridge 가 줄었는데 기준선을 안 줄이면 실패', judge(bad.slice(1).filter(v => v.key !== keys[0]), bl, keys).problems.some(p => /줄었다/.test(p)));
  check('기준선이 base 보다 늘면 실패', judge(bad, bl, keys.slice(1)).problems.some(p => /base\)보다 1건 늘었다/.test(p)));
  { const k0 = keys.find(k => /!important$/.test(k)); if (k0) { const t0 = k0.replace(/\s*!important$/, ''), it0 = bad.map(v => v.key === k0 ? { ...v, key: t0 } : v), bl0 = { keys: keys.map(k => k === k0 ? t0 : k) };
    check('!important 만 뺀 키 이관(사유)은 base 증가로 세지 않는다', judge(it0, { ...bl0, keyMigrations: [{ from: k0, to: t0, why: '!important 제거' }] }, keys).problems.length === 0);
    check('키 이관 없이 바뀌면 base 증가로 실패', judge(it0, bl0, keys).problems.some(p => /base\)보다 1건 늘었다/.test(p)));
    check('!important 제거가 아닌 키 이관은 실패', judge(it0.map(v => v.key === t0 ? { ...v, key: t0 + 'x' } : v), { keys: bl0.keys.map(k => k === t0 ? t0 + 'x' : k), keyMigrations: [{ from: k0, to: t0 + 'x', why: 'x' }] }, keys).problems.some(p => /키 이관 기록 오류/.test(p))); } else check('fixture 에 !important 키가 있다', false); }
  check('base 에 기준선이 없으면(첫 도입) 증가 비교를 건너뛴다', judge(bad, bl, null).problems.length === 0);
  check('--strict 는 bridge 가 남아 있으면 실패', judge(bad, bl, keys, { strict: true }).problems.some(p => /--strict/.test(p)));
  check('소유자 CSS 가 너무 적으면 실패(못 읽은 것은 통과가 아니다)', coverageProblems([read('master-ok.css')]).length > 0);
  return ok;
}

if (require.main === module) {
  const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null }, fail = m => { console.log('FAIL: ' + m); process.exit(1) };
  if (argv.includes('--self-test')) { const ok = selfTest(); console.log(ok ? '\n자체 검사 통과' : '\n자체 검사 실패'); process.exit(ok ? 0 : 1) }
  const baseRef = opt('--base-ref'), root = path.resolve(argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--base-ref') || path.join(__dirname, '../..')), blPath = path.join(root, BASELINE);
  const files = loadOwners(root), cov = coverageProblems(files); if (cov.length) fail('검사 범위 문제:\n' + cov.map(x => '  ! ' + x).join('\n'));
  const items = analyze(files), t = tally(items);
  if (argv.includes('--update-baseline')) { fs.writeFileSync(blPath, JSON.stringify({ note: '22-4 컴포넌트 파일 안의 화면 전용 다리(bridge) 기준선 — 화면 ID · body 상태 · !important 로 규격을 정하는 선언. 합격 목록이 아니라 남은 빚이다. 줄어드는 방향으로만 고친다.', total: t.total, byKind: t.byKind, byFile: t.byFile, keys: [...new Set(items.map(v => v.key))].sort() }, null, 1) + '\n'); console.log(`기준선 갱신: bridge ${t.total}건`); process.exit(0) }
  if (!fs.existsSync(blPath)) fail('기준선 파일이 없다(미실행은 실패): ' + BASELINE);
  const baseline = JSON.parse(fs.readFileSync(blPath, 'utf8')); let base = null;
  if (baseRef) { const { spawnSync } = require('child_process'), git = a => spawnSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); if (git(['rev-parse', '--verify', baseRef + '^{commit}']).status !== 0) fail('base ref를 찾지 못했다: ' + baseRef); const s = git(['show', baseRef + ':' + BASELINE]); if (s.status === 0) base = JSON.parse(s.stdout).keys || []; else console.log('base 에 bridge 기준선이 없다 — 첫 도입으로 본다(목록 전체는 검수자가 직접 확인할 것)') }
  const res = judge(items, baseline, base, { strict: argv.includes('--strict') });
  if (argv.includes('--json')) console.log(JSON.stringify({ tally: t, added: res.added, resolved: res.resolved, problems: res.problems }, null, 1));
  else { console.log(`컴포넌트 파일 안의 bridge: ${t.total}건 (화면 ID ${t.byKind.id} · body 상태 ${t.byKind['body-state']} · !important ${t.byKind.important} — 한 선언이 여러 종류에 걸칠 수 있다), 기준선 ${(baseline.keys || []).length}건`); for (const [f, n] of Object.entries(t.byFile).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${f}`) }
  if (res.problems.length) { for (const p of res.problems) console.log('\nFAIL: ' + p); process.exit(1) }
  console.log(`\nPASS(기준선 대비): 새 bridge 0 · 남은 다리 ${t.total}건 — 합격이 아니라 "늘지 않았다"는 뜻이다. 최종 목표는 --strict 0건.`);
}

module.exports = { analyze, judge, tally, loadOwners, coverageProblems, selfTest, kindsOfSelector, BASELINE };
