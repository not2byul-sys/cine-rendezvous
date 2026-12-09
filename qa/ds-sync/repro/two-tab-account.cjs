#!/usr/bin/env node
/* 두 탭 계정 전환 점검 (12/09) — 실제 서버 대신 /api/save 를 흉내 낸 가짜 서버로, 실계정 없이 확인할 수 있는 부분만 본다.
 * 시나리오: 탭 A는 계정 X로 놀고 있다. 같은 브라우저의 탭 B에서 계정 Y로 '이어하기'를 한다. 탭 A는 새로고침하지 않는다.
 * 사용: NODE_PATH=<playwright> node two-tab-account.cjs [저장소 경로] */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(process.argv[2] || '.');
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
  const out = []; const say = (k, v) => { out.push([k, v]); console.log('· ' + k + ': ' + (typeof v === 'string' ? v : JSON.stringify(v))); };

  /* 탭 A: 계정 X 등록, 소품 1개 + 손에 간식 1개 */
  const A = await ctx.newPage(); A.__tab = 'A'; await enter(A);
  await form(A, 'new', 'x', '1111'); await A.waitForTimeout(1500);
  await A.evaluate(() => { localStorage.setItem('aic.keeps', JSON.stringify([{ nm: 'X의 소품', from: 'X' }])); try { holdAdd(['rosebouquet']); } catch (e) { HELD.push({ k: 'rosebouquet' }); } });
  await A.evaluate(() => QA341.push('save')); await A.waitForTimeout(800);
  say('1. 탭 A 준비(계정 x)', await ls(A)); say('   서버의 x', DB.x && DB.x.data && { keeps: DB.x.data['aic.keeps'], held: DB.x.data.held });

  /* 탭 B: 계정 Y로 이어하기 */
  const B = await ctx.newPage(); B.__tab = 'B'; await enter(B);
  const n0 = LOG.length;
  await form(B, 'load', 'y', '2222');
  await B.waitForFunction(() => document.documentElement.dataset.cinemaReady, null, { timeout: 180000 }).catch(() => {});
  await B.waitForTimeout(6000);
  say('2. 탭 B 이어하기 뒤(계정 y)', await ls(B).catch(e => String(e)));
  say('   그 순간 탭 A가 보는 저장소', await ls(A));

  /* 탭 A를 그대로 두고 자동 저장(20초 주기)을 기다린다 */
  await A.bringToFront(); await A.waitForTimeout(24000);
  say('3. 이어하기 이후 서버로 간 요청', LOG.slice(n0).map(l => `${l.tab}:${l.op}:${l.id} keeps=${l.keeps || ''} held=${l.held || ''}`));
  say('   서버의 y', { keeps: DB.y.data['aic.keeps'], held: DB.y.data.held });
  say('   서버의 x', { keeps: DB.x.data['aic.keeps'], held: DB.x.data.held });

  /* 탭 A에서 소품을 하나 더 얻는다(사용자는 자신이 x라고 생각) */
  await A.evaluate(() => { QA338.item('qa95_assets/snack/opening-chocolate.png', 'A에서 얻은 소품', { nm: 'A탭 소품', text: 't' }, () => { const k = JSON.parse(localStorage.getItem('aic.keeps') || '[]'); k.push({ nm: 'A탭 소품', from: 'A' }); localStorage.setItem('aic.keeps', JSON.stringify(k)); }); });
  await A.waitForTimeout(400); await A.evaluate(() => { const b = [...document.querySelectorAll('#qa338v .zb button')].find(b => /수집하기/.test(b.textContent)); b && b.click(); });
  await A.waitForTimeout(23000);
  say('4. 탭 A에서 소품 획득 뒤 서버의 y', { keeps: DB.y.data['aic.keeps'], held: DB.y.data.held });
  say('   서버의 x', { keeps: DB.x.data['aic.keeps'], held: DB.x.data.held });
  say('   탭 A 화면의 계정 표시', await A.evaluate(() => { try { return JSON.stringify(QA341.acct()) } catch (e) { return 'err' } }));
  const yHeld = DB.y.data.held || '', yKeeps = DB.y.data['aic.keeps'] || '';
  console.log('\n판정: y 계정에 x의 손 간식이 섞임 = ' + /rosebouquet/.test(yHeld) + ' · y 계정에 탭 A의 획득물이 들어감 = ' + /A탭 소품/.test(yKeeps) + ' · x 계정 소품 유지 = ' + /X의 소품/.test(DB.x.data['aic.keeps'] || ''));
  await browser.close(); srv.close();
})().catch(e => { console.error(e); process.exit(2); });
