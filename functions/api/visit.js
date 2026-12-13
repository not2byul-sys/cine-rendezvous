/* 칸반 98(#9 7670595027 확정): 방문객 고유번호와 서버 시각.
   POST { uid } → { ok, no:"000001", now, month, day }
   - 번호는 D1(바인딩 VISITOR_DB)에서 000001부터 차례로 발급하고, 같은 uid에는 처음 받은 번호를 영구히 돌려준다.
   - preview / production 은 Pages 환경별로 서로 다른 D1 을 바인딩한다(주소 hostname 으로 나누지 않는다).
   - 발급은 SQL 한 문장(INSERT … SELECT MAX+1 … ON CONFLICT(uid) DO NOTHING)이라 원자적이고, 같은 uid 동시 요청도 같은 번호.
   - 먼저 uid 인덱스로 읽고, 없을 때만 쓴다(무료 한도: 읽기 위주).
   - D1 이 없거나 오류면 503 — KV 로 대신 발급하거나 임의 번호를 만들지 않는다(클라이언트는 번호를 비워 두고 나중에 다시 요청).
   - now 는 서버 시각(ms), month·day 는 서비스 날짜(Asia/Seoul).
   기존 KV(vn · vnt · vnp) 키는 지우지 않고 그대로 둔다(백업). */
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const pad = n => String(n).padStart(6, '0');
const MAX_NO = 999999;
export function serviceDay(ms) {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', month: '2-digit', day: '2-digit' }).formatToParts(new Date(ms));
  return { month: p.find(x => x.type === 'month').value, day: p.find(x => x.type === 'day').value };
}
const SQL_FIND = 'SELECT no FROM visitor WHERE uid = ?1';
/* WHERE true: SELECT 뒤 ON CONFLICT 를 조인 구문으로 읽지 않게(sqlite upsert 문법) · HAVING: 999999 를 넘기지 않음 */
const SQL_ISSUE = 'INSERT INTO visitor (no, uid, issued_at) SELECT COALESCE(MAX(no), 0) + 1, ?1, ?2 FROM visitor WHERE true HAVING COALESCE(MAX(no), 0) < ' + MAX_NO + ' ON CONFLICT(uid) DO NOTHING';
const SQL_MAX = 'SELECT COALESCE(MAX(no), 0) AS m FROM visitor';

export async function issue(db, uid, now) {
  const have = await db.prepare(SQL_FIND).bind(uid).first();
  if (have) return { no: pad(have.no) };
  for (let tries = 0; tries < 3; tries++) {
    try { await db.prepare(SQL_ISSUE).bind(uid, now).run(); }
    catch (e) { if (!/UNIQUE|PRIMARY KEY|constraint/i.test(String(e && e.message))) throw e; /* 번호 충돌(다른 uid 와 동시) → 다시 */ }
    const got = await db.prepare(SQL_FIND).bind(uid).first();
    if (got) return { no: pad(got.no) };
    const m = await db.prepare(SQL_MAX).first();
    if (m && m.m >= MAX_NO) return { error: 'exhausted' };
  }
  return { error: 'busy' };
}

export async function onRequestPost({ request, env }) {
  const now = Date.now(), d = serviceDay(now);
  let b; try { b = await request.json(); } catch { return json({ ok: false, error: 'bad_json', now, ...d }, 400); }
  const uid = String((b && b.uid) || '').slice(0, 80);
  if (!/^[\w.@:-]{4,80}$/.test(uid)) return json({ ok: false, error: 'bad_uid', now, ...d }, 400);
  const db = env.VISITOR_DB;
  if (!db) return json({ ok: false, error: 'storage_unbound', now, ...d }, 503);
  let r; try { r = await issue(db, uid, now); } catch (e) { return json({ ok: false, error: 'storage_error', now, ...d }, 503); }
  if (r.error) return json({ ok: false, error: r.error, now, ...d }, 503);
  return json({ ok: true, no: r.no, now, ...d });
}
