/* QA484 · V5.45 UI 이식 — 핸드오프 컴포넌트(proto.js)를 운영 기능에 연결한다.
   원칙: 운영의 데이터·서버·3D·동작 함수는 그대로 부르고, 화면만 바꾼다.
   ?ui545=0 으로 열면 이 레이어가 통째로 꺼져 이전 화면으로 돌아간다. */
(()=>{'use strict';
if(/[?&]ui545=0\b/.test(location.search)||typeof createCinemaHUD!=='function'||typeof createCinemaModal!=='function')return;
const D=document,$=id=>D.getElementById(id),E=(t,c,s)=>{const n=D.createElement(t);if(c)n.className=c;if(s!=null)n.textContent=s;return n};
const safe=(fn,d)=>{try{return fn()}catch(e){return d}};
const shown=e=>!!e&&!e.hidden&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
D.documentElement.classList.add('ui545');
const root=E('div');root.id='ui545';root.dataset.hide='true';D.body.appendChild(root);
const U=window.UI545={root};
// Mobile Safari toolbars can resize the visible viewport independently of the layout viewport.
// Keep HUD positioning within the visible rectangle; never disable user pinch zoom.
{
 const vv=window.visualViewport,st=D.documentElement.style;
 let frame=0;
 const syncViewport=()=>{
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   const normal=vv&&innerWidth<=699&&Math.abs(vv.scale-1)<.01;
   const x=normal?Math.max(0,vv.offsetLeft):0,y=normal?Math.max(0,vv.offsetTop):0;
   const right=normal?Math.max(0,innerWidth-vv.width-x):0;
   const bottom=normal?Math.max(0,innerHeight-vv.height-y):0;
   for(const [k,v] of Object.entries({top:y,right,bottom,left:x}))st.setProperty('--vc-vv-'+k,Math.round(v)+'px');
  });
 };
 vv?.addEventListener('resize',syncViewport);vv?.addEventListener('scroll',syncViewport);
 addEventListener('resize',syncViewport);addEventListener('pageshow',syncViewport);syncViewport();
}


/* ── 공통 모달 ─────────────────────────────────────────── */
let activeKey=null;
const modal=createCinemaModal({mount:D.body,onChange:open=>{if(!open)activeKey=null;syncSoon()}});U.modal=modal;
const ok=(label='확인',onClick)=>({label,primary:true,onClick});const cancel={label:'취소',cancel:true};
const notify=t=>safe(()=>toast(t));
U.confirm=(title,description,label,fn)=>modal.open({notice:true,title,description,buttons:[cancel,ok(label,fn)]});
U.notice=(title,description)=>modal.open({notice:true,title,description,buttons:[ok()]});

/* ── HUD: 로비 ─────────────────────────────────────────── */
const chN=()=>safe(()=>CFG.CHANNELS.length,5)/* 핸드오프: 채널 01~05 */,cap=()=>safe(()=>CFG.CHANNELS[0].cap,30);
// The handoff's embedded SVG images use matching 14/18px viewBoxes. Normalize
// their strokes before mounting; CSS cannot reach paths inside an <img>.
for(const key of ['chevron','music','mute','help','settings']){
 const asset=window.CINEMA_HUD_ASSETS?.[key];
 if(!asset?.startsWith('data:image/svg+xml;base64,'))continue;
 const svg=atob(asset.split(',')[1]).replace(/stroke-width="[^"]+"/g,'stroke-width="1.33"');
 window.CINEMA_HUD_ASSETS[key]='data:image/svg+xml;base64,'+btoa(svg);
}
const hud=createCinemaHUD(root,{channels:Array.from({length:chN()},(_,i)=>String(i+1).padStart(2,'0')),capacity:cap(),onAction:(key,v)=>{
 if(key==='channel-select'){const i=parseInt(v,10)-1,cur=parseInt(safe(()=>$('cnt').textContent,'1'),10)-1;if(i!==cur)safe(()=>A.chsel({i:String(i)}));syncSoon();return}
 if(key==='music'){const b=$('lobbyMusic');if(b)b.click();syncSoon();return}
 if(key==='mute'){safe(()=>CinemaAudio.setMuted(!CinemaAudio.muted));syncSoon();return}
 if(key==='help'){openHelp();return}
 if(key==='settings'){openSettings();return}
}});U.hud=hud;
const base=hud.element,baseDock=base.querySelector('.vc-dock'),baseSys=base.querySelector('.vc-system'),baseChan=base.querySelector('.vc-channel');
baseSys.querySelector('[data-action=help]')?.remove();
baseSys.querySelectorAll('button').forEach(b=>b.classList.add('cine-hud-glass-control'));
const musicButton=baseSys.querySelector('[data-action=music]');
const lobbyTools=E('div','vc-lobby-tools');
baseChan.before(lobbyTools);
lobbyTools.append(baseChan);
baseSys.querySelector('[data-action=settings]').before(musicButton);
baseSys.querySelector('[data-action=mute]').hidden=true;
base.querySelector('.vc-action').remove();/* 상황 액션은 운영 #ctxbar가 맡는다 */
base.querySelector('.vc-toast').remove();/* Runtime uses the single #toast status node. */
const liveToast=D.getElementById('toast');if(liveToast)liveToast.classList.add('cine-notice-toast');
/* ── HUD: 상영관·아지트 ─────────────────────────────────── */
const layer=E('div','vc-hud vc-zone-hud');layer.dataset.theme='cream';layer.hidden=true;root.appendChild(layer);
const zLeft=E('div','vc-zone-left'),zSys=E('div','vc-system'),zDock=E('nav','vc-dock cine-hud-dock');zDock.setAttribute('aria-label','퀵메뉴');layer.append(zLeft,zSys,zDock);
for(const t of ['pointerdown','pointerup','pointermove','click','dblclick','wheel','touchstart','touchend'])layer.addEventListener(t,e=>{if(e.target.closest('button,.vc-dock,.vc-zone-vol'))e.stopPropagation()});

const ICON={bag:'bag',book:'notebook'/* 수집함 = 원래 아이콘 */,diary:'diary'/* 12/22 03:12 서인님: 수첩 = 예전 독바 수첩 모양 아이콘(QA378 book) */,tt:'film',avatar:'character',camshot:'camera',qa371map:'seat',qa219play:'reel'/* 12/11 칸반 45: Figma Icon / HUD / film reel 507:903(phosphor/film-reel · 18px · 1.33px) — 착석 독바 1425:29504 */,qa219stop:'stop'/* 12/22 02:47 서인님: 잠시멈춤 = 정지 아이콘 */,usherCall:'usher'/* 12/22 02:47: 안내원 부르기(손전등) */,qa219eat:'snack',qa194react:'smile'/* 194 */,qa230buy:'snack',exithall:'exit',goup:'exit',qa199out:'exit',qa52out:'exit'};
const LABEL={qa219stop:'잠시멈춤'/* 12/22 02:47 서인님: 일시정지 → 잠시멈춤 */};
const PATHS={external:'<path d="M13 5h6v6m0-6-9 9m8-1v6H5V6h6"/>',sound:'<path d="M11 5 6 9H3v6h3l5 4V5Zm4 3a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',exit:'<path d="M10 17l5-5-5-5m5 5H3m10-9h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>'};
const pathIcon=k=>{const s=E('span');s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+PATHS[k]+'</svg>';return s.firstChild};
const sysIcon=k=>{const im=base.querySelector('.vc-system button[data-action="'+k+'"] img');return im?im.cloneNode(true):pathIcon('sound')};
const press=src=>{if(!src)return;src.click()};
/* 12/05: 숨김 값이 실제로 바뀔 때만 쓴다(같은 값 재기록 → 변경 감시기 → 40ms 뒤 재동기화 반복 방지) */
const setH=(el,v)=>{v=!!v;if(el&&el.hidden!==v)el.hidden=v};

/* 퀵메뉴: 운영 #act의 버튼을 그대로 비춘다(구성·순서·비활성·열림 표시는 운영이 정한다) */
let dockSig='';
function mirrorDock(dock,inHall,club){const act=$('act');const src=(act?[...act.querySelectorAll(':scope>button[data-a]')]:[]).filter(b=>!(club&&b.dataset.a==='tt'))/* 아지트 퀵메뉴: 가방·수집함·캐릭터·카메라 */;
 const playing=inHall&&src.some(b=>b.dataset.a==='qa219stop');
 const sig=(inHall?'H':club?'C':'L')+(playing?'P':'')+src.map(b=>[b.dataset.a,b.querySelector('span')?b.querySelector('span').textContent:b.textContent,b.getAttribute('aria-disabled')==='true'?1:0,b.disabled?1:0,b.hidden?1:0].join(':')).join('|');
 if(sig!==dockSig||dock.childElementCount!==src.length){dockSig=sig;dock.replaceChildren();
  src.forEach(b=>{const a=b.dataset.a,sp=b.querySelector('span'),label=(LABEL[a]||(sp?sp.textContent:b.textContent).trim()),n=E('button','cine-hud-item');n.type='button';n.dataset.src=a;n.setAttribute('aria-label',b.getAttribute('aria-label')||label);n.setAttribute('aria-pressed','false');
   if(ICON[a])n.append(playing&&window.cinemaPlayingDockIcon?window.cinemaPlayingDockIcon(ICON[a]):window.cinemaDockIcon(ICON[a]));else{const sv=b.querySelector('svg');if(sv){const c=sv.cloneNode(true);c.setAttribute('class','src');n.append(c)}}
   n.append(E('span','',label));if(b.getAttribute('aria-disabled')==='true')n.setAttribute('aria-disabled','true');n.disabled=b.disabled;n.hidden=b.hidden;
   n.onclick=()=>{const live=[...$('act').querySelectorAll(':scope>button[data-a]')].find(x=>x.dataset.a===a);press(live)};
   /* 12/01: 입장/착석만으로 좌석표·영화관람을 활성 표시하지 않는다. */dock.append(n)})}
 /* 열려 있는 창의 버튼 표시 */
 [...dock.children].forEach((n,i)=>{const s=src[i];const seatMap=n.dataset.src==='qa371map'&&shown($('qa127map'))&&!$('qa127map').classList.contains('min');const on=seatMap||(!/^qa(219play|219stop|371map)$/.test(n.dataset.src)&&((s&&s.classList.contains('qa373on'))||(!!activeKey&&n.dataset.src===activeKey)));{const v=String(!!on);if(n.getAttribute('aria-pressed')!==v)n.setAttribute('aria-pressed',v)}});
 if(inHall)dock.dataset.playing=String(playing);else delete dock.dataset.playing}

/* 206(12/15 서인님): 소리 버튼 왼쪽 볼륨 슬라이더(항상 표시) — 상영관 = 영화 소리(운영 #qa157vol), 아지트 = 스크린 영상 소리 */const volSlider=(label,get,set)=>{const w=E('label','cine-hud-volume');w.title=label;const r=E('input');r.type='range';r.min='0';r.max='100';r.step='1';r.value=String(get());r.setAttribute('aria-label',label);r.style.setProperty('--v',r.value+'%');r.oninput=()=>{r.style.setProperty('--v',r.value+'%');set(+r.value)};['pointerdown','click'].forEach(t=>r.addEventListener(t,e=>e.stopPropagation()));w.append(r);return w};
/* 12/26 17:25 서인님(크롬 영상 플레이어 화면): /box/ 상단 소리 = 볼륨 막대와 스피커를 한 알약으로. 마우스를 올리거나 포커스하면 막대가 펼쳐짐, 터치 기기는 늘 펼침. 모양 = box/film_ui.js .bx-vol */
const volPair=(w,b)=>{if(!w||!/\/box\//.test(location.pathname))return [w,b].filter(Boolean);const g=E('div','bx-vol'),r=w.querySelector('input'),P='<path d="M3 9v6h4l5 5V4L7 9H3z"/>',draw=()=>{const off=b.getAttribute('aria-pressed')!=='true'||+r.value===0,k=off?'0':+r.value<50?'1':'2';if(b.dataset.k===k)return;b.dataset.k=k;b.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+(k==='0'?'<path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/>':P+'<path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v8.05A4.5 4.5 0 0 0 16.5 12z"/>'+(k==='2'?'<path d="M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>':''))+'</svg>'};
 b.className='bx-vol__b';const muted=()=>b.getAttribute('aria-pressed')!=='true';if(muted())r.style.setProperty('--v','0%');r.addEventListener('input',()=>{if(+r.value>0&&muted()&&!b.dataset.w){b.dataset.w='1';b.click()}draw()});draw();g.append(w,b);['pointerdown','click'].forEach(t=>g.addEventListener(t,e=>e.stopPropagation()));return [g]};
const glassBtn=(label,icon,fn,cls,text)=>{const b=E('button',cls+' cine-hud-glass-control');b.type='button';b.title=label;b.setAttribute('aria-label',label);if(icon)b.append(icon);if(text!==false)b.append(E('span','',label));b.onclick=fn;return b};
let zoneSig='';
function renderZone(kind){const yt=$('cyt'),ex=$('qa384x'),vol=D.querySelector('#qa157vol input'),snd=$('qa133snd'),full=$('qa133full'),csnd=$('qa413snd'),mus=$('lobbyMusic');
 const sndOn=!!snd&&/끄기/.test(snd.getAttribute('aria-label')||snd.title||''),csndOn=!!csnd&&csnd.getAttribute('aria-pressed')==='true',musOn=!!mus&&mus.getAttribute('aria-pressed')==='true';
 /* 12/13 서인님: 상영관 · 아지트 상단에 영상 소리 켜기/끄기 버튼(HUD 수정 건) — 상영관 = 영화 소리(ytMuted · 운영 #snd), 아지트 = 스크린 영상 소리(운영 #qa413snd, 없으면 영상 자체) */const filmOn=!safe(()=>ytMuted,true),clubV=safe(()=>CLV,null),clubOn=csnd?csndOn:!!clubV&&!clubV.muted;
 const sig=[kind,shown(yt),shown(ex)&&ex.textContent,shown(vol),shown(snd),sndOn,filmOn,shown(full),shown(csnd),csndOn,clubOn,shown(mus),musOn,!!window.boxFlat,!!(window.boxBigOnly&&boxBigOnly()),innerWidth<700].join('|');
 if(sig!==zoneSig){zoneSig=sig;layer.dataset.zone=kind==='hall'?'hall':'club';zLeft.replaceChildren();zSys.replaceChildren();
  if(kind==='hall'){/* 12/24 23:19 서인님: 「유튜브에서 보기」 버튼 삭제 */
   let vw=null;if(vol)vw=(volSlider('영화 소리 크기',()=>+vol.value,v=>{vol.value=String(v);vol.dispatchEvent(new Event('input',{bubbles:true}));syncSoon()}));
   {const sound=glassBtn(filmOn?'영화 소리 끄기':'영화 소리 켜기',sysIcon('mute'),()=>{const vf_=safe(()=>vf,null);safe(()=>{if(snd)press(snd);else $('snd').onclick()});safe(()=>{if(!ytMuted){const V=safe(()=>VOL(),1);if(vf_&&!vf_.hidden){vf_.muted=false;vf_.play().catch(()=>{})}else if(yt){yt.unMute();if(yt.getPlayerState&&yt.getPlayerState()!==1&&D.body.classList.contains('qa135play'))yt.playVideo()}$('qa175snd')?.remove()}});syncSoon()},'vc-glass',false);sound.setAttribute('aria-pressed',String(filmOn));sound.dataset.action='mute';{const sl=E('span','vc-music-slash');sl.setAttribute('aria-hidden','true');sound.append(sl)}/* 12/13 07:03 서인님: 끄면 로비 음악과 같은 삭선 */if(!filmOn)sound.classList.add('off');zSys.append(...volPair(vw,sound))}
   /* 12/26 12:42 서인님: 입체모드 · 평면모드 전환(/box/ 에만 있음). 버튼 글자 = 누르면 바뀔 보기 */if(shown(full)&&A.cflat&&!(window.boxBigOnly&&boxBigOnly())){/* 12/26 17:38 서인님: 상자 그림을 글자로 */const on=!!window.boxFlat,fb=glassBtn(on?'극장뷰':'스크린뷰',null,()=>{A.cflat();syncSoon()},'vc-glass bx-viewt');fb.dataset.action='flat';zSys.append(fb)}
   if(shown(full))zSys.append(glassBtn('관람 모드',pathIcon('full'),()=>{if(U.openViewMode)U.openViewMode();else press($('qa133full'));syncSoon()},'vc-glass',false));zSys.append(glassBtn('설정',sysIcon('settings'),()=>openSettings(),'vc-glass',false))}
  else{if(shown(ex))zLeft.append(glassBtn(ex.textContent.trim()||'나가기',pathIcon('exit'),()=>press($('qa384x')),'vc-glass'));
   let cw=null;if(kind==='club'&&(shown(csnd)||clubV))cw=(volSlider('영상 소리 크기',()=>Math.round(safe(()=>cineClubVol(),.375)*100),v=>{safe(()=>localStorage.setItem('aic.clubVol',String(v)));safe(()=>{if(CLV){CLV.volume=v/100;if(v>0&&CLV.muted){CLV.muted=false;window.__clubMutedByUser=false;CLV.play().catch(()=>{})}}});syncSoon()}));
   if(kind==='club'&&(shown(csnd)||clubV)){const sound=glassBtn(clubOn?'소리 끄기':'소리 켜기',sysIcon('mute'),()=>{if(csnd)press(csnd);else safe(()=>{CLV.muted=!CLV.muted;window.__clubMutedByUser=CLV.muted;if(!CLV.muted){CLV.volume=safe(()=>cineClubVol(),.375);CLV.play().catch(()=>{})}});syncSoon()},'vc-glass',false);sound.setAttribute('aria-pressed',String(clubOn));sound.dataset.action='mute';{const sl=E('span','vc-music-slash');sl.setAttribute('aria-hidden','true');sound.append(sl)}/* 12/13 07:03 서인님: 끄면 로비 음악과 같은 삭선 */if(!clubOn)sound.classList.add('off');zSys.append(...volPair(cw,sound))}
   zSys.append(glassBtn('설정',sysIcon('settings'),()=>openSettings(),'vc-glass',false))}
  setH(zLeft,!zLeft.childElementCount);setH(zSys,!zSys.childElementCount)}
 mirrorDock(zDock,kind==='hall',kind==='club')}

const bindContextActions=(root=D)=>{const buttons=root===D?D.querySelectorAll('#actorMenu button,#ctxbar button'):root.querySelectorAll('button');buttons.forEach(b=>{const m=String(/^퀴즈 풀기$/.test(b.textContent.trim()));if(b.dataset.mission!==m)b.dataset.mission=m;if(!b.classList.contains('cine-npc-choice')){if(!b.classList.contains('cine-hud-action'))b.classList.add('cine-hud-action');const style=(m==='true'||b.classList.contains('on'))?'emphasis':'liquid'/* 12/11: 누른 상태(.on)도 공통 부품의 강조 변형으로 */;if(b.dataset.style!==style)b.dataset.style=style;if(b.dataset.size!=='medium')b.dataset.size='medium'}else if(b.classList.contains('cine-hud-action')){b.classList.remove('cine-hud-action');delete b.dataset.style;delete b.dataset.size}})};
U.bindContextActions=bindContextActions;
/* 12/26 14:38 서인님: 아지트 영화 끄기/켜기 — 아지트에 있을 때만 오른쪽 위 첫 자리. 꺼지면 로비 음악과 같은 삭선 */
function clubFilmBtn(){const F=window.boxClubFilm,on=!!(F&&F.inside);let b=baseSys.querySelector('[data-action=film]');if(!b){if(!on)return;const ic=E('span');ic.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="width:var(--cine-hud-icon);height:var(--cine-hud-icon)" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M10.2 7.9v5.2l4.3-2.6zM8 20.5h8"/></svg>';b=glassBtn('영화 끄기',ic.firstChild,()=>{F.toggle();clubFilmBtn()},'vc-glass',false);b.dataset.action='film';const sl=E('span','vc-music-slash');sl.setAttribute('aria-hidden','true');b.append(sl);baseSys.prepend(b)}
 setH(b,!on);if(!on)return;const v=String(F.playing);if(b.getAttribute('aria-pressed')!==v||!b.dataset.set){b.dataset.set='1';b.setAttribute('aria-pressed',v);const l=F.playing?'영화 끄기':'영화 켜기';b.title=l;b.setAttribute('aria-label',l);b.classList.toggle('off',!F.playing)}}
setInterval(()=>safe(clubFilmBtn),300);
function sync(){const bar=D.querySelector('.bar'),act=$('act');const zone=safe(()=>me?String(curZone(me)):'','');
 const live=!!zone&&shown(bar)&&getComputedStyle(bar).opacity!=='0'&&!!act&&act.querySelector('button[data-a]');
 bindContextActions(D);
 {const hv=String(!live);if(root.dataset.hide!==hv)root.dataset.hide=hv}if(!live)return;
 const kind=D.body.classList.contains('inhall')||zone[0]==='H'?'hall':(zone==='B'||zone==='P'||zone==='K'/* 12/11 칸반 52: 지하 복도 */)?'club':'lobby';
 setH(base,kind!=='lobby');setH(layer,kind==='lobby');
 if(kind==='lobby'){mirrorDock(baseDock,false);
  const t=safe(()=>($('chtx').textContent+' '+$('cnt').textContent).trim(),'로비 01');if(baseChan.firstChild.textContent!==t)hud.setChannel(t);
  baseChan.style.visibility=shown($('chip'))?'':'hidden';
  /* 접속 인원: 지금 채널은 실제 접속자(나 + 접속 중인 다른 관객) 수. 다른 채널은 서버가 알려 주지 않아 '—' */{const cur=String(parseInt(safe(()=>$('cnt').textContent,'1'),10)||1).padStart(2,'0'),n=1+safe(()=>NPCS.filter(x=>x!==me&&x.userData&&x.userData.remote&&x.visible!==false).length,0),k=cur+':'+n;if(U._occ!==k){U._occ=k;hud.setOccupancy({[cur]:n})}}
  const mus=$('lobbyMusic');
  setH(musicButton,!mus||mus.hidden);
  if(mus&&musicButton.getAttribute('aria-pressed')!==mus.getAttribute('aria-pressed'))hud.setPressed('music',mus.getAttribute('aria-pressed')==='true');
  hud.setPressed('mute',!safe(()=>CinemaAudio.muted,false))}
 else renderZone(kind)}
let soon=0;const syncSoon=()=>{if(soon)return;soon=setTimeout(()=>{soon=0;safe(sync)},40)};U.sync=syncSoon;
// World nameplates move every frame. Only ignore batches consisting entirely
// of their style updates. Keep mixed batches and the 600ms fallback.
new MutationObserver(records=>{
 if(soon)return;
 for(const record of records){
  if(record.attributeName==='style'&&record.target.classList.contains('cine-nameplate--world'))continue;
  syncSoon();break;
 }
}).observe(D.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class','aria-pressed','aria-disabled','aria-label','style']});
setInterval(()=>safe(sync),600);addEventListener('resize',syncSoon);

/* ── 도움말 · 설정 ─────────────────────────────────────── */
/* 칸반 96 P1 · 12/13 #9 7657832803: 조작 안내 — 입력 방식(터치·마우스)별, 눌리는 행처럼 보이지 않는 안내 카드(키캡 + 설명) */
function openHelp(){activeKey='help';const touch=safe(()=>matchMedia('(pointer:coarse)').matches,false)||('ontouchstart' in window&&!safe(()=>matchMedia('(pointer:fine)').matches,false));
 const rows=touch?[['탭','이동','바닥이나 오브젝트를 탭하세요'],['끌기','둘러보기','화면을 한 손가락으로 끌어요'],['두 손가락','확대·축소','벌리거나 모아요'],['탭','대화','인물을 탭하면 다가가요']]:[['클릭','이동','바닥이나 오브젝트를 클릭하세요'],['드래그','둘러보기','화면을 누른 채 끌어요'],['휠','확대·축소','마우스 휠을 굴려요'],['클릭','대화','인물을 클릭하면 다가가요'],['Esc','닫기','열린 창을 닫아요']];
 const list=E('ul','cine-help-list');list.setAttribute('aria-label',touch?'터치 조작':'마우스·키보드 조작');
 for(const [key,k,v] of rows){const li=E('li','cine-help-item'),kc=E('kbd','cine-help-item__key',key),t=E('div','cine-help-item__text');t.append(E('strong','',k),E('span','',v));li.append(kc,t);list.append(li)}
 modal.open({notice:true,title:'조작 방법',description:touch?'멀리 있는 곳도 탭하면 알아서 걸어가요.':'멀리 있는 곳도 클릭하면 알아서 걸어가요.',content:list,buttons:[ok()]})}
LUC['chevron-right']='<path d="m9 18 6-6-6-6"/>';
U.chevronRight=()=>{
  const icon=E('span','vc-settings-chevron');
  icon.innerHTML=lucide('chevron-right');
  icon.setAttribute('aria-hidden','true');
  return icon;
};
const settingsRow=(label,sub,fn,indicator=U.chevronRight())=>{
  const b=E('button','vc-settings-row cine-label-row');b.type='button';
  const t=E('div','vc-settings-label cine-label-row__text');t.append(E('strong','',label));
  if(sub)t.append(E('small','',sub));
  b.append(t,indicator);b.onclick=fn;return b;
};
function openSettings(){activeKey='settings';const content=E('div','vc-settings cine-content-stack'),menu=E('div','vc-settings-group cine-content-section');
 const acct=safe(()=>JSON.parse(localStorage.getItem('aic.acct')||'null'),null),id=acct&&(acct.id||acct.name||acct.n);
 menu.setAttribute('aria-label','서비스');menu.append(settingsRow('공유하기','극장 링크 공유',()=>{modal.close();safe(()=>window.qa267Share())}),settingsRow('아이디·비밀번호 관리',id?(safe(()=>!!localStorage.getItem('aic.acctPending'),false)?'이 기기에만 저장 중 · 연결되면 자동 등록: ':'등록된 아이디: ')+id:'미등록 · 기록 저장 및 불러오기',openAccount),settingsRow('극장 후원','',()=>{modal.close();safe(()=>window.qa266Theater())}));
 const qbox=E('div','vc-settings-group cine-content-section');qbox.setAttribute('aria-label','화면');/* 144(Modal v1.1): 화질 = 라벨 + 공통 Small Chip 4개 한 행(max44 · gap4). 값 · 저장 · 안내는 그대로 */const quality=E('div','cine-label-row vc-quality-row'),qualityText=E('span','cine-label-row__text','화질'),chips=E('div','vc-quality-chips');qualityText.id='vc-quality-label';chips.setAttribute('role','group');chips.setAttribute('aria-labelledby','vc-quality-label');const qset=v=>{for(const c of chips.children)c.setAttribute('aria-pressed',String(c.dataset.value===v))};for(const [v,t] of [['auto','자동'],['high','높음'],['mid','보통'],['low','낮음']]){const c=E('button','cine-chip',t);c.type='button';c.dataset.size='small';c.dataset.value=v;c.onclick=()=>{if((window.QA484Q||'auto')===v)return;window.QA484Q=v;safe(()=>localStorage.setItem('aic.quality',v));qset(v);notify('화질 설정을 변경했어요.')};chips.append(c)}qset(window.QA484Q||'auto');quality.append(qualityText,chips);qbox.append(quality);
 const audio=E('div','vc-settings-group cine-content-section');audio.setAttribute('aria-label','소리');
 const toggle=(label,get,change)=>{/* 144(Modal v1.1): 켜짐/꺼짐 글자 → 공통 Toggle(36×18). 상태는 aria-pressed 그대로, 행 Hover 없음 */const state=E('span','cine-toggle');state.setAttribute('aria-hidden','true');const b=settingsRow(label,'',()=>{change();refresh();syncSoon()},state);b.dataset.cineControl='toggle';const refresh=()=>{const on=!!get();b.setAttribute('aria-pressed',String(on))};refresh();return b};
 audio.append(toggle('배경음악',()=>safe(()=>BGM.on,false),()=>{safe(()=>A.bgm());safe(()=>CinemaAudio.updateButton())}),toggle('전체 소리',()=>!safe(()=>CinemaAudio.muted,false),()=>safe(()=>CinemaAudio.setMuted(!CinemaAudio.muted))));
 const zone=safe(()=>me?String(curZone(me)):'','');
 /* 12/22 01:54 서인님: 설정의 영화 소리(켜기/끄기 · 크기) 제거 — 상영관 상단 소리 버튼 · 볼륨 막대만 */
 if(zone==='B'||zone==='P'){const cs=$('qa413snd');if(cs&&!cs.hidden)audio.append(toggle('영상 소리',()=>cs.getAttribute('aria-pressed')==='true',()=>press(cs)))}
 for(const section of [audio,qbox,menu]){/* 144: 소리 · 화면 · 서비스 구분 제목 없음(그룹 이름은 aria-label 로만) */section.setAttribute('role','group');const fields=E('div','cine-content-section__body');for(const node of [...section.childNodes])fields.append(node);section.append(fields)}const address=E('div','cine-content-description vc-theatre-address');address.append(E('p','cine-content-description__body','Ciné Rendez-vous'),E('p','cine-content-description__caption','17, rue des Deux-Lanternes\n75008 Paris, France'));content.append(audio,qbox,menu,address);modal.open({listPattern:'content',title:'설정',content,buttons:[]})}
let acctBack=null;/* 수첩에서 열면 「뒤로」도 수첩으로 */U.openAccount=back=>{acctBack=back;openAccount(1)};
function openAccount(keep){if(keep!==1)acctBack=null;const body=E('div','vc-settings cine-content-stack'),info=E('div','vc-settings-account cine-content-description');
 const acct=safe(()=>JSON.parse(localStorage.getItem('aic.acct')||'null'),null),id=acct&&(acct.id||acct.name||acct.n);
 info.append(E('strong','',id||'등록된 아이디가 없어요.'),E('small','',id?(safe(()=>QA341.pending(),false)?'지금은 이 기기에만 저장 중이에요. 연결되면 자동으로 등록돼요.':'기록이 이 아이디에 저장되고 있어요.'):'지금은 이 기기에만 저장돼 있어요. 아이디를 등록하면 다른 기기에서도 이어할 수 있어요.'));body.append(info);
 const g=E('div','vc-settings-group cine-content-section'),reg=settingsRow('아이디 등록','아이디와 숫자 4자리 비밀번호',()=>{modal.close();safe(()=>A.qa341new())});reg.disabled=!!id;
 const fields=E('div','cine-content-section__body');if(!id)fields.append(reg);
 /* 12/26 13:31 서인님: 등록한 기기에서 비밀번호 확인 · 로그아웃 */if(id&&acct.pin&&safe(()=>QA341.logout,null)){const row=settingsRow('비밀번호 확인','누르면 이 기기에 저장된 비밀번호를 보여 드려요',()=>{const s=row.querySelector('small');if(!s)return;const on=row.dataset.on==='1';row.dataset.on=on?'':'1';s.textContent=on?'누르면 이 기기에 저장된 비밀번호를 보여 드려요':'비밀번호: '+acct.pin+' (한 번 더 누르면 가려요)'});fields.append(row)}
 fields.append(settingsRow('기록 불러오기',id?'다른 아이디의 기록으로 바꾸기':'등록한 아이디와 비밀번호로 이어하기',()=>{modal.close();safe(()=>A.qa341load())}));
 if(id&&safe(()=>QA341.logout,null))fields.append(settingsRow('로그아웃','기록을 저장하고 이 기기에서 나가기',()=>{const c=E('div','cine-content-stack');c.append(E('p','','기록은 「'+id+'」 아이디에 저장되고, 이 기기에서는 비워져요. 다시 하려면 아이디와 비밀번호가 필요해요.'));c.style.wordBreak='keep-all';const err=E('p','');err.setAttribute('role','alert');err.hidden=true;c.append(err);modal.open({reuse:true,form:true,title:'로그아웃할까요?',content:c,buttons:[{label:'취소',onClick:()=>{openAccount(1);return false}},{label:'로그아웃',primary:true,onClick:()=>{QA341.logout().then(r=>{if(!r.ok){err.hidden=false;err.textContent='기록을 저장하지 못해서 로그아웃하지 않았어요. 연결을 확인하고 다시 눌러 주세요.'}});return false}}]})}));g.append(fields);body.append(g);
 modal.open({form:true,title:'아이디·비밀번호 관리',content:body,buttons:[{label:'뒤로',onClick:()=>{acctBack?acctBack():openSettings();return false}},ok('닫기')]})}
/* 창이 열려 있을 때 뜨는 알림은 창 위(최상위 레이어)에 보이게 */
safe(()=>{const t=$('toast');if(!t||!t.showPopover)return;new MutationObserver(()=>{safe(()=>{const need=!t.hidden&&!!D.querySelector('dialog[open]');if(need){if(!t.hasAttribute('popover'))t.setAttribute('popover','manual');if(!t.matches(':popover-open'))t.showPopover()}else if(t.hasAttribute('popover')){if(t.matches(':popover-open'))t.hidePopover();t.removeAttribute('popover')}})}).observe(t,{attributes:true,attributeFilter:['hidden']})});
window.QA484Q=safe(()=>localStorage.getItem('aic.quality'),'')||'auto';
/* 153(HUD 가이드 v1.0 B안 · 09 동시 노출): 상단 = 친분도 → 툴팁 → 토스트 간격 8(실제 rect 기준), 모달 · Alert 가 열리면 HUD 툴팁 닫기.
   위치값만 CSS 변수로 내보내고 외관은 마스터가 정한다. resize · visualViewport 때 다시 계산 */
{const gap=()=>parseFloat(getComputedStyle(D.documentElement).getPropertyValue('--ds-dim-hud-stack-gap'))||8;
 const stack=()=>safe(()=>{const aff=D.querySelector('.cine-affinity:not([hidden]):not(.cine-affinity--side)')/* 286: 오른쪽 친분도는 가운데 토스트를 내리지 않음 */;let top=null;
  if(aff&&aff.getClientRects().length){const tip=aff.querySelector('.cine-affinity__tip');const r=aff.getBoundingClientRect();let b=r.bottom;if(tip&&getComputedStyle(tip).display!=='none'){const t=tip.getBoundingClientRect();if(t.height)b=Math.max(b,t.bottom)}top=Math.round(b+gap())}
  const v=top==null?'':top+'px';if(D.body.style.getPropertyValue('--cine-toast-top')!==v){if(v)D.body.style.setProperty('--cine-toast-top',v);else D.body.style.removeProperty('--cine-toast-top')}
  if(D.querySelector('dialog[open],#qa338v[data-cine-pattern],.qa134-bg[data-cine-pattern]')){const a=D.querySelector('.cine-affinity[data-open="true"]');if(a)a.dataset.open='false'}});
 setInterval(stack,300);addEventListener('resize',stack);safe(()=>visualViewport&&visualViewport.addEventListener('resize',stack));}
/* 183 · 191 · 192(12/14 서인님): 간식 창 — 설정 모달과 같은 스펙 · 1개만 고름. 목록 = 내가 가진 간식(없으면 「구매한 간식이 없어요.」). 착석 때는 영화가 곧 시작된다는 흐름(191), 상영관 독바 「간식」도 같은 창(192) */
function openSnackPick(cb,opt){opt=opt||{};const seat=opt.mode!=='dock';let done=false;let pick=null;const fin=v=>{if(done)return;done=true;safe(()=>cb(v))};
 const ord=safe(()=>qa117Ord().filter(([it])=>!isFlower(it.k)),[]),items=(safe(()=>U.inv.data.snack(),[])||[]).filter(x=>!x.flower);
 const content=E('div','vc-settings cine-content-stack');
 if(items.length){const g=E('div','vc-settings-group cine-content-section');g.setAttribute('role','group');g.setAttribute('aria-label','내 간식');const body=E('div','cine-content-section__body');
  for(const item of items){const hit=ord.find(([x])=>x.k===item.k);const em=safe(()=>IT[item.k][0],'');const val={k:item.k,idx:hit?hit[1]:-1,em};const row=settingsRow(em+'  '+item.title+(item.qty>1?' ×'+item.qty:''),'',()=>{if(seat){/* 271(12/16 01:20 서인님): 착석 간식 창은 고르고(하나만) 「선택했어요」로 확정 */pick=pick&&pick.v===val?null:{v:val,row};body.querySelectorAll('.vc-settings-row').forEach(r=>r.setAttribute('aria-pressed',String(!!pick&&r===pick.row)));const ok=D.querySelector('.vc-modal[open] .vc-modal-footer .primary');if(ok)ok.disabled=!pick;return}fin(val);modal.close()},E('span'));row.dataset.snack=item.k;if(seat)row.setAttribute('aria-pressed','false');if(!hit)row.disabled=true;body.append(row)}g.append(body);content.append(g)}
 else{if(seat){fin(null);return}/* 310(12/16 08:23 서인님): 착석 때 간식이 없으면 창 없이 바로 상영 */content.append(E('p','cine-content-description__body','구매한 간식이 없어요.'))}
 modal.open({listPattern:'content',title:seat?'간식과 함께 영화를 보시겠어요?'/* 271(12/16 01:20 서인님) */:'간식',description:seat?'기다리는 동안 간식을 골라 보세요.':'상영되는 동안 드실 간식을 골라 보세요.',content/* 268: 상영 전 간식 창 닫기 X 복구 */,buttons:seat?[{label:'괜찮아요',onClick:()=>{fin(null)}},{label:'선택했어요',primary:true,disabled:true/* 271: 고르기 전 비활성 */,onClick:()=>{if(!pick)return false;fin(pick.v)}}]:[{label:'닫기',onClick:()=>{fin(null)}}],onClose:()=>fin(null)})}
/* 12/21 06:17 서인님: 착석 때 간식 고르는 창 → 다음 흐름 안내창(「관람 시작」을 누르면 상영 시작, 닫아도 시작) */
function openViewGuide(cb){let done=false;const fin=()=>{if(done)return;done=true;safe(()=>cb())};
 modal.open({notice:true,motion:'soft'/* 12/22 02:27 서인님: 부드럽게 뜨고 · 누르면 부드럽게 사라짐 */,align:'center',hideClose:true/* 12/22 06:34 서인님: 중앙 정렬 얼럿 · X 없음 */,title:'영화 관람을 시작합니다',description:'아래 메뉴를 통해서 간식을 드시거나\n리액션을 하면서 관람하실 수 있어요. 즐거운 관람 되세요.'/* 12/22 06:38 서인님: 문구 · 줄바꿈 */,buttons:[ok('관람 시작',()=>{fin()})],onClose:()=>fin()})}
U.openSnackPick=openSnackPick;U.openViewGuide=openViewGuide;U.openSettings=openSettings;U.openHelp=openHelp;
U.setActive=k=>{activeKey=k;syncSoon()};
syncSoon();
})();

/* Play-UX comparison, preview branch only */
;(()=>{
 const skin=document.createElement('style');
 skin.textContent=`
html.ui545 #ui545#ui545 .vc-hud :is(.vc-dock,.vc-channel,.vc-system,.vc-zone-left>.vc-glass,.vc-channel-menu,.cine-hud-dropdown),html.ui545 body #hint#hint {
 background:#201318dc!important;border:1px solid #ffecd325!important;border-radius:18px!important;
 box-shadow:0 6px 26px #15060e26!important;backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important;color:#fff5ec!important;box-sizing:border-box
}
html.ui545 #ui545#ui545 .vc-hud .vc-system{padding:3px!important;gap:2px!important}
html.ui545 #ui545#ui545 .vc-hud .vc-system>button{background:transparent!important;box-shadow:none!important;border:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;border-radius:14px!important}
html.ui545 #ui545#ui545 .vc-hud .vc-system>button:is(:hover,:focus-visible,[aria-pressed=true]){background:#ffffff18!important}
html.ui545 #ui545#ui545 .vc-hud .vc-channel{height:44px!important;min-height:44px!important;font-size:14px!important;padding-inline:14px!important}
html.ui545 #ui545#ui545 .vc-hud .vc-dock{height:56px!important;min-height:56px!important;padding:5px!important;gap:2px!important}
html.ui545 #ui545#ui545 .vc-hud .vc-dock>.cine-hud-item{height:44px!important;min-height:44px!important;gap:3px!important;border-radius:13px!important}
html.ui545 body #hint#hint{padding:9px 18px!important;border-radius:30px!important;font-size:14px!important;line-height:20px!important}
@media(min-width:700px){html.ui545 #ui545 .vc-hud{--ds-rsp-hud-top:20px;--ds-rsp-hud-edge:24px}}
@media(max-width:640px){html.ui545 #ui545#ui545 .vc-hud .vc-channel,html.ui545 body #hint#hint{font-size:13px!important;padding-inline:11px!important}}
`;
 skin.textContent+=`
/* Preview only: shared Play-UX surfaces, keep layout & CTA semantics */
html.ui545 .cine-dialog-frame,html.ui545 .vc-modal{
 --ds-rsp-modal-padding-x:22px;--ds-rsp-modal-padding-y:22px;
 --ds-rsp-modal-radius:18px;--ds-rsp-modal-border:#ffecd325;
 --ds-rsp-modal-background:#201318dc;--shadow-modal:0 6px 26px #15060e26;
 --ds-rsp-modal-header-gap:16px;--ds-rsp-modal-title-size:20px;
 --ds-color-semantic-overlay-modal-backdrop:#10080c66;--ds-rsp-modal-backdrop-blur:3px
}
html.ui545 body :is(.cine-dialog-frame,.vc-modal):not([data-kind="fullscreen"]){
 background:var(--ds-rsp-modal-background)!important;border:1px solid var(--ds-rsp-modal-border)!important;
 border-radius:var(--ds-rsp-modal-radius)!important;box-shadow:var(--shadow-modal)!important;
 backdrop-filter:blur(10px)!important;-webkit-backdrop-filter:blur(10px)!important
}
html.ui545 dialog.cine-dialog-frame::backdrop{background:#10080c66!important;backdrop-filter:blur(3px)!important;-webkit-backdrop-filter:blur(3px)!important}
html.ui545 .cine-dialog-frame .cine-dialog-title{color:#fff4e7!important;font-weight:600!important}
html.ui545 .cine-dialog-frame .cine-dialog-description{color:#ffffffb8}
html.ui545 .cine-dialog-frame :is(.cine-dialog-footer,.vc-settings-group,.cine-content-choices){gap:8px!important}
html.ui545 .cine-dialog-frame :is(.vc-settings-group>button.vc-settings-row,.cine-btn[data-style="secondary"],.cine-btn[data-style="outline"],.cine-content-choices>button:not(.cine-btn)){
 border:1px solid #ffffff30!important;border-radius:12px!important;background:transparent!important;
 font-size:14px;min-height:44px;box-sizing:border-box
}
html.ui545 .cine-dialog-frame .vc-settings-group>button.vc-settings-row{padding:10px 14px!important;height:auto!important}
html.ui545 .cine-dialog-frame :is(.vc-settings-group>button.vc-settings-row,.cine-btn[data-style="secondary"],.cine-btn[data-style="outline"],.cine-content-choices>button):enabled:hover{background:#ffffff12!important}
html.ui545 .cine-dialog-frame :is(.vc-settings-row,.vc-quality-chips button,.cine-content-choices>button)[aria-pressed=true]{border-color:#f3d395!important;color:#ffdfa4!important;background:#e6bf7c22!important}
@media(max-width:640px){html.ui545 :is(.cine-dialog-frame,.vc-modal){--ds-rsp-modal-padding-x:14px;--ds-rsp-modal-padding-y:14px;--ds-rsp-modal-title-size:17px}}
`;
 document.head.append(skin);
 skin.disabled=new URLSearchParams(location.search).get('hud')==='original';
 if(new URLSearchParams(location.search).get('preview')==='settings'){
 window.addEventListener('load',()=>{if(!document.querySelector('dialog[open]'))window.UI545?.openSettings?.()},{once:true});
 }
 window.addEventListener('keydown',e=>{
 if(e.code==='KeyH'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest('input,textarea,select,[contenteditable]')){
 e.stopImmediatePropagation();skin.disabled=!skin.disabled;
 }},true);
})();
