// 로컬(607ea78)에서 획득 화면 선점 재현: 소품 화면이 떠 있을 때 카드 화면이 오면 소품의 저장 콜백이 실행되는가
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=process.argv[2];const MIME={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary'};
(async()=>{const srv=await new Promise(r=>{const s=http.createServer((q,res)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(ROOT,f);if(!fp.startsWith(ROOT)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(fp).toLowerCase()]||'application/octet-stream'});fs.createReadStream(fp).pipe(res)}).listen(0,'127.0.0.1',()=>r(s))});
const base='http://127.0.0.1:'+srv.address().port;const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await(await b.newContext({viewport:{width:1280,height:720}})).newPage();
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
await p.addInitScript(()=>{localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}))});
await p.goto(base+'/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:180000});
await p.evaluate(()=>{const l=document.getElementById('cine-first-load');l&&l.remove();const b=[...document.querySelectorAll('button')].find(b=>/이대로 입장/.test(b.textContent));b&&b.click()});for(let i=0;i<30&&!(await p.evaluate(()=>typeof me!=='undefined'&&!!me));i++)await p.waitForTimeout(1000);await p.waitForTimeout(3000);await p.evaluate(()=>{try{QA338.close()}catch(e){}});
const title=()=>p.evaluate(()=>{const v=document.getElementById('qa338v');return v?(v.querySelector('.tt')||{}).innerText.replace(/\n/g,' '):null});
const out={};
// A: 소품 먼저 → 카드
await p.evaluate(()=>{window.__r={item:0,card:0};QA338.item('qa95_assets/snack/opening-chocolate.png','소품 A를 받았어요.',{nm:'소품 A',text:'t'},()=>{window.__r.item++})});
await p.waitForTimeout(300);out.A1_item_shown=await title();
await p.evaluate(()=>{QA338.card('qa95_assets/snack/opening-chocolate.png',()=>{window.__r.card++},()=>{},{text:'b'},'카드 A를 받았어요.')});
await p.waitForTimeout(300);out.A2_after_card_call=await title();
await p.evaluate(()=>{[...document.querySelectorAll('#qa338v .zb button')].find(b=>/수집하기/.test(b.textContent)).click()});
await p.waitForTimeout(3000);out.A3_after_take=await title();out.A_callbacks=await p.evaluate(()=>window.__r);
// B: 카드 먼저 → 소품
await p.evaluate(()=>{try{QA338.close()}catch(e){};window.__r={item:0,card:0};QA338.card('qa95_assets/snack/opening-chocolate.png',()=>{window.__r.card++},()=>{},{text:'b'},'카드 B를 받았어요.');QA338.item('qa95_assets/snack/opening-chocolate.png','소품 B를 받았어요.',{nm:'소품 B',text:'t'},()=>{window.__r.item++})});
await p.waitForTimeout(800);out.B1_shown=await title();
await p.evaluate(()=>{[...document.querySelectorAll('#qa338v .zb button')].find(b=>/수집하기/.test(b.textContent)).click()});
await p.waitForTimeout(1200);out.B2_after_card_take=await title();
await p.evaluate(()=>{const b=[...document.querySelectorAll('#qa338v .zb button')].find(b=>/수집하기/.test(b.textContent));b&&b.click()});
await p.waitForTimeout(800);out.B3_after_item_take=await title();out.B_callbacks=await p.evaluate(()=>window.__r);
console.log(JSON.stringify(out,null,1));await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
