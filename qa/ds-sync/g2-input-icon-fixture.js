/* G2 Input/Icon matrix. Imported by the same isolated Button fixture. */
'use strict';
const g2Inputs=[],g2Icons=[];
const sectionInputs=document.getElementById('input-matrix');
function addInput(state){
 const wrap=document.createElement('div');wrap.className='field-example';
 const label=document.createElement('label');const id='g2-input-'+state;label.htmlFor=id;label.textContent=state;
 const el=document.createElement('input');el.type='text';el.id=id;el.className='cine-input';el.placeholder='입력';
 if(state!=='error')el.dataset.previewState=state;
 if(state==='error')el.setAttribute('aria-invalid','true');
 wrap.append(label,el);sectionInputs.append(wrap);g2Inputs.push({el,state,type:'text'});
}
for(const state of ['default','focus','error'])addInput(state);
const nameWrap=document.createElement('div');nameWrap.className='field-example name-example';const nameLabel=document.createElement('span');nameLabel.textContent='Name field · Default';
const name=document.createElement('div');name.className='cine-name-field';
const nameValue=document.createElement('span');nameValue.className='cine-name-field__value';nameValue.textContent='올드보이';
const edit=document.createElement('button');edit.type='button';edit.className='cine-name-field__edit';edit.setAttribute('aria-label','이름 수정');edit.append(g2Icon('pencil'));
edit.addEventListener('click',()=>{document.getElementById('field-action').textContent='이름 수정 요청 (서비스 연결 없음)';});
name.append(nameValue,edit);nameWrap.append(nameLabel,name);sectionInputs.append(nameWrap);g2Inputs.push({el:name,state:'default',type:'name'});
const areaWrap=document.createElement('div');areaWrap.className='field-example area-example';const areaLabel=document.createElement('label');areaLabel.htmlFor='g2-area';areaLabel.textContent='Text area · Default';
const area=document.createElement('textarea');area.id='g2-area';area.className='cine-input';area.placeholder='아이디를 입력하세요';area.dataset.previewState='default';areaWrap.append(areaLabel,area);sectionInputs.append(areaWrap);g2Inputs.push({el:area,state:'default',type:'area'});
const iconMatrix=document.getElementById('icon-matrix');
let iconClicks=0;
function iconButton(style,size,state,forced=true){
 const b=document.createElement('button');b.type='button';b.className='cine-icon-btn';Object.assign(b.dataset,{style,size});
 if(forced)b.dataset.previewState=state;b.disabled=state==='disabled';
 b.setAttribute('aria-label',({glass:'설정',plain:'닫기',danger:'삭제'})[style]);b.append(g2Icon(style));
 b.addEventListener('click',()=>{document.getElementById('icon-action').textContent='활성 아이콘 실행 '+(++iconClicks)+'회';});return b;
}
for(const [style,size] of [['glass',36],['glass',34],['glass',32],['plain',32],['danger',32]]){
 const row=document.createElement('div');row.className='icon-example';
 const heading=document.createElement('strong');heading.textContent=style+' / '+size;row.append(heading);
 for(const state of ['default','hover','disabled']){
  const cell=document.createElement('span');cell.className='icon-cell';const b=iconButton(style,size,state);const label=document.createElement('small');label.textContent=state;cell.append(b,label);row.append(cell);g2Icons.push({b,style,size,state});
 }iconMatrix.append(row);
}
const actual=document.getElementById('icon-live');actual.append(iconButton('glass',36,'default',false),iconButton('plain',32,'default',false),iconButton('danger',32,'default',false),iconButton('glass',36,'disabled',false));
const hit=document.createElement('button');hit.type='button';hit.className='cine-icon-hit';hit.setAttribute('aria-label','삭제 44px 터치 영역');
const visual=document.createElement('span');visual.className='cine-icon-btn';Object.assign(visual.dataset,{style:'danger',size:'32'});visual.append(g2Icon('danger'));hit.append(visual);actual.append(hit);
hit.addEventListener('click',()=>{document.getElementById('icon-action').textContent='활성 아이콘 실행 '+(++iconClicks)+'회';});
function g2CheckExtra(issues){
 const eq=(k,a,b)=>{if(a!==b)issues.push(k+': '+a+' ≠ '+b);};
 const col=(k,a,b)=>eq(k,normalizeColor(a),normalizeColor(b));
 const dims=(el,w,h,k)=>{const r=el.getBoundingClientRect();if(w!==null)eq(k+' width',r.width,w);eq(k+' height',r.height,h);};
 for(const {el,state,type} of g2Inputs){
  const k='input/'+type+'/'+state,c=getComputedStyle(el),isName=type==='name';
  dims(el,null,type==='area'?100:48,k);
  eq(k+' radius',parseFloat(c.borderTopLeftRadius),12);
  eq(k+' font-size',parseFloat(c.fontSize),14);
  eq(k+' weight',parseFloat(c.fontWeight),isName?600:400);
  eq(k+' line',parseFloat(c.lineHeight),isName?21:20);
  eq(k+' tracking',parseFloat(c.letterSpacing),-.28);
  eq(k+' padding left',parseFloat(c.paddingLeft),isName?10:12);
  eq(k+' padding top',parseFloat(c.paddingTop),type==='area'?12:0);
  eq(k+' stroke',parseFloat(c.borderLeftWidth),1);
  col(k+' stroke color',c.borderLeftColor,isName?'rgba(245,235,223,.3)':state==='focus'?'#f5ebdf':state==='error'?'rgb(94% 40% 36%)':'rgba(245,235,223,.3019607843)');
  if(!isName)col(k+' placeholder',getComputedStyle(el,'::placeholder').color,state==='default'?'#b8a5a9':'#e5d7c6');
  else{col(k+' text',c.color,'#f6f0ea');dims(edit,42,46,k+' edit');dims(edit.querySelector('svg'),16,16,k+' pencil');}
  if(el.getBoundingClientRect().right>innerWidth)issues.push(k+' horizontal overflow');
 }
 for(const {b,style,size,state} of g2Icons){
  const k='icon/'+style+'/'+size+'/'+state,c=getComputedStyle(b);
  dims(b,size,size,k);dims(b.querySelector('svg'),style==='plain'?22:style==='danger'?16:18,style==='plain'?22:style==='danger'?16:18,k+' glyph');
  eq(k+' radius',parseFloat(c.borderTopLeftRadius),style==='plain'?12:999);
  eq(k+' opacity',parseFloat(c.opacity),state==='disabled'?.38:style==='danger'&&state==='hover'?.85:1);
  eq(k+' disabled',b.disabled,state==='disabled');
  eq(k+' stroke width',parseFloat(c.borderLeftWidth),style==='plain'?0:1);
  col(k+' bg',c.backgroundColor,style==='glass'?'rgba(46,26,32,.42)':style==='danger'?'rgba(40,18,25,.7)':'transparent');
  col(k+' overlay',c.getPropertyValue('--ib-overlay').trim(),state==='hover'&&style!=='danger'?'rgba(245,235,223,.1215686275)':'transparent');
  if(style!=='plain')col(k+' stroke',c.borderLeftColor,style==='glass'?'rgba(255,255,255,.18)':'rgba(245,235,223,.5)');
  eq(k+' backdrop',c.backdropFilter||c.webkitBackdropFilter,style==='glass'?'blur(18px)':'none');
  if(style==='glass'&&c.boxShadow==='none')issues.push(k+' missing shadow');
  if(style!=='glass')eq(k+' shadow',c.boxShadow,'none');
 }
 dims(hit,44,44,'icon hit area');dims(visual,32,32,'icon hit visual');
 const before=iconClicks;for(const {b} of g2Icons)if(b.disabled)b.click();eq('disabled icon clicks',iconClicks,before);
 eq('input variants',g2Inputs.length,5);eq('icon variants',g2Icons.length,15);
}
