/* 20-3 (G4) Common 경로표(Claude 검수용). 계약 JSON의 runtimeRoute(ChatGPT)를 그대로 쓰고 여는 방법만 적는다: contractRoute:true.
 * 실행: node qa/regression/g4-screen-run.cjs <저장소> qa/regression/g4-screen-routes-common.cjs */
const W="const w=ms=>new Promise(r=>setTimeout(r,ms));";
const ED=(tab,part)=>`(async()=>{${W}if(!document.querySelector('#ui545-editor')?.shadowRoot?.querySelector('dialog.vc-avatar-demo[open]')){try{QA66.open=false}catch(e){};qa40Open();for(let i=0;i<40&&!document.querySelector('#ui545-editor')?.shadowRoot?.querySelector('dialog.vc-avatar-demo[open]');i++)await w(250);await w(600)}const sr=document.querySelector('#ui545-editor')?.shadowRoot;if(!sr)return;[...sr.querySelectorAll('button,[role=tab]')].find(b=>b.dataset.tab==='${tab}')?.click();await w(400);${part?`[...sr.querySelectorAll('button')].find(b=>b.getClientRects().length&&b.textContent.trim()==='${part}')?.click();await w(400);`:''}})()`;
const INV=(k,t,pre='')=>`(async()=>{${pre}UI545.inv.open('${k}','${t}');await new Promise(r=>setTimeout(r,800))})()`;
const OV=(item,o)=>`(async()=>{UI545.inv.overlay(${item},${o});await new Promise(r=>setTimeout(r,700))})()`;
const SET=`[...document.querySelectorAll('#ui545 button')].find(b=>b.getClientRects().length&&/설정/.test(b.getAttribute('aria-label')||''))?.click();await w(600);`;
const CLICK=(re)=>`[...document.querySelectorAll('dialog[open] button')].find(b=>b.getClientRects().length&&${re}.test(b.textContent))?.click();await w(700);`;
const SNACK="(UI545.inv.data.snack()[0]||{k:'x',kind:'snack',name:'초콜릿'})";
// QA213: the donation sheet lives outside the settings dialog.
const DONATE=payment=>`(async()=>{
 ${W}${SET}${CLICK('/극장 후원/')}
 const waitFor=async selector=>{
  for(let n=0;n<40;n++){
   const el=document.querySelector('#qa266.cine-sheet-glass.on '+selector);
   if(el?.getClientRects().length)return el;
   await w(50);
  }
  throw Error('Missing donation control: '+selector);
 };
 const go=await waitFor('button[data-k="go"]');
 if(go.textContent.trim()!=='후원하기')throw Error('Unexpected donation action');
 if(${payment}){
  go.click();
  const account=await waitFor('span.ac');
  if(account.textContent.trim()!=='가상은행 000-000-000000 (검사용)')throw Error('Missing test account');
 }
})()`;
module.exports=[
 {id:'534:5448',open:ED('character'),contractRoute:true},
 {id:'654:8263',open:ED('accessory','안경'),contractRoute:true},
 {id:'654:8441',open:ED('accessory','모자'),contractRoute:true},
 {id:'654:8619',open:ED('accessory','가방'),contractRoute:true},
 {id:'654:8797',open:ED('accessory','신발'),contractRoute:true},
 {id:'654:8975',open:ED('color','상의'),contractRoute:true},
 {id:'654:9153',open:ED('color','안경'),contractRoute:true},
 {id:'531:6523',open:`(async()=>{${W}try{QA66.open=false}catch(e){};qa40Open();for(let i=0;i<40&&!document.querySelector('#ui545-editor')?.shadowRoot?.querySelector('dialog.vc-avatar-demo[open]');i++)await w(250);await w(600);document.querySelector('#ui545-editor')?.shadowRoot?.querySelector('.cine-name-field__edit')?.click();await w(600)})()`,contractRoute:true},
 {id:'531:5033',open:INV('bag','snack',"HELD.push({k:Object.keys(IT)[0]});try{refreshMe()}catch(e){};"),contractRoute:true},
 {id:'531:5102',open:INV('bag','ticket'),contractRoute:true},
 {id:'531:5145',open:INV('bag','things'),contractRoute:true},
 {id:'531:5251',open:INV('notebook','etc'),contractRoute:true},
 {id:'531:5324',open:INV('notebook','people'),contractRoute:true},
 {id:'531:5397',open:INV('notebook','wrap'),contractRoute:true},
 {id:'531:5461',open:INV('notebook','photo'),contractRoute:true},
 {id:'531:5525',open:INV('bag','snack',"HELD.length=0;try{refreshMe()}catch(e){};"),contractRoute:true},
 {id:'534:5182',open:OV(SNACK,"{reward:true,welcome:true,title:'환영',caption:'c',buttons:[['확인',null,true]]}"),contractRoute:true},
 {id:'534:5209',open:"(async()=>{QA336.open(Object.keys(QA336.B)[0],{});await new Promise(r=>setTimeout(r,900))})()",contractRoute:true},
 {id:'534:5232',open:OV("{k:'w',kind:'wrap',title:'패키지',name:'패키지',src:''}","{}"),contractRoute:true},
 {id:'534:5255',open:OV("{k:'c',kind:'card',title:'카드',name:'카드',src:''}","{}"),contractRoute:true},
 {id:'534:5282',open:`(async()=>{${W}UI545.inv.overlay({k:'c',kind:'card',title:'카드',name:'카드',src:''},{back:'뒷면 글'});await w(600);[...document.querySelectorAll('.cine-overlay button')].find(b=>b.getClientRects().length&&/뒷면/.test(b.textContent))?.click();await w(500)})()`,contractRoute:true},
 {id:'534:5309',open:OV("{k:'p',kind:'photo',title:'사진',name:'사진',src:''}","{}"),contractRoute:true},
 {id:'534:5336',open:OV("{k:'t',kind:'ticket',title:'티켓',name:'티켓',src:''}","{}"),contractRoute:true},
 {id:'534:5381',open:OV(SNACK,"{reward:true}"),contractRoute:true},
 {id:'531:4275',open:"QA338.view({pattern:'notice',html:'<div class=\"tx\">안내 표본</div>',modal:1,btns:[['확인']]})",contractRoute:true},
 {id:'531:4304',open:"QA338.ask('확인 표본','확인',()=>{})",contractRoute:true},
 {id:'531:6743',open:"UI545.modal.open({notice:true,title:'루프탑 출입문',description:'잠겨 있는 문이에요',buttons:[{label:'확인',primary:true}]})",contractRoute:true},
 {id:'531:6317',open:`(async()=>{${W}${SET}})()`,contractRoute:true},
 {id:'531:6388',open:`(async()=>{${W}${SET}${CLICK('/아이디·비밀번호 관리/')}})()`,contractRoute:true},
 {id:'531:6773',open:DONATE(false),contractRoute:true},
 {id:'531:6857',open:DONATE(true),contractRoute:true},
 {id:'531:6437',open:"QA341.form('new')",contractRoute:true},
 {id:'531:6480',open:"QA341.form('load')",contractRoute:true},
 {id:'531:4983',open:"(()=>{HELD.push({k:Object.keys(IT)[0]});const t=NPCS.find(n=>n!==me&&!n.userData.remote&&n.userData.displayName);qa295Open(t)})()",contractRoute:true},
 /* 22: 촬영 결과 — 실제 촬영(A.camshot → 셔터) 뒤 Figma 1780:8360 Overlay */
 {id:'531:6563',open:"(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));if(typeof dismissActor==='function')dismissActor();A.camshot();for(let i=0;i<40&&!(document.querySelector('#qa338cam')?.getClientRects().length);i++)await w(250);await w(800);document.querySelector('#qa338cam button[data-k=\"s\"]').click();for(let i=0;i<60&&!document.querySelector('dialog.cine-overlay[open][data-photo-result=\"captured\"] img');i++)await w(250);await w(900)})()",contractRoute:true},
];
