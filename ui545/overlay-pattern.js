/* G3-2: bind production DOM to Common Overlay 993:8466. No storage or event ownership.
   12/13 #9 7658645100 · 7658824757(서인님 승인): 오브제형(획득 · 상세)은 Media → Copy(제목 1개 + 선택 설명) → Actions 한 구조.
   상단 제목은 없애고 하단 제목(기존 item 역할 17/24 Medium)으로 합친다. 간격은 토큰(60 / 4 / 24 / 8 — Figma 2067:15465~15467 · 944:8758).
   POV(media='pov')는 같은 마스터의 별도 Variant(2067:15468)라 기존 구조(상단 제목 · 간격 24)를 그대로 둔다. */
(function(){
 'use strict';
 const make=cls=>{const el=document.createElement('div');el.className=cls;return el};
 const txt=n=>n?String(n.textContent||'').trim():'';
 const styleButtons=actions=>actions.querySelectorAll('button').forEach(b=>{const primary=b.classList.contains('primary')||b.classList.contains('pri')||b.dataset.role==='confirm';b.classList.add('cine-btn');/* 12/11 서인님 지시: Overlay 하단 버튼은 일괄 Large */b.dataset.size='large';b.dataset.shape='pill';/* 12/13: 버튼 목적 기준 — 결정(저장 · 확정)은 크림 Primary, 보조 · 취소 · 단순 닫기는 Outline */b.dataset.style=primary?'primary':'outline'});
 function mount(root,{stack,art,title,item,captions=[],actions,media='square',variant,heading,description}){
  if(!root||!art||!actions||!variant)throw new TypeError('Incomplete overlay composition');
  const content=stack||make('cine-overlay__stack');content.classList.add('cine-overlay__stack');
  root.classList.add('cine-overlay');root.dataset.cineOverlay='runtime';root.dataset.cinePattern='overlay';root.dataset.cineMedia=media;root.dataset.cineVariant=variant;
  art.classList.add('cine-overlay__art');actions.classList.add('cine-overlay__actions');
  if(media==='pov'){
   root.dataset.cineLayout='pov';
   if(title){title.classList.add('cine-overlay__title');content.append(title)}content.append(art);
   const copy=make('cine-overlay__copy'),wrap=make('cine-overlay__copy-wrap');
   if(item){item.classList.add('cine-overlay__item');copy.append(item)}
   for(const cap of captions.filter(Boolean)){cap.classList.add('cine-overlay__caption');copy.append(cap)}
   if(copy.childElementCount){wrap.append(copy);content.append(wrap)}
   styleButtons(actions);content.append(actions);if(!stack)root.append(content);return root;
  }
  root.dataset.cineLayout='object';
  /* 제목 하나: 직접 준 heading > 상단 제목(획득 문구) > 하단 이름. 빈 문자열은 만들지 않는다 */
  let h=heading!=null?heading:(txt(title)?title:item);
  if(typeof h==='string'){const e=document.createElement('h2');e.textContent=h;h=e}
  const copy=make('cine-overlay__copy'),foot=make('cine-overlay__foot');
  if(h&&txt(h)){h.classList.remove('cine-overlay__title','cine-overlay__caption');h.classList.add('cine-overlay__item');copy.append(h)}
  const descs=description!=null?[typeof description==='string'?Object.assign(document.createElement('p'),{textContent:description}):description]:captions.slice();
  for(const n of [title,item,...captions])if(n&&n!==h&&!descs.includes(n))n.remove();
  for(const cap of descs.filter(Boolean)){if(!txt(cap)||txt(cap)===txt(h)){cap.remove();continue}cap.classList.remove('cine-overlay__item');cap.classList.add('cine-overlay__caption');copy.append(cap)}
  content.append(art);
  if(copy.childElementCount)foot.append(copy);
  styleButtons(actions);foot.append(actions);content.append(foot);
  if(!stack)root.append(content);return root;
 }
 window.CineOverlay={mount};
})();
