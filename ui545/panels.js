/* QA484 · V5.45 티켓 · 영화 정보 · 감상평 · 상영 종료 · 주문 — 운영 흐름(발권·펀칭·광고 주문·시청 기록)은 그대로 두고 화면만 연결 */
(()=>{'use strict';const U=window.UI545;if(!U)return;const modal=U.modal,D=document;
const E=(t,c,s)=>{const n=D.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n};
const B=(text,fn,cls)=>{const n=E('button',cls,text);n.type='button';n.onclick=fn;return n};
const safe=(fn,d)=>{try{return fn()}catch(e){return d}};const notify=t=>safe(()=>toast(t));
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ok=(label='확인',onClick)=>({label,primary:true,onClick});const cancel={label:'취소',cancel:true};
const escA=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ── 티켓: 한 가지 그림(Figma 487:5880)을 매표소·가방·크게 보기에서 함께 쓴다 ── */
const clamp=(v,a,b,d)=>Number.isFinite(+v)?Math.max(a,Math.min(b,+v)):d;
/* 펀칭 자리는 티켓마다 한 번 정해 저장한 값(punchX·punchY)을 쓴다. 글자와 겹치지 않는 오른쪽 위 범위로만. */
U.ticketView=t=>({punched:!!t.punched,punchX:clamp(t.punchX,70,83,76),punchY:clamp(t.punchY,11,17,13),no:safe(()=>tcNo(t.no),String(t.no||'000001'))});
const ticketEl=o=>window.cinemaTicketPreview({hall:o.hn||'',title:o.title||''},{punched:!!o.punched,punchX:clamp(o.punchX,70,83,76),punchY:clamp(o.punchY,11,17,13),no:o.no||'000001'});
if(typeof tc3==='function'){const _tc3=tc3;U._prodTc3=_tc3;
 tc3=function(o){o=o||{};const tag=o.tag||'div',d={hn:o.hn||'',title:o.title||'',no:o.no||'',punched:!!o.punched,punchX:o.punchX,punchY:o.punchY};
  return `<${tag} class="tc3 ui545-tc3 vc-entry ${o.cls||''}" data-punched="${!!o.punched}" data-tk="${escA(JSON.stringify(d))}"${o.attrs||''}>${ticketEl(d).outerHTML}${o.act?`<span class="ui545-tk-act">${escA(o.act)}</span>`:''}</${tag}>`}}
if(typeof qa13Punch==='function'){const _p=qa13Punch;
 qa13Punch=function(w){if(!w||!w.classList||!w.classList.contains('ui545-tc3'))return _p(w);
  const p={x:Math.round(70+Math.random()*13),y:Math.round(11+Math.random()*6)},d=safe(()=>JSON.parse(w.dataset.tk),{});d.punched=true;d.punchX=p.x;d.punchY=p.y;w.dataset.tk=JSON.stringify(d);w.dataset.punched='true';
  const old=w.querySelector('.en-ticket');if(old)old.replaceWith(ticketEl(d));safe(()=>w.animate([{transform:'none'},{transform:'translateY(4px)'},{transform:'none'}],{duration:220}));safe(()=>beep());return p}}

/* ── 영화 정보 ─────────────────────────────────────────── */
const hallFilm=h=>safe(()=>{const hl=hallCfg(h),s=listS(hl,nowS(),1)[0],f=(s&&s.film)||nowFilm(hl),i=filmBoardInfo(hl,f),yt=/^[\w-]{11}$/.test(f.id||'');return {hall:hl.name,hallId:hl.id,id:f.id,title:i.title,credit:i.credit,duration:i.duration,syn:i.syn,src:i.thumb||(yt?'https://i.ytimg.com/vi/'+f.id+'/mqdefault.jpg':''),info:i,raw:f}},null);
U.hallFilm=hallFilm;
function openFilmInfo(f,back){if(!f)return;const root=E('div','vc-entry'),i=f.info||{};
 {/* 원본처럼 16:9 그림 틀은 항상 둔다. 그림이 없거나 못 불러오면 운영 상영작 색만 채운다(원본의 예시 그림과 그 표시는 넣지 않음) */const hero=E('div','en-hero-wrap'),blank=()=>{const ph=E('div','en-hero');ph.setAttribute('role','img');ph.setAttribute('aria-label',f.title||'');const c=f.raw&&f.raw.color;if(c)ph.style.background=c;hero.replaceChildren(ph)};
  if(f.src){const im=E('img','en-hero');im.alt=f.title;im.onerror=blank;im.src=f.src;hero.append(im)}else blank();root.append(hero)}
 const meta=E('div','en-film-meta');meta.append(E('span','en-tag',f.hall+' · 상영 중'),E('h3','',f.title),E('p','en-sub',[f.credit,f.duration].filter(Boolean).join(' · ')));root.append(meta);if(f.syn)root.append(E('p','',f.syn));root.append(E('hr','en-divider'));
 const dl=E('dl','en-details');for(const [label,value] of [['출처',i.source],['권리 근거',i.license]])if(value){const row=E('div');row.append(E('dt','',label),E('dd','',value));dl.append(row)}if(dl.childElementCount)root.append(dl);
 if(i.notice)root.append(E('p','en-notice',i.notice));
 const actions=E('div','en-entry-cta'),en=B('입장하기',()=>{modal.close();safe(()=>PANELS.booth())},'en-btn primary'),rv=B('감상평 보드',()=>openReviews(f,()=>openFilmInfo(f,back)),'en-btn');actions.append(en,rv);root.append(actions);
 modal.open({reuse:true,title:'영화 정보',content:root,buttons:back?[{label:'목록',onClick:()=>{back();return false}}]:[]})}
U.openFilmInfo=openFilmInfo;

/* ── 감상평: 별점(1~5) + 선택 한줄평. 서버(/api/reviews, 사용자 uid · 작품 id 기준)에 저장하고 내 수첩 감상기록에도 남긴다 ── */
const SK='aic.rv.stars';const uid=()=>J('aic.uid','');
const myName=()=>String(window.MYNAME||safe(()=>localStorage.getItem('aic.nick'),'')||'관객').replace(/^"|"$/g,'').slice(0,12)||'관객';
const titleOf=id=>{let t='';safe(()=>CFG.HALLS.forEach(hl=>hl.films.forEach(f=>{if(f.id===id)t=filmBoardInfo(hl,f).title})));return t};
async function rvApi(method,body,q){const r=await fetch('/api/reviews'+(q||''),{method,headers:body?{'content-type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined,cache:'no-store'});if(!r.ok)throw new Error(String(r.status));return r.json()}
async function rvLoad(id){if(location.protocol==='file:')return null;try{const j=await rvApi('GET',null,'?uid='+encodeURIComponent(uid())+'&ids='+encodeURIComponent(id));return j&&j.ok&&j.films?j.films[id]:null}catch(e){return null}}
U.myReviews=()=>{const S=J(SK,{});return Object.keys(S).filter(id=>S[id]&&S[id].s>=1).map(id=>({id,title:S[id].title||titleOf(id)||'영화',rating:S[id].s,text:S[id].t||'',date:new Date(S[id].ts||Date.now()).toLocaleDateString('ko-KR'),updated:S[id].ts||0})).sort((a,b)=>b.updated-a.updated)};
U.editReview=item=>openReviews({id:item.id,title:item.title,hall:''},()=>U.inv.open('bag','reviews'),true);
async function openReviews(f,back,personal){if(!f||!f.id){notify('상영 정보를 불러오지 못했어요');return}
 const S=J(SK,{}),local=S[f.id]||null;let srv=null;const can=safe(()=>QA21.watched(f.id),false);
 const draw=()=>{const r=E('div','vc-extra vc-review541');r.append(E('p','muted',[f.hall,f.title].filter(Boolean).join(' · ')));
  const mine=srv&&srv.my&&srv.my.s?{rating:srv.my.s,text:srv.my.t}:local?{rating:local.s,text:local.t}:null;
  /* 평균은 서버 집계값. 서버에 닿지 않으면 이 브라우저의 내 기록만 보여 준다 */
  const rated=srv?srv.rated||0:(local?1:0),avg=srv?srv.avg:(local?local.s:null);
  const summary=E('div','vc-rating-summary');summary.append(E('span','vc-rating-display','★'),E('strong','',avg==null?'평가 없음':Number(avg).toFixed(1)+' / 5'),E('small','muted',rated+'명 평가'));r.append(summary);
  if(can||mine){let rating=mine?mine.rating:0;const form=E('section','vc-rating-form');form.append(E('strong','','내 별점'));const stars=E('div','vc-rating-stars');stars.setAttribute('role','group');stars.setAttribute('aria-label','별점 선택');
   const value=E('p','muted vc-rating-value','');const field=E('textarea');field.rows=2;field.maxLength=40;field.placeholder='한줄평을 남겨 보세요 (선택, 40자)';field.setAttribute('aria-label','감상평 (선택)');field.value=mine?mine.text||'':'';const cnt=E('div','counter',field.value.length+'/40');
   const save=B(mine?'기록 수정':'기록 남기기',async()=>{if(!rating||save.dataset.busy)return;save.dataset.busy='1';save.disabled=true;const text=field.value.replace(/\s+/g,' ').trim().slice(0,40),ts=Date.now();
    const S2=J(SK,{});S2[f.id]={s:rating,t:text,ts,title:f.title};W(SK,S2);/* 내 수첩 기록 */
    let saved=false;try{const j=await rvApi('POST',{op:'review',id:f.id,uid:uid(),stars:rating,text,name:myName()});if(j&&j.ok){srv=j.film;saved=true}}catch(e){}
    safe(()=>QA21.pull(true));notify(saved?'수첩에 감상기록을 남겼어요.':'수첩에 남겼어요. 보드에는 연결되면 다시 올려 주세요.');
    if(personal)U.inv.open('bag','reviews');else openReviews(f,back)},'vc-review-save');
   const update=()=>{[...stars.children].forEach((b,i)=>{b.textContent=i<rating?'★':'☆';b.setAttribute('aria-pressed',String(i+1===rating));b.classList.toggle('filled',i<rating)});value.textContent=rating?rating+'점 / 5점':'별점을 선택해 주세요';save.disabled=!rating};
   for(let i=1;i<=5;i++){const b=B('☆',()=>{rating=i;update()},'vc-star');b.setAttribute('aria-label',i+'점');stars.append(b)}field.oninput=()=>cnt.textContent=field.value.length+'/40';update();
   form.append(stars,value,field,cnt,save,E('p','muted vc-review-note','별점과 한줄평은 보드에 표시되고 내 수첩에도 기록돼요.'));r.append(form)}
  else r.append(E('p','note muted','이 영화를 1분 이상 보면 별점과 감상평을 남길 수 있어요.'));
  r.append(E('hr','rule'),E('h3','','관객 감상평'));const list=E('div','group');
  const comments=srv?(srv.reviews||[]).filter(x=>x.t):safe(()=>QA21.data(f.id).reviews,[]).filter(x=>x.t);
  if(!comments.length)list.append(E('p','empty','아직 남긴 감상평이 없어요.'));else for(const c of comments){const row=E('div','review');row.append(E('strong','',c.n||'관객'));if(c.s)row.append(E('div','vc-rating-display','★'.repeat(c.s)+'☆'.repeat(5-c.s)));row.append(E('p','',c.t));list.append(row)}
  r.append(list);modal.open({reuse:true,title:personal?'감상기록 수정':'감상평 보드',content:r,buttons:back?[{label:'뒤로',onClick:()=>{back();return false}}]:[ok('닫기')]})};
 draw();const got=await rvLoad(f.id);if(got&&modal.isOpen()&&modal.element.querySelector('.vc-review541')){srv=got;draw()}}
U.openReviews=openReviews;
safe(()=>{window.qa288Open=h=>openReviews(hallFilm(h))});
safe(()=>{QA21.openReview=id=>{let f=null;safe(()=>CFG.HALLS.forEach(hl=>hl.films.forEach(x=>{if(x.id===id){const i=filmBoardInfo(hl,x);f={id,title:i.title,hall:hl.name,info:i}}})));openReviews(f||{id,title:titleOf(id),hall:''})}});

/* ── 상영 종료 ─────────────────────────────────────────── */
let endShown=null;const okUrl=u=>/^https?:\/\//i.test(String(u||''));
function showFilmEnd(f){const i=f.info||{},d=safe(()=>QA21.data(f.id),{})||{};let sat=d.liked?true:d.disliked?false:null;
 const content=E('div','vc-film-end'),icon=E('span');icon.innerHTML='<svg class="end-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 9l-1-4 17-4 1 4zM6 4l3 3m3-5 3 3"/></svg>';
 const credits=E('div','end-credit');credits.append(E('strong','',f.title),E('small','',f.credit||''));content.append(icon,E('h2','','영화가 끝났습니다.'),credits);
 const rating=E('div','vc-end-rating');rating.append(E('p','vc-end-question','영화 재미있게 보셨나요?'));const choices=E('div','vc-end-choices');choices.setAttribute('role','group');choices.setAttribute('aria-label','관람 만족도');
 const status=E('p','vc-end-status',sat===null?'':'의견을 남겨주셔서 감사합니다.');status.setAttribute('aria-live','polite');
 for(const [label,value] of [['예',true],['아니오',false]]){const b=E('button','vc-end-choice',label);b.type='button';b.setAttribute('aria-pressed',String(sat===value));b.onclick=()=>{sat=value;safe(()=>QA21.rate(f.id,value));for(const c of choices.children)c.setAttribute('aria-pressed',String(c===b));status.textContent='의견을 남겨주셔서 감사합니다.'};choices.append(b)}
 rating.append(choices,status);content.append(rating);const yt=okUrl(i.yt)?i.yt:'';if(yt)content.append(E('p','','감독의 다른 작품도 만나보세요.'));
 const more=E('div','en-between');more.append(B('감상평 남기기',()=>openReviews(f,()=>showFilmEnd(f)),'outline'));content.append(more);
 const buttons=[];if(yt)buttons.push({label:'감독 유튜브 바로가기',primary:true,close:false,onClick:()=>{window.open(yt,'_blank','noopener,noreferrer');return false}});
 buttons.push({label:'로비로 돌아가기',onClick:()=>{safe(()=>{const z=String(curZone(me));A.exithall({k:z[1]||String(f.hallId||1)})})}});
 const dlg=modal.open({reuse:true,title:'영화가 끝났습니다.',content,dismissible:true/* 원본은 닫을 수 없지만, 운영에서는 닫고 상영관에 남을 수 있어야 한다 */,buttons});const pb=yt&&dlg&&dlg.querySelector('.vc-modal-footer .primary');if(pb&&!pb.querySelector('svg')){const sp=E('span');sp.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h6v6m0-6-9 9m8-1v6H5V6h6"/></svg>';pb.append(sp.firstChild)}}
U.showFilmEnd=showFilmEnd;
setInterval(()=>{const done=safe(()=>!!CINE_DONE&&!!curSp&&curSp.kind==='cine',false);if(!done){endShown=null;return}
 const hall=safe(()=>curSp.hall,0),raw=safe(()=>curSp._last||(curSc&&curSc.film),null);if(!raw||!raw.id)return;const key=hall+':'+raw.id;if(endShown===key||D.querySelector('dialog[open]'))return;endShown=key;
 const f=safe(()=>{const hl=hallCfg(hall),i=filmBoardInfo(hl,raw);return {hall:hl.name,hallId:hl.id,id:raw.id,title:i.title,credit:i.credit,info:i,raw}},null);if(f)showFilmEnd(f)},700);

/* ── 매점 · 카페 · 꽃 · 아지트 바: 같은 주문 화면. 품목 · 광고 · 받기 흐름은 운영(opanel → A.obuy) 그대로 ── */
const ORDER_TITLE={shop:'매점 주문',cafe:'카페 주문',vendor:'꽃 주문',ouv:'간식 주문',cbcafe:'아지트 카페 주문',cbwine:'와인 바 주문',cbsnack:'스낵 바 주문'};
if(typeof opanel==='function'&&typeof openCinemaOrder==='function'){const _op=opanel;U._prodOpanel=_op;
 opanel=function(v){if(!safe(()=>MENU[v],null))return _op.apply(this,arguments);if(v==='ouv'&&safe(()=>snackPurchaseBlocked(),true)){notify('상영 중에는 간식을 구매할 수 없어요');return}
  if(ORD&&ORD.st!=='compose')return _op.apply(this,arguments);/* 진행 중 주문 안내 · 바로 받기는 운영 처리 */
  safe(()=>closePanel());if(!ORD||ORD.v!==v)ORD={v,q:{},ad:false,st:'compose'};const room=v==='vendor'?Infinity:safe(()=>snackRoom(),0);if(room<=0){notify('간식은 5개까지만 구매할 수 있어요');return}
  const items=MENU[v].map(k=>{const held=HELD.some(x=>x.k===k);return {id:k,name:IT[k][1],desc:safe(()=>(window.QA177&&QA177.desc(k))||window.QA115_DESC[k],'')||'',disabled:held,src:safe(()=>window.qa115Thumb(k),'')}});
  U.setActive(null);
  const submit=ids=>{if(!safe(()=>snackPurchaseGuard(v,ids),false))return false;ORD={v,q:{},ad:false,st:'compose'};ids.forEach(k=>{ORD.q[k]=1});setTimeout(()=>safe(()=>A.obuy()),0);return true};
  if(['vendor','cbcafe','cbwine','cbsnack'].includes(v)){/* 핸드오프: 꽃 · 아지트 카페/와인/스낵 바는 카드 격자 + 'n개 선택' */
   const r=E('div','vc-extra'),grid=E('div','cards'),sel=new Set(),status=E('div','capacity','0개 선택');r.append(E('p','muted',room<=0?'가방이 가득 찼어요. 먼저 먹거나 버려 주세요.':'원하는 메뉴를 선택해 주세요.'),grid,status);let sb=null;
   for(const it of items){const b=B('',()=>{if(it.disabled)return;if(sel.has(it.id))sel.delete(it.id);else{if(sel.size>=room){notify('간식은 5개까지만 구매할 수 있어요');return}sel.add(it.id)}b.setAttribute('aria-pressed',String(sel.has(it.id)));status.textContent=sel.size+'개 선택';if(sb)sb.disabled=!sel.size},'gift-slot'),frame=E('div','gift-image');frame.dataset.kind='snack';
    if(it.src){const im=E('img');im.alt='';im.onerror=()=>{im.remove();frame.append(E('span','noimg','이미지 준비 중'))};im.src=it.src;frame.append(im)}else frame.append(E('span','noimg','이미지 준비 중'));b.append(frame,E('span','',it.name+(it.disabled?' · 가방에 있어요':'')));b.setAttribute('aria-pressed','false');b.disabled=!!it.disabled;if(it.desc)b.title=it.desc;grid.append(b)}
   const dlg=modal.open({theme:'cream',title:ORDER_TITLE[v]||'주문',content:r,buttons:[cancel,{label:v==='vendor'?'꽃 주문하기':'주문하기',primary:true,disabled:true,onClick:()=>{if(!sel.size)return false;return submit([...sel])}}]});sb=dlg.querySelector('.vc-modal-footer .primary');return dlg}
  const d=openCinemaOrder({modal,title:ORDER_TITLE[v]||safe(()=>VEN[v].name+' 주문','주문'),items,intro:room<=0?'가방이 가득 찼어요. 먼저 먹거나 버려 주세요.':'원하는 메뉴를 선택해 주세요.',onSubmit:submit,maxSelection:room,onLimit:()=>notify('간식은 5개까지만 구매할 수 있어요')});
  /* 이미 가방에 있는 품목 안내 문구는 운영과 같게 */
  return d}}
})();
/* 매표소: 발권·펀칭·입장 흐름은 운영 창(#pn) 그대로, 안내 줄만 핸드오프 배치로 */
(()=>{const U=window.UI545;if(!U||typeof PANELS==='undefined'||typeof PANELS.booth!=='function')return;const D=document,E=(t,c,s)=>{const n=D.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n};
 const _b=PANELS.booth;PANELS.booth=function(){const r=_b.apply(this,arguments);try{const pin=D.querySelector('#pn .pin');if(pin&&pin.querySelector('.tcw')&&!pin.querySelector('.ui545-booth-meta')){const sub=pin.querySelector(':scope>p.sub'),m=sub&&sub.textContent.match(/보유\s*(\d+)\s*\/\s*(\d+)\s*장/);
   const meta=E('div','vc-entry ui545-booth-meta'),row=E('div','en-between');row.append(E('span','en-tag','상영 중인 작품'),E('span','en-tag',m?'보유 '+m[1]+'/'+m[2]+'장':''));meta.append(row);if(sub)sub.replaceWith(meta);else pin.querySelector('.phd').after(meta);
   const note=E('div','vc-entry ui545-booth-note');note.append(E('p','en-sub','상영 시간이 따로 없어요. 티켓을 받고 좌석에 앉으면 바로 시작돼요.'));pin.append(note)}}catch(e){}return r}})();
/* 영화클럽 초대장: 운영 초대장 그림·수락 처리(A.invaccept, 중복 지급 없음)는 그대로, 문구만 획득 화면에 맞춤 */
(()=>{const U=window.UI545;if(!U||typeof PANELS==='undefined'||typeof PANELS.invite!=='function')return;const D=document;
 const _i=PANELS.invite;PANELS.invite=function(){const r=_i.apply(this,arguments);try{const pin=D.querySelector('#pn .pin'),art=pin&&pin.querySelector('.iv2');
   /* 원본: 전체 획득 오버레이(제목 · 운영 초대장 그림 · '수락하고 입장하기'). 그림은 운영이 만든 것을 그대로 옮기고, 수락은 운영 처리(A.invaccept) */
   if(art&&U.inv&&U.inv.overlay&&typeof A.invaccept==='function'){art.style.animation='none';art.style.width='100%';closePanel();
    U.inv.overlay({kind:'keep',title:'영화클럽 초대장'},{reward:true,invite:true,title:'영화클럽 초대장을 받았어요.',art,buttons:[['수락하고 입장하기',()=>A.invaccept({}),true]]})}
   else if(pin&&pin.querySelector('.iv2-card')){const h=pin.querySelector('.phd h3'),b=pin.querySelector('button.iv-ok');if(h)h.textContent='영화클럽 초대장을 받았어요.';if(b&&/수락/.test(b.textContent))b.textContent='수락하고 입장하기'}}catch(e){}return r}})();
/* 운영 공용 창의 주 버튼을 핸드오프 바닥줄([취소][주 버튼])로 — 주 버튼의 동작은 운영 그대로 */
(()=>{const U=window.UI545;if(!U||typeof PANELS==='undefined')return;const D=document;
 const foot=()=>{try{const pin=D.querySelector('#pn .pin');if(!pin||pin.querySelector('.ui545-pn-foot'))return;const b=pin.querySelector(':scope>button.p');if(!b)return;const f=D.createElement('div');f.className='ui545-pn-foot';const c=D.createElement('button');c.type='button';c.className='sec';c.textContent='취소';c.onclick=e=>{e.stopPropagation();try{closePanel()}catch(x){}};b.before(f);f.append(c,b)}catch(e){}};
 for(const k of ['recruit','quotes']){const _f=PANELS[k];if(typeof _f==='function')PANELS[k]=function(){const r=_f.apply(this,arguments);foot();return r}}})();

/* Film club board: shared native dialog; preserve existing storage and board actions. */
(()=>{'use strict';
 const U=window.UI545;if(!U||typeof PANELS==='undefined'||typeof A==='undefined'||typeof PANELS.club!=='function')return;
 const D=document,M=U.modal,E=(t,c,s)=>{const e=D.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
 const field=(t,id,label,max,placeholder)=>{const e=E(t);e.id=id;e.setAttribute('aria-label',label);e.maxLength=max;e.placeholder=placeholder;e.style.display='block';if(t==='textarea'){e.rows=4;e.style.minHeight='96px'}else e.type='text';return e};
 const wrap=(label,input)=>{const r=E('div','group'),l=E('label','',label);l.htmlFor=input.id;r.append(l,input);return r};
 const open=opts=>{const p=D.getElementById('pn');if(p&&!p.hidden)closePanel();return M.open({reuse:true,...opts})};
 PANELS.club=function(){
  const r=E('div','vc-extra vc-club-board'),title=field('input','clbf','영화 제목',40,'영화 제목을 입력하세요'),note=field('textarea','clbt','영화 단상',300,'영화에 대한 생각을 남겨 주세요');
  const count=E('p','muted','0/300');count.style.textAlign='right';note.addEventListener('input',()=>count.textContent=note.value.length+'/300');
  r.append(wrap('영화 제목',title),wrap('영화 단상',note),count);
  const notes=clubNotes();if(notes.length){r.append(E('hr','rule'),E('h3','','보드에 붙인 엽서'));for(const [i,n] of notes.entries()){const row=E('div','group');row.style.cssText='padding:12px;border:1px solid var(--modal-border);border-radius:12px';row.append(E('strong','','「'+n.f+'」'),E('small','muted',n.n),E('p','',n.t));const b=E('button','outline','엽서 크게 보기');b.type='button';b.onclick=()=>A.clubview({i:String(i)});row.append(b);r.append(row)}}
  const spec={label:'보드에 붙이기',primary:true,disabled:true,close:false,onClick:()=>{A.clubpost();return false}};
  const d=open({title:'영화 단상·엽서',description:'기억하고 싶은 영화 이야기를 남겨요. 이 브라우저에 보관하고 링크로 나눌 수 있어요.',content:r,buttons:[spec]});
  const save=d.querySelector('.vc-modal-footer .primary'),sync=()=>{spec.disabled=save.disabled=!title.value.trim()||!note.value.trim()};title.addEventListener('input',sync);note.addEventListener('input',sync);sync();return d
 };
 showClubPostcard=function(note,shared=false){
  const n=cleanClubNote(note);if(!n)return;OPEN_POSTCARD=n;
  const r=E('div','vc-extra vc-club-postcard'),card=E('article','group');card.style.cssText='padding:16px;border:1px solid var(--modal-border);border-radius:12px';card.append(E('h3','','「'+n.f+'」'),E('p','',n.t),E('small','muted',n.n));r.append(card);
  return open({title:'영화 엽서',content:r,buttons:[{label:'보드 보기',close:false,onClick:()=>{PANELS.club();return false}},{label:shared?'내 보드에 보관하기':'엽서 링크 복사하기',primary:true,close:false,onClick:async()=>{if(shared){A.clubsavecard();return false}const url=clubPostcardUrl(n);if(!url)return false;try{await navigator.clipboard.writeText(url);toast('엽서 링크를 복사했어요')}catch(e){const field=E('input');field.type='text';field.readOnly=true;field.value=url;field.setAttribute('aria-label','엽서 공유 링크');const box=E('div','vc-extra');box.append(field);open({title:'엽서 링크',description:'링크를 복사해서 전해주세요.',content:box,buttons:[{label:'뒤로',onClick:()=>{showClubPostcard(n,shared);return false}}]});field.focus();field.select()}return false}}]})
 };
})();
