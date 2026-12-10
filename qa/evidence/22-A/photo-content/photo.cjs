const boot=require('./boot.cjs'),path=require('path'),fs=require('fs');const ROOT=path.resolve(process.argv[2]),OUT=process.argv[4];fs.mkdirSync(OUT,{recursive:true});
const W=[[1280,720,false],[390,844,true],[320,640,true]].filter(w=>!process.argv[5]||process.argv[5].split(',').includes(String(w[0])));
(async()=>{const all={sha:process.argv[3],widths:{}};
for(const [w,h,touch] of W){const {p,errs,close}=await boot(ROOT,w,h,touch);const R={};all.widths[w]=R;const log=(k,v)=>{R[k]=v;console.log(w,k,typeof v==='string'?v:JSON.stringify(v))};
const SEL='dialog[open] .ui545-photo[data-photo-state]';
const cap=async()=>{await p.evaluate(()=>{try{closePanel()}catch(e){};if(typeof dismissActor==='function')dismissActor();A.camshot()});await p.locator('#qa338cam').waitFor({state:'visible',timeout:30000});await p.waitForTimeout(800);await p.locator('#qa338cam button[data-k="s"]').click();await p.locator(SEL).waitFor({state:'visible',timeout:30000});await p.waitForFunction(()=>{const im=document.querySelector('dialog[open] .ui545-photo img.photo');return !!(im?.complete&&im.naturalWidth>0)},null,{timeout:30000});await p.waitForTimeout(700)};
const measure=()=>p.evaluate(()=>{const root=document.querySelector('dialog[open] .ui545-photo[data-photo-state]');const d=root.closest('dialog');const cs=e=>getComputedStyle(e),r=e=>{const b=e.getBoundingClientRect();return {x:+b.x.toFixed(1),y:+b.y.toFixed(1),w:+b.width.toFixed(2),h:+b.height.toFixed(2)}};const lines=e=>{const lh=parseFloat(cs(e).lineHeight)||0;const rg=document.createRange();rg.selectNodeContents(e);const rects=[...rg.getClientRects()];return new Set(rects.map(x=>Math.round(x.top))).size};
 const art=root.querySelector('.cine-film-photo__art'),im=root.querySelector('img.photo'),capn=root.querySelector('.cine-film-photo__caption'),foot=d.querySelector('.cine-dialog-footer'),btns=[...foot.querySelectorAll('button')],head=d.querySelector('.cine-dialog-header'),body=d.querySelector('.cine-dialog-body'),title=d.querySelector('.cine-dialog-title,.vc-modal-title'),desc=d.querySelector('.cine-dialog-description,.vc-modal-desc,[class*=description]');
 const D=cs(d);return {state:root.dataset.photoState,pattern:d.dataset.cinePattern,dialogClass:d.className,dialog:r(d),padding:[D.paddingTop,D.paddingRight,D.paddingBottom,D.paddingLeft].join(' '),radius:D.borderTopLeftRadius,border:D.borderTopWidth+' '+D.borderTopColor,bg:D.backgroundColor,gap:D.rowGap,
  title:title&&{text:title.textContent.trim(),font:cs(title).fontSize+'/'+cs(title).lineHeight+' '+cs(title).fontWeight+' '+cs(title).fontFamily.split(',')[0]},desc:desc&&{text:desc.textContent.trim(),cls:desc.className,font:cs(desc).fontSize+'/'+cs(desc).lineHeight,lines:lines(desc)},
  header:head&&{rect:r(head),padding:cs(head).padding},body:body&&{rect:r(body),padding:cs(body).padding,overflowY:cs(body).overflowY,scroll:body.scrollHeight>body.clientHeight+1},
  art:{rect:r(art),bg:cs(art).backgroundColor,radius:cs(art).borderTopLeftRadius},img:{rect:r(im),natural:im.naturalWidth+'x'+im.naturalHeight,fit:cs(im).objectFit},
  caption:capn&&{tag:capn.tagName,text:capn.textContent.trim(),rect:r(capn),font:cs(capn).fontSize+'/'+cs(capn).lineHeight+' '+cs(capn).fontWeight,color:cs(capn).color,deco:cs(capn).textDecorationLine,tabIndex:capn.tabIndex},
  footer:{rect:r(foot),padding:cs(foot).padding,gap:cs(foot).columnGap,dir:cs(foot).flexDirection},buttons:btns.map(b=>({text:b.textContent.trim(),rect:r(b),lines:lines(b),font:cs(b).fontSize+'/'+cs(b).lineHeight+' '+cs(b).fontWeight,style:b.dataset.style||'',size:b.dataset.size||'',bg:cs(b).backgroundColor,color:cs(b).color,radius:cs(b).borderTopLeftRadius})),
  otherButtons:[...d.querySelectorAll('button')].filter(b=>b.getClientRects().length).map(b=>(b.textContent.trim()||b.getAttribute('aria-label')||'').slice(0,12)),formError:!!root.querySelector('.form-error'),vcExtra:root.classList.contains('vc-extra'),viewport:[innerWidth,innerHeight],overflowX:document.documentElement.scrollWidth>innerWidth}});
const count=()=>p.evaluate(()=>({list:qa68List().length,stored:JSON.parse(localStorage.getItem('aic.photos')||'[]').length}));
const open=()=>p.evaluate(()=>!!document.querySelector('dialog[open] .ui545-photo[data-photo-state]'));
const clickBtn=t=>p.evaluate(t=>{const d=document.querySelector('dialog[open] .ui545-photo[data-photo-state]')?.closest('dialog');const b=d&&[...d.querySelectorAll('button')].find(b=>b.getClientRects().length&&((b.textContent.trim()===t)||(b.getAttribute('aria-label')||'')===t));if(b){b.click();return true}return false},t);
const toast=()=>p.evaluate(()=>document.getElementById('toast')?.textContent||'');
try{
 log('시작',await count());
 /* A 촬영 결과 */
 await cap();log('captured',await measure());await p.screenshot({path:path.join(OUT,`RF06-78-captured-${w}.png`)});
 /* 키보드: Tab으로 캡션(다운받기) · 버튼 도달 */
 const seq=[];for(let i=0;i<8;i++){await p.keyboard.press('Tab');seq.push(await p.evaluate(()=>{const a=document.activeElement;const inD=!!a?.closest?.('dialog[open]');if(a===document.body)return '(body)';return (inD?'':'(창 밖)')+((a?.textContent||'').trim().slice(0,8)||a?.getAttribute?.('aria-label')||a?.tagName)}))}log('Tab 순서',seq);
 await p.screenshot({path:path.join(OUT,`RF06-78-captured-focus-${w}.png`)});
 /* 다운받기 */
 const dl=p.waitForEvent('download',{timeout:6000}).then(d=>d.suggestedFilename()).catch(()=>null);log('다운받기 클릭',await clickBtn('다운받기'));log('다운로드 파일',await dl);log('다운받기 뒤 창 유지',await open());
 /* 수집하기 */
 const b1=await count();log('수집하기 클릭',await clickBtn('수집하기'));await p.waitForTimeout(1500);log('수집 뒤',{before:b1,after:await count(),open:await open(),toast:await toast()});
 /* 버리기 */
 await cap();const b2=await count();log('버리기 클릭',await clickBtn('버리기'));await p.waitForTimeout(1200);log('버리기 뒤',{before:b2,after:await count(),open:await open(),toast:await toast()});
 /* 닫기(X) */
 await cap();const b3=await count();log('닫기 클릭',await clickBtn('닫기'));await p.waitForTimeout(1200);log('닫기 뒤',{before:b3,after:await count(),open:await open()});
 /* Esc */
 await cap();const b4=await count();await p.keyboard.press('Escape');await p.waitForTimeout(1200);log('Esc 뒤',{before:b4,after:await count(),open:await open(),cam:await p.evaluate(()=>{const c=document.getElementById('qa338cam');return !!c&&!c.hidden&&c.getClientRects().length>0})});
 await p.evaluate(()=>{try{document.querySelector('#qa338cam button[data-k="x"]')?.click()}catch(e){}});
 /* B 저장된 사진: 수집함 사진첩 → 슬롯 클릭(실제 진입) */
 await p.evaluate(()=>{try{closePanel()}catch(e){}});await p.evaluate(()=>UI545.inv.open('notebook','photo'));await p.waitForTimeout(1200);await p.screenshot({path:path.join(OUT,`RF06-54-album-${w}.png`)});
 log('사진첩',await p.evaluate(()=>{const d=document.querySelector('dialog.vc-modal[open]');return {title:d?.querySelector('.cine-dialog-title,.vc-modal-title')?.textContent,slots:d?.querySelectorAll('.cine-slot').length}}));
 await p.evaluate(()=>document.querySelector('dialog.vc-modal[open] .cine-slot button.iv-card')?.click());await p.waitForTimeout(1500);
 log('슬롯 클릭 뒤',await p.evaluate(()=>({contentModal:!!document.querySelector('dialog[open] .ui545-photo[data-photo-state]'),overlayInfo:(()=>{const o=[...document.querySelectorAll('[data-cine-pattern="overlay"],.cine-overlay,.iv-full,#qa338v')].find(e=>e.getClientRects().length);return o?{tag:o.tagName,id:o.id,cls:o.className.slice(0,80),variant:o.dataset.cineVariant||o.dataset.variant||'',rect:(b=>[Math.round(b.width),Math.round(b.height)])(o.getBoundingClientRect()),buttons:[...o.querySelectorAll('button')].filter(b=>b.getClientRects().length).map(b=>(b.textContent.trim()||b.getAttribute('aria-label')||'').slice(0,10))}:null})(),dialogs:[...document.querySelectorAll('dialog[open]')].map(d=>(d.dataset.cinePattern||'')+'|'+(d.querySelector('.cine-dialog-title,.vc-modal-title')?.textContent||''))})));
 await p.screenshot({path:path.join(OUT,`RF06-56-slot-click-${w}.png`)});
 /* 저장 사진 Content 창: 실제 진입이 아니면 qa68Show 직접 호출로 측정(표시) */
 if(!(await open())){await p.evaluate(()=>{try{QA338.close()}catch(e){};try{closePanel()}catch(e){};A.qa68open({i:'0'})});await p.waitForTimeout(1200);R['stored 진입']='A.qa68open 직접 호출(옛 가방 패널의 사진 버튼 핸들러)'}else R['stored 진입']='사진첩 슬롯 클릭';
 if(await open()){log('stored',await measure());await p.screenshot({path:path.join(OUT,`RF06-56-stored-${w}.png`)});
  const dl2=p.waitForEvent('download',{timeout:6000}).then(d=>d.suggestedFilename()).catch(()=>null);log('stored 다운받기',await clickBtn('다운받기'));log('stored 다운로드 파일',await dl2);log('stored 창 유지',await open());
  const b5=await count();log('stored 버리기',await clickBtn('버리기'));await p.waitForTimeout(1500);log('stored 버리기 뒤',{before:b5,after:await count(),open:await open(),toast:await toast(),dialogs:await p.evaluate(()=>[...document.querySelectorAll('dialog[open]')].map(d=>d.querySelector('.cine-dialog-title,.vc-modal-title')?.textContent+'|'+[...d.querySelectorAll('button')].filter(b=>b.getClientRects().length).map(b=>b.textContent.trim()).join(','))) });
 }else log('stored','창이 열리지 않음');
}catch(e){log('오류',e.message.slice(0,300));try{await p.screenshot({path:path.join(OUT,`error-${w}.png`)})}catch(_){} }
log('pageErrors',errs);await close()}
fs.writeFileSync(path.join(OUT,'photo-measure.json'),JSON.stringify(all,null,1))})();
