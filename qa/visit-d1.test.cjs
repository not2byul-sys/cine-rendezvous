/* 칸반 98: D1 방문객 번호 — 로컬 SQLite(같은 SQL · 같은 스키마)로 D1 처럼 문장 단위 직렬 실행을 흉내 내 시험한다.
   실제 D1 동시성은 preview 바인딩 연결 후 따로 확인(#9 7670595027). */
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
let DatabaseSync; try { ({ DatabaseSync } = require('node:sqlite')); } catch (e) {}
const schema = fs.readFileSync(path.join(__dirname, '../migrations/d1/0001_visitor.sql'), 'utf8');
const load = () => import(path.join(__dirname, '../functions/api/visit.js'));
function fakeD1({ failEvery = 0, jitter = true } = {}) {
  const db = new DatabaseSync(':memory:'); db.exec(schema); let n = 0, writes = 0, reads = 0;
  const later = fn => new Promise((ok, no) => setTimeout(() => { try { ok(fn()) } catch (e) { no(e) } }, jitter ? Math.random() * 4 : 0));
  const conv = sql => sql.replace(/\?(\d+)/g, '?');
  return { raw: db, stats: () => ({ reads, writes }), prepare(sql) { return { bind(...a) { return { first: () => later(() => { if (failEvery && ++n % failEvery === 0) throw new Error('D1_ERROR: simulated'); reads++; return db.prepare(conv(sql)).get(...a) ?? null }), run: () => later(() => { if (failEvery && ++n % failEvery === 0) throw new Error('D1_ERROR: simulated'); writes++; return db.prepare(conv(sql)).run(...a) }) }; }, first() { return this.bind().first(); } }; } };
}
const req = body => new Request('https://x.pages.dev/api/visit', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) });
const skip = !DatabaseSync && 'node:sqlite 없음';

test('D1 방문객 번호: 000001부터 차례로, 같은 uid 는 같은 번호(재접속)', { skip }, async () => {
  const { onRequestPost } = await load(); const env = { VISITOR_DB: fakeD1() };
  const a = await (await onRequestPost({ request: req({ uid: 'user-a' }), env })).json();
  const b = await (await onRequestPost({ request: req({ uid: 'user-b' }), env })).json();
  const a2 = await (await onRequestPost({ request: req({ uid: 'user-a' }), env })).json();
  assert.equal(a.no, '000001'); assert.equal(b.no, '000002'); assert.equal(a2.no, '000001');
  assert.match(String(a.month), /^\d{2}$/); assert.ok(Number.isFinite(a.now));
});

test('D1 방문객 번호: 동시 100건(서로 다른 uid 60 + 같은 uid 40) — 번호 중복 0 · 같은 uid 같은 번호 · 빈 번호 없음', { skip }, async () => {
  const { onRequestPost } = await load(); const D = fakeD1(); const env = { VISITOR_DB: D };
  const uids = [...Array(60)].map((_, i) => 'u' + String(i).padStart(3, '0')).concat([...Array(40)].map((_, i) => 'same-' + (i % 4)));
  const t0 = Date.now(); const res = await Promise.all(uids.map(u => onRequestPost({ request: req({ uid: u }), env }).then(r => r.json())));
  const ms = Date.now() - t0;
  assert.ok(res.every(r => r.ok), JSON.stringify(res.filter(r => !r.ok)));
  const byUid = new Map(); res.forEach((r, i) => { const u = uids[i]; if (byUid.has(u)) assert.equal(byUid.get(u), r.no, u + ' 같은 번호'); else byUid.set(u, r.no); });
  const nos = [...byUid.values()]; assert.equal(new Set(nos).size, 64, '번호 중복 0'); 
  const sorted = nos.map(Number).sort((x, y) => x - y); assert.deepEqual(sorted, [...Array(64)].map((_, i) => i + 1), '1~64 빈 번호 없음');
  const rows = D.raw.prepare('SELECT COUNT(*) c FROM visitor').get().c; assert.equal(rows, 64);
  console.log('    동시 100건', ms + 'ms', JSON.stringify(D.stats()));
});

test('D1 방문객 번호: 미바인딩 · 오류 · 잘못된 uid 는 503/400, 임의 번호를 만들지 않는다', { skip }, async () => {
  const { onRequestPost } = await load();
  const u = await onRequestPost({ request: req({ uid: 'user-a' }), env: {} }); assert.equal(u.status, 503); assert.equal((await u.json()).error, 'storage_unbound');
  const e = await onRequestPost({ request: req({ uid: 'user-a' }), env: { VISITOR_DB: fakeD1({ failEvery: 1 }) } }); assert.equal(e.status, 503); const ej = await e.json(); assert.equal(ej.error, 'storage_error'); assert.equal(ej.no, undefined);
  assert.equal((await onRequestPost({ request: req({ uid: 'x' }), env: { VISITOR_DB: fakeD1() } })).status, 400);
  assert.equal((await onRequestPost({ request: req('{bad'), env: { VISITOR_DB: fakeD1() } })).status, 400);
});

test('D1 방문객 번호: 999999 다음은 exhausted(번호 재사용 · 7자리 없음), 기존 uid 는 계속 조회됨', { skip }, async () => {
  const { onRequestPost } = await load(); const D = fakeD1(); D.raw.prepare('INSERT INTO visitor (no, uid, issued_at) VALUES (999999, ?, 0)').run('last');
  const r = await onRequestPost({ request: req({ uid: 'next' }), env: { VISITOR_DB: D } }); assert.equal(r.status, 503); assert.equal((await r.json()).error, 'exhausted');
  const l = await (await onRequestPost({ request: req({ uid: 'last' }), env: { VISITOR_DB: D } })).json(); assert.equal(l.no, '999999');
  assert.throws(() => D.raw.prepare('INSERT INTO visitor (no, uid, issued_at) VALUES (1000000, ?, 0)').run('over'), /CHECK/);
});

test('D1 방문객 번호: 이미 받은 uid 는 읽기 1번만(쓰기 없음)', { skip }, async () => {
  const { onRequestPost } = await load(); const D = fakeD1({ jitter: false }); const env = { VISITOR_DB: D };
  await onRequestPost({ request: req({ uid: 'user-a' }), env }); const s0 = D.stats();
  await onRequestPost({ request: req({ uid: 'user-a' }), env }); const s1 = D.stats();
  assert.deepEqual({ reads: s1.reads - s0.reads, writes: s1.writes - s0.writes }, { reads: 1, writes: 0 });
});
