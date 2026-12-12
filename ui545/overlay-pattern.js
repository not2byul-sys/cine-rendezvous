/* G3-2: bind production DOM to Common Overlay 993:8466. No storage or event ownership. */
(function(){
 'use strict';
 const make=cls=>{const el=document.createElement('div');el.className=cls;return el};
 function mount(root,{stack,art,title,item,captions=[],actions,media='square',variant,primarySize='medium'}){
  if(!root||!art||!actions||!variant)throw new TypeError('Incomplete overlay composition');
  const content=stack||make('cine-overlay__stack');content.classList.add('cine-overlay__stack');
  root.classList.add('cine-overlay');root.dataset.cineOverlay='runtime';root.dataset.cinePattern='overlay';root.dataset.cineMedia=media;root.dataset.cineVariant=variant;
  art.classList.add('cine-overlay__art');actions.classList.add('cine-overlay__actions');
  if(title){title.classList.add('cine-overlay__title');content.append(title)}content.append(art);
  const copy=make('cine-overlay__copy'),wrap=make('cine-overlay__copy-wrap');
  if(item){item.classList.add('cine-overlay__item');copy.append(item)}
  for(const cap of captions.filter(Boolean)){cap.classList.add('cine-overlay__caption');copy.append(cap)}
  if(copy.childElementCount){wrap.append(copy);content.append(wrap)}
  actions.querySelectorAll('button').forEach(b=>{const primary=b.classList.contains('primary')||b.classList.contains('pri');b.classList.add('cine-btn');/* 12/11 서인님 지시(Figma 역반영 대기): Overlay 하단 버튼은 일괄 Large */b.dataset.size='large';b.dataset.shape='pill';b.dataset.style=primary&&variant!=='1484:13699'?'primary':'outline'});
  content.append(actions);if(!stack)root.append(content);return root;
 }
 window.CineOverlay={mount};
})();
