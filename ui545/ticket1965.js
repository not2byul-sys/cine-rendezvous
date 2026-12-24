/* 칸반 97(12/13 · #9 7655624487 · 7655884850 서인님 최종 승인): 영화 관람권 단일 렌더러.
   ChatGPT 인계 모듈(qa/handoff/qa97-ticket-artwork.mjs @ c9dae38)을 그대로 옮기고, 승인값은 토큰(--cine-ticket-*, tokens-compat.css)에서 읽는다.
   기하(외곽 · 프레임 · 글자 좌표)만 이 마스터 안에 둔다. 매표소 · 발권 · 검표 · 가방 목록/상세 모두 이 함수 하나로 그린다. */
(function(){
/* QA97 – APPROVED 1965 ticket artwork, integration reference.
 * Authoritative visual values from user's final preview. Register/reuse DS tokens
 * before integration; pass resolved token values via style (not literal production CSS).
 * Static shape/print/texture and live data are separate layers. Keep one renderer.
 * This file is an isolated handoff, not loaded by the game until Claude integrates it.
 */

const NS='http://www.w3.org/2000/svg';
const OUTLINE='M40 0H480Q480 30 520 37'+'l-5 5l5 5'.repeat(18)+'V223Q480 230 480 260H40Q40 230 0 223V217'+'l5 -5l-5 -5'.repeat(18)+'Q40 30 40 0Z';
let serial=0;
const pad2=n=>String(n).padStart(2,'0');
function purchaseDate(purchasedAt, timeZone){
  // use the authoritative service's calendar. Existing dayStart() uses local dates.
  // Use explicit configured timeZone if service has one; snapshot MM/DD on purchase.
  if(purchasedAt==null || !Number.isFinite(Number(purchasedAt)))return null;
  const d=new Date(Number(purchasedAt));if(!Number.isFinite(d.getTime()))return null;
  if(!timeZone)return {month:pad2(d.getMonth()+1),day:pad2(d.getDate())};
  const p=new Intl.DateTimeFormat('en-US',{timeZone,month:'2-digit',day:'2-digit'}).formatToParts(d);
  return {month:p.find(x=>x.type==='month').value,day:p.find(x=>x.type==='day').value};
}
function newPunch(random=Math.random){
  // Actual SVG units, stored with version. Narrow variation around approved point.
  return {version:2,x:Math.round(394+random()*12),y:Math.round(80+random()*10)};
}
function punchPoint(p){
  if(p?.version!==2||!Number.isFinite(p.x)||!Number.isFinite(p.y))return {x:400,y:85};
  return {x:Math.min(406,Math.max(394,p.x)),y:Math.min(90,Math.max(80,p.y))};
}
function two(n,min,max){
  if(n==null||!/^\d{1,2}$/.test(String(n)))return '––';
  const x=Number(n);return x>=min&&x<=max?pad2(x):'––';
}
function visitorText(v){/* 칸반 98 최종: 8자리 기념번호 */
  const s=v==null?'':String(v);return /^\d+$/.test(s)?s.padStart(8,'0'):'––––––––';
}
function renderTicket1965(data, style, doc=document){
  if(!style)throw new Error('Pass registered ticket design tokens; reference values are preview only');
  /* 12/25 04:54 서인님 「티켓 컬러를 영화마다 다르게, 비슷한 채도 안에서」: 기준 분홍(토큰)과 밝기 · 채도는 같고 색상만 다름. 영화 제목으로 정하므로 상영관이 바뀌어도 그 영화 색 그대로 */
  const PAL={gold:{paper:'#D8CCA5',ink:'#58470F',agingLight:'#E8DEBE',agingDark:'#8B7937',fiberDark:'#766838',fiberLight:'#EDE8CC'},green:{paper:'#B4D6BA',ink:'#285433',agingLight:'#CAE6CF',agingDark:'#4E8960',fiberDark:'#497555',fiberLight:'#D4EFDD'},blue:{paper:'#ADD1EC',ink:'#1C4E6D',agingLight:'#C5E2F8',agingDark:'#4780AA',fiberDark:'#436E8E',fiberLight:'#D4EAFE'},violet:{paper:'#D7C3E7',ink:'#563D67',agingLight:'#E7D6F3',agingDark:'#8C6AA0',fiberDark:'#775D86',fiberLight:'#F1E0F9'}},FILM={'하멜른의 피리 부는 사나이':'gold','아침식사':'gold','소공녀':'green','샤레이드':'blue','로열 웨딩':'violet'}/* 러브 어페어 = 기준 분홍 */;
  const s={...style,...(PAL[FILM[String(data.title??'').trim()]]||{})}, id='cine-ticket-1965-'+(++serial), root=doc.createElement('div');
  root.className='cine-ticket';root.dataset.punched=String(!!data.punched);
  const svg=doc.createElementNS(NS,'svg');root.append(svg);
  svg.setAttribute('viewBox','0 0 520 260');svg.setAttribute('role','img');
  const no=visitorText(data.visitorNo), mm=two(data.month,1,12),dd=two(data.day,1,31);
  const hall=two(data.hall,1,99), title=String(data.title??'');
  svg.setAttribute('aria-label',[title,'SALLE '+hall,no,'1965.'+mm+'.'+dd,data.punched?'검표 완료':'입장 티켓'].join(' '));
  const add=(tag,attrs={},txt=null,parent=svg)=>{
    const el=doc.createElementNS(NS,tag);
    for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
    if(txt!==null)el.textContent=txt;parent.append(el);return el;
  };
  const ref=k=>'url(#'+id+'-'+k+')';
  const defs=add('defs');
  const clip=add('clipPath',{id:id+'-clip'},null,defs);add('path',{d:OUTLINE},null,clip);
  const mask=add('mask',{id:id+'-punch',maskUnits:'userSpaceOnUse',x:0,y:0,width:520,height:260},null,defs);
  add('rect',{width:520,height:260,fill:'white'},null,mask);
  if(data.punched){const p=punchPoint(data.punch);add('circle',{cx:p.x,cy:p.y,r:s.punchRadius,fill:'black'},null,mask)}
  const grain=add('filter',{id:id+'-grain'},null,defs);
  add('feTurbulence',{type:'fractalNoise',baseFrequency:'.245 .425',numOctaves:4,seed:65,stitchTiles:'stitch'},null,grain);
  add('feColorMatrix',{type:'saturate',values:0},null,grain);
  const ct=add('feComponentTransfer',{},null,grain);
  for(const k of ['R','G','B'])add('feFunc'+k,{type:'linear',slope:1.5,intercept:-.25},null,ct);
  const cloud=add('filter',{id:id+'-cloud'},null,defs);
  add('feTurbulence',{type:'fractalNoise',baseFrequency:'.018',numOctaves:4,seed:12},null,cloud);
  add('feColorMatrix',{type:'saturate',values:0},null,cloud);
  const aging=add('radialGradient',{id:id+'-aging'},null,defs);
  for(const [offset,color,opacity] of [[.2,s.agingLight,s.agingLightOpacity],[.78,s.paper,s.agingMiddleOpacity],[1,s.agingDark,s.agingDarkOpacity]])add('stop',{offset,'stop-color':color,'stop-opacity':opacity},null,aging);
  const pattern=add('pattern',{id:id+'-specks',width:41,height:37,patternUnits:'userSpaceOnUse'},null,defs);
  add('rect',{width:41,height:37,fill:'white'},null,pattern);
  for(let i=0;i<135;i++){const r=.25+(i%7)*.13;add('circle',{cx:i*17.371%41,cy:i*13.927%37,r,fill:r>.8?s.printSpeckDark:s.printSpeckLight},null,pattern)}
  const printMask=add('mask',{id:id+'-print',maskUnits:'userSpaceOnUse',x:0,y:0,width:520,height:260},null,defs);
  add('rect',{width:520,height:260,fill:ref('specks')},null,printMask);
  const uneven=add('filter',{id:id+'-uneven',x:'-5%',y:'-10%',width:'110%',height:'120%'},null,defs);
  add('feTurbulence',{type:'fractalNoise',baseFrequency:'.14',numOctaves:3,seed:9,result:'noise'},null,uneven);
  add('feDisplacementMap',{in:'SourceGraphic',in2:'noise',scale:s.printDisplacement,xChannelSelector:'R',yChannelSelector:'G'},null,uneven);
  const body=add('g',{'clip-path':ref('clip'),mask:ref('punch')});
  const staticArt=add('g',{'data-ticket-layer':'static'},null,body);
  add('path',{d:OUTLINE,fill:s.paper},null,staticArt);
  add('rect',{width:520,height:260,fill:ref('aging')},null,staticArt);
  for(const [k,o] of [['cloud',s.cloudOpacity],['grain',s.grainOpacity]])add('rect',{width:520,height:260,filter:ref(k),opacity:o,style:'mix-blend-mode:multiply'},null,staticArt);
  for(let i=0;i<80;i++){const x=i*71.173%520,y=i*39.317%260,l=1.2+(i%7)*.62;add('path',{d:'M'+x+' '+y+'l'+l+' -1.2',stroke:l>3.6?s.fiberDark:s.fiberLight,opacity:s.fiberOpacity,'stroke-width':1.2},null,staticArt)}
  const print=add('g',{filter:ref('uneven'),mask:ref('print'),fill:s.ink,'text-anchor':'middle'},null,staticArt);
  add('rect',{x:34,y:32,width:452,height:196,fill:'none',stroke:s.ink,'stroke-width':s.frameStroke},null,print);
  add('path',{d:'M86 32V228M434 32V228',stroke:s.ink,'stroke-width':s.frameStroke},null,print);
  add('text',{class:'cine-ticket__mark',x:260,y:85,'font-family':s.serifFont,'font-size':s.markSize,'letter-spacing':s.markTracking},'CINÉ RENDEZ-VOUS',print);
  // Reserve two lining-digit advances; static SALLE and dynamic number remain optically centered together.
  const hAttrs={x:260,y:190,'font-family':s.serifFont,'font-size':s.hallSize,'letter-spacing':s.hallTracking,style:'font-variant-numeric:lining-nums'};
  const hs=add('text',hAttrs,'SALLE ',print);add('tspan',{'font-size':s.hallNumberSize,'fill-opacity':0},hall,hs);
  const live=add('g',{'data-ticket-layer':'dynamic',fill:s.ink,'text-anchor':'middle'},null,body);
  add('text',{class:'cine-ticket__serial',transform:'translate(60 130) rotate(-90)','dominant-baseline':'central','font-family':s.numericFont,'font-size':s.serialSize,'font-weight':s.regularWeight,'letter-spacing':s.serialTracking},no,live);
  const dt=add('g',{class:'cine-ticket__date',transform:'translate(460 130) rotate(-90)','font-family':s.numericFont,'font-size':s.dateSize,'font-weight':s.regularWeight,'letter-spacing':s.dateTracking},null,live);
  /* 칸반 98 최종: 1965.MM.DD — 2자리 칸 폭(35.4)과 칸 사이(10.6)는 그대로, 연도 칸만 4자리(70.8)로 넓혀 전체를 가운데에 */
  for(const [x,t] of [[-46,'1965'],[17.7,mm],[63.7,dd]])add('text',{x,y:0,'dominant-baseline':'central'},t,dt);
  for(const x of [-5.3,40.7])add('circle',{cx:x,cy:8,r:1.8},null,dt);
  // Long title: fit actual text width after fonts load; preserve 40px for short title.
  const tt=add('text',{class:'cine-ticket__title',x:260,y:148,'font-family':s.titleFont,'font-size':s.titleSize,'font-weight':s.titleWeight,'letter-spacing':s.titleTracking},title,live);
  const fit=()=>{if(typeof tt.getComputedTextLength!=='function'||!tt.isConnected)return;tt.setAttribute('font-size',s.titleSize);const w=tt.getComputedTextLength();if(w>320)tt.setAttribute('font-size',s.titleSize*320/w)};
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(fit);
  doc.fonts?.ready?.then(fit);
  const hd=add('text',{...hAttrs,class:'cine-ticket__hall'},null,live);add('tspan',{'fill-opacity':0},'SALLE ',hd);add('tspan',{'font-size':s.hallNumberSize},hall,hd);
  return root;
}

/* 등록된 토큰 → 렌더러 style 값(문자열 색 · 글꼴, 나머지는 숫자) */
let ST=null;
function style(){if(ST)return ST;const cs=getComputedStyle(document.documentElement),g=k=>cs.getPropertyValue('--cine-ticket-'+k).trim(),n=k=>parseFloat(g(k));
 const o={paper:g('paper'),ink:g('ink'),numericFont:g('numeric-font'),serifFont:g('serif-font'),titleFont:g('title-font'),agingLight:g('aging-light'),agingDark:g('aging-dark'),fiberDark:g('fiber-dark'),fiberLight:g('fiber-light'),printSpeckDark:g('print-speck-dark'),printSpeckLight:g('print-speck-light')};
 for(const [k,c] of [['frameStroke','frame-stroke'],['serialSize','serial-size'],['serialTracking','serial-tracking'],['dateSize','date-size'],['dateTracking','date-tracking'],['markSize','mark-size'],['markTracking','mark-tracking'],['titleSize','title-size'],['titleWeight','title-weight'],['titleTracking','title-tracking'],['hallSize','hall-size'],['hallNumberSize','hall-number-size'],['hallTracking','hall-tracking'],['regularWeight','regular-weight'],['punchRadius','punch-radius'],['grainOpacity','grain-opacity'],['cloudOpacity','cloud-opacity'],['fiberOpacity','fiber-opacity'],['printDisplacement','print-displacement'],['agingLightOpacity','aging-light-opacity'],['agingMiddleOpacity','aging-middle-opacity'],['agingDarkOpacity','aging-dark-opacity']])o[k]=n(c);
 if(!o.paper)return null/* 토큰이 아직 안 읽히면(스타일 로드 전) 다음 호출에 다시 */;ST=o;return o}
/* 12/25 08:13 서인님: 1965 레트로 5색 최종 디자인(cine-ticket-1965-final.js, 받은 파일 그대로)으로 교체. 여기서는 저장된 티켓 값만 넘긴다 — 색 = 관(1~5), 날짜 = month/day.
   파일이 없는 화면(운영 index.html)은 이전 그림을 그대로 쓴다. 제목이 안쪽 테두리(폭 316)보다 길면 글자만 줄인다 */
function retro(data,doc=document){
 const R=window.CineTicketRetro1965,root=doc.createElement('div');root.className='cine-ticket';root.dataset.punched=String(!!data.punched);
 root.innerHTML=R.renderSVG({hall:data.hall,title:data.title,memNo:visitorText(data.visitorNo),month:data.month,day:data.day,purchasedAt:data.purchasedAt,punched:!!data.punched,punch:data.punched?(p=>({x:Math.min(p.x,397),y:p.y}))(punchPoint(data.punch)):null/* 저장값은 그대로, 그릴 때만 새 안쪽 테두리(x 418) 안으로 */});
 const tt=root.querySelector('text[font-size="33"]'),MAX=290;
 if(tt&&tt.textContent){const wide=[...tt.textContent].reduce((w,c)=>w+(/[가-힣]/.test(c)?1:c===' '?.3:.6),0)*34.2;if(wide>MAX)tt.setAttribute('font-size',(33*MAX/wide).toFixed(1));/* 붙이기 전 어림값(목록은 문자열로도 쓰임) → 붙은 뒤 실제 폭으로 한 번 더 */
  const fit=()=>{if(!tt.isConnected||!tt.getComputedTextLength)return;tt.setAttribute('font-size',33);const w=tt.getComputedTextLength();if(w>MAX)tt.setAttribute('font-size',(33*MAX/w).toFixed(1))};if(typeof requestAnimationFrame==='function')requestAnimationFrame(fit);doc.fonts?.ready?.then(fit)}
 return root}
window.CineTicket1965={render:(data)=>window.CineTicketRetro1965?retro(data):renderTicket1965(data,style()),purchaseDate,newPunch,style};
})();
