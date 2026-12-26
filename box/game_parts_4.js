/* 자동 생성 — box/build_game_parts.cjs 가 게임 index.html 에서 그대로 뽑음. 직접 고치지 않는다 */
(function(){
const NM='마리',KEY='aic.marieCross';
const solved=()=>store.get(KEY)===1;
const relay=()=>{};/* 12/26 13:43 서인님: 루프탑 미션 대신 로맹의 동전(box/romain.js) */
const came=()=>{try{return !!(window.boxRomain&&/told|met/.test(boxRomain.st())&&X_club())}catch(e){return false}},X_club=()=>{const n=window.__box&&__box.NPCS.find(q=>q.name==='로맹');return !!(n&&n.club)};
const done=()=>{store.set(KEY,1);const g=window.CineMarieNpc;try{if(g&&g.visible)sayB(g,came()?'풀었다! 고마워요. 이제 로맹이랑 영화를 보러 가야겠어요.':'풀었다! 고마워요. 이제 로맹만 오면 되겠네요.',9)}catch(e){}
  relay();
  try{if(ACTOR_SESSION&&ACTOR_SESSION.target===g)showActorMenu(g,true)}catch(e){}};
window.CineMarie={solved,line:()=>solved()?(came()?['로맹이 길을 잘 찾아왔어요. 알려 주셔서 고마워요.','「남과 여」의 그 장면, 오늘 밤엔 우리 얘기 같아요.','십자말 덕분에 머리가 맑아졌어요.']:['로맹이 좀 늦네요. 여기로 오는 길을 모르는 걸까요?','십자말 덕분에 머리가 맑아졌어요.','로맹이랑 같이 볼 영화를 고르고 있어요.'])[Math.random()*3|0]:(()=>{try{window.CineMarieNpc.userData.marieAsked=ACTOR_SESSION}catch(e){}return '잠시만요, 일단 이 문제를 풀고 대답해 줄게요.'})()};
Object.assign(A,{marieHelp:()=>{const g=window.CineMarieNpc;if(!g||solved())return;try{dismissActor()}catch(e){}A.qa71cross({onSolved:done})}});
const sm=showActorMenu;
showActorMenu=function(target){const r=sm.apply(this,arguments);try{const g=window.CineMarieNpc,m=document.getElementById('actorMenu');if(g&&target===g&&!solved()&&m&&g.userData.marieAsked&&g.userData.marieAsked===ACTOR_SESSION/* 「잠시만요…」를 들은 뒤에만 */&&!m.querySelector('[data-a="marieHelp"]')){const b=document.createElement('button');b.setAttribute('role','menuitem');b.className='cine-npc-choice';b.dataset.role='standard';b.dataset.a='marieHelp';b.innerHTML='<span class="cine-choice-label"><span class="cine-choice-text">도와주기</span></span>';m.prepend(b)}}catch(e){}return r};
})();
{const NM='마리';
CHARINFO[NM]='마리예요. 빨간 목도리는 제 표시 같은 거예요. 제일 좋아하는 영화는 「남과 여」. 2년 전 이 극장 매표소 줄에서 누군가를 처음 만났죠.';
LOOK[NM]={skin:SK.lt,hair:0x5a3424,hs:'wavy',coat:0x9a7a5a,open:0,scarf:0xb8202a,skirt:0x3a2a2a,legs:0x2a2624,shoe:0x2a1c18,ear:1};}
(function(){
const LINES=['「네 멋대로 해라」 점프컷 아시죠? 그거 원래 상영 시간 줄이려다 나온 거예요. 다들 몰라요.','롱테이크 하나 제대로 못 찍으면 감독이라고 부르면 안 되죠. 제 기준엔 그래요.','흑백이 진짜 영화예요. 컬러는… 뭐, 대중용이죠.','「400번의 구타」 마지막 정지 화면, 그거 보고 울었다는 사람 다 거짓말이에요. 전 안 울었거든요.','누벨바그요? 전 유행 타기 전부터 좋아했어요.','자막으로 보면 반은 놓치는 거예요. 전 프랑스어로… 거의 알아들어요.','여기 스크린에 뭐 틀지는 사실 제가 다 골라요. 마리한텐 비밀이고요.','히치콕이 왜 카메오로 나오는지 알아요? …알면 이제 반은 고참이에요.'];
window.CineSnob={line:()=>LINES[Math.random()*LINES.length|0]};
})();
{const NM='바스티앙';
CHARINFO[NM]='바스티앙이에요. 이 아지트 고참이죠. 고다르는 다 봤고, 트뤼포는 대사까지 외워요. …물론 전부 본 건 아니지만요.';
LOOK[NM]={skin:SK.lt,hair:0x2e201c,coat:0x24222a,pants:0x2c2a30,hat:'beret',hatc:0x1c1a1e,shoe:0x1a1410,ear:1};}
/* 222(12/15 서인님 B안): 먹는 중 가방 상세보기에서 다른 간식 「먹기」 → 확인 창 없이 바로 바꾸고, 먹던 간식은 남은 양 그대로 가방에. 223(12/15 17:09): 안내 = 독바 윗선에 걸친 꼬리 없는 작은 칩 「가방에 넣었어요!」(그만 먹기와 독바 사이) */
(function(){
 window.cineBagTip=text=>{document.getElementById('cine-bag-tip')?.remove();const b=[...document.querySelectorAll('#ui545 .vc-dock button[data-src="bag"]')].find(e=>e.getClientRects().length);if(!b){try{toast(text)}catch(e){}return}
  const dock=b.closest('.vc-dock')||b,w=document.createElement('div');w.id='cine-bag-tip';w.className='cine-notice-toast';w.dataset.size='chip';w.setAttribute('role','status');w.textContent=text;w.style.position='fixed';w.style.zIndex='95';document.body.append(w);
  const r=b.getBoundingClientRect(),d=dock.getBoundingClientRect(),x=r.left+r.width/2,left=Math.max(12,Math.min(innerWidth-w.offsetWidth-12,x-w.offsetWidth/2));w.style.left=left+'px';w.style.top=Math.round(d.top-w.offsetHeight/2-2)+'px'/* 223(17:12): 2px 위로 */;
  setTimeout(()=>w.remove(),2200)};
 /* 바꿨으면 true. 같은 간식(먹던 그것)뿐이거나 가방이 없으면 false */
 window.cineEatSwap=k=>{if(!EAT||!me)return false;const old=EAT.it;if(!HELD.some(h=>h.k===k&&h!==old))return false;if(window.QA342&&QA342.locked&&QA342.locked())return false;
  return cineEatSwapThen(()=>{const i=HELD.findIndex(h=>h.k===k&&h!==old);if(i>=0)startEat(i)})};
 /* 224(12/15 서인님): 어디서든(가방 · 아지트 뷔페 · 로비 수령 · 상영관 간식 창) 먹는 중에 다른 간식을 먹으면 — 먹던 간식은 남은 양 그대로 가방에, then() 으로 새 간식 먹기, 칩 안내. 가방이 없는 상태(QA342)면 false */
 window.cineEatSwapThen=then=>{if(!EAT||!me)return false;if(window.QA342&&QA342.locked&&QA342.locked())return false;EAT.cancel=1;EAT.until=0;let n=0;
  const go=()=>{if(EAT&&n++<40){setTimeout(go,50);return}QA115_OFF=true;refreshMe();try{then()}catch(e){}cineBagTip('가방에 넣었어요!')};setTimeout(go,60);return true};
})();
/* 216(12/15 14:40 서인님 「아지트스럽게 — 뷔페 탁자 · 냉장고에서 꺼내 바로 먹기」 · 무료 · 점원 없음): 셀프 간식 */
window.clubSelfEat=k=>{try{if(!me||!IT[k])return;/* 224: 간식 5개 한도는 공간 무관 — 가득이면 같은 안내 */if(snackRoom()<=0){toast(SNACK_LIMIT_MSG);return}const held=HELD.length&&!QA115_OFF;const take=()=>{HELD.unshift({k});QA115_OFF=false;QA88_N=HELD.length;refreshMe();startEat(0)};/* 224: 먹는 중이면 바로 바꾸기(먹던 건 가방으로 · 칩) */if(typeof EAT!=='undefined'&&EAT&&!EAT.cancel){if(!(window.cineEatSwapThen&&cineEatSwapThen(take)))toast('지금 먹고 있는 걸 다 먹은 뒤에 먹을 수 있어요');return}take();const nm=IT[k][1];/* 12/27 exp/unified-eat-ux: 손에 든 것은 가방으로 */toast(held?'잠시 손에 든 간식을 가방에 넣었어요.':nm+objectParticle(nm)+' 가져왔어요')}catch(e){}};
/* 219(12/15 16:07 서인님 「매점 주문창으로 · 이미지는 간략한 3D · 하나만 선택 · 먹기 누르면 먹기」): 공통 주문 화면(openCinemaOrder)을 무료 셀프용으로 — 사진 없는 품목은 기존 3D 썸네일(qa115Thumb) */
/* 220(12/15 16:22 서인님 「아지트도 선물하려면 로비 간식과 같은 정책 — 5개까지 선택」): 고른 메뉴(최대 5, 가방 간식 한도 snackRoom 과 같음)를 무료로 가방에 담음 → 먹기 · 선물은 가방에서 */
window.clubSelfTake=ids=>{try{if(!me)return;const room=(()=>{try{return snackRoom()}catch(_){return 5}})();const L=ids.filter(k=>IT[k]).slice(0,Math.max(0,room));if(!L.length){toast(SNACK_LIMIT_MSG);return}/* 12/27 exp/unified-eat-ux: 손에 든 간식은 가방으로 자동 보관 */const held=HELD.length&&!QA115_OFF;const blank=held||!HELD.length||QA115_OFF;L.forEach(k=>HELD.push({k}));QA88_N=HELD.length;QA115_OFF=blank;refreshMe();try{hudUpd()}catch(_){}const nm=IT[L[0]][1];toast(held?'잠시 손에 든 간식을 가방에 넣었어요.':L.length>1?nm+' 외 '+(L.length-1)+'개를 가방에 넣었어요':nm+objectParticle(nm)+' 가방에 넣었어요')}catch(e){}};
window.clubSelf=(title,keys)=>{try{if(typeof openCinemaOrder==='function'&&window.UI545&&UI545.modal){if((()=>{try{return snackRoom()}catch(_){return 5}})()<=0){toast(SNACK_LIMIT_MSG);return}try{closePanel()}catch(_){}const ks=keys.filter(k=>IT[k]);return openCinemaOrder({modal:UI545.modal,title,items:ks.map(k=>({id:k,name:IT[k][1],desc:(()=>{try{return (window.QA177&&QA177.desc(k))||(window.QA115_DESC||{})[k]||''}catch(_){return ''}})(),src:(()=>{try{return window.qa115Thumb(k)||''}catch(_){return ''}})()})),intro:'무료예요. 원하는 메뉴를 골라 가방에 담으세요.',maxSelection:Infinity,submitLabel:'가방에 담기',onSubmit:ids=>{if(!ids.length)return false;setTimeout(()=>clubSelfTake(ids),0);return true}})}}catch(e){}return clubSelfSheet(title,keys)};
window.clubSelfSheet=(title,keys)=>{const old=document.getElementById('club-self');if(old)old.remove();const e=document.createElement('div');e.id='club-self';e.className='cine-sheet-glass'/* 213 공통 시트 */;e.setAttribute('role','dialog');e.setAttribute('aria-label',title);
 const p=document.createElement('p');p.textContent=title;const sp=document.createElement('span');sp.textContent='무료예요. 고르면 바로 먹어요.';const ls=document.createElement('div');ls.className='ls';const r=document.createElement('div');r.className='r';const cl=document.createElement('button');cl.type='button';cl.textContent='닫기';r.append(cl);
 const close=()=>{e.classList.remove('on');setTimeout(()=>e.remove(),500)};cl.onclick=close;
 keys.filter(k=>IT[k]).forEach(k=>{const b=document.createElement('button');b.type='button';b.textContent=IT[k][1];b.onclick=()=>{close();clubSelfEat(k)};ls.append(b)});
 e.append(p,sp,ls,r);document.body.append(e);requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('on')))};
/* 194(12/14 23:12 서인님 · 12/15 이모지 14개 확정): 상영관 독바 「리액션」 — 이모지를 고르면 내 머리 위 말풍선 + 같은 상영관 다른 유저에게도 */
(function(){const EM=['👍','👏','❤️'];let pop=null;
 const close=()=>{if(pop){pop.remove();pop=null;document.removeEventListener('pointerdown',out,true);document.removeEventListener('keydown',esc)}};
 const out=e=>{if(pop&&!pop.contains(e.target)&&!(e.target.closest&&e.target.closest('[data-a="qa194react"]')))close()},esc=e=>{if(e.key==='Escape')close()};
 A.qa194react=()=>{if(pop){close();return}if(!me)return;pop=document.createElement('div');pop.className='cine-hud-dropdown cine-hud-dropdown--emoji';pop.setAttribute('role','menu');pop.setAttribute('aria-label','리액션');
  for(const e of EM){const b=document.createElement('button');b.type='button';b.className='cine-hud-emoji';b.setAttribute('role','menuitem');b.textContent=e;b.onclick=ev=>{ev.stopPropagation();try{qa44SayEmoji(me,e)}catch(_){}try{window.cineChatSend&&cineChatSend(e)}catch(_){}close()};pop.append(b)}
  document.body.append(pop);setTimeout(()=>{document.addEventListener('pointerdown',out,true);document.addEventListener('keydown',esc)},0);try{pop.querySelector('button').focus({preventScroll:true})}catch(_){}};
 setInterval(()=>{if(pop&&!(me&&me.userData.seat&&me.userData.seat.kind==='cine'))close()},500)/* 일어나면 닫음 */;
})();
/* 205(12/15 02:52 서인님): 스크린에 마우스를 올리면(기존 QA78) · 모바일은 누르면 유튜브 재생 막대가 보이게 — 누르면 4초 동안 가림막을 풀고 화면 전체를 보여 줌(그 사이 다시 누르면 유튜브 조작). 스크린 밖 터치는 195 */
(function(){const c=document.getElementById('cine'),sh=document.getElementById('shield');if(!c||!sh)return;let t=0;const on=()=>{c.classList.add('cine-yt-ui');clearTimeout(t);t=setTimeout(()=>c.classList.remove('cine-yt-ui'),3000)};
 /* 272(12/16 03:40 서인님 「유튜브 UI는 숨기고 우리가 멈춤 · 플레이 버튼만」): 스크린 가운데 리퀴드 원형 버튼 하나 — 마우스를 올릴 때(터치는 누르면 3초) 보임. 누르면 일시정지 ↔ 이어보기(QA421) */
 const pp=document.createElement('button');pp.type='button';pp.id='cine-pp';pp.className='cine-hud-glass-control cine-screen-pp';const IC={pause:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',play:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>'};
 const paint=()=>{const P=!!window.QA421P,k=P?'play':'pause';if(pp.dataset.k!==k){pp.dataset.k=k;pp.innerHTML=IC[k];pp.setAttribute('aria-label',P?'이어보기':'일시정지')}pp.hidden=!(typeof curSp!=='undefined'&&curSp&&typeof CINE_DONE!=='undefined'&&!CINE_DONE)};
 pp.addEventListener('pointerdown',e=>e.stopPropagation());pp.addEventListener('click',e=>{e.stopPropagation();try{if(window.QA421P)A.qa219play();else A.qa219stop()}catch(_){}paint();on()});c.appendChild(pp);paint();setInterval(paint,400);sh.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')on()});c.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&c.classList.contains('cine-yt-ui'))on()},true)})();
/* 195(12/14 23:12 서인님): 상영 중 다른 곳 터치 → 확인 창. 잠시정지 = 영상 멈춤 + 불 켜짐(기존 일시정지 QA421) · 나가기 = 독바 「나가기」와 같은 동작 */
window.cine195Ask=function(){try{const m=window.UI545&&UI545.modal;if(!m){A.qa219stop();return}if(m.isOpen&&m.isOpen())return;try{A.qa219stop()}catch(e){}/* 275(12/16 01:20 서인님): 상영 중 바닥 · 다른 곳을 누르면 영상을 먼저 멈추고 묻는다 */m.open({notice:true,onClose:r=>{if(/^(close|escape|backdrop)$/.test(r)&&window.QA421P)try{A.qa219play()}catch(e){}},title:'영화를 잠시 멈출까요?',description:'\'이어보기\'로 다시 볼 수 있어요.'/* 309(12/16 08:23 서인님) */,buttons:[{label:'잠시멈춤',onClick:()=>{}},{label:'나가기',primary:true,onClick:()=>{setTimeout(()=>{try{const sp=me&&me.userData.seat;A.exithall({k:String(sp&&sp.hall||curSp&&curSp.hall||1),ok:1})}catch(e){}},0)}}]})}catch(e){}};
/* 183 · 184(12/14 22:19 서인님): 착석 → 간식 선택 모달 → (안 먹을래요: 「영화가 시작합니다.」) → 3초간 서서히 소등 → 뉴스(상영 시작). 고른 간식 이모지는 이름표 위 말풍선(상영관 안에서 유지, 로비로 나가면 제거, 다른 유저에게도) */
(function(){if(typeof sit!=='function')return;
 const S4={set(c,em){if(!c)return;const u=c.userData;if(u.snack184){c.remove(u.snack184);try{u.snack184.material.map.dispose();u.snack184.material.dispose()}catch(e){}u.snack184=null}if(!em)return;const sp=bubble(em);/* 274(12/16 01:11 서인님): 영화 볼 때 먹는 표시 말풍선 = 블랙 배경(어두운 상영관에 방해되지 않게) */qa78Bubble(c,sp);sp.renderOrder=11;c.add(sp);u.snack184=sp;u.snack184em=em}};window.cineSnack184=S4;
 let busy=false,picked=0;
 const inHall=c=>{try{return String(curZone(c))[0]==='H'}catch(e){return false}};
 const restore=()=>{window.CINE183DARK=0;window.CINE_FIN=0};window.cineLights183Restore=restore;
 let darkAt=0;const start=async(sp)=>{const hid=sp.hall;if(window.CINE183DARK!==hid){window.CINE183DARK=hid;darkAt=performance.now()}/* 12/22 02:27 서인님: 「관람 시작」 → 소등(3초)과 커튼 열림(3초)을 동시에 — 기다리지 않고 바로 커튼 순서(QA234) 시작 */;if(!(me&&me.userData.seat===sp))return;try{A.qa219play()}catch(e){}};
 window.boxSoloStart=sp=>{picked=sp.hall;start(sp)};
 const eatPick=c=>{if(!c)return;try{if(c.idx>=0){if(typeof EAT!=='undefined'&&EAT){/* 224: 먹는 중이면 바로 바꾸기 · 같은 간식뿐이면 안내 */if(!(window.cineEatSwap&&cineEatSwap(c.k)))toast('지금 먹고 있는 걸 다 먹은 뒤에 먹을 수 있어요')}else startEat(c.idx)}}catch(e){}if(c.em){S4.set(me,c.em);try{window.cineSnack184Send&&cineSnack184Send(c.em)}catch(e){}}}/* 191: 고른 내 간식을 먹기 시작 + 이름표 위 간식 말풍선 */;
 const ask=sp=>{if(window.boxSeatLock/* 12/26 입장 안내에서 이미 고름 */)return;if(busy||!(window.UI545&&UI545.openViewGuide))return;busy=true;UI545.openViewGuide(()=>{busy=false;if(!(me&&me.userData.seat===sp))return;picked=sp.hall;start(sp)})}/* 12/21 06:17 서인님: 착석 → 간식 고르는 창 대신 관람 안내창(「관람 시작」) → 소등 → 뉴스 */;
 /* 12/21 06:17 서인님 「상영관에서 간식 누르면 먹을 수 있는 간식 이모티콘들이 리액션처럼」: 독바 「간식」 = 리액션과 같은 이모지 드롭다운. 목록 = 내가 가진 간식(종류별 하나 · 꽃 제외) — 누르면 먹기 시작 + 이름표 위 간식 말풍선 */
 {const _eat=A.qa219eat;let pop=null;const close=()=>{if(pop){pop.remove();pop=null;document.removeEventListener('pointerdown',out,true);document.removeEventListener('keydown',esc)}};
  const out=e=>{if(pop&&!pop.contains(e.target)&&!(e.target.closest&&e.target.closest('[data-a="qa219eat"]')))close()},esc=e=>{if(e.key==='Escape')close()};
  A.qa219eat=()=>{if(!(me&&inHall(me)))return _eat&&_eat();if(pop){close();return}
   let ord=[];try{ord=qa117Ord().filter(([it])=>!isFlower(it.k))}catch(e){}const seen=new Set(),L=[];ord.forEach(([it,i])=>{if(seen.has(it.k))return;seen.add(it.k);let em='';try{em=IT[it.k][0]}catch(e){}if(em)L.push({k:it.k,idx:i,em,name:(IT[it.k]||[])[1]||''})});
   if(!L.length){toast('구매한 간식이 없어요.');return}
   pop=document.createElement('div');pop.className='cine-hud-dropdown cine-hud-dropdown--emoji';pop.setAttribute('role','menu');pop.setAttribute('aria-label','간식');
   L.forEach(c=>{const b=document.createElement('button');b.type='button';b.className='cine-hud-emoji';b.setAttribute('role','menuitem');b.setAttribute('aria-label',c.name);b.title=c.name;b.textContent=c.em;b.onclick=ev=>{ev.stopPropagation();close();eatPick(c)};pop.append(b)});
   document.body.append(pop);setTimeout(()=>{document.addEventListener('pointerdown',out,true);document.addEventListener('keydown',esc)},0)};
  setInterval(()=>{if(pop&&!(me&&me.userData.seat&&me.userData.seat.kind==='cine'))close()},500)}
 const _s=sit;window.sit=function(c,sp){const r=_s.apply(this,arguments);/* 12/22 01:54 서인님: 앉는 순간 소등 삭제 — 안내 모달 「관람 시작」 뒤에 소등 */try{if(c===me&&sp&&sp.kind==='cine'&&!curSp&&picked!==sp.hall)setTimeout(()=>{if(me.userData.seat===sp&&!curSp)ask(sp)},700)}catch(e){}return r};
 setInterval(()=>{try{if(!me)return;if(!inHall(me)){if(me.userData.snack184){S4.set(me,null);try{window.cineSnack184Send&&cineSnack184Send('')}catch(e){}}picked=0;restore()}else if(!me.userData.seat&&!curSp)restore();S.children.forEach(o=>{if(o!==me&&o.userData&&o.userData.remote&&o.userData.snack184&&!inHall(o))S4.set(o,null)})}catch(e){}},500)})();
/* 244(12/15 19:38 서인님 · 산사 공양미 참고): 모금함 — 오른쪽 위 버튼 묶음 맨 앞 「극장 운영 기금 보태기」(20:05 이름 변경) → QR(카카오페이) + 앱으로 보내기 + 광고 보고 응원하기 */
(function(){const PAY='https://qr.kakaopay.com/281006011000003559094852',QR='../media/donate/kakaopay-qr.svg';
 function open(){const U=window.UI545;if(!U||!U.modal){try{window.open(PAY,'_blank','noopener')}catch(e){}return}
  const box=document.createElement('div');box.className='cine-donate';box.innerHTML='<p class="cine-donate__lead">보내 주신 마음, 감사히 받겠습니다. 🎞️</p><div class="cine-donate__card"><img alt="카카오페이 송금 QR" src="'+QR+'"><span>씨네 랑데부</span></div><p class="cine-donate__note">운영 기금은 서버 운영과 콘텐츠 제작에 쓰여요.</p>';
  U.modal.open({contentPattern:true,title:'극장 운영 기금 보태기',content:box,buttons:[{label:'광고 보고 응원하기',onClick:async()=>{let ok=false;try{ok=await AdService.show({kind:'donate',label:'극장 운영 기금 · 광고 응원'})}catch(e){}try{toast(ok?'응원해 주셔서 감사해요!':'광고를 끝까지 보면 응원이 전해져요')}catch(e){}}},{label:'카카오페이로 보내기',primary:true,onClick:()=>{try{window.open(PAY,'_blank','noopener')}catch(e){}return false}}]})}
 window.cineDonateOpen=open;
 const mk=()=>{const b=document.createElement('button');b.type='button';b.className='vc-glass cine-hud-glass-control cine-donate-btn';b.title='극장 운영 기금 보태기';b.setAttribute('aria-label','극장 운영 기금 보태기');const i=document.createElement('span');i.className='cine-donate-btn__icon';i.setAttribute('aria-hidden','true');i.textContent='🎞️';b.append(i);b.onclick=open;return b};
 setInterval(()=>{try{document.querySelectorAll('#ui545 .vc-system').forEach(z=>{if(z.childElementCount&&!z.querySelector('.cine-donate-btn'))z.prepend(mk())});const off=document.body.classList.contains('inhall')/* 12/27 08:36 서인님: 상영관에서만 기부금 아이콘 없음(두 뷰 모두) */;document.querySelectorAll('#ui545 .cine-donate-btn').forEach(b=>{if(b.hidden!==off)b.hidden=off})/* 12/27 07:29 서인님: 스크린뷰에선 기부함 없음 */}catch(e){}},500);
})();
/* 292 ~ 296(12/16 05:54 서인님): 직원 응대 통일 — 누르면 직원 앞으로 걸어가 「봉주르(18시~ 봉수아)! 어서오세요.」 인사 + 우측 팝오버.
 매점 · 카페는 「무엇을 드릴까요?」 + 주문하기/닫기, 매표소는 1관 티켓 구매하기/상영표 보기/닫기. 도착하면 카메라 각도만 직원을 마주 보게 부드럽게(높이 · 거리 그대로, 바닥을 누르면 평소처럼 이동).
 296: 티켓 오버레이 「입장하기」 → 「입장하러 가요!」 하며 검표원 앞으로 → 「티켓을 보여주세요」 + 팝오버(티켓 주기/닫기) → 버튼 없는 펀칭 → 커튼 쪽을 보며 입장 */
(function(){
 const greet=()=>{const h=new Date().getHours();return (h>=18||h<5?'봉수아!':'봉주르!')+' 어서오세요.'};
 const faceCam=t=>{try{const th=Math.atan2(t.x-me.position.x,t.z-me.position.z);camYaw=camYaw+Math.atan2(Math.sin(th-camYaw),Math.cos(th-camYaw));yawV=0}catch(e){}}/* 295: camYawS 가 따라가며 부드럽게 회전 */;
 window.cineFaceCam=faceCam;
 /* 도착 확인: walkTo 의 after 는 목표 바로 앞에서 멈추면 불리지 않을 때가 있어, 경로가 끝나고 가까우면 직접 부른다(다른 곳을 누르면 취소) */
 let tok=0;const go=(pt,cb)=>{const my=++tok;if(Math.hypot(me.position.x-pt.x,me.position.z-pt.z)<.6){cb();return}let done=false;const fire=()=>{if(done||my!==tok)return;done=true;cb()};walkTo(me,pt.x,pt.z,pt.zone,{after:fire});go.n=0;const t0=performance.now();const iv=setInterval(()=>{if(my!==tok||done){clearInterval(iv);return}const idle=!(me.userData.path&&me.userData.path.length),near=Math.hypot(me.position.x-pt.x,me.position.z-pt.z)<1.0;if(idle&&near){clearInterval(iv);fire()}else if(idle&&!near&&performance.now()-t0>800){if(++go.n>66)clearInterval(iv)}/* 도중에 다른 곳을 눌러 경로가 바뀌면 그만 */else if(performance.now()-t0>300000)clearInterval(iv)},150)};
 window.cineStaffTap=function(kind,pt){if(!me)return;const st=kind==='booth'?window.BOOTHST:VSTAFF[kind];if(!st||!pt){openPanel(kind);return}
  /* 배치 보정(shTo · 저장 배치)으로 카운터가 옮겨져도 맞게 — 도착점은 직원 실제 위치에서 카운터 앞쪽(매점 · 카페 = -x 1.95m, 매표소 = +x 1.72m) */pt={x:st.position.x+(kind==='booth'?1.72:-1.95),z:st.position.z,zone:curZone(st)};
  try{dismissActor()}catch(e){}if(me.userData.seat)standUp(me,true);
  const arrive=()=>{if(!me)return;const th=Math.atan2(st.position.x-me.position.x,st.position.z-me.position.z);me.rotation.y=th;faceCam(st.position);
   const line=greet()+(kind==='booth'?'':' 무엇을 드릴까요?');try{(typeof sayB==='function'?sayB:say)(st,line,6)}catch(e){try{say(st,line)}catch(_){}}
   const u=st.userData;ACTOR_SESSION={target:st,phase:'menu',saved:{path:[...(u.path||[])],spot:u.spot,after:u.after,roamActive:u.roamActive}};showActorMenu(st,true)};
  go(pt,arrive)};
 window.cine296Go=function(tk){if(!me||!tk)return;const hid=tk.hall,st=STAFF[hid],g=window.__guide198&&__guide198[hid];if(!st||!g){qa24Enter(tk);return}
  try{closePanel();dismissActor()}catch(e){}if(me.userData.seat)standUp(me,true);ENTER_TK=tk.id;/* 12/21 04:22 서인님: 말 없이 올드 톰에게 빠르게 걸어감(걷는 속도 1.8배) · 카메라는 기본 거리(5.6)로 두고 돌리지 않음 */me.userData.fastWalk=1.8;camDistT=5.6;
  const pt=hid<3?{x:st.position.x,z:st.position.z+1.1,zone:'L0'}:{x:st.position.x+1.1,z:st.position.z+.5,zone:'L1'};
  go(pt,()=>{if(!me)return;me.userData.fastWalk=0;me.rotation.y=Math.atan2(st.position.x-me.position.x,st.position.z-me.position.z);g()})/* 12/21: 도착 카메라 회전 삭제 */;setTimeout(()=>{if(me)me.userData.fastWalk=0},15000)};
})();
/* 12/21 08:39 서인님: NPC 팝오버 「어떤 영화를 좋아하세요?」(인사하기 바로 아래) → 「이유가 뭔가요?」 → 「와, 그 영화 저도 좋아해요 / 저도 보고 싶어요 / 제 취향은 아니네요」.
   영화는 노션 「소스용 영화 리스트」(1920–1999 · 순위표 전체)에서 물을 때마다 무작위. 좋아해요 · 보고 싶어요 → 씨네필 카드(앞면 = 그 영화의 상징 오브제 그림 · 제목 · 개봉 · 등장인물 · 추천한 사람)를
   수집함 「좋아하는 영화」 · 「보고 싶은 영화」 탭에 모음(aic.cinefav · aic.cinewish). 같은 영화는 탭마다 한 장.
   함께: 인테리어 아이템 카드 제거 — 새로 얻지 않고, 이미 모은 아이템 카드(item:1)는 지움. 의자 · 소파의 「앉기」는 카드 없이 늘 보임. */
(function(){
 const FILMS=[["대부",1972,"미국","검은 턱시도와 붉은 장미, 고양이, 오렌지","비토 콜레오네, 마이클 콜레오네, 소니 콜레오네"],["쇼생크 탈출",1994,"미국","리타 헤이워스 포스터, 작은 암석 망치","앤디 듀프레인, 엘리스 레딩(레드), 노튼 소장"],["타이타닉",1997,"미국","대양의 심장(푸른 하트 목걸이), 로즈의 보딩 의상과 대형 모자","잭 도슨, 로즈 드윗 부케이터, 칼 호클리"],["포레스트 검프",1994,"미국","초콜릿 상자, 깃털, 빨간 야구 모자, 러닝화","포레스트 검프, 제니 커런, 댄 테일러"],["시네마 천국",1988,"이탈리아·프랑스","필름 릴, 영사기, 잘려 나간 키스 장면 필름","살바토레(토토), 알프레도, 엘레나"],["펄프 픽션",1994,"미국","검은 정장과 검은 타이, 미아의 흰 셔츠와 검은 단발, 금빛이 새어 나오는 서류가방","빈센트 베가, 줄스 윈필드, 미아 월리스"],["바람과 함께 사라지다",1939,"미국","녹색 커튼 드레스","스칼렛 오하라, 레트 버틀러, 애슐리 윌크스"],["로마의 휴일",1953,"미국","베스파 스쿠터, 앤 공주의 흰 블라우스와 스커트, 스카프","앤 공주, 조 브래들리, 어빙 래도비치"],["카사블랑카",1942,"미국","릭의 흰 디너 재킷, 중절모, 샘의 피아노","릭 블레인, 일사 룬드, 빅터 라즐로"],["죽은 시인의 사회",1989,"미국","교실 책상(‘오 캡틴, 마이 캡틴’ 장면)","존 키팅, 닐 페리, 토드 앤더슨"],["사운드 오브 뮤직",1965,"미국","커튼으로 만든 놀이복, 마리아의 기타","마리아, 게오르크 폰 트랩, 리즐"],["인생은 아름다워",1997,"이탈리아","수용소 줄무늬 죄수복","귀도 오레피체, 도라, 조수에"],["티파니에서 아침을",1961,"미국","검은 이브닝드레스, 진주 목걸이, 검은 오페라 장갑, 긴 담배 홀더, 선글라스","홀리 골라이틀리, 폴 바잭"],["레옹",1994,"프랑스","화분(아글라오네마), 둥근 선글라스, 비니, 마틸다의 초커","레옹, 마틸다, 노먼 스탠스필드"],["백 투 더 퓨처",1985,"미국","들로리언 타임머신, 빨간 패딩 조끼, 플럭스 커패시터","마티 맥플라이, 에밋 브라운, 로레인 베인스"],["스타워즈",1977,"미국","광선검, 다스 베이더 헬멧, 흰 스톰트루퍼 갑옷, R2-D2","루크 스카이워커, 레아 공주, 한 솔로"],["매트릭스",1999,"미국","빨간 약·파란 약, 검은 롱코트와 선글라스","네오, 트리니티, 모피어스"],["양들의 침묵",1991,"미국","한니발의 얼굴 마스크, 죽음의 머리 박각시나방","클라리스 스탈링, 한니발 렉터, 제임 검"],["사랑은 비를 타고",1952,"미국","검은 우산, 우비와 중절모","돈 록우드, 캐시 셀던, 코스모 브라운"],["모던 타임즈",1936,"미국","중절모, 지팡이, 헐렁한 바지, 거대한 공장 톱니바퀴","떠돌이 찰리, 엘런 피터슨"],["비포 선라이즈",1995,"미국·오스트리아","레코드 청음 부스","제시, 셀린"],["트루먼 쇼",1998,"미국","트루먼의 범선, 떨어지는 스튜디오 조명","트루먼 버뱅크, 크리스토프, 실비아"],["굿 윌 헌팅",1997,"미국","","윌 헌팅, 숀 매과이어, 스카일라"],["7인의 사무라이",1954,"일본","사무라이 갑옷과 칼, 마을을 상징하는 깃발","가마다 간베에, 기쿠치요, 가쓰시로"],["사이코",1960,"미국","샤워 커튼, 노먼의 어머니 가발","노먼 베이츠, 매리언 크레인, 라일라 크레인"],["시민 케인",1941,"미국","‘로즈버드’ 썰매, 스노 글로브","찰스 포스터 케인, 제디다이아 릴랜드, 수전 알렉산더"],["파이트 클럽",1999,"미국","분홍색 비누, 타일러의 붉은 가죽 재킷과 선글라스","타일러 더든, 내레이터, 말라 싱어"],["뻐꾸기 둥지 위로 날아간 새",1975,"미국","맥머피의 검은 니트 모자","랜들 맥머피, 래치드 간호사, 브롬든 추장"],["중경삼림",1994,"홍콩","유통기한이 표시된 파인애플 통조림, 금발 가발과 선글라스, 경찰 제복","경찰 223(허즈우), 경찰 663, 페이"],["2001: 스페이스 오디세이",1968,"영국·미국","검은 모노리스, HAL 9000의 붉은 렌즈, 우주복","데이비드 보먼, 프랭크 풀, HAL 9000"],["샤이닝",1980,"영국·미국","쌍둥이의 파란 드레스, 세발자전거, 타자기, 도끼","잭 토런스, 웬디 토런스, 대니 토런스"],["좋은 친구들",1990,"미국","","헨리 힐, 지미 콘웨이, 토미 드비토"],["세븐",1995,"미국","마지막 장면의 골판지 상자","윌리엄 서머셋, 데이비드 밀스, 존 도"],["석양의 무법자",1966,"이탈리아 외","블론디의 판초와 카우보이 모자","블론디, 투코, 엔젤 아이즈"],["택시 드라이버",1976,"미국","노란 택시, 트래비스의 군용 재킷과 모히칸 헤어","트래비스 비클, 아이리스, 벳시"],["블레이드 러너",1982,"미국","유니콘 종이접기, 데커드의 트렌치코트, 레이첼의 어깨가 강조된 정장","릭 데커드, 레이첼, 로이 배티"],["지옥의 묵시록",1979,"미국","킬고어의 서핑보드, 군용 헬리콥터","벤저민 윌러드, 월터 커츠, 빌 킬고어"],["현기증",1958,"미국","회색 정장, 녹색 드레스, 소용돌이 모양 올림머리, 카를로타의 목걸이","존 퍼거슨(스코티), 매들린 엘스터, 주디 바턴"],["12인의 성난 사람들",1957,"미국","배심원실의 선풍기, 동일한 모양의 접이식 칼","8번 배심원, 3번 배심원, 9번 배심원"],["시티 라이트",1931,"미국","꽃 바구니, 중절모와 지팡이","떠돌이, 꽃 파는 소녀"],["아마데우스",1984,"미국","모차르트의 가발과 로코코 의상, 가면무도회 가면","볼프강 아마데우스 모차르트, 안토니오 살리에리, 콘스탄체"],["네 멋대로 해라",1960,"프랑스","뉴욕 헤럴드 트리뷴 티셔츠, 픽시컷, 미셸의 중절모","미셸 푸아카르, 패트리샤 프란키니"],["400번의 구타",1959,"프랑스","앙투안의 훔친 타자기","앙투안 두아넬, 르네, 질베르트 두아넬"],["샤레이드",1963,"미국","오드리 헵번의 지방시 코트와 모자, 희귀 우표","레지나 램퍼트, 피터 조슈아, 해밀턴 바솔로뮤"],["이창",1954,"미국","망원렌즈 카메라, 쌍안경, 깁스와 휠체어","L. B. 제프리스, 리사 프리몬트, 라스 토월드"],["오즈의 마법사",1939,"미국","루비 슬리퍼, 파란 깅엄 체크 드레스, 허수아비·양철 나무꾼 의상","도로시 게일, 허수아비, 양철 나무꾼"],["졸업",1967,"미국","잠수복, 수영장 매트","벤저민 브래독, 일레인 로빈슨, 로빈슨 부인"],["벤허",1959,"미국","전차 경주용 전차, 로마 시대 전투 의상","유다 벤허, 메살라, 에스더"],["아라비아의 로렌스",1962,"영국·미국","흰 아랍식 로브와 머리 장식","T. E. 로렌스, 셰리프 알리, 파이살 왕자"],["쉘부르의 우산",1964,"프랑스·서독","색색의 우산, 파스텔 컬러 코트","주느비에브, 기, 마들렌"],["쥴 앤 짐",1962,"프랑스","카트린의 남장(모자·가짜 콧수염)","쥘, 짐, 카트린"],["파리, 텍사스",1984,"서독·프랑스 외","트래비스의 빨간 야구 모자, 제인의 분홍색 스웨터","트래비스 헨더슨, 제인, 헌터"],["위대한 독재자",1940,"미국","지구본 풍선, 독재자 군복","아데노이드 힝켈, 유대인 이발사, 한나"],["뜨거운 것이 좋아",1959,"미국","조와 제리의 여성 연주자 의상, 슈거의 반짝이는 드레스","조(조세핀), 제리(다프네), 슈거 케인"],["닥터 지바고",1965,"미국·이탈리아","라라의 털모자와 겨울 코트, 발랄라이카","유리 지바고, 라라 안티포바, 토냐"],["해리가 샐리를 만났을 때",1989,"미국","델리 샌드위치","해리 번스, 샐리 올브라이트"],["사랑과 영혼",1990,"미국","물레와 점토, 샘의 동전","샘 휘트, 몰리 젠슨, 오다 메이 브라운"],["노팅 힐",1999,"영국·미국","윌리엄의 파란 현관문","윌리엄 태커, 애나 스콧, 스파이크"],["로미오와 줄리엣",1968,"영국·이탈리아","","로미오 몬태규, 줄리엣 캐퓰렛, 머큐쇼"],["웨스트 사이드 스토리",1961,"미국","마리아의 흰 드레스와 빨간 허리띠","토니, 마리아, 아니타"],["애니 홀",1977,"미국","애니의 넥타이, 조끼, 와이드 팬츠, 중절모","앨비 싱어, 애니 홀"],["달콤한 인생",1960,"이탈리아·프랑스","실비아의 검은 스트랩리스 이브닝드레스","마르첼로 루비니, 실비아, 마달레나"],["8과 1/2",1963,"이탈리아·프랑스","귀도의 검은 중절모와 검은 안경","귀도 안셀미, 루이자, 카를라"],["동경 이야기",1953,"일본","","히라야마 슈키치, 히라야마 도미, 노리코"],["자전거 도둑",1948,"이탈리아","자전거","안토니오 리치, 브루노 리치, 마리아"],["라쇼몽",1950,"일본","","다조마루, 마사코, 가나자와 다케히로"],["제7의 봉인",1957,"스웨덴","체스판과 체스 말, 죽음의 검은 후드 로브","안토니우스 블로크, 욘스, 죽음"],["페르소나",1966,"스웨덴","","알마, 엘리사베트 보글러"],["베를린 천사의 시",1987,"서독·프랑스","천사의 검은 롱코트와 포니테일","다미엘, 카시엘, 마리온"],["마지막 황제",1987,"이탈리아·영국·중국 외","황제의 황색 용포와 관복","푸이, 완룽, 레지널드 존스턴"],["패왕별희",1993,"중국·홍콩","경극의 화려한 머리 장식, 분장과 자수 의상","청뎨이, 돤샤오러우, 쥐셴"],["아비정전",1990,"홍콩","아비의 흰 민소매 러닝셔츠","욱자이(요디), 수리진, 미미(루루)"],["해피 투게더",1997,"홍콩","이과수 폭포가 그려진 회전식 램프","라이유파이, 호보윙, 장"],["트레인스포팅",1996,"영국","렌턴의 주황색 계열 타이트한 티셔츠와 스키니 진","마크 렌턴, 스퍼드, 식 보이"],["세 가지 색: 블루",1993,"프랑스·폴란드 외","푸른 유리 비즈 샹들리에","줄리 비뇽, 올리비에, 상드린"],["세 가지 색: 레드",1994,"프랑스·폴란드 외","발렌틴의 붉은 배경 광고판, 전화기","발렌틴 뒤소, 조제프 케른, 오귀스트"],["그랑 블루",1988,"프랑스·이탈리아","프리다이빙 마스크와 오리발","자크 마욜, 엔조 몰리나리, 조안나"],["전망 좋은 방",1985,"영국","","루시 허니처치, 조지 에머슨, 세실 바이스"],["모리스",1987,"영국","","모리스 홀, 클라이브 더럼, 앨릭 스커더"],["경멸",1963,"프랑스·이탈리아","카미유의 검은 단발 가발","폴 자발, 카미유, 제러미 프로코시"],["미치광이 피에로",1965,"프랑스·이탈리아","페르디낭의 파란 얼굴 페인트, 마리안의 빨간 의상","페르디낭 그리퐁, 마리안 르누아르"],["5시부터 7시까지의 클레오",1962,"프랑스·이탈리아","클레오의 금발 가발, 검은 드레스와 모자","클레오(플로랑스), 앙투안, 앙젤"],["히로시마 내 사랑",1959,"프랑스·일본","","프랑스 여인(그녀), 일본 남자(그)"],["천국의 아이들",1945,"프랑스","바티스트의 흰 피에로 의상과 얼굴 분장","가랑스, 바티스트 드뷔로, 프레데리크 르메트르"],["메트로폴리스",1927,"독일","마리아의 금속 로봇 의상, 거대한 기계 장치","프레더, 마리아, 로트방"],["칼리가리 박사의 밀실",1920,"독일","체사레의 검은 전신 의상과 짙은 눈화장, 칼리가리의 실크해트","프란시스, 체사레, 칼리가리 박사"],["미남 세르주",1958,"프랑스","","프랑수아, 세르주, 이본"],["사형대의 엘리베이터",1958,"프랑스","잔 모로의 트렌치코트, 소형 사진기","플로랑스 카랄라, 쥘리앵 타베르니에, 루이"],["피아니스트를 쏴라",1960,"프랑스","술집 피아노","샤를리 콜레르, 레나, 테레즈"],["착한 여자들",1960,"프랑스","","자클린, 자네트, 지네트"],["롤라",1961,"프랑스·이탈리아","롤라의 검은 코르셋과 깃털 장식","롤라(세실), 롤랑 카사르, 미셸"],["파리는 우리의 것",1961,"프랑스","","안 구필, 제라르 랑슬랭, 필립 카우프만"],["지난해 마리앙바드에서",1961,"프랑스·서독","검은 깃털 장식 드레스, 성냥개비 게임","A(여인), X(남자), M(또 다른 남자)"],["여자는 여자다",1961,"프랑스·이탈리아","빨간 스타킹과 파란 카디건","앙젤라, 에밀, 알프레드 뤼비치"],["뮤리엘",1963,"프랑스·이탈리아","엘렌의 골동품 가구","엘렌 오갱, 베르나르, 알퐁스"],["알파빌",1965,"프랑스·이탈리아","트렌치코트와 중절모, 폴 엘뤼아르의 시집 《고통의 수도》","레미 코숑, 나타샤 폰 브라운, 알파 60"],["남성, 여성",1966,"프랑스·스웨덴","마들렌의 음반","폴, 마들렌, 엘리자베트"],["로슈포르의 숙녀들",1967,"프랑스","파스텔 컬러 드레스, 챙 넓은 모자","델핀 가르니에, 솔랑주 가르니에, 막상스"],["수집가",1967,"프랑스","하이데의 비키니","아드리앵, 하이데, 다니엘"],["훔친 키스",1968,"프랑스","탐정 사무소의 서류, 편지","앙투안 두아넬, 크리스틴 다르봉, 파비엔 타바르"],["모드 집에서의 하룻밤",1969,"프랑스","파스칼의 《팡세》","장루이, 모드, 프랑수아즈"],["모르는 여인의 편지",1948,"미국","편지, 피아노","리사 베른들, 슈테판 브란트"],["이브의 모든 것",1950,"미국","사라 시던스 트로피","이브 해링턴, 마고 채닝, 애디슨 드윗"],["태양은 가득히",1960,"프랑스·이탈리아","요트","톰 리플리, 필리프 그린리프, 마르주"],["한밤의 카우보이",1969,"미국","카우보이 모자와 프린지 재킷","조 벅, 랏소 리조"],["영혼의 줄리에타",1965,"이탈리아·프랑스","화려한 모자와 드레스","줄리에타, 조르조, 수지"],["부르주아의 은밀한 매력",1972,"프랑스 외","","돈 라파엘 아코스타, 프랑수아 테브노, 앨리스 세네샬"],["천국보다 낯선",1984,"미국·서독","에바의 여행 가방","윌리, 에바, 에디"],["내 어머니의 모든 것",1999,"스페인·프랑스","《욕망이라는 이름의 전차》 연극 포스터","마누엘라, 로사, 아그라도"],["그녀에 대해 알고 있는 두세 가지 것들",1967,"프랑스","커피 잔","쥘리에트 장송, 로베르 장송, 마리안"],["악마에 대한 동정",1968,"영국","롤링 스톤스의 녹음실 마이크, 기타","이브 데모크라시"],["할 수 있는 자가 구하라",1980,"프랑스·스위스·서독·오스트리아","드니즈의 자전거","폴 고다르, 드니즈 랭보, 이자벨 리비에르"],["카르멘이라는 이름",1983,"프랑스","현악 사중주의 악기","카르멘 X, 조제프, 클레르"],["마리아에게 경배를",1985,"프랑스·스위스·영국","농구공","마리, 조제프, 가브리엘"],["누벨바그",1990,"프랑스·스위스","","로제 레녹스, 리샤르 레녹스, 엘레나 토를라토 파브리니"],["몽소 빵집의 소녀",1963,"프랑스","빵집의 과자","남자 내레이터, 실비, 자클린"],["수잔느의 경력",1963,"프랑스","","베르트랑, 기욤, 수잔느"],["클레르의 무릎",1970,"프랑스","","제롬, 클레르, 로라"],["오후의 연정",1972,"프랑스","","프레데리크, 클로에, 엘렌"],["갈루아인 페르스발",1978,"프랑스·이탈리아·서독","중세 기사 갑옷과 채색 무대 소품","페르스발, 블랑슈플뢰르, 고뱅"],["비행사의 아내",1981,"프랑스","우체국 직원 유니폼","프랑수아, 안, 뤼시"],["아름다운 결혼",1982,"프랑스","","사빈, 에드몽, 클라리스"],["해변의 폴린",1983,"프랑스","1980년대 해변 수영복","폴린, 마리옹, 앙리"],["보름달이 뜨는 밤",1984,"프랑스","루이즈의 짧은 머리와 1980년대 패션","루이즈, 레미, 옥타브"],["녹색 광선",1986,"프랑스","초록색 트럼프 카드","델핀, 자크"],["레네트와 미라벨의 네 가지 모험",1987,"프랑스","레네트의 그림","레네트, 미라벨"],["내 여자친구의 남자친구",1987,"프랑스","파란색과 초록색의 대비 의상","블랑슈, 레아, 파비앵"],["봄 이야기",1990,"프랑스","잃어버린 목걸이","잔, 나타샤, 이고르"],["겨울 이야기",1992,"프랑스","펠리시와 샤를의 사진","펠리시, 샤를, 루아크"],["나무, 시장, 메디아테크",1993,"프랑스","메디아테크 건축 계획 모형","쥘리앵, 마르크, 블랑딘"],["파리의 랑데부",1995,"프랑스","","에스테르, 오라스, 아리시"],["여름 이야기",1996,"프랑스","기타","가스파르, 마르고, 솔렌"],["가을 이야기",1998,"프랑스","마갈리의 와인","마갈리, 이자벨, 제랄드"]];window.CINE_FILMS=FILMS;
 const filmNo=f=>{const n=FILMS.indexOf(f)+1;return n<87?n:n+10};/* 카드 그림 번호. 12/25 13:45 서인님 「한국 영화 모두 삭제」: 87~96번(한국 영화 10편)을 지우고 뒤 번호는 그대로 */
 const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const KEY={fav:'aic.cinefav',wish:'aic.cinewish'};
 /* 목록에서 빼는 영화: 1990년 이후 + 한국 영화 */const drop=n=>FILMS.some(f=>f[0]===n&&f[1]>=1990)||/^(하녀|오발탄|자유부인|사랑방 손님과 어머니|별들의 고향|바보들의 행진|영자의 전성시대|고래사냥|8월의 크리스마스|미술관 옆 동물원)$/.test(n);
 window.cineFilmCards={list:t=>J(KEY[t],[]).filter(x=>x&&x.n&&typeof x.src==='string'&&!drop(x.n)),set:(t,L)=>W(KEY[t],L)};
 /* 아이템 카드 정리 */
 try{const L=qa255Cards.list(),keep=L.filter(x=>!x.item&&!drop(x.n));if(keep.length!==L.length){L.length=0;keep.forEach(x=>L.push(x));qa255Cards.save()}}catch(e){}
 window.qa397Own=()=>true;
 /* 받침 · 조사 */
 const bat=s=>{const c=String(s).trim().slice(-1).charCodeAt(0);if(c>=0xAC00&&c<=0xD7A3)return (c-0xAC00)%28>0;return /[013678LMNRlmnr]$/.test(String(s).trim())};
 const ga=s=>bat(s)?'이':'가',wa=s=>bat(s)?'과':'와',ira=s=>bat(s)?'이라는':'라는',eul=s=>{try{return objectParticle(s)}catch(e){return bat(s)?'을':'를'}};
 const clean=s=>String(s||'').replace(/\([^)]*\)/g,'').replace(/[‘’《》]/g,'').trim();
 const items=s=>String(s||'').split(/,\s*/).map(clean).filter(Boolean);
 const pick=a=>a[Math.random()*a.length|0];
 /* 12/25 17:50~17:51 서인님 「UXUI톤과 컨텐츠톤을 분리」: 인물이 말하는 이유(해요체)와 카드에 적히는 글(평서체)을 짝으로 */
 const reasons=f=>{const [t,y,c,o,ch]=f,O=items(o)[0],C=items(ch).filter(x=>!/이름 없음|내레이터/.test(x)),L=[];
  if(O){L.push([`이야기보다 ${O}${ga(O)} 먼저 떠올라요. 말로 설명하지 않는 걸 그 사물이 대신하고 있거든요.`,`이야기보다 ${O}${ga(O)} 먼저 남는다. 말로 설명되지 않는 것을 사물이 대신한다.`]);L.push([`${O}${eul(O)} 비추는 방식이 좋아요. 시대를 설명하지 않고 그냥 보여 주죠.`,`${O}${eul(O)} 비추는 방식에 주목할 것. 시대를 설명하는 대신 보여 준다.`])}
  if(C[0])L.push([`${C[0]}${ira(C[0])} 인물 때문이에요. 끝까지 봐도 다 알 수 없는 사람이라서요.`,`${C[0]}${ira(C[0])} 인물. 끝까지 지켜보아도 다 알 수 없는 사람이 있다.`]);
  if(C[1])L.push([`${C[0]}${wa(C[0])} ${C[1]}, 두 사람 사이의 거리를 보는 영화예요. 볼 때마다 다르게 느껴져요.`,`${C[0]}${wa(C[0])} ${C[1]}. 두 사람 사이의 거리가 이 영화를 움직인다.`]);
  L.push([`${y}년 영화인데, 낡은 건 영화가 아니라 그 뒤의 시간이더라고요.`,`${y}년의 영화. 낡은 것은 영화가 아니라 그 뒤의 시간이다.`]);
  L.push(['보고 나서 바로 집에 가지 못했어요. 한참 걸어야 끝나는 영화가 있잖아요.','극장을 나선 뒤 한참을 걸어야 비로소 끝나는 영화가 있다.']);
  return L};
 const reason=f=>pick(reasons(f))[0];
 /* 카드 뒷면: 예전에 모은 카드도 볼 때 새 글로(저장된 이유가 새 글과 짝이 아니면 이름으로 고정된 하나) */
 window.cineFilmBack=x=>{const f=FILMS.find(q=>q[0]===x.n);if(!f)return '';const [,y,c,o,ch]=f,R=reasons(f),r=R.find(q=>q[0]===x.why)||R[[...(x.n+(x.from||''))].reduce((h,q)=>(h*31+q.codePointAt(0))>>>0,7)%R.length];return `${x.from?x.from+'의 추천\n':''}${r[1]}\n\n개봉 ${y} · ${c}\n상징 ${clean(o)||'—'}\n등장인물 ${clean(ch)}`};
 /* 오브제 그림(카드 앞면) — 리스트의 상징 오브제 낱말로 그림 기호를 고름 */
 const EMO=[[/대양의 심장|목걸이|진주|초커/,'💎'],[/야구 모자/,'🧢'],[/털모자|니트 모자|비니/,'🧶'],[/중절모|실크해트|모자/,'🎩'],[/우산/,'☂️'],[/피아노|풍금/,'🎹'],[/세발자전거|자전거/,'🚲'],[/필름 카메라|카메라|사진기|사진관|사진/,'📷'],[/필름|영사기|릴/,'🎞️'],[/우비|코트|트렌치|재킷|조끼|패딩/,'🧥'],[/드레스|의상|놀이복|댄스복|죄수복|로브|용포|코르셋/,'👗'],[/선글라스|안경/,'🕶️'],[/편지|서류|우표/,'✉️'],[/장미|꽃/,'🌹'],[/광선검|칼|검/,'⚔️'],[/택시/,'🚕'],[/들로리언|전차/,'🚗'],[/시집|팡세|책/,'📖'],[/기타|발랄라이카|현악|악기/,'🎸'],[/타자기/,'⌨️'],[/화분/,'🪴'],[/스쿠터|베스파/,'🛵'],[/초콜릿/,'🍫'],[/오렌지/,'🍊'],[/고양이/,'🐈'],[/썰매/,'🛷'],[/스노 글로브/,'🔮'],[/체스/,'♟️'],[/가면|마스크|분장|경극|피에로/,'🎭'],[/전화기/,'☎️'],[/비누/,'🧼'],[/약/,'💊'],[/와인/,'🍷'],[/요트|범선/,'⛵'],[/헬리콥터/,'🚁'],[/서핑보드/,'🏄'],[/쌍안경/,'🔭'],[/선풍기/,'🪭'],[/트로피/,'🏆'],[/레코드|음반/,'💿'],[/마이크/,'🎤'],[/농구공/,'🏀'],[/커피/,'☕'],[/과자|빵/,'🥐'],[/트럼프|카드/,'🃏'],[/여행 가방/,'🧳'],[/서류가방/,'💼'],[/샌드위치/,'🥪'],[/동전/,'🪙'],[/깃털/,'🪶'],[/모노리스/,'⬛'],[/로봇|기계|톱니/,'⚙️'],[/갑옷/,'🛡️'],[/한복/,'👘'],[/장갑/,'🧤'],[/스웨터|카디건|니트|비니/,'🧶'],[/셔츠|티셔츠|러닝셔츠/,'👕'],[/수영복|비키니/,'👙'],[/슬리퍼|러닝화/,'👠'],[/스타킹/,'🧦'],[/블라우스|스카프/,'🧣'],[/램프|조명|샹들리에/,'💡'],[/광고판|포스터|그림/,'🖼️'],[/현관문/,'🚪'],[/제복|유니폼|군복|정장|턱시도|넥타이/,'👔'],[/망치/,'🔨'],[/판초|카우보이/,'🤠'],[/물레|점토/,'🏺'],[/나방/,'🦋'],[/종이접기/,'🦄'],[/풍선|지구본/,'🌍'],[/통조림|파인애플/,'🍍'],[/깃발/,'🚩'],[/모형/,'🏛️'],[/가구/,'🪑'],[/상자/,'📦'],[/책상/,'✏️'],[/잠수복|다이빙|오리발/,'🤿'],[/가발|머리|헤어|픽시컷/,'💇'],[/청음 부스/,'🎧'],[/성냥/,'🔥'],[/샤워 커튼/,'🚿'],[/휠체어/,'🦽'],[/지팡이/,'🦯']];
 const glyphs=o=>{const out=[];items(o).forEach(w=>{const e=EMO.find(([r])=>r.test(w));if(e&&!out.includes(e[1]))out.push(e[1])});return out.slice(0,3)};
 /* 12/22 03:11 서인님 「카드 그림 자리엔 이미지를 넣을 거라 기존 그림 표시(상징 오브제 이모지 · 제목 · 오브제 글) 일괄 제거」: 포스터 파일이 없으면 빈 그림(카드 배경색만) */
 const art=f=>{const cv=document.createElement('canvas');cv.width=640;cv.height=660;return cv.toDataURL('image/png')};
 window.cineFilmArt=art;
 window.cineFilmMeta=(t,from)=>{const f=FILMS.find(q=>q[0]===t);if(!f)return null;const [,y,c,,ch]=f;return {code:'M'+String(filmNo(f)).padStart(2,'0'),rows:[['개봉',y+' · '+c],['등장인물',items(ch).slice(0,2).join(', ')],['추천',from||'']]}}/* 12/22 03:14: 카드 앞면 글자를 화면 글자로 */;
 /* 12/22 03:11 · 03:19: 이미 모은 씨네필 카드도 새 규칙(그림 자리 비움 · 포스터 있으면 포스터)으로 한 번 다시 만듦(art6 표시 — 03:19 테스트용 포스터 넣은 뒤 다시) */
 setTimeout(()=>{try{['fav','wish'].forEach(kind=>{const L=J(KEY[kind],[]);let todo=L.filter(x=>x&&x.n&&!x.art6);todo.forEach(x=>{const f=FILMS.find(q=>q[0]===x.n);if(!f){x.art6=1;return}const [t,y,c,o,ch]=f,no=filmNo(f);posterArt(f).then(img=>qa255Compose(t,img,0,'',null,{pre:'M',no,fill:true,rows:[['개봉',y+' · '+c],['등장인물',items(ch).slice(0,2).join(', ')],['추천',x.from||'']]})).then(src=>{const L2=J(KEY[kind],[]),r=L2.find(z=>z.n===x.n);if(r){r.src=src;r.art6=1;W(KEY[kind],L2)}}).catch(()=>{})})})}catch(e){}},4000);
 /* 12/21 22:22~22:23 서인님 「친구 정보에 좋아하는 영화 · 그러면 무작위 규칙이 바뀌겠지」: 물을 때마다 무작위 → NPC마다 정해진 한 편(이름으로 고정). 친구 목록에도 같은 영화 */
 const favOf=nm=>{let h=2166136261;for(const ch of String(nm||'')){h^=ch.codePointAt(0);h=Math.imul(h,16777619)>>>0}const O=FILMS.filter(f=>f[1]<1990);return O[h%O.length]};
 /* 12/25 17:07 서인님: 한 사람이 한 편만 추천해 얻을 수 없는 영화가 절반이던 것 → 사람마다 두 편. 첫 편은 예전 그대로, 둘째 편은 아무도 추천하지 않던 영화부터 나눔(이름순이라 늘 같음). 물으면 아직 카드가 없는 영화부터 말함 */
 let FAVS=null;const favsOf=nm=>{const mine_=window.boxNpcFilm&&boxNpcFilm(nm);if(mine_)return mine_/* 관리자에서 고른 영화 */;if(!FAVS){const O=FILMS.filter(f=>f[1]<1990),N=[...new Set([...Object.keys(LOOK).filter(n=>CHARINFO[n]),'장','미셸','클레르','나디아','앙리','로맹'])].filter(n=>!/셜록 영사기사|알프레도|꽃 파는|자닌|모지|콜레트|퍼재컬리|올드 톰|^맥스$|^노라$|^메이$|^잔느$/.test(n)).sort(),M={};N.forEach(n=>M[n]=[favOf(n)]);const used=new Set(N.map(n=>M[n][0])),left=O.filter(f=>!used.has(f)).concat(O.filter(f=>used.has(f)));N.forEach(n=>{const i=left.findIndex(f=>f!==M[n][0]);if(i>=0)M[n].push(left.splice(i,1)[0])});FAVS=M}return FAVS[nm]||[favOf(nm)]};
 const nextOf=nm=>{const L=favsOf(nm),got=new Set(['fav','wish'].flatMap(k=>cineFilmCards.list(k).map(x=>x.n)));return L.find(f=>!got.has(f[0]))||L[0]};
 window.cineFavs=nm=>favsOf(nm).map(f=>f[0]);window.cineNextFilm=nm=>nextOf(nm)[0];window.cineFilmRec=t=>FILMS.find(f=>f[0]===t);
 window.cineFavFilm=nm=>{const f=favOf(nm);return f?f[0]:''};
 /* 12/21 21:55 서인님 「영화 카드에 실제 포스터」: media/film-posters/M001.jpg … M143.jpg(리스트 순번 · 세로 2:3 권장)가 있으면 그 포스터를 카드 앞면에, 없으면 오브제 그림 */
 const posterArt=f=>new Promise(res=>{const no=String(filmNo(f)).padStart(3,'0'),im=new Image();im.onload=()=>{try{/* 12/22 03:29 서인님 「좌우는 꽉 차게 · 위아래는 크롭」: 포스터 파일 가장자리의 흰 · 검은 여백 줄을 먼저 잘라 낸 뒤, 가로를 칸 폭에 맞추고 위아래를 가운데 기준으로 자름 */
   const t=document.createElement('canvas');t.width=im.width;t.height=im.height;const tx=t.getContext('2d');tx.drawImage(im,0,0);const D=tx.getImageData(0,0,t.width,t.height).data,W_=t.width,H_=t.height;
   const flat=(i0,step,len)=>{let r0=D[i0],g0=D[i0+1],b0=D[i0+2],bad=0;for(let k=0;k<len;k++){const i=i0+k*step;if(Math.abs(D[i]-r0)+Math.abs(D[i+1]-g0)+Math.abs(D[i+2]-b0)>48)bad++}const lum=(r0+g0+b0)/3;return bad<len*.04&&(lum>225||lum<22)};
   let L_=0,R_=W_-1,T_=0,B_=H_-1;const lim=.12;while(L_<W_*lim&&flat(L_*4,W_*4,H_))L_++;while(R_>W_*(1-lim)&&flat(R_*4,W_*4,H_))R_--;while(T_<H_*lim&&flat(T_*W_*4,4,W_))T_++;while(B_>H_*(1-lim)&&flat(B_*W_*4,4,W_))B_--;
   const sw=R_-L_+1,sh=B_-T_+1,cv=document.createElement('canvas');cv.width=640;cv.height=660;const x=cv.getContext('2d'),s=Math.max(640/sw,660/sh),w=sw*s,h=sh*s;x.drawImage(t,L_,T_,sw,sh,(640-w)/2,(660-h)/2,w,h);res(cv.toDataURL('image/jpeg',.9))}catch(e){res(art(f))}};im.onerror=()=>res(art(f));im.src='../media/film-posters/M'+no+'.jpg'});window.cineFilmPoster=posterArt;
 /* 팝오버 버튼(인사하기 바로 아래) */
 window.cineFilmBtns=(g,bt)=>{try{const u=g&&g.userData;if(!u||u.remote)return '';const st=u.cineFilm||{step:0};
  if(st.step===1)return bt('cineFilmWhy','','이유가 뭔가요?');
  if(st.step===2)return bt('cineFilmLike','','와, 그 영화 저도 좋아해요')+bt('cineFilmWish','','저도 보고 싶어요')+bt('cineFilmNo','','제 취향은 아니네요');
  return bt('cineFilmAsk','','어떤 영화를 좋아하세요?')}catch(e){return ''}};
 const T=()=>ACTOR_SESSION&&ACTOR_SESSION.target;
 const re=g=>setTimeout(()=>{if(ACTOR_SESSION&&ACTOR_SESSION.target===g)showActorMenu(g,true)},50);
 const face=g=>{try{if(!g.userData.seat)g.rotation.y=Math.atan2(me.position.x-g.position.x,me.position.z-g.position.z)}catch(e){}};
 const talk=(mine,npc,after)=>{const g=T();if(!g||!me||g.userData.cineBusy)return;g.userData.cineBusy=1;const menu=$('actorMenu');menu&&menu.querySelectorAll('[data-a^="cineFilm"],[data-a^="dlg"]').forEach(b=>{b.disabled=true;b.setAttribute('aria-disabled','true')});
  sayB(me,mine,2.6);const ses=ACTOR_SESSION;setTimeout(()=>{g.userData.cineBusy=0;if(T()!==g||ACTOR_SESSION!==ses||!g.visible)return;face(g);const t=npc(g);if(t)sayB(g,t,Math.max(4,Math.min(12,t.length/8)));try{after&&after(g)}catch(e){console.warn(e)}re(g)},1500)};
 const award=(g,kind)=>{const st=g.userData.cineFilm,f=st&&st.f;if(!f||!st.why)return;const [t,y,c,o,ch]=f,L=cineFilmCards.list(kind);if(L.some(x=>x.n===t)){try{toast('이미 모은 영화 카드예요')}catch(e){}return}
  const no=filmNo(f),from=g.userData.displayName||'',why=st.why||(st.why=reason(f));
  const back=cineFilmBack({n:t,from,why});
  posterArt(f).then(img=>qa255Compose(t,img,0,'',null,{pre:'M',no,fill:true,rows:[['개봉',y+' · '+c],['등장인물',items(ch).slice(0,2).join(', ')],['추천',from]]})).then(src=>{const L2=cineFilmCards.list(kind);if(!L2.some(x=>x.n===t)){L2.push({n:t,src,t:Date.now(),no,from,why,back,art6:1});cineFilmCards.set(kind,L2)}
   const tab=kind==='fav'?'좋아하는 영화':'보고 싶은 영화',U=window.UI545;
   if(U&&U.inv)U.inv.overlay({kind:'card',film:1,title:t,n:t,src,from},{reward:true,title:'《'+t+'》 씨네필 카드를 얻었어요.',back,backTitle:'《'+t+'》 이야기',buttons:[['닫기'/* 12/25 10:30 서인님: 가방에 자동으로 들어가니 닫기 *//* 12/22 03:11 서인님: 닫기 → 받기 */,()=>{try{toast('수첩 「'+tab+'」에 넣었어요')}catch(e){}},true]]});
   else try{toast('씨네필 카드를 얻었어요 · 수첩 「'+tab+'」')}catch(e){}
   try{hudUpd()}catch(e){}}).catch(e=>{console.warn('film card',e);try{toast('카드를 만들지 못했어요')}catch(_){}})};
 Object.assign(A,{
  cineFilmAsk:()=>talk('어떤 영화를 아끼시는지 여쭤봐도 될까요?',g=>{const f=nextOf(g.userData.displayName);g.userData.cineFilm={step:1,f,ses:ACTOR_SESSION};return `저는 《${f[0]}》${eul(f[0])} 좋아해요. ${f[1]}년 영화예요.`}),
  cineFilmWhy:()=>talk('그 영화를 좋아하시는 이유가 궁금하네요.',g=>{const st=g.userData.cineFilm;if(!st||!st.f){g.userData.cineFilm={step:0};return ''}st.why=reason(st.f);st.step=2;return st.why}),
  cineFilmLike:()=>talk('저도 무척 아끼는 영화예요.',g=>pick(['정말요? 반가워요! 우리 취향이 통했네요.','그렇죠? 이 얘기를 할 사람이 생겨서 기뻐요.']),g=>{award(g,'fav');g.userData.cineFilm={step:0}}),
  cineFilmWish:()=>talk('말씀을 들으니 꼭 보고 싶어지네요.',g=>pick(['꼭 보세요! 보고 나서 이야기 나눠요.','후회하지 않을 거예요. 다 보면 감상 들려줘요.']),g=>{award(g,'wish');g.userData.cineFilm={step:0}}),
  /* 12/22 12:14 서인님(피그잼 NPC 대화 규칙): 친구 만남 「《영화》에 대해 듣기」 · 영화 질문 뒤 「더 들려주세요」(영화 이야기로 이어감) */
  cineFilmHear:()=>{const g0=T(),f0=g0&&nextOf(g0.userData.displayName);if(!f0)return;talk(`《${f0[0]}》${eul(f0[0])} 어떻게 보셨는지 들려주시겠어요?`,g=>{const st={step:2,f:f0,why:reason(f0),ses:ACTOR_SESSION};g.userData.cineFilm=st;return st.why})},
  cineFilmMore:()=>talk('조금 더 들려주시겠어요?',g=>{const st=g.userData.cineFilm;if(!st||!st.f){g.userData.cineFilm={step:0};return ''}st.why=reason(st.f);st.step=2;return st.why}),
  cineFilmNo:()=>talk('제 취향과는 조금 다르네요.',g=>{g.userData.cineFilm={step:0};return pick(['그럴 수 있죠. 다음엔 다른 영화 얘기해요.','하하, 취향은 다 다르니까요.'])})
 });
})();
/* 12/21 21:56 서인님 「친구가 되고 싶어요를 팝오버에 추가 · 친구가 되면 수첩의 친구 목록에」: 친구 목록은 aic.friends([{n, t}]) · 가방 > 수첩 「친구」 탭.
   이미 친구면 버튼 없음. 누르면 내 말풍선 → NPC 대답(받아들임) → 목록에 추가 · 알림 */
(function(){const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const list=()=>J('aic.friends',[]).filter(x=>x&&x.n),has=n=>list().some(x=>x.n===n);
 /* 12/21 22:00 서인님 「친구는 프로필 이미지를 동그란 썸네일로」: NPC 상반신 초상(qa194Portrait)에서 얼굴 쪽 정사각형을 잘라 128px 로 저장 */
 const face=g=>new Promise(res=>{try{const f2=window.boxFace&&boxFace(g.userData.displayName);if(f2)return res(f2);const src=window.qa194Portrait&&qa194Portrait(g);if(!src)return res('');const im=new Image();im.onload=()=>{try{const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d'),s=im.width*.72,sx=(im.width-s)/2,sy=im.height*.02;x.drawImage(im,sx,sy,s,s,0,0,128,128);res(cv.toDataURL('image/jpeg',.85))}catch(e){res('')}};im.onerror=()=>res('');im.src=src}catch(e){res('')}});
 const fillFace=async n=>{const L=list(),r=L.find(x=>x.n===n);if(!r||(r.img&&r.fv===2))return r&&r.img;const g=(typeof NPCS!=='undefined'?NPCS:[]).find(c=>c&&c.userData&&c.userData.displayName===n&&!c.userData.remote);if(!g)return '';const img=await face(g);if(img){const L2=list(),r2=L2.find(x=>x.n===n);if(r2){r2.img=img;r2.fv=2;W('aic.friends',L2)}}return img};
 /* 12/22 01:59 서인님 「수첩 친구 목록엔 풀 네임」 · 02:1x 「일반 NPC 성도 새로 짓기」: 화면 이름(displayName)은 그대로 두고 친구 목록에만 풀 네임.
    영화 배역 = 영화 속 이름(토토 · 귀도 · 파트리샤 · 쥬느비에브 · 제프리스 · 앨런), 영화에 성이 없는 배역(세실리아 · 이자벨 · 매튜 · 앤 공주 · 알프레도 등)과 직원은 그대로,
    일반 NPC(파리 사람 · 아지트 · 상주)는 1965 파리풍 성을 새로 붙임. 이미 성까지 있는 이름은 그대로 */
 const FULL={'토토':'살바토레 디 비타','귀도':'귀도 안셀미','파트리샤':'파트리샤 프랑시니','쥬느비에브':'쥬느비에브 에므리','제프리스':'L.B. 제프리스','앨런':'앨런 펠릭스',
  '장':'장 뒤부아','미셸':'미셸 르노','클레르':'클레르 모로','나디아':'나디아 베르트랑','앙리':'앙리 가르니에','로맹':'로맹 마르탱','마르셀':'마르셀 르페브르','앙드레':'앙드레 퐁텐','쥘리에트':'쥘리에트 루소','시몬':'시몬 메르시에','가스통':'가스통 블랑','이베트':'이베트 로랑',
  '마리':'마리 샤르팡티에','바스티앙':'바스티앙 다비드','뤼시앵':'뤼시앵 보네','엘로디':'엘로디 페랭','카미유':'카미유 르루','필리프':'필리프 모렐','오딜':'오딜 바르비에','클로에':'클로에 지라르','에밀 감독':'에밀 로슈 감독','마들렌 할머니':'마들렌 뒤랑 할머니'};
 window.cineFullName=n=>FULL[n]||n;
 window.cineFriends={list,has,fillFace,fullName:window.cineFullName};
 /* 12/22 12:06 서인님 기본안(성격별 확률) · 12:57 「거절되면 제거」: 성격 = 이름으로 고정(다정함 80% · 보통 50% · 까칠함 30%). 거절될 때마다 다음 시도 +15%.
    거절되면 「조금 더 친해져야 해요」 알림 · 그날(한국 시간)은 메뉴에서 제거 → 다음 날 다시 생김 */
 const today=()=>new Date(Date.now()+9*3600e3).toISOString().slice(0,10),NO=()=>J('aic.friendno',{});
 const temper=nm=>{let h=2166136261;for(const ch of String(nm||'')){h^=ch.codePointAt(0);h=Math.imul(h,16777619)>>>0}return [.8,.5,.3][h%3]};
 window.cineFriendChance=nm=>!list().length?1/* 12/25 17:07: 첫 친구는 늘 받아 줌 */:Math.min(1,temper(nm)+.15*((NO()[nm]||{}).n||0));
 window.cineFriendBtn=(g,bt)=>{try{const u=g&&g.userData;if(!u||u.remote||!u.displayName||has(u.displayName))return '';if((NO()[u.displayName]||{}).day===today())return '';return bt('actorFriend','','친구가 되고 싶어요')}catch(e){return ''}};
 const R=['좋아요! 이제 우리 친구예요.','기다리고 있었어요. 앞으로 극장에서 자주 봐요!','물론이죠. 다음 상영 때 같이 봐요.'];
 Object.assign(A,{actorFriend:()=>{const s_=ACTOR_SESSION,g=s_&&s_.target;if(!g||!me||g.userData.friendBusy)return;const n=g.userData.displayName;if(!n||has(n))return;g.userData.friendBusy=1;
  try{sayB(me,'괜찮으시다면, 친구로 지내고 싶어요.',2.6)}catch(e){}
  setTimeout(()=>{g.userData.friendBusy=0;if(ACTOR_SESSION!==s_||!g.visible)return;try{if(!g.userData.seat)g.rotation.y=Math.atan2(me.position.x-g.position.x,me.position.z-g.position.z)}catch(e){}
   if(Math.random()>=cineFriendChance(n)){const N=NO(),r=N[n]||{n:0};r.n=(r.n||0)+1;r.day=today();N[n]=r;W('aic.friendno',N);try{sayB(g,['음… 우리 조금만 더 친해진 다음에요.','아직은 조금 이른 것 같아요. 다음에 또 이야기해요.','고마워요. 그래도 조금 더 알아가고 싶어요.'][Math.random()*3|0],5)}catch(e){}setTimeout(()=>{try{toast('조금 더 친해져야 친구가 될 수 있어요.')}catch(e){}},900);try{showActorMenu(g,true)}catch(e){}return}
   try{sayB(g,R[Math.random()*R.length|0],5)}catch(e){}const L=list();if(!L.some(x=>x.n===n)){L.push({n,t:Date.now()});W('aic.friends',L);fillFace(n)}
   setTimeout(()=>{try{toast(n+'님과 친구가 되었어요 · 수첩 「친구」')}catch(e){}},900);try{showActorMenu(g,true)}catch(e){}},1500)}});
})();
(function(){
const DEF=[
  ['D01','파리 거리의 겨울 찬 공기','정문','문을 열었을 때','정문이 열리고, 1965년 파리의 겨울 공기가 로비의 온기를 가른다.'],
  ['D02','잉크가 엇나가 찍힌 티켓','매표소','열 번째 티켓','열 번째 티켓의 도장은 조금 비껴 찍혀 있다. 똑같이 어긋난 티켓은 두 장 존재하지 않는다.'],
  ['D03','깊은 에스프레소의 향','어느 자리','자리에 앉았을 때','에스프레소는 잔보다 향이 먼저 도착한다. 어느 자리에서 온 것인지는 알 수 없다.'],
  ['D04','김서린 유리창','정문 창가','저녁 · 밤에 창을 만졌을 때','바깥의 냉기와 로비의 온기가 유리 한 장을 사이에 두고 만난다. 그 경계에 흰 김이 서린다.'],
  ['D05','나른한 빈티지 극장의 오후 햇살','정문 창가','낮에 창을 만졌을 때','먼지 낀 유리를 통과한 오후의 빛이 로비 바닥에 길게 눕는다.'],
  ['D06','사람들의 설렘','로비 트리','점등식','트리에 불이 켜지는 순간, 로비의 모든 시선이 한곳에 머문다.'],
  ['D07','오래된 서가의 먼지','아지트 책장','책장을 만졌을 때','책장을 쓸면 종이 냄새와 먼지가 손끝에 묻는다. 읽힌 책보다 기다린 책이 더 많은 서가.'],
  ['D08','영화 중 맛보는 에스키모의 맛','상영관','상영 중 에스키모를 먹을 때','어두운 객석, 스크린의 빛 아래에서 에스키모가 천천히 녹는다.'],
  ['D09','낭만이 절정에 이르는 에펠탑의 점등식','루프탑','에펠탑이 반짝일 때','정각, 에펠탑이 반짝이기 시작한다. 파리의 밤이 가장 밝아지는 순간.'],
  ['D10','누군가 남기고 간 커피 잔 자국','어느 자리','자리에 앉았을 때','테이블 위에 둥근 커피 자국 하나. 떠난 사람이 남긴 가장 조용한 흔적이다.'],
  ['D11','낙서가 남은 영수증','어느 자리','자리에 앉았을 때','구겨진 영수증 뒷면에 영화 제목 하나와 작은 하트. 누가 누구에게 남긴 것인지는 적혀 있지 않다.'],
  ['D12','우연히 주운 타로카드','어딘가','바닥에 떨어진 카드를 주웠을 때','에릭 로메르의 《녹색 광선》에서 델핀은 길에 떨어진 카드를 줍는다. 우연은 그것을 알아보는 사람에게만 징조가 된다.'],
  ['D13','휴지통 속 불어 낙서 영수증','휴지통','휴지통을 뒤졌을 때','구겨 버린 카페 영수증 뒷면에 불어 한 줄이 남아 있다. « À demain, peut-être ? » 내일 봐요, 어쩌면.']];
const ARC=['0 바보','I 마법사','II 여사제','III 여황제','IV 황제','V 교황','VI 연인','VII 전차','VIII 힘','IX 은둔자','X 운명의 수레바퀴','XI 정의','XII 매달린 사람','XIII 죽음','XIV 절제','XV 악마','XVI 탑','XVII 별','XVIII 달','XIX 태양','XX 심판','XXI 세계'];
const KEY='aic.discover',J=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')||[]}catch(e){return []}},W=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}};
const blank=(()=>{let u='';return()=>{if(u)return u;const c=document.createElement('canvas');c.width=640;c.height=660;const x=c.getContext('2d');x.fillStyle='#efe7d8';x.fillRect(0,0,640,660);u=c.toDataURL('image/png');return u}})();
const ymd=t=>{const d=new Date(t||Date.now());return d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0')};
const def=id=>DEF.find(d=>d[0]===id);
const meta=(d,t,x)=>({code:d[0],name:d[1],stars:'',rows:x&&x.arc?[['카드',x.arc],['장소',x.place||d[2]],['발견',ymd(t)]]:[['장소',x&&x.place||d[2]],['순간',d[3]],['발견',ymd(t)]]});
const BUSY=new Set();
function show(d,src,mt){const go=()=>{if(window.QA_TREE_ON||document.querySelector('dialog[open]')){setTimeout(go,1000);return}const U=window.UI545;
   if(U&&U.inv)U.inv.overlay({kind:'card',item:true,disc:1,title:d[1],n:d[1],src,meta:mt},{reward:true,title:'「'+d[1]+'」'+(typeof objectParticle==='function'?objectParticle(d[1]):'을')+' 발견했어요.',back:d[4],backTitle:d[1],buttons:[['닫기'/* 12/25 10:30 서인님: 가방에 자동으로 들어가니 닫기 */,()=>{try{toast('수첩 「수집한 카드」에 넣었어요')}catch(e){}},true]]});
   else try{toast('「'+d[1]+'」'+(typeof objectParticle==='function'?objectParticle(d[1]):'을')+' 발견했어요 · 수첩 「수집한 카드」')}catch(e){}};go()}
const mk_=(d,t,ex)=>Promise.resolve(typeof qa255Compose==='function'?qa255Compose(d[1],(window.boxDiscArt&&boxDiscArt[d[0]])||blank(),0,'',null,{pre:'D',no:+d[0].slice(1),fill:true,noStars:1,rows:meta(d,t,ex).rows}):blank()).catch(()=>blank());
function award(id,ex){const d=def(id);if(!d||BUSY.has(id)||J().some(x=>x.id===id))return false;BUSY.add(id);const t=Date.now();ex=ex||{};
  mk_(d,t,ex).then(src=>{const L=J();if(!L.some(x=>x.id===id)){L.push({id,src,t,v:2,...ex});W(L)}BUSY.delete(id);show(d,src,meta(d,t,ex))});return true}
window.cineDiscover={DEF,award,list:()=>{const L=J();return L.map(x=>{const d=def(x.id);return d?{id:x.id,src:x.src,t:x.t,title:d[1],desc:d[4]+(x.arc?'\n\n오늘의 카드, 「'+x.arc.replace(/^[0IVX]+ /,'')+'」.':''),meta:meta(d,x.t,x),place:(x.place||d[2])+' · '+(x.arc||d[3])}:null}).filter(Boolean)},get total(){/* 12/26 05:20 서인님: 에펠탑(D09)은 얻을 방법이 없어 빈칸 수에서 뺌. 예전에 받은 사람에게는 그대로 보임 */return DEF.filter(d=>d[0]!=='D09'||J().some(x=>x.id==='D09')).length},set total(v){}};
const hookDoor=()=>{const o=window.entryDoorPlay;if(typeof o!=='function'){setTimeout(hookDoor,1000);return}if(o.__disc)return;const w=function(){const r=o.apply(this,arguments);try{if(me&&curZone(me)==='L0')setTimeout(()=>award('D01'),1200)}catch(e){}return r};w.__disc=1;window.entryDoorPlay=w};
hookDoor();
const SEED=(()=>{let s=localStorage.getItem('aic.discseed');if(!s){s=String(Math.random()*1e9|0);try{localStorage.setItem('aic.discseed',s)}catch(e){}}return s})();
const seatOk=sp=>{if(!sp)return false;const z=sp.zone;if(z==='B'||z==='L1'||z==='R')return true;if(z!=='L0')return false;if(sp.window&&sp.z>LD-3)return true/* 정문 창가 */;if(sp.kind==='sofa'&&sp.x<-6&&sp.z>13)return true/* 공중전화 옆 소파 */;if(sp.kind==='sofa'&&sp.z<-4)return true/* 살롱 */;return false};
const seatPlace=sp=>({B:'아지트',L1:'2층',R:sp.x>RCX?'루프탑':'3층 라운지'})[sp.zone]||(sp.window?'창가 자리':sp.z<-4?'살롱':'공중전화 옆 소파');
const seatCard=sp=>['D03','D10','D11'][Math.abs(hash(SEED+'|'+sp.zone+'|'+sp.x.toFixed(1)+'|'+sp.z.toFixed(1)))%3];
try{const os=sit;sit=function(c,sp){const r=os.apply(this,arguments);try{if(c===me&&seatOk(sp)){const id=seatCard(sp);setTimeout(()=>award(id,{place:seatPlace(sp)}),900)}}catch(e){}return r}}catch(e){}
setInterval(()=>{try{if(window.QA_TREE_ON&&me&&curZone(me)==='L0')award('D06')}catch(e){}},1000);
(function(){const K='aic.tarot';let T=null;try{T=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
  const have=()=>J().some(x=>x.id==='D12');if(have())return;
  /* 의자 · 탁자 밑에 숨지 않게: 모든 자리에서 1.6m 이상 떨어진 빈 바닥만 */const clear=(x,y)=>{try{return !SPOTS.some(s=>Math.hypot(s.x-x,s.z-y)<1.6)}catch(e){return true}};
  const pick=()=>{const Z=[['L0',-LW+1,LW-1,BF+1,LD-1.5,'로비'],['B',BCX-CBW+1,BCX+CBW-1,BCZ-CBD+1,BCZ+CBD-1,'아지트'],['R',RCX-RIW+1,RCX+RRW-1,RCZ-RD+1,RCZ+RD-1,'루프탑']];for(let k=0;k<400;k++){const z=Z[Math.random()*Z.length|0],x=z[1]+Math.random()*(z[2]-z[1]),y=z[3]+Math.random()*(z[4]-z[3]);try{if(zoneOf(x,y,0)===z[0]&&clear(x,y)&&!blocked(x,y,0)&&!blocked(x+.5,y,0)&&!blocked(x-.5,y,0)&&!blocked(x,y+.5,0)&&!blocked(x,y-.5,0))return {zone:z[0],x,z:y,place:z[0]==='R'?(x>RCX?'루프탑':'3층 라운지'):z[5],arc:ARC[Math.random()*ARC.length|0],r:Math.random()*Math.PI*2}}catch(e){}}return null};
  const go=()=>{if(typeof S==='undefined'||typeof blocked!=='function'){setTimeout(go,1000);return}if(T&&!clear(T.x,T.z))T=null/* 예전에 탁자 밑으로 정해진 자리는 다시 고름 */;if(!T){T=pick();if(!T)return;try{localStorage.setItem(K,JSON.stringify(T))}catch(e){}}
   const tx=(()=>{const c=document.createElement('canvas');c.width=128;c.height=208;const x=c.getContext('2d');x.fillStyle='#1d2a4a';x.fillRect(0,0,128,208);x.strokeStyle='#d9b45a';x.lineWidth=6;x.strokeRect(8,8,112,192);x.lineWidth=2;x.strokeRect(18,18,92,172);x.fillStyle='#d9b45a';x.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?12:28;x.lineTo(64+Math.cos(a)*r,104+Math.sin(a)*r)}x.fill();const t=new THREE.CanvasTexture(c);return t})();
   const m=new THREE.Mesh(new THREE.PlaneGeometry(.1375,.2375),new THREE.MeshBasicMaterial({map:tx}))/* 12/22 08:13 서인님 「너무 작아 — 2.5배」: 0.055×0.095 → 0.1375×0.2375 *//* 12/22 08:07 서인님 「아이템은 현실 비율에 가깝게」: 실제 타로카드 7×12cm ÷ 사람 키 165cm 비율 × 게임 키 1.3 ≈ 0.055×0.095 (이전 0.26×0.42 = 약 4.4배) */;m.rotation.x=-Math.PI/2;m.rotation.z=T.r;m.position.set(T.x,.012,T.z);m.name='tarot-card';S.add(m);
   const hb=hitbox(T.x,.08,T.z,.35,.16,.35,{ctx:'카드 줍기'/* 카드가 작아 누름 영역은 카드보다 조금 넓게(35cm 사방) */,info:'바닥에 카드 한 장이 떨어져 있어요.',fn:()=>{if(award('D12',{arc:T.arc,place:T.place})){S.remove(m);S.remove(hb);const i=INTER.indexOf(hb);if(i>=0)INTER.splice(i,1)}},pt:{x:T.x+.6,z:T.z,zone:T.zone}});
   window.cineTarot={pos:T,mesh:m}};setTimeout(go,3000)})();
try{const oa=askTrash;askTrash=function(){if(!J().some(x=>x.id==='D13')){let pl='휴지통';try{pl=({L0:'로비 휴지통',L1:'2층 휴지통',B:'아지트 휴지통'})[curZone(me)]||(curZone(me)[0]==='H'?'상영관 휴지통':'휴지통')}catch(e){}award('D13',{place:pl});if(!HELD.length)return}return oa.apply(this,arguments)}}catch(e){}
})();
/* 12/22 12:14 서인님 「피그잼 NPC 대화 규칙 반영」(CINÉ RENDEZ-VOUS · NPC Interaction v0.1)
   만남 단계: 처음 만남(첫 인사를 한 날) · 구면(첫 인사 다음 날부터) · 친구(수첩 친구 목록).
   step1 인사(처음 = 「첫 인사하기」 → 서로 인사 뒤 NPC 자기소개 / 구면 · 친구 = 「안부인사」, 친구는 내 이름을 부르며 인사). 안부인사는 한국 시간 하루 1회 — 그날 이미 인사했으면 step2부터.
   step2 「대화 이어가기」(처음) · 「대화하기」 ·(12:35 서인님: 「자기소개 다시 듣기」 메뉴 삭제 — 자기소개는 처음 만남 인사 뒤 대화 흐름에서만) 「어떤 영화를 좋아하세요?」(친구가 되면 「《영화》에 대해 듣기」) · 「패션이 멋져요」 · 「친구가 되고 싶어요」(구면만)
   step3 「더 들려주세요」(영화 질문 뒤면 영화 이야기) · 영화 질문 뒤 「와 저도 정말 좋아해요」 「저도 보고싶네요」(처음 · 구면) · 「비밀 이야기 하기」(친구) · 「친구가 되고 싶어요」(구면)
   step4 「더 들려주세요」(이후는 기존 대화 로직) · 「친구가 되고 싶어요」(구면)
   항상: 「같이 앉을래요?」(인사 · 대화 버튼 바로 다음) · 「이 패션 찜하기」(칭찬 뒤) · 선물하기 · 함께 사진찍기 · 다음에 봐요.
   「패션이 멋져요」는 의상 하나에 한 번(NPC 의상이 바뀌면 다시 생김) — step2부터, 누르기 전까지 계속 보임. */
(function(){try{
 const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const today=()=>new Date(Date.now()+9*3600e3).toISOString().slice(0,10)/* 한국 시간 */;
 const T=()=>ACTOR_SESSION&&ACTOR_SESSION.target;
 const re=g=>setTimeout(()=>{if(ACTOR_SESSION&&ACTOR_SESSION.target===g)showActorMenu(g,true)},50);
 const pick=a=>a[Math.random()*a.length|0];
 const stage=n=>{try{if(window.cineFriends&&cineFriends.has(n))return 'friend'}catch(e){}const d=J('aic.metday',{})[n];if(d)return d<today()||(window.cineMetNow||{})[n]!==ACTOR_SESSION?'known':'first'/* 12/25 16:35 서인님 「친구가 되는 건 두 번째부터」: 같은 날이라도 첫 인사를 나눈 대화가 끝나고 다시 말을 걸면 구면 */;return J('aic.greeted',[]).includes(n)?'known':'first'/* 날짜 기록 전에 인사한 NPC 는 구면 */};
 window.cineMeetStage=stage;
 const greetedToday=n=>J('aic.greetday',{})[n]===today();
 const D=g=>{const u=g.userData,s=ACTOR_SESSION;if(!u.dlg||u.dlg.ses!==s)u.dlg={ses:s,step:greetedToday(u.displayName)?2:1,film:0};return u.dlg};
 const sig=g=>{try{return JSON.stringify(cineFavClothes(g.userData.lookSrc))}catch(e){return ''}};
 const praised=g=>{const r=J('aic.praised',{})[g.userData.displayName];return !!r&&r===sig(g)};
 const lock=a=>{const m=$('actorMenu'),b=m&&m.querySelector('[data-a="'+a+'"]');if(b){b.disabled=true;b.setAttribute('aria-disabled','true')}};
 const face=g=>{try{if(!g.userData.seat)g.rotation.y=Math.atan2(me.position.x-g.position.x,me.position.z-g.position.z)}catch(e){}};
 window.cineDlgBtns=(g,bt)=>{try{const u=g.userData,n=u.displayName,st=stage(n),d=D(g),out=[];
  const sit=typeof cineSitBtn==='function'?cineSitBtn(g,bt):'';
  const friend=st==='known'&&!u.trayVendor&&typeof cineFriendBtn==='function'?cineFriendBtn(g,bt):'',praise=praised(g)?'':bt('actorPraise','','패션이 멋져요');
  if(u.trayVendor){/* 12/22 12:34 서인님 「꽃 파는 소녀도 미션 NPC 로 분리」(피그잼 미션 NPC): step1 인사하기(인사 + 미션 대사) → step2 미션(꽃을 사고 싶어요 · 기존 구매 흐름) · 패션이 멋져요. 대화 · 자기소개 · 영화 · 친구 없음 */
   if(d.step<=1)return bt('dlgMissionGreet','','인사하기')+bt('actorUse','','꽃을 사고 싶어요')/* 12/22 12:43 서인님: 「꽃을 사고 싶어요」는 항상 — 인사 전에도, 꽃을 산 뒤 다시 말을 걸어도 */;return bt('dlgMissionTalk','','대화 이어가기')+bt('actorUse','','꽃을 사고 싶어요')/* 12/22 12:49 서인님: 꽃 파는 소녀는 「패션이 멋져요」 없음 · 인사하기 → 대화 이어가기 */}
  if(d.step<=1)return bt('dlgGreet','',st==='first'?'인사하기'/* 12/22 12:50 서인님: 첫 인사하기 → 인사하기 */:'안부인사')+sit;
  /* 12/25 18:20 서인님: 있는 공간에 대한 이야기(만날 때마다 한 번) */const place=u.placeSes!==ACTOR_SESSION&&A.dlgPlace?bt('dlgPlace','','이 공간이 참 근사하네요'):'';
  const job=J('aic.introwait',[]).includes(n)&&A.dlgJob?bt('dlgJob','','어떤 일을 하세요?'):'';
  if(d.step===2){const film=st==='friend'?(()=>{const t=window.cineNextFilm&&cineNextFilm(n);return t?bt('cineFilmHear','','《'+t+'》에 대해 듣기'):''})():bt('dlgFilmAsk','','어떤 영화를 좋아하세요?');
   return bt('dlgTalk','','대화 이어가기')/* 12/26 06:44 서인님: 「대화 이어가기」 · 「다음에 봐요」는 항상 기본 */+job+place+sit+film+praise+friend}
  /* 12/25 18:16 서인님: 좋아하는 영화를 말하면 「좋은 이유는요?」만 → 이유를 들은 뒤에 대화 이어가기 · 저도 좋아해요 · 저도 보고 싶어요(이유를 꼭 듣고 카드 수집) */
  const cf=u.cineFilm&&u.cineFilm.ses===ACTOR_SESSION?u.cineFilm:null;
  if(cf&&cf.step===1)return bt('dlgFilmWhy','','좋은 이유는요?');
  if(cf&&cf.step===2)return bt('dlgFilmNext','','대화 이어가기')+bt('dlgFilmLike','','저도 좋아해요')+bt('dlgFilmWish','','저도 보고 싶어요');
  const filmNow=false;
  return bt(filmNow?'dlgFilmMore':'dlgMore','','대화 이어가기'/* 12/22 13:02 서인님: 더 들려주세요 → 대화 이어가기 */)+sit+(d.step===3&&st==='friend'?bt('dlgSecret','','비밀 이야기 하기'):'')+(filmNow?bt('dlgFilmLike','','와 저도 정말 좋아해요')+bt('dlgFilmWish','','저도 보고싶네요'):'')+place+praise+friend}catch(e){console.warn('dlg',e);return ''}};
 const step=(g,s,film)=>{const d=D(g);d.step=s;d.film=film?1:0};
 Object.assign(A,{
  dlgGreet:()=>{const g=T();if(!g||!me||g.userData.qaMorePending)return;const u=g.userData,n=u.displayName,st=stage(n),ses=ACTOR_SESSION;u.qaMorePending=true;lock('dlgGreet');
   const mine=st==='first'?pick(['안녕하세요, 처음 뵙네요.','안녕하세요! 여기 자주 오세요?','안녕하세요, 오늘 처음 인사드려요.']):st==='known'?pick(['안녕하세요, 또 뵙네요. 잘 지내셨어요?','오늘도 오셨네요, 반가워요.','또 만났네요! 요즘 어떻게 지내세요?']):pick(['안녕하세요! 잘 지냈어요?','반가워요! 오늘도 오셨네요.','보고 싶었어요!']);
   sayB(me,mine,2.8);
   setTimeout(()=>{if(T()!==g||ACTOR_SESSION!==ses||!g.visible){u.qaMorePending=false;return}face(g);u.qaGreeted=1;
    const L=J('aic.greeted',[]);if(!L.includes(n)){L.push(n);W('aic.greeted',L)}const M=J('aic.metday',{});if(!M[n]&&st==='first'){(window.cineMetNow=window.cineMetNow||{})[n]=ACTOR_SESSION;M[n]=today();W('aic.metday',M)}const G=J('aic.greetday',{});G[n]=today();W('aic.greetday',G);
    const my=(me.userData.displayName||'').trim();
    const reply=st==='first'?pick(['안녕하세요! 반가워요.','반가워요! 어서 와요.','안녕하세요, 좋은 하루예요.']):st==='known'?pick(['어머, 또 만났네요! 잘 지냈어요.','반가워요! 오늘도 극장에 오셨군요.','네, 덕분에요. 다시 보니 좋네요.']):pick([(my?my+', ':'')+'오셨네요! 보고 싶었어요.',(my?my+'! ':'')+'오늘은 무슨 영화 볼 거예요?',(my?my+', ':'')+'반가워요! 오늘 하루는 어땠어요?']);
    sayB(g,reply,2.8);try{u.hop=.4}catch(e){}step(g,2);
    if(st==='first'){setTimeout(()=>{if(T()!==g||ACTOR_SESSION!==ses||!g.visible){u.qaMorePending=false;return}try{npcCard(g,n)}catch(e){}setTimeout(()=>{u.qaMorePending=false;re(g)},1200)},2600)/* 처음 만남: 인사 뒤 자기소개 */}
    else setTimeout(()=>{u.qaMorePending=false;re(g)},1200)},2000)},
  dlgMissionGreet:()=>{const g=T();if(!g||!me||g.userData.qaMorePending)return;const u=g.userData,ses=ACTOR_SESSION;u.qaMorePending=true;lock('dlgMissionGreet');sayB(me,pick(['안녕하세요.','안녕하세요, 꽃이 참 아름답네요.']),2.4);
   setTimeout(()=>{if(T()!==g||ACTOR_SESSION!==ses||!g.visible){u.qaMorePending=false;return}face(g);sayB(g,pick(['안녕하세요! 꽃 사세요. 장미 한 송이면 마음을 전할 수 있어요.','어서 와요! 오늘 아침에 들어온 꽃이에요. 소중한 사람에게 한 송이 어때요?','반가워요. 향기로 알 수 있어요, 이 장미가 제일 싱싱해요. 하나 골라 보세요.']),6);step(g,2);setTimeout(()=>{u.qaMorePending=false;re(g)},1200)},1500)},
  dlgMissionTalk:()=>{const g=T();if(!g||!me||g.userData.qaMorePending)return;const u=g.userData,ses=ACTOR_SESSION;u.qaMorePending=true;lock('dlgMissionTalk');sayB(me,pick(['조금 더 들려주시겠어요?','꽃 이야기를 더 듣고 싶네요.','그렇군요.']),2.2);
   const L=['장미는 아침에 들여와요. 이슬이 마르기 전 향기가 제일 좋거든요.','앞은 잘 안 보여도 손끝으로 알아요. 꽃잎이 단단한 게 싱싱한 꽃이에요.','로비에 꽃을 기다리는 사람이 있대요. 장미 한 송이면 마음이 전해질 거예요.','꽃을 사 주시면 극장에 대한 좋은 정보를 알려 드릴게요.','꽃다발은 특별한 날에, 한 송이는 수줍은 날에 어울려요.','이 극장에선 꽃을 든 사람이 늘 누군가를 기다리고 있어요.'];
   setTimeout(()=>{if(T()!==g||ACTOR_SESSION!==ses||!g.visible){u.qaMorePending=false;return}face(g);u.flowerTalkI=((u.flowerTalkI==null?-1:u.flowerTalkI)+1)%L.length/* 다 말하면 처음부터 반복 */;const t=L[u.flowerTalkI];sayB(g,t,Math.max(5,Math.min(12,t.length/8)));setTimeout(()=>{u.qaMorePending=false;re(g)},1200)},1500)},
  dlgTalk:()=>{const g=T();if(!g||!me||g.userData.qaMorePending)return;const u=g.userData;lock('dlgTalk');
   try{const dx=g.position.x-me.position.x,dz=g.position.z-me.position.z,dd=Math.hypot(dx,dz);if(dd>1.5&&!me.userData.seat&&!u.remote){const k=(dd-1.2)/dd,tx=me.position.x+dx*k,tz=me.position.z+dz*k;if(zoneOf(tx,tz,me.userData.lvl||0)===curZone(me)&&!(typeof blocked==='function'&&blocked(tx,tz,me.userData.lvl||0)))walkTo(me,tx,tz,curZone(me),{after:()=>{me.rotation.y=Math.atan2(g.position.x-me.position.x,g.position.z-me.position.z)}})}}catch(e){}/* 12/13: 대화하기 = 조금 더 가까이 */
   sayB(me,pick(['이야기 나눠도 될까요?','어떤 분인지 궁금해요.','여기엔 어떻게 오셨어요?','요즘 어떻게 지내세요?']),2.4);u.qaMorePending=true;u.qaTalkedSes=ACTOR_SESSION;step(g,3);qa421Tell(g,'',1500)},
  dlgMore:()=>{const g=T();if(!g||!me||g.userData.qaMorePending)return;step(g,4);g.userData.qaTalkedSes=ACTOR_SESSION;try{A.actorChat()}catch(e){}/* 이후 대화 = 기존 「더 들려주세요」 로직 */},
  dlgSecret:()=>{const g=T();if(!g||!me||g.userData.qaMorePending)return;const u=g.userData,ses=ACTOR_SESSION,n=u.displayName;u.qaMorePending=true;lock('dlgSecret');sayB(me,'우리끼리만 아는 비밀 이야기 있어요?',2.4);step(g,4);
   setTimeout(()=>{if(T()!==g||ACTOR_SESSION!==ses||!g.visible){u.qaMorePending=false;return}face(g);const P=(typeof RUMORS!=='undefined'?RUMORS:[]),i=(u.secretI=((u.secretI==null?(Math.random()*P.length|0):u.secretI+1))%Math.max(1,P.length)),t=P.length?'너한테만 말하는 건데… '+P[i]:'';
    if(t){sayB(g,t,Math.max(6,Math.min(14,t.length/8)));}
    try{window.QA50AFF&&QA50AFF.add(g,'talk')}catch(e){}setTimeout(()=>{u.qaMorePending=false;re(g)},1200)},1500)},
  dlgFilmAsk:()=>{const g=T();if(!g)return;step(g,3,1);A.cineFilmAsk()},
  dlgFilmMore:()=>{const g=T();if(!g)return;const st=g.userData.cineFilm;step(g,4);if(st&&st.f)A.cineFilmMore();else A.actorChat()},
  dlgFilmWhy:()=>{const g=T();if(!g)return;A.cineFilmWhy()},
  dlgFilmNext:()=>{const g=T();if(!g)return;g.userData.cineFilm={step:0};A.dlgMore()},
  dlgFilmLike:()=>{const g=T();if(!g)return;step(g,4);A.cineFilmLike()},
  dlgFilmWish:()=>{const g=T();if(!g)return;step(g,4);A.cineFilmWish()}
 });
 /* 「패션이 멋져요」: 의상 하나에 한 번 — 칭찬한 의상을 기억(의상이 바뀌면 다시 생김) */
 const _pr=A.actorPraise;A.actorPraise=()=>{const g=T();try{if(g&&!g.userData.remote){const P=J('aic.praised',{});P[g.userData.displayName]=sig(g);W('aic.praised',P)}}catch(e){}_pr();if(g&&!g.userData.remote)re(g)};
}catch(e){console.warn('npc-dialogue-steps',e)}})();
