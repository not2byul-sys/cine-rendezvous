// 관리자 진입 경로(/admin19791020)를 주소 그대로 index.html 로 응답 — Cloudflare Pages 가 _redirects 의 200 재작성을
// canonical `/` 로 308 리다이렉트해 클라이언트 ADM_ROUTE 가 맞지 않던 문제(피클 #9 7713922485, 서인님 12/15 06:03 공유).
// Functions 라우트는 _redirects · HTML 정규화보다 먼저 처리된다(functions/api/* 와 같은 방식).
export async function onRequest(context) {
  // '/index.html' 은 Pages 가 다시 '/' 로 308 하므로 루트('/') 자산을 그대로 가져옴
  return context.env.ASSETS.fetch(new URL('/', context.request.url));
}
