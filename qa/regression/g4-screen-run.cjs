#!/usr/bin/env node
/* 20-2 (G4): Figma 04 Screens 케이스를 실제 게임 경로로 열어 g4-screen-structure-check로 1280/390/320 검사.
 * 실행: NODE_PATH=<playwright> node qa/regression/g4-screen-run.cjs [저장소] [경로표.cjs] [결과.json]
 * 경로표 기본값 qa/regression/g4-screen-routes.cjs. Figma 계약(JSON)은 건드리지 않고 실행 때만 경로를 붙인다. unmapped 역할은 별도 표시(구조 실패로 세지 않음). */
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(process.argv[2]);const M=require(path.join(ROOT,'qa/ds-sync/g4-screen-structure-check.cjs'));const ROUTES=require(process.argv[3]?path.resolve(process.argv[3]):path.join(ROOT,'qa/regression/g4-screen-routes.cjs'));
const contract=JSON.parse(JSON.stringify(M.contract));
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary'};
const CLOSE="try{closePanel()}catch(e){};try{const h=document.querySelector('#ui545-editor');h?.shadowRoot?.querySelectorAll('dialog[open]').forEach(d=>d.close())}catch(e){};try{document.querySelector('#ui545-editor')?.shadowRoot?.querySelectorAll('dialog[open]').forEach(d=>d.close())}catch(e){};document.querySelectorAll('.cine-overlay, #qa336v').forEach(e=>{try{e.close?.()}catch(x){};if(e.id==='qa336v'||e.matches('.iv-full-view'))e.remove()});try{const sr=document.querySelector('#ui545-editor')?.shadowRoot;sr?.querySelectorAll('dialog[open]').forEach(d=>d.close())}catch(e){};try{QA338.close()}catch(e){};document.getElementById('qa295')?.remove();document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(e){}});const m=document.querySelector('#ui545 .vc-channel-menu:not([hidden])');if(m)document.querySelector('#ui545 .vc-hud:not(.vc-zone-hud) .vc-channel')?.click()";
(async()=>{const srv=await new Promise(r=>{const s=http.createServer((q,res)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(ROOT,f);if(!fp.startsWith(ROOT)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(fp).toLowerCase()]||'application/octet-stream'});fs.createReadStream(fp).pipe(res)}).listen(0,'127.0.0.1',()=>r(s))});
const base='http://127.0.0.1:'+srv.address().port;const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const rows=[],errsAll={};
for(const [w,h,touch] of [[1280,720,false],[390,844,true],[320,640,true]]){const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
 await p.addInitScript(()=>{try{localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}));localStorage.setItem('aic.tipAvatar','1')}catch(e){}});
 await p.goto(base+'/index.html',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:180000});
 await p.evaluate(()=>{document.getElementById('cine-first-load')?.remove();[...document.querySelectorAll('button')].find(b=>/이대로 입장/.test(b.textContent))?.click()});
 for(let i=0;i<30&&!(await p.evaluate(()=>typeof me!=='undefined'&&!!me));i++)await p.waitForTimeout(1000);await p.waitForTimeout(2500);
 /* 22: 구역 이동 케이스가 남긴 위치가 다음 케이스를 오염시키지 않게, 입장 직후 위치(로비)를 기억했다가 매 케이스 전에 되돌린다 */
 await p.evaluate(()=>{window.__g4home={x:me.position.x,y:me.position.y,z:me.position.z,lvl:me.userData.lvl}});
 for(const rt of ROUTES){const c=contract.cases.find(x=>x.id===rt.id);if(!rt.contractRoute)c.runtimeRoute={rootSelector:rt.rootSelector,identity:rt.identity,counts:rt.counts,resolvedInstances:false};
  await p.evaluate(s=>{eval(s)},CLOSE);await p.waitForTimeout(400);const moved=await p.evaluate(()=>{const h=window.__g4home;if(!h)return false;const d=Math.hypot(me.position.x-h.x,me.position.z-h.z);if(d<1&&me.userData.lvl===h.lvl)return false;me.position.set(h.x,h.y,h.z);me.userData.lvl=h.lvl;return true});if(moved)await p.waitForTimeout(2600);let openErr=null;try{await p.evaluate(s=>Promise.resolve(eval(s)).then(()=>0),rt.open)}catch(e){openErr=e.message.slice(0,80)}await p.waitForTimeout(1000);
  let o,errors;try{o=await M.inspectScreen(p,rt.id,contract);errors=M.validate(o,c,contract)}catch(e){errors=[e.message]}
  const info=await p.evaluate(sel=>{const r=[...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length);const t=r[0]&&(r[0].querySelector('.cine-dialog-title, .vc-modal-title, h2, h3')?.textContent||'').trim().slice(0,30);return {roots:r.length,title:t}},c.runtimeRoute.rootSelector);
  const structural=errors.filter(e=>e!=='unmapped Figma roles');
  if(openErr)structural.push('route open error: '+openErr);
  if(!info.roots)structural.push('no visible runtime root');
  if(!o)structural.push('screen inspection missing');
  rows.push({obs:o?.roles,w,id:rt.id,name:c.name,roles:c.knownRoles.join('+'),unmapped:c.unmappedInstanceNames.length,openErr,title:info.title,pass:structural.length===0,errors:structural,roleObs:(o?.roles||[]).map(x=>x.name+':'+x.master.count+(x.master.source?'✓':'✗')+(x.variant?'':'(variant✗)')).join(' ')});
 }
 errsAll[w]=errs.slice(0,5);await ctx.close()}
await b.close();srv.close();if(process.argv[4])fs.writeFileSync(process.argv[4],JSON.stringify({rows,errs:errsAll},null,1));
for(const r of rows)console.log([r.w,r.id,r.name,r.pass?'PASS':'FAIL',r.title,r.roleObs,r.errors.join(' / '),r.openErr||''].join(' | '));console.log('errs',JSON.stringify(errsAll));if(process.argv.includes('--strict')&&(rows.some(r=>!r.pass||r.unmapped>0)||Object.values(errsAll).some(e=>e.length)))process.exitCode=1})();
