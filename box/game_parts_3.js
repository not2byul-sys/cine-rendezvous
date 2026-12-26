/* 자동 생성 — box/build_game_parts.cjs 가 게임 index.html 에서 그대로 뽑음. 직접 고치지 않는다 */
(function(){
const cut=u=>typeof u==='string'&&/qa95_assets\/snack\/[a-z_]+\.webp$/.test(u)&&!/_c\.webp$/.test(u)?u.replace(/\.webp$/,'_c.webp'):u;
let V=null;
const close=()=>{if(V){V.remove();V=null}};
function view(o){close();const btns=(o.btns||[['닫기']]).slice();if(o.back&&!o.rw)btns.unshift(['뒷면','flip'])/* QA425: 획득 화면은 버튼 없이 눌러서 뒤집기 */;const cls=o.card?'cd':o.photo?'ph':'';
  const im=o.img?`<img class="${cls}" alt="" src="${o.img}">`:'',body=o.html||(o.back?`<div class="flip"><div class="fi">${im}<div class="bk cine-special-media" data-kind="card-back"><div class="cine-special-media__card-back"><h2 class="cine-special-media__back-title">${esc(o.back.item?(o.back.nm||'')+' 이야기':o.back.nm?o.back.nm+'의 이야기':'이야기')}</h2><p class="cine-special-media__back-story">${esc(o.back.text)}</p></div>${''/* QA460: 카드 뒷면의 「오늘의 차림」 줄을 뺌(옷 이야기는 대화에 그대로) */}</div></div></div>`:im);
  const w=document.createElement('div');w.id='qa338v';if(o.rw)w.className='rw'+(o.card?' rwc':'');w.innerHTML=(o.title?`<b class="tt">${esc(o.title)}</b>`:'')+`<div class="in">${body}</div>`+(o.cap?`<p>${esc(o.cap)}</p>`:'')+'<div class="zb">'+btns.map((b,i)=>`<button type="button" data-i="${i}"${b[2]?' class="pri"':''}>${b[0]}</button>`).join('')+'</div>';
  if(o.card&&o.img&&o.back&&o.back.nm&&window.UI545&&UI545.cardFace){/* 받을 때의 카드도 공통 앞면(글자 = 화면 글자) */const im=w.querySelector('img.cd'),f=document.createElement('div');f.className='cd cd-face';if(im&&UI545.cardFace(f,{n:o.back.nm,src:o.img,no:o.no,place:o.place}))im.replaceWith(f)}
  if(window.CinePatternDialog)CinePatternDialog.view(w,o);
  const stop=e=>e.stopPropagation();['pointerdown','pointerup','touchstart','touchend','wheel'].forEach(t=>w.addEventListener(t,stop));
  const flip=()=>{const f=w.querySelector('.flip');if(!f)return;const on=f.classList.toggle('on'),t=btns[0]&&btns[0][1]==='flip'&&w.querySelector('.zb button[data-i="0"]');if(t)t.textContent=on?'앞면':'뒷면';if(o.card&&w.dataset.cineOverlay){const itemCard=!!o.back?.item;w.dataset.cineVariant=itemCard?(on?'1711:14385':'1484:13697'):(on?'1711:14383':'1484:13696');w.dataset.cineMedia=on?'card-back':'card'}};
  w.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('.flip')){flip();return}const b=e.target.closest('.zb button');if(!b){if(e.target===w&&!o.modal)close();return}const fn=btns[+b.dataset.i][1];if(fn==='flip'){flip();return}if(w._done)return/* 12/09: 같은 화면의 버튼 콜백은 한 번만(연타로 두 번 저장되지 않게) */;w._done=1;close();if(fn)fn()});
  if(o.rw&&window.UI545&&window.CineOverlay){const card=!!o.card,itemCard=!!o.back?.item;CineOverlay.mount(w,{title:w.querySelector('.tt'),art:w.querySelector('.in'),captions:[w.querySelector(':scope > p')],actions:w.querySelector('.zb'),media:card?'card':o.photo?'photo':'flexible',variant:card?(itemCard?'1484:13697':'1484:13696'):o.photo?'1484:13698':'1484:13699'});}
  document.body.appendChild(w);V=w;/* QA486: 획득 화면 이미지 자리에서 3D로 돌려 보기(화면 구성은 그대로, 3D를 못 쓰면 기존 이미지 그대로) */if(o.spin&&window.QA336&&QA336.spin){try{QA336.spin(w.querySelector('.in img'),o.spin)}catch(e){}}return w}
const ask=(msg,label,fn)=>view({pattern:'notice',html:`<div class="tx">${esc(msg)}</div>`,modal:1,btns:[['취소'],[label,fn,1]]});
const card=(src,onTake,onClose,back,why)=>{const go=()=>{if(V&&V.classList&&V.classList.contains('rw')){setTimeout(go,500);return}view({rw:1,img:src,card:1,title:back&&back.nm?back.nm+'의 캐릭터 카드를 받았어요.':(why||'캐릭터 카드를 받았어요.')/* 12/13 #9 7658645100: 제목 = 무엇을 받았는지, 설명 = 실제 받은 이유(QA396 why) */,cap:back&&back.nm&&why?why:'',no:back&&back.no,place:back&&back.place,back:back&&back.text?back:null,modal:1,btns:[['닫기'/* 12/25 10:30 서인님: 가방에 자동으로 들어가니 닫기 *//* 12/22 03:11 */,()=>{window.QA421LAST=why||'';try{onTake&&onTake()}catch(e){}try{toast('아이템이 가방에 보관됐어요')}catch(e){}},1]/* 12/11 서인님 지시: 「닫기」 하나 + 보관 토스트(버리기는 수집함에서) */]})};go()}/* QA421: 순서 = 뒷면 · 넣기 · 버리기 */;
const item=(src,title,back,onTake,onDrop,cap)=>{const go=()=>{if(V){setTimeout(go,500);return}view({rw:1,img:src,spin:back&&back.nm,title,cap:cap||'',back:back&&back.text?Object.assign({item:1},back):null,modal:1,btns:[['닫기'/* 12/25 10:30 서인님: 가방에 자동으로 들어가니 닫기 *//* 12/22 03:11 */,()=>{window.QA421LAST=title||'';let ok;try{ok=onTake&&onTake()}catch(e){}/* 저장하지 않은 경우(onTake 가 false)에는 넣었다고 알리지 않는다 */if(ok!==false)try{toast('아이템이 가방에 보관됐어요')}catch(e){}},1]/* 12/11 서인님 지시 · Figma 534:5381 「아이템 획득」: 제목 + 그림 + 설명 + 「수집하기」(Outline) 하나. 버리기는 수집함에서 */]})};go()};
window.QA338={view,ask,card,item,cut,close};
let CAM=null,CS=null;
const face=a=>{a.rotation.y=Math.atan2(C.position.x-a.position.x,C.position.z-a.position.z)};
const camOff=()=>{if(!CAM)return;const st=CS;CS=null;CAM.remove();CAM=null;document.body.classList.remove('qa338cam');removeEventListener('keydown',camKey);
  if(st){clearInterval(st.iv);try{camDistT=st.dist;camPitchT=st.pitch}catch(e){}if(st.g){window.QA49CAM=null;try{st.undo()}catch(e){}try{st.g.userData.interactionPause=false}catch(e){}}}},camKey=e=>{if(e.key==='Escape')camOff()};
A.camshot=()=>{if(CAM||!me)return;try{closePanel()}catch(e){}try{dismissActor()}catch(e){}CAM=document.createElement('div');CAM.id='qa338cam';{const pd=window.qa49TalkCam&&qa49TalkCam.pending&&qa49TalkCam.pending();/* 대화 시점에서 되돌아가는 중이면 그 목표값이 원래 시점 */CS={dist:pd?pd.dist:camDistT,pitch:pd?pd.pitch:camPitchT,zoom:false,g:null,iv:0,undo:()=>{}}}CAM.innerHTML='<div class="fr"></div><div class="cb"><button type="button" data-k="s">사진찍기</button><button type="button" data-k="z" aria-pressed="false">클로즈업</button><button type="button" data-k="x">취소</button></div>';{const sb=CAM.querySelector('[data-k=s]');if(sb&&window.UI545){sb.classList.add('cine-btn');Object.assign(sb.dataset,{size:'large',shape:'pill',style:'primary'})}}/* 158 A안 */
  CAM.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const k=b.dataset.k,st=CS;
   if(k==='z'){/* 클로즈업: 찍지 않고 화면만 가까이 · 다시 누르면 원래 거리 */if(!st)return;st.zoom=!st.zoom;b.setAttribute('aria-pressed',String(st.zoom));if(st.zoom){st.wide=camDistT;camDistT=2.6}else camDistT=st.wide||st.dist;return}
   if(k==='x'){camOff();return}
   /* 사진찍기: 지금 프레임 그대로 */const pg=st&&st.g,fr=CAM.querySelector('.fr').getBoundingClientRect(),cr=R.domElement.getBoundingClientRect();
   window.QA57CROP={x:(fr.left-cr.left)/cr.width,y:(fr.top-cr.top)/cr.height,w:fr.width/cr.width,h:fr.height/cr.height};
   if(pg){window.QA263_PAIR=pg;face(me);face(pg)}
   /* 찍는 동안은 프레임 화면만 가리고(구도 · 두 사람 자리는 그대로) 찍은 뒤에 정리 */CAM.style.visibility='hidden';
   const cc=window.qa194CloseCam;window.qa194CloseCam=null;window.qa20Shot=camOff/* 찍힌 즉시 카메라 화면을 닫아 HUD 를 되돌림(인화 중에는 로딩 표시만) */;let p;try{p=qa20Photo()}finally{window.qa194CloseCam=cc}
   try{await p}finally{window.qa20Shot=null;window.QA263_PAIR=null;window.QA57CROP=null;camOff();if(pg)try{say(pg,'멋진 사진이에요!')}catch(e){}}});
  document.body.appendChild(CAM);document.body.classList.add('qa338cam');addEventListener('keydown',camKey)};
{const open=A.camshot;A.actorPhotoCam=()=>{const g=ACTOR_SESSION&&ACTOR_SESSION.target;if(!g||!me||!g.visible||curZone(g)!==curZone(me))return;open();const st=CS;if(!CAM||!st)return;
  try{say(g,'좋아요!')}catch(e){}st.g=g;g.userData.interactionPause=true;
  /* 카메라에서 볼 때 나란히: 앉아 있는 NPC 면 내가 옆으로, 아니면 NPC 가 내 옆으로(끝나면 원래 자리) */const cd=new THREE.Vector3().subVectors(C.position,me.position);cd.y=0;if(cd.lengthSq()<1e-4)cd.set(0,0,1);cd.normalize();const rt=new THREE.Vector3(cd.z,0,-cd.x);
  const gp=g.position.clone(),mp=me.position.clone(),gr=g.rotation.y,mr=me.rotation.y,gpath=g.userData.path;st.undo=()=>{g.position.copy(gp);g.rotation.y=gr;if(!me.userData.seat&&!(me.userData.path||[]).length){me.position.copy(mp);me.rotation.y=mr}};
  g.userData.path=[];if(g.userData.seat&&!me.userData.seat)me.position.set(g.position.x-rt.x*.85,me.position.y,g.position.z-rt.z*.85);else if(!g.userData.seat)g.position.set(me.position.x+rt.x*.85,g.position.y,me.position.z+rt.z*.85);
  /* 프레임 가운데 = 두 사람 사이 */const mid=()=>{window.QA49CAM={dx:(g.position.x-me.position.x)/2,dz:(g.position.z-me.position.z)/2,vp:0}};mid();camDistT=Math.max(camDistT,4.2);
  st.iv=setInterval(()=>{if(CS!==st||!g.visible||curZone(g)!==curZone(me)){if(CS===st)camOff();return}if(!me.userData.seat&&!(me.userData.path||[]).length)face(me);if(!g.userData.seat)face(g);g.userData.path=[];mid()},80)}}
})();
/* QA341: 아이디 + 비밀번호 4자리로 진행 저장. 같은 브라우저 저장은 그대로 두고, 등록한 사람만 서버에도 올린다 */
(function(){
 const KEYS=['aic.salonEntry','aic.introwait','aic.rank','aic.snackbuys','aic.visitdays'/* 12/25 17:07 회원 등급 기록도 계정에 */,'aic.cm.mine'/* 12/26 내가 남긴 장면 댓글 */,'aic.friends'/* 12/21 */,'aic.tkarch','aic.discover'/* 12/22 발견 카드 */,'aic.tkissued','aic.favlooks'/* 12/22 찜한 패션 */,'aic.cinefav','aic.cinewish'/* 12/21: 씨네필 카드 */,'aic.marieCross'/* 12/13: 마리 십자말 */,'aic.cards','aic.keeps','aic.wraps','aic.meet','aic.memos','aic.club','aic.quiz','aic.visits','aic.cardday','aic.nick','aic.rooftopQuest','aic.romain','aic.coin'/* 12/26 로맹의 동전 */,'aic.openchoc'/* QA485: 첫 방문 기념 초콜릿 지급 기록 */,'aic.tickets'/* 12/05 사용자 결정: 티켓도 계정별로 저장·교체 */,'aic.visitorNo'/* 칸반 97: 방문객 고유번호도 계정과 함께 */,'aic.cross'/* 12/12 칸반 71: 아지트 십자말풀이 오늘 푼 기록도 계정별 */,'aic.clubDoor'/* 12/11 칸반 52 P0(ChatGPT 독립 QA #9 7612995796): 지하 복도 문 해금도 계정별 저장·교체 — 빠지면 계정을 바꿔도 이전 계정의 해금이 남고 다른 기기에서 복원되지 않음 */];
 const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
 const acct=()=>J('aic.acct',null),snap=()=>{const o={};KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!=null)o[k]=v});try{o.held=JSON.stringify(HELD.map(x=>({k:x.k,left:x.left,g:x.gift?1:undefined/* 225 */})))}catch(e){}return o};
 const post=async(b,quiet)=>{const vis=!quiet&&b.op!=='save'&&window.QA356;if(vis)QA356.show();try{const r=await fetch('/api/save',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});return await r.json()}catch(e){return {ok:false,error:'net'}}finally{if(vis)QA356.hide()}};
 const ERR={taken:'이미 쓰는 아이디예요',wrong:'아이디나 비밀번호가 달라요',none:'저장된 기록이 없어요',locked:'잠시 뒤에 다시 해 주세요',bad_input:'아이디는 1~16자, 비밀번호는 숫자 4자리예요'};
 let last='',busy=false;
 const hv=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h};
 const sigOf=()=>{let g='';KEYS.forEach(k=>{const v=localStorage.getItem(k)||'';g+=v.length+':'+hv(v)+','});try{g+=HELD.map(x=>x.k+(x.left==null?'':Math.round(x.left*20))).join('')}catch(e){}return g};/* 12/05: 길이만 비교하면 같은 글자 수의 수정(닉네임 '서인'→'이본')이 저장에서 빠져, 길이 + 내용 해시로 비교(전체를 이어 붙이지는 않음) */
 /* 12/05 계정 저장 보강
    - switching: 다른 계정을 불러오는 동안에는 자동 저장·나가기 전 저장을 멈춘다(이전 사람의 가방이 새 계정으로 올라가지 않게).
    - aic.acctPending: 서버 등록이 아직 안 된 '이 기기에만 저장 중' 상태. 이후 자동 저장 때 등록(create)을 조용히 다시 시도한다. */
 const PEND='aic.acctPending',pending=()=>{try{return !!localStorage.getItem(PEND)}catch(e){return false}},setPending=v=>{try{v?localStorage.setItem(PEND,'1'):localStorage.removeItem(PEND)}catch(e){}};let switching=false;/* 12/09 P0 탭 계정 안전: own = 이 탭이 열릴 때(또는 이 탭에서 등록할 때)의 계정. 다른 탭에서 계정이 바뀌면 이 탭 메모리(손에 든 간식 등)는 이전 계정 것이므로, 저장을 멈추고 새로고침만 할 수 있게 안내한다 */const aid=()=>{const a=acct();return a&&a.id||''};let own=aid(),stale=false;const staleShow=()=>{try{if(document.querySelector('#qa338v[data-stale]'))return;const w=QA338.view({pattern:'notice',locked:true,html:'<div class="tx">다른 탭에서 계정이 바뀌었어요.\n새로고침하면 지금 계정으로 이어져요.</div>',modal:1,btns:[['새로고침',()=>location.reload(),1]]});if(w&&w.dataset)w.dataset.stale='1'}catch(e){}},staleChk=()=>{if(!stale){if(switching||aid()===own)return false;stale=true}staleShow();return true};addEventListener('storage',e=>{if(e.key==='aic.acct'||e.key===null)staleChk()});const claim=()=>{if(!stale)own=aid()};/* 이 탭에서 직접 등록·해제했을 때 소유 계정 갱신 */
 const push=async op=>{if(staleChk())return null;const a=acct();if(!a||busy||switching)return null;const retry=op==='save'&&pending();if(retry)op='create';const sig=sigOf();if(op==='save'&&sig===last)return null;const d=snap();busy=true;const r=await post({op,id:a.id,pin:a.pin,data:d},retry);busy=false;
  if(r.ok){last=sig;if(op==='create')setPending(false)}
  else if(op==='save'&&r.error==='none')setPending(true)/* 서버에 계정이 없음 → 다음 저장 때 등록부터 */
  else if(retry&&r.error==='taken'){/* 그사이 다른 사람이 같은 아이디를 등록함 → 다시 등록할 수 있게 푼다 */try{localStorage.removeItem('aic.acct')}catch(e){}own='';setPending(false);try{toast('이미 쓰는 아이디예요 · 설정에서 다시 등록해 주세요',4200)}catch(e){}try{hudUpd()}catch(e){}}
  return r};
 /* o.mode: 'new' 저장하기 · 'load' 이어하기 */
 /* QA422: 아이디 = 닉네임. 서버(functions/api/save.js)와 같은 규칙 */
 window.QA422ID=v=>String(v||'').normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase();window.QA422OK=id=>/^[\p{L}\p{N} _:.,'!?·&\-\/()…]{1,16}$/u.test(id);
/* 12/26 13:31 서인님 「바로 고칠 수 있는 것부터」(등록 사용성 9건): 완료 안내 · 비밀번호 두 번 입력 · 14자 · 칸 바로 아래 오류 · 아이디는 캐릭터 이름과 따로(미리 채우지 않음) · 불러오기 전 지금 기록 확인 · 로그아웃 */
 const mine=()=>{const L=[],n=(k,o)=>{const v=J(k,o?{}:[]);return Array.isArray(v)?v.length:Object.keys(v||{}).length};const add=(t,c,u)=>{if(c)L.push(t+' '+c+u)};try{add('간식',HELD.length,'개')}catch(e){}add('캐릭터 카드',n('aic.cards'),'장');add('경험 카드',n('aic.discover'),'장');add('영화 카드',n('aic.cinefav')+n('aic.cinewish'),'장');add('티켓',n('aic.tickets'),'장');add('친구',n('aic.friends'),'명');return L.join(', ')};
 const note=t=>{try{sessionStorage.setItem('aic.acctNote',t)}catch(e){}};{const t=(()=>{try{const v=sessionStorage.getItem('aic.acctNote');sessionStorage.removeItem('aic.acctNote');return v}catch(e){return ''}})();if(t){let k=0;const iv=setInterval(()=>{k++;const f=document.getElementById('cine-first-load');if(typeof me!=='undefined'&&me&&!(f&&f.isConnected&&getComputedStyle(f).display!=='none')||k>120){clearInterval(iv);setTimeout(()=>{try{toast(t,3600)}catch(e){}},900)}},500)}}
 /* 로그아웃: 남은 기록을 서버에 저장한 뒤 이 기기에서 비움. 저장이 안 되면 비우지 않음 */const logout=async()=>{const a=acct();if(!a)return {ok:true};if(staleChk())return {ok:false};last='';const r=await push(pending()?'create':'save');if(!r||!r.ok)return {ok:false};switching=true;KEYS.concat('aic.acct','aic.heldLocal','aic.heldRestore','aic.saveAsked').forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});setPending(false);note('로그아웃했어요. 기록은 「'+a.id+'」 아이디에 저장돼 있어요.');location.reload();return {ok:true}};
 function form(mode,keep,opt){opt=opt||{}/* 12/22 10:45 서인님: 가방 · 수첩 · 수집함 첫 닫기 안내도 같은 등록 창(제목 · 본문 · 버튼 글자만 바꿈) */;const nw=mode==='new',max=nw?14:16;const w=QA338.view({pattern:'form',title:opt.title||(nw?'아이디를 등록할까요?':'이어하기')/* QA372: 피그마 414:4310 */,modal:1,html:`<div class="fm"><p>${opt.desc||(nw?'아이디를 등록하면 기록이 저장돼요.\n다른 기기에서도 이어할 수 있어요.':'등록할 때 정한 아이디와 비밀번호를 적어 주세요.')}</p><input id="qa341id" class="cine-input" aria-label="아이디" aria-describedby="qa341err" placeholder="${nw?'아이디 (14자까지)':'아이디'}" maxlength="${max}" autocapitalize="off" autocomplete="username" value="${esc(keep&&keep.id||'')}"><input id="qa341pin" class="cine-input" aria-label="비밀번호" aria-describedby="qa341err" placeholder="비밀번호 (숫자 4자리)" maxlength="4" inputmode="numeric" type="password" autocomplete="${nw?'new-password':'current-password'}">${nw?'<input id="qa341pin2" class="cine-input" aria-label="비밀번호 확인" aria-describedby="qa341err" placeholder="비밀번호 한 번 더" maxlength="4" inputmode="numeric" type="password" autocomplete="new-password">':''}<p id="qa341err" role="alert" style="margin:0;color:var(--ds-color-semantic-text-danger,#ffb4a8)" hidden></p><p class="qa341tip" style="margin:0">${nw?'비밀번호는 등록한 기기에서만 다시 볼 수 있어요. 꼭 기억해 주세요.':'비밀번호를 잊었다면, 등록한 기기의 설정에서 확인할 수 있어요.'}</p></div>`,
   btns:[[opt.cancel||(nw?'나중에':'취소'),()=>{if(nw){localStorage.setItem('aic.saveAsked','1')}}],[opt.ok||(nw?'등록하기':'불러오기'),'go',1]]});try{if(!w.dataset.cinePattern){w.classList.add('qa372');const c=document.createElement('div');c.className='qa372c';[...w.children].forEach(x=>c.appendChild(x));w.appendChild(c)}}catch(e){}/* QA372: 카드 안에 제목·안내·입력·버튼 */
  const q=x=>w.querySelector('#'+x),err=(t,f)=>{const e=q('qa341err');if(!e)return toast(t);e.hidden=!t;e.textContent=t||'';['qa341id','qa341pin','qa341pin2'].forEach(k=>{const n=q(k);if(n)n.setAttribute('aria-invalid',String(!!t&&k===f))});if(t&&f&&q(f))q(f).focus()},WHERE={taken:'qa341id',wrong:'qa341pin',none:'qa341id',bad_input:'qa341id'};let got=null;const say_=b=>{const s=b.querySelector('.cine-btn__label')||b;return v=>{s.textContent=v}};
  w.addEventListener('input',e=>{if(/^qa341pin/.test(e.target.id))e.target.value=e.target.value.replace(/\D/g,'');err('');if(got){got=null;const b=w.querySelector('.zb button.pri');if(b)say_(b)(opt.ok||'불러오기')}});w.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&/^qa341/.test(e.target.id)){e.preventDefault();const b=w.querySelector('.zb button.pri');if(b)b.click()}});
  /* 입력값이 틀리면 창을 닫지 않도록 버튼을 직접 받는다 */
  w.addEventListener('click',async e=>{const b=e.target.closest('.zb button.pri');if(!b)return;e.stopImmediatePropagation();const id=QA422ID(q('qa341id').value),pin=q('qa341pin').value.trim();
   if(!id)return err('아이디를 적어 주세요.','qa341id');if(!QA422OK(id)||id.length>max)return err(id.length>max?'아이디는 '+max+'자까지 쓸 수 있어요.':'아이디에 쓸 수 없는 글자가 있어요.','qa341id');if(!/^\d{4}$/.test(pin))return err('비밀번호는 숫자 4자리로 적어 주세요.','qa341pin');if(nw&&q('qa341pin2').value.trim()!==pin)return err('두 비밀번호가 서로 달라요. 다시 확인해 주세요.','qa341pin2');err('');b.disabled=true;
   if(nw){if(staleChk())return;localStorage.setItem('aic.acct',JSON.stringify({id,pin}));own=id;last='';const r=await push('create');if(!r||!r.ok){const e=r&&r.error;if(e==='taken'||e==='locked'||e==='bad_input'){localStorage.removeItem('aic.acct');own='';b.disabled=false;err(e==='taken'?'이미 쓰는 아이디예요. 다른 아이디를 적어 주세요.':e==='locked'?'여러 번 시도했어요. 잠시 뒤에 다시 해 주세요.':'아이디나 비밀번호를 다시 확인해 주세요.',WHERE[e]);return}/* 서버에 닿지 않아도 가방은 열어 줌 */setPending(true);localStorage.setItem('aic.saveAsked','1');QA338.close();toast('지금은 이 기기에만 저장돼요. 연결되면 자동으로 등록할게요.',3600);try{hudUpd()}catch(x){}return}localStorage.setItem('aic.saveAsked','1');QA338.close();toast('「'+id+'」 아이디로 등록했어요. 이제 기록이 저장돼요.',3600);try{hudUpd()}catch(x){}}
   else{let r=got;if(!r){r=await post({op:'load',id,pin});if(!r.ok){b.disabled=false;err(r.error==='wrong'?'아이디나 비밀번호가 달라요.':r.error==='none'?'이 아이디로 저장된 기록이 없어요.':r.error==='locked'?'여러 번 틀렸어요. 잠시 뒤에 다시 해 주세요.':'불러오지 못했어요. 연결을 확인하고 다시 눌러 주세요.',WHERE[r.error]);return}
     /* 지금 기록이 서버에 있으면 먼저 저장, 없으면 지워진다고 알리고 한 번 더 누르게 */let safe_=false;const a=acct();if(a&&a.id!==id&&!pending()){last='';const s=await push('save');safe_=!!(s&&s.ok)}const m=safe_?'':a&&a.id===id&&!pending()?'':mine();if(m){got=r;b.disabled=false;err('불러오면 지금 이 기기의 기록('+m+')이 지워져요. 괜찮으면 한 번 더 눌러 주세요.');say_(b)('지우고 불러오기');return}}
    switching=true;/* 12/05: 불러온 계정의 기록으로 전부 교체 — 이 기기에 남아 있던 이전 기록을 먼저 지운다 */KEYS.forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});Object.entries(r.data||{}).forEach(([k,v])=>{if(KEYS.includes(k))try{localStorage.setItem(k,v)}catch(e){}});try{localStorage.removeItem('aic.heldLocal');if(r.data&&r.data.held)localStorage.setItem('aic.heldRestore',r.data.held);else localStorage.removeItem('aic.heldRestore')}catch(e){}setPending(false);localStorage.setItem('aic.acct',JSON.stringify({id,pin}));localStorage.setItem('aic.saveAsked','1');note('「'+id+'」 아이디의 기록을 불러왔어요.');location.reload()}},true);
  setTimeout(()=>{const i=q('qa341id');if(i&&matchMedia('(pointer:fine)').matches)i.focus()/* QA372: 모바일은 키보드가 바로 뜨지 않게 */},50);return w}
 /* QA425: 처음 무언가를 보관할 때 — 가입 창 대신 먼저 묻기(사라져도 괜찮아요 · 등록하고 보관하기) */
 function keepAsk(){/* QA428: 획득한 아이템(간식)을 어떻게 보관할까요? — 가방(수집이면 수첩) 3D가 제목과 버튼 사이에서 회전 */const G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}};const it=G('aic.keeps',[]).length||(window.CINE_WRAPS!==false&&Object.keys(G('aic.wraps',{})).length),cd=G('aic.cards',[]).length,book=!!cd&&!it&&!(window.QA342&&QA342.count()>0),what=(it||cd)?'아이템':(()=>{/* QA473: 손에 간식 없이 티켓만 있으면 '티켓' */try{return !HELD.length&&API.tickets().length?'티켓':'간식'}catch(e){return '간식'}})();
  const w=QA338.view({modal:1,html:'<div class="fm"><b class="q">'+(what==='간식'?'구매한 간식을':what==='티켓'?'받은 티켓을':'획득한 아이템을')+'\n어떻게 보관할까요?</b><div class="g3"></div><p>지금은 '+(book?'수첩':'가방')+'이 없어서 '+what+'을 보관해도\n사라질 수 있어요.</p></div>'/* QA428: 읽기 좋은 곳에서 줄바꿈 */,btns:[['등록하고 보관하기',()=>form('new'),1],['사라져도 괜찮아요',()=>{localStorage.setItem('aic.saveAsked','1')}]]});try{w.classList.add('qa372','qa425');const c=document.createElement('div');c.className='qa372c';[...w.children].forEach(x=>c.appendChild(x));w.appendChild(c)}catch(e){}try{/* 119 행12-b(#9 7675842314): 보관 선택 버튼 = 공통 Button XL · Pill. 주 = Primary, 보조 = Outline. 순서 · 콜백 그대로 */w.querySelectorAll('.zb button').forEach(b=>{b.classList.add('cine-btn');b.dataset.size='xlarge';b.dataset.shape='pill';b.dataset.style=b.classList.contains('pri')?'primary':'outline'})}catch(e){}
  try{const host=w.querySelector('.g3'),W=160,H=128,r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(W,H);try{r.outputEncoding=R.outputEncoding}catch(e){}r.domElement.style.cssText+=';position:static;display:block;width:160px;height:128px';host.appendChild(r.domElement)/* 전역 canvas{position:fixed} 무시 */;
   const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff1dc,0x5a3a2a,.9));const dl=new THREE.DirectionalLight(0xffffff,.55);dl.position.set(2,3,4);sc.add(dl);const cam=new THREE.PerspectiveCamera(30,W/H,.1,20);cam.position.set(0,.55,4.2);cam.lookAt(0,.05,0);
   const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7}),B=(x,y,z,m)=>new THREE.Mesh(new THREE.BoxGeometry(x,y,z),m),g=new THREE.Group();
   if(book){/* QA430: 레퍼런스 노트처럼 — 더스티 핑크 표지 · 왼쪽 초록 띠 · 테두리 · 제목줄. 포스트잇 책갈피만 유지(스티커·밴드 삭제) */const cvs=document.createElement('canvas');cvs.width=256;cvs.height=332;const x=cvs.getContext('2d');x.fillStyle='#f2c3c1';x.fillRect(0,0,256,332);x.fillStyle='#5fae84';x.fillRect(0,0,46,332)/* QA432: 초록 띠 더 밝고 넓게 */;x.strokeStyle='#2a1a1c';x.lineWidth=3;x.strokeRect(70,38,160,256);x.fillStyle='#2a1a1c';x.textAlign='center';x.font='600 22px Pretendard, sans-serif';x.fillText('C A R N E T',150,128);x.fillRect(112,140,76,2);x.fillRect(112,145,76,2);x.fillRect(110,188,80,1.5);x.fillRect(110,216,80,1.5);x.font='500 8px Pretendard, sans-serif';x.fillText('CINÉ RENDEZ-VOUS',150,268);
    const tex=new THREE.CanvasTexture(cvs);try{tex.encoding=THREE.sRGBEncoding}catch(e){}const pk=M(0xe6b0ae),gr=M(0x5fae84),fr=new THREE.MeshStandardMaterial({map:tex,roughness:.8}),pg=M(0xf6efe0);
    const a=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.3,.16),[pg,gr,pk,pk,fr,pk]);g.add(a);const sp=B(.012,1.3,.162,gr);sp.position.set(-.5,0,0);g.add(sp);
    /* QA433: 오른쪽 포스트잇 3개 삭제, 위쪽 포스트잇만 유지 */const tp=B(.14,.08,.08,M(0xf3a6b8));tp.position.set(-.16,.68,0);g.add(tp)}
   else{const lt=M(0xd49a5e),dk=M(0xb47a42),gd=M(0xe8c27a)/* QA429: 밝은 카라멜 */;const body=B(1.3,.92,.52,lt);g.add(body);const flap=B(1.32,.42,.54,dk);flap.position.set(0,.27,.01);g.add(flap);const bk=B(.22,.16,.04,gd);bk.position.set(0,.08,.28);g.add(bk);const h=new THREE.Mesh(new THREE.TorusGeometry(.36,.05,10,28,Math.PI),dk);h.position.set(0,.46,0);g.add(h)}
   g.position.y=-.05;sc.add(g);let raf=0,t0=-1;const loop=t=>{if(t0<0)t0=t;if(!w.isConnected){cancelAnimationFrame(raf);sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});try{r.dispose();r.forceContextLoss()}catch(e){}return}raf=requestAnimationFrame(loop);g.rotation.y=-.5+Math.sin((t-t0)/1000*.8)*.75/* 앞표지가 보이게 좌우로 천천히 */;r.render(sc,cam)};raf=requestAnimationFrame(loop)}catch(e){}}
 window.QA341={form,acct,push,keepAsk,pending,claim,logout};A.qa341new=()=>form('new');A.qa341load=()=>form('load');
 /* 이어받은 손·가방 간식 */
 /* 사용성 180: 손에 든 것(간식 · 꽃 · 선물)은 새로고침해도 남게 — 이 브라우저에 aic.heldLocal 로 저장하고, 열 때 기존 가방 복구(aic.heldRestore) 경로로 되돌림. 계정 불러오기 복구가 있으면 그쪽이 우선 */try{if(!localStorage.getItem('aic.heldRestore')&&localStorage.getItem('aic.heldLocal'))localStorage.setItem('aic.heldRestore',localStorage.getItem('aic.heldLocal'))}catch(e){}
 let heldLast=null;setInterval(()=>{try{if(typeof me==='undefined'||!me||localStorage.getItem('aic.heldRestore'))return;const v=JSON.stringify(HELD.map(x=>({k:x.k,left:x.left,g:x.gift?1:undefined/* 225 */})));if(v!==heldLast){heldLast=v;localStorage.setItem('aic.heldLocal',v)}}catch(e){}},1000);
 const rest=()=>{const h=localStorage.getItem('aic.heldRestore');if(!h||typeof holdAdd!=='function'||!me)return;localStorage.removeItem('aic.heldRestore');try{const L=JSON.parse(h).filter(x=>x&&!/^pop/.test(x.k))/* QA457 */;if(!HELD.length&&L.length){holdAdd(L.map(x=>x.k));L.forEach((x,i)=>{if(HELD[i]&&x.left!=null)HELD[i].left=x.left;if(HELD[i]&&x.g)HELD[i].gift=1});QA115_OFF=true;refreshMe()}}catch(e){}};
 /* QA347: 첫 입장 티켓의 '이어하기' 버튼은 뺌(불러오기 창 A.qa341load 는 남겨 둠) */
 setInterval(()=>{if(typeof me==='undefined'||!me)return;rest();
  const a=acct(),bag=document.getElementById('qa270');
  /* 처음 무언가를 간직했을 때 한 번만 묻는다 */
  if(!window.UI545&&!a&&!localStorage.getItem('aic.saveAsked')&&!document.getElementById('qa338v')&&!document.getElementById('vc-onboarding')/* V5.45: 온보딩이 등록을 묻는 동안엔 묻지 않음 */&&!document.getElementById('qa270')&&!document.getElementById('qa336v')&&(J('aic.cards',[]).length||J('aic.keeps',[]).length||(window.CINE_WRAPS!==false&&Object.keys(J('aic.wraps',{})).length)||(window.QA342&&QA342.count()>0)))keepAsk();
 },2500);
 setInterval(()=>{push('save')},20000);addEventListener('pagehide',()=>{const a=acct();if(!a||switching||stale||aid()!==own||(sigOf()===last&&!pending()))return;/* 바뀐 게 없으면 보내지 않음 · 계정 전환 중에는 보내지 않음 */try{navigator.sendBeacon('/api/save',new Blob([JSON.stringify({op:pending()?'create':'save',id:a.id,pin:a.pin,data:snap()})],{type:'application/json'}))}catch(e){}});
 /* 먹는 중: 남은 분이 바뀌면 액션바도 갱신 */
 let m0=-1;setInterval(()=>{try{if(!EAT){m0=-1;return}const m=Math.ceil((EAT.until-performance.now()/1000)/60);if(m!==m0){m0=m;hudUpd()}}catch(e){}},2000);
})();
(function(){
let el=null,n=0,tm=0;
let dl=0;
const show=()=>{n++;if(!el){el=document.createElement('div');el.id='qa356spin';el.innerHTML='<i></i>';el.hidden=true;document.body.appendChild(el)}clearTimeout(dl);dl=setTimeout(()=>{if(n>0&&el)el.hidden=false},450)/* 12/13: 짧게 끝나는 작업(사진 인화 등)은 로딩 표시를 띄우지 않음 — 0.45초 넘을 때만 */;clearTimeout(tm);tm=setTimeout(()=>{n=0;el.hidden=true},9000)/* 어떤 경우에도 9초 뒤엔 사라짐 */};
const hide=()=>{n=Math.max(0,n-1);if(!n&&el){clearTimeout(dl);el.hidden=true;clearTimeout(tm)}};
const wrap=async f=>{show();try{return await f()}finally{hide()}};
window.QA356={show,hide,wrap};
{const _p=qa20Photo;qa20Photo=function(){return wrap(()=>_p.apply(this,arguments))}}
})();
(function(){
const locked=()=>false/* QA375: 가방·수첩 잠금 없앰 — 처음 무언가를 얻을 때 한 번만 등록을 권함 */;
const count=()=>{let n=0;try{n+=HELD.length}catch(e){}try{n+=API.tickets().length}catch(e){}return n};
const MSG='양손이 가득 찼어요. 가방이 없으면 더 이상 들 수 없어요.\n등록하면 가방을 쓸 수 있고, 기록도 안전하게 저장돼요.';
const tell=()=>QA338.view({pattern:'notice',html:`<div class="tx" style="font-size:16px">${esc(MSG)}</div>`,modal:1,btns:[['나중에'],['등록',()=>QA341.form('new'),1]]});
const full=()=>{if(locked()&&count()>=2){tell();return true}return false};
window.QA342={locked,count,full,tell};
})();
(function(){
const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75,metalness:0},o||{}));
const P=(m,x,y,z)=>{m.position.set(x||0,y||0,z||0);return m};
const bx=(w,h,d,c,x,y,z,o)=>P(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c,o)),x,y,z);
const cz=(r,h,c,x,y,z,o)=>{const m=P(new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,40),M(c,o)),x,y,z);m.rotation.x=Math.PI/2;return m};
const tor=(R,r,c,x,y,z,o)=>P(new THREE.Mesh(new THREE.TorusGeometry(R,r,12,48),M(c,o)),x,y,z);
const sph=(r,c,x,y,z,sx,sy,sz)=>{const m=P(new THREE.Mesh(new THREE.SphereGeometry(r,20,14),M(c)),x,y,z);m.scale.set(sx||1,sy||1,sz||1);return m};
const ext=(sh,d,c,o)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return new THREE.Mesh(g,M(c,o))};
const G=(...a)=>{const g=new THREE.Group();a.forEach(m=>g.add(m));return g};
const label=(t,w,h,fg,bg,fs)=>{const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.font='700 '+fs+'px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,c.width/2,c.height/2);const tx=new THREE.CanvasTexture(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tx,roughness:.8}));m.position.z=.016;return m};
const rr=(w,h,r)=>{const s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s};
const B={
 '에스프레소 잔':()=>G(cz(.86,.05,'#f3ece0',0,0,-.06),tor(.86,.03,'#d9cdb8',0,0,-.03),cz(.5,.3,'#fbf6ec',0,0,.1),tor(.5,.045,'#e6dccb',0,0,.25),cz(.42,.02,'#3a2214',0,0,.255),cz(.2,.01,'#8a5a34',0,0,.262),tor(.17,.045,'#fbf6ec',.66,0,.1)),
 '잘려 나온 필름 조각':()=>{const g=G(bx(2.1,.64,.03,'#2a2420'));for(let i=0;i<4;i++)g.add(bx(.4,.4,.036,['#b9a07a','#a8b0a0','#c4aa84','#9aa2a6'][i],-.66+i*.44,0,0));for(let i=0;i<10;i++){g.add(bx(.07,.05,.04,'#efe3c8',-.94+i*.21,.27,0));g.add(bx(.07,.05,.04,'#efe3c8',-.94+i*.21,-.27,0))}g.rotation.z=.08;return g},
 '기타 피크':()=>{const s=new THREE.Shape();s.moveTo(-.62,.55);s.quadraticCurveTo(0,1,.62,.55);s.quadraticCurveTo(.72,-.1,0,-.9);s.quadraticCurveTo(-.72,-.1,-.62,.55);const g=G(ext(s,.07,'#d98a3a',{roughness:.3}));[[-.2,.3],[.25,.1],[0,-.3],[-.1,.6]].forEach(([x,y],i)=>g.add(cz(.09+i*.015,.08,'#8a3f14',x,y,.005)));return g},
 '낡은 영사기 렌즈 캡':()=>G(cz(.72,.22,'#2b2b2e',0,0,0,{metalness:.5,roughness:.45}),tor(.72,.05,'#8a8a8e',0,0,.11,{metalness:.7,roughness:.35}),cz(.55,.02,'#1c1c1f',0,0,.115),tor(.18,.03,'#8a8a8e',0,0,.13,{metalness:.7,roughness:.35})),
 '택시 미터기 영수증':()=>{const g=G(bx(.9,1.9,.015,'#f1ead6'),bx(.6,.1,.02,'#b33',0,.78,0));[.9,.7,.5,.3,.1,-.1,-.3,-.5].forEach((w,i)=>g.add(bx(.2+((i*37)%5)*.09,.04,.02,'#5a4a3a',-.12+((i*13)%3)*.03,.55-i*.19,0)));g.rotation.z=.07;return g},
 '목탄 스케치 한 장':()=>{const g=G(bx(1.5,1.9,.02,'#efe6d0'),tor(.34,.025,'#2a2a2a',0,.35,.014));[[0,-.1,.2,.8],[.15,-.5,-.3,.6],[-.3,-.35,.6,.5],[.3,.05,-.8,.45]].forEach(([x,y,r,l])=>{const s=bx(l,.035,.022,'#2a2a2a',x,y,0);s.rotation.z=r;g.add(s)});g.add(cz(.18,.01,'#8a8a86',.3,-.7,.012,{transparent:true,opacity:.6}));return g},
 '카페 성냥갑':()=>{const g=G(bx(1.3,.5,.9,'#a3262a'),bx(1.28,.02,.22,'#5a3d2b',0,.26,0),bx(1.1,.38,.74,'#d9c9a0',.55,0,0));for(let i=0;i<5;i++){const m=cz(.03,.9,'#d9c27a',.5+i*.0,0,0);m.rotation.set(0,0,Math.PI/2);m.position.set(.62,.22,-.28+i*.14);g.add(m);g.add(sph(.05,'#c0272d',.2,.22,-.28+i*.14))}g.rotation.set(.5,.5,0);return g},
 '옛 우표 한 장':()=>{const g=G(bx(1.3,1.6,.02,'#f0e6cf'),bx(1,1.3,.03,'#3a6a8a'),bx(.55,.6,.04,'#e8c36a'),bx(.9,.06,.045,'#f0e6cf',0,-.45,0));for(let i=0;i<8;i++){g.add(cz(.055,.02,'#f0e6cf',-.56+i*.16,.8,0));g.add(cz(.055,.02,'#f0e6cf',-.56+i*.16,-.8,0))}for(let i=0;i<9;i++){g.add(cz(.055,.02,'#f0e6cf',-.65,-.7+i*.175,0));g.add(cz(.055,.02,'#f0e6cf',.65,-.7+i*.175,0))}g.rotation.z=-.1;return g},
 '재즈 클럽 초대권':()=>{const g=G(bx(1.9,.9,.03,'#7a1f2b'),bx(1.78,.03,.036,'#d9b45c',0,.38,0),bx(1.78,.03,.036,'#d9b45c',0,-.38,0),bx(.03,.76,.036,'#d9b45c',-.88,0,0),bx(.03,.76,.036,'#d9b45c',.88,0,0),tor(.2,.03,'#d9b45c',0,.1,.02),bx(.9,.06,.036,'#d9b45c',0,-.2,0));g.rotation.z=.1;return g},
 '레이스 손수건':()=>{const g=G(bx(1.7,1.7,.02,'#f6f1e8'),bx(1.4,1.4,.024,'#fffaf0'),tor(.15,.02,'#d79aa8',.5,.5,.02));for(let i=0;i<13;i++){const t=-.8+i*.133;[[t,.85],[t,-.85],[.85,t],[-.85,t]].forEach(([x,y])=>g.add(cz(.07,.02,'#fffaf0',x,y,0)))}g.rotation.set(-.2,0,.15);return g},
 '촬영 슬레이트 조각':()=>{const g=G(bx(1.7,1.1,.08,'#1b1b1b'),bx(1.7,.28,.09,'#1b1b1b',0,.7,0));for(let i=0;i<5;i++){const s=bx(.14,.32,.096,'#f3f3f3',-.65+i*.33,.7,0);s.rotation.z=.6;g.add(s)}[.25,.02,-.21].forEach(y=>g.add(bx(1.4,.04,.09,'#e8e8e8',0,y,.0)));g.rotation.z=.15;return g},
 '빨간 스카프 실 한 타래':()=>{const g=G();for(let i=0;i<7;i++){const t=tor(.7,.07,'#c0272d');t.rotation.set(1.25,i*.45,0);g.add(t)}g.add(cz(.3,.55,'#e8d9b0',0,0,0));g.children[g.children.length-1].rotation.x=0;return g},
 '서점 책갈피':()=>{const g=G(bx(.6,2,.02,'#2f5d4a'),bx(.6,.12,.025,'#d9b45c',0,.9,0),tor(.12,.02,'#d9b45c',0,.45,.014));for(let i=0;i<5;i++)g.add(bx(.025,.5,.02,'#d9b45c',-.1+i*.05,-1.22,0));g.add(sph(.07,'#d9b45c',0,-.98,0));g.rotation.z=.1;return g},
 'BUVETTE 쿠폰':()=>{const g=G(bx(1.9,.9,.02,'#f2e7cf'),label('BUVETTE',1.5,.4,'#a3262a','#f2e7cf',50));g.children[1].position.set(0,.12,.011);for(let i=0;i<13;i++)g.add(bx(.08,.025,.026,'#a3262a',-.78+i*.13,-.28,0));g.add(bx(1.8,.03,.026,'#a3262a',0,.4,0));g.add(bx(1.8,.03,.026,'#a3262a',0,-.4,0));g.rotation.z=-.08;return g},
 '구멍 뚫린 옛 티켓':()=>{const s=rr(1.9,1,.06);const h=new THREE.Path();h.absarc(-.45,0,.17,0,Math.PI*2,true);s.holes.push(h);const n1=new THREE.Path();const g=G(ext(s,.03,'#e9d7a8'),bx(.04,.9,.036,'#a3262a',.5,0,0));[.3,.1,-.1,-.3].forEach((y,i)=>g.add(bx(.5+i%2*.2,.05,.036,'#6a5a3a',.05+.2,y,0)));g.rotation.z=.08;return g},
 '말린 장미 꽃잎':()=>{const g=G(sph(.55,'#7d1020',-.3,.1,0,1,1.3,.16),sph(.5,'#8a1626',.35,-.2,.04,1,1.25,.16),sph(.45,'#6a0c1a',.05,.55,.08,1.1,1.2,.15));g.children[0].rotation.z=.5;g.children[1].rotation.z=-.6;g.children[2].rotation.z=1.2;return g},
 '아지트 코스터':()=>G(cz(.8,.08,'#6a1c28',0,0,0),tor(.62,.025,'#d9b45c',0,0,.045),cz(.4,.012,'#8a2a38',0,0,.045),tor(.14,.02,'#d9b45c',0,0,.06)),
 '영화클럽 초대장':()=>{const f=new THREE.Shape();f.moveTo(-.95,.6);f.lineTo(.95,.6);f.lineTo(0,-.1);f.closePath();const fl=ext(f,.02,'#e4d5b0');fl.position.z=.04;return G(bx(1.9,1.2,.05,'#efe3c6'),fl,cz(.17,.04,'#9b1c26',0,-.1,.075),tor(.12,.015,'#7b1019',0,-.1,.1))}
 };
const generic=()=>G(bx(1.5,1,.03,'#efe6d0'),bx(.12,1,.036,'#a3262a'),bx(1.5,.12,.036,'#a3262a'));
const build=nm=>{let o;try{o=(B[nm]||generic)()}catch(e){o=generic()}const bb=new THREE.Box3().setFromObject(o),sz=new THREE.Vector3(),c=new THREE.Vector3();bb.getSize(sz);bb.getCenter(c);const k=2.3/Math.max(sz.x,sz.y,sz.z,.01);const w=new THREE.Group();o.position.sub(c);w.add(o);w.scale.setScalar(k);return w};
const stage=()=>{const S3=new THREE.Scene();S3.add(new THREE.HemisphereLight(0xffffff,0x9a9692,.74),new THREE.AmbientLight(0xffffff,.18));const d=new THREE.DirectionalLight(0xffffff,.68);/* QA481: 누런 기가 돌아 조명을 중립 흰색으로 *//* QA479: 소품이 어둡게 보여 조명을 조금 올림 · QA480: 따뜻하고 부드럽게 */d.position.set(2,3,4);S3.add(d);const C3=new THREE.PerspectiveCamera(30,1,.1,50);C3.position.set(0,0,7);return {S3,C3}};
const mkR=cv=>{const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true});r.setClearColor(0,0);return r};
let TR=null;
const cache={};
const img=nm=>{if(cache[nm]!=null)return cache[nm];let u='';
  try{if(!TR){const cv=document.createElement('canvas');cv.width=cv.height=240;TR={r:mkR(cv),st:stage()};TR.r.setSize(240,240,false)}
   const {S3,C3}=TR.st,m=build(nm);m.rotation.set(-.1,-.22,0)/* QA480: 평평하게 놓고 내려다본 느낌 */;m.scale.multiplyScalar(1.5)/* QA338: 슬롯에서 다른 아이템과 비슷한 크기로 */;S3.add(m);TR.r.render(S3,C3);u=TR.r.domElement.toDataURL('image/png');S3.remove(m)}catch(e){u=''}
  return cache[nm]=u};
let V=null;
const close=()=>{const v=V;if(!v)return;V=null;cancelAnimationFrame(v.raf);try{v.r.dispose();v.r.forceContextLoss()}catch(e){}try{if(v.el.open)v.el.close()}catch(e){}v.el.remove()};
const open=(x,opt)=>{if(!x||typeof THREE==='undefined')return false;close();
  try{const el=document.createElement('dialog');el.id='qa336v';el.setAttribute('aria-label',(x.nm||'소품')+' 상세보기');const d=x.t||x.ts?new Date(x.t||x.ts):null,ds=d?d.getFullYear()+'.'+(d.getMonth()+1)+'.'+d.getDate():'';
   el.innerHTML='<canvas width="800" height="800"></canvas><b></b><p></p><div class="zb"><button type="button">닫기</button>'+(opt&&opt.trash?'<button type="button" data-k="trash">버리기</button>':'')+'</div>';el.querySelector('b').textContent=x.nm||'';el.querySelector('p').textContent=[x.from||'',ds].filter(Boolean).join(' · ');
   if(window.UI545&&window.CineOverlay){const art=document.createElement('div');art.append(el.querySelector('canvas'));CineOverlay.mount(el,{art,item:el.querySelector('b'),captions:[el.querySelector('p')],actions:el.querySelector('.zb'),media:'flexible',variant:'1769:15615'});}
   const cv=el.querySelector('canvas'),r=mkR(cv);V={el,r,raf:0};r.setSize(800,800,false);const {S3,C3}=stage(),m=build(x.nm);S3.add(m);let ry=-.22,rx=-.1,drag=null,last=null;
   const stop=e=>e.stopPropagation();['pointerdown','pointerup','pointermove','pointercancel','touchstart','touchmove','touchend','wheel','keydown'].forEach(t=>el.addEventListener(t,stop));
   cv.addEventListener('pointerdown',e=>{if(drag)return;e.preventDefault();drag={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
   cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;ry+=(e.clientX-drag.x)*.01;rx=Math.max(-1.2,Math.min(1.2,rx+(e.clientY-drag.y)*.01));drag={id:e.pointerId,x:e.clientX,y:e.clientY}});
   const release=e=>{if(drag&&drag.id===e.pointerId)drag=null};['pointerup','pointercancel','lostpointercapture'].forEach(t=>cv.addEventListener(t,release));
   el.addEventListener('cancel',e=>{e.preventDefault();e.stopPropagation();close()});
   el.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(b&&b.dataset.k==='trash'){opt.trash(close);return}if(e.target===el||b)close()});
   document.body.appendChild(el);if(typeof el.showModal==='function')el.showModal();else el.setAttribute('open','');
   const viewer=V;
   const tick=now=>{if(V!==viewer)return;if(!el.isConnected||!el.open){close();return}const dt=last===null?0:Math.min(.05,Math.max(0,(now-last)/1000));last=now;if(!drag)ry+=dt*.72;m.rotation.set(rx,ry,0);r.render(S3,C3);viewer.raf=requestAnimationFrame(tick)};
   tick(performance.now());return true}
  catch(e){close();return false}};
const spin=(g,nm)=>{if(typeof THREE==='undefined'||!g||!g.parentNode||!B[nm])return false;let r=null;
  try{const cv=document.createElement('canvas');cv.className='sp3';cv.setAttribute('aria-hidden','true');cv.style.cssText='position:absolute;display:block;backface-visibility:hidden;-webkit-backface-visibility:hidden';cv.width=cv.height=8;g.parentNode.insertBefore(cv,g.nextSibling);
   r=mkR(cv);const {S3,C3}=stage(),m=build(nm);
   /* 정지 이미지와 같은 크기감으로 보이되, 돌 때 모서리가 잘리지 않게 폭·깊이 대각선 기준으로 제한 */
   const bb=new THREE.Box3().setFromObject(m),sz=new THREE.Vector3();bb.getSize(sz);m.scale.multiplyScalar(Math.min(1.5,3.45/Math.max(Math.hypot(sz.x,sz.z),sz.y,.01)));S3.add(m);
   let ry=-.22,last=null,raf=0,shown=false,W0=0,H0=0;
   const fit=()=>{const w=g.offsetWidth,h=g.offsetHeight;if(!w||!h)return false;cv.style.left=g.offsetLeft+'px';cv.style.top=g.offsetTop+'px';cv.style.width=w+'px';cv.style.height=h+'px';const d=Math.min(2,window.devicePixelRatio||1),pw=Math.round(w*d),ph=Math.round(h*d);if(pw!==W0||ph!==H0){W0=pw;H0=ph;r.setSize(pw,ph,false);C3.aspect=w/h;C3.updateProjectionMatrix()}return true};
   const done=()=>{cancelAnimationFrame(raf);try{r.dispose();r.forceContextLoss()}catch(e){}try{cv.remove()}catch(e){}};
   const tick=now=>{if(!g.isConnected||!cv.isConnected){done();return}
    if(fit()){const dt=last===null?0:Math.min(.05,Math.max(0,(now-last)/1000));last=now;ry+=dt*.72;m.rotation.set(-.1,ry,0);r.render(S3,C3);if(!shown){shown=true;g.style.visibility='hidden'}}
    raf=requestAnimationFrame(tick)};
   tick(performance.now());return true}
  catch(e){try{r&&r.dispose()}catch(_){}return false}};
window.QA336={img,open,has:nm=>!!B[nm],B/* QA479: 새 소품을 밖에서 더할 수 있게 */,spin/* QA486: 획득 화면 3D */};
})();
(function(){
const NAME='알프레도 할아버지',K='aic.qa305won';
window.QA305STAR={[NAME]:4};
})();
/* QA371: 상영관 HUD 보조 — 좌석표 열기/닫기(퀵바), 앉으면 좌석표 숨김, 유튜브 칩 문구, PC 볼륨 숫자 */
(()=>{const T=()=>{const m=document.getElementById('qa127map');if(m&&!m.querySelector('.qa371t')){const b=document.createElement('b');b.className='qa371t';b.textContent='좌석표';const hd=m.querySelector('.hd');hd&&hd.prepend(b)}
  const sp=document.getElementById('qa-yt-label');if(sp&&!sp.textContent)sp.textContent='유튜브에서 보기';
  const v=document.getElementById('qa157vol');if(v&&!v.querySelector('.qa371v')){const n=document.createElement('span');n.className='qa371v';v.appendChild(n);const i=v.querySelector('input');const u=()=>{n.textContent=i?i.value:''};i&&i.addEventListener('input',u);u()}
  let st=false;try{st=!!(me&&me.userData.seat&&me.userData.seat.kind==='cine')}catch(e){}document.body.classList.toggle('qa371seat',st)};
 A.qa371map=()=>{T();const m=document.getElementById('qa127map');if(!m)return;m.classList.toggle('min')};
 setInterval(T,700);T()})();
