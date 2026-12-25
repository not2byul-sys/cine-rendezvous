/* 1관 영사실의 「셜록 영사기사」(12/26 08:23 서인님 「영사실 NPC와 상호작용이 안 되고 왜 작아」)
   지금까지는 방 그림에 붙은 모양뿐이었음 → 원래 게임의 인물(QA200 · QA459)을 다른 인물과 같은 크기 · 같은 대화로 세움.
   아직 안 풀었으면 말을 걸 때 수수께끼를 내고 「퍼즐 풀기」가 뜸(QA305 · QA421). 퍼즐 · 대사 · 보상은 원래 게임 index.html 그대로 */
(() => {
 const W = window, NM = '셜록 영사기사', NAME='알프레도 할아버지', K='aic.qa305won', B = () => W.__box, here = () => { const b = B(), r = b && b.roomAt(b.pos.x, b.pos.y + .1, b.pos.z); return !!r && r.id === 'booth'; };
 const won=()=>{try{return localStorage.getItem(K)==='1'}catch(e){return false}};W.qa305Won=won;
 const close=()=>{const e=document.getElementById('qa305');if(e)e.remove()};
 const award=()=>{try{localStorage.setItem(K,'1')}catch(e){}
  try{const L=qa255Cards.list(),i=L.findIndex(x=>x.n===NAME);if(i>=0){L.splice(i,1);qa255Cards.save()}
   const g=W.boxMakeNpc(NAME);g.userData.displayName=NAME;Promise.resolve(qa194Award(g,NAME,'puzzle')).catch(e=>console.error(e))}catch(e){console.warn('QA305',e)}try{hudUpd()}catch(e){}};
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const frame=k=>{const w=50-k*11.5;return `<svg viewBox="0 0 100 70" aria-hidden="true"><rect x="2" y="2" width="96" height="66" fill="#f4ecdc"/><rect x="2" y="2" width="${w.toFixed(1)*.96}" height="66" fill="#8f1d2c"/><rect x="${(98-w*.96).toFixed(1)}" y="2" width="${(w*.96).toFixed(1)}" height="66" fill="#8f1d2c"/><rect x="2" y="2" width="96" height="7" fill="#5e1019"/></svg>`};
 W.qa305Open=function(){if(!me)return;close();const w=document.createElement('div');w.id='qa305';const type=Math.random()*3|0;
  const shell=(d,body)=>{w.innerHTML=`<div class="dlg" role="dialog" aria-label="영사기사의 수수께끼"><button class="close" type="button" data-k="x" aria-label="닫기">✕</button><h2>영사기사의 수수께끼</h2><p>${d}</p><div class="pz">${body}</div></div>`};
  const win=()=>{const z=w.querySelector('.pz');if(z)z.innerHTML='<div class="win">정답이에요!</div>';setTimeout(()=>{close();award()},1000)};
  let st;
  const draw=()=>{
   if(type===0)shell('커튼이 열리는 순서대로 필름을 놓아 주세요. 두 장을 차례로 누르면 자리가 바뀌어요.',`<div class="film">${st.o.map((k,i)=>`<button type="button" class="fr" data-i="${i}" aria-pressed="${st.sel===i}">${frame(k)}</button>`).join('')}</div>`);
   else if(type===1)shell('스위치를 눌러 램프를 모두 켜 주세요. 누른 곳과 이웃한 램프가 함께 바뀌어요.',`<div class="lamps">${st.g.map((v,i)=>`<button type="button" class="lp${v?' on':''}" data-i="${i}" aria-label="램프 ${i+1}"></button>`).join('')}</div>`);
   else{const q=st.qs[st.n];shell('세 문제를 모두 맞혀 주세요. ('+(st.n+1)+' / 3)',`<div class="q">${esc(q[0])}</div>${q[1].map((o,i)=>`<button type="button" class="op" data-i="${i}">${esc(o)}</button>`).join('')}`)}};
  const tog=i=>{const r=i/3|0,c=i%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;if(rr>=0&&rr<3&&cc>=0&&cc<3)st.g[rr*3+cc]^=1})};
  const init=()=>{
   if(type===0){let o;do{o=sh([0,1,2,3,4])}while(o.every((v,i)=>v===i));st={o,sel:-1}}
   else if(type===1){st={g:Array(9).fill(1)};sh([0,1,2,3,4,5,6,7,8]).slice(0,3+(Math.random()*2|0)).forEach(tog);if(st.g.every(v=>v))tog(4)}
   else st={qs:sh(typeof QUIZ!=='undefined'?QUIZ:[]).slice(0,3),n:0};
   if(type===2&&st.qs.length<3){close();return false}return true};
  if(!init())return;draw();
  const stop=e=>e.stopPropagation();['pointerdown','pointerup','click','touchstart','touchend','wheel'].forEach(t=>w.addEventListener(t,stop));
  w.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.k==='x'){close();return}const i=+b.dataset.i;
   if(type===0){if(st.sel<0){st.sel=i;draw();return}if(st.sel!==i)[st.o[st.sel],st.o[i]]=[st.o[i],st.o[st.sel]];st.sel=-1;draw();if(st.o.every((v,k)=>v===k))win()}
   else if(type===1){tog(i);draw();if(st.g.every(v=>v))win()}
   else{if(i===st.qs[st.n][2]){st.n++;if(st.n>=3)win();else draw()}else{try{toast('아쉬워요. 처음부터 다시 풀어 보세요')}catch(e){}init();draw()}}});
  document.body.appendChild(w)};

 A.qa305open = () => qa305Open();
 let ask = 0; const LN = ['쉿, 지금 2번 릴이 돌아가요. 화면 오른쪽 위에 동그라미가 뜨면 B기로 넘겨야 해요.','필름은 초당 24프레임. 이 덜컥거리는 소리가 제겐 음악이에요.','영사실에서 30년. 관객 얼굴은 못 봐도 웃음소리는 다 들려요.','렌즈 초점이 반 바퀴만 틀어져도 관객은 다 알아요. 그래서 한시도 못 떠나요.'];
 const wait = setInterval(() => { const b = B(), raw = b && b.S.getObjectByName('raw_booth'), k = b && b.NPCS.find(n => n.name === '로맹'); if (!raw || !k || !W.boxNpcReady || !W.boxCast || !W.me) return; clearInterval(wait); try {
   raw.children.filter(c => /^man_/.test(c.name)).forEach(c => { c.visible = false; }); NPCLN[NM] = LN.slice(); CHARINFO[NM] = '1관 영사실을 지키는 영사기사. 영사기 두 대로 릴을 번갈아 이어 트는 체인지오버의 달인이에요.';
   const m = W.boxCast.make(NM), o = m.g, sc = k.obj.scale.x, x = raw.position.x + .3 * .875, z = -1.55, ry = Math.atan2(-1.45, -.7) + .5; o.scale.setScalar(sc); o.position.set(x, 0, z); o.rotation.y = ry; o.traverse(q => { if (q.isMesh) q.userData.info = { name: NM, w: .5, h: 1.4, d: .5 }; }); b.S.add(o); o.updateMatrixWorld(true);
   b.cast.COL.push({ kind: 'cyl', x, z, w: b.cast.CR * 2, d: b.cast.CR * 2, y0: 0, y1: b.cast.CH, rot: 0, npc: 1, id: 'booth_man' }); const rec = { name: NM, sit: false, pos: o.position.clone(), y: 0, obj: o, top: new THREE.Box3().setFromObject(o.getObjectByName('body') || o).max.y + .005 * sc, d: { name: NM }, home: ry }; b.NPCS.push(rec);
   setInterval(() => { if (!(ACTOR_SESSION && ACTOR_SESSION.target === o) && !ask && Math.abs(o.rotation.y - ry) > .01) o.rotation.y = ry; if (ask && !here()) { ask = 0; } }, 1200);
   const t0 = W.boxTalk; W.boxTalk = (q, s) => { if (q !== rec || won()) return t0(q, s); W.boxGo(x + .75, z + 1.05, () => { ask = 1; o.rotation.y = Math.atan2(b.pos.x - x, b.pos.z - z); sayB(o, '영사기사의 수수께끼 하나 풀어 보겠어요? 맞히면 좋은 걸 드릴게요.', 8); hudUpd(); }); };
   const c0 = W.boxCtx; W.boxCtx = add => { if (c0(add)) return true; if (ask && here() && !won() && !document.getElementById('qa305')) add('qa305open', '퍼즐 풀기'); return false; };
 } catch (e) { console.error('booth', e); } }, 500);
})();
