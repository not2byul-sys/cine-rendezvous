#!/usr/bin/env node
/*
 * 3D 게임 통합 검사 (배포 전)
 *
 * 실제 게임을 열어 사람이 하는 순서대로 핵심 동작을 확인한다. 버튼은 실제 마우스 클릭(모바일은 터치)으로 누른다.
 *  1) 첫 입장: 캐릭터 화면 「이대로 입장」 → 개관 기념 초콜릿 자동 지급
 *  2) 카페·매점: 다가가서 주문창이 열리는지(동선·충돌)
 *  3) 카페 Thonet 209 의자: 선택 → 「의자 살펴보기」 → 카드 획득 창, 착석
 *  4) 출입문: 다가가면 열리고 5초 뒤 닫히는지
 *  5) 계단: 2층까지 올라갔다 내려오기
 *  6) 매표소: 「입장하기」 → 상영관 입장
 * 디자인 코드는 건드리지 않는다. UI 단독 검사는 qa/ui-scan.
 *
 * 사용:  node qa/game-check/check.cjs [--only=pc|mobile] [--pc=1280x720] [--out=폴더]
 * 결과:  qa/game-check/out/<시각>/report.md · report.json · <기기>/*.png
 * 2코어·소프트웨어 그래픽 기준 기기당 6~10분. 걷기·연출 시간은 실제보다 길게 나온다.
 */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const ARG = Object.fromEntries(process.argv.slice(2).map(a => { const m = a.match(/^--([^=]+)(?:=(.*))?$/); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const STAMP = new Date().toISOString().replace(/[-:]/g, '').replace(/\..+/, '').replace('T', '-');
const OUT = path.resolve(ARG.out || path.join(__dirname, 'out', STAMP));
const pcSize = String(ARG.pc || '1280x720').match(/^(\d+)x(\d+)$/) || [0, 1280, 720];
const DEVICES = [
  { id: 'pc', viewport: { width: +pcSize[1], height: +pcSize[2] }, mobile: false },
  { id: 'mobile', viewport: { width: 390, height: 844 }, mobile: true },
].filter(d => !ARG.only || ARG.only === d.id);

const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.mjs': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const serve = () => new Promise(res => {
  const s = http.createServer((q, r) => {
    let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html';
    const fp = path.join(ROOT, f);
    if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(fp).pipe(r);
  }).listen(0, '127.0.0.1', () => res(s));
});

async function runDevice(browser, base, dev) {
  const dir = path.join(OUT, dev.id); fs.mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: dev.viewport, deviceScaleFactor: 1, isMobile: dev.mobile, hasTouch: dev.mobile });
  const p = await ctx.newPage(); const errors = [];
  p.on('pageerror', e => errors.push(String(e.message).slice(0, 300)));
  await p.route('**/*', r => { const u = r.request().url(); if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return r.continue(); if (r.request().resourceType() === 'script') return r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }); return r.fulfill({ status: 404, body: '' }); });
  const t0 = Date.now(), log = m => console.log(`[${dev.id} ${((Date.now() - t0) / 1000).toFixed(0)}s] ${m}`);
  const ev = (f, a) => p.evaluate(f, a), wait = ms => p.waitForTimeout(ms);
  const until = async (fn, ms, a) => { for (let t = 0; t < ms; t += 500) { if (await ev(fn, a)) return true; await wait(500); } return false; };
  const press = (x, y) => dev.mobile ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
  const pressText = async (re, scope) => { const r = await ev(([src, sc]) => { const rx = new RegExp(src); const b = [...document.querySelectorAll(sc)].filter(b => { const q = b.getBoundingClientRect(); return q.width > 2 && q.height > 2 && rx.test((b.getAttribute('aria-label') || '') + ' ' + b.textContent.trim()); })[0]; if (!b) return null; const q = b.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2, h = document.elementFromPoint(x, y); return { x, y, hitSelf: h === b || b.contains(h), hit: h ? h.tagName.toLowerCase() + (h.id ? '#' + h.id : '') + (typeof h.className === 'string' && h.className ? '.' + h.className.split(' ')[0] : '') : null }; }, [re, scope || 'button']); if (!r) return null; await press(r.x, r.y); return r; };
  const shot = n => p.screenshot({ path: path.join(dir, n + '.png') });
  const results = []; const rec = (step, ok, detail) => { results.push({ step, ok: !!ok, detail }); log(`${ok ? 'OK  ' : 'FAIL'} ${step} ${detail ? JSON.stringify(detail) : ''}`); };
  const closeUI = () => ev(() => { try { UI545.modal.close(); } catch (e) {} try { closePanel(); } catch (e) {} document.querySelectorAll('dialog[open]').forEach(d => { try { d.close(); } catch (e) {} }); });

  await p.goto(base + '/index.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await p.waitForFunction(() => document.documentElement.dataset.cinemaReady, null, { timeout: 180000 });
  await ev(() => { const l = document.getElementById('cine-first-load'); l && l.remove(); }); await wait(3000);
  log('page ready');

  /* 1) 첫 입장 + 초콜릿 */
  const ent = await pressText('이대로 입장', '#qa338v button');
  const entered = await until(() => !document.querySelector('#qa338v') && typeof me !== 'undefined' && !!me, 40000);
  await wait(9000);
  const gift = await ev(() => ({ given: window.QA485 ? QA485.given() : null, state: (() => { try { return JSON.parse(localStorage.getItem('aic.openchoc') || 'null'); } catch (e) { return null; } })() }));
  rec('첫 입장 「이대로 입장」', ent && ent.hitSelf && entered, { hitSelf: ent && ent.hitSelf });
  rec('개관 기념 초콜릿 자동 지급', gift.given && gift.state && gift.state.st === 'held', gift.state); await shot('1-lobby-gift');

  /* 2) 카페·매점 주문 동선 */
  for (const k of ['cafe', 'shop']) {
    const t1 = Date.now();
    await ev(k => { const h = INTER.find(h => { const a = h.userData.act; return a && a.fn && a.fn.toString().includes("openPanel('" + k + "')"); }); approachObject(h.userData.act, h); }, k);
    const ok = await until(() => !!document.querySelector('dialog.vc-modal[open]') || !document.getElementById('pn').hidden, 120000);
    rec(`${k === 'cafe' ? '카페' : '매점'} 다가가서 주문창`, ok, { sec: +((Date.now() - t1) / 1000).toFixed(1) });
    await shot('2-' + k); await closeUI(); await wait(800);
  }

  /* 3) Thonet 209: 선택 → 「의자 살펴보기」 → 카드 · 착석 */
  await ev(() => { const it = LAYI.find(i => i.id === 'cafe-table-0'); window.__qaSp = it.spots[0].s; walkTo(me, __qaSp.x - 1, __qaSp.z, 'L0'); });
  await until(() => !me.userData.path?.length, 60000);
  await ev(() => { const it = LAYI.find(i => i.id === 'cafe-table-0'); const o = it.objs.map(e => e.o).find(o => o.isGroup) || it.objs[0].o; qa255Spot(__qaSp, o); }); await wait(1500);
  const look = await pressText('살펴', 'button');
  await wait(1500);
  const card = await ev(() => { const d = document.querySelector('dialog[open],.qa134,#qa338v'); const t = (d ? d.textContent : '') + ' ' + ((document.body.innerText.match(/[^\n]*토넷 209[^\n]*/) || [''])[0]); return t.replace(/\s+/g, ' ').trim().slice(0, 80) || null; });
  rec('Thonet 209 「의자 살펴보기」 → 카드', look && look.hitSelf && /토넷 209/.test(card || ''), { card }); await shot('3-thonet-card');
  const col = await pressText('수집하기', 'button'); await wait(1200);
  rec('카드 「수집하기」 → 창 닫힘', col && col.hitSelf && await ev(() => !document.querySelector('#qa338v,.qa134')), { hitSelf: col && col.hitSelf }); await closeUI(); await wait(800);
  await ev(() => sit(me, __qaSp)); const seated = await until(() => !!me.userData.seat, 30000);
  rec('Thonet 209 착석', seated, { seatHeight: await ev(() => +(+__qaSp.seatHeight).toFixed(3)) }); await wait(1200); await shot('4-thonet-seated');
  await ev(() => { try { standUp(me); } catch (e) {} }); await wait(1000);

  /* 4) 출입문 */
  const t2 = Date.now(); await ev(() => { const h = INTER.find(h => h.userData.entryDoor); approachObject(h.userData.act, h); });
  const opened = await until(() => Math.abs(ENTRY_DOORS[0]?.g.rotation.y || 0) > .2, 120000);
  const closed = opened && await until(() => Math.abs(ENTRY_DOORS[0].g.rotation.y) < .001, 20000);
  rec('출입문 열림 → 닫힘', opened && closed, { sec: +((Date.now() - t2) / 1000).toFixed(1) });

  /* 단계마다 로비 중앙에서 다시 출발(앞 단계 실패가 뒤로 번지지 않게) */
  const reset = () => ev(() => { try { standUp(me, true); } catch (e) {} me.userData.path = []; me.position.set(0, 0, 12); });
  /* 5) 계단: 출입문 앞에서 출발(실제 첫 동선) */
  await reset(); await ev(() => me.position.set(0, 0, 17.5));
  await ev(() => walkTo(me, STX, ST.z0 - .5, 'L1'));
  const up = await until(() => curZone(me) === 'L1' && !me.userData.path?.length, 120000);
  const upAt = await ev(() => +me.position.y.toFixed(2)); await shot('5-upstairs');
  await ev(() => walkTo(me, STX, ST.z1 + .9, 'L0'));
  const down = await until(() => curZone(me) === 'L0' && !me.userData.path?.length && me.position.y < .05, 120000);
  rec('계단 2층 왕복 (출입문 앞 출발)', up && down, { y2F: upAt, stuckAt: up ? null : await ev(() => [+me.position.x.toFixed(2), +me.position.z.toFixed(2)]) });

  /* 6) 매표소 → 상영관 */
  await reset(); await closeUI(); await ev(() => openPanel('booth')); await wait(1500);
  const bt = await pressText('입장하기', '#pn button');
  const inHall = await until(() => typeof space !== 'undefined' && space === 1, 90000);
  rec('매표소 「입장하기」 → 1관', bt && bt.hitSelf && inHall, { hitSelf: bt && bt.hitSelf, coveredBy: bt && !bt.hitSelf ? bt.hit : null }); await wait(2500); await shot('6-hall');

  await ctx.close();
  return { device: dev.id, viewport: dev.viewport, results, pageErrors: [...new Set(errors)].slice(0, 20) };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await serve(), base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const all = [];
  try { for (const dev of DEVICES) all.push(await runDevice(browser, base, dev)); } finally { await browser.close(); srv.close(); }
  let commit = '?'; try { commit = require('child_process').execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim(); } catch (e) {}
  const L = ['# 3D 게임 통합 검사 보고서', '', `- 시각: ${new Date().toISOString()}`, `- 커밋: ${commit}`, '- 버튼은 실제 클릭(모바일 터치). 이동은 게임의 다가가기·걷기 경로 그대로.', ''];
  for (const d of all) {
    L.push(`## ${d.device} (${d.viewport.width}×${d.viewport.height})`, '', '| 항목 | 결과 | 세부 |', '|---|---|---|');
    d.results.forEach(r => L.push(`| ${r.step} | ${r.ok ? '통과' : '**실패**'} | ${r.detail ? JSON.stringify(r.detail).replace(/\|/g, '/') : ''} |`));
    if (d.pageErrors.length) { L.push('', '페이지 오류:'); d.pageErrors.forEach(e => L.push('- ' + e)); }
    L.push('');
  }
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(all, null, 1));
  fs.writeFileSync(path.join(OUT, 'report.md'), L.join('\n'));
  const fail = all.reduce((s, d) => s + d.results.filter(r => !r.ok).length + d.pageErrors.length, 0);
  console.log(`\n보고서: ${path.join(OUT, 'report.md')}  (실패 ${fail}건)`);
  process.exitCode = fail ? 1 : 0;
})().catch(e => { console.error(e); process.exit(1); });
