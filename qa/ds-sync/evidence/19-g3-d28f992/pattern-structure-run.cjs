#!/usr/bin/env node
/* 19 G3: 패턴 구조 검사(qa/ds-sync/pattern-structure-check.cjs)를 실제 게임에 연결.
 * 실제 게임 API로 창을 열고 3폭(320/390/1280)에서 inspectPattern → auditCoverage.
 * 실행: NODE_PATH=<playwright> node qa/regression/pattern-structure-run.cjs [저장소] [--strict]
 * 출력: 변형별 관찰 결과, 위반(열린 창의 구조 실패)과 미실행(아직 게임 경로를 못 연 변형)을 나눠 보여 준다. --strict: 위반이 있으면 1. */
'use strict';
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..')),STRICT=process.argv.includes('--strict');
const {contract,inspectPattern,auditCoverage}=require(path.join(ROOT,'qa/ds-sync/pattern-structure-check.cjs'));
const MIME={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.glb':'model/gltf-binary'};
const CASES=[
 {v:'531:1871',k:'일반 안내 · QA338.view notice 한 버튼',root:'.cine-dialog-frame[data-kind="notice"]',open:()=>QA338.view({pattern:'notice',html:'<div class="tx">안내 표본</div>',modal:1,btns:[['확인']]}),close:()=>QA338.close()},
 {v:'531:1894',k:'확인 · 취소 · QA338.ask',root:'.cine-dialog-frame[data-kind="notice"]',open:()=>QA338.ask('확인 표본','확인',()=>{}),close:()=>QA338.close()},
 {v:'531:1921',k:'등록 권유 · QA342.tell',root:'.cine-dialog-frame[data-kind="notice"]',open:()=>QA342.tell(),close:()=>QA338.close()},
 {v:'531:3112',k:'준비 중인 상영관 · openPanel(closedh)',root:'.cine-dialog-frame[data-kind="notice"]',open:()=>openPanel('closedh'),close:()=>closePanel()},
 {v:'1542:13872',k:'아이디 등록 · QA341.form(new)',root:'.cine-dialog-frame:not([data-kind="notice"]):not([data-list-width])',open:()=>QA341.form('new'),close:()=>QA338.close()},
 {v:'1542:13873',k:'이어하기 · QA341.form(load)',root:'.cine-dialog-frame:not([data-kind="notice"]):not([data-list-width])',open:()=>QA341.form('load'),close:()=>QA338.close()},
 {v:'1542:13875',k:'상영작 모집 · openPanel(recruit)',root:'.cine-dialog-frame:not([data-kind="notice"]):not([data-list-width])',open:()=>openPanel('recruit'),close:()=>closePanel()},
 {v:'603:6772',k:'선물 고르기 · qa295Open(NPC)',root:'.cine-dialog-frame[data-list-width="640"]',open:()=>{HELD.push({k:Object.keys(IT)[0]});const t=NPCS.find(n=>n!==me&&!n.userData.remote&&n.userData.displayName);qa295Open(t)},close:()=>{document.getElementById('qa295')?.remove();document.querySelectorAll('.vc-modal[open] .vc-modal-close').forEach(b=>b.click())}},
 {v:'603:6772',k:'주문 · openPanel(shop)',root:'.cine-dialog-frame[data-list-width="640"]',open:()=>openPanel('shop'),close:()=>{closePanel();document.querySelectorAll('.vc-modal[open] .vc-modal-close').forEach(b=>b.click())}},
 {v:'runtime',k:'가방 간식 상세 · UI545.inv detail',root:'.cine-overlay',open:()=>{HELD.push({k:Object.keys(IT)[0]});UI545.inv.open('bag','snack');setTimeout(()=>document.querySelector('.vc-modal[open] .iv-card')?.click(),300)},close:()=>{document.querySelectorAll('dialog.iv-full-view[open]').forEach(d=>d.close());document.querySelectorAll('.vc-modal[open] .vc-modal-close').forEach(b=>b.click())}},
 {v:'runtime',k:'소품 3D 상세 · QA336.open',root:'.cine-overlay',open:()=>QA336.open({nm:'Thonet 209',from:'알프레도 할아버지',t:Date.now()},{}),close:()=>{document.querySelectorAll('#qa336v').forEach(d=>{try{d.close()}catch(e){};d.remove()})}},
 {v:'runtime',k:'획득 · 소품 선물 · QA338.item',root:'.cine-overlay',open:()=>QA338.item('', '벽시계를 획득했어요',{nm:'벽시계'},()=>{},()=>{}),close:()=>QA338.close()},
];
(async()=>{const srv=await new Promise(r=>{const s=http.createServer((q,res)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';const fp=path.join(ROOT,f);if(!fp.startsWith(ROOT)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(fp).toLowerCase()]||'application/octet-stream'});fs.createReadStream(fp).pipe(res)}).listen(0,'127.0.0.1',()=>r(s))});
 const base='http://127.0.0.1:'+srv.address().port;const browser=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const obs=[],log=[],errs=[];
 for(const w of contract.widths){const ctx=await browser.newContext({viewport:{width:w,height:w<500?844:720},hasTouch:w<500,isMobile:w<500});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(w+': '+e.message));
  await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:'))return r.continue();if(r.request().resourceType()==='script')return r.fulfill({status:200,contentType:'application/javascript',body:''});return r.fulfill({status:404,body:''})});
  await p.addInitScript(()=>{try{localStorage.setItem('aic.saveAsked','1');localStorage.setItem('aic.openchoc',JSON.stringify({t:1,st:'gone'}));localStorage.setItem('aic.tipAvatar','1')}catch(e){}});
  await p.goto(base+'/index.html',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>document.documentElement.dataset.cinemaReady,null,{timeout:180000});
  await p.evaluate(()=>{const l=document.getElementById('cine-first-load');l&&l.remove();const b=[...document.querySelectorAll('button')].find(b=>/이대로 입장/.test(b.textContent));b&&b.click()});
  for(let i=0;i<30&&!(await p.evaluate(()=>typeof me!=='undefined'&&!!me));i++)await p.waitForTimeout(1000);await p.waitForTimeout(2500);await p.evaluate(()=>{try{QA338.close()}catch(e){}});
  for(const c of CASES){try{await p.evaluate(`(${c.open.toString()})()`);await p.waitForTimeout(900);
    let v=c.v;if(v==='runtime')v=await p.evaluate(sel=>{const e=[...document.querySelectorAll(sel)].find(x=>x.getClientRects().length);return e&&e.dataset.cineVariant||null},c.root);
    if(!v){log.push([w,c.k,'열린 창 없음']);}else{const o=await inspectPattern(p,{variantId:v,rootSelector:c.root,caseKey:c.k},contract);obs.push(o);log.push([w,c.k,v,'root '+o.rootCount,'master '+o.masterCount,o.rootMatches?'variant ok':'variant x',o.roles.map(r=>r.id+(r.count===1&&r.source?'✓':'✗')).join(' ')])}
   }catch(e){log.push([w,c.k,'오류 '+String(e.message).slice(0,120)])}
   try{await p.evaluate(`(${c.close.toString()})()`)}catch(e){}await p.keyboard.press('Escape').catch(()=>{});await p.waitForTimeout(400)}
  await ctx.close()}
 await browser.close();srv.close();
 const fails=auditCoverage(obs,contract),notRun=fails.filter(f=>f.endsWith('not exercised')),viol=fails.filter(f=>!f.endsWith('not exercised'));
 for(const l of log)console.log(l.join(' | '));
 console.log(`\n관찰 ${obs.length} · 위반 ${viol.length} · 미실행 ${notRun.length}/${contract.groups.reduce((a,g)=>a+g.variants.length,0)*contract.widths.length} · 페이지 오류 ${errs.length}`);
 for(const f of viol)console.log('위반 · '+f);for(const e of errs.slice(0,5))console.log('오류 · '+e);
 const nr=[...new Set(notRun.map(f=>f.split('@')[0]))];const names=Object.fromEntries(contract.groups.flatMap(g=>g.variants.map(v=>[v[0],g.family+' '+v[1]])));console.log('미실행 변형: '+nr.map(id=>names[id]||id).join(', '));
 process.exit(STRICT&&(viol.length||errs.length)?1:0)})();
