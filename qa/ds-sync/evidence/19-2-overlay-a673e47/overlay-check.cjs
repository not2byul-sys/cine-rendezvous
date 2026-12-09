const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(process.argv[2]),OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary'};
(async()=>{const srv=await new Promise(r=>{const s=http.createServer((q,res)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(ROOT,f);if(!fp.startsWith(ROOT)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(fp).toLowerCase()]||'application/octet-stream'});fs.createReadStream(fp).pipe(res)}).listen(0,'127.0.0.1',()=>r(s))});
const base='http://127.0.0.1:'+srv.address().port;const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const out={};
for(const [w,h,touch] of [[1280,720,false],[390,844,true]]){const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
await p.addInitScript(()=>{try{localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}));localStorage.setItem('aic.tipAvatar','1');localStorage.setItem('aic.keeps',JSON.stringify([{nm:'Thonet 209',from:'알프레도 할아버지',t:Date.now()}]))}catch(e){}});
await p.goto(base+'/index.html',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:180000});
await p.evaluate(()=>{const l=document.getElementById('cine-first-load');l&&l.remove();const b=[...document.querySelectorAll('button')].find(b=>/이대로 입장/.test(b.textContent));b&&b.click()});
for(let i=0;i<30&&!(await p.evaluate(()=>typeof me!=='undefined'&&!!me));i++)await p.waitForTimeout(1000);await p.waitForTimeout(2500);await p.evaluate(()=>{try{QA338.close()}catch(e){}});
const probe=sel=>p.evaluate(sel=>{const d=document.querySelector(sel);if(!d)return null;const r=d.getBoundingClientRect();const st=d.querySelector('.cine-overlay__stack');return {cls:d.className,pattern:d.dataset.cinePattern,variant:d.dataset.cineVariant,media:d.dataset.cineMedia,rect:[r.width,r.height],stack:!!st,title:(d.querySelector('.cine-overlay__title')||{}).textContent,btns:[...d.querySelectorAll('.cine-overlay__actions button, .zb button')].map(b=>[b.className.slice(0,40),b.textContent.trim(),b.dataset.size,b.dataset.style,+b.getBoundingClientRect().height.toFixed(1)]),bg:getComputedStyle(d).backgroundColor}},sel);
const r={};
// 1) 가방 간식 상세 (inv overlay)
await p.evaluate(()=>{try{HELD.push({k:Object.keys(IT)[0]})}catch(e){};window.UI545.inv.open('bag','snack')});await p.waitForTimeout(600);
await p.evaluate(()=>{const c=document.querySelector('.vc-modal[open] .iv-card');c&&c.click()});await p.waitForTimeout(800);
r.invDetail=await probe('dialog.iv-full-view[open]');await p.screenshot({path:`${OUT}/${w}-inv-detail.png`});
await p.evaluate(()=>{const d=document.querySelector('dialog.iv-full-view[open]');const b=d&&[...d.querySelectorAll('button')].find(b=>/닫기|확인/.test(b.textContent));b?b.click():d&&d.close()});await p.waitForTimeout(500);
r.invClosed=await p.evaluate(()=>!document.querySelector('dialog.iv-full-view[open]'));
await p.evaluate(()=>{try{document.querySelector('.vc-modal[open] .vc-modal-close')?.click()}catch(e){}});await p.waitForTimeout(400);
// 2) 획득 오버레이 (QA338.item)
const before=await p.evaluate(()=>localStorage.getItem('aic.keeps'));
r.rewardCall=await p.evaluate(()=>{try{const s=QA338.item.toString().slice(0,160);return s}catch(e){return String(e)}});
await p.evaluate(()=>{try{QA338.item({nm:'벽시계',from:'마들렌 할머니'})}catch(e){window.__rwErr=String(e)}});await p.waitForTimeout(1000);
r.reward=await probe('#qa338v');r.rwErr=await p.evaluate(()=>window.__rwErr||null);await p.screenshot({path:`${OUT}/${w}-reward.png`});
await p.evaluate(()=>{try{QA338.close()}catch(e){}});await p.waitForTimeout(400);
// 3) 소품 3D 상세
await p.evaluate(()=>{try{QA336.open({nm:'Thonet 209',from:'알프레도 할아버지',t:Date.now()},{})}catch(e){window.__qErr=String(e)}});await p.waitForTimeout(1500);
r.keep3d=await probe('#qa336v');r.qErr=await p.evaluate(()=>window.__qErr||null);await p.screenshot({path:`${OUT}/${w}-keep3d.png`});
await p.keyboard.press('Escape');await p.waitForTimeout(500);r.keep3dClosed=await p.evaluate(()=>{const d=document.querySelector('#qa336v');return !d||!d.open&&getComputedStyle(d).display==='none'||!d.isConnected});
out[w]={...r,errs:errs.slice(0,5)};await ctx.close()}
fs.writeFileSync(OUT+'/ov.json',JSON.stringify(out,null,1));await browser.close();srv.close();console.log(JSON.stringify(out,null,1))})();
