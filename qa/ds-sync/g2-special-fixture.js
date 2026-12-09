/* Special Media and compositional list fixture, isolated from game data. */
'use strict';
const g2Special=[];
const g2CheckSpecial=(()=>{
const root=document.getElementById('special-matrix');
function el(tag,cls,text){const e=document.createElement(tag);e.className=cls;if(text!==undefined)e.textContent=text;return e}
function group(title){const g=el('section','special-examples');g.append(el('h3','',title));root.append(g);return g}
function sample(g,title,e,w){const wrap=el('div','special-example');wrap.style.width='min(100%, '+w+'px)';wrap.append(el('small','',title),e);g.append(wrap)}
function image(src,alt,cls=''){const i=el('img',cls);i.src=src;i.alt=alt;return i}
function push(kind,e,extra={}){g2Special.push({kind,el:e,...extra})}
function button(text,size='small',style='primary'){const b=el('button','cine-btn');b.type='button';Object.assign(b.dataset,{size,style,shape:'rounded'});b.append(el('span','cine-btn__label',text));b.addEventListener('click',()=>{document.getElementById('special-action').textContent=text+' (검수용)'});return b}
function media(kind){const e=el('div','cine-special-media');e.dataset.kind=kind;return e}
let g=group('Special Media · 4');
const front=media('card-front'),card=el('div','cine-special-media__card-front'),head=el('div','cine-special-media__card-header');head.append(el('span','cine-special-media__serial','F67'),el('span','cine-special-media__card-name','유다 벤허'),el('span','cine-special-media__stars','★★★'));
const cardArt=image('../../media/alice-dinner-poster.webp','비율 검수용 기존 상영작 이미지','cine-special-media__image');
const facts=el('dl','cine-special-media__facts');for(const [label,value] of [['직업','유대 귀족'],['출연','벤허'],['만남','날짜 · 씨네 랑데뷰 로비']])facts.append(el('dt','',label),el('dd','',value));
card.append(head,cardArt,facts);front.append(card);sample(g,'Card front · 이미지 대체 예시',front,189);push('front',front,{img:cardArt});
const back=media('card-back'),backBody=el('div','cine-special-media__card-back');backBody.append(el('p','cine-special-media__back-title','유다 벤허의 이야기'),el('p','cine-special-media__back-story','유다 벤허요. 예루살렘의 귀족 가문에서 자랐지만 로마의 지배 아래 모든 것을 잃었소. 오랜 유랑 끝에 돌아와 전차 경주장에 섰지. 잃었던 가족과 고향을 되찾고 싶었소.'));back.append(backBody);sample(g,'Card back',back,189);push('back',back);
const invite=media('invitation'),inviteImg=image('g2-invitation.svg','피그마 원본 초대장');invite.append(inviteImg);sample(g,'Invitation · 원본 SVG',invite,189);push('invitation',invite,{img:inviteImg});
const photo=media('photo'),photoBody=el('div','cine-special-media__photo'),photoImg=image('../../media/alice-dinner-20261204.jpg','비율 검수용 기존 영화 이미지','cine-special-media__image');photoBody.append(photoImg,el('p','cine-special-media__date','Paris · déc. 1979'));photo.append(photoBody);sample(g,'Photo · 이미지 대체 예시',photo,189);push('photo',photo,{img:photoImg});
g=group('List modules · 6');
function tabs(labels){const t=el('div','cine-tabs');labels.forEach((label,i)=>{const b=el('button','cine-tab',label);b.type='button';b.dataset.type='pill';b.setAttribute('aria-selected',String(i===0));b.addEventListener('click',()=>{for(const peer of t.children)peer.setAttribute('aria-selected',String(peer===b));document.getElementById('special-action').textContent=label+' (검수용)'});t.append(b)});return t}
function slot(){const e=el('article','cine-slot');e.dataset.state='default';const m=el('div','cine-slot__media');const img=image('../../qa95_assets/snack/notion/eclair.webp','에클레어');m.append(img);const label=el('div','cine-slot__label');label.append(el('span','cine-slot__name','에클레어'),el('span','cine-slot__subtitle','Éclair'));e.append(m,label);return e}
function list(){const e=el('div','cine-list-module'),grid=el('div','cine-list-module__grid');for(let i=0;i<6;i++)grid.append(slot());e.append(tabs(['간식','소품','사진']),grid);return e}
const listModule=list();sample(g,'List module · 3열',listModule,590);push('list',listModule);
const placeholder=el('div','cine-list-placeholder','맞춤 내용 자리');sample(g,'Placeholder',placeholder,590);push('placeholder',placeholder);
const ticket=el('div','cine-list-ticket'),ticketImg=image('g2-ticket.svg','피그마 원본 티켓');ticket.append(ticketImg);sample(g,'Ticket · 원본 SVG',ticket,590);push('ticket',ticket,{img:ticketImg});
function notebookRow(){const row=el('div','cine-list-row');row.dataset.style='bubble';row.dataset.cineSurface='light';const copy=el('div','cine-list-row__text');copy.append(el('span','cine-list-row__title','제목'),el('span','cine-list-row__description','설명 글'));row.append(copy,button('조사하기'));return row}
const note=el('div','cine-notebook'),noteTabs=el('div','cine-notebook__tabs'),tab=el('button','cine-tab','소문');tab.type='button';tab.dataset.type='underline';tab.dataset.tone='standard';tab.replaceChildren(el('span','cine-tab__label','소문'));tab.setAttribute('aria-selected','true');noteTabs.append(tab);const rows=el('div','cine-notebook__rows');rows.append(notebookRow(),notebookRow());note.append(noteTabs,rows);sample(g,'Notebook',note,590);push('notebook',note);
function frame(width,title,content){const f=el('div','cine-dialog-frame');f.dataset.listWidth=String(width);const h=el('header','cine-dialog-header'),hd=el('div','cine-dialog-heading');hd.append(el('h3','cine-dialog-title',title),el('p','cine-dialog-description','안내 문구'));const close=el('button','cine-icon-btn');close.type='button';close.dataset.style='plain';close.dataset.size='32';close.setAttribute('aria-label','닫기');close.append(g2Icon('plain'));h.append(hd,close);const b=el('div','cine-list-frame__body');b.append(content);const footer=el('div','cine-list-frame__footer'),actions=el('footer','cine-dialog-footer');actions.append(button('취소','xlarge','secondary'),button('확인','xlarge','primary'));footer.append(actions);f.append(h,b,footer);return f}
const listFrame=frame(640,'가방',list());sample(g,'List_1 · 640',listFrame,640);push('frame1',listFrame);
const editor=el('div','cine-list-editor'),preview=el('div','cine-list-editor__preview');preview.append(el('small','','실제 3D 프리뷰 연결 대기'));const options=el('div','cine-content-stack');options.append(tabs(['캐릭터','액세서리','색상']),el('p','cine-content-description__caption','편집 옵션 · 실제 캐릭터 및 텍스처 연결 대기'));editor.append(preview,options);const editFrame=frame(800,'캐릭터 설정',editor);sample(g,'List_2 · 800 · 구조만',editFrame,800);push('frame2',editFrame);
return function(issues){const eq=(k,a,b)=>{if(a!==b)issues.push(k+': '+a+' ≠ '+b)};const near=(k,a,b,t=.04)=>{if(Math.abs(a-b)>t)issues.push(k+': '+a+' ≠ '+b)};for(const s of g2Special){const k='special/'+s.kind,e=s.el,r=e.getBoundingClientRect(),c=getComputedStyle(e);
if(['front','back','invitation','photo'].includes(s.kind)){if(r.width===189)near(k+' height',r.height,s.kind==='photo'?221.078537:s.kind==='invitation'?189:256);eq(k+' overflow',c.overflow,'hidden')}
if(s.kind==='front'&&r.width===189){const b=e.firstElementChild.getBoundingClientRect();near(k+' inner card center',b.top+b.height/2,r.top+r.height/2,.1)}
if(s.kind==='list'){eq(k+' gap',parseFloat(c.gap),24);eq(k+' slots',e.querySelectorAll('.cine-slot').length,6);if(r.width===590)near(k+' desktop height',r.height,579.3333)}
if(s.kind==='placeholder')eq(k+' height',r.height,120);
if(s.kind==='ticket'){eq(k+' height',r.height,330);const im=e.querySelector('img').getBoundingClientRect();near(k+' source width',im.width,Math.min(r.width,matchMedia('(max-width:480px)').matches?350:390))}
if(s.kind==='notebook'){eq(k+' gap',parseFloat(c.gap),12);eq(k+' rows',e.querySelectorAll('.cine-list-row').length,2)}
if(s.kind==='frame1'||s.kind==='frame2'){const mobile=matchMedia('(max-width:480px)').matches;eq(k+' max width',parseFloat(c.maxWidth),s.kind==='frame1'?(mobile?358:640):(mobile?374:800));eq(k+' padding',parseFloat(c.paddingTop),mobile?20:24);eq(k+' footer top',parseFloat(getComputedStyle(e.querySelector('.cine-list-frame__footer')).paddingTop),mobile?8:16);eq(k+' footer actions',e.querySelectorAll('.cine-dialog-footer > .cine-btn').length,2);eq(k+' first action',e.querySelector('.cine-dialog-footer > .cine-btn').dataset.style,'secondary')}
if(s.img&&(!s.img.complete||!s.img.naturalWidth))issues.push(k+' artwork load failed');
if(r.right>innerWidth)issues.push(k+' page overflow');
}eq('special variants',g2Special.length,10)}
})();
