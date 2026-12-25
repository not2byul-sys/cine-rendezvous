/* 첫 방문 안내 · 기념 초콜릿(12/26 07:21 서인님, 콘솔 담당이던 노션 90 · 91): 원래 게임 index.html 의 qa485-openchoc 를 그대로 옮김.
   바꾼 것: 그림 경로, 편집 · 관리자 화면 제외, 박스에서 다른 화면이 떠 있으면 기다림, 포장지 수집을 숨긴 동안(CINE_WRAPS=false) 케이스 문구 숨김.
   초콜릿은 12/22 부터 가방이 아니라 수집함 「받은 선물」에 담기므로, 「확인」을 누르면 그 탭을 엶(원래 코드는 빈 가방이 열렸음) */
/* QA485 · V5.45 온보딩: 첫 방문 기념 초콜릿 + 아이디 등록.
   - 등록하지 않은 사람은 로비에 들어올 때마다 온보딩(ui545/onboarding.js · design-handoff/v5.45/onboarding.html 그대로)을 본다. 등록한 사람은 바로 로비 — 단 초콜릿을 아직 받지 않았으면 선물 단계만 한 번(등록 단계 생략).
   - 초콜릿은 사용자당 한 번(aic.openchoc · 계정 저장 키). 이미 받았으면 선물 단계는 건너뛰고 등록 단계부터.
   - 등록 = 기존 계정 만들기(QA341 push 'create') — 가방·수집함이 저장되고 수첩이 열린다. '나중에 할게요' = 수첩 잠김(UI 레이어의 inv.js).
   - 먹으면 빈 틴케이스가 수집함 › 패키지에 자동으로 들어간다(qa121Keep). 판매 메뉴와 따로 관리(MENU에 없음). */
(function(){if(/[?&](nodice|edit|hall|admin)\b/.test(location.search))return;/* 배치 편집 · 관리자 검수 화면에서는 나오지 않음 */const KEY='aic.openchoc',K='openchoc',ASSET='../qa95_assets/snack/';
 try{(window.QA287SNACK=window.QA287SNACK||{})[K]=ASSET+'opening-chocolate.png';(window.QA287PKG=window.QA287PKG||{})[K]=ASSET+'opening-chocolate-empty.png'}catch(e){}
 const given=()=>{try{return !!localStorage.getItem(KEY)}catch(e){return true}};
 const acct=()=>{try{return !!JSON.parse(localStorage.getItem('aic.acct')||'null')}catch(e){return false}};
 const rd=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}},wr=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
 /* lite: 가방 되돌리기용 — 온보딩이 떠 있어도 진행(등록할 때 초콜릿이 함께 저장되게) */const busy=lite=>{const $=id=>document.getElementById(id),j=$('join'),f=$('cine-first-load'),pn=$('pn');return (j&&!j.hidden)||(f&&f.isConnected&&getComputedStyle(f).display!=='none')||(!lite&&pn&&!pn.hidden)||!!document.querySelector(lite?'#qa338v':'dialog[open],.qa134,#qa338v,#qa336v,#qa338cam,#ui545-editor,#vc-onboarding,#qa68photo:not([hidden])')||(!lite&&window.QA66&&QA66.open)||!!(window.boxPov&&boxPov.on||window.boxTable&&boxTable.on||typeof ACTOR_SESSION!=='undefined'&&ACTOR_SESSION||window.boxFreeze||window.__box&&__box.isFading())/* 박스: 가까이 보기 · 먹기 · 대화 중에는 기다림 */};
 const give=()=>{if(given())return;const blank=!HELD.length||QA115_OFF;wr({t:Date.now(),st:'held',unread:true});localStorage.setItem('aic.saveAsked','1');HELD.push({k:K});QA88_N=HELD.length;QA115_OFF=blank;try{refreshMe()}catch(e){}try{hudUpd()}catch(e){}};
 const markRead=()=>{const o=rd();if(o&&o.unread){o.unread=false;wr(o)}document.body.classList.remove('vc-first-gift-unread');document.getElementById('vc-first-gift')?.remove()};
 function giftNotice(){const U=window.UI545;if(!U||!U.inv)return;const old=rd();if(old?.unread)document.body.classList.add('vc-first-gift-unread');document.getElementById('vc-first-gift')?.remove();const w=document.createElement('div');w.id='vc-first-gift';w.className='cine-gift';w.setAttribute('role','status');w.innerHTML='<div class="cine-gift-body"><span class="cine-gift-body__text">🎁 선물이 도착했어요</span><button type="button" class="vc-gift-open cine-gift-control" data-kind="action">확인</button><button type="button" class="vc-gift-close cine-gift-control" data-kind="dismiss" aria-label="알림 닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>';document.body.append(w);
 ['pointerdown','pointerup','click','touchstart','touchend','wheel'].forEach(t=>w.addEventListener(t,e=>e.stopPropagation()));const position=()=>{if(!w.isConnected)return;const b=[...document.querySelectorAll('#ui545 .vc-dock button[data-src="bag"]')].find(e=>e.getClientRects().length);if(b){const r=b.getBoundingClientRect(),x=r.left+r.width/2,left=Math.max(12,Math.min(innerWidth-w.offsetWidth-12,x-w.offsetWidth/2));w.style.left=left+'px';w.style.top=Math.max(12,r.top-w.offsetHeight-12)+'px';w.style.setProperty('--gift-arrow',Math.max(16,Math.min(w.offsetWidth-16,x-left))+'px')}else{w.style.left='12px';w.style.top='auto';w.style.bottom='90px'}};
 const obs=new ResizeObserver(position);obs.observe(w);addEventListener('resize',position);const timer=setTimeout(()=>close(),8000);const close=()=>{clearTimeout(timer);obs.disconnect();removeEventListener('resize',position);w.remove()};w.querySelector('.vc-gift-close').onclick=close;w.querySelector('.vc-gift-open').onclick=()=>{close();markRead();U.inv.armGiftRegistration?.();/* 12/11 서인님 지시: 환영 Overlay 뒤로 가방 모달이 비치지 않게 — Overlay 를 먼저 띄우고, 닫힌 뒤에 가방을 연다 */const openBag=()=>{try{U.inv.open('notebook','etc')}catch(x){}};const item=U.inv.data.heldFlowers().find(x=>x.k===K);if(item)U.inv.overlay(item,{reward:true,welcome:true,title:'첫 방문을 환영해요!'/* 12/13 #9 워딩 */,caption:window.CINE_WRAPS===false?undefined:'초콜릿을 먹고 나면 케이스도 수집할 수 있어요.',buttons:[['확인',null,true]],onClose:openBag});else openBag()};position();requestAnimationFrame(position);
 }
 document.addEventListener('click',e=>{if(e.target.closest('#ui545 .vc-dock button[data-src="bag"]')){/* 12/05: 알림(8초)을 놓치고 직접 가방을 열어도 '확인'과 같게 등록 안내를 예약 */if(rd()?.unread)try{window.UI545&&UI545.inv&&UI545.inv.armGiftRegistration&&UI545.inv.armGiftRegistration()}catch(x){}markRead()}},true);
 const ERR={taken:'이미 쓰는 아이디예요',locked:'잠시 뒤에 다시 해 주세요',bad_input:'아이디는 1~16자, 비밀번호는 숫자 4자리예요'};
 /* 기존 '등록하기'(QA341)와 같은 처리 */
 const register=async({id,pin})=>{const ID=window.QA422ID?QA422ID(id):String(id).trim();if(window.QA422OK&&!QA422OK(ID)){toast(ERR.bad_input);throw new Error('bad_input')}
  localStorage.setItem('aic.acct',JSON.stringify({id:ID,pin}));try{QA341.claim()}catch(x){}const r=window.QA341?await QA341.push('create'):null;
  if(!r||!r.ok){const e=r&&r.error;if(e==='taken'||e==='locked'||e==='bad_input'){localStorage.removeItem('aic.acct');try{QA341.claim()}catch(x){}toast(ERR[e]);throw new Error(e)}/* 서버에 닿지 않아도 이 브라우저에는 저장 */try{localStorage.setItem('aic.acctPending','1')}catch(x){}localStorage.setItem('aic.saveAsked','1');toast('지금은 이 브라우저에만 저장돼요')/* 270(12/16 00:58 서인님): 「가방과 수첩이 열렸어요」 삭제 · 저장 실패 안내만 */;return}
  localStorage.setItem('aic.saveAsked','1')/* 270: 알림 삭제 */};
 const skip=async()=>{localStorage.setItem('aic.saveAsked','1');setTimeout(()=>{try{toast('가방에 넣어둘게요. 등록하지 않으면 기록이 사라질 수 있어요.',3200)}catch(e){}},200)};
 function show(){
  if(window.UI545&&UI545.inv){if(!given()){give();giftNotice()}else if(rd()?.unread)document.body.classList.add('vc-first-gift-unread');return}
  if(window.VCOpening){const root=document.createElement('div');root.id='vc-onboarding';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');['pointerdown','pointerup','click','wheel','touchstart','touchend','keydown'].forEach(t=>root.addEventListener(t,e=>e.stopPropagation()));document.body.appendChild(root);
   const reg=acct(),done=()=>{root.remove();try{hudUpd()}catch(e){}};
   /* 이미 등록한 사람: 선물 단계만 보고(최초 1회) 등록 단계는 건너뛴다 — 디자인 코드는 그대로 두고, 선물 다음에 그려지는 등록 화면을 그리기 전에 닫는다 */
   if(reg)new MutationObserver((m,o)=>{if(root.querySelector('form')){o.disconnect();done()}}).observe(root,{childList:true,subtree:true});
   VCOpening.mount(root,{registered:false,assetBase:ASSET,onClaim:async()=>{give()},onRegister:register,onSkip:skip,onFinish:done});
   /* 이미 선물을 받았으면 선물 단계는 넘기고 등록 단계부터(중복 지급 없음) */if(given()&&root.isConnected){const b=root.querySelector('.claim');if(b)b.click()}return}
  /* 이전 화면(?ui545=0): 운영 획득 화면 */if(!given())window.QA338&&QA338.view({rw:1,img:ASSET+'opening-chocolate.png',title:'첫 방문을 환영해요!'/* 12/13 #9 워딩 */,cap:window.CINE_WRAPS===false?'':'초콜릿을 먹고 나면 케이스도 수집할 수 있어요.',modal:1,btns:[['가방에 넣기',give,1]]})}
 /* 등록한 사람은 온보딩 없이 로비(아직 초콜릿을 받지 않았다면 선물 단계만 한 번). 등록하지 않은 사람은 이 페이지에서 한 번 */
 let t0=0;const iv=setInterval(()=>{try{if(given()&&(acct()||window.UI545)){if(rd()?.unread)document.body.classList.add('vc-first-gift-unread');clearInterval(iv);return}if(typeof me==='undefined'||!me||String(curZone(me))[0]!=='L'){t0=0;return}if(busy()){t0=0;return}if(!t0){t0=Date.now();return}if(Date.now()-t0<1200)return;clearInterval(iv);show()}catch(e){}},400);
 /* 보상 유실 방지: 지급 기록이 'held'인데 새로 열린 페이지의 가방에 없으면(새로고침 · 계정 불러오기로 가방이 바뀜) 한 번 되돌려 넣는다.
    접속 중에 가방에서 사라지면(먹기 · 선물 · 버리기) 'gone'으로 바꿔 다시 넣지 않는다. 계정 불러오기의 가방 복구(aic.heldRestore)가 끝난 뒤에만 확인한다. */
 let ready=false,tr=0;setInterval(()=>{try{if(typeof me==='undefined'||!me)return;
  /* 손에 든 것이 있는데 캐릭터를 다시 만들어 손이 비어 보이면(첫 입장 캐릭터 화면 · 가방 복구 직후) 다시 쥐여 준다 — 먹기가 바로 멈추던 문제 */if(!busy(true)&&HELD.length&&!QA115_OFF&&!me.userData.carry)refreshMe();
  const o=rd();if(!o)return;const has=HELD.some(x=>x.k===K);
  /* 첫 입장 캐릭터 화면('이대로 입장')이 캐릭터를 다시 만들기 때문에, 그 화면이 닫히고 로비가 비었을 때 확인한다 */
  if(!ready){if(localStorage.getItem('aic.heldRestore')||busy(true)){tr=0;return}if(!tr){tr=Date.now();return}if(Date.now()-tr<1500)return;ready=true;if(o.st==='held'&&!has){const blank=!HELD.length||QA115_OFF;HELD.push({k:K});QA88_N=HELD.length;QA115_OFF=blank;try{refreshMe();hudUpd()}catch(e){}}return}
  if(o.st==='held'&&!has){o.st='gone';wr(o)}}catch(e){}},700);
 window.QA485={show,give,given,register,skip,markRead};
})();
