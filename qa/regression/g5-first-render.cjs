// G5/21-2 cold-start canvas master contract. QA only, no game changes.
// NODE_PATH=<playwright> node qa/regression/g5-first-render.cjs <baseline-root> <candidate-root> <out.json>
// Run against separate worktrees; never against production. Exit 1 on mismatch.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const [baseRoot,candidateRoot,out]=process.argv.slice(2);
if(!baseRoot||!candidateRoot||!out)throw Error('baseline-root candidate-root out.json required');
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary'};
const widths=[[1280,720,false],[390,844,true],[320,640,true]];
async function serve(root){
 const dir=path.resolve(root);
 return new Promise((resolve,reject)=>{
  const s=http.createServer((req,res)=>{
   try{const url=new URL(req.url,'http://127.0.0.1');let rel=decodeURIComponent(url.pathname).replace(/^\/+/, '');if(!rel||rel.endsWith('/'))rel+='index.html';
    const file=path.resolve(dir,rel);if(!file.startsWith(dir+path.sep)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end()}
    res.writeHead(200,{'Content-Type':mime[path.extname(file).toLowerCase()]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
   }catch(e){res.writeHead(404);res.end()}
  });s.once('error',reject);s.listen(0,'127.0.0.1',()=>resolve(s));
 });
}
async function collect(browser,root){
 const server=await serve(root), origin='http://127.0.0.1:'+server.address().port, results={};
 try{
 for(const [w,h,touch] of widths)for(const legacy of [false,true]){
  const context=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'});
  const key=w+'/'+(legacy?'legacy':'ui545'), errors=[];
  try{
   const p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(origin)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
   await p.addInitScript(()=>{try{localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}));localStorage.setItem('aic.tipAvatar','1')}catch(e){};Math.random=(()=>{let s=42;return()=>(s=(s*16807)%2147483647)/2147483647})()});
   await p.goto(origin+'/index.html'+(legacy?'?ui545=0':''),{waitUntil:'domcontentloaded',timeout:120000});
   await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:180000});
   await p.evaluate(()=>{document.getElementById('cine-first-load')?.remove();[...document.querySelectorAll('button')].find(b=>/이대로 입장/.test(b.textContent))?.click()});
   await p.waitForFunction(()=>typeof me!=='undefined'&&!!me,null,{timeout:30000});
   await p.waitForFunction(()=>typeof cineMaster==='function'&&!!cineMaster.c,null,{timeout:30000});
   // All required linked styles loaded before comparing with a fresh read.
   await p.waitForFunction(()=>[...document.querySelectorAll('link[rel="stylesheet"]')].filter(l=>/\/(tokens\/tokens|components\/world-feedback)\.css$/.test(new URL(l.href).pathname)).every(l=>!!l.sheet),null,{timeout:30000});
   const result=await p.evaluate(()=>{
    const cached=cineMaster.c, miss=Number(window.CINE_MASTER_MISS||0), hadMiss=Object.prototype.hasOwnProperty.call(window,'CINE_MASTER_MISS'), priorMiss=window.CINE_MASTER_MISS;
    const links=[...document.querySelectorAll('link[rel="stylesheet"]')].filter(l=>/\/(tokens\/tokens|components\/world-feedback)\.css$/.test(new URL(l.href).pathname)).map(l=>({path:new URL(l.href).pathname,loaded:!!l.sheet}));
    let fresh;
    try{delete cineMaster.c;fresh=cineMaster()}finally{cineMaster.c=cached;if(hadMiss)window.CINE_MASTER_MISS=priorMiss;else delete window.CINE_MASTER_MISS}
    return {cached,fresh,miss,links};
   });
   results[key]={...result,errors};
  }catch(e){results[key]={error:String(e.message),errors}}
  finally{await context.close()}
 }
 }finally{await new Promise(resolve=>server.close(resolve))}
 return results;
}
function check(base,candidate){
 const failures=[],equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(const [w]of widths)for(const mode of ['ui545','legacy']){
  const key=w+'/'+mode,a=base[key],b=candidate[key];
  for(const [label,row] of [['baseline',a],['candidate',b]]){
   if(!row||row.error){failures.push(key+' '+label+' unavailable: '+(row?.error||'missing'));continue}
   if(!row.cached||!row.fresh)failures.push(key+' '+label+' missing canvas master');
   else if(!equal(row.cached,row.fresh))failures.push(key+' '+label+' cached/final mismatch');
   if(row.miss!==0)failures.push(key+' '+label+' initial fallback count: '+row.miss);
   for(const path of ['/ui545/tokens/tokens.css','/ui545/components/world-feedback.css'])if(!row.links.some(l=>l.path===path&&l.loaded))failures.push(key+' '+label+' missing stylesheet '+path);
  }
  if(a?.cached&&b?.cached&&!equal(a.cached,b.cached))failures.push(key+' baseline/candidate cached mismatch');
  if(a?.fresh&&b?.fresh&&!equal(a.fresh,b.fresh))failures.push(key+' baseline/candidate final mismatch');
  if(a?.errors&&b?.errors&&!equal(a.errors,b.errors))failures.push(key+' page error sequence changed (inspect report)');
 }
 return failures;
}
(async()=>{
 const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 try{const baseline=await collect(browser,baseRoot),candidate=await collect(browser,candidateRoot),failures=check(baseline,candidate);
 fs.writeFileSync(out,JSON.stringify({baseline,candidate,failures},null,2));console.log(failures.length?'FAIL '+failures.join('\n'):'PASS 6 viewport/mode pairs; cached/final and baseline/candidate equal');if(failures.length)process.exitCode=1;
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
