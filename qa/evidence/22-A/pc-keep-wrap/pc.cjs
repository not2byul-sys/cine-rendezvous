const boot=require('./boot.cjs'),path=require('path'),fs=require('fs');const ROOT=path.resolve(process.argv[2]);const M=require(path.join(ROOT,'qa/ds-sync/g4-screen-structure-check.cjs'));
(async()=>{const {p,errs,close}=await boot(ROOT);const out={sha:process.argv[3],width:1280,steps:[]};const log=(k,v)=>{out.steps.push([k,v]);console.log(k,typeof v==='string'?v:JSON.stringify(v))};
const st=()=>p.evaluate(()=>({held:HELD.map(x=>x.k),eat:typeof EAT!=='undefined'&&!!EAT,wraps:localStorage.getItem('aic.wraps'),keeps:(JSON.parse(localStorage.getItem('aic.keeps')||'[]')).map(k=>k.nm+' ← '+k.from),toast:document.getElementById('toast')?.textContent}));
const click=re=>p.evaluate(s=>{const r=new RegExp(s);const b=[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length&&!b.disabled).find(b=>r.test((b.textContent||'').trim()));if(b){b.click();return (b.textContent||'').trim().slice(0,30)}return null},re.source);
/* 1) 패키지: 상영관에서 실제 주문 → 받기 → 먹기 → 포장지 */
await p.evaluate(async()=>{me.position.set(200,me.position.y,-4.2);me.userData.lvl=HL[1];await new Promise(r=>setTimeout(r,2500))});
await p.evaluate(()=>opanel('ouv'));await p.waitForTimeout(1500);log('주문 선택',await click(/에스키모/));await p.waitForTimeout(500);log('주문',await click(/주문하기/));
for(let i=0;i<20&&!(await st()).held.length;i++)await p.waitForTimeout(1500);log('받은 뒤',await st());
log('먹기',await click(/^먹기/));for(let i=0;i<60;i++){await p.waitForTimeout(2000);const s=await st();if(s.wraps&&s.wraps!=='{}'&&!s.eat)break}log('먹은 뒤',await st());
await p.evaluate(()=>{try{closePanel()}catch(e){}});
/* 2) 답례 소품: 로비로 돌아가 NPC에게 꽃 선물(대상 지정은 기존 reward-overlay 회귀와 같은 내부 호출) → 수집하기 */
const name=await p.evaluate(()=>{let g=null;S.traverse(o=>{if(!g&&o.userData&&o.userData.displayName==='마들렌 할머니'&&o!==me)g=o});const k=Object.keys(IT).find(k=>{try{return isFlower(k)}catch(e){return false}})||Object.keys(IT)[0];HELD.push({k});GIFT_TARGET=g;giveItem(HELD.length-1);return g.userData.displayName});log('선물 대상',name);
const title=()=>p.evaluate(()=>{const v=document.getElementById('qa338v');return v?((v.querySelector('.tt')||{}).innerText||'').replace(/\n/g,' '):null});
const take=()=>p.evaluate(()=>{const b=[...document.querySelectorAll('#qa338v .zb button')].find(b=>/수집하기/.test(b.textContent));if(!b)return false;b.click();return true});
let t=null;for(let i=0;i<30&&!((t=await title())&&/‘/.test(t));i++){if(t&&!/‘/.test(t))await take();await p.waitForTimeout(500)}log('답례 화면',t);log('수집하기',await take());await p.waitForTimeout(1200);
for(let i=0;i<6&&(await title());i++){await take();await p.waitForTimeout(700)}log('수집 뒤',await st());
/* 3) 수집함 소품 · 패키지 화면 구조 */
const contract=JSON.parse(JSON.stringify(M.contract));fs.mkdirSync(process.argv[4],{recursive:true});
for(const [id,tab,rf] of [['531:5251','etc','RF06-51'],['531:5397','wrap','RF06-53']]){await p.evaluate(()=>{try{closePanel()}catch(e){}});await p.waitForTimeout(400);
 const data=await p.evaluate(tab=>UI545.inv.data[tab]().map(x=>({title:x.title,sub:x.sub,qty:x.qty,img:!!x.src})),tab);await p.evaluate(tab=>UI545.inv.open('notebook',tab),tab);await p.waitForTimeout(1200);
 let o,errors;try{o=await M.inspectScreen(p,id,contract);errors=M.validate(o,contract.cases.find(c=>c.id===id),contract)}catch(e){errors=[e.message]}
 const structural=errors.filter(e=>e!=='unmapped Figma roles');const dlg=await p.evaluate(()=>{const d=document.querySelector('dialog.vc-modal[open]');if(!d)return null;const r=d.getBoundingClientRect();return {w:r.width,h:r.height,title:d.querySelector('.cine-dialog-title,.vc-modal-title')?.textContent,slots:d.querySelectorAll('.cine-slot').length}});
 await p.screenshot({path:path.join(process.argv[4],rf+'-1280.png')});log(rf+' '+id,{data,dlg,roles:(o?.roles||[]).map(x=>x.role+':'+x.count),pass:structural.length===0&&!!dlg&&data.length>0,errors:structural})}
log('pageErrors',errs);fs.writeFileSync(path.join(process.argv[4],'pc-keep-wrap-1280.json'),JSON.stringify(out,null,1));await close()})();
