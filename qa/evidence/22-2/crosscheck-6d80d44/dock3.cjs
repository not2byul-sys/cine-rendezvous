const boot=require('./boot.cjs'),path=require('path'),fs=require('fs');const ROOT=path.resolve(process.argv[2]),OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
(async()=>{const all={};for(const [w,h,touch] of [[1280,720,false],[390,844,true],[320,640,true]]){const {p,errs,close}=await boot(ROOT,w,h,touch,{});const R=all[w]={};
const dock=sel=>p.evaluate(sel=>{const d=[...document.querySelectorAll(sel)].find(e=>e.getClientRects().length);if(!d)return null;const c=getComputedStyle(d),r=d.getBoundingClientRect();const items=[...d.querySelectorAll('.cine-hud-item')].filter(e=>e.getClientRects().length);const it=items[0],ic=it&&getComputedStyle(it),sp=it&&it.querySelector('span'),sc=sp&&getComputedStyle(sp);return {dock:[Math.round(r.width*10)/10,Math.round(r.height*10)/10].join('×'),bottom:Math.round((innerHeight-r.bottom)*10)/10,pad:c.padding,gap:c.columnGap,radius:c.borderTopLeftRadius,blur:c.backdropFilter||c.webkitBackdropFilter,bg:c.backgroundColor,n:items.length,labels:items.map(e=>e.textContent.trim()).join(','),item:it?[Math.round(it.getBoundingClientRect().width*10)/10,Math.round(it.getBoundingClientRect().height*10)/10].join('×'):null,itemGap:ic&&ic.rowGap,label:sc?[sc.fontFamily.split(',')[0],sc.fontSize,sc.fontWeight,sc.lineHeight,sc.letterSpacing].join(' / '):null}},sel);
try{
 R['로비']=await dock('#ui545 .vc-hud:not(.vc-zone-hud) > .vc-dock');await p.screenshot({path:path.join(OUT,`dock-lobby-${w}.png`)});
 /* footer XL 활성/hover/focus */
 await p.evaluate(()=>opanel('vendor'));await p.waitForTimeout(1300);
 const g=()=>p.evaluate(()=>{const b=document.querySelector('dialog.vc-modal[open] .cine-dialog-footer button[data-style="primary"]');const c=getComputedStyle(b);return {disabled:b.disabled,bg:c.backgroundColor,color:c.color,opacity:c.opacity,outline:c.outlineStyle+' '+c.outlineWidth+' '+c.outlineOffset,shadow:c.boxShadow==='none'?'none':c.boxShadow.slice(0,50),h:b.getBoundingClientRect().height}});
 R['XL 비활성']=await g();
 R['모달 본문 조작 요소']=await p.evaluate(()=>[...document.querySelectorAll('dialog.vc-modal[open] :is(button,[role=button],input,[tabindex])')].filter(e=>e.getClientRects().length&&!e.closest('.cine-dialog-footer')).slice(0,8).map(e=>e.tagName+'.'+String(e.className).slice(0,40)+'|'+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,12)));
 const plus=p.locator('dialog.vc-modal[open] button[aria-label*="늘리"], dialog.vc-modal[open] button[aria-label*="추가"], dialog.vc-modal[open] button[aria-label*="증가"], dialog.vc-modal[open] button:has-text("+")').first();
 if(await plus.count()){await plus.click();await p.waitForTimeout(500);R['XL 활성']=await g();
  if(!touch){await p.locator('dialog.vc-modal[open] .cine-dialog-footer button[data-style="primary"]').hover();await p.waitForTimeout(350);R['XL hover']=await g();await p.mouse.move(3,3)}
  for(let i=0;i<20;i++){await p.keyboard.press('Tab');if(await p.evaluate(()=>document.activeElement?.matches?.('dialog.vc-modal[open] .cine-dialog-footer button[data-style="primary"]')))break}
  R['XL 키보드 focus']={...(await g()),focusVisible:await p.evaluate(()=>!!document.activeElement?.matches(':focus-visible')&&document.activeElement.matches('.cine-dialog-footer button'))};await p.screenshot({path:path.join(OUT,`footer-xl-focus-${w}.png`)})}
 else R['XL 활성']='수량 버튼 못 찾음';
 await p.evaluate(()=>{try{closePanel()}catch(e){};document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(e){}})});await p.waitForTimeout(400);
 await p.evaluate(async()=>{me.position.set(PCX,me.position.y,PCZ);me.userData.lvl=0;await new Promise(r=>setTimeout(r,2600))});
 R['아지트']=await dock('#ui545 .vc-zone-hud > .vc-dock');R['아지트 zone']=await p.evaluate(()=>document.querySelector('#ui545 .vc-zone-hud')?.dataset.zone);await p.screenshot({path:path.join(OUT,`dock-club-${w}.png`)});
 await p.evaluate(async()=>{me.position.set(HCX[1],me.position.y,-8);me.userData.lvl=HL[1];await new Promise(r=>setTimeout(r,2600))});
 R['상영관']=await dock('#ui545 .vc-zone-hud > .vc-dock');R['상영관 zone']=await p.evaluate(()=>document.querySelector('#ui545 .vc-zone-hud')?.dataset.zone);await p.screenshot({path:path.join(OUT,`dock-hall-${w}.png`)});
}catch(e){R['오류']=e.message.slice(0,300)}
R.pageErrors=errs;await close()}
fs.writeFileSync(path.join(OUT,'dock3-footer.json'),JSON.stringify(all,null,1));
for(const w of Object.keys(all)){console.log('\n=== '+w);for(const [k,v] of Object.entries(all[w]))console.log(k.padEnd(14),JSON.stringify(v))}})();
