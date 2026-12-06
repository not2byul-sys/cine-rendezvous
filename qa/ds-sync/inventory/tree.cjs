/* 게임 창 하나를 피그마 변환용 트리(JSON)로 떠낸다. 사용: node tree.cjs <pc|mobile> <이름> */
const fs=require('fs'),path=require('path');const L=require('./lib.cjs');
const SCREENS={bag_snack:{open:async p=>{await p.evaluate(()=>UI545.inv.open('bag'));await p.waitForTimeout(700)},root:'.vc-modal'}};
function grab(sel){
 const px=v=>Math.round(parseFloat(v)*100)/100||0;
 const walk=(e,pr)=>{const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return null;const r=e.getBoundingClientRect();if(r.width<0.5||r.height<0.5)return null;
  const tag=e.tagName.toLowerCase();const n={tag,cls:(typeof e.className==='string'?e.className:'').trim().split(/\s+/).filter(Boolean).slice(0,4).join(' '),x:px(r.left-pr.left),y:px(r.top-pr.top),w:px(r.width),h:px(r.height),
   d:cs.display,pos:cs.position,fd:cs.flexDirection,jc:cs.justifyContent,ai:cs.alignItems,fw:cs.flexWrap,gap:[px(cs.rowGap),px(cs.columnGap)],gtc:cs.display.includes('grid')?cs.gridTemplateColumns:'',
   p:[px(cs.paddingTop),px(cs.paddingRight),px(cs.paddingBottom),px(cs.paddingLeft)],bw:px(cs.borderTopWidth),bc:cs.borderTopColor,bs:cs.borderTopStyle,bbw:px(cs.borderBottomWidth),
   rad:[px(cs.borderTopLeftRadius),px(cs.borderTopRightRadius),px(cs.borderBottomRightRadius),px(cs.borderBottomLeftRadius)],bg:cs.backgroundColor,bgi:cs.backgroundImage==='none'?'':cs.backgroundImage.slice(0,60),
   op:px(cs.opacity),sh:cs.boxShadow==='none'?'':cs.boxShadow,ov:cs.overflowY,fg:px(cs.flexGrow)};
  if(tag==='svg'){n.svg=e.outerHTML.replace(/currentColor/g,cs.color);n.color=cs.color;return n}
  if(tag==='img'||tag==='canvas'){n.img=(e.currentSrc||e.src||'canvas').split('/').slice(-2).join('/');n.fit=cs.objectFit;return n}
  const kids=[...e.childNodes];const texts=kids.filter(k=>k.nodeType===3&&k.textContent.trim());const els=kids.filter(k=>k.nodeType===1);
  const T={ff:cs.fontFamily.split(',')[0].replace(/["']/g,''),fs:px(cs.fontSize),fwt:+cs.fontWeight,lh:cs.lineHeight==='normal'?0:px(cs.lineHeight),ls:cs.letterSpacing==='normal'?0:px(cs.letterSpacing),color:cs.color,ta:cs.textAlign,ws:cs.whiteSpace};
  if(texts.length&&!els.length){n.text=e.textContent.trim().replace(/\s+/g,' ');n.t=T;const rg=document.createRange();rg.selectNodeContents(e);const tr=rg.getBoundingClientRect();n.tr=[px(tr.left-r.left),px(tr.top-r.top),px(tr.width),px(tr.height)];return n}
  n.kids=[];for(const k of kids){if(k.nodeType===3&&k.textContent.trim()){const rg=document.createRange();rg.selectNodeContents(k);const tr=rg.getBoundingClientRect();n.kids.push({tag:'#text',text:k.textContent.trim().replace(/\s+/g,' '),t:T,x:px(tr.left-r.left),y:px(tr.top-r.top),w:px(tr.width),h:px(tr.height)})}else if(k.nodeType===1){const c=walk(k,r);if(c)n.kids.push(c)}}
  return n};
 const root=[...document.querySelectorAll(sel)].find(r=>r.getBoundingClientRect().width>1);const r=root.getBoundingClientRect();const t=walk(root,r);t.x=0;t.y=0;return t}
(async()=>{const dev=process.argv[2]||'pc',name=process.argv[3]||'bag_snack';const S=SCREENS[name];
 const s=await L.start(dev,L.seeded),p=s.p;await L.enter(p,s.base);await p.evaluate(()=>{try{R.render=function(){}}catch(e){}});
 await p.evaluate(()=>{['americano','croi','rose1','glacier','rivoli'].forEach(k=>HELD.push({k}));HELD.push({k:'croi'})});
 await S.open(p);const t=await p.evaluate(grab,S.root);fs.mkdirSync(path.join(__dirname,'snap',dev),{recursive:true});
 fs.writeFileSync(path.join(__dirname,'snap',dev,name+'.tree.json'),JSON.stringify(t));
 const pr=(n,d)=>{console.log(' '.repeat(d)+n.tag+(n.cls?'.'+n.cls.replace(/ /g,'.'):'')+' '+[n.x,n.y,n.w,n.h].join(',')+' '+(n.d||'')+(n.d&&n.d.includes('flex')?'/'+n.fd+'/gap'+n.gap:'')+(n.gtc?' ['+n.gtc+']':'')+(n.p&&n.p.some(v=>v)?' p'+n.p:'')+(n.text?' "'+n.text.slice(0,20)+'" '+(n.t?n.t.fs+'/'+n.t.fwt:''):'')+(n.img?' img:'+n.img:''));(n.kids||[]).forEach(k=>pr(k,d+1))};pr(t,0);
 console.log('bytes',JSON.stringify(t).length);await s.close()})().catch(e=>{console.error(e);process.exit(1)});
