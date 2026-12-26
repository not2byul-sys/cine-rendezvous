/* QA484 · V5.45 가방 / 수집함 / 상영작 — 핸드오프의 인벤토리 화면에 운영 데이터를 연결.
   가방: 간식 · 티켓 · 받은 선물 · 사진첩   수첩: 내 정보 · 친구 · 수집한 카드 · 영화 카드(12/26 수집함 없앰)
   저장 위치(HELD · aic.tickets · aic.keeps · aic.cards · aic.wraps · aic.photos · aic.memos)는 운영 그대로라 기존 보유분이 그대로 보인다. */
(()=>{'use strict';const U=window.UI545;if(!U)return;const modal=U.modal,D=document;
const E=(t,c,s)=>{const n=D.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n};
const B=(text,fn,cls)=>{const n=E('button',cls,text);n.type='button';n.onclick=fn;return n};
const safe=(fn,d)=>{try{return fn()}catch(e){return d}};
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const notify=t=>safe(()=>toast(t));
const iconTrash=()=>{const n=E('span');n.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';return n.firstChild};
const ymd=ts=>{if(!ts)return '';const d=new Date(ts);return d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0')};

/* ── 운영 데이터 읽기 ───────────────────────────────── */
const snackSrc=k=>safe(()=>(window.QA287SNACK||{})[k],'')||safe(()=>qa270.thumb(k),'');
const INVITE='영화클럽 초대장',data={
 snack(){const g=new Map();safe(()=>HELD.forEach(x=>{const id=x.k+(x.gift?'|g':'')/* 225: 받은 선물은 따로 묶고 「선물」 라벨 */;if(!g.has(id))g.set(id,0);g.set(id,g.get(id)+1)}));return [...g].map(([id,qty])=>{const k=id.split('|')[0],gift=id.endsWith('|g');return {t:'held',kind:'snack',k,gift,sub:gift?'선물':'',title:safe(()=>IT[k][1],k),qty,src:snackSrc(k),flower:safe(()=>isFlower(k),false)}}).filter(x=>!x.gift&&x.k!=='openchoc')/* 12/25 17:54 서인님: 산 꽃은 받은 선물이 아님 → 가방 · 12/22 05:23: 받은 선물 간식 · 첫 방문 초콜릿은 「받은 선물」 탭 */},
 heldFlowers(){const g=new Map();safe(()=>HELD.forEach(x=>{if((x.gift||x.k==='openchoc')&&safe(()=>isFlower(x.k),false))g.set(x.k,(g.get(x.k)||0)+1)}));return [...g].map(([k,qty])=>({t:'held',kind:'snack',k,title:safe(()=>IT[k][1],k),qty,src:snackSrc(k),flower:true}))},
 ticket(){/* 12/25 17:47 · 17:48 서인님: 쓸 수 있는 티켓 → 오늘 사용한 티켓 → 날짜가 지난 티켓(비활성) */safe(()=>window.boxKeepOldTickets&&boxKeepOldTickets());safe(()=>refTK());const cur=safe(()=>TK,[])||[],ids=new Set(cur.map(t=>t.id)),arch=(safe(()=>store.get('aic.tkarch'),[])||[]).filter(t=>t&&!t.hid&&!ids.has(t.id)).reverse(),day=new Date().setHours(0,0,0,0),old=t=>(t.start?t.start*1000:t.purchasedAt||0)<day||(!t.punched&&!ids.has(t.id));return cur.concat(arch).map(t=>({t:'ticket',kind:'ticket',id:t.id,title:(t.hn||'')+' · 입장 티켓',ticket:t,past:old(t),tag:t.punched?'사용됨':old(t)?'기간 만료':''})).sort((a,b)=>(a.past?2:a.tag?1:0)-(b.past?2:b.tag?1:0))},
 things(){const a=J('aic.memos',[]),seen=new Set(),o=a.filter(m=>{const k=String(m.t||'').replace(/[\s.,!?…“”"']/g,'');if(seen.has(k))return false;seen.add(k);return true});if(o.length!==a.length)W('aic.memos',o);return o.map((m,i)=>({t:'memo',i,kind:m.kind||'소문',text:m.t})).reverse()},
 reviews(){return safe(()=>U.myReviews(),[])||[]},
 friends(){/* 12/21 21:56 서인님: 수첩 친구 목록(aic.friends) */return safe(()=>window.cineFriends.list(),[]).map((f,i)=>({t:'friend',i,n:f.n,full:safe(()=>window.cineFullName(f.n),f.n)/* 12/22 01:59 서인님: 친구 목록 = 풀 네임 */,date:ymd(f.t),intro:safe(()=>(typeof CHARINFO!=='undefined'&&CHARINFO[f.n])||'',''),src:f.img||null,fv:f.fv,film:safe(()=>window.cineFavFilm(f.n),'')/* 12/21 22:22 서인님: 친구 정보에 좋아하는 영화 */,aff:safe(()=>{const A_=window.QA50AFF,p=A_.pts(f.n),st=A_.stage(p);return {p,st,lab:A_.LAB[st],k:st===2?1:(p-(st?A_.S1:0))/A_.S1}},null)/* 12/21 22:10 서인님 「기존 친분도를 친구 쪽에」 */})).reverse()},
 found(){/* 12/22 05:23 서인님: 발견 = 경험 카드 + 간식 패키지(포장지) + 직접 찾아낸 소품(준 사람 없는 것) */return safe(()=>window.cineDiscover.list(),[]).filter(x=>x.src!=='data:,'/* 관리자 미리보기용 빈 카드는 빼고 */).map(x=>({t:'disc',kind:'card',disc:1,id:x.id,title:x.title,n:x.title,src:x.src,meta:x.meta,caption:x.place,back:x.desc})).concat(data.wrap(),data.keeps().filter(k=>!k.sub||k.title===INVITE)/* 12/25 17:54 서인님: 초대장은 받은 선물이 아님 */)},
 cards(){return data.people().concat(data.found())},
 keeps(){return J('aic.keeps',[]).map((k,i)=>({t:'keep',kind:'keep',i,title:k.nm,sub:k.from,date:ymd(k.t||k.ts),src:safe(()=>QA336.img(k.nm),''),raw:k})).filter(k=>!(window.boxNoProps&&k.raw&&k.raw.via==='affinity'))/* 12/26 12:57 서인님: 소품 숨김 */},
 giftSnacks(){const g=new Map();safe(()=>HELD.forEach(x=>{if(x.gift&&!isFlower(x.k))g.set(x.k,(g.get(x.k)||0)+1)}));return [...g].map(([k,qty])=>({t:'held',kind:'snack',k,gift:true,sub:'선물',title:safe(()=>IT[k][1],k),qty,src:snackSrc(k)}))},
 etc(){/* 12/22 05:23 서인님: 받은 선물 = NPC · 다른 관객에게 받은 것(소품 · 선물 간식) + 첫 방문 기념 초콜릿(먹지 않음) + 꽃 */return data.heldFlowers().concat(data.giftSnacks(),data.keeps().filter(k=>k.sub&&k.title!==INVITE))},
 etcOld(){return data.heldFlowers().concat(data.wrap(),J('aic.keeps',[]).map((k,i)=>({t:'keep',kind:'keep',i,title:k.nm,sub:k.from,date:ymd(k.t||k.ts),src:safe(()=>QA336.img(k.nm),''),raw:k})))},
 fav(){return data.films('fav')},wish(){return data.films('wish')},
 films(k){/* 12/21 08:39 서인님: 씨네필 카드(좋아하는 영화 · 보고 싶은 영화) */return safe(()=>cineFilmCards.list(k),[]).map((c,i)=>({t:'film',list:k,kind:'card',film:true,i,title:c.n,src:c.src,n:c.n,from:c.from||'',caption:(c.from?c.from+' 추천 · ':'')+ymd(c.t),back:safe(()=>window.cineFilmBack(c),'')||c.back||''}))},
 filmSlots(n){return Math.max(6,Math.ceil((n+1)/3)*3)},
 people(){return safe(()=>qa255Cards.list(),[]).filter(c=>!c.item)/* 12/21: 아이템 카드 제거 */.map((c,i)=>({t:'card',kind:'card',i,title:c.n||'카드',src:c.src,n:c.n,item:!!c.item,raw:c}))},
 wrap(){const A_=window.qa121Api,o=A_&&window.CINE_WRAPS!==false?A_.get():{};return Object.keys(o).filter(id=>o[id]>0&&A_.D[id.split(':')[0]]).map(id=>{const [k,vi]=id.split(':'),v=A_.D[k].v[+vi]||{};return {t:'wrap',kind:'wrap',id,title:A_.D[k].nm,sub:'패키지',caption:[v.t,v.s].filter(Boolean).join(' — '),qty:o[id],src:safe(()=>QA338.cut(A_.draw(k,+vi)),'')}})},
 photo(){return safe(()=>qa68List(),[]).map((p,i)=>({t:'photo',kind:'photo',i,title:'사진 '+(i+1),src:p.src}))},
 cardSlots(){let tot=5;safe(()=>{tot+=new Set(NPCS.filter(n=>n!==me&&!n.userData.remote&&n.userData.displayName).map(n=>n.userData.displayName)).size});return tot}
};
/* 버리기 — 운영 QA338의 처리와 같은 순서 */
function discard(x){safe(()=>{
 if(x.t==='held'){const i=HELD.findIndex(h=>h.k===x.k&&!!h.gift===!!x.gift)/* 225 */;if(i>=0){if(typeof EAT!=='undefined'&&EAT&&HELD[i]===EAT.it){notify('먹는 중인 건 버릴 수 없어요');return false}HELD.splice(i,1);safe(()=>refreshMe())}}
 else if(x.t==='keep'){const K=J('aic.keeps',[]);K.splice(x.i,1);W('aic.keeps',K)}
 else if(x.t==='photo'){const L=qa68List();L.splice(x.i,1);qa68Persist()}
 else if(x.t==='ticket'){const a=(store.get('aic.tickets')||[]).filter(t=>String(t.id)!==String(x.id));store.set('aic.tickets',a);const h=store.get('aic.tkarch')||[],r=h.find(t=>t&&String(t.id)===String(x.id));if(r){r.hid=1;store.set('aic.tkarch',h)}/* 관람 기록(회원 등급)은 남기고 목록에서만 뺌 */safe(()=>refTK())}
 else if(x.t==='film'){const L=cineFilmCards.list(x.list);L.splice(x.i,1);cineFilmCards.set(x.list,L)}
 else if(x.t==='card'){const C=qa255Cards.list();C.splice(x.i,1);qa255Cards.save()}
 else if(x.t==='wrap'){const o=window.qa121Api.get();o[x.id]=(o[x.id]||1)-1;if(o[x.id]<=0)delete o[x.id];localStorage.setItem('aic.wraps',JSON.stringify(o))}
 else if(x.t==='memo'){const M=J('aic.memos',[]);M.splice(x.i,1);W('aic.memos',M)}
});notify('버렸어요');safe(()=>hudUpd())}

/* ── 화면 ─────────────────────────────────────────────── */
/* 12/22 02:56 서인님: 독바 가방 · 수집함 · 수첩을 셋으로 — 가방 = 간식 · 티켓 · 사진첩 / 수집함 = 카드 · 패키지 · 소품(소문은 이 자리지만 이번 버전 숨김) / 수첩 = 친구 · 좋아하는 영화 · 보고 싶은 영화. 상영관 독바는 가방만 */
const tabSpec={/* 12/26 13:54 서인님: 받은 선물 → 가방, 카드 + 발견 → 수첩 「수집한 카드」, 수집함 삭제. 수첩 첫 화면 = 내 정보 */bag:[['snack','간식'],['ticket','티켓'],['etc','받은 선물'],['photo','사진첩']/* 12/22 05:23 서인님: 소품 → 받은 선물 *//* 12/22 04:13 서인님: 간식 패키지는 소품으로 합치고 그 자리에 「발견」 *//* ,['things','소문'] — 이번 버전 숨김 */],diary:[['me','내 정보'],['friends','친구'],['cards','수집한 카드'],['films','영화']/* 12/26 14:45 서인님: 한 메뉴로 묶고 안에서 나눔 */]};
const filmTabs=[['fav','좋아하는 영화'],['wish','보고 싶은 영화']],isFilm=t=>t==='fav'||t==='wish';let filmTab='fav';
const titleMap={bag:'가방',diary:'수첩',film:'상영작 안내'};
/* 12/22 03:33 서인님: 가방 · 수집함 · 수첩 각 탭 목록 위 「어떻게 모으나요」 한 줄 안내 */
const hintMap={snack:'매점에서 사거나, 상영 중엔 안내원을 불러 살 수 있어요.',ticket:'상영 티켓을 사면 여기 담겨요. 그날 하루만 쓸 수 있어요.',photo:'카메라로 찍은 사진이 여기 모여요.',cards:'캐릭터와 친해지거나 극장을 거닐며 겪은 순간이 카드로 남아요.',wrap:'간식을 다 먹으면 포장지가 패키지로 남아요.',etc:window.boxNoProps?'다른 관객에게 받은 선물과 꽃이 여기 모여요.':'캐릭터나 다른 관객에게 받은 선물이 여기 모여요.',get found(){return window.CINE_WRAPS===false?(window.boxNoProps?'극장을 거닐며 겪은 순간이 여기 모여요.':'극장을 거닐며 겪은 순간과 직접 찾은 소품이 여기 모여요.'):window.boxNoProps?'극장을 거닐며 겪은 순간과 다 먹은 간식 포장지가 여기 모여요.':'극장을 거닐며 겪은 순간, 직접 찾은 소품, 다 먹은 간식 포장지가 여기 모여요.'},friends:'캐릭터에게 「친구가 되고 싶어요」라고 말해 보세요.',fav:'캐릭터와 좋아하는 영화가 같으면 카드로 남아요.',wish:'캐릭터가 추천한 영화를 보고 싶다고 하면 카드로 남아요.'};
const emptyMap={snack:'간식이 없어요.',ticket:'티켓이 없어요.',photo:'찍은 사진이 없어요.',people:'아직 수집한 카드가 없어요.',etc:'아직 받은 선물이 없어요.',things:'아직 들은 소문이 없어요.',reviews:'아직 남긴 영화 감상기록이 없어요.',friends:'아직 친구가 없어요.',wrap:'아직 수집한 패키지가 없어요.',found:'아직 발견한 순간이 없어요.',fav:'아직 모은 영화 카드가 없어요.',wish:'아직 모은 영화 카드가 없어요.'}/* 12/22 05:13 서인님 「소개글과 빈 화면 글이 겹침」 규칙: 탭 아래 한 줄 = 얻는 방법(항상) · 빈 화면 = 「아직 ~이 없어요.」만(방법을 되풀이하지 않음) · 빈 화면은 모든 탭이 같은 가운데 정렬 부품(cine-empty) · 개수가 정해진 탭(카드 · 발견)은 빈 화면 글 없이 「?」 자리만 */;
let kind='bag',tab='snack',noteTab='things';const remembered={bag:'snack',diary:'me'};const isNote=()=>false/* 12/22 02:56: 가방 안 수첩(소문 · 친구) 2뎁스 없앰 — 수첩은 독바 단독 */;const listTab=k=>k==='things'||k==='friends';
const ticketArt=t=>window.cinemaTicketPreview({hall:t.hn||'',title:t.title||''},U.ticketView?U.ticketView(t):t);
function picture(item,fit='contain'){const wrap=E('div','iv-image');wrap.dataset.fit=fit;
 if(item.kind==='ticket'){wrap.classList.add('vc-entry','shared-ticket-art');wrap.append(ticketArt(item.ticket));return wrap}
 const im=E('img');im.alt=item.title||'';im.loading='eager';im.draggable=false;im.onerror=()=>{im.remove();wrap.append(E('span','','이미지 없음'))};if(item.src)im.src=window.cineFullImg?cineFullImg(item.src):item.src;else{wrap.append(E('span','','이미지 없음'));return wrap}wrap.append(im);return wrap}
/* 2026-12-01: 가방·수첩은 등록 여부와 무관하게 이용 가능. 선물 확인 후 가방을 직접 닫을 때만 등록 권유. */
const noteOn=()=>true;U.noteOn=noteOn;
const giftAskKey='aic.giftRegistrationPrompt';
const registered=()=>!!J('aic.acct',null);
const armGiftRegistration=()=>{if(!registered()&&!J(giftAskKey,null))W(giftAskKey,'pending')};
/* 12/22 10:45 서인님: 가방 · 수첩 · 수집함을 처음 열었다 닫을 때(곳마다 한 번) 아이디를 등록하지 않았으면 바로 등록 창(아이디 · 비밀번호 입력)을 띄움 — 이전 「선물 받은 뒤 가방 닫을 때」 안내(onBagClose)를 이것으로 교체 */
function onInvClose(k){return reason=>{
 if(U.previewOnly)return;
 if(!['close','escape','backdrop'].includes(reason)||registered())return;
 const key='aic.regAsk.'+k;if(J(key,null))return;W(key,1);W(giftAskKey,'shown');
 setTimeout(()=>safe(()=>window.QA341.form('new',null,{title:'아이템이 사라질 수 있어요.',desc:'지금은 이 기기에만 저장돼 있어요. 인터넷 사용 기록을 지우면\n가방 속 아이템도 함께 사라져요.',cancel:'괜찮아요',ok:'등록할게요',quiet:1})),260);
}}
/* 12/11: 선물하기 = 가방 모달을 그대로 쓰는 선택 모드. 별도 선물 모달 없음.
   줄 수 있는 것(운영 qa295Items 스냅샷)을 가방 Slot 으로 보여 주고, 하나 고르면 하단 「선물하기」가 켜진다. 건네는 처리는 운영 콜백(choose) 그대로. */
let gift=null;
function openGift(target,L,choose){safe(()=>closePanel());safe(()=>qa270.close());const of=x=>x.t==='held'?(safe(()=>isFlower(x.k),false)?'etc':'snack'):x.t==='keep'?'etc':x.t==='card'?'people':'wrap';const first=(giftTabs.find(([id])=>L.some(x=>of(x)===id))||giftTabs[0])[0];gift={target,L,choose,sel:null,tab:first,of};kind='bag';renderGift()}
/* 선물 모드 탭 = 줄 수 있는 종류(간식 · 소품 · 카드 · 패키지). 가방과 같은 Tab(pill) 부품. */
const giftTabs=[['snack','간식'],['etc',window.boxNoProps?'꽃':'소품'],['people','카드'],['wrap','패키지']].filter(([k])=>k!=='wrap'||window.CINE_WRAPS!==false);
const giftEmpty={snack:'선물할 간식이 없어요.',etc:window.boxNoProps?'선물할 꽃이 없어요.':'선물할 소품이 없어요.',people:'선물할 카드가 없어요.',wrap:'선물할 패키지가 없어요.'};
function renderGift(focusTab){const g=gift;if(!g)return;
 const root=E('div','vc-inventory iv-list cine-list-module');root.dataset.kind='bag';root.dataset.tab=g.tab;
 const tabs=E('div','iv-tabs cine-tabs');tabs.setAttribute('role','tablist');
 for(const [id,name] of giftTabs){const b=B(name,e=>{if(gift!==g)return;g.tab=id;g.sel=null;renderGift(e.detail===0)});b.classList.add('cine-tab');b.dataset.type='pill';b.setAttribute('role','tab');b.setAttribute('aria-selected',String(g.tab===id));tabs.append(b)}root.append(tabs);
 const content=E('div','iv-content');root.append(content);
 const rows=g.L.map((x,i)=>[x,i]).filter(([x])=>g.of(x)===g.tab);
 if(!rows.length){/* 12/11 22:02 서인님: 줄 것이 없으면 안내 + 공통 Button(outline) 으로 구매 진입 */const box=E('div','iv-empty cine-empty');box.append(E('p','',giftEmpty[g.tab]));
  if(g.tab==='snack'){const cta=(label,fn)=>{const b=B('',()=>{if(gift!==g)return;gift=null;modal.close('gift-buy');safe(()=>dismissActor());safe(fn)},'cine-btn');Object.assign(b.dataset,{size:'small',style:'outline'});b.append(E('span','cine-btn__label',label));return b};
   box.append(cta('간식 사서 선물하기',()=>openPanel('shop')),cta('꽃 사서 선물하기',()=>{const v=NPCS.find(n=>n.userData&&n.userData.trayVendor);if(v)VSTAFF.vendor=v;opanel('vendor')}))}
  content.append(box)}
 else{/* 12/12 서인님: 탭 아래 개수 줄 삭제 */
  const grid=E('div','iv-grid cine-list-module__grid');
  for(const [x,i] of rows){const item=x.t==='held'?{t:'held',kind:'snack',k:x.k,title:x.nm,src:x.img||snackSrc(x.k)}:x.t==='card'?{t:'card',kind:'card',title:x.nm,src:x.img}:x.t==='wrap'?{t:'wrap',kind:'wrap',title:x.nm,sub:'패키지',src:x.img}:{t:'keep',kind:'keep',title:x.nm,src:x.img};
   const a=card(item),b=a.querySelector('.iv-card');a.querySelectorAll('.iv-delete').forEach(n=>n.remove());
   if(a.classList.contains('cine-slot'))a.dataset.state=g.sel===i?'selected':'default';
   b.setAttribute('aria-label',x.nm+' 선택');b.setAttribute('aria-pressed',String(g.sel===i));
   b.onclick=()=>{if(gift!==g)return;g.sel=g.sel===i?null:i;renderGift()};grid.append(a)}
  content.append(grid)}
 modal.open({reuse:true,listPattern:'inventory',mode:'gift',title:(safe(()=>g.target.userData.displayName,'')||'')+'에게 주기',description:'건네줄 선물을 골라 주세요.',content:root,
  buttons:[{label:'선물하기',primary:true,disabled:g.sel==null,onClick:()=>{if(gift!==g||g.sel==null)return false;const i=g.sel;gift=null;if(modal.close('gift-select'))g.choose(i);return false}}],
  onClose:()=>{if(gift===g)gift=null}});if(focusTab)safe(()=>tabs.querySelector('[aria-selected=true]').focus({preventScroll:true}))}
/* 칸반 123 · #9 7660735524: 아지트 입구 「초대장 주기」 = 가방 모달 선택 모드(중첩 없음). 보이는 건 가방 그대로, 고를 수 있는 건 초대장 하나.
   나머지 슬롯은 공통 Slot Disabled(38%). 고르기 전 「건네기」 비활성. 취소 · 닫기 = onCancel(입구 POV 로 돌아감). */
let pick=null;
function openPick(o){gift=null;safe(()=>closePanel());safe(()=>qa270.close());pick={...o,sel:false};kind='bag';renderPick()}
function renderPick(){const p=pick;if(!p)return;
 const root=E('div','vc-inventory iv-list cine-list-module');root.dataset.kind='bag';root.dataset.tab='pick';
 const content=E('div','iv-content'),grid=E('div','iv-grid cine-list-module__grid');root.append(content);
 const items=[...safe(()=>data.keeps().filter(k=>k.title===INVITE),[]),...safe(()=>data.etc(),[]),...safe(()=>data.snack(),[])];
 for(const x of items){const a=card(x),b=a.querySelector('.iv-card');a.querySelectorAll('.iv-delete').forEach(n=>n.remove());const ok=x.t==='keep'&&x.title===p.item;
  const slot=a.classList.contains('cine-slot')?a:(a.querySelector('.cine-slot')||a);slot.dataset.disabled=String(!ok);if(!ok)slot.dataset.disabledReason='other';if(b){b.disabled=!ok;b.setAttribute('aria-label',(x.title||'')+(ok?' 선택':''));if(ok){b.setAttribute('aria-pressed',String(p.sel));b.onclick=()=>{if(pick!==p)return;p.sel=!p.sel;renderPick()}}}
  if(ok)slot.dataset.state=p.sel?'selected':'default';grid.append(a)}
 content.append(grid);
 modal.open({reuse:true,listPattern:'inventory',title:p.title||'초대장 건네기',description:p.description||'보여 줄 초대장을 골라 주세요.',content:root,
  buttons:[{label:'취소',cancel:true},{label:'건네기',primary:true,disabled:!p.sel,onClick:()=>{if(pick!==p||!p.sel)return false;pick=null;if(modal.close('pick-give'))safe(()=>p.onGive());return false}}],
  onClose:r=>{if(pick===p){pick=null;if(r!=='pick-give')safe(()=>p.onCancel&&p.onCancel())}}})}
function show(k,chosen){if(k==='notebook'){k=chosen==='etc'?'bag':'diary';if(chosen!=='etc')chosen='cards'}/* 옛 수집함으로 들어오던 길 */gift=null;safe(()=>closePanel());safe(()=>qa270.close());kind=k;tab=chosen||remembered[k]||null;if(tab==='notebook')tab=noteTab;if(tab==='films')tab=filmTab;if(isFilm(tab))filmTab=tab;if(tab==='reviews')tab='things';if(isNote(tab)){kind='bag';noteTab=tab}if(tabSpec[kind]&&!tabSpec[kind].some(([id])=>id===tab||id==='films'&&isFilm(tab)))tab=remembered[kind]||tabSpec[kind][0][0]/* 다른 곳으로 옮겨진 탭으로 들어오면 그 화면의 기본 탭 */;if(tab)remembered[kind]=tab;U.setActive(kind==='bag'?'bag':kind==='diary'?'diary':'tt');render()}
function render(focusTab){
 if(kind==='film'){const content=E('div','vc-inventory iv-film-list cine-screenings');renderFilms(content);modal.open({reuse:true,contentPattern:true,title:'상영작 정보',description:'현재 극장에서 상영 중인 작품을 만나보세요',content,buttons:[]});return}
 const root=E('div','vc-inventory iv-list cine-list-module');root.dataset.kind=kind;root.dataset.tab=tab||'';
 const tabs=E('div','iv-tabs cine-tabs');tabs.setAttribute('role','tablist');
 for(const [id,name] of tabSpec[kind]){const b=B(name,e=>{tab=id==='notebook'?noteTab:id==='films'?filmTab:id;remembered[kind]=tab;render(e.detail===0)});b.classList.add('cine-tab');b.dataset.type='pill';b.setAttribute('role','tab');b.setAttribute('aria-selected',String(tab===id||(id==='notebook'&&isNote(tab))||(id==='films'&&isFilm(tab))));tabs.append(b)}root.append(tabs);
 if(listTab(tab))root.classList.add('cine-notebook');
 if(kind==='bag'&&isNote(tab)){root.classList.add('cine-notebook');{/* 12/21 21:56 서인님: 수첩 안 「소문 · 친구」 */const sub=E('div','cine-notebook__parts')/* 12/21 22:01 서인님 「모달의 2뎁스 메뉴는 캐릭터 설정 참고」: 1뎁스 = 알약 탭(cine-tab pill), 2뎁스 = 캐릭터 설정의 부위 칩(cine-chip · aria-pressed) */;sub.setAttribute('aria-label','수첩 종류');for(const [id,name] of [['things','소문'],['friends','친구']]){const b=B(name,()=>{tab=id;noteTab=id;remembered.bag=id;render()});b.classList.add('cine-chip');b.setAttribute('aria-pressed',String(tab===id));sub.append(b)}root.append(sub)}/* 12/12 00:26 서인님: 수첩의 「소문」 서브탭 제목 삭제(소문 하나뿐) */}
 if(isFilm(tab)){const sub=E('div','cine-notebook__parts');sub.setAttribute('aria-label','영화 종류');for(const [id,name] of filmTabs){const b=B(name,()=>{tab=filmTab=remembered.diary=id;render()});b.classList.add('cine-chip');b.setAttribute('aria-pressed',String(tab===id));sub.append(b)}root.append(sub)}
 if(hintMap[tab])root.append(E('p','cine-content-description__caption cine-list-module__hint',hintMap[tab]));const content=E('div','iv-content');root.append(content);const arr=data[tab]?data[tab]():[];
 if(tab==='reviews'){if(!arr.length)content.append(emptyState(tab));else{const list=E('div','iv-memos vc-my-reviews');for(const item of arr){const m=E('article','vc-my-review'),head=E('div','vc-my-head');head.append(E('b','',item.title),E('small','',item.date));m.append(head,E('div','vc-rating-display','★'.repeat(item.rating)+'☆'.repeat(5-item.rating)+'  '+item.rating+'.0'));if(item.text)m.append(E('p','',item.text));m.append(B('기록 수정',()=>safe(()=>U.editReview(item)),'vc-review-edit'));list.append(m)}content.append(list)}}
 else if(tab==='friends'){if(!arr.length)content.append(emptyState(tab));else{const list=E('div','iv-memos cine-notebook__rows');for(const item of arr){const m=E('article','iv-memo cine-list-row cine-friend-row')/* 12/21 22:20 서인님: 프로필 왼쪽 · 친분도와 글은 오른쪽(가로) */;m.dataset.style='bubble';m.dataset.cineSurface='light';{/* 12/21 22:00 서인님: 프로필은 동그란 썸네일 · 없으면 그 자리에서 만들어 채움 */const im=E('img','cine-friend-avatar');im.alt='';if(item.src)im.src=item.src;if(!item.src||item.fv!==2)safe(()=>window.cineFriends.fillFace(item.n).then(u=>{if(u)im.src=u}));m.append(im)}const copy=E('div','cine-list-row__text');const head=E('div','cine-friend-head')/* 12/21 22:24 서인님: 이름과 친분도 한 줄 */;head.append(E('strong','cine-friend-name',item.full||item.n))/* 12/22 01:54 서인님: 친구 이름은 목록 제목(12 Regular)보다 1px 크고 한 단계 굵게 — 목록 제목 규칙을 덮지 않고 이름 전용 요소로 */;copy.append(head);if(item.aff){const af=E('div','cine-friend-aff');const g=E('span','cine-friend-aff__gauge');g.setAttribute('role','progressbar');g.setAttribute('aria-label','친분도');g.setAttribute('aria-valuemin','0');g.setAttribute('aria-valuemax','20');g.setAttribute('aria-valuenow',String(Math.min(20,item.aff.p)));const fl=E('span','cine-friend-aff__fill');fl.style.width=Math.round(Math.max(0,Math.min(1,item.aff.k))*100)+'%';g.append(fl);af.append(E('span','cine-friend-aff__stage',item.aff.lab),g);head.append(af)}/* 12/25 17:54 서인님: 이름 · 친분도 / 소개 / 좋아하는 영화 · 친구가 된 날 세 줄로 정리 */if(item.intro)copy.append(E('p','cine-list-row__description cine-friend-intro',item.intro));{const mt=E('p','cine-friend-meta');if(item.film)mt.append(E('span','','좋아하는 영화 《'+item.film+'》'));mt.append(E('span','',item.date+'부터 친구'));copy.append(mt)}m.append(copy);list.append(m)}content.append(list)}}
 else if(tab==='me')content.append(mePage());
 else if(tab==='things'){if(!arr.length)content.append(emptyState(tab));else{const list=E('div','iv-memos cine-notebook__rows');for(const item of arr){const m=E('article','iv-memo cine-list-row');m.dataset.style='bubble';m.dataset.cineSurface='light';const copy=E('div','cine-list-row__text');copy.append(E('b','cine-list-row__title',item.kind),E('p','cine-list-row__description',item.text));const del=B('',()=>confirmDiscard(item,'메모'),'iv-delete cine-icon-btn');del.dataset.style='danger';del.dataset.size='32';del.setAttribute('aria-label','메모 삭제');del.append(iconTrash());const investigate=B('',()=>modal.open({notice:true,title:'아직 증거가 부족해요.',description:'더 탐색해보세요.',buttons:[{label:'확인',primary:true,onClick:()=>{render();return false}}]}),'cine-btn');/* 144: 우하단 투명 텍스트형 조사하기 + Chevron16(선 1.5) — 채움 버튼 금지 */investigate.dataset.size='small';investigate.dataset.cineAction='memo';investigate.append(E('span','cine-btn__label','조사하기'));const chev=E('span','cine-list-row__chevron');chev.setAttribute('aria-hidden','true');chev.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="m6 12 4-4-4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';investigate.append(chev);m.append(copy,investigate);/* 176(12/14 서인님): 카드 전체가 조사하기 — 카드 어디를 눌러도 조사하기, 삭제 버튼은 제외 */m.dataset.cineCardAction='memo';m.addEventListener('click',ev=>{if(ev.target.closest('button'))return;investigate.click()});list.append(m)}content.append(list)}}
 else if(!arr.length&&!['me','cards'].includes(tab))content.append(emptyState(tab));
 else{/* 12/12 서인님: 탭 아래 개수 줄 삭제 */const grid=E('div',tab==='ticket'?'iv-ticket':'iv-grid cine-list-module__grid');for(const item of arr)grid.append(card(item));
  if(tab==='cards'){const tot=safe(()=>window.cineDiscover.total,9);for(let i=0;i<Math.max(0,tot-arr.filter(x=>x.disc).length+data.cardSlots()-arr.filter(x=>x.t==='card').length);i++){const s=E('div','iv-item iv-locked cine-slot');s.dataset.state='default';s.setAttribute('aria-label','아직 얻지 않은 카드');const pic=E('div','iv-image cine-slot__media cine-special-media');pic.dataset.kind='card-front';/* 12/25 17:52 서인님: 물음표 제거 */s.append(pic);grid.append(s)}}
  content.append(grid);}
 modal.open({reuse:true,listPattern:'inventory',title:titleMap[kind],content:root,buttons:[],onClose:['bag','diary'].includes(kind)?onInvClose(kind):undefined});if(focusTab)safe(()=>tabs.querySelector('[aria-selected=true]').focus({preventScroll:true}))}
/* 수첩 첫 화면(12/26 13:48 서인님 「마이페이지 → 수첩 첫 화면에 모으기」): 내 모습 · 이름, 회원 카드와 다음 등급까지 남은 것, 아이디 관리 */
function mePage(){const box=E('div','cine-me cine-content-stack'),head=E('div','cine-me__head'),im=E('img','cine-me__look'),nm=safe(()=>me.userData.displayName,'')||'관객';im.alt='';safe(()=>{const s=qa40Saved()||{id:'auto',c:{}};im.src=qa40Render([qa44Build(s.id,s.c||{},nm)])[0]||''});
 const c=safe(()=>window.boxMember.cardFor(),null),r=c?c.rank:0,t=E('div','cine-me__text');t.append(E('strong','cine-me__name',nm),E('span','cine-me__rank',r>1?'에투알 회원':r===1?'랑데부 회원':'아직 회원이 아니에요.'));if(c)t.append(E('p','cine-list-row__description',c.left?(r?'에투알':'랑데부')+' 회원까지 '+c.left+'가지 남았어요.':r>1?'모든 회원 미션을 마쳤어요.':'미션을 모두 마쳤어요.'));head.append(im,t);box.append(head);if(c)box.append(c.el);
 const id=safe(()=>JSON.parse(localStorage.getItem('aic.acct')||'null').id,''),row=B('',()=>U.openAccount(()=>show('diary','me')),'vc-settings-row cine-label-row'),l=E('div','vc-settings-label cine-label-row__text');l.append(E('strong','','아이디·비밀번호 관리'),E('small','',id?'등록된 아이디: '+id:'미등록 · 기록 저장 및 불러오기'));row.append(l,U.chevronRight());box.append(row);return box}
function emptyState(key){const box=E('div','iv-empty cine-empty');box.append(E('p','',emptyMap[key]));return box}
/* 12/22 03:14: 공통 카드 앞면(Figma Rev04 card-front · special-list.css). 그림 칸 = 저장된 카드 이미지의 그림 부분만(370×520 중 x21 · y60 · 328×343) */
function cardFront(m,src){const f=E('div','cine-special-media__card-front'),h=E('div','cine-special-media__card-header'),hd=E('div','cine-special-media__card-heading');hd.append(/* 12/25 01:57 서인님: 카드 번호 삭제 */E('span','cine-special-media__card-name',m.name));h.append(hd,E('span','cine-special-media__stars',m.stars));
 const art=E('div','cine-special-media__image cine-special-media__image--crop');art.style.backgroundImage='url("'+src+'")';art.setAttribute('role','img');art.setAttribute('aria-label',m.name);
 const dl=E('dl','cine-special-media__facts');for(const [a,b] of m.rows){const r=E('div','cine-special-media__fact');r.append(E('dt','',a),E('dd','',b));dl.append(r)}f.append(h,art,dl);return f}
/* 수집 카드의 글자 정보는 여기 하나(12/26 14:42 서인님 「카드는 모두 공통 토큰으로, 한 번 고치면 일괄 적용」). 목록 · 크게 보기 · 받을 때 · 선물하기가 모두 cardMeta → cardFront(special-list.css) 를 씀 */
const cardMeta=item=>item.meta||(item.disc||item.item?null:safe(()=>window.cineCardMeta(item.film?{film:1,n:item.n,from:item.from}:item.raw||qa255Cards.list().find(c=>c.n===(item.n||item.title))||{n:item.n||item.title,no:item.no,place:item.place}),null));
function cardFace(pic,item){const m=cardMeta(item);if(!m||!item.src)return false;pic.classList.add('cine-special-media');pic.dataset.kind='card-front';pic.replaceChildren(cardFront(m,window.cineFullImg?cineFullImg(item.src):item.src));return true}
U.cardFace=cardFace;
function card(item){const article=E('article','iv-item');article.dataset.itemKind=item.kind;const standard=['snack','keep','wrap'].includes(item.kind);const special=['card','photo','ticket'].includes(item.kind);if(standard||special){article.classList.add('cine-slot');article.dataset.state='default';}const fit=item.kind==='card'?'card':item.kind==='photo'?'photo':item.kind==='ticket'?'ticket':'contain';
 const b=B('',()=>{/* 144: 누른 슬롯 Selected(한 번에 하나) */if(standard||special){const g=article.parentElement;if(g)g.querySelectorAll('.cine-slot[data-state="selected"]').forEach(x=>{if(x!==article)x.dataset.state='default'});article.dataset.state='selected'}detail(item)},'iv-card');b.setAttribute('aria-label',item.title+(item.tag?' · '+item.tag:'')+' 크게 보기');const pic=picture(item,fit);if(standard||special)pic.classList.add('cine-slot__media');if(item.kind==='card'||item.kind==='photo'){pic.classList.add('cine-special-media');pic.dataset.kind=item.kind==='card'?'card-front':'photo';}if(item.kind==='card'&&item.src)cardFace(pic,item);/* 12/22 03:14 서인님: 모달 안 카드 = 공통 카드 앞면(번호 · 이름 · 별 · 항목은 화면 글자, 그림만 카드 이미지에서) */if(item.kind==='ticket')pic.classList.add('cine-list-ticket');if(item.tag)article.append(E('span','cine-slot__badge cine-slot__used',item.tag));if(item.past){article.dataset.disabled='true';b.disabled=true}/* 12/25 17:47 · 17:48 서인님 */if(item.qty>1){const n=E('span','cine-slot__wait','x'+item.qty);n.setAttribute('aria-label',item.qty+'개');pic.append(n)}/* 144 → 12/25 04:54 서인님: 가방 간식은 2개부터 왼쪽 위에 x2(준비 시간과 같은 글자) */
 const label=E('div',standard?'iv-label cine-slot__label':'iv-label');label.append(E('strong',standard?'cine-slot__name':'',item.title));if(item.sub)label.append(E('small',standard?'cine-slot__subtitle':'',item.sub));b.append(pic);/* Figma Media 명세: 컴포넌트형(카드 · 사진 · 티켓)은 원본 비율 그대로, 설명(라벨) 없이 */if(!['card','photo','ticket'].includes(item.kind))b.append(label);article.append(b);
 if(U.previewOnly||item.disc)return article/* 발견 카드는 버리지 않음 */; // Isolated design-system fixture: no save/delete actions.
 const trash=B('',()=>confirmDiscard(item),'iv-delete cine-icon-btn');/* 14-C-3: Figma Slot(568:6345) Delete = Icon button Danger 32 */if(standard||special)trash.classList.add('cine-slot__delete');trash.dataset.style='danger';trash.dataset.size='32';trash.setAttribute('aria-label',item.title+' 버리기');trash.title='버리기';trash.append(iconTrash());article.append(trash);return article}
function confirmDiscard(item,name){modal.open({notice:true,title:'버릴까요?',description:(name||item.title)+'을(를) 버리면 되돌릴 수 없어요.',buttons:[{label:'취소',onClick:()=>{render();return false}},{label:'버리기',primary:true,onClick:()=>{discard(item);render();return false}}]})}
/* 크게 보기 — 전체 화면 오버레이 */
function overlay(item,o){o=o||{};const reward=!!o.reward,d=E('dialog','iv-full-view');const cardMode=item.kind==='card',keepMode=item.kind==='keep',collectionMode=keepMode||item.kind==='wrap';
 d.dataset.mode=reward?(cardMode?'reward-card':'reward-item'):(collectionMode?'collection':'detail');if(o.invite)d.dataset.invite='true';if(o.welcome)d.dataset.welcome='true';d.setAttribute('aria-label',reward?'수집품 획득':item.title+' 상세보기');const origin=D.activeElement;let backOn=false;
 let closed=false;const finish=()=>{if(d.open)d.close();d.remove();if(origin&&origin.isConnected)safe(()=>origin.focus({preventScroll:true}));/* 12/10: 닫힐 때 한 번 알림(촬영 결과 — 넣지 않고 닫으면 사진을 버림) */if(!closed){closed=true;if(o.onClose)safe(()=>o.onClose())}};d.addEventListener('cancel',e=>{e.preventDefault();if(!reward)finish()});
 for(const t of ['pointerdown','pointerup','click','wheel','keydown','touchstart','touchend'])d.addEventListener(t,e=>e.stopPropagation());
 const panel=E('div','iv-full-content'),toolbar=E('div','iv-full-buttons'),preview=E('div','iv-full-art');preview.dataset.fit=o.invite?'invite':cardMode?'card':item.kind;
 let pic;if(o.art){pic=E('div','iv-image'+(o.invite?' invite-art':''));pic.dataset.fit='contain';pic.append(o.art)}else pic=picture(item,cardMode?'card':item.kind==='photo'?'photo':item.kind==='ticket'?'ticket':'contain');if(cardMode&&item.src&&!o.art){/* 12/22 06:00 서인님: 크게 보기 카드도 화면 글자(HTML) — 목록과 같은 공통 카드 앞면 */cardFace(pic,item)}preview.append(pic);
 if(reward)panel.append(E('h2','iv-full-title',o.title||''));if(reward&&o.desc)panel.append(E('p','iv-full-desc',o.desc));panel.append(preview);if(reward&&o.caption)panel.append(E('p','iv-full-cap',o.caption));
 if(!reward){if(collectionMode){panel.append(E('b','iv-full-name',item.title));const sub=keepMode?[item.sub,item.date].filter(Boolean).join(' · '):item.caption;if(sub)panel.append(E('p','iv-full-cap',sub))}else if(cardMode){/* 534:5255 / 534:5282: shared item and caption stay visible on both faces. */panel.append(E('b','iv-full-name',item.disc?item.title:item.film?'《'+item.n+'》 씨네필 카드':item.n?(item.item?item.n+' 카드':item.n+'의 캐릭터 카드'):item.title));panel.append(E('p','iv-full-cap',item.caption||(item.item?'수집한 아이템 카드예요.':'수집한 캐릭터 카드예요.')))}else if(item.kind==='photo'||item.kind==='ticket'){/* Figma 534:5309 / 534:5336: same Detail pattern uses item + caption. Keep runtime film/hall data; photo location is not stored. */const photo=item.kind==='photo';panel.append(E('b','iv-full-name',photo?'폴라로이드 사진':'영화 티켓'));const cap=photo?(item.caption||'씨네 랑데부에서 촬영한 사진이에요.'):[item.ticket?.hn,item.ticket?.title].filter(Boolean).join(' · ')||item.title;if(cap)panel.append(E('p','iv-full-cap',cap))}else{const cap=item.caption||(cardMode?'':item.title);if(cap)panel.append(E('p','iv-full-cap',cap))}}
 panel.append(toolbar);d.append(panel);D.body.append(d);const button=(label,fn,primary)=>B(label,fn,primary?'primary':'secondary');
 if(cardMode&&o.back){/* 카드 뒷면 = 공통 Special Media card-back 마스터(Figma 534:5282 · 1711:14383/14385): 왼쪽 정렬 · radius · 여백을 마스터가 소유 */const back=E('div','iv-full-back cine-special-media'),backFace=E('div','cine-special-media__card-back');backFace.append(E('h2','cine-special-media__back-title',o.backTitle||item.title+' 이야기'),E('p','cine-special-media__back-story',o.back));back.append(backFace);const flip=()=>{backOn=!backOn;preview.replaceChildren(backOn?back:pic);if(d.dataset.cineOverlay){d.dataset.cineVariant=reward?(item.item?(backOn?'1711:14385':'1484:13697'):(backOn?'1711:14383':'1484:13696')):(item.item?(backOn?'1702:14140':'1683:26807'):(backOn?'1683:27348':'1683:26805'));d.dataset.cineMedia=backOn?'card-back':'card'}if(flipBtn)flipBtn.textContent=backOn?'앞면':'뒷면'};const flipBtn=button('뒷면',flip);toolbar.append(flipBtn);preview.onclick=flip;preview.tabIndex=0;preview.setAttribute('role','button');preview.setAttribute('aria-label','카드 앞뒷면 전환');preview.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}}}
 /* 12/10 서인님 지시(Figma 1780:8360 「03 사진 결과」): 같은 Detail Overlay를 촬영 결과에도 쓴다 — 이름 · 설명 문구 지정(o.name · o.caption), 누른 뒤에도 닫지 않는 버튼(4번째 값 true) */
 if(!reward&&(o.name||o.caption)){let n=panel.querySelector('.iv-full-name'),c=panel.querySelector('.iv-full-cap');if(o.name){if(!n){n=E('b','iv-full-name','');(c||toolbar).before(n)}n.textContent=o.name}if(o.caption){if(!c){c=E('p','iv-full-cap','');toolbar.before(c)}c.textContent=o.caption}}
 for(const [label,fn,primary,stay] of (o.buttons||[]))toolbar.append(button(label,()=>{if(!stay)finish();safe(()=>fn&&fn())},primary));
 if(window.CineOverlay){
  const media=o.invite?'invitation':cardMode?'card':item.kind==='photo'?'photo':item.kind==='ticket'?'ticket':reward&&!o.welcome?'flexible':'square';
  const variant=reward?(o.welcome?'1711:14387':o.invite?'1683:27113':cardMode?(item.item?'1484:13697':'1484:13696'):item.kind==='photo'?'1484:13698':'1484:13699'):(o.invite?'1683:26801':cardMode?(item.item?'1683:26807':'1683:26805'):item.kind==='photo'?'1683:26809':item.kind==='ticket'?'1683:26811':keepMode?'1692:27417':item.kind==='wrap'?'1692:27399':item.flower?'1702:14138':'1683:26799');
  CineOverlay.mount(d,{stack:panel,art:preview,title:panel.querySelector('.iv-full-title'),item:panel.querySelector('.iv-full-name'),captions:[panel.querySelector('.iv-full-desc'),panel.querySelector('.iv-full-cap')],actions:toolbar,media,variant,primarySize:o.welcome?'large':'medium'});
 }
 /* 12/24 21:43 서인님: 우측 상단 X. 획득 창에서 닫아도 카드는 그대로 획득(「받기」와 같은 처리), 티켓처럼 두 갈래면 보관 쪽(보조 버튼). 버튼이 없는 연출 창 · 초대장(수락 여부를 고르는 창)은 X 없음 */
 const btnsX=o.buttons||[],dismiss=!reward?finish:()=>{const b=btnsX.find(x=>!x[2])||btnsX[0];finish();safe(()=>b&&b[1]&&b[1]())};
 if(btnsX.length&&!o.invite){const x=B('',dismiss,'cine-overlay__close');x.setAttribute('aria-label','닫기');x.innerHTML='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';panel.append(x);if(reward)d.addEventListener('cancel',()=>dismiss())}
 d.addEventListener('click',e=>{if(e.target===d&&!reward)finish()});d.tabIndex=-1;d.showModal();/* 12/11 칸반 38: 상세 오버레이가 떠 있는 동안 뒤의 리스트 모달(딤 포함)은 숨겨 화면 전환처럼 보이게 — 닫으면 그대로 복원(선택 · 스크롤 유지) */const hid38=[...document.querySelectorAll('dialog[open]')].filter(x=>x!==d&&!x.classList.contains('iv-full-view')&&x.dataset.overlayHidden!=='true');hid38.forEach(x=>{x.dataset.overlayHidden='true'});d.addEventListener('close',()=>hid38.forEach(x=>{delete x.dataset.overlayHidden}),{once:true});safe(()=>d.focus({preventScroll:true}));return {close:finish,element:d}}
function detail(item){
 if(item.t==='keep'){/* Shared production 3D viewer opens its own top-layer dialog; never reparent it into the inventory. */const k=item.raw;if(window.QA336&&safe(()=>QA336.open(k,{}),false))return}
 const btns=[['닫기',null,false]];if(U.previewOnly){overlay(item,{buttons:btns});return;}let back='',backTitle='';
 if(item.t==='held'&&!item.flower&&item.k!=='openchoc')btns.push(['먹기',()=>{/* 221(12/15 서인님): 가방은 원래대로 — 상세보기 창의 「먹기」 버튼. 190 바로 먹기는 상영관 간식 창만 */if(safe(()=>!!EAT,false)){/* 222: 다른 간식이면 바로 바꾸기(먹던 건 가방으로) */if(safe(()=>window.cineEatSwap&&cineEatSwap(item.k),false)){modal.close('eat');return}safe(()=>toast('지금 먹고 있는 걸 다 먹은 뒤에 먹을 수 있어요'));return false}const i=HELD.findIndex(h=>h.k===item.k&&!!h.gift===!!item.gift);modal.close('eat');if(i>=0)safe(()=>startEat(i))},true]);
 if(item.t==='photo')btns.push(['다운받기',()=>safe(()=>qa68Download(qa68Blob(item.src)))]);
 if(item.t==='disc'){back=item.back;backTitle=item.title}
 if(item.t==='film'){back=item.back;backTitle='《'+item.n+'》 이야기'}
 if(item.t==='card'){back=item.item?safe(()=>(window.QA396STORY||{})[item.n],'')||'':safe(()=>qa277Intro(item.n),'')||'';backTitle=item.n?(item.item?item.n+' 이야기':item.n+'의 이야기'):'이야기'}
 overlay(item,{buttons:btns,back,backTitle,name:item.t==='held'&&item.k==='openchoc'?item.title:undefined,caption:item.t==='held'&&item.k==='openchoc'&&window.CINE_WRAPS!==false?'초콜릿을 먹고 나면 케이스도 수집할 수 있어요.'/* 260(12/16 서인님): 가방 상세보기에도 첫 방문 초콜릿 설명(Figma · 12/10 환영 오버레이와 같은 문구) */:undefined})}
/* 상영작 안내 — 운영 편성(CFG.HALLS · filmBoardInfo)에서 읽는다 */
function films(){return safe(()=>CFG.HALLS.map(hl=>CLOSEDH.has(hl.id)?[{hall:hl.name,closed:true,title:safe(()=>soonT(hl),'준비중'),soon:safe(()=>soonD(hl),'준비중'),art:safe(()=>soonI(hl),'')}]:hl.films.map(f=>{const i=filmBoardInfo(hl,f),yt=/^[\w-]{11}$/.test(f.id||'');return {hall:hl.name,hallId:hl.id,id:f.id,title:i.title,credit:i.credit,duration:i.duration,syn:i.syn,kind:'film',poster:!!i.poster,src:i.poster||i.thumb||(yt?'https://i.ytimg.com/vi/'+f.id+'/mqdefault.jpg':''),sat:safe(()=>f.id?QA21.sat(f.id):null,null),info:i,raw:f}})).flat(),[]).concat(safe(()=>window.cineSoonFilm,null)?[{hall:'상영 예정',closed:true,next:true,title:cineSoonFilm.title,soon:cineSoonFilm.soon,art:cineSoonFilm.art}]:[])/* 12/25 19:33 서인님: 다음 상영 예정작 */}
/* 148(Rev04): 상영 중 = 카드 Hover/Pressed + 하단 「자세히 보기」 XL48 Primary, 「목록」으로 돌아오면 캐러셀 위치 복원. 준비 중 = 버튼 · hover · 상세 없음(모집은 기존 별도 진입) */
let filmScroll=0,filmRestore=false;
function renderFilms(root){for(const f of films()){const card=E('article','cine-screening');card.dataset.kind=f.closed?'unavailable':'available';const art=f.closed?E('div','cine-screening__art'):picture(f,f.poster?'poster':'film');art.classList.add('cine-screening__art');if(f.closed){if(f.art){const im=E('img');im.alt=f.title;im.src=f.art;art.append(im)}else art.append(E('span','',f.soon))}const label=E('div','cine-screening__label');label.append(E('strong','cine-screening__name',f.title),E('small','cine-screening__sub',[f.next?'':f.hall,f.closed&&f.art?f.soon:f.credit].filter(Boolean).join(' · ')));card.append(art,label);
  if(!f.closed){const open=()=>{filmScroll=root.scrollLeft;safe(()=>U.openFilmInfo(f,()=>{filmRestore=true;show('film')}))};const b=B('자세히 보기',e=>{e.stopPropagation();open()},'cine-btn');Object.assign(b.dataset,{size:'xlarge',style:'primary'});card.append(b);card.addEventListener('click',open)}
  root.append(card)}
 if(filmRestore){filmRestore=false;const x=filmScroll;requestAnimationFrame(()=>{root.scrollLeft=x})}}
U.inv={open:show,openGift,openPick,render,overlay,detail,picture,data,films,armGiftRegistration,isOpen:()=>modal.isOpen()&&!!modal.element.querySelector('.vc-inventory')};
/* 운영 진입점을 새 화면으로 — 잠금 안내(QA342)처럼 앞단에서 감싼 동작은 그대로 거친다 */
safe(()=>{U._prodBag=window.qa270.openBag;U._prodBook=window.qa270.openBook;
 window.qa270.openBag=t=>{show('bag',t||null)};
 window.qa270.openBook=t=>{if(t==='friends'||t==='fav'||t==='wish')show('diary',t);else show('notebook',t==='etc'?'etc':'cards')};
 window.qa270.openDiary=t=>show('diary',t||null)/* 12/22 02:56: 수첩(친구 · 좋아하는 영화 · 보고 싶은 영화) */;
 const _c=window.qa270.close;window.qa270.close=function(){if(U.inv.isOpen())modal.close('programmatic');return _c.apply(this,arguments)};
 const _tt=PANELS.tt;U._prodTT=_tt;PANELS.tt=function(){show('film')};A.tt=()=>PANELS.tt()});
})();
