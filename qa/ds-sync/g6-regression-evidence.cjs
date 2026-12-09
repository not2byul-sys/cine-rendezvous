'use strict';
const plan=require('./g6-regression-plan.json');
function validate(results,p,b){
 const errors=[],seen=new Set(),required=[...p.cases.filter(c=>c.scope==='in-scope').map(c=>({id:c.id,widths:p.widths})),...p.supplemental];
 if(!b?.sha||!/^https?:\/\//.test(b.url||'')||b.isolated!==true||b.g5Approved!==true)errors.push('build gate missing');
 for(const r of results){
  const key=r.caseId+'@'+r.width;if(seen.has(key))errors.push(key+': duplicate');seen.add(key);
  const c=required.find(x=>x.id===r.caseId);if(!c||!c.widths.includes(r.width)){errors.push(key+': outside scope');continue}
  if(r.status!=='pass')errors.push(key+': not pass');
  if(r.sha!==b?.sha||r.url!==b?.url)errors.push(key+': wrong build');
  for(const f of ['device','steps','actual','expected','reviewer'])if(typeof r[f]!=='string'||!r[f].trim())errors.push(key+': missing '+f);
  if(!Array.isArray(r.evidence)||!r.evidence.some(x=>typeof x==='string'&&x.trim()))errors.push(key+': missing evidence');
 }
 for(const c of required)for(const w of c.widths)if(!seen.has(c.id+'@'+w))errors.push(c.id+'@'+w+': not run');
 return errors;
}
function selfTest(p){
 const b={sha:'fixture',url:'http://localhost/test',isolated:true,g5Approved:true},q={cases:[{id:'A',scope:'in-scope'},{id:'B',scope:'excluded'}],supplemental:[],widths:[320]};
 const r={caseId:'A',width:320,sha:b.sha,url:b.url,status:'pass',device:'fixture',steps:'open',actual:'visible',expected:'visible',reviewer:'fixture',evidence:['fixture']};
 const checks=[];const check=(n,ok)=>{if(!ok)throw Error(n);checks.push(n)};
 check('valid',!validate([r],q,b).length);
 for(const [n,v] of [['no evidence',{evidence:[]}],['wrong build',{sha:'old'}],['blocked',{status:'blocked'}],['wrong width',{width:390}],['excluded',{caseId:'B'}],['no reviewer',{reviewer:''}]])check(n,validate([{...r,...v}],q,b).length>0);
 check('missing',validate([],q,b).length>0);check('duplicate',validate([r,r],q,b).length>0);check('gate',validate([r],q,{...b,g5Approved:false}).length>0);check('real plan not run',validate([],p,b).length===p.summary.targets+p.supplemental.reduce((n,s)=>n+s.widths.length,0));return checks;
}
module.exports={plan,validate,selfTest};
if(require.main===module){if(process.argv[2]!=='--self-test'){console.error('Use --self-test or import validate. No browser runner included.');process.exitCode=1}else for(const n of selfTest(plan))console.log('PASS '+n)}
