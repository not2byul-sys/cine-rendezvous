/* 12/26 09:40 서인님 「NPC 팝오버 규칙」(노션 208): ① 다가가면 인사는 자동 ② 질문은 언제든 다시 고를 수 있게 늘 같은 자리에 ③ 이름 옆에 지인(두 번째 만남부터) · 친구
   ④ 인물의 말풍선은 두 줄까지. 넘치면 다음 말풍선으로 이어서 말함. 직원 · 검표원 · 꽃 파는 소녀 · 알프레도의 메뉴는 그대로. 불러오는 순서: npc_lines 다음 */
(() => { const W = window, D = document;
  /* 관리자 「인물」에서 고친 대화(npc_custom.json, 비밀번호로 바로 적용한 것은 /api/media 의 npc) = { 이름: { job 하는 일, why 극장에 온 이유, films [좋아하는 영화 두 편] } }. 적지 않은 것은 원래 말.
     「극장엔 어떤 일로 오셨어요?」는 여기에 글이 있는 인물에게만 보임(초안은 npc_people.json 의 draft, 게임은 읽지 않음) */
  const OVER = W.boxNpcOver = {}, WHY = W.boxWhy = new Proxy({}, { get: (o, n) => (OVER[n] || {}).why || o[n] }); W.boxNpcFilm = n => { const L = ((OVER[n] || {}).films || []).map(t => W.cineFilmRec && cineFilmRec(t)).filter(Boolean); return L.length ? L : null; };
  W.boxNpcBase = {}; const put = j => { Object.keys(j || {}).forEach(n => { W.boxNpcBase[n] = j[n]; if (!(W.boxNpcEdit || {})[n]) OVER[n] = j[n]; }); }; W.boxNpcOverReady = fetch('npc_custom.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})).then(async j => { put(j); try { await boxMedia.ready; put(boxMedia.npc); } catch (e) {} });
  const who = g => { const u = g && g.userData; return !!u && u.npc && !u.remote && !u.trayVendor && !u.buff && !u.counterStaff && !u.boothStaff && !u.ticketHall && !(typeof STAFF !== 'undefined' && Object.values(STAFF).includes(g)); };
  const st = D.createElement('style'); st.textContent = `
html.ui545 #actorMenu.cine-npc-menu.bx-ask{min-width:200px;max-width:min(280px,calc(100vw - 24px));max-height:min(480px,calc(100dvh - 180px))!important}
@media(max-width:699px){html.ui545 #actorMenu.cine-npc-menu.bx-ask{margin-top:-52px!important}} /* 아래 「선물하기 · 함께 사진찍기」를 가리지 않게 */
#actorMenu.bx-ask .cine-npc-choice{height:auto}
#actorMenu.bx-ask .cine-choice-label,#actorMenu.bx-ask .cine-choice-text{white-space:normal;word-break:keep-all;overflow:visible}
#actorMenu .bx-who{order:-1;flex:none;display:flex;align-items:baseline;gap:var(--spacing-6);padding:var(--spacing-6) var(--ds-dim-size-npc-choice-row-padding-x) var(--spacing-8);margin-bottom:var(--spacing-4);border-bottom:1px solid color-mix(in srgb,currentColor 18%,transparent);color:var(--ds-color-semantic-liquid-ink);font:600 14px/20px var(--type-family-ui)}
#actorMenu .bx-who small{font:400 12px/20px var(--type-family-ui);opacity:.7}
#actorMenu .bx-who .bx-x{display:none}
#actorMenu.bx-ask .bx-qs,#actorMenu.bx-ask .bx-actions{display:contents} /* PC: 감싸는 칸이 레이아웃에 영향 없게(모바일에서만 바텀시트 줄이 된다) */
#actorMenu.bx-ask .bx-ctx{display:none} /* 모바일 시트에서만 보이는 선물하기 · 함께 사진찍기(시트 안으로 합침) */
/* ── 12/26 모바일(≤640px) 전용: NPC 팝오버 → iOS·토스풍 하단 글래스 바텀시트 (위 PC 규칙은 1px도 바꾸지 않음) ── */
@media (max-width:640px){
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask[id][id][id][data-dialogue="npc"]{position:fixed!important;left:8px!important;right:8px!important;top:auto!important;bottom:calc(max(12px,env(safe-area-inset-bottom,0px)) + var(--cine-hud-height,68px) + 10px + var(--vc-vv-bottom,0px))!important;transform:none!important;width:auto!important;min-width:0!important;max-width:none!important;height:auto!important;max-height:min(46dvh,400px)!important;margin:0!important;overflow:hidden!important;padding:10px 16px 16px!important;gap:8px!important;box-sizing:border-box!important;border-radius:26px!important;border:.5px solid rgba(255,245,235,.16)!important;z-index:45!important;background:rgba(36,20,25,.74)!important;-webkit-backdrop-filter:blur(28px) saturate(165%)!important;backdrop-filter:blur(28px) saturate(165%)!important;box-shadow:0 12px 40px rgba(0,0,0,.38)!important;color:#F5EFE6!important}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask[id][id][id]::before{content:"";order:-3;flex:none;align-self:center;display:block;width:36px;height:4px;margin-top:-2px;border-radius:999px;background:rgba(255,248,240,.32)} /* 상단 그랩 핸들(시트 위 8px) */
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask[id][id][id]:not([data-talking]){visibility:visible!important} /* 안쪽 버튼을 .bx-qs 로 감쌌으므로 「>button 없음 = 숨김」 대신 */
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-who{order:-2;align-items:center;padding:0 0 0 2px;margin:0;gap:8px;border-bottom:0;font:600 17px/22px var(--type-family-ui);letter-spacing:-.02em;color:#F5EFE6}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-who>small{display:inline-flex;align-items:center;height:20px;padding:0 8px;border-radius:999px;background:rgba(255,248,240,.12);font:600 11.5px/20px var(--type-family-ui);letter-spacing:-.01em;color:rgba(245,239,230,.82);opacity:1}
  #actorMenu.cine-npc-menu.bx-ask .bx-who .bx-x{display:grid!important;place-items:center;margin-left:auto;flex:none;width:30px!important;height:30px!important;min-height:0!important;padding:0!important;border:0!important;border-radius:50%!important;background:rgba(255,255,255,.12)!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:rgba(245,239,230,.92)!important;font:500 13px/1 var(--type-family-ui);cursor:pointer}
  #actorMenu.cine-npc-menu.bx-ask .bx-who .bx-x:active{background:rgba(255,255,255,.2)!important}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-qs{display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;margin:0 -16px;padding:0 16px 2px;scroll-snap-type:x proximity;scroll-padding-left:16px;-webkit-mask-image:linear-gradient(to right,#000 84%,transparent 100%);mask-image:linear-gradient(to right,#000 84%,transparent 100%)} /* 우측 잘림은 자연스럽게 페이드 */
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-qs::-webkit-scrollbar{display:none}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-qs .cine-npc-choice{flex:0 0 auto;width:auto;height:auto;min-height:36px;padding:9px 14px;border:0;border-radius:14px;background:rgba(255,248,240,.09);scroll-snap-align:start;font-size:13.5px;line-height:18px;font-weight:500;letter-spacing:-.02em;color:#F5EFE6;white-space:nowrap}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-qs .cine-npc-choice:active{background:rgba(255,248,240,.16)}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-qs .cine-npc-choice .cine-choice-label{display:block;flex:none}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-qs .cine-npc-choice .cine-choice-text{white-space:nowrap!important;word-break:normal;overflow:visible;text-overflow:clip}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask>[data-romain]{order:0;flex:none;min-height:40px;height:auto;border-radius:14px;border:0;background:rgba(255,248,240,.09);padding:8px 14px;justify-content:flex-start;font-size:13.5px;font-weight:500;letter-spacing:-.02em;color:#F5EFE6}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions{display:flex;align-items:stretch;gap:8px;flex:none}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice{flex:1 1 0;min-width:0;width:auto;height:48px;min-height:48px;padding:0 2px;border:0;border-radius:16px;background:rgba(255,248,240,.12);color:#F5EFE6;justify-content:center;font-size:clamp(12px,3.72vw,14.5px);font-weight:600;line-height:18px;letter-spacing:-.02em;white-space:nowrap}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice:active{background:rgba(255,248,240,.2)}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice .cine-choice-label{display:block;flex:none;width:100%;min-width:0;text-align:center}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice .cine-choice-text{display:block;white-space:nowrap!important;word-break:normal;overflow:visible;text-overflow:clip}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice[data-a="dlgTalk"],html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice[data-a="dlgMore"]{background:#F5EFE6;color:#2A161C;font-weight:700} /* 대화하기 = Primary CTA */
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice[data-a="dlgTalk"]:active,html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice[data-a="dlgMore"]:active{background:#E5DACA}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice.bx-ctx{display:flex}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask .bx-actions .cine-npc-choice:disabled{opacity:.5}
  html.ui545 body #actorMenu.cine-npc-menu.bx-ask>button[data-a="actorBye"]{display:none!important} /* 「다음에 봐요」는 헤더 ✕ 로 대신 */
  html.ui545 body:has(#actorMenu.cine-npc-menu.bx-ask) #ctxbar[id][id][id]{display:none!important} /* 시트 안 한 줄로 합친 선물하기 · 함께 사진찍기 칩 */
  /* 직원 · 검표원 · 꽃 파는 소녀처럼 bx-ask 가 아닌 같은 #actorMenu 팝오버도 같은 글래스 바텀시트로 */
  html.ui545 body #actorMenu.cine-npc-menu:not(.bx-ask)[id][id][id][data-dialogue="npc"]{position:fixed!important;left:8px!important;right:8px!important;top:auto!important;bottom:calc(max(12px,env(safe-area-inset-bottom,0px)) + var(--cine-hud-height,68px) + 10px + var(--vc-vv-bottom,0px))!important;transform:none!important;width:auto!important;min-width:0!important;max-width:none!important;max-height:min(46dvh,400px)!important;margin:0!important;overflow-y:auto!important;padding:10px 16px 16px!important;gap:8px!important;box-sizing:border-box!important;border-radius:26px!important;border:.5px solid rgba(255,245,235,.16)!important;z-index:45!important;background:rgba(36,20,25,.74)!important;-webkit-backdrop-filter:blur(28px) saturate(165%)!important;backdrop-filter:blur(28px) saturate(165%)!important;box-shadow:0 12px 40px rgba(0,0,0,.38)!important;color:#F5EFE6!important}
  html.ui545 body #actorMenu.cine-npc-menu:not(.bx-ask) .cine-npc-choice{min-height:46px;padding:0 14px;border-radius:14px;background:rgba(255,248,240,.12);font-size:14.5px;font-weight:600;letter-spacing:-.02em}
  html.ui545 body #actorMenu.cine-npc-menu:not(.bx-ask) .cine-npc-choice[data-a="actorBye"]{background:rgba(255,255,255,.08);color:rgba(245,239,230,.7)}
}
/* ── 12/26 모바일(≤640px): 공통 모달 = iOS·토스풍 풀모달 — 짧은 안내 얼럿(data-kind=notice) · 한두 줄 확인창(.bx-short) · 영화 종료 창은 그대로 ── */
@media (max-width:640px){
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end)){position:fixed!important;inset:0!important;width:100vw!important;max-width:none!important;height:100dvh!important;max-height:none!important;min-height:0!important;margin:0!important;padding:0!important;gap:0!important;border-radius:0!important;border:0!important;box-shadow:none!important;background:#28171d!important;overflow:hidden!important}
  /* 헤더 = iOS 내비게이션 바: 위아래 12 · 좌우 18 · 제목 18/700 · 0.5px 헤어라인 */
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-dialog-header{align-items:center;flex:none;gap:8px;min-height:0;padding:calc(12px + env(safe-area-inset-top,0px)) 18px 12px!important;border-bottom:.5px solid rgba(255,245,235,.14)}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-dialog-header>.cine-dialog-heading{gap:2px}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-dialog-header .cine-dialog-title{font-size:18px!important;line-height:24px!important;font-weight:700!important;letter-spacing:-.02em!important;color:#F5EFE6!important}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-dialog-header .cine-dialog-description{font-size:13px!important;line-height:18px!important;font-weight:400!important;letter-spacing:-.01em!important;color:rgba(245,239,230,.55)!important;margin:0}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-dialog-header>.cine-icon-hit{width:32px!important;height:32px!important;margin:0!important;flex:none;border-radius:50%;border:0;background:rgba(255,255,255,.10)}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-dialog-header>.cine-icon-hit>.cine-icon-btn[data-style="plain"]{--ib-size:32px;--ib-icon:15px;--ib-stroke:1.8px;--ib-ink:#F5EFE6;--ib-bg:transparent}
  /* 본문: 스크롤 영역 · 좌우 18 */
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-dialog-body{flex:1 1 auto;min-height:0;margin-top:0!important;padding:16px 18px 20px!important;gap:14px;overscroll-behavior:contain}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-dialog-body:not(:has(+.cine-dialog-footer:not(:empty))){padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))!important}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-list-frame__body{flex:1 1 auto;min-height:0;margin-top:0!important;padding:14px 18px calc(14px + env(safe-area-inset-bottom,0px))!important}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-list-frame__body:has(+.cine-list-frame__footer){padding-bottom:14px!important}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-list-frame__footer{flex:none;padding:12px 18px calc(14px + env(safe-area-inset-bottom,0px))!important;background:transparent!important}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-list-frame__footer>.cine-dialog-footer{margin-top:0!important;padding:0!important;background:transparent!important}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end))>.cine-dialog-footer{flex:none;gap:8px;margin-top:0!important;padding:12px 18px calc(14px + env(safe-area-inset-bottom,0px))!important;background:transparent}
  /* 상영작 정보(content): 모바일 2열 포스터 그리드 — 아래 절반 빈 공간 없이 화면을 채운다 */
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screenings{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;width:100%!important;max-width:none!important;overflow:visible!important;align-items:stretch!important;padding:0!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening{flex:none!important;width:auto!important;min-width:0;padding:10px!important;border:0!important;border-radius:20px!important;background:rgba(255,248,240,.06)!important;gap:0}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening__art{width:100%!important;height:auto!important;aspect-ratio:220/293!important;border-radius:14px!important;overflow:hidden;justify-content:center!important;background:#39252c!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening__art>img{width:100%!important;height:100%!important;max-width:none!important;padding:0!important;border-radius:14px;object-fit:cover;object-position:50% 50%}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening[data-kind="unavailable"]{height:100%}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening[data-kind="unavailable"] .cine-screening__art{flex:1 1 auto!important;aspect-ratio:auto!important;border-radius:14px!important;background:rgba(255,248,240,.06)!important;color:rgba(245,239,230,.5)!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening[data-kind="unavailable"] .cine-screening__art>span{padding:0 10px;text-align:center;word-break:keep-all;font-size:13px;line-height:18px;letter-spacing:-.01em}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening[data-kind="unavailable"] .cine-screening__art>img{object-position:8% 50%!important;width:100%!important;height:100%!important;border-radius:14px}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening__label{padding:10px 4px!important;min-height:0!important;gap:2px!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening__name{font-size:15px!important;line-height:20px!important;font-weight:600!important;letter-spacing:-.02em!important;color:#F5EFE6!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening__sub{font-size:12px!important;line-height:17px!important;letter-spacing:-.01em!important;color:rgba(245,239,230,.55)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening>.cine-btn{display:flex;width:100%!important;min-height:40px!important;height:40px!important;margin-top:auto;padding:0 8px!important;border:0!important;border-radius:12px!important;background:rgba(255,248,240,.10)!important;color:#F5EFE6!important;font-size:13.5px!important;font-weight:600!important;line-height:18px!important;letter-spacing:-.02em!important;white-space:nowrap}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-screening>.cine-btn:active{background:rgba(255,248,240,.18)!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-film-info{width:100%!important;gap:16px!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-film-info__art{border-radius:18px;overflow:hidden}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="content"] .cine-film-info__title{font-size:20px!important;line-height:26px!important;font-weight:700!important;letter-spacing:-.02em!important}
  /* 수첩 · 가방(inventory): 보더 없는 소프트 카드 · 넉넉한 여백 · iOS 세그먼트 탭 */
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .vc-inventory{gap:0}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .vc-inventory .cine-tabs{background:rgba(255,248,240,.07)!important;border-radius:14px!important;padding:4px!important;gap:4px!important;height:44px!important;min-height:44px;margin-block-end:14px!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .vc-inventory .cine-tab{flex:1 1 0!important;width:auto!important;height:36px!important;min-height:0;padding:0 4px!important;border-radius:10px!important;background:transparent!important;color:rgba(245,239,230,.62)!important;font-size:clamp(11.5px,3.3vw,13.5px)!important;line-height:18px!important;font-weight:600!important;letter-spacing:-.015em!important;white-space:nowrap!important;text-align:center}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .vc-inventory .cine-tab[aria-selected="true"]{background:#F5EFE6!important;color:#2A161C!important;font-weight:700!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .cine-list-module__hint{margin-block-end:12px!important;color:rgba(245,239,230,.5)!important;font-size:12.5px!important;line-height:18px!important;letter-spacing:-.01em!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .iv-grid>.cine-slot:not([data-item-kind="card"]):not([data-item-kind="photo"]){border-radius:20px!important;background-color:rgba(255,248,240,.06)!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .iv-grid>.cine-slot:not([data-item-kind="card"]):not([data-item-kind="photo"])>.iv-card{border-radius:inherit}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .iv-grid>.cine-slot:not([data-item-kind="card"]):not([data-item-kind="photo"]) .cine-slot__label{background-color:transparent!important;padding:10px 12px 12px!important;letter-spacing:-.015em}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .iv-grid>.cine-slot:not([data-item-kind="card"]):not([data-item-kind="photo"]) .cine-list-ticket{background-color:transparent!important;border-radius:20px!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .cine-list-row[data-style="bubble"]{border:0!important;border-radius:20px!important;padding:16px 18px!important;letter-spacing:-.015em!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .cine-notebook__rows{gap:12px!important}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .cine-me{gap:12px}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .cine-me__head{padding:16px;border-radius:20px;background:rgba(255,248,240,.06);letter-spacing:-.015em}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .cine-me__look{border-radius:16px;background:rgba(255,255,255,.05)}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .cine-me__name{font-size:20px;line-height:26px;font-weight:700;letter-spacing:-.02em}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .cine-me__rank{font-size:13.5px;color:rgba(245,239,230,.72)}
  html.bx-msheet dialog.cine-dialog-frame[data-cine-pattern="inventory"] .cine-me .cine-list-row__description{color:rgba(245,239,230,.5)}
  /* 기타 풀모달의 설정 · 라벨 행도 같은 소프트 카드로 */
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end)) .vc-settings-row,html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end)) .cine-label-row{min-height:62px;border:0!important;border-radius:20px!important;background:rgba(255,248,240,.06)!important;padding:16px 18px!important;letter-spacing:-.015em}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end)) .vc-settings-row strong{font-size:15px;font-weight:600;letter-spacing:-.015em}
  html.bx-msheet dialog.cine-dialog-frame[open]:not([data-kind="notice"]):not(.bx-short):not(:has(.vc-film-end)) .vc-settings-row small{font-size:12.5px;color:rgba(245,239,230,.5)}
  /* 캐릭터 편집 · 퍼즐 · 사진(기존 그대로 모바일 풀모달) */
  html.bx-msheet dialog[open]:has(>main>.preview>.avatar){width:100vw!important;height:100dvh!important;max-width:none!important;margin:0!important;border-radius:0!important;border:0!important}
  html.bx-msheet dialog[open]:has(>main>.preview>.avatar)>header{padding-top:calc(var(--spacing-16,16px) + env(safe-area-inset-top,0px))!important}
  html.bx-msheet body #qa305{padding:0!important}
  html.bx-msheet body #qa305 .dlg{width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;border-radius:0!important;border:0!important;padding:calc(22px + env(safe-area-inset-top,0px)) 16px calc(22px + env(safe-area-inset-bottom,0px))!important}
  html.bx-msheet body #qa305 .close{position:fixed!important;right:12px!important;top:calc(12px + env(safe-area-inset-top,0px))!important;z-index:2}
  html.bx-msheet body #qa68photo[id][id]{padding:0!important}
  html.bx-msheet body #qa68photo[id][id] .ph-content{width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;border-radius:0!important;border:0!important;box-shadow:none!important;padding:calc(20px + env(safe-area-inset-top,0px)) 16px calc(20px + env(safe-area-inset-bottom,0px))!important}
  html.bx-msheet body #qa68photo[id][id] .ph-close{position:fixed!important;right:14px!important;top:calc(14px + env(safe-area-inset-top,0px))!important;z-index:2}
}
}`; D.head.append(st);

  /* ── 선택지 ── */
  const old = W.cineDlgBtns; W.cineDlgBtns = (g, bt) => { if (!who(g)) return old(g, bt); const u = g.userData, n = u.displayName, now = cineMeetStage(n), f = u.cineFilm && u.cineFilm.ses === ACTOR_SESSION ? u.cineFilm : null;
    if (f && (f.step === 1 || f.step === 2)) { u.dlg = { ses: ACTOR_SESSION, step: 3, film: 1 }; return old(g, bt); } /* 영화를 물은 뒤: 이유 → 카드로 이어지는 흐름 그대로 */
    /* 12/26 23:37 서인님: 질문이 한꺼번에 많지 않게 — 처음엔 대화하기 · 온 이유 · 영화(+다음에 봐요) 4개, 하나 묻고 나면 일 · 공간 · 패션 중 하나씩, 친구 신청은 두 번 뒤 */
    const k = u.bxAsked || 0, why = now !== 'friend' && WHY[n], more = [why ? bt('dlgJob', '', '여기서 어떤 일을 하세요?') : '', bt('dlgPlace', '', '이 공간 참 근사하네요'), bt('actorPraise', '', '패션이 멋져요')].filter(Boolean);
    return (u.qaTalkedSes === ACTOR_SESSION ? bt('dlgMore', '', '대화 이어가기') : bt('dlgTalk', '', '대화하기')) + (why ? bt('dlgWhy', '', '극장엔 어떤 일로 오셨어요?') : bt('dlgJob', '', '여기서 어떤 일을 하세요?')) + bt('dlgFilmAsk', '', '어떤 영화를 좋아하세요?')
      + (k ? more[(k - 1) % more.length] : '') + (now === 'known' && k >= 2 ? cineFriendBtn(g, bt) : ''); };
  D.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#actorMenu.bx-ask button[data-a]'), g = b && ACTOR_SESSION && ACTOR_SESSION.target; if (g && /^(dlg|actorPraise)/.test(b.dataset.a)) g.userData.bxAsked = (g.userData.bxAsked || 0) + 1; }, true);
  const menu0 = showActorMenu; showActorMenu = function (g) { const r = menu0.apply(this, arguments), m = D.getElementById('actorMenu'), s = ACTOR_SESSION; if (!m) return r; const on = who(g) && !!s && s.target === g; m.classList.toggle('bx-ask', on); if (!on) return r;
    const n = g.userData.displayName, now = cineMeetStage(n), h = D.createElement('div'); h.className = 'bx-who'; h.setAttribute('role', 'presentation'); h.append(n); if (now !== 'first') { const t = D.createElement('small'); t.textContent = now === 'friend' ? '친구' : '지인'; h.append(t); } const x = D.createElement('button'); x.type = 'button'; x.className = 'bx-x'; x.setAttribute('aria-label', '닫기'); x.dataset.a = 'actorBye'; x.textContent = '✕'; h.append(x); m.prepend(h);
    { /* 12/26 모바일 바텀시트 구조: 질문 = 가로 스와이프 칩(.bx-qs) · 대화하기/선물하기/함께 사진찍기 = 아래 한 줄(.bx-actions). PC 는 display:contents 라 순서·모양 그대로 */
      const qs = D.createElement('div'), acts = D.createElement('div'); qs.className = 'bx-qs'; acts.className = 'bx-actions'; qs.setAttribute('role', 'group'); acts.setAttribute('role', 'group'); acts.setAttribute('aria-label', '대화 · 선물 · 사진');
      const bye = m.querySelector(':scope>button[data-a="actorBye"]');
      [...m.querySelectorAll(':scope>button')].forEach(b => { const a = b.dataset.a || ''; if (a === 'actorBye') return; (a === 'dlgTalk' || a === 'dlgMore' ? acts : qs).append(b); });
      (W.ACTOR_CTX || []).forEach(([k, t]) => { if (acts.querySelector('[data-a="' + k + '"]')) return; const b = D.createElement('button'); b.type = 'button'; b.className = 'cine-npc-choice bx-ctx'; b.dataset.role = 'standard'; b.dataset.a = k; b.setAttribute('role', 'menuitem'); const l = D.createElement('span'); l.className = 'cine-choice-label'; const tt = D.createElement('span'); tt.className = 'cine-choice-text'; tt.textContent = t; l.append(tt); b.append(l); acts.append(b); });
      m.append(qs, acts); if (bye) m.append(bye); /* PC: 「다음에 봐요」는 제자리(맨 끝) */
    }
    if (s.boxHi || s.phase !== 'menu') return r; s.boxHi = 1; m.setAttribute('data-talking', ''); A.dlgGreet(); return r; };

  /* ── 말풍선 두 줄 ── */
  let probe = null; const memo = new Map(); const rows = t => { if (!probe || !probe.isConnected) { probe = D.createElement('div'); probe.className = 'cine-speech cine-speech--world'; probe.setAttribute('aria-hidden', 'true'); probe.style.cssText = 'visibility:hidden;left:0;top:0;position:fixed'; D.body.append(probe); }
    const k = innerWidth + '|' + t; if (memo.has(k)) return memo.get(k); probe.textContent = t; const c = getComputedStyle(probe), v = Math.round((probe.offsetHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom)) / (parseFloat(c.lineHeight) || 20)); if (memo.size > 800) memo.clear(); memo.set(k, v); return v; };
  const fits = t => rows(t.trim()) <= 2;
  /* 한 문장이 두 줄을 넘으면 가운데에 가까운 띄어쓰기(쉼표 뒤를 먼저)에서 나눔. 《》「」 안에서는 되도록 나누지 않음 */
  const cut = s => { if (fits(s)) return [s]; const w = s.trim().split(' '); let best = null, open = 0; for (let i = 1, a = w[0]; i < w.length; a += ' ' + w[i++]) { open += (w[i - 1].match(/[《「‘(]/g) || []).length - (w[i - 1].match(/[》」’)]/g) || []).length; if (!fits(a)) break; const b = w.slice(i).join(' '), c = Math.abs(a.length - b.length) - (/[,…]$/.test(a) ? 14 : 0) + (open > 0 ? 40 : 0); if (!best || c < best[0]) best = [c, a, b]; } return best ? [best[1], ...cut(best[2])] : [s]; };
  const split = t => { t = t.replace(/\s+/g, ' ').trim(); if (fits(t)) return [t]; const out = []; let cur = ''; for (const s of t.match(/[^.!?…]+[.!?…]*["'”’」』)》]*\s*|[.!?…]+\s*/g) || [t]) { if (fits(cur + s)) { cur += s; continue; } if (cur.trim()) out.push(cur.trim()); const p = cut(s.trim()); out.push(...p.slice(0, -1)); cur = p[p.length - 1] + ' '; } if (cur.trim()) out.push(cur.trim()); return out; };
  const npc = c => !!c && c !== me && c.userData && !c.userData.remote, read = t => Math.max(1500, 500 + t.length * 85);
  const say0 = sayB; sayB = function (c, t, dur) { if (c && c.userData) c.userData.boxPg = (c.userData.boxPg || 0) + 1; const s = ACTOR_SESSION; if (c === me && s && s.target) s.target.userData.boxPg = (s.target.userData.boxPg || 0) + 1; if (!npc(c) || !String(t || '').trim()) return say0.apply(this, arguments);
    const P = split(noEmo(txT(t))); if (P.length < 2) return say0.apply(this, arguments); const u = c.userData, k = u.boxPg, talk = s && s.target === c; let left = (dur || 5) * 1000; const ms = P.map(read), end = performance.now() + ms.slice(0, -1).reduce((a, b) => a + b, 0) + Math.min(3200, Math.max(900, P[P.length - 1].length * 55));
    const go = i => { if (i && (u.boxPg !== k || !c.visible || talk && ACTOR_SESSION !== s)) return; const last = i === P.length - 1; say0(c, P[i], last ? Math.max(3, left / 1000) : ms[i] / 1000 + .4); if (talk) u.boxSaid = end; if (!last) { left -= ms[i]; setTimeout(go, ms[i], i + 1); } }; go(0); };
  const one0 = say; say = function (c, t, raw) { return npc(c) && t && !fits(noEmo(raw ? String(t) : txT(t))) ? sayB(c, t, 6) : one0.apply(this, arguments); };
  W.boxSpeech = { split };

  /* ── 12/26 모바일(≤640px) 공통 모달 = 풀모달: 짧은 한두 줄 확인창만 .bx-short 로 표시해 예외(안내 얼럿은 CSS 가 data-kind=notice 로 예외 처리) ── */
  D.documentElement.classList.add('bx-msheet');
  const tagShort = d => { if (!d || d.tagName !== 'DIALOG' || !d.open || !d.classList.contains('cine-dialog-frame')) return; const pat = d.dataset.cinePattern || '', kind = d.dataset.kind || ''; let short = false;
    if (kind !== 'notice' && pat === 'general' && !d.querySelector('.vc-film-end')) { const body = d.querySelector('.cine-dialog-body'), bt = body ? body.textContent.replace(/\s+/g, ' ').trim() : '', desc = (d.querySelector('.cine-dialog-description') || {}).textContent || ''; if (!bt && desc.trim().length <= 80) short = true; }
    if (d.classList.contains('bx-short') !== short) d.classList.toggle('bx-short', short); };
  let pend = 0; const scan = () => { pend = 0; D.querySelectorAll('dialog.cine-dialog-frame[open]').forEach(tagShort); };
  new MutationObserver(() => { if (!pend) pend = requestAnimationFrame(scan); }).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open', 'class', 'data-cine-pattern', 'data-kind'] });
  scan();
})();
