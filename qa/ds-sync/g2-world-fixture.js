/* World/feedback and editor specimen matrix. No runtime mutations. */
'use strict';
const g2World=[];
const g2CheckWorld=(()=>{
const worldRoot=document.getElementById('world-matrix');
function worldEl(tag,cls,str){const e=document.createElement(tag);e.className=cls;if(str!==undefined)e.textContent=str;return e}
function worldButton(cls,str){const e=worldEl('button',cls,str);e.type='button';return e}
function worldGroup(title){const g=worldEl('section','world-examples');g.append(worldEl('h3','',title));worldRoot.append(g);return g}
function worldSample(group,title,el,full=false){const w=worldEl('div','world-example');if(full)w.classList.add('world-wide');w.append(worldEl('small','',title),el);group.append(w)}
function worldAction(message){document.getElementById('world-action-result').textContent=message+' (검수용, 실제 데이터 변경 없음)'}
let worldGroupEl=worldGroup('Overlay · 1');
const overlay=worldEl('div','cine-overlay'),stack=worldEl('div','cine-overlay__stack'),art=worldEl('div','cine-overlay__art');
const chocolate=worldEl('img','');chocolate.src='../../qa95_assets/snack/opening-chocolate.webp';chocolate.alt='첫 방문 기념 초콜릿';art.append(chocolate);
const copy=worldEl('div','cine-overlay__copy');copy.append(worldEl('p','cine-overlay__item','첫 방문 기념 초콜릿'),worldEl('p','cine-overlay__caption','상세 설명'));
const actions=worldEl('div','cine-overlay__actions');for(const str of ['닫기','가방에 넣기']){const b=worldButton('cine-btn');Object.assign(b.dataset,{size:'medium',shape:'pill',style:'outline'});b.append(worldEl('span','cine-btn__label',str));b.addEventListener('click',()=>worldAction(str));actions.append(b)}
const copyWrap=worldEl('div','cine-overlay__copy-wrap');copyWrap.append(copy);stack.append(worldEl('p','cine-overlay__title','수집품을 받았어요'),art,copyWrap,actions);overlay.append(stack);worldSample(worldGroupEl,'Default',overlay,true);g2World.push({kind:'overlay',el:overlay,img:chocolate});
worldGroupEl=worldGroup('NPC choice · 5');
function npcChoice(text,role,state){const b=worldButton('cine-npc-choice',text);b.dataset.role=role;if(state)b.dataset.previewState=state;b.addEventListener('click',()=>worldAction(text));return b}
for(const role of ['standard','farewell'])for(const state of ['default','hover']){const b=npcChoice('꽃을 사고 싶어요',role,state);b.style.width='138px';worldSample(worldGroupEl,role+' / '+state,b);g2World.push({kind:'npc',el:b,role,state})}
const npcMenu=worldEl('div','cine-npc-menu');['꽃을 사고 싶어요','더 들려주세요','선물이 있어요','다음에 봐요'].forEach((str,i)=>npcMenu.append(npcChoice(str,i===3?'farewell':'standard')));worldSample(worldGroupEl,'Choice menu',npcMenu);g2World.push({kind:'npcMenu',el:npcMenu});
worldGroupEl=worldGroup('Character · 3');
const badge=()=>worldEl('span','cine-self-badge','나');
const plate=worldEl('div','cine-nameplate');plate.append(badge(),document.createTextNode('올드보이'));worldSample(worldGroupEl,'Nameplate',plate);g2World.push({kind:'plate',el:plate});
const self=badge();worldSample(worldGroupEl,'Self badge',self);g2World.push({kind:'self',el:self});
const speech=worldEl('div','cine-speech','오늘도 영화 보러 오셨군요.');worldSample(worldGroupEl,'Speech bubble',speech);g2World.push({kind:'speech',el:speech});
worldGroupEl=worldGroup('Tooltip · 1');
const tooltip=worldEl('div','cine-tooltip','로비음악 끄기');tooltip.setAttribute('role','tooltip');worldSample(worldGroupEl,'Label',tooltip);g2World.push({kind:'tooltip',el:tooltip});
worldGroupEl=worldGroup('Notification · 6');
const toast=worldEl('div','cine-notice-toast');toast.append(worldEl('span','cine-notice-toast__text','👜  가방에 넣었어요'));worldSample(worldGroupEl,'Toast',toast);g2World.push({kind:'toast',el:toast});
const guide=worldEl('div','cine-guide');guide.append(g2WorldGlyph('guide'),worldEl('span','','의상과 닉네임을 바꿀 수 있어요'));worldSample(worldGroupEl,'Guide',guide);g2World.push({kind:'guide',el:guide});
function giftControl(kind){const b=worldButton('cine-gift-control');b.dataset.kind=kind;if(kind==='dismiss'){b.setAttribute('aria-label','선물 알림 닫기');b.append(g2WorldGlyph('giftClose'));}else b.textContent='확인';b.addEventListener('click',()=>worldAction(kind==='dismiss'?'알림 닫기':'선물 확인'));return b}
function giftBody(){const e=worldEl('div','cine-gift-body');e.append(worldEl('span','cine-gift-body__text','🎁  선물이 도착했어요'),giftControl('action'),giftControl('dismiss'));return e}
const gift=worldEl('div','cine-gift');gift.append(giftBody());worldSample(worldGroupEl,'First visit gift',gift);g2World.push({kind:'gift',el:gift});
for(const kind of ['action','dismiss']){const b=giftControl(kind);worldSample(worldGroupEl,kind,b);g2World.push({kind:'control',el:b,type:kind})}
const standalone=giftBody();worldSample(worldGroupEl,'Gift body',standalone);g2World.push({kind:'giftBody',el:standalone});
worldGroupEl=worldGroup('Editor chip / palette · 4');
function editorChip(item){const b=worldButton('cine-editor-chip');b.dataset.kind=item.color?'color':'none';b.setAttribute('aria-label',item.label);b.setAttribute('aria-pressed','false');const sw=worldEl('span','cine-editor-chip__swatch');if(item.color)sw.style.setProperty('--chip-color',item.color);else sw.append(g2WorldGlyph('editorNone'));b.append(sw);b.addEventListener('click',()=>{if(b.parentElement?.classList.contains('cine-editor-palette'))for(const peer of b.parentElement.children)peer.setAttribute('aria-pressed',String(peer===b));else b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));worldAction(item.label)});return b}
for(const item of [{label:'Color',color:'#f5ebdf'},{label:'None',color:null}]){const el=editorChip(item);worldSample(worldGroupEl,item.label,el);g2World.push({kind:'chip',el,item})}
for(const [i,items] of G2_EDITOR_PALETTES.entries()){const pal=worldEl('div','cine-editor-palette');for(const item of items)pal.append(editorChip(item));worldSample(worldGroupEl,i?'Pattern · Figma reference swatches only':'Color',pal,true);g2World.push({kind:'palette',el:pal,items})}
function g2CheckWorld(issues){
 const eq=(k,a,b)=>{if(a!==b)issues.push(k+': '+a+' ≠ '+b)},near=(k,a,b,tol=.02)=>{if(Math.abs(a-b)>tol)issues.push(k+': '+a+' ≠ '+b)};
 const col=(k,a,b)=>eq(k,normalizeColor(a),normalizeColor(b));
 for(const [i,s] of g2World.entries()){const k='world/'+s.kind+'/'+i,e=s.el,c=getComputedStyle(e),r=e.getBoundingClientRect();
 if(s.kind==='overlay'){const a=e.querySelector('.cine-overlay__art').getBoundingClientRect();near(k+' square',a.width,a.height);const wrap=e.querySelector('.cine-overlay__copy-wrap').getBoundingClientRect(),cap=e.querySelector('.cine-overlay__copy').getBoundingClientRect();if(cap.width>wrap.width+.05||cap.left<wrap.left-.05||cap.right>wrap.right+.05)issues.push(k+' caption overflow');if(a.width===400)near(k+' stack height',e.querySelector('.cine-overlay__stack').getBoundingClientRect().height,593);eq(k+' blur',getComputedStyle(e,'::before').backdropFilter,'blur(2.5px)');if(!s.img.complete||!s.img.naturalWidth)issues.push(k+' chocolate artwork unavailable');}
 if(s.kind==='npc'){eq(k+' height',r.height,32);eq(k+' radius',parseFloat(c.borderTopLeftRadius),8);col(k+' bg',c.backgroundColor,s.state==='hover'?'rgba(245,235,223,.12)':'transparent');col(k+' ink',c.color,s.role==='farewell'?'rgba(245,235,223,.65)':'#f5ebdf');}
 if(s.kind==='npcMenu'){eq(k+' height',r.height,142);eq(k+' width',r.width,150);eq(k+' children',e.children.length,4);eq(k+' blur',c.backdropFilter,'blur(9px)')}
 if(s.kind==='plate')eq(k+' height',r.height,27);
 if(s.kind==='self'){eq(k+' width',r.width,19);eq(k+' height',r.height,19)}
 if(s.kind==='speech'){eq(k+' height',r.height,42);eq(k+' radius',parseFloat(c.borderTopLeftRadius),11);col(k+' color',c.color,'#2a1418')}
 if(s.kind==='tooltip'){eq(k+' height',r.height,32);col(k+' background',c.backgroundColor,'#141414')}
 if(s.kind==='toast'){eq(k+' height',r.height,44);col(k+' background',c.backgroundColor,'#fff');eq(k+' font',parseFloat(c.fontSize),16);const text=e.firstElementChild.getBoundingClientRect();near(k+' source text height',text.height,24);near(k+' source text top',text.top-r.top,10);near(k+' source text left',text.left-r.left,20);const clone=e.cloneNode(true);clone.style.position='absolute';clone.style.visibility='hidden';e.parentElement.append(clone);try{clone.firstElementChild.append(document.createElement('br'),document.createTextNode('보관함에서 확인하세요'));near(k+' two-line text height',clone.firstElementChild.getBoundingClientRect().height,48);near(k+' two-line toast height',clone.getBoundingClientRect().height,68);clone.firstElementChild.replaceChildren(document.createTextNode('👜  가방에 넣었어요'));clone.style.paddingBlock='12px';near(k+' negative control nominal padding height',clone.getBoundingClientRect().height,48)}finally{clone.remove()}}
 if(s.kind==='guide'){eq(k+' height',r.height,47);eq(k+' width',r.width,190)}
 if(s.kind==='gift')near(k+' height',r.height,51.8);
 if(s.kind==='giftBody'){eq(k+' height',r.height,42);col(k+' background',c.backgroundColor,'#f0d5d6')}
 if(s.kind==='control'){eq(k+' width',r.width,s.type==='action'?36:28);eq(k+' height',r.height,36)}
 if(s.kind==='chip'){eq(k+' width',r.width,44);eq(k+' height',r.height,44);const sw=e.firstChild.getBoundingClientRect();eq(k+' swatch width',sw.width,36);eq(k+' swatch height',sw.height,36)}
 if(s.kind==='palette'){eq(k+' count',e.children.length,s.items.length);eq(k+' gap',parseFloat(c.gap),matchMedia('(max-width:480px)').matches?4:5);if(r.width===490)eq(k+' source height',r.height,191);for(const b of e.children)eq(k+' chip height',b.getBoundingClientRect().height,44)}
 if(r.right>innerWidth)issues.push(k+' page overflow');
 }eq('world/editor variants',g2World.length,20);
}

return g2CheckWorld;
})();
