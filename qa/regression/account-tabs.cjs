#!/usr/bin/env node
/* 탭 계정 안전 회귀 검사 (12/09 P0)
 * 고친 문제: 탭 A(계정 x)를 둔 채 같은 브라우저 탭 B에서 계정 y로 이어하기를 하면, 탭 A의 자동 저장이 y 이름으로 나가
 *           x가 손에 든 간식과 이후 획득물이 y 계정에 저장됐다.
 * 방법: /api/save 를 흉내 낸 가짜 서버(실계정 · 실서버 아님).
 * 사용: NODE_PATH=<playwright> node qa/regression/account-tabs.cjs [저장소 경로]   종료 코드: 모두 통과 0, 실패 1 */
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
  const DB = { y: { pin: '2222', data: { 'aic.keeps': JSON.stringify([{ nm: 'Y의 소품', from: 'Y' }]), 'aic.nick': JSON.stringify('와이') } } };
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


  /* 1) 한 탭 정상 흐름: 등록 → 저장 */
  const A = await ctx.newPage(); A.__tab = 'A'; await enter(A);
  await form(A, 'new', 'x', '1111'); await A.waitForTimeout(1500);
  await A.evaluate(() => { localStorage.setItem('aic.keeps', JSON.stringify([{ nm: 'X의 소품', from: 'X' }])); try { holdAdd(['rosebouquet']); } catch (e) { HELD.push({ k: 'rosebouquet' }); } });
  const r1 = await A.evaluate(() => QA341.push('save')); await A.waitForTimeout(500);
  check('한 탭: 등록 뒤 저장이 정상 동작', !!(r1 && r1.ok) && /X의 소품/.test(DB.x.data['aic.keeps'] || '') && /rosebouquet/.test(DB.x.data.held || '') && !(await stale(A)), JSON.stringify({ r1, held: DB.x.data.held }));

  /* 2) 같은 계정으로 탭을 하나 더 열어도 안내가 뜨지 않고 저장이 막히지 않는다 */
  const B = await ctx.newPage(); B.__tab = 'B'; await enter(B);
  await B.evaluate(() => { const k = JSON.parse(localStorage.getItem('aic.keeps') || '[]'); k.push({ nm: 'B탭 소품', from: 'B' }); localStorage.setItem('aic.keeps', JSON.stringify(k)); });
  let r2 = null; for (let i = 0; i < 8 && !r2; i++) { r2 = await B.evaluate(() => QA341.push('save')); if (!r2) await B.waitForTimeout(700); }   /* 자동 저장이 진행 중이면 잠시 뒤 다시 */
  await B.waitForTimeout(1500);
  check('같은 계정 두 탭: 안내 없음 · 저장 가능', /B탭 소품/.test(DB.x.data['aic.keeps'] || '') && !(await stale(A)) && !(await stale(B)), JSON.stringify(r2));

  /* 3) 탭 B에서 계정 y로 이어하기 → 탭 A는 저장을 멈추고 새로고침 안내만 보인다 */
  const y0 = JSON.stringify(DB.y.data); const n0 = LOG.length;
  await form(B, 'load', 'y', '2222');
  await B.waitForFunction(() => document.documentElement.dataset.cinemaReady, null, { timeout: 180000 }).catch(() => {});
  await B.waitForTimeout(5000);
  const sA = await stale(A);
  check('계정이 바뀐 탭 A에 새로고침 안내가 뜸(버튼은 새로고침 하나)', Array.isArray(sA) && sA.length === 1 && sA[0] === '새로고침', JSON.stringify(sA));
  check('탭 B(계정을 바꾼 탭)에는 안내가 뜨지 않음', !(await stale(B)));
  await A.bringToFront();
  const r3 = await A.evaluate(() => QA341.push('save'));
  await A.evaluate(() => { try { QA338.close(); } catch (e) {} });   /* 안내를 억지로 닫아도 */
  await A.waitForTimeout(23000);                                        /* 자동 저장 주기(20초)를 넘긴다 */
  const iLoad = LOG.findIndex((l, i) => i >= n0 && l.op === 'load' && l.id === 'y'); const fromA = LOG.slice(iLoad + 1).filter(l => l.tab === 'A');   /* 전환 전에 x로 나간 정상 저장은 제외 */
  check('탭 A는 계정이 바뀐 뒤 서버에 아무것도 보내지 않음(직접 호출 · 자동 저장 모두)', r3 === null && iLoad >= 0 && fromA.length === 0 && !LOG.some(l => l.tab === 'A' && l.id === 'y'), JSON.stringify({ r3, fromA: fromA.map(l => l.op + ':' + l.id) }));
  check('y 계정 기록에 x의 간식 · 소품이 섞이지 않음', !/rosebouquet/.test(DB.y.data.held || '') && !/X의 소품|B탭 소품/.test(DB.y.data['aic.keeps'] || '') && /Y의 소품/.test(DB.y.data['aic.keeps'] || ''), JSON.stringify({ keeps: DB.y.data['aic.keeps'], held: DB.y.data.held }));
  check('안내를 닫아도 다음 저장 시도 때 다시 뜸', Array.isArray(await stale(A)));
  check('x 계정 기록은 그대로(소품 유지)', /X의 소품/.test(DB.x.data['aic.keeps'] || ''), DB.x.data['aic.keeps']);

  /* 4) 탭 A에서 새로고침을 누르면 지금 계정(y)으로 이어지고, 그 뒤로는 정상 저장 */
  await Promise.all([A.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}), A.evaluate(() => { const b = document.querySelector('#qa338v[data-stale] .zb button'); b && b.click(); })]);
  await A.waitForFunction(() => document.documentElement.dataset.cinemaReady, null, { timeout: 180000 }).catch(() => {});
  for (let i = 0; i < 30 && !(await A.evaluate(() => typeof me !== 'undefined' && !!me).catch(() => false)); i++) await A.waitForTimeout(1000);
  await A.waitForTimeout(2500);
  const a4 = await A.evaluate(() => ({ acct: (QA341.acct() || {}).id, held: HELD.map(x => x.k) }));
  await A.evaluate(() => { const k = JSON.parse(localStorage.getItem('aic.keeps') || '[]'); k.push({ nm: '새로고침 뒤 소품', from: 'A' }); localStorage.setItem('aic.keeps', JSON.stringify(k)); });
  let r4 = null; for (let i = 0; i < 8 && !r4; i++) { r4 = await A.evaluate(() => QA341.push('save')); if (!r4) await A.waitForTimeout(700); }   /* 다른 저장이 진행 중이면 잠시 뒤 다시 */
  check('새로고침 뒤 탭 A는 y 계정으로 이어지고 이전 계정의 간식이 없음', a4.acct === 'y' && !a4.held.includes('rosebouquet') && !(await stale(A)), JSON.stringify(a4));
  await A.waitForTimeout(1500);   /* 20초 자동 저장이 먼저 같은 내용을 보냈으면 직접 호출은 null(바뀐 것 없음)이므로, 서버 기록으로 판정한다 */
  check('새로고침 뒤에는 y 계정으로 정상 저장', /새로고침 뒤 소품/.test(DB.y.data['aic.keeps'] || '') && !(await stale(A)), JSON.stringify(r4));

  /* 5) 계정이 없던 탭: 다른 탭에서 등록이 생기면 안내, 이 탭에서 직접 등록(온보딩 경로 포함)하면 안내 없음 */
  await A.close(); await B.close(); await ctx.close();   /* 3D 화면을 여러 개 띄워 두면 느려져 먼저 닫는다 */
  const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  await ctx2.route('**/*', r => { const q = r.request(), u = q.url(); if (u.includes('/api/save')) { let b = {}; try { b = JSON.parse(q.postData() || '{}'); } catch (e) {} LOG.push({ tab: 'C', op: b.op, id: b.id }); return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true,"taken":[]}' }); } if (u.includes('/api/')) return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":false}' }); if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return r.continue(); if (q.resourceType() === 'script') return r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }); return r.fulfill({ status: 404, body: '' }); });
  await ctx2.addInitScript(() => { try { if (!localStorage.getItem('aic.saveAsked')) { localStorage.setItem('aic.saveAsked', '1'); localStorage.setItem('aic.openchoc', JSON.stringify({ t: 1, st: 'gone' })); } } catch (e) {} });
  const C = await ctx2.newPage(); await enter(C);
  const r5 = await C.evaluate(async () => { localStorage.setItem('aic.acct', JSON.stringify({ id: 'c1', pin: '3333' })); QA341.claim(); return await QA341.push('create'); });
  check('계정 없던 탭에서 직접 등록(온보딩 경로와 같은 호출)하면 안내 없이 등록됨', !!(r5 && r5.ok) && !(await stale(C)), JSON.stringify(r5));
  const D = await ctx2.newPage(); await D.goto(base + '/ui545/tokens/tokens.css');   /* 같은 저장소를 쓰는 가벼운 탭 */
  await D.evaluate(() => { localStorage.setItem('aic.acct', JSON.stringify({ id: 'c2', pin: '4444' })); });
  await C.bringToFront(); await C.waitForTimeout(1500);
  const r6 = await C.evaluate(() => QA341.push('save'));
  check('다른 탭에서 계정이 바뀌면(등록 포함) 이 탭은 안내 + 저장 중단', Array.isArray(await stale(C)) && r6 === null, JSON.stringify(r6));

  const pass = results.filter(Boolean).length;
  console.log(`\n${results.length}건 중 통과 ${pass} · 실패 ${results.length - pass}`);
  await browser.close(); srv.close(); process.exit(pass === results.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
