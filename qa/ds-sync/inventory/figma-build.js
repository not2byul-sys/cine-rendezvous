/* 트리(JSON) → 피그마 레이어. __TREE__ 와 __NAME__ 을 치환해 use_figma 로 실행한다. */
const TREE=__TREE__;const NAME=__NAME__;
const W={400:'Regular',500:'Medium',600:'SemiBold',700:'Bold',300:'Light',800:'ExtraBold'};
for(const s of ['Regular','Medium','SemiBold','Bold'])await figma.loadFontAsync({family:'Noto Sans KR',style:s});
const col=s=>{if(!s)return null;let m=s.match(/rgba?\(([^)]+)\)/);if(m){const a=m[1].split(/[ ,/]+/).map(Number);return {r:a[0]/255,g:a[1]/255,b:a[2]/255,a:a.length>3?a[3]:1}}m=s.match(/color\(srgb ([^)]+)\)/);if(m){const a=m[1].split(/[ /]+/).map(Number);return {r:a[0],g:a[1],b:a[2],a:a.length>3?a[3]:1}}return null};
const paint=c=>({type:'SOLID',color:{r:c.r,g:c.g,b:c.b},opacity:c.a});
const near=(a,b,t=1.2)=>Math.abs(a-b)<=t;
let page=figma.root.children.find(p=>p.name==='99 · 자동 변환 시험');if(!page){page=figma.createPage();page.name='99 · 자동 변환 시험'}
await figma.setCurrentPageAsync(page);
const log=[];
function mkText(n,t){const x=figma.createText();x.fontName={family:'Noto Sans KR',style:W[t.fwt]||'Regular'};x.characters=n.text;x.fontSize=t.fs;if(t.lh)x.lineHeight={unit:'PIXELS',value:t.lh};if(t.ls)x.letterSpacing={unit:'PIXELS',value:t.ls};const c=col(t.color);if(c)x.fills=[paint(c)];x.name=n.text.slice(0,24);return x}
function build(n){
 if(n.tag==='#text'){return mkText(n,n.t)}
 if(n.svg){let s;try{s=figma.createNodeFromSvg(n.svg);s.resize(n.w,n.h)}catch(e){s=figma.createFrame();s.resize(n.w,n.h);s.fills=[];log.push('svg 실패 '+n.cls)}s.name='icon';return s}
 const f=figma.createFrame();f.name=(n.cls?n.cls.split(' ')[0]:n.tag);f.resize(Math.max(n.w,0.01),Math.max(n.h,0.01));
 const bg=col(n.bg);f.fills=bg&&bg.a>0?[paint(bg)]:[];
 if(n.img){f.fills=[{type:'SOLID',color:{r:1,g:1,b:1},opacity:0.08}];f.name='image · '+n.img.slice(-24);return f}
 if(n.bw>0&&n.bs!=='none'){const bc=col(n.bc);if(bc&&bc.a>0){f.strokes=[paint(bc)];f.strokeWeight=n.bw;f.strokeAlign='INSIDE'}}
 f.topLeftRadius=Math.min(n.rad[0],n.h/2,n.w/2);f.topRightRadius=Math.min(n.rad[1],n.h/2,n.w/2);f.bottomRightRadius=Math.min(n.rad[2],n.h/2,n.w/2);f.bottomLeftRadius=Math.min(n.rad[3],n.h/2,n.w/2);
 if(n.op<1)f.opacity=n.op;f.clipsContent=n.ov!=='visible';
 if(n.sh){const m=n.sh.match(/(rgba?\([^)]+\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px\s+(-?[\d.]+)px/);if(m&&!n.sh.includes('inset')){const c=col(m[1]);f.effects=[{type:'DROP_SHADOW',color:{r:c.r,g:c.g,b:c.b,a:c.a},offset:{x:+m[2],y:+m[3]},radius:+m[4],spread:+m[5],visible:true,blendMode:'NORMAL'}]}}
 const b=n.bw||0;const iw=n.w-2*b-n.p[1]-n.p[3],ih=n.h-2*b-n.p[0]-n.p[2];
 /* 잎: 글자만 가진 요소 */
 if(n.text!==undefined){const tx=mkText(n,n.t);const plain=!f.fills.length&&!f.strokes.length&&near(n.tr[0],0,1)&&near(n.tr[2],n.w,2)&&near(n.tr[3],n.h,3);
  f.layoutMode='HORIZONTAL';f.primaryAxisSizingMode='FIXED';f.counterAxisSizingMode='FIXED';f.strokesIncludedInLayout=true;
  const cx=near(n.tr[0]+n.tr[2]/2,n.w/2,1.5),cy=near(n.tr[1]+n.tr[3]/2,n.h/2,1.5);
  f.primaryAxisAlignItems=cx&&!plain?'CENTER':(n.t.ta==='right'||n.t.ta==='end'?'MAX':'MIN');f.counterAxisAlignItems=cy?'CENTER':'MIN';
  f.paddingLeft=n.p[3];f.paddingRight=n.p[1];f.paddingTop=cy?0:n.p[0];f.paddingBottom=cy?0:n.p[2];
  f.appendChild(tx);if(n.tr[3]>(n.t.lh||n.t.fs*1.5)*1.4||n.t.ws==='normal'&&iw<n.tr[2]+1&&!cx){tx.layoutSizingHorizontal='FILL';tx.textAutoResize='HEIGHT'}
  return f}
 const kids=(n.kids||[]);const flow=kids.filter(k=>k.pos!=='absolute'&&k.pos!=='fixed');
 const overlap=flow.some((a,i)=>flow.some((c,j)=>j>i&&a.x<c.x+c.w-0.5&&c.x<a.x+a.w-0.5&&a.y<c.y+c.h-0.5&&c.y<a.y+a.h-0.5));
 let mode='NONE',wrap=false,gap=0,cgap=0,pad=[n.p[0],n.p[1],n.p[2],n.p[3]],pa='MIN',ca='MIN';
 const J={'flex-start':'MIN','start':'MIN','normal':'MIN','center':'CENTER','flex-end':'MAX','end':'MAX','space-between':'SPACE_BETWEEN'};
 if(!overlap&&flow.length){
  if(n.d.includes('flex')){mode=n.fd.startsWith('column')?'VERTICAL':'HORIZONTAL';gap=mode==='VERTICAL'?n.gap[0]:n.gap[1];pa=J[n.jc]||'MIN';ca=J[n.ai]||'MIN';if(n.fw==='wrap'){wrap=true;cgap=n.gap[0]}}
  else if(n.gtc&&n.gtc.trim().split(/\s+/).length>1){mode='HORIZONTAL';wrap=flow.length>n.gtc.trim().split(/\s+/).length;gap=n.gap[1];cgap=n.gap[0]}
  else{ /* 블록·한 칸 격자: 실제 위치에서 추정 */
   const s=[...flow].sort((a,c)=>a.y-c.y);const stacked=s.every((k,i)=>i===0||k.y>=s[i-1].y+s[i-1].h-0.6);
   if(stacked){mode='VERTICAL';const gs=s.slice(1).map((k,i)=>k.y-(s[i].y+s[i].h));gap=gs.length?gs[0]:0;if(gs.some(g=>!near(g,gap,0.8))){mode='NONE'}
    else{const allC=s.every(k=>near(k.x+k.w/2,n.w/2,1.2));const vC=s.length&&near(s[0].y-b,n.h-b-(s[s.length-1].y+s[s.length-1].h),1.5)&&!near(s[0].y-b,n.p[0],0.8);
     ca=allC&&!s.every(k=>near(k.w,iw,1.2))?'CENTER':'MIN';pa=vC?'CENTER':'MIN';if(pa==='MIN')pad[0]=s[0].y-b;if(ca==='MIN')pad[3]=Math.min(...s.map(k=>k.x))-b}}}
 }
 if(mode!=='NONE'){f.layoutMode=mode;f.primaryAxisSizingMode='FIXED';f.counterAxisSizingMode='FIXED';f.strokesIncludedInLayout=true;f.itemSpacing=pa==='SPACE_BETWEEN'?0:Math.max(gap,0);if(wrap){f.layoutWrap='WRAP';f.counterAxisSpacing=Math.max(cgap,0)}
  f.paddingTop=pad[0];f.paddingRight=pad[1];f.paddingBottom=pad[2];f.paddingLeft=pad[3];f.primaryAxisAlignItems=pa;f.counterAxisAlignItems=ca}
 for(const k of kids){const c=build(k);f.appendChild(c);const abs=k.pos==='absolute'||k.pos==='fixed';
  if(mode==='NONE'||abs){if(mode!=='NONE')c.layoutPositioning='ABSOLUTE';c.x=k.x;c.y=k.y}
  else if(c.type!=='TEXT'){ if(mode==='VERTICAL'){if(near(k.w,iw,1.2)&&ca==='MIN')c.layoutSizingHorizontal='FILL';if(k.fg>0)c.layoutSizingVertical='FILL'}else if(!wrap){if(k.fg>0)c.layoutSizingHorizontal='FILL';if(near(k.h,ih,1.2)&&ca==='MIN'&&n.ai!=='flex-start')c.layoutSizingVertical='FILL'} }
  k.__id=c.id}
 return f}
const root=build(TREE);root.name=NAME;const others=page.children.filter(c=>c!==root);root.x=others.length?Math.max(...others.map(c=>c.x+c.width))+120:0;root.y=0;
/* 검증: 게임 좌표와 피그마 좌표 차이 */
const dev=[];let cnt=0,auto=0,none=0;
async function chk(n,ax,ay){for(const k of (n.kids||[])){if(!k.__id)continue;const c=await figma.getNodeByIdAsync(k.__id);const bb=c.absoluteBoundingBox,rb=root.absoluteBoundingBox;const ex=ax+k.x,ey=ay+k.y;const dx=bb.x-rb.x-ex,dy=bb.y-rb.y-ey,dw=bb.width-k.w,dh=bb.height-k.h;cnt++;if(c.type==='FRAME'){if(c.layoutMode!=='NONE')auto++;else none++}
  const isT=k.tag==='#text'||c.type==='TEXT';const m=Math.max(Math.abs(dx),Math.abs(dy),isT?0:Math.abs(dw),isT?0:Math.abs(dh));if(m>1)dev.push((k.cls||k.tag)+(k.text?' "'+k.text.slice(0,8)+'"':'')+' dx'+dx.toFixed(1)+' dy'+dy.toFixed(1)+' dw'+dw.toFixed(1)+' dh'+dh.toFixed(1));await chk(k,ex,ey)}}
await chk(TREE,0,0);
return {pageId:page.id,rootId:root.id,nodes:cnt,autoLayoutFrames:auto,plainFrames:none,over1px:dev.length,dev:dev.slice(0,40),log};
