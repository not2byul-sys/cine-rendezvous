'use strict';
const contract=require('./g4-screen-structure-contract.json');
// Roles are observed in the actual page. A class alone is insufficient:
// same-origin shared stylesheet selector/property, visible nesting and computed value are checked.
function observe({spec,rootSelector,identity,shadowHostSelector}){
 const visible=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none';
 const find=(root,s)=>[...(root.matches?.(s)?[root]:[]),...root.querySelectorAll(s)].filter(visible);
 const scope=shadowHostSelector?document.querySelector(shadowHostSelector)?.shadowRoot:document;
 const roots=scope?[...scope.querySelectorAll(rootSelector)].filter(visible):[];
 const out={width:innerWidth,url:location.href,rootCount:roots.length,identityMatches:false,roles:[]};
 if(roots.length!==1)return out;
 const root=roots[0];
 const identityNodes=find(root,identity.selector);
 out.identityMatches=identityNodes.length===1&&(identity.text==null||identityNodes[0].textContent.trim()===identity.text)&&(identity.attribute==null||identityNodes[0].getAttribute(identity.attribute.name)===identity.attribute.value);
 function source(el,role){
  function walk(rules){for(const r of rules){
   if(r.constructor.name==='CSSMediaRule'&&!matchMedia(r.conditionText).matches)continue;
   if(r.constructor.name==='CSSSupportsRule'&&!CSS.supports(r.conditionText))continue;
   if(r.selectorText&&r.style&&r.selectorText.split(',').map(s=>s.trim()).includes(role.ruleSelector)&&el.matches(role.ruleSelector)&&r.style.getPropertyValue(role.property).trim())return true;
   if(r.cssRules&&walk(r.cssRules))return true;
  }return false}
  for(const sheet of (el.getRootNode().styleSheets||[])){if(!sheet.href||sheet.disabled||(sheet.media.mediaText&&!matchMedia(sheet.media.mediaText).matches))continue;
   const url=new URL(sheet.href,location.href);
   if(url.origin!==location.origin||!url.pathname.endsWith('/'+role.file))continue;
   try{if(walk(sheet.cssRules))return true}catch{}
  }return false
 }
 function measure(nodes,r){return {count:nodes.length,source:nodes.length>0&&nodes.every(el=>source(el,r)),values:nodes.map(el=>getComputedStyle(el).getPropertyValue(r.property).trim())}}
 for(const [name,rule] of Object.entries(spec)){
  const masters=find(root,rule.master.selector);
  out.roles.push({name,master:measure(masters,rule.master),variant:masters.length>0&&masters.every(el=>!rule.variantSelector||el.matches(rule.variantSelector)),children:masters.map(m=>rule.children.map(c=>measure([...m.querySelectorAll(c.selector)].filter(e=>visible(e)&&e.closest(rule.master.selector)===m),c)))});
 }
 return out;
}
function validate(obs,c,contract){
 const errors=[];
 if(!c.runtimeRoute||!c.runtimeRoute.rootSelector||!c.runtimeRoute.identity?.selector||(!c.runtimeRoute.identity.text&&!c.runtimeRoute.identity.attribute))return ['runtime route/identity not approved'];
 if(c.unmappedInstanceNames.length&&!c.runtimeRoute.resolvedInstances)errors.push('unmapped Figma roles');
 if(!contract.widths.includes(obs.width))errors.push('viewport mismatch');
 if(!/^https?:\/\//.test(obs.url||''))errors.push('missing page URL');
 if(obs.rootCount!==1)errors.push('screen root missing or duplicated');
 if(obs.identityMatches!==true)errors.push('wrong screen identity');
 function measured(m,r,min,max){
  return !!m&&Number.isInteger(m.count)&&m.count>=min&&(max==null||m.count<=max)&&m.source===true&&Array.isArray(m.values)&&m.values.length===m.count&&m.values.every(v=>!!v&&(r.value==null||v===r.value));
 }
 const required=[...new Set([...c.knownRoles,...(c.runtimeRoute.extraRoles||[])])];
 if(!required.length)errors.push('no approved structural roles');
 for(const name of required){
  const s=contract.roles[name];if(!s){errors.push(name+': unknown contract');continue}
  const rows=(obs.roles||[]).filter(x=>x.name===name);
  if(rows.length!==1){errors.push(name+': missing or duplicate observation');continue}
  const row=rows[0],limits=c.runtimeRoute.counts?.[name]||{min:1,max:1};
  if(!measured(row.master,s.master,limits.min,limits.max))errors.push(name+': master count/source/value');
  if(row.variant!==true)errors.push(name+': wrong variant');
  if(!Array.isArray(row.children)||row.children.length!==row.master?.count){errors.push(name+': missing nesting evidence');continue}
  for(const child of row.children){if(child.length!==s.children.length){errors.push(name+': missing child roles');continue}
   s.children.forEach((r,i)=>{if(!measured(child[i],r,r.min,r.max))errors.push(name+': child count/source/value '+r.selector)})
  }
 }
 return errors;
}
async function inspectScreen(page,caseId,contract){
 const c=contract.cases.find(x=>x.id===caseId);if(!c)throw Error('unknown Figma case');
 if(!c.runtimeRoute)throw Error('runtime route not approved: '+caseId);
 const spec=Object.fromEntries([...new Set([...c.knownRoles,...(c.runtimeRoute.extraRoles||[])])].map(k=>[k,contract.roles[k]]));
 const obs=await page.evaluate(observe,{spec,rootSelector:c.runtimeRoute.rootSelector,identity:c.runtimeRoute.identity,shadowHostSelector:c.runtimeRoute.shadowHostSelector});
 return {...obs,caseId};
}
function audit(observations,contract){
 const failures=[],seen=new Set();
 for(const o of observations){const c=contract.cases.find(x=>x.id===o.caseId);if(!c){failures.push('unknown case '+o.caseId);continue}
  const k=o.caseId+'@'+o.width;if(seen.has(k))failures.push(k+': duplicate');seen.add(k);
  if(c.approvedExclusion){failures.push(k+': excluded case exercised');continue}
  for(const e of validate(o,c,contract))failures.push(k+': '+e);
 }
 for(const c of contract.cases){
  if(c.approvedExclusion?.reason&&c.approvedExclusion?.approvalRef)continue;
  if(!c.runtimeRoute)failures.push(c.id+': unresolved runtime route');
  for(const w of contract.widths)if(!seen.has(c.id+'@'+w))failures.push(c.id+'@'+w+': not exercised');
 }
 return failures;
}
function selfTest(contract){
 const clone=x=>JSON.parse(JSON.stringify(x)),tests=[];
 const check=(name,ok)=>{if(!ok)throw Error(name);tests.push(name)};
 const c={id:'fixture',knownRoles:['Pattern / Dock'],unmappedInstanceNames:[],runtimeRoute:{rootSelector:'#screen',identity:{selector:'[data-zone]',attribute:{name:'data-zone',value:'lobby'}}}};
 const c1={...contract,cases:[c]},sample={caseId:c.id,width:1280,url:'http://localhost/test',rootCount:1,identityMatches:true,roles:[{name:'Pattern / Dock',variant:true,master:{count:1,source:true,values:['flex']},children:[[{count:1,source:true,values:['flex']}]]}]};
 check('normal accepted',!validate(sample,c,c1).length);
 const bad=[['missing root',o=>o.rootCount=0],['duplicate root',o=>o.rootCount=2],['wrong route identity',o=>o.identityMatches=false],['missing master',o=>o.roles[0].master.count=0],['duplicate master',o=>o.roles[0].master.count=2],['class-only clone',o=>o.roles[0].master.source=false],['wrong variant',o=>o.roles[0].variant=false],['overridden display',o=>o.roles[0].master.values=['block']],['missing child',o=>o.roles[0].children[0]=[]],['detached child',o=>o.roles[0].children[0][0].count=0],['child CSS missing',o=>o.roles[0].children[0][0].source=false],['wrong width',o=>o.width=800],['wrong URL',o=>o.url='about:blank'],['duplicate role',o=>o.roles.push(clone(o.roles[0]))]];
 for(const [name,f] of bad){const o=clone(sample);f(o);check(name,validate(o,c,c1).length>0)}
 const all=c1.widths.map(width=>({...sample,width}));
 check('three widths accepted',!audit(all,c1).length);check('missing viewport rejected',audit(all.slice(1),c1).some(s=>s.includes('not exercised')));check('duplicate rejected',audit([...all,all[0]],c1).some(s=>s.includes('duplicate')));
 check('unapproved route rejected',validate(sample,{...c,runtimeRoute:null},c1).length>0);
 check('unmapped role rejected',validate(sample,{...c,unmappedInstanceNames:['other']},c1).length>0);
 check('real inventory cannot pass without routes',audit([],contract).length>=contract.cases.reduce((n,x)=>n+(x.approvedExclusion?.reason&&x.approvedExclusion?.approvalRef?0:contract.widths.length+(x.runtimeRoute?0:1)),0)/* 20 검수: 경로가 정해진 케이스가 생기면 그만큼 '경로 미정' 실패가 줄어드는 것이 정상 */);
 return tests;
}
module.exports={contract,observe,inspectScreen,validate,audit,selfTest};
if(require.main===module){if(process.argv[2]!=='--self-test'){console.error('Use --self-test or import inspectScreen into a real page runner.');process.exitCode=1}else for(const t of selfTest(contract))console.log('PASS '+t)}
