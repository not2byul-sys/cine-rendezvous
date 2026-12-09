'use strict';
// G3 preparation: actual DOM + shared CSS rule provenance; no runtime implementation.
const contract=require('./pattern-structure-contract.json');
function inspectDocument({rootSelector,spec,variantId,caseKey}) {
  const visible=e=>e.getClientRects().length>0 && getComputedStyle(e).visibility!=="hidden";
  const roots=[...document.querySelectorAll(rootSelector)].filter(visible);
  const obs={variantId,caseKey,rootSelector,width:window.innerWidth,url:location.href,rootCount:roots.length,masterCount:0,rootMatches:false,roles:[]};
  if(roots.length!==1)return obs;
  const root=roots[0], candidates=[root,...root.querySelectorAll(spec.masterSelector)].filter(e=>e.matches(spec.masterSelector)&&visible(e));
  obs.masterCount=candidates.length;
  if(candidates.length!==1)return obs;
  const master=candidates[0];obs.rootMatches=master.matches(spec.root);
  const matched=(el,role)=>{
    function walk(rules){
      for(const r of rules){
        if(r.selectorText && r.style && r.selectorText.split(",").map(x=>x.trim()).includes(role.ruleSelector) && el.matches(role.ruleSelector) && r.style.getPropertyValue(role.property).trim())return true;
        if(r.constructor.name==="CSSMediaRule"&&!matchMedia(r.conditionText).matches)continue;
        if(r.constructor.name==="CSSSupportsRule"&&!CSS.supports(r.conditionText))continue;
        if(r.cssRules&&walk(r.cssRules))return true;
      }
      return false;
    }
    for(const sheet of document.styleSheets){
      if(!sheet.href||sheet.disabled|| (sheet.media.mediaText&&!matchMedia(sheet.media.mediaText).matches))continue;
      const url=new URL(sheet.href,location.href);
      if(url.origin!==location.origin||!url.pathname.endsWith("/"+role.file))continue;
      try{if(walk(sheet.cssRules))return true;}catch{}
    }return false;
  };
  const nodes=new Map();
  for(const role of spec.roles){
    const parent=role.parent?nodes.get(role.parent):null;
    const found=role.id==="master"?[master]:!parent?[]:role.selector===":scope"?[parent]:[...parent.querySelectorAll(role.selector)].filter(e=>visible(e)&&e.closest(spec.masterSelector)===master);
    const actual=found.length===1?found[0]:null;
    if(actual)nodes.set(role.id,actual);
    obs.roles.push({id:role.id,count:found.length,source:!!actual&&matched(actual,role),computed:actual?getComputedStyle(actual).getPropertyValue(role.property).trim():null});
  }
  return obs;
}

function validateObservation(obs,contract) {
  const fail=[];
  const group=contract.groups.find(g=>g.variants.some(v=>v[0]===obs?.variantId));
  if(!group)return ["unknown Figma variant"];
  if(!contract.widths.includes(obs.width))fail.push("unsupported viewport");
  if(typeof obs.caseKey!=="string"||!obs.caseKey.trim())fail.push("missing case evidence");
  if(!/^https?:\/\//.test(obs.url||"")||!obs.rootSelector)fail.push("missing actual page evidence");
  if(obs.rootCount!==1)fail.push("expected one visible pattern root");
  if(obs.masterCount!==1)fail.push("expected one visible shared master");
  if(obs.rootMatches!==true)fail.push("wrong master variant");
  const spec=contract.families[group.family];
  for(const role of spec.roles){
    const rows=(obs.roles||[]).filter(r=>r.id===role.id);
    if(rows.length!==1||rows[0].count!==1){fail.push(role.id+": missing or duplicate role");continue;}
    if(rows[0].source!==true)fail.push(role.id+": shared stylesheet rule missing");
    if(!rows[0].computed||(role.value!==null&&rows[0].computed!==role.value))fail.push(role.id+": computed property mismatch");
  }
  return fail;
}

function auditCoverage(observations,contract){
  const failures=[],seen=new Set();
  for(const obs of observations){
    const key=obs.variantId+"@"+obs.width;
    if(seen.has(key))failures.push(key+": duplicate");
    seen.add(key);
    for(const err of validateObservation(obs,contract))failures.push(key+": "+err);
  }
  for(const group of contract.groups)for(const [id] of group.variants)for(const width of contract.widths)if(!seen.has(id+"@"+width))failures.push(id+"@"+width+": not exercised");
  return failures;
}

async function inspectPattern(page,{variantId,rootSelector,caseKey},contract) {
  const group=contract.groups.find(g=>g.variants.some(v=>v[0]===variantId));
  if(!group)throw new Error("Unknown Figma variant "+variantId);
  return page.evaluate(inspectDocument,{rootSelector,variantId,caseKey,spec:contract.families[group.family]});
}

function selfTest(contract){
  const cases=contract.groups.flatMap(g=>g.variants.flatMap(v=>contract.widths.map(width=>({variantId:v[0],caseKey:v[1],width,rootSelector:"#test",url:"http://localhost/test",rootCount:1,masterCount:1,rootMatches:true,roles:contract.families[g.family].roles.map(r=>({id:r.id,count:1,source:true,computed:r.value||"8px"}))}))));
  const copy=x=>JSON.parse(JSON.stringify(x));
  const results=[];
  const test=(name,condition)=>{results.push({name,pass:!!condition});if(!condition)throw new Error(name);};
  test("96 required observations accepted",cases.length===96&&auditCoverage(cases,contract).length===0);
  test("empty suite fails",auditCoverage([],contract).length===96);
  test("missing viewport fails",auditCoverage(cases.slice(1),contract).some(x=>x.includes("not exercised")));
  test("duplicate observation fails",auditCoverage([...cases,cases[0]],contract).some(x=>x.includes("duplicate")));
  const mutants=[
    ["wrong master variant",x=>x.rootMatches=false],
    ["detached clone",x=>x.masterCount=0],
    ["duplicate master",x=>x.masterCount=2],
    ["missing body role",x=>x.roles.pop()],
    ["class-only clone without stylesheet",x=>x.roles[0].source=false],
    ["overridden display",x=>x.roles[0].computed="block"],
    ["duplicate role",x=>x.roles[0].count=2],
    ["missing root",x=>x.rootCount=0],
    ["unknown variant",x=>x.variantId="unknown"],
    ["missing case evidence",x=>x.caseKey=""],
    ["unsupported viewport",x=>x.width=800],
    ["missing page evidence",x=>x.url="about:blank"]
  ];
  for(const [name,mutate] of mutants){const x=copy(cases[0]);mutate(x);test(name+" rejected",validateObservation(x,contract).length>0);}
  return results;
}
module.exports={contract,inspectPattern,validateObservation,auditCoverage,selfTest};
if(require.main===module){if(process.argv[2]!=='--self-test'){console.error('Use --self-test, or import inspectPattern/auditCoverage from an actual Playwright case runner.');process.exitCode=1;}else{for(const r of selfTest(contract))console.log('PASS '+r.name);}}
