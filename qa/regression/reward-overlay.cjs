#!/usr/bin/env node
/*
 * 답례 소품 · 카드 획득 화면 회귀 검사 (12/09)
 *
 * 고친 문제: NPC에게 선물하면 답례 소품 화면과 카드 화면이 따로 뜨는데, 소품 화면이 떠 있을 때 카드 화면이 오면
 * 소품 화면이 콜백 없이 닫혀 소품이 저장되지 않았고, '받았다' 표시(aic.meet[이름].gift)만 남아 다시 받을 수도 없었다.
 *
 * 사용: NODE_PATH=<playwright가 있는 node_modules> node qa/regression/reward-overlay.cjs [저장소 경로]
 * 종료 코드: 모두 통과 0, 하나라도 실패 1.  (브라우저가 필요해 `node --test qa/*.cjs` 대상이 아니다 — 하위 폴더에 둔다)
 */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '../..'));
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary' };
const IMG = 'qa95_assets/snack/opening-chocolate.webp';
(async () => {
  const srv = await new Promise(r => { const s = http.createServer((q, res) => { let f = decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; const fp = path.join(ROOT, f); if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(fp).pipe(res); }).listen(0, '127.0.0.1', () => r(s)); });
  const base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const p = await ctx.newPage();
  await p.route('**/*', r => { const u = r.request().url(); if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return r.continue(); if (r.request().resourceType() === 'script') return r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }); return r.fulfill({ status: 404, body: '' }); });
  await p.addInitScript(() => { try { if (!localStorage.getItem('aic.saveAsked')) { localStorage.setItem('aic.saveAsked', '1'); localStorage.setItem('aic.openchoc', JSON.stringify({ t: 1, st: 'gone' })); } } catch (e) {} });
  const enter = async () => {
    await p.goto(base + '/index.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => document.documentElement.dataset.cinemaReady, null, { timeout: 180000 });
    await p.evaluate(() => { const l = document.getElementById('cine-first-load'); l && l.remove(); const b = [...document.querySelectorAll('button')].find(b => /이대로 입장/.test(b.textContent)); b && b.click(); });
    for (let i = 0; i < 30 && !(await p.evaluate(() => typeof me !== 'undefined' && !!me)); i++) await p.waitForTimeout(1000);
    await p.waitForTimeout(2500);
    await p.evaluate(() => { try { QA338.close(); } catch (e) {} });
  };
  const title = () => p.evaluate(() => { const v = document.getElementById('qa338v'); return v ? ((v.querySelector('.tt') || {}).innerText || '').replace(/\n/g, ' ') : null; });
  const take = () => p.evaluate(() => { const b = [...document.querySelectorAll('#qa338v .zb button')].find(b => /수집하기/.test(b.textContent)); if (!b) return false; b.click(); return true; });
  const store = () => p.evaluate(() => { const J = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }; const M = J('aic.meet') || {}; return { gift: Object.fromEntries(Object.entries(M).filter(([, r]) => r.gift).map(([n]) => [n, 1])), keeps: (J('aic.keeps') || []).map(k => k.nm + ' ← ' + k.from) }; });
  const results = []; const check = (name, ok, detail) => { results.push({ name, ok: !!ok, detail }); console.log((ok ? '통과' : '실패') + ' · ' + name + (detail ? ' — ' + detail : '')); };

  await enter();
  /* 1) 소품 화면이 떠 있을 때 카드 화면이 와도 소품이 밀려나지 않고, 둘 다 차례로 수집된다 */
  await p.evaluate(src => { window.__r = { item: 0, card: 0 }; QA338.item(src, '소품 A를 받았어요.', { nm: '소품 A', text: 't' }, () => { window.__r.item++; }); }, IMG);
  await p.waitForTimeout(300); const a1 = await title();
  await p.evaluate(src => { QA338.card(src, () => { window.__r.card++; }, () => {}, { text: 'b' }, '카드 A를 받았어요.'); }, IMG);
  await p.waitForTimeout(400); const a2 = await title();
  await take(); let a3 = null; for (let i = 0; i < 12 && !(a3 = await title()); i++) await p.waitForTimeout(300);
  await take(); await p.waitForTimeout(800); const a4 = await title();
  const ra = await p.evaluate(() => window.__r);
  check('소품 화면 위로 카드가 와도 소품 화면 유지', a1 === '소품 A를 받았어요.' && a2 === '소품 A를 받았어요.', `${a1} → ${a2}`);
  check('소품 수집 뒤 카드 화면이 이어서 뜸', a3 === '카드 A를 받았어요.' && a4 === null, `${a3} → ${a4}`);
  check('소품 · 카드 콜백이 각각 한 번', ra.item === 1 && ra.card === 1, JSON.stringify(ra));
  /* 2) 카드가 먼저여도 둘 다 수집된다(기존 동작 유지) */
  await p.evaluate(src => { window.__r = { item: 0, card: 0 }; QA338.card(src, () => { window.__r.card++; }, () => {}, { text: 'b' }, '카드 B를 받았어요.'); QA338.item(src, '소품 B를 받았어요.', { nm: '소품 B', text: 't' }, () => { window.__r.item++; }); }, IMG);
  await p.waitForTimeout(800); const b1 = await title(); await take(); let b2 = null; for (let i = 0; i < 12 && !(b2 = await title()); i++) await p.waitForTimeout(300); await take(); await p.waitForTimeout(800);
  const rb = await p.evaluate(() => window.__r);
  check('카드가 먼저일 때 카드 → 소품 순서로 둘 다 수집', b1 === '카드 B를 받았어요.' && b2 === '소품 B를 받았어요.' && rb.item === 1 && rb.card === 1, `${b1} → ${b2} ${JSON.stringify(rb)}`);
  /* 3) 수집하기를 빠르게 두 번 눌러도 콜백은 한 번 */
  await p.evaluate(src => { window.__r = { item: 0 }; QA338.item(src, '소품 C를 받았어요.', { nm: '소품 C', text: 't' }, () => { window.__r.item++; }); }, IMG);
  await p.waitForTimeout(300);
  await p.evaluate(() => { const b = [...document.querySelectorAll('#qa338v .zb button')].find(b => /수집하기/.test(b.textContent)); b.click(); b.click(); });
  await p.waitForTimeout(600);
  check('수집하기 연타에도 콜백 한 번', (await p.evaluate(() => window.__r.item)) === 1, String(await p.evaluate(() => window.__r.item)));

  /* 4) 실제 선물 흐름: 화면이 뜨기 전에 새로고침하면 '받았다' 표시가 남지 않고, 다음 선물에서 다시 받는다 */
  const gift = name => p.evaluate(name => { let g = null; S.traverse(o => { if (!g && o.userData && o.userData.displayName === name && o !== me) g = o; }); const k = Object.keys(IT).find(k => { try { return isFlower(k); } catch (e) { return false; } }) || Object.keys(IT)[0]; HELD.push({ k }); GIFT_TARGET = g; giveItem(HELD.length - 1); return g.userData.displayName; }, name);
  const who = await gift('마들렌 할머니');
  await p.waitForTimeout(1000); const s0 = await store();
  check('선물 직후(답례 화면 뜨기 전) 받았다 표시 없음', !s0.gift[who], who + ' ' + JSON.stringify(s0));
  await enter(); const s1 = await store();
  check('그 상태로 새로고침해도 표시 · 소품 모두 없음(유실 아님)', !s1.gift[who] && !s1.keeps.length, JSON.stringify(s1));
  const who2 = await gift(who);
  let t = null; for (let i = 0; i < 24 && !(t = await title()); i++) await p.waitForTimeout(500);
  check('다시 선물하면 답례 화면이 뜸', !!t && /받았어요/.test(t), who2 + ' / ' + t);
  /* 답례 화면이 떠 있는 동안 카드 화면이 와도 유지 */
  await p.evaluate(src => { QA338.card(src, () => {}, () => {}, { text: 'b' }, '카드 D를 받았어요.'); }, IMG); await p.waitForTimeout(700);
  check('답례 화면 위로 카드가 와도 답례 화면 유지', (await title()) === t, String(await title()));
  await take(); await p.waitForTimeout(1500); const s2 = await store();
  check('수집하면 소품 저장 + 받았다 표시 기록', !!s2.gift[who2] && s2.keeps.length === 1, JSON.stringify(s2));
  await take(); await p.waitForTimeout(600);
  await gift(who); await p.waitForTimeout(6500); const s3 = await store();
  const t3 = await title(); /* 이때 카드 획득 화면은 뜰 수 있다(카드는 답례 소품과 별개). 답례 소품 화면이 다시 뜨지 않고 소품이 늘지 않으면 통과 */
  check('같은 인물에게 다시 선물해도 답례 소품은 한 번만', !(t3 && /‘/.test(t3)) && s3.keeps.length === 1, JSON.stringify(s3) + ' / 화면: ' + t3);
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });
  await enter(); const s4 = await store();
  check('새로고침 뒤에도 소품 · 표시 유지', !!s4.gift[who2] && s4.keeps.length === 1, JSON.stringify(s4));

  /* 5) 버리기: 소품은 저장하지 않고 '받았다'만 기록, 다시 선물해도 답례 없음 (새 화면에서는 버리기 버튼이 CSS로 숨겨져 있어 코드로 누른다) */
  const drop = () => p.evaluate(() => { const b = [...document.querySelectorAll('#qa338v .zb button')].find(b => /버리기/.test(b.textContent)); if (!b) return false; b.click(); return true; });
  const waitItem = async () => { let t = null; for (let i = 0; i < 24 && !((t = await title()) && /‘/.test(t)); i++) { if (t && !/‘/.test(t)) await take(); await p.waitForTimeout(500); } return t; };
  const who5 = await gift('클로에'); const t5 = await waitItem();
  const d5 = await drop(); await p.waitForTimeout(800); const s5 = await store();
  check('버리기를 누르면 소품 저장 없이 받았다 표시만 기록', !!t5 && d5 && !!s5.gift[who5] && s5.keeps.length === 1, t5 + ' / ' + JSON.stringify(s5));
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });
  await gift(who5); await p.waitForTimeout(6500); const t5b = await title(); const s5b = await store();
  check('버린 뒤 같은 인물에게 다시 선물해도 답례 소품 없음', !(t5b && /‘/.test(t5b)) && s5b.keeps.length === 1, JSON.stringify(s5b) + ' / 화면: ' + t5b);
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });

  /* 앞 단계에서 대기 중인 카드 화면이 남아 있으면 다음 단계의 확인 창을 밀어내므로, 3초 동안 아무 화면도 뜨지 않을 때까지 받아서 비운다(순서 의존 제거) */
  for (let quiet = 0, i = 0; quiet < 6 && i < 60; i++) { if (await title()) { quiet = 0; if (!(await take())) await p.evaluate(() => { try { QA338.close(); } catch (e) {} }); } else quiet++; await p.waitForTimeout(500); }
  /* 6) 답례 화면이 다른 QA338 화면(확인 창 등)에 밀려 선택 없이 닫힌 경우: 소품 · 표시 모두 기록되지 않고, 60초 뒤(또는 새로고침 뒤) 다시 받을 수 있다 */
  const who6 = await gift('에밀 감독'); const t6 = await waitItem();
  await p.evaluate(() => { QA338.ask('표본 확인 창', '확인', () => {}); }); await p.waitForTimeout(500);
  const t6b = await p.evaluate(() => { const v = document.getElementById('qa338v'); return v ? v.innerText.replace(/\n+/g, ' ').slice(0, 30) : null; });
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} }); const s6 = await store();
  check('다른 화면에 밀려 닫혀도 유실 표시가 남지 않음', !!t6 && /표본 확인 창/.test(t6b || '') && !s6.gift[who6] && s6.keeps.length === 1, t6 + ' → ' + t6b + ' / ' + JSON.stringify(s6));
  await gift(who6); await p.waitForTimeout(6500); const t6c = await title();
  check('밀린 직후 60초 안에는 같은 답례를 다시 시작하지 않음', !(t6c && /‘/.test(t6c)), '화면: ' + t6c);
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });
  await p.evaluate(n => { window.QA338RET.set(n, Date.now() - 61000); }, who6);
  await gift(who6); const t6d = await waitItem(); await take(); await p.waitForTimeout(1000); const s6d = await store();
  check('60초가 지나면 다시 선물해 답례를 받을 수 있음', !!t6d && !!s6d.gift[who6] && s6d.keeps.length === 2, t6d + ' / ' + JSON.stringify(s6d));
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });

  /* 7) 답례 화면이 떠 있는 사이 다른 탭이 같은 답례를 이미 받은 것으로 기록한 경우: 한 번 더 저장하지 않는다 */
  const who7 = await gift('알프레도 할아버지'); const t7 = await waitItem();
  await p.evaluate(n => { const M = JSON.parse(localStorage.getItem('aic.meet') || '{}'); (M[n] = M[n] || { days: [], first: Date.now() }).gift = 1; localStorage.setItem('aic.meet', JSON.stringify(M)); }, who7);
  await take(); await p.waitForTimeout(1000); const s7 = await store();
  check('이미 받은 것으로 기록돼 있으면 중복 저장하지 않음', !!t7 && s7.keeps.length === 2, t7 + ' / ' + JSON.stringify(s7));
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });

  /* 7-b) 중복이라 저장하지 않았을 때는 '넣었어요' 토스트를 띄우지 않는다 */
  const toastText = () => p.evaluate(() => (document.getElementById('toast') || {}).textContent || '');
  await p.evaluate(n => { const M = JSON.parse(localStorage.getItem('aic.meet') || '{}'); delete M[n].gift; localStorage.setItem('aic.meet', JSON.stringify(M)); window.QA338RET.delete(n); }, who7);
  await gift(who7); const t7b = await waitItem();
  await p.evaluate(n => { const M = JSON.parse(localStorage.getItem('aic.meet') || '{}'); M[n].gift = 1; localStorage.setItem('aic.meet', JSON.stringify(M)); document.getElementById('toast').textContent = '(비움)'; }, who7);
  await take(); await p.waitForTimeout(800); const tt7 = await toastText(); const s7b = await store();
  check('중복으로 저장하지 않을 때는 넣었다는 토스트도 없음', !!t7b && tt7 === '(비움)' && s7b.keeps.length === 2, '토스트: ' + tt7 + ' / ' + JSON.stringify(s7b));
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });

  /* 9) 계정 일치: 답례 화면이 떠 있는 사이 같은 브라우저의 다른 탭에서 계정이 바뀌면, 이 탭의 낡은 답례는 저장 · 표시 · 토스트 모두 하지 않는다 */
  // The account guard deliberately latches stale until a real reload. Keep the original
  // fixture account and reload between account-change scenarios; closing a modal is not a reset.
  const originalAccount = await p.evaluate(() => localStorage.getItem('aic.acct'));
  const staleView = () => p.locator('#qa338v[data-stale]').count();
  const restoreAccountAndEnter = async () => {
    await p.evaluate(value => {
      if (value === null) localStorage.removeItem('aic.acct');
      else localStorage.setItem('aic.acct', value);
    }, originalAccount);
    await enter();
    const current = await p.evaluate(() => localStorage.getItem('aic.acct'));
    if (current !== originalAccount || await staleView()) throw new Error('계정 검사 격리 실패: 새 탭 소유 계정이 초기 검사 계정과 다름');
  };
  const who9 = await gift('올드 톰'); const t9 = await waitItem();
  const tab2 = await ctx.newPage();
  await tab2.route('**/*', r => { const u = r.request().url(); if (u.startsWith(base)) return r.continue(); return r.fulfill({ status: 404, body: '' }); });
  await tab2.goto(base + '/ui545/tokens/tokens.css', { waitUntil: 'domcontentloaded' });
  const acctB = await tab2.evaluate(() => { const before = localStorage.getItem('aic.acct'); localStorage.setItem('aic.acct', JSON.stringify({ id: 'tab-b', pin: '0000' })); return { before, after: localStorage.getItem('aic.acct') }; });
  await tab2.close();
  await p.evaluate(() => { document.getElementById('toast').textContent = '(비움)'; });
  await take(); await p.waitForTimeout(800); const s9 = await store(); const tt9 = await toastText();
  check('다른 탭에서 계정이 바뀌면 낡은 답례를 저장하지 않음(소품 · 표시 · 토스트 없음)', !!t9 && acctB.before !== acctB.after && !s9.gift[who9] && s9.keeps.length === 2 && tt9 === '(비움)', t9 + ' / 계정 ' + acctB.before + ' → ' + acctB.after + ' / ' + JSON.stringify(s9) + ' / 토스트: ' + tt9);
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });
  await restoreAccountAndEnter();
  /* 9-b) 화면이 뜨기 전에 계정이 바뀐 경우: 답례 화면 자체를 띄우지 않는다 */
  // Count the actual item-view attempt, even if a stale-account modal would mask it.
  await p.evaluate(() => {
    window.__rewardAttempts9b = 0;
    const item = QA338.item;
    QA338.item = function (...args) {
      if (String(args[1] || '').includes('미스 모지')) window.__rewardAttempts9b++;
      return item.apply(this, args);
    };
  });
  const who9b = await gift('미스 모지'); await p.waitForTimeout(300);
  await p.evaluate(() => { localStorage.setItem('aic.acct', JSON.stringify({ id: 'tab-c', pin: '0000' })); });
  await p.waitForTimeout(6500); const t9b = await title(); const s9b = await store();
  const attempts9b = await p.evaluate(() => window.__rewardAttempts9b);
  check('답례 화면이 뜨기 전에 계정이 바뀌면 화면을 띄우지 않음', attempts9b === 0 && !(t9b && /‘/.test(t9b)) && !s9b.gift[who9b] && s9b.keeps.length === 2, '표시 시도: ' + attempts9b + ' / 화면: ' + t9b + ' / ' + JSON.stringify(s9b));
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });
  /* 9-c) 계정이 그대로면 정상 저장(위 방어가 평소 흐름을 막지 않는지) */
  // 9-c is a normal, non-stale session, not a continuation of the deliberately invalid one.
  // Reload also clears the previous page's pending reward timers and 60s in-memory busy map.
  await restoreAccountAndEnter();
  const before9c = await store();
  if (before9c.gift[who9b] || before9c.keeps.length !== 2) throw new Error('9-c 시작 상태 불일치: ' + JSON.stringify(before9c));
  await gift(who9b); const t9c = await waitItem(); await p.evaluate(() => { document.getElementById('toast').textContent = '(비움)'; }); const took9c = await take(); await p.waitForTimeout(800); const s9c = await store(); const tt9c = await toastText();
  const account9c = await p.evaluate(() => localStorage.getItem('aic.acct'));
  const stale9c = await staleView();
  check('계정이 그대로면 저장 · 표시 · 토스트 정상', !!t9c && t9c.includes(who9b) && /‘/.test(t9c) && took9c && account9c === originalAccount && !stale9c && !!s9c.gift[who9b] && s9c.keeps.length === 3 && tt9c !== '(비움)' && !!tt9c, '화면: ' + t9c + ' / 수집: ' + took9c + ' / stale: ' + stale9c + ' / ' + JSON.stringify(s9c) + ' / 토스트: ' + tt9c);
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });

  /* 8) 답례 화면이 떠 있는 동안 화면의 다른 조작이 막혀 있는지(다른 화면을 열어 밀어낼 수 없는지) */
  const who8 = await gift('마들렌 할머니'); await p.waitForTimeout(500);
  await p.evaluate(src => { QA338.item(src, '소품 E를 받았어요.', { nm: '소품 E', text: 't' }, () => {}); }, IMG); await p.waitForTimeout(600);
  const cover = await p.evaluate(() => { const pts = [[innerWidth / 2, innerHeight - 40], [40, 34], [innerWidth - 60, 34], [innerWidth / 2, innerHeight / 2], [60, innerHeight / 2]]; return pts.map(([x, y]) => { const e = document.elementFromPoint(x, y); return !!(e && e.closest('#qa338v')); }); });
  check('획득 화면이 화면 전체(퀵바 · 상단 버튼 · 가운데)를 덮어 다른 조작을 막음', cover.every(Boolean), JSON.stringify(cover));
  await p.evaluate(() => { try { QA338.close(); } catch (e) {} });

  await browser.close(); srv.close();
  const bad = results.filter(r => !r.ok).length; console.log(`\n${results.length}건 중 통과 ${results.length - bad} · 실패 ${bad}`); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
