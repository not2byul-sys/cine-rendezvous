'use strict';
// Partial G6 runner: caller owns disposable local contexts and G5 approval.
// No physical-route/visual QA claim. Results are observations, not acceptance.
const {CASES,WIDTHS,checkEvidence}=require('./g6-handoff-preflight.cjs');
const {ROUTES,inspectInventory}=require('./g6-inventory-fixtures.cjs');
const {assertDisposable,acquireTicket,acquirePhoto}=require('./g6-acquire-samples.cjs');
const TARGETS=CASES.flatMap(c=>WIDTHS.map(width=>({id:c.id,width})));
const key=r=>r.id+'@'+r.width;
const supported=new Set([...Object.keys(ROUTES),'RF06-78']);
function classify(rows,build){
 const expected=new Set(TARGETS.map(key)),byKey=new Map(),issues=[];
 if(!build||!build.g5Approved||!build.isolated||! /^[a-f0-9]{40}$/i.test(build.sha||'')||!build.url)issues.push('build gate missing');
 for(const r of rows){
  const k=key(r);
  if(!expected.has(k)){issues.push(k+': unknown target');continue;}
  if(byKey.has(k)){issues.push(k+': duplicate');continue;}
  if(r.sha!==build?.sha||r.url!==build?.url){issues.push(k+': wrong build');byKey.set(k,{...r,status:'failed'});continue;}
  if(!['observed','blocked','failed','not-run'].includes(r.status)){issues.push(k+': invalid observation status');byKey.set(k,{...r,status:'failed'});continue;}
  byKey.set(k,r);
 }
 const results=TARGETS.map(t=>byKey.get(key(t))||{...t,status:'not-run',reason:'no observation'});
 const counts=Object.fromEntries(['observed','blocked','failed','not-run'].map(s=>[s,results.filter(r=>r.status===s).length]));
 return {counts,issues,results,acceptance:'not-approved'};
}
async function runWidth(page,build,width,options={}){
 if(!WIDTHS.includes(width))throw Error('unsupported viewport');
 if(page.viewportSize()?.width!==width)throw Error('viewport mismatch');
 await assertDisposable(page,build);
 const rows=[],stamp=(id,r)=>({...r,id,width,sha:build.sha,url:build.url});
 const safe=async fn=>{try{return await fn()}catch(e){return {status:'failed',reason:String(e.message||e).slice(0,400)}}};
 // Acquire each sample once per width. Existing samples must come from
 // genuine acquisition in this disposable session; no fixture insertion.
 const ticket=await safe(()=>acquireTicket(page,build,options.ticket));
 if(ticket.status!=='observed'){
  for(const id of ['RF06-49','RF06-63'])rows.push(stamp(id,{status:ticket.status,reason:ticket.reason||'ticket acquisition unavailable'}));
 }else for(const id of ['RF06-49','RF06-63']){
  const r=await safe(()=>inspectInventory(page,id,build));
  // A prior unrelated ticket must not satisfy the new sample.
  if(r.status==='observed'&&r.sample?.id!==ticket.ticket.id){r.status='blocked';r.reason='new ticket is not the selected inventory sample';}
  rows.push(stamp(id,{...r,acquisition:ticket}));
 }
 const photo=await safe(()=>acquirePhoto(page,build,{...options.photo,save:true}));
 rows.push(stamp('RF06-78',photo));
 if(photo.status!=='observed'||!photo.saved){
  for(const id of ['RF06-54','RF06-56'])rows.push(stamp(id,{status:'blocked',reason:'saved camera sample unavailable'}));
 }else for(const id of ['RF06-54','RF06-56']){
  const r=await safe(()=>inspectInventory(page,id,build,{index:photo.count-1}));
  rows.push(stamp(id,{...r,acquisition:photo}));
 }
 for(const id of ['RF06-51','RF06-53'])rows.push(stamp(id,await safe(()=>inspectInventory(page,id,build))));
 return rows;
}
// Final acceptance requires separate reviewer evidence; observation output
// cannot be promoted simply by changing the status field.
function acceptance(reviewed,build){return {errors:checkEvidence(reviewed,build),scope:'21 transfer rows only; not full G6'};}
module.exports={TARGETS,supported,classify,runWidth,acceptance};
