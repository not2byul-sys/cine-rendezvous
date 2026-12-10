const boot=require('./boot.cjs'),path=require('path'),fs=require('fs');const ROOT=path.resolve(process.argv[2]),OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
(async()=>{const all={};for(const [w,h,touch] of [[1280,720,false],[390,844,true],[320,640,true]]){const {p,errs,close}=await boot(ROOT,w,h,touch,{});const R=all[w]={};
const click=re=>p.evaluate(src=>{const re=new RegExp(src);const b=[...document.querySelectorAll('button')].find(x=>x.getClientRects().length&&re.test((x.getAttribute('aria-label')||x.textContent).trim()));if(b)b.click();return !!b},re.source);
const st=()=>p.evaluate(()=>({inhall:document.body.classList.contains('inhall'),vis:[...document.querySelectorAll('dialog')].filter(d=>d.getClientRects().length).map(d=>(d.open?'열림':'닫힘')+':'+((d.querySelector('.cine-dialog-title,.vc-modal-title')||{}).textContent||d.id||d.className.slice(0,20))),closedVisible:[...document.querySelectorAll('dialog')].filter(d=>!d.open&&d.getClientRects().length).length,focus:(document.activeElement&&(document.activeElement.tagName+'.'+String(document.activeElement.className).slice(0,30)))}));
const dock=re=>p.evaluate(src=>{const re=new RegExp(src);const b=[...document.querySelectorAll('#ui545 .vc-dock .cine-hud-item')].find(x=>x.getClientRects().length&&re.test(x.textContent));if(b)b.click();return !!b},re.source);
try{
 /* 열림 · X · Esc · 바깥 클릭 · 재열기 */
 R.bagOpen=await dock(/가방/);await p.waitForTimeout(1000);R.s_bag=await st();R.x=await click(/^닫기$/);await p.waitForTimeout(900);R.s_afterX=await st();
 if((await st()).vis.some(v=>/사라질/.test(v))){await click(/^괜찮아요$/);await p.waitForTimeout(700)}
 await dock(/수집함/);await p.waitForTimeout(1000);R.s_coll=await st();await p.keyboard.press('Escape');await p.waitForTimeout(800);R.s_afterEsc=await st();
 await dock(/가방/);await p.waitForTimeout(1000);await p.mouse.click(4,Math.round(h/2));await p.waitForTimeout(800);R.s_afterBackdrop=await st();
 await dock(/가방/);await p.waitForTimeout(1000);R.s_reopen=await st();await click(/^닫기$/);await p.waitForTimeout(800);
 /* 매표소 입장 → 상영관 */
 await p.evaluate(()=>{document.querySelectorAll('dialog[open]').length});await dock(/상영작/);await p.waitForTimeout(1500);R.c1=await click(/^자세히 보기$/);await p.waitForTimeout(1500);R.c2=await click(/^입장하기$/);await p.waitForTimeout(2500);R.s_booth=await st();R.c3=await click(/^입장하기$/);await p.waitForTimeout(3000);R.s_afterEnter=await st();
 let t=0;for(;t<75;t+=3){await p.waitForTimeout(3000);if((await st()).inhall)break}R.waited=t;R.s_hall=await st();await p.screenshot({path:path.join(OUT,`hall-${w}.png`)});
 R.seat=await p.evaluate(()=>{const b=[...document.querySelectorAll('#ui545 .vc-zone-hud .cine-hud-item')].find(x=>x.getClientRects().length&&/좌석표/.test(x.textContent));if(b)b.click();return !!b});await p.waitForTimeout(1500);R.s_seat=await st();R.seatCells=await p.evaluate(()=>[...document.querySelectorAll('#qa127map .g button')].filter(b=>b.getClientRects().length).length);await p.screenshot({path:path.join(OUT,`seatmap-${w}.png`)});
 /* 문서 전체: 닫힌 cine-dialog-frame 의 display */
 R.closedFrames=await p.evaluate(()=>[...document.querySelectorAll('dialog.cine-dialog-frame')].map(d=>(d.open?'open':'closed')+':'+getComputedStyle(d).display));
}catch(e){R.err=e.message.slice(0,300)}R.pageErrors=errs;await close()}
fs.writeFileSync(path.join(OUT,'closed-dialog.json'),JSON.stringify(all,null,1));for(const w of Object.keys(all)){console.log('=== '+w);for(const [k,v] of Object.entries(all[w]))console.log(k.padEnd(16),JSON.stringify(v))}})();
