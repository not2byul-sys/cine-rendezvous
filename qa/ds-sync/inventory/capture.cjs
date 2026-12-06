/* S01 추가 촬영: 기준선(처음 방문 상태)에 없던 '내용이 있는 상태'와 알림·메뉴 화면을 PC/모바일로 촬영하고 계산값을 저장 */
const L=require('./lib.cjs'),fs=require('fs'),path=require('path');
const src=fs.readFileSync(require('path').resolve(__dirname,'../../ui-scan/scan.cjs'),'utf8');
const m=src.match(/function pageStyles\(\) \{[\s\S]*?\n\}\n/);const pageStyles=eval('('+m[0].trim()+')');
const EXTRA='#actorMenu,#ctxbar,#toast,#vc-first-gift,#qa244tip,#hint,.vc-self-pop,.iv-full-view,#qa338v,#qa336v,#vc-onboarding,#ui545-editor,.vc-toast,.qa134';
const OUT=require('path').join(__dirname,'out');
async function run(dev){
 const dir=path.join(OUT,dev);fs.mkdirSync(dir,{recursive:true});const log=[];
 const s=await L.start(dev,L.seeded),p=s.p;await L.enter(p,s.base);
 await p.evaluate(()=>{try{R.render=function(){}}catch(e){}});
 const shot=async(label,note)=>{await p.waitForTimeout(700);const st=await p.evaluate(pageStyles);
  /* 창 밖 알림·메뉴 층도 따로 수집 */
  const ex=await p.evaluate(sel=>{const out=[];const PR=['display','position','width','height','paddingTop','paddingRight','paddingBottom','paddingLeft','borderTopWidth','borderTopColor','borderTopLeftRadius','backgroundColor','color','fontSize','fontWeight','lineHeight','letterSpacing','gap','boxShadow','backdropFilter','opacity'];
   for(const root of document.querySelectorAll(sel)){const r0=root.getBoundingClientRect();if(r0.width<1||getComputedStyle(root).display==='none')continue;for(const e of [root,...root.querySelectorAll('*')]){if(e.closest('svg')&&e.tagName.toLowerCase()!=='svg')continue;const r=e.getBoundingClientRect();if(r.width<1||r.height<1)continue;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')continue;const o={};PR.forEach(k=>o[k]=cs[k]);let pth=e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).slice(0,3).join('.'):'');const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join(' ').trim();out.push({root:root.id||root.className,path:pth,rect:[r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10),style:o,text:own.slice(0,40)});if(out.length>400)break}}return out},EXTRA);
  st.label=label;st.extra=ex;const f=label.replace(/[^\w가-힣.-]+/g,'_');fs.writeFileSync(path.join(dir,f+'.styles.json'),JSON.stringify(st));await p.screenshot({path:path.join(dir,f+'.png')});
  log.push({label,elements:st.count,extra:ex.length,roots:st.roots,note});console.log(dev,label,st.count,ex.length,note||'')};
 const closeAll=async()=>{await p.evaluate(()=>{try{UI545.modal.close()}catch(e){}try{closePanel()}catch(e){}document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(e){}});document.querySelectorAll('.vc-self-pop,#actorMenu').forEach(n=>n.remove())});await p.keyboard.press('Escape');await p.waitForTimeout(400)};
 const tryDo=async(label,fn,arg)=>{let note;try{const r=await p.evaluate(fn,arg);if(r)note=String(r).slice(0,160)}catch(e){note='ERR '+String(e.message).slice(0,160)}await shot(label,note);await closeAll()};
 /* 내용 채우기 */
 const seedNote=await p.evaluate(()=>{const n=[];const t=(k,f)=>{try{f()}catch(e){n.push(k+':'+e.message)}};
  t('held',()=>{['americano','croi','rose1','glacier','rivoli'].forEach(k=>HELD.push({k}));HELD.push({k:'croi'})});
  t('keeps',()=>{const names=Object.keys(QA336.B).slice(0,5);localStorage.setItem('aic.keeps',JSON.stringify(names.map((nm,i)=>({nm,from:'로비',t:Date.now()-i*86400000}))));n.push('keeps='+names.join(','))});
  t('wraps',()=>{localStorage.setItem('aic.wraps',JSON.stringify({'fruitc:0':1,'glacier:0':2,'rivoli:0':1}))});
  t('cards',()=>{const c=document.createElement('canvas');c.width=300;c.height=420;const x=c.getContext('2d');x.fillStyle='#f5ebdf';x.fillRect(0,0,300,420);x.fillStyle='#542932';x.fillRect(20,20,260,300);const L=qa255Cards.list();L.push({n:'로레인 베인스',src:c.toDataURL('image/jpeg',.8)});try{qa255Cards.save()}catch(e){}});
  t('memos',()=>{localStorage.setItem('aic.memos',JSON.stringify([{t:'로맹이 옥상에서 누군가를 기다린대요.',kind:'소문'},{t:'매표소 옆 포스터를 눌러 보세요.',kind:'힌트'}]))});
  t('photo',()=>{const c=document.createElement('canvas');c.width=320;c.height=240;const x=c.getContext('2d');x.fillStyle='#5a2a35';x.fillRect(0,0,320,240);x.fillStyle='#f5ebdf';x.fillRect(40,40,240,160);const L=qa68List();L.push({src:c.toDataURL('image/jpeg',.8),t:Date.now()});L.push({src:c.toDataURL('image/jpeg',.7),t:Date.now()});try{qa68Persist()}catch(e){}});
  return n.join(' | ')});console.log(dev,'seed',seedNote);
 const openInv=async(kind,tabText)=>{await p.evaluate(k=>UI545.inv.open(k),kind);await p.waitForTimeout(600);if(tabText)await p.evaluate(t=>{const b=[...document.querySelectorAll('.vc-modal .iv-tabs button,.vc-modal [role=tab]')].find(b=>b.textContent.trim().startsWith(t));if(b)b.click();else throw new Error('tab '+t+' not found: '+[...document.querySelectorAll('.vc-modal button')].map(b=>b.textContent.trim()).slice(0,12).join('/'))},tabText)};
 for(const [k,t] of [['bag','간식'],['bag','티켓'],['bag','수첩'],['notebook','소품'],['notebook','카드'],['notebook','패키지'],['notebook','사진첩']]){let note;try{await openInv(k,t)}catch(e){note='ERR '+e.message.slice(0,200)}await shot('inv_'+k+'_'+t,note);
  /* 첫 항목 상세 */
  let dn;try{dn=await p.evaluate(()=>{const it=document.querySelector('.vc-modal .iv-content button:not(.iv-film-more), .vc-modal .iv-content [role=button], .vc-modal .iv-content article, .vc-modal .iv-content .iv-item');if(!it)return 'no item';(it.querySelector('button')||it).click();return 'clicked '+(it.className||it.tagName)})}catch(e){dn='ERR '+e.message}
  if(dn&&dn.startsWith('clicked')){await shot('detail_'+k+'_'+t,dn)}
  await closeAll()}
 {let note;try{note=await p.evaluate(async()=>{const b=[...document.querySelectorAll('#ui545 .vc-dock button')].find(b=>(b.getAttribute('aria-label')||b.textContent).includes('캐릭터'));b.click();await new Promise(r=>setTimeout(r,2500));return 'opened'})}catch(e){note='ERR '+e.message}
  await shot('editor_캐릭터',note);
  for(const tab of ['액세서리','색상']){let n2;try{n2=await p.evaluate(async t=>{const b=[...document.querySelectorAll('dialog[open] button,dialog[open] [role=tab],.vc-modal button')].find(b=>b.textContent.trim()===t&&b.offsetParent);if(!b)return 'no tab';b.click();await new Promise(r=>setTimeout(r,800));return 'ok'},tab)}catch(e){n2='ERR '+e.message}await shot('editor_'+tab,n2);
   if(tab==='액세서리'){for(const part of ['모자','가방','신발']){let n3;try{n3=await p.evaluate(async t=>{const b=[...document.querySelectorAll('dialog[open] button')].find(b=>b.textContent.trim()===t&&b.offsetParent);if(!b)return 'no chip';b.click();await new Promise(r=>setTimeout(r,500));return 'ok'},part)}catch(e){n3='ERR'}if(n3==='ok')await shot('editor_액세서리_'+part,n3)}}}
  await closeAll()}
 await tryDo('confirm',()=>{UI545.confirm({title:'로비로 나갈까요?',description:'지금 나가면 자리가 비워져요.',confirmLabel:'나가기',cancelLabel:'취소'})});
 await tryDo('notice',()=>{UI545.notice({title:'저장했어요',description:'이 기기에 기록을 저장했어요.'})});
 await tryDo('help',()=>{UI545.openHelp()});
 await tryDo('settings',()=>{UI545.openSettings()});
 await tryDo('viewmode',()=>{UI545.openViewMode()});
 await tryDo('toast',()=>{toast('간식을 가방에 넣었어요')});
 await p.waitForTimeout(3000);
 await tryDo('npc_menu',()=>{const n=NPCS.find(n=>n!==me&&!n.userData.remote&&n.userData.displayName);if(!n)return 'no npc';showActorMenu(n,true);return n.userData.displayName+' menu='+!!document.getElementById('actorMenu')});
 await tryDo('npc_card',()=>{const n=NPCS.find(n=>n!==me&&!n.userData.remote&&n.userData.displayName);showActorMenu(n);return [...document.querySelectorAll('body>*')].filter(e=>e.offsetParent&&getComputedStyle(e).position==='fixed').map(e=>e.id||e.className).slice(-6).join(',')});
 await tryDo('ctxbar',()=>{const cb=document.getElementById('ctxbar');return cb?('hidden='+cb.hidden+' html='+cb.innerHTML.slice(0,120)):'none'});
 fs.writeFileSync(path.join(dir,'log.json'),JSON.stringify({log,errors:s.errors.slice(0,20)},null,1));await s.close();
 /* 온보딩·첫 선물: 처음 방문 상태 */
 const f=await L.start(dev,null),q=f.p;const flog=[];
 try{await q.goto(f.base+'/index.html',{waitUntil:'domcontentloaded',timeout:180000});await q.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:240000});await q.evaluate(()=>{const l=document.getElementById('cine-first-load');l&&l.remove()});await q.waitForTimeout(3000);
  for(let i=0;i<9;i++){const st=await q.evaluate(pageStyles);const info=await q.evaluate(()=>({ob:!!document.getElementById('vc-onboarding'),join:!!(document.getElementById('join')&&!document.getElementById('join').hidden),gift:!!document.getElementById('vc-first-gift'),btns:[...document.querySelectorAll('#vc-onboarding button,#join button,#qa338v button,dialog[open] button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim().slice(0,14))}));
   st.label='first_'+i;st.extra=await q.evaluate(sel=>[...document.querySelectorAll(sel)].filter(e=>e.getBoundingClientRect().width>1).flatMap(root=>[root,...root.querySelectorAll('*')].map(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return {root:root.id||root.className,path:e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).slice(0,3).join('.'):''),rect:[r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10),style:{display:cs.display,width:cs.width,height:cs.height,paddingTop:cs.paddingTop,paddingRight:cs.paddingRight,paddingBottom:cs.paddingBottom,paddingLeft:cs.paddingLeft,borderTopWidth:cs.borderTopWidth,borderTopColor:cs.borderTopColor,borderTopLeftRadius:cs.borderTopLeftRadius,backgroundColor:cs.backgroundColor,color:cs.color,fontSize:cs.fontSize,fontWeight:cs.fontWeight,lineHeight:cs.lineHeight,letterSpacing:cs.letterSpacing,gap:cs.gap,boxShadow:cs.boxShadow,backdropFilter:cs.backdropFilter,opacity:cs.opacity},text:[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join(' ').trim().slice(0,40)}}).filter(o=>o.rect[2]>=1&&o.rect[3]>=1&&o.style.display!=='none')),'#vc-first-gift,#toast,#hint,#qa244tip,#ctxbar');fs.writeFileSync(path.join(dir,'first_'+i+'.styles.json'),JSON.stringify(st));await q.screenshot({path:path.join(dir,'first_'+i+'.png')});flog.push({i,count:st.count,roots:st.roots,info});console.log(dev,'first',i,st.count,JSON.stringify(info));
   const next=await q.evaluate(()=>{const bs=[...document.querySelectorAll('#vc-onboarding button,#join button,.vc-modal button,#qa338v button,dialog[open] button,#vc-first-gift button,#vc-first-gift')].filter(b=>b.offsetParent&&!b.disabled);const b=bs.find(b=>/이대로 입장|다음|시작|확인|나중에|건너|선물/.test(b.textContent))||bs[bs.length-1];if(!b)return null;b.click();return b.textContent.trim().slice(0,14)});if(!next)break;await q.waitForTimeout(2500)}
 }catch(e){flog.push({err:String(e.message).slice(0,200)})}
 fs.writeFileSync(path.join(dir,'first_log.json'),JSON.stringify({flog,errors:f.errors.slice(0,10)},null,1));await f.close();
}
(async()=>{for(const d of (process.argv[2]?[process.argv[2]]:['pc','mobile']))await run(d)})().catch(e=>{console.error(e);process.exit(1)});
