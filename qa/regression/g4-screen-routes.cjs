// 20 G4: Figma 04 Screens 케이스 → 실제 게임 경로(Claude 독립 QA). open은 페이지 안에서 실행할 JS 문자열.
const DLG='dialog.vc-modal[open]',QV='#qa338v';
const TP=(k)=>`(async()=>{const c={H1:[HCX[1],-8,HL[1]],B:[BCX,BCZ,0],P:[PCX,PCZ,0]}['${k}'];me.position.set(c[0],me.position.y,c[1]);me.userData.lvl=c[2];await new Promise(r=>setTimeout(r,2500))})()`;
const ZD={selector:'.vc-zone-hud > .vc-dock',attribute:{name:'aria-label',value:'퀵메뉴'}};
module.exports=[

 {id:'543:5320',open:'0',rootSelector:'#ui545',identity:{selector:'.vc-hud:not(.vc-zone-hud) > .vc-dock',attribute:{name:'aria-label',value:'퀵메뉴'}}},
 {id:'543:5386',open:"document.querySelector('#ui545 .vc-hud:not(.vc-zone-hud) .vc-channel').click()",rootSelector:'#ui545',identity:{selector:'.vc-channel-menu:not([hidden])',attribute:{name:'role',value:'listbox'}}},
 {id:'531:4275',open:"QA338.view({pattern:'notice',html:'<div class=\"tx\">안내 표본</div>',modal:1,btns:[['확인']]})",rootSelector:QV,identity:{selector:'.cine-dialog-frame',attribute:{name:'data-kind',value:'notice'}}},
 {id:'531:4304',open:"QA338.ask('확인 표본','확인',()=>{})",rootSelector:QV,identity:{selector:'.cine-dialog-frame',attribute:{name:'data-kind',value:'notice'}}},
 {id:'531:4337',open:'QA342.tell()',rootSelector:QV,identity:{selector:'.cine-dialog-frame',attribute:{name:'data-kind',value:'notice'}}},
 {id:'531:5663',open:"openPanel('closedh')",rootSelector:DLG,identity:{selector:'.cine-dialog-frame',attribute:{name:'data-cine-pattern',value:'alert'}}},
 {id:'656:8701',open:"(async()=>{"+"[...document.querySelectorAll('#ui545 button')].find(b=>b.getClientRects().length&&/설정/.test(b.getAttribute('aria-label')||''))?.click();await new Promise(r=>setTimeout(r,500));[...document.querySelectorAll('dialog[open] button')].find(b=>/조작 방법/.test(b.textContent))?.click()})()",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'조작 방법'}},
 {id:'531:4404',open:"opanel('shop')",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'매점 주문'}},
 {id:'531:4496',open:"opanel('cafe')",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'카페 주문'}},
 {id:'531:4674',open:"opanel('vendor')",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'꽃 주문'}},
 {id:'531:4588',open:"opanel('ouv')",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'간식 주문'}},
 {id:'531:4733',open:"opanel('cbcafe')",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'아지트 카페 주문'}},
 {id:'531:4818',open:"opanel('cbwine')",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'와인 바 주문'}},
 {id:'531:4883',open:"opanel('cbsnack')",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'스낵 바 주문'}},
 {id:'531:6437',open:"QA341.form('new')",rootSelector:QV,identity:{selector:'.cine-dialog-title',text:'가방과 수첩을 사용해볼까요?'},counts:{Input:{min:2,max:2}}},
 {id:'531:6480',open:"QA341.form('load')",rootSelector:QV,identity:{selector:'.cine-dialog-title',text:'이어하기'},counts:{Input:{min:2,max:2}}},
 {id:'531:6317',open:"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));let b;/* 22-4: 앞 케이스의 창이 닫히는 동안 HUD가 잠깐 숨겨져 설정 버튼을 못 찾던 문제(1280 첫 실행에서만 실패) — 보일 때까지 최대 4초 기다린다. 끝내 안 보이면 창이 안 열려 실패로 남는다 */for(let i=0;i<20&&!(b=[...document.querySelectorAll('#ui545 button')].find(b=>b.getClientRects().length&&/설정/.test(b.getAttribute('aria-label')||b.title||'')));i++)await w(200);b?.click();await w(300)})()",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'설정'}},
 {id:'531:6388',open:"(async()=>{[...document.querySelectorAll('#ui545 button')].find(b=>b.getClientRects().length&&/설정/.test(b.getAttribute('aria-label')||b.title||''))?.click();await new Promise(r=>setTimeout(r,500));[...document.querySelectorAll('dialog[open] button')].find(b=>/아이디·비밀번호 관리/.test(b.textContent))?.click()})()",rootSelector:DLG,identity:{selector:'.cine-dialog-title',text:'아이디·비밀번호 관리'}},
 {id:'531:4983',open:"(()=>{HELD.push({k:Object.keys(IT)[0]});const t=NPCS.find(n=>n!==me&&!n.userData.remote&&n.userData.displayName);qa295Open(t)})()",contractRoute:true},
 /* 20-2 후속(cf1bf64): 계약(JSON) 경로 그대로, 여는 방법만 — Claude 검수 */
 {"id":"531:5818","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));me.position.set(HCX[1],me.position.y,-8);me.userData.lvl=HL[1];await w(2500);UI545.openViewMode();await w(800)})()","contractRoute":true},
 {"id":"531:5567","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));PANELS.tt();await w(900)})()","contractRoute":true},
 {"id":"1743:21798","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));PANELS.tt();await w(900);[...document.querySelectorAll('dialog[open] .cine-screenings button')].find(b=>b.getClientRects().length&&/자세히 보기/.test(b.textContent))?.click();await w(900)})()","contractRoute":true},
 {"id":"531:5614","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));UI545.openFilmInfo(UI545.hallFilm(1));await w(900)})()","contractRoute":true},
 {"id":"531:5908","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));PANELS.booth();await w(900)})()","contractRoute":true},
 {"id":"534:5404","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));PANELS.invite();await w(1200)})()","contractRoute":true},
 {"id":"531:4936","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));me.position.set(HCX[1],me.position.y,-8);me.userData.lvl=HL[1];await w(2500);HELD.push({k:Object.keys(IT)[0]});try{refreshMe()}catch(e){};qa370Snack();await w(900)})()","contractRoute":true},
 {"id":"531:5947","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));me.position.set(HCX[1],me.position.y,-8);me.userData.lvl=HL[1];await w(2500);[...document.querySelectorAll('#ui545 .vc-zone-hud .cine-hud-item')].find(b=>b.getClientRects().length&&/좌석표/.test(b.textContent))?.click();await w(1000)})()","contractRoute":true},
 {"id":"531:5859","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const f=UI545.hallFilm(1);UI545.showFilmEnd(f);await w(900)})()","contractRoute":true},
 {"id":"1793:16098","open":"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));showActorMenu(NPCS.find(n=>n!==me&&!n.userData.remote&&n.userData.displayName),true);await w(900)})()","contractRoute":true},
 {"id":"529:1416","open":"0","contractRoute":true},
 /* 상영관 · 아지트: 구역 좌표로 이동 후 zone HUD — 로비 화면 뒤에 실행(먼저 이동하면 로비 케이스가 구역 HUD를 보게 됨, 22 회귀에서 확인) */
 {id:'529:1525',open:TP('H1'),rootSelector:'#ui545 .vc-zone-hud[data-zone="hall"]',identity:ZD},
 {id:'529:1929',open:TP('P'),rootSelector:'#ui545 .vc-zone-hud[data-zone="club"]',identity:ZD},
 {id:'543:5481',open:TP('B'),rootSelector:'#ui545 .vc-zone-hud[data-zone="club"]',identity:ZD},
];
