/* 자동 생성 — box/build_game_parts.cjs 가 게임 index.html 에서 그대로 뽑음. 직접 고치지 않는다 */
/* QA133: 관람 하단 = 먹기 | 그만보기. 그만보기(✕ 포함)를 누르면 '이 영화 어땠나요?' — 좋아요 후 로비로. 소리·크게 보기는 위쪽 아이콘 */
(function(){const ic={on:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',off:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6M16 9l6 6"/></svg>',big:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',small:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>'};
 const sb=document.getElementById('qa133snd'),fb=document.getElementById('qa133full');let ls='',lf='';
 setInterval(()=>{const a=ytMuted?'off':'on',b=FULL?'small':'big';if(a!==ls){sb.innerHTML=ic[a];sb.title=sb.ariaLabel=ytMuted?'소리 켜기':'소리 끄기';ls=a}if(b!==lf){fb.innerHTML=ic[b];fb.title=fb.ariaLabel=FULL?'작게 보기':'크게 보기';lf=b}},300);
 A.ceat=()=>{const ed=HELD.filter(x=>!isFlower(x.k));if(!ed.length){toast('먹을 간식이 없어요 · 매점에서 살 수 있어요');return}startEat()};
 let pausedAt=0,wt=0;const pause=()=>{pausedAt=nowS();try{if(yt&&yt.pauseVideo)yt.pauseVideo()}catch(e){}try{vf.pause()}catch(e){}};
 const resume=()=>{if(!pausedAt)return;const d=nowS()-pausedAt;pausedAt=0;try{const o=curSp&&ODS[curSp.hall];if(o&&d>0){o.start+=d;o.end+=d}}catch(e){}try{if(d>0&&ytWant&&ytWant.start!=null)ytWant.start+=d;if(d>0&&curSc&&curSp&&curSc!==ODS[curSp.hall]){curSc.start+=d;if(curSc.end!=null)curSc.end+=d}}catch(e){}/* 12/11 칸반 26: 멈춘 시간만큼 유튜브 재생 기준·현재 상영 기록도 같이 밀어, 다시 불러올 때 건너뛰지 않게 */try{if(curSc&&yt&&yt.playVideo)yt.playVideo()}catch(e){}try{if(curSc&&vf.src)vf.play().catch(()=>{})}catch(e){}};
 const fidNow=()=>{try{return CINE_DONE?QA21.endFilm():QA21.curFilm()}catch(e){return null}};
 /* QA134: 브랜드 팝업 대신 퀵바 톤의 어두운 시트 — 바깥을 누르면 닫고 이어서 보기 */
 const sheet=(q,btns,onCancel,opt)=>{closeSheet();const bg=document.createElement('div');bg.className='qa134-bg';const el=document.createElement('div');el.className='qa134';if(opt&&opt.x)el.dataset.x='1'/* 314: 보조 버튼이 있어도 X 표시 */;el.setAttribute('role','dialog');el.innerHTML=`<p>${q}</p><div class="r">${btns.map((b,i)=>b.link?'':`<button type="button" data-i="${i}"${b.pri?' class="pri"':''}>${b.t}</button>`).join('')}</div>${btns.map((b,i)=>b.link?`<button type="button" class="lnk" data-i="${i}">${b.t}</button>`:'').join('')}`/* QA150: 선택 버튼은 내용 폭만큼 가운데, 빠져나가기는 아래 글자 링크 */;
  if(window.CinePatternDialog)CinePatternDialog.sheet(el,bg,()=>{closeSheet();onCancel&&onCancel()});
  const stop=e=>e.stopPropagation();['pointerdown','pointerup','click','touchstart','touchend'].forEach(t=>{el.addEventListener(t,stop);bg.addEventListener(t,stop)});
  el.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b||el._done)return;el._done=1;closeSheet();btns[+b.dataset.i].fn()});bg.addEventListener('click',()=>{closeSheet();onCancel&&onCancel()});document.body.append(bg,el);window.__qa134=[bg,el]};
 const closeSheet=()=>{(window.__qa134||[]).forEach(x=>x.remove());window.__qa134=null};
 /* QA135: 간식 고르기 — 체크박스 대신 눌러서 켜고 끄는 칩 */
 /* QA141: '영화 보기' 버튼 없이 착석하면 자동 상영. 브라우저가 자동 재생을 막으면 2.5초 뒤에만 버튼을 보여줌 */
 let needT=0;const start=()=>{document.body.classList.remove('qa141need');try{if(curSp&&!CINE_DONE)$('watch').onclick()}catch(e){}clearTimeout(needT);needT=setTimeout(()=>{if(curSp&&!document.body.classList.contains('qa135play')&&!CINE_DONE)document.body.classList.add('qa141need')},2500)};
 const pick=ed=>{closeSheet();const sel=new Set(ed);const bg=document.createElement('div');bg.className='qa134-bg';const el=document.createElement('div');el.className='qa134';el.setAttribute('role','dialog');
  el.innerHTML=`<p>간식을 먹으면서 볼까요?</p><span class="d">고른 간식은 영화를 보는 동안 하나씩 먹어요.</span><div class="ck">${ed.map(i=>`<label><input type="checkbox" data-k="${i}" checked><i></i><span>${IT[HELD[i].k][1]}</span></label>`).join('')}</div><div class="r"><button type="button" data-a="no">그냥 볼게요</button><button type="button" class="pri" data-a="go">먹으면서 보기</button></div>`;
  const stop=e=>e.stopPropagation();['pointerdown','pointerup','click','touchstart','touchend'].forEach(t=>{el.addEventListener(t,stop);bg.addEventListener(t,stop)});
  el.addEventListener('change',e=>{const c=e.target;if(c.dataset.k==null)return;const k=+c.dataset.k;c.checked?sel.add(k):sel.delete(k)});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;closeSheet();if(b.dataset.a==='go'){window.__qa135sel=[...sel];A.snackgo()}start()/* QA136: 고르면 바로 상영 시작 */});
  bg.addEventListener('click',()=>{closeSheet();start()});document.body.append(bg,el);window.__qa134=[bg,el]};
 window.QA134={sheet,closeSheet,pick,start};setInterval(()=>{document.body.classList.toggle('qa141done',!!(curSp&&CINE_DONE));if(document.body.classList.contains('qa135play'))document.body.classList.remove('qa141need')},500)/* 끝나면 '다시 보기'만 보임 */;try{vf.addEventListener('playing',()=>document.body.classList.add('qa135play'))}catch(e){}
 const leave=()=>{pausedAt=0;closePanel();const h=curSp&&curSp.hall||(me.userData.seat&&me.userData.seat.hall);if(me&&me.userData.seat){CWIDE=false;standUp(me,true)}if(h)exitHall(+h);hudUpd()};
 const setLike=v=>{const f=fidNow();if(!f)return;try{if(!!QA21.data(f).liked!==v)QA21.toggle(f)}catch(e){}};
 A.cstop=()=>{try{A.cstand()}catch(e){}}/* QA155: 그만보기 = 영화가 꺼지고 불이 켜짐. 자리·상영관에 그대로 남음(나가기는 퀵바 '로비로 나가기') */;
})();
/* QA149: 상영 중(관람 좌석)에는 칩·버튼 말고 3D 화면을 눌러도 반응 없음 — 탭·드래그·휠 모두 */
(function(){const block=e=>{try{if(!document.body.classList.contains('cineseat'))return;if((e.type==='pointerdown'||e.type==='pointerup')&&typeof curSp!=='undefined'&&curSp&&typeof CINE_DONE!=='undefined'&&!CINE_DONE&&!window.QA421P)return/* 288(12/16 03:55 서인님 「상영 중 바닥을 눌러도 중단 얼럿이 안 나옴」): 재생 중 탭은 통과시켜 195 · 275 확인 창으로 — 드래그 · 휠 · 클릭 등은 그대로 막음 */;if(e.target===R.domElement){e.stopImmediatePropagation();if(e.type==='wheel')e.preventDefault()}}catch(x){}};
 ['pointerdown','pointermove','pointerup','click','dblclick','wheel','touchstart','touchmove','touchend','contextmenu'].forEach(t=>window.addEventListener(t,block,{capture:true,passive:false}))})();
/* QA157: 영화 소리 크기 막대(소리 버튼 옆) — 기본 85%, 이 브라우저에 기억 */
(function(){const w=document.getElementById('qa157vol');if(!w)return;const r=w.querySelector('input');let v=85;try{const sv=+localStorage.getItem('aic.movieVol');if(sv>=0&&sv<=100&&localStorage.getItem('aic.movieVol')!==null)v=sv}catch(e){}
 const apply=()=>{window.QA157V=v;r.value=v;r.style.setProperty('--v',v+'%');try{if(yt&&yt.setVolume)yt.setVolume(v)}catch(e){}try{vf.volume=v/100}catch(e){}};
 ['pointerdown','pointerup','click','touchstart','touchend'].forEach(t=>w.addEventListener(t,e=>e.stopPropagation()));
 r.addEventListener('input',()=>{v=+r.value;apply();try{localStorage.setItem('aic.movieVol',v)}catch(e){}if(v>0&&typeof ytMuted!=='undefined'&&ytMuted){try{$('snd').onclick();hudUpd()}catch(e){}}});
 apply();setInterval(()=>{if(document.body.classList.contains('qa135play')&&!window.__qa171fade)try{if(yt&&yt.getVolume&&Math.abs(yt.getVolume()-v)>1)yt.setVolume(v)}catch(e){}},1500)})();
['고다르 영화 봤어요? 줄거리는 기억 안 나도 컷 하나하나가 사건이었죠.','이번 주 평론가들 별점 좀 보세요. 다들 같은 영화를 본 게 맞나 싶어요.','영화 보기 전엔 늘 에스프레소 한 잔. 졸면 감독에게 실례잖아요.','안나 카리나가 카페에서 춤추는 장면, 몇 번을 봐도 좋아요.','잠깐만요, 이 기사만 마저 읽고요. 오늘 밤 시사회 평이 실렸거든요.','여자친구를 기다리고 있어요. 상영 시작 전엔 오겠죠?'].forEach((t,i)=>{const n=['장','미셸','클레르','나디아','앙리','로맹'][i];if(n&&!CHARINFO[n])CHARINFO[n]=t});
(function(){
const BUBS=new Set(),_bub=window.bubble;
if(typeof _bub==='function')window.bubble=function(t){const s=_bub(t);try{if(false){/* QA343 모바일 1px 축소 → QA364에서 되돌림 */const k=13/14;s.scale.x*=k;s.scale.y*=k;if(s.userData.px){s.userData.px[0]*=k;s.userData.px[1]*=k}}BUBS.add(s);if(!s.userData.px)s.visible=false/* QA260: 크기 맞추기 전 첫 프레임에 크게 번쩍 보이지 않게 */}catch(e){}return s};
const V1=new THREE.Vector3(),V2=new THREE.Vector3(),V3=new THREE.Vector3(),WS=new THREE.Vector3();
const OCC={list:null,at:0},ORC=new THREE.Raycaster(),OV=new THREE.Vector3();
const occList=()=>{const now=performance.now();if(OCC.list&&now-OCC.at<20000)return OCC.list;const L=[];S.traverse(x=>{if(!x.isMesh||x.isSprite||x.isInstancedMesh||!x.material)return;const m=Array.isArray(x.material)?x.material[0]:x.material;if(!m||m.visible===false||m.transparent)return;for(let p=x;p;p=p.parent)if(p.userData&&(p.userData.legs||p.userData.displayName))return;if(!x.geometry.boundingSphere)x.geometry.computeBoundingSphere();if(x.geometry.boundingSphere.radius<.3)return;L.push(x)});OCC.list=L;OCC.at=now;return L};
function domBub(s,o,u,cam,dMe,H,W,tf){const el=u.dom,hide=()=>{if(el.style.visibility!=='hidden')el.style.visibility='hidden'};const vis=x=>{for(let p=x;p;p=p.parent)if(!p.visible)return false;return true};if(!vis(o)){hide();return}
  const talk=typeof ACTOR_SESSION!=='undefined'&&ACTOR_SESSION&&ACTOR_SESSION.target===o,mineOrTalk=o===me||talk;
  if(o!==me&&me&&!talk&&cam.distanceTo(o.getWorldPosition(V2))<dMe-.6){hide();return}
  let sx,by;const tg=o.getObjectByName('avatar-tag');if(tg&&tg.visible){tg.getWorldPosition(V3);const td=cam.distanceTo(V3);V3.project(C);if(V3.z>1){hide();return}const ps=o.getWorldScale(WS).y||1,th=tg.userData.px?tg.userData.px[1]*(typeof space==='number'&&space>0?.926:(tg.userData.tk||1))/* 94: 상영관은 .926 만 — qa78Tick 과 같은 배율(로비 tk 를 섞어 말풍선이 이름표와 어긋났음) *//* 12/13: 이름표 거리 배율(QA260 tk) · 상영관 배율까지 — 말풍선이 이름표를 덮지 않게 */:tg.scale.y*ps/(td*tf)*H,tp=(tg.userData.pad||[0,0])[1];sx=(V3.x+1)/2*W;by=(1-V3.y)/2*H-(1-tg.center.y)*th+tp*th-cineBubGap()/* 12/13 서인님: 이름표 ↔ 말풍선 간격 = 토큰 --cine-speech-nameplate-gap */}else{const ht=(u.ht!=null?u.ht:(o.userData&&o.userData.headTop))||2.1;V1.set(0,ht,0);o.localToWorld(V1);V1.project(C);if(V1.z>1){hide();return}sx=(V1.x+1)/2*W;by=(1-V1.y)/2*H-cineBubGap()}
  if(sx<-200||sx>W+200||by<-50||by>H+400){hide();return}
  if(!mineOrTalk){const now=performance.now();if(!u.occAt||now-u.occAt>250){u.occAt=now;o.getWorldPosition(OV);OV.y+=1.6;const d=OV.clone().sub(cam),len=d.length();ORC.set(cam,d.normalize());ORC.far=Math.max(.1,len-.4);u.occ=ORC.intersectObjects(occList(),false).length>0}if(u.occ){hide();return}}
  const M_=bubMotion(),now=performance.now();let f=1,op=1;if(!M_.rm){if(u.dying){const q=M_.outE(Math.min(1,(now-u.dying)/M_.outD));op=1-q;f=1-(1-M_.outS)*q}else if(u.born){const q=(now-u.born)/M_.inD;if(q<0){op=0;f=M_.inS}else if(q<1){const e=M_.inE(q);op=e;f=M_.inS+(1-M_.inS)*e}}}
  /* 12/13 피클: 화면 가장자리 NPC 말풍선이 밖으로 잘리지 않게 좌우 여백 8 안으로(폭은 0.5초마다만 잼) */{const n_=performance.now();if(!u.bwAt||n_-u.bwAt>500){u.bwAt=n_;u.bw=el.offsetWidth||0}const hw=(u.bw||0)/2+8;if(hw*2<W)sx=Math.min(W-hw,Math.max(hw,sx))}
  el.style.transform='translate3d('+sx.toFixed(1)+'px,'+by.toFixed(1)+'px,0) translate(-50%,-100%) scale('+f.toFixed(3)+')';el.style.opacity=String(op);if(el.style.visibility!=='visible')el.style.visibility='visible';el.style.zIndex=String(2000-Math.round(cam.distanceTo(o.getWorldPosition(V2))*10))}
function tick(){try{if(typeof C==='undefined'||!C)return;const H=innerHeight,W=innerWidth,tf=2*Math.tan(C.fov*Math.PI/360),cam=C.position,dMe=me?cam.distanceTo(me.getWorldPosition(V3)):1e9,L=[];
  BUBS.forEach(s=>{if(!s.parent){if(s.userData.dom)s.userData.dom.remove();BUBS.delete(s);return}const o=s.parent,u=s.userData;if(u.dom){domBub(s,o,u,cam,dMe,H,W,tf);return}if(u.s0==null){u.s0=[s.scale.x,s.scale.y];u.cy0=s.center.y}
   if(o!==me&&me&&!(typeof ACTOR_SESSION!=='undefined'&&ACTOR_SESSION&&ACTOR_SESSION.target===o)/* 사용성 143 · 165: 지금 대화 중인 상대의 말풍선은 카메라 쪽에 있어도 항상 보임 */&&cam.distanceTo(o.getWorldPosition(V2))<dMe-.6){s.visible=false;return}/* 내 앞(카메라와 나 사이)을 지나는 아바타의 말풍선은 숨김 */
   s.getWorldPosition(V1);const d=cam.distanceTo(V1);V2.copy(V1).project(C);if(V2.z>1||d<.05){s.visible=false;return}s.visible=true;
   const ps=o.getWorldScale(WS).y||1;let hpx;if(!u.px){const h0=u.s0[1]*ps,cap=(s.material.map&&s.material.map.image?s.material.map.image.height:120)*.62,raw=h0/(d*tf)*H;let k=raw>cap?cap/raw:1;{const M_=bubMotion(),now=performance.now();let f=1,op=1;if(!M_.rm){if(u.dying){const q=M_.outE(Math.min(1,(now-u.dying)/M_.outD));op=1-q;f=1-(1-M_.outS)*q}else if(u.born){const q=(now-u.born)/M_.inD;if(q<0){op=0;f=M_.inS}else if(q<1){const e=M_.inE(q);op=e;f=M_.inS+(1-M_.inS)*e}}}s.material.opacity=op;k*=f/* 칸반 92: 크기는 아래 가운데 기준 — 아래 정렬은 이 값(hpx)으로 다시 맞춤 */}s.scale.set(u.s0[0]*k,u.s0[1]*k,1);hpx=raw*k/* 실제로 보이는 높이(상한 · 모션 반영) */;{const ht=o.userData&&o.userData.headTop;s.position.y=(ht!=null?ht+6*d*tf/H/ps:2.6)+s.scale.y/2}/* QA214: 줄어든 만큼 아래를 머리 위에 붙임 · QA409: 이름표 없는 인물은 머리·모자 꼭대기 6px 위 */}else hpx=s.scale.y*ps/(d*tf)*H;
   const wpx=hpx*(s.scale.x/(s.scale.y||1)),sx=(V2.x+1)/2*W,sy=(1-V2.y)/2*H;let base=0;try{const tg=o.getObjectByName('avatar-tag');if(tg&&tg.visible){tg.getWorldPosition(V3);const td=cam.distanceTo(V3);V3.project(C);const tsy=(1-V3.y)/2*H,th=tg.userData.px?tg.userData.px[1]:tg.scale.y*ps/(td*tf)*H,tp=(tg.userData.pad||[0,0])[1],tTop=tsy-(1-tg.center.y)*th+tp*th/* 칸반 89: 그림자 여백 말고 본체 위 */;base=(sy+u.cy0*hpx)-(tTop-4)}}catch(e){}/* QA214: 말풍선 아래를 이름표 바로 위에 붙임(앉은 사람·작아진 말풍선이 공중에 뜨지 않게) */base-=((u.pad||[0,0])[1])*hpx/* 칸반 89: 말풍선도 본체 아래 기준 */;L.push({s,u,d,hpx,base,x0:sx-wpx/2,x1:sx+wpx/2,top:sy-(1-u.cy0)*hpx,bot:sy+u.cy0*hpx})});
  // Never slide bubbles independently of the speaking avatar. Hide fully offscreen speakers.
  L.sort((a,b)=>a.d-b.d);L.forEach(b=>{const cx=(b.x0+b.x1)/2;b.s.center.x=.5;if(cx<0||cx>W){b.s.visible=false;return}const off=b.base||0;b.s.center.y=b.u.cy0-off/Math.max(1,b.hpx);b.s.renderOrder=2000-Math.round(b.d*10);b.s.updateMatrix();if(b.s.parent)b.s.matrixWorld.multiplyMatrices(b.s.parent.matrixWorld,b.s.matrix)});
 }catch(e){}}
(function hook(){if(typeof S==='undefined'||!S){setTimeout(hook,200);return}const o=S.onBeforeRender;S.onBeforeRender=function(r,sc,cam){try{o&&o.apply(this,arguments)}catch(e){}if(typeof C!=='undefined'&&cam===C){tick();cinePlaceNpcPopover()}}})();
const KEY='aic.cards';
let CARDS=null;
const list=()=>{if(CARDS)return CARDS;try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');CARDS=Array.isArray(v)?v.filter(x=>x&&x.n&&typeof x.src==='string'):[]}catch(e){CARDS=[]}return CARDS},save=()=>{try{localStorage.setItem(KEY,JSON.stringify(CARDS))}catch(e){}};
let PR=null;
function portrait(g){if(!PR){PR=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});PR.setSize(360,420,false);PR.setPixelRatio(1)}
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x8a7a6a,.7));const dl=new THREE.DirectionalLight(0xffffff,.37)/* 302(12/16 서인님 「얼굴색 통일」 → 로비 얼굴색 기준): 같은 피부색이 화면마다 다른 조명 때문에 하얗게 보였음 → 로비 얼굴 밝기(실측)에 맞춰 빛 세기만 낮춤 — QA483 중립 흰빛은 유지 */;dl.position.set(1.5,3,4);sc.add(dl);
  const ol=[],cl=[],ud=[];g.traverse(o=>{ud.push([o,o.userData]);o.userData={}});let cg;try{cg=g.clone(true)}finally{ud.forEach(([o,d])=>o.userData=d)}/* userData(서로 참조)는 복제하지 않음 */g.traverse(o=>ol.push(o));cg.traverse(o=>cl.push(o));const rm=[];cg.traverse(o=>{if(o.isSprite||o.isLight)rm.push(o)});rm.forEach(o=>o.parent&&o.parent.remove(o));
  cg.position.set(0,0,0);cg.rotation.set(0,0,0);const s0=cg.scale.x;cg.scale.setScalar(1);sc.add(cg);
  const u=g.userData,arm=u.arms&&u.arms[1]?cl[ol.indexOf(u.arms[1])]:null;try{if(u.seatedLegs){const sl=cl[ol.indexOf(u.seatedLegs)];if(sl)sl.visible=false;(u.legs||[]).forEach(l=>{const c_=cl[ol.indexOf(l)];if(c_){c_.visible=true;c_.rotation.set(0,0,0)}})}}catch(e){}
  cg.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(cg),Hh=bb.max.y-bb.min.y;
  if(arm){arm.rotation.set(-2.45,0,-.18);const sk=new THREE.MeshPhongMaterial({color:0xf0c9a4,shininess:10});[-1,1].forEach(sd=>{const f=new THREE.Mesh(new THREE.CylinderGeometry(.022,.024,.16,8),sk);f.position.set(sd*.03,-.6,0);f.rotation.z=sd*.3;arm.add(f);const tip=new THREE.Mesh(new THREE.SphereGeometry(.023,8,6),sk);tip.position.set(sd*.055,-.675,0);arm.add(tip)})}/* 브이 */
  const hd=u.head?cl[ol.indexOf(u.head)]:null;if(hd)hd.rotation.set(0,0,-.08);
  cg.updateMatrixWorld(true);let ty=bb.min.y+Hh*.8;if(hd){const hp=new THREE.Vector3();hd.getWorldPosition(hp);ty=hp.y+.02}/* 앉은 NPC도 얼굴 기준으로 */const cam=new THREE.PerspectiveCamera(30,360/420,.05,50);cam.position.set(.28,ty+.06,3.1);cam.lookAt(0,ty-.12,0);PR.setClearColor(0x000000,0);PR.render(sc,cam);PR.render(sc,cam)/* 새 화면에서 첫 장이 비는 경우 대비해 한 번 더 */;const url=PR.domElement.toDataURL('image/png');sc.remove(cg);return url}
const INTRO2={'꽃 파는 소녀':'1931년 영화 《시티 라이트》(1931)의 꽃 파는 소녀예요. 장미 한 송이와 꽃다발을 팔고 있어요.','미시즈 퍼재컬리':'매표소의 미시즈 퍼재컬리예요. 오늘의 상영작을 고르고 티켓을 받아 가세요.','미스 모지':'매점 「BUVETTE」의 미스 모지예요. 달콤한 간식과 시원한 리모나드를 준비해 드려요.','알프레도 할아버지':'《시네마 천국》(1988)의 영사기사 알프레도예요. 영화 퀴즈를 풀면 비밀 클럽 이야기를 들려드릴게요.','올드 톰':'지하 아지트의 바텐더 올드 톰이에요. 상영이 끝나면 영화 이야기에 어울리는 한 잔을 내어 드리죠.'}/* QA207: 직원·특별 NPC 자기소개 */,CI=n=>{try{return CHARINFO[n]||INTRO2[n]||''}catch(e){return INTRO2[n]||''}};
function hash(s){let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h}
const JOB={'오딜':'세밀화가'/* QA481 */,'앙드레':'택시 운전사','쥘리에트':'미대생','마르셀':'카페 웨이터','시몬':'서점 주인','가스통':'은퇴한 우체부','이베트':'재즈 가수','앨런':'영화 애호가','셜록 영사기사':'영사기사','마커스 교수':'자칭 음악 교수','세실리아':'식당 종업원','토토':'영사기사 견습생','이자벨':'시네필','매튜':'유학생','프레더 프레데르센':'도시 지배자의 아들','조니 그레이':'기관사','존 심스':'회사원','버드 백스터':'보험회사 직원','프랜 큐벨릭':'엘리베이터 안내원','이브 해링턴':'배우','로레인 베인스':'여고생','수잔 밴스':'상속녀','마리옹 슈타이너':'극장 운영자·배우','테스 맥길':'비서','테리 맬로이':'부두 노동자','샘 스페이드':'사립탐정','조 길리스':'각본가','조지 베일리':'주택대부조합 운영자','릭 블레인':'카페 사장','일사 런드':'레지스탕스 지도자의 아내','앤 공주':'공주','조 브래들리':'신문기자','찰스 포스터 케인':'신문 재벌','홀리 골라이틀리':'뉴욕의 자유인','도로시 게일':'캔자스 소녀','돈 록우드':'영화배우','스칼렛 오하라':'농장주','마리아 폰 트랩':'가정교사','노마 데즈먼드':'무성영화 배우','해리 라임':'암시장 밀매업자','벤자민 브래독':'대학 졸업생','엘렌 리플리':'우주선 항해사','마이클 코를레오네':'가문의 대부','비토 콜레오네':'가문의 대부','트래비스 비클':'야간 택시 기사','스카티 퍼거슨':'전직 형사','마티 맥플라이':'고등학생','필리스 디트릭슨':'주부','레이 킨셀라':'농부','제프리스':'사진기자','쥬느비에브':'우산 가게 점원','귀도':'영화감독','파트리샤':'신문 판매원','앙투안 두아넬':'학생','미스 모지':'매점 직원','미시즈 퍼재컬리':'매표원','영사기사 로베르':'영사기사','올드 톰':'아지트 바텐더','알프레도 할아버지':'은퇴한 영사기사','꽃 파는 소녀':'꽃 장수','장':'르노 공장 사무직','로맹':'로맨티스트','뤼시앵':'철학도','엘로디':'사진학도','카미유':'배우','필리프':'영화 평론가','미셸':'문학 교사','클레르':'출판 교정자','나디아':'병원 직원','앙리':'은퇴한 식자공','에밀 감독':'영화감독','클로에':'시네필','마들렌 할머니':'파리지엔'/* QA239 */,'자닌':'우브뢰즈','미스 콜레트':'카페 직원','맥스':'검표원','노라':'검표원','메이':'검표원','잔느':'검표원','마리':'영화클럽 회원','바스티앙':'영화클럽 회원'/* QA462: 새 인물은 맨 뒤 */};
const QA459FILM={'미시즈 퍼재컬리':'지상에서 가장 작은 쇼','올드 톰':'지상에서 가장 작은 쇼','미스 모지':'마지막 영화관','셜록 영사기사':'셜록 주니어','맥스':'선셋 대로','자닌':'전진 트래블링'/* QA461·462: Travelling avant(1987)의 자닌 — 카드 이름은 자닌, 직업은 우브뢰즈 */};
const CARDNO=Object.keys(JOB);
const cardNo=name=>{const i=CARDNO.indexOf(name);return i>=0?i+1:CARDNO.length+1+hash(name)%900};
const CARDBG=['#d57254','#e0a458','#7fa88f','#5f8fb3','#c98bb0','#b8b25c','#8e7cc3','#4fa3a5','#e38b6f','#9ab06b','#c75b6b','#6f9fd8'];
let cardFonts=null;
const loadCardFonts=()=>cardFonts||(cardFonts=(async()=>{try{if(!document.getElementById('qa242font')){const l=document.createElement('link');l.id='qa242font';l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css';document.head.appendChild(l);const l2=document.createElement('link');l2.rel='stylesheet';l2.href='https://fonts.googleapis.com/css2?family=Inter:ital,wght@1,800&display=swap';document.head.appendChild(l2)}
   await Promise.race([Promise.all([document.fonts.load('700 40px Pretendard','가나다'),document.fonts.load('500 30px Pretendard','가나다'),document.fonts.load('italic 800 46px Inter','F01')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}})());
function compose(name,por,no,place,kind,opt){opt=opt||{};return (async()=>{await loadCardFonts();return new Promise((res,reject)=>{try{const S2=2,W=370*S2,H=520*S2,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  c.fillStyle='#ffffff';c.fillRect(0,0,W,H);/* 둥근 모서리(24)는 화면(CSS)에서 */
  const info=opt.rows?'':CI(name),fm=QA459FILM[name]||(info.match(/[《〈]([^》〉]+)[》〉]/)||[])[1]||'';const PX=21*S2,PW=328*S2,PR_=PX+PW,KR="Pretendard,'Noto Sans KR',sans-serif";
  const ls=(v)=>{try{c.letterSpacing=v}catch(e){}};
  /* 헤더: 번호(F01) · 이름 · 희귀도 */c.textBaseline='top';c.fillStyle='#0f0f0f';c.font=`italic 700 ${22*S2}px Inter,'Helvetica Neue',Arial,sans-serif`/* 12/22 04:31 서인님: 카드 번호 1px 작게 · 한 단계 얇게(800→700) — 화면 글자 토큰과 같은 값 */;ls(`${-.5*S2}px`);const pre=opt.pre||{FILM:'F',PARIS:'P',STAFF:'S'}[kind]||'P',ns=pre+String(opt.no||cardNo(name)).padStart(2,'0')/* QA255: 아이템 카드는 I + 아이템 번호 */;c.fillText(ns,PX,20*S2);const nx=PX+c.measureText(ns).width+10*S2;
  c.fillStyle='#121212';c.font=`700 ${20*S2}px ${KR}`;ls(`${-.4*S2}px`);c.fillText(name,nx,22*S2,PR_-nx-70*S2);
  const n=(window.QA305STAR||{})[name]||hash(name)%3+1,stars=opt.noStars?'':'☆'.repeat(Math.max(0,3-n))+'★'.repeat(n)/* 12/22: 발견 카드는 별 없음 *//* QA305: 특별 카드는 별 4개 */;c.fillStyle='#161616';c.font=`500 ${18*S2}px ${KR}`/* QA243: 1px 크게 */;ls(`${.5*S2}px`)/* 별 사이 간격 좁게 */;c.textAlign='right';c.fillText(stars,PR_,22*S2);c.textAlign='left';ls('0px');
  /* 사진: 랜덤 색 배경 + 가운데 전신 */const py=60*S2,ph=343.2*S2;c.fillStyle=CARDBG[hash(name)%CARDBG.length]/* QA282: 같은 인물·아이템은 늘 같은 카드 색 */;c.fillRect(PX,py,PW,ph);
  const rows=opt.rows||[['직업',JOB[name]||(kind==='STAFF'?'극장 직원':'관객')],['출연',fm||(kind==='STAFF'?'씨네 랑데뷰 식구':'씨네 랑데뷰 단골')],['만남',(()=>{const d=new Date();return d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0')})()+' · '+(place||'씨네 랑데뷰 로비')]];
  const fin=()=>{let y=415.2*S2;c.textBaseline='middle';rows.forEach(([a,b])=>{c.fillStyle='#484848';c.fillRect(PX,y,PW,1*S2);c.fillStyle='#161616';c.font=`500 ${15*S2}px ${KR}`;c.fillText(a,PX,y+13.3*S2);c.textAlign='right';c.fillText(b,PR_,y+13.3*S2,PW-60*S2);c.textAlign='left';y+=26.6*S2});c.fillStyle='#484848';c.fillRect(PX,y,PW,1*S2);res(cv.toDataURL('image/jpeg',.9))};
  const im=new Image();im.onload=()=>{const pad=opt.fill?0:.06/* 12/22 03:27 서인님: 영화 포스터는 외곽 여백 없이 그림 칸을 꽉 채움 */,aw=PW*(1-2*pad),ah=ph*(1-2*pad),r=opt.fill?Math.max(aw/im.width,ah/im.height):Math.min(aw/im.width,ah/im.height),w=im.width*r,h=im.height*r;c.save();c.beginPath();c.rect(PX,py,PW,ph);c.clip();c.drawImage(im,PX+(PW-w)/2,py+(ph-h)/2,w,h);c.restore();fin()};im.onerror=()=>{try{fin()}catch(e){reject(e)}};if(por)im.src=por;else fin()}catch(e){reject(e)}})})()}
window.qa194Portrait=portrait;
window.qa255Compose=compose;
window.qa255Cards={list,save};
window.cineCardMeta=x=>{try{if(!x||!x.n)return null;const nm=x.n,sn=(window.QA305STAR||{})[nm]||hash(nm)%3+1,stars='☆'.repeat(Math.max(0,3-sn))+'★'.repeat(sn);
  if(x.film){const fm=window.cineFilmMeta&&cineFilmMeta(nm,x.from);return fm?{code:fm.code,name:nm,stars,rows:fm.rows}:null}
  const st=/영사기사|직원|우브뢰즈|자닌|모지|퍼재컬리/.test(nm),kind_=st?'STAFF':/[〈《][^〉》]+[〉》]\s*\(\d{4}\)/.test(CI(nm))&&!/^(미시즈|미스 모지|올드 톰)/.test(nm)?'FILM':'PARIS';
  const fm=QA459FILM[nm]||(CI(nm).match(/[《〈]([^》〉]+)[》〉]/)||[])[1]||'',d=new Date(x.t||Date.now()),ds=d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0');
  return {code:({FILM:'F',PARIS:'P',STAFF:'S'}[kind_])+String(x.no||cardNo(nm)).padStart(2,'0'),name:nm,stars,rows:[['직업',JOB[nm]||(kind_==='STAFF'?'극장 직원':'관객')],['출연',fm||(kind_==='STAFF'?'씨네 랑데뷰 식구':'씨네 랑데뷰 단골')],['만남',ds+' · '+(x.place||'씨네 랑데뷰 로비')]]}}catch(e){return null}};
})();
(function(){
const seat=()=>me&&me.userData.seat&&me.userData.seat.kind==='cine'?me.userData.seat:null;
A.qa219play=()=>{const sp=seat();if(!sp){toast('먼저 원하는 자리에 앉아 주세요');return}if(curSp)return;try{CinemaAudio.unlock()}catch(e){}try{const e_=$('qa171end');if(e_)e_.remove()}catch(e){}releaseSeatCamera();CUSE=false;openCine(sp);hudUpd()};
A.qa219stop=()=>{if(!curSp)return;try{const e_=$('qa171end');if(e_)e_.remove()}catch(e){}A.cstand();hudUpd()};
(function(){window.QA234CT=window.QA234CT||{};const _play=A.qa219play,_stop=A.qa219stop,_cs=A.cstand;
 const clear=()=>{const q=window.QA234SEQ;if(q)q.t.forEach(clearInterval);window.QA234SEQ=null};
 A.qa219play=()=>{const sp=me&&me.userData.seat&&me.userData.seat.kind==='cine'?me.userData.seat:null;if(!sp){_play();return}if(curSp||window.QA234SEQ)return;window.QA236FO=null;try{CinemaAudio.unlock()}catch(e){}try{const e_=$('qa171end');if(e_)e_.remove()}catch(e){}
  const h=sp.hall,Q={hall:h,t:[]};window.QA234SEQ=Q;hudUpd();
  /* QA236 → 12/22 02:27 서인님: 커튼 열림과 소등을 동시에(각 3초) → 둘 다 끝나면 바로 상영(랑데뷰 뉴스 카드 → 뉴스 → 영화). 2초 정적 · 노이즈 페이드아웃 삭제 */window.CINE_FIN=0;window.CINE183DARK=h;window.QA236FO=performance.now()-1000/* 커튼 뒤 스크린 지지직(노이즈)도 처음부터 검게 */;QA234CT[h]=1;const t0=performance.now();let tq=0;const iv=setInterval(()=>{if(window.QA234SEQ!==Q){clearInterval(iv);return}const el=performance.now()-t0;let k=1;try{k=QA230CUR[h]()}catch(e){}
   if(!Q.dark&&(k>=.97||el>9000)){Q.dark=true;Q.td=performance.now()}let lf=0;try{lf=HLF}catch(e){}
   if(Q.dark&&!tq&&(lf<.06||performance.now()-Q.td>6000))tq=performance.now();
   if(tq){clearInterval(iv);window.QA234SEQ=null;_play()}},100);Q.t.push(iv)};
 const mark=()=>{try{if(curSp&&!CINE_DONE){const o=curS(curSp.hall);if(o&&o.film&&!o.idle)window.QA234OFF={h:curSp.hall,f:o.film.id,e:Math.max(0,nowS()-o.start)}}else window.QA234OFF=null}catch(e){}};
 A.qa219stop=(...a)=>{window.QA236FO=null;if(window.QA234SEQ){clear();QA234CT={};hudUpd();return}mark();QA234CT={};return _stop(...a)};
 A.cstand=(...a)=>{clear();window.QA236FO=null;if(CINE_DONE)window.QA234OFF=null;else if(!window.QA234OFF)mark();QA234CT={};return _cs(...a)};
})();
(function(){const _st=A.qa219stop,_pl=A.qa219play,_cs=A.cstand,_sy=window.syncCine;
 const vid=on=>{/* QA474: 상영 전 영상(뉴스릴 등)도 함께 멈춤·이어 재생 */try{document.querySelectorAll('#qa110pre video').forEach(v=>{on?v.play().catch(()=>{/* 12/12 칸반 26: 이어보기 때 소리 있는 재생이 막히면 소리 없이라도 멈춘 곳부터 이어 재생(상영 전 영상이 멈춘 채 본편으로 못 넘어가던 것) */v.muted=true;v.play().catch(()=>{})}):v.pause()})}catch(e){}try{document.querySelectorAll('#qa110pre iframe').forEach(f=>{f.__ytPause&&f.__ytPause(!on)})}catch(e){}try{if(curSc&&curSc.film&&curSc.film.src){on?vf.play().catch(()=>{vf.muted=true;vf.play().catch(()=>{})}):vf.pause()}else if(typeof yt!=='undefined'&&yt){on?yt.playVideo():yt.pauseVideo()}}catch(e){}};
 A.qa219stop=(...a)=>{if(curSp&&curSc&&!CINE_DONE&&!window.QA234SEQ){if(!window.QA421P){window.QA421P={t:nowS()};vid(false)}hudUpd();return}return _st(...a)};
 A.qa219play=(...a)=>{const P=window.QA421P;if(P&&curSp){window.QA421P=null;const dp=Math.max(0,nowS()-P.t);[ODS[curSp.hall],curSc].forEach(o=>{if(o&&!o.__qa421){o.__qa421=1;o.start+=dp;o.end+=dp;setTimeout(()=>{delete o.__qa421},0)}});try{if(dp>0&&ytWant&&ytWant.start!=null)ytWant.start+=dp}catch(e){}/* 12/11 칸반 26 */vid(true);hudUpd();return}return _pl(...a)};
 A.cstand=(...a)=>{window.QA421P=null;return _cs(...a)};
 if(typeof syncCine==='function'){const _s=syncCine;syncCine=function(){if(window.QA421P)return;return _s.apply(this,arguments)}}
})();
let LZ='',SN=0;
(function tick(){requestAnimationFrame(tick);try{const z=me?curZone(me):'';if(z!==LZ){const was=LZ;LZ=z;if(z[0]==='H'){SN=6;snapCam=true}else if(was[0]==='H'){window.QA234OFF=null;window.QA234CT={};/* QA231: 상영관에서 나갈 때 화각·렌즈 시프트가 천천히 풀리며 화면이 줄어드는 듯 보이던 것 — 즉시 원래대로 */window.QA173ON=0;window.QA231LEAVE=1;C.fov=C.aspect<1?74:65;C.updateProjectionMatrix();snapCam=true}}document.body.classList.toggle('qa220h',!!(me&&curZone(me)[0]==='H'));if(SN>0&&window.FOVT){SN--;C.fov=FOVT;C.updateProjectionMatrix();window.QA219SNAP=3}}catch(e){}})();
})();
(function(){const _ob=A.obuy;
 A.obuy=(...a)=>{if(ORD&&ORD.v==='ouv'&&me&&curZone(me)[0]==='H'){const items=[];Object.entries(ORD.q).forEach(([k,q])=>{for(let i=0;i<q;i++)items.push(k)});if(!items.length)return;items.forEach(k=>HELD.push({k}));QA88_N=HELD.length;ORD=null;closePanel();refreshMe();hudUpd();try{toast('간식을 받았어요. 독바 「간식」에서 골라 드세요.')}catch(e){}/* 12/22 02:47 서인님: 산 간식은 독바 「간식」 창에 — 옛 간식 고르기 창 열지 않음 */return}return _ob(...a)}})();
(function(){const legs=(u,ph)=>{const L=u.userData.legs;if(L)L.forEach((l,i)=>l.rotation.x=ph==null?0:Math.sin(ph+(i?Math.PI:0))*.45)};
 const walk=(O,pts,done)=>{const u=O.u;let i=0,ph=0,last=performance.now();(function st(){if(i>=pts.length){legs(u,null);done&&done();return}requestAnimationFrame(st);const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;const t=pts[i],dx=t[0]-u.position.x,dz=t[1]-u.position.z,d=Math.hypot(dx,dz),sp=3.2*dt;
   if(d<=sp){u.position.x=t[0];u.position.z=t[1];u.position.y=t[2];i++;return}u.position.x+=dx/d*sp;u.position.z+=dz/d*sp;u.position.y+=(t[2]-u.position.y)*Math.min(1,dt*8);u.rotation.y=Math.atan2(dx,dz);ph+=dt*9;legs(u,ph)})()};
 const fl=O=>O.base+HRZ,front=-15.25;
 /* 12/22 02:47 서인님 「안내원이 전등이랑 간식 바구니를 들고 내 자리로 — 누른 사람에게만(트리 점등처럼)」: 안내원 · 소품은 내 화면에만 있는 것(다른 유저에게 보내지 않음).
    오른손 = 놋쇠 손전등(앞쪽으로 따뜻한 빛) · 왼손 = 등나무 간식 바구니(안내원 메뉴 간식이 담김). 돌아가면 내려놓음 */
 const props=(O,on)=>{const u=O.u;if(O.pg){u.remove(O.pg);O.pg=null}if(u.userData.arms)u.userData.arms.forEach(a=>{a.rotation.x=0});if(!on)return;const g=new THREE.Group();g.name='usher-props';const k=1/(u.scale.x||1);g.scale.setScalar(k*.9);
  const BR=new THREE.MeshLambertMaterial({color:0xb08a3a,emissive:0x2a1d06}),WK=new THREE.MeshLambertMaterial({color:0x9a6b3c,emissive:0x1a0f06}),LN=new THREE.MeshBasicMaterial({color:0xfff1c8});
  const lamp=new THREE.Group();lamp.position.set(-.34,.98,.34);const body=new THREE.Mesh(new THREE.CylinderGeometry(.045,.04,.26,12),BR);body.rotation.x=Math.PI/2;lamp.add(body);const head=new THREE.Mesh(new THREE.CylinderGeometry(.07,.05,.08,14),BR);head.rotation.x=Math.PI/2;head.position.z=.16;lamp.add(head);const lens=new THREE.Mesh(new THREE.CircleGeometry(.058,16),LN);lens.position.z=.201;lamp.add(lens);
  const L=new THREE.SpotLight(0xffd9a0,1.4,6,.5,.6,1.5);L.position.set(0,0,.2);L.target.position.set(0,-1.1,2.4);lamp.add(L,L.target);g.add(lamp);
  const bk=new THREE.Group();bk.position.set(.36,.9,.3);const base_=new THREE.Mesh(new THREE.BoxGeometry(.42,.16,.28),WK);bk.add(base_);const hd=new THREE.Mesh(new THREE.TorusGeometry(.17,.012,6,16,Math.PI),WK);hd.position.y=.08;bk.add(hd);
  try{(MENU.ouv||[]).slice(0,4).forEach((it,i)=>{const m=itemMesh(it);m.scale.multiplyScalar(.55);m.position.set(-.14+i*.095,.1,0);bk.add(m)})}catch(e){}g.add(bk);
  u.add(g);O.pg=g;if(u.userData.arms){u.userData.arms[0].rotation.x=-.85;u.userData.arms[1].rotation.x=-.85}};
 A.usherCall=()=>{const z_=me&&curZone(me);if(!z_||z_[0]!=='H'){toast('상영관 안에서 부를 수 있어요');return}try{if(curSp&&!CINE_DONE&&!window.QA421P)A.qa219stop()}catch(e){}/* 영화 잠시멈춤 */setTimeout(()=>{try{A.qa230buy()}catch(e){}},120)};
 const come=()=>{if(!snackPurchaseGuard('ouv'))return;const z_=me&&curZone(me);if(!z_||z_[0]!=='H')return;const id=+z_[1],O=window.QA230OUV&&QA230OUV[id];if(!O)return;if(O.busy){if(O.here)opanel('ouv');return}O.busy=true;O.here=false;
  const sp=me.userData.seat,mx=sp?sp.x:me.position.x,mz=sp?sp.z:me.position.z,sg=mx<O.cx?-1:1,ax=O.cx+sg*.18/* QA284: 가운데 복도 한가운데로 — 통로쪽 좌석을 스치지 않게 */,tz=Math.max(front+.6,mz);
  const path=[[O.hx+.5,front,fl(O)],[ax,front,fl(O)],[ax,tz,fl(O)]];O.back=path.slice(0,-1).reverse().concat([[O.hx,O.hz,O.hy]]);
  try{say(O.u,'간식 갖다 드릴게요!',2.5)}catch(e){}
  props(O,true);walk(O,path,()=>{O.here=true;O.u.rotation.y=Math.atan2(mx-O.u.position.x,mz-O.u.position.z);VEN.ouv.pt={x:me.position.x,z:me.position.z,zone:'H'+id};VEN.ouv.ct=[O.u.position.x,fl(O)+1.05,O.u.position.z];VSTAFF.ouv=O.u;try{say(O.u,'간식을 구매하시겠어요?',4)}catch(e){}opanel('ouv');
   const wt=setInterval(()=>{const pn=$('pn'),open=pn&&!pn.hidden&&pn.dataset.k==='ouv',ord=typeof ORD!=='undefined'&&ORD&&ORD.v==='ouv';if(open||ord)return;clearInterval(wt);setTimeout(()=>{O.here=false;walk(O,O.back,()=>{props(O,false);O.u.rotation.y=Math.atan2(.8,1);O.busy=false;VEN.ouv.pt={x:O.hx+.9,z:-15.2,zone:'H'+id};VEN.ouv.ct=[O.hx+.45,O.hy+1.05,O.hz+.3]})},1500)},700)})};
 A.qa230buy=()=>{if(!snackPurchaseGuard('ouv'))return;come()};
})();
(function(){
const met=n=>{try{const L=JSON.parse(localStorage.getItem('aic.greeted'))||[];if(!L.includes(n)){L.push(n);localStorage.setItem('aic.greeted',JSON.stringify(L))}}catch(e){}};
const T=()=>ACTOR_SESSION&&ACTOR_SESSION.target;
const reMenu=g=>setTimeout(()=>{if(ACTOR_SESSION&&ACTOR_SESSION.target===g)showActorMenu(g,true)},50);
const chatLine=g=>{if(g.userData.marieQuest&&window.CineMarie){const mt=CineMarie.line();if(mt)return {t:mt}}if(g.userData.snobNpc&&window.CineSnob)return {t:CineSnob.line()};/* 12/13: 바스티앙(아는 척 반말) *//* 12/13: 마리(십자말) 대사 */const n=g.userData.displayName,z=String(curZone(g));if(z[0]==='H'&&typeof hallLine==='function')return {t:hallLine(g)};const q=typeof QA18_GIFT!=='undefined'&&QA18_GIFT[n],r=Math.random(),pk=P=>P[Math.random()*P.length|0];
  if(q&&q[1]&&r<.2)return {t:q[1],kind:'힌트'};{const F_=typeof QA408TALK!=='undefined'&&QA408TALK[n];if(F_&&r<.36)return {t:pk(F_)}}/* QA408: 패션 이야기 */if(r<.45)return {t:pk(Math.random()<.4?OWNER_RUMORS:ODD_RUMORS),kind:'소문'};if(r<.6)return {t:pk(RUMORS),kind:'힌트'};
  /* 자기 캐릭터다운 이야기(자기소개 문장은 빼고) */let info='';try{info=CHARINFO[n]||''}catch(e){}const own=(typeof npcLines==='function'?npcLines(n):[]).filter(l=>l&&!(info&&(info.includes(l)||l.includes(info.slice(0,14)))));if(own.length&&r<.88)return {t:pk(own)};return {t:pk(THEATER_INFO),kind:'안내'}};
Object.assign(A,{
  actorHello:()=>{const g=T();if(!g)return;/* 12/11 칸반 68(서인님 22:56): 팝오버에서 고른 말을 내 캐릭터가 말풍선으로 다시 말하지 않는다 */met(g.userData.displayName);setTimeout(()=>{if(g.visible)npcCard(g,g.userData.displayName)},900);reMenu(g)},
  actorBuyH1:()=>{/* 294: 1관 티켓 구매하기 = 매표소 창의 1관 버튼과 같은 동작(구매 → 「티켓이 준비됐어요」 오버레이, 이미 있으면 그 티켓) */dismissActor();try{const hl=CFG.HALLS.find(h=>h.id===1);const sc=hallSC(hl);SC[sc.id]=sc;const w=document.createElement('div');w.innerHTML=bkHTML(hl,sc);const b=w.querySelector('button[data-a]');if(b&&A[b.dataset.a])A[b.dataset.a]({...b.dataset});else openPanel('booth')}catch(e){openPanel('booth')}},
  actorTT:()=>{/* 294: 상영표 보기 = 독바 「상영작」 */dismissActor();try{A.tt()}catch(e){}},
  actorTicket:()=>{const g=T();if(!g)return;const hid=g.userData.ticketHall,t=nowS(),tk=TK.find(k=>k.hall===hid&&k.end>t&&t>=k.start-CFG.EARLY)||TK.find(k=>k.hall===hid&&k.end>t);dismissActor();if(tk)qa24Enter(tk,{staff:1})/* 198: 펀칭 오버레이 → 0.5초 뒤 자동 입장(182) */},
  actorGreet:()=>{/* 306(12/16 07:52 서인님): 내가 먼저 인사 → NPC 도 인사 → 버튼이 「대화하기」로 */const g=T();if(!g||g.userData.qaMorePending)return;g.userData.qaMorePending=true;const menu=$('actorMenu');const mb=menu&&menu.querySelector('[data-a="actorGreet"]');if(mb){mb.disabled=true;mb.setAttribute('aria-disabled','true')}sayB(me,qaGreet(g),2.8);const ses_=ACTOR_SESSION;setTimeout(()=>{if(T()!==g||ACTOR_SESSION!==ses_||!g.visible){g.userData.qaMorePending=false;return}g.userData.qaGreeted=1;try{met(g.userData.displayName)}catch(e){}sayB(g,['안녕하세요! 반가워요.','네, 안녕하세요!','반가워요! 어서 와요.','안녕하세요, 좋은 하루예요.'][Math.floor(Math.random()*4)],2.8);try{g.userData.hop=.4}catch(e){}setTimeout(()=>{g.userData.qaMorePending=false;if(T()===g&&ACTOR_SESSION===ses_)reMenu(g)},1200)},2000)},
  actorChat:()=>{const g=T();if(!g||g.userData.qaMorePending)return;const first=!(ACTOR_SESSION&&g.userData.qaTalkedSes===ACTOR_SESSION);g.userData.qaTalkedSes=ACTOR_SESSION;g.userData.qaMorePending=true;/* 12/12 서인님: 팝오버는 그대로 두고(다른 줄 유지) 「더 들려주세요」만 NPC 대답 동안 잠시 비활성 */const menu=$('actorMenu');const mb=menu&&menu.querySelector('[data-a="actorChat"]');if(mb){mb.disabled=true;mb.setAttribute('aria-disabled','true')}/* 12/12 서인님: 「대화하기」를 누르면 내가 먼저 친분도에 맞는 인사 · 안부를 건네고 NPC 가 대답 */if(first){/* 12/13 서인님: 대화하기를 누르면 조금 더 가까이(1.2m) 다가가고 카메라가 두 사람을 가운데로 줌인 */try{const ddx=g.position.x-me.position.x,ddz=g.position.z-me.position.z,dd=Math.hypot(ddx,ddz);if(dd>1.5&&!me.userData.seat&&!g.userData.remote){const f=(dd-1.2)/dd,tx=me.position.x+ddx*f,tz=me.position.z+ddz*f;if(zoneOf(tx,tz,me.userData.lvl||0)===curZone(me)&&!(typeof blocked==='function'&&blocked(tx,tz,me.userData.lvl||0)))walkTo(me,tx,tz,curZone(me),{after:()=>{me.rotation.y=Math.atan2(g.position.x-me.position.x,g.position.z-me.position.z)}})}}catch(e){}sayB(me,g.userData.qaGreeted?['어떤 분인지 궁금해요.','이야기 나눠도 될까요?','여기엔 어떻게 오셨어요?'][Math.floor(Math.random()*3)]:qaGreet(g),2.8)/* 306: 인사는 「인사하기」에서 했으므로 여기서는 짧게 말을 건넴 */;/* 12/13 서인님: 대화하기 첫 대답 = NPC 자기소개(눌렀을 때 하던 소개를 여기로) · 칸반 91: 내 인사를 2초 읽게 한 뒤 */const ses_=ACTOR_SESSION;setTimeout(()=>{if(T()!==g||ACTOR_SESSION!==ses_||!g.visible){g.userData.qaMorePending=false;return}npcCard(g,g.userData.displayName);try{window.QA50AFF&&QA50AFF.add(g,'talk')}catch(e){}setTimeout(()=>{g.userData.qaMorePending=false;if(T()===g&&ACTOR_SESSION===ses_)reMenu(g)},1200)},2000)}else{/* 12/13 서인님: 「더 들려주세요」 때 내 캐릭터가 아무 말 없이 기다리면 어색함 — 짧게 되묻고 NPC 가 이어 말함 */const ask=['더 들려주세요.','그래서요? 그다음은요?','와, 정말요?','재밌네요!','그랬군요.','저도 그 기분 알 것 같아요.','오, 처음 듣는 얘기예요.','그 얘기 더 궁금해요.','하하, 그럴 수 있죠.','멋지네요.'];/* 12/13 서인님: 「대화 이어가기」 = 내 캐릭터의 기본 리액션 대사(「더 들려주세요」 포함) 후 NPC 가 이어 말함 */sayB(me,ask[Math.floor(Math.random()*ask.length)],2.4);tell(g,'더 들려주세요',1500/* 313(12/16 08:49 서인님): 1.7초 → 0.5초 → 323(10:11 서인님 「내 말풍선 1.5초는 보이게」): 1.5초 */)}}});
function qaGreet(g){const n=g.userData.displayName;let p=0,st=0;try{p=QA50AFF.pts(n);st=QA50AFF.stage(p)}catch(e){}const L=p<=0?['안녕하세요, 처음 뵙네요.','안녕하세요! 여기 자주 오세요?','안녕하세요, 오늘 처음 인사드려요.']:st===0?['안녕하세요, 또 뵙네요.','오늘도 오셨네요, 반가워요.','안녕하세요! 오늘 상영작 보러 오셨어요?']:st===1?['잘 지내셨어요? 오늘 기분은 어때요?','또 만났네요! 요즘 어떻게 지내세요?','반가워요! 지난번 얘기, 계속 생각났어요.']:['오셨네요! 오늘 하루는 어땠어요?','반가워요! 오늘도 영화 얘기 해요.','잘 지냈어요? 보고 싶었어요.'];return L[Math.floor(Math.random()*L.length)]}
function tell(g,mine,delay){const n=g.userData.displayName,more=!!g.userData.qaMorePending,session=ACTOR_SESSION;/* 12/11 칸반 68(서인님 22:56): 팝오버에서 고른 말을 내 캐릭터가 말풍선으로 다시 말하지 않는다 */const own={};setTimeout(()=>{if(!g.visible||(more&&(T()!==g||ACTOR_SESSION!==session))){g.userData.qaMorePending=false;return}if(more&&me.userData.b===own){me.remove(own);me.userData.b=null}const L=chatLine(g),t=L.t,dur=Math.max(6,Math.min(14,t.length/8));sayB(g,t,dur);try{window.QA50AFF&&QA50AFF.add(g,'talk')}catch(e){}/* 12/11 칸반 50: 대화 한 번 = 호감도 +1 */if(more)setTimeout(()=>{g.userData.qaMorePending=false;if(T()===g&&ACTOR_SESSION===session)reMenu(g)},1200)/* 사용성 166: 답이 뜨면 1.2초 뒤 바로 다시 누를 수 있게(말풍선이 다 사라질 때까지 6~14초 잠그지 않음) */;},delay||900)}
window.qa421Tell=tell;
Object.assign(A,{
  actorPhoto:()=>{const g=T();if(!g||!me)return;window.QA263_PAIR=g;const ry=[me.rotation.y,g.rotation.y];const face=a=>{a.rotation.y=Math.atan2(C.position.x-a.position.x,C.position.z-a.position.z)};face(me);face(g);setTimeout(()=>{Promise.resolve(qa20Photo()).finally(()=>{window.QA263_PAIR=null;me.rotation.y=ry[0];g.rotation.y=ry[1]})},120)}
 });
const _cc=window.qa194CloseCam;
})();
(function(){
let T=0;
const close=()=>{const e=$('qa266');clearTimeout(T);if(!e)return;e.classList.remove('on');setTimeout(()=>e.remove(),450)};
const sheet=(q,sub,cfg,auto)=>{close();setTimeout(()=>{const e=document.createElement('div');e.id='qa266';e.className='cine-sheet-glass'/* 213 보완(피클 7715658685 P0): 첫 안내 시트 · 영화 뒤 감독 후원 시트도 같은 공통 시트 */;e.setAttribute('role','dialog');e.innerHTML=`<p>${esc(q)}</p>${sub?`<span>${esc(sub)}</span>`:''}<div class="r"><button type="button" data-k="no">아니오</button><button type="button" class="pri" data-k="go">후원하기</button></div>`;
  const stop=ev=>ev.stopPropagation();['pointerdown','pointerup','click','touchstart','touchend'].forEach(t=>e.addEventListener(t,stop));
  e.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;close();if(b.dataset.k==='go')setTimeout(()=>pay(cfg),480)/* 148 · 12/14 서인님: 2단계 — 극장 후원 → 송금하기(후원 방법 단계 생략, choose 는 qa266Choose 로 보존) */});document.body.appendChild(e);requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('on')));if(auto)T=setTimeout(close,auto)},$('qa266')?460:0)};
const okUrl=u=>/^https?:\/\/\S+$/i.test(u||'');
window.qa266Cfg=()=>{const d=store.get('aic.donate')||{},o=typeof d.theater==='string'?{url:d.theater}:Object.assign({},d);return o};
const pop=(html,onk)=>{const e=document.createElement('div');e.id='qa266';e.className='cine-sheet-glass'/* 213: 공통 시트형 유리판(운영 버전 스타일 토큰화) */;e.setAttribute('role','dialog');e.innerHTML=html;const stop=ev=>ev.stopPropagation();['pointerdown','pointerup','click','touchstart','touchend'].forEach(t=>e.addEventListener(t,stop));e.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)onk(b.dataset.k)});document.body.appendChild(e);requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('on')))};
const pay=c=>{const a=(c.acct||'').trim();if(!a&&!okUrl(c.url)){toast('송금 계좌를 준비 중이에요');return}/* 205: 잘못된 계좌를 보여 주지 않음 */pop('<p>송금하기</p>'+(a?`<span class="ac">${esc(a)}</span>`:'')+'<div class="ls">'+(a?'<button type="button" data-k="cp">계좌번호 복사</button>':'')+(okUrl(c.url)?'<button type="button" data-k="go">송금 링크 열기</button>':'')+'<button type="button" data-k="adsoon">광고 보기로 후원하기</button></div><div class="r"><button type="button" data-k="no">닫기</button></div>',k=>{if(k==='adsoon'){toast('준비 중입니다');return}/* 12/14 서인님: 광고 후원은 준비 중 안내만 */if(k==='cp'){const num=(a.match(/[\d-]{6,}/)||[a])[0];try{navigator.clipboard.writeText(num).then(()=>toast('계좌번호를 복사했어요'),()=>toast(num))}catch(x){toast(num)}return}close();if(k==='go'){try{window.open(c.url,'_blank','noopener')}catch(x){}}})};
window.qa266Theater=()=>{const c=qa266Cfg();sheet('이 극장을 계속 운영하기 위해','도움을 주고 싶으시다면, 잠깐이면 되는 방법이 있어요.',c,0)};
})();
(function(){
const share=async()=>{const url=location.origin+location.pathname,title='씨네 랑데부';try{if(navigator.share){await navigator.share({title,url});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(url);toast('링크를 복사했어요')}catch(e){toast(url)}};
window.qa267Share=share
})();
/* QA284: 인트로 뒤 영화 제목 카드 · 1965 뉴스 한글 자막(관리자에서 고칠 수 있음) */
(function(){
 const CSS=document.createElement('style');CSS.textContent=`
#qa284t{position:absolute;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#000;color:#f6e7cc;text-align:center;opacity:0;transition:opacity .9s ease;pointer-events:none;padding:0 24px}
#qa284t b{font:500 clamp(22px,4.4vw,44px)/1.3 'Hahmlet',serif/* 12/26 서인님: 상영관 글씨 = 자막 글꼴 */;letter-spacing:.06em}
#qa284t span{font:400 clamp(12px,1.9vw,16px)/1.5 'Noto Sans KR',sans-serif;color:rgba(246,231,204,.72);letter-spacing:.14em}
#qa284s{position:absolute;left:0;right:0;bottom:7%;z-index:9;display:flex;justify-content:center;pointer-events:none;padding:0 6%}
#qa284s i{font:500 clamp(13px,2.1vw,19px)/1.5 'Hahmlet',serif;font-style:normal;color:#fff;background:rgba(0,0,0,.42);padding:6px 14px;border-radius:8px;text-shadow:0 1px 3px rgba(0,0,0,.9);white-space:pre-line}`;
 document.head.appendChild(CSS);
 const wait_=ms=>new Promise(r=>setTimeout(r,ms));
 const film=()=>{try{const h=(typeof curSp!=='undefined'&&curSp)?curSp.hall:1,o=curS(h);return o&&o.film||null}catch(e){return null}};
 window.qa284Title=async(box,alive,card)=>{try{const f=card||film();/* 12/22 01:54: card = 본편 대신 띄울 제목 카드({title, sub}) — 「랑데뷰 뉴스」 */if(!f||!box)return;const t=document.createElement('div');t.id='qa284t';
  t.innerHTML='<b></b><span></span>';t.querySelector('b').textContent=f.title||'';t.querySelector('span').textContent=(card?card.sub:(f.dir||f.director||''))||'씨네 랑데뷰';
  box.appendChild(t);await wait_(60);t.style.opacity='1';await wait_(2600);if(!alive||alive()){t.style.opacity='0';await wait_(900)}t.remove()}catch(e){}};
 /* 1965 뉴스 자막 */
 const DEF=[[0.3,4.0,'1965년 겨울, 파리.'],[4.2,8.4,'샹젤리제 거리는 오늘도 분주합니다.'],[8.6,12.4,'극장가에는 새 영화가 걸렸습니다.'],[12.6,15.0,'씨네 랑데뷰에서 전해 드렸습니다.']];
 const cues=()=>{try{const o=store.get('aic.newsCue');if(Array.isArray(o)&&o.length)return o}catch(e){}return DEF};
 const attach=v=>{if(v.__qa284||!/news-1979/.test(v.src||''))return;v.__qa284=1;const box=v.parentNode;if(!box)return;
  const w=document.createElement('div');w.id='qa284s';const i=document.createElement('i');w.appendChild(i);box.appendChild(w);const L=cues();
  const tick=()=>{if(!v.isConnected){w.remove();return}requestAnimationFrame(tick);const t=v.currentTime||0,c=L.find(x=>t>=x[0]&&t<=x[1]);const s=c?c[2]:'';if(i.textContent!==s)i.textContent=s;w.style.visibility=s?'visible':'hidden'};tick()};
 new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.tagName==='VIDEO')attach(n);else n.querySelectorAll&&n.querySelectorAll('video').forEach(attach)}))}).observe(document.body,{childList:true,subtree:true});
})();
/* QA287: 간식 사진과 포장지를 실제 디자인 이미지로 교체(매점 메뉴·가방·수첩 미감 수집) */
(function(){const B='../qa95_assets/snack/',K=['glacier','rivoli','bebert','fruitc','lemon']/* QA458: 팝콘 삭제 */;
 const P={},G={};K.forEach(k=>{P[k]=B+k+'_c.webp';G[k]=B+k+'_pkg_c.webp'})/* QA467: 배경 없는 그림으로 통일 */;
 /* Dec 2: recovered existing illustrated menu assets, optimized to 512px WebP. */
 Object.assign(P,{"allonge":"../qa95_assets/snack/notion/allonge.webp","cake":"../qa95_assets/snack/notion/cake.webp","cheese":"../qa95_assets/snack/notion/cheese.webp","chocchaud":"../qa95_assets/snack/notion/chocchaud.webp","cone":"../qa95_assets/snack/notion/cone.webp","creme":"../qa95_assets/snack/notion/creme.webp","croi":"../qa95_assets/snack/notion/croi.webp","crokm":"../qa95_assets/snack/notion/crokm.webp","eclair":"../qa95_assets/snack/notion/eclair.webp","espresso":"../qa95_assets/snack/notion/espresso.webp","liegeois":"../qa95_assets/snack/notion/liegeois.webp","reglisse":"../qa95_assets/snack/notion/reglisse.webp","vinchaud":"../qa95_assets/snack/notion/vinchaud.webp"});const illustrations=B+'notion/';
 for(const k of ['cacahuete','wine','wwine'])P[k]=illustrations+k+'.webp';
 for(const k of ['cone','croi','reglisse'])G[k]=illustrations+k+'_pkg.webp';
 /* 12/03: 캐러멜 막대사탕 — 제품·수집 포장지(패키지 원본은 sucette_pkg_c.webp) */P.sucette=B+'sucette_c.webp';G.sucette=B+'sucette_wrap_c.webp';
 window.QA287SNACK=P;window.QA287PKG=G;
 /* 미리 받아 두면 매점을 열 때 바로 보임 */setTimeout(()=>[...new Set([...Object.values(P),...Object.values(G)])].forEach(u=>{const i=new Image();i.src=u}),4000);
})();
/* QA293: 영화를 보다 브라우저를 벗어나도 중간에 끝나지 않게 — 돌아오면 영상이 멈춘 자리에 상영 시간을 다시 맞춤 */
(function(){let hid=0;
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){hid=Date.now();return}
  const away=(Date.now()-hid)/1000;hid=0;if(!(away>1))return;
  try{if(!curSp||CINE_DONE)return;const h=curSp.hall,s=ODS[h];if(!s)return;
   let vt=null;try{if(typeof vf!=='undefined'&&vf&&vf.dataset&&vf.dataset.src&&!vf.hidden)vt=vf.currentTime}catch(e){}
   try{if(vt==null&&window.yt&&yt.getCurrentTime)vt=yt.getCurrentTime()}catch(e){}
   const dur=Math.max(1,s.end-s.start);
   if(vt!=null&&isFinite(vt)&&vt>=0){s.start=nowS()-vt;s.end=s.start+dur}else{s.start+=away;s.end+=away}
   if(curSc&&curSc!==s&&curSc.id===s.id){curSc.start=s.start;curSc.end=s.end}
   try{if(typeof vf!=='undefined'&&vf&&vf.paused&&vf.dataset&&vf.dataset.src&&!window.QA284PAUSE){const r=vf.play();if(r&&r.catch)r.catch(()=>{})}}catch(e){}
   try{if(window.yt&&yt.getPlayerState&&yt.getPlayerState()===2&&yt.playVideo)yt.playVideo()}catch(e){}
  }catch(e){}});
})();
(function(){
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const eating=()=>{try{return EAT?HELD.indexOf(EAT.it):-1}catch(e){return -1}};
const items=()=>{const out=[];
  try{HELD.forEach((it,i)=>{if(i===eating()||it.slow)return;out.push({t:'held',i,k:it.k,nm:(IT[it.k]||[])[1]||'',img:QA338.cut((window.QA287SNACK||{})[it.k]||''),em:(IT[it.k]||[])[0]||'🎁'})})}catch(e){}
  try{J('aic.keeps',[]).forEach((x,i)=>{if(!(window.boxNoProps&&x.via==='affinity'))out.push({t:'keep',i,nm:x.nm||'',em:'🎁',img:(window.QA336&&QA336.img(x.nm||''))||''})})}catch(e){}
  try{qa255Cards.list().forEach((c,i)=>{if(c&&c.src)out.push({t:'card',i,nm:c.n||'',img:c.src})})}catch(e){}
  try{const A_=window.qa121Api,o=A_&&window.CINE_WRAPS!==false?A_.get():{};Object.keys(o).forEach(id=>{if(!(o[id]>0))return;const [k,vi]=id.split(':');if(!A_.D[k])return;out.push({t:'wrap',id,nm:A_.D[k].nm,img:QA338.cut(A_.draw(k,+vi))})})}catch(e){}
  return out};
window.qa295Items=items;
window.qa295Has=()=>items().length>0;
const THX=['고마워요, 소중히 간직할게요.','어머, 이런 걸 주시다니. 정말 고마워요.','와, 이건 꼭 갖고 싶었어요!','잘 받을게요. 오늘 하루가 좋아졌어요.'];
const close=()=>{const e=$('qa295');if(e)e.remove()};
window.qa295Open=(target,render)=>{if(!target)return;const L=items();if(!L.length&&typeof render!=='function'){toast('선물할 것이 없어요');return}/* 12/11: 줄 것이 없어도 가방 선물 창을 열어 안내 · 구매 버튼을 보여 준다 */
  close();/* G3-3: modern picker consumes this exact snapshot and same gift handler, without legacy DOM. */
  if(typeof render==='function'){let used=false;const choose=i=>{if(used||!Number.isInteger(i)||!L[i])return false;used=true;give(target,L[i]);return true};return render(L,choose)}
  /* 12/11: 옛 선물 창(#qa295) 폴백 삭제 — 선물은 가방 창 선물 모드(U.inv.openGift)로만 연다 */toast('선물할 것이 없어요')};
function give(target,x){
  if(x.t==='held'){if(HELD[x.i]&&eatLeft(HELD[x.i])<1&&!target.userData.remote){const n=target.userData.displayName||'',R=['먹던 건… 마음만 받을게요.','어머, 한 입 남은 걸 주시는 거예요?','허허, 그건 마저 드세요.','음, 저는 새것만 받아요.','반쯤 먹은 건 사양하겠습니다.','그건 끝까지 드셔야죠!'];let hsh=0;for(const ch of n)hsh=(hsh*31+ch.charCodeAt(0))>>>0;try{say(target,R[hsh%R.length])}catch(e){}try{dismissActor()}catch(e){}return}/* QA341 */try{GIFT_TARGET=target;confirmGift(x.i)}catch(e){}return}
  try{if(x.t==='keep'){const K=J('aic.keeps',[]);K.splice(x.i,1);W('aic.keeps',K)}
   else if(x.t==='card'){const C=qa255Cards.list();C.splice(x.i,1);qa255Cards.save()}
   else if(x.t==='wrap'){const A_=window.qa121Api,o=A_.get();o[x.id]=(o[x.id]||1)-1;if(o[x.id]<=0)delete o[x.id];try{localStorage.setItem('aic.wraps',JSON.stringify(o))}catch(e){}}}catch(e){}
  try{say(target,THX[Math.random()*THX.length|0])}catch(e){}
  try{QA50AFF.add(target,'gift')}catch(e){}/* 12/11 칸반 50: 선물 = 호감도 +3, 직접 답례 없음 */try{dismissActor()}catch(e){}
  toast('「'+x.nm+'」을 건넸어요');try{hudUpd()}catch(e){}}
function ret(g,ms){try{const u=g&&g.userData;if(!u||u.remote||!u.displayName||g===me)return;const n=u.displayName,M=J('aic.meet',{}),r=M[n]||(M[n]={days:[],first:Date.now()});if(r.gift)return;if(window.boxNoProps){r.gift=1;W('aic.meet',M);return}/* 12/26 12:57 서인님: 소품 획득 숨김(답례 = gift_tips.js) *//* 12/09: 받았다는 표시(gift)는 수집·버리기를 고른 때에 기록한다. 먼저 기록하면 화면이 뜨기 전에 닫거나 새로고침했을 때 답례품 없이 표시만 남았음. 같은 인물의 답례가 진행 중이면 다시 시작하지 않는다 */const BUSY=window.QA338RET||(window.QA338RET=new Map());if(BUSY.get(n)>Date.now()-60000)return/* 진행 표시는 60초만 유효 — 답례 화면이 다른 화면에 밀려 선택 없이 닫혀도 다음 선물 때 다시 받을 수 있게 */;BUSY.set(n,Date.now());/* 선물한 때의 계정과 지금 계정이 같을 때만 보여 주고 기록한다 — 그 사이 다른 탭에서 계정이 바뀌면 낡은 답례가 다른 계정에 들어가지 않게 */const OWN=()=>{try{return localStorage.getItem('aic.acct')||''}catch(e){return ''}},own0=OWN(),same=()=>OWN()===own0;const pr=qa270Prop(n);const mark=()=>{if(!same()){BUSY.delete(n);return}try{const M2=J('aic.meet',{}),r2=M2[n]||(M2[n]={days:[],first:Date.now()});r2.gift=1;W('aic.meet',M2)}catch(e){}BUSY.delete(n)};setTimeout(()=>{if(!same()){BUSY.delete(n);return}/* 12/11 칸반 50: 답례 대사 대신 관계 단계 리액션(QA50AFF)이 먼저 나온다 */const keep=()=>{/* 저장 직전에 다시 확인: 계정이 바뀌었거나, 그 사이(다른 탭 등) 이미 받은 것으로 기록됐으면 넣지 않는다. false 를 돌려주면 '넣었어요' 토스트도 띄우지 않는다 */if(!same()){BUSY.delete(n);return false}const M1=J('aic.meet',{});if(M1[n]&&M1[n].gift){BUSY.delete(n);return false}const K=J('aic.keeps',[]);K.push({nm:pr,from:n,t:Date.now(),via:'affinity'});W('aic.keeps',K);mark()};/* QA421: 카드와 같은 획득 화면(가방에 넣기 · 버리기) */const jo=c=>{const k=c.charCodeAt(c.length-1)-0xac00;return k>=0&&k<11172&&k%28?'을':'를'};let src='';try{src=window.QA336&&QA336.img(pr)||''}catch(e){}if(window.QA338&&QA338.item)QA338.item(src,'‘'+pr+'’'+jo(pr)+' 획득했어요',{nm:pr,text:(window.QA396STORY||{})[pr]||n+'에게서 받은 '+pr+'.'},keep,mark,n+((c=>{const k=c.charCodeAt(c.length-1)-0xac00;return k>=0&&k<11172&&k%28?'과':'와'})(n))+' 친구가 되어 받았어요'/* 12/11 칸반 50 */);else{keep();try{toast(pr+'을(를) 받았어요')}catch(e){}}},ms||0)}catch(e){}}
{const _gi=giveItem;giveItem=function(i){const t=GIFT_TARGET,n=HELD.length;const before=t&&t.userData.giftEating,r=_gi.apply(this,arguments);if(t&&!t.userData.remote&&t.userData.giftEating&&t.userData.giftEating!==before)try{QA50AFF.add(t,'gift')}catch(e){}/* 12/11 칸반 50: 실제로 건넨 때에만 호감도 +3 */return r}}
window.QA50AFF=(()=>{const TALK=1,GIFT=3,S1=10,S2=20,LAB=['지인','친한 사이','친구'],TIP='선물을 주거나 대화를 나눌수록 호감도가 높아져요.';
  const ok=g=>{const u=g&&g.userData;return !!(u&&!u.remote&&u.displayName&&g!==me)},rec=n=>(J('aic.meet',{})[n])||{},pts=n=>Math.max(0,Number(rec(n).pt)||0),stage=p=>p>=S2?2:p>=S1?1:0;
  const OWN=()=>{try{return localStorage.getItem('aic.acct')||''}catch(e){return ''}},BUSY=new Map();
  const hasCard=n=>{try{return qa255Cards.list().some(x=>x.n===n)}catch(e){return false}};
  const mark1=n=>{try{const M=J('aic.meet',{}),r=M[n]||(M[n]={days:[],first:Date.now()});if(!r.st1){r.st1=1;W('aic.meet',M)}}catch(e){}};
  function check(g,ms){const n=g.userData.displayName,r=rec(n),p=pts(n);if(BUSY.get(n)>Date.now()-30000)return;const own0=OWN(),live=()=>OWN()===own0&&g.visible;
   if(p>=S1&&!r.st1){if(hasCard(n))mark1(n);else{BUSY.set(n,Date.now());setTimeout(()=>{if(!live()){BUSY.delete(n);return}try{sayB(g,'이제 나에 대해 꽤 많이 알고 있네요.',5)}catch(e){}setTimeout(()=>{BUSY.delete(n);if(!live()||rec(n).st1)return;try{qa194Award(g,n,'affinity')}catch(e){}},1800)},ms);return}}
   if(p>=S2&&!rec(n).gift){BUSY.set(n,Date.now());setTimeout(()=>{BUSY.delete(n);if(!live()||rec(n).gift)return;try{sayB(g,'이젠 우리, 친구라고 해도 되겠네요.',5)}catch(e){}ret(g,1800)},ms)}}
  function add(g,kind){if(!ok(g))return;const n=g.userData.displayName,M=J('aic.meet',{}),r=M[n]||(M[n]={days:[],first:Date.now()});if(kind==='talk')r.salonTalk=1;r.pt=Math.min(999,Math.max(0,Number(r.pt)||0)+(kind==='gift'?GIFT:TALK));W('aic.meet',M);if(kind==='gift')setTimeout(()=>{try{toast('호감도가 상승했어요')}catch(e){}},1100);hold=g;holdT=performance.now()+(kind==='gift'?7000:0);render();check(g,kind==='gift'?4200:1600)}
  /* HUD: 상단 중앙 · 표정 3단계 · 이름 · 게이지 · 관계명 */let el=null,hold=null,holdT=0,cur=null,sig='';
  function render(){if(window.CINE_AFF_HUD!==true){if(el&&!el.hidden){el.hidden=true;el.dataset.open='false'}cur=null;sig='';return}/* 12/21 21:56 서인님 「친분도 숨겨줘」: 점수 · 보상은 그대로, HUD 만 숨김 */const g=(ACTOR_SESSION&&ok(ACTOR_SESSION.target)&&ACTOR_SESSION.target)||(hold&&performance.now()<holdT&&hold.visible?hold:null);
   if(!g){if(el&&!el.hidden){el.hidden=true;el.dataset.open='false'}cur=null;sig='';return}
   if(!el){el=document.createElement('div');el.id='qa50hud';el.className='cine-affinity'/* 286(12/16 03:55 서인님): 우측 상단 설정 아래 → 324(12/16 16:02 서인님 「다시 상단 가운데 처음 위치로」): 위치만 되돌림(바 길이 80% · 리퀴드는 유지) */;el.dataset.open='false';el.innerHTML='<button type="button" class="cine-affinity__hud" aria-describedby="qa50tip"></button><span class="cine-affinity__tip cine-tooltip" id="qa50tip" role="tooltip">'+TIP+'</span>';document.body.appendChild(el);el.firstChild.addEventListener('click',e=>{e.stopPropagation();el.dataset.open=el.dataset.open==='true'?'false':'true'});addEventListener('pointerdown',e=>{if(el&&!el.contains(e.target))el.dataset.open='false'},true)}
   const n=g.userData.displayName,p=pts(n),s=stage(p),k=s===2?1:(p-(s?S1:0))/S1,sg=n+'|'+p;cur=g;el.hidden=false;if(sg===sig)return;sig=sg;const b=el.firstChild;b.setAttribute('aria-label',n+', '+LAB[s]+' 호감도 안내');
   b.innerHTML=/* 12/13 서인님: 친분도 HUD 표정 아이콘 삭제 */'<span class="cine-affinity__name"></span><span class="cine-affinity__gauge" role="progressbar" aria-label="호감도" aria-valuemin="0" aria-valuemax="'+S2+'" aria-valuenow="'+Math.min(S2,p)+'"><span class="cine-affinity__fill"></span></span><span class="cine-affinity__stage">'+LAB[s]+'</span>';b.querySelector('.cine-affinity__name').textContent=n;b.querySelector('.cine-affinity__fill').style.width=Math.round(Math.max(0,Math.min(1,k))*100)+'%'}
  setInterval(()=>{try{render()}catch(e){}},300);
  return {add,pts,stage,mark1,render,LAB,S1,S2}})();
const _gm=window.giftMenu;
window.giftMenu=function(){try{const t=(typeof GIFT_TARGET!=='undefined'&&GIFT_TARGET)||null;if(t&&t.userData.giftEating){toast('지금 선물을 받고 있어요');return}
   if(t&&window.QA297PRE){const pre=QA297PRE;window.QA297PRE=null;const L=items();const x=L.find(y=>y.t===pre.t&&(pre.t==='held'?y.k===pre.k:pre.t==='wrap'?y.id===pre.id:y.i===pre.i));if(x){give(t,x);return}}
   if(t&&(qa295Has()||(window.UI545&&UI545.inv&&UI545.inv.openGift))){qa295Open(t);return}}catch(e){}return _gm&&_gm.apply(this,arguments)};
})();
(function(){const H=window.QA340HTML||'';if(!H)return;let el=null;
 setInterval(()=>{const c=document.getElementById('cine');if(!c)return;const B=document.body.classList,need=!c.hidden&&typeof curSp!=='undefined'&&curSp&&curSc&&!CINE_DONE&&!B.contains('qa135play')&&!B.contains('qa141need')&&document.getElementById('watch').hidden&&document.getElementById('cmsg').hidden;
  if(need&&!el){el=document.createElement('div');el.id='qa340cine';el.innerHTML=H;c.appendChild(el);qa340Run(el,()=>false)}
  else if(!need&&el){const e=el;el=null;const b=e.querySelector('.b i'),n=e.querySelector('.n');if(b)b.style.width='100%';if(n)n.textContent='100%';setTimeout(()=>e.remove(),250)}},200)})();
/* QA406 · QA410 · QA412: 첫 입장 — 둥둥 떠서 도는 캐릭터, 이름표는 머리 위(실제 위치). 「닉네임 다시 뽑기」·「캐릭터 다시 뽑기」·「이대로 입장」. 화면은 아이템 획득 화면(qa338v)과 같은 스타일 */
(function(){
 const css=document.createElement('style');css.textContent=`#qa338v.rw:where(:not(.cine-overlay)){display:block;--rh:224px}#qa338v.rwc:where(:not(.cine-overlay)){display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px}
#qa338v.rw:where(:not(.cine-overlay)).rwc .tt,#qa338v.rw:where(:not(.cine-overlay)).rwc .in,#qa338v.rw:where(:not(.cine-overlay)).rwc .zb{position:static;transform:none;height:auto;left:auto;right:auto;top:auto;bottom:auto}
#qa338v.rw:where(:not(.cine-overlay)).rwc .in{max-width:min(88vw,432px)}#qa338v.rw:where(:not(.cine-overlay)).rwc .in img{max-height:min(66dvh,calc(100dvh - 220px));max-width:100%}
#qa338v.rw:where(:not(.cine-overlay)).rwc .in .flip,#qa338v.rw:where(:not(.cine-overlay)).rwc .in .fi{max-height:none}
#qa338v.rw:where(:not(.cine-overlay)) .flip{cursor:pointer}
/* QA425: 카드는 원래 크기, 제목·버튼과 위아래 20px */
html body #qa338v.qa372.qa425 .zb{flex-direction:column!important;gap:8px!important}html body #qa338v.qa372.qa425 .zb button:where(:not(.cine-btn)){flex:none!important;width:100%!important;min-width:0!important;max-width:none!important;padding:0 10px!important;white-space:nowrap}html body #qa338v.qa372.qa425 .fm .q{display:block;text-align:center;white-space:pre-line;font:var(--type-weight-medium) var(--type-size-20)/1.4 var(--type-family-ui);color:#f0e9dc}html body #qa338v.qa372.qa425 .fm .g3{display:flex;justify-content:center;margin:8px 0 6px;height:128px}html body #qa338v.qa372.qa425 .fm p{text-align:center;line-height:1.5;color:rgba(255,255,255,.8)!important;opacity:1!important;margin:0!important;white-space:pre-line;word-break:keep-all}/* QA428 *//* QA427: 버튼 위아래 두 개 */#qa338v.qa372.qa425 .fm p{margin-bottom:0}
#qa338v.rw:where(:not(.cine-overlay)) .in{position:absolute;left:20px;right:20px;top:50%;height:var(--rh);max-width:none;transform:translateY(-50%);display:flex;align-items:center;justify-content:center}
#qa338v.rw:where(:not(.cine-overlay)) .in img{max-height:var(--rh);max-width:100%;width:auto;height:auto}
#qa338v.rw:where(:not(.cine-overlay)) .in .flip,#qa338v.rw:where(:not(.cine-overlay)) .in .fi{max-height:var(--rh);display:flex;align-items:center;justify-content:center}
#qa338v.rw:where(:not(.cine-overlay)) .tt{position:absolute;left:20px;right:20px;bottom:calc(50% + var(--rh) / 2 + 60px);padding:0;margin:0;text-align:center;white-space:pre-line;word-break:keep-all;font:var(--type-weight-medium) var(--type-size-18)/1.45 'Noto Sans KR',Pretendard,sans-serif;color:#f0e9dc}
#qa338v.rw:where(:not(.cine-overlay)) .zb{position:absolute;left:20px;right:20px;top:calc(50% + var(--rh) / 2 + 60px);gap:8px;flex-wrap:nowrap}
#qa338v.rw:where(:not(.cine-overlay)) .zb button{height:40px;padding:0 16px;border-radius:100px;border:1px solid #b8a5a9;color:#f0e9dc;font:var(--type-weight-medium) var(--type-size-15)/38px 'Noto Sans KR',Pretendard,sans-serif;white-space:nowrap}
#qa338v.rw:where(:not(.cine-overlay)) .zb button.pri{background:#f3e4c4;border-color:#f3e4c4;color:#211317;font-weight:var(--type-weight-medium)}
/* QA422: 아이템·카드 획득 화면 = 피그마 445:5309 규칙 */
#qa338v.qa406.q422{display:block;padding:0;background:#290f14}
#qa338v.qa406.q422 .blk{position:absolute;left:50%;width:min(402px,100%);transform:translateX(-50%);height:426px;top:max(16px,calc((100dvh - 86px - 426px) * .631))}
#qa338v.qa406.q422 .ey{position:absolute;left:0;right:0;top:-30px;text-align:center;font:var(--type-weight-medium) var(--type-size-13)/var(--type-line-height-20) Pretendard,'Noto Sans KR',sans-serif;color:#b8a5a9;letter-spacing:.26px}/* QA425: 보조 텍스트 */
#qa338v.qa406.q422 .tt{position:absolute;left:0;right:0;top:-4px;height:32px;margin:0;padding:0;text-align:center;font:500 25px/32px Pretendard,'Noto Sans KR',sans-serif;color:#fff;letter-spacing:0}
#qa338v.qa406.q422 .nm{position:absolute;left:50%;top:62px;transform:translateX(-50%);height:31px;min-height:0;padding:0 18px;box-sizing:border-box;border-radius:999px;background:#ededec;-webkit-backdrop-filter:none;backdrop-filter:none;color:#2a141c;font:var(--type-weight-medium) var(--type-size-17)/31px Pretendard,'Noto Sans KR',sans-serif;white-space:nowrap;z-index:2}
#qa338v.qa406.q422 .stage{position:absolute;left:50%;top:73px;width:220px;height:288px;transform:translateX(-50%);max-height:none;aspect-ratio:auto}
#qa338v.qa406.q422 .stage::after{animation:none;bottom:11%;height:5%;left:32%;right:32%}
#qa338v.qa406.q422 .blk>p{position:absolute;left:0;right:0;top:350px;height:22px;margin:0;text-align:center;font:var(--type-weight-regular) var(--type-size-14)/var(--type-line-height-22) Pretendard,'Noto Sans KR',sans-serif;color:#b8a5a9;opacity:.8;letter-spacing:0}
#qa338v.qa406.q422 .blk>.zb{position:absolute;left:0;right:0;top:386px;width:auto;max-width:none;display:flex;justify-content:center}
#qa338v.qa406.q422>.zb{position:static;width:auto;max-width:none}
@media (min-width:700px){#qa338v.qa406.q422 .blk{top:max(16px,calc((100dvh - 114px - 426px) * .631))}}
/* QA422: 첫 입장 캐릭터 선택 = 목업(프레임 516px → 402px 비율로 실측) */
#qa338v.qa406{background:#211317}#qa338v.qa406 .tt{font-size:var(--type-size-22)}/* QA421: +2px */#qa338v.qa406 .in{position:relative}#qa338v.qa406 .stage{position:relative;width:min(64vw,260px);aspect-ratio:3/4;max-height:52dvh}
#qa338v.qa406 .stage canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .3s}#qa338v.qa406 .stage canvas.on{opacity:1}
#qa338v.qa406 .stage::after{content:'';position:absolute;left:30%;right:30%;bottom:2%;height:6%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.45),rgba(0,0,0,0));animation:qa410s 3.2s ease-in-out infinite}
@keyframes qa410s{0%,100%{transform:scaleX(1);opacity:.9}50%{transform:scaleX(.91);opacity:.72}}
#qa338v.qa406 .nm{position:absolute;left:50%;top:0;transform:translate(-50%,-100%);white-space:nowrap;min-height:27px;padding:0 12px;border-radius:999px;background:rgba(255,255,255,.9);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:#2a141c;font:var(--type-weight-medium) var(--type-size-15)/27px Pretendard,'Noto Sans KR',sans-serif;pointer-events:none;letter-spacing:0}
#qa338v.qa406.q422 .nm{max-width:calc(100% - 32px);overflow:hidden;text-overflow:ellipsis;transform:translateX(-50%);animation:none;transition:none}
#qa338v.qa406 .zb{display:grid;grid-template-columns:auto;justify-content:center;/* QA419: 다시 뽑기는 글자 폭만큼(허그) */gap:8px;width:calc(100vw - 24px);max-width:480px}/* QA413: 다시 뽑기는 자리 그대로 좌우 12px, 채우지 않음 *//* 158: 이대로 입장 · 다시 뽑기 외관은 공통 Button(XL Primary · Small Outline), 위치는 ui545/app.css */
`;document.head.appendChild(css);
 /* 45도로 놓인 입체 주사위(윗면 1 · 왼면 2 · 오른면 3) */
 const DICE='<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M12 2.5 20.5 7 12 11.5 3.5 7Z" fill="currentColor" fill-opacity=".14"/><path d="M3.5 7 12 11.5V21.5L3.5 17Z" fill="currentColor" fill-opacity=".34"/><path d="M20.5 7V17L12 21.5V11.5Z" fill="currentColor" fill-opacity=".06"/></g><g fill="currentColor"><ellipse cx="12" cy="7" rx="1.5" ry=".85"/><ellipse cx="5.9" cy="10.6" rx=".8" ry="1.15" fill="#211317"/><ellipse cx="9.6" cy="17.4" rx=".8" ry="1.15" fill="#211317"/><ellipse cx="18.4" cy="10.3" rx=".8" ry="1.15"/><ellipse cx="16.25" cy="14.25" rx=".8" ry="1.15"/><ellipse cx="14.1" cy="18.2" rx=".8" ry="1.15"/></g></svg>';
 const pick=prev=>{let n;do{n=RAND_FILMS[Math.random()*RAND_FILMS.length|0]}while(n===prev&&RAND_FILMS.length>1);return n};
 const drop=(sc,g)=>{if(!g)return;sc.remove(g);try{g.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;if(m&&m.userData&&m.userData.print&&m.map)m.map.dispose()})}catch(e){}};
 /* QA422: 등록된 닉네임 확인 — 같은 이름이 있으면 '이름 A', 'B'… (서버에 닿지 않으면 그대로) */
window.qa422Free=async n=>{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),1500);try{const r=await (await fetch('/api/save?name='+encodeURIComponent(n),{signal:ctl.signal})).json();if(!r||!r.ok)return n;const T=new Set((r.taken||[]).map(x=>String(x).toLowerCase())),lo=x=>x.normalize('NFC').trim().toLowerCase();if(!T.has(lo(n)))return n;const base=[...n].length+2>14?[...n].slice(0,11).join('')+'…':n;for(const L of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){const v=base+' '+L;if(!T.has(lo(v)))return v}return n}catch(e){return n}finally{clearTimeout(tm)}};
window.qa406Dice=function(nm,done){let busy=false,spin=.7,av=null,seed=nm,top=2,entryDressId=null;const w=document.createElement('div');w.id='qa338v';w.className='qa406 q422';w.setAttribute('role','dialog');w.setAttribute('aria-label','입장 캐릭터 확인');
  /* QA422: 목업(첫 입장 캐릭터 선택) 그대로 — 제목·이름표·캐릭터·안내·다시 보기는 한 덩어리, 이대로 입장은 아래 고정 */
  w.innerHTML='<div class="blk"><small class="ey">나의 캐릭터</small><b class="tt">이대로 입장할까요?</b><span class="nm" aria-live="polite"></span><div class="stage"></div><p>모습이 마음에 안 들면 나중에 바꿀 수도 있어요.</p><div class="zb"><button type="button" class="rc">다시 뽑기</button></div></div><div class="zb"><button type="button" class="pri go">이대로 입장</button></div>';
  ['pointerdown','pointerup','touchstart','touchend','wheel','click'].forEach(t=>w.addEventListener(t,e=>e.stopPropagation()));document.body.appendChild(w);
  const st=w.querySelector('.stage'),nmEl=w.querySelector('.nm'),bc=w.querySelector('.rc'),bg=w.querySelector('.go');{w.dataset.cineEntry='confirm';bg.classList.add('cine-btn');Object.assign(bg.dataset,{size:'xlarge',shape:'pill',style:'primary'})/* 248 Large → 301(12/16 07:25 서인님 「가장 큰 버튼 토큰」): XLarge 48 */;bc.classList.add('cine-btn');Object.assign(bc.dataset,{size:'medium',shape:'pill',style:'outline'})/* 301: 다시 뽑기 Small32 → Medium36 *//* 158 A안: 다시 뽑기 Small32 · 아이콘 없음 */}/* 248: 새 UI 스크립트가 늦게 실려도 공통 버튼 모양을 바로 씀(전엔 window.UI545 가 아직 없으면 글자가 왼쪽에 붙은 맨 버튼) */
  const Wd=st.clientWidth||240,Hd=st.clientHeight||320,r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(Wd,Hd,false);try{r.outputEncoding=R.outputEncoding}catch(e){}st.prepend(r.domElement);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x8a8480,.64));const dl=new THREE.DirectionalLight(0xffffff,.41)/* 302(12/16 서인님 「얼굴색 통일」 → 로비 얼굴색 기준): 같은 피부색이 화면마다 다른 조명 때문에 하얗게 보였음 → 로비 얼굴 밝기(실측)에 맞춰 빛 세기만 낮춤 — QA483 중립 흰빛은 유지 *//* QA483: 첫 입장 화면의 캐릭터가 특히 어두워 더 밝게 *//* QA483 *//* QA453: 미리보기 얼굴이 하얗게 떠서 빛을 줄임 */;dl.position.set(1.5,3,4);sc.add(dl);const cam=new THREE.PerspectiveCamera(24,Wd/Hd,.1,40),V=new THREE.Vector3();
  const put=sd=>{drop(sc,av);/* Include new outfits only in fresh entry draws; preserve existing saved identities. */const dresses=LOOK10.filter(l=>/^winter-dress-0[1-4]$/.test(l.id)),slot=(hash('winter-entry:'+sd)>>>0)%(50+dresses.length),dress=window.boxCharFirst&&boxCharFirst(hash('first:'+sd)>>>0)||dresses[slot-50];entryDressId=dress?.id||null;av=mk('',0,Object.assign({},dress?winterWardrobe(dress.o):qaUserLook(sd),{me:0,notag:1,parent:sc}));try{clayObject(av)}catch(e){}const b=new THREE.Box3().setFromObject(av),h=Math.max(1.45,b.max.y-b.min.y),cy=b.min.y+h/2,d=(h/2*1.42)/Math.tan(cam.fov*Math.PI/360)/* QA422: 캐릭터 키 = 캔버스 높이/1.42(목업 203px) */;top=b.max.y;cam.position.set(0,cy,d);cam.lookAt(0,cy,0)};
  put(seed);nmEl.textContent=nm;r.domElement.classList.add('on');let last=performance.now(),raf=0,ang=0;spin=.5;
  /* QA422: 이미 누가 등록한 닉네임이면 뒤에 A·B·C… */const free=n=>{if(window.qa422Free)qa422Free(n).then(v=>{if(v!==n&&nm===n){nm=v;nmEl.textContent=v}}).catch(()=>{})};free(nm);
  /* 249(12/15 서인님 「다시 뽑기 누르면 한 바퀴 돌아 정면에서 살짝 머물다가 다시 서서히 돌아가게」): 1.1초에 걸쳐 다음 정면까지 한 바퀴 넘게 돌고(감속), 1.2초 정면 유지, 0.8초 동안 천천히 회전 복귀 */let show=null;const ease=x=>1-Math.pow(1-x,3);const loop=t=>{raf=requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;if(show){const e=(t-show.t0)/1000;if(e<1.1){ang=show.from+(show.to-show.from)*ease(e/1.1);spin=0}else if(e<2.3){ang=show.to;spin=0}else if(e<3.1){spin=.5*((e-2.3)/.8);ang+=spin*dt}else{show=null;spin=.5}}else ang+=spin*dt;if(av)av.rotation.y=ang/* QA422: 위아래 없이 천천히 회전만(캐릭터 설정처럼) */;r.render(sc,cam)};raf=requestAnimationFrame(loop);
  const lock=on=>{busy=on;bc.disabled=bg.disabled=on};const turn=(b,k)=>{const s_=b.querySelector('svg');if(!s_)return;b._r=(b._r||0)-k;s_.style.transform=`rotate(${b._r}deg)`};
  bc.onclick=()=>{if(busy)return;lock(true);turn(bc,360);const T2=Math.PI*2,to=Math.ceil(ang/T2)*T2+T2/* 249: 지금 각도에서 한 바퀴 넘게 돌아 정면 */;show={t0:performance.now(),from:ang,to};const sd=pick(seed),n=pick(nm)/* QA418: 이름과 캐릭터를 함께 */;setTimeout(()=>{nm=n;nmEl.textContent=n;free(n)},220);setTimeout(()=>{seed=sd;put(sd)},380);setTimeout(()=>{lock(false)},1100)};
  const end=()=>{cancelAnimationFrame(raf);drop(sc,av);try{r.dispose();r.forceContextLoss()}catch(e){}w.remove()};
  bg.onclick=()=>{if(busy)return;end();done(nm,seed,entryDressId)};
  w.addEventListener('keydown',e=>{if(e.key==='Enter'&&!busy&&e.target===bg){e.preventDefault();bg.click()}});bg.focus()};
})();
