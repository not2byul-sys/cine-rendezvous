/* 게임 화면의 한 창을 '혼자 열리는 HTML'로 떠낸다 (피그마 자동 변환 시험용)
   사용: node snapshot.cjs <pc|mobile> <이름> — 결과: snap/<dev>/<이름>.html + .png */
const fs=require('fs'),path=require('path');const L=require('./lib.cjs');
const OUT=path.join(__dirname,'snap');
const SCREENS={
 bag_snack:{open:async p=>{await p.evaluate(()=>UI545.inv.open('bag'));await p.waitForTimeout(700)},root:'.vc-modal'},
};
function serialize(sel){
 const PROPS=['display','position','top','left','right','bottom','width','height','min-width','min-height','max-width','max-height','box-sizing','margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left','border-top-width','border-right-width','border-bottom-width','border-left-width','border-top-style','border-right-style','border-bottom-style','border-left-style','border-top-color','border-right-color','border-bottom-color','border-left-color','border-top-left-radius','border-top-right-radius','border-bottom-right-radius','border-bottom-left-radius','background-color','background-image','background-size','background-position','background-repeat','color','font-family','font-size','font-weight','font-style','line-height','letter-spacing','text-align','text-transform','text-decoration-line','white-space','word-break','overflow-wrap','text-overflow','overflow-x','overflow-y','opacity','box-shadow','backdrop-filter','filter','transform','z-index','flex-direction','flex-wrap','justify-content','align-items','align-content','align-self','flex-grow','flex-shrink','flex-basis','row-gap','column-gap','grid-template-columns','grid-template-rows','grid-auto-flow','grid-column-start','grid-column-end','grid-row-start','grid-row-end','object-fit','object-position','aspect-ratio','vertical-align','visibility','fill','stroke','stroke-width','-webkit-line-clamp','-webkit-box-orient'];
 const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const urls=new Set();
 const styleOf=(cs)=>PROPS.map(k=>{let v=cs.getPropertyValue(k);if(!v)return'';if(k==='background-image'&&v.includes('url('))v.replace(/url\("?([^")]+)"?\)/g,(m,u)=>{urls.add(u);return m});return k+':'+v.replace(/"/g,"'")}).filter(Boolean).join(';');
 const pseudo=(e,which)=>{const cs=getComputedStyle(e,which);const c=cs.content;if(!c||c==='none'||c==='normal')return'';const txt=/^".*"$/.test(c)?c.slice(1,-1):'';if(cs.display==='none')return'';return '<span data-pseudo="'+which+'" style="'+styleOf(cs)+'">'+esc(txt)+'</span>'};
 const walk=e=>{
  if(e.nodeType===3)return esc(e.textContent);
  if(e.nodeType!==1)return'';
  const tag=e.tagName.toLowerCase();
  if(['script','style','link','template','noscript'].includes(tag))return'';
  const cs=getComputedStyle(e);if(cs.display==='none')return'';
  if(tag==='svg'){const c=e.cloneNode(true);c.setAttribute('style',styleOf(cs));c.setAttribute('width',e.getBoundingClientRect().width);c.setAttribute('height',e.getBoundingClientRect().height);const src=[e,...e.querySelectorAll('*')],dst=[c,...c.querySelectorAll('*')];src.forEach((s,i)=>{if(i===0)return;const k=getComputedStyle(s);['fill','stroke','stroke-width','opacity','stroke-linecap','stroke-linejoin'].forEach(p=>dst[i].setAttribute(p,k.getPropertyValue(p)))});return c.outerHTML}
  if(tag==='canvas'){let d='';try{d=e.toDataURL('image/png')}catch(x){}return '<img src="'+d+'" style="'+styleOf(cs)+'">'}
  let attrs='';
  if(tag==='img'){urls.add(e.currentSrc||e.src);attrs+=' src="'+(e.currentSrc||e.src)+'" alt="'+(e.alt||'')+'"'}
  if(tag==='input'||tag==='textarea'){attrs+=' value="'+esc(e.value||'')+'" placeholder="'+esc(e.placeholder||'')+'"'}
  const cls=typeof e.className==='string'&&e.className.trim()?' class="'+e.className.trim()+'"':'';
  const out=(tag==='dialog'?'div':tag);
  let kids=e.shadowRoot?[...e.shadowRoot.childNodes]:[...e.childNodes];
  const voids=['img','input','br','hr'];
  if(voids.includes(out))return '<'+out+cls+attrs+' style="'+styleOf(cs)+'">';
  return '<'+out+cls+attrs+' style="'+styleOf(cs)+'">'+pseudo(e,'::before')+kids.map(walk).join('')+pseudo(e,'::after')+'</'+out+'>';
 };
 const roots=[...document.querySelectorAll(sel)].filter(r=>r.getBoundingClientRect().width>1&&getComputedStyle(r).display!=='none');
 /* 창이 놓인 층(배경막 포함)까지 올라간다 */
 const tops=roots.map(r=>{let t=r;while(t.parentElement&&t.parentElement!==document.body)t=t.parentElement;return t});
 const uniq=[...new Set(tops)];
 return {html:uniq.map(walk).join('\n'),urls:[...urls],rects:roots.map(r=>{const b=r.getBoundingClientRect();return [b.left,b.top,b.width,b.height]}),body:getComputedStyle(document.body).backgroundColor,font:getComputedStyle(document.body).fontFamily};
}
(async()=>{
 const dev=process.argv[2]||'pc',name=process.argv[3]||'bag_snack';const S=SCREENS[name];
 fs.mkdirSync(path.join(OUT,dev),{recursive:true});
 const s=await L.start(dev,L.seeded),p=s.p;await L.enter(p,s.base);
 await p.evaluate(()=>{try{R.render=function(){}}catch(e){}});
 await p.evaluate(()=>{['americano','croi','rose1','glacier','rivoli'].forEach(k=>HELD.push({k}));HELD.push({k:'croi'})});
 await S.open(p);
 const r=await p.evaluate(serialize,S.root);
 /* 그림 주소를 데이터로 바꿔 넣는다 */
 let html=r.html;const miss=[];
 for(const u of r.urls){if(!u||u.startsWith('data:'))continue;const d=await p.evaluate(async u=>{try{const b=await (await fetch(u)).blob();return await new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result);f.readAsDataURL(b)})}catch(e){return null}},u);if(d)html=html.split(u).join(d);else miss.push(u)}
 const vp=p.viewportSize();
 const doc='<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width='+vp.width+'"><title>'+name+' · '+dev+'</title><style>html,body{margin:0;padding:0}body{width:'+vp.width+'px;height:'+vp.height+'px;position:relative;overflow:hidden;background:#1b1114;font-family:'+r.font.replace(/"/g,"'")+'}*{box-sizing:border-box}</style></head><body>'+html+'</body></html>';
 fs.writeFileSync(path.join(OUT,dev,name+'.html'),doc);
 await p.screenshot({path:path.join(OUT,dev,name+'.png')});
 console.log(JSON.stringify({dev,name,bytes:doc.length,rects:r.rects,urls:r.urls.length,miss,errors:s.errors.slice(0,3)}));
 await s.close();
})().catch(e=>{console.error(e);process.exit(1)});
