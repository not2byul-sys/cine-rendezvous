#!/usr/bin/env node
/*
 * UI 단독 검수 도구 (화면 점검)
 *
 * 게임 페이지를 열고 3D 그리기는 멈춘 상태에서 모든 창을 하나씩 띄워
 *  1) 버튼·입력 가운데를 실제로 누르면 그 요소가 눌리는지(다른 요소·투명 막이 덮고 있는지)
 *  2) 창이 화면 밖으로 넘치는지, 페이지가 가로로 넘치는지
 * 를 검사하고 PC·모바일 캡처와 보고서를 남긴다. 디자인 코드는 건드리지 않는다.
 *
 * 사용:  node qa/ui-scan/scan.cjs [--only=pc|mobile|m320(쉼표로 여러 개)] [--surface=정규식] [--no-hall] [--out=폴더] [--pc=1280x720] [--styles] [--states] [--pseudo]
 *        --styles: 화면마다 computed style(<화면>.styles.json)도 저장 — qa/ds-sync/compare.cjs 로 전후 비교
 * 결과:  qa/ui-scan/out/<시각>/report.md · report.json · <기기>/*.png
 */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const m = a.match(/^--([^=]+)(?:=(.*))?$/); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const STAMP = new Date().toISOString().replace(/[-:]/g, '').replace(/\..+/, '').replace('T', '-');
const OUT = path.resolve(ARG.out || path.join(__dirname, 'out', STAMP));
const ONLY = ARG.surface ? new RegExp(ARG.surface) : null;
const DEVICES = [
  { id: 'pc', viewport: (s => s ? { width: +s[1], height: +s[2] } : { width: 1440, height: 900 })(String(ARG.pc || '').match(/^(\d+)x(\d+)$/)), mobile: false },
  { id: 'mobile', viewport: { width: 390, height: 844 }, mobile: true },
  /* RF06 G0: 최소 폭 기준선 */
  { id: 'm320', viewport: { width: 320, height: 568 }, mobile: true },
].filter(d => !ARG.only || String(ARG.only).split(',').includes(d.id));
/* --states: 기기마다 '처음 방문자' 흐름을 한 번 더 돈다(같은 폴더에 first_* 로 저장) */
if (ARG.states) for (const d of [...DEVICES]) DEVICES.push({ ...d, first: true }, { ...d, club: true });
/* 누르면 상태가 크게 바뀌는 HUD 버튼은 열지 않는다 */
const SKIP_HUD = /나가기|로비로|로그아웃|초기화|삭제|탈퇴|종료/;

/* ---------- 정적 서버(저장소 폴더 그대로) ---------- */
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.mjs': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
function serve() {
  return new Promise(res => {
    const s = http.createServer((q, r) => {
      let f = decodeURIComponent(q.url.split('?')[0]);
      if (f.endsWith('/')) f += 'index.html';
      const fp = path.join(ROOT, f);
      if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(r);
    }).listen(0, '127.0.0.1', () => res(s));
  });
}

/* ---------- 페이지 안에서 돌리는 검사 ---------- */
function pageScan(label) {
  const desc = e => {
    if (!e) return null;
    let s = e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
    if (e.dataset && e.dataset.a) s += '[a=' + e.dataset.a + ']';
    const t = (e.getAttribute && e.getAttribute('aria-label')) || e.textContent || '';
    return s + ' "' + t.trim().replace(/\s+/g, ' ').slice(0, 20) + '"';
  };
  const visible = e => {
    const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false;
    for (let q = e; q && q !== document.body; q = q.parentElement) { const c = getComputedStyle(q); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity === 0) return false; }
    return getComputedStyle(e).pointerEvents !== 'none';
  };
  const SURF = 'dialog[open],#pn:not([hidden]),.vc-modal,[role=dialog],.qa134,#qa338v,#qa336v,#ui545-editor,#vc-onboarding';
  const rootOf = e => e.closest(SURF) || null;
  const top = [...document.querySelectorAll(SURF)].filter(visible);
  /* 1) 누르면 다른 것이 눌리는 버튼 */
  const blocked = [];
  const els = [...document.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea,[data-a],[role=button],label[for]')]
    .filter(e => !e.disabled && visible(e));
  let inView = 0;
  for (const e of els) {
    const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
    inView++;
    const at = document.elementFromPoint(x, y);
    if (!at || at === e || e.contains(at)) continue;
    const rB = rootOf(at), rE = rootOf(e);
    /* 열린 창 뒤에 깔린 버튼이 창에 가려지는 것은 정상 */
    if (rB && rB !== rE && !rB.contains(e)) continue;
    const ar = at.getBoundingClientRect();
    const pseudo = !(x >= ar.left && x <= ar.right && y >= ar.top && y <= ar.bottom);
    blocked.push({ el: desc(e), coveredBy: desc(at), byPseudo: pseudo, at: [Math.round(x), Math.round(y)] });
  }
  /* 2) 넘침: 열린 창이 화면 밖으로, 페이지 가로 넘침 */
  const overflow = [];
  for (const s of top) {
    const r = s.getBoundingClientRect();
    const o = { left: Math.round(-r.left), top: Math.round(-r.top), right: Math.round(r.right - innerWidth), bottom: Math.round(r.bottom - innerHeight) };
    const bad = Object.entries(o).filter(([, v]) => v > 1);
    if (bad.length) overflow.push({ surface: desc(s), outBy: Object.fromEntries(bad) });
    /* 창 안에서 가로로 잘리는 내용(가로 스크롤이 없는데 내용이 더 넓음) */
    for (const c of [s, ...s.querySelectorAll('*')]) {
      const cs = getComputedStyle(c);
      if (c.scrollWidth > c.clientWidth + 2 && c.clientWidth > 0 && /hidden|clip/.test(cs.overflowX) && c.getBoundingClientRect().width > 40) {
        overflow.push({ surface: desc(s), clipped: desc(c), contentWidth: c.scrollWidth, boxWidth: c.clientWidth });
        break;
      }
    }
  }
  /* 3) 글자·버튼끼리 겹침(같은 창 안, 부모·자식 관계 제외) */
  const overlap = [];
  for (const s of top) {
    const items = [...s.querySelectorAll('h1,h2,h3,h4,p,span,label,button,a,input,textarea,select,img,svg')].filter(e => {
      if (!visible(e)) return false;
      if (/^(SPAN|LABEL|A)$/.test(e.tagName) && !e.textContent.trim()) return false;
      return !e.closest('svg') || e.tagName.toLowerCase() === 'svg';
    }).slice(0, 300);
    const rects = items.map(e => e.getBoundingClientRect());
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j];
      if (a.contains(b) || b.contains(a)) continue;
      const ra = rects[i], rb = rects[j];
      const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left), h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
      if (w <= 2 || h <= 2) continue;
      const share = (w * h) / Math.min(ra.width * ra.height, rb.width * rb.height);
      if (share < 0.15) continue;
      /* 배경 그림(큰 svg·img) 위에 올린 글자·그림은 의도된 디자인으로 본다 */
      const pic = e => /^(svg|img)$/i.test(e.tagName), area = r => r.width * r.height;
      if (pic(a) && pic(b)) continue;
      if (pic(a) && area(ra) > 4 * area(rb) && share > 0.99) continue;
      if (pic(b) && area(rb) > 4 * area(ra) && share > 0.99) continue;
      overlap.push({ a: desc(a), b: desc(b), share: Math.round(share * 100) + '%' });
      if (overlap.length >= 12) break;
    }
  }
  if (document.documentElement.scrollWidth > innerWidth + 1) overflow.push({ page: 'horizontal', scrollWidth: document.documentElement.scrollWidth, viewport: innerWidth });
  return { label, surfaces: top.map(desc), checked: els.length, inView, blocked, overflow, overlap };
}

/* ---------- computed style 수집 (--styles) : 디자인 시스템·CSS 싱크 기준선/회귀 비교용 ---------- */
function pageStyles() {
  const SURF = 'dialog[open],#pn:not([hidden]),.vc-modal,[role=dialog],.qa134,#qa338v,#qa336v,#ui545-editor,#vc-onboarding';
  const PROPS = ['display','position','boxSizing','width','height','minWidth','minHeight','maxWidth','maxHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopColor','borderTopStyle','borderTopLeftRadius','borderTopRightRadius','borderBottomLeftRadius','borderBottomRightRadius','backgroundColor','backgroundImage','color','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textAlign','whiteSpace','gap','rowGap','columnGap','flexDirection','alignItems','justifyContent','gridTemplateColumns','opacity','boxShadow','backdropFilter','filter','zIndex','overflowX','overflowY','transform','pointerEvents','visibility','strokeWidth','objectFit','aspectRatio','inset'];
  const PSEUDO = ['content','display','position','top','right','bottom','left','width','height','backgroundColor','backgroundImage','borderTopWidth','borderTopColor','borderTopLeftRadius','opacity','boxShadow','backdropFilter','transform'];
  const shown = e => { const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; for (let q = e; q && q !== document.documentElement; q = q.parentElement || (q.getRootNode && q.getRootNode().host)) { const c = getComputedStyle(q); if (c.display === 'none' || c.visibility === 'hidden') return false; } return true; };
  const seg = e => { let s = e.tagName.toLowerCase(); if (e.id && !/\d{4,}/.test(e.id)) return s + '#' + e.id; const cls = typeof e.className === 'string' ? e.className.trim().split(/\s+/).filter(Boolean).slice(0, 3) : []; if (cls.length) s += '.' + cls.join('.'); const p = e.parentElement; if (p) { const same = [...p.children].filter(c => c.tagName === e.tagName); if (same.length > 1) s += ':nth-of-type(' + (same.indexOf(e) + 1) + ')'; } return s; };
  const pathOf = (e, root) => { const out = []; for (let q = e; q && q !== root.parentElement && q !== document.body; q = q.parentElement || (q.getRootNode && q.getRootNode().host)) { out.unshift(seg(q)); if (q === root || (q.id && !/\d{4,}/.test(q.id))) break; } return out.join(' > '); };
  let roots = [...document.querySelectorAll(SURF)].filter(r => shown(r) || (r.shadowRoot && r.shadowRoot.querySelector('dialog[open]')));
  roots = roots.filter(r => !roots.some(o => o !== r && o.contains(r)));
  /* 창이 없으면 HUD·알림 층을 대상으로 */
  if (!roots.length) roots = [...document.querySelectorAll('#ui545 .vc-hud, #ctxbar, #toast, #vc-first-gift, #qa244tip, #hint, #actorMenu')].filter(shown);
  const pick = (cs, list) => { const o = {}; for (const k of list) { const v = cs[k]; if (v !== undefined && v !== '') o[k] = v; } return o; };
  const els = [];
  /* 편집기처럼 shadow DOM 안에 그리는 화면도 포함 */
  const deep = n => { const out = []; const walk = x => { for (const c of x.children || []) { out.push(c); if (c.shadowRoot) walk(c.shadowRoot); walk(c); } }; if (n.shadowRoot) walk(n.shadowRoot); walk(n); return out; };
  for (const root of roots) for (const e of [root, ...deep(root)]) {
    if (els.length >= 500) break;
    if (!shown(e)) continue;
    if (e.closest('svg') && e.tagName.toLowerCase() !== 'svg') continue;
    const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
    const item = { path: pathOf(e, root), rect: [Math.round(r.left * 10) / 10, Math.round(r.top * 10) / 10, Math.round(r.width * 10) / 10, Math.round(r.height * 10) / 10], style: pick(cs, PROPS) };
    const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim(); if (own) item.text = own.slice(0, 40);
    for (const ps of ['::before', '::after']) { const pc = getComputedStyle(e, ps); if (pc.content && pc.content !== 'none' && pc.content !== 'normal') item[ps] = pick(pc, PSEUDO); }
    els.push(item);
  }
  return { viewport: [innerWidth, innerHeight], roots: roots.map(r => seg(r)), count: els.length, elements: els };
}

/* ---------- 기기 한 대 검사 ---------- */
async function runDevice(browser, base, dev) {
  const dir = path.join(OUT, dev.id); fs.mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: dev.viewport, deviceScaleFactor: 1, isMobile: dev.mobile, hasTouch: dev.mobile });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', e => errors.push(String(e.message).slice(0, 300)));
  /* 외부 서버로 나가는 요청은 막는다(글꼴·멀티플레이 등). 외부 스크립트는 빈 스크립트로 대체 */
  await p.route('**/*', r => {
    const u = r.request().url();
    if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return r.continue();
    if (r.request().resourceType() === 'script') return r.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
    return r.fulfill({ status: 404, body: '' });
  });
  /* 처음 방문자 온보딩·선물 창은 건너뛴 상태로 시작(온보딩은 --surface=onboarding 대상 아님) */
  if (!dev.first) await p.addInitScript(() => {
    try {
      localStorage.setItem('aic.saveAsked', '1');
      localStorage.setItem('aic.openchoc', JSON.stringify({ t: 1, st: 'gone' }));
      localStorage.setItem('aic.acct', JSON.stringify({ id: 'qa-ui-scan', pin: '0000' }));
    } catch (e) {}
  });
  /* 아지트 흐름: 초대장을 가진 상태로 시작(로컬 검사 전용 상태) */
  if (dev.club) await p.addInitScript(() => { try { localStorage.setItem('aic.club', JSON.stringify({ t: 1 })); } catch (e) {} });
  /* --styles: 퀴즈·월드컵·초대장처럼 무작위로 고르는 내용이 실행마다 같도록 난수를 고정한다(전후 비교용) */
  if (ARG.styles) await p.addInitScript(() => { let x = 20261205; Math.random = () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; });
  const t0 = Date.now(), log = m => console.log(`[${dev.id} ${((Date.now() - t0) / 1000).toFixed(0)}s] ${m}`);
  const wait = ms => p.waitForTimeout(ms);
  const press = async (x, y) => dev.mobile ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
  /* 글자로 버튼을 찾아 그 가운데를 실제로 누른다 */
  const pressText = async (re, scope) => {
    const r = await p.evaluate(([src, sc]) => {
      const rx = new RegExp(src);
      const b = [...document.querySelectorAll(sc)].filter(b => { const r = b.getBoundingClientRect(); return r.width > 2 && r.height > 2 && rx.test((b.getAttribute('aria-label') || '') + ' ' + b.textContent.trim()); }).pop();
      if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }, [re, scope || 'button,[role=button]']);
    if (!r) return false; await press(r.x, r.y); return true;
  };

  await p.goto(base + '/index.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await p.waitForFunction(() => document.documentElement.dataset.cinemaReady, null, { timeout: 180000 });
  log('page ready');
  await p.evaluate(() => { const l = document.getElementById('cine-first-load'); l && l.remove(); });
  await wait(1500);
  const results = [];
  const shotDir = dir;
  const scan = async (label, note) => {
    if (ONLY && !ONLY.test(label)) return;
    await wait(800);
    const r = await p.evaluate(pageScan, label);
    if (note) r.note = note;
    const file = label.replace(/[^\w가-힣.-]+/g, '_') + '.png';
    await p.screenshot({ path: path.join(shotDir, file) }); r.shot = dev.id + '/' + file;
    /* --pseudo: 보이는 버튼·입력 요소마다 hover / focus-visible 상태를 강제로 켜고 색·테두리·외곽선·그림자를 기록(<화면>.pseudo.json) — 전후 비교용. shadow DOM 안쪽은 대상이 아니다 */
    if (ARG.pseudo) {
      try {
        const cdp = p.__cdp || (p.__cdp = await p.context().newCDPSession(p)); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
        const els = await p.evaluate(() => { document.querySelectorAll('[data-qa-ps]').forEach(e => e.removeAttribute('data-qa-ps')); let i = 0; const all = [...document.querySelectorAll('button,[role=button],a[href],input,textarea,select,[tabindex]')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(e).visibility !== 'hidden'; }).slice(0, 80); return all.map(e => { e.setAttribute('data-qa-ps', i++); return (e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '') + ' "' + ((e.getAttribute('aria-label') || e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 16)) + '"'); }); });
        /* 색이 서서히 바뀌는 전환(transition) 도중의 값을 읽지 않도록 전환을 끄고 읽는다 */
        await p.evaluate(() => { const st = document.createElement('style'); st.id = 'qa-ps-off'; st.textContent = '*,*::before,*::after{transition:none!important}'; document.head.appendChild(st); });
        const { root } = await cdp.send('DOM.getDocument', { depth: 0 }); const rows = [];
        const read = i => p.evaluate(i => { const e = document.querySelector('[data-qa-ps="' + i + '"]'); if (!e) return null; const c = getComputedStyle(e), o = {}; ['color', 'backgroundColor', 'backgroundImage', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'borderTopWidth', 'outlineColor', 'outlineStyle', 'outlineWidth', 'outlineOffset', 'boxShadow', 'opacity', 'textDecorationLine', 'transform', 'filter'].forEach(k => o[k] = c[k]); const ic = e.querySelector('svg,img'); if (ic) { const s = getComputedStyle(ic); o.iconColor = s.color; o.iconStroke = s.stroke; o.iconFill = s.fill; o.iconOpacity = s.opacity; } return o; }, i);
        for (let i = 0; i < els.length; i++) {
          const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: '[data-qa-ps="' + i + '"]' }); if (!nodeId) continue; const row = { path: els[i] };
          for (const [name, st] of [['hover', ['hover']], ['focus', ['focus', 'focus-visible']], ['active', ['hover', 'active']]]) { await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: st }); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); row[name] = await read(i); }
          await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] }); rows.push(row);
        }
        await p.evaluate(() => { document.querySelectorAll('[data-qa-ps]').forEach(e => e.removeAttribute('data-qa-ps')); const st = document.getElementById('qa-ps-off'); st && st.remove(); });
        fs.writeFileSync(path.join(shotDir, file.replace(/\.png$/, '.pseudo.json')), JSON.stringify({ label, rows }));
      } catch (e) { fs.writeFileSync(path.join(shotDir, file.replace(/\.png$/, '.pseudo.json')), JSON.stringify({ label, error: String(e).slice(0, 200), rows: [] })); }
    }
    if (ARG.styles) { const st = await p.evaluate(pageStyles); st.label = label; fs.writeFileSync(path.join(shotDir, file.replace(/\.png$/, '.styles.json')), JSON.stringify(st)); r.styles = dev.id + '/' + file.replace(/\.png$/, '.styles.json'); r.styleElements = st.count; }
    results.push(r);
    log(`${label}: buttons ${r.inView}, blocked ${r.blocked.length}, overflow ${r.overflow.length}, overlap ${r.overlap.length}${note ? ' · ' + note : ''}`);
  };
  /* RF06 G0: 처음 방문자 흐름 — 입장 화면 → 환영 선물 → 계정 만들기 → 선물 알림 */
  if (dev.first) {
    await scan('first:entry');
    const pressed = await pressText('이대로 입장');
    if (!pressed) await p.evaluate(() => { try { enterNow('하나'); } catch (e) {} });
    for (let i = 0; i < 30 && !(await p.evaluate(() => typeof me !== 'undefined' && !!me)); i++) await wait(1000);
    await wait(2500);
    await p.evaluate(() => { try { R.render = function () {}; } catch (e) {} });
    /* 새 UI에서는 환영 선물을 바로 지급하고 8초짜리 선물 알림을 띄운다(index.html qa485-openchoc show()) */
    let gn = false; for (let i = 0; i < 16 && !gn; i++) { gn = await p.evaluate(() => !!document.getElementById('vc-first-gift')); if (!gn) await wait(300); }
    await scan('first:gift-notice', gn ? undefined : 'not found: 선물 알림이 뜨지 않음');
    const opened = await p.evaluate(() => { const b = document.querySelector('#vc-first-gift .vc-gift-open'); if (!b) return false; b.click(); return true; });
    await wait(1200);
    await scan('first:gift-detail', opened ? undefined : 'not found: 알림의 확인 버튼 없음(8초 뒤 사라졌을 수 있음)');
    await p.evaluate(() => { document.querySelectorAll('dialog.iv-full-view').forEach(d => { const b = [...d.querySelectorAll('button')].find(b => /닫기/.test(b.textContent)); b ? b.click() : d.close(); }); });
    await wait(1500);
    await scan('first:after-gift-detail', 'onboard form: ' + await p.evaluate(() => !!document.querySelector('.vc-onboard form')) + ' / dialogs: ' + await p.evaluate(() => [...document.querySelectorAll('dialog[open],#vc-onboarding')].map(d => d.id || d.className).join(',')));
    if (await p.evaluate(() => !!document.querySelector('.vc-onboard form'))) {
      await p.evaluate(() => document.querySelector('.vc-onboard form button[type=submit]')?.click()); await wait(500);
      await scan('first:account-error');
      await p.evaluate(() => document.querySelector('.vc-onboard .secondary')?.click()); await wait(1200);
      await scan('first:after-skip');
    }
    await ctx.close();
    return { device: dev.id, viewport: dev.viewport, results, pageErrors: [...new Set(errors)].slice(0, 20) };
  }
  if (!(await pressText('이대로 입장'))) await p.evaluate(() => { try { enterNow('하나'); } catch (e) {} });
  for (let i = 0; i < 30 && !(await p.evaluate(() => typeof me !== 'undefined' && !!me)); i++) await wait(1000);
  await wait(2500);
  /* 3D 그리기 중지(검사 대상은 화면 위 UI) */
  await p.evaluate(() => { try { R.render = function () {}; } catch (e) {} });
  log('entered lobby, 3D drawing stopped');

  const closeAll = async () => {
    await p.evaluate(() => {
      try { UI545.modal.close(); } catch (e) {}
      try { closePanel(); } catch (e) {}
      document.querySelectorAll('dialog[open]').forEach(d => { try { d.close(); } catch (e) {} });
      /* 상태 격리: 펼쳐진 채널 메뉴, 카메라 모드 */
      try { const m = document.querySelector('#ui545 .vc-channel-menu'); const c = document.querySelector('#ui545 .vc-channel'); if (m && c && m.offsetParent !== null && getComputedStyle(m).display !== 'none') c.click(); } catch (e) {}
      try { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && b.textContent.trim() === '취소' && [...document.querySelectorAll('button')].some(o => o.offsetParent && o.textContent.trim() === '사진 찍기')); x && x.click(); } catch (e) {}
    });
    await p.keyboard.press('Escape'); await wait(400);
  };
  if (dev.club) {
    /* RF06 G0 보완: 아지트(영화클럽) — 비밀문으로 내려가 HUD · 회원명부 · 영상 정지 토스트 */
    const go = await p.evaluate(() => { try { if (!localStorage.getItem('aic.club')) return 'no invite flag'; A.godown(); return null; } catch (e) { return String(e).slice(0, 120); } });
    let inB = false; for (let i = 0; i < 70 && !inB; i++) { await wait(1000); inB = await p.evaluate(() => { try { return curZone(me) === 'B'; } catch (e) { return false; } }); }
    await wait(2500);
    await scan('club:hud', inB ? undefined : 'not found: 아지트에 들어가지 못함' + (go ? ' (' + go + ')' : ''));
    if (inB) {
      await p.evaluate(() => { try { CineQuest.directory(); } catch (e) {} }); await scan('club:directory'); await closeAll();
      await p.evaluate(() => { try { A.clubstop(); } catch (e) {} }); await scan('club:video-stop-toast');
      await p.evaluate(() => { try { A.clubstop(); } catch (e) {} });
      for (const v of ['cbcafe', 'cbwine', 'cbsnack']) { await closeAll(); await p.evaluate(v => { try { opanel(v); } catch (e) {} }, v); await scan('club:order-' + v); }
      await closeAll();
    }
    await ctx.close();
    return { device: dev.id, viewport: dev.viewport, results, pageErrors: [...new Set(errors)].slice(0, 20) };
  }
  await scan('lobby-hud');
  /* HUD 버튼 */
  const hudNames = await p.evaluate(() => [...document.querySelectorAll('button')]
    .filter(b => b.offsetParent && !b.closest('dialog,#pn'))
    .map(b => (b.getAttribute('aria-label') || b.textContent.trim()).slice(0, 20)).filter((v, i, a) => v && a.indexOf(v) === i));
  for (const name of hudNames) {
    if (SKIP_HUD.test(name)) continue;
    if (ONLY && !ONLY.test('hud:' + name)) continue;
    await closeAll();
    const ok = await p.evaluate(n => { const b = [...document.querySelectorAll('button')].filter(b => b.offsetParent && !b.closest('dialog,#pn')).find(b => (b.getAttribute('aria-label') || b.textContent.trim()).slice(0, 20) === n); if (!b) return false; b.dataset.qaScan = (b.getAttribute('aria-pressed') || '') + '|' + (b.getAttribute('aria-expanded') || ''); b.click(); return true; }, name);
    if (ok) await scan('hud:' + name);
    /* 상태 격리: 눌러서 켜지거나 펼쳐진 버튼(채널 메뉴 · 음악 등)은 다시 눌러 원래대로 — 뒤 화면 캡처에 남지 않게 */
    await p.evaluate(() => { const b = document.querySelector('[data-qa-scan]'); if (!b) return; const was = b.dataset.qaScan; delete b.dataset.qaScan; const now = (b.getAttribute('aria-pressed') || '') + '|' + (b.getAttribute('aria-expanded') || ''); if (now !== was && b.offsetParent) b.click(); });
    await wait(300);
  }
  /* 게임 창(PANELS 전체) */
  const panels = await p.evaluate(() => Object.keys(PANELS));
  for (const k of panels) {
    if (ONLY && !ONLY.test('panel:' + k)) continue;
    await closeAll();
    const err = await p.evaluate(async k => { try { await openPanel(k); return null; } catch (e) { return String(e).slice(0, 120); } }, k);
    await scan('panel:' + k, err ? 'open error (이 창은 열 때 데이터가 필요할 수 있음): ' + err : undefined);
  }
  /* RF06 G0: 창 목록에 없는 상태들 — 토스트·가방/수집함 탭·획득/상세·NPC·전화·편집기 */
  if (ARG.states) {
    const tryState = async (label, fn, arg) => {
      if (ONLY && !ONLY.test(label)) return;
      await closeAll();
      await p.evaluate(() => { document.getElementById('cine-phone-pov')?.remove(); document.getElementById('actorMenu')?.remove(); try { QA338.close(); } catch (e) {} document.querySelectorAll('dialog.iv-full-view').forEach(d => { try { d.close(); } catch (e) {} d.remove(); }); });
      /* 상태 격리: 입장 직후 잠깐 뜨는 안내 말풍선(#qa244tip)은 시간에 따라 있다 없다 하므로 상태 화면에서는 끈다 */
      await p.evaluate(() => { const t = document.getElementById('qa244tip'); if (t) t.style.display = 'none'; });
      const err = await p.evaluate(fn, arg).then(v => v || null, e => String(e).slice(0, 160));
      await scan(label, err ? 'open error: ' + err : undefined);
    };
    const IMG = 'qa95_assets/snack/opening-chocolate.png';
    await tryState('state:toast', () => { toast('✦ 보드에 붙였어요', 60000); });
    await p.evaluate(() => { const t = document.getElementById('toast'); if (t) { t.classList.remove('on'); t.hidden = true; t.style.display = ''; } });
    for (const [k, t] of [['bag', null], ['bag', 'ticket'], ['bag', 'things'], ['notebook', null], ['notebook', 'people'], ['notebook', 'etc'], ['notebook', 'photo'], ['film', null]])
      await tryState('state:inv-' + k + (t ? '-' + t : ''), ([k, t]) => { UI545.inv.open(k, t); }, [k, t]);
    await tryState('state:acquire-card', src => { QA338.card(src, () => {}, () => {}, { text: '뒷면 소개 글' }, '유다 벤허에게 선물을 줘서 받았어요.'); }, IMG);
    await tryState('state:acquire-item', src => { QA338.item(src, '마들렌 할머니에게 커피를 주고\n‘레이스 손수건’을 받았어요.', { nm: '레이스 손수건', text: '소품 이야기' }); }, IMG);
    await tryState('state:detail-item', src => { UI545.inv.overlay({ t: 'held', kind: 'snack', k: 'x', title: '개관 기념 초콜릿', src, qty: 1 }, { buttons: [['닫기', null]] }); }, IMG);
    await tryState('state:acquire-welcome', src => { UI545.inv.overlay({ t: 'held', kind: 'snack', k: 'x', title: '개관 기념 초콜릿', src, qty: 1 }, { reward: true, welcome: true, buttons: [['가방에 넣기', null, true]] }); }, IMG);
    await tryState('state:npc-intro', () => { showActorMenu(NPCS[0]); });
    await tryState('state:npc-menu', () => { showActorMenu(NPCS[0], true); });
    await tryState('state:phone-pov', () => { CineQuest.phone(); });
    await p.evaluate(() => { document.getElementById('cine-phone-pov')?.remove(); document.getElementById('actorMenu')?.remove(); });
    await tryState('state:toast-limit', () => { toast(SNACK_LIMIT_MSG, 60000); });
    await p.evaluate(() => { const t = document.getElementById('toast'); if (t) { t.classList.remove('on'); t.hidden = true; } });
    await tryState('state:register-prompt', () => { QA342.tell(); });
    await tryState('state:account-manage', () => { UI545.openSettings(); const r = [...document.querySelectorAll('dialog[open] button')].find(b => /아이디·비밀번호/.test(b.innerText)); if (!r) return 'no row'; r.click(); });
    await tryState('state:help', () => { UI545.openHelp(); });
    await tryState('state:film-end', () => { UI545.showFilmEnd(UI545.inv.films().find(f => !f.closed)); });
    await tryState('state:film-info-from-list', () => { UI545.openFilmInfo(UI545.inv.films().find(f => !f.closed), () => UI545.inv.open('film')); });
    await tryState('state:order-vendor', () => { opanel('vendor'); });
    await tryState('state:account-new', () => { QA341.form('new'); });
    await tryState('state:account-load', () => { QA341.form('load'); });
    await tryState('state:film-info', () => { const f = UI545.inv.films().find(f => !f.closed); UI545.openFilmInfo(f); });
    await p.evaluate(() => { try { QA338.close(); } catch (e) {} });
    /* 캐릭터 편집기: 탭마다 */
    if (!ONLY || ONLY.test('state:editor')) {
      await closeAll();
      await p.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(b => b.offsetParent && !b.closest('dialog,#pn')).find(b => /캐릭터/.test(b.getAttribute('aria-label') || b.textContent)); b && b.click(); });
      await wait(1500);
      const ED = "(document.getElementById('ui545-editor')||{}).shadowRoot";
      const tabs = await p.evaluate(`[...((${ED})?.querySelectorAll('.controls nav button')||[])].map(b=>b.textContent.trim())`);
      for (let i = 0; i < tabs.length; i++) {
        await p.evaluate(`(${ED}).querySelectorAll('.controls nav button')[${i}].click()`);
        await scan('state:editor-' + tabs[i]);
        /* 하위 탭(안경·모자·가방·신발 / 상의·하의…): 첫 줄의 알약 버튼들 */
        const SUB = `[...(${ED}).querySelectorAll('.options .part-picker button')]`;
        const subs = await p.evaluate(`${SUB}.map(b=>b.textContent.trim())`);
        for (let j = 1; j < subs.length && j < 8; j++) { await p.evaluate(`${SUB}[${j}]?.click()`); await scan('state:editor-' + tabs[i] + '-' + subs[j]); }
      }
      if (!tabs.length) await scan('state:editor', 'not found: 편집기 탭을 찾지 못함');
      await p.evaluate(`(()=>{const r=${ED};const b=r&&(r.querySelector('.name-row button')||r.querySelector('.preview input'));b&&b.click()})()`); await wait(600);
      await scan('state:editor-name');
      await p.evaluate(`(()=>{const r=${ED};const m=r&&r.querySelector('.nm-modal');try{m&&m.close()}catch(e){};const c=r&&r.querySelector('.close');c&&c.click()})()`);
      await closeAll();
    }
  }
  /* 매표소 → 「입장하기」를 실제로 눌러 상영관 입장 */
  if (!ARG['no-hall'] && (!ONLY || ONLY.test('hall'))) {
    await closeAll();
    await p.evaluate(() => openPanel('booth')); await wait(1200);
    const pressed = await pressText('입장하기', '#pn button, dialog[open] button'/* 12/04: 매표소가 공통 버건디 모달로 바뀜 */);
    let entered = false;
    for (let i = 0; i < 60 && !entered; i++) { await wait(1000); entered = await p.evaluate(() => typeof space !== 'undefined' && space !== 0); }
    await wait(2000);
    await scan('hall-hud', `booth "입장하기" ${dev.mobile ? 'tap' : 'click'}: ${pressed ? 'pressed' : 'button not found'}, entered hall: ${entered}`);
    if (ARG.states && entered) {
      await p.evaluate(() => { try { UI545.openViewMode(); } catch (e) {} }); await scan('hall:viewmode'); await closeAll();
      await p.evaluate(() => { try { opanel('ouv'); } catch (e) {} }); await scan('hall:order-usher'); await closeAll();
      await p.evaluate(() => { try { UI545.inv.open('bag', 'ticket'); } catch (e) {} }); await scan('hall:bag-ticket');
      const td = await p.evaluate(() => { const b = [...document.querySelectorAll('dialog[open] .vc-inventory button')].find(b => !b.matches('[role=tab]') && b.getBoundingClientRect().width > 60); if (!b) return false; b.click(); return true; });
      await scan('hall:ticket-detail', td ? undefined : 'not found: 티켓 카드 없음');
      await p.evaluate(() => { document.querySelectorAll('dialog.iv-full-view').forEach(d => { try { d.close(); } catch (e) {} d.remove(); }); }); await closeAll();
      const sm = await p.evaluate(() => { const b = [...document.querySelectorAll('#ui545 .vc-dock button')].find(b => /좌석표/.test(b.textContent)); if (!b) return false; b.click(); return true; });
      await scan('hall:seatmap', sm ? undefined : 'not found: 퀵바에 좌석표 버튼 없음'); await closeAll();
    }
  }
  await ctx.close();
  return { device: dev.id, viewport: dev.viewport, results, pageErrors: [...new Set(errors)].slice(0, 20) };
}

/* ---------- 보고서 ---------- */
function report(all) {
  const L = [`# UI 화면 점검 보고서`, ``, `- 시각: ${new Date().toISOString()}`, `- 커밋: ${(() => { try { return require('child_process').execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim(); } catch (e) { return '?'; } })()}`, `- 검사: 버튼 가운데를 누르면 그 버튼이 눌리는지 / 창이 화면 밖으로 넘치는지 / 창 안 글자·버튼끼리 겹치는지`, `- 외부 글꼴은 불러오지 않으므로 글꼴 모양은 실제와 다를 수 있음`, ``];
  for (const d of all) {
    const bad = d.results.filter(r => r.blocked.length || r.overflow.length || r.overlap.length || r.note && /error|false|not found/.test(r.note));
    L.push(`## ${d.device} (${d.viewport.width}×${d.viewport.height})`, ``, `검사한 화면 ${d.results.length}개 · 문제 있는 화면 ${bad.length}개`, ``);
    L.push(`| 화면 | 버튼 | 가려진 버튼 | 넘침 | 겹침 | 메모 | 캡처 |`, `|---|---|---|---|---|---|---|`);
    for (const r of d.results) L.push(`| ${r.label} | ${r.inView} | ${r.blocked.length || ''} | ${r.overflow.length || ''} | ${r.overlap.length || ''} | ${r.note || ''} | ${r.shot} |`);
    L.push('');
    for (const r of bad) {
      L.push(`### ${d.device} · ${r.label}`);
      for (const b of r.blocked) L.push(`- 가려짐: ${b.el} ← ${b.coveredBy}${b.byPseudo ? ' (::before/::after 같은 보이지 않는 막)' : ''} @${b.at}`);
      for (const o of r.overflow) L.push(`- 넘침: ${JSON.stringify(o)}`);
      for (const o of r.overlap) L.push(`- 겹침: ${o.a} ↔ ${o.b} (${o.share})`);
      if (r.note) L.push(`- 메모: ${r.note}`);
      L.push('');
    }
    if (d.pageErrors.length) { L.push(`### ${d.device} · 페이지 오류`); d.pageErrors.forEach(e => L.push('- ' + e)); L.push(''); }
  }
  return L.join('\n');
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await serve();
  const base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const all = [];
  try {
    for (const dev of DEVICES) all.push(await runDevice(browser, base, dev));
  } finally {
    await browser.close(); srv.close();
  }
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(all, null, 1));
  fs.writeFileSync(path.join(OUT, 'report.md'), report(all));
  const n = all.reduce((s, d) => s + d.results.filter(r => r.blocked.length || r.overflow.length || r.overlap.length).length, 0);
  console.log(`\n보고서: ${path.join(OUT, 'report.md')}  (문제 화면 ${n}개)`);
})().catch(e => { console.error(e); process.exit(1); });
