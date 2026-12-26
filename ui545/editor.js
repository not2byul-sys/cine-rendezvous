/* QA484 · V5.45 캐릭터 꾸미기 — 핸드오프 HTML(V5.9~V5.18)의 화면 구조를 그대로 따른 편집 창.
   editor/editor.js와 같은 인자를 받는다(캐릭터 목록·3D 미리보기·저장·패턴은 운영 그대로). 스타일은 proto.css의 편집 창 규칙을 쓴다. */
import {palette, parts, items as baseItems, itemColors, asset, defaults} from '../editor/catalog.js';
export function frameIcon(id){
  const cat=id==='cateye_tort',mod=id==='mod_white_round',square=id==='amber_sq70';
  const rim=cat?'#64331e':mod?'#ffefd3':square?'#b2631f':'#c69448';
  const lens=cat?'<path d="M10 36 Q31 38 54 45 Q55 67 36 67 Q18 68 15 47Z"/>':square?'<rect x="15" y="34" width="39" height="33" rx="4"/>':'<circle cx="34" cy="50" r="19"/>';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 100">
    <g stroke="${rim}" stroke-width="${mod?7:cat?5:square?4:3}" stroke-linejoin="round" fill="${cat?'none':mod?'#221718':'#9e4c0a'}" fill-opacity="${mod?.86:.61}">
      <path d="M53 49 Q60 45 67 49" fill="none" stroke-width="3"/>
      ${lens}<g transform="translate(120 0) scale(-1 1)">${lens}</g>
    </g></svg>`;
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
export async function openAvatarEditor({wear=null,jewels=null,nameOf=null,retroOptions=null,retroThumbs=null,initial={}, baseline={}, characters=[], patterns=[], styles=null, renderPreview, disposePreview, save, entry='character', naturalItems=null, favorites=[], onFavRemove=null, tune=null, pal=null, hairColors=null, lockOf=null, start=null/* 관리자 캐릭터 설정(box/char_admin.js): 목록 거르기 · 색 · 처음 열 탭 */}={}) {
  if (!characters.length || typeof save !== 'function') throw new Error('characters와 save 함수를 확인해 주세요.');
  const merge=(base,value)=>({...base,...value,items:{...base.items,...value.items},colors:{...base.colors,...value.colors},style:{top:'none',bottom:'none',muffler:'off',...base.style,...value.style}});
  // Optional per-game extensions. Never mutate the shared item catalogue.
  const items={...baseItems}, itemNames={...parts,hs:'헤어스타일',makeup:'메이크업',...jewels};
  const isJewel=k=>!!(jewels&&jewels[k]);
  const extras=new Set();
  if(retroOptions)for(const [key,options] of Object.entries(retroOptions)){
    const standard=baseItems[key]||(key==='hs'?[['default','기본 헤어']]:[['none','없음']]);
    items[key]=[...standard,...options];
    for(const [id] of options)extras.add(id);
  }
  const base=merge(defaults,baseline);if(!characters.some(c=>c.id===base.character))base.character=characters[0].id;
  if(tune)for(const k of Object.keys(items))items[k]=tune(k,items[k],[(base.items||{})[k],(initial.items||{})[k],(naturalItems&&(naturalItems((initial||{}).character)||{})||{})[k]]);
  let draft=merge(base,initial),tab=start?.tab||'character',part='top',accessoryPart=start?.accessoryPart||'glasses',charPart=start?.charPart||'full',busy=false,lastPk='';
  const sameStyle=(a={},b={})=>['top','bottom','muffler'].every(k=>(a[k]||(k==='muffler'?'off':'none'))===(b[k]||(k==='muffler'?'off':'none')));
  const pickChar=d=>(characters.find(c=>c.base&&c.base===d.character&&sameStyle(c.style,d.style))||characters.find(c=>!c.base&&c.id===d.character)||{}).id||d.character;
  let selChar=pickChar(draft);const previous=document.activeElement;
  const host=document.createElement('div');host.id='ui545-editor';const root=host.attachShadow({mode:'open'});
  const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('./proto.css',import.meta.url);
  const extra=document.createElement('style');extra.textContent=`:host{all:initial}dialog{font-family:'Noto Sans KR',sans-serif}.vc-avatar-demo:focus{outline:none}.vc-avatar-demo .preview .avatar canvas{display:block;object-fit:contain}.grid:where(:not(.cine-editor-options__slots)).chars button img{width:100%;height:auto;aspect-ratio:1/1.25;object-fit:contain;display:block}output{display:block;padding:0 24px 12px;color:#f0aaa5;font-size:13px}output:empty{display:none}.color-chip:where(:not(.cine-editor-chip)).pat{background:var(--chip)}.cine-editor-options__slots.chars .cine-slot__media{height:76px!important;flex:none}.cine-editor-options__slots.chars .cine-slot__media img{width:100%!important;height:100%!important;object-fit:contain}.cine-editor-options__slots.chars .cine-slot__label{height:auto!important;min-height:0!important;flex:1 1 auto}`;
  // Figma 2035060055 supersedes earlier cream fills; keep name inset and mobile layout.
  extra.textContent+=`
    /* 14-C-2 · Figma Modal / List_2(1305:45466) 안 Input Name field(654:7227) 인스턴스 1305:45335:
       글자 → 연필 순서, 미리보기 폭을 채움(FILL), 높이 · 여백 · 테두리 · 반경 · 글자는 공통 부품(input.css)의 토큰.
       안의 readonly input 은 글자 자리(__value)라 기본 모양만 지운다(값 없음 · 키워드만). */
    .preview .look-name{width:100%;margin:0;flex:none;text-align:center;color:var(--fg);font-size:var(--type-size-14);font-weight:var(--type-weight-medium);line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .preview .cine-name-field{width:100%;cursor:pointer}
    .cine-name-field__value{flex:1;width:100%;height:100%;margin:0;padding:0;border:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer;text-align:left}
    .cine-name-field__value:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
    @media(min-width:761px){
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview{background:var(--panel);gap:12px;padding:16px}
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview .cine-name-field{background:var(--ds-p-color-39252c)} /* 인스턴스 1305:45335 에서 덮어쓴 채움 #39252C(노드에는 미바인딩) — 같은 값의 새 토큰 */
    }
    @media(max-width:760px){
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview{grid-template-columns:minmax(0,154fr) minmax(0,162fr);grid-template-rows:auto clamp(130px,22dvh,186px);gap:4px 8px;padding:8px 12px;background:#39252c}
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview .look-name{grid-column:1/-1;grid-row:1;font-size:var(--type-size-13)}
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview .avatar{grid-column:1;grid-row:2;min-width:0;border-radius:8px;background:transparent}
      dialog:has(>main>.preview>.avatar).vc-avatar-demo .preview .cine-name-field{grid-column:2;grid-row:2;align-self:center}
    }
  `;
  /* 14-C-2: 공통 Input 부품 CSS 를 편집 창(shadow DOM) 안에도 로드. 토큰(사용자 정의 속성)은 문서에서 상속된다 */
  const inputCss=document.createElement('link');inputCss.rel='stylesheet';inputCss.href=new URL('./components/input.css',import.meta.url);
  const load=(l,nm)=>new Promise((res,rej)=>{l.onload=res;l.onerror=()=>rej(new Error(nm+' 로드 실패'))});
  const masterLinks=['modal-master.css','button.css','selection.css','inventory.css','media-master.css','special-content.css','world-feedback.css'].map(file=>{const l=document.createElement('link');l.rel='stylesheet';l.href=new URL('./components/'+file,import.meta.url);return [l,file]});
  const ready=Promise.all([load(css,'proto.css'),load(inputCss,'input.css'),...masterLinks.map(([l,file])=>load(l,file))]);root.append(css,inputCss,...masterLinks.map(([l])=>l),extra);
  const E=(tag,cls,t)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(t!=null)x.textContent=t;return x},B=(t,fn,cls)=>{const x=E('button',cls,t);x.type='button';x.onclick=fn;return x};
  const d=E('dialog','vc-avatar-demo');d.setAttribute('aria-labelledby','editor-title');
  d.innerHTML=`<header><div><h2 id="editor-title">캐릭터 꾸미기</h2><p>오늘 극장에서 만날 나의 모습</p></div><button class="close" aria-label="닫기"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header><main><section class="preview"><p class="look-name" aria-live="polite"></p><div class="avatar"></div><div class="name-row vc-name-field cine-name-field"><input class="cine-name-field__value" readonly maxlength="10" aria-label="내 캐릭터 이름, 눌러서 수정" aria-haspopup="dialog"><button class="nm-edit cine-name-field__edit" type="button" aria-label="이름 수정"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 4 4 4M4 20l4-.8L20 7.2a2.8 2.8 0 0 0-4-4L4 15.2Z"/></svg></button></div></section><section class="controls cine-editor-options"><nav class="cine-tabs" aria-label="꾸미기 메뉴"></nav><div class="options cine-editor-options__scroll"></div></section><footer><button class="reset cine-btn" data-size="xlarge" data-style="secondary" aria-label="모든 꾸미기 초기화" title="모든 꾸미기 초기화">초기화</button><button class="save cine-btn" data-size="xlarge" data-style="primary">저장</button></footer></main><output role="alert"></output><dialog class="nm-modal" aria-labelledby="nm-title"><form method="dialog"><header class="cine-dialog-header"><div class="cine-dialog-heading"><h3 id="nm-title" class="cine-dialog-title">이름 수정</h3></div></header><div class="cine-content-stack"><div class="cine-content-section"><div class="cine-content-section__body"><input class="cine-input" maxlength="10" aria-label="닉네임" aria-describedby="nm-hint"><small id="nm-hint">최대 10자까지 입력할 수 있어요</small></div></div></div><div class="nm-btns cine-dialog-footer"><button type="button" value="cancel" class="cine-btn" data-size="xlarge" data-style="secondary">취소</button><button type="button" value="ok" class="pri cine-btn" data-size="xlarge" data-style="primary">확인</button></div></form></dialog>`;
  root.append(d);document.body.append(host);try{await ready}catch(e){host.remove();throw e}
  const q=s=>d.querySelector(s),panel=q('.options'),previewHost=q('.avatar'),name=q('.preview input');
  const select=(b,v)=>{b.setAttribute('aria-pressed',String(!!v))};
  /* 17(12/11 서인님 · Figma 1671:16693): 메뉴마다 같은 상단 줄 = 제목(왼쪽) + 초기화 아이콘 버튼(오른쪽). 메뉴 초기화는 그 메뉴 내용만, 하단 「초기화」는 전체 */
  const RESET_SVG='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/></svg>';
  const heading=(text,label,fn,cls='')=>{const h=E('h3',('cine-editor-options__heading '+cls).trim(),text),r=B('',fn,'cine-editor-options__reset');r.innerHTML=RESET_SVG;r.setAttribute('aria-label',label);r.title=label;h.append(r);return h};
  /* 12/12 서인님: 슬롯 이름은 한 줄 말줄임, 잘린 이름은 hover · 터치 때 공통 검정 툴팁(.cine-tooltip)으로 전체 이름. 브라우저 기본 툴팁(title)은 쓰지 않는다 */
  const tip=E('div','cine-tooltip editor-name-tip');tip.setAttribute('role','tooltip');tip.hidden=true;d.append(tip);let tipT=0;
  const hideTip=()=>{clearTimeout(tipT);tip.hidden=true};
  const showTip=slot=>{return/* 12/22 03:45 서인님 「긴 이름은 툴팁 없이 말줄임만」 */;const nm=slot&&slot.querySelector('.cine-slot__name');if(!nm||nm.scrollWidth<=nm.clientWidth+1){hideTip();return}tip.textContent=nm.textContent;tip.hidden=false;const r=slot.getBoundingClientRect(),dr=d.getBoundingClientRect(),tw=tip.offsetWidth;tip.style.left=Math.max(8,Math.min(dr.width-tw-8,r.left-dr.left+r.width/2-tw/2))+'px';tip.style.top=(r.bottom-dr.top+6)+'px'};
  d.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const sl=e.target.closest&&e.target.closest('.cine-editor-options__slots>.cine-slot');if(sl)showTip(sl)});
  d.addEventListener('pointerout',e=>{const sl=e.target.closest&&e.target.closest('.cine-editor-options__slots>.cine-slot');if(sl&&!sl.contains(e.relatedTarget))hideTip()});
  d.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'){return}const sl=e.target.closest&&e.target.closest('.cine-editor-options__slots>.cine-slot');if(!sl){hideTip();return}showTip(sl);clearTimeout(tipT);tipT=setTimeout(hideTip,1800)},true);
  /* 12/25 15:53 서인님: 미리보기 위에 고른 패션 이름. 상의 · 하의를 따로 골랐으면 그 이름들 */
  const lookName=()=>{const st=draft.style||{},c=characters.find(x=>x.id===selChar)||favorites.find(x=>x.id===selChar||x.id===draft.character),own=c&&c.style&&sameStyle(c.style,st),pick=wear?[wear.top.find(x=>x.id===st.top),[...wear.bottom,...wear.dress].find(x=>x.id===st.bottom)].filter(Boolean).map(x=>x.label):[];return !own&&pick.length?pick.join(' · '):c?c.label:nameOf&&nameOf(draft.character)||''};
  function refresh(){name.value=draft.nickname;{const t=lookName(),n=q('.look-name');if(n.textContent!==t)n.textContent=t;}q('.save').disabled=busy||!draft.nickname.trim()||draft.nickname.length>10;
    /* 닉네임만 바뀌면 미리보기를 다시 그리지 않는다(QA422) */const face=tab==='accessory'&&(accessoryPart==='makeup'||(accessoryPart==='glasses'&&draft.items.glasses==='mod_white_round')||(accessoryPart==='shoes'&&draft.items.shoes==='hightop_80s'));
    const pk=JSON.stringify({...draft,nickname:0,face});if(pk!==lastPk){lastPk=pk;if(renderPreview)renderPreview(previewHost,structuredClone(draft),face);else{const c=characters.find(x=>x.id===selChar);previewHost.replaceChildren();if(c){const im=new Image();im.src=c.image;im.alt=c.label;previewHost.append(im)}}}}
  /* 공통 슬롯 구조: button.cine-slot > .cine-slot__media(그림) + .cine-slot__label > .cine-slot__name */
  function slotize(b,variant,media,name){b.classList.add('cine-slot');b.dataset.variant=variant;const m=E('span','cine-slot__media');if(media){m.append(media);if(media.style?.transform)m.style.overflow='hidden';}const l=E('span','cine-slot__label');l.append(E('span','cine-slot__name',name));b.append(m,l)}
  /* 12/26 서인님: 의상 회원 등급별 잠금 — 공통 슬롯의 비활성 모양 + 등급 배지 */
  const lockSlot=(b,id,label)=>{const g=lockOf&&lockOf(id);if(!g)return;b.dataset.disabled='true';b.setAttribute('aria-disabled','true');b.setAttribute('aria-label',label+', '+g+' 회원부터');b.onclick=null;b.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation()},true);b.append(E('span','cine-slot__badge',g))};
  function appendPalette(part){const pick=E('div','color-picker');const section=E('section','color-section'),chips=E('div','color-chips cine-editor-palette'),apply=v=>{const pos=panel.scrollTop;draft.colors[part]=v==null?base.colors[part]:v;draw();panel.scrollTop=pos},title=heading('색상',parts[part]+' 색상 초기화 (기본색 복원)',()=>apply(null));section.append(title);
      for(const hex of pal||palette){const b=B('',()=>apply(hex),'color-chip cine-editor-chip');b.dataset.kind='color';const swatch=E('span','cine-editor-chip__swatch');b.append(swatch);b.style.setProperty('--chip',hex);b.style.setProperty('--chip-color',hex);b.setAttribute('aria-label',hex+' 색상 적용');select(b,String(draft.colors[part]||'').toUpperCase()===hex.toUpperCase());chips.append(b)}section.append(chips);pick.append(section);
      if(patterns.length&&['top','bottom','hat'].includes(part)){const ps=E('section','color-section'),pg=E('div','color-chips cine-editor-palette');ps.append(E('h3','','패턴'));for(const p of patterns){const b=B('',()=>apply(p.id),'color-chip pat cine-editor-chip');const swatch=E('span','cine-editor-chip__swatch');swatch.style.background=`url(${p.img}) center / cover`;b.append(swatch);b.style.setProperty('--chip',`url(${p.img}) center / cover`);b.setAttribute('aria-label',(p.name||'패턴')+' 적용');if(p.name)b.title=p.name;select(b,draft.colors[part]===p.id);pg.append(b)}ps.append(pg);pick.append(ps)}panel.append(pick)}
  function draw(){hideTip();panel.replaceChildren();const controls=q('.controls');controls.dataset.tab=tab;controls.dataset.part=tab==='hair'?'hs':tab==='accessory'?accessoryPart:tab==='color'?part:'character';for(const b of q('nav').children){select(b,b.dataset.tab===tab);b.setAttribute('aria-selected',String(b.dataset.tab===tab))}
    /* 12/25 13:21 서인님: 캐릭터 탭 = 전체코디 / 상의 / 하의 / 원피스 / 찜한패션(액세서리와 같은 칩). 상단 「찜한 패션」 탭은 없앰 */
    if(tab==='character'&&wear){wear.stop?.();const chips=E('div','cine-editor-options__parts');chips.style.flexWrap='wrap';chips.setAttribute('aria-label','캐릭터 의상 종류');for(const [k,t] of [['full','캐릭터 선택'],['top','상의'],['bottom','하의'],['dress','원피스'],['fav','찜한 패션']]){const b=B(t,()=>{charPart=k;draw();panel.scrollTop=0});b.classList.add('cine-chip');Object.assign(b.style,{whiteSpace:'nowrap',flex:'none'});b.dataset.part=k;select(b,charPart===k);chips.append(b)}panel.append(chips)}
    if(tab==='character'&&wear&&['top','bottom','dress'].includes(charPart)){const slot=charPart==='top'?'top':'bottom',grid=E('div','grid chars cine-editor-options__slots'),cur=(draft.style||{})[slot]||'none',dressOn=wear.dress.some(x=>x.id===(draft.style||{}).bottom);
      const pickWear=id=>{const pos=panel.scrollTop,st={top:'none',bottom:'none',muffler:'off',...draft.style};if(charPart==='dress'){st.top='none';st.bottom=id;draft.colors.top=null}else{if(charPart==='top'&&dressOn&&id!=='none'){st.bottom='none';draft.colors.bottom=null}st[slot]=id}draft.colors[slot]=null;draft.style=st;selChar=pickChar(draft);draw();panel.scrollTop=pos};
      const none=B('',()=>pickWear('none')),mark=E('span','cine-slot__empty','∅');mark.setAttribute('aria-hidden','true');slotize(none,'editor-character',mark,'기본');none.setAttribute('aria-label','캐릭터 기본 옷으로');select(none,charPart==='top'?cur==='none':charPart==='dress'?!dressOn:cur==='none'||dressOn);grid.append(none);
      for(const it of wear[charPart]){const im=new Image();im.alt='';im.style.visibility='hidden';wear.thumb(slot,it.id,src=>{if(src){im.src=src;im.style.visibility=''}});const b=B('',()=>pickWear(it.id));slotize(b,'editor-character',im,it.label);b.setAttribute('aria-label',it.label);select(b,cur===it.id);lockSlot(b,it.id,it.label);grid.append(b)}appendPalette(charPart==='dress'?'top':slot);panel.append(grid)}
    else if(tab==='character'||tab==='fav'){const favOn=tab==='fav'||(wear&&charPart==='fav'),list=favOn?favorites:characters;/* 12/22 03:36 서인님: 「찜한 패션」 메뉴 = 캐릭터 목록과 같은 슬롯 · 같은 동작 */if(favOn&&!list.length){const em=E('p','cine-content-description__caption','NPC에게 「패션이 멋져요」라고 말하면 그 옷이 여기 찜돼요.');panel.append(em);refresh();return}/* 12/12 00:20 서인님: 캐릭터 탭은 제목 · 초기화 없이 목록만(캐릭터를 고르면 색 · 무늬 · 액세서리가 새 캐릭터 기본으로 돌아가므로) */const grid=E('div','grid chars cine-editor-options__slots');for(const c of list){const b=B('',()=>{draft.character=c.base||c.id;/* 12/12 00:20 서인님: 캐릭터를 고르면 기존 색 · 무늬 · 액세서리를 모두 지우고 새 캐릭터의 기본 상태로 */let nb={};try{if(typeof naturalItems==='function')nb=naturalItems(draft.character)||{}}catch(e){}for(const k of Object.keys(items)){draft.items[k]=nb[k]!=null?nb[k]:(['none','default'].find(v=>items[k].some(([id])=>id===v))||items[k][0][0]);draft.colors[k]=null}for(const k of Object.keys(draft.colors||{}))draft.colors[k]=null;if(c.base||styles===null)draft.style={top:'none',bottom:'none',muffler:'off',...(c.style||{})};if(c.colors)Object.assign(draft.colors,c.colors)/* 12/22 05:12: 선택지에 정해 둔 무늬 */;selChar=c.id;draw()});slotize(b,'editor-character',c.image?(()=>{const im=new Image();im.alt='';im.src=c.image;return im})():null,c.label);/* 79 · 12/12 구조 게이트: 편집 슬롯도 공통 슬롯(.cine-slot) 마스터의 편집 변형으로 */b.setAttribute('aria-label',c.label);select(b,selChar===c.id);if(!favOn)lockSlot(b,c.id,c.label);if(favOn&&typeof onFavRemove==='function'){/* 12/22 05:45 서인님: 찜한 패션 슬롯 = 기존 슬롯 삭제 버튼(호버 · 터치 기기는 항상) */const del=E('span','iv-delete cine-icon-btn cine-slot__delete');del.setAttribute('role','button');del.tabIndex=0;del.dataset.style='danger';del.dataset.size='32';del.setAttribute('aria-label',c.label+' 찜 삭제');del.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';const rm=ev=>{ev.preventDefault();ev.stopPropagation();try{onFavRemove(c.id)}catch(e){}const i=favorites.indexOf(c);if(i>=0)favorites.splice(i,1);draw()};del.addEventListener('click',rm);del.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' ')rm(ev)});b.append(del)}grid.append(b)}panel.append(grid)}
    else if(tab==='accessory'||tab==='hair'){const hairTab=tab==='hair',groups=hairTab?['hs']:Object.keys(items).filter(k=>k!=='hs'),defaultHair=hairTab?(naturalItems?.(draft.character)?.hs||'default'):null;/* 79(12/12 서인님 · 운영 구조 이식): 바로가기 칩 + 모든 부위 그룹 목록. 칩을 누르면 그 그룹으로 스크롤 */const shortcut=E('div','cine-editor-options__parts');shortcut.style.flexWrap='wrap';shortcut.setAttribute('aria-label','액세서리 종류');const secs={};
      if(!hairTab)for(const key of groups){if(isJewel(key)&&key!==Object.keys(jewels)[0])continue;/* 12/25 15:53 서인님: 쥬얼리 = 칩 하나, 아래에 머리띠 · 스카프 · 귀걸이 · 목걸이 · 팔찌 · 시계 */const b=B(isJewel(key)?'쥬얼리':itemNames[key],()=>{accessoryPart=key;refresh();q('.controls').dataset.part=key/* 고른 부위가 화면 상태(data-part)에도 남게 */;for(const x of shortcut.children)select(x,x.dataset.part===key);const t=secs[key];if(t)panel.scrollTo({top:panel.scrollTop+t.getBoundingClientRect().top-panel.getBoundingClientRect().top-shortcut.offsetHeight-8,behavior:'smooth'})/* 제목까지 보이게 */});b.classList.add('cine-chip');Object.assign(b.style,{whiteSpace:'nowrap',flex:'none'});b.dataset.part=key;select(b,accessoryPart===key||isJewel(key)&&isJewel(accessoryPart));shortcut.append(b)}if(!hairTab)panel.append(shortcut);
      else if('hair' in draft.colors){
        const section=E('section','group cine-editor-options__group'),chips=E('div','color-chips cine-editor-palette');
        const dye=hex=>{const pos=panel.scrollTop;draft.colors.hair=hex;draw();panel.scrollTop=pos};
        section.append(heading('헤어 컬러','기본 머리색으로 초기화',()=>dye(null)));
        for(const [name,hex] of hairColors||[['블랙','#211D1C'],['다크 브라운','#39261F'],['초콜릿','#593727'],['밤색','#804D32'],['코퍼','#AC5937'],['와인','#713338'],['캐러멜','#B58150'],['허니 블론드','#D4AD68'],['샴페인 블론드','#EAD6AD'],['애쉬 브라운','#877568'],['실버','#BAB5AF'],['아이보리','#EEE7D9']]){
          const b=B('',()=>dye(hex),'color-chip cine-editor-chip');
          b.dataset.kind='color';b.title=name;b.setAttribute('aria-label',name+' 머리색 적용');
          b.append(E('span','cine-editor-chip__swatch'));
          for(const key of ['--chip','--chip-color'])b.style.setProperty(key,hex);
          select(b,draft.colors.hair===hex);chips.append(b);
        }
        section.append(chips);panel.append(section);
      }
      for(const k of groups){const sec=E('section','group cine-editor-options__group');secs[k]=sec;sec.append(heading(itemNames[k],itemNames[k]+' 초기화',()=>{draft.items[k]=hairTab?defaultHair:base.items[k];draft.colors[k]=base.colors[k];const pos=panel.scrollTop;draw();panel.scrollTop=pos}));const grid=E('div','grid cine-editor-options__slots');
        for(const [id,n] of items[k]){if(hairTab&&id==='default'&&defaultHair!=='default')continue;const b=B('',()=>{draft.items[k]=id;/* QA161: 카드에 보이는 아이템 색 그대로 */if(itemColors[id])draft.colors[k]=itemColors[id];else if(id==='default'||id==='none'||extras.has(id))draft.colors[k]=null;if(k in parts)part=k;if(!hairTab)accessoryPart=k;const pos=panel.scrollTop;draw();panel.scrollTop=pos});slotize(b,'editor',['none','default'].includes(id)?(()=>{const e=E('span','cine-slot__empty','∅');e.setAttribute('aria-hidden','true');return e})():(()=>{const im=new Image();im.alt='';if(k==='glasses'&&extras.has(id)){im.src=frameIcon(id);im.style.objectFit='contain'}else if(extras.has(id)){
          const src=retroThumbs?.(k)[id];
          if(!src)return E('span','cine-slot__empty','◇');
          im.src=src;im.style.objectFit='contain';
          im.style.transformOrigin=k==='shoes'?'center bottom':k==='bag'?'center 58%':'center top';
          im.style.transform='scale('+(k==='makeup'||/^(dome|curve|jw)_/.test(id)?1:k==='bag'?1.35:k==='shoes'?2.5:2.25)+')';
        }else im.src=asset(id+'.png');return im})(),n);b.setAttribute('aria-label',n);select(b,draft.items[k]===id);grid.append(b)}sec.append(grid);panel.append(sec);if(!hairTab&&k in parts&&draft.items[k]!=='none')appendPalette(k)}}
    else appendPalette(part);
    refresh()}
  for(const [k,t] of [['character','캐릭터'],...(items.hs?[['hair','헤어스타일']]:[]),['accessory','액세서리'],...(wear?[]:[['top','상의'],['bottom','하의'],['fav','찜한 패션']])]){const b=B(t,()=>{tab=k;if(k==='top'||k==='bottom')part=k;draw();panel.scrollTop=0});b.dataset.tab=k;b.classList.add('cine-tab');b.dataset.type='pill';b.setAttribute('role','tab');q('nav').setAttribute('role','tablist');if(items.hs){Object.assign(q('nav').style,{display:'flex',overflowX:'auto',flexWrap:'nowrap'});Object.assign(b.style,{flex:'1 0 auto',whiteSpace:'nowrap'})}q('nav').append(b)}
  const nm=q('.nm-modal'),nmIn=nm.querySelector('input'),nmOk=nm.querySelector('[value=ok]');
  const openName=()=>{if(nm.open||busy)return;nm.returnValue='';nmIn.value=draft.nickname;nmOk.disabled=!nmIn.value.trim();nm.showModal();nmIn.focus();nmIn.select()};
  q('.nm-edit').onclick=openName;name.onclick=openName;name.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openName()}};nmIn.oninput=()=>{nmOk.disabled=!nmIn.value.trim()};
  const finishName=okay=>{if(!nm.open)return;if(okay){const v=nmIn.value.trim().slice(0,10);if(!v)return;draft.nickname=v;refresh()}nm.close(okay?'ok':'cancel')};
  nm.querySelector('[value=cancel]').onclick=e=>{e.preventDefault();e.stopPropagation();finishName(false)};nmOk.onclick=e=>{e.preventDefault();e.stopPropagation();finishName(true)};nm.querySelector('form').onsubmit=e=>{e.preventDefault();e.stopPropagation();finishName(true)};
  nmIn.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&!e.isComposing){e.preventDefault();finishName(true)}};nm.oncancel=e=>{e.preventDefault();e.stopPropagation();finishName(false)};nm.onclose=e=>{e.stopPropagation();nm.returnValue='';if(d.open)q('.nm-edit').focus()};
  for(const t of ['pointerdown','pointerup','click','wheel','keydown','keyup','touchstart','touchend'])d.addEventListener(t,e=>e.stopPropagation());
  q('.reset').onclick=()=>{draft=structuredClone(base);selChar=pickChar(draft);draw()};
  q('.close').onclick=()=>{if(!busy)d.close()};d.oncancel=e=>{if(busy)e.preventDefault()};
  d.onclose=e=>{if(e.target!==d)return;try{disposePreview?.(previewHost)}finally{host.remove();previous?.focus()}};
  q('.save').onclick=async()=>{if(busy||q('.save').disabled)return;busy=true;q('main').inert=true;q('.close').disabled=true;q('output').textContent='';const value=structuredClone(draft);value.nickname=value.nickname.trim();
    try{await save(value);d.close()}catch{q('output').textContent='저장하지 못했어요. 다시 시도해 주세요.'}finally{busy=false;q('main').inert=false;q('.close').disabled=false;q('.save').disabled=!draft.nickname.trim()}};
  d.showModal();draw();try{d.focus({preventScroll:true})}catch(e){}/* 원본과 같게 창 자체에 초점 */if(entry==='name')openName();else if(start?.accessoryPart)requestAnimationFrame(()=>q(`.cine-editor-options__parts [data-part="${start.accessoryPart}"]`)?.click());
  return {close:()=>{if(!busy)d.close()}};
}
