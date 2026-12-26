/* 관리자에서 바꾼 그림 · 소리(12/26 09:02 서인님 「비밀번호 입력하면 바로 게임에 적용」). settings.js 와 같은 KV · 같은 ADMIN_KEY 를 씀.
   GET                       → { ok, rev, images:{자리:주소}, sounds:{자리:주소}, writable }
   GET  ?f=<해시.확장자>      → 파일
   POST ?check=1             → 비밀번호만 확인
   POST ?kind=&id= (파일)    → 파일 보관 → { file }
   PUT  { set:[{kind,id,file}], del:[{kind,id}], base } → 한 번에 적용. base = 관리자가 마지막으로 받은 목록(저장소가 잠깐 옛 값을 줄 때 덮어쓰지 않게)
   자리 이름은 box/media_slots.json 에 있는 것만 받음 */
const json = (o, s = 200, h = {}) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...h } });
const kvOf = env => env.SETTINGS || env.REVIEWS || null, MAP = 'm:map', TRIES = 8, FILE = /^[0-9a-f]{20}\.(webp|jpg|mp3|m4a|wav)$/;
const TYPE = { webp: 'image/webp', jpg: 'image/jpeg', mp3: 'audio/mpeg', m4a: 'audio/mp4', wav: 'audio/wav' };
const ORIGIN = /^https:\/\/([a-z0-9-]+\.)?cine-rendezvous\.pages\.dev$/;
const cors = req => { const o = req.headers.get('origin') || ''; return ORIGIN.test(o) ? { 'access-control-allow-origin': o, vary: 'origin', 'access-control-allow-methods': 'GET,POST,PUT,OPTIONS', 'access-control-allow-headers': 'x-admin-key,content-type', 'access-control-max-age': '600' } : {}; };
const same = (a, b) => { if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
const load = async kv => { try { const m = await kv.get(MAP, 'json'); return { rev: m && +m.rev || 0, images: m && m.images || {}, sounds: m && m.sounds || {}, npc: m && m.npc || {}, char: m && m.char || null }; } catch { return { rev: 0, images: {}, sounds: {}, npc: {}, char: null }; } };
const view = (m, extra) => { const u = o => Object.fromEntries(Object.entries(o).filter(([, f]) => FILE.test(f)).map(([k, f]) => [k, '/api/media?f=' + f])); return { ok: true, rev: m.rev, images: u(m.images), sounds: u(m.sounds), npc: m.npc, char: m.char, ...extra }; };
const slots = async (env, url) => { const r = await env.ASSETS.fetch(new URL('/box/media_slots.json', url)); const j = await r.json(), S = new Map(); j.images.forEach(i => S.set('image/' + i.id, 2)); j.sounds.forEach(g => g.items.forEach(i => S.set('sound/' + i.id, i.mb))); return S; };
const sniff = b => { const s = (a, n) => String.fromCharCode(...b.subarray(a, a + n)); if (s(0, 4) === 'RIFF') return s(8, 4) === 'WEBP' ? 'webp' : s(8, 4) === 'WAVE' ? 'wav' : ''; if (b[0] === 255 && b[1] === 216 && b[2] === 255) return 'jpg'; if (s(4, 4) === 'ftyp') return 'm4a'; if (s(0, 3) === 'ID3' || b[0] === 255 && (b[1] & 0xe0) === 0xe0) return 'mp3'; return ''; };
/* 비밀번호: 한 곳에서 여러 번 틀리면 10분 쉼 */
/* 인물 옷 · 자리 · 등장(box/npc_set.js) */
const outfit = v => { const o = {}, w = Object.fromEntries(Object.entries(v.wear && typeof v.wear === 'object' ? v.wear : {}).filter(([k, x]) => /^(hs|hat)$/.test(k) ? /^[\w-]{1,40}$/.test(x) : /^(hair|coat|dress|shirt|tie|scarf|skirt|pants|legs|shoe|hatc)$/.test(k) && /^#[0-9a-f]{6}$/i.test(x))); if (Object.keys(w).length) o.wear = w; if (Array.isArray(v.pos) && v.pos.length === 3 && v.pos.every(Number.isFinite)) o.pos = v.pos.map(n => Math.max(-2000, Math.min(2000, +n.toFixed(2)))); if (v.off) o.off = 1; return o; };
/* 인물 대화: { 이름: { job, why, films } | null(원래대로) } */
const txt = (v, n) => String(v || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n), people = o => Object.entries(o && typeof o === 'object' ? o : {}).slice(0, 120).map(([n, v]) => [txt(n, 20), v && { job: txt(v.job, 200), why: txt(v.why, 200), films: (Array.isArray(v.films) ? v.films : []).slice(0, 2).map(f => txt(f, 60)).filter(Boolean), ...outfit(v) }]).filter(([n]) => n && !/^__/.test(n));
/* 캐릭터 설정(box/char_admin.js 의 모양 그대로). 글자 · 색 · 자리 이름만 남김 */
const RID = /^[\w:.~-]{1,80}$/, CAT = /^[a-z]{2,12}$/, HEX = /^#[0-9a-f]{6}$/i, arr = v => Array.isArray(v) ? v : [], objs = v => Object.entries(v && typeof v === 'object' ? v : {}).filter(([k]) => CAT.test(k));
const chr = c => { if (!c || typeof c !== 'object') return null; const ids = v => arr(v).filter(i => typeof i === 'string' && RID.test(i)).slice(0, 200), o = {}; for (const k of ['hide', 'order']) { const e = objs(c[k]).map(([a, v]) => [a, ids(v)]).filter(([, v]) => v.length); if (e.length) o[k] = Object.fromEntries(e); } const n = objs(c.name).map(([a, v]) => [a, Object.fromEntries(Object.entries(v || {}).filter(([i]) => RID.test(i)).slice(0, 200).map(([i, t]) => [i, txt(t, 24)]).filter(([, t]) => t))]).filter(([, v]) => Object.keys(v).length); if (n.length) o.name = Object.fromEntries(n); if (ids(c.first).length) o.first = ids(c.first); const p = arr(c.palette).filter(h => HEX.test(h)).slice(0, 24); if (p.length) o.palette = p; const h = arr(c.hair).filter(r => Array.isArray(r) && HEX.test(r[1])).slice(0, 24).map(r => [txt(r[0], 16), r[1]]); if (h.length) o.hair = h; return Object.keys(o).length ? o : null; };
const guard = async (request, env, kv) => { if (!kv) return 'storage_unbound'; if (!env.ADMIN_KEY) return 'admin_key_unset'; const k = 'm:try:' + (request.headers.get('cf-connecting-ip') || '-'), n = +(await kv.get(k)) || 0; if (n >= TRIES) return 'locked'; if (same(request.headers.get('x-admin-key') || '', String(env.ADMIN_KEY))) return ''; await kv.put(k, String(n + 1), { expirationTtl: 600 }); return 'unauthorized'; };
const CODE = { unauthorized: 401, locked: 429, storage_unbound: 503, admin_key_unset: 503 };

export async function onRequestOptions({ request }) { return new Response(null, { status: 204, headers: cors(request) }); }
export async function onRequestGet({ request, env }) {
  const kv = kvOf(env), H = cors(request), f = new URL(request.url).searchParams.get('f'); if (!kv) return json({ ok: false, error: 'storage_unbound' }, 503, H);
  if (f) { if (!FILE.test(f)) return json({ ok: false, error: 'bad_file' }, 400, H); const b = await kv.get('m:f:' + f, 'arrayBuffer'); if (!b) return json({ ok: false, error: 'not_found' }, 404, H); return new Response(b, { headers: { 'content-type': TYPE[f.split('.')[1]], 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff', ...H } }); }
  return json(view(await load(kv), { writable: !!env.ADMIN_KEY }), 200, H);
}
export async function onRequestPost({ request, env }) {
  const kv = kvOf(env), H = cors(request), bad = await guard(request, env, kv); if (bad) return json({ ok: false, error: bad }, CODE[bad], H);
  const q = new URL(request.url).searchParams; if (q.get('check')) return json({ ok: true }, 200, H);
  const kind = q.get('kind'), mb = (await slots(env, request.url)).get(kind + '/' + q.get('id')); if (!mb) return json({ ok: false, error: 'bad_slot' }, 400, H);
  const b = new Uint8Array(await request.arrayBuffer()); if (!b.length || b.length > mb * 1048576) return json({ ok: false, error: 'too_large' }, 413, H);
  const e = sniff(b); if (!e || TYPE[e].split('/')[0] !== (kind === 'image' ? 'image' : 'audio')) return json({ ok: false, error: 'bad_type' }, 415, H);
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 10).map(x => x.toString(16).padStart(2, '0')).join(''), file = h + '.' + e; await kv.put('m:f:' + file, b); return json({ ok: true, file }, 200, H);
}
export async function onRequestPut({ request, env }) {
  const kv = kvOf(env), H = cors(request), bad = await guard(request, env, kv); if (bad) return json({ ok: false, error: bad }, CODE[bad], H);
  let b; try { b = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400, H); } const S = await slots(env, request.url), m = await load(kv), base = b && b.base;
  if (base && +base.rev > m.rev && +base.rev <= Date.now() + 60000) { m.rev = +base.rev; for (const k of ['images', 'sounds']) m[k] = Object.fromEntries(Object.entries(base[k] || {}).map(([i, u]) => [i, String(u).split('f=')[1]]).filter(([i, f]) => S.has(k.slice(0, -1) + '/' + i) && FILE.test(f || ''))); m.npc = Object.fromEntries(people(base.npc)); m.char = chr(base.char); }
  const NP = people(b.npc);
  const L = (b.set || []).concat(b.del || []); if (!L.length && !NP.length && b.char === undefined || L.length > 120 || L.some(x => !x || !S.has(x.kind + '/' + x.id))) return json({ ok: false, error: 'bad_slot' }, 400, H); if ((b.set || []).some(x => !FILE.test(x.file || ''))) return json({ ok: false, error: 'bad_file' }, 400, H);
  (b.set || []).forEach(x => { m[x.kind + 's'][x.id] = x.file; }); (b.del || []).forEach(x => { delete m[x.kind + 's'][x.id]; }); NP.forEach(([n, v]) => { if (v) m.npc[n] = v; else delete m.npc[n]; }); if (b.char !== undefined) m.char = chr(b.char); m.rev = Math.max(Date.now(), m.rev + 1); await kv.put(MAP, JSON.stringify(m)); return json(view(m), 200, H);
}
