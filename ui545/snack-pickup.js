/* 204 v9 UI-only candidate. No game data writes / no global timers for auto-store.
   Claude supplies authoritative queue and receive callbacks. */
(function(root){
  'use strict';
  const PREP_SECONDS=Object.freeze({
    espresso:10,creme:10,vinchaud:10,allonge:10,chocchaud:10,liegeois:10,crokm:10,
    glacier:5,cone:5,eclair:5,cake:5,croi:5,cheese:5,popw:5,poprb:5,
    rivoli:3,fruitc:3,bebert:3,lemon:3,reglisse:3,sucette:3,cacahuete:3,wine:3,wwine:3
  });
  const prepareSeconds=k=>PREP_SECONDS[k]??3;
  const AUTO_STORE_MS=60000;
  const COPY=Object.freeze({
    order:'주문하기 🥐',greeting:'어서오세요!\n어떤 걸로 드릴까요?',choose:'메뉴 선택',
    preparing:'간식을 준비할게요! 화면 상단에서 확인하실 수 있어요.',
    autoStored:'수령하지 않은 간식을 가방에 넣어드렸어요.'
  });
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
  function basicButton(label,size,black=false){
    const b=el('button','cine-btn');b.type='button';b.dataset.size=size;b.dataset.shape='pill';
    if(black)b.dataset.orderTone='black';
    b.append(el('span','cine-btn__label',label));return b;
  }
  function prependOrderChoice(menu,onOrder){
    const b=el('button','cine-npc-choice',COPY.order);b.type='button';b.addEventListener('click',onOrder);menu.prepend(b);return b;
  }
  function showGreeting(speech,onChoose){
    speech.classList.add('cine-speech','cine-order-greeting');
    const b=basicButton(COPY.choose,'medium');
    b.addEventListener('click',onChoose);
    speech.replaceChildren(el('span','cine-order-greeting__copy',COPY.greeting),b);
    speech.hidden=false;return b;
  }
  function createPickup({mount,onReceive,clock=Date.now}){
    if(!mount||typeof onReceive!=='function')throw new TypeError('mount/onReceive required');
    const host=el('div','cine-affinity cine-order-pickup');
    host.setAttribute('aria-label','주문한 간식');host.hidden=true;
    const list=el('div','cine-order-pickup__items');host.append(list);mount.append(host);
    const chips=new Map(), pending=new Set();let entries=[],frame=0,disposed=false;
    function closeActions(except){
      for(const [id,c] of chips)if(id!==except){c.root.dataset.open='false';c.tile.setAttribute('aria-expanded','false');}
    }
    function outside(e){if(!host.contains(e.target))closeActions();}
    function key(e){if(e.key==='Escape')closeActions();}
    document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);
    function make(item){
      const n=el('div','cine-order-pickup__item');n.dataset.open='false';
      const tile=el('button','cine-order-pickup__tile');tile.type='button';tile.disabled=true;
      tile.style.setProperty('--cine-order-angle','0deg');tile.setAttribute('aria-expanded','false');
      const img=el('img');img.alt='';img.draggable=false;
      tile.append(img,el('span','cine-order-pickup__dim'));
      const status=el('span','cine-order-pickup__status');
      const actions=el('div','cine-order-pickup__actions');actions.id='cine-order-actions-'+String(item.id).replace(/[^a-zA-Z0-9_-]/g,'_');
      tile.setAttribute('aria-controls',actions.id);
      const eat=basicButton('먹기','small',true),bag=basicButton('보관','small',true);
      /* 264(12/16 00:44 서인님): 호버 · 탭 때 뜨던 먹기 · 보관 버튼 삭제 — 칩을 누르면 바로 받기(먹는 중이 아니면 먹기, 먹는 중이면 가방). 버튼은 DOM 에 넣지 않음 */n.append(tile,status);
      tile.addEventListener('click',()=>{if(tile.disabled)return;receive('auto');});
      async function receive(mode){
        if(pending.has(item.id)||!entries.some(e=>e.id===item.id&&e.state==='ready'))return;
        pending.add(item.id);eat.disabled=bag.disabled=true;
        try {
          const ok=await onReceive(item.id,mode);
          // Only remove on affirmative authoritative success; failure retains chip.
          if(ok===true&&!disposed)sync(entries.filter(e=>e.id!==item.id));
        } catch (_) { /* Owner provides existing error feedback. */ }
        finally {pending.delete(item.id);if(!disposed)paint();}
      }
      eat.addEventListener('click',()=>receive('eat'));bag.addEventListener('click',()=>receive('store'));
      return {root:n,tile,img,status,eat,bag,src:null};
    }
    function paint(){
      if(disposed)return;
      const now=clock();let moving=false;
      for(const item of entries){
        const c=chips.get(item.id);if(!c)continue;
        const ready=item.state==='ready';
        const duration=Math.max(1,item.readyAt-item.startedAt);
        const remaining=Math.max(0,item.readyAt-now);
        const ratio=ready?1:Math.min(1,Math.max(0,1-remaining/duration));
        c.tile.style.setProperty('--cine-order-angle',ratio*360+'deg');
        const label=ready?'완료':''/* 264(12/16 00:44 서인님): 준비하는 동안 남은 초 삭제 — 완료 칩만 */;
        if(c.status.textContent!==label)c.status.textContent=label;c.status.hidden=!ready;
        const accessible=item.name+' · '+(label||'준비 중');
        if(c.tile.getAttribute('aria-label')!==accessible)c.tile.setAttribute('aria-label',accessible);
        c.root.dataset.ready=String(ready);
        c.tile.disabled=!ready;c.eat.disabled=c.bag.disabled=!ready||pending.has(item.id);
        if(c.src!==item.src){c.src=item.src;c.img.src=item.src;}
        moving=moving||(!ready&&remaining>0);
      }
      if(!moving){cancelAnimationFrame(frame);frame=0;}
      else if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint();});
    }
    function sync(next){
      if(disposed)return;
      // state is authoritative: queued or ready. IDs unique even for same SKU.
      entries=next.filter(e=>e.state==='queued'||e.state==='ready');
      const ids=new Set(entries.map(e=>e.id));
      for(const [id,c] of chips)if(!ids.has(id)){c.root.remove();chips.delete(id);}
      for(const item of entries){
        if(!chips.has(item.id)){const c=make(item);chips.set(item.id,c);list.append(c.root);}
      }
      // Preserve nodes/focus for unchanged order; move only if order changes.
      entries.forEach((e,i)=>{const n=chips.get(e.id).root;if(list.children[i]!==n)list.insertBefore(n,list.children[i]||null);});
      host.hidden=!entries.length;paint();
    }
    function destroy(){disposed=true;cancelAnimationFrame(frame);frame=0;document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key);host.remove();chips.clear();}
    return {host,sync,destroy};
  }
  root.CineOrderPickup204=Object.freeze({PREP_SECONDS,prepareSeconds,AUTO_STORE_MS,COPY,prependOrderChoice,showGreeting,createPickup});
})(typeof window!=='undefined'?window:globalThis);
