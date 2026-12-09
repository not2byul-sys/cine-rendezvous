// 사용: NODE_PATH=<playwright> node qa/regression/css-computed-snapshot.cjs <저장소> <출력.json> [--legacy] — 같은 실행을 기준선끼리 2회 돌려 타이밍 잡음(온보딩·HUD 표시 시점)을 먼저 확인할 것
// 계산된 스타일 스냅샷: 상태별 · 폭별로 보이는 모든 요소의 getComputedStyle 전체를 DOM 경로 키로 저장
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(process.argv[2]),OUT=process.argv[3],LEGACY=process.argv.includes('--legacy');
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary'};
const STATES=[
 ['lobby',"0"],
 ['shop',"openPanel('shop')"],['closedh',"openPanel('closedh')"],['recruit',"openPanel('recruit')"],
 ['ask',"QA338.ask('표본 질문','확인',()=>{})"],['formNew',"QA341.form('new')"],
 ['inv',"UI545.inv&&UI545.inv.open?UI545.inv.open():openPanel('inv')"],
 ['menu',"openPanel('menu')"],['settings',"openPanel('settings')"],['map',"openPanel('map')"],
];
const CLOSE="try{closePanel()}catch(e){};try{QA338.close()}catch(e){};document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(e){}});try{UI545.inv&&UI545.inv.close&&UI545.inv.close()}catch(e){}";
(async()=>{const srv=await new Promise(r=>{const s=http.createServer((q,res)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(ROOT,f);if(!fp.startsWith(ROOT)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(fp).toLowerCase()]||'application/octet-stream'});fs.createReadStream(fp).pipe(res)}).listen(0,'127.0.0.1',()=>r(s))});
const base='http://127.0.0.1:'+srv.address().port;const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const out={};
for(const [w,h,touch] of [[1280,720,false],[390,844,true],[320,640,true]]){const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
 await p.addInitScript(()=>{try{localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}));localStorage.setItem('aic.tipAvatar','1')}catch(e){};Math.random=(()=>{let s=42;return()=>(s=(s*16807)%2147483647)/2147483647})()});
 await p.goto(base+'/index.html'+(LEGACY?'?ui545=0':''),{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:180000});
 await p.evaluate(()=>{document.getElementById('cine-first-load')?.remove();[...document.querySelectorAll('button')].find(b=>/이대로 입장/.test(b.textContent))?.click()});
 for(let i=0;i<30&&!(await p.evaluate(()=>typeof me!=='undefined'&&!!me));i++)await p.waitForTimeout(1000);await p.waitForTimeout(2500);
 for(const [name,open] of STATES){await p.evaluate(CLOSE);await p.waitForTimeout(300);let ok=true;try{await p.evaluate(s=>{eval(s)},open)}catch(e){ok=String(e.message).slice(0,80)}await p.waitForTimeout(900);
  out[w+'/'+name]={ok,snap:await p.evaluate(()=>{const res={};const vis=e=>e.getClientRects().length>0;const key=e=>{const a=[];for(let n=e;n&&n.nodeType===1&&n!==document.documentElement;n=n.parentElement){let i=0;for(let s=n;(s=s.previousElementSibling);)if(s.tagName===n.tagName)i++;a.unshift(n.tagName.toLowerCase()+(n.id?'#'+n.id:'')+'['+i+']')}return a.join('>')};
   for(const e of document.querySelectorAll('body *')){if(e.closest('canvas,svg,script,style')&&e.tagName!=='svg')continue;if(!vis(e))continue;const cs=getComputedStyle(e),o={};for(let i=0;i<cs.length;i++){const pn=cs[i];o[pn]=cs.getPropertyValue(pn)}res[key(e)]=o}return res})};
 }
 out[w+'/errs']=errs;await ctx.close()}
await b.close();srv.close();fs.writeFileSync(OUT,JSON.stringify(out));console.log('saved',OUT,Object.keys(out).length)})();
