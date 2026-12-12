/* HUD source master specimens. All interactions are local fixture states. */
'use strict';
const g2Hud=[];
const hudRoot=document.getElementById('hud-matrix');
function hudGroup(title){const n=document.createElement('section');n.className='hud-examples';const h=document.createElement('h3');h.textContent=title;n.append(h);hudRoot.append(n);return n}
function hudExample(parent,label,el){const w=document.createElement('div');w.className='hud-example';const s=document.createElement('small');s.textContent=label;w.append(s,el);parent.append(w)}
function hudButton(cls){const b=document.createElement('button');b.type='button';b.className=cls;return b}
function hudItem(label,icon,state,forced=true){const b=hudButton('cine-hud-item');if(forced)b.dataset.previewState=state;b.setAttribute('aria-pressed',String(state==='active'));b.append(g2HudGlyph(icon),document.createTextNode(label));return b}
let hudGroupEl=hudGroup('Dock · 1');
const dock=document.createElement('div');dock.className='cine-hud-dock';
['가방','수집함','상영작','캐릭터','카메라'].forEach((s,i)=>dock.append(hudItem(s,['bag','item2','item3','item4','item5'][i],'default')));
hudExample(hudGroupEl,'Default',dock);g2Hud.push({kind:'dock',el:dock});
hudGroupEl=hudGroup('Item · 3');
for(const state of ['default','hover','active']){const b=hudItem('가방',state==='active'?'bagActive':'bag',state);hudExample(hudGroupEl,state,b);g2Hud.push({kind:'item',el:b,state})}
function hudChannel(open){const b=hudButton('cine-hud-channel');b.setAttribute('aria-expanded',String(open));b.append(document.createTextNode('로비 01'),g2HudGlyph(open?'chevronOpen':'chevron'));return b}
function hudOption(label,count,state){const b=hudButton('cine-hud-option');b.dataset.previewState=state;b.setAttribute('aria-pressed',String(state==='selected'));if(state==='selected')b.setAttribute('aria-selected','true');const title=document.createElement('span');title.textContent=label;const num=document.createElement('span');num.className='cine-hud-option__count';num.textContent=count;b.append(title,num);return b}
hudGroupEl=hudGroup('Channel · 2');
for(const open of [false,true]){const b=hudChannel(open);hudExample(hudGroupEl,open?'Open':'Closed',b);g2Hud.push({kind:'channel',el:b,open})}
hudGroupEl=hudGroup('Channel option · 3');
for(const state of ['default','hover','selected']){const b=hudOption('로비 01','1명',state);b.style.width='136px';hudExample(hudGroupEl,state,b);g2Hud.push({kind:'option',el:b,state})}
hudGroupEl=hudGroup('Channel dropdown · 1');
const drop=document.createElement('div');drop.className='cine-hud-dropdown';for(let i=1;i<=5;i++)drop.append(hudOption('로비 0'+i,i===1?'1명':'—',i===1?'selected':'default'));hudExample(hudGroupEl,'Five options',drop);g2Hud.push({kind:'dropdown',el:drop});
hudGroupEl=hudGroup('HUD action · 8');/* 12/11: HUD Action 은 Medium 단일(Small 변형 삭제 — Figma 507:960) */
for(const size of ['medium'])for(const style of ['liquid','emphasis'])for(const state of ['default','hover','pressed','disabled']){const b=hudButton('cine-hud-action');Object.assign(b.dataset,{size,style,previewState:state});b.disabled=state==='disabled';b.textContent='선물주기';hudExample(hudGroupEl,[size,style,state].join(' / '),b);g2Hud.push({kind:'action',el:b,size,style,state})}
hudGroupEl=hudGroup('실제 조작 · 열기 / 닫기 / 액션');
const liveChannel=hudChannel(false),liveDrop=document.createElement('div');liveDrop.className='cine-hud-dropdown';liveDrop.id='g2-live-channel-options';liveDrop.hidden=true;liveChannel.setAttribute('aria-controls',liveDrop.id);
liveDrop.style.display='none';liveChannel.addEventListener('click',()=>{const open=liveChannel.getAttribute('aria-expanded')!=='true';liveChannel.setAttribute('aria-expanded',String(open));liveChannel.querySelector('svg').replaceWith(g2HudGlyph(open?'chevronOpen':'chevron'));liveDrop.hidden=!open;liveDrop.style.display=open?'flex':'none'});
for(let i=1;i<=5;i++){const b=hudOption('로비 0'+i,i===1?'1명':'—','default');delete b.dataset.previewState;b.addEventListener('click',()=>{liveChannel.firstChild.nodeValue='로비 0'+i;liveChannel.click();document.getElementById('hud-action-result').textContent='로비 0'+i+' 선택 (검수용)';liveChannel.focus()});liveDrop.append(b)}liveDrop.addEventListener('keydown',e=>{if(e.key==='Escape'){liveChannel.click();liveChannel.focus()}});
const liveAction=hudButton('cine-hud-action');Object.assign(liveAction.dataset,{size:'medium',style:'liquid'});liveAction.append(g2HudGlyph('external'),document.createTextNode('영화관람'));liveAction.addEventListener('click',()=>document.getElementById('hud-action-result').textContent='영화관람 실행 (검수용)');
hudGroupEl.append(liveChannel,liveDrop,liveAction);
function g2CheckHud(issues){const eq=(k,a,b)=>{if(a!==b)issues.push(k+': '+a+' ≠ '+b)};const col=(k,a,b)=>eq(k,normalizeColor(a),normalizeColor(b));for(const [i,s] of g2Hud.entries()){const k='hud/'+s.kind+'/'+i,e=s.el,c=getComputedStyle(e),r=e.getBoundingClientRect();
 if(s.kind==='dock'){eq(k+' height',r.height,64);eq(k+' children',e.children.length,5);eq(k+' gap',parseFloat(c.gap),4);eq(k+' padding',parseFloat(c.paddingLeft),4);if(r.width===376)for(const b of e.children)eq(k+' child width',b.getBoundingClientRect().width,70);}
 if(s.kind==='item'){eq(k+' width',r.width,70);eq(k+' height',r.height,54);eq(k+' icon',e.querySelector('svg').getBoundingClientRect().width,18);col(k+' background',c.backgroundColor,s.state==='active'?'#f5ebdf':s.state==='hover'?'#f5ebdf1f':'transparent');}
 if(s.kind==='channel'){eq(k+' height',r.height,36);eq(k+' width',r.width,112);eq(k+' chevron',e.querySelector('svg').getBoundingClientRect().width,14);eq(k+' expanded',e.getAttribute('aria-expanded'),String(s.open));}
 if(s.kind==='option'){eq(k+' height',r.height,40);col(k+' surface',c.backgroundColor,s.state==='selected'?'rgba(245,235,223,.1411764705882353)':s.state==='hover'?'#f5ebdf1f':'transparent');}
 if(s.kind==='dropdown'){eq(k+' width',r.width,144);eq(k+' height',r.height,210);eq(k+' children',e.children.length,5);}
 if(s.kind==='action'){eq(k+' label',e.textContent,'선물주기');eq(k+' height',r.height,42);eq(k+' font',parseFloat(c.fontSize),15);eq(k+' disabled',e.disabled,s.state==='disabled');eq(k+' opacity',Number(c.opacity),s.state==='disabled'?.38:1);const expected=s.state==='hover'?(s.style==='liquid'?'#f5ebdf1f':'rgba(84,41,50,.06)'):s.state==='pressed'?(s.style==='liquid'?'#f5ebdf33':'rgba(84,41,50,.12)'):'transparent';col(k+' overlay',c.getPropertyValue('--hud-overlay').trim(),expected);}
 if(s.kind==='dock'||s.kind==='channel'||s.kind==='dropdown'||s.kind==='action'&&s.style==='liquid'){eq(k+' blur',c.backdropFilter||c.webkitBackdropFilter,'blur(9px)');if(c.boxShadow==='none')issues.push(k+' missing glass shadow')}
 if(r.right>innerWidth)issues.push(k+' page overflow');
 }eq('hud variants',g2Hud.length,18);}
