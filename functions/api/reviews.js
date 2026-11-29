/* QA21: 영화 좋아요·한줄평 공용 저장소 (Cloudflare Pages Functions + KV)
   필요한 설정: Pages 프로젝트 > Settings > Functions > KV namespace bindings 에 변수명 REVIEWS 로 KV 연결
   (Production·Preview 각각). 연결 전에는 503을 돌려주고, 클라이언트는 이 브라우저 저장으로 자동 대체한다. */
const ID = /^[\w-]{1,64}$/, MAXR = 30;
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const clean = (v, n) => String(v || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const load = async (kv, id) => { try { return (await kv.get('f:' + id, 'json')) || { likes: [], no: [], rv: [] }; } catch { return { likes: [], no: [], rv: [] }; } };
const view = (f, uid) => ({ likes: f.likes.length, liked: !!uid && f.likes.includes(uid), no: (f.no || []).length, disliked: !!uid && (f.no || []).includes(uid), reviews: f.rv.filter(r => r.t).slice(0, MAXR).map(r => ({ n: r.n, t: r.t, ts: r.ts, s: r.s || 0, mine: !!uid && r.u === uid })), ...stars(f, uid) });
/* QA484: 별점(1~5) — 한줄평과 같은 기록(rv)에 s로 함께 저장. 평균·인원은 저장된 전체에서 집계 */
const stars = (f, uid) => { const a = f.rv.filter(r => r.s >= 1 && r.s <= 5), m = uid ? f.rv.find(r => r.u === uid) : null; return { rated: a.length, avg: a.length ? Math.round(a.reduce((x, r) => x + r.s, 0) / a.length * 10) / 10 : null, my: m ? { s: m.s || 0, t: m.t || '', ts: m.ts } : null }; };

export async function onRequestGet({ request, env }) {
  if (!env.REVIEWS) return json({ ok: false, error: 'storage_unbound' }, 503);
  const u = new URL(request.url), uid = clean(u.searchParams.get('uid'), 40), ids = (u.searchParams.get('ids') || '').split(',').filter(x => ID.test(x)).slice(0, 20);
  const films = {};
  for (const id of ids) films[id] = view(await load(env.REVIEWS, id), uid);
  return json({ ok: true, films });
}

export async function onRequestPost({ request, env }) {
  if (!env.REVIEWS) return json({ ok: false, error: 'storage_unbound' }, 503);
  let b; try { b = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  const id = String(b.id || ''), uid = clean(b.uid, 40), op = b.op;
  if (!ID.test(id) || uid.length < 8 || !['like', 'unlike', 'dislike', 'review', 'unreview'].includes(op)) return json({ ok: false, error: 'bad_request' }, 400);
  const f = await load(env.REVIEWS, id);
  f.no = f.no || [];
  /* QA148: '영화가 마음에 드셨나요?' 예=like, 아니오=dislike — 만족도 = like/(like+dislike) */
  if (op === 'like') { if (!f.likes.includes(uid)) f.likes.push(uid); f.no = f.no.filter(x => x !== uid); }
  if (op === 'dislike') { if (!f.no.includes(uid)) f.no.push(uid); f.likes = f.likes.filter(x => x !== uid); }
  if (op === 'unlike') f.likes = f.likes.filter(x => x !== uid);
  if (op === 'review') { const t = clean(b.text, 40), n = clean(b.name, 12) || '관객', s = Number.isInteger(b.stars) && b.stars >= 1 && b.stars <= 5 ? b.stars : 0, old = f.rv.find(r => r.u === uid); if (!t && !s) return json({ ok: false, error: 'empty' }, 400); const e = { u: uid, n, t, ts: Date.now() }; if (s || (old && old.s)) e.s = s || old.s; /* 별점 없이 한줄평만 고치면 기존 별점 유지 */ f.rv = [e, ...f.rv.filter(r => r.u !== uid)].slice(0, 200); }
  if (op === 'unreview') f.rv = f.rv.filter(r => r.u !== uid);
  await env.REVIEWS.put('f:' + id, JSON.stringify(f));
  return json({ ok: true, film: view(f, uid) });
}
