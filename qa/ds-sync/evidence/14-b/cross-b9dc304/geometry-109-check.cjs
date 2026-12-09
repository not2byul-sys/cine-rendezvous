const path=require('path'),fs=require('fs');const {chromium}=require('playwright');
const ROOT=process.argv[2],F=JSON.parse(fs.readFileSync('/tmp/fig109.json')),X=JSON.parse(fs.readFileSync('/tmp/r3/mc-cross-a1.json'));
const V=X.variants.map(v=>({id:v.variantId,reg:'g2'+v.fixture.group[0].toUpperCase()+v.fixture.group.slice(1),i:v.fixture.index,sel:v.observedSelector}));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});await p.goto('file://'+path.join(ROOT,'qa/ds-sync/g2-button-preview.html'));await p.waitForTimeout(2000);
const res=await p.evaluate(({V,F})=>{const out=[];for(const v of V){let a;try{a=(0,eval)(v.reg)}catch(e){}const e0=a&&a[v.i];let el0=e0&&(e0 instanceof Element?e0:(e0.el||e0.root||e0.node||Object.values(e0).find(x=>x instanceof Element)));let el=el0;try{if(el0&&v.sel&&!el0.matches(v.sel)){el=el0.querySelector(v.sel)||el0}}catch(x){}const f=F[v.id];if(!el||!f){out.push({id:v.id,miss:true});continue}const r=el.getBoundingClientRect();const o={id:v.id,sel:v.sel,fw:f[0],fh:f[1],cw:+r.width.toFixed(1),ch:+r.height.toFixed(1),texts:[]};
 const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];let n;while(n=tw.nextNode()){if(n.textContent.trim())nodes.push(n)}
 const used=new Set();for(const [txt,fx,fy,fW,al,fs] of f[2]){const key=txt.replace(/\s+/g,' ').trim().slice(0,4);const tn=nodes.find(x=>!used.has(x)&&x.textContent.replace(/\s+/g,' ').includes(key));if(tn)used.add(tn);if(!tn){o.texts.push({txt,missing:true});continue}const rg=document.createRange();rg.selectNodeContents(tn);const tr=rg.getBoundingClientRect();const pe=tn.parentElement,cs=getComputedStyle(pe);const cx=+(tr.x-r.x).toFixed(1);o.texts.push({txt,fx:al==='C'?+(fx+fW/2).toFixed(1):fx,fy,cx:al==='C'?+(cx+tr.width/2).toFixed(1):cx,cy:+(tr.y-r.y).toFixed(1),fs,cfs:parseFloat(cs.fontSize),al,cal:cs.textAlign})}
 out.push(o)}return out},{V,F});
await b.close();fs.writeFileSync('/tmp/geo.json',JSON.stringify(res,null,1));
let bad=0;for(const o of res){if(o.miss){console.log('견본 없음',o.id);bad++;continue}const iss=[];if(Math.abs(o.fw-o.cw)>1.5||Math.abs(o.fh-o.ch)>1.5)iss.push(`크기 Figma ${o.fw}×${o.fh} · 코드 ${o.cw}×${o.ch}`);
 for(const t of o.texts){if(t.missing){iss.push(`글자 "${t.txt}" 없음`);continue}if(t.fs!==t.cfs)iss.push(`"${t.txt}" 글자 ${t.fs}px · 코드 ${t.cfs}px`);if(Math.abs(t.fx-t.cx)>3||Math.abs(t.fy-t.cy)>3)iss.push(`"${t.txt}" 위치 Figma (${t.fx},${t.fy}) · 코드 (${t.cx},${t.cy})`)}
 if(iss.length){bad++;console.log(o.id,o.sel,'\n   '+iss.join('\n   '))}}
console.log('변형',res.length,'· 차이 있는 변형',bad)})();
