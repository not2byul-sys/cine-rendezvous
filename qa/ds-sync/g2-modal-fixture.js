/* Modal and content fixture — no service action or account writes. */
'use strict';
const g2Modal=[];
const modalRoot=document.getElementById('modal-matrix');
function modalGroup(title){const s=document.createElement('section');s.className='modal-examples';const h=document.createElement('h3');h.textContent=title;s.append(h);modalRoot.append(s);return s}
function modalExample(group,title,el,width){const wrap=document.createElement('div');wrap.className='modal-example';wrap.style.width='min(100%, '+width+'px)';const l=document.createElement('small');l.textContent=title;wrap.append(l,el);group.append(wrap)}
function modEl(tag,cls,str){const n=document.createElement(tag);n.className=cls;if(str!==undefined)n.textContent=str;return n}
function modAction(str){document.getElementById('modal-action').textContent=str+' (검수용)'}
function modHeader(title,desc,close=true){const header=modEl('header','cine-dialog-header'),heading=modEl('div','cine-dialog-heading');heading.append(modEl('h3','cine-dialog-title',title));if(desc)heading.append(modEl('p','cine-dialog-description',desc));header.append(heading);if(close){const b=modEl('button','cine-icon-btn');b.type='button';b.dataset.style='plain';b.dataset.size='32';b.setAttribute('aria-label','닫기');b.append(g2Icon('plain'));b.addEventListener('click',()=>modAction('닫기'));header.append(b)}return header}
function modFooter(count){const f=modEl('footer','cine-dialog-footer');for(let i=0;i<count;i++){const primary=i===count-1;const b=modEl('button','cine-btn');b.type='button';Object.assign(b.dataset,{size:'xlarge',shape:'rounded',style:primary?'primary':'secondary'});b.append(modEl('span','cine-btn__label',primary?'확인':'취소'));b.addEventListener('click',()=>modAction(b.textContent));f.append(b)}return f}
function modEmptySlot(){const s=modEl('div','modal-empty-reference');s.setAttribute('aria-label','피그마 빈 슬롯 예시');return s}
let modalGroupEl=modalGroup('Shared header · 1');
const sharedHeader=modHeader('모달 제목','안내 문구');modalExample(modalGroupEl,'Burgundy',sharedHeader,800);g2Modal.push({kind:'header',el:sharedHeader});
modalGroupEl=modalGroup('Shared footer · 2');
for(const count of [1,2]){const f=modFooter(count);modalExample(modalGroupEl,'Count '+count,f,390);g2Modal.push({kind:'footer',el:f,count})}
modalGroupEl=modalGroup('Modal frame · 2');
const frame=modEl('div','cine-dialog-frame');const body=modEl('div','cine-dialog-body');body.append(modEmptySlot());frame.append(modHeader('모달 제목',null),body,modFooter(2));modalExample(modalGroupEl,'Structure',frame,440);g2Modal.push({kind:'frame',el:frame});
const notice=modEl('div','cine-dialog-frame');notice.dataset.kind='notice';notice.append(modHeader('안내','영화관에서 즐거운 시간을 보내세요.'),modFooter(2));modalExample(modalGroupEl,'Notice · Burgundy',notice,440);g2Modal.push({kind:'notice',el:notice});
modalGroupEl=modalGroup('Content · 4');
const description=modEl('div','cine-content-description');description.append(modEl('p','cine-content-description__body','본문 설명'),modEl('p','cine-content-description__caption','보조 설명'));modalExample(modalGroupEl,'Description',description,390);g2Modal.push({kind:'description',el:description});
const section=modEl('div','cine-content-section'),sectionBody=modEl('div','cine-content-section__body');sectionBody.append(modEmptySlot());section.append(modEl('h4','cine-content-section__title','섹션 제목'),sectionBody);modalExample(modalGroupEl,'Section',section,390);g2Modal.push({kind:'section',el:section});
const stack=modEl('div','cine-content-stack');stack.append(modEmptySlot());modalExample(modalGroupEl,'Stack',stack,390);g2Modal.push({kind:'stack',el:stack});
const choices=modEl('div','cine-content-choices');choices.append(modEmptySlot());modalExample(modalGroupEl,'Choice group',choices,100);g2Modal.push({kind:'choices',el:choices});
function g2CheckModal(issues){
 const eq=(k,a,b)=>{if(a!==b)issues.push(k+': '+a+' ≠ '+b)};
 const col=(k,a,b)=>eq(k,normalizeColor(a),normalizeColor(b));
 for(const [i,s] of g2Modal.entries()){
  const k='modal/'+s.kind+'/'+i,el=s.el,c=getComputedStyle(el),r=el.getBoundingClientRect(),mobile=matchMedia('(max-width:480px)').matches;
  if(s.kind==='header'){eq(k+' height',r.height,mobile?63:65);eq(k+' close width',el.querySelector('button').getBoundingClientRect().width,44);eq(k+' bottom padding',parseFloat(c.paddingBottom),mobile?14:16);eq(k+' gap',parseFloat(c.gap),12)}
  if(s.kind==='footer'){eq(k+' height',r.height,62);eq(k+' gap',parseFloat(c.gap),12);eq(k+' buttons',el.children.length,s.count)}
  if(s.kind==='frame'||s.kind==='notice'){
    eq(k+' radius',parseFloat(c.borderTopLeftRadius),24);eq(k+' padding',parseFloat(c.paddingTop),s.kind==='frame'&&mobile?20:24);col(k+' bg',c.backgroundColor,'#281219');
    if(s.kind==='frame'||r.width===440)eq(k+' height',r.height,s.kind==='frame'?(mobile?262:272):193);
    eq(k+' close',el.querySelector('.cine-icon-btn').getBoundingClientRect().width,s.kind==='frame'?44:32);
    for(const b of el.querySelectorAll('.cine-btn'))eq(k+' action height',b.getBoundingClientRect().height,54);
    eq(k+' gap',parseFloat(c.gap),s.kind==='frame'?0:28);
  }
  if(s.kind==='description')eq(k+' height',r.height,44);
  if(s.kind==='section')eq(k+' height',r.height,126);
  if(s.kind==='stack'||s.kind==='choices')eq(k+' height',r.height,100);
  if(r.right>innerWidth)issues.push(k+' overflow');
 }eq('modal variants',g2Modal.length,9);
}
