// 14-C-3 확인: 실제 게임에 입장해 수집함(소품 1개)을 열고, 공용 창 닫기 · 카드 버리기 버튼의 계산값 · 보임 조건 · 동작을 3폭에서 기록
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(process.argv[2]),TAG=process.argv[3],OUT=process.argv[4]||'/tmp/c2';
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary'};
(async()=>{const srv=await new Promise(r=>{const s=http.createServer((q,res)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(ROOT,f);if(!fp.startsWith(ROOT)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(fp).toLowerCase()]||'application/octet-stream'});fs.createReadStream(fp).pipe(res)}).listen(0,'127.0.0.1',()=>r(s))});
const base='http://127.0.0.1:'+srv.address().port;const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const out={};
for(const [w,h,touch] of [[1280,800,false],[390,844,true],[320,700,true]]){const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
await p.addInitScript(()=>{try{if(!localStorage.getItem('aic.saveAsked')){localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}));localStorage.setItem('aic.keeps',JSON.stringify([{nm:'레이스 손수건',from:'마들렌 할머니',t:Date.now()}]))}}catch(e){}});
await p.goto(base+'/index.html',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:180000});
await p.evaluate(()=>{const l=document.getElementById('cine-first-load');l&&l.remove();const b=[...document.querySelectorAll('button')].find(b=>/이대로 입장/.test(b.textContent));b&&b.click()});
for(let i=0;i<30&&!(await p.evaluate(()=>typeof me!=='undefined'&&!!me));i++)await p.waitForTimeout(1000);await p.waitForTimeout(2500);await p.evaluate(()=>{try{QA338.close()}catch(e){}});
await p.evaluate(()=>{window.UI545.inv.open('notebook','etc')});await p.waitForTimeout(800);
// 소품 탭으로
await p.evaluate(()=>{const t=[...document.querySelectorAll('.vc-modal[open] button')].find(b=>/소품/.test(b.textContent));t&&t.click()});await p.waitForTimeout(500);
const m=()=>p.evaluate(()=>{const d=document.querySelector('.vc-modal[open]');if(!d)return {open:false};const c=d.querySelector('.vc-modal-close'),cv=c.querySelector('.cine-icon-btn')||c,t=d.querySelector('.iv-item .iv-delete');const cs=(el,ks)=>{const x=getComputedStyle(el);return Object.fromEntries(ks.map(k=>[k,x[k]]))};const rc=el=>{const b=el.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)].join(',')};const it=t&&t.closest('.iv-item');
return {open:true,header:rc(d.querySelector('.vc-modal-header')),close:{hit:rc(c),...cs(c,['width','height']),vis:rc(cv),...Object.fromEntries(Object.entries(cs(cv,['borderTopLeftRadius','backgroundColor','color','opacity'])).map(([k,v])=>['v_'+k,v])),svg:rc(cv.querySelector('svg')),stroke:cs(cv.querySelector('path'),['stroke','strokeWidth'])},
trash:t?{rect:rc(t),itemRect:rc(it),...cs(t,['width','height','borderTopLeftRadius','borderTopWidth','borderTopColor','backgroundColor','color','opacity','visibility','pointerEvents','position','top','right']),svg:rc(t.querySelector('svg')),stroke:cs(t.querySelector('path'),['stroke','strokeWidth']),label:t.getAttribute('aria-label')}:null}});
const r={base:await m()};await p.screenshot({path:`${OUT}/${TAG}-c3-${w}.png`});
if(!touch){await p.hover('.vc-modal[open] .iv-item');await p.waitForTimeout(200);r.hover=(await m()).trash;await p.screenshot({path:`${OUT}/${TAG}-c3-${w}-hover.png`});await p.hover('.vc-modal[open] .iv-item .iv-delete');await p.waitForTimeout(200);r.hoverBtn=(await m()).trash}
// 버리기 → 확인 창 → 취소
await p.evaluate(()=>document.querySelector('.vc-modal[open] .iv-item .iv-delete').click());await p.waitForTimeout(300);r.confirm=await p.evaluate(()=>{const d=document.querySelector('.vc-modal[open]');return d&&d.querySelector('.vc-modal-title').textContent});
await p.evaluate(()=>{const b=[...document.querySelectorAll('.vc-modal[open] .vc-modal-footer button')].find(b=>/취소/.test(b.textContent));b&&b.click()});await p.waitForTimeout(300);
r.afterCancel=await p.evaluate(()=>({items:document.querySelectorAll('.vc-modal[open] .iv-item:not(.iv-locked)').length,keeps:JSON.parse(localStorage.getItem('aic.keeps')||'[]').length}));
// 닫기 버튼(마우스 클릭 / Esc)
await p.click('.vc-modal[open] .vc-modal-close');await p.waitForTimeout(300);r.closedByButton=await p.evaluate(()=>!document.querySelector('.vc-modal[open]'));
r.errs=errs;out[w]=r;await ctx.close()}
await browser.close();srv.close();console.log(JSON.stringify(out,null,1))})();
