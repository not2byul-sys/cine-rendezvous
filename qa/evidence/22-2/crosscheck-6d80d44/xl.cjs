const boot=require('./boot.cjs'),path=require('path'),fs=require('fs');const ROOT=path.resolve(process.argv[2]),OUT=process.argv[3];
(async()=>{const all={};for(const [w,h,touch] of [[1280,720,false],[320,640,true]]){const {p,errs,close}=await boot(ROOT,w,h,touch,{});const R=all[w]={};
try{await p.evaluate(()=>opanel('vendor'));await p.waitForTimeout(1300);
 const g=()=>p.evaluate(()=>{const b=document.querySelector('dialog.vc-modal[open] .cine-dialog-footer button[data-style="primary"]');const c=getComputedStyle(b);return {disabled:b.disabled,bg:c.backgroundColor,color:c.color,opacity:c.opacity,outline:c.outlineStyle+' '+c.outlineWidth+' '+c.outlineOffset+' '+c.outlineColor,shadow:c.boxShadow==='none'?'none':c.boxShadow.slice(0,70),h:b.getBoundingClientRect().height,font:[c.fontSize,c.fontWeight,c.lineHeight,c.letterSpacing].join('/')}});
 R['비활성']=await g();await p.locator('dialog.vc-modal[open] button.gift-slot').first().click();await p.waitForTimeout(500);R['활성']=await g();
 const B=p.locator('dialog.vc-modal[open] .cine-dialog-footer button[data-style="primary"]');
 if(!touch){await B.hover();await p.waitForTimeout(350);R['hover']=await g();await p.mouse.move(3,3);await p.waitForTimeout(250)}
 let on=false;for(let i=0;i<20&&!on;i++){await p.keyboard.press('Tab');on=await p.evaluate(()=>!!document.activeElement?.matches?.('dialog.vc-modal[open] .cine-dialog-footer button[data-style="primary"]'))}
 R['키보드 focus']={reached:on,focusVisible:await p.evaluate(()=>!!document.activeElement?.matches(':focus-visible')),...(await g())};await p.screenshot({path:path.join(OUT,`footer-xl-focus-${w}.png`)});
 const S=await p.evaluate(()=>{const b=document.querySelector('dialog.vc-modal[open] .cine-dialog-footer button[data-style="secondary"]');b.focus();const c=getComputedStyle(b);return {bg:c.backgroundColor,color:c.color,h:b.getBoundingClientRect().height,outline:c.outlineStyle+' '+c.outlineWidth}});R['secondary']=S;
}catch(e){R['오류']=e.message.slice(0,300)}R.pageErrors=errs;await close()}
fs.writeFileSync(path.join(OUT,'footer-xl-states.json'),JSON.stringify(all,null,1));for(const w of Object.keys(all)){console.log('=== '+w);for(const [k,v] of Object.entries(all[w]))console.log(k.padEnd(10),JSON.stringify(v))}})();
