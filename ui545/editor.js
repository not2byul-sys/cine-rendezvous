/* QA484 · V5.45 캐릭터 꾸미기 — 핸드오프 HTML(V5.9~V5.18)의 화면 구조를 그대로 따른 편집 창.
   editor/editor.js와 같은 인자를 받는다(캐릭터 목록·3D 미리보기·저장·패턴은 운영 그대로). 스타일은 proto.css의 편집 창 규칙을 쓴다. */
import {palette, parts, items, itemColors, asset, defaults} from '../editor/catalog.js';
export async function openAvatarEditor({initial={}, baseline={}, characters=[], patterns=[], styles=null, renderPreview, disposePreview, save, entry='character', naturalItems=null}={}) {
  if (!characters.length || typeof save !== 'function') throw new Error('characters와 save 함수를 확인해 주세요.');
  const merge=(base,value)=>({...base,...value,items:{...base.items,...value.items},colors:{...base.colors,...value.colors},style:{top:'none',bottom:'none',muffler:'off',...base.style,...value.style}});
  const base=merge(defaults,baseline);if(!characters.some(c=>c.id===base.character))base.character=characters[0].id;
  let draft=merge(base,initial),tab='character',part='top',accessoryPart='glasses',busy=false,lastPk='';
  const sameStyle=(a={},b={})=>['top','bottom','muffler'].every(k=>(a[k]||(k==='muffler'?'off':'none'))===(b[k]||(k==='muffler'?'off':'none')));
  const pickChar=d=>(characters.find(c=>c.base&&c.base===d.character&&sameStyle(c.style,d.style))||characters.find(c=>!c.base&&c.id===d.character)||{}).id||d.character;
  let selChar=pickChar(draft);const previous=document.activeElement;
  const host=document.createElement('div');host.id='ui545-editor';const root=host.attachShadow({mode:'open'});
  const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('./proto.css',import.meta.url);
  const extra=document.createElement('style');extra.textContent=`:host{all:initial}dialog{font-family:'Noto Sans KR',sans-serif}.vc-avatar-demo:focus{outline:none}.vc-avatar-demo .preview .avatar canvas{display:block;object-fit:contain}.grid.chars button img{width:100%;height:auto;aspect-ratio:1/1.25;object-fit:contain;display:block}output{display:block;padding:0 24px 12px;color:#f0aaa5;font-size:13px}output:empty{display:none}.color-chip.pat{background:var(--chip)}`;
  // Figma 2035060055 supersedes earlier cream fills; keep name inset and mobile layout.
  extra.textContent+=`
    /* 14-C-2 · Figma Modal / List_2(1305:45466) 안 Input Name field(654:7227) 인스턴스 1305:45335:
       글자 → 연필 순서, 미리보기 폭을 채움(FILL), 높이 · 여백 · 테두리 · 반경 · 글자는 공통 부품(input.css)의 토큰.
       안의 readonly input 은 글자 자리(__value)라 기본 모양만 지운다(값 없음 · 키워드만). */
    .preview .cine-name-field{width:100%;cursor:pointer}
    .cine-name-field__value{flex:1;width:100%;height:100%;margin:0;padding:0;border:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer;text-align:left}
    .cine-name-field__value:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
    @media(min-width:761px){
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview{background:var(--panel);gap:12px;padding:16px}
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview .cine-name-field{background:var(--ds-p-color-39252c)} /* 인스턴스 1305:45335 에서 덮어쓴 채움 #39252C(노드에는 미바인딩) — 같은 값의 새 토큰 */
    }
    @media(max-width:760px){
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview{grid-template-columns:minmax(0,154fr) minmax(0,162fr);grid-template-rows:clamp(130px,22dvh,186px);gap:8px;padding:8px 12px;background:#39252c}
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview .avatar{grid-column:1;grid-row:1;min-width:0;border-radius:8px;background:transparent}
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview .cine-name-field{grid-column:2;grid-row:1;align-self:center}
    }
  `;
  /* 14-C-2: 공통 Input 부품 CSS 를 편집 창(shadow DOM) 안에도 로드. 토큰(사용자 정의 속성)은 문서에서 상속된다 */
  const inputCss=document.createElement('link');inputCss.rel='stylesheet';inputCss.href=new URL('./components/input.css',import.meta.url);
  const load=(l,nm)=>new Promise((res,rej)=>{l.onload=res;l.onerror=()=>rej(new Error(nm+' 로드 실패'))});
  const masterLinks=['modal-master.css','button.css'].map(file=>{const l=document.createElement('link');l.rel='stylesheet';l.href=new URL('./components/'+file,import.meta.url);return [l,file]});
  const ready=Promise.all([load(css,'proto.css'),load(inputCss,'input.css'),...masterLinks.map(([l,file])=>load(l,file))]);root.append(css,inputCss,...masterLinks.map(([l])=>l),extra);
  const E=(tag,cls,t)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(t!=null)x.textContent=t;return x},B=(t,fn,cls)=>{const x=E('button',cls,t);x.type='button';x.onclick=fn;return x};
  const d=E('dialog','vc-avatar-demo');d.setAttribute('aria-labelledby','editor-title');
  d.innerHTML=`<header><div><h2 id="editor-title">캐릭터 꾸미기</h2><p>오늘 극장에서 만날 나의 모습</p></div><button class="close" aria-label="닫기"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header><main><section class="preview"><div class="avatar"></div><div class="name-row vc-name-field cine-name-field"><input class="cine-name-field__value" readonly maxlength="14" aria-label="내 캐릭터 이름, 눌러서 수정" aria-haspopup="dialog"><button class="nm-edit cine-name-field__edit" type="button" aria-label="이름 수정"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 4 4 4M4 20l4-.8L20 7.2a2.8 2.8 0 0 0-4-4L4 15.2Z"/></svg></button></div></section><section class="controls"><nav aria-label="꾸미기 메뉴"></nav><div class="options"></div></section><footer><button class="reset">초기화</button><button class="save">저장</button></footer></main><output role="alert"></output><dialog class="nm-modal" aria-labelledby="nm-title"><form method="dialog"><header class="cine-dialog-header"><div class="cine-dialog-heading"><h3 id="nm-title" class="cine-dialog-title">이름 수정</h3></div></header><div class="cine-content-stack"><div class="cine-content-section"><div class="cine-content-section__body"><input class="cine-input" maxlength="14" aria-label="닉네임" aria-describedby="nm-hint"><small id="nm-hint">최대 14자까지 입력할 수 있어요</small></div></div></div><div class="nm-btns cine-dialog-footer"><button type="button" value="cancel" class="cine-btn" data-size="xlarge" data-style="secondary">취소</button><button type="button" value="ok" class="pri cine-btn" data-size="xlarge" data-style="primary">확인</button></div></form></dialog>`;
  root.append(d);document.body.append(host);try{await ready}catch(e){host.remove();throw e}
  const q=s=>d.querySelector(s),panel=q('.options'),previewHost=q('.avatar'),name=q('.preview input');
  const select=(b,v)=>b.setAttribute('aria-pressed',String(!!v));
  function refresh(){name.value=draft.nickname;q('.save').disabled=busy||!draft.nickname.trim()||draft.nickname.length>14;
    /* 닉네임만 바뀌면 미리보기를 다시 그리지 않는다(QA422) */const pk=JSON.stringify({...draft,nickname:0});if(pk!==lastPk){lastPk=pk;if(renderPreview)renderPreview(previewHost,structuredClone(draft));else{const c=characters.find(x=>x.id===selChar);previewHost.replaceChildren();if(c){const im=new Image();im.src=c.image;im.alt=c.label;previewHost.append(im)}}}}
  function draw(){panel.replaceChildren();for(const b of q('nav').children)select(b,b.dataset.tab===tab);
    if(tab==='character'){const grid=E('div','grid chars');for(const c of characters){const b=B('',()=>{const prevChar=draft.character;draft.character=c.base||c.id;/* 12/04: 캐릭터를 바꾸면 이전 캐릭터의 기본 소품(모자 등)이 따라오지 않게 새 캐릭터의 기본 소품으로 맞춘다. 사용자가 직접 고른 소품은 유지 */if(typeof naturalItems==='function'&&prevChar!==draft.character){try{const na=naturalItems(prevChar)||{},nb=naturalItems(draft.character)||{};for(const k of Object.keys(items))if(draft.items[k]===na[k]&&nb[k]!=null)draft.items[k]=nb[k]}catch(e){}}if(c.base||styles===null)draft.style={top:'none',bottom:'none',muffler:'off',...(c.style||{})};selChar=c.id;draw()});if(c.image){const im=new Image();im.alt='';im.src=c.image;b.append(im)}b.append(E('span','',c.label));b.title=c.label;b.setAttribute('aria-label',c.label);select(b,selChar===c.id);grid.append(b)}panel.append(grid)}
    else if(tab==='accessory'){const shortcut=E('div','part-picker part-picker-inline accessory-picker');shortcut.setAttribute('aria-label','액세서리 종류');for(const key of Object.keys(items)){const b=B(parts[key],()=>{accessoryPart=key;draw();panel.scrollTop=0});select(b,accessoryPart===key);shortcut.append(b)}panel.append(shortcut);
      const k=accessoryPart,sec=E('section','group'),title=E('h3','',parts[k]),rs=B('↻',()=>{draft.items[k]=base.items[k];draft.colors[k]=base.colors[k];draw()});rs.setAttribute('aria-label',parts[k]+' 초기화');title.append(rs);sec.append(title);const grid=E('div','grid');
      for(const [id,n] of items[k]){const b=B('',()=>{draft.items[k]=id;/* QA161: 카드에 보이는 아이템 색 그대로 */if(itemColors[id])draft.colors[k]=itemColors[id];else if(id==='default'||id==='none')draft.colors[k]=null;part=k;draw()});if(['none','default'].includes(id)){const empty=E('span','none','∅');empty.setAttribute('aria-hidden','true');b.append(empty)}else{const im=new Image();im.alt='';im.src=asset(id+'.png');b.append(im)}b.append(E('span','',n));b.setAttribute('aria-label',n);select(b,draft.items[k]===id);grid.append(b)}sec.append(grid);panel.append(sec)}
    else{const pick=E('div','color-picker'),head=E('div','color-picker-title'),menu=E('div','part-picker part-picker-inline');for(const [k,n] of Object.entries(parts)){const b=B(n,()=>{part=k;draw();panel.scrollTop=0});select(b,part===k);menu.append(b)}head.append(menu);pick.append(head);
      const section=E('section','color-section'),chips=E('div','color-chips'),title=E('h3','editor-part-heading','색상');section.append(title);const apply=v=>{const pos=panel.scrollTop;draft.colors[part]=v==null?base.colors[part]:v;draw();panel.scrollTop=pos};
      const rc=B('',()=>apply(null),'editor-part-reset');rc.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/></svg>';rc.title='색상·패턴 지정 없음: 원래 색상으로';rc.setAttribute('aria-label','색상·패턴 지정 없음 (기본색 복원)');title.append(rc);
      for(const hex of palette){const b=B('',()=>apply(hex),'color-chip');b.style.setProperty('--chip',hex);b.setAttribute('aria-label',hex+' 색상 적용');select(b,String(draft.colors[part]||'').toUpperCase()===hex.toUpperCase());chips.append(b)}section.append(chips);pick.append(section);
      if(patterns.length&&['top','bottom','hat'].includes(part)){const ps=E('section','color-section'),pg=E('div','color-chips');ps.append(E('h3','','패턴'));for(const p of patterns){const b=B('',()=>apply(p.id),'color-chip pat');b.style.setProperty('--chip',`url(${p.img}) center / cover`);b.setAttribute('aria-label','패턴 적용');select(b,draft.colors[part]===p.id);pg.append(b)}ps.append(pg);pick.append(ps)}panel.append(pick)}
    refresh()}
  for(const [k,t] of [['character','캐릭터'],['accessory','액세서리'],['color','색상']]){const b=B(t,()=>{tab=k;draw();panel.scrollTop=0});b.dataset.tab=k;q('nav').append(b)}
  const nm=q('.nm-modal'),nmIn=nm.querySelector('input'),nmOk=nm.querySelector('[value=ok]');
  const openName=()=>{if(nm.open||busy)return;nm.returnValue='';nmIn.value=draft.nickname;nmOk.disabled=!nmIn.value.trim();nm.showModal();nmIn.focus();nmIn.select()};
  q('.nm-edit').onclick=openName;name.onclick=openName;name.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openName()}};nmIn.oninput=()=>{nmOk.disabled=!nmIn.value.trim()};
  const finishName=okay=>{if(!nm.open)return;if(okay){const v=nmIn.value.trim().slice(0,14);if(!v)return;draft.nickname=v;refresh()}nm.close(okay?'ok':'cancel')};
  nm.querySelector('[value=cancel]').onclick=e=>{e.preventDefault();e.stopPropagation();finishName(false)};nmOk.onclick=e=>{e.preventDefault();e.stopPropagation();finishName(true)};nm.querySelector('form').onsubmit=e=>{e.preventDefault();e.stopPropagation();finishName(true)};
  nmIn.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!e.isComposing){e.preventDefault();finishName(true)}};nm.oncancel=e=>{e.preventDefault();e.stopPropagation();finishName(false)};nm.onclose=e=>{e.stopPropagation();nm.returnValue='';if(d.open)q('.nm-edit').focus()};
  for(const t of ['pointerdown','pointerup','click','wheel','keydown','keyup','touchstart','touchend'])d.addEventListener(t,e=>e.stopPropagation());
  q('.reset').onclick=()=>{draft=structuredClone(base);selChar=pickChar(draft);draw()};
  q('.close').onclick=()=>{if(!busy)d.close()};d.oncancel=e=>{if(busy)e.preventDefault()};
  d.onclose=e=>{if(e.target!==d)return;try{disposePreview?.(previewHost)}finally{host.remove();previous?.focus()}};
  q('.save').onclick=async()=>{if(busy||q('.save').disabled)return;busy=true;q('main').inert=true;q('.close').disabled=true;q('output').textContent='';const value=structuredClone(draft);value.nickname=value.nickname.trim();
    try{await save(value);d.close()}catch{q('output').textContent='저장하지 못했어요. 다시 시도해 주세요.'}finally{busy=false;q('main').inert=false;q('.close').disabled=false;q('.save').disabled=!draft.nickname.trim()}};
  d.showModal();draw();try{d.focus({preventScroll:true})}catch(e){}/* 원본과 같게 창 자체에 초점 */if(entry==='name')openName();
  return {close:()=>{if(!busy)d.close()}};
}
