const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT='/tmp/m_o';const M=require('/tmp/g4p/qa/ds-sync/g4-screen-structure-check.cjs');const contract=JSON.parse(JSON.stringify(M.contract));
const routes={'531:4404':{open:"openPanel('shop')",rootSelector:'dialog.vc-modal[open]',identity:{selector:'.cine-dialog-frame',attribute:{name:'data-cine-pattern',value:'order'}},resolvedInstances:true},
'531:5663':{open:"openPanel('closedh')",rootSelector:'dialog.vc-modal[open]',identity:{selector:'.cine-dialog-frame',attribute:{name:'data-cine-pattern',value:'alert'}},resolvedInstances:true},
'543:5320':{open:"0",rootSelector:'body',identity:{selector:'.cine-hud-dock',attribute:{name:'class',value:null}},resolvedInstances:true},
'531:6437':{open:"QA341.form('new')",rootSelector:'body',identity:{selector:'.cine-dialog-frame:not([data-kind])',attribute:null,text:null},resolvedInstances:true}};
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'};
(async()=>{const srv=await new Promise(r=>{const s=http.createServer((q,res)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(ROOT,f);if(!fp.startsWith(ROOT)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(fp)]||'application/octet-stream'});fs.createReadStream(fp).pipe(res)}).listen(0,'127.0.0.1',()=>r(s))});
const base='http://127.0.0.1:'+srv.address().port;const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:1280,height:720}});const p=await ctx.newPage();
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
await p.addInitScript(()=>{try{localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}));localStorage.setItem('aic.tipAvatar','1')}catch(e){}});
await p.goto(base+'/index.html',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:180000});
await p.evaluate(()=>{document.getElementById('cine-first-load')?.remove();[...document.querySelectorAll('button')].find(b=>/이대로 입장/.test(b.textContent))?.click()});
for(let i=0;i<30&&!(await p.evaluate(()=>typeof me!=='undefined'&&!!me));i++)await p.waitForTimeout(1000);await p.waitForTimeout(2000);
for(const [id,r] of Object.entries(routes)){const c=contract.cases.find(x=>x.id===id);c.runtimeRoute={rootSelector:r.rootSelector,identity:r.identity,resolvedInstances:true};
 await p.evaluate(s=>eval(s),r.open);await p.waitForTimeout(800);
 let o;try{o=await M.inspectScreen(p,id,contract)}catch(e){o={err:e.message}}
 const errs=o.err?[o.err]:M.validate(o,c,contract);console.log(id,c.knownRoles.join('+'),'roots',o.rootCount,'id',o.identityMatches,'→',errs.length?errs.join(' / '):'PASS');
 if(errs.length)console.log('  ',JSON.stringify(o.roles).slice(0,500));
 await p.evaluate(()=>{try{closePanel()}catch(e){};try{QA338.close()}catch(e){};document.querySelectorAll('dialog.vc-modal[open] .vc-modal-close').forEach(b=>b.click())});await p.waitForTimeout(400)}
await b.close();srv.close()})();
