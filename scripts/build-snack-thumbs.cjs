/* 164 ⑤ (12/15 서인님): 간식 3D 그림을 미리 이미지 파일로 뽑는다 — 손에 든 간식과 같은 3D 모델(itemMesh)에서.
   사용: NODE_PATH=<playwright 가 있는 node_modules> node scripts/build-snack-thumbs.cjs
   결과: media/snack3d/a/<간식>.webp(가방 · 수첩 그림) · media/snack3d/b/<간식>.webp(주문 창 그림) · media/snack3d/manifest.js
   모델이나 그림 카메라 코드를 고치면 다시 실행해야 한다(qa/snack3d.test.cjs 가 지문으로 확인). 실제 제품 사진(QA287)이 있는 간식은 뽑지 않는다. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const { snack3dHash } = require('./snack3d-source.cjs');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'media', 'snack3d');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' };
(async () => {
  const srv = await new Promise(r => { const s = http.createServer((q, res) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const fp = path.join(ROOT, f); fs.readFile(fp, (e, b) => { if (e) { res.writeHead(404); res.end(); return } res.writeHead(200, { 'content-type': TYPES[path.extname(fp)] || 'application/octet-stream' }); res.end(b) }) }).listen(0, () => r(s)) });
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await browser.newPage({ viewport: { width: 800, height: 600 } });
  await p.addInitScript(() => { window.CINE_SNACK3D_OFF = 1; try { localStorage.setItem('aic.saveAsked', '1') } catch (e) {} });
  await p.goto('http://127.0.0.1:' + srv.address().port + '/index.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  for (let i = 0; i < 90 && !(await p.evaluate(() => typeof IT !== 'undefined' && typeof window.qa115Thumb === 'function' && !!(window.qa270 && qa270.thumb3d))); i++) await p.waitForTimeout(1000);
  const shots = await p.evaluate(async () => {
    const P = window.QA287SNACK || {}, keys = Object.keys(IT).filter(k => !P[k] && !isFlower(k)), out = { a: {}, b: {} };
    const webp = src => new Promise(res => { if (!src || !/^data:/.test(src)) return res(''); const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); res(c.toDataURL('image/webp', .9)) }; im.onerror = () => res(''); im.src = src });
    for (const k of keys) { out.a[k] = await webp(qa270.thumb3d(k)); out.b[k] = await webp(qa115Thumb(k)) }
    return out;
  });
  const list = { a: [], b: [] };
  for (const set of ['a', 'b']) {
    fs.mkdirSync(path.join(OUT, set), { recursive: true });
    for (const f of fs.readdirSync(path.join(OUT, set))) fs.unlinkSync(path.join(OUT, set, f));
    for (const [k, d] of Object.entries(shots[set])) { if (!/^data:image\/webp;base64,/.test(d)) { console.warn('건너뜀', set, k); continue } fs.writeFileSync(path.join(OUT, set, k + '.webp'), Buffer.from(d.split(',')[1], 'base64')); list[set].push(k) }
  }
  const man = { src: snack3dHash(ROOT), a: list.a.sort(), b: list.b.sort() };
  fs.writeFileSync(path.join(OUT, 'manifest.js'), '/* 164 ⑤: scripts/build-snack-thumbs.cjs 가 만든 파일 — 손으로 고치지 말 것. src = 3D 모델 · 그림 카메라 코드 지문 */\nwindow.CINE_SNACK3D=' + JSON.stringify(man) + ';\n');
  console.log('간식 3D 그림', list.a.length, '/', list.b.length, '개 · 지문', man.src);
  await browser.close(); srv.close();
})().catch(e => { console.error('실패', e.message); process.exit(1) });
