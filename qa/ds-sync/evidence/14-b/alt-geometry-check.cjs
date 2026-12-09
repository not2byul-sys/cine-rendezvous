const path=require('path');const {chromium}=require('playwright');const ROOT=process.argv[2];
(async()=>{const b=await chromium.launch();const out=[];
for(const w of [1280,481,480,390,320]){const p=await b.newPage({viewport:{width:w,height:900}});await p.goto('file://'+path.join(ROOT,'qa/ds-sync/g2-button-preview.html'));await p.waitForTimeout(1500);
out.push(await p.evaluate(w=>{const r={w};const ph=[...document.querySelectorAll('.cine-special-media[data-kind="photo"] .cine-special-media__photo')];
r.photo=ph.map(e=>{const c=getComputedStyle(e);const art=e.closest('.cine-special-media');const cw=parseFloat(getComputedStyle(art).width);const want=cw*0.8153192400932312/189;const rs=['borderTopLeftRadius','borderTopRightRadius','borderBottomLeftRadius','borderBottomRightRadius'].map(k=>parseFloat(c[k]));return {cw:+cw.toFixed(2),want:+want.toFixed(3),got:rs.map(x=>+x.toFixed(3)),ok:rs.every(x=>Math.abs(x-want)<=0.02)}});
const t=document.querySelector('.cine-notice-toast');if(t){const tr=t.getBoundingClientRect();const tx=[...t.childNodes].find(n=>n.nodeType===1)||t;const rg=document.createRange();rg.selectNodeContents(t);const rr=rg.getBoundingClientRect();r.toast={h:tr.height,textTop:+(rr.top-tr.top).toFixed(1),textH:rr.height,padL:getComputedStyle(t).paddingLeft,lh:getComputedStyle(t).lineHeight}}
return r},w));await p.close()}
await b.close();console.log(JSON.stringify(out,null,0))})();
