/* G3-1: Figma Modal / Notice · Burgundy (506:885) and Modal / Structure (1012:8887).
 * Only compose existing G2 classes. Do not implement a second dialog lifecycle.
 * The callers retain their actual buttons, data attributes, account handlers and queue.
 */
(function(){
 'use strict';
 const E=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text!=null)e.textContent=text;return e};
 const enabled=()=>document.documentElement.classList.contains('ui545');
 function makeFrame(title,description,footer,body,kind){
  const frame=E('div','cine-dialog-frame');
  if(kind==='notice'){frame.dataset.kind='notice';if(footer.querySelectorAll('button').length>2)frame.dataset.alertActions='stack';}
  const header=E('header','cine-dialog-header'),heading=E('div','cine-dialog-heading');
  /* 154(GPT 7683359860): 제목 없는 Alert 는 첫 줄을 제목으로 올리지 않는다 — 메시지는 본문 역할(15/22 · 가운데), 시각 제목 없음 */
  if(title){const h=E('h2','cine-dialog-title',title);heading.append(h)}else if(kind==='notice')frame.dataset.titleless='true';
  if(description){const p=E('p','cine-dialog-description',description);p.id='cine-pd-'+Math.random().toString(36).slice(2,8);heading.append(p);frame.dataset.describedby=p.id}
  header.append(heading);frame.append(header);
  if(body){body.classList.add('cine-dialog-body');frame.append(body);}
  footer.classList.add('cine-dialog-footer');
  for(const b of footer.querySelectorAll('button')){
   b.classList.add('cine-btn');b.dataset.size='xlarge';b.dataset.style=b.classList.contains('pri')?'primary':'secondary';
  }
  frame.append(footer);return frame;
 }
 function closeIcon(frame,onCancel){
  if(!onCancel)return;
  const b=E('button','cine-icon-hit');b.type='button';b.setAttribute('aria-label','닫기');
  b.innerHTML='<span class="cine-icon-btn" data-style="plain" data-size="32" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m18 6-12 12M6 6l12 12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();onCancel();});
  frame.querySelector('.cine-dialog-header').append(b);
 }
 function sheet(root,bg,cancel){
  if(!enabled()||root.querySelector('.lnk'))return false;
  const q=root.querySelector('p'),footer=root.querySelector('.r');if(!q||!footer)return false;
  const copy=q.cloneNode(true),desc=copy.querySelector('small'),d=root.querySelector(':scope > .d');
  const description=desc?.textContent||d?.textContent||'';if(desc)desc.remove();
  const title=copy.textContent.trim();if(!title)return false;
  const frame=makeFrame(title,description,footer,null,'notice');
  /* 154: 하단에 보조(취소 등) 버튼이 있으면 X 는 중복 — 넣지 않는다. 진행 버튼만 있으면 X 가 유일한 취소라 유지. 바깥 클릭 취소(bg)는 그대로 */
  if(root.dataset.x==='1'/* 314(12/16 08:53 서인님): 「로비로 나갈까요?」는 보조 버튼이 있어도 X */||![...footer.querySelectorAll('button')].some(b=>!b.classList.contains('pri')))closeIcon(frame,cancel);
  root.dataset.cinePattern='alert';bg.dataset.cinePattern='alert';
  root.replaceChildren(...frame.children);root.classList.add('cine-dialog-frame');root.dataset.kind='notice';if(frame.dataset.alertActions)root.dataset.alertActions=frame.dataset.alertActions;
  root.setAttribute('aria-label',title);root.setAttribute('aria-modal','true');
  return true;
 }
 function view(root,opts){
  if(!enabled()||!opts.pattern)return false;
  const footer=root.querySelector('.zb'),oldBody=root.querySelector('.in');
  if(!footer||!oldBody)return false;
  const fm=oldBody.querySelector('.fm'),tx=oldBody.querySelector('.tx');
  let title=opts.title||'',description='',body=null;
  if(opts.pattern==='form'){
   if(!fm||!title)return false;
   const p=fm.querySelector('p'),stack=E('div','cine-content-stack'),section=E('div','cine-content-section'),fields=E('div','cine-content-section__body');
   if(p){const descriptionBlock=E('div','cine-content-description');p.classList.add('cine-dialog-description');descriptionBlock.append(p);stack.append(descriptionBlock)}
   fields.append(...fm.childNodes);section.append(fields);stack.append(section);fm.append(stack);
   body=fm;
  }else if(opts.pattern==='notice'){
   if(!tx)return false;
   const text=tx.textContent.trim();description=text;/* 154: 제목 없으면 전체를 메시지로(제목 승격 없음) */
   if(!title&&!text)return false;
  }else return false;
  const frame=makeFrame(title,description,footer,body,opts.pattern);
  const buttons=[...footer.querySelectorAll('button')];const cancel=Number.isInteger(opts.closeIndex)?buttons[opts.closeIndex]:buttons.find(b=>!b.classList.contains('pri'));
  if(!opts.locked&&cancel&&!(opts.pattern==='notice'&&!cancel.classList.contains('pri')))closeIcon(frame,()=>cancel.click());/* 154: 안내(notice)는 하단 취소 버튼과 X 중복 금지. Form 은 그대로 */
  root.dataset.cinePattern=opts.pattern;root.setAttribute('role','dialog');root.setAttribute('aria-label',title||opts.ariaLabel||'안내');if(frame.dataset.describedby)root.setAttribute('aria-describedby',frame.dataset.describedby);root.setAttribute('aria-modal','true');root.replaceChildren(frame);
  return true;
 }
 window.CinePatternDialog={sheet,view};
})();
