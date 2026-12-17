/* 71(12/12): 퀴즈 3종 공통 POV — Figma 2018:15437(알프레도) · 2025:15448(아지트 입구) · 2025:15464(십자말풀이).
   공통 Overlay(CineOverlay.mount, media=pov)를 그대로 쓰고, 퀴즈는 내용(사진 칸 · 질문 · 보기/칸)만 넘긴다.
   12/13: 카드(640, 4:3) 위쪽 흰 띠에 질문, 그 아래 같은 카드 안에 보기 · 칸 · 버튼. 실제 사진은 아직 없어 이름표만 둔 자리(원본 대체 금지).
   채점 · 보상은 기존 게임 함수(A.quizans · A.qa52ans …)가 그대로 맡는다. */
(function(){
 'use strict';
 const D=document;
 const E=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 let cur=null;
 /* 12/13 서인님: 오버레이가 뜨면 배경 영상은 무조건 끈다(닫으면 원래대로) — 실제 끄고 켜기는 게임 쪽 window.cineBgVideo */
 const bg=on=>{try{window.cineBgVideo&&window.cineBgVideo(on)}catch(e){}};
 function close(){if(!cur)return;const c=cur;cur=null;D.removeEventListener('keydown',c.esc);c.root.remove();bg(true);try{c.onClose&&c.onClose()}catch(e){}}
 /* o: {key,title,label,alt,src,lines:[..],choices:[{text,act,i}] | crossword:{given:[..],len,onSubmit}, onClose} */
 function open(o){
  close();
  const root=E('div','cine-pov-quiz');root.id='cine-pov-quiz';root.dataset.key=o.key||'';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',o.title||'퀴즈');
  /* 12/13 05:20 서인님(모든 POV 카드 공통): 흰 질문 띠를 카드 위쪽으로, 카드 안에 문제 + 답(보기 · 십자말 칸 · 확인 버튼)을 함께 둔다. 카드 폭 = 가방 모달 폭(640), 높이는 기존 4:3 비율 그대로 */
  const art=E('div'),media=E('div','cine-pov-quiz__media'),panel=E('div','cine-pov-quiz__panel');art.append(media);
  const q=E('div','cine-pov-quiz__question');(o.lines||[]).filter(Boolean).forEach(t=>q.append(E('p','',t)));media.append(q,panel);
  const stack=E('div','cine-overlay__stack cine-pov-quiz__stack');
  /* #9 7660735524: 사진은 바탕이 아니라 질문 띠 아래 같은 카드 안 블록(얼굴이 잘리지 않게 위쪽 42% 기준) → 그 아래 보기 */if(o.src){const ph=E('div','cine-pov-quiz__photo'),im=E('img','cine-pov-quiz__image');im.src=o.src;im.alt=o.alt||'';ph.append(im);panel.append(ph);media.dataset.photo='true'}
  let okBtn=null;
  if(o.crossword&&o.crossword.grid){
   const G=o.crossword.grid,board=E('div','cine-pov-quiz__board'),grid=E('div','cine-pov-quiz__grid');grid.style.setProperty('--cols',G.cols);grid.style.setProperty('--rows',G.rows);grid.setAttribute('role','group');grid.setAttribute('aria-label','십자말 칸');
   const inputs=[];G.cells.forEach(c=>{let el;if(c.input){el=E('input','cine-pov-quiz__cell');el.dataset.kind='input';el.maxLength=1;el.setAttribute('aria-label',c.label||'빈칸');el.autocomplete='off';el.spellcheck=false;el.addEventListener('input',()=>{el.dataset.filled=el.value.trim()?'true':'false'});inputs.push(el)}else{el=E('span','cine-pov-quiz__cell',c.ch);el.dataset.kind='given'}el.style.gridRow=String(c.r+1);el.style.gridColumn=String(c.c+1);if(c.n){const w=E('span','cine-pov-quiz__cellwrap');w.style.gridRow=el.style.gridRow;w.style.gridColumn=el.style.gridColumn;el.style.gridRow=el.style.gridColumn='';w.append(el,E('span','cine-pov-quiz__num',String(c.n)));grid.append(w)}else grid.append(el)});
   const ok=E('button','primary','확인');ok.type='button';okBtn=ok;/* 확인은 카드 밖 공통 Overlay 버튼(Primary) */
   /* 157 A안: 칸마다 직접 입력 — 한 글자 들어가면 다음 칸, 빈 칸에서 지우기는 앞 칸, 붙여넣기는 칸마다 나눔. 빈 칸이 있으면 확인 비활성 */
   const sync=()=>{inputs.forEach(x=>{x.dataset.filled=x.value.trim()?'true':'false'});ok.disabled=inputs.some(x=>!x.value.trim())};
   const next=(x,d)=>{const t=inputs[inputs.indexOf(x)+d];if(t){t.focus();try{t.select()}catch(e){}}};
   inputs.forEach(x=>{x.addEventListener('input',e=>{sync();if(!e.isComposing&&x.value.trim())next(x,1)});x.addEventListener('compositionend',()=>{sync();if(x.value.trim())setTimeout(()=>next(x,1),0)});x.addEventListener('focus',sync);
    x.addEventListener('keydown',e=>{if(e.isComposing)return;if(e.key==='Backspace'&&!x.value)next(x,-1);else if(e.key==='ArrowLeft')next(x,-1);else if(e.key==='ArrowRight')next(x,1)});
    x.addEventListener('paste',e=>{const t=(e.clipboardData&&e.clipboardData.getData('text')||'').replace(/\s/g,'');if(!t)return;e.preventDefault();let k=inputs.indexOf(x);for(const ch of t){if(k>=inputs.length)break;inputs[k++].value=ch}sync();(inputs[Math.min(k,inputs.length-1)]).focus()})});
   const submit=()=>{const v=inputs.map(x=>x.value.trim()).join('');if(v.length<inputs.length){inputs.find(x=>!x.value.trim())?.focus();return}o.crossword.onSubmit(v,{inputs,button:ok,row:grid})};
   ok.onclick=submit;sync();inputs.forEach(x=>x.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)submit()}));board.append(grid);panel.append(board);
   cur={root,inputs};
  }else if(o.crossword){
   const row=E('div','cine-pov-quiz__cross');
   o.crossword.given.forEach(ch=>{const g=E('span','cine-pov-quiz__cell',ch);g.dataset.kind='given';row.append(g)});
   const inputs=[];for(let k=0;k<(o.crossword.len||1);k++){const inp=E('input','cine-pov-quiz__cell');inp.dataset.kind='input';inp.maxLength=1;inp.setAttribute('aria-label','빈칸 '+(k+1));inp.autocomplete='off';inp.spellcheck=false;inputs.push(inp);row.append(inp)}
   const ok=E('button','cine-btn','확인');ok.type='button';Object.assign(ok.dataset,{size:'medium',shape:'pill',style:'outline'});
   const submit=()=>{const v=inputs.map(x=>x.value.trim()).join('');if(v.length<inputs.length){inputs.find(x=>!x.value.trim())?.focus();return}o.crossword.onSubmit(v,{inputs,button:ok,row})};
   ok.onclick=submit;inputs.forEach(x=>x.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)submit()}));row.append(ok);panel.append(row);
   cur={root,inputs};
  }else if((o.choices||[]).length){
   /* 12/13 피클: 사진이 없는 보기 퀴즈(자판기 쪽지 등)는 사진 자리에 자리표 — 빈 종이로 남지 않게 */if(!o.src&&o.label){const ph=E('div','cine-pov-quiz__photo cine-pov-quiz__placeholder');ph.append(E('span','cine-pov-quiz__placeholder-label',o.label));panel.append(ph)}
   const list=E('div','cine-pov-quiz__choices');
   o.choices.forEach((c,i)=>{const b=E('button','cine-choice-row');b.type='button';b.dataset.i=String(i)/* 전역 data-a 위임을 타지 않고 아래 onclick 한 번만 */;if(c.adm)b.classList.add('adm-ans');b.append(E('span','letter cine-choice-row__letter',String.fromCharCode(65+i)),E('span','cine-choice-row__label',c.text));b.onclick=()=>{try{const G=typeof A!=='undefined'?A:null;G&&G[c.act]&&G[c.act](b.dataset)}catch(e){console.warn('[pov quiz]',e)}};list.append(b)});
   panel.append(list);cur={root};
  }else{/* 사용성 171: 내용이 없는 칸 — 이미지 아이콘 + 이름표 */const ph=E('span','cine-pov-quiz__placeholder');ph.innerHTML='<svg class="cine-pov-quiz__placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>';ph.append(E('span','cine-pov-quiz__placeholder-label',o.label||'IMAGE'));panel.append(ph);cur={root}}
  /* 칸반 123: 보기 없이 카드 밖 주 동작 하나(예: 아지트 입구 「초대장 주기」) */if(o.primary&&!okBtn){const pb=E('button','primary',o.primary.label);pb.type='button';pb.onclick=()=>{try{o.primary.fn()}catch(e){console.warn('[pov primary]',e)}};okBtn=pb}
  const actions=E('div');const x=E('button','','닫기');x.type='button';x.onclick=close;actions.append(x);if(okBtn)actions.append(okBtn);
  CineOverlay.mount(root,{stack,art,title:E('h2','',o.title||''),actions,media:'pov',variant:o.variant||'2018:15437'});
  root.append(stack);
  root.dataset.povKind=o.crossword?'crossword':'choice';
  ['pointerdown','pointerup','click','touchstart','touchend','wheel'].forEach(t=>root.addEventListener(t,e=>e.stopPropagation()));
  cur.esc=e=>{if(e.key==='Escape')close()};cur.onClose=o.onClose;cur.key=o.key;D.addEventListener('keydown',cur.esc);
  D.body.append(root);bg(false);
  if(cur.inputs)setTimeout(()=>cur&&cur.inputs[0].focus(),50);
  return root;
 }
 /* 보기 아래에 다시 풀기 같은 다음 동작을 공통 버튼으로 넣는다 */
 function action(label,fn){if(!cur)return;const acts=cur.root.querySelector('.cine-overlay__actions');if(!acts||acts.querySelector('[data-pov-next]'))return;const b=E('button','cine-btn',label);b.type='button';b.dataset.povNext='1';Object.assign(b.dataset,{size:'large',shape:'pill',style:'primary'});b.onclick=fn;acts.append(b)}
 window.CinePovQuiz={open,close,action,isOpen:k=>!!cur&&(!k||cur.key===k),root:()=>cur&&cur.root};
})();
