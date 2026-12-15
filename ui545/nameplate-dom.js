/* 칸반 94(12/14): 이름표 DOM 전환 — 캔버스 스프라이트(avatar-tag)는 자리 · 크기 계산과 클릭 판정용으로 그대로 두고
   화면에는 공통 마스터(.cine-nameplate · .cine-self-badge, world-feedback.css) DOM 을 같은 머리 투영 좌표에 그린다.
   - 위치: 스프라이트 본체(그림자 여백 제외) 아랫변 = 머리 위. 말풍선(domBub)과 같은 좌표 · 같은 배율(로비 tk / 상영관 .926)
   - 크기: 스프라이트 화면 높이(px)에 맞춰 scale — 기존 거리 단계(QA260)와 상영관 배율 그대로
   - 투명도: qa78Tick 이 정한 값(멀어지면 흐려짐 · 상영 중 다른 관객 숨김) 그대로
   - 가림: 남의 이름표는 큰 고정 물체에 가려지면 숨김(0.25초마다 광선), 내 이름표는 항상 보임. 자기 몸에는 가리지 않음
   - 사진: 찍는 순간만 캔버스 이름표를 켜서 기존처럼 사진에 이름표가 남게(window.cineNameplateShot) */
(function(){
 'use strict';
 if(typeof THREE==='undefined'||typeof document==='undefined'||window.CINE_DOM_NAMEPLATE===false)return;
 const D=document;window.CINE_DOM_NAMEPLATE=true;
 const MAP=new Map(),V=new THREE.Vector3(),V2=new THREE.Vector3(),VG=new THREE.Vector3(),BB=new THREE.Box3(),ORC=new THREE.Raycaster();
 let layer=null,shot=false;
 const getLayer=()=>{if(layer&&layer.isConnected)return layer;layer=D.getElementById('cine-nameplate-layer');if(!layer){layer=D.createElement('div');layer.id='cine-nameplate-layer';layer.className='cine-nameplate-layer';layer.setAttribute('aria-hidden','true');const bl=D.getElementById('cine-bubble-layer'),cv=typeof R!=='undefined'&&R&&R.domElement;if(bl)bl.before(layer);else if(cv&&cv.parentNode===D.body)cv.after(layer);else D.body.prepend(layer)}return layer};
 const OCC={list:null,at:0};
 const occList=()=>{const now=performance.now();if(OCC.list&&now-OCC.at<20000)return OCC.list;const L=[];try{S.traverse(x=>{if(!x.isMesh||x.isSprite||x.isInstancedMesh||!x.material)return;const m=Array.isArray(x.material)?x.material[0]:x.material;if(!m||m.visible===false||m.transparent)return;for(let p=x;p;p=p.parent)if(p.userData&&(p.userData.legs||p.userData.displayName))return;if(!x.geometry.boundingSphere)x.geometry.computeBoundingSphere();if(x.geometry.boundingSphere.radius<.3)return;L.push(x)})}catch(e){}OCC.list=L;OCC.at=now;return L};
 /* 197(12/14 서인님): 앞사람(캐릭터) 몸에도 가려지게 — 캐릭터 메시는 따로 모아 2초마다 갱신, 그 이름표 주인 몸은 빼고 검사 */const CH={list:null,at:0};const charList=()=>{const now=performance.now();if(CH.list&&now-CH.at<2000)return CH.list;const L=[];try{S.traverse(x=>{if(!x.isMesh||x.isSprite||!x.material)return;const m=Array.isArray(x.material)?x.material[0]:x.material;if(!m||m.visible===false||m.transparent)return;let own=null;for(let p=x;p;p=p.parent)if(p.userData&&(p.userData.legs||p.userData.displayName)){own=p;break}if(own)L.push(x)})}catch(e){}CH.list=L;CH.at=now;return L};
 const ownedBy=(o,a)=>{for(let p=o;p;p=p.parent)if(p===a)return true;return false};
 function make(t){const u=t.userData,el=D.createElement('span');el.className='cine-nameplate cine-nameplate--world';if(u.npMe){const b=D.createElement('span');b.className='cine-self-badge';b.textContent='나';el.append(b)}const s=D.createElement('span');s.className='cine-nameplate__text';s.textContent=String(u.npText||'');el.append(s);el.style.visibility='hidden';getLayer().append(el);return {el,h:0,tx:s,txt:String(u.npText||'')}}
 function adopt(t){if(MAP.has(t)||!t.userData||t.userData.npText==null)return;t.material.visible=false;MAP.set(t,make(t))}
 window.cineNameplateAdopt=adopt;
 /* 기존에 만들어진 이름표도 1초마다 찾아 붙임(이름표를 새로 만드는 경로가 여럿 — 간식 이모지 · 안내원 등) */
 let scanAt=0;const scan=()=>{const now=performance.now();if(now-scanAt<1000)return;scanAt=now;try{S.traverse(o=>{if(o.isSprite&&o.name==='avatar-tag')adopt(o)})}catch(e){}};
 const visChain=o=>{let p=o,top=o;for(;p;p=p.parent){if(!p.visible)return false;top=p}return typeof S==='undefined'||top===S}/* 253(12/15 23:36 서인님 「사람 없이 이름표만」): 사람(다른 유저 등)이 장면에서 빠졌는데 이름표만 마지막 자리에 남던 것 — 장면(S)에 붙어 있을 때만 보임 */;
 function tick(){if(shot||typeof C==='undefined'||!C)return;scan();const H=innerHeight,W=innerWidth,cam=C.position,inH=typeof space==='number'&&space>0,now=performance.now();
  MAP.forEach((r,t)=>{const el=r.el,hide=()=>{if(el.style.visibility!=='hidden')el.style.visibility='hidden'};
   if(!t.parent){el.remove();MAP.delete(t);return}
   /* 94 · 193(GPT 7699907603 · 서인님 12/14 23:12): 간식을 먹기 시작 · 바꿈 · 끝낼 때 이름표 글자(이름 + 간식 이모지)가 바뀌면 DOM 글자도 맞춤 — 바뀐 때만 */{const nt=String(t.userData.npText||'');if(nt!==r.txt){r.txt=nt;r.tx.textContent=nt;r.hAt=0}}
   if(!visChain(t)||!(t.material.opacity>.01)){hide();return}
   t.getWorldPosition(V);/* 201(12/14 23:51 서인님): 앉으면 머리 꼭대기가 이름표 자리보다 올라가 이름표가 머리에 걸쳐 옆으로 밀려 보였음 → 앉고 설 때(그리고 2초마다) 몸 꼭대기를 다시 재서 그 위에 놓음 */{const par=t.parent,u2=par&&par.userData;if(u2&&u2.legs&&par.children[0]){const sk=u2.seat||null;if(r.sk!==sk||now-(r.dyAt||0)>2000){r.sk=sk;r.dyAt=now;r.dy=0;if(sk&&sk.kind!=='cine'){BB.makeEmpty();par.children[0].traverse(o=>{if(o.isMesh&&o.visible&&!o.isSprite)BB.expandByObject(o)});r.dy=BB.isEmpty()?0:Math.max(0,BB.max.y-V.y+.02)}/* 서 있을 땐 0(손 흔들기 등으로 출렁이지 않게) */}V.y+=r.dy||0}}const dist=cam.distanceTo(V);V2.copy(V).project(C);if(V2.z>1){hide();return}
   const u=t.userData,px=u.px||[0,27],pad=(u.pad||[0,0])[1],th=px[1]*(inH?.926:(u.tk||1))/* 94: 상영관은 .926 만(로비 거리 단계 tk 와 섞지 않음) */,sx=(V2.x+1)/2*W,sy=(1-V2.y)/2*H,bottom=sy+t.center.y*th-pad*th,body=th*(1-2*pad);
   if(sx<-200||sx>W+200||bottom<-80||bottom>H+200){hide();return}
   const mine=typeof me!=='undefined'&&t.parent===me;
   if(!mine){if(!r.occAt||now-r.occAt>250){r.occAt=now;/* 253(12/15 23:36 서인님 「사람 없이 이름표만 떠 있음」): 이름표 자리가 아니라 그 사람 머리(이름표 0.35m 아래)가 가려졌는지로 판단 — 계단 · 매대 뒤에 몸이 가려졌는데 이름표만 보이던 것. 숨겨진(보이지 않는) 물체는 가림으로 치지 않음(잘라낸 벽 · 다른 공간) */const hd=V.clone();hd.y-=.35;const d=hd.sub(cam),len=d.length();ORC.set(cam,d.normalize());ORC.far=Math.max(.1,len-.3);r.occ=ORC.intersectObjects(occList(),false).some(h=>visChain(h.object))||ORC.intersectObjects(charList(),false).some(h=>visChain(h.object)&&!ownedBy(h.object,t.parent))}if(r.occ){hide();return}}
   if(!r.h||now-(r.hAt||0)>1000){r.hAt=now;r.h=el.offsetHeight||r.h||27}
   const f=body/(r.h||27);
   el.style.transform='translate3d('+sx.toFixed(1)+'px,'+bottom.toFixed(1)+'px,0) translate(-50%,-100%) scale('+f.toFixed(3)+')';
   el.style.opacity=String(Math.min(1,t.material.opacity).toFixed(3));el.style.zIndex=String(1000-Math.round(dist*10));
   if(el.style.visibility!=='visible')el.style.visibility='visible'})}
 /* 사진: 찍는 순간 캔버스 이름표를 켜고 DOM 은 잠깐 숨김(사진에 이름표가 남는 기존 동작 유지) */
 window.cineNameplateShot=on=>{shot=!!on;MAP.forEach((r,t)=>{t.material.visible=!!on;if(on)r.el.style.visibility='hidden'})};
 /* 231(12/15 서인님 화면 기록 「이름표가 카메라 돌 때마다 움직여」): qa78Tick 은 카메라 · 사람이 움직이기 전에 돌아서 이름표가 한 프레임 늦게 따라갔음 → 말풍선(QA436)처럼 화면을 그리기 직전(카메라 행렬 갱신 뒤)에 맞춤 */
 (function hook(){if(typeof S==='undefined'||!S){setTimeout(hook,200);return}const o=S.onBeforeRender;S.onBeforeRender=function(r,sc,cam){try{o&&o.apply(this,arguments)}catch(e){}if(typeof C!=='undefined'&&cam===C){try{tick()}catch(e){}}}})();
 window.cineNameplateTick=tick;
})();
