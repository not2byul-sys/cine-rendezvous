/* G3-4: Pattern / Form 1542:13875 -> Modal / Structure 1012:8887.
 * Move existing controls, preserve IDs, data-a and native validation.
 * The #pn owner still handles visibility, delegated actions and closePanel. */
(function(){
 'use strict';
 const E=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
 function render(root,html,kind){
  if(!['recruit','dist'].includes(kind))return false;
  const draft=E('div');draft.innerHTML=html;
  const h=draft.querySelector('h3'),submit=draft.querySelector('button[data-a="'+(kind==='recruit'?'recmail':'reqmail')+'"]');
  const ids=kind==='recruit'?['rc_t','rc_u','rc_e']:['df_u','df_e'];
  const fields=ids.map(id=>draft.querySelector('#'+id));
  if(!h||!submit||fields.some(x=>!x))return false;
  const frame=E('div','cine-dialog-frame');frame.dataset.cinePattern='form';frame.dataset.formCase=kind;frame.setAttribute('role','dialog');frame.setAttribute('aria-modal','true');
  const header=E('header','cine-dialog-header'),heading=E('div','cine-dialog-heading'),title=E('h2','cine-dialog-title',h.textContent);
  title.id='cine-panel-form-title';frame.setAttribute('aria-labelledby',title.id);heading.append(title);header.append(heading);
  const intro=draft.querySelector('.recruit-intro');if(intro)heading.append(E('p','cine-dialog-description',intro.textContent));
  const body=E('div','cine-dialog-body'),stack=E('div','cine-content-stack'),section=E('div','cine-content-section'),controls=E('div','cine-content-section__body');
  if(kind==='recruit'){const copy=E('div','cine-content-description');copy.append(E('p','cine-content-description__body','직접 만든 순수 창작물 또는 상영 권리가 있는 작품을 모집합니다.'));stack.append(copy)}
  const labels=kind==='recruit'?['작품 제목','작품 링크 (유튜브 · 비메오 · 드라이브 등)','연락처 (이메일)']:['유튜브 주소','연락 이메일'];
  fields.forEach((input,i)=>{input.classList.add('cine-input');input.setAttribute('aria-label',labels[i]);input.placeholder=labels[i];controls.append(input)});
  if(kind==='recruit'){const producer=E('input','cine-input');producer.id='rc_n';producer.type='text';producer.placeholder='제작자 이름';producer.setAttribute('aria-label','제작자 이름 (선택)');controls.insertBefore(producer,fields[2])}
  section.append(controls);stack.append(section);body.append(stack);
  const footerWrap=E('div','cine-form-footer-area'),footer=E('footer','cine-dialog-footer'),cancel=E('button','cine-btn','취소');
  cancel.type='button';cancel.dataset.a='close';cancel.dataset.style='secondary';cancel.dataset.size='xlarge';
  submit.classList.remove('p');submit.classList.add('cine-btn');submit.removeAttribute('style');submit.type='button';submit.dataset.style='primary';submit.dataset.size='xlarge';footer.append(cancel,submit);footerWrap.append(footer);
  frame.append(header,body,footerWrap);root.replaceChildren(frame);root.dataset.cinePanelForm=kind;return true;
 }
 window.CinePanelForm={render};
})();
