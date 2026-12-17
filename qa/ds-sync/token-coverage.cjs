#!/usr/bin/env node
/*
 * 22-A/22-2: 실제 화면 기준 디자인 토큰 적용률 조사(판정용 측정기, 게이트 아님)
 *
 * 정적 선언 수가 아니라 "화면에 보이는 요소에서 실제로 이긴 선언"을 센다(CDP CSS.getMatchedStylesForNode).
 * 요소마다 디자인 속성(색 · 배경 · 테두리 · 글자 5속성 · 여백 · 간격 · 모서리 · 그림자 · 흐림)의 캐스케이드 승자를 구해 값 글자를 분류한다.
 *   token   : 값이 tokens.css 에 정의된 변수(var(--…))로만 이뤄짐(calc · 0 · 1px 곱 같은 구조 계수는 허용)
 *   local   : 변수이긴 하지만 tokens.css 에 없는 화면/레거시 변수(--modal-ink 등)
 *   mixed   : 토큰 변수 + 숫자/색 리터럴이 섞임
 *   literal : 변수 없이 숫자 · 색 · 글꼴 이름을 직접 적음
 * 세지 않는 것: 브라우저 기본값, 구조값(0 · auto · 100% · none · inherit · transparent · currentColor 등), 요소에 직접 선언되지 않고 상속된 값.
 * 한계: hover · focus · 눌림 상태, 애니메이션 중 값, 3D 캔버스 안은 보지 않는다. 변수 이름이 "올바른 Figma 의미 토큰"인지는 보지 않는다(22-2 판정 몫).
 *
 * 사용: node qa/ds-sync/token-coverage.cjs --root <저장소> --out <dir> [--width 1280x720]   (Playwright · qa/regression 경로표 사용)
 */
'use strict';
const fs=require('fs'),path=require('path');
const arg=k=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:null};
const ROOT=path.resolve(arg('--root')||'.'),OUT=path.resolve(arg('--out')||'token-coverage'),[W,H]=(arg('--width')||'1280x720').split('x').map(Number);
const BOOT=arg('--boot')||path.join(ROOT,'qa/regression/boot.cjs');
const SIDES=['top','right','bottom','left'],CORNERS=['top-left','top-right','bottom-right','bottom-left'];
const SH={gap:['row-gap','column-gap'],padding:SIDES.map(s=>'padding-'+s),'padding-block':['padding-top','padding-bottom'],'padding-inline':['padding-left','padding-right'],
 font:['font-family','font-size','font-weight','line-height'],'border-radius':CORNERS.map(c=>`border-${c}-radius`),
 background:['background-color'],border:['border-color','border-width'],'border-top':['border-color','border-width'],'border-bottom':['border-color','border-width'],'border-left':['border-color','border-width'],'border-right':['border-color','border-width'],
 'border-top-color':['border-color'],'border-bottom-color':['border-color'],'border-top-width':['border-width'],'border-bottom-width':['border-width'],outline:['outline-color'],'-webkit-backdrop-filter':['backdrop-filter']};
const PROPS={color:['color','background-color','border-color','outline-color'],type:['font-family','font-size','font-weight','line-height','letter-spacing'],space:['row-gap','column-gap',...SIDES.map(s=>'padding-'+s)],shape:[...CORNERS.map(c=>`border-${c}-radius`),'border-width'],effect:['box-shadow','backdrop-filter']};
const LONG=Object.values(PROPS).flat(),CAT={};for(const [c,l] of Object.entries(PROPS))for(const x of l)CAT[x]=c;
const STRUCT=/^(0|0px|0%|auto|100%|inherit|initial|unset|revert|normal|none|transparent|currentcolor|medium|solid|dashed|inset)$/i;
const norm=s=>String(s).replace(/\s+/g,' ').trim();
const TOKENS=new Set((fs.readFileSync(path.join(ROOT,'ui545/tokens/tokens.css'),'utf8').match(/--[a-z0-9-]+(?=\s*:)/gi)||[]));
/* 43-1(12/11): 부품 내부 변수(--cine-btn-font 등)는 정의를 끝까지 따라가 tokens.css 변수로만 이뤄지면 token(via) 로 센다. 정의 중 하나라도 숫자·색을 직접 적으면 local 로 남긴다. inherit 등 구조값은 세지 않는다(상속 원 선언이 조상 요소에서 따로 세어진다). */
const LOCALDEF=new Map();(function(){const files=[];const walk=d=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const q=path.join(d,f.name);if(f.isDirectory())walk(q);else if(/\.css$/.test(f.name)&&!/tokens\.css$/.test(f.name))files.push(q)}};walk(path.join(ROOT,'ui545'));files.push(path.join(ROOT,'index.html'));
 for(const f of files){const t=fs.readFileSync(f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'');const re=/(--[a-z0-9-]+)\s*:\s*([^;{}]+)[;}]/gi;let m;while((m=re.exec(t))){if(TOKENS.has(m[1]))continue;(LOCALDEF.get(m[1])||LOCALDEF.set(m[1],[]).get(m[1])).push(m[2].trim())}}})();
function resolveLocal(name,depth=0,seen=new Set()){if(TOKENS.has(name))return true;if(depth>8||seen.has(name))return false;seen.add(name);const defs=LOCALDEF.get(name);if(!defs||!defs.length)return false;return defs.every(v=>{const c=classify0(v);if(c==='token'||c==='struct')return true;if(c!=='local')return false;return (v.match(/var\(\s*--[a-z0-9-]+/gi)||[]).map(x=>x.replace(/var\(\s*/,'')).every(n=>resolveLocal(n,depth+1,seen))})}
function classify(v){if(STRUCT.test(v.trim()))return 'struct';const c=classify0(v);if(c!=='local')return c;const names=(v.match(/var\(\s*--[a-z0-9-]+/gi)||[]).map(x=>x.replace(/var\(\s*/,''));return names.every(n=>resolveLocal(n))?'token':'local'}
function classify0(v){
 const vars=v.match(/var\(\s*--[a-z0-9-]+/gi)||[];
 let rest=v.replace(/var\(\s*(--[a-z0-9-]+)\s*(,[^()]*(\([^()]*\))?[^()]*)?\)/gi,' ');
 for(let i=0;i<4;i++)rest=rest.replace(/var\(\s*--[a-z0-9-]+\s*,?\s*\)/gi,' ');
 rest=rest.replace(/\b(calc|min|max|clamp|blur|saturate|linear-gradient|drop-shadow)\b/gi,' ').replace(/[()+\-*/,]/g,' ').replace(/\b(1px|1|-1|2|100%|100vw|100dvh|100vh|solid|inset|none|transparent|normal|0|0px)\b/gi,' ').trim();
 const lit=/[0-9#]|rgb|hsl|[A-Za-z]{3,}/.test(rest);
 if(!vars.length)return lit?'literal':'struct';
 const names=vars.map(x=>x.replace(/var\(\s*/,''));
 if(lit)return 'mixed';
 return names.every(n=>TOKENS.has(n))?'token':'local';
}
function declsOf(style){const props=(style&&style.cssProperties||[]).filter(p=>!p.disabled&&p.parsedOk!==false),authored=props.some(p=>p.text!=null),out=new Map();
 for(const p of props){if(authored&&p.text==null)continue;const name=p.name.toLowerCase(),d={declName:name,declValue:norm(p.value).replace(/\s*!important$/i,''),important:!!p.important||/!important\s*$/i.test(p.value)};
  if(SH[name])for(const lh of SH[name])out.set(lh,d);else out.set(name,d)}return out}
const fileLabel=h=>{if(!h)return 'unknown';let p=h.sourceURL||'';try{p=new URL(p).pathname}catch(e){}p=p.replace(/^\//,'');return h.isInline?(p||'index.html')+'<style>':(p||'unknown')};
(async()=>{
 const boot=require(BOOT),A=require(path.join(ROOT,'qa/regression/g4-screen-routes.cjs')),B=require(path.join(ROOT,'qa/regression/g4-screen-routes-common.cjs'));const ALL=A.concat(B.filter(r=>!A.some(a=>a.id===r.id)));
 const M=require(path.join(ROOT,'qa/ds-sync/g4-screen-structure-check.cjs'));
 const CLOSE_S=JSON.parse(fs.readFileSync(path.join(ROOT,'qa/regression/g4-screen-run.cjs'),'utf8').match(/^const CLOSE=("(?:[^"\\]|\\.)*");/m)[1]);
 const {p,errs,close}=await boot(ROOT,W,H,W<600,{});const cdp=await p.context().newCDPSession(p),sheets={};cdp.on('CSS.styleSheetAdded',e=>{sheets[e.header.styleSheetId]=e.header});await cdp.send('DOM.enable');await cdp.send('CSS.enable');
 await p.evaluate(()=>{window.__home={x:me.position.x,y:me.position.y,z:me.position.z,lvl:me.userData.lvl}});
 const reset=async()=>{await p.evaluate(s=>{eval(s)},CLOSE_S);await p.waitForTimeout(300);const moved=await p.evaluate(()=>{const h=window.__home;const d=Math.hypot(me.position.x-h.x,me.position.z-h.z);if(d<1&&me.userData.lvl===h.lvl)return false;me.position.set(h.x,h.y,h.z);me.userData.lvl=h.lvl;return true});if(moved)await p.waitForTimeout(2600)};
 const PAUSE=`(()=>{if(window.__tcRaf)return;const real=window.requestAnimationFrame.bind(window),q=[];window.__tcRaf={real,q};window.requestAnimationFrame=cb=>{q.push(cb);return -1}})()`,RESUME=`(()=>{const s=window.__tcRaf;if(!s)return;window.requestAnimationFrame=s.real;delete window.__tcRaf;for(const cb of s.q)s.real(cb)})()`;
 const PICK=`(()=>{const scopes=[document,...[...document.querySelectorAll('*')].map(e=>e.shadowRoot).filter(Boolean)];const seen=new Set(),els=[],desc=[];
  const roots=scopes.flatMap(d=>[...d.querySelectorAll('#ui545, dialog[open], .cine-overlay, #qa338v, #qa336v, #qa127map, #cine-phone-pov, #ctxbar, #actorMenu, #pn, .vc-toast, [class*="cine-toast"]')]).filter(e=>e.getClientRects().length);
  for(const r of roots)for(const e of [r,...r.querySelectorAll('*')]){if(!e.getClientRects().length||e.closest('svg')&&e.tagName.toLowerCase()!=='svg')continue;const b=e.getBoundingClientRect();if(b.bottom<0||b.right<0||b.top>innerHeight||b.left>innerWidth)continue;
   let sig=e.tagName+'.'+[...e.classList].sort().join('.')+(e.id?'#'+e.id:'')+[...e.attributes].filter(a=>a.name.startsWith('data-')||a.name==='disabled'||a.name==='aria-pressed'||a.name==='aria-selected').map(a=>'['+a.name+'='+a.value.slice(0,24)+']').sort().join('');const par=e.parentElement;if(par)sig+='<'+par.tagName+'.'+[...par.classList].sort().join('.');
   if(seen.has(sig))continue;seen.add(sig);els.push(e);desc.push(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.classList.length?'.'+[...e.classList].slice(0,3).join('.'):''))}
  window.__tcEls=els;return JSON.stringify(desc)})()`;
 const rows=[];
 for(const rt of ALL){const c=M.contract.cases.find(x=>x.id===rt.id)||{name:rt.id};const row={id:rt.id,name:c.name,decls:[]};
  try{await reset();try{await p.evaluate(s=>Promise.resolve(eval(s)).then(()=>0),rt.open)}catch(e){row.openErr=e.message.slice(0,60)}await p.waitForTimeout(900);
   await cdp.send('Runtime.evaluate',{expression:PAUSE});
   try{const r1=await cdp.send('Runtime.evaluate',{expression:PICK,returnByValue:true});const desc=JSON.parse(r1.result.value),group='tc'+Date.now();
    const arr=await cdp.send('Runtime.evaluate',{expression:'window.__tcEls',objectGroup:group});const props=(await cdp.send('Runtime.getProperties',{objectId:arr.result.objectId,ownProperties:true})).result.filter(x=>/^\d+$/.test(x.name)).slice(0,1200);
    await cdp.send('DOM.getDocument',{depth:0});row.elements=props.length;
    const res=await Promise.all(props.map(async x=>{const {nodeId}=await cdp.send('DOM.requestNode',{objectId:x.value.objectId});if(!nodeId)return null;return {el:desc[+x.name],matched:await cdp.send('CSS.getMatchedStylesForNode',{nodeId})}}));
    for(const r of res){if(!r)continue;const layers=[];for(const m of r.matched.matchedCSSRules||[]){const ru=m.rule;if(ru.origin!=='regular')continue;layers.push({sel:norm(ru.selectorList?ru.selectorList.text:''),file:fileLabel(sheets[ru.styleSheetId]),decls:declsOf(ru.style)})}
     if(r.matched.inlineStyle)layers.push({sel:'(inline)',file:'inline',decls:declsOf(r.matched.inlineStyle)});
     const seenDecl=new Set();
     for(const lh of LONG){let win=null;for(const l of layers){const d=l.decls.get(lh);if(!d)continue;if(!win||d.important||!win.d.important)win={l,d}}if(!win)continue;
      const key=win.l.file+'|'+win.l.sel+'|'+win.d.declName;if(seenDecl.has(key+'|'+CAT[lh]))continue;seenDecl.add(key+'|'+CAT[lh]);
      const cls=classify(win.d.declValue);if(cls==='struct')continue;row.decls.push({cat:CAT[lh],cls,file:win.l.file,sel:win.l.sel.slice(0,160),prop:win.d.declName,val:win.d.declValue.slice(0,120),el:r.el})}}
    await cdp.send('Runtime.releaseObjectGroup',{objectGroup:group}).catch(()=>{})
   }finally{await cdp.send('Runtime.evaluate',{expression:RESUME}).catch(()=>{})}
  }catch(e){row.err=e.message.slice(0,160)}rows.push(row);process.stderr.write('.')}
 fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(path.join(OUT,`token-coverage-${W}.json`),JSON.stringify({width:W,rows,pageErrors:errs}));await close();
 const all=rows.flatMap(r=>r.decls),t=k=>all.filter(d=>d.cls===k).length;console.log(`\n${W}: 화면 ${rows.length} · 요소 ${rows.reduce((a,r)=>a+(r.elements||0),0)} · 승자 선언 ${all.length} | token ${t('token')} · local ${t('local')} · mixed ${t('mixed')} · literal ${t('literal')} → 토큰 적용률 ${(100*t('token')/all.length).toFixed(1)}%`);
})().catch(e=>{console.error(e);process.exit(1)});
