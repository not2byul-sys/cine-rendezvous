'use strict';
// G6 isolated browser helpers. Read real inventory data and open real UI routes.
// No storage injection, fabricated tickets, reward grants or account mutation.
// Source: index.html 963–970,3273–3303,5504–5524; ui545/inv.js 15–23,57–75,detail.
// Reference 100385c4d0dfe83a7501523d483be5e082dd37ae.
const ROUTES={
 'RF06-49':{kind:'bag',tab:'ticket',item:'ticket'},
 'RF06-51':{kind:'notebook',tab:'etc',item:'keep'},
 'RF06-53':{kind:'notebook',tab:'wrap',item:'wrap'},
 'RF06-54':{kind:'notebook',tab:'photo',item:'photo'},
 'RF06-56':{kind:'notebook',tab:'photo',item:'photo',variant:'1683:26809'},
 'RF06-63':{kind:'bag',tab:'ticket',item:'ticket',variant:'1683:26811'}
};
function gate(url,build){
 const u=new URL(url);
 if(!['http:','https:'].includes(u.protocol)||!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||!build||build.g5Approved!==true||build.isolated!==true||! /^[a-f0-9]{40}$/i.test(build.sha||'')||!build.url||new URL(build.url).origin!==u.origin)throw Error('G6 isolated loopback / approved build required');
}
function summarize(items,kind){
 if(!Array.isArray(items))throw Error('inventory data unavailable');
 return items.map(x=>{
  if(x.kind!==kind)throw Error('unexpected inventory type');
  if(kind==='ticket'){const t=x.ticket||{};return {id:t.id,sid:t.sid,hall:t.hall,number:t.no,title:t.title,start:t.start,end:t.end,punched:!!t.punched}}
  if(kind==='photo')return {index:x.i,hasImage:typeof x.src==='string'&&x.src.startsWith('data:image/'),length:x.src?.length||0};
  if(kind==='keep')return {index:x.i,title:x.title,from:x.sub,date:x.date,hasImage:!!x.src};
  return {id:x.id,title:x.title,qty:x.qty,hasImage:!!x.src};
 });
}
async function inspectInventory(page,id,build,{index=0}={}){
 gate(page.url(),build);
 const route=ROUTES[id];if(!route)throw Error('unsupported case');
 // The real app readers may perform their normal ticket expiry or legacy wrap normalization.
 // This is permitted only on disposable loopback contexts after the G5 gate.
 const raw=await page.evaluate(tab=>{
  if(!window.UI545?.inv?.data?.[tab])throw Error('inventory reader missing');
  return window.UI545.inv.data[tab]();
 },route.tab);
 const items=summarize(raw,route.item);
 if(!items.length)return {id,status:'blocked',reason:'real sample missing',route,items};
 if(!Number.isInteger(index)||index<0||index>=items.length)throw Error('sample index out of range');
 await page.evaluate(({kind,tab})=>window.UI545.inv.open(kind,tab),route);
 const root=page.locator('dialog[open] .vc-inventory[data-kind="'+route.kind+'"][data-tab="'+route.tab+'"]');
 await root.waitFor({state:'visible'});
 const slots=root.locator('.iv-item[data-item-kind="'+route.item+'"] .iv-card');
 const count=await slots.count();
 if(count!==items.length)return {id,status:'failed',reason:'data/slot count mismatch',count,items};
 if(route.variant){
  await slots.nth(index).click();
  const overlay=page.locator('.cine-overlay[data-cine-variant="'+route.variant+'"]');
  await overlay.waitFor({state:'visible'});
 }
 // Route observation alone cannot prove full G6 case (issuance, source image, persistence, visuals).
 return {id,status:'observed',actualRoute:'inventory API + rendered slot'+(route.variant?' + detail click':''),variant:route.variant||null,count,items,sample:items[index]};
}
module.exports={ROUTES,gate,summarize,inspectInventory};
