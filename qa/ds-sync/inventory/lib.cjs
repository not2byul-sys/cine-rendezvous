const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=require('path').resolve(__dirname,'../../..');
const MIME={'.html':'text/html','.js':'application/javascript','.mjs':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary','.mp4':'video/mp4','.webm':'video/webm','.mp3':'audio/mpeg','.woff2':'font/woff2'};
exports.start=async(dev,init)=>{
 const srv=await new Promise(res=>{const s=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(ROOT,f);if(!fp.startsWith(ROOT)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[path.extname(fp).toLowerCase()]||'application/octet-stream'});fs.createReadStream(fp).pipe(r)}).listen(0,'127.0.0.1',()=>res(s))});
 const base='http://127.0.0.1:'+srv.address().port;
 const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const mobile=dev==='mobile';
 const ctx=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:720},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile});
 const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e.message).slice(0,200)));
 await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
 await p.addInitScript(()=>{let x=20261205;Math.random=()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}});
 if(init)await p.addInitScript(init);
 return {p,base,errors,close:async()=>{await browser.close();srv.close()}};
};
exports.enter=async(p,base,q='?nodice')=>{
 await p.goto(base+'/index.html'+q,{waitUntil:'domcontentloaded',timeout:180000});
 await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady&&typeof me!=='undefined'&&!!me,null,{timeout:240000});
 await p.evaluate(()=>{const l=document.getElementById('cine-first-load');l&&l.remove()});
 await p.waitForTimeout(2500);
};
exports.seeded=()=>{try{localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}));localStorage.setItem('aic.acct',JSON.stringify({id:'qa-ui-scan',pin:'0000'}))}catch(e){}};
