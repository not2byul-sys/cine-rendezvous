'use strict';
// G6 real sample acquisition helpers. Only after G5 approval, on separate
// disposable loopback browser contexts with external requests blocked BEFORE navigation.
// Opens existing entry APIs then clicks real controls, not physical navigation proof.
// Sources: index.html 3047–3087, 3273–3303, 7133–7139, 7925–7932;
// ui545/panels.js 102–107, ui545/more.js 87–93.
const {gate,summarize}=require('./g6-inventory-fixtures.cjs');
async function assertDisposable(page,build){
 gate(page.url(),build);
 if(build.networkIsolated!==true||build.disposableContext!==true)throw Error('disposable network-isolated context required');
 const ok=await page.evaluate(()=>!localStorage.getItem('aic.acct')&&!!window.UI545?.inv&&typeof me!=='undefined'&&!!me);
 if(!ok)throw Error('unregistered initialized game required');
}
async function acquireTicket(page,build,{scheduleId,timeout=30000}={}){
 await assertDisposable(page,build);
 const before=await page.evaluate(()=>UI545.inv.data.ticket().map(x=>x.ticket.id));
 await page.evaluate(()=>PANELS.booth());
 const booth=page.locator('dialog[open] .vc-booth');
 await booth.waitFor({state:'visible',timeout});
 const options=await booth.locator('button[data-a="buy"]:enabled').evaluateAll(bs=>bs.map(b=>({sid:b.dataset.s,text:b.textContent.trim()})));
 const option=scheduleId?options.find(x=>x.sid===scheduleId):options[0];
 if(!option?.sid)return {status:'blocked',reason:'no eligible unowned screening',before:before.length};
 const controls=booth.locator('button[data-a="buy"]:enabled');
 const index=options.indexOf(option);
 await controls.nth(index).click();
 // Do not mock AdService, approve ad rewards, or force the punch.
 // A user-visible flow that does not complete is an incomplete observation.
 try{
  await page.waitForFunction(({before,sid})=>UI545.inv.data.ticket().some(x=>!before.includes(x.ticket.id)&&x.ticket.sid===sid&&x.ticket.punched),{before,sid:option.sid},{timeout});
 }catch(e){return {status:'blocked',reason:'new punched ticket not observed',sid:option.sid,detail:String(e.message).slice(0,160)}}
 const raw=await page.evaluate(({before,sid})=>UI545.inv.data.ticket().filter(x=>!before.includes(x.ticket.id)&&x.ticket.sid===sid),{before,sid:option.sid});
 const tickets=summarize(raw,'ticket');
 if(tickets.length!==1||!tickets[0].number||!tickets[0].title||!tickets[0].punched)return {status:'failed',reason:'ticket identity or count mismatch',tickets};
 return {status:'observed',route:'PANELS.booth > buy > existing ad and punch flow',ticket:tickets[0],physicalEntryVerified:false};
}
async function acquirePhoto(page,build,{timeout=30000,save=true}={}){
 await assertDisposable(page,build);
 const before=await page.evaluate(()=>qa68List().length);
 if(before>=10)return {status:'blocked',reason:'photo capacity reached',before};
 await page.evaluate(()=>{if(typeof dismissActor==='function')dismissActor();A.camshot()});
 const camera=page.locator('#qa338cam');
 await camera.waitFor({state:'visible',timeout});
 await camera.locator('button[data-k="s"]').click();
 // 12/10: 촬영 결과는 Figma 1780:8360 「03 사진 결과」 Overlay(ui545/more.js · data-photo-result="captured")
 const root=page.locator('dialog.iv-full-view[open][data-photo-result="captured"]');
 await root.waitFor({state:'visible',timeout});
 const image=root.locator('img');
 await image.waitFor({state:'visible',timeout});
 await page.waitForFunction(()=>{const im=document.querySelector('dialog.iv-full-view[open][data-photo-result="captured"] img');return !!(im?.complete&&im.naturalWidth>0&&im.naturalHeight>0)},null,{timeout});
 const dimensions=await image.evaluate(im=>({width:im.naturalWidth,height:im.naturalHeight}));
 if(!save)return {status:'observed',route:'A.camshot > real capture',saved:false,dimensions};
 // Preserve the exact captured image for comparison, never include the raw image in the report.
 const captured=await page.evaluate(()=>QA68.cur?.small);
 if(typeof captured!=='string'||!captured.startsWith('data:image/'))return {status:'failed',reason:'captured source unavailable'};
 await root.getByRole('button',{name:'가방에 넣기',exact:true}).click();
 await page.waitForFunction(({before,captured})=>qa68List().length===before+1&&qa68List().at(-1)?.src===captured,{before,captured},{timeout});
 const persisted=await page.evaluate(({before,captured})=>{try{const a=JSON.parse(localStorage.getItem('aic.photos')||'[]');return a.length===before+1&&a.at(-1)?.src===captured}catch{return false}},{before,captured});
 if(!persisted)return {status:'failed',reason:'capture not persisted',dimensions};
 return {status:'observed',route:'A.camshot > real capture > collection save',saved:true,dimensions,count:before+1,sourceMatched:true};
}
module.exports={assertDisposable,acquireTicket,acquirePhoto};
