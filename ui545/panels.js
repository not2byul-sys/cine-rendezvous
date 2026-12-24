/* QA484 · V5.45 티켓 · 영화 정보 · 감상평 · 상영 종료 · 주문 — 운영 흐름(발권·펀칭·광고 주문·시청 기록)은 그대로 두고 화면만 연결 */
(()=>{'use strict';const U=window.UI545;if(!U)return;const modal=U.modal,D=document;
const E=(t,c,s)=>{const n=D.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n};
const B=(text,fn,cls)=>{const n=E('button',cls,text);n.type='button';n.onclick=fn;return n};
const safe=(fn,d)=>{try{return fn()}catch(e){return d}};const notify=t=>safe(()=>toast(t));
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ok=(label='확인',onClick)=>({label,primary:true,onClick});const cancel={label:'취소',cancel:true};
const escA=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ── 티켓: 칸반 97 단일 렌더러(ui545/ticket1965.js)를 매표소 · 발권 · 검표 · 가방 목록/상세에서 함께 쓴다 ──
   저장된 데이터(방문객 번호 · 발권 월일 · 펀칭 v2)를 그대로 넘긴다. 내부 티켓 번호(no)를 방문객 번호로 쓰지 않는다. 옛 퍼센트 펀칭(punchX/Y)은 그리지 않고 기준 자리(400,85)로 */
U.ticketView=t=>({hall:t.hall,punched:!!t.punched,punch:t.punch,visitorNo:t.visitorNo,month:t.month,day:t.day,purchasedAt:t.purchasedAt});
const ticketEl=o=>window.cinemaTicketPreview({hall:o.hn||'',hallId:o.hall,title:o.title||''},U.ticketView(o));
if(typeof tc3==='function'){const _tc3=tc3;U._prodTc3=_tc3;
 tc3=function(o){o=o||{};const tag=o.tag||'div',d={hall:o.hall,hn:o.hn||'',title:o.title||'',no:o.no||'',punched:!!o.punched,punch:o.punch,visitorNo:o.visitorNo,month:o.month,day:o.day,purchasedAt:o.purchasedAt};
  return `<${tag} class="tc3 ui545-tc3 vc-entry ${o.cls||''}" data-punched="${!!o.punched}" data-tk="${escA(JSON.stringify(d))}"${o.attrs||''}>${ticketEl(d).outerHTML}${o.act?`<span class="ui545-tk-act">${escA(o.act)}</span>`:''}</${tag}>`}}
if(typeof qa13Punch==='function'){const _p=qa13Punch;
 qa13Punch=function(w,keep){if(!w||!w.classList||!w.classList.contains('ui545-tc3'))return _p(w);
  const p=keep&&keep.version===2?keep:CineTicket1965.newPunch()/* 칸반 97: 저장된 자리가 있으면 그대로, 없으면 v2 로 한 번 */,d=safe(()=>JSON.parse(w.dataset.tk),{});d.punched=true;d.punch=p;w.dataset.tk=JSON.stringify(d);w.dataset.punched='true';
  const old=w.querySelector('.cine-ticket');if(old)old.replaceWith(ticketEl(d));safe(()=>w.animate([{transform:'none'},{transform:'translateY(4px)'},{transform:'none'}],{duration:220}));safe(()=>beep());return p}}

/* ── 영화 정보 ─────────────────────────────────────────── */
const hallFilm=(h,filmId)=>safe(()=>{const hl=hallCfg(h);if(!hl||CLOSEDH.has(hl.id))return null;const s=filmId?null:listS(hl,nowS(),1)[0],f=filmId?hl.films.find(x=>x.id===filmId):(s&&s.film)||nowFilm(hl);if(!f)return null;const i=filmBoardInfo(hl,f),yt=/^[\w-]{11}$/.test(f.id||'');return {hall:hl.name,hallId:hl.id,id:f.id,title:i.title,credit:i.credit,duration:i.duration,syn:i.syn,poster:!!i.poster,src:i.poster||i.thumb||(yt?'https://i.ytimg.com/vi/'+f.id+'/mqdefault.jpg':''),info:i,raw:f}},null);
U.hallFilm=hallFilm;
function openFilmInfo(f,back){if(!f)return;/* 12/11: 옛 .vc-entry / .en-* 글자 규칙이 공통 Content / Film information 마스터(Figma 531:5614)를 이기지 않도록 옛 클래스를 떼어 냄 */const root=E('div','vc-film-info cine-film-info'),i=f.info||{};root.dataset.entry=back?'screenings':'poster';
 {/* 원본처럼 16:9 그림 틀은 항상 둔다. 그림이 없거나 못 불러오면 운영 상영작 색만 채운다(원본의 예시 그림과 그 표시는 넣지 않음) */const hero=E('div','en-hero-wrap cine-film-info__art');hero.dataset.poster=String(!!(f.poster||i.poster));const blank=()=>{const ph=E('div','en-hero');ph.setAttribute('role','img');ph.setAttribute('aria-label',f.title||'');const c=f.raw&&f.raw.color;if(c)ph.style.background=c;hero.replaceChildren(ph)};
  if(i.poster||f.src){const im=E('img','en-hero');im.alt=f.title;im.onerror=blank;im.src=i.poster||f.src;hero.append(im)}else blank();root.append(hero)}
 const meta=E('div','en-film-meta cine-film-info__metadata');meta.append(E('span','cine-film-info__meta',f.hall+' · 상영 중'),E('h3','cine-film-info__title',f.title),E('p','cine-film-info__meta',[f.credit,f.duration].filter(Boolean).join(' · ')));root.append(meta);if(f.syn)root.append(E('p','cine-film-info__synopsis',f.syn));const buttons=[...(back?[{label:'목록',onClick:()=>{back();return false}}]:[]),{label:'티켓 구매',primary:true,onClick:()=>{/* 148(Rev04): 「입장하기」→「티켓 구매」. 이 관의 유효 티켓이 있으면 기존 알림만(중복 발권 · 이동 없음), 없으면 기존 매표 · 발권 */const has=safe(()=>!!f.hallId&&API.tickets().some(t=>t.hall===f.hallId&&t.end>nowS()),false);if(has){safe(()=>toast('이미 이 관 티켓이 있어요'));return false}setTimeout(()=>safe(()=>PANELS.booth()),0)}}];
 modal.open({reuse:true,contentPattern:true,title:back?'상영작 정보':'영화 정보',description:back?'작품의 소개와 상영 정보를 확인해 보세요':'티켓을 받고 상영관 좌석에 앉으면 영화가 시작돼요',content:root,buttons})}
U.openFilmInfo=openFilmInfo;

/* ── 감상평: 별점(1~5) + 선택 한줄평. 서버(/api/reviews, 사용자 uid · 작품 id 기준)에 저장하고 내 수첩 감상기록에도 남긴다 ── */
const SK='aic.rv.stars';const uid=()=>J('aic.uid','');
const myName=()=>String(window.MYNAME||safe(()=>localStorage.getItem('aic.nick'),'')||'관객').replace(/^"|"$/g,'').slice(0,12)||'관객';
const titleOf=id=>{let t='';safe(()=>CFG.HALLS.forEach(hl=>hl.films.forEach(f=>{if(f.id===id)t=filmBoardInfo(hl,f).title})));return t};
async function rvApi(method,body,q){if(!window.CINE_REVIEWS_VISIBLE)return null;const r=await fetch('/api/reviews'+(q||''),{method,headers:body?{'content-type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined,cache:'no-store'});if(!r.ok)throw new Error(String(r.status));return r.json()}
async function rvLoad(id){if(location.protocol==='file:')return null;try{const j=await rvApi('GET',null,'?uid='+encodeURIComponent(uid())+'&ids='+encodeURIComponent(id));return j&&j.ok&&j.films?j.films[id]:null}catch(e){return null}}
U.myReviews=()=>{if(!window.CINE_REVIEWS_VISIBLE)return [];const S=J(SK,{});return Object.keys(S).filter(id=>S[id]&&S[id].s>=1).map(id=>({id,title:S[id].title||titleOf(id)||'영화',rating:S[id].s,text:S[id].t||'',date:new Date(S[id].ts||Date.now()).toLocaleDateString('ko-KR'),updated:S[id].ts||0})).sort((a,b)=>b.updated-a.updated)};
U.editReview=item=>openReviews({id:item.id,title:item.title,hall:''},()=>U.inv.open('bag','reviews'),true);
async function openReviews(f,back,personal){if(!window.CINE_REVIEWS_VISIBLE)return false;if(!f||!f.id){notify('상영 정보를 불러오지 못했어요');return}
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
function showFilmEnd(f){const i=f.info||{};
 const content=E('div','vc-film-end cine-cinema-end'),icon=E('span','cine-cinema-end__icon');icon.innerHTML='<svg class="end-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 9l-1-4 17-4 1 4zM6 4l3 3m3-5 3 3"/></svg>';
 const credits=E('div','end-credit cine-cinema-end__credits');credits.append(E('strong','cine-cinema-end__film',f.title),E('small','cine-cinema-end__author',f.credit||''));const heading=E('div','cine-cinema-end__heading');heading.append(icon,E('h2','cine-cinema-end__title','영화가 끝났습니다.'));content.append(heading,credits);
 const yt=okUrl(i.yt)?i.yt:'';if(yt)content.append(E('p','','감독의 다른 작품도 만나보세요.'));
 const buttons=[];if(yt)buttons.push({label:'감독 유튜브 바로가기',primary:true,close:false,onClick:()=>{window.open(yt,'_blank','noopener,noreferrer');return false}});
 buttons.push({label:'로비로 돌아가기',onClick:()=>{safe(()=>{const z=String(curZone(me));A.exithall({k:z[1]||String(f.hallId||1)})})}});
 const dlg=modal.open({reuse:true,contentPattern:true,title:'영화가 끝났습니다.',content,dismissible:true/* 원본은 닫을 수 없지만, 운영에서는 닫고 상영관에 남을 수 있어야 한다 */,buttons});const pb=yt&&dlg&&dlg.querySelector('.vc-modal-footer .primary');if(pb&&!pb.querySelector('svg')){const sp=E('span');sp.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h6v6m0-6-9 9m8-1v6H5V6h6"/></svg>';pb.append(sp.firstChild)}}
U.showFilmEnd=showFilmEnd;
/* 12/11 서인님 직접 지시(#9 7606692253): 상영 종료 자동 모달은 활성 UI에서 제외. 끝나면 FIN · 조명 · 착석 유지 그대로이고,
   로비로는 퀵바 「나가기」로 나간다. showFilmEnd 정의와 U.showFilmEnd 는 이력 보존용으로 남긴다(자동 호출 없음). */
void endShown;

/* ── 매점 · 카페 · 꽃 · 아지트 바: 같은 주문 화면. 품목 · 광고 · 받기 흐름은 운영(opanel → A.obuy) 그대로 ── */
const ORDER_TITLE={shop:'매점 주문',cafe:'카페 주문',vendor:'꽃 주문',ouv:'안내원에게 간식구매하기'/* 12/22 02:47 서인님 */,cbcafe:'아지트 카페 주문',cbwine:'와인 바 주문',cbsnack:'스낵 바 주문'};
if(typeof opanel==='function'&&typeof openCinemaOrder==='function'){const _op=opanel;U._prodOpanel=_op;
 opanel=function(v){if(!safe(()=>MENU[v],null))return _op.apply(this,arguments);if(v==='ouv'&&safe(()=>snackPurchaseBlocked(),true)){notify('상영 중에는 간식을 구매할 수 없어요');return}
  if(ORD&&ORD.st!=='compose')return _op.apply(this,arguments);/* 진행 중 주문 안내 · 바로 받기는 운영 처리 */
  safe(()=>closePanel());if(!ORD||ORD.v!==v)ORD={v,q:{},ad:false,st:'compose'};/* 12/24 22:52: 최대 주문 개수 제한 제거 */
  const items=MENU[v].map(k=>{const again=v==='shop'||v==='cafe'/* 12/25 04:54 서인님: 매점 · 카페는 이미 산 메뉴도 계속 살 수 있음 */,held=!again&&HELD.some(x=>x.k===k),onCounter=!again&&!held&&safe(()=>window.cineOrderHas&&cineOrderHas(k),false);return {id:k,name:IT[k][1],desc:safe(()=>(window.QA177&&QA177.desc(k))||window.QA115_DESC[k],'')||'',disabled:held||onCounter,disabledReason:held?'owned':onCounter?'ordered':'',disabledText:onCounter?'주문해 둔 메뉴예요.':'',src:safe(()=>window.qa115Thumb(k),''),wait:safe(()=>window.cineMenuWait(v,k),''),lock:safe(()=>window.cineMenuLock(v,k),''),grade:safe(()=>window.cineMenuGrade(k),0)||0}});/* 12/25 01:35 서인님: 비활성(잠김 · 보유 · 주문해 둔 것)은 모두 뒤로, 등급 높은 간식일수록 뒤로 */items.sort((a,b)=>(!!(a.disabled||a.lock)-!!(b.disabled||b.lock))||a.grade-b.grade);/* 칸반 114: 매대에 받아 가지 않은 같은 메뉴도 이미 보유와 같게 */
  U.setActive(null);
  const submit=ids=>{if(!safe(()=>snackPurchaseGuard(v,ids),false))return false;ORD={v,q:{},ad:false,st:'compose'};ids.forEach(k=>{ORD.q[k]=1});setTimeout(()=>safe(()=>A.obuy()),0);return true};
  /* 12/11 서인님 지시: 꽃 · 아지트 카페/와인/스낵 바 주문도 매점과 같은 공통 Order(헤더 Description · cine-slot 슬롯)를 쓴다. 옛 .vc-extra 카드 격자 분기 제거 */
  const d=openCinemaOrder({modal,title:ORDER_TITLE[v]||safe(()=>VEN[v].name+' 주문','주문'),items,intro:'원하는 메뉴를 선택해 주세요.'/* 317(12/16 09:22 서인님): 안내 문구는 제목 아래 설명 자리 · 「가방 N개 · 구매 가능 N개」 삭제 */,onSubmit:submit,submitLabel:v==='vendor'?'꽃 주문하기':'주문하기'});
  /* 이미 가방에 있는 품목 안내 문구는 운영과 같게 */
  return d}}
})();
/* 매표소: 공통 모달의 헤더·본문·버튼 사용. 티켓 그림·발권·펀칭 로직 유지. */
(()=>{const U=window.UI545;if(!U||typeof PANELS==='undefined')return;const D=document,E=(t,c,s)=>{const n=D.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n};
 const _b=PANELS.booth;U._prodBooth=_b;PANELS.booth=function(){closePanel();const root=E('div','vc-entry vc-booth cine-ticket-booth')/* 12/13 서인님: 「상영 중인 작품 · 보유 n/3장」 줄 삭제 */;
 for(const hl of CFG.HALLS){if(CLOSEDH.has(hl.id))continue;const sc=hallSC(hl);SC[sc.id]=sc;root.insertAdjacentHTML('beforeend',bkHTML(hl,sc))}
 {/* Figma Content / Description 1514:13975: 본문 15/22 */const desc=E('div','cine-content-description');desc.append(E('p','cine-content-description__body','상영 시간이 따로 없어요\n티켓을 받고 좌석에 앉으면 바로 시작돼요'));root.append(desc)}
 /* 12/11 칸반 24 · Figma 531:5908: 주 버튼은 본문 안 알약 버튼이 아니라 공통 모달 Footer(XLarge 54 · Primary) 하나. 상영관이 하나일 때 그대로 따르고, 둘 이상이면 티켓마다 버튼을 둔다 */
 const acts=[...root.querySelectorAll('button[data-a]')],buttons=[];
 if(acts.length===1){const b=acts[0],ds={...b.dataset},label=b.textContent.trim();b.remove();buttons.push({label,primary:true,onClick:async()=>{const fn=A[ds.a];if(typeof fn==='function')await fn(ds);return false}})}
 else for(const b of acts){b.classList.add('en-btn','primary');b.onclick=async e=>{e.stopPropagation();if(b.disabled)return;b.disabled=true;try{const fn=A[b.dataset.a];if(typeof fn==='function')await fn(b.dataset)}finally{if(b.isConnected)b.disabled=false}}}
 return U.modal.open({contentPattern:true,title:'매표소',description:'관람할 영화의 티켓을 받아 보세요',content:root,buttons})}})();
/* 300(12/16 07:06 서인님 「영화 책꽂이 옛날 레거시 UI → 최신 모달 토큰으로 싹 교체」): 공통 모달(Content 목록) — 줄 = 설정 · 간식 창과 같은 label row(제목 + 설명) + 오른쪽 작은 Outline 알약 「구매하기」. 누르면 교보문고 검색(새 창) — 동작 · 책 목록은 그대로 */
(()=>{const U=window.UI545;if(!U||typeof PANELS==='undefined'||typeof FILMBOOKS==='undefined')return;const D=document,E=(t,c,s)=>{const e=D.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
 PANELS.books=function(){try{closePanel()}catch(e){}const q=t=>'https://search.kyobobook.co.kr/search?keyword='+encodeURIComponent(t);
  const content=E('div','vc-settings cine-content-stack'),g=E('div','vc-settings-group cine-content-section'),body=E('div','cine-content-section__body');g.setAttribute('role','group');g.setAttribute('aria-label','영화 책');
  for(const [t,a,d] of FILMBOOKS.slice(0,6)){const url=q(t+' '+String(a).split(' · ')[0]);const row=E('button','vc-settings-row cine-label-row cine-book-row');row.type='button';row.dataset.labelLayout='stacked'/* 제목 + 설명 두 줄 = 공통 label row 의 stacked 변형 */;row.onclick=()=>{try{window.open(url,'_blank','noopener')}catch(e){}}/* 다른 모달과 같은 버튼형 줄(밑줄 · 글자 굵기 차이 없음) */;
   const tx=E('div','vc-settings-label cine-label-row__text');tx.append(E('strong','',t),E('small','',a+' · '+d));
   const go=E('span','cine-btn','');go.dataset.size='small';go.dataset.style='outline';go.dataset.shape='pill';go.append(E('span','cine-btn__label','구매하기'));go.setAttribute('aria-hidden','true');
   row.setAttribute('aria-label',t+' 구매 페이지 열기(새 창)');row.append(tx,go);body.append(row)}
  g.append(body);content.append(g);
  return U.modal.open({listPattern:'content',title:'영화 책꽂이',description:'영화를 더 깊이 즐기게 해 줄 스테디셀러예요. 누르면 구매 페이지로 이동해요.',content,buttons:[]})}})();
/* 영화클럽 초대장: 운영 초대장 그림·수락 처리(A.invaccept, 중복 지급 없음)는 그대로, 문구만 획득 화면에 맞춤 */
(()=>{const U=window.UI545;if(!U||typeof PANELS==='undefined'||typeof PANELS.invite!=='function')return;const D=document;
 const _i=PANELS.invite;PANELS.invite=function(){const r=_i.apply(this,arguments);try{const pin=D.querySelector('#pn .pin'),art=pin&&pin.querySelector('.iv2');
   /* 원본: 전체 획득 오버레이(제목 · 운영 초대장 그림 · '수락하고 입장하기'). 그림은 운영이 만든 것을 그대로 옮기고, 수락은 운영 처리(A.invaccept) */
   if(art&&U.inv&&U.inv.overlay&&typeof A.invaccept==='function'){art.style.animation='none';art.style.width='100%';closePanel();
    U.inv.overlay({kind:'keep',title:'영화클럽 초대장'},{reward:true,invite:true,title:'영화클럽 초대장이 도착했어요.',art,buttons:[['수락하고 입장하기',()=>A.invaccept({}),true]]})}
   else if(pin&&pin.querySelector('.iv2-card')){const h=pin.querySelector('.phd h3'),b=pin.querySelector('button.iv-ok');if(h)h.textContent='영화클럽 초대장을 받았어요.';if(b&&/수락/.test(b.textContent))b.textContent='수락하고 입장하기'}}catch(e){}return r}})();
/* 운영 공용 창의 주 버튼을 핸드오프 바닥줄([취소][주 버튼])로 — 주 버튼의 동작은 운영 그대로 */
(()=>{const U=window.UI545;if(!U||typeof PANELS==='undefined')return;const D=document;
 const foot=()=>{try{const pin=D.querySelector('#pn .pin');if(!pin||pin.querySelector('.ui545-pn-foot'))return;const b=pin.querySelector(':scope>button.p');if(!b)return;const f=D.createElement('div');f.className='ui545-pn-foot';const c=D.createElement('button');c.type='button';c.className='sec';c.textContent='취소';c.onclick=e=>{e.stopPropagation();try{closePanel()}catch(x){}};b.before(f);f.append(c,b)}catch(e){}};
 for(const k of ['recruit','quotes']){const _f=PANELS[k];if(typeof _f==='function')PANELS[k]=function(){const r=_f.apply(this,arguments);foot();return r}}})();

/* 127(#9 7675842314 · 119 이관 2·4·5·9 · 48·58·59·60·61·62): 사용자용 운영 공용 창(#pn)의 버튼을 공통 Button 마스터로.
   주 버튼 = XL Primary · 바닥줄 취소 = XL Secondary · 목록 행 버튼 = M Outline Pill · 초대장 확인 = L Primary Pill.
   동작 · 순서 · 문구는 운영 그대로. 관리자 창(adm* 등)과 닫기 X · 월드컵 카드(.wcc)는 건드리지 않는다. 옛 화면(?ui545=0)은 이 파일이 꺼져 그대로. */
(()=>{const U=window.UI545;if(!U||typeof PANELS==='undefined')return;const D=document;
 const set=(b,size,style,shape)=>{if(!b||b.classList.contains('cine-btn'))return;b.classList.add('cine-btn');b.dataset.size=size;b.dataset.style=style;if(shape)b.dataset.shape=shape};
 const deco=()=>{try{const pin=D.querySelector('#pn:not(.leg) .pin');if(!pin)return;
  pin.querySelectorAll(':scope>button.p,:scope>a.pink-buy,:scope>.qa88-buy,.ui545-pn-foot>button.p').forEach(b=>set(b,'xlarge','primary'));
  pin.querySelectorAll('.ui545-pn-foot>button.sec').forEach(b=>set(b,'xlarge','secondary'));
  pin.querySelectorAll('.rw button:not(.x)').forEach(b=>set(b,'medium','outline','pill'));
  pin.querySelectorAll('button.iv-ok').forEach(b=>set(b,'large','primary','pill'))}catch(e){}};
 for(const k of ['vend','vchoice','chan','records','quotes','recruit','wcup','archive','invite','books','tix']){const _f=PANELS[k];if(typeof _f==='function')PANELS[k]=function(){const r=_f.apply(this,arguments);deco();Promise.resolve(r).then(deco,()=>{});return r}}})();

/* Film club board: shared native dialog; preserve existing storage and board actions. */
(()=>{'use strict';
 const U=window.UI545;if(!U||typeof PANELS==='undefined'||typeof A==='undefined'||typeof PANELS.club!=='function')return;
 const D=document,M=U.modal,E=(t,c,s)=>{const e=D.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e};
 const field=(t,id,label,max,placeholder)=>{const e=E(t);e.id=id;e.setAttribute('aria-label',label);e.maxLength=max;e.placeholder=placeholder;e.style.display='block';if(t==='textarea'){e.rows=4;e.style.minHeight='96px'}else e.type='text';return e};
 const wrap=(label,input)=>{const r=E('div','group'),l=E('label','',label);l.htmlFor=input.id;r.append(l,input);return r};
 const open=opts=>{const p=D.getElementById('pn');if(p&&!p.hidden)closePanel();return M.open({reuse:true,...opts})};
 PANELS.club=function(){if(!window.CINE_REVIEWS_VISIBLE)return false;
  const r=E('div','vc-extra vc-club-board'),title=field('input','clbf','영화 제목',40,'영화 제목을 입력하세요'),note=field('textarea','clbt','영화 단상',300,'영화에 대한 생각을 남겨 주세요');
  const count=E('p','muted','0/300');count.style.textAlign='right';note.addEventListener('input',()=>count.textContent=note.value.length+'/300');
  r.append(wrap('영화 제목',title),wrap('영화 단상',note),count);
  const notes=clubNotes();if(notes.length){r.append(E('hr','rule'),E('h3','','보드에 붙인 엽서'));for(const [i,n] of notes.entries()){const row=E('div','group');row.style.cssText='padding:12px;border:1px solid var(--modal-border);border-radius:12px';row.append(E('strong','','「'+n.f+'」'),E('small','muted',n.n),E('p','',n.t));const b=E('button','outline','엽서 크게 보기');b.type='button';b.onclick=()=>A.clubview({i:String(i)});row.append(b);r.append(row)}}
  const spec={label:'보드에 붙이기',primary:true,disabled:true,close:false,onClick:()=>{A.clubpost();return false}};
  const d=open({title:'영화 단상·엽서',description:'기억하고 싶은 영화 이야기를 남겨요. 이 브라우저에 보관하고 링크로 나눌 수 있어요.',content:r,buttons:[spec]});
  const save=d.querySelector('.vc-modal-footer .primary'),sync=()=>{spec.disabled=save.disabled=!title.value.trim()||!note.value.trim()};title.addEventListener('input',sync);note.addEventListener('input',sync);sync();return d
 };
 showClubPostcard=function(note,shared=false){if(!window.CINE_REVIEWS_VISIBLE)return false;
  const n=cleanClubNote(note);if(!n)return;OPEN_POSTCARD=n;
  const r=E('div','vc-extra vc-club-postcard'),card=E('article','group');card.style.cssText='padding:16px;border:1px solid var(--modal-border);border-radius:12px';card.append(E('h3','','「'+n.f+'」'),E('p','',n.t),E('small','muted',n.n));r.append(card);
  return open({title:'영화 엽서',content:r,buttons:[{label:'보드 보기',close:false,onClick:()=>{PANELS.club();return false}},{label:shared?'내 보드에 보관하기':'엽서 링크 복사하기',primary:true,close:false,onClick:async()=>{if(shared){A.clubsavecard();return false}const url=clubPostcardUrl(n);if(!url)return false;try{await navigator.clipboard.writeText(url);toast('엽서 링크를 복사했어요')}catch(e){const field=E('input');field.type='text';field.readOnly=true;field.value=url;field.setAttribute('aria-label','엽서 공유 링크');const box=E('div','vc-extra');box.append(field);open({title:'엽서 링크',description:'링크를 복사해서 전해주세요.',content:box,buttons:[{label:'뒤로',onClick:()=>{showClubPostcard(n,shared);return false}}]});field.focus();field.select()}return false}}]})
 };
})();
