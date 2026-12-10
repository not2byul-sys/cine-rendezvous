/* G3-4: Pattern / Form 1542:13875 -> Modal / Structure 1012:8887.
 * Move existing controls, preserve IDs, data-a and native validation.
 * The #pn owner still handles visibility, delegated actions and closePanel. */
(function(){
 'use strict';
 const E=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
 /* G6: scope focus management to the active G3 Form only. The existing
  * cancel button and #pn owner remain the single close/persistence path. */
 const sessions=new WeakMap();
 const focusable=frame=>[...frame.querySelectorAll('input:not([type="hidden"]),textarea,select,button,a[href],[tabindex]')].filter(e=>!e.disabled&&e.getAttribute('aria-disabled')!=='true'&&e.tabIndex>=0&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
 function bindFocus(root,frame,origin){
  const previous=sessions.get(root);if(previous)previous.dispose(false);
  let closed=false;
  const active=()=>!root.hidden&&root.dataset.cinePanelForm&&root.contains(frame);
  const topmost=()=>active()&&![...document.querySelectorAll('dialog[open]')].some(d=>!frame.contains(d)&&!d.contains(frame));
  const focus=e=>{try{e?.focus({preventScroll:true})}catch(_){}};
  frame.tabIndex=-1;
  function key(e){
   if(e.key==='Escape'&&topmost()){/* 22-A 검수 보정: Esc = 기존 취소 버튼(단일 닫기 경로) */const c=[...frame.querySelectorAll('button')].find(b=>!b.disabled&&b.getClientRects().length&&/^(취소|닫기)$/.test(b.textContent.trim()));if(c){e.preventDefault();e.stopPropagation();c.click()}return}
   if(e.key!=='Tab'||!topmost())return;
   const nodes=focusable(frame),first=nodes[0],last=nodes[nodes.length-1],current=document.activeElement;
   if(!first){e.preventDefault();focus(frame);return}
   if(!frame.contains(current)||current===frame||(e.shiftKey&&current===first)||(!e.shiftKey&&current===last)){
    e.preventDefault();e.stopPropagation();focus(e.shiftKey?last:first);
   }
  }
  function dispose(restore){
   if(closed)return;closed=true;observer.disconnect();document.removeEventListener('keydown',key,true);
   if(sessions.get(root)?.dispose===dispose)sessions.delete(root);
   if(restore&&origin?.isConnected&&origin.getClientRects().length&&
      (document.activeElement===document.body||frame.contains(document.activeElement)))focus(origin);
  }
  const observer=new MutationObserver(()=>{if(!active())dispose(true)});
  observer.observe(root,{attributes:true,attributeFilter:['hidden','data-cine-panel-form'],childList:true});
  sessions.set(root,{dispose});document.addEventListener('keydown',key,true);
  requestAnimationFrame(()=>{if(topmost())focus(focusable(frame)[0]||frame)});
 }
 function render(root,html,kind){
  if(!['recruit','dist'].includes(kind))return false;
  const origin=document.activeElement;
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
  frame.append(header,body,footerWrap);root.replaceChildren(frame);root.dataset.cinePanelForm=kind;bindFocus(root,frame,origin);return true;
 }
 window.CinePanelForm={render};
})();
