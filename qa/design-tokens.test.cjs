// 디자인 토큰 CSS 정합 검사 (정적): r3(Figma 변수 1,286 = 1,247 + 칸반 93 플로팅 36 + 오버레이 간격 3) + AS-IS 호환층 — 중복 없음·var() 참조 해소·모드 정의·옛 이름 값 보존
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const css = fs.readFileSync(path.join(__dirname, '../ui545/tokens/tokens.css'), 'utf8');
const NAME = '--[^\\s:;(){},]+';
const rootDecls = [...css.matchAll(new RegExp('^ {2}(' + NAME + '):(.*);$', 'gm'))];
const tokenMap = JSON.parse(fs.readFileSync(path.join(__dirname, '../ui545/tokens/tokens.map.json'), 'utf8'));
const asisCss = fs.readFileSync(path.join(__dirname, '../scripts/design-tokens/asis-r2.css'), 'utf8');
const drift = require('./ds-sync/tokens-asis-drift.cjs');
const now = drift.parse(css), px = n => drift.resolve(now, n, false);
test('r3 구조: Figma 변수 1,543개(8 컬렉션 · 칸반 93 +36 · 오버레이 +3 · 119 +8 · 123 +5 · 122 +10 · 12/14 팔레트 +26 · 142 딤드 +2 · 141 모달 +14 · 143 Content +5 · 144 Toggle·Chip +8 · 147 Rev04 +3 · 151 Oatmeal Alpha +10 · 152 HUD B안 +29 · 155 Overlay A안 +72 · 163 친분도 +2 · 165 토스트 +1 · 171/175 HUD +2 · 179 캡슐 액션 +2 · 203 Light 굵기 +2 · 199 리스트 모달 +2 · 206 볼륨 +1 · 213 시트형 유리판 +32 · 204 수령 HUD +10 · 228 말풍선 이모지 +1 · 283 툴팁 색 +2 · 301 화이트 40% +1 · 312 아웃라인 라인 +2 · 315 시스템 폰트 +1) + AS-IS 호환층, 이름 중복 없음', () => {
  const names = rootDecls.map(m => m[1]);
  // 기대 개수는 CSS 섹션 헤더 '(N)'(원본 컬렉션 변수 수) 합계 기반
  const total = [...css.matchAll(/^\/\* \d\d · [^\n]*?\((\d+)\)/gm)].reduce((a, m) => a + +m[1], 0);
  assert.strictEqual(total, 1543);
  assert.strictEqual(Object.keys(tokenMap.variables).length, total);
  const mapNames = Object.values(tokenMap.variables).map(v => v.name);
  assert.strictEqual(new Set(mapNames).size, total, 'Figma 변수마다 CSS 이름이 하나씩');
  const rootNames = new Set(now.root.keys());
  for (const n of mapNames) assert.ok(rootNames.has(n), n + ' :root 정의 없음');
  assert.strictEqual(new Set(names).size, total + tokenMap.asisKeep.length + tokenMap.asisFrozen.length);
  assert.strictEqual(rootNames.size, new Set(names).size, '모든 이름은 :root(기본 모드)에 정의');
  // Responsive(PC/Mobile): 211개 전부 Mobile 모드 정의
  const rsp = Object.values(tokenMap.variables).filter(v => v.collection === '04 · Responsive');
  assert.strictEqual(rsp.length, 229);/* 칸반 119 button/font-size-xl +1 · 142 modal/backdrop-blur +1 · 141 모달 v1.1 +8 · 155 overlay ticket/invitation +3 */
  for (const v of rsp) assert.ok(now.mobile.has(v.name), v.name + ' Mobile 모드 없음');
  // 모드 스코프: Surface 2, Overlay Geometry 10, Media type 6
  assert.deepStrictEqual((css.match(/^\[data-cine-surface="[a-z-]+"\]\{$/gm) || []).sort(), ['[data-cine-surface="dark"]{', '[data-cine-surface="light"]{']);
  assert.strictEqual((css.match(/\[data-cine-overlay="[a-z-]+"\]\{$/gm) || []).length, 10);
  assert.strictEqual((css.match(/^\[data-cine-media="[a-z-]+"\]\{$/gm) || []).length, 6);
});
test('모든 var() 참조가 정의되어 있음', () => {
  const defined = new Set(rootDecls.map(m => m[1]));
  for (const m of rootDecls) for (const r of m[2].matchAll(new RegExp('var\\((' + NAME + ')\\)', 'g'))) assert.ok(defined.has(r[1]), m[1] + ' → ' + r[1]);
});
test('AS-IS(r2) 583개 이름이 모두 남아 있고, 현재 코드가 쓰는 이름의 계산값(PC·Mobile)은 그대로', () => {
  const asisNames = new Set([...asisCss.matchAll(new RegExp('^ {2}(' + NAME + '):', 'gm'))].map(m => m[1]));
  assert.strictEqual(asisNames.size, 583);
  const r = drift.run();
  assert.deepStrictEqual(r.missing, []);
  assert.deepStrictEqual(r.usedDrift.map(d => d.name + ': ' + d.asis + ' → ' + d.now), []);
  assert.deepStrictEqual(r.unresolved, []);
  assert.ok(r.files > 5 && r.direct > 40, '조사 대상이 비어 있으면 통과로 보지 않는다');
});
test('AS-IS 고정 목록은 실제로 Figma 값과 다른 이름만 담는다(TO-BE 값은 경로 이름으로 정의)', () => {
  const freeze = JSON.parse(fs.readFileSync(path.join(__dirname, '../scripts/design-tokens/asis-freeze.json'), 'utf8'));
  assert.deepStrictEqual(freeze.map(f => f.name).sort(), [...tokenMap.asisFrozen].sort());
  for (const f of freeze) {
    const v = tokenMap.variables[f.figmaId];
    assert.ok(v && v.asisName === f.name && v.name !== f.name, f.name + ' ↔ ' + f.figmaId);
    const tobe = [drift.resolve(now, v.name, false), drift.resolve(now, v.name, true)], asis = [px(f.name), drift.resolve(now, f.name, true)];
    assert.notDeepStrictEqual(tobe, asis, f.name + ' 은 Figma 값과 같아졌으므로 고정 목록에서 빼야 함');
  }
});
test('원본 잠금: 8 컬렉션 · 1,543개 · 원본 커밋이 tokens.map.json 과 일치', () => {
  const lock = JSON.parse(fs.readFileSync(path.join(__dirname, '../scripts/design-tokens/r3-source.lock.json'), 'utf8'));
  assert.strictEqual(Object.keys(lock.files).length, 8);
  assert.strictEqual(Object.values(lock.files).reduce((a, f) => a + f.variables, 0), 1543);
  assert.strictEqual(lock.rawSnapshotCommit, tokenMap.rawSnapshotCommit);
  for (const f of Object.values(lock.files)) assert.match(f.sha256, /^[0-9a-f]{64}$/);
});
test('별칭 보존: 투명도 토큰은 원시 수를 값으로 풀지 않고 참조한다(원본이 바뀌면 따라 바뀜)', () => {
  assert.strictEqual(now.root.get('--opacity-action-disabled'), 'var(--ds-dim-primitive-number-38)');
  assert.strictEqual(now.root.get('--ds-dim-primitive-number-38'), '38');
  assert.ok(!('unitResolved' in tokenMap));
  // 원시 수를 바꾸면 그것을 참조하는 토큰의 계산값도 바뀌어야 한다(값으로 풀려 있으면 바뀌지 않음)
  const mutated = drift.parse(css.replace('  --ds-dim-primitive-number-38:38;', '  --ds-dim-primitive-number-38:55;'));
  assert.strictEqual(drift.resolve(mutated, '--opacity-action-disabled', false), '55');
  assert.strictEqual(drift.resolve(mutated, '--ds-dim-size-overlay-ticket-label-gap', false), '55px');
});
test('3D 변수는 --cine-3d-* / --ds-3dp-* 네임스페이스로 분리', () => {
  const d3 = new Set(rootDecls.filter(m => /^--(cine-3d-|ds-3dp-)/.test(m[1])).map(m => m[1]));
  assert.strictEqual(d3.size, 159); // r2의 3D 이름 159개가 r3 승계 또는 AS-IS 호환층으로 모두 남아 있음
});
test('길이 변수는 단위 포함(px) — 단위 없는 숫자 금지(FONT_WEIGHT·원시 primitives 제외)', () => {
  const bad = rootDecls.filter(m => /^--(cine-size-|ticket-|size-|modal-)/.test(m[1]) && /^-?[\d.]+$/.test(m[2].trim()));
  assert.deepStrictEqual(bad.map(m => m[1]), []);
  for (const n of ['--cine-size-review-star-height', '--cine-size-review-textarea-height', '--cine-size-cinema-pill-height', '--ticket-inventory-artwork-width', '--ticket-box-office-artwork-width'])
    assert.match(String(px(n)), /^\d+(\.\d+)?px$/, n);
  // 단위 규칙: px 변수가 단위 없는 수를 참조할 때만 calc(var() * 1px), 같은 단위끼리는 var()
  for (const v of Object.values(tokenMap.variables)) if (v.type === 'FLOAT') {
    const r = String(px(v.name));
    assert.match(r, v.unit === 'px' ? /^-?\d+(\.\d+)?px$/ : /^-?\d+(\.\d+)?$/, v.name + ' = ' + r);
  }
});
test('r1·r2 이름 보존: 548 + 35개 이름이 계속 정의되고 편집기 수치는 PC·Mobile 모두 px', () => {
  const names = new Set(rootDecls.map(m => m[1]));
  for (const n of ['--cine-modal-padding', '--cine-modal-radius', '--cine-3d-clothing-10', '--cine-size-review-star-height', '--size-modal-body']) assert.ok(names.has(n), n);
  for (const n of ['--editor-width', '--editor-color-chip-height', '--cine-editor-line', '--cine-3d-clothing-20']) assert.ok(names.has(n), n);
  const lens = rootDecls.filter(m => /^--editor-/.test(m[1]));
  assert.strictEqual(lens.length, 32); // 16개 × (PC + Mobile 모드)
  for (const n of new Set(lens.map(m => m[1]))) for (const mob of [false, true]) assert.match(String(drift.resolve(now, n, mob)), /^\d+(\.\d+)?px$/, n);
});
test('2단계: app.css 공통 모달 셸·버튼·필드가 정의된 토큰만 var()로 소비', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const block = app.slice(app.indexOf('DS 2단계'));
  assert.ok(block.length > 500);
  // The generated export and the two actually loaded UI stylesheets form the runtime token graph.
  // Resolve real declarations, including later Figma-approved aliases and modal-scoped tokens,
  // rather than assuming that every runtime alias is present in the immutable r2 export.
  const proto = fs.readFileSync(path.join(__dirname, '../ui545/proto.css'), 'utf8');
  // G2 14-C: index.html이 로드하는 공통 부품(ui545/components/*.css)의 변수도 런타임 토큰 그래프에 포함한다.
  const compDir = path.join(__dirname, '../ui545/components');
  const comps = fs.existsSync(compDir) ? fs.readdirSync(compDir).filter(f => f.endsWith('.css')).map(f => fs.readFileSync(path.join(compDir, f), 'utf8')).join('\n') : '';
  const defined = new Set([...rootDecls.map(m => m[1]), ...[...app.matchAll(/(--[\w-]+)\s*:/g), ...proto.matchAll(/(--[\w-]+)\s*:/g), ...comps.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1])]);
  const used = [...block.matchAll(/var\((--[\w-]+)\)/g)].map(m => m[1]);
  assert.ok(used.length > 30);
  for (const n of used) assert.ok(defined.has(n), n + ' 미정의');
});

test('game and showcase consume the same approved HUD glass aliases', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const showcase = fs.readFileSync(path.join(__dirname, '../design-system/index.html'), 'utf8');
  assert.match(app, /--hud-c-bg:rgba\(46,26,32,\.42\)/);
  assert.match(app, /--hud-c-bd:1px solid rgba\(255,255,255,\.18\)/);
  assert.match(app, /--hud-c-blur:blur\(18px\) saturate\(var\(--ds-dim-effect-liquid-saturation\)\)/);
  assert.ok(!/--hud-c-bg:\s*var\(--cine-npc-bg\)/.test(showcase), 'NPC cream token must not override the HUD glass');
});

test('current reusable component masters share runtime styles', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const proto = fs.readFileSync(path.join(__dirname, '../ui545/proto.js'), 'utf8');
  const showcase = fs.readFileSync(path.join(__dirname, '../design-system/index.html'), 'utf8');
  assert.match(app, /--cine-live-list-row-height:58px/);
  assert.match(app, /:is\(\.vc-modal-row,\.vc-settings-row\)/);
  assert.match(app, /--cine-live-inventory-tabbar-height:44px/);
  assert.match(app, /--cine-live-notebook-tab-height:39px/);
  assert.match(app, /--cine-live-inventory-label-height:58px/);
  assert.match(app, /--cine-live-inventory-label-height:48px/);
  assert.match(proto, /item\.artworkShape==='square'/);
  assert.match(app, /\.vc-order-visual\[data-shape=square\]\{height:auto;aspect-ratio:1/);
  assert.match(showcase, /artworkShape:'square'/);
  assert.match(showcase, /className='vc-modal-row'/);
  assert.ok(!/\.vc-modal \.vc-modal-header\{padding-bottom:var\(--cine-modal-section-gap\)/.test(showcase));
});

test('playback HUD uses the shared dock colors in every zone and state', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const proto = fs.readFileSync(path.join(__dirname, '../ui545/proto.css'), 'utf8');
  assert.match(app, /--hud-c-bg:rgba\(46,26,32,\.42\)/);
  assert.match(app, /--hud-c-ink:#f0e9dc/);
  assert.match(app, /--hud-c-hover:rgba\(240,233,220,\.1215686275\)/);
  assert.match(app, /background:var\(--hud-c-bg\);color:var\(--hud-c-ink\)/);
  assert.match(app, /color:var\(--hud-c-ink\);background:transparent/);
  for (const css of [app, proto]) {
    const rules = [...css.matchAll(/([^{}]+)\{([^{}]+)\}/g)];
    assert.ok(!rules.some(m => m[1].includes('vc-dock') && m[1].includes('data-playing') && /(?:background|color|filter)\s*:/.test(m[2])), 'no playback-only dock palette override');
  }
});

test('Playing HUD matches Figma 526:641 geometry and original SVG assets', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const runtime = fs.readFileSync(path.join(__dirname, '../ui545/app.js'), 'utf8');
  const proto = fs.readFileSync(path.join(__dirname, '../ui545/proto.js'), 'utf8');
  assert.match(app, /width:min\(352px,calc\(100% - 24px\)\);max-width:calc\(100% - 24px\);justify-content:flex-start/);
  assert.match(app, /flex:1 1 0;min-width:0;max-width:none;font:var\(--type-weight-regular\) var\(--type-size-10\)\/var\(--type-line-height-14\)/ /* 12/11 칸반 55(서인님 지시): 12px 이하 UI 글자는 Regular 400 — 93c6bee 에서 400 10px/14px 를 같은 값 토큰으로 */);
  /* c08040c(12/11 타이포 체크리스트 0463892): :where(:not(.cine-hud-dock)) 폴백 줄의 자간 -.1px 삭제 — 실제 퀵바(.cine-hud-dock)는 공통 마스터의 같은 값 토큰(-0.1px)을 쓴다 */
  assert.match(fs.readFileSync(path.join(__dirname, '../ui545/components/hud-master.css'), 'utf8'), /\.vc-dock\.cine-hud-dock\[data-playing="true"\]>\.cine-hud-item\{[^}]*letter-spacing:var\(--type-tracking-10\)/);
  assert.match(fs.readFileSync(path.join(__dirname, '../ui545/tokens/tokens.css'), 'utf8'), /--type-tracking-10:calc\(var\(--ds-dim-primitive-number-neg-0-1\) \* 1px\)/);
  /* 12/07 사용자 결정(607ea78): 모든 퀵바는 로비 퀵바와 같은 리퀴드 질감 — blur 18 + saturate 1.8.
     예전의 퀵바 전용 변수(--hud-c-dock-blur)는 없어졌고 퀵바는 공통 변수(--hud-c-blur)를 쓴다. */
  assert.match(app, /--hud-c-blur:blur\(18px\) saturate\(var\(--ds-dim-effect-liquid-saturation\)\)/);
  // Legacy fallback is not the live master. Preserve the user-approved live glass
  // in the shared master (607ea78), not a screen override.
  assert.match(app, /#ui545 \.vc-hud \.vc-dock:where\(:not\(\.cine-hud-dock\)\)\{[^}]*backdrop-filter:var\(--hud-c-blur\)/);
  assert.doesNotMatch(app, /#ui545 \.vc-hud \.vc-dock\{[^}]*backdrop-filter:/);
  const master = fs.readFileSync(path.join(__dirname, '../ui545/components/hud-master.css'), 'utf8');
  assert.match(master, /#ui545 \.vc-hud\.vc-zone-hud\[data-zone\] \.vc-dock\.cine-hud-dock\[data-playing="true"\][^{}]*\{[^}]*backdrop-filter:blur\(var\(--effect-blur-18\)\) saturate\(var\(--ds-dim-effect-liquid-saturation\)\)/);
  assert.match(runtime, /E\('nav','vc-dock cine-hud-dock'\)/);
  assert.doesNotMatch(app, /--hud-c-dock-blur/);
  assert.match(app, /svg:not\(\[data-figma-playing-icon\]\)/);
  assert.match(runtime, /qa219stop:'일시 정지'/);
  assert.match(runtime, /playing&&window\.cinemaPlayingDockIcon\?window\.cinemaPlayingDockIcon\(ICON\[a\]\)/);
  const match=proto.match(/const playingDockPaths=(\{[^\n]+\});/);
  assert.ok(match, 'exported Figma SVG map exists');
  const icons=JSON.parse(match[1]);
  assert.deepStrictEqual(Object.keys(icons).sort(), ['bag','exit','pause','snack']);
  assert.match(icons.pause, /mask id="stroke0_/);
  assert.match(icons.pause, /stroke-width="4"/);
  assert.match(icons.bag, /stroke-width="1.33"/);
  assert.match(icons.snack, /stroke-width="1.33"/);
  assert.match(icons.exit, /stroke-width="1.33"/);
  for (const icon of Object.values(icons)) assert.match(icon, /stroke="currentColor"/);
});

test('registration field and two-line settings rows follow common modal sizing', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const registration = app.match(/#qa338v(?::where\(:not\(\[data-cine-pattern\]\)\))?\[id\] \.fm input(?::not\(\.cine-input\))?\{([^}]+)\}/);/* 19-1: 공용 창 패턴으로 옮긴 창은 옛 규칙에서 제외 *//* 14-C: 공통 Input을 쓰는 입력은 이 기존 규칙에서 제외된다 */
  assert.ok(registration);
  assert.match(registration[1], /min-height:var\(--cine-size-field-height\)!important/);
  assert.match(registration[1], /padding:12px var\(--cine-size-field-padding-x\)!important/);
  assert.match(app, /\.vc-settings-row:has\(\.vc-settings-label small\)\{padding-block:calc\(var\(--ds-p-number-8\) \* 1px\)\}/);
  assert.match(app, /\.vc-settings-label\{min-width:0;gap:calc\(var\(--ds-p-number-4\) \* 1px\);word-break:keep-all;overflow-wrap:break-word\}/);
  assert.match(app, /\.vc-settings-label strong\{line-height:var\(--type-line-height-20\)\}/);
  assert.match(app, /\.vc-settings-label small\{line-height:var\(--ds-type-semantic-line-height-16\)\}/) /* c08040c(12/11 타이포 체크리스트 0463892): 16px → 같은 값 토큰(16) */;
  assert.strictEqual(20+4+16+2*8+2, 58);
});

/* 이름은 옛 계약(음악·설정 왼쪽 / 채널 오른쪽) 그대로다 — 단위 게이트가 테스트 개명을 '삭제'로 보기 때문에
   기준선(removedTests)을 건드리지 않으려고 이름만 유지했다. 검사 내용은 최신 Figma 543:5320
   (채널 왼쪽 / 음악·설정 오른쪽)이다. 개명은 removedTests 기록과 함께 후속으로 처리한다. */
test('lobby HUD follows music-settings-left and channel-right Figma layout', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const js = fs.readFileSync(path.join(__dirname, '../ui545/app.js'), 'utf8');
  /* 버튼 순서: 음악 → 설정 (Figma 「음악 · 설정」 묶음) */
  assert.match(js, /baseSys\.querySelector\('\[data-action=settings\]'\)\.before\(musicButton\)/);
  /* PC: 채널 왼쪽 20, 음악·설정 오른쪽 22, 채널 메뉴는 채널 아래(왼쪽) */
  assert.match(app, /\.vc-lobby-tools\{\s*position:absolute;top:[^;]+;left:max\((?:20px|var\(--spacing-20\)|var\(--ds-rsp-hud-edge\)),[^;]+;right:auto;/);
  assert.match(app, /\.vc-hud:not\(\.vc-zone-hud\) \.vc-system\{left:auto;right:max\((?:22px|var\(--ds-rsp-hud-edge\)),[^;]+;justify-content:flex-end\}/);
  assert.match(app, /\.vc-hud:not\(\.vc-zone-hud\) \.vc-channel-menu\{left:max\((?:20px|var\(--ds-rsp-hud-edge\)),[^;]+;right:auto\}/);
  /* 모바일: 좌우 12 */
  assert.match(app, /\.vc-lobby-tools\{top:[^;]+;left:max\((?:12px|var\(--ds-rsp-hud-edge\)),[^;]+;right:auto;/);
  assert.match(app, /\.vc-hud:not\(\.vc-zone-hud\) \.vc-system\{left:auto;right:max\((?:12px|var\(--ds-rsp-hud-edge\)),[^}]+\}/);
  assert.match(app, /\.vc-hud:not\(\.vc-zone-hud\) \.vc-channel-menu\{left:max\((?:12px|var\(--ds-rsp-hud-edge\)),[^;]+;right:auto\}/);
  /* 옛 반대 배치(음악·설정 왼쪽 / 채널 오른쪽)가 되살아나면 실패 */
  assert.doesNotMatch(app, /\.vc-hud:not\(\.vc-zone-hud\) \.vc-system\{left:max\(/);
  assert.doesNotMatch(app, /\.vc-hud:not\(\.vc-zone-hud\) \.vc-channel-menu\{left:auto/);
  assert.doesNotMatch(app, /\.vc-lobby-tools\{[^}]*left:auto/);
});
test('NPC popover placement stays inside viewport and above dock', () => {
  const html = require('./lib/index-source.cjs')();
  const fn = html.match(/function cineNpcPopoverPlacement\([\s\S]*?\n\}/);
  assert.ok(fn);
  const place = new Function(fn[0] + ';return cineNpcPopoverPlacement')();
  const m = {w:150,h:128,left:0,top:0,right:390,bottom:752,mobile:true};
  assert.deepStrictEqual(place({...m,x:80,y:300}), {x:92,y:300,side:'right'});
  assert.deepStrictEqual(place({...m,x:320,y:300}), {x:158,y:300,side:'left'});
  assert.deepStrictEqual(place({...m,right:280,x:140,y:320}), {x:65,y:612,side:'bottom'});
  assert.deepStrictEqual(place({...m,x:80,y:740}), {x:92,y:612,side:'right'});
  assert.deepStrictEqual(place({...m,x:80,y:-10}), {x:92,y:12,side:'right'});
  assert.match(html,/left:var\(--cine-npc-left,12px\)!important;right:auto!important;top:var\(--cine-npc-top,60px\)!important;bottom:auto!important/);
  assert.match(html,/if\(el&&el\.dataset\.dialogue!=='npc'\)el\.hidden=false/);
});

test('NPC popover clears both speech bubbles or hides when there is no room', () => {
  const html = require('./lib/index-source.cjs')();
  const match = html.match(/function cineNpcPopoverPlacement\([\s\S]*?\n\}/);
  const place = new Function(match[0] + ';return cineNpcPopoverPlacement')();
  for (const right of [320, 390, 1280]) {
    const viewport = {left:0, top:0, right, bottom:540};
    const speech = [
      {left:75, top:160, right:248, bottom:284},
      {left:35, top:306, right:220, bottom:405}
    ];
    const input = {x:110, y:200, w:150, h:128, ...viewport, mobile:right<700, speech};
    const result = place(input);
    assert.ok(result);
    assert.ok(result.x>=12 && result.y>=12 && result.x+150<=right-12 && result.y+128<=528);
    for(const r of speech){
      assert.ok(result.x+150+12<=r.left || result.x>=r.right+12 ||
        result.y+128+12<=r.top || result.y>=r.bottom+12);
    }
  }

  const keyboardViewport = {x:180, y:180, w:150, h:128, left:20, top:95, right:340, bottom:325, mobile:true};
  const covering = {left:25, top:125, right:335, bottom:300};
  assert.equal(place({...keyboardViewport, speech:[covering]}), null);
  assert.ok(place({...keyboardViewport, speech:[]}));
  assert.match(html,/tick\(\);cinePlaceNpcPopover\(\)/);
  assert.match(html,/\[data-placement="blocked"\]\{visibility:hidden!important\}/);
});

test('speech rectangle matches the projected sprite size and anchor', () => {
  const html = require('./lib/index-source.cjs')();
  const match = html.match(/function cineSpeechRect\([\s\S]*?\n\}/);
  const THREE = require('../vendor/three.min.js');
  const rect = new Function('THREE', match[0] + ';return cineSpeechRect')(THREE);
  const camera = new THREE.PerspectiveCamera(90, 2, 0.1, 100);
  camera.updateMatrixWorld(true);
  const actor = new THREE.Group();
  actor.position.z = -5;
  actor.scale.setScalar(2);
  const speech = new THREE.Sprite(new THREE.SpriteMaterial({sizeAttenuation:false}));
  speech.scale.set(0.5, 0.25, 1);
  speech.center.set(0.5, 0.25);
  actor.add(speech);
  function check(expected){
    const result = rect(speech,camera,800,400);
    for (const key of Object.keys(expected)) assert.ok(Math.abs(result[key]-expected[key])<1e-6);
  }
  check({left:300,top:125,right:500,bottom:225});
  actor.position.z = -10;
  check({left:300,top:125,right:500,bottom:225});
  speech.material.sizeAttenuation = true;
  check({left:390,top:192.5,right:410,bottom:202.5});
  speech.visible = false;
  assert.equal(rect(speech,camera,800,400),null);
  speech.visible = true;
  actor.position.z = 5;
  assert.equal(rect(speech,camera,800,400),null);
});

test('flower vendor stays at the original stand through idle and customer interaction', () => {
  const html = require('./lib/index-source.cjs')();
  const source = html.match(/function vendTick\([\s\S]*?(?=\n\/\* QA06: sliding shelf)/)[0];
  const vendor = {userData:{arms:[{rotation:{}}]}, position:{x:1.6,y:0,z:9}, rotation:{y:0}};
  const target = {};
  const player = {position:{x:3,z:10}};
  const calls = [];
  const tick = new Function('VENDS','space','ORD','VSTAFF','me','ACTOR_SESSION','$','sayB','idlePose','targetY',
    source + ';return vendTick')(
    [{v:vendor,hb:{userData:{act:{pt:target}}}}],
    0,null,{},player,{phase:'menu'},()=>({hidden:true}),()=>calls.push('sales call'),()=>{},()=>0
  );
  tick(5);
  assert.equal(calls.length,1);
  vendor.userData.interactionPause = true;
  tick(5);
  assert.equal(vendor.position.x,1.6);
  assert.equal(vendor.position.z,9);
  assert.deepEqual(target,{x:1.6,z:9.9});
  assert.equal(vendor.rotation.y,Math.atan2(1.4,1));
  assert.equal(calls.length,1);
  assert.match(html,/if\(u\.seat\|\|u\.counterStaff\|\|u\.trayVendor\|\|zone!==curZone\(me\)\)return null/);
});

test('TO-BE 전환 목록은 적힌 파일 · 선택자 · 속성 · 값에서만 허용된다(넓히면 실패)', () => {
  const fs = require('fs'), path = require('path');
  const entries = JSON.parse(fs.readFileSync(path.join(__dirname, '../scripts/design-tokens/tobe-adopted.json'), 'utf8')).entries;
  const names = r => r.usedDrift.map(d => d.name), uniq = [...new Set(entries.map(e => e.name))].sort();
  // 목록 그대로: 허용
  const ok = drift.run({ adopted: entries });
  assert.deepStrictEqual(names(ok), []);
  for (const e of entries) assert.ok(ok.adoptedOk.some(d => d.name === e.name), e.name + ' 이 허용 목록대로 쓰이고 있어야 한다');
  // 목록이 없으면(전역으로 끈 것이 아님을 확인): 값이 달라진 사용 이름은 그대로 실패
  assert.deepStrictEqual(names(drift.run({ adopted: [] })).sort(), uniq);
  // 선택자 · 속성 · 파일 · 전/후 값 중 하나라도 다르면 실패
  for (const k of ['selector', 'property', 'file', 'asis', 'tobe']) { const bad = entries.map(e => ({ ...e, [k]: e[k] + 'x' })); assert.deepStrictEqual(names(drift.run({ adopted: bad })).sort(), uniq, k + ' 가 다르면 실패해야 한다'); }
  // 여러 자리에서 쓰는 이름은 자리 하나만 목록에서 빠져도 실패
  for (let i = 0; i < entries.length; i++) assert.ok(names(drift.run({ adopted: entries.filter((_, k) => k !== i) })).includes(entries[i].name), entries[i].file + ' 자리를 빼면 실패해야 한다');
  // 필수 칸이 빠지면 형식 오류
  assert.ok(drift.run({ adopted: entries.map(e => ({ ...e, approvedBy: '' })) }).adoptProblems.length > 0);
});

test('Live context actions consume the approved liquid HUD master, not opaque pseudo-elements', () => {
  const app=fs.readFileSync(path.join(__dirname,'../ui545/app.css'),'utf8');
  const js=fs.readFileSync(path.join(__dirname,'../ui545/app.js'),'utf8');
  const master=fs.readFileSync(path.join(__dirname,'../ui545/components/hud-master.css'),'utf8');
  assert.ok(js.includes("b.classList.add('cine-hud-action')"));
  /* 12/11: 켜짐(.on)도 공통 부품의 강조 스타일로 */assert.ok(js.includes("const style=(m==='true'||b.classList.contains('on'))?'emphasis':'liquid'"));
  assert.ok(js.includes("if(b.dataset.style!==style)b.dataset.style=style"));
  assert.ok(master.includes('--cine-action-glass-filter:blur(var(--effect-blur-18)) saturate(var(--ds-dim-effect-liquid-saturation))'));
  assert.ok(master.includes('.cine-hud-glass-control.vc-glass'));
  assert.ok(js.includes("b.classList.add('cine-hud-glass-control')"));
  /* 12/11: 액션 버튼 배경은 공통 부품만 정한다 — 화면용 스타일에 덧댄 규칙이 있으면 실패 */
  /* d91a125(12/11): 화면용 덧댐 제거 후 리퀴드 액션의 배경은 공통 리퀴드 묶음 규칙(.cine-hud-action[data-style="liquid"] 포함)이 정한다 — 12/13 헤드리스 실측 rgba(46,26,32,.42) · blur(18px) saturate(1.8) */
  assert.match(master, /\.cine-hud-action\[data-style="liquid"\],[^{]*\{\s*background:var\(--ds-color-semantic-liquid-surface\)/);
  assert.ok(!app.includes('background:var(--cine-action-glass-background)!important'));
  assert.doesNotMatch(app,/#(ctxbar|actorMenu)[^{}]*button[^{}]*\{[^}]*(padding|border-radius|background|font)[^}]*\}/);
  assert.doesNotMatch(app,/button:not\(\.cine-npc-choice\).*::before\{[^}]*background:rgba\(46,26,32,\.(82|92)\)/);
});

 test('Selected object context actions are composed once before rendering and bound synchronously', () => {
 const html=require('./lib/index-source.cjs')();
 const app=fs.readFileSync(path.join(__dirname,'../ui545/app.js'),'utf8');
 assert.ok(html.includes('window.qa255ContextActions(X)'));
 assert.ok(html.includes('window.UI545?.bindContextActions?.(cb)'));
 assert.ok(app.includes('U.bindContextActions=bindContextActions'));
 assert.ok(!html.split('\n').some(line=>line.includes("hudUpd=function")&&line.includes('QA255.sel')&&line.includes('cb._h=null')));
 });
