const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(process.argv[2]),OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary'};
(async()=>{const srv=await new Promise(r=>{const s=http.createServer((q,res)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(ROOT,f);if(!fp.startsWith(ROOT)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(fp).toLowerCase()]||'application/octet-stream'});fs.createReadStream(fp).pipe(res)}).listen(0,'127.0.0.1',()=>r(s))});
const base='http://127.0.0.1:'+srv.address().port;const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const out={};
for(const [w,h,touch] of [[1280,720,false],[390,844,true],[320,640,true]]){const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
await p.addInitScript(()=>{try{localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}))}catch(e){}});
await p.goto(base+'/index.html',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:180000});
await p.evaluate(()=>{const l=document.getElementById('cine-first-load');l&&l.remove();const b=[...document.querySelectorAll('button')].find(b=>/이대로 입장/.test(b.textContent));b&&b.click()});
for(let i=0;i<30&&!(await p.evaluate(()=>typeof me!=='undefined'&&!!me));i++)await p.waitForTimeout(1000);await p.waitForTimeout(3000);await p.evaluate(()=>{try{QA338.close()}catch(e){}});
const v0=await p.evaluate(()=>VENDS[0]&&[VENDS[0].v.position.x.toFixed(2),VENDS[0].v.position.z.toFixed(2)]);
const res=[];
for(let k=0;k<2;k++){
 const r=await p.evaluate(k=>{const cand=NPCS.filter(n=>n!==me&&!n.userData.remote&&n.userData.displayName&&curZone(n)===curZone(me)&&!n.userData.seat).sort((a,b)=>a.position.distanceTo(me.position)-b.position.distanceTo(me.position));const t=cand[k];if(!t)return {err:'no npc'};try{dismissActor()}catch(e){}selectAvatar(t);return {name:t.userData.displayName}},k);
 for(let i=0;i<40;i++){const ph=await p.evaluate(()=>{const el=document.getElementById('actorMenu');return ACTOR_SESSION&&el&&el.dataset.dialogue==='npc'&&!el.hidden});if(ph)break;await p.waitForTimeout(700)}
 const st=await p.evaluate(()=>{const s=ACTOR_SESSION,t=s&&s.target,el=document.getElementById('actorMenu');try{sayB(t,'오늘 상영작은 정말 멋졌어요. 다음 영화도 기대돼요.',8);sayB(me,'저도 그렇게 생각해요!',8)}catch(e){}return {phase:s&&s.phase,dialogue:el&&el.dataset.dialogue}});
 await p.waitForTimeout(1200);
 const g=await p.evaluate(()=>{const s=ACTOR_SESSION,t=s&&s.target,el=document.getElementById('actorMenu');const R=el&&el.getBoundingClientRect();const sp=[t&&t.userData.b,me&&me.userData.b].map(x=>cineSpeechRect(x,C,innerWidth,innerHeight));const ov=sp.filter(Boolean).map(b=>R&&!(R.right+12<=b.left||R.left>=b.right+12||R.bottom+12<=b.top||R.top>=b.bottom+12));const dock=document.querySelector('#ui545 .vc-hud:not(.vc-zone-hud) .vc-dock');const D=dock&&dock.getBoundingClientRect();return {menu:R&&[Math.round(R.left),Math.round(R.top),Math.round(R.width),Math.round(R.height)],visible:el&&!el.hidden&&getComputedStyle(el).visibility!=='hidden',placement:el&&el.dataset.placement,bubbles:sp.map(b=>b&&[Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)]),overlap12:ov,inView:R&&R.left>=12&&R.right<=innerWidth-12&&R.top>=12,aboveDock:R&&D?R.bottom<=D.top:null}});
 res.push({...r,...st,...g});await p.screenshot({path:`${OUT}/${w}-npc${k}.png`});
}
await p.waitForTimeout(3000);const v1=await p.evaluate(()=>VENDS[0]&&[VENDS[0].v.position.x.toFixed(2),VENDS[0].v.position.z.toFixed(2)]);
out[w]={res,vendor:[v0,v1],errs:errs.slice(0,5)};await ctx.close()}
fs.writeFileSync(OUT+'/npc.json',JSON.stringify(out,null,1));await browser.close();srv.close();console.log(JSON.stringify(out,null,0))})();
