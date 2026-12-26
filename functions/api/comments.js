/* 상영관 장면 댓글(12/26 15:06 · 15:12 서인님). 리뷰와 같은 KV 를 씀. 키 = 'c:<영화 id>' → { list:[{ i, u, n, t 장면(초), x 글, p 답글 대상, ts, l:[좋아요 uid], r:[신고 uid] }] }
   GET  ?id=&uid=           → { ok, list:[{ i, n, t, x, p, ts, k 좋아요 수, liked, mine }] }  (남의 uid 는 돌려주지 않음)
   POST { op:'add', id, uid, name, t, text, parent? } · { op:'del'|'like'|'unlike'|'report', id, uid, i }
   규칙: 40자 · 한 사람 30초에 1개 · 욕설과 주소 거름 · 신고 3번이면 모두에게서 숨김 · 영화마다 최근 600개 */
const ID = /^[\w-]{6,64}$/, CID = /^[a-z0-9]{8,20}$/, MAX = 600, HIDE = 3, GAP = 30000;
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const clean = (v, n) => [...String(v || '').normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f<>]/g, ' ').replace(/\s+/g, ' ').trim()].slice(0, n).join('');
export const BAD = t => /시발|씨발|ㅅㅂ|ㅆㅂ|병신|ㅂㅅ|개새끼|꺼져|좆|지랄|fuck|shit/i.test(String(t).normalize('NFKC').replace(/[^가-힣ㄱ-ㅎa-z]/gi, '')), LINK = t => /https?:|www\.|\.(com|net|kr|io|me|shop)\b/i.test(t);
const kvOf = env => env.REVIEWS || env.SETTINGS || null, load = async (kv, id) => { const v = await kv.get('c:' + id, 'json'); return v && Array.isArray(v.list) ? v : { list: [] }; };
const view = (f, uid) => { const ok = c => (c.r || []).length < HIDE && !(uid && (c.r || []).includes(uid)), M = new Map(f.list.map(c => [c.i, c])); return f.list.filter(c => ok(c) && (!c.p || M.has(c.p) && ok(M.get(c.p)))).map(c => ({ i: c.i, n: c.n, t: c.t, x: c.x, ...(c.p && { p: c.p }), ts: c.ts, k: (c.l || []).length, liked: !!uid && (c.l || []).includes(uid), mine: !!uid && c.u === uid })); };
export async function onRequestGet({ request, env }) {
  const kv = kvOf(env); if (!kv) return json({ ok: false, error: 'storage_unbound' }, 503);
  const q = new URL(request.url).searchParams, id = q.get('id') || ''; if (!ID.test(id)) return json({ ok: false, error: 'bad_request' }, 400);
  return json({ ok: true, list: view(await load(kv, id), clean(q.get('uid'), 40)) });
}
export async function onRequestPost({ request, env }) {
  const kv = kvOf(env); if (!kv) return json({ ok: false, error: 'storage_unbound' }, 503);
  let b; try { b = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  const id = String(b && b.id || ''), uid = clean(b && b.uid, 40), op = b && b.op, now = Date.now();
  if (!ID.test(id) || uid.length < 8 || !['add', 'del', 'like', 'unlike', 'report'].includes(op)) return json({ ok: false, error: 'bad_request' }, 400);
  let f = await load(kv, id);
  if (op === 'add') {
    const x = clean(b.text, 40), t = Math.round(+b.t); if (!x || !Number.isFinite(t) || t < 0 || t > 36000) return json({ ok: false, error: 'bad_request' }, 400);
    if (BAD(x)) return json({ ok: false, error: 'word' }, 400); if (LINK(x)) return json({ ok: false, error: 'link' }, 400);
    if (f.list.some(c => c.u === uid && now - c.ts < GAP)) return json({ ok: false, error: 'wait' }, 429);
    /* 한 곳에서 이름만 바꿔 쏟아붓지 못하게: 1분에 6개 */
    const ip = 'c:ip:' + (request.headers.get('cf-connecting-ip') || '-'), n = +(await kv.get(ip)) || 0; if (n >= 6) return json({ ok: false, error: 'wait' }, 429); await kv.put(ip, String(n + 1), { expirationTtl: 60 });
    let p = ''; if (b.parent) { const q = f.list.find(c => c.i === b.parent); if (!q) return json({ ok: false, error: 'gone' }, 404); p = q.p || q.i; }
    const nm = clean(b.name, 12), i = now.toString(36) + Math.random().toString(36).slice(2, 8).padEnd(6, '0'); f.list.push({ i, u: uid, n: nm && !BAD(nm) ? nm : '관객', t, x, ...(p && { p }), ts: now, l: [], r: [] });
    if (f.list.length > MAX) f.list = f.list.slice(-MAX); await kv.put('c:' + id, JSON.stringify(f)); return json({ ok: true, i, list: view(f, uid) });
  }
  const c = CID.test(String(b.i)) && f.list.find(c => c.i === b.i); if (!c) return json({ ok: false, error: 'gone' }, 404);
  if (op === 'del') { if (c.u !== uid) return json({ ok: false, error: 'not_mine' }, 403); f.list = f.list.filter(q => q !== c && q.p !== c.i); }
  if (op === 'like' && !(c.l = c.l || []).includes(uid) && c.l.length < 1000) c.l.push(uid);
  if (op === 'unlike') c.l = (c.l || []).filter(q => q !== uid);
  if (op === 'report' && c.u !== uid && !(c.r = c.r || []).includes(uid)) c.r.push(uid);
  await kv.put('c:' + id, JSON.stringify(f)); return json({ ok: true, list: view(f, uid) });
}
