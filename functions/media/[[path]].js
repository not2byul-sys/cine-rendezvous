// /media/* 영상의 Range 요청(되감기 · 건너뛰기) 처리. 그 밖의 파일 · Range 없는 요청은 정적 파일 그대로.
export async function onRequest({ request, env }) {
  const range = request.headers.get('range');
  if (!/\.mp4$/i.test(new URL(request.url).pathname) || !/^(GET|HEAD)$/.test(request.method)) return env.ASSETS.fetch(request);
  const h = new Headers(request.headers); h.delete('range'); h.delete('if-range'); if (range) { h.delete('if-none-match'); h.delete('if-modified-since'); }
  const res = await env.ASSETS.fetch(new Request(request.url, { method: 'GET', headers: h }));
  if (res.status !== 200) return res;
  const out = new Headers(res.headers); out.set('accept-ranges', 'bytes'); out.delete('content-encoding');
  const m = /^bytes=(\d*)-(\d*)$/.exec(range || '');
  if (!m || (!m[1] && !m[2])) return new Response(request.method === 'HEAD' ? null : res.body, { status: 200, headers: out });
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  const start = m[1] ? +m[1] : Math.max(0, size - +m[2]), end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}` } });
  out.set('content-range', `bytes ${start}-${end}/${size}`); out.set('content-length', String(end - start + 1));
  return new Response(request.method === 'HEAD' ? null : buf.slice(start, end + 1), { status: 206, headers: out });
}
