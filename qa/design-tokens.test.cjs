// 디자인 토큰 CSS 정합 검사 (정적): 583 변수(r2) 중복 없음·var() 참조 해소·모드 정의
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const css = fs.readFileSync(path.join(__dirname, '../ui545/tokens/tokens.css'), 'utf8');
const rootDecls = [...css.matchAll(/^ {2}(--[\w-]+):(.*);$/gm)];
test('548개 변수 + 모바일 모드 55개 중복 정의(responsive) 구조', () => {
  const names = rootDecls.map(m => m[1]);
  const mobile = css.slice(css.indexOf('@media (max-width:480px)'), css.indexOf('/* CINÉ DS v1 · 3D Primitives'));
  const mobileNames = [...mobile.matchAll(/^ {2}(--[\w-]+):/gm)].map(m => m[1]);
  assert.strictEqual(mobileNames.length, 71); // r2: 기존 55 + 편집기 수치 16
  // 기대 개수는 CSS 섹션 헤더 '(N)'(원본 컬렉션 변수 수) 합계 기반 — 변수가 늘어도 하드코딩 수정 불필요
  const total = [...css.matchAll(/^\/\* CINÉ DS v1 · [^\n]*?\((\d+)\)/gm)].reduce((a, m) => a + +m[1], 0);
  assert.strictEqual(total, 583); // r2 (r1 548 + 35)
  assert.strictEqual(new Set(names).size, total);
  assert.strictEqual(names.length, total + 71);
});
test('모든 var() 참조가 정의되어 있음', () => {
  const defined = new Set(rootDecls.map(m => m[1]));
  for (const m of rootDecls) for (const r of m[2].matchAll(/var\((--[\w-]+)\)/g)) assert.ok(defined.has(r[1]), m[1] + ' → ' + r[1]);
});
test('3D 변수는 --cine-3d-* / --ds-3dp-* 네임스페이스로 분리', () => {
  const d3 = rootDecls.filter(m => /^--(cine-3d-|ds-3dp-)/.test(m[1]));
  assert.strictEqual(d3.length, 159);
});
test('길이 변수는 단위 포함(px) — 단위 없는 숫자 금지(FONT_WEIGHT·원시 primitives 제외)', () => {
  const bad = rootDecls.filter(m => /^--(cine-size-|ticket-|size-|modal-)/.test(m[1]) && /^-?[\d.]+$/.test(m[2].trim()));
  assert.deepStrictEqual(bad.map(m => m[1]), []);
  for (const n of ['--cine-size-review-star-height', '--cine-size-review-textarea-height', '--cine-size-cinema-pill-height', '--ticket-inventory-artwork-width', '--ticket-box-office-artwork-width'])
    assert.ok(rootDecls.some(m => m[1] === n && /^\d+px$/.test(m[2])), n);
});
test('r2: r1 548 변수 이름이 보존되고 신규 35개가 추가됨', () => {
  const names = new Set(rootDecls.map(m => m[1]));
  for (const n of ['--cine-modal-padding', '--cine-modal-radius', '--cine-3d-clothing-10', '--cine-size-review-star-height', '--size-modal-body']) assert.ok(names.has(n), n);
  for (const n of ['--editor-width', '--editor-color-chip-height', '--cine-editor-line', '--cine-3d-clothing-20']) assert.ok(names.has(n), n);
  const lens = rootDecls.filter(m => /^--editor-/.test(m[1]));
  assert.strictEqual(lens.length, 32); // 16개 × (PC + Mobile 모드)
  for (const m of lens) assert.match(m[2], /^\d+px$/, m[1]);
});
test('2단계: app.css 공통 모달 셸·버튼·필드가 정의된 토큰만 var()로 소비', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const block = app.slice(app.indexOf('DS 2단계'));
  assert.ok(block.length > 500);
  // The generated export and the two actually loaded UI stylesheets form the runtime token graph.
  // Resolve real declarations, including later Figma-approved aliases and modal-scoped tokens,
  // rather than assuming that every runtime alias is present in the immutable r2 export.
  const proto = fs.readFileSync(path.join(__dirname, '../ui545/proto.css'), 'utf8');
  const defined = new Set([...rootDecls.map(m => m[1]), ...[...app.matchAll(/(--[\w-]+)\s*:/g), ...proto.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1])]);
  const used = [...block.matchAll(/var\((--[\w-]+)\)/g)].map(m => m[1]);
  assert.ok(used.length > 30);
  for (const n of used) assert.ok(defined.has(n), n + ' 미정의');
});

test('game and showcase consume the same approved HUD glass aliases', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const showcase = fs.readFileSync(path.join(__dirname, '../design-system/index.html'), 'utf8');
  assert.match(app, /--hud-c-bg:rgba\(46,26,32,\.42\)/);
  assert.match(app, /--hud-c-bd:1px solid rgba\(255,255,255,\.18\)/);
  assert.match(app, /--hud-c-blur:blur\(18px\) saturate\(1\.8\)/);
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
  assert.match(app, /--hud-c-ink:#f5ebdf/);
  assert.match(app, /--hud-c-hover:rgba\(245,235,223,\.1215686275\)/);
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
  assert.match(app, /flex:1 1 0;min-width:0;max-width:none;font:500 10px\/14px/);
  assert.match(app, /letter-spacing:-\.1px/);
  /* 12/07 사용자 결정(607ea78): 모든 퀵바는 로비 퀵바와 같은 리퀴드 질감 — blur 18 + saturate 1.8.
     예전의 퀵바 전용 변수(--hud-c-dock-blur)는 없어졌고 퀵바는 공통 변수(--hud-c-blur)를 쓴다. */
  assert.match(app, /--hud-c-blur:blur\(18px\) saturate\(1\.8\)/);
  assert.match(app, /#ui545 \.vc-hud \.vc-dock\{[^}]*backdrop-filter:var\(--hud-c-blur\)/);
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
  const registration = app.match(/#qa338v\[id\] \.fm input\{([^}]+)\}/);
  assert.ok(registration);
  assert.match(registration[1], /min-height:var\(--cine-size-field-height\)!important/);
  assert.match(registration[1], /padding:12px var\(--cine-size-field-padding-x\)!important/);
  assert.match(app, /\.vc-settings-row:has\(\.vc-settings-label small\)\{padding-block:calc\(var\(--ds-p-number-8\) \* 1px\)\}/);
  assert.match(app, /\.vc-settings-label\{min-width:0;gap:calc\(var\(--ds-p-number-4\) \* 1px\);overflow-wrap:anywhere\}/);
  assert.match(app, /\.vc-settings-label strong\{line-height:var\(--type-line-height-20\)\}/);
  assert.match(app, /\.vc-settings-label small\{line-height:16px\}/);
  assert.strictEqual(20+4+16+2*8+2, 58);
});

test('lobby HUD follows music-settings-left and channel-right Figma layout', () => {
  const app = fs.readFileSync(path.join(__dirname, '../ui545/app.css'), 'utf8');
  const js = fs.readFileSync(path.join(__dirname, '../ui545/app.js'), 'utf8');
  assert.match(js, /baseSys\.querySelector\('\[data-action=settings\]'\)\.before\(musicButton\)/);
  assert.match(app, /\.vc-lobby-tools\{\s*position:absolute;top:[^;]+;left:auto;right:max\(22px,/);
  assert.match(app, /\.vc-hud:not\(\.vc-zone-hud\) \.vc-system\{left:max\(20px,[^;]+;right:auto;justify-content:flex-start\}/);
  assert.match(app, /\.vc-hud:not\(\.vc-zone-hud\) \.vc-channel-menu\{left:auto;right:max\(12px,/);
});
test('NPC popover placement stays inside viewport and above dock', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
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
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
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
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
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
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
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
