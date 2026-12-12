/* 칸반 98(12/13 서인님 결정): 방문객 고유번호와 서버 시각.
   POST { uid } → { ok, no:"000001", now, month, day }
   - 방문객 번호는 000001부터 순서대로 발급하고, 같은 uid에는 처음 받은 번호를 영구히 돌려준다.
   - now 는 서버 시각(ms), month·day 는 서비스 날짜(Asia/Seoul) 기준 월·일.
   KV: SETTINGS(없으면 REVIEWS). 키는 '<앞머리>:<uid>'(번호), '<앞머리>:seq'(마지막 번호), '<앞머리>#<번호>'(소유자).
   12/13 #9 7661139030: 테스트(브랜치 미리보기 주소)와 운영이 같은 KV 를 쓰더라도 섞이지 않게 키 앞머리를 나눈다 —
   미리보기 = 'vnt', 운영 = 'vnp'(새 앞머리라 운영 첫 방문은 늘 000001). 테스트 중 'vn' 앞머리로 이미 발급된 000001~000005 는 지우지 않고 그대로 둔다(어느 쪽도 읽지 않음).
   주의: KV는 원자적 증가가 없어 같은 순간 동시 발급 시 번호가 겹칠 수 있다 — 발급 후 'vn#<번호>' 소유자를 확인해 겹치면 다음 번호로 다시 받는다. */
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const kvOf = env => env.SETTINGS || env.REVIEWS || null;
const pad = n => String(n).padStart(6, '0');
function serviceDay(ms) {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', month: '2-digit', day: '2-digit' }).formatToParts(new Date(ms));
  return { month: p.find(x => x.type === 'month').value, day: p.find(x => x.type === 'day').value };
}
/* 브랜치 미리보기 주소(<branch>.<project>.pages.dev)와 로컬은 테스트 */
const isPreview = host => /^[\w-]+\.[\w-]+\.pages\.dev$/i.test(host) || /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
export async function onRequestPost({ request, env }) {
  const now = Date.now(), d = serviceDay(now);
  const P = isPreview(new URL(request.url).host) ? 'vnt' : 'vnp';
  const kv = kvOf(env);
  let b; try { b = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  const uid = String((b && b.uid) || '').slice(0, 80);
  if (!/^[\w.@:-]{4,80}$/.test(uid)) return json({ ok: false, error: 'bad_uid', now, ...d }, 400);
  if (!kv) return json({ ok: false, error: 'storage_unbound', now, ...d }, 503);
  const key = P + ':' + uid;
  const have = await kv.get(key);
  if (have) return json({ ok: true, no: have, now, ...d });
  for (let tries = 0; tries < 5; tries++) {
    const seq = (parseInt(await kv.get(P + ':seq'), 10) || 0) + 1;
    if (seq > 999999) return json({ ok: false, error: 'exhausted', now, ...d }, 503);
    const no = pad(seq);
    const owner = await kv.get(P + '#' + no);
    if (owner && owner !== uid) { await kv.put(P + ':seq', String(seq)); continue; }
    await kv.put(P + '#' + no, uid);
    await kv.put(P + ':seq', String(seq));
    if ((await kv.get(P + '#' + no)) !== uid) continue;
    await kv.put(key, no);
    return json({ ok: true, no, now, ...d });
  }
  return json({ ok: false, error: 'busy', now, ...d }, 503);
}
