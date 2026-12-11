/* QA484 · V5.45 나머지 화면: 상영관(좌석표·관람 모드·자막·숨김), 상영관 앞 영화 정보, 선물 고르기, 안내창, 퀴즈, 후원, 사진, 내 캐릭터 메뉴 */
(()=>{'use strict';const U=window.UI545;if(!U)return;const modal=U.modal,D=document,$=id=>D.getElementById(id);
const E=(t,c,s)=>{const n=D.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n};
const B=(text,fn,cls)=>{const n=E('button',cls,text);n.type='button';n.onclick=fn;return n};
const safe=(fn,d)=>{try{return fn()}catch(e){return d}};const notify=t=>safe(()=>toast(t));
const ok=(label='확인',onClick)=>({label,primary:true,onClick});const cancel={label:'취소',cancel:true};
const layer=D.querySelector('#ui545 .vc-zone-hud');

/* ── 상영관 앞 영화 정보 · 준비 중 ───────────────────── */
U.openClosedHall=h=>{const name=safe(()=>hallCfg(h).name,'2관'),root=E('div','vc-entry'),cl=E('div','en-closed');cl.append(E('h3','','준비 중입니다'),E('p','en-sub','상영작을 모집하고 있어요'));root.append(cl);
 modal.open({title:name+' 영화 정보',content:root,notice:true/* 19-3-2: Figma Alert 531:3112 준비 중인 상영관 */,buttons:[{label:'상영작 모집',primary:true,onClick:()=>{setTimeout(()=>safe(()=>A.recruit({})),0)}}]})};
if(typeof showBoard==='function'){const _sb=showBoard;showBoard=function(cv,hall){if(hall!=null){const f=safe(()=>U.hallFilm(hall),null);if(f){U.openFilmInfo(f);return}}return _sb.apply(this,arguments)}}
safe(()=>{PANELS.closedh=h=>U.openClosedHall(h)});

/* ── 상영관: 관람 모드 ─────────────────────────────────── */
let viewMode='normal';const ZOOM=1.65;
const applyZoom=()=>safe(()=>{const inHall=D.body.classList.contains('inhall'),seated=!!(me&&me.userData.seat&&me.userData.seat.kind==='cine');const z=inHall&&seated&&viewMode==='wide'?ZOOM:1;if(Math.abs((C.zoom||1)-z)>.001){C.zoom=z;C.updateProjectionMatrix()}if(!inHall&&viewMode!=='normal')viewMode='normal'});
setInterval(applyZoom,300);
U.openViewMode=()=>{const cur=safe(()=>FULL,0)?'video':viewMode,r=E('div','vc-extra cine-content-stack'),section=E('section','cine-content-section'),fields=E('div','cine-content-section__body');section.append(fields);r.append(section);
 for(const [k,t,d] of [['normal','일반 관람','상영관 공간과 스크린'],['wide','스크린 확대','스크린 중심의 확대 시점'],['video','영상 전체화면','스크린 영역만 표시']]){const b=B('',()=>{modal.close();viewMode=k==='video'?viewMode:k;safe(()=>{if(k==='video'){if(!FULL)A.cfull()}else if(FULL)A.cfull()});applyZoom();U.sync()},'cine-label-row vc-view-choice');const label=E('span','cine-label-row__text',t);b.append(label,U.chevronRight());b.title=d;b.setAttribute('aria-pressed',String(cur===k));fields.append(b)}
 modal.open({listPattern:'content',title:'관람 모드',content:r,buttons:[]})};

/* ── 상영관: 좌석 · 상태 자막, 관람 중 4초 뒤 HUD 숨김 ── */
const cap=E('div','vc-zone-caption');cap.hidden=true;layer.append(cap);let idleT=0;
const arm=()=>{clearTimeout(idleT);layer.classList.remove('is-idle');const dock=layer.querySelector('.vc-dock');if(!layer.hidden&&dock&&dock.dataset.playing==='true')idleT=setTimeout(()=>{if(!D.querySelector('dialog[open]')&&$('pn').hidden)layer.classList.add('is-idle')},4000)};
for(const t of ['pointermove','pointerdown','keydown','touchstart'])addEventListener(t,arm,{passive:true,capture:true});
setInterval(()=>{safe(()=>{const inHall=!layer.hidden&&layer.dataset.zone==='hall',sp=me&&me.userData.seat,seated=inHall&&sp&&sp.kind==='cine';
  if(!seated){cap.hidden=true;return}const dock=layer.querySelector('.vc-dock'),playing=dock&&dock.dataset.playing==='true',paused=!playing&&!!(window.QA421P&&curSp),done=!!CINE_DONE;
  const label=String(sp.label||'').trim().replace(/^([A-Za-z]+)0+(?=\d)/,'$1')/* 좌석표와 같은 표기(A1) */,state=done?'상영 종료':playing?'관람 중':paused?'일시정지':'착석',t=(label?label+' · ':'')+state;if(cap.textContent!==t)cap.textContent=t;cap.hidden=false});
 const dock=layer.querySelector('.vc-dock');if(!dock||dock.dataset.playing!=='true')layer.classList.remove('is-idle');else if(!idleT)arm()},700);

/* ── 상영관: 좌석표(운영 #qa127map)에 화면 이름표 · 좌석 번호 ── */
setInterval(()=>safe(()=>{const m=$('qa127map');if(!m||m.hidden||m.classList.contains('min'))return;const scr=m.querySelector('.scr'),g=m.querySelector('.g');if(!scr||!g)return;
 if(!m.querySelector('.cine-seat-map')){m.classList.add('cine-dialog-frame');m.dataset.cinePattern='seat-map';const hd=m.querySelector('.hd'),title=hd.querySelector('.qa371t')||E('b','qa371t','좌석표');if(!title.isConnected)hd.prepend(title);title.classList.add('cine-dialog-title');hd.classList.add('cine-dialog-header');const map=E('div','cine-seat-map'),screen=E('div','cine-seat-map__screen','SCREEN');scr.hidden=true;scr.before(map);map.append(screen,g);g.classList.add('cine-seat-map__grid');}

 const bs=[...g.querySelectorAll('button')];if(!bs.length||bs[0].dataset.ui545)return;const per=typeof NSR==='number'?NSR:8;g.style.setProperty('--cine-seat-columns',String(per));
 bs.forEach((b,i)=>{b.dataset.ui545='1';b.classList.add('cine-seat-cell');const lab=String.fromCharCode(65+Math.floor(i/per))+(i%per+1);if(!b.textContent.trim())b.textContent=lab;if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',lab+' 좌석')})}),500);

/* ── 상영관 '간식': 원본 '내 간식' 모달(목록 줄 + 간식 주문하기). 먹기 · 주문은 운영 처리 그대로 ── */
if(typeof window.qa370Snack==='function'){const _sn=window.qa370Snack;U._prodSnack=_sn;window.qa370Snack=function(){const L=safe(()=>qa117Ord().filter(([it])=>!isFlower(it.k)),[]),blocked=safe(()=>snackPurchaseBlocked(),true);
 if(!L.length&&!blocked){safe(()=>A.qa230buy());return}
 const body=E('div','vc-extra cine-list-module cine-gift-picker'),grid=E('div','vc-hall-snacks cine-list-module__grid');body.append(E('p','muted',L.length?'먹을 간식을 골라 주세요':'가지고 있는 간식이 없어요'));
 for(const item of (U.inv?.data.snack()||[]).filter(x=>!x.flower)){const box=E('article','vc-hall-snack cine-slot'),it=L.find(([x])=>x.k===item.k);const art=U.inv.picture(item),label=E('div','cine-slot__label');art.classList.add('cine-slot__media');art.dataset.fit='item';label.append(E('strong','cine-slot__name',item.title+(item.qty>1?' ×'+item.qty:'')));box.append(art,label);
  const eating=safe(()=>EAT,null),own=eating&&it&&eating.it===it[0];const b=B(own?'그만 먹기':'먹기',()=>{modal.close('snack-action');if(own)safe(()=>A.qa341stop());else if(it)safe(()=>startEat(it[1]))});b.disabled=!!(!it||it[0].slow||(eating&&!own));box.append(b);grid.append(box)}
 if(L.length)body.append(grid);
 const buttons=blocked?[]:[{label:'간식 구매',primary:true,onClick:()=>{if(safe(()=>snackRoom(),0)===0){notify('간식은 5개까지만 구매할 수 있어요');return false}setTimeout(()=>safe(()=>A.qa230buy()),0)}}];
 if(blocked)body.append(E('p','muted','상영 중에는 간식을 구매할 수 없어요'));
 modal.open({listPattern:'gift',title:'내 간식',content:body,buttons})}}
 
/* G3-3: single List_1 / gift instance (531:2506 -> 1354:21282 -> 1341:25475).
   Legacy callback owns item mutation, reply reward and confirmation. */
if(typeof window.qa295Open==='function'){const _g=window.qa295Open;window.qa295Open=function(target){
 return _g.call(this,target,(L,choose)=>{
  const root=E('div','cine-list-module cine-gift-picker'),grid=E('div','cine-list-module__grid');
  root.append(grid);let used=false;
  for(const [i,x] of L.entries()){
   const slot=E('article','cine-slot');slot.dataset.state='default';
   const button=B('',()=>{if(used||!modal.isOpen()||!root.isConnected||!modal.element.contains(root))return;used=true;if(modal.close('gift-select'))choose(i);else used=false},'cine-gift-choice');
   button.setAttribute('aria-label',x.nm+' 선물하기');
   const media=E('div','cine-slot__media cine-media');media.dataset.kind=x.t==='card'?'gift-card':'gift-object';if(x.t!=='card')media.dataset.fit='item';
   const fallback=()=>{media.replaceChildren(E('span','cine-media__unavailable',x.em||'이미지 없음'))};
   if(x.img){const img=E('img');img.alt='';img.src=x.img;img.onerror=fallback;media.append(img)}else fallback();
   const label=E('div','cine-slot__label');label.append(E('strong','cine-slot__name',x.nm));
   button.append(media,label);slot.append(button);grid.append(slot);
  }
  return modal.open({title:(safe(()=>target.userData.displayName,'')||'')+'에게 주기',description:'건네줄 선물을 골라 주세요.',content:root,buttons:[],listPattern:'gift'});
 });
}}

/* ── 안내창(notice) → 공통 모달 ─────────────────────── */
if(typeof notice==='function'){const _n=notice;U._prodNotice=_n;notice=function(t,sub,btns){try{const body=E('div','ui545-notice');body.innerHTML=String(sub||'');/* 운영이 만든 문구(이름은 운영에서 이미 escape) */
  const bs=(btns&&btns.length?btns:[['확인',null]]).map((b,i,a)=>({label:b[0],primary:i===0,onClick:()=>{const f=b[1];if(f)setTimeout(()=>safe(f),0)}}));if(bs.length===2)bs.reverse();/* 모달은 [보조][주] 순서 */
  const tt=E('div');tt.innerHTML=String(t||'안내');modal.open({title:tt.textContent,content:body.textContent.trim()?body:null,buttons:bs})}catch(e){return _n.apply(this,arguments)}}}

/* ── 퀴즈(운영 #pn): 보기 앞 A·B·C·D ───────────────────── */
safe(()=>{const _q=PANELS.quiz;if(typeof _q!=='function')return;PANELS.quiz=function(){const vm=window.QSRC==='vend';const r=_q.apply(this,arguments);safe(()=>{const pn=$('pn'),pin=pn.querySelector('.pin'),aq=pin.querySelector('.aq'),qz=pin.querySelector('.qz');pn.dataset.ui='quiz';if(!aq||!qz)return;
  /* 운영 문구에서 난이도 · 문제 · 안내를 읽어 원본 구조(인물 줄 · 문제 · 안내 · 보기)로 다시 놓는다. 보기 버튼(data-a=quizans)은 그대로라 채점은 운영 처리 */
  const hints=[...aq.querySelectorAll('.aq-hint')].map(x=>x.textContent.trim()),qb=aq.querySelector('.aq-say b'),h=pin.querySelector('.phd h3'),who=h?h.textContent.trim():'';if(h)h.textContent='영화 퀴즈';
  if(!vm){
    if(h)h.textContent='알프레도 아저씨의 영화퀴즈';
    const wrap=E('div','vc-extra ui545-quiz cine-content-stack');wrap.dataset.quizPattern='alfredo';
    const section=E('div','cine-content-section quiz-intro');
    section.append(E('p','cine-content-section__title','영화 좀 볼 줄 안다면 이 정도 영화 퀴즈는 해볼만 하지?\n혹시 아나. 영화 퀴즈를 맞추면...'),E('div','quiz-question',qb?qb.textContent:''));
    aq.replaceWith(wrap);wrap.append(section,qz);qz.classList.add('cine-content-choices');
    [...qz.querySelectorAll('button[data-a="quizans"]')].forEach((b,i)=>{const label=b.textContent;b.classList.add('quiz-answer','cine-choice-row');b.replaceChildren(E('span','letter cine-choice-row__letter',String.fromCharCode(65+i)),E('span','cine-choice-row__label',label))});
    return;
  }
  const wrap=E('div','vc-extra ui545-quiz'),head=E('div','quiz-head'),info=E('div','group');
  if(!vm){const src=safe(()=>{const t=(typeof BUFF!=='undefined'&&BUFF)||NPCS.find(x=>x.userData.displayName===who);return t?window.qa194Portrait(t):''},'');if(src&&src.length>2000){const im=E('img');im.alt=who;im.src=src;head.append(im)}}
  info.append(E('strong','',who),E('p','muted',hints[0]||''));head.append(info);wrap.append(head,E('div','quiz-question',qb?qb.textContent:''));if(hints[1])wrap.append(E('p','muted',hints[1]));
  aq.replaceWith(wrap);qz.classList.add('group');wrap.append(qz);
  [...qz.querySelectorAll('button[data-a="quizans"],button[data-a="ctans"]')].forEach((b,i)=>{b.classList.add('quiz-answer');if(!b.querySelector('.letter')){const tx=E('span','',b.textContent);b.textContent='';b.append(E('span','letter',String.fromCharCode(65+i)),tx)}})});return r}});

/* ── 카메라 구도 잡기 버튼 문구(원본: '사진 찍기') ── */
setInterval(()=>safe(()=>{const b=D.querySelector('#qa338cam .cb [data-k=s]');if(b&&b.textContent==='사진찍기')b.textContent='사진 찍기'}),300);
/* ── 사진 결과: 운영 창(#qa68photo)은 숨기고 원본 '사진을 찍었어요' 모달(사진 · 설명 · 수집함에 넣기 · 다운받기 / 버리기)로 비춘다. 저장 · 내려받기 · 버리기는 운영 버튼 그대로 ── */
if(typeof qa68Show==='function'){const _s=qa68Show;U._prodPhoto=_s;qa68Show=function(cur){const r=_s.apply(this,arguments);safe(()=>{const o=$('qa68photo');if(!o||o.hidden||!cur)return;o.classList.add('ui545-proxied');const inBag=cur.idx!=null,press=k=>{const b=o.querySelector('[data-ph='+k+']');if(b)b.click()},mine=()=>modal.isOpen()&&!!modal.element.querySelector('.ui545-photo');
  /* 12/10 서인님 지시: 촬영 결과 = Figma 1780:8360 「03 사진 결과」 — Content 창이 아니라 Pattern / Overlay · Photo detail(1683:26809). 폴라로이드 + 이름 · 설명 + 다운받기 / 가방에 넣기(Outline · Medium · Pill). 넣지 않고 닫으면(바깥 누름 · Esc) 기존대로 사진을 버린다. 저장 · 내려받기 · 버리기는 운영 버튼(#qa68photo)을 그대로 누른다 */
  if(!inBag&&U.inv&&U.inv.overlay){const ov=U.inv.overlay({t:'photo',kind:'photo',title:'찍은 사진',src:cur.src},{name:'폴라로이드 사진을 찍었어요',caption:'씨네 랑데부 '+(cur.place||'로비')+'에서 촬영한 순간이에요',buttons:[['다운받기',()=>press('down'),false,true],['가방에 넣기',()=>{press('keep');if(o.hidden)ov.close()},false,true]],onClose:()=>{if(!o.hidden)press('close')}});ov.element.dataset.photoResult='captured';ov.element.setAttribute('aria-label','사진 결과');return}
  const root=E('div','vc-extra ui545-photo cine-film-photo'),im=E('img','photo'),art=E('div','cine-film-photo__art');root.dataset.photoState=inBag?'stored':'captured';im.alt='찍은 사진';im.src=cur.src;art.append(im);root.append(art);const description=inBag?'내려받거나 버릴 수 있어요.':'넣지 않고 닫으면 사진은 사라져요.';
  const discard={label:'버리기',onClick:()=>{press('drop')}};const download={label:'다운받기',primary:true,close:false,onClick:()=>{press('down');return false}};const keep={label:'수집함에 넣기',primary:true,onClick:()=>{press('keep');if(o.hidden&&mine())modal.close();return false}};if(!inBag){const b=B('다운받기',()=>press('down'),'outline cine-btn');Object.assign(b.dataset,{size:'large',style:'outline'});root.append(b)}
  root.append(E('p','form-error',''));modal.open({contentPattern:true,title:inBag?'수집함 속 사진':'사진을 찍었어요',description,content:root,buttons:[discard,inBag?download:keep],onClose:()=>{if(!o.hidden)press('close')}})});return r}}
/* ── 사진 결과(운영 #qa68photo): 사진첩이 수집함으로 옮겨져 문구를 맞춤 ── */
setInterval(()=>safe(()=>{const o=$('qa68photo');if(!o||o.hidden)return;const k=o.querySelector('[data-ph=keep]');if(k&&k.textContent.trim()==='가방에 넣기')k.textContent='수집함에 넣기';const d=o.querySelector('#qa68-desc');if(d&&d.textContent.includes('가방에 넣어'))d.textContent=d.textContent.replace('가방에 넣어','수집함에 넣어')}),400);

/* ── 후원(운영 #qa266 단계별 팝업): 팝업은 숨기고 같은 내용을 원본 모달(극장 후원 · 후원 방법 · 송금하기)로 비춘다.
   버튼은 운영 팝업의 버튼을 그대로 눌러 계좌 복사 · 송금 링크 · 광고 재생 · 기부 기록이 운영 처리 그대로 흐른다. ── */
{const IC={heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.6 7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',pay:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h3"/>',ad:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',ext:'<path d="M13 5h6v6m0-6-9 9m8-1v6H5V6h6"/>',cp:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'},
 ico=k=>{const n=E('span');n.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(IC[k]||IC.ext)+'</svg>';return n.firstChild},
 DESC={pay:'계좌번호 확인 및 복사',ad:'광고 한 편으로 후원하기',yt:'채널 구독으로 응원하기',cp:'눌러서 복사',go:'새 창에서 열기'},ICK={pay:'pay',ad:'ad',yt:'ext',cp:'cp',go:'ext'};
 let donEl=null,donT=0;const mine=()=>modal.isOpen()&&!!modal.element.querySelector('.ui545-don');
 const sync=()=>safe(()=>{const e=$('qa266');
  if(!e){if(donEl){donEl=null;clearTimeout(donT);donT=setTimeout(()=>{if(!$('qa266')&&mine())modal.close()},700)}return}
  if(e===donEl)return;donEl=e;clearTimeout(donT);e.classList.add('ui545-proxied');
  const p=e.querySelector(':scope>p'),sp=e.querySelector(':scope>span'),ls=[...e.querySelectorAll('.ls button')],rb=[...e.querySelectorAll('.r button')],t=p?p.textContent.trim():'';
  const root=E('div','vc-entry ui545-don cine-content-stack'),first=/계속 운영/.test(t),methods=/어떻게 도와/.test(t);let title=t;const press=b=>()=>{b.click();return false};
  const back=fn=>()=>{const n=e.querySelector('[data-k=no]');if(n)n.click();setTimeout(()=>safe(fn),520);return false};
  let buttons;
  if(first){title='극장 후원';const head=E('div','en-support-head cine-content-description');head.append(ico('heart'),E('h3','cine-content-description__body',t));if(sp)head.append(E('p','en-sub cine-content-description__caption',sp.textContent));root.append(head);
   buttons=rb.map(b=>b.dataset.k==='no'?{label:'괜찮아요',cancel:true}:{label:b.textContent.trim(),primary:b.classList.contains('pri'),onClick:press(b)})}
  else{if(methods){title='후원 방법';const intro=E('div','cine-content-description');intro.append(E('p','en-sub cine-content-description__body',t));if(sp)intro.append(E('p','cine-content-description__caption',sp.textContent));root.append(intro)}else if(sp){const acc=E('div','en-account cine-content-description');acc.append(E('small','en-sub cine-content-description__caption','후원 계좌'),E('strong','cine-content-description__body',sp.textContent.trim()));root.append(acc)}
   if(ls.length){const section=E('div','cine-content-section'),opts=E('div','en-support-options cine-content-section__body');for(const b of ls){const k=b.dataset.k,o=E('button','en-option cine-label-row'),tx=E('div','cine-label-row__text');o.type='button';tx.append(E('b','',b.textContent.trim()));if(DESC[k])tx.append(E('small','',DESC[k]));o.append(ico(ICK[k]||'ext'),tx,U.chevronRight());o.onclick=()=>b.click();opts.append(o)}section.append(opts);root.append(section)}
   buttons=[{label:'뒤로',onClick:back(methods?()=>window.qa266Theater():()=>window.qa266Choose(window.qa266Cfg()))}]}
  modal.open({reuse:mine(),listPattern:'content',title,content:root,buttons,focusHeading:first,onClose:()=>{const x=donEl;if(x&&x.isConnected){const n=x.querySelector('[data-k=no]');if(n)n.click()}}})});
 new MutationObserver(sync).observe(D.body,{childList:true})}

/* ── 내 캐릭터를 누르면: 이름 수정 · 의상 변경 ─────────── */
const pop=E('div','vc-self-pop');pop.hidden=true;pop.setAttribute('role','menu');pop.setAttribute('aria-label','내 캐릭터');pop.style.position='fixed';D.body.append(pop);
for(const [key,label,ico] of [['name','이름 수정','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m16 4 4 4M4 20l4-.8L20 7.2a2.8 2.8 0 0 0-4-4L4 15.2Z"/></svg>'],['character','의상 변경','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 3-5 3 2 5 3-1v10h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0Z"/></svg>']]){const b=B('',()=>{pop.hidden=true;safe(()=>qa40Open(key))});b.innerHTML=ico+'<span>'+label+'</span>';b.setAttribute('role','menuitem');pop.append(b)}
for(const t of ['pointerdown','pointerup','click','touchstart','touchend'])pop.addEventListener(t,e=>e.stopPropagation());
let downAt=null;addEventListener('pointerdown',e=>{if(!pop.hidden&&!pop.contains(e.target))pop.hidden=true;downAt=e.target&&e.target.tagName==='CANVAS'?{x:e.clientX,y:e.clientY}:null},true);
addEventListener('pointerup',e=>{/* 12/04 요청: 내 캐릭터 터치 팝오버 제거(이름 수정·의상 변경은 HUD 「캐릭터」로 진입). NPC 메뉴는 그대로 */downAt=null;return;const d=downAt;if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)>8)return;safe(()=>{if(!me||typeof EAT!=='undefined'&&EAT&&!EAT.cancel)return;/* 먹는 중엔 운영의 '그만 먹기'가 우선 */if(D.querySelector('dialog[open]')||!$('pn').hidden)return;
  const mh=AVATAR_HITS.find(h=>h.userData.giftAvatar===me);if(!mh)return;const rc=new THREE.Raycaster();rc.setFromCamera({x:e.clientX/innerWidth*2-1,y:-e.clientY/innerHeight*2+1},C);if(!rc.intersectObject(mh,false).length)return;
  pop.hidden=false;const w=144,h=pop.offsetHeight||96;pop.style.left=Math.max(8,Math.min(innerWidth-w-8,e.clientX+12))+'px';pop.style.top=Math.max(8,Math.min(innerHeight-h-8,e.clientY-h/2))+'px'})},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden)pop.hidden=true});
U.selfMenu=pop;
/* 2026-12-01: restore the original QA386 mobile full-auditorium framing.
   Do not overwrite the camera aspect or lens shift with a 3:2 crop.
   Keep projected video inside the visible viewport, preserving the source aspect. */
(()=>{if(typeof place==='function'){const _p=place;U._prodPlace=_p;place=function(){const r=_p.apply(this,arguments);safe(()=>{if(!D.body.classList.contains('inhall')||(typeof FULL!=='undefined'&&FULL))return;const e=$('cine').style,L=parseFloat(e.left),T=parseFloat(e.top),Wd=parseFloat(e.width),Hd=parseFloat(e.height);if(!(Wd>0&&Hd>0))return;
 const x0=Math.max(L,0),x1=Math.min(L+Wd,innerWidth),y0=Math.max(T,0),y1=Math.min(T+Hd,innerHeight);if(x1<=x0||y1<=y0)return;
 if(L<0||T<0||L+Wd>innerWidth||T+Hd>innerHeight){const sc=Math.min((x1-x0)/Wd,(y1-y0)/Hd),w=Wd*sc,h=Hd*sc;e.left=(x0+(x1-x0-w)/2)+'px';e.top=(y0+(y1-y0-h)/2)+'px';e.width=w+'px';e.height=h+'px'}
 const w_=$('watch');if(w_){w_.style.left='50%';w_.style.top='50%'}});return r}}
 U.hallCrop=()=>false})();

/* ── 전체 덮개(초대장·획득·크게 보기)가 떠 있는 동안 3D 말풍선·안내 말풍선을 숨겨 글자가 겹치지 않게 ── */
const coverBubbleMasks=new Map();
function syncCover(){const pn=$('pn'),on=!!((pn&&!pn.hidden&&pn.querySelector('.iv2-card'))||D.querySelector('dialog.iv-full-view[open]')||$('qa338v')||$('qa336v')||$('vc-onboarding'));D.documentElement.classList.toggle('ui545-cover',on);
 /* Include the local avatar and preserve the original render-layer masks. */
 if(on){const avatars=new Set(NPCS);if(typeof me!=='undefined'&&me)avatars.add(me);
  const active=new Set();for(const n of avatars){const b=n&&n.userData&&n.userData.b;if(!b||!b.isObject3D)continue;b.traverse(o=>{active.add(o);if(!coverBubbleMasks.has(o))coverBubbleMasks.set(o,o.layers.mask);o.layers.set(31)})}
  for(const [o,mask] of coverBubbleMasks){if(!active.has(o)){o.layers.mask=mask;coverBubbleMasks.delete(o)}}
 }else{for(const [o,mask] of coverBubbleMasks)o.layers.mask=mask;coverBubbleMasks.clear()}}
setInterval(()=>safe(syncCover),100);

})();
