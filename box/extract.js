// 박스 데이터 추출: 로컬에서 게임을 띄워 작동 단위(의자 1 · 테이블 1 · 매점 1 · 카페 1 · 계단 1 …)로 박스 목록을 뽑는다
const puppeteer = require('puppeteer-core');
const fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new',
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1280,800'] });
  const p = await b.newPage();
  p.on('pageerror', e => console.error('pageerror', String(e).slice(0, 200)));
  await p.goto('http://localhost:8765/index.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await new Promise(r => setTimeout(r, 25000));
  await p.evaluate(() => { const bt = [...document.querySelectorAll('button')].find(x => /이대로 입장/.test(x.textContent)); bt && bt.click(); });
  await new Promise(r => setTimeout(r, 35000));
  const res = await p.evaluate(fs_extract);
  fs.writeFileSync('/tmp/pp/boxes.json', JSON.stringify(res.boxes));
  console.log(JSON.stringify(res.stats));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });

function fs_extract() {
  const V = THREE.Vector3, bb = new THREE.Box3(), sz = new V(), c = new V(), q = new THREE.Quaternion(), sc = new V(), pos = new V(), E = new THREE.Euler();
  const R = v => Math.round(v * 100) / 100;
  const isAv = o => { for (let x = o; x; x = x.parent) { if (typeof me !== 'undefined' && x === me) return true; const u = x.userData || {}; if (u.legs || u.displayName || u.buff) return true } return false };
  const obox = m => { m.updateMatrixWorld(true); m.geometry.computeBoundingBox(); const g = m.geometry.boundingBox; g.getSize(sz); g.getCenter(c); m.matrixWorld.decompose(pos, q, sc); E.setFromQuaternion(q, 'YXZ'); const wc = c.clone().applyMatrix4(m.matrixWorld); return { x: R(wc.x), y: R(wc.y), z: R(wc.z), w: R(sz.x * Math.abs(sc.x)), h: R(sz.y * Math.abs(sc.y)), d: R(sz.z * Math.abs(sc.z)), rotY: R(E.y), shape: m.geometry.type === 'CylinderGeometry' ? 'cylinder' : 'box' } };
  const abox = o => { bb.setFromObject(o); bb.getSize(sz); bb.getCenter(c); return { x: R(c.x), y: R(c.y), z: R(c.z), w: R(sz.x), h: R(sz.y), d: R(sz.z), rotY: 0, shape: 'box' } };
  const out = [];
  const KW = [[/cineStaffTap\('booth'/, '매표소 창구'], [/cineStaffTap\('shop'/, '매점 카운터'], [/cineStaffTap\('cafe'/, '카페 카운터'], [/CineQuest\?\.phone/, '공중전화'], [/openPanel\('posters'|openAlicePosterInfo/, '포스터'], [/openPanel\('vchoice'\)/, '비디오 고르기'], [/A\.goup/, '아지트 나가는 계단'], [/A\.clubstop/, '아지트 스크린'], [/clubPick/, '비디오테이프'], [/clubSelf\('냉장고'/, '냉장고'], [/clubSelfEat/, '셀프 간식'], [/clubSelf\(/, '셀프 바'], [/PANELS\.archive/, '아카이브'], [/openPanel\('books'\)/, '책장'], [/openPanel\('shop'\)/, '굿즈'], [/askTrash/, '휴지통'], [/exitHall/, '상영관 출구'], [/walkTo\(me,HCX/, '상영관 문'], [/openPanel\('tt'\)/, '상영 시간표'], [/buyTicket/, '매표'], [/roofExit/, '3층 계단'], [/clubEnter|qa52Go/, '아지트 입구'], [/payphone|phone/i, '공중전화'], [/poster/i, '포스터']];
  const nameOf = m => { const a = m.userData.act || {}; let n = a.ctx; if (typeof n === 'function') { try { n = n() } catch (e) { n = '' } } if (typeof n !== 'string') n = ''; const f = String(a.fn || ''); if (!n) for (const [re, t] of KW) if (re.test(f)) { n = t; break } if (!n && (m.userData.hitDoor || m.userData.entryDoor)) n = '문'; if (!n && m.userData.hitTree) n = '트리'; if (!n) { let inf = a.info; if (typeof inf === 'function') { try { inf = inf() } catch (e) { inf = '' } } if (typeof inf === 'string' && inf) { n = inf.split(/[.!?。]/)[0].replace(/(이에요|예요|입니다|이래요|래요)$/, '').replace(/^.*?(한|된|있는|꽂힌|떨어진|붙은|걸린|놓인) /, '').trim(); if (n.length > 16) n = n.slice(-16) } } return n || '상호작용' };
  (INTER || []).forEach(m => { if (!m.geometry || isAv(m)) return; const f_ = String((m.userData.act || {}).fn || ''); if (/const talk=|selectAvatar\(|TK\.some\(k=>k\.hall===id/.test(f_)) return /* 사람(NPC · 직원) 터치 영역 제외 */; out.push(Object.assign({ name: nameOf(m), type: 'item' }, obox(m))) });
  const SK = { chair: '의자', sofa: '소파', bench: '벤치', cafe: '카페 의자', stool: '스툴' };
  (spotMeshes || []).forEach(m => { if (!m.geometry || isAv(m)) return; const s = m.userData.spot || {}; out.push(Object.assign({ name: SK[s.kind] || ('좌석 ' + (s.kind || '')), type: 'seat' }, obox(m))) });
  const FX = { 'chair-whole': ['의자', 'seat', 1], 'table-hit': ['테이블', 'table', 1], 'cafe-glb': ['카페', 'counter'], 'buvette-glb': ['매점', 'counter'], 'borne1-glb': ['원형 소파', 'seat'], 'Grete Jalk 118': ['라운지 체어', 'seat'], 'lobby-christmas-display': ['크리스마스 트리', 'item'], 'club-mini-tree': ['아지트 미니 트리', 'item'], 'l2-mini-tree': ['2층 미니 트리', 'item'], 'salon-door-glb': ['살롱 문', 'door'], 'roof-service-door': ['3층 계단 문', 'door'], 'salon-set-rug': ['살롱 러그', 'item'], 'club-worldcup-trophy': ['영화 월드컵 트로피', 'item'], 'club-members-register': ['아지트 방명록', 'item'], 'entrance-christmas-wreath': ['정문 리스', 'item'], 'tarot-card': ['타로 카드', 'item'] };
  S.children.forEach(o => { const f = FX[o.name]; if (f) out.push(Object.assign({ name: f[0], type: f[1] }, f[2] && o.isMesh ? obox(o) : abox(o))); else if (/^lobby-chandelier/.test(o.name || '')) out.push(Object.assign({ name: '샹들리에', type: 'item' }, abox(o))) });
  (window.cineTables || []).forEach(t => { if (t && t.hb && t.hb.geometry) out.push(Object.assign({ name: '테이블', type: 'table' }, obox(t.hb))) });
  let bil = null; S.traverse(x => { if (!bil && x.name === 'billetterie_body') bil = x }); if (bil) { let t = bil; while (t.parent && t.parent !== S) t = t.parent; out.push(Object.assign({ name: '매표소', type: 'counter' }, abox(t))) }
  S.children.forEach(o => { if (o.isMesh && !o.visible) { bb.setFromObject(o); bb.getSize(sz); bb.getCenter(c); if (Math.abs(c.x - 7.9) < .3 && Math.abs(c.z - 3.9) < .3 && sz.y > 4) out.push(Object.assign({ name: '로비 계단(1층↔2층)', type: 'stair' }, abox(o))) } });
  let rs = null; S.traverse(x => { if (!rs && x.name === 'roof-3f-stair-down') rs = x }); if (rs) out.push(Object.assign({ name: '3층 계단(3층↔2층)', type: 'stair' }, abox(rs)));
  // 중복 정리(같은 자리 · 비슷한 크기면 하나만)
  const pr = { stair: 0, counter: 1, door: 2, table: 3, seat: 4, item: 5 }; out.sort((a, b) => pr[a.type] - pr[b.type]);
  const kept = []; out.forEach(b => { if (kept.some(k => Math.hypot(k.x - b.x, k.z - b.z) < .25 && Math.abs(k.y - b.y) < .5 && Math.abs(k.w * k.d - b.w * b.d) < Math.max(.3, k.w * k.d * .6))) return; kept.push(b) });
  // 상영관 관람석 · 스크린
  Object.keys(HALLN).forEach(h => { const H = HALLN[h]; const ss = H.seats || []; const dx = ss.length > 1 ? (Math.abs(ss[1].x - ss[0].x) || .6) : .6; ss.forEach(s => kept.push({ name: '관람석 ' + h + '관 ' + s.label, type: 'seat', x: R(s.x), y: R(s.y + .06), z: R(s.z), w: R(Math.min(.62, dx * .95)), h: 1, d: .6, rotY: R(s.rot), shape: 'box' })); if (H.scr) { const b2 = new THREE.Box3().setFromObject(H.scr), c2 = b2.getCenter(new V()), z2 = b2.getSize(new V()); kept.push({ name: h + '관 스크린', type: 'item', x: R(c2.x), y: R(c2.y), z: R(c2.z), w: R(z2.x), h: R(z2.y), d: .05, rotY: 0, shape: 'box' }) } });
  // 벽 · 바닥 · 천장(얇은 판)
  const skip = new Set([...(INTER || []), ...(spotMeshes || [])]); const seen = new Set();
  S.traverse(o => { if (!o.isMesh || o.isSprite || skip.has(o) || isAv(o)) return; for (let x = o; x; x = x.parent) if (/snow|outdoor|street|sky|shadow|catcher/i.test(x.name || '')) return;
    bb.setFromObject(o); if (bb.isEmpty()) return; bb.getSize(sz); bb.getCenter(c); const d = [sz.x, sz.y, sz.z].sort((a, b) => a - b); if (!(d[1] >= 2.4 && d[0] <= .6 && d[2] <= 60)) return; if (c.z > 20.6 && Math.abs(c.x) < 150) return;
    const key = [c.x, c.y, c.z, sz.x, sz.y, sz.z].map(v => Math.round(v * 5)).join(','); if (seen.has(key)) return; seen.add(key);
    const nm = sz.y <= .6 ? (sz.y <= .6 && c.y > 4.6 && !(Math.abs(c.y - 5.14) < .4) ? '천장' : '바닥') : '벽';
    kept.push({ name: nm, type: 'structure', x: R(c.x), y: R(c.y), z: R(c.z), w: R(Math.max(sz.x, .02)), h: R(Math.max(sz.y, .02)), d: R(Math.max(sz.z, .02)), rotY: 0, shape: 'box' }) });
  const zone = b => b.x < 150 ? (b.y > 4.9 ? 'L1' : 'L0') : b.x < 250 ? 'H1' : b.x < 350 ? 'H2' : b.x < 450 ? 'H3' : b.x < 550 ? 'B' : b.x < 650 ? 'K' : b.x < 750 ? 'P' : 'R';
  const boxes = kept.map(b => ({ name: b.name, type: b.type, zone: zone(b), shape: b.shape, x: b.x, y: b.y, z: b.z, w: b.w, h: b.h, d: b.d, rotY: b.rotY }));
  const stats = boxes.reduce((a, b) => (a[b.type] = (a[b.type] || 0) + 1, a), { total: boxes.length });
  return { boxes, stats };
}
