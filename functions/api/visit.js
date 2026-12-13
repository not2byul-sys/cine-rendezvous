/* 칸반 98 최종(#9 7670843807, 서인님): 방문객 번호는 클라이언트에서 uid 해시 8자리로 만들고 서버는 발급하지 않는다(DB · KV 쓰기 없음).
   이 API 는 구매일(1965.MM.DD 의 월일)을 서버 시각 기준으로 찍기 위한 시각만 돌려준다.
   POST { uid? } → { ok, now, month, day }  — now 는 서버 시각(ms), month·day 는 서비스 날짜(Asia/Seoul).
   예전에 발급해 KV 에 남은 vn · vnt · vnp 키는 지우지 않는다(보존). */
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
function serviceDay(ms) {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', month: '2-digit', day: '2-digit' }).formatToParts(new Date(ms));
  return { month: p.find(x => x.type === 'month').value, day: p.find(x => x.type === 'day').value };
}
export async function onRequestPost() {
  const now = Date.now();
  return json({ ok: true, now, ...serviceDay(now) });
}
