#!/usr/bin/env node
/* C01 보조 — 실제 페이지에서 스타일시트가 적용되는 순서(document.styleSheets)를 기록. 사용: node qa/ds-sync/runtime-order.cjs [--json=파일] */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..'); const arg = process.argv.find(a => a.startsWith('--json='));
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary' };
(async () => {
  const srv = await new Promise(res => { const s = http.createServer((q, r) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const fp = path.join(ROOT, f); if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(fp).pipe(r); }).listen(0, '127.0.0.1', () => res(s)); });
  const base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  await p.route('**/*', r => { const u = r.request().url(); if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return r.continue(); if (r.request().resourceType() === 'script') return r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }); return r.fulfill({ status: 404, body: '' }); });
  await p.goto(base + '/index.html?nodice', { waitUntil: 'domcontentloaded', timeout: 180000 });
  await p.waitForFunction(() => document.documentElement.dataset.cinemaReady && typeof me !== 'undefined' && !!me, null, { timeout: 240000 });
  await p.waitForTimeout(3000);
  const snap = () => p.evaluate(() => [...document.styleSheets].map((s, i) => { const n = s.ownerNode; let rules = null, imp = 0; try { rules = s.cssRules.length; } catch (e) {} return { i: i + 1, kind: n && n.tagName === 'LINK' ? 'link' : 'style', id: n && n.id || null, href: s.href ? s.href.replace(location.origin + '/', '') : null, parent: n && n.parentNode ? n.parentNode.nodeName.toLowerCase() : null, rules, chars: n && n.tagName === 'STYLE' ? n.textContent.length : null }; }));
  const lobby = await snap();
  /* 창을 몇 개 열면 그때 주입되는 시트가 더 생기는지 확인 */
  await p.evaluate(async () => { for (const k of ['shop', 'booth', 'tt']) { try { await openPanel(k); } catch (e) {} await new Promise(r => setTimeout(r, 400)); try { closePanel(); UI545.modal.close(); } catch (e) {} } });
  await p.waitForTimeout(800);
  const after = await snap();
  const out = { commit: (() => { try { return require('child_process').execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim(); } catch (e) { return '?'; } })(), atLobby: lobby, afterOpeningPanels: after.length, addedByPanels: after.filter(a => !lobby.some(l => l.id === a.id && l.href === a.href && l.chars === a.chars)).map(a => a.id || a.href || 'style(' + a.chars + ')') };
  if (arg) fs.writeFileSync(arg.slice(7), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out.atLobby.map(s => s.i + ' ' + s.kind + ' ' + (s.href || '#' + (s.id || '') + '(' + s.chars + ')') + ' @' + s.parent + ' rules=' + s.rules)), out.afterOpeningPanels, out.addedByPanels);
  await browser.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
