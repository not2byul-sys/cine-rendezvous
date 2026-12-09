#!/usr/bin/env node
/*
 * 19.1 · 로비 NPC 겹침 · 사물 통과 회귀 검사 (12/10)
 * 실제 게임에 입장해 NPC를 빠르게 여러 번 배회시키고(roamNext 앞당김), 일정 간격으로 위치를 기록한다.
 *  ① 사물 통과: 서 있는(앉지 않은) NPC 위치가 장애물 영역(blocked) 안 — 예전 위치에서 새로 들어간 경우만 센다
 *  ② 서로 겹침: 같은 층 · 같은 구역의 서 있는 NPC 두 명 중심 거리 < MIN_GAP
 * 사용: NODE_PATH=<playwright> node qa/regression/npc-collision.cjs [저장소] [초] [--strict]
 * 출력: 위반 표본(누가 · 어디서 · 언제). --strict 면 위반이 있으면 종료 코드 1.
 */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '../..')), SECS = +(process.argv[3] || 60), STRICT = process.argv.includes('--strict');
const MIN_GAP = 0.55;
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary' };
(async () => {
  const srv = await new Promise(r => { const s = http.createServer((q, res) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const fp = path.join(ROOT, f); if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(fp).pipe(res); }).listen(0, '127.0.0.1', () => r(s)); });
  const base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await browser.newContext({ viewport: { width: 480, height: 270 } })).newPage();
  await p.route('**/*', r => { const u = r.request().url(); if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return r.continue(); if (r.request().resourceType() === 'script') return r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }); return r.fulfill({ status: 404, body: '' }); });
  await p.addInitScript(() => { try { localStorage.setItem('aic.saveAsked', '1'); localStorage.setItem('aic.openchoc', JSON.stringify({ t: 1, st: 'gone' })); } catch (e) {} });
  await p.goto(base + '/index.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await p.waitForFunction(() => document.documentElement.dataset.cinemaReady, null, { timeout: 180000 });
  await p.evaluate(() => { const l = document.getElementById('cine-first-load'); l && l.remove(); const b = [...document.querySelectorAll('button')].find(b => /이대로 입장/.test(b.textContent)); b && b.click(); });
  for (let i = 0; i < 30 && !(await p.evaluate(() => typeof me !== 'undefined' && !!me)); i++) await p.waitForTimeout(1000);
  await p.waitForTimeout(2500); await p.evaluate(() => { try { QA338.close(); } catch (e) {} });
  const res = await p.evaluate(async ({ SECS, MIN_GAP }) => {
    const list = () => (typeof castActors === 'function' ? [...new Set([...NPCS, ...castActors()])] : NPCS).filter(c => c && c.userData && c.userData.npc && c.visible);
    const name = c => c.userData.displayName || c.userData.name || c.name || '?';
    const zn = c => { try { return zoneOf(c.position.x, c.position.z, c.userData.lvl); } catch (e) { return '?'; } };
    const standing = c => !c.userData.seat && !c.userData.sitAnim && !c.userData.counterStaff;
    const still = new Map(), stuck = new Map();const prevBlocked = new Map(), objHits = new Map(), pairHits = new Map(), wallHits = new Map(), last = new Map(); let samples = 0;
    // 장애물 목록(OBS)에 들어가지 않은 실제 사물: 벽(wall) 표시 · 6m 넘는 큰 물체 중 몸 높이(0.2~1.8m)에 걸리는 것
    if (!OBS) obsBuild();
    const B = new THREE.Box3(), extra = [];
    (typeof LAYI !== 'undefined' ? LAYI : []).forEach(it => { if (it.del || it.ceil || it.id === 'spawn') return; it.objs.forEach(e => { const o = e.o; if (!o || o.isSprite || o.isLight || (o.material && o.material.visible === false)) return; B.setFromObject(o); if (B.isEmpty()) return; const w = B.max.x - B.min.x, d = B.max.z - B.min.z, lvl = B.min.y > 3 ? 1 : 0, base = lvl * 4.2;
      if (B.max.y - base < .25 || B.min.y - base > 1.8) return; const inObs = !it.wall && w >= .08 && d >= .08 && w <= 6 && d <= 6; if (inObs) return;
      if (Math.min(w, d) > 1.2) return; extra.push({ id: it.id || it.name || '?', wall: !!it.wall, lvl, b: [B.min.x, B.max.x, B.min.z, B.max.z] }); }); });
    const crosses = (a, b, r) => { let lo = 0, hi = 1; for (const [at, dl, mn, mx] of [[a.x, b.x - a.x, r[0], r[1]], [a.z, b.z - a.z, r[2], r[3]]]) { if (Math.abs(dl) < 1e-9) { if (at <= mn || at >= mx) return false; continue; } let t0 = (mn - at) / dl, t1 = (mx - at) / dl; if (t0 > t1) [t0, t1] = [t1, t0]; lo = Math.max(lo, t0); hi = Math.min(hi, t1); if (lo >= hi) return false; } return hi > 0 && lo < 1; };
    const t0 = performance.now();
    while (performance.now() - t0 < SECS * 1000) {
      const t = performance.now() / 1000;
      for (const c of list()) { const u = c.userData; if (!u.path || !u.path.length) { if (u.roamNext == null || u.roamNext > t + 1.5) u.roamNext = t + Math.random() * 1.5; } }
      await new Promise(r => setTimeout(r, 150)); samples++;
      const L = list().filter(standing);
      for (const c of L) {
        const z = zn(c); if (!['L0', 'L1', 'B'].includes(z)) continue; const lv = z === 'L1' ? 1 : 0;
        let b = false; try { b = blocked(c.position.x, c.position.z, lv); } catch (e) {}
        const was = prevBlocked.get(c); prevBlocked.set(c, b);
        const lp = last.get(c), np = { x: c.position.x, z: c.position.z, lv, z }; last.set(c, np);
        if (lp && lp.lv === lv && lp.z === z) for (const e of extra) if (e.lvl === lv && crosses(lp, np, e.b)) { const k = name(c) + ' × ' + e.id + (e.wall ? '(벽)' : ''); const o = wallHits.get(k) || { n: 0, at: [] }; o.n++; if (o.at.length < 2) o.at.push([z, +lp.x.toFixed(2), +lp.z.toFixed(2), '→', +np.x.toFixed(2), +np.z.toFixed(2)]); wallHits.set(k, o); }
        if (b && was === false) { const k = name(c); const o = objHits.get(k) || { n: 0, at: [] }; o.n++; if (o.at.length < 3) o.at.push([z, +c.position.x.toFixed(2), +c.position.z.toFixed(2), (c.userData.path || []).length ? '걷는 중' : '멈춤']); objHits.set(k, o); }
      }
      for (const c of L) { const u=c.userData; const k=name(c); const s0=still.get(c); const moving=(u.path||[]).length>0; if(moving){ if(s0&&Math.hypot(s0.x-c.position.x,s0.z-c.position.z)<0.02){ if(t-s0.t>4){ const o=stuck.get(k)||{n:0,at:[]}; o.n++; if(o.at.length<2)o.at.push([zn(c),+c.position.x.toFixed(2),+c.position.z.toFixed(2)]); stuck.set(k,o); still.set(c,{x:c.position.x,z:c.position.z,t}); } } else still.set(c,{x:c.position.x,z:c.position.z,t}); } else still.delete(c); }
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
        const a = L[i], b = L[j]; if (a.userData.lvl !== b.userData.lvl || zn(a) !== zn(b)) continue;
        const d = Math.hypot(a.position.x - b.position.x, a.position.z - b.position.z);
        if (d < MIN_GAP) { const k = [name(a), name(b)].sort().join(' ↔ '); const o = pairHits.get(k) || { n: 0, min: 9, at: [] }; o.n++; o.min = Math.min(o.min, d); if (o.at.length < 3) o.at.push([zn(a), +a.position.x.toFixed(2), +a.position.z.toFixed(2), +d.toFixed(2)]); pairHits.set(k, o); }
      }
    }
    return { stuck:[...stuck].map(([k,v])=>({k,...v})), samples, extra: extra.length, wall: [...wallHits].map(([k, v]) => ({ k, ...v })), npcs: list().length, obj: [...objHits].map(([k, v]) => ({ k, ...v })), pair: [...pairHits].map(([k, v]) => ({ k, ...v, min: +v.min.toFixed(2) })) };
  }, { SECS, MIN_GAP });
  await browser.close(); srv.close();
  console.log(`표본 ${res.samples}회 · NPC ${res.npcs}명 · ${SECS}초`);
  console.log(`① 사물 안으로 들어감: ${res.obj.length}명`); for (const o of res.obj) console.log('   ' + o.k + ' ×' + o.n + ' ' + JSON.stringify(o.at));
  console.log(`③ 장애물 목록 밖 사물(벽 · 큰 물체 ${res.extra}개) 가로지름: ${res.wall.length}건`); for (const o of res.wall) console.log('   ' + o.k + ' ×' + o.n + ' ' + JSON.stringify(o.at));
  console.log(`② 서로 겹침(<${MIN_GAP}): ${res.pair.length}쌍`); for (const o of res.pair) console.log('   ' + o.k + ' ×' + o.n + ' 최소 ' + o.min + ' ' + JSON.stringify(o.at));
  console.log(`④ 걷는 중인데 4초 넘게 제자리: ${res.stuck.length}명`); for (const o of res.stuck) console.log('   ' + o.k + ' ×' + o.n + ' ' + JSON.stringify(o.at));
  process.exit(STRICT && (res.obj.length || res.pair.length || res.wall.length) ? 1 : 0);
})();
