/* QA484 · V5.45 나머지 화면: 상영관(좌석표·관람 모드·자막·숨김), 상영관 앞 영화 정보, 선물 고르기, 안내창, 퀴즈, 후원, 사진, 내 캐릭터 메뉴 */
(()=>{'use strict';const U=window.UI545;if(!U)return;const modal=U.modal,D=document,$=id=>D.getElementById(id);
const E=(t,c,s)=>{const n=D.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n};
const B=(text,fn,cls)=>{const n=E('button',cls,text);n.type='button';n.onclick=fn;return n};
const safe=(fn,d)=>{try{return fn()}catch(e){return d}};const notify=t=>safe(()=>toast(t));
const ok=(label='확인',onClick)=>({label,primary:true,onClick});const cancel={label:'취소',cancel:true};
const layer=D.querySelector('#ui545 .vc-zone-hud');

/* ── 상영관 앞 영화 정보 · 준비 중 ───────────────────── */
U.openClosedHall=h=>{const name=safe(()=>hallCfg(h).name,'2관'),root=E('div','vc-entry'),cl=E('div','en-closed');cl.append(E('h3','','준비 중입니다'),E('p','en-sub','상영작을 모집하고 있어요'));root.append(cl);
 modal.open({title:name+' 영화 정보',content:root,buttons:[{label:'상영작 모집',primary:true,onClick:()=>{setTimeout(()=>safe(()=>A.recruit({})),0)}}]})};
if(typeof showBoard==='function'){const _sb=showBoard;showBoard=function(cv,hall){if(hall!=null){const f=safe(()=>U.hallFilm(hall),null);if(f){U.openFilmInfo(f);return}}return _sb.apply(this,arguments)}}
safe(()=>{PANELS.closedh=h=>U.openClosedHall(h)});

/* ── 상영관: 관람 모드 ─────────────────────────────────── */
let viewMode='normal';const ZOOM=1.65;
const applyZoom=()=>safe(()=>{const inHall=D.body.classList.contains('inhall'),seated=!!(me&&me.userData.seat&&me.userData.seat.kind==='cine');const z=inHall&&seated&&viewMode==='wide'?ZOOM:1;if(Math.abs((C.zoom||1)-z)>.001){C.zoom=z;C.updateProjectionMatrix()}if(!inHall&&viewMode!=='normal')viewMode='normal'});
setInterval(applyZoom,300);
U.openViewMode=()=>{const cur=safe(()=>FULL,0)?'video':viewMode,r=E('div','vc-extra');
 for(const [k,t,d] of [['normal','일반 관람','상영관 공간과 스크린'],['wide','스크린 확대','스크린 중심의 확대 시점'],['video','영상 전체화면','스크린 영역만 표시']]){r.append(B(t+' · '+d,()=>{modal.close();viewMode=k==='video'?viewMode:k;safe(()=>{if(k==='video'){if(!FULL)A.cfull()}else if(FULL)A.cfull()});applyZoom();U.sync()},'outline'+(cur===k?' selected':'')))}
 modal.open({title:'관람 모드',content:r,buttons:[]})};

/* ── 상영관: 좌석 · 상태 자막, 관람 중 4초 뒤 HUD 숨김 ── */
const cap=E('div','vc-zone-caption');cap.hidden=true;layer.append(cap);let idleT=0;
const arm=()=>{clearTimeout(idleT);layer.classList.remove('is-idle');const dock=layer.querySelector('.vc-dock');if(!layer.hidden&&dock&&dock.dataset.playing==='true')idleT=setTimeout(()=>{if(!D.querySelector('dialog[open]')&&$('pn').hidden)layer.classList.add('is-idle')},4000)};
for(const t of ['pointermove','pointerdown','keydown','touchstart'])addEventListener(t,arm,{passive:true,capture:true});
setInterval(()=>{safe(()=>{const inHall=!layer.hidden&&layer.dataset.zone==='hall',sp=me&&me.userData.seat,seated=inHall&&sp&&sp.kind==='cine';
  if(!seated){cap.hidden=true;return}const dock=layer.querySelector('.vc-dock'),playing=dock&&dock.dataset.playing==='true',paused=!playing&&!!(window.QA421P&&curSp),done=!!CINE_DONE;
  const label=String(sp.label||'').trim(),state=done?'상영 종료':playing?'관람 중':paused?'일시정지':'착석',t=(label?label+' · ':'')+state;if(cap.textContent!==t)cap.textContent=t;cap.hidden=false});
 const dock=layer.querySelector('.vc-dock');if(!dock||dock.dataset.playing!=='true')layer.classList.remove('is-idle');else if(!idleT)arm()},700);

/* ── 상영관: 좌석표(운영 #qa127map)에 화면 이름표 · 좌석 번호 ── */
setInterval(()=>safe(()=>{const m=$('qa127map');if(!m||m.hidden||m.classList.contains('min'))return;const scr=m.querySelector('.scr'),g=m.querySelector('.g');if(!scr||!g)return;
 if(!m.querySelector('.vc-zone-screen-label')){const l=E('div','vc-zone-screen-label','SCREEN');scr.after(l)}
 const bs=[...g.querySelectorAll('button')];if(!bs.length||bs[0].dataset.ui545)return;const per=bs.filter(b=>b.offsetTop===bs[0].offsetTop).length||8;
 bs.forEach((b,i)=>{b.dataset.ui545='1';const lab=String.fromCharCode(65+Math.floor(i/per))+(i%per+1);if(!b.textContent.trim())b.textContent=lab;if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',lab+' 좌석')})}),500);

/* ── 선물 고르기: 고르는 화면만 바꾸고, 건네기는 운영(#qa295)의 처리 그대로 ── */
if(typeof window.qa295Open==='function'){const _g=window.qa295Open;window.qa295Open=function(target){_g.apply(this,arguments);const w=$('qa295');if(!w)return;const L=safe(()=>qa295Items(),[]);const r=E('div','vc-extra');
  const pick=i=>{modal.close();const b=w.querySelector('.it[data-i="'+i+'"]');if(b)b.click();else w.remove()};
  for(const [title,f] of [['손에 든 것',x=>x.t==='held'],['수집함 · 소품·패키지',x=>x.t==='keep'||x.t==='wrap'],['수집함 · 카드',x=>x.t==='card']]){const g=L.map((x,i)=>[x,i]).filter(([x])=>f(x));if(!g.length)continue;const grid=E('div','cards');r.append(E('h3','',title),grid);
   for(const [x,i] of g){const b=B('',()=>pick(i),'gift-slot'),frame=E('div','gift-image');frame.dataset.kind=x.t==='card'?'card':'snack';if(x.img){const im=E('img');im.alt='';im.src=x.img;im.onerror=()=>{im.remove();frame.append(E('span','noimg','이미지 준비 중'))};frame.append(im)}else frame.append(E('span','noimg','이미지 준비 중'));b.append(frame,E('span','',x.nm));grid.append(b)}}
  if(!r.children.length)r.append(E('p','empty','선물할 것이 없어요.'));
  modal.open({title:(safe(()=>target.userData.displayName,'')||'')+'에게 주기',description:'건네줄 선물을 골라 주세요.',content:r,buttons:[],onClose:()=>{const x=$('qa295');if(x)x.remove()}})}}

/* ── 안내창(notice) → 공통 모달 ─────────────────────── */
if(typeof notice==='function'){const _n=notice;U._prodNotice=_n;notice=function(t,sub,btns){try{const body=E('div','ui545-notice');body.innerHTML=String(sub||'');/* 운영이 만든 문구(이름은 운영에서 이미 escape) */
  const bs=(btns&&btns.length?btns:[['확인',null]]).map((b,i,a)=>({label:b[0],primary:i===0,onClick:()=>{const f=b[1];if(f)setTimeout(()=>safe(f),0)}}));if(bs.length===2)bs.reverse();/* 모달은 [보조][주] 순서 */
  const tt=E('div');tt.innerHTML=String(t||'안내');modal.open({title:tt.textContent,content:body.textContent.trim()?body:null,buttons:bs})}catch(e){return _n.apply(this,arguments)}}}

/* ── 퀴즈(운영 #pn): 보기 앞 A·B·C·D ───────────────────── */
safe(()=>{const _q=PANELS.quiz;if(typeof _q!=='function')return;PANELS.quiz=function(){const r=_q.apply(this,arguments);safe(()=>{const pn=$('pn');pn.dataset.ui='quiz';[...pn.querySelectorAll('.pin button[data-a="quizans"],.pin button[data-a="ctans"]')].forEach((b,i)=>{if(!b.querySelector('.letter')){const l=E('span','letter',String.fromCharCode(65+i));b.prepend(l)}})});return r}});

/* ── 사진 결과(운영 #qa68photo): 사진첩이 수집함으로 옮겨져 문구를 맞춤 ── */
setInterval(()=>safe(()=>{const o=$('qa68photo');if(!o||o.hidden)return;const k=o.querySelector('[data-ph=keep]');if(k&&k.textContent.trim()==='가방에 넣기')k.textContent='수집함에 넣기';const d=o.querySelector('#qa68-desc');if(d&&d.textContent.includes('가방에 넣어'))d.textContent=d.textContent.replace('가방에 넣어','수집함에 넣어')}),400);

/* ── 후원 안내(운영 #qa266): 단계별 제목 줄과 하트 아이콘 — 내용·버튼·흐름은 운영 그대로 ── */
new MutationObserver(()=>safe(()=>{const e=$('qa266');if(!e||e.dataset.ui545)return;e.dataset.ui545='1';const p=e.querySelector(':scope>p'),t=p?p.textContent:'';const first=/계속 운영|후원할까요/.test(t),title=first?'극장 후원':/어떻게 도와/.test(t)?'후원 방법':t;
 const head=E('div','ui545-don-head');head.append(E('strong','',title));const x=B('',()=>{const n=e.querySelector('[data-k=no]');if(n)n.click()},'ui545-don-x');x.setAttribute('aria-label','닫기');x.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.333" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>';head.append(x);e.prepend(head);
 if(first&&p){const ic=E('span','ui545-don-heart');ic.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.6 7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>';p.before(ic)}else if(p&&title===t)p.hidden=true})).observe(D.body,{childList:true});

/* ── 내 캐릭터를 누르면: 이름 수정 · 의상 변경 ─────────── */
const pop=E('div','vc-self-pop');pop.hidden=true;pop.setAttribute('role','menu');pop.setAttribute('aria-label','내 캐릭터');pop.style.position='fixed';D.body.append(pop);
for(const [key,label,ico] of [['name','이름 수정','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m16 4 4 4M4 20l4-.8L20 7.2a2.8 2.8 0 0 0-4-4L4 15.2Z"/></svg>'],['character','의상 변경','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 3-5 3 2 5 3-1v10h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0Z"/></svg>']]){const b=B('',()=>{pop.hidden=true;safe(()=>qa40Open(key))});b.innerHTML=ico+'<span>'+label+'</span>';b.setAttribute('role','menuitem');pop.append(b)}
for(const t of ['pointerdown','pointerup','click','touchstart','touchend'])pop.addEventListener(t,e=>e.stopPropagation());
let downAt=null;addEventListener('pointerdown',e=>{if(!pop.hidden&&!pop.contains(e.target))pop.hidden=true;downAt=e.target&&e.target.tagName==='CANVAS'?{x:e.clientX,y:e.clientY}:null},true);
addEventListener('pointerup',e=>{const d=downAt;downAt=null;if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)>8)return;safe(()=>{if(!me||typeof EAT!=='undefined'&&EAT&&!EAT.cancel)return;/* 먹는 중엔 운영의 '그만 먹기'가 우선 */if(D.querySelector('dialog[open]')||!$('pn').hidden)return;
  const mh=AVATAR_HITS.find(h=>h.userData.giftAvatar===me);if(!mh)return;const rc=new THREE.Raycaster();rc.setFromCamera({x:e.clientX/innerWidth*2-1,y:-e.clientY/innerHeight*2+1},C);if(!rc.intersectObject(mh,false).length)return;
  pop.hidden=false;const w=144,h=pop.offsetHeight||96;pop.style.left=Math.max(8,Math.min(innerWidth-w-8,e.clientX+12))+'px';pop.style.top=Math.max(8,Math.min(innerHeight-h-8,e.clientY-h/2))+'px'})},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden)pop.hidden=true});
U.selfMenu=pop;
/* ── 전체 덮개(초대장·획득·크게 보기)가 떠 있는 동안 3D 말풍선·안내 말풍선을 숨겨 글자가 겹치지 않게 ── */
let hidB=[];setInterval(()=>safe(()=>{const pn=$('pn'),on=!!((pn&&!pn.hidden&&pn.querySelector('.iv2-card'))||D.querySelector('dialog.iv-full-view[open]')||$('qa338v')||$('qa336v'));D.documentElement.classList.toggle('ui545-cover',on);
 if(on){for(const n of NPCS){const b=n&&n.userData&&n.userData.b;if(b&&b.visible){b.visible=false;hidB.push(b)}}}else if(hidB.length){for(const b of hidB)b.visible=true;hidB=[]}}),200);

})();
