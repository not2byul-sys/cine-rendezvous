/* Isolated 14 selection specimens. All values and counts come from source masters. */
'use strict';
const g2Selection=[];
const g2SelectionRoot=document.getElementById('selection-matrix');
function selGroup(title){const group=document.createElement('section');group.className='selection-group';const h=document.createElement('h3');h.textContent=title;group.append(h);g2SelectionRoot.append(group);return group}
function selButton(cls,label){const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;return b}
function selLabel(group,b,label,klass='selection-specimen'){const wrap=document.createElement('div');wrap.className=klass;const s=document.createElement('small');s.textContent=label;wrap.append(s,b);group.append(wrap)}
let group=selGroup('Chip · 2');
for(const selected of [false,true]){const b=selButton('cine-chip','상의');b.style.width='66px';b.setAttribute('aria-pressed',String(selected));selLabel(group,b,selected?'Selected':'Default');g2Selection.push({kind:'chip',b,selected});}
group=selGroup('Tab · 6');
function selTab(type,tone,selected,label){const b=selButton('cine-tab',label);b.dataset.type=type;if(type==='underline'){const span=document.createElement('span');span.className='cine-tab__label';span.textContent=label;b.replaceChildren(span)}b.dataset.tone=tone;b.setAttribute('aria-selected',String(selected));b.setAttribute('role','tab');return b}
for(const [type,tone] of [['pill','standard'],['pill','muted'],['underline','standard']])for(const selected of [false,true]){const b=selTab(type,tone,selected,type==='pill'?'간식':'소문');const wrap=document.createElement('div');wrap.setAttribute('role','tablist');wrap.style.width='100px';wrap.style.display='flex';wrap.append(b);selLabel(group,wrap,type+' / '+tone+' / '+(selected?'Selected':'Default'));g2Selection.push({kind:'tab',b,type,tone,selected});}
group=selGroup('Tabs · 7');
for(const count of [3,4])for(let active=0;active<count;active++){const bar=document.createElement('div');bar.className='cine-tabs';bar.setAttribute('role','tablist');for(let i=0;i<count;i++)bar.append(selTab('pill','standard',i===active,['간식','소품','사진','티켓'][i]));selLabel(group,bar,count+' / '+(active+1),'selection-wide');g2Selection.push({kind:'tabs',b:bar,count,active});}
group=selGroup('Row / Choice · 3');
for(const state of ['default','wrong','correct']){const b=selButton('cine-choice-row','');b.dataset.state=state;const letter=document.createElement('span');letter.className='cine-choice-row__letter';letter.textContent='A';const label=document.createElement('span');label.className='cine-choice-row__label';label.textContent='보기';b.append(letter,label);selLabel(group,b,state,'selection-row');g2Selection.push({kind:'choice',b,state});}
group=selGroup('Seat cell · 3');
for(const state of ['empty','taken','mine']){const b=selButton('cine-seat-cell','A1');b.dataset.state=state;b.disabled=state==='taken';b.setAttribute('aria-label','A1 '+state);selLabel(group,b,state);g2Selection.push({kind:'seat',b,state});}
group=selGroup('실제 조작 · 선택과 키보드');
const liveChip=selButton('cine-chip','상의');liveChip.setAttribute('aria-pressed','false');liveChip.addEventListener('click',()=>liveChip.setAttribute('aria-pressed',String(liveChip.getAttribute('aria-pressed')!=='true')));group.append(liveChip);
const liveTabs=document.createElement('div');liveTabs.className='cine-tabs';liveTabs.setAttribute('role','tablist');liveTabs.setAttribute('aria-label','검수용 탭');const panel=document.createElement('div');panel.id='selection-live-panel';panel.setAttribute('role','tabpanel');const liveList=['간식','소품','사진'].map((name,i)=>{const b=selTab('pill','standard',i===0,name);b.id='selection-live-tab-'+i;b.setAttribute('aria-controls',panel.id);liveTabs.append(b);return b});
function liveSelect(index,focus=false){liveList.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1});panel.textContent=liveList[index].textContent+' 선택됨';panel.setAttribute('aria-labelledby',liveList[index].id);if(focus)liveList[index].focus()}
liveList.forEach((b,i)=>{b.addEventListener('click',()=>liveSelect(i));b.addEventListener('keydown',e=>{const keys={ArrowRight:(i+1)%liveList.length,ArrowLeft:(i+liveList.length-1)%liveList.length,Home:0,End:liveList.length-1};if(Object.hasOwn(keys,e.key)){e.preventDefault();liveSelect(keys[e.key],true)}})});liveSelect(0);group.append(liveTabs,panel);
function g2CheckSelection(issues){
 const eq=(k,a,b)=>{if(a!==b)issues.push(k+': '+a+' ≠ '+b)};
 const col=(k,a,b)=>eq(k,normalizeColor(a),normalizeColor(b));
 for(const [i,s] of g2Selection.entries()){
  const k='selection/'+s.kind+'/'+i,b=s.b,c=getComputedStyle(b),r=b.getBoundingClientRect();
  if(s.kind==='chip'){eq(k+' height',r.height,36);eq(k+' width',r.width,66);eq(k+' radius',parseFloat(c.borderTopLeftRadius),999);col(k+' stroke',c.borderColor,s.selected?'#f5ebdf':'rgba(245,235,223,.2196078431372549)');eq(k+' weight',Number(c.fontWeight),s.selected?600:500);}
  if(s.kind==='tab'){eq(k+' height',r.height,s.type==='underline'?39:36);eq(k+' width',r.width,100);eq(k+' weight',Number(c.fontWeight),600);col(k+' ink',c.color,s.type==='underline'?(s.selected?'#f5ebdf':'#e5d7c6'):(s.selected?'#281219':s.tone==='muted'?'#e5d7c6':'#f6f0ea'));col(k+' bg',c.backgroundColor,s.type==='pill'&&s.selected?'#f5ebdf':'transparent');if(s.type==='underline')col(k+' underline',c.borderBottomColor,s.selected?'#f5ebdf':'transparent');}
  if(s.kind==='tabs'){eq(k+' height',r.height,44);eq(k+' count',b.children.length,s.count);eq(k+' selected',Array.from(b.children).findIndex(x=>x.getAttribute('aria-selected')==='true'),s.active);eq(k+' gap',parseFloat(c.gap),4);eq(k+' padding',parseFloat(c.paddingLeft),4);col(k+' bg',c.backgroundColor,'#39252c');const widths=Array.from(b.children).map(x=>x.getBoundingClientRect().width);if(Math.max(...widths)-Math.min(...widths)>1/64)issues.push(k+' unequal fill widths');}
  if(s.kind==='choice'){eq(k+' height',r.height,48);eq(k+' radius',parseFloat(c.borderTopLeftRadius),12);col(k+' ink',c.color,s.state==='wrong'?'rgb(94% 40% 36%)':s.state==='correct'?'#542932':'#e5d7c6');col(k+' bg',c.backgroundColor,s.state==='correct'?'#f5ebdf':'transparent');}
  if(s.kind==='seat'){eq(k+' height',r.height,24);eq(k+' width',r.width,36);eq(k+' disabled',b.disabled,s.state==='taken');col(k+' bg',c.backgroundColor,({empty:'#493238',taken:'#382a2d',mine:'#f3e4c4'})[s.state]);col(k+' stroke',c.borderColor,s.state==='taken'?'transparent':s.state==='mine'?'#1d0d12':'rgba(245,235,223,.3)');}
  if(r.right>innerWidth)issues.push(k+' overflow');
 }
 eq('selection variants',g2Selection.length,21);
}
