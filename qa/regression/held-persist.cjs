#!/usr/bin/env node
/* 손 간식 유지 회귀 검사 (12/09, 사용자 결정 A안)
 * 확인: 새로고침해도 손에 든 간식이 남는다 · 먹거나 버린 것은 되살아나지 않는다 · 같은 계정의 다른 탭이 서버 기록을 빈 값으로 덮지 않는다
 *       · 탭끼리 손이 맞춰진다 · 계정이 바뀌면 이전 계정의 간식이 넘어가지 않는다.
 * 방법: /api/save 를 흉내 낸 가짜 서버(실계정 · 실서버 아님).
 * 사용: NODE_PATH=<playwright> node qa/regression/held-persist.cjs [저장소 경로]   종료 코드: 모두 통과 0, 실패 1 */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '../..'));
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary' };
(async () => {
  const srv = await new Promise(r => { const s = http.createServer((q, res) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const fp = path.join(ROOT, f); if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(fp).pipe(res); }); s.listen(0, '127.0.0.1', () => r(s)); });
  const base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  /* 가짜 저장 서버 */
  const DB = { y: { pin: '2222', data: { 'aic.nick': JSON.stringify('와이'), 'aic.openchoc': JSON.stringify({ t: 1, st: 'gone' }) } } };
  const LOG = [];
  await ctx.route('**/*', async r => {
    const q = r.request(), u = q.url();
    if (u.includes('/api/save')) {
      if (q.method() !== 'POST') return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"taken":[]}' });
      let b = {}; try { b = JSON.parse(q.postData() || '{}'); } catch (e) {}
      const page = q.frame() ? (q.frame().page().__tab || '?') : '?';
      LOG.push({ t: Date.now(), tab: page, op: b.op, id: b.id, keeps: b.data && b.data['aic.keeps'], held: b.data && b.data.held });
      let out;
      if (b.op === 'create') { if (DB[b.id]) out = { ok: false, error: 'taken' }; else { DB[b.id] = { pin: b.pin, data: b.data || {} }; out = { ok: true }; } }
      else if (b.op === 'load') { const a = DB[b.id]; out = !a ? { ok: false, error: 'none' } : a.pin !== b.pin ? { ok: false, error: 'wrong' } : { ok: true, data: a.data }; }
      else if (b.op === 'save') { const a = DB[b.id]; if (!a) out = { ok: false, error: 'none' }; else if (a.pin !== b.pin) out = { ok: false, error: 'wrong' }; else { a.data = b.data || {}; out = { ok: true }; } }
      else out = { ok: false, error: 'bad_input' };
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(out) });
    }
    if (u.includes('/api/')) return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":false}' });
    if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return r.continue();
    if (q.resourceType() === 'script') return r.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
    return r.fulfill({ status: 404, body: '' });
  });
  await ctx.addInitScript(() => { try { if (!localStorage.getItem('aic.saveAsked')) { localStorage.setItem('aic.saveAsked', '1'); localStorage.setItem('aic.openchoc', JSON.stringify({ t: 1, st: 'gone' })); } } catch (e) {} });
  const enter = async (p) => {
    await p.goto(base + '/index.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => document.documentElement.dataset.cinemaReady, null, { timeout: 180000 });
    await p.evaluate(() => { const l = document.getElementById('cine-first-load'); l && l.remove(); const b = [...document.querySelectorAll('button')].find(b => /이대로 입장/.test(b.textContent)); b && b.click(); });
    for (let i = 0; i < 30 && !(await p.evaluate(() => typeof me !== 'undefined' && !!me)); i++) await p.waitForTimeout(1000);
    await p.waitForTimeout(2500); await p.evaluate(() => { try { QA338.close(); } catch (e) {} });
  };
  const form = async (p, mode, id, pin) => {
    await p.evaluate(m => QA341.form(m), mode); await p.waitForTimeout(400);
    await p.fill('#qa341id', id); await p.fill('#qa341pin', pin);
    await p.evaluate(() => document.querySelector('#qa338v .zb button.pri').click());
  };
  const ls = p => p.evaluate(() => ({ acct: localStorage.getItem('aic.acct'), keeps: localStorage.getItem('aic.keeps'), held: (() => { try { return HELD.map(x => x.k) } catch (e) { return 'err' } })() }));
  const results = []; const check = (name, ok, detail) => { results.push(!!ok); console.log((ok ? '통과' : '실패') + ' · ' + name + (detail ? ' — ' + detail : '')); };
  const stale = p => p.evaluate(() => { const v = document.querySelector('#qa338v[data-stale]'); return v ? [...v.querySelectorAll('.zb button')].map(b => b.textContent.trim()) : null; });



  const ready = async p => { await p.waitForFunction(() => document.documentElement.dataset.cinemaReady, null, { timeout: 180000 }); };
  const inGame = async p => { await p.evaluate(() => { const l = document.getElementById('cine-first-load'); l && l.remove(); const b = [...document.querySelectorAll('button')].find(b => /이대로 입장/.test(b.textContent)); b && b.click(); }); for (let i = 0; i < 30 && !(await p.evaluate(() => typeof me !== 'undefined' && !!me).catch(() => false)); i++) await p.waitForTimeout(1000); await p.waitForTimeout(4200); await p.evaluate(() => { try { QA338.close(); } catch (e) {} }); };
  const reload = async p => { await p.reload({ waitUntil: 'domcontentloaded', timeout: 120000 }); await ready(p); await inGame(p); };
  const held = p => p.evaluate(() => HELD.map(x => x.k + (x.left == null ? '' : '@' + Math.round(x.left * 100) / 100)));
  /* 3D 화면 두 개가 함께 돌면 타이머가 늦어지므로, 기대한 손이 될 때까지 최대 25초 기다린다 */
  const until = async (p, want) => { let h = []; for (let i = 0; i < 50; i++) { h = await held(p); if (h.join() === want.join()) break; await p.waitForTimeout(500); } return h; };
  const srvHeld = id => { try { return JSON.parse(DB[id].data.held || '[]').map(x => x.k); } catch (e) { return ['err']; } };
  const save = async p => { let r = null; for (let i = 0; i < 8 && !r; i++) { r = await p.evaluate(() => QA341.push('save')); if (!r) await p.waitForTimeout(700); } return r; };
  const touch = p => p.evaluate(() => localStorage.setItem('aic.memos', JSON.stringify([Math.random()])));   /* 저장이 나가도록 기록을 조금 바꿈 */

  /* ── 1부: 등록하지 않은 한 탭 ── */
  const A = await ctx.newPage(); A.__tab = 'A'; await enter(A);
  const K = await A.evaluate(() => { const ks = Object.keys(IT).filter(k => !/^pop/.test(k) && !isFlower(k)); return { a: ks[0], b: ks[1], c: ks[2], pop: Object.keys(IT).find(k => /^pop/.test(k)) }; });
  await A.evaluate(k => { HELD.length = 0; holdAdd([k.a, k.b, k.pop]); HELD[1].left = 0.5; }, K); await A.waitForTimeout(1600);
  await reload(A); const h1 = await held(A);
  check('새로고침해도 손 간식이 남음(남은 양 포함, 팝콘은 기존 규칙대로 제외)', h1.length === 2 && h1[0] === K.a && h1[1] === K.b + '@0.5', JSON.stringify(h1));
  await A.evaluate(() => { HELD.splice(0, 1); refreshMe(); }); await A.waitForTimeout(1600);
  await reload(A); const h2 = await held(A);
  check('먹거나 버린 간식은 새로고침해도 되살아나지 않음', h2.length === 1 && h2[0] === K.b + '@0.5', JSON.stringify(h2));
  await A.evaluate(() => { HELD.length = 0; refreshMe(); }); await A.waitForTimeout(1600);
  await reload(A); const h3 = await held(A);
  check('모두 버리면 새로고침 뒤에도 빈손', h3.length === 0, JSON.stringify(h3));

  /* ── 2부: 등록 → 새로고침, 같은 계정 두 탭 ── */
  await A.evaluate(k => { holdAdd([k.a, k.b]); }, K);
  await form(A, 'new', 'x', '1111'); await A.waitForTimeout(1800);
  await touch(A); await save(A);
  check('등록 뒤 서버에 손 간식 2개 저장', srvHeld('x').join() === [K.a, K.b].join(), JSON.stringify(srvHeld('x')));
  await reload(A); const h4 = await held(A);
  check('등록 직후 새로고침해도 손 간식이 남음', h4.join() === [K.a, K.b].join(), JSON.stringify(h4));
  const B = await ctx.newPage(); B.__tab = 'B';
  await B.goto(base + '/index.html', { waitUntil: 'domcontentloaded', timeout: 120000 }); await ready(B);
  await touch(B); const rb = await save(B);   /* 입장 전(손이 빈 상태)의 저장 */
  check('같은 계정 두 번째 탭이 입장 전에 저장해도 서버 손 간식이 빈 값으로 덮이지 않음', !!(rb && rb.ok) && srvHeld('x').join() === [K.a, K.b].join(), JSON.stringify({ rb, held: srvHeld('x') }));
  await inGame(B); const h5 = await held(B);
  check('두 번째 탭도 같은 손 간식을 들고 시작', h5.join() === [K.a, K.b].join(), JSON.stringify(h5));
  await touch(B); await save(B);
  check('두 번째 탭이 입장 뒤 저장해도 서버 손 간식 유지', srvHeld('x').join() === [K.a, K.b].join(), JSON.stringify(srvHeld('x')));
  await A.bringToFront(); await A.evaluate(() => { HELD.splice(0, 1); refreshMe(); });
  const h6 = await until(B, [K.b]);
  check('탭 A에서 하나 버리면 탭 B의 손에서도 사라짐(되살아나지 않음)', h6.join() === [K.b].join(), JSON.stringify(h6));
  await B.bringToFront(); await B.evaluate(k => { holdAdd([k.c]); }, K);
  const h7 = await until(A, [K.b, K.c]);
  check('탭 B에서 새로 든 간식이 탭 A에도 보임', h7.join() === [K.b, K.c].join(), JSON.stringify(h7));
  await touch(A); await A.bringToFront(); await save(A);
  check('맞춰진 뒤 서버 기록도 같은 내용', srvHeld('x').join() === [K.b, K.c].join(), JSON.stringify(srvHeld('x')));

  /* ── 3부: 다른 계정으로 이어하기 — 이전 계정의 손 간식이 넘어가지 않는다 ── */
  DB.y.data.held = JSON.stringify([{ k: K.a }]);
  await B.bringToFront(); await Promise.all([B.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 120000 }), form(B, 'load', 'y', '2222')]); await ready(B); await inGame(B);
  const h8 = await until(B, [K.a]); await B.waitForTimeout(2500); const now8 = await B.evaluate(() => localStorage.getItem('aic.heldNow'));
  check('이어하기 뒤 탭 B는 y 계정의 손 간식만 듦', h8.join() === [K.a].join(), JSON.stringify(h8) + ' / ' + now8);
  await A.bringToFront(); await A.evaluate(k => { try { holdAdd([k.c]); } catch (e) {} }, K); await A.waitForTimeout(6000);
  const now9 = await B.evaluate(() => JSON.parse(localStorage.getItem('aic.heldNow') || 'null'));
  check('계정이 바뀐 탭 A는 손 간식 기억을 건드리지 않음', !!now9 && now9.id === 'y' && now9.L.map(x => x.k).join() === [K.a].join() && (await held(B)).join() === [K.a].join(), JSON.stringify(now9));
  await B.bringToFront(); await touch(B); await save(B);
  check('y 계정 서버 기록에 x의 간식이 섞이지 않음', srvHeld('y').join() === [K.a].join(), JSON.stringify(srvHeld('y')));

  const pass = results.filter(Boolean).length;
  console.log(`\n${results.length}건 중 통과 ${pass} · 실패 ${results.length - pass}`);
  await browser.close(); srv.close(); process.exit(pass === results.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
