// 20 G4: Figma 04 Screens 케이스 → 실제 게임 경로(Claude 독립 QA). open은 페이지 안에서 실행할 JS 문자열.
const DLG='dialog.vc-modal[open]',QV='#qa338v';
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
 {id:'531:6317',open:"[...document.querySelectorAll('#ui545 button')].find(b=>b.getClientRects().length&&/설정/.test(b.getAttribute('aria-label')||b.title||''))?.click()",rootSelector:DLG,identity:{selector:'.vc-modal-title, .cine-dialog-title',text:'설정'}},
 {id:'531:6388',open:"(async()=>{[...document.querySelectorAll('#ui545 button')].find(b=>b.getClientRects().length&&/설정/.test(b.getAttribute('aria-label')||b.title||''))?.click();await new Promise(r=>setTimeout(r,500));[...document.querySelectorAll('dialog[open] button')].find(b=>/아이디·비밀번호 관리/.test(b.textContent))?.click()})()",rootSelector:DLG,identity:{selector:'.cine-dialog-title',text:'아이디·비밀번호 관리'}},
 {id:'531:4983',open:"(()=>{HELD.push({k:Object.keys(IT)[0]});const t=NPCS.find(n=>n!==me&&!n.userData.remote&&n.userData.displayName);qa295Open(t)})()",contractRoute:true},
];
