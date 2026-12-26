/* 자동 생성 — box/build_game_parts.cjs 가 게임 index.html 에서 그대로 뽑음. 직접 고치지 않는다 */
const CONFIG={
 EPOCH:'2026-01-01T00:00:00Z',GAP:90,EARLY:300,MAX_TICKETS:3,
 /* 광고: provider 'mock'(예시 화면) → 'gpt'(Google Ad Manager 웹 보상형 광고)로 바꾸고 units에 실제 광고 단위 경로를 넣으면 됨 */
 AD:{provider:'gpt',test:true,fallback:true,seconds:5,client:'',units:{ticket:'',order:'',vend:''}},/* provider: gpt(Google Ad Manager 웹 보상형) · h5(AdSense H5 보상형) · mock(예시). test=true면 구글 공식 테스트 광고 */
 CHANNELS:[{id:'CH01',cap:30},{id:'CH02',cap:30},{id:'CH03',cap:30},{id:'CH04',cap:30},{id:'CH05',cap:30}],/* QA285: 한 채널 적정 인원 30명 */
 HALLS:[
  /* 12/26 16:44 서인님: 1 러브 어페어 · 2 소공녀 · 3 키드 · 4 로열 웨딩 · 5 스칼렛 스트리트 · 6 패턴즈(영상 주소를 받으면 엶 → 아래 CLOSEDH 에서 6 을 뺌). 샤레이드는 새 영상이 저작권 주장으로 막혀 내림 */
  {id:1,name:'1관',genre:'',hue:300,films:[{id:'jqXLVNtysJ4',title:'러브 어페어',dir:'Love Affair · 1939',credit:'Leo McCarey',dur:5377,auto:true,color:'#d8b48c',syn:'아이린 던 & 샤를 부아예 주연, 레오 맥케리 감독의 1939년 클래식 로맨스 〈러브 어페어(Love Affair)〉입니다.\n\n대서양 횡단 여객선에서 우연히 만난 두 사람이 6개월 뒤 엠파이어 스테이트 빌딩 전망대에서의 재회를 약속하며 펼쳐지는, 영화사에 남은 우아하고 애틋한 사랑 이야기.',source:'YouTube · HPM9000',license:'유튜브 공개 영상(임베드)'}]},
  {id:2,name:'2관',genre:'',hue:30,films:[{id:'Un9YlJeAaC8',title:'소공녀',dir:'The Little Princess · 1939',credit:'Walter Lang',dur:5584,auto:true,color:'#e0b06a',syn:'셜리 템플 주연, 월터 랭 감독의 1939년 클래식 명작 〈소공녀(The Little Princess)〉입니다.\n\n보어 전쟁에 떠난 아버지의 소식을 기다리며, 어려운 환경 속에서도 끝까지 다정함과 희망을 잃지 않는 소녀 세라 크루의 따뜻한 이야기. 아역 시절 셜리 템플의 빛나는 연기와 클래식 테크니컬러의 포근한 색감을 함께 만나 보세요.',source:'YouTube · HPM9000',license:'유튜브 공개 영상(임베드)'}]},
  {id:3,name:'3관',genre:'',hue:40,films:[{id:'gn-k0qXFSrg',title:'키드',dir:'The Kid · 1921',credit:'Charles Chaplin',dur:3209,auto:true,color:'#cdb58a',syn:'찰리 채플린 감독·각본·제작·주연, 재키 쿠건 출연의 1921년 불멸의 무성영화 걸작 〈키드(The Kid)〉입니다.\n\n거리에 버려진 아기를 떠맡게 된 떠돌이 트램프가 아이와 한 가족이 되어 웃음과 눈물을 함께 나누는, 채플린의 첫 장편 연출작. 100년이 넘은 지금까지도 마음을 울리는 명장면들을 한글 자막과 함께 만나 보세요.',source:'YouTube · HPM9000',license:'유튜브 공개 영상(임베드)'}]},
  {id:4,name:'4관',genre:'',hue:300,films:[{id:'UxETxr0mWNE',title:'로열 웨딩',dir:'Royal Wedding · 1951',credit:'Stanley Donen',dur:5586,auto:true,color:'#e8a0c4',syn:'프레드 아스테어 & 제인 파월 주연, 1951년 클래식 테크니컬러 뮤지컬 〈로열 웨딩(Royal Wedding)〉입니다.\n\n1947년 엘리자베스 공주의 결혼식으로 들썩이는 런던을 배경으로, 브로드웨이 최고의 남매 댄서가 무대와 사랑을 오가는 경쾌하고 우아한 이야기. 천장 위를 걷고 춤추는 영화사 최고의 명장면도 만나 보세요.',source:'YouTube · HPM9000',license:'유튜브 공개 영상(임베드)'}]},
  {id:5,name:'5관',genre:'',hue:210,films:[{id:'l_2YiMDTZ5Q',title:'스칼렛 스트리트',dir:'Scarlet Street · 1945',credit:'Fritz Lang',dur:6143,auto:true,color:'#d8a08c',syn:'〈메트로폴리스〉, 〈M〉의 거장 프리츠 랑(Fritz Lang) 감독, 에드워드 G. 로빈슨 & 조안 베넷 주연의 1945년 클래식 필름 느와르 걸작 〈스칼렛 스트리트(Scarlet Street)〉입니다.\n\n평범하고 소심한 회계원이자 아마추어 화가가 매력적인 여인 키티에게 빠져들면서, 거짓과 배신, 파멸로 치닫는 숨 막히는 흑백 심리 스릴러.',source:'YouTube · HPM9000',license:'유튜브 공개 영상(임베드)'}]},
  {id:6,name:'6관',genre:'',hue:210,films:[{id:'',title:'패턴즈',dir:'Patterns · 1956',credit:'Fielder Cook',dur:5040,auto:true,color:'#9fb4c8',syn:'',source:'',license:'유튜브 공개 영상(임베드)'}]}
 ]
};
const $=i=>document.getElementById(i),TM={},mat=c=>TM[c]||new THREE.MeshLambertMaterial({color:c});
const CFG=CONFIG,T0=Date.parse(CFG.EPOCH)/1000,nowS=()=>Date.now()/1000,pad=n=>String(n).padStart(2,'0');
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const hallCfg=id=>CFG.HALLS.find(h=>h.id===id);
const cyc=h=>h.films.reduce((s,f)=>s+f.dur+CFG.GAP,0);
const mkS=(h,f,st)=>({id:h.id+'-'+st,hall:h,film:f,start:st,end:st+f.dur});
function scrAt(h,t){const A0=h.anchor||T0,c=cyc(h),k=Math.floor((t-A0)/c),q=t-A0-k*c;let o=0;for(const f of h.films){const L=f.dur+CFG.GAP;if(q<o+L)return mkS(h,f,A0+k*c+o);o+=L}}
function listS(h,t,n){let s=scrAt(h,t);if(s.end<=t)s=scrAt(h,s.end+CFG.GAP+.5);const a=[];while(a.length<n){a.push(s);s=scrAt(h,s.end+CFG.GAP+.5)}return a}
const ODS={},ODI={};
const nowFilm=h=>h.films[(ODI[h.id]||0)%h.films.length];
const curS=hid=>{const h=hallCfg(hid);return ODS[hid]||{id:'idle-'+hid,hall:h,film:nowFilm(h),start:nowS()+1e7,end:nowS()+2e7,idle:1}};
const dayStart=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()/1000},dayEnd=()=>dayStart()+86400;
const hallSC=h=>({id:'H'+h.id,hall:h,film:nowFilm(h),start:nowS(),end:dayEnd()});
const mem={},store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]||null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){mem[k]=v}}};
const CinemaAudio={muted:store.get('aic.audio.muted')===true,ctx:null,master:null,nodes:new Set(),prepOrder:null,
 init(){if(this.ctx)return this.ctx;const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return null;try{const c=this.ctx=new AudioCtx();this.master=c.createGain();this.master.gain.value=this.muted?0:.65;this.master.connect(c.destination);return c}catch{return null}},
 unlock(){const c=this.init();if(c?.state==='suspended')c.resume().catch(()=>{});try{window.speechSynthesis?.getVoices()}catch{}},
 track(node,tag){const entry={node,tag};this.nodes.add(entry);node.onended=()=>{this.nodes.delete(entry);try{node.disconnect()}catch{}};return node},
 noise(seconds,frequency,volume,delay=0,tag='fx'){const c=this.init();if(!c||this.muted)return;const count=Math.max(1,Math.ceil(c.sampleRate*seconds)),buffer=c.createBuffer(1,count,c.sampleRate),data=buffer.getChannelData(0);let smooth=0;for(let i=0;i<count;i++){smooth=.5*smooth+.5*(Math.random()*2-1);data[i]=smooth*Math.min(1,i/(c.sampleRate*.006))*Math.pow(1-i/count,1.5)}const src=this.track(c.createBufferSource(),tag),filter=c.createBiquadFilter(),g=c.createGain();src.buffer=buffer;filter.type='bandpass';filter.frequency.value=frequency;filter.Q.value=.7;g.gain.value=volume;src.connect(filter);filter.connect(g);g.connect(this.master);src.start(c.currentTime+delay);return src},
 tone(frequency,end,seconds,volume,delay=0,tag='fx'){const c=this.init();if(!c||this.muted)return;const o=this.track(c.createOscillator(),tag),g=c.createGain(),t=c.currentTime+delay;o.type='triangle';o.frequency.setValueAtTime(frequency,t);o.frequency.exponentialRampToValueAtTime(Math.max(1,end),t+seconds);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(volume,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+seconds);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+seconds+.02);return o},
 effect(kind,duration=4.2){if(this.muted)return;if(window.boxSfx&&boxSfx({punch:'ticket_punch',click:'camera'}[kind]||''))return;if(kind==='punch_')kind='punch'/* 펀치가 아닌 자리에서 쓰는 같은 합성음 */;this.unlock();
  if(kind==='punch'){/* QA284: 개찰기 소리 — 짧고 단단한 "딸깍-쿵" */this.tone(1250,620,.016,.2);this.noise(.018,5400,.26);this.tone(150,68,.085,.17,.018);this.noise(.05,950,.1,.026);this.tone(2350,2050,.028,.045,.05)}
  if(kind==='shelf'){/* QA16: 조용한 드르륵 */for(let k=0;k<18;k++){this.noise(.045,300+k%3*40,.05,k*.07)}this.tone(90,70,.5,.012,0);this.noise(.1,170,.06,1.3)}
  if(kind==='register'){this.noise(.06,1800,.4);this.tone(820,530,.12,.12,.03);this.noise(.35,580,.25,.1);this.noise(.13,350,.55,.85);this.tone(1380,1340,.5,.1,.9)}
  if(kind==='prep'){const d=Math.max(.4,Math.min(12,duration));for(let t=0;t<d;t+=.42){this.noise(.23,1900,.14,t,'prep');this.tone(700+(Math.floor(t*10)%3)*170,430,.075,.06,t+.12,'prep')}}
 },
 stop(tag){for(const item of [...this.nodes])if(!tag||item.tag===tag){try{item.node.stop()}catch{}this.nodes.delete(item)}},
 prep(order){if(this.prepOrder===order)return;this.stop('prep');this.prepOrder=order;if(order)this.effect('prep',Math.max(.4,order.readyAt-nowS()))},
 speak(text,lang='fr-FR'){if(this.muted||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;try{const u=new window.SpeechSynthesisUtterance(text),voice=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang.split('-')[0].toLowerCase()));u.lang=lang;if(voice)u.voice=voice;u.rate=.94;u.volume=.85;window.speechSynthesis.cancel();window.speechSynthesis.speak(u)}catch{}},
 setMuted(value){this.muted=!!value;store.set('aic.audio.muted',this.muted);if(this.master&&this.ctx)this.master.gain.setTargetAtTime(this.muted?0:.65,this.ctx.currentTime,.01);if(this.muted){try{window.speechSynthesis?.cancel()}catch{}}else{this.unlock();this.prepOrder=null}BGM.vol();this.updateButton()},
 updateButton(){const b=$('lobbyMute');if(!b)return;b.hidden=!me||!['L0','L1','B'].includes(curZone(me));b.setAttribute('aria-label',this.muted?'소리 켜기':'소리 끄기');b.setAttribute('aria-pressed',String(this.muted));b.title=this.muted?'소리 켜기':'소리 끄기';b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4Z"/>'+(this.muted?'<path d="m16 9 5 6m0-6-5 6"/>':'<path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>')+'</svg>'}
};
const DURS=store.get('aic.durs')||{},SCHEDK='aic.sched';
const QA386M=Math.min(innerWidth,innerHeight)<=600&&(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0)/* 12/01: 기존 QA386 모바일 전체 객석 복원 */;
const ROWS='ABCDEFGH'+''/* QA135: 48석(8줄×3+3) — 스크린과 거리·좌석 간격 넓힘 */;
const SEATS_PER_SIDE=4/* QA230: 양쪽 4석씩(64석) · QA386: 휴대폰 3석씩 */, NSR=SEATS_PER_SIDE*2, NSEAT=ROWS.length*NSR;
const seatLabel=i=>ROWS[Math.floor(i/NSR)]+pad(i%NSR+1);
function hallSeatX(column){
 const right=column>=SEATS_PER_SIDE;
 const fromAisle=right?column-SEATS_PER_SIDE:SEATS_PER_SIDE-1-column;
 return (right?1:-1)*(1.3+fromAisle*((typeof QA386M!=='undefined'&&QA386M)?1.2:1.45));
}
const CINE_VISIT={off:0,at:0,busy:null,tz:'Asia/Seoul'};
function cineVisitUid(){try{const o=JSON.parse(localStorage.getItem('aic.acct')||'null'),a=o&&(o.id||o.name||o.nick);if(a)return 'a:'+String(a).replace(/[^\w.@-]/g,'_').slice(0,60)}catch(e){}try{let u=JSON.parse(localStorage.getItem('aic.uid')||'null');if(!u||String(u).length<8){u='u'+Math.random().toString(36).slice(2,12)+Date.now().toString(36);localStorage.setItem('aic.uid',JSON.stringify(u))}return String(u)}catch(e){return null}}
function cineServerNow(){return Date.now()+CINE_VISIT.off}
function cineServiceDay(ms){try{const p=new Intl.DateTimeFormat('en-CA',{timeZone:CINE_VISIT.tz,month:'2-digit',day:'2-digit'}).formatToParts(new Date(ms));return{month:p.find(x=>x.type==='month').value,day:p.find(x=>x.type==='day').value}}catch(e){const d=new Date(ms);return{month:String(d.getMonth()+1).padStart(2,'0'),day:String(d.getDate()).padStart(2,'0')}}}
function cineVisitorNo(){/* 칸반 98 최종(#9 7670843807, 서인님): 사용자 고유 내부 ID(uid)의 결정적 해시 → 8자리 기념번호(앞자리 0 유지). 같은 uid 는 늘 같은 번호, ID 원문은 노출하지 않음, 서버 요청 · DB 없음. 전역 유일 · 순차 아님 */try{const u=cineVisitUid();if(!u)return null;let h1=0x811c9dc5,h2=0x9e3779b9;for(let i=0;i<u.length;i++){const c=u.charCodeAt(i);h1=Math.imul(h1^c,0x01000193)>>>0;h2=Math.imul(h2^c,0x85ebca6b)>>>0;h2=(h2^(h2>>>13))>>>0}return String((h1%10000)*10000+(h2%10000)).padStart(8,'0')}catch(e){return null}}
API.buyTicket=({buyTicket(sc){const a=this.tickets();/* 티켓 무제한 */;
  /* 칸반 97·98: 발권 순간의 서버 시각(purchasedAt)과 그 서비스 날짜(Asia/Seoul) 월일을 한 번 저장 — 다시 볼 때 오늘 날짜로 계산하지 않는다. 방문객 번호는 서버 발급(내부 티켓 번호 no와 따로) */const now_=cineServerNow(),sd_=cineServiceDay(now_);
  if(a.some(t=>t.sid===sc.id))return{err:'이미 이 관 티켓이 있어요'};
  const tk={id:'T'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),sid:sc.id,hall:sc.hall.id,hn:sc.hall.name,title:sc.film.title,color:sc.film.color||'#9fd8c9',start:sc.start,end:sc.end,seat:null,label:'자유석',no:String(100000+hash(sc.id+Math.random()+Date.now())%900000),punched:false,purchasedAt:now_,month:sd_.month,day:sd_.day,memNo:cineVisitorNo()/* 칸반 98 최종: uid 기반 8자리 기념번호를 구매 때 함께 저장 */};
  a.push(tk);store.set('aic.tickets',a);return{ok:tk}}}).buyTicket;
API.punch=({punch(id,pt){const a=this.tickets(),t=a.find(x=>x.id===id);if(t){t.punched=true;setTimeout(()=>{try{const A_=store.get('aic.tkarch')||[];if(!A_.some(x=>x.id===t.id)){A_.push(JSON.parse(JSON.stringify(t)));store.set('aic.tkarch',A_)}else{const i=A_.findIndex(x=>x.id===t.id);A_[i]=JSON.parse(JSON.stringify(t));store.set('aic.tkarch',A_)}}catch(e){}},0)/* 12/22 05:23 서인님: 펀칭한 티켓은 다음 날에도 티켓 탭에 펀칭된 채로 남김(보관함 aic.tkarch) */;if(!(t.punch&&t.punch.version===2))t.punch=pt&&pt.version===2?pt:(window.CineTicket1965?CineTicket1965.newPunch():{version:2,x:400,y:85})/* 칸반 97: 펀칭 자리(520×260 기준 v2)는 처음 한 번 정해 저장 */;store.set('aic.tickets',a);return t.punch}}}).punch;
function notice(t,sub,btns){const el=$('ad');el.hidden=false;el.classList.add('ntw');el.innerHTML=`<div class="ab nt"><div class="nt-t">${t}</div><div class="nt-s">${sub}</div>${btns.map((b,i)=>`<button ${i?'':'class="p"'} data-ni="${i}">${b[0]}</button>`).join('')}</div>`;el.querySelectorAll('[data-ni]').forEach(b=>b.onclick=()=>{el.hidden=true;el.classList.remove('ntw');const f=btns[+b.dataset.ni][1];if(f)f()})}
const AdService={busy:false,providers:{h5:{},gpt:{},mock:{}},async show(){return true}};
let QA78_K=0;
const QA78_TAGS=[];
const QA78_V=new THREE.Vector3();
function qa78Scale(o){const p=o.userData.px,ps=o.parent?o.parent.getWorldScale(QA78_V).y||1:1;o.scale.set(p[0]*QA78_K/ps,p[1]*QA78_K/ps,1)}
function qa359Occ(c,s){/* QA359: 말풍선도 앞 물체에 가려짐 — 나와 대화 상대는 항상 보임 */try{const m=s.material;m.depthWrite=false;m.depthTest=!(c===me||ACTOR_SESSION&&ACTOR_SESSION.target===c)}catch(e){}return s}
function qa78Bubble(c,s){const t=c.getObjectByName('avatar-tag'),tv=t&&t.visible!==false,tH=t&&t.userData.px?t.userData.px[1]*(1-2*((t.userData.pad||[0,0])[1])):27,gap=tv?4+tH+6:6/* QA409: 말풍선은 이름표 바로 위, 이름표 없으면 머리 바로 위 */;if(!s.userData.px){let base=t?t.position.y:(c.userData&&c.userData.headTop)||2.1,k=.01;try{const W_=new THREE.Vector3();c.getWorldPosition(W_);W_.y+=base;const d=Math.max(.5,C.position.distanceTo(W_)),ppu=innerHeight/(2*d*Math.tan(C.fov*Math.PI/360)),ws=c.getWorldScale(new THREE.Vector3()).y||1;k=1/ppu/ws}catch(e){}s.position.y=base+gap*k+s.scale.y/2;if(s.parent!==c)c.add(s);return}s.position.y=t?t.position.y:(c.userData&&c.userData.headTop)||2.2;s.center.set(.5,-gap/s.userData.px[1]);c.add(qa359Occ(c,s));qa78Scale(s)}
function boxUV(g,w,h,d,t){const uv=g.attributes.uv,D=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++){const [a,b]=D[f],sw=b>a*1.6;for(let k=0;k<4;k++){const i=f*4+k,u=uv.getX(i),v=uv.getY(i);sw?uv.setXY(i,v*b/t,u*a/t):uv.setXY(i,u*a/t,v*b/t)}}uv.needsUpdate=true}
const B=(w,h,d,c,x,y,z,p=S)=>{const g=new THREE.BoxGeometry(w,h,d),mt=mat(c);if(mt.userData.tile)boxUV(g,w,h,d,mt.userData.tile);const m=new THREE.Mesh(g,mt);m.position.set(x,y,z);p.add(m);return m};
function cineMaster(){if(cineMaster.c)return cineMaster.c;const b=document.body;if(!b)return null;const w=document.createElement('div');w.setAttribute('aria-hidden','true');w.style.cssText='position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none';w.innerHTML='<span class="cine-nameplate"><span class="cine-self-badge">나</span><span>가</span></span><span class="cine-speech">가</span>';b.appendChild(w);const np=w.firstChild,bd=np.firstChild,sp=w.lastChild,cs=getComputedStyle(np),bs=getComputedStyle(bd),ss=getComputedStyle(sp),n=v=>parseFloat(v)||0;let r=null;/* 칸반 89: 마스터의 바깥 그림자(--shadow-floating-soft) 계산값을 캔버스 렌더러가 그대로 씀 */const shp=v=>{if(!v||v==='none')return null;const c=(v.match(/rgba?\([^)]*\)|#[0-9a-f]{3,8}/i)||[])[0],nums=v.replace(/rgba?\([^)]*\)|#[0-9a-f]{3,8}/ig,'').trim().split(/\s+/).map(parseFloat).filter(x=>!isNaN(x));return c&&nums.length>=3?{c,x:nums[0],y:nums[1],b:nums[2]}:null};
 if(cs.display==='inline-flex'&&ss.display==='inline-flex'&&n(cs.minHeight)>0){r={np:{h:n(cs.minHeight),pl:n(cs.paddingLeft),pr:n(cs.paddingRight),gap:n(cs.columnGap),bg:cs.backgroundColor,ink:cs.color,fs:n(cs.fontSize),fw:cs.fontWeight,ls:n(cs.letterSpacing),sh:shp(cs.boxShadow)},badge:{size:n(bs.width),bg:bs.backgroundColor,ink:bs.color,fs:n(bs.fontSize),fw:bs.fontWeight},sp:{pt:n(ss.paddingTop),px:n(ss.paddingLeft),r:n(ss.borderTopLeftRadius),minH:n(ss.minHeight),bg:ss.backgroundColor,ink:ss.color,fs:n(ss.fontSize),lh:n(ss.lineHeight),fw:ss.fontWeight,ls:n(ss.letterSpacing),family:ss.fontFamily,sh:shp(ss.boxShadow)}};cineMaster.c=r}else window.CINE_MASTER_MISS=(window.CINE_MASTER_MISS||0)+1;
 w.remove();return r}
function art(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn(x,w,h);const t=new THREE.CanvasTexture(c);if(/Noto|Cinzel|Jost|Damion/.test(String(fn)))(window.ART_REDRAW||(window.ART_REDRAW=[])).push({c,x,fn,t,w,h});return t}
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const AM=0xf0dc9a,OR=0xe9a8b4,PK=0xe9a8b4,PKD=0xdc8da2,SG=0x9db58a,SGD=0x6f9470,HW=0xd29a2e,WD=0x6b3a20,WD2=0x8a5a34,BG=0x7a1830,GN=0x2f5b45,CR=0xf6ecc8,TL=0x8fae8a,BR=0xc9a24a,DK=0x2a1418;
var L2Y=5.14,L2D=L2Y-4.2,CEILY=10.28,CEILD=CEILY-8.8;
const LW=9,LD=20,ST={x0:-8.8,x1:-6.2,x2:6.85/* 12/21 07:36 서인님 「계단 사이즈 이전으로(12/19)」: 6.42 → 6.85 */,x3:9.0,z0:2.0,z1:5.8/* 12/21 20:59 서인님 「계단 밑면은 이전과 같게 · 칸 수만 늘리고 각도를 세우기」: 길이 3.8m(z 2.0~5.8) 그대로 · 높이 5.14 · 20칸(칸 깊이 .19 · 높이 .257) — 기울기 47.9° → 53.5° */}/* 12/21 03:54 서인님: 계단 가로폭 20% 넓힘(2.15 → 2.58m, 로비 쪽으로 x2 6.85 → 6.42) *//* 12/11 칸반 47(Figma 배치도): 계단을 오른쪽 벽에 붙이고(x 6.65~8.8 → 6.85~9.0) 길이를 0.6m 줄여 앞 공간 확보(z1 6.4 → 5.8) */,STX=(ST.x2+ST.x3)/2,DOORX={1:0,2:0},HCX={1:200,2:300,3:400},HZ={H1:1,H2:2},H_BASE={1:0,2:L2Y},HL={1:0,2:1},HX=8.5/* QA171: 스크린 15% 확대에 맞춰 관 폭도 넓힘 *//* QA127: 상영관 폭 20% 확장(스크린도 비례 20% — 좌석 블록보다 넓게) */;
const BF=2.0,BW=BF,LB=-4,GATE={1:{x:0,z:BF+1.2,tz:BF-.15,zone:'L0'},2:{x:0,z:LB+1.3,tz:LB+.05,zone:'L1'}},EXIT={1:{x:0,z:BF+2.4,l:0},2:{x:0,z:LB+2.0,l:1}};
const inStair=(x,z)=>z>=ST.z0&&z<=ST.z1&&x>=ST.x2&&x<=ST.x3;
const BCX=500,BCZ=0,CBW=9,CBD=7.5,CBH=6.4;
const PCX=700,PCZ=0,PW=4.2,PD=3.4,PH=3.6/* QA199: 영사실을 넓혀 카메라가 머리에 붙지 않게 */;
const RCX=800,RCZ=0,RIW=8,RRW=9,RD=5/* 12/21 02:44 서인님: 3층 라운지(왼쪽 x 792~800) + 루프탑(오른쪽 800~809) — 별도 좌표 공간, 구역 'R' */;
const KCX=600,KCZ=0,KW=2.1,KD=7.5,KH=3.2/* 12/11 칸반 52: 아지트 지하 복도(별도 좌표 공간) */;
function zoneOf(x,z,l){if(l===0&&x>RCX-RIW+.1&&x<RCX+RRW-.1&&Math.abs(z-RCZ)<RD-.1)return'R';if(l===0&&Math.abs(x-KCX)<KW-.1&&Math.abs(z-KCZ)<KD-.1)return'K';if(l===0&&Math.abs(x-PCX)<PW-.1&&Math.abs(z-PCZ)<PD-.1)return'P';if(l===0&&Math.abs(x-BCX)<CBW-.1&&Math.abs(z-BCZ)<CBD-.1)return'B';if(inStair(x,z))return'S';
 for(const k of[1,2])if(Math.abs(x-HCX[k])<HX-.2&&z<0&&z>-18.5&&l===HL[k])return'H'+k;
 if(l===0)return(Math.abs(x)<LW-.2&&(z>=0||(x<-1.9&&z>-12))&&z<LD)?'L0':null/* 12/11 칸반 47: 살롱(x<-1.9, z -12~0)도 로비 구역 */;return(z>=LB-.2&&Math.abs(x)<LW-.2&&(z<BF+.05||(Math.abs(x)<ST.x2-.15&&z<BW+.05)))?'L1':null}
const ZB={L0:[-LW+.6,LW-.6,.3,LD-.6],L1:[-LW+.5,LW-.5,LB+.35,BF-.25],H1:[HCX[1]-HX+.4,HCX[1]+HX-.4,-15.3,-.3],H2:[HCX[2]-HX+.4,HCX[2]+HX-.4,-15.3,-.3],B:[BCX-CBW+.5,BCX+CBW-.5,BCZ-CBD+.5,BCZ+CBD-.5],P:[PCX-PW+.45,PCX+PW-.45,PCZ-PD+1.75,PCZ+PD-.45],K:[KCX-KW+.45,KCX+KW-.45,KCZ-KD+.5,KCZ+KD-.5]};
const HRZ=.32/* QA228: 상영관 바닥을 좌석 높이로 올림(단 없이 바닥 자체가 높아짐) */,SZ0=-14.2/* QA284: 줄 간격을 넓히면서 앞줄을 0.2m 스크린 쪽으로 */,SP=QA386M?1.2:1.872/* QA284: 앞뒤 줄 간격 20% 더 넓힘 · QA386: 휴대폰 10줄은 1.2 *//* QA135: 첫 줄을 스크린에서 1.6m 더 멀리, 줄 간격 1.12→1.3 */,SCW=2*HX-1.3/* QA153: 스크린 12.6→13.6m */,SCH=SCW*9/16,SCY=1.9+SCW*9/32/* QA148·153: 스크린 아래끝 무대 위 1.9m — 이름표와 안 겹치고 천장 안에 들어오게 */,SCZ=-17.55,SEAT_Z=i=>SZ0+i*SP,HSC=1/* 330(12/16 19:33 서인님 「공간 대비 캐릭터 100%」): 상영관 사람 배율 0.9 → 1(로비와 같은 크기) */;
const haloTex=art(128,128,(c)=>{/* QA451: 그라데이션 대신 픽셀을 직접 계산 — 아이폰 사파리가 캔버스 그라데이션에 넣는 색 노이즈가 조명 주변에 알록달록한 점으로 보였음 */const ST_=[[0,1],[.06,.9],[.14,.62],[.26,.34],[.42,.15],[.6,.055],[.8,.014],[1,0]],im=c.createImageData(128,128),d=im.data;for(let y=0;y<128;y++)for(let x=0;x<128;x++){const r=Math.min(1,Math.hypot(x+.5-64,y+.5-64)/64);let a=0;for(let i=1;i<ST_.length;i++)if(r<=ST_[i][0]){const t=(r-ST_[i-1][0])/(ST_[i][0]-ST_[i-1][0]);a=ST_[i-1][1]+(ST_[i][1]-ST_[i-1][1])*t;break}const k=(y*128+x)*4;d[k]=d[k+1]=d[k+2]=255;d[k+3]=Math.round(a*255)}c.putImageData(im,0,0)});
function hitbox(x,y,z,w,h,d,act){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false}));m.position.set(x,y,z);m.userData.act=act;S.add(m);INTER.push(m);return m}
const VSTAFF={};
const HALLN={},STAFF={},DOORS={},HS={1:'CINEMA · HALL 1',2:'HALL 2 · AI FILMS',3:'HALL 3 · INDEPENDENT'};
const shadowG=new THREE.CircleGeometry(.55,16);
const SK={lt:0xf6d3b3,md:0xe9b98f,tn:0xc98d5f,dk:0x8a5634};
const CHAR={
 S01:{skin:SK.lt,hair:0x3a2620,hs:'bob',shirt:0xf3e7cf,vest:0x7a1f30,btn:0xc9a24a,bow:0xd4a33a,pants:0x262c42,ear:1},
 S02:{skin:SK.lt,hair:0x3a2620,hs:'mop',shirt:0xf3e7cf,vest:0x7a1f30,btn:0xc9a24a,pants:0x262c42,apron:0xfbf7f0,bib:1,hat:'pillbox',hatc:0x7a1f30}/* QA192: 옷·머리색은 원래(크림 셔츠·버건디 조끼·네이비 바지·짙은 갈색 머리), 가슴 앞치마는 유지 *//* QA186: 레퍼런스처럼 밝은 피부·짙은 갈색 단발·흰 셔츠·버건디 조끼 */,
 S03:{skin:SK.lt,hair:0x9a9590,hs:'short',coat:0x7a1f30,btn:0xc9a24a,dbl:1,tie:0x1f2a44,shirt:0xf3e7cf,pants:0x262c42,stache:0x8a8580,hat:'pillbox',hatc:0x7a1f30},
 C01:{skin:SK.lt,hair:0x9a9590,hs:'wavy',coat:0x8a5a34,pat:['cord',0x8a5a34,0x4a2a14],shirt:0x6a1f28,scarf:0x7a1f30,pants:0x4a3020,hat:'beret',hatc:0x2a2624,glasses:0x8a5a2a,stache:0x8a8580,camera:1,bag:'hand'},
 A01:{skin:SK.lt,hair:0x2e201c,hs:'bob',coat:0xc49a62,pat:['tweed',0xc49a62,0x6a4a2a],shirt:'stripe',skirt:0x243050,legs:0x5a3a26,hat:'beret',hatc:0x2e3550,bag:'cross',ear:1},
 A02:{skin:SK.md,hair:0x5a3a24,hs:'short',coat:0x5e6e44,shirt:0x6a4a30,pants:0xb59b78,camera:1,bag:'hand'},
 A03:{skin:SK.lt,hair:0xa8542e,hs:'wavy',coat:0xc0602f,open:0,shirt:0xc0602f,belt:0x6a4024,pants:0xf0e4cc,shades:1,bag:'hand',ear:1},
 A04:{skin:SK.dk,hair:0x2a1a14,hs:'curly',coat:0x4f6f8f,pat:['window',0x4f6f8f,0xc8862e],shirt:0xc8622e,tie:0xc8622e,pants:0x4f6f8f,flyer:1},
 A05:{skin:SK.lt,hair:0x2e201c,hs:'bob',coat:0x24304f,open:0,dress:0x24304f,dots:1,belt:0x6a4024,scarf:0xc0502e,legs:0x5a3a26,bag:'hand',ear:1},
 A06:{skin:SK.lt,hair:0x9a9590,hs:'short',coat:0x55663e,pat:['herring',0x55663e,0x2f3a22],shirt:0xf0e6d2,pants:0xbfa98a,hat:'flat',hatc:0x8a5a34,stache:0x8a8580,paper:1},
 A07:{skin:SK.lt,hair:0xb0582c,hs:'wavy',coat:0xc0602f,shirt:0xf0e6d2,pants:0x2f4c78,bag:'cross',ear:1},
 A08:{skin:SK.md,hair:0x2e201c,hs:'short',coat:0xc4a070,shirt:0x7a2a2a,pockets:1,pants:0x262c42,bag:'hand'},
 A09:{skin:SK.dk,hair:0x2a1a14,hs:'short',coat:0x3f5a86,shirt:0xe0b04a,skirt:0x5a3a26,legs:0x3a2418,camera:1,bag:'cross',hat:'scarf',ear:1},
 A10:{skin:SK.lt,hair:0x2a1c18,hs:'short',coat:0xf0e6d2,pat:['tweed',0xf0e6d2,0x8a6a3a],shirt:0xf0e6d2,scarf:0x4f6f8f,pants:0x4a3020,glasses:0x2a1c18,tote:1},
 ME:{skin:SK.lt,hair:0x5a3a26,hs:'bob',coat:0xb08a5c,pat:['check',0xb08a5c,0x5a3a24],shirt:0xf0e6d2,pants:0x5a4a3a}
};
const PATC=new Map();
const PAT41={/* QA456: 60~70년대 벽지·원단 무드의 새 패턴 8종(참고 이미지의 분위기만 따와 새로 그림) */
 orbchev(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);const orb=(x,y)=>{c.save();c.beginPath();c.arc(x,y,29,0,7);c.clip();[[A[0],0],[A[1]||A[0],11],[A[0],22],[A[1]||A[0],33]].forEach(([col,o])=>{c.fillStyle=col;c.beginPath();c.moveTo(x-40,y+40-o);c.lineTo(x,y-o);c.lineTo(x+40,y+40-o);c.lineTo(x+40,y+60);c.lineTo(x-40,y+60);c.closePath();c.fill()});c.restore()};for(let i=-1;i<=2;i++)for(let j=-1;j<=2;j++){orb(i*64+32,j*64+32)}c.fillStyle=A[2]||A[0];for(let i=0;i<=2;i++)for(let j=0;j<=2;j++){const x=i*64,y=j*64;c.beginPath();c.moveTo(x,y-7);c.lineTo(x+6,y);c.lineTo(x,y+7);c.lineTo(x-6,y);c.closePath();c.fill()}},
 starlat(c,W,H,B,A){c.fillStyle=A[0];c.fillRect(0,0,W,H);c.fillStyle=B;for(let i=-1;i<=2;i++)for(let j=-1;j<=2;j++){const x=i*64+32,y=j*64+32;c.beginPath();c.ellipse(x,y-32,15,32,0,0,7);c.fill();c.beginPath();c.ellipse(x-32,y,32,15,0,0,7);c.fill()}for(let i=0;i<=2;i++)for(let j=0;j<=2;j++){const x=i*64+32,y=j*64+32,st=(r,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+r*.25,y-r*.25,x+r,y);c.quadraticCurveTo(x+r*.25,y+r*.25,x,y+r);c.quadraticCurveTo(x-r*.25,y+r*.25,x-r,y);c.quadraticCurveTo(x-r*.25,y-r*.25,x,y-r);c.fill()};st(22,A[1]||A[0]);c.fillStyle=A[2]||B;c.beginPath();c.moveTo(x,y-5);c.lineTo(x+5,y);c.lineTo(x,y+5);c.lineTo(x-5,y);c.closePath();c.fill()}},
 cirsq(c,W,H,B,A){c.fillStyle=A[0];c.fillRect(0,0,W,H);c.fillStyle=B;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x=i*64,y=j*64;if((i+j)%2){c.fillRect(x+2,y+2,60,60);c.fillStyle=A[0];c.beginPath();c.arc(x+32,y+32,24,0,7);c.fill();c.fillStyle=B}else{c.beginPath();c.arc(x+32,y+32,30,0,7);c.fill()}}},
 tvchain(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);const rr=(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()};[[32,0],[96,32]].forEach(([cx,oy])=>{c.fillStyle=A[0];c.fillRect(cx-4,0,8,H);for(let y=oy-64;y<H+64;y+=64){rr(cx-24,y+8,48,36,9,A[0]);rr(cx-17,y+14,34,24,5,A[2]||'#f2e6cf');rr(cx-15,y+16,30,20,4,A[1]||A[0])}})},
 daisyrow(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);c.fillStyle=A[0];[16,48,80,112].forEach(x=>c.fillRect(x-1,0,2,H));const fl=(x,y,k)=>{for(let dx=-128;dx<=128;dx+=128)for(let dy=-128;dy<=128;dy+=128){c.fillStyle=A[0];for(let q=0;q<6;q++){const a_=q/6*6.283;c.beginPath();c.arc(x+dx+Math.cos(a_)*8,y+dy+Math.sin(a_)*8,6.2,0,7);c.fill()}c.fillStyle=A[1+k%Math.max(1,A.length-1)]||B;c.beginPath();c.arc(x+dx,y+dy,3.4,0,7);c.fill()}};fl(16,20,0);fl(48,84,1);fl(80,44,2);fl(112,108,0)},
 puff(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);const pf=(x,y)=>{for(let dx=-128;dx<=128;dx+=128)for(let dy=-128;dy<=128;dy+=128){c.fillStyle=A[0];[[0,-11],[11,0],[0,11],[-11,0],[0,0]].forEach(([a_,b_])=>{c.beginPath();c.arc(x+dx+a_,y+dy+b_,10,0,7);c.fill()});c.fillStyle=B;c.beginPath();c.arc(x+dx,y+dy,4,0,7);c.fill()}};pf(30,30);pf(94,94);pf(96,26);pf(32,98)},
 ikat(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);const d=(x,y)=>{for(let dx=-128;dx<=128;dx+=128)for(let dy=-128;dy<=128;dy+=128){c.fillStyle=A[0];for(let r=-7;r<=7;r++){const w=(8-Math.abs(r))*1.5+((r*7)%3);c.fillRect(x+dx-w,y+dy+r*3,w*2,3)}c.fillStyle=B;c.fillRect(x+dx-1.5,y+dy-7,3,14)}};for(let i=0;i<4;i++)for(let j=0;j<2;j++)d(i*32+16,j*64+(i%2?48:16))},
 awning(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);c.fillStyle=A[0];c.fillRect(0,0,22,H);c.fillStyle=A[1]||A[0];c.fillRect(22,0,22,H);for(let k=0;k<7;k++){c.fillStyle=k%2?(A[1]||A[0]):(A[2]||A[0]);c.fillRect(48+k*5,0,2,H)}c.fillStyle=A[0];c.fillRect(106,0,22,H)},
 breton(c,W,H,B,A){/* QA404: 마리니에르(브르통 가로 줄무늬) */c.fillStyle=B;c.fillRect(0,0,W,H);c.fillStyle=A[0];for(let y=4;y<H;y+=16)c.fillRect(0,y,W,6)},argyle(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);const dia=(x,y,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y-32);c.lineTo(x+32,y);c.lineTo(x,y+32);c.lineTo(x-32,y);c.closePath();c.fill()};for(let i=0;i<=2;i++)for(let j=0;j<=2;j++)dia(i*64,j*64,(i+j)%2?A[0]:B);for(let i=-1;i<=2;i++)for(let j=-1;j<=2;j++)dia(i*64+32,j*64+32,A[1]||A[0]);c.strokeStyle=A[2]||'#f2e6c8';c.lineWidth=1.5;c.setLineDash([4,3]);for(let k=-2;k<=4;k++){c.beginPath();c.moveTo(k*64+32,0);c.lineTo(k*64+32+H,H);c.stroke();c.beginPath();c.moveTo(k*64+32,0);c.lineTo(k*64+32-H,H);c.stroke()}c.setLineDash([])},
 block(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);[[0,0,44,52,0],[44,0,52,24,1],[96,0,32,60,2],[44,24,52,36,B],[0,52,30,44,2],[30,60,58,30,1],[88,60,40,40,0],[30,90,34,38,B],[0,96,30,32,1],[64,90,24,38,2],[88,100,40,28,B]].forEach(([x,y,w,h,k])=>{c.fillStyle=typeof k==='number'?A[k%A.length]:k;c.fillRect(x,y,w,h)});c.strokeStyle='rgba(30,20,16,.35)';c.lineWidth=1;[[44,0,44,60],[96,0,96,60],[0,52,44,52],[30,60,30,128],[88,60,88,128],[30,90,88,90]].forEach(([a,b,d,e])=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()})},
 scallop(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);for(let j=0;j<4;j++)for(let i=-1;i<5;i++){const x=i*32+(j%2?16:0),y=j*32;c.fillStyle=A[1]||'#eadfc8';c.beginPath();c.moveTo(x+16,y+2);c.lineTo(x+24,y+18);c.lineTo(x+8,y+18);c.closePath();c.fill();c.fillStyle=A[0];c.beginPath();c.arc(x,y+18,13,Math.PI,0);c.closePath();c.fill();c.fillRect(x-13,y+18,26,5)}},
 dots4(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);c.fillStyle=A[0];for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=i*32+(j%2?16:0)+8,y=j*32+16;[[0,-4],[4,0],[0,4],[-4,0]].forEach(([dx,dy])=>{c.beginPath();c.arc(x+dx,y+dy,1.7,0,7);c.fill()})}},
 vstripe(c,W,H,B,A){c.fillStyle=B;c.fillRect(0,0,W,H);let x=0,k=0;const ws=[6,3,10,2,5,8,3,4];while(x<W){const w=ws[k%ws.length];if(k%2===0){c.fillStyle=A[(k/2|0)%A.length];c.fillRect(x,0,w,H)}x+=w;k++}}};
// Seamless 128px fabric tiles. Keep costume-specific palettes out of the shared wardrobe.
Object.assign(PAT41,{
 hound2(c,w,h,b,a){
  c.fillStyle=b;c.fillRect(0,0,w,h);c.fillStyle=a[0];
  for(let y=-64;y<=128;y+=64)for(let x=-64;x<=128;x+=64){
   c.beginPath();for(const [u,v] of [[0,16],[16,0],[16,16],[32,16],[48,0],[48,16],[64,16],[48,32],[48,48],[32,48],[16,64],[16,48],[0,48],[16,32],[16,16]])c.lineTo(x+u,y+v);c.fill()
  }
 },
 plaid(c,w,h,b,a){
  c.fillStyle=b;c.fillRect(0,0,w,h);
  for(let k=0;k<2;k++){c.save();if(k)c.transform(0,1,1,0,0,0);
   for(const [x,d,col,alpha] of [[0,40,a[0],.58],[16,5,a[1],.92],[48,3,a[1],.88],[64,26,a[2],.38],[76,3,a[0],1],[101,2,a[1],1],[107,2,a[1],1]]){
    c.globalAlpha=alpha;c.fillStyle=col;c.fillRect(x,0,d,128)
   }c.restore()}
 },
 grid2(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);for(let i=0;i<128;i+=64){c.fillStyle=a[0];c.fillRect(i,0,3,h);c.fillRect(0,i,w,3);c.fillStyle=a[1];c.fillRect(i+5,0,1,h);c.fillRect(0,i+5,w,1)}},
 ogee(c,w,h,b,a){
  c.fillStyle=b;c.fillRect(0,0,w,h);
  for(let x=-32;x<=160;x+=64)for(let y=-64;y<=192;y+=128){
   const v=y+((x+32)%128?64:0);c.beginPath();c.moveTo(x,v-64);
   for(const side of [1,-1]){c.bezierCurveTo(x,v-side*38,x+side*32,v-side*30,x+side*32,v);c.bezierCurveTo(x+side*32,v+side*30,x,v+side*38,x,v+side*64)}
   c.fillStyle=a[1];c.fill();for(const [d,col] of [[19,b],[10,a[0]]]){c.strokeStyle=col;c.lineWidth=d;c.stroke()}
  }
 },
 trellis(c,w,h,b,a){
  c.fillStyle=b;c.fillRect(0,0,w,h);
  for(let y=-64;y<=192;y+=64)for(let x=(y%128?0:64);x<=128;x+=128)
   for(const [d,col] of [[62,a[1]],[51,a[0]],[41,b],[23,a[2]],[12,a[1]]]){c.fillStyle=col;c.beginPath();c.moveTo(x-d,y);c.lineTo(x,y-d);c.lineTo(x+d,y);c.lineTo(x,y+d);c.fill()}
 },
 arrow(c,w,h,b,a){PAT41.zig(c,w,h,b,a)},
 zig(c,w,h,b,a){
  c.fillStyle=b;c.fillRect(0,0,w,h);
  for(let j=0;j<3;j++){c.strokeStyle=a[j%a.length];c.lineWidth=15;c.beginPath();for(let i=-1;i<=5;i++)c.lineTo(i*32,24+j*36+(i%2?24:0));c.stroke()}
 },
 cable(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);for(let x=0;x<128;x+=32)for(let y=-32;y<=128;y+=32)for(const sign of [-1,1]){c.strokeStyle=a[0];c.lineWidth=5;c.beginPath();c.moveTo(x+16,y);c.quadraticCurveTo(x+16+sign*18,y+14,x+16,y+32);c.stroke()}},
 stepdia(c,w,h,b,a){
  c.fillStyle=b;c.fillRect(0,0,w,h);
  for(let x=0;x<=128;x+=64)for(let y=-4;y<=4;y++){const d=32-6*Math.abs(y);c.fillStyle=a[0];c.fillRect(x-d,60+8*y,2*d,8);if(a[1]&&Math.abs(y)<2){c.fillStyle=a[1];c.fillRect(x-d/3,60+8*y,2*d/3,8)}}
 },
 winterHerring(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);c.strokeStyle=a[0];c.lineWidth=2;for(let y=-16;y<h;y+=7){c.beginPath();for(let i=0;i<=8;i++)c.lineTo(i*16,y+i%2*14);c.stroke()}},
 winterTweed(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);c.globalAlpha=.68;for(let i=0;i<1024;i++){c.fillStyle=a[(i*17+(i>>5))%a.length];c.fillRect((i*37)%128,(i*29+(i>>4)*7)%128,5,2)}c.globalAlpha=1},
// Classic series: individual fabric repeats in garment space.
 classicTV(c,w,h,b,a){
  c.fillStyle=b;c.fillRect(0,0,w,h);
  for(let i=0;i<2;i++){const x=32+i*64;c.fillStyle=a[0];c.fillRect(x-4,0,8,h);
   for(let y=32+i*64;y<=96;y+=128)for(const [d,l,col] of [[62,58,a[0]],[51,48,b],[35,32,a[0]],[28,25,a[1]]]){
    c.fillStyle=col;c.beginPath();if(c.roundRect)c.roundRect(x-d/2,y-l/2,d,l,Math.min(11,l*.3));else c.rect(x-d/2,y-l/2,d,l);c.fill()
   }
  }
 },
 classicDot(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.fillStyle=a[0];c.beginPath();c.arc(8+i*32+j%2*16,16+j*32,4,0,7);c.fill()}},
 classicWave(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);
  for(let i=-1;i<=2;i++)for(let j=-1;j<=2;j++){const x=i*64+32,y=j*64+32+(i%2)*32;
   for(const [d,col] of [[33,a[0]],[29,b],[22,a[1]],[17,a[2]],[12,b]]){
    c.fillStyle=col;c.beginPath();for(let k=0;k<=48;k++){const t=k*Math.PI/24;c.lineTo(x+d*Math.cos(t)*(.85+.15*Math.cos(2*t)),y+d*Math.sin(t))}c.fill()
   }
  }
 },
 classicPin(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);for(let i=0;i<w;i+=32){c.fillStyle=a[0];c.fillRect(i,0,2,h);c.fillStyle=a[1];c.fillRect(i+3,0,2,h)}},
 retroDaisy(c,w,h,b,a){
  c.fillStyle=b;c.fillRect(0,0,w,h);
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
   const x=21+i*42.67,y=21+j*42.67;
   c.fillStyle=a[(i+j)%a.length];for(let k=0;k<8;k++){let t=k*Math.PI/4;c.beginPath();c.ellipse(x+Math.cos(t)*11,y+Math.sin(t)*11,8,4.6,t,0,7);c.fill()}
   c.fillStyle='#e8a635';c.beginPath();c.arc(x,y,5.4,0,7);c.fill()
  }
 },
 retroWave(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);for(let j=-4;j<8;j++){const y=j*16;c.fillStyle=[b,a[0],a[1],a[0]][(j+4)%4];c.beginPath();c.moveTo(0,y);for(let x=0;x<128;x+=64)c.bezierCurveTo(x+12,y+42,x+52,y+42,x+64,y);c.lineTo(128,192);c.lineTo(0,192);c.fill()}},
 retroBands(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);for(const [y,d,col] of [[42,32,a[0]],[74,43,a[1]],[117,11,b]]){c.fillStyle=col;c.beginPath();c.moveTo(0,y);c.lineTo(64,y+10);c.lineTo(128,y);c.lineTo(128,y+d);c.lineTo(64,y+d+10);c.lineTo(0,y+d);c.fill()}},
 retroCircle(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);for(const x of [32,96])for(const y of [32,96]){for(const [r,col] of [[31,a[0]],[27,b],[21,a[1]],[17,a[2]]]){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}}},
 retroStripe(c,w,h,b,a){c.fillStyle=b;c.fillRect(0,0,w,h);for(let x=0;x<128;x+=64){c.fillStyle=a[0];c.fillRect(x,0,24,h);c.fillStyle=a[1];c.fillRect(x+34,0,11,h)}}
});
const WINTER_WARDROBE=[0xe5dbc5,0xbe9a6b,0xb39745,0xac5738,0x813b43,0xc18d89,0x777a48,0x8a9b84,0x78929e,0x79566c,0x573521,0x393638];
function winterWardrobeColor(v){if(typeof v!=='number'||WINTER_WARDROBE.includes(v))return v;const rgb=n=>[(n>>16)&255,(n>>8)&255,n&255],a=rgb(v);return WINTER_WARDROBE.reduce((best,k)=>{const d=n=>rgb(n).reduce((sum,x,i)=>sum+(x-a[i])**2,0);return d(k)<d(best)?k:best})}
function winterWardrobe(o){if(o.retro)return {...o};const out={...o},F=v=>Array.isArray(v)?v.map(F):winterWardrobeColor(v);for(const k of ['coat','dress','skirt','pants','shirt','scarf','hatc','tie','tneck','vest','belt','bagc','shoe','pinaforeInner'])if(typeof out[k]==='number')out[k]=F(out[k]);if(typeof out.legs==='number'&&!Object.values(SK).includes(out.legs))out.legs=F(out.legs);return out}
const STKC=new Map();function qaStocking(id,skin){const key=id+skin;if(STKC.has(key))return STKC.get(key);const S=128,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),sk='#'+new THREE.Color(skin).getHexString();g.fillStyle=sk;g.fillRect(0,0,S,S);
 if(id==='fishnet'){g.strokeStyle='#161314';g.lineWidth=2.6;for(let i=-S;i<S*2;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i+S,S);g.stroke();g.beginPath();g.moveTo(i,0);g.lineTo(i-S,S);g.stroke()}}
 else{g.globalAlpha=id==='sheer_black'?.8:.7;g.fillStyle=id==='sheer_black'?'#181416':id==='sheer_coffee'?'#5e3d2e':'#e58ca6';g.fillRect(0,0,S,S);g.globalAlpha=1;
  if(id==='sheer_black'){g.fillStyle=sk;for(const [x,y,w,h] of [[14,30,13,9],[44,74,9,16],[70,22,8,7],[96,60,15,8],[30,104,8,6],[84,100,7,12]]){g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y+h*.3);g.lineTo(x+w*.6,y+h*.5);g.lineTo(x+w*.8,y+h);g.lineTo(x+w*.2,y+h*.7);g.closePath();g.fill();g.fillRect(x+w*.4,y-8,1.5,h+18)}}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,id==='fishnet'?1.5:1);const m=new THREE.MeshPhongMaterial({map:t,shininess:id==='fishnet'?5:18,emissive:0x1c1c1c,emissiveMap:t});STKC.set(key,m);return m}
function patTex(type,base,acc){const key=type+base+'_'+acc;if(PATC.has(key))return PATC.get(key);const hx=c=>'#'+new THREE.Color(c).getHexString();
 if(window.FABTEX&&FABTEX[type]){const f=FABTEX[type],t=art(f.size,f.size,f.draw);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;PATC.set(key,t);return t}/* 원단 사진 질감(fabrics.js) */
 if(PAT41[type]){const t=art(128,128,(c,W,H)=>PAT41[type](c,W,H,hx(base),(Array.isArray(acc)?acc:[acc]).map(hx)));t.wrapS=t.wrapT=THREE.RepeatWrapping;PATC.set(key,t);return t}
 const t=art(64,64,(c,W,H)=>{c.fillStyle=hx(base);c.fillRect(0,0,W,H);const A=hx(acc);
  if(type==='check'){c.globalAlpha=.55;c.fillStyle=A;for(let i=0;i<4;i++){c.fillRect(i*16,0,8,H);c.fillRect(0,i*16,W,8)}c.globalAlpha=.35;for(let i=0;i<4;i++)for(let j=0;j<4;j++)c.fillRect(i*16,j*16,8,8)}
  else if(type==='hound'){c.fillStyle=A;for(let y=0;y<H;y+=16)for(let x=0;x<W;x+=16){c.beginPath();c.moveTo(x,y+8);c.lineTo(x+8,y);c.lineTo(x+16,y);c.lineTo(x+8,y+8);c.lineTo(x+8,y+16);c.lineTo(x,y+16);c.closePath();c.fill()}}
  else if(type==='tartan'){c.globalAlpha=.5;c.fillStyle=A;c.fillRect(0,20,W,14);c.fillRect(20,0,14,H);c.globalAlpha=.6;c.fillStyle='#f2e6c8';c.fillRect(0,46,W,2);c.fillRect(46,0,2,H);c.globalAlpha=.3;c.fillStyle='#1a1a1a';c.fillRect(0,8,W,4);c.fillRect(8,0,4,H)}
  else if(type==='window'){c.strokeStyle=A;c.globalAlpha=.8;c.lineWidth=2;for(let i=0;i<2;i++){c.beginPath();c.moveTo(i*32+16,0);c.lineTo(i*32+16,H);c.moveTo(0,i*32+16);c.lineTo(W,i*32+16);c.stroke()}}
  else if(type==='cord'){c.fillStyle=A;c.globalAlpha=.35;for(let x=0;x<W;x+=6)c.fillRect(x,0,3,H)}
  else if(type==='herring'){c.strokeStyle=A;c.globalAlpha=.45;c.lineWidth=2;for(let x=0;x<W;x+=8)for(let y=-8;y<H;y+=8){c.beginPath();if((x/8)%2){c.moveTo(x,y);c.lineTo(x+8,y+8)}else{c.moveTo(x,y+8);c.lineTo(x+8,y)}c.stroke()}}
  else if(type==='tweed'){for(let k=0;k<420;k++){c.fillStyle=k%3?A:'#f2e6c8';c.globalAlpha=.25+((k*37)%40)/100;c.fillRect((k*53)%W,(k*97)%H,2,1)}}
  else if(type==='vstripe'){c.fillStyle=A;for(let x=0;x<W;x+=16)c.fillRect(x,0,6,H)}else if(type==='stripe'){c.fillStyle=A;c.globalAlpha=.7;for(let y=0;y<H;y+=12)c.fillRect(0,y,W,4)}});
 t.wrapS=t.wrapT=THREE.RepeatWrapping;PATC.set(key,t);return t}
const LK_D=0x2a1c16,LK_G=0x9a9590;
const LOOK={/* QA239: 로비 상주 인물 */'에밀 감독':{hair:0x1a1512,hs:'curly',coat:0x2b2d33,open:1,shirt:0xe9e4d8,pants:0x2a2a2e,shoe:0x1c1c1e,sun:1,glasses:0x111111},'클로에':{hair:0x3a2318,hs:'flip',coat:0xc9a77a,open:1,shirt:0x1c1c1e,skirt:0x3a3a40,legs:0x1c1c1e,shoe:0x1c1c1e,scarf:0xb3202e,ear:1},'마들렌 할머니':{hair:0xd9d4cc,hs:'bun',coat:0x3b2a4a,open:0,shirt:0xf3ecdc,skirt:0x2a1f2e,legs:0x5a4a4a,shoe:0x1c1c1e,hat:'pillbox',hatc:0x3b2a4a,ear:1,scarf:0xe9e1d0},/* QA168: 1965 파리 오리지널 캐릭터(12/13 시대 배경 1979→1965) */'앙드레':{hair:0x2e201c,hs:'slick',coat:0x1a1718,dbl:1,btn:0xc9c9c9,shirt:0xe9dcc3,pants:0x3a3a40,hat:'flat',hatc:0x4a3a2a,stache:0x2e201c},'쥘리에트':{hair:0x6b4632,hs:'pony',coat:0x2a3a5e,open:0,shirt:0xf3ecdc,skirt:0xb3202e,legs:0x1c1c1e,shoe:0x1c1c1e,hat:'beret',hatc:0x1c1c1e,bag:'cross',ear:1},'마르셀':{hair:0x1e1a1a,hs:'slick',vest:0x1c1c1e,shirt:0xf6f2ea,bow:0x1c1c1e,apron:0xf6f2ea,pants:0x1c1c1e,shoe:0x1c1c1e,stache:0x1e1a1a},'시몬':{hair:0x9a9590,hs:'bun',coat:0x6c4a6f,open:0,shirt:0xe9dcc3,skirt:0x4a3a2a,legs:0x5a4a3a,shoe:0x4a2a1a,glasses:0x7a3e1a,scarf:0xd9822b},'가스통':{hair:0xc9c4bc,hs:'short',coat:0x2a3a5e,dbl:1,btn:0xc9a24a,shirt:0xe9dcc3,pants:0x2a3a5e,shoe:0x1c1c1e,hat:'flat',hatc:0x2a3a5e,stache:0xc9c4bc},'이베트':{hair:0x1e1610,hs:'flip',dress:0x2f5a44,legs:0x1c1c1e,shoe:0x1c1c1e,scarf:0xc9a24a,ear:1},
 '앨런':{hair:0x4d342b,hs:'wavy',coat:0x4b5b52,shirt:0xe9dfcc,pants:0x4a3b37,glasses:0x837059},  '셜록 영사기사':{hair:0x302c2b,hs:'short',coat:0x5e4739,shirt:0xf1e7d9,vest:0x78644b,pants:0x443c38,hat:'cap',hatc:0x4a3c32},  '마커스 교수':{skin:0xe0c9ae,hair:0x6f6860,hs:'short',coat:0x433b32,shirt:0xe5dfcc,tie:0x43352a,pants:0x39352f,hat:'fedora',hatc:0x3b332b,scarf:0x8d8070,marcus:true},
 '세실리아':{hair:0x5a3a24,hs:'bob',coat:0x8a7a62,open:0,belt:0x4a3020,skirt:0x6a5a48,legs:0xe9c4a2,hat:'cloche',hatc:0x5a4a3a,ear:1},
 '토토':{hair:0x2a1c16,hs:'short',coat:0x6a6e72,open:0,pants:0x3a3a40,kid:1},
 '이자벨':{hair:0x2a1c16,hs:'bob',coat:0x1a1a1a,open:0,dress:0x1a1a1a,legs:0x1a1a1a,ear:1},
 '매튜':{hair:0x7a5230,hs:'short',coat:0xc4a070,shirt:0xf0ece2,pants:0x4a4a52},
 '프레더 프레데르센':{bw:1,hair:0x2a2a2a,hs:'short',coat:0xe8e8e8,open:0,pants:0xe8e8e8,belt:0x888888},
 '조니 그레이':{bw:1,hair:0x1a1a1a,hs:'short',coat:0x3a3a3a,shirt:0xdddddd,pants:0x2a2a2a,hat:'cap',hatc:0x2a2a2a},
 '존 심스':{bw:1,hair:0x2a2a2a,hs:'short',coat:0x555555,shirt:0xeeeeee,tie:0x111111,pants:0x444444,hat:'fedora',hatc:0x333333},
 '버드 백스터':{hair:LK_D,hs:'short',coat:0x6e6c68,shirt:0xf0ece2,tie:0x2a2a30,pants:0x5e5c58,hat:'fedora',hatc:0x2a2826},
 '프랜 큐벨릭':{hair:0x2a1c16,hs:'short',coat:0x1f2a44,open:0,skirt:0x1f2a44,legs:0xe9c4a2,hat:'pillbox',hatc:0x1f2a44,ear:1},
 '이브 해링턴':{hair:0x4a3020,hs:'bob',coat:0xb8a888,open:0,belt:0x6a4024,skirt:0x8a7a62,legs:0xe9c4a2,hat:'beret',hatc:0x4a3a2a},
 '로레인 베인스':{hair:0x7a3a1c,hs:'wavy',dress:0xe8a8b8,legs:0xf2ede2,ear:1},
 '수잔 밴스':{hair:0x7a4a2a,hs:'wavy',dress:0xe8e0cc,legs:0xe8e0cc,scarf:0xc9a24a,ear:1},
 '마리옹 슈타이너':{hair:0xa87a4a,hs:'wavy',coat:0x3a3430,open:0,skirt:0x2a2624,legs:0x2a2624,ear:1},
 '테스 맥길':{hair:0x7a4a2a,hs:'curly',coat:0xc4a070,open:0,belt:0x6a4024,skirt:0x4a4a52,legs:0xe9c4a2,ear:1},
 '테리 맬로이':{hair:LK_D,hs:'short',coat:0x8a2a24,pat:['check',0x8a2a24,0x1a1a1a],open:0,pants:0x3a3a40,hat:'flat',hatc:0x3a3632},
 '샘 스페이드':{hair:LK_D,hs:'short',coat:0xb8a070,shirt:0xf0ece2,tie:0x3a2a1a,pants:0x6a6258,belt:0x8a7048,hat:'fedora',hatc:0x5a5450},
 '조 길리스':{hair:0x5a4030,hs:'short',coat:0xa89c88,shirt:0xf0ece2,tie:0x4a3a2a,pants:0x8a8070},
 '조지 베일리':{hair:LK_D,hs:'short',coat:0x5a4030,shirt:0xf0ece2,tie:0x7a1f30,pants:0x4a3a2a,hat:'fedora',hatc:0x4a3a2a},
'릭 블레인':{hair:LK_D,hs:'short',coat:0xf3efe4,shirt:0xffffff,bow:0x111111,pants:0x1a1a1a},
 '일사 런드':{hair:0x7a5230,hs:'wavy',coat:0xd9d2c4,open:0,skirt:0xb8b0a0,legs:0xe9c4a2,hat:'cloche',hatc:0xcfc7b6,ear:1},
 '앤 공주':{hair:LK_D,hs:'bob',coat:0xf6f2ea,open:0,belt:0x6a4024,skirt:0x9a7a58,legs:0xe9c4a2,scarf:0xd9b25a,ear:1},
 '조 브래들리':{hair:LK_D,hs:'short',coat:0x8a8a86,shirt:0xf0ece2,tie:0x2a3a5a,pants:0x7a7a76},
 '찰스 포스터 케인':{hair:LK_G,hs:'short',stache:0x8a8580,coat:0x1e1e24,shirt:0xffffff,tie:0x7a1f30,pants:0x1e1e24,dbl:1},
 '홀리 골라이틀리':{hair:0x4a2e1c,hs:'wavy',dress:0x111111,legs:0x111111,shades:1,ear:1,scarf:0xf2ede2},
 '도로시 게일':{hair:0x6a3a1c,hs:'bob',coat:0x6fa8d6,pat:['check',0xf2f6fa,0x4f86c4],open:0,skirt:0x4f86c4,legs:0xf2f2f2},
 '돈 록우드':{hair:LK_D,hs:'short',coat:0x6e6a66,shirt:0xf0ece2,tie:0x7a1f30,pants:0x5a5650,hat:'fedora',hatc:0x5a5450},
 '스칼렛 오하라':{hair:LK_D,hs:'wavy',dress:0x2f6a3a,legs:0x2f6a3a,hat:'cloche',hatc:0x2f6a3a,ear:1},
 '마리아 폰 트랩':{hair:0xc8a060,hs:'short',coat:0x7a7a6a,open:0,skirt:0x6a6a5a,legs:0xe9c4a2},
 '노마 데즈먼드':{hair:LK_D,hs:'wavy',dress:0x1a1a1a,legs:0x1a1a1a,hat:'cloche',hatc:0x2a2a2a,shades:1,ear:1,scarf:0xc9a24a},
 '해리 라임':{hair:LK_D,hs:'short',coat:0x2a2826,shirt:0xe8e2d6,tie:0x1a1a1a,pants:0x2a2826,hat:'fedora',hatc:0x1a1816},
 '벤자민 브래독':{hair:LK_D,hs:'short',coat:0x24304f,shirt:0xffffff,tie:0x7a1f30,pants:0x3a3a40},
 '엘렌 리플리':{hair:0x3a2418,hs:'curly',coat:0x7a7a5a,open:0,belt:0x3a3a2a,pants:0x7a7a5a,pockets:1},
 '마이클 코를레오네':{hair:LK_D,hs:'short',coat:0x1e2024,shirt:0xf0ece2,tie:0x111111,pants:0x1e2024},
 '비토 콜레오네':{hair:LK_G,hs:'short',stache:0x5a5450,coat:0x111111,shirt:0xffffff,bow:0x111111,pants:0x111111},
 '트래비스 비클':{hair:LK_D,hs:'short',coat:0x5a5e3a,shirt:0x8a6a4a,pants:0x3a4a6a,pockets:1},
 '스카티 퍼거슨':{hair:LK_G,hs:'short',coat:0x7e7a72,shirt:0xf0ece2,tie:0x4a3a2a,pants:0x6e6a62,hat:'fedora',hatc:0x6a645a},
 '마티 맥플라이':{hair:0x6a4a2a,hs:'short',vest:0xc0392b,shirt:0x5a7aa8,pants:0x3a5a8a},
 '필리스 디트릭슨':{hair:0xe0c070,hs:'bob',dress:0xf2ede2,legs:0xe9c4a2,shades:1,ear:1},
 '레이 킨셀라':{hair:0x6a4a2a,hs:'short',coat:0xa8322e,pat:['check',0xa8322e,0x2a1a14],open:0,pants:0x3a5a8a,hat:'cap',hatc:0x2a3a5a},
 '제프리스':{hair:0x5a4030,hs:'short',coat:0x8fb0d0,open:0,pants:0x3a3a40,camera:1},
 '쥬느비에브':{hair:0xd8b878,hs:'bob',dress:0xf2b8c8,legs:0xf2e6e0,ear:1},
 '귀도':{hair:LK_D,hs:'short',coat:0x1a1a1a,shirt:0xffffff,tie:0x111111,pants:0x1a1a1a,hat:'fedora',hatc:0x111111,glasses:0x111111},
 '파트리샤':{hair:0xd8b878,hs:'short',coat:0xf6f2ea,pat:['stripe',0xf6f2ea,0x1f2a4a],open:0,pants:0x2a2a30,ear:1},
 '앙투안 두아넬':{hair:LK_D,hs:'short',coat:0x6a6e72,open:0,pants:0x4a4a52,kid:1}};
Object.assign(LOOK,{'뤼시앵':{skin:SK.lt,hair:0x2e201c,hs:'mop',coat:0x6a5e50,dbl:1,belt:0x4a3e32,shirt:0x1c1a1a,tneck:0x1c1a1a,pants:0x34302e,shoe:0x2a2624},
 '엘로디':{skin:SK.lt,hair:0x3a2620,hs:'bob',coat:0x2e2a30,open:0,scarf:0x7a2a34,skirt:0x2a2624,legs:0x2a2624,shoe:0x1c1c1e,hat:'beret',hatc:0x1c1a1a,ear:1},
 '카미유':{skin:SK.lt,hair:0x7a3e24,hs:'wavy',dress:0x2f4a3a,scarf:0xe8dcc4,legs:SK.lt,shoe:0x1c1c1e,ear:1},
 '필리프':{skin:SK.lt,hair:0x8a8478,hs:'short',coat:0x6a5a42,shirt:0xf0e6d2,tie:0x5a1f2a,pants:0x4a4038,shoe:0x2a2624,glasses:0x1a1a1a,stache:0x7a7468}});
const QA381P={p1:['hound2',0xebb7b0,[0xd9736a]],p2:['plaid',0xe3aab6,[0x8f7360,0xece4d0,0x7a5a48]],p3:['plaid',0x6e4a70,[0x3e2a24,0x8a7360,0xcfb185]],p4:['ogee',0xe9a4c0,[0xf0e6cf,0x6c8f3c]],p5:['trellis',0xc7883a,[0xece6d8,0x5b6b2c,0x3d7896]],
 p6:['arrow',0xb7868c,[0x6e2a3a]],p7:['grid2',0xede5d5,[0xb07a3a,0xdcae9e]],p8:['cable',0xefe49c,[0xd6c46a]],p9:['stepdia',0xe8dccb,[0xc0583e]],p10:['zig',0xd9cdc0,[0xb06a32]],
 e1:['tartan',0xc79a2a,0x4a3020],e2:['hound',0xd9cdb8,0x3a1a1c],e3:['argyle',0x3a2420,[0xf0a8a0,0xcfc070,0xb34a3a]],e4:['scallop',0xb5552e,[0x6fb6c2,0xeadfc8]],e5:['dots4',0x3f5a34,[0xd9b878]],e6:['herring',0xa8492c,0xe6d6b8],e7:['vstripe',0x5a1f2a,[0xc9983a,0x8a7a3a,0xd9b060]],e8:['cord',0x6e1f2a,0x3a0c14],e9:['block',0xa8242c,[0x5a3420,0xc9a43a,0x8a8a4a]],e10:['tweed',0xe9a8b8,0x6a3a4a],e11:['stripe',0x3a3a40,0x8a8a90],/* QA456 */r1:['orbchev',0xefdf9c,[0xb9ab3a,0x8f8a2a,0xe9912a]],r2:['starlat',0xead9a8,[0xb9b93e,0x4f8f93,0x2f4f66]],r3:['cirsq',0xa9cfd0,[0x7f9a2c]],r4:['tvchain',0x1f9a84,[0x2a1c1a,0xe0621c,0xf2e6cf]],r5:['daisyrow',0x231c1a,[0xf2ead6,0xb3202e,0xd29a2e,0x7f9aa0]],r6:['puff',0xc9a03a,[0xf6f0e2]],r7:['ikat',0xe6dcc6,[0x7a1f38]],r8:['awning',0xf2e8d6,[0x7a2a2e,0xc8721e,0xe79aa8]]};
for(const k in window.FABTEX||{})QA381P[k]=[k,FABTEX[k].base,[FABTEX[k].base],FABTEX[k].rep];
QA381P.winter1=['winterHerring',0x393638,[0xe5dbc5],[4,2]];
QA381P.winter2=['winterTweed',0xe5dbc5,[0x573521,0x777a48,0x813b43,0xb39745],[3,1.6]];
function qa393Soft(n,o,on){if(!o||o.staff||o.pat||o.dressPat||o.skirtPat||o.pantsPat||o.hatPat)return o;const h=hash('qa393:'+n)>>>0;if(on===false||on==null&&h%2)return o;const P=[];
 if(typeof o.skirt==='number')P.push(['skirtPat',o.skirt]);else if(typeof o.dress==='number')P.push(['dressPat',o.dress]);else if(typeof o.pants==='number')P.push(['pantsPat',o.pants]);
 if(!o.dress&&o.tee==null&&typeof o.coat==='number'&&(!o.vest||o.critic))P.push(['pat',o.coat])/* QA402: 타이포 티는 무늬 없이 */;if(!P.length)return o;
 const [k,c]=P[(h>>>1)%P.length],d=new THREE.Color(c).multiplyScalar(.8).getHex();o=Object.assign({},o);o[k]=[['tweed','herring','cord','check'][(h>>>3)%4],c,d];o.softPat=1;return o}
[['쥘리에트',{coat:0xeee6d6,tee:1,teeTxt:0}],['엘로디',{coat:0x2e2a30,tee:1,teeTxt:1}],['앙투안 두아넬',{coat:0x8a8e92,tee:1,teeTxt:2}]].forEach(([n,t])=>{if(LOOK[n])LOOK[n]=Object.assign({},LOOK[n],t,{open:0,nobtn:1})});
if(LOOK['쥬느비에브'])LOOK['쥬느비에브']=Object.assign({},LOOK['쥬느비에브'],{dressPat:QA381P.p1.slice()});
{/* 패턴 없는 NPC 중 정확히 절반(이름 해시 순으로 고정) */const pl=o=>!!(o.pat||o.dressPat||o.skirtPat||o.pantsPat||o.hatPat),E=Object.keys(LOOK).filter(n=>!pl(LOOK[n])&&!LOOK[n].staff).sort((a,b)=>(hash('qa393:'+a)>>>0)-(hash('qa393:'+b)>>>0)),H=new Set(E.slice(0,Math.ceil(E.length/2)));Object.keys(LOOK).forEach(n=>{if(H.has(n))LOOK[n]=qa393Soft(n,LOOK[n],true)})}
{const PL={red:0xA92A36,org:0xCD8237,mus:0xD6A12A,olv:0x3F5A34,teal:0x2F6A6A,navy:0x2A3A5E,plum:0x6C4A6F,brn:0x6A3A1E,crm:0xE9DCC3,lav:0xAB9DD1,gry:0x7C7773,pink:0xE9A8B8},CL={pat:null,softPat:null,dressPat:null,skirtPat:null,pantsPat:null,open:undefined,dbl:undefined,vest:undefined,tie:undefined,tneck:undefined,pockets:undefined,belt:undefined,nobtn:undefined},F={
 '앙드레':{coat:PL.navy,dbl:1,shirt:'stripe',pants:PL.brn,pantsPat:QA381P.e8.slice()}/* 피코트 + 마리니에르 */,
 '가스통':{coat:0xefe49c,pat:QA381P.p8.slice(),open:0,nobtn:1,tneck:PL.crm,pants:PL.navy}/* 아란 케이블 니트 */,
 '시몬':{coat:PL.plum,open:0,fair:[PL.crm,PL.mus],skirt:PL.brn}/* 페어아일 요크 카디건 */,
 '이베트':{bot:'mini',dress:PL.mus,legs:PL.red,shoe:0x1c1c1e,shoeStyle:'maryjane'}/* 모드 미니 원피스 + 컬러 타이츠 + 메리제인 */,
 '앨런':{coat:PL.brn,pat:QA381P.e8.slice(),open:1,shirt:0x1c1a1a,tneck:0x1c1a1a,pants:PL.brn,pantsPat:QA381P.e8.slice()}/* 코듀로이 수트 + 터틀넥 */,
 '클로에':{coat:PL.brn,open:1,shear:PL.crm,shirt:PL.crm,shoe:0x2a2624,shoeStyle:'knee'}/* 시어링 코트 + 롱부츠 */,
 '에밀 감독':{coat:0x2b2d33/* QA448: 원래의 짙은 차콜색으로 */,open:1,pockets:1,belt:PL.brn,shirt:PL.crm}/* 사파리 재킷 */,
 '필리프':{coat:PL.gry,pat:[...QA381P.e2,[9,4]]/* 잔잔한 크기 */,open:1,shirt:0x1c1a1a,tneck:0x1c1a1a}/* 하운드투스 재킷 + 블랙 터틀넥 */,
 '카미유':{bot:'mini',dress:PL.pink,dressPat:QA381P.p4.slice(),legs:PL.crm,shoe:PL.crm,shoeStyle:'knee'}/* 모드 A라인 원피스 + 흰 롱부츠 */,
 '마들렌 할머니':{scarf:PL.red,scarfLong:1}/* 긴 니트 머플러 */
};Object.keys(F).forEach(n=>{if(LOOK[n]){const o=Object.assign({},LOOK[n],CL,F[n]);Object.keys(o).forEach(k=>o[k]===undefined&&delete o[k]);LOOK[n]=o}})}
const QA408P={crm:0xE9DCC3,navy:0x2A3A5E,plum:0x6C4A6F,brn:0x6A3A1E,olv:0x3F5A34,mus:0xD6A12A,red:0xA92A36,ink:0x1c1a1a};
const QA408S={top:{mari:['마리니에르',(o,c)=>{o.pat=['breton',QA408P.crm,[c!=null?c:QA408P.navy],[4,1.1]];o.open=0;o.nobtn=1}],
 peacoat:['피코트',(o,c)=>{o.coat=c!=null?c:QA408P.navy;o.dbl=1;o.shirt='stripe'}],
 aran:['아란 니트',(o,c)=>{o.pat=c!=null?['cable',c,[new THREE.Color(c).multiplyScalar(.85).getHex()]]:QA381P.p8.slice();o.coat=c!=null?c:0xefe49c;o.open=0;o.nobtn=1;o.tneck=o.coat}],
 fair:['페어아일',(o,c)=>{o.coat=c!=null?c:QA408P.plum;o.open=0;o.fair=[QA408P.crm,QA408P.mus]}],
 shear:['시어링',(o,c)=>{o.coat=c!=null?c:QA408P.brn;o.open=1;o.shear=QA408P.crm;o.shirt=QA408P.crm}],
 safari:['사파리',(o,c)=>{o.coat=c!=null?c:QA408P.olv;o.open=1;o.pockets=1;o.belt=QA408P.brn;o.shirt=QA408P.crm}],
 cord:['코듀로이',(o,c)=>{o.coat=c!=null?c:QA408P.brn;o.pat=['cord',o.coat,new THREE.Color(o.coat).multiplyScalar(.7).getHex()];o.open=1;o.shirt=QA408P.ink;o.tneck=QA408P.ink}],
 tee:['타이포 티',(o,c,n)=>{o.coat=c!=null?c:QA408P.crm;o.tee=1;o.teeTxt=(hash('qa408:'+(n||''))>>>0)%4;o.open=0;o.nobtn=1}],
 tneck:['터틀넥',(o,c)=>{o.coat=c!=null?c:QA408P.ink;o.open=0;o.nobtn=1;o.tneck=o.coat}]},
 bottom:{longsk:['주름 롱스커트',(o,c)=>{o.skirt=c!=null?c:(o.skirt||o.pants||0x2a2624);o.bot='long'}],
 mini:['미니스커트',(o,c)=>{o.skirt=c!=null?c:(o.skirt||o.pants||0x2a2624);o.bot='mini'}],
 mod:['모드 원피스',(o,c)=>{o.dress=c!=null?c:(o.coat!=null&&!o.pat?o.coat:QA408P.mus);o.bot='mini';if(!o.legs)o.legs=QA408P.red}],
 flare:['나팔바지',(o,c)=>{o.pants=c!=null?c:(o.pants||0x4a3b37);o.flare=1;o.bot='flare'}]}};
// Reuse the wardrobe's pattern library. Explicit colour chips win in qa44Build.
for(const [id,label,key,cut] of [
 ['awning_blazer','스트라이프 재킷','r8',{open:1,shirt:0xffefd9}],
 ['argyle_vest','아가일 베스트','e3',{bow:1,shirt:0xffefd9}],
 ['colorblock_jumper','컬러블록 점퍼','e9',{nobtn:1}],
 ['herring_coat','헤링본 코트','e6',{dbl:1,pockets:1}],
 ['windowpane_jacket','윈도우페인 재킷','p7',{open:1,tneck:0xb67c22}]
]) QA408S.top[id]=[label,o=>Object.assign(o,cut,{retro:true,coat:QA381P[key][1],pat:QA381P[key].slice()})];
QA408S.bottom.cord_flare=['코듀로이 나팔바지',o=>{delete o.legs;Object.assign(o,{retro:true,bot:'flare',flare:1,pants:0x154d4c,pantsPat:['cord',0x154d4c,0x103a38]})}];
QA408S.bottom.tartan_trouser=['타탄 팬츠',o=>{delete o.legs;Object.assign(o,{retro:true,bot:'pants',pants:QA381P.e1[1],pantsPat:QA381P.e1.slice()})}];
function qa408Apply(o,c,name){const T=QA408S.top[c.ts],B=QA408S.bottom[c.bs];if(T){if(o.dress&&!B){o.skirt=o.dress}delete o.dress;delete o.dressPat;['open','dbl','vest','tie','bow','apron','pockets','belt','tee','teeTxt','fair','shear','tneck','nobtn','critic','pat','softPat','classic','capeCut','longCoat','knitSleeve'].forEach(k=>delete o[k]);T[1](o,c.top,name)}
 if(B){if(!T&&o.dress&&!isDressStyle(c.bs)&&o.coat==null){o.coat=o.dress;if(o.dressPat)o.pat=o.dressPat;o.open=0;o.nobtn=1}/* 원피스 차림에 하의만 고르면 원피스 천을 윗옷으로 */['skirt','skirtPat','dress','dressPat','flare','bot'].forEach(k=>delete o[k]);if(c.bs!=='mod'&&c.bs!=='flare')delete o.pants;if(c.bs==='mod')['pat','open','dbl','pockets','belt','tee','fair','shear'].forEach(k=>delete o[k]);B[1](o,c.bot,name)}
 if(c.mf){o.scarf=o.scarf||QA408P.red;o.scarfLong=1}return o}
const CINE_FASHION={'마르셀':'검은 조끼에 나비넥타이, 흰 앞치마. 카페 웨이터의 정장이죠. 콧수염은 매일 아침 왁스로 다듬어요.','셜록 영사기사':'갈색 재킷에 조끼, 그리고 이 헌팅캡. 영사실은 먼지가 많아서 모자는 꼭 써요.','마커스 교수':'낡은 외투에 머플러, 페도라까지. 음악 교수처럼 보여야 하니까요. 이 덧니는… 원래 이렇소.','세실리아':'클로슈 모자에 허리띠 맨 코트예요. 월급날 산 거라 극장 갈 때만 입어요.','토토':'엄마가 줄여 준 회색 외투예요! 주머니에 필름 조각을 잔뜩 넣고 다녀요.','이자벨':'온통 검은색. 원피스도, 스타킹도. 시네마테크 어둠 속에선 이게 제일 잘 어울려.','매튜':'베이지 재킷에 흰 셔츠예요. 파리 오기 전에 샌프란시스코에서 산 거라 조금 미국 냄새가 나죠.','프레더 프레데르센':'온통 흰 옷이에요. 꼭대기 정원 사람들은 다 이렇게 입었어요. 지하에 내려가 보니 너무 눈에 띄더군요.','조니 그레이':'기관사 모자에 작업 재킷이오. 석탄 그을음이 묻어도 티가 안 나는 색이지.','존 심스':'회색 양복에 검은 넥타이, 페도라. 사무실 사람들 다 똑같이 입지. 그게 문제라오.','버드 백스터':'회색 정장에 페도라예요. 승진하면 중절모를 바꿔야 할 텐데… 아직 이걸로 버텨요.','프랜 큐벨릭':'엘리베이터 안내원 제복이에요. 남색 재킷에 필박스 모자까지 맞춰 써야 해요.','이브 해링턴':'베레모에 허리띠 맨 트렌치코트예요. 수수해 보이죠? 그게 중요해요… 지금은요.','로레인 베인스':'분홍 원피스예요! 무도회에 입고 갈 거라 엄마 몰래 미리 입어 봤어요.','수잔 밴스':'크림색 원피스에 금빛 스카프예요. 표범 쫓아다니다 보니 벌써 두 번이나 찢어졌지만요.','마리옹 슈타이너':'짙은 재킷과 치마예요. 극장 주인은 무대보다 눈에 띄면 안 되거든요. 배우일 땐 다르지만요.','테스 맥길':'허리띠 맨 베이지 코트에 회색 치마예요. 머리는 좀 줄였어요. 진지하게 보이고 싶으면 머리부터 진지해야 하니까요.','테리 맬로이':'빨강 검정 체크 재킷이지. 부두 바람 막기엔 이게 최고야. 모자는 형이 준 거고.','샘 스페이드':'트렌치코트에 페도라. 비 오는 샌프란시스코에선 이게 전부야. 넥타이는 매도 풀어도 티가 안 나지.','조 길리스':'밝은 재킷에 넥타이요. 원래 옷은 차랑 같이 압류당할 뻔했지. 요즘 옷은… 누가 사 준 거요.','조지 베일리':'갈색 양복에 빨간 넥타이, 낡은 중절모예요. 이 모자로 크리스마스이브에 동네를 다 뛰어다녔죠.','릭 블레인':'흰 디너 재킷에 검은 나비넥타이. 카페 주인은 손님보다 멋져야 하오. 술은 손님하고 안 마시지만.','일사 런드':'밝은 정장에 클로슈 모자예요. 파리에서 입던 옷은 두고 왔어요. 그날 비가 왔거든요.','앤 공주':'흰 블라우스에 긴 치마, 목에 스카프요. 궁에서 입던 드레스보다 훨씬 편해요. 소매도 직접 걷었어요!','조 브래들리':'회색 양복에 파란 넥타이요. 기자는 어디든 섞여 들어가야 하니까 눈에 안 띄는 게 최고지.','찰스 포스터 케인':'더블 버튼 정장에 빨간 넥타이요. 신문사 사장이 초라해 보이면 신문도 안 팔리지.','홀리 골라이틀리':'검은 드레스에 선글라스, 흰 스카프. 아침 먹으러 갈 땐 이게 제일 좋아요. 진주 목걸이는 오늘 쉬는 날이에요.','도로시 게일':'파란 체크 원피스예요! 숙모가 만들어 줬어요. 빨간 구두는… 오늘은 집에 두고 왔어요.','돈 록우드':'회색 양복에 빨간 넥타이, 중절모예요. 비 오는 날 우산 없이 춤춰도 멋있어 보이는 옷이죠.','스칼렛 오하라':'초록 드레스예요. 커튼으로 만들었다고요? 그게 무슨 상관이죠. 잘 어울리면 그만이에요.','마리아 폰 트랩':'수수한 회색 원피스예요. 수녀원에서 가져온 옷이 이것뿐이라서요. 아이들 옷은 커튼으로 만들어 줬어요!','노마 데즈먼드':'검은 드레스에 선글라스, 금빛 스카프. 스타는 언제나 스타처럼 입어야 해요. 사람들이 알아보든 말든.','해리 라임':'검은 코트에 중절모. 빈의 밤거리에선 그림자랑 구분이 안 되는 게 좋지.','벤자민 브래독':'남색 재킷에 흰 셔츠, 빨간 넥타이요. 졸업 파티 때 부모님이 사 준 거예요. 잠수복보단 낫죠.','엘렌 리플리':'우주선 작업복이야. 주머니가 많아서 공구 넣기 좋아. 멋보다 살아남는 게 먼저지.','마이클 코를레오네':'짙은 양복에 검은 넥타이요. 아버지가 그러셨지. 정장은 갑옷이라고.','비토 콜레오네':'검은 턱시도에 나비넥타이. 딸 결혼식 날 입은 그대로요. 단춧구멍의 장미는 오늘 빼 두었지.','트래비스 비클':'군용 재킷이야. 해병대 시절 입던 거지. 택시 안에서 밤새 입어도 안 구겨져.','스카티 퍼거슨':'회색 양복에 중절모요. 형사 시절 버릇이 남아서 아직도 넥타이는 단단히 매지.','마티 맥플라이':'빨간 조끼 멋지죠? 다들 구명조끼냐고 묻는데, 이게 유행이라고요!','필리스 디트릭슨':'흰 드레스에 선글라스예요. 발찌는 오늘 안 했어요. 눈에 띄면 곤란하거든요.','레이 킨셀라':'빨간 체크 셔츠에 야구 모자예요. 옥수수밭에서도, 야구장에서도 이 차림이죠.','제프리스':'하늘색 잠옷 셔츠요. 다리에 깁스를 했으니 어쩔 수 없지. 카메라만은 늘 목에 걸고 있소.','쥬느비에브':'분홍 원피스예요. 우산 가게 진열장 색이랑 맞췄어요. 비 오는 날엔 우산이 액세서리죠.','귀도':'검은 양복에 검은 넥타이, 중절모, 검은 안경. 감독은 어두워야 아무도 내 고민을 못 읽거든.','파트리샤':'줄무늬 티셔츠에 바지예요. 머리는 짧게 잘랐어요. 신문 팔 때 뛰어다니기 편하거든요!','알프레도 할아버지':'이 머플러랑 재킷은 영사실에서 수십 년 입은 거예요. 필름 냄새가 배어서 빨아도 안 빠지죠.','꽃 파는 소녀':'수수한 치마에 앞치마예요. 꽃바구니가 주인공이라 옷은 소박하게 입어요.','미시즈 퍼재컬리':'매표소 유니폼이에요. 오늘의 상영표처럼 단정해야 손님들이 믿고 표를 사 가시죠.','미스 모지':'매점 앞치마예요. 팝콘 버터가 튀어도 티가 안 나는 색으로 골랐어요.','로맹':'줄무늬 셔츠에 베레모, 그리고 바게트. 파리 사람은 이 세 가지면 충분해요.'};
const QA408TALK={'앙드레':['이 피코트는 항구에서 일하던 형한테 물려받은 거예요.','가스통 영감님 니트 좀 봐요. 바닷바람도 못 뚫겠어요.'],'가스통':['아내가 겨우내 떠 준 아란 니트라오. 꽈배기 하나하나가 다 정성이지.','요즘 젊은이들은 줄무늬를 그렇게 좋아하더군. 앙드레 녀석까지.'],'시몬':['가슴께 무늬는 페어아일이에요. 책 읽다 졸면 무늬가 눈에 아른거려요.','이베트 씨 미니 원피스, 우리 때는 상상도 못 했죠. 그래도 참 예뻐요.'],'이베트':['빨간 타이츠는 무대 조명 아래에서 제일 예뻐 보여요.','카미유의 하얀 부츠 봤어요? 나도 한 켤레 갖고 싶어요.'],'앨런':['코듀로이는 영화 세 편을 내리 봐도 구겨지지 않아요.','검은 터틀넥은 극장에 어울려요. 어둠 속에서 얼굴만 남거든요.'],'클로에':['이 무스탕 코트 하나면 눈 오는 날 줄 서는 것도 괜찮아요.','에밀 감독님 사파리 재킷, 촬영장에서 바로 온 것 같지 않아요?'],'에밀 감독':['주머니가 넷이라 콘티, 연필, 필름 통이 다 들어가요.','오늘 로비는 의상 팀이 따로 있는 것 같네요. 다들 한 장면 같아요.'],'필리프':['하운드투스엔 검은 터틀넥이지. 평론가의 제복이라고 해 두지.','카미유는 미니 원피스가 잘 어울리는군. 스크린에서도 그렇게 빛나야 할 텐데.'],'카미유':['흰 롱부츠는 오디션 날 신는 행운의 부츠예요.','필리프 씨는 일 년 내내 터틀넥만 입는 것 같아요.'],'마들렌 할머니':['이 머플러는 손녀가 떠 준 거라 길어도 그냥 두르고 다녀요.','요즘 아가씨들 치마가 짧아져서 내 무릎이 다 시리네.'],'쥘리에트':['티셔츠 글씨는 내가 직접 실크스크린으로 찍었어요.','다들 무늬가 하나씩 있네요. 로비가 화집 같아요.'],'엘로디':['«C’est le pied», 요즘 우리끼리 제일 많이 하는 말이에요.','줄무늬 목도리는 카메라 끈이랑 색을 맞췄어요.'],'앙투안 두아넬':['«Salut les copains», 라디오 듣다가 산 티셔츠예요.']};
function qa381PM(pt,rep){const tx=patTex(pt[0],pt[1],pt[2]).clone();tx.needsUpdate=true;tx.repeat.set(...(pt[3]||rep));return new THREE.MeshPhongMaterial({map:tx,shininess:10,emissive:0x2a2a2a})}
const NPC_STAFF_TXT={
  '꽃 파는 소녀':'꽃 사세요! 길모퉁이에서 꽃을 팔아요. 눈은 잘 안 보이지만, 손끝으로 어느 꽃이 제일 싱싱한지 알아요.',
  '미시즈 퍼재컬리':'저는 매표소의 미시즈 퍼재컬리예요. 오늘의 상영작을 고르고 티켓을 받아 가세요.',
  '미스 모지':'저는 매점 직원 미스 모지예요. 달콤한 간식을 준비해 드려요.',
  '알프레도 할아버지':'영사실을 지키는 알프레도예요. 필름 돌아가는 소리가 제 자장가죠. 영화 퀴즈를 풀면 비밀 클럽 이야기를 들려드릴게요.'
 };
const QA453W={"에밀 감독":"에밀이오. 1959년 칸에서 젊은 감독들이 세상을 뒤집던 해, 나는 스물이었소. 스튜디오를 버리고 거리로 나가 손에 든 카메라로 찍었지. 6년이 지난 1965년의 파리는 조용해졌지만, 나는 아직 각본 없이 아침 카페의 메모 몇 줄로 영화를 시작하오.","클로에":"클로에예요. 1968년 2월, 시네마테크 관장이 쫓겨나던 날 거리에 나선 사람들 틈에 열여섯의 제가 있었어요. 그해 봄 파리는 온통 벽보였죠. 지금은 소르본에서 문학을 공부하고, 하루 세 편을 봐요. 제게 영화관은 아직 끝나지 않은 그 봄이에요.","맥스":"맥스입니다. 1910년대 할리우드, 소리가 없던 시절에 저는 메가폰을 잡았습니다. 유성영화가 오고 많은 이름이 스크린에서 지워졌지요. 저는 떠나지 않고 한 사람의 곁에 남는 쪽을 택했습니다. 지금은 이 극장 2층 상영관의 문을 지킵니다.","마들렌 할머니":"마들렌이에요. 1919년, 전쟁이 끝난 이듬해에 아버지 손을 잡고 이 극장에 처음 왔지요. 피아노 반주에 맞춰 무성영화가 돌아가던 때예요. 점령기에도, 해방되던 여름에도 이 자리에 앉았답니다. 60년 동안 파리는 변했어도 불 꺼지는 순간은 그대로예요.","앙드레":"앙드레요. 알제리에서 군 복무를 마치고 1950년부터 몽마르트르에서 택시를 몰았소. 레 알 시장이 헐리고 순환도로가 뚫리는 걸 운전석에서 다 봤지. 손님을 이 극장 앞에 내려 주던 어느 밤, 나도 미터기를 끄고 표를 샀소.","쥘리에트":"쥘리에트예요. 보자르 회화과 3학년이에요. 68년 봄 선배들이 이 학교 작업실에서 밤새 포스터를 찍어 거리에 붙였다는 얘기를 듣고 자랐죠. 퐁피두 센터가 문을 연 뒤론 다들 새것만 말하지만, 저는 손으로 그린 옛 극장 간판이 더 좋아요.","마르셀":"마르셀이에요. 길 건너 카페에서 열일곱부터 일했어요. 50년대엔 생제르맹의 카페마다 철학자와 재즈 연주자가 앉아 있었다죠. 제 시대엔 주크박스와 핀볼 기계가 들어왔어요. 마지막 잔을 닦고 나면 자정 상영을 보러 길을 건너요.","시몬":"시몬이에요. 센강 변에서 아버지가 하던 고서점을 1961년에 물려받았어요. 서가 한 칸은 영화가 된 소설만 꽂아 둬요. 위고, 졸라, 시므농. 손님들은 책을 먼저 읽을지 영화를 먼저 볼지 묻는데, 저는 늘 둘 다 두 번씩 하라고 답해요.","가스통":"가스통이오. 1936년 인민전선이 유급휴가를 만든 해에 우체국에 들어갔소. 전쟁 중에도 자전거로 이 구역 편지를 날랐지. 검열 도장이 찍힌 엽서, 포로수용소에서 온 편지. 은퇴한 지금은 그 시절 뉴스 영화를 보러 여기 옵니다.","이베트":"이베트예요. 피갈의 작은 지하 클럽에서 노래해요. 전쟁 뒤 파리에 건너온 미국 재즈 연주자들이 이 동네에 밤을 가르쳐 줬죠. 저는 샹송과 블루스 사이 어딘가에서 불러요. 무대에 서기 전엔 여기서 30년대 할리우드 뮤지컬을 한 편 봐요.","앨런":"앨런이에요. 뉴욕에서 왔고, 파리에 머문 지 2년째예요. 이 도시에선 오래된 영화가 매일 어딘가에서 다시 걸려요. 라탱 지구 골목의 작은 극장들을 돌다 보면 하루가 가죠. 저는 줄거리보다 그날의 날씨와 객석의 공기를 수첩에 적어요.","셜록 영사기사":"영사기사입니다. 1920년대엔 필름이 질산염이라 영사실이 화약고나 다름없었어요. 탄소봉 아크등 불빛을 손으로 맞추고 릴이 끝나기 전에 다음 영사기로 넘겼지요. 관객은 이음매를 몰라야 했어요. 지금도 저는 그 이음매를 지키는 사람이에요.","마커스 교수":"마커스 교수요. 1955년 런던, 킹스크로스 역 뒤편은 석탄 연기와 기적 소리로 늘 뿌옜소. 전쟁이 끝나고 십 년, 배급은 풀렸어도 도시는 아직 낡은 외투 차림이었지. 나는 그 안개 속에서 현악 오중주를 핑계로 하숙방 하나를 빌렸소.","세실리아":"세실리아예요. 1935년 뉴저지, 공장이 닫히고 남편은 일자리가 없어요. 저는 식당에서 접시를 나르다 자주 깨뜨려요. 동네 극장 표는 몇 센트. 그 돈으로 샴페인과 야회복의 세계에 한 시간 반 머물 수 있죠. 대공황의 우리에겐 영화가 난로였어요.","토토":"토토예요. 1940년대 시칠리아의 작은 마을에 살아요. 아버지는 러시아 전선에서 돌아오지 않았어요. 광장 극장은 마을의 전부예요. 신부님이 종을 울리면 입맞춤 장면이 잘려 나가요. 저는 그 잘린 필름 조각을 깡통에 모아요.","이자벨":"이자벨이에요. 1968년 파리. 시네마테크 문이 닫히자 우리는 철문 앞에 모였어요. 채플린과 가르보가 우리 부모였죠. 봄이 되자 거리엔 최루탄 연기가 찼지만, 오빠와 저는 낡은 아파트에서 영화 장면 맞히기 놀이를 했어요.","매튜":"매튜예요. 1968년, 샌디에이고에서 파리로 유학 왔어요. 고향에선 징집 영장이 친구들을 데려가고 있었죠. 저는 시네마테크 맨 앞줄에서 프랑스어보다 영화를 먼저 배웠어요. 창밖에서 역사가 지나가는 동안, 우리는 방 안에 있었어요.","프레더 프레데르센":"프레더입니다. 2026년의 거대 도시에서 태어났습니다. 하늘엔 비행기와 고가도로가, 땅 밑엔 열 시간 교대로 기계를 돌리는 사람들이 있지요. 1920년대 베를린이 꿈꾼 미래가 바로 제 고향입니다. 저는 위에서 내려와 아래의 시계를 처음 보았습니다.","조니 그레이":"조니 그레이예요. 1861년 조지아주, 웨스턴 앤드 애틀랜틱 철도의 기관사죠. 전쟁이 터지자 다들 입대했는데, 저는 기관사가 더 쓸모 있다고 군에서 받아 주지 않았어요. 증기와 철로 움직이던 시절, 제 기관차는 제 전부였어요.","존 심스":"존 심스요. 1900년 독립기념일에 태어났소. 아버지는 내가 큰 인물이 될 거라 했지. 스물한 살에 배를 타고 뉴욕에 왔소. 마천루마다 책상이 수백 개, 나는 그중 137번이었지. 1920년대 뉴욕은 모두에게 약속하고 몇에게만 지켰소.","버드 백스터":"버드 백스터예요. 1959년 뉴욕, 보험회사 19층에서 일해요. 직원이 3만 명이 넘죠. 책상이 끝없이 늘어선 사무실에서 저는 계산기를 두드려요. 전후 호황의 미국은 모두 넥타이를 매고 위층을 바라봤어요. 저도 그랬고요.","프랜 큐벨릭":"프랜이에요. 1959년 뉴욕의 큰 보험회사에서 엘리베이터를 운전해요. 흰 장갑을 끼고 층수를 불러 주죠. 타자 시험에 떨어져 이 일을 얻었어요. 그 시절 사무실에서 여자가 오를 수 있는 층은 정해져 있었어요. 엘리베이터만 빼고요.","이브 해링턴":"이브예요. 1950년 브로드웨이. 텔레비전이 막 거실에 들어오던 때라 극장은 아직 왕국이었어요. 저는 위스콘신에서 왔고, 매일 밤 분장실 문 앞에 서 있었죠. 그 시절 무대 뒤는 재능과 야심이 같은 거울을 나눠 쓰는 곳이었어요.","로레인 베인스":"로레인이에요. 1955년 캘리포니아의 작은 도시, 고등학교 졸업반이에요. 라디오에선 로큰롤이 막 나오기 시작했고 광장엔 소다 가게가 있어요. 엄마는 여자애가 남자애를 쫓아다니면 못쓴다지만, 저는 그 말이 영 지루해요.","수잔 밴스":"수잔이에요. 1938년 코네티컷. 대공황이 아직 끝나지 않았지만 우리 집안은 그걸 잘 몰랐어요. 이모는 박물관에 백만 달러를 기부할 참이고, 오빠는 브라질에서 표범을 보내왔죠. 그 시절 영화 속 여자들은 남자보다 두 배 빨리 말했어요.","마리옹 슈타이너":"마리옹이에요. 1942년 점령기 파리, 몽마르트르 극장을 맡고 있어요. 통금 때문에 관객은 마지막 지하철을 놓치면 안 돼요. 석탄이 없어 객석은 춥고, 검열관이 대본을 읽죠. 그래도 그해 겨울 파리의 극장은 매일 밤 만석이었어요.","테스 맥길":"테스예요. 1988년 뉴욕. 스태튼아일랜드에서 페리로 월가에 출근해요. 운동화를 신고 와서 사무실에서 구두로 갈아 신죠. 야간 대학을 5년 다녔어요. 인수합병이 도시를 달구던 그 시절, 비서 자리에서 올려다본 유리 천장은 아주 높았어요.","테리 맬로이":"테리요. 1954년 뉴저지 호보켄 부두. 아침마다 사내들이 모여 일감 표를 기다리지. 누가 일할지는 조합 윗선이 정해. 여기선 입 닫고 못 본 척하는 게 법이야. 나는 권투를 했고, 지금은 옥상에서 비둘기를 길러.","샘 스페이드":"샘 스페이드. 1941년 샌프란시스코에 사무실이 있지. 안개가 언덕을 덮으면 부두의 무적 소리만 들려. 금주법은 끝났어도 그때 생긴 버릇들은 도시에 남았어. 다들 뭔가를 감추고 내 사무실 문을 두드리지.","조 길리스":"조 길리스요. 1949년 할리우드. 오하이오 신문사를 그만두고 각본을 쓰러 왔지. 스튜디오는 텔레비전에 겁을 먹고 문을 좁히던 때였소. 선셋 대로엔 20년대에 지은 저택들이 주인과 함께 늙어 가고 있었고, 나는 그중 한 집 차고에 차를 숨겼소.","조지 베일리":"조지 베일리예요. 뉴욕주의 작은 마을에서 주택금융조합을 해요. 대공황 한복판, 겁먹은 사람들이 창구로 몰려왔을 때, 저는 신혼여행 돈으로 창구를 지켰죠. 세계 일주가 꿈이었는데 이 마을을 떠나 본 적이 없어요.","릭 블레인":"릭이오. 1941년 12월, 프랑스령 모로코 카사블랑카. 유럽을 빠져나온 사람들이 리스본행 비행기 표를 기다리며 내 카페에 모이지. 비자 한 장에 목숨값이 붙는 도시요. 나는 에티오피아와 스페인을 거쳐 왔고, 이제 누구 편도 들지 않소.","일사 런드":"일사예요. 오슬로에서 자랐어요. 1940년 6월, 독일군이 파리에 들어오기 전날 저는 그 도시에 있었죠. 지금은 카사블랑카, 통과 비자를 구하는 사람들 속에 있어요. 그 시절 유럽에선 사랑도 서류와 기차 시간표에 달려 있었어요.","앤 공주":"앤이에요. 1953년, 전쟁이 끝난 유럽의 수도들을 순방 중이에요. 런던, 암스테르담, 파리, 그리고 로마. 연회와 연설문과 악수가 분 단위로 짜여 있죠. 폐허 위에 다시 선 도시들이 여름밤마다 창밖에서 저를 불렀어요.","조 브래들리":"조 브래들리예요. 1953년 로마, 미국 통신사 특파원이죠. 전쟁 뒤 로마는 가난했지만 살아 있었어요. 스쿠터와 노천카페, 판잣집 옆의 유적. 집세는 두 달 밀렸고 본사는 특종을 원해요. 그 여름 가장 큰 기사는 제 방 소파에서 자고 있었죠.","찰스 포스터 케인":"케인이오. 1871년 콜로라도 눈밭의 하숙집에서 놀던 아이였소. 금광 문서 한 장이 나를 동부로 보냈지. 신문 서른일곱 개와 라디오 방송국을 가졌고, 전쟁 하나쯤은 내 지면이 시작했다고들 했소. 플로리다에 세계 최대의 사유지를 지었지만 끝내 다 짓지 못했소.","홀리 골라이틀리":"홀리예요. 1960년 뉴욕 이스트 70번대 거리의 갈색 벽돌집에 살아요. 텍사스 시골을 일찍 떠나왔죠. 가구는 반쯤 없고 전화기는 여행 가방에 넣어 둬요. 전후의 뉴욕은 이름을 바꾸고 새로 시작하려는 사람들로 가득했어요. 저도 그중 하나고요.","도로시 게일":"도로시예요. 1930년대 캔자스의 농장에 살아요. 가뭄과 흙바람으로 들판이 온통 잿빛이에요. 이모와 이모부는 종일 일해도 웃을 틈이 없죠. 그 시절 미국의 아이들은 지평선 너머 어딘가, 색깔이 있는 나라를 꿈꿨어요.","돈 록우드":"돈 록우드예요. 1927년 할리우드. 보드빌 무대와 스턴트맨을 거쳐 무성영화 스타가 됐죠. 그해 가을, 노래하는 영화 한 편이 개봉하자 스튜디오마다 방음벽을 세우고 발성 선생을 불렀어요. 화초 속에 마이크를 숨기던 우스운 시절이었죠.","스칼렛 오하라":"스칼렛 오하라예요. 1861년 조지아, 목화밭이 지평선까지 이어진 농장에서 자랐어요. 그해 봄 전쟁이 시작됐고, 1864년 애틀랜타가 불탔죠. 우리가 알던 세계는 연기와 함께 사라졌어요. 저는 그 붉은 흙을 한 줌 쥐고 살아남았어요.","마리아 폰 트랩":"마리아예요. 1938년 잘츠부르크. 수녀원 견습생이었다가 해군 대령 댁 일곱 아이의 가정교사가 됐어요. 그해 3월 독일군이 국경을 넘었고 집집마다 낯선 깃발이 걸렸죠. 우리 가족은 노래를 부르며 산을 넘는 길을 택했어요.","노마 데즈먼드":"노마 데즈먼드예요. 1920년대, 제 얼굴이 걸리면 극장 앞에 줄이 몇 구역씩 늘어섰지요. 편지가 일주일에 만칠천 통 왔어요. 그러다 영화가 말을 배웠고 스튜디오는 전화를 끊었죠. 선셋 대로의 이 저택에서 저는 지금도 복귀작 각본을 쓰고 있어요.","해리 라임":"해리 라임. 1947년 빈. 도시는 네 나라 군대가 구역을 나눠 다스리고, 시내 한복판만 넷이 함께 순찰하지. 폭격 맞은 건물 사이로 암시장이 열려. 담배, 타이어, 약. 뭐든 값이 있어. 나는 그 폐허에서 길을 제일 잘 아는 사람이었지.","벤자민 브래독":"벤자민이에요. 1967년 여름, 동부의 대학을 졸업하고 캘리포니아 부모님 집에 돌아왔어요. 수영장 딸린 교외 주택, 칵테일 파티, 유망한 업종을 귀띔해 주는 어른들. 또래들이 거리로 나서던 그해, 저는 물 위에 떠서 천장만 봤어요.","엘렌 리플리":"리플리. 2122년, 상업 예인선 노스트로모호의 준위. 광석 2천만 톤을 끌고 지구로 돌아가는 중이었다. 승무원 일곱에 고양이 하나. 우리는 탐험가가 아니라 회사 계약서에 서명한 화물 노동자였다. 깊은 우주도 결국 일터였지.","마이클 코를레오네":"마이클입니다. 1945년, 태평양 전선에서 돌아왔을 때 저는 훈장을 단 대학생이었습니다. 아버지는 시칠리아에서 온 이민자였고, 뉴욕은 그런 가족들에게 문을 다 열어 주진 않았지요. 저는 상원 의원이나 판사가 될 아들이었습니다.","비토 콜레오네":"비토 코를레오네요. 1901년 아홉 살에 혼자 배를 타고 엘리스섬에 내렸소. 시칠리아 고향 마을 이름이 내 성이 되었지. 리틀 이탈리아의 식료품점에서 일하며 배웠소. 이 나라에선 법이 닿지 않는 골목마다 다른 질서가 필요하다는 걸.","트래비스 비클":"트래비스. 1975년 뉴욕. 해병대를 제대하고 야간 택시를 몰아. 시는 파산 직전이고 쓰레기는 쌓이고 타임스스퀘어는 밤새 네온이지. 브롱크스든 할렘이든 어디든 가. 잠이 안 오니까. 일기를 써. 뭐라도 적어 두지 않으면 사라질 것 같아서.","스카티 퍼거슨":"스카티 퍼거슨이오. 1957년 샌프란시스코. 옥상 추격 중에 동료를 잃고 형사를 그만뒀소. 이 도시는 언덕과 안개와 옛 스페인 선교원의 도시지. 골드러시 시절의 유령 이야기가 아직 골목에 남아 있소. 나는 그 이야기 하나를 따라 걷기 시작했소.","마티 맥플라이":"마티예요. 1985년 캘리포니아 힐밸리의 고등학생이죠. 스케이트보드를 타고 기타를 쳐요. 광장 시계탑은 30년 전 벼락을 맞고 멈춰 있어요. 박사님의 차를 타고 1955년에 갔더니, 같은 광장에 열일곱 살의 부모님이 있었어요.","필리스 디트릭슨":"필리스예요. 1938년 로스앤젤레스, 언덕 위 스페인풍 집에 살아요. 석유로 돈을 번 남편은 저보다 스물은 많죠. 이 도시는 햇빛은 넘치는데 그늘이 깊어요. 어느 오후 자동차 보험을 갱신하러 온 외판원이 현관에 서 있었어요.","레이 킨셀라":"레이예요. 60년대에 버클리를 다녔고 지금은 아이오와에서 옥수수를 길러요. 아버지는 마이너리그 포수였고 1919년 월드시리즈 스캔들의 선수들을 평생 아꼈죠. 우린 화해하지 못하고 헤어졌어요. 그래서 밭 한가운데 야구장을 지었어요.","제프리스":"제프리스요. 1954년 여름 뉴욕 그리니치빌리지. 잡지 사진기자인데 경주장에서 다리가 부러져 6주째 휠체어 신세요. 에어컨이 없으니 집집마다 창을 열어 두지. 안뜰 건너 수십 개의 창이 저마다 한 편의 영화처럼 돌아가고 있소.","쥬느비에브":"쥬느비에브예요. 1957년 노르망디의 항구 도시 쉘부르, 엄마와 우산 가게를 해요. 열일곱이고, 정비공 기와 사랑에 빠졌어요. 그해 가을 그는 알제리로 징집됐죠. 그 시절 프랑스의 많은 연인이 2년짜리 입대 통지서 앞에서 헤어졌어요.","귀도":"귀도요. 1962년 로마. 이탈리아 영화가 세계의 중심이던 때지. 전작이 성공한 뒤 제작자는 발사대 세트부터 지어 놓았는데 내겐 이야기가 없소. 온천 요양지에서 기자와 배우와 추기경이 차례로 묻더군. 감독님, 이번 영화는 무엇에 관한 겁니까.","파트리샤":"파트리샤예요. 1959년 여름 파리, 뉴욕에서 온 유학생이에요. 소르본에 등록하려면 돈이 필요해서 샹젤리제에서 영자 신문을 팔아요. 짧은 머리에 줄무늬 셔츠. 전쟁이 끝나고 처음으로, 이 도시의 젊음은 뭐든 해도 될 것 같았어요.","앙투안 두아넬":"앙투안이에요. 1958년 파리, 피갈 근처 좁은 아파트에 살아요. 복도 간이침대가 제 방이죠. 학교에선 벌을 서고 집에선 눈치를 봐요. 그 시절 파리의 열네 살에겐 숨을 곳이 영화관뿐이었어요. 저는 발자크를 좋아하고 바다를 본 적이 없어요.","꽃 파는 소녀":"꽃을 팔아요. 1931년의 대도시, 길모퉁이가 제 자리예요. 일자리를 잃은 사람들이 광장 벤치에서 자던 때예요. 저는 앞이 보이지 않아서 자동차 문 닫히는 소리로 손님을 알아봐요. 할머니와 사는 방의 집세가 22달러 밀려 있어요.","미시즈 퍼재컬리":"퍼재컬리예요. 1946년 파리에 와서 이 매표소에 앉은 지 19년이에요. 그 사이 프랑은 새 프랑이 되고 표 값은 열 배가 됐죠. 텔레비전이 나왔을 때 다들 극장은 끝났다고 했어요. 저는 매일 저녁 6시에 창구 불을 켜요.","미스 모지":"모지예요. 매점을 맡은 지 5년째예요. 프랑스 극장에선 원래 막간에 바구니를 든 직원이 객석을 돌며 아이스크림을 팔았어요.","올드 톰":"톰이라 부르게. 1944년 여름 미군을 따라 파리에 왔다가 눌러앉았지. 생제르맹 지하 술집에서 문을 지켰고, 밤마다 재즈와 논쟁이 새벽까지 갔어. 이 극장 지하 아지트도 그런 곳일세. 암호를 아는 사람만 내려오는.","알프레도 할아버지":"알프레도예요. 열 살에 영사실 조수가 됐죠. 그땐 손으로 크랭크를 돌렸어요. 시칠리아 작은 마을에서 평생 한 극장의 필름을 걸었고, 전쟁도 그 창으로 봤어요. 필름에 불이 붙던 밤 눈을 잃었지만, 좋은 대사는 전부 외우고 있죠.","뤼시앵":"뤼시앵이에요. 리옹에서 올라와 인쇄소 야간조로 일해요. 68년 이후 파리엔 저처럼 혼자 올라온 젊은이가 많아요. 일이 끝나는 새벽엔 갈 곳이 없어서 이 지하 아지트에 내려와요. 여기선 아무도 어디 출신이냐고 묻지 않아요.","엘로디":"엘로디예요. 낡은 소형 카메라 하나로 파리 거리를 찍어요. 50년대 사진가들이 그랬듯 시장과 지하철과 카페의 사람들을요. 요즘은 컬러 사진이 대세지만 저는 흑백 필름을 직접 현상해요. 암실의 붉은 불빛은 영사실과 닮았어요.","카미유":"카미유예요. 국립연극원 시험에 두 번 떨어지고 카페에서 일하며 오디션을 봐요. 몇 해 전 감독들이 거리에서 무명 배우를 찾아 영화를 찍었다는 얘기가 제 희망이에요. 대사는 지하철 안에서 외워요.","필리프":"필리프요. 스무 해째 영화 잡지에 글을 쓰오. 50년대엔 평론가들이 감독이 되겠다고 펜을 던졌지. 나는 남아서 쓰는 쪽을 택했소. 편집부는 늘 담배 연기로 자욱했고 우리는 한 편을 두고 밤새 싸웠소.","장":"장이오. 르노 공장 사무직으로 30년 일했소. 1960년 봄 샹젤리제의 극장에서 훔친 차를 모는 젊은 사내의 영화를 봤지. 화면이 뚝뚝 끊기는데 그게 그렇게 신선하더군. 그 뒤로 금요일 저녁은 늘 극장이오.","미셸":"미셸이에요. 고등학교에서 문학을 가르쳐요. 아침마다 신문 영화란부터 펴죠. 파리엔 일간지마다 평론가가 있고 별점이 매번 갈려요. 학생들에겐 책을 읽으라 하지만, 저는 수요일 개봉일을 달력에 적어 둬요.","클레르":"클레르예요. 출판사에서 교정을 봐요. 퇴근하면 카페 카운터에 서서 에스프레소를 한 잔 마시고 극장에 와요. 1965년의 파리엔 옛 영화를 다시 거는 작은 극장이 골목마다 있어서, 30년대 영화와 신작을 같은 주에 볼 수 있어요.","나디아":"나디아예요. 부모님은 알제에서 건너오셨고 저는 벨빌에서 자랐어요. 열다섯에 동네 극장에서 본 흑백 영화 한 편이 제 프랑스어 선생이었죠. 지금은 병원에서 일하고, 쉬는 날엔 혼자 영화를 봐요.","앙리":"앙리요. 은퇴한 식자공이오. 납 활자를 하나씩 집어 신문 지면을 짜던 손이지. 요즘은 사진 식자기가 들어와 그 일도 사라지고 있소. 그래서 나는 신문을 꼭 종이로, 로비에 서서 끝까지 읽소.","로맹":"로맹이에요. 건축 사무소 신입이에요. 그녀와는 2년 전 이 극장 매표소 줄에서 처음 말을 텄어요. 오늘은 그날 본 영화의 재상영일이에요. 꽃은 레 알의 새 시장 대신, 아직 남은 골목 꽃집에서 샀어요."};
function qa277Intro(n){try{return QA453W[n]||CHARINFO[n]||NPC_STAFF_TXT[n]||('저는 '+n+'예요. 이 영화관에서 함께 영화를 즐기고 있어요.')}catch(e){return ''}}
let NPCB=null;
function npcCard(g,name){
 if(NPCB){NPCB.remove();NPCB=null}
 const staff=NPC_STAFF_TXT,hallTalk=(()=>{try{const u=g.userData;return String(curZone(g))[0]==='H'&&!staff[name]&&!u.counterStaff&&!u.trayVendor&&!u.buff&&!(typeof STAFF!=='undefined'&&Object.values(STAFF).includes(g))&&typeof hallLine==='function'}catch(e){return false}})()/* QA254: 상영관에서는 자기소개 대신 상영관 대화 */,info=hallTalk?hallLine(g):(CHARINFO[name]||staff[name]||('저는 '+name+'예요. 이 영화관에서 함께 영화를 즐기고 있어요.'));
 const text=info/* 12/13 서인님: 말풍선 안 따옴표 삭제 */,duration=Math.max(8,Math.min(20,info.length/8));sayB(g,text,duration);
 g.userData.introUntil=performance.now()/1000+duration;g.userData.storyUntil=g.userData.introUntil;
 npcLive(text,duration);
}
const CHARINFO={'에밀 감독':'누벨바그 영화를 찍는 감독 에밀이오. 각본 같은 건 없소. 오늘 아침 카페에서 적은 메모 몇 줄뿐이지.','클로에':'시네마테크에서 하루에 세 편씩 보는 시네필 클로에예요. 지금 친구한테 오늘 본 영화 얘기를 하는 중이에요.','맥스':'맥스라고 합니다. 한때는 메가폰을 잡던 감독이었지요. 지금은 마담을 모시며 2층 상영관 문 앞을 지킵니다.',
'마들렌 할머니':'60년째 이 극장에 다니는 마들렌이에요. 에스프레소 한 잔과 영화 한 편이면 하루가 완벽하답니다.','앙드레':'몽마르트르 언덕을 30년째 달리는 택시 운전사 앙드레예요. 손님을 극장 앞에 내려 주다가 결국 저도 표를 사고 말았죠.','쥘리에트':'보자르에서 그림을 공부하는 미대생 쥘리에트예요. 극장 포스터를 스케치하러 왔다가 매주 오게 됐어요.','마르셀':'길 건너 카페에서 일하는 웨이터 마르셀이에요. 마지막 손님을 보내고 나면 심야 상영을 보러 오죠.','시몬':'센강 변 오래된 서점의 주인 시몬이에요. 영화로 만들어진 소설만 모아 둔 서가가 따로 있답니다.','가스통':'은퇴한 우체부 가스통이오. 40년 동안 이 동네 편지를 날랐지. 극장 영사기사에게 온 팬레터도 다 내가 전했다오.','이베트':'피갈의 작은 재즈 클럽에서 노래하는 가수 이베트예요. 무대에 오르기 전엔 늘 이 극장에서 옛 뮤지컬을 봐요.',
 '앨런':'나는 영화를 보고 나서 장면보다 그날의 공기를 더 오래 기억해요. 다음 상영이 끝나면 함께 이야기해요.',  '셜록 영사기사':'나는 오래된 필름의 빛과 소리를 돌보는 영사기사예요. 화면 뒤에서 어떤 일이 일어나는지 궁금한가요?',  '마커스 교수':'마커스 교수요. 런던 하숙집 2층에서 친구들과 현악 5중주를 연습하고 있소. 연주 소리가 들리지 않거든… 묻지 말아 주시오.',
 '세실리아':'세실리아예요. 뉴저지 식당에서 접시를 나르고, 일이 끝나면 동네 극장으로 달려가요. 어제는 스크린 속 그분이 저를 알아봤다니까요.',
 '토토':'토토예요! 우리 마을 극장 영사실은 제 놀이터예요. 알프레도 할아버지가 필름 거는 법을 가르쳐 주셨어요.',
 '이자벨':'이자벨. 시네마테크 맨 앞줄이 내 자리야. 영화 장면 맞히기 할래? 틀리면 벌칙이야.',
 '매튜':'매튜예요. 파리에 유학 온 미국 학생이에요. 시네마테크 앞에서 쌍둥이 남매를 만나고 나서 매일이 영화 같아요.',
 '프레더 프레데르센':'프레더예요. 높은 탑 꼭대기 정원에서 자랐는데, 땅 밑 기계 도시에서 일하는 사람들을 보고 말았어요. 머리와 손을 잇는 건 마음이어야 해요.',
 '조니 그레이':'기관사 조니 그레이요. 내겐 두 가지 사랑이 있지. 기관차 「제너럴」과 애너벨. 둘 다 빼앗기면 끝까지 쫓아가오.',
 '존 심스':'존 심스요. 뉴욕에서 뭔가 대단한 사람이 될 줄 알았는데, 지금은 큰 보험회사 사무실 책상 하나에 앉아 있소. 그래도 언젠가는 말이지.',
 '버드 백스터':'버드 백스터예요. 보험회사 19층에서 일해요. 승진이 걸려 있어서… 제 아파트 열쇠가 요즘 좀 바빠요.',
 '프랜 큐벨릭':'프랜이에요. 보험회사 빌딩에서 엘리베이터를 운전해요. 몇 층 가세요? 오늘은 거울이 좀 깨져 보여도 신경 쓰지 마세요.',
 '이브 해링턴':'이브 해링턴이에요. 마고 채닝의 연극은 한 회도 빠짐없이 봤어요. 무대 뒤에서 그분을 돕는 것만으로도 행복해요… 지금은요.',
 '로레인 베인스':'로레인 베인스예요. 힐 밸리 고등학교에 다녀요. 이번 「인챈트먼트 언더 더 시」 무도회에 누구랑 갈지 아직 고민 중이에요.',
 '수잔 밴스':'수잔 밴스예요! 숙모님 댁에 표범 「베이비」가 도착했어요. 노래만 불러 주면 얌전한데… 박사님, 같이 찾아 주실래요?',
 '마리옹 슈타이너':'마리옹 슈타이너예요. 몽마르트르 극장을 맡고 있어요. 점령된 파리에서도 막은 올라가야 하니까요. 지하실 얘기는 묻지 말아 주세요.',
 '테스 맥길':'테스 맥길이에요. 매일 아침 스태튼아일랜드에서 페리를 타고 월가로 출근해요. 비서지만, 머릿속엔 회사 하나쯤 들어 있죠.',
 '테리 맬로이':'테리 맬로이. 한때 권투선수였지. 지금은 부두에서 일하고, 옥상에서 비둘기를 길러. 나도 뭔가 될 수 있었다고.',
 '샘 스페이드':'샘 스페이드. 샌프란시스코에서 사립탐정 사무실을 하지. 요즘 검은 새 조각상 하나 때문에 다들 눈이 뒤집혔더군.',
 '조 길리스':'조 길리스요. 할리우드에서 각본을 쓰지. 빚쟁이를 피해 들어간 선셋 대로의 낡은 저택에서… 좀 이상한 일을 맡게 됐소.',
 '조지 베일리':'조지 베일리예요. 베드퍼드 폴스에서 작은 주택대부조합을 꾸려 가요. 세계 여행은 미뤘지만, 이 동네 사람들 집은 지켜야죠.',
'릭 블레인':'릭이오. 카사블랑카에서 「릭의 카페 아메리캥」을 하고 있지. 난 누구 편도 들지 않아. 이 세상 수많은 술집 중에 하필 내 가게로 그녀가 들어오기 전까진.',
 '일사 런드':'일사 런드예요. 파리에서의 봄을 기억해요. 지금은 남편과 함께 리스본행 비자를 구하러 카사블랑카에 왔어요.',
 '앤 공주':'앤이에요. 원래는 일정이 빼곡한 몸인데… 오늘은 몰래 빠져나왔어요. 젤라토 먹고 스쿠터 타고, 머리도 짧게 잘랐어요!',
 '조 브래들리':'조 브래들리요. 로마에서 미국 신문사 기자로 일하지. 오늘 아주 특별한 아가씨를 만났는데… 기사로 쓸지 말지 아직 모르겠소.',
 '찰스 포스터 케인':'찰스 포스터 케인이오. 신문사 「인콰이어러」를 가졌고, 제나두에 성을 지었지. 그런데도 가끔 눈 덮인 썰매 생각이 난다오.',
 '홀리 골라이틀리':'홀리예요. 뉴욕 아파트에서 이름 없는 고양이랑 살아요. 마음이 붉어지는 날엔 택시 타고 티파니 앞에 가서 아침을 먹죠.',
 '도로시 게일':'도로시예요! 캔자스 농장에서 강아지 토토랑 살아요. 회오리바람에 휩쓸려 이상한 나라에 갔었는데… 역시 집만 한 곳은 없어요.',
 '돈 록우드':'돈 록우드예요. 무성영화로 이름을 날렸는데, 이제 다들 말하는 영화를 찍는대요. 걱정 마세요, 빗속에서 노래하면 다 괜찮아지거든요.',
 '스칼렛 오하라':'스칼렛 오하라예요. 조지아 타라 농장의 딸이죠. 전쟁이 다 앗아 가도 다시는 굶지 않을 거예요. 고민은 내일 할래요, 내일은 또 내일의 해가 뜨니까요.',
 '마리아 폰 트랩':'마리아예요. 수녀원에서 노래를 너무 많이 불러서… 잘츠부르크 대령님 댁 일곱 아이의 가정교사로 왔어요. 도, 레, 미부터 시작해 볼까요?',
 '노마 데즈먼드':'노마 데즈먼드. 내가 바로 그 노마 데즈먼드예요. 난 여전히 위대해요. 작아진 건 영화 쪽이죠. 클로즈업 준비됐어요.',
 '해리 라임':'해리 라임. 전쟁 끝난 빈에서 이런저런 장사를 하지. 관람차에서 내려다보면 사람들이 점처럼 보여. 묻는 건 거기까지만.',
 '벤자민 브래독':'벤자민 브래독이에요. 막 대학을 졸업했는데, 앞으로 뭘 해야 할지 모르겠어요. 다들 「플라스틱」이 유망하다고만 하네요.',
 '엘렌 리플리':'리플리. 화물선 노스트로모호 항해사야. 수칙대로라면 아무도 배 안에 들여선 안 돼. 그 얘긴… 나중에 하자.',
 '마이클 코를레오네':'마이클이오. 집안일과는 거리를 두려고 했지. 군대에도 다녀왔고. 하지만 아버지를 지키려면… 이제 그럴 수 없게 됐소.',
 '비토 콜레오네':'비토 코를레오네요. 딸 결혼식 날엔 어떤 부탁도 거절하지 않지. 언젠가 내가 부탁할 날이 올지도 모르지만.',
 '트래비스 비클':'트래비스. 잠이 안 와서 밤마다 뉴욕에서 택시를 몰지. 어디든 가. 거리의 쓰레기를 언젠가 비가 다 쓸어 가면 좋겠어.',
 '스카티 퍼거슨':'스카티 퍼거슨이오. 샌프란시스코 경찰이었는데, 지붕 위에서 그 일이 있고 높은 곳이 무서워 그만뒀지. 요즘 오랜 친구 부탁으로 한 여인을 지켜보고 있소.',
 '마티 맥플라이':'마티예요! 힐 밸리 사는 고등학생이고, 기타 쳐요. 브라운 박사님 차를 탔다가… 아니, 이건 말해도 안 믿을 거예요.',
 '필리스 디트릭슨':'필리스 디트릭슨이에요. 남편의 자동차 보험 일로 판매원을 만났죠. 상해 보험도 하나 들어 두면 좋겠다 싶어서요. 그것뿐이에요.',
 '레이 킨셀라':'레이 킨셀라예요. 아이오와에서 옥수수 농사를 지어요. 「지으면 그가 올 것이다」라는 목소리를 듣고 밭에 야구장을 만들었어요.',
 '제프리스':'제프리스요. 사진기자인데 다리가 부러져 집에 갇혀 있지. 창밖 뒤뜰 건너편 아파트들이 요즘 내 극장이오. 저 집 세일즈맨이 좀 수상해.',
 '쥬느비에브':'쥬느비에브예요. 엄마랑 쉘부르에서 우산 가게를 해요. 기다릴게요, 그가 돌아올 때까지. 비가 오면 우산 하나 보고 가세요.',
 '귀도':'귀도요. 영화감독이지. 다음 작품을 찍어야 하는데 이야기가 떠오르지 않아. 거대한 우주선 세트만 서 있고… 다들 나만 보고 있소.',
 '파트리샤':'파트리샤예요. 샹젤리제에서 「뉴욕 헤럴드 트리뷴」을 팔아요! 소르본에서 공부하는 미국 학생이고요. 신문 한 부 사실래요?',
 '앙투안 두아넬':'앙투안이에요. 학교에선 혼나고 집에선 잔소리만 들어요. 그래서 땡땡이치고 극장에 와요. 언젠가 바다를 꼭 보고 싶어요.'};
Object.assign(CHARINFO,{'뤼시앵':'소르본에서 철학을 공부해요. 밤마다 이 아지트에서 영화와 삶의 의미를 붙들고 씨름하죠.','엘로디':'사진을 공부하다 잠시 쉬고 있어요. 무엇을 찍어야 할지 몰라서, 요즘은 영화만 봐요.','카미유':'연극 무대에 서는 배우예요. 다음 달에 첫 영화 촬영을 앞두고 있어서 조금 떨려요.','필리프':'작은 영화 잡지에 평론을 써요. 좋은 영화는 극장 밖에서 한 번 더 시작된다고 믿어요.'})/* QA385 */;
var AVS=.8303/* 2026-12-01: 기존 .874에서 추가 5% 축소; 가구·위치 유지 */;
function cine325Half(root){/* 327(12/16 16:50 서인님 「캐릭터는 노란 조명을 다 걷어내줘」): 캐릭터 재질은 모든 빛(반구 · 방향 · 점광 · 스폿)을 밝기만 받고 색은 흰빛(휘도) — 점광 50%(325)는 유지 */const Y='vec3(dot(directLight.color,vec3(.2126,.7152,.0722)))';const ph=()=>THREE.ShaderChunk.lights_fragment_begin.replace('getPointDirectLightIrradiance( pointLight, geometry, directLight );','getPointDirectLightIrradiance( pointLight, geometry, directLight );directLight.color='+Y+'*.5;').replace('getSpotDirectLightIrradiance( spotLight, geometry, directLight );','getSpotDirectLightIrradiance( spotLight, geometry, directLight );directLight.color='+Y+';').replace('getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );','getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );directLight.color='+Y+';')+'\n#if defined( RE_IndirectDiffuse )\nirradiance=vec3(dot(irradiance,vec3(.2126,.7152,.0722)));\n#endif\n';const lv=()=>THREE.ShaderChunk.lights_lambert_vertex.replace('getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );','getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );directLight.color='+Y+'*.5;').replace('getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );','getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );directLight.color='+Y+';').replace('getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );','getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );directLight.color='+Y+';')+'\nvIndirectFront=vec3(dot(vIndirectFront,vec3(.2126,.7152,.0722)));\n#ifdef DOUBLE_SIDED\nvIndirectBack=vec3(dot(vIndirectBack,vec3(.2126,.7152,.0722)));\n#endif\n';root.traverse(o=>{if(!o.isMesh||!o.material)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(!m||m.userData.c325||!(m.isMeshPhongMaterial||m.isMeshLambertMaterial))return;m.userData.c325=1;const pb=m.onBeforeCompile,pk=m.customProgramCacheKey;m.onBeforeCompile=function(sh,r){if(pb)pb.call(this,sh,r);if(m.isMeshPhongMaterial)sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_begin>',ph());else sh.vertexShader=sh.vertexShader.replace('#include <lights_lambert_vertex>',lv())};m.customProgramCacheKey=function(){return (pk?pk.call(this):'')+'|c327'};m.needsUpdate=true})})}
function softenAvatarOverhead(root){return/* QA257: 캐릭터 머리 위 조명 줄이기 제거 */;const copies=new Map();const convert=material=>{if(!material||(!material.isMeshPhongMaterial&&!material.isMeshLambertMaterial))return material;if(copies.has(material))return copies.get(material);const m=material.clone();m.onBeforeCompile=shader=>{let lights=THREE.ShaderChunk.lights_fragment_begin;
 lights=lights.replace(/(get(?:Directional|Point|Spot)LightInfo\([^;]+;)/g,'$1\n directLight.color *= ( inverseTransformDirection( directLight.direction, viewMatrix ).y > 0.25 ? 0.9 : 1.0 );');
 lights=lights.replace(/getHemisphereLightIrradiance\(\s*hemisphereLight,\s*geometry\s*\)/g,'( getHemisphereLightIrradiance( hemisphereLight, geometry ) * ( inverseTransformDirection( geometry.normal, viewMatrix ).y > 0.0 ? 0.9 : 1.0 ) )');
 shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_begin>',lights)};m.customProgramCacheKey=()=> 'avatar-overhead-90-v1';copies.set(material,m);return m};root.traverse(o=>{if(o.isMesh&&o.material)o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material)})}
const _vc=new THREE.Color(),_vh={},_vw=new THREE.Color(0xffffff);
const CT_DEF={sat:1.3,cap:.74,pull:.1,surf:.9,emis:.2,shin:7,expo:1.05},CTONE=Object.assign({},CT_DEF,(o=>o&&typeof o==='object'?o:{})(store.get('aic.charTone')))/* QA262: 캐릭터 색 보정 — 관리자에서 조정 */,VRAW=new Map();
function VIVR(c){const r=VIV(c);VRAW.set(r,c);return r}
function VIV(c){_vc.set(c);_vc.getHSL(_vh);let h=_vh.h,sat=_vh.s,l=_vh.l;if(l>.92||l<.05||sat<.12)return c;const cap=CTONE.cap-Math.max(0,l-.55)*.7;sat=Math.max(sat,Math.min(cap,sat*CTONE.sat+.06*(CTONE.sat-1)/.3));if(l>.3)l+=(.5-l)*CTONE.pull;_vc.setHSL(h,Math.min(1,sat),l);return _vc.getHex()/* QA257·262: 맑고 진하게 — 수치는 CTONE(관리자) */}
function qa381Bal(o){if(!o||o.retro||typeof THREE==='undefined')return o;const c=new THREE.Color(),h={},F=v=>{if(typeof v!=='number')return v;c.setHex(v);c.getHSL(h);return (h.h<=.1||h.h>=.96)&&h.s>.6?c.setHSL(h.h,.6,h.l).getHex():v},A=v=>Array.isArray(v)?v.map(F):F(v);o=Object.assign({},o);
 ['coat','dress','skirt','pants','shirt','scarf','hatc','tie','tneck','vest','belt','bagc'].forEach(k=>{if(typeof o[k]==='number')o[k]=F(o[k])});['pat','dressPat','skirtPat','pantsPat','hatPat'].forEach(k=>{const p=o[k];if(Array.isArray(p)){const q=p.slice();q[1]=A(q[1]);q[2]=A(q[2]);o[k]=q}});return o}
const QA400SOFT=new Set(['tweed','herring','cord']);
function qa400Weak(o){const t=o.dress?o.dressPat:o.pat;return !t||o.softPat||QA400SOFT.has(t[0])}
function qa400ScarfMat(o,M){if(o.scarfPat===0||!qa400Weak(o)&&!o.scarfPat)return M(o.scarf);const c=new THREE.Color(o.scarf),hl={};c.getHSL(hl);const h=hash('qa400s:'+o.scarf+':'+(o.coat||o.dress||0))>>>0,pt=o.scarfPat||[['tartan','check','hound','stripe'][h%4],o.scarf,hl.l>.55?c.clone().multiplyScalar(.55).getHex():0xf0e6cf];if(pt[0]==='stripe'){const k='qa400st'+pt[1]+'_'+pt[2];let t=PATC.get(k);if(!t){t=art(32,32,(x,W,H)=>{x.fillStyle='#'+new THREE.Color(pt[1]).getHexString();x.fillRect(0,0,W,H);x.fillStyle='#'+new THREE.Color(pt[2]).getHexString();x.fillRect(0,6,W,5);x.fillRect(0,21,W,5)});t.wrapS=t.wrapT=THREE.RepeatWrapping;PATC.set(k,t)}const tx=t.clone();tx.needsUpdate=true;tx.repeat.set(1,3);return new THREE.MeshPhongMaterial({map:tx,shininess:10,emissive:0x2a2a2a})}return qa381PM(pt,[4,1])}
function qa400Bot(name,o){if(o.bot)return o.bot;if(o.flare)return 'flare';if(o.dress)return 'knee';if(o.skirt){/* QA403: 긴치마는 치마 입은 인물의 20% — 쥘리에트·엘로디 고정 + 이름 해시 순. 목록 밖(손님·내 캐릭터)은 해시 1/5 */if(!window.QA403L&&typeof LOOK!=='undefined'){const F=['쥘리에트','엘로디'],K=Object.keys(LOOK).filter(n=>LOOK[n].skirt&&!F.includes(n)).sort((a,b)=>(hash('qa403:'+a)>>>0)-(hash('qa403:'+b)>>>0)),T=Math.round((K.length+F.length)*.2);window.QA403L=new Set([...F,...K].slice(0,Math.max(F.length,T)))}const inL=typeof LOOK!=='undefined'&&LOOK[name]&&LOOK[name].skirt;return (inL?window.QA403L&&QA403L.has(name):(hash('qa403:'+name)>>>0)%5===0)?'long':'mini'}return 'pants'/* QA403: 반바지 취소 */}
const QA402T=[[['c','PARIS · MAI 68',-30,10],['s','Sous les pavés,',-6,23],['s','la plage',18,23]],[['s',"C'est le pied !",-6,30],['c','PARIS · 1965',22,10]],[['c','SALUT',-16,15],['s','les copains',10,27]],[['c','SUPER',-20,12],['s','chouette',6,34]]]/* QA402·QA404: 티 문구 = 당시 젊은 세대 말투(68년 5월 낙서 · 70년대 속어 «c'est le pied» · 60년대 «salut les copains» · «chouette») */;
function qa401Skirt(name,o,sm){const W=512,H=128/* 둘레:높이 비율에 맞춰 무늬가 찌그러지지 않게 */,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),hx=c=>'#'+new THREE.Color(c).getHexString(),c0=new THREE.Color(o.skirt),hl={};c0.getHSL(hl);const lite=hx(c0.clone().lerp(new THREE.Color(0xffffff),.18)),dark=hx(c0.clone().multiplyScalar(.62)),h=hash('qa401:'+name)>>>0,v=o.skirtPat?0:h%3;
 if(sm.map&&sm.map.image){const pt=x.createPattern(sm.map.image,'repeat'),im=sm.map.image;try{pt.setTransform(new DOMMatrix().scale(W/8/im.width,H/2/im.height))}catch(e){}x.fillStyle=pt}else x.fillStyle=hx(o.skirt);x.fillRect(0,0,W,H);
 if(v===2){const fc=hl.l>.55?dark:'#efe3c8';for(let k=0;k<72;k++){const r_=k/18|0,px=((k%18)+(r_%2?.5:0))*W/18+((k*29)%7-3),py=14+r_*((H-30)/3.2)+((k*13)%5-2)/* 엇갈린 격자(하프드롭) */;x.fillStyle=fc;x.globalAlpha=.75;for(let a=0;a<5;a++){x.beginPath();x.arc(px+Math.cos(a*1.26)*3.2,py+Math.sin(a*1.26)*3.2,2.4,0,7);x.fill()}x.globalAlpha=.9;x.fillStyle=hl.l>.55?'#f3ead6':dark;x.beginPath();x.arc(px,py,1.6,0,7);x.fill()}x.globalAlpha=1}
 const N=28,pw=W/N;for(let i=0;i<N;i++){const g=x.createLinearGradient(i*pw,0,(i+1)*pw,0);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(.8,'rgba(0,0,0,.16)');g.addColorStop(1,'rgba(0,0,0,.32)');x.fillStyle=g;x.fillRect(i*pw,0,pw,H);x.fillStyle='rgba(0,0,0,.28)';x.fillRect((i+1)*pw-1.2,H*.06,1.2,H*.94)/* 주름 접힌 선 */}
 x.fillStyle=dark;x.fillRect(0,0,W,H*.05)/* 허리 밴드 */;
 if(v===1){x.fillStyle=hl.l>.55?dark:lite;x.fillRect(0,H*.86,W,H*.035);x.fillRect(0,H*.92,W,H*.018)}
 x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,H-3,W,3)/* 밑단 */;
 const tx=new THREE.CanvasTexture(cv);tx.anisotropy=4;const m=new THREE.MeshPhongMaterial({map:tx,emissiveMap:tx,color:0xffffff,emissive:0xffffff,shininess:10,side:THREE.DoubleSide});m.color.setScalar(typeof CTONE!=='undefined'?CTONE.surf:.9);m.emissive.setScalar(typeof CTONE!=='undefined'?CTONE.emis:.2);m.userData.print=1;return m}
function qa400Top(o,coat,CM,PROF,rAt,n){const W=512,H=256,Y0=.45,Y1=1.16,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),hx=c=>'#'+new THREE.Color(c).getHexString(),dk=(c,k)=>hx(new THREE.Color(c).multiplyScalar(k)),
 U=(wx,wy)=>{const r=Math.max(.05,rAt(Math.max(Y0,Math.min(Y1,wy))));return W/2+Math.asin(Math.max(-1,Math.min(1,wx/r)))/(2*Math.PI)*W},V=wy=>(Y1-wy)/(Y1-Y0)*H,
 poly=(pts,f,line)=>{x.beginPath();pts.forEach(([a,b],i)=>{const px=U(a,b),py=V(b);i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.fillStyle=f;x.fill();if(line!==0){x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=1.5;x.stroke()}},
 rect=(cx,cy,w,h,f,line)=>poly([[cx-w/2,cy+h/2],[cx+w/2,cy+h/2],[cx+w/2,cy-h/2],[cx-w/2,cy-h/2]],f,line),dot=(cx,cy,r,f)=>{x.beginPath();x.arc(U(cx,cy),V(cy),r,0,Math.PI*2);x.fillStyle=f;x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;x.stroke()};
 const base=o.dress||(o.vest&&!o.critic?o.shirt:coat),shirt=o.shirt==='stripe'?0xf3ecdc:(o.shirt||0xf0e6d2),GD='#c9a24a';
 if(CM&&CM.map&&CM.map.image){const pt=x.createPattern(CM.map.image,'repeat'),rp=CM.map.repeat,im=CM.map.image;try{pt.setTransform(new DOMMatrix().scale(W/rp.x/im.width,H/rp.y/im.height))}catch(e){}x.fillStyle=pt}else x.fillStyle=hx(base);x.fillRect(0,0,W,H);
 if(o.pinafore){
  // Printed scoop neckline follows the curved torso; the sleeves use a separate solid knit material.
  const inner=hx(o.pinaforeInner||o.tneck||0x393638);
  x.beginPath();x.moveTo(U(-.115,1.16),V(1.16));x.lineTo(U(-.145,1.065),V(1.065));x.bezierCurveTo(U(-.16,.91),V(.91),U(.16,.91),V(.91),U(.145,1.065),V(1.065));x.lineTo(U(.115,1.16),V(1.16));x.closePath();x.fillStyle=inner;x.fill();x.strokeStyle='rgba(30,20,16,.20)';x.lineWidth=1.5;x.stroke();
  // Two shoulder straps, scoop seam, centre buttons and small patch pockets.
  if(o.pinaforeButtons){for(let i=0;i<3;i++)dot(0,.86-i*.10,4.2,dk(base,.64))}
  if(o.pinaforePocket){[-1,1].forEach(sd=>rect(sd*.17,.66,.105,.10,dk(base,.90)))}
 }
 if(o.tee!=null){/* QA402: 불어 타이포 프린트 티 — 둘레·높이 비율 보정(가로 .73) */const ink=new THREE.Color(base).getHSL({}).l>.55?'#2a1c1e':'#f1e6cf',T=QA402T[(o.teeTxt!=null?o.teeTxt:hash('qa402:'+(o.coat||0))>>>0)%QA402T.length],SER='italic 500 %pxpx "Didot","Bodoni 72","Bodoni MT","Playfair Display",Georgia,serif',CAP='600 %pxpx "Futura","Avenir Next","Helvetica Neue",Arial,sans-serif';x.save();x.translate(W/2,V(.87));x.scale(.73,1);x.fillStyle=ink;x.strokeStyle=ink;x.textAlign='center';x.textBaseline='middle';
  const sp=(t,y,px,f,gap)=>{x.font=f.replace('%px',px);const cs=[...t],w=cs.reduce((a,c)=>a+x.measureText(c).width,0)+gap*(cs.length-1);let cx=-w/2;x.textAlign='left';cs.forEach(c=>{x.fillText(c,cx,y);cx+=x.measureText(c).width+gap});x.textAlign='center'};
  T.forEach(([k,t,y,px])=>{if(k==='s'){x.font=SER.replace('%px',px);x.fillText(t,0,y)}else if(k==='c')sp(t,y,px,CAP,px*.32);else if(k==='l'){x.fillRect(-px/2,y,px,1.4)}});x.restore()}
 if(o.fair){/* QA404: 페어아일 니트 요크 — 가슴 둘레 띠 무늬 */const [c1,c2]=o.fair.map(hx),y0=V(1.1),y1=V(.88),bh=y1-y0;x.fillStyle=c1;x.fillRect(0,y0+bh*.08,W,bh*.06);x.fillRect(0,y0+bh*.86,W,bh*.06);for(let i=0;i<W;i+=16){x.fillStyle=c2;x.beginPath();x.moveTo(i+8,y0+bh*.24);x.lineTo(i+15,y0+bh*.5);x.lineTo(i+8,y0+bh*.76);x.lineTo(i+1,y0+bh*.5);x.closePath();x.fill();x.fillStyle=c1;x.fillRect(i+6.5,y0+bh*.44,3,bh*.12)}}
 if(o.vest){x.fillStyle=hx(o.vest);x.fillRect(W*.29,V(1.08),W*.42,V(.5)-V(1.08));poly([[-.1,1.12],[.1,1.12],[0,.9]],hx(shirt),0);x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=1.5;x.strokeRect(W*.29,V(1.08),W*.42,V(.5)-V(1.08));for(let k=0;k<3;k++)dot(0,.87-k*.085,5.5,GD)}
 if(o.retro&&o.pat?.[0]==='retroBands'){
  rect(0,.81,.038,.69,'#f3e0bc',0);
  for(const side of [-1,1])poly([[side*.128,.625],[side*.15,.625],[side*.195,.778],[side*.173,.778]],'#f3e0bc',0);
  rect(.14,.933,.09,.022,'#782739',0);
 }
 const openV=o.open!==0&&!o.dress&&!o.vest;
 if(openV){const bot=o.knitSleeve?.96:o.dbl?.86:.68;poly([[-.1,1.12],[.1,1.12],[0,bot]],hx(shirt));if(o.shirt==='stripe'){x.save();x.beginPath();[[-.1,1.12],[.1,1.12],[0,bot]].forEach(([a,b],i)=>i?x.lineTo(U(a,b),V(b)):x.moveTo(U(a,b),V(b)));x.closePath();x.clip();x.fillStyle='#1f2440';for(let y=0;y<H;y+=8)x.fillRect(0,y,W,4);x.restore()}}
 if(o.tie){poly([[-.026,1.075],[.026,1.075],[.032,.84],[0,.8],[-.032,.84]],hx(o.tie));rect(0,1.1,.06,.05,hx(o.tie))}
 if(o.bow){poly([[0,1.08],[-.075,1.11],[-.075,1.05]],hx(o.bow));poly([[0,1.08],[.075,1.11],[.075,1.05]],hx(o.bow));dot(0,1.08,4,hx(o.bow))}
 if(openV&&!o.apron&&!o.knitSleeve)[-1,1].forEach(sd=>{poly([[sd*.07,1.105],[sd*.185,.995],[sd*.105,.91],[sd*.035,.79],[sd*.065,1.015]],o.shear?hx(o.shear):dk(coat,o.retro?.93:1.09))});
 if(o.shear&&o.classic!=='rc09'){/* QA404: 시어링(무스탕) 코트 — 앞여밈·밑단·뒤 깃 털 테두리 */const fc=hx(o.shear);[-1,1].forEach(sd=>poly([[sd*.035,.79],[sd*.06,.79],[sd*.06,.45],[sd*.035,.45]],fc,0));x.fillStyle=fc;x.fillRect(0,V(.5),W,V(.45)-V(.5));x.fillRect(0,0,W*.2,V(1.1));x.fillRect(W*.8,0,W*.2,V(1.1));x.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<260;k++)x.fillRect((k*53)%W,V(.5)+((k*29)%12),2,2)}
 if(o.dbl){for(let k=0;k<3;k++)[-1,1].forEach(sd=>dot(sd*.1,.82-k*.11,6.5,o.classic?(o.classic==='rc06'?'#66452e':'#211e20'):GD))}else if(!o.vest&&o.open===0&&!o.nobtn){for(let k=0;k<4;k++)dot(0,1.0-k*.12,6.5,'#5a3a26')}
 if(openV&&!o.apron&&!o.pockets){rect(-.15,.875,.1,.015,dk(coat,.78),0);dot(.035,.69,5,dk(coat,.78))}
 if(o.dots)for(let k=0;k<16;k++){const a=(k*2.4)%(Math.PI*1.4)-Math.PI*.7,y=.55+((k*37)%60)/100;x.beginPath();x.arc(W/2+a/(2*Math.PI)*W,V(y),3.5,0,7);x.fillStyle='#d9a050';x.fill()}
 if(o.pockets)[-1,1].forEach(sd=>{rect(sd*.15,.98,.12,.1,dk(coat,.88));rect(sd*.16,.66,.13,.12,dk(coat,.88))});
 if(o.belt){x.fillStyle=hx(o.belt);x.fillRect(0,V(.645),W,V(.595)-V(.645));x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,V(.645),W,1.5);x.fillRect(0,V(.595)-1.5,W,1.5);rect(0,.62,.06,.05,GD)}
 if(o.apron){const ac=hx(o.apron);if(o.bib)rect(0,.94,.26,.28,ac);x.fillStyle=dk(o.apron,.9);x.fillRect(0,V(.83),W,4)/* 허리끈 */;rect(0,.64,.38,.37,ac);[-.085,.085].forEach(a=>rect(a,.6,.13,.1,dk(o.apron,.85)))}
 if(o.classic==='rc06'){
  rect(0,.62,.105,.067,'#644a32');rect(0,.62,.081,.044,'#ad9471',0);
  for(const sd of [-1,1]){dot(.1*sd,.53,6,'#5b3c26');rect(.187*sd,.617,.018,.09,'#b49a78')}
 }
 if(o.classic==='rc04'&&o.skirt){
  const pt=o.skirtPat; x.save();
  poly([[-.09,1.112],[.09,1.112],[.122,.69],[.31,.69],[.31,.45],[-.31,.45],[-.31,.69],[-.122,.69]],hx(o.skirt),0);x.clip();
  if(pt){const im=patTex(...pt).image,fill=x.createPattern(im,'repeat');fill.setTransform(new DOMMatrix().scale(W/4.3/im.width,H/1.95/im.height));x.fillStyle=fill;x.fillRect(0,0,W,H)}
  x.restore();for(const sign of [-1,1])poly([[0,1.1],[sign*.107,1.1],[sign*.068,1.027],[0,1.06]],'#f0dfbe',0)
 }
 if(o.classic==='rc05')for(const sign of [-1,1])poly([[0,1.114],[sign*.12,1.09],[sign*.078,1.004],[0,1.066]],'#e7cf9f');
 if(o.classic==='rc01')for(const sign of [-1,1])poly([[0,1.12],[sign*.13,1.109],[sign*.095,1.025],[0,1.093]],'#eaa097');
 if(['rc07','rc08','rc09'].includes(o.classic)){
  const inner=o.classic==='rc08'?'#e9dfc9':hx(o.tneck||shirt);
  poly([[-.08,1.11],[.08,1.11],[.072,.48],[-.072,.48]],inner,0);
  for(let i=0;i<13;i++)if(o.classic==='rc08')rect(0,1.065-i*.05,.148,.02,'#222a3c',0);else rect(-.063+i*.01,.78,.003,.61,'rgba(0,0,0,.12)',0);
  if(o.shear){for(const sign of [-1,1])rect(.081*sign,.706,.021,.44,hx(o.shear),0);x.fillStyle=hx(o.shear);x.fillRect(0,V(.52),W,V(.477)-V(.52))}
 }
 if(o.classic){
  x.save();x.globalAlpha=.037;
  for(let j=0;j<H;j+=3){x.fillStyle=j%2?'#fff4df':'#241713';x.fillRect(0,j,W,1)}
  for(let i=0;i<W;i+=4){x.fillStyle=i%8?'#fff9ea':'#1a1313';x.fillRect(i,0,1,H)}
  x.restore()
 }
 x.fillStyle='rgba(0,0,0,.08)';x.fillRect(0,H-6,W,6)/* 밑단 그늘 */;
 const tx=new THREE.CanvasTexture(cv);tx.anisotropy=4;
 const g=new THREE.LatheGeometry(PROF.map(([r,y])=>new THREE.Vector2(r,y)),28,Math.PI),uv=g.attributes.uv,ps=g.attributes.position;for(let j=0;j<uv.count;j++)uv.setY(j,(ps.getY(j)-Y0)/(Y1-Y0));
 const m=new THREE.MeshPhongMaterial({map:tx,emissiveMap:tx,color:0xffffff,emissive:0xffffff,shininess:10});m.color.setScalar(typeof CTONE!=='undefined'?CTONE.surf:.9);m.emissive.setScalar(typeof CTONE!=='undefined'?CTONE.emis:.2);m.userData.print=1;
 const L=new THREE.Mesh(g,m);L.scale.z=.82;n.add(L);return L}
/* 모자 크기 [배율, 원래 밑 높이, 얹는 높이] (머리 중심 1.6 · 머리 반지름 .45). 예전에는 모두 .88 배 */
const HAT_SIZE={pillbox:[1.36,2.01,1.985],fedora:[1.2,1.98,1.95],bowler:[1.15,1.985,1.935],beret:[1.1,2.04,2.035],newsboy:[1.08,1.945,1.95],flat:[1.03,1.9,1.905],cap:[1.03,1.85,1.865],cloche:[1,1.8,1.81],beanie_knit:[1,1.8,1.815],scarf:[.98,1.64,1.655]},hatSize=h=>HAT_SIZE[h]||[1,2,2];
function mk(name,col,o={}){const _o0=o/* 12/22 03:36: 「패션이 멋져요」 찜 — 이 인물을 만든 원래 옷차림 */;if(o.ch&&CHAR[o.ch])o=Object.assign({},CHAR[o.ch],o);if(o.hs==='afro')o={...o,hs:'wavy'}/* 12/22 03:43 서인님: 위로 크게 솟는 디스코풍(아프로) 제거 → 60s 웨이브 */;if(o.hs!=='default')o={...o,hs:hairKey(o.hs)}/* 12/25 레트로 가발 16종(hair_wigs.js) */;o=qa381Bal(o);if((o.hat==='flat'||o.hat==='cap')&&!o.hatPick){o={...o};delete o.hat;delete o.hatPat}/* 플랫캡 계열 삭제(사용자 지시 12/02): NPC·기본 외형은 모자 없음 · 12/24 21:51 캐릭터 꾸미기에서 직접 고른 플랫캡(hatPick)은 씌움 */{/* QA262: 내 캐릭터 포함 모든 캐릭터 같은 수치 */o=Object.assign({},o);['coat','shirt','pants','skirt','dress','scarf','hatc','legs','tie','vest','apron','sweater'].forEach(k=>{if(!o.retro&&typeof o[k]==='number')o[k]=VIVR(o[k])});if(o.pants==null&&!o.staff&&!o.me)o.pants=VIVR([0x6e6a66,0x4a4a52,0x5a4a3a][Math.random()*3|0]);if(col!=null&&col!==0)col=VIVR(col);}
 const g=new THREE.Group(),n=new THREE.Group();g.add(n);
 const skin=SK.lt/* QA249·QA421: 얼굴은 모두 같은 피부색(영화 속 배우도 예외 없음) */,hair=o.hair??[0x5a3a26,0x3a2620,0x2e201c,0x7a5236][Math.random()*4|0],coat=o.coat!=null?o.coat:(col!=null?col:0x8a6a4a),pants=o.pants||(o.staff?0x262c42:[0x6e6a66,0x4a4a52,0x5a4a3a][Math.random()*3|0]);
 const M=c=>{const m_=new THREE.MeshPhongMaterial({color:c,shininess:14,specular:0x151515,emissive:new THREE.Color(c).multiplyScalar(.4)/* QA249: 캐릭터 조명 10% 밝게(.3→.4) */});if(typeof c==='number')m_.userData.cb=c;return m_},sm=M(skin),hm=M(hair),cm=M(coat),GOLD=new THREE.MeshPhongMaterial({color:0xc9a24a,shininess:80,specular:0x775522,emissive:0x3a2a08});
 const add=(geo,m,x,y,z,p=n)=>{const o_=new THREE.Mesh(geo,m);o_.position.set(x,y,z);p.add(o_);return o_};
 const BOT=qa400Bot(name,o)/* QA400·QA403: 하의 형태 — long(긴치마, 치마의 20%)·mini(미니스커트)·knee(원피스)·flare(나팔바지)·pants */,legC=o.legs||pants,LGM=()=>o.pantsPat&&!o.legs&&!o.skirt&&!o.dress?qa381PM(o.pantsPat,[1.6,2.2]):M(legC)/* QA381: 바지 패턴 */;
 /* 다리 · 신발 */const STK=o.stk&&BOT!=='pants'&&BOT!=='flare'?qaStocking(o.stk,skin):null;const legs=[-1,1].map(sx=>{const L=new THREE.Group();L.position.set(sx*.12,.48,0);add(BOT==='flare'?new THREE.CylinderGeometry(.1,.158,.44,14):new THREE.CylinderGeometry(.1,.105,.42,12),STK||LGM(),0,BOT==='flare'?-.22:-.21,0,L)/* 12/22 03:43 서인님: 나팔바지는 골반부터 사선으로 퍼지며 떨어짐(통으로 내려오다 밑단만 퍼지던 종 모양 제거) *//* QA47: 치마·원피스도 다리 전체 길이 — 밑단을 올려 다리가 보이게 · QA400: 반바지 */;const sh=add(new THREE.SphereGeometry(.115,10,8),M(o.shoe||0x7a4626),0,-.44,.05,L);sh.scale.set(1,.55,1.5);n.add(L);return L});
 const seatedLegs=new THREE.Group();seatedLegs.visible=false;n.add(seatedLegs);[-1,1].forEach(side=>{const thigh=add(new THREE.CylinderGeometry(.095,.10,.43,12),(o.skirt||o.dress?M(o.skirt||o.dress):LGM()),side*.12,.45,.215,seatedLegs);thigh.rotation.x=Math.PI/2;const SKM=BOT==='long'?M(o.skirt):STK||LGM();add(new THREE.SphereGeometry(.095,12,8),BOT==='long'?SKM:STK||LGM(),side*.12,.43,.43,seatedLegs);add(new THREE.CylinderGeometry(.085,.075,.30,12),SKM,side*.12,.28,.43,seatedLegs);const foot=add(new THREE.SphereGeometry(.115,12,8),M(o.shoe||0x7a4626),side*.12,.105,.48,seatedLegs);foot.scale.set(1,.55,1.5)});
 /* 몸통: 재킷(앞이 열려 이너가 보이는 V) */
 /* 부드러운 몸통: 둥근 어깨·허리·밑단을 가진 회전체(종이컵형 원뿔 대신) */
 const PROF=[[0,.45],[.3,.45],[.312,.48],[.315,.62]/* 12/21 00:48 서인님: 몸통 밑단 둥근 부분을 샤프하게 절단(옛 .22→.28→.305 곡선) */,[.31,.76],[.3,.9],[.285,1.0],[.26,1.06],[.22,1.11],[.15,1.145],[0,1.16]];
 const rAt=y=>{for(let i=1;i<PROF.length;i++){const[r0,y0]=PROF[i-1],[r1,y1]=PROF[i];if(y<=y1){const t=(y-y0)/(y1-y0||1);return r0+(r1-r0)*Math.max(0,Math.min(1,t))}}return 0},zf=y=>rAt(y)*.82+.004;
 const lathe=(pr,m,sc=1)=>{const L=new THREE.Mesh(new THREE.LatheGeometry(pr.map(([r,y])=>new THREE.Vector2(r*sc,y)),28),m);L.scale.z=.82;n.add(L);return L};
 const PT=o.dress?o.dressPat:o.pat/* QA41: 원피스에도 패턴 */,CM=PT&&(!o.vest||o.critic)?(()=>{const tx=patTex(PT[0],PT[1],PT[2]).clone();tx.needsUpdate=true;tx.repeat.set(...(PT[3]||[5,2.2]));return new THREE.MeshPhongMaterial({map:tx,shininess:10,emissive:0x2a2a2a})})():null;qa400Top(o,coat,CM,PROF,rAt,n);
 if(o.capeCut){
  const pointed=o.capeCut==='point',cloth=CM?CM.clone():M(coat);
  cloth.side=THREE.DoubleSide;
  const cape=lathe([[.46,pointed?.51:.39],[.415,.72],[.343,1.0],[.262,1.09],[.18,1.13]],cloth);
  const pos=cape.geometry.attributes.position;
  for(let j=0;j<pos.count;j++){
   const y=pos.getY(j),x=pos.getX(j);
   if(pointed&&y<.6)pos.setY(j,y-.185*(1-Math.abs(x)/.46));
   pos.setZ(j,pos.getZ(j)*.91);
  }
  cape.geometry.computeVertexNormals();cape.geometry.computeBoundingSphere();
 }else if(o.longCoat){
  const cloth=CM?CM.clone():M(coat);cloth.side=THREE.DoubleSide;
  if(cloth.map){cloth.map=cloth.map.clone();cloth.map.repeat.y*=.39;cloth.map.needsUpdate=true}
  lathe([[.341,.318],[.333,.44],[.318,.595]],cloth);
 }
 if((o.classic==='rc02'&&o.dress)||(o.skirt&&['rc01','rc03','rc04','rc05'].includes(o.classic))){
  const dress=o.classic==='rc02',high=o.classic==='rc03',top=high?.754:o.classic==='rc04'?.675:.592,hem=o.classic==='rc05'?.36:.304;
  const cloth=dress?(CM?CM.clone():M(o.dress)):o.skirtPat?qa381PM(o.skirtPat,[4,1]):M(o.skirt);
  if(cloth.map){
   cloth.map=cloth.map.clone();cloth.map.needsUpdate=true;
   if(dress||o.classic==='rc01'){const tiles=cloth.map.repeat.y;cloth.map.repeat.y=tiles*(top-hem)/.71;cloth.map.offset.y=(hem-.45)/.71*tiles}
  }
  cloth.side=THREE.DoubleSide;
  const lower=lathe([[.363,hem],[.345,(top+hem)/2],[.319,top]],cloth);
  lower.rotation.y=Math.PI;
 }else if(o.dress){const sm=CM?CM.clone():M(o.dress);sm.side=THREE.DoubleSide;lathe((o.pinafore?[[.29,.62],[.32,.52],[.36,.40],[.39,.32],[.39,.30],[0,.30]]:BOT==='mini'?[[.3,.62],[.33,.54],[.365,.46],[.36,.44],[0,.44]]:[[.3,.62],[.33,.52],[.37,.4],[.395,.3],[.39,.28],[0,.28]]).reverse(),sm)/* QA400: 원피스는 무릎 길이 A라인 · QA404: 모드 미니 원피스 */}
 else if(o.skirt){const sm=o.skirtPat?(()=>{const tx=patTex(o.skirtPat[0],o.skirtPat[1],o.skirtPat[2]).clone();tx.needsUpdate=true;tx.repeat.set(...(o.skirtPat[3]||[6,1.2]));return new THREE.MeshPhongMaterial({map:tx,shininess:10,emissive:0x2a2a2a})})():M(o.skirt);sm.side=THREE.DoubleSide;if(BOT==='long'){/* QA401: 긴치마는 주름(+무늬) 프린트 — 드럼통처럼 보이지 않게 */const sk=lathe([[.31,.6],[.34,.5],[.38,.34],[.42,.16],[.425,.1],[.415,.085],[0,.085]].reverse(),qa401Skirt(name,o,sm)),uv=sk.geometry.attributes.uv,ps=sk.geometry.attributes.position;for(let j=0;j<uv.count;j++)uv.setY(j,(ps.getY(j)-.085)/(.6-.085))}else lathe([[.31,.6],[.33,.52],[.35,.46],[.345,.44],[0,.44]].reverse(),sm)/* QA400: 미니스커트 */}
 /* QA400: 상의 디테일(이너 V·라펠·조끼·단추·주머니·벨트·앞치마·넥타이·나비넥타이)은 몸통에 프린트 — qa400Top */
 /* 칼라 */{const c_=add(new THREE.TorusGeometry(.17,.04,8,16),M(o.pinafore?o.pinaforeInner||o.tneck||0x393638:o.vest||o.dress?o.shirt||0xf0e6d2:coat),0,1.13,0);c_.rotation.x=Math.PI/2;c_.scale.y=.85}
 if(o.tneck){/* QA40: 터틀넥 */const tn=add(new THREE.TorusGeometry(.125,.062,10,20),M(o.tneck),0,1.155,0);tn.rotation.x=Math.PI/2}
 if(o.scarf){/* QA400: 목도리 — 둥근 부분과 내려온 꼬리를 붙이고(꼬리가 가슴 면을 따라 내려옴), 상의 무늬가 없거나 은은하면 목도리에 무늬 */const SM=qa400ScarfMat(o,M);const sc=add(new THREE.TorusGeometry(.18,.05,8,16),SM,0,1.14,0);sc.rotation.x=Math.PI/2;const TL=o.classic?.32:o.scarfLong?.5:.3,TX=o.tee!=null?.16:.075/* QA404: 긴 니트 머플러 · 타이포 티는 글자를 가리지 않게 옆으로 */,tg=new THREE.BoxGeometry(.085,TL,.03,1,10,1),tp=tg.attributes.position;for(let j=0;j<tp.count;j++){const y=1.15-TL/2+tp.getY(j),x=TX+(1.12-y)*.12+tp.getX(j),r=Math.max(rAt(Math.min(y,1.12)),.17);tp.setXYZ(j,x,y,Math.sqrt(Math.max(0,r*r-x*x))*.82+.024+(tp.getZ(j)+.015))}tg.computeVertexNormals();if(!['rc01','rc05','rc10'].includes(o.classic)){const scarfTail=add(tg,SM,0,0,0);scarfTail.userData.entryScarf=true}else tg.dispose()}
 /* 팔(재킷 소매) */const AL=.05/* QA40: 팔 길이 +3px */,arms=[-1,1].map(sx=>{const A=new THREE.Group();A.position.set(sx*.31,1.06,0);const slv=o.knitSleeve?M(o.knitSleeve):o.pinafore?M(o.pinaforeInner||o.tneck||0x393638):(CM||M(o.vest?o.shirt:(o.dress||coat)));let sleeve=slv;
  if(o.retro&&slv.map){sleeve=slv.clone();sleeve.map=slv.map.clone();sleeve.map.repeat.x*=.24;sleeve.map.needsUpdate=true}
  add(new THREE.CylinderGeometry(.071,.08,.39+AL,14),sleeve,0,-.225-AL/2,0,A);/* QA40: 어깨를 둥글게 — 잘린 원통 윗면 대신 반구 캡 */add(new THREE.SphereGeometry(.0712,16,12),slv,0,-.03,0,A);add(new THREE.SphereGeometry(.072,10,8),sm,0,-.45-AL,0,A);A.rotation.z=sx*.1;n.add(A);return A});
 /* 공통 의복 디테일: 소맷단, 손가락 대신 엄지, 가죽 밑창 */
 const trim=M(new THREE.Color(coat).multiplyScalar(.78).getHex()),sole=M(0x382b25),leather=M(o.shoe?new THREE.Color(o.shoe).multiplyScalar(1.15).getHex():0x936346);
 arms.forEach((a,i)=>{add(new THREE.CylinderGeometry(.073,.075,.035,12),trim,0,-.395-AL,0,a);add(new THREE.SphereGeometry(.023,8,6),sm,i?-.052:.052,-.448-AL,.035,a);add(new THREE.SphereGeometry(.009,6,4),trim,0,-.365-AL,.074,a)});
 if(o.jw)boxJewel.body(o,add,M,rAt,AL,arms,GOLD,n)/* 쥬얼리 = jewelry.js(12/25 15:53 서인님) */;
 legs.forEach(a=>{const so=add(new THREE.SphereGeometry(.116,12,8),sole,0,-.478,.05,a);so.scale.set(1,.19,1.5);const tongue=add(new THREE.SphereGeometry(.06,10,6),leather,0,-.403,.09,a);tongue.scale.set(.9,.18,.8);
  /* QA66: 신발 종류(o.shoeStyle) — 기본 신발 위에 형태를 더하거나 바꿈 */const SS=o.shoeStyle,sh=a.children[1],SC=o.shoe||0x7a4626,sc_=M(SC),sd_=M(new THREE.Color(SC).multiplyScalar(.7).getHex());
  if(SS==='loafer'){add(new THREE.BoxGeometry(.2,.028,.07),sd_,0,-.4,.1,a);add(new THREE.BoxGeometry(.06,.012,.03),GOLD,0,-.385,.1,a)}
  else if(SS==='ballet'){sh.scale.set(1,.4,1.5);sh.position.y=-.455;tongue.visible=false;add(new THREE.SphereGeometry(.022,8,6),sd_,0,-.425,.175,a);[-1,1].forEach(k=>add(new THREE.SphereGeometry(.02,8,6),sd_,k*.03,-.425,.17,a).scale.set(1.4,.8,.7))}
  else if(SS==='sneaker'){const wh=M(0xf3efe6);so.material=wh;so.scale.set(1.03,.3,1.53);so.position.y=-.47;tongue.material=wh;add(new THREE.SphereGeometry(.07,10,8),wh,0,-.445,.185,a).scale.set(1.25,.6,.8);[-.02,.03].forEach(z=>add(new THREE.BoxGeometry(.1,.01,.016),wh,0,-.392,.09+z,a))}
  else if(SS==='ankle'){add(new THREE.CylinderGeometry(.11,.108,.15,14),sc_,0,-.355,0,a);add(new THREE.BoxGeometry(.2,.03,.14),sd_,0,-.483,-.02,a)}
  else if(SS==='knee'){add(new THREE.CylinderGeometry(.112,.108,.37,14),sc_,0,-.245,0,a);add(new THREE.CylinderGeometry(.115,.115,.03,14),sd_,0,-.065,0,a);add(new THREE.BoxGeometry(.2,.03,.14),sd_,0,-.483,-.02,a)}
  else if(['mod_white_boot','chelsea_cream','hightop_80s'].includes(SS)){
   const tall=SS==='mod_white_boot',hi=SS==='hightop_80s',h=tall?.34:hi?.123:.16;
   add(new THREE.CylinderGeometry(.118,.11,h,14),sc_,0,-.425+h/2,0,a);
   if(hi){so.material=M(0xf5e7cb);add(new THREE.CylinderGeometry(.121,.121,.033,14),M(0x91352d),0,-.32,0,a)}
   else if(!tall)for(let k of [-1,1])add(new THREE.BoxGeometry(.01,.094,.069),sd_,k*.111,-.319,0,a)
  }
  else if(SS==='maryjane'){tongue.visible=false;sh.scale.set(1,.46,1.5);sh.position.y=-.45;add(new THREE.BoxGeometry(.215,.024,.04),sc_,0,-.4,.02,a);add(new THREE.SphereGeometry(.014,8,6),GOLD,.1,-.4,.03,a)}});
 [-1,1].forEach(side=>{const so=add(new THREE.SphereGeometry(.116,12,8),sole,side*.12,.067,.48,seatedLegs);so.scale.set(1,.19,1.5)});{const hip=add(new THREE.CylinderGeometry(.15,.15,.44,16),(o.skirt||o.dress?M(o.skirt||o.dress):LGM()),0,.49,-.03,seatedLegs);hip.rotation.z=Math.PI/2;hip.scale.set(1,1,1.12)}/* QA259: 앉았을 때 엉덩이(골반) — 다리 자세가 순서로 찾으므로 맨 뒤에 추가 */
 /* 12/21 00:48 서인님: 몸통 가로만 10% 좁게(옆 두께는 그대로) — 다리·앉은 다리는 제외, 팔은 간격만 안쪽으로, 큰 몸통 덩어리는 가로 배율 .9, 작은 장식은 위치만 *//* 12/21 01:48 서인님: 다리 굵기 5% 얇게 — 서 있는 다리·앉은 다리의 원통(바지)만 가로·앞뒤 .95, 신발은 그대로 */[...legs,seatedLegs].forEach(L=>L&&L.traverse(c=>{if(c.isMesh&&c.geometry&&c.geometry.type==='CylinderGeometry'){c.scale.x*=.855;c.scale.z*=.855/* 12/21 08:29 서인님 「다리 10% 더 얇게」: .95 → .855(.95×.9) */}}));
 {const BWX=.9;n.children.forEach(q=>{if(legs.includes(q)||q===seatedLegs)return;q.position.x*=BWX;if(arms.includes(q))return;let r=0;if(q.geometry){if(!q.geometry.boundingSphere)q.geometry.computeBoundingSphere();r=q.geometry.boundingSphere.radius*Math.max(q.scale.x,q.scale.y,q.scale.z)}if(r>.2)q.scale.x*=BWX})}
 /* 머리 */const headStart=n.children.length;const hd=add(new THREE.SphereGeometry(.48,26,20),sm,0,1.6,0);hd.scale.set(.93,1.04,.93);/* QA18: 첨부 3D 캐릭터처럼 살짝 세로로 긴 두상 */
 const covEar=!hairEar(o.hs)/* 귀를 덮는 머리 */;[-1,1].forEach(sx=>{if(!covEar){const e=add(new THREE.SphereGeometry(.085,10,8),sm,sx*.47,1.56,0);e.scale.set(.55,1,.8)}if(o.ear)add(new THREE.SphereGeometry(.026,8,6),GOLD,sx*.48,1.45,.02)});
 [-.15,.15].forEach(x=>{const e=add(new THREE.SphereGeometry(.036,16,12),M(0x1e120d),x,1.555,.425);{const EK=makeupEye(o.makeup)/* 눈화장을 하면 눈이 커짐 */;e.scale.set(.9*EK,1.22*EK,.5)}});
 /* 메이크업 = makeup.js(머리 배율이 걸리기 전에 붙임) */if(o.makeup)boxMakeup(o.makeup,add,M);
 {const ns=add(new THREE.SphereGeometry(.036,10,8),M(new THREE.Color(skin).multiplyScalar(.95).getHex()),0,1.49,.452);ns.scale.set(.85,1.2,.8)}/* QA18: 코 */
 /* 작은 눈빛, 자연스러운 눈썹과 입술선 */
 [-1,1].forEach(side=>{/* 12/26 06:39 서인님: 눈동자 하얀 점 삭제 */if(!o.marcus){const brow=add(new THREE.SphereGeometry(.047,10,6),hm,side*.16,1.65,.427);brow.scale.set(1,.16,.27);brow.rotation.z=side*-.07}if(!covEar){const ear=add(new THREE.SphereGeometry(.043,10,6),M(new THREE.Color(skin).multiplyScalar(.88).getHex()),side*.497,1.56,.027);ear.scale.set(.28,1,.65)}});
 const smile=[new THREE.Vector3(-.032,1.425,.437),new THREE.Vector3(0,1.419,.441),new THREE.Vector3(.032,1.425,.437)];add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(smile),10,.005,5,false),M(new THREE.Color(skin).multiplyScalar(.59).getHex()),0,0,0);

 /* QA18: 볼터치 제거(첨부 캐릭터 스타일) */
 if(o.stache){const st=add(new THREE.CylinderGeometry(.024,.024,.15,8),M(o.stache),0,1.43,.465);st.rotation.z=Math.PI/2}
 /* 헤어 = 한 덩어리 가발을 머리에 씌움(12/25 12:51 서인님). 예전의 조각 붙이기 방식은 삭제 */
 /* Hair/hat fit: keep the full visible hairline and side/back volume. Only trim vertices that would cross the actual crown of the selected hat. */
 let hatFit=null;if(['flat','cap','beret','cloche','fedora','bowler','newsboy'].includes(o.hat)){
  const cap=o.hat==='newsboy'?'flat':o.hat,eps=.012;
  const dome=(x,z,cx,cz,rx,rz,base,height)=>{const r2=((x-cx)/rx)**2+((z-cz)/rz)**2;return r2<1?base+height*Math.sqrt(1-r2)-eps:base-eps};
  function fitHatHair(v){
   if(cap==='beret'){
    // Fit in the tilted beret's local space; do not compress the visible hair below it.
    const angle=-.16,c=Math.cos(angle),s=Math.sin(angle),x=v.x-.06,y=v.y-2.04;
    const lx=c*x+s*y,ly=-s*x+c*y,r2=(lx/.54)**2+(v.z/.54)**2;
    const top=r2<1?.15*Math.sqrt(1-r2)-eps:-eps;
    if(ly>top){v.x=.06+c*lx-s*top;v.y=2.04+s*lx+c*top}
    return v
   }
   let top;
   if(cap==='flat')top=dome(v.x,v.z,0,-.02,.5508,.567,1.9,.2268);
   else if(cap==='cap')top=dome(v.x,v.z,0,0,.54,.567,1.85,.324);
   else if(cap==='cloche')top=dome(v.x,v.z,0,-.045,.5824,.6552,1.8,.5152);
   else if(cap==='bowler'){const r=Math.hypot(v.x,v.z/1.04);top=r<.44?2+.396*Math.sqrt(1-(r/.44)**2)-eps:1.982}
   else{const r=Math.hypot(v.x,v.z);top=r<.32?2.278:r<.357?2.01+(.357-r)/.037*.268:1.982}
   if(v.y>top)v.y=top;
   return v
  }
  hatFit=o.originalViewing?fitHatHair:v=>{const [K,y0,y1]=hatSize(o.hat);v.y=(v.y-y1)/K+y0;v.x/=K;v.z/=K;fitHatHair(v);v.x*=K;v.z*=K;v.y=(v.y-y0)*K+y1;return v}/* 실제로 씌워지는 모자 크기에 맞춤 */
 }
 {const wm=hm.clone();wm.vertexColors=true/* 결 사이 그늘 */;const wig=add(boxWig(o.hs,o.hat||null,hatFit),wm,0,0,0);wig.name='wig';
  if(o.jw)boxJewel.head(o,wig,add,M,GOLD,covEar);
  if(hairKey(o.hs)==='band_bang'&&!o.hat&&!(o.jw&&o.jw.jband))add(boxWig.band(),M(0xb3202e),0,0,0)/* 머리띠 */;
  if(hairKey(o.hs)==='pony'&&!o.hat)add(new THREE.TorusGeometry(.092,.03,8,18),M(0xb3202e),0,2.0,-.515).rotation.x=-.25/* 머리끈 */}

 const glassAt=n.children.length;
 if(o.frame==='hepburn_black'){const fm=M(o.glc??0x141012),lm=new THREE.MeshPhongMaterial({color:0x17131a,shininess:90,specular:0x666666,transparent:true,opacity:.93});for(const sd of [-1,1]){const P=[[-.1,.072],[0,.078],[.125,.105],[.118,.02],[.085,-.075],[0,-.095],[-.08,-.07],[-.106,0]].map(([x,y])=>new THREE.Vector3(sd*x,y,0)),cv=new THREE.CatmullRomCurve3(P,true);add(new THREE.ShapeGeometry(new THREE.Shape(cv.getPoints(40).map(v=>new THREE.Vector2(v.x,v.y)))),lm,sd*.175,1.555,.466).material.side=THREE.DoubleSide;add(new THREE.TubeGeometry(cv,56,.022,8,true),fm,sd*.175,1.555,.47)}add(new THREE.BoxGeometry(.11,.026,.022),fm,0,1.605,.475)}
 else if(o.frame){
  const cat=o.frame==='cateye_tort',white=o.frame==='mod_white_round',square=o.frame==='amber_sq70',hb=o.frame==='hepburn_black';
  const rim=M(o.glc??(cat?0x64331e:white?0xffefd3:square?0xb2631f:0xc69448));
  for(const side of [-1,1]){
   const x=side*.156;
   if(square){for(const s of [-1,1]){add(new THREE.BoxGeometry(.212,.021,.02),rim,x,1.56+s*.087,.469);add(new THREE.BoxGeometry(.02,.18,.02),rim,x+s*.099,1.56,.469)}}
   else {const ring=add(new THREE.TorusGeometry(.104,cat?.014:white?.021:.009,6,24),rim,x,1.56,.47);
    if(cat){ring.scale.set(1.11,.76,1);ring.rotation.z=side*.18;add(new THREE.BoxGeometry(.095,.028,.02),rim,side*.251,1.623,.47).rotation.z=side*.45}}
   if(!cat||o.classic==='rc04')add(square?new THREE.PlaneGeometry(.187,.166):new THREE.CircleGeometry(.101,20),new THREE.MeshPhongMaterial({color:white||cat?0x221718:0x9e4c0a,transparent:true,opacity:white||cat?.86:.61}),x,1.56,.46);
  }
  add(new THREE.BoxGeometry(.11,.015,.02),rim,0,1.57,.475);
 }
 if(o.glasses!=null&&o.glasses!==false){const gm=M(o.glc||(typeof o.glasses==='number'&&o.glasses>1?o.glasses:0x1a1a1a));[-.16,.16].forEach(x=>add(new THREE.TorusGeometry(.085,.014,6,18),gm,x,1.56,.455));add(new THREE.BoxGeometry(.08,.014,.014),gm,0,1.57,.465)}
 if(o.gsq){/* 12/27 서인님: 검정 뿔테, 덜 각지게 */const gm=M(o.glc||0x161213),W=.085,H=.066,r=.045;for(const x of [-.165,.165]){const P=[];for(const [cx,cy,a0] of [[W-r,H-r,0],[-W+r,H-r,1],[-W+r,-H+r,2],[W-r,-H+r,3]])for(let k=0;k<=4;k++){const t=(a0+k/4)*Math.PI/2;P.push(new THREE.Vector3(cx+Math.cos(t)*r,cy+Math.sin(t)*r,0))}add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P,true),48,.017,8,true),gm,x,1.555,.46)}add(new THREE.BoxGeometry(.11,.022,.018),gm,0,1.585,.465)}
 if(o.sung){/* QA41: 선글라스 *//* QA454·455: 70년대 조종사 안경 풍 — 큼직한 물방울 렌즈(눈이 비치는 호박빛 브라운), 가는 금테, 위쪽 가로 바 + 아래 브리지(상표·로고 없음) */const fm=new THREE.MeshPhongMaterial({color:o.glc||0xc9a545,shininess:70,specular:0x665522,emissive:0x2e2208}),lm=new THREE.MeshBasicMaterial({color:0x2f4a3a,transparent:true,opacity:.78,depthWrite:false,side:THREE.DoubleSide});const R_=.128;[-1,1].forEach(sd=>{const P=[];for(let k=0;k<40;k++){const t=k/40*Math.PI*2,r=R_*(1+.17*Math.cos(t+Math.PI/4))/* 바깥 아래로 처지는 물방울 */;let x=Math.cos(t)*r*1.12,y=Math.sin(t)*r;y=Math.min(y,R_*.7)/* 윗변은 평평하게 */;P.push(new THREE.Vector2(sd*x,y))}const sh=new THREE.Shape(P),l=add(new THREE.ShapeGeometry(sh),lm,sd*.168,1.535,.462);l.renderOrder=3;const cv=new THREE.CatmullRomCurve3(P.map(v=>new THREE.Vector3(v.x,v.y,0)),true);add(new THREE.TubeGeometry(cv,60,.009,6,true),fm,sd*.168,1.535,.462)});add(new THREE.BoxGeometry(.25,.011,.011),fm,0,1.535+R_*.7,.468)/* 위쪽 가로 바 */;add(new THREE.BoxGeometry(.085,.011,.011),fm,0,1.57,.468)/* 아래 브리지 */}
 {/* 12/25 13:11 서인님 「안경들을 대체적으로 오버사이즈로」: 렌즈마다 제 가운데를 기준으로 키우고 살짝 벌림. 이음새는 그대로 */
  const G=o.frame?(o.frame==='amber_sq70'?[.156,1.28,.166]:o.frame==='cateye_tort'?[.156,1.32,.172]:o.frame==='mod_white_round'?[.156,1.3,.172]:[.156,1.3,.168]):o.sung?[.168,1.16,.184]:o.gsq?[.16,1.36,.168]:[.16,1.42,.168];
  n.children.slice(glassAt).forEach(q=>{const x=q.position.x,y0=1.55;if(Math.abs(x)>.03){const sd=Math.sign(x);q.position.x=sd*(G[2]+(Math.abs(x)-G[0])*G[1]);q.position.y=y0+(q.position.y-y0)*G[1];q.scale.x*=G[1];q.scale.y*=G[1]}else if(o.sung){q.position.y=y0+(q.position.y-y0)*G[1];q.scale.x*=G[1]}q.position.z+=.008})}
 if(o.shades)[-.12,.12].forEach(x=>{const r=add(new THREE.TorusGeometry(.08,.02,6,16),GOLD,x,2.06,.2);r.rotation.x=-1.1;const l=add(new THREE.CircleGeometry(.07,14),M(0x6a3a1a),x,2.06,.2);l.rotation.x=-1.1});
 /* 모자 — QA125: 고른 색 그대로(띠도 같은 색) · QA381: 모자 패턴 */const hc=o.hatc??0x3a2a22,HM=o.hatPat?qa381PM(o.hatPat,[3,1.2]):M(hc);
 if(o.staff&&!o.hat&&!o.ch)o.hat='pillbox';
 const hatStart_=n.children.length;
 if(o.hat==='newsboy'){
  add(new THREE.SphereGeometry(.55,20,12),HM,0,1.945,-.01).scale.set(1.04,.38,1);
  add(new THREE.SphereGeometry(.36,16,8),HM,0,1.858,.29).scale.set(1,.067,1);
  add(new THREE.SphereGeometry(.044,8,6),HM,0,2.155,0);
 }else if(o.hat==='beanie_knit'){
  add(new THREE.SphereGeometry(.54,24,14,0,Math.PI*2,0,Math.PI*.5),HM,0,1.80,0).scale.y=.77;
  add(new THREE.CylinderGeometry(.545,.55,.126,28),HM,0,1.823,0);
 }else if(o.hat==='pillbox'){add(new THREE.CylinderGeometry(.28,.3,.24,18),HM,0,2.13,-.03).rotation.x=-.12;const bnd=add(new THREE.CylinderGeometry(.305,.305,.05,18),GOLD,0,2.03,-.02);bnd.rotation.x=-.12}
 else if(o.hat==='beret'){const bt=add(new THREE.SphereGeometry(.5,20,12),HM,.06,2.04,0);bt.scale.set(1.08,.3,1.08);bt.rotation.z=-.16;add(new THREE.CylinderGeometry(.018,.018,.07,6),HM,.04,2.2,0)}
 else if(o.hat==='flat'){const cp=add(new THREE.SphereGeometry(.54,20,12,0,Math.PI*2,0,Math.PI*.5),HM,0,1.9,-.02);cp.scale.set(1.02,.42,1.05);const vs=add(new THREE.CylinderGeometry(.34,.34,.035,16,1,false,-Math.PI/2,Math.PI),HM,0,1.9,.28);vs.rotation.x=.12;add(new THREE.CylinderGeometry(.548,.548,.05,20),HM,0,1.9,-.02)}
 else if(o.hat==='scarf'){const tx=(art(64,64,(c,W,H)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#f3e6cc':'#b8452a';c.fillRect(x*8,y*8,8,8)}}));tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(3,2);const sf=add(new THREE.SphereGeometry(.545,22,14,0,Math.PI*2,0,Math.PI*.55),new THREE.MeshPhongMaterial({map:tx,emissive:0x2a1a10}),0,1.64,-.02);sf.scale.set(1.04,1,1.04);const kn=add(new THREE.ConeGeometry(.1,.26,4),new THREE.MeshPhongMaterial({map:tx,emissive:0x2a1a10}),-.5,1.6,-.12);kn.rotation.z=-.9}
 else if(o.hat==='fedora'){add(new THREE.CylinderGeometry(.6,.6,.04,24),HM,0,2.0,0);add(new THREE.CylinderGeometry(.32,.37,.28,20),HM,0,2.15,0);add(new THREE.CylinderGeometry(.375,.375,.07,20),HM,0,2.05,0)}
 else if(o.hat==='cloche'){/* QA66: 종 모양 클로슈 — 깊은 돔 + 아래로 살짝 벌어지는 챙 + 리본 */const dm=add(new THREE.SphereGeometry(.56,24,14,0,Math.PI*2,0,Math.PI*.5),HM,0,1.8,0);dm.scale.set(1.04,.92,1.17);dm.position.z=-.045/* QA453: 뒤·위로 머리카락이 뚫고 나와 돔을 조금 깊고 길게, 살짝 뒤로 */;const HB=HM.clone();HB.side=THREE.DoubleSide;{const b_=add(new THREE.CylinderGeometry(.563,.655,.15,24,1,true),HB,0,1.735,-.045);b_.scale.set(1.04,1,1.17)}{const r_=add(new THREE.CylinderGeometry(.568,.568,.07,24),HM,0,1.83,-.045);r_.scale.set(1.04,1,1.17)}}
 else if(o.hat==='bowler'){/* QA66: 보울러 — 둥근 돔 + 좁게 말린 챙 */const dm=add(new THREE.SphereGeometry(.44,24,14,0,Math.PI*2,0,Math.PI*.5),HM,0,2.0,0);dm.scale.set(1,.9,1.04);add(new THREE.CylinderGeometry(.6,.6,.035,26),HM,0,2.0,0);const rim=add(new THREE.TorusGeometry(.6,.022,8,30),HM,0,2.012,0);rim.rotation.x=Math.PI/2;add(new THREE.CylinderGeometry(.446,.446,.06,24),HM,0,2.045,0).scale.z=1.04}
 else if(o.hat==='cap'){const cp=add(new THREE.SphereGeometry(.54,20,12,0,Math.PI*2,0,Math.PI*.5),HM,0,1.85,0);cp.scale.set(1,.6,1.05);add(new THREE.CylinderGeometry(.3,.3,.03,16,1,false,-Math.PI/2,Math.PI),HM,0,1.86,.36)}
 const hatParts_=n.children.slice(hatStart_)/* 12/22: 모자 부품(띠 · 꼭지 포함) */;
 if(o.marcus){add(new THREE.BoxGeometry(.15,.035,.018),M(0xece1c8),0,1.425,.453);[-1,1].forEach(k=>{const brow=add(new THREE.BoxGeometry(.105,.017,.025),hm,k*.16,1.65,.43);brow.rotation.z=k*-.18})}
 const headGroup=new THREE.Group();headGroup.position.set(0,1.13,0);n.children.slice(headStart).forEach(q=>{n.remove(q);q.position.y-=1.13;headGroup.add(q)});headGroup.scale.setScalar(o.originalViewing?1:.5*.8*1.1)/* 12/21 00:29 서인님: 캐릭터 머리만 20% 작게(목 기준) · 01:48 다시 10% 크게 */;n.add(headGroup);
 /* 12/21 08:21 서인님 「머리통은 줄었는데 모자는 이전 머리 크기 그대로 같음 · 너무 큼」: 모자(HM 재질) 부품만 머리 중심(목에서 .47 위) 기준으로 12% 줄임(머리 줄인 비율 .44/.5) */if(!o.originalViewing&&typeof HM!=='undefined'){const [K,y0,y1]=hatSize(o.hat);headGroup.children.forEach(q=>{if(q.material===HM||hatParts_.includes(q)){q.position.x*=K;q.position.z*=K;q.position.y=(q.position.y+1.13-y0)*K+y1-1.13;q.scale.multiplyScalar(K)}})/* 12/25 13:42 서인님 「필박스 햇이 너무 작아 · 모자들이 조금씩 다 작아」: 모자마다 크기와 얹는 높이를 따로 */}
 /* QA18: 첨부 3D 캐릭터 비율 — 작은 머리 + 길어진 몸통·다리(패션은 그대로) */const BODYK=o.originalViewing?1:1.16;if(BODYK!==1){const bodyG=new THREE.Group();bodyG.name='qa18-body';n.children.slice().forEach(q=>{if(q===headGroup||q===seatedLegs)return;n.remove(q);bodyG.add(q)});bodyG.scale.y=BODYK;n.add(bodyG);const LS=1.3,LEGX=.48*(LS-1);bodyG.children.forEach(q=>{if(legs.includes(q)){q.scale.y=LS;q.position.y=.48*LS}else q.position.y+=LEGX});const hy=(1.13+LEGX)*BODYK-.02;headGroup.position.y=hy;let sv=false;Object.defineProperty(seatedLegs,'visible',{configurable:true,get(){return sv},set(v){sv=!!v;bodyG.position.y=sv?-LEGX*BODYK:0;headGroup.position.y=hy-(sv?LEGX*BODYK:0)}})}
 /* 소품 */
 /* QA66: 가방 색(o.bagc) */const BGC=o.bagc||0x8a5226,BGD=o.bagc?new THREE.Color(o.bagc).multiplyScalar(.78).getHex():0x6e3e1a;
 /* QA125: 가방은 모두 어깨에서 끈이 시작하고 본체는 허리·골반 옆. 끈은 몸통 표면을 따라 흐르는 관(정면·측면·이동 중 같은 자리) */
 /* 가방은 몸통 비율 보정(QA18) 뒤에 붙으므로 몸통 좌표 y를 실제 높이로 바꿔 씀 */const BY=y=>BODYK!==1?(y+.48*.3)*BODYK:y,SURF=(x,y,sd)=>{const r=rAt(y);return sd*(Math.sqrt(Math.max(0,r*r-x*x))*.82+.032)},V3=(x,y,z)=>new THREE.Vector3(x,BY(y),z),
  belt=(a,b,sd,n_=8)=>Array.from({length:n_+1},(_,k)=>{const t=k/n_,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;return V3(x,y,SURF(x,y,sd))}),
  strap=(pts,m,rr=.013)=>add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(24,pts.length*4),rr,6,false),m,0,0,0),
  /* 어깨에 걸쳐 바깥쪽(팔 바깥)으로 내려오는 끈: 앞 가닥 → 어깨 위 → 뒤 가닥 */
  sideStrap=(sx,bx,top,m,rr)=>strap([V3(bx,top,.06),V3(sx*.44,.97,.075),V3(sx*.38,1.12,.05),V3(sx*.26,1.17,0),V3(sx*.38,1.12,-.05),V3(sx*.44,.97,-.075),V3(bx,top,-.06)],m,rr)/* QA197: 끈을 어깨·팔에 더 붙게 */;
 if(o.camera||o.bag==='camera_strap'){/* 12/25 13:28 서인님 「카메라가 목에 제대로 걸리게」: 가슴 앞면에 붙이고, 끈은 양쪽 고리 → 가슴 → 어깨 앞 → 목덜미 뒤로 한 바퀴 이어짐 */
  const cy=.70,thick=o.scarfLong?.03:0,cg=new THREE.Group(),cz=SURF(0,cy,1)+thick+.022;cg.position.set(0,BY(cy),cz);cg.rotation.x=-.06;n.add(cg);
  add(new THREE.BoxGeometry(.24,.15,.08),M(0x1c1c1e),0,0,0,cg);add(new THREE.BoxGeometry(.24,.04,.081),M(0xcfd3d6),0,.07,0,cg);add(new THREE.BoxGeometry(.07,.03,.05),M(0xcfd3d6),0,.1,0,cg);const ln=add(new THREE.CylinderGeometry(.05,.055,.07,16),M(0x2a2a2a),0,0,.06,cg);ln.rotation.x=Math.PI/2;add(new THREE.CircleGeometry(.035,14),M(0x3a5a7a),0,0,.096,cg);
  const S=(x,y,e=0)=>new THREE.Vector3(x,BY(y),SURF(x*1.12,y,1)+thick-.012+e),half=sd=>[new THREE.Vector3(sd*.122,BY(cy)+.07,cz-.005),S(sd*.135,cy+.13),S(sd*.15,.93),S(sd*.158,1.03),V3(sd*.178,1.105,.12),V3(sd*.205,1.15,.02),V3(sd*.15,1.165,-.14)],L=half(-1),Q=half(1).reverse();
  strap([...L,V3(0,1.165,-.212),...Q],M(0x3a2418),.0125);[-1,1].forEach(sd=>add(new THREE.TorusGeometry(.013,.004,6,12),GOLD,sd*.122,.075,0,cg))}
 if(boxModBag(o.bag)){const p=new THREE.Group(),h=boxModBag(o.bag).h;p.name='handbag';arms[0].add(p);p.rotation.y=-1.28;p.position.set(-.024,-.45-AL-(h/2+.068)/BODYK,.012);p.scale.set(1.2,1.2/BODYK,1.2);p.position.y-=(h/2+.068)*.2/BODYK;boxModBag.build(o.bag,add,p,M,o.bagc)}
 if(['boxbag','chainbag','hobo_suede','vinyl_tote'].includes(o.bag)){
  const chain=o.bag==='chainbag',hobo=o.bag==='hobo_suede',tote=o.bag==='vinyl_tote',box=o.bag==='boxbag';
  const body=M(BGC),trim=M(BGD),p=new THREE.Group(),h=tote?.30:.195;
  if(box||tote){
   // The handle crown sits in the palm, in arm-local coordinates.
   arms[0].add(p);p.rotation.y=-1.28;
   p.position.set(-.024,-.45-AL-(h/2+.068)/BODYK,.012);
   p.scale.y=1/BODYK;
  }else{
   const bx=.207,by=hobo?.655:.68,bz=SURF(bx,by,1)+(hobo?.048:.032),angle=.62;
   n.add(p);p.position.set(bx,BY(by),bz);p.rotation.y=angle;
   // Attach in bag space so both ends meet the rotated bag even with body scaling.
   const anchor=side=>new THREE.Vector3(side*(hobo?.092:.108),hobo?.083:h/2,0).applyQuaternion(p.quaternion).add(p.position);
   const front=anchor(-1),outer=anchor(1),yTop=by+(front.y-p.position.y)/BODYK;
   strap([front,...belt([front.x,yTop],[.194,1.105],1).slice(1),
    V3(.19,1.134,.07),V3(.19,1.14,0),V3(.19,1.134,-.07),
    ...belt([.194,1.105],[.284,.84],-1),V3(.318,.8,-.075),V3(.328,.775,.01),
    V3(.322,yTop+.008,.103),outer],chain?GOLD:trim,chain?.009:.014)
  }
  if(hobo){add(new THREE.SphereGeometry(1,16,10),body,0,0,0,p).scale.set(.147,.112,.073);
   for(let i=-4;i<=4;i++)add(new THREE.BoxGeometry(.012,.087,.011),trim,i*.025,-.09,.06,p)}
  else{
   add(new THREE.BoxGeometry(.265,h,.093),body,0,0,0,p);
   if(box||tote)add(new THREE.TorusGeometry(.068,.01,6,16,Math.PI),trim,0,h/2,0,p);
   if(chain)for(let j=-2;j<=2;j++)for(let k of [-1,1])add(new THREE.BoxGeometry(.003,.138,.005),trim,j*.04,0,.048,p).rotation.z=k*.52;
   if(!tote){add(new THREE.BoxGeometry(.266,.057,.015),trim,0,.05,.05,p);add(new THREE.BoxGeometry(.04,.036,.014),GOLD,0,.016,.065,p)}
  }
 }
 if(o.bag==='cross'||o.bag==='messenger'){/* 왼쪽 어깨 → 가슴·등을 대각선으로 → 오른쪽 골반 앞 */const sm_=M(BGD),bx=.275,by=.665,bz=SURF(bx,by,1)+.03;
  const bg=new THREE.Group();bg.position.set(bx,BY(by),bz);bg.rotation.y=.62;n.add(bg);
  const wide=o.bag==='messenger',width=wide?.31:.2,height=wide?.22:.17;
  add(new THREE.BoxGeometry(width,height,.08),M(BGC),0,0,0,bg);
  add(new THREE.BoxGeometry(width,.06,.085),sm_,0,height/2-.025,.003,bg);
  add(new THREE.BoxGeometry(.03,.03,.01),GOLD,0,height/2-.045,.048,bg);
  strap([V3(-.17,1.15,-.05),V3(-.2,1.155,0),...belt([-.2,1.11],[bx-.045,by+.085],1).slice(1),V3(bx-.02,by+.09,bz-.01)],sm_);
  strap([V3(-.2,1.155,0),...belt([-.2,1.11],[.3,.8],-1).slice(1),V3(.33,.77,0),V3(bx+.07,by+.085,bz-.05)],sm_)}
 if(o.bag==='rattan'){/* QA66: 라탄 바구니 가방 — QA125: 오른쪽 어깨에 메고 골반 옆에 */const RC_=o.bagc||0xc9a063,rm=M(RC_),rd=M(new THREE.Color(RC_).multiplyScalar(.74).getHex()),rb=new THREE.Group();/* QA197: 어깨끈이 팔 밖으로 고리처럼 떠 보여서 → 손에 든 바구니로 */rb.position.set(0,-.665-AL,.02);rb.scale.setScalar(1.25);arms[1].add(rb);
  add(new THREE.CylinderGeometry(.115,.09,.15,16),rm,0,0,0,rb).scale.x=.62;[-.045,0,.045].forEach(y=>{const ring=add(new THREE.TorusGeometry(.105-Math.abs(y-.045)*.12,.008,5,20),rd,0,y,0,rb);ring.rotation.x=Math.PI/2;ring.scale.x=.62});const hdl=add(new THREE.TorusGeometry(.085,.011,6,16,Math.PI),rd,0,.075,0,rb);hdl.rotation.y=Math.PI/2}
 if(o.bag==='shoulder'){/* QA197: 끈이 팔 밖으로 고리처럼 떠 보여서 → 같은 쪽 어깨에서 몸통 앞을 따라 내려와 골반 앞에 붙는 숄더백 */const bm=M(BGC),sd=M(BGD),bx=-.31,by=.665,bz=SURF(bx,by,1)+.03;const bg=new THREE.Group();bg.position.set(bx,BY(by),bz);bg.rotation.y=-.62;n.add(bg);add(new THREE.BoxGeometry(.22,.19,.08),bm,0,0,0,bg);add(new THREE.BoxGeometry(.22,.06,.085),sd,0,.065,.003,bg);add(new THREE.SphereGeometry(.018,8,6),GOLD,0,.045,.048,bg);
  strap([V3(-.24,1.155,0),...belt([-.24,1.11],[bx+.035,by+.085],1).slice(1),V3(bx+.025,by+.09,bz-.01)],sd);strap([V3(-.24,1.155,0),...belt([-.24,1.11],[-.33,.8],-1).slice(1),V3(-.37,.77,0),V3(bx-.075,by+.085,bz-.05)],sd)}
 if(o.bag==='hand'){const hb=new THREE.Group();hb.position.set(0,-.58-AL,.02);arms[0].add(hb);add(new THREE.BoxGeometry(.2,.16,.08),M(BGC),0,0,0,hb);add(new THREE.BoxGeometry(.03,.03,.01),GOLD,0,.04,.045,hb);const hd_=add(new THREE.TorusGeometry(.06,.012,6,12,Math.PI),M(BGD),0,.08,0,hb)}
 if(o.bag==='briefcase'){
  const bag=new THREE.Group(),trim=M(BGD);bag.position.set(0,-.65-AL,.025);bag.rotation.y=Math.PI/2;arms[0].add(bag);
  add(new THREE.BoxGeometry(.3,.21,.08),M(BGC),0,0,0,bag);
  add(new THREE.BoxGeometry(.3,.045,.085),trim,0,.077,.003,bag);
  for(const x of [-.085,.085])add(new THREE.BoxGeometry(.034,.027,.009),GOLD,x,.065,.046,bag);
  add(new THREE.TorusGeometry(.048,.011,6,14,Math.PI),trim,0,.105,0,bag);
 }
 if(o.tote){const tb=new THREE.Group();tb.position.set(0,-.62-AL,.02);arms[0].add(tb);add(new THREE.BoxGeometry(.22,.24,.04),M(0xf3ecdc),0,0,0,tb);add(new THREE.BoxGeometry(.1,.08,.01),M(0xb3202e),0,-.02,.025,tb);add(new THREE.TorusGeometry(.07,.01,6,12,Math.PI),M(0xd9cdb0),0,.12,0,tb)}
 if(o.paper||o.flyer){const pp=new THREE.Group();pp.position.set(0,-.5-AL,.08);arms[0].add(pp);const tx=(art(48,64,(c,W,H)=>{c.fillStyle='#f3ecdc';c.fillRect(0,0,W,H);c.fillStyle='#5a4a3a';if(o.paper){for(let y=8;y<H-4;y+=6)c.fillRect(5,y,W-10,2)}else{c.fillStyle='#8a4a2a';c.fillRect(6,8,W-12,30);c.fillStyle='#5a4a3a';c.fillRect(6,44,W-12,3);c.fillRect(6,50,W-20,3)}}));const pl=add(new THREE.PlaneGeometry(.2,.27),new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide}),0,0,0,pp);pl.rotation.y=.4}
 if(!o.notag){const sh=new THREE.Mesh(shadowG,new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.3}));sh.rotation.x=-Math.PI/2;sh.position.y=.03;sh.visible=false/* QA19: 아바타 바닥 그림자 제거 */;sh.name='avatar-shadow';g.add(sh);const t=nameTag(name,!!o.me);t.name='avatar-tag';QA78_TAGS.push(t);t.position.y=(o.hat==='pillbox'||o.hat==='fedora'?2.38:o.hat||o.hs==='curly'?2.26:2.16)-.12/* QA395: 머리 위에 덜 떠 있게 */;g.add(t)}
 g.scale.setScalar((o.kid?.7:.82)*AVS*.9);g.userData={base:(o.kid?.7/.82:1)*.9,path:[],after:null,spot:null,seat:null,b:null,bt:0,hop:0,wait:2+Math.random()*4,lvl:0,tgY:0,legs,arms,seatedLegs,head:headGroup,bodyK:o.originalViewing?1:1.16*1.13};(o.parent||S).add(g);
 if(false&&o.bw){/* QA421: 흑백 처리 취소 — 옷은 컬러인데 얼굴만 하얘지던 문제 */n.traverse(q=>{if(q.isMesh&&q.material&&q.material.color){const ms=Array.isArray(q.material)?q.material:[q.material];q.material=ms.map(m=>{const c=m.clone(),l=c.color.r*.3+c.color.g*.59+c.color.b*.11;c.color.setRGB(Math.min(1,l*1.035+.008),l,Math.max(0,l*.94));if(c.emissive){const e=c.emissive,le=e.r*.3+e.g*.59+e.b*.11;e.setRGB(le*1.035,le,le*.94)}return c});if(q.material.length===1)q.material=q.material[0]}})}
 if(!o.notag&&!o.me&&CHARINFO[name]){const hb=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.4,1.1),new THREE.MeshBasicMaterial({visible:false}));hb.position.y=1.15;g.add(hb);hb.userData.act={now:1,fn:()=>{if(!me)return;const talk=()=>{g.rotation.y=Math.atan2(me.position.x-g.position.x,me.position.z-g.position.z);me.rotation.y=Math.atan2(g.position.x-me.position.x,g.position.z-me.position.z);npcCard(g,name)};const dx=me.position.x-g.position.x,dz=me.position.z-g.position.z,d=Math.hypot(dx,dz),zn=curZone(g);
  /* 멀리 있으면 NPC 앞 1.3m까지 다가가서 말하기 */if(d>2.4||curZone(me)!==zn){const ux=d>.01?dx/d:0,uz=d>.01?dz/d:1;walkTo(me,g.position.x+ux*1.3,g.position.z+uz*1.3,zn,{after:talk})}else talk()},pt:{x:0,z:0,zone:'L0'}};INTER.push(hb)}
 if(!o.originalViewing)softenAvatarOverhead(n);setTimeout(()=>{softenObject(g);try{cine325Half(g)}catch(e){}/* 325 */try{charTone(g)}catch(e){}/* 329(12/16 18:30 서인님): 캐릭터 푸른 보정(QA258 qa258Pop) 제거 */},0);
 if(name){g.userData.displayName=name;g.userData.isPlayer=!!o.me;g.userData.lookSrc=_o0;const gh=new THREE.Mesh(new THREE.BoxGeometry(.95,2.1,.85),new THREE.MeshBasicMaterial({visible:false}));gh.position.y=1.05;gh.userData.giftAvatar=g;g.add(gh);AVATAR_HITS.push(gh)}
 /* QA409: 이름표는 머리·모자 꼭대기 바로 위(아랫변 기준) — 카메라가 높아도 모자를 가리지 않게 */try{const hb=new THREE.Box3();g.updateMatrixWorld(true);hb.setFromObject(n)/* 몸 전체 중 가장 높은 곳 = 머리·모자 꼭대기 */;const top=isFinite(hb.max.y)?hb.max.y/(g.scale.y||1):2.1;g.userData.headTop=top;const t=g.getObjectByName('avatar-tag');if(t){t.position.y=top+.005;const ph=t.userData.px?t.userData.px[1]:27,pd=(t.userData.pad||[0,0])[1]/* 칸반 89 그림자 여백 */;t.center.set(.5,pd-1/ph)/* 12/13 서인님: 이름표 알약(본체) 아랫변을 머리 꼭대기 바로 위에 — 그림자 여백만큼 떠 있던 것 바로잡음 */}}catch(e){}
 return g}
function qa481One(c){try{const k=c&&c.userData;if(!k||k.remote||c===me)return;const o=[];S.traverse(x=>{const d=x.userData;if(x!==c&&d&&d.b&&!d.remote&&x!==me)o.push(x)});o.forEach(x=>{x.remove(x.userData.b);x.userData.b=null;x.userData.bt=0;x.userData.introUntil=0;x.userData.storyUntil=0});if(typeof NPCB!=='undefined'&&NPCB&&NPCB._g&&NPCB._g!==c)NPCB.hidden=true}catch(e){}}
function say(c,t,raw){if(!raw)t=txT(t);t=noEmo(t);if(!String(t||'').trim())return;const u=c.userData;qa481One(c);if(u.b)c.remove(u.b);const s=bubble(String(t).slice(0,50));qa78Bubble(c,s);c.add(s);u.b=s;u.bt=5;setTimeout(()=>{if(u.b===s){c.remove(s);u.b=null}},5000)}
const HALLG={},HSET=new Set(),CLUBG=[];
window.__guide198=window.__guide198||{};[1,2].forEach(id=>{window.__guide198[id]=()=>{const st=STAFF[id];if(!st)return;const guide=()=>{const t=nowS(),has=TK.some(k=>k.hall===id&&k.end>t&&t>=k.start-CFG.EARLY);if(me)st.rotation.y=Math.atan2(me.position.x-st.position.x,me.position.z-st.position.z);
    if(has){/* 198(12/14 서인님): 「티켓을 보여주세요」 + 기본 NPC 팝오버 맨 위 「티켓 주기」 */say(st,'입장하시겠어요?')/* 12/21 04:22 서인님 */;st.userData.ticketHall=id;try{dismissActor();const u=st.userData;ACTOR_SESSION={target:st,phase:'menu',saved:{path:[...(u.path||[])],spot:u.spot,after:u.after,roamActive:u.roamActive}};showActorMenu(st,true)}catch(e){}}else qa17NoTicket(st)};guide()}});
let space=-1,LSAVE=null,snapCam=false,HLF=1;
const openPanel=(k,a)=>{const pn=$('pn');if(pn)pn.dataset.k=k;return PANELS[k]&&PANELS[k](a)};
const ALICE_POSTER_SRC='../media/alice-dinner-poster.webp';
const FL=[['캐러멜',0xe6a43c],['치즈',0xf2c230],['딸기',0xe07a9a],['말차',0x7fae5a],['초코',0x6b3a20],['오리지널',0xf3e6c4]];
const tubTex=art(64,16,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff6dc':'#c0392b';c.fillRect(i*8,0,8,h)}});
const tubMat=new THREE.MeshLambertMaterial({map:tubTex,side:THREE.DoubleSide}),PUFF=0xfff1c2,puffG=new THREE.IcosahedronGeometry(1,0);
function puffs(g,n,rad,y0,seed,sz=.075,cols){const R_=rng(seed|0);for(let i=0;i<n;i++){const m=new THREE.Mesh(puffG,mat(cols?cols[i%cols.length]:i%5===0?0xf6d98a:PUFF));const r=rad*Math.sqrt(R_()),a=R_()*6.28,s=sz*(.7+R_()*.6);m.scale.setScalar(s);m.position.set(Math.cos(a)*r,y0+R_()*.1,Math.sin(a)*r);g.add(m)}}
function popTub(x,y,z,s=1,par=S,band){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);const c=new THREE.Mesh(new THREE.CylinderGeometry(.3,.21,.55,16,1,true),tubMat);c.position.y=.275;g.add(c);const b=new THREE.Mesh(new THREE.CircleGeometry(.21,16),mat(0xc0392b));b.rotation.x=-Math.PI/2;b.position.y=.01;g.add(b);
 if(band!=null){const r=new THREE.Mesh(new THREE.CylinderGeometry(.306,.297,.08,16,1,true),new THREE.MeshLambertMaterial({color:band,side:THREE.DoubleSide}));r.position.y=.45;g.add(r)}
 puffs(g,15,.25,.5,(x*7+z*13+y*3)*100);return g}
const CLOSEDH=new Set([6])/* 6관 패턴즈: 영상 주소를 기다림 */;
const HALL_BOARDS=[],FILM_INFO_KEY='aic.filmInfo';
const filmInfoId=(h,f)=>h.id+':'+(f.id||f.src||f.title);
function filmBoardInfo(h,f){const custom=(store.get(FILM_INFO_KEY)||{})[filmInfoId(h,f)]||{};return{source:custom.source||f.source||'',license:custom.license||f.license||'',title:custom.title||f.title,credit:custom.credit||f.credit||'',syn:custom.syn||f.syn||'',duration:custom.duration||Math.round(f.dur/60)+'분',notice:custom.notice||'좌석을 선택하고 앉아 관람하세요',director:custom.director||f.director||'',donate:custom.donate||f.donate||'',acct:custom.acct||'',yt:custom.yt||'',poster:f.id==='alice-dinner-20261204'?ALICE_POSTER_SRC:(custom.poster||f.poster||''),thumb:custom.thumb||f.thumb||''/* QA339 · 12/04: 파일 상영작의 기본 썸네일 */}}
function furnitureRoute(c,x,z,zone){if(typeof qa11Route==='function')return qa11Route(c,x,z,zone);const step=.28,level=c.userData.lvl,start={x:c.position.x,z:c.position.z},goal={x,z},free=(x,z)=>{const b=bounds(zone,x,z);return !!b&&zoneOf(x,z,level)===zone&&x>=b[0]&&x<=b[1]&&z>=b[2]&&z<=b[3]&&!blocked(x,z,level)},clear=(a,b)=>{const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.1));for(let k=1;k<=n;k++){const t=k/n;if(!free(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t))return false}return true};
 if(!free(x,z))return null;if(clear(start,goal))return [goal];
 const key=(i,j)=>i+','+j,point=(i,j)=>({x:start.x+i*step,z:start.z+j*step}),nodes=new Map(),open=[],heapPush=n=>{open.push(n);let i=open.length-1;while(i){const p=(i-1)>>1;if(open[p].f<=n.f)break;open[i]=open[p];i=p}open[i]=n},heapPop=()=>{const first=open[0],last=open.pop();if(open.length){let i=0;while(i*2+1<open.length){let k=i*2+1;if(k+1<open.length&&open[k+1].f<open[k].f)k++;if(open[k].f>=last.f)break;open[i]=open[k];i=k}open[i]=last}return first};
 const root={i:0,j:0,p:start,g:0,f:Math.hypot(x-start.x,z-start.z),parent:null};nodes.set('0,0',root);heapPush(root);let end=null,visited=0;
 while(open.length&&visited++<12000){const n=heapPop();if(n.closed)continue;n.closed=true;if(Math.hypot(n.p.x-x,n.p.z-z)<step*1.6&&clear(n.p,goal)){end=n;break}
  for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const i=n.i+di,j=n.j+dj,p=point(i,j);if(!free(p.x,p.z)||!clear(n.p,p))continue;const k=key(i,j),old=nodes.get(k),g=n.g+step*Math.hypot(di,dj);if(old&&old.g<=g)continue;const next={i,j,p,g,f:g+Math.hypot(x-p.x,z-p.z),parent:n};nodes.set(k,next);heapPush(next)}}
 if(!end)return null;const path=[goal];for(let n=end;n.parent;n=n.parent)path.unshift(n.p);const out=[];let anchor=start;while(path.length){let k=path.length-1;while(k>0&&!clear(anchor,path[k]))k--;anchor=path[k];out.push(anchor);path.splice(0,k+1)}return out}
function bounds(zn,x,z){let b=ZB[zn];if(!b)return null;let [x0,x1,z0,z1]=b;const hid=zn[0]==='H'?+zn[1]:0;
 if(zn==='L0'){z0=Math.abs(x)<1.3?BF-.3:(Math.abs(x)<ST.x2-.25||x<0)?BF+.25:ST.z1-.1;/* 12/11 칸반 47: 살롱 — 열린 면(x -8.35~-4.2)으로 드나들고, 안에서는 칸막이 벽 왼쪽에 머문다 */if(x<-3.45&&x>-LW+.5)z0=-11.55;if(z<-.35&&x<-1.9){z0=-11.55;x1=Math.min(x1,-2.35)}else if(z<BF+.2&&x<-3.0)x1=Math.min(x1,-3.45)}if(zn==='L1'){if(Math.abs(x)<1.5)z0=LB-.05;if(Math.abs(x)>ST.x2-.05)z1=ST.z0+.3;const xe=ST.x2-.4;if(z>BF+.05){x0=Math.max(x0,-xe);x1=Math.min(x1,xe);z1=BW-.3}else if(Math.abs(x)<xe)z1=BW-.3;if(x<-xe)z1=Math.min(z1,BF-.35)}
 if(hid){if(Math.abs(x-HCX[hid])<1.5)z1=-.0001}return[x0,x1,z0,z1]}
var OBS=null;
const OBS_R=.26;
function obsBuild(){OBS=[];const bx=new THREE.Box3(),add=(b,l,id)=>{const w=b.max.x-b.min.x,d=b.max.z-b.min.z;if(w<.08||d<.08||w>6||d>6||b.max.y-b.min.y<.02||b.max.y<.3)return;OBS.push([b.min.x-OBS_R,b.max.x+OBS_R,b.min.z-OBS_R,b.max.z+OBS_R,l,[b.min.x,b.max.x,b.min.z,b.max.z],id/* 84 재수정: 어느 배치 가구의 몸체인지(좌석 자기 가구 판정용) */])};
 (typeof LAYI!=='undefined'?LAYI:[]).forEach(it=>{if(it.del||it.wall||it.ceil||it.id==='spawn')return;it.objs.forEach(e=>{const o=e.o;if(o.isSprite||o.isLight||(o.userData&&(o.userData.act||o.userData.noObs))||(o.material&&o.material.visible===false)||!o.visible&&!o.children.length)return;bx.setFromObject(o);if(bx.isEmpty())return;add(bx.clone(),bx.min.y>3?1:0,it.id)})});
 {/* 12/19 통합: 원형 소파(borne1) 몸체 충돌 상자(반지름 1.02) — 모델의 러그(2.2)는 밞고 다닐 수 있어 충돌 상자에서 뺀다 */['borne1','borne2'].forEach(id_=>{const _b1=LAYI.find(q=>q.id===id_);if(_b1&&!_b1.del&&_b1.lvl===0){const _x=_b1.cx+(_b1.dx||0),_z=_b1.cz+(_b1.dz||0),_r=1.02;OBS.push([_x-_r-OBS_R,_x+_r+OBS_R,_z-_r-OBS_R,_z+_r+OBS_R,0,[_x-_r,_x+_r,_z-_r,_z+_r],id_])}})/* 12/21: 2개 */}
 OBS.push([-LW,-7.23,1.85,2.15,0],[-4.57,-3.0,1.85,2.15,0])/* 12/21 04:54: 살롱 문 양옆 벽 */;OBS.push([6.24,LW,13.24,18.04,0]);/* Art Pass 05: shop +.90 · 12/01 +.79 */OBS.push([6.24,LW,8.42,12.71,0]);OBS.push([6.24,LW,12.71,13.24,0]);/* 12/01: 두 가게 사이 벽등 간격은 걸어 들어가지 않게(틈에 갇힘 방지) *//* Art Pass 05: cafe +.90 · 12/01 매점 배율로 계단 쪽 끝 8.53 */OBS.push([8.0,LW,7.81,8.31,0]);/* 12/01: 화분(반지름 .25) 크기만 — 잎까지 막으면 계단 입구(7.73, 7.3)가 막힘 *//* Art Pass 05: cafe palm +.90 · 12/01 화분 중심 z 8.14 *//* Art Pass 02 통합: 매점 -0.25, 카페(.94배 · +0.65)·야자 화분이 옮겨간 만큼 충돌 범위도 같이 옮김(모양·위치는 그대로) */
 /* 12/20 최종 통합: 살롱 새 입구 벽(lobby_shell.glb z 1.98~2.07) 양옆 — x -8.8~-7.73 · x -4.07~-3.0, 벽을 뚫고 통과 못 하게. 가운데 문 통로(x -7.73~-4.07)는 열어 둠 */
 OBS.push([-8.80-OBS_R,-7.73+OBS_R,1.98-OBS_R,2.07+OBS_R,0]);OBS.push([-4.07-OBS_R,-3.00+OBS_R,1.98-OBS_R,2.07+OBS_R,0]);
 /* 12/20 최종 통합: cafe.glb 원본 1:1(K=1)로 커진 카운터 앞면(x 5.586)에 맞춘 충돌 — 옛 6.24 경계(K=.85 기준)만 두면 캐릭터가 카운터 안으로 0.65m 들어감 · z 8.95~12.35 구간만 보정 */
 OBS.push([5.586-OBS_R,LW,8.95,12.35,0]);
 if(window.ROOF_OBS)ROOF_OBS.forEach(b=>OBS.push([b[0]-OBS_R,b[1]+OBS_R,b[2]-OBS_R,b[3]+OBS_R,0]))/* 12/21: 3층 라운지·루프탑 */;
 if(typeof CLUBG!=='undefined')CLUBG.forEach(o=>{if(!o.visible||o.isLight||o.isSprite||o.userData?.displayName||o.material?.visible===false)return;bx.setFromObject(o);if(!bx.isEmpty()&&bx.min.y<2.1)add(bx.clone(),0)})}
function blocked(x,z,l){if(!OBS){obsBuild();/* QA171: 객석 줄은 통과 못 함(가운데 복도·줄 사이 통로로만) */CFG.HALLS.forEach(h=>{const cx=HCX[h.id],far=hallSeatX(SEATS_PER_SIDE-1)+.75;for(let r=0;r<ROWS.length;r++){const z=SEAT_Z(r);[-1,1].forEach(sd=>{const a=cx+sd*.95,b=cx+sd*far;OBS.push([Math.min(a,b),Math.max(a,b),z-.4,z+.42,HL[h.id]])})}})}for(const b of OBS)if(b[4]===l&&x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])return true;return false}
function npcAtBoard(x,z,lvl){return HALL_BOARDS.some(b=>{if((b.h.id===2?1:0)!==lvl)return false;const bounds=new THREE.Box3().setFromObject(b.g);return x>bounds.min.x-.32&&x<bounds.max.x+.32&&z>bounds.min.z-.32&&z<bounds.max.z+.32})}
function sitLegPose(u,k){const g=u.seatedLegs;if(!g||g.children.length<8)return .05;const th=k*Math.PI/2,cs=Math.cos(th),sn=Math.sin(th),tl=.335+.095*k,sl=.05+.25*k,ky=.45-cs*tl-.02*k,kz=sn*tl;[0,1].forEach(s=>{const x=(s?1:-1)*.12,T=g.children[s*4],K=g.children[s*4+1],SH=g.children[s*4+2],F=g.children[s*4+3],SO=g.children[8+s];T.scale.y=tl/.43;T.position.set(x,.45-cs*tl/2,sn*tl/2);T.rotation.x=th;K.position.set(x,ky,kz);SH.scale.y=sl/.30;SH.position.set(x,ky-sl/2,kz);F.position.set(x,ky-sl-.025,kz+.05);if(SO)SO.position.set(x,ky-sl-.063,kz+.05)});return kz+.05}
const THEATER_INFO=['1관은 로비 정면, 붉은 커튼 뒤에 있어요.','매점에서 미스 모지에게 간식을 주문할 수 있어요.','상영관 안에서는 안내원 자닌이 아이스크림과 초콜릿을 팔아요.','2층 카페에서 커피 한 잔 하고 가요.','누군가에게 선물을 건네면 캐릭터 카드를 받을 수 있대요.','알프레도 할아버지 퀴즈를 맞히면 특별한 곳에 초대받는대요.','크리스마스 트리를 누르면 점등식을 볼 수 있어요.','꽃 파는 소녀에게 장미를 살 수 있어요.','상영관 좌석표에서 내 자리를 확인할 수 있어요.','영화가 시작되면 커튼이 열리고 불이 서서히 꺼져요.','매표소에서 티켓을 받을 수 있어요.','영화 보다가 출출하면 간식구매를 눌러 봐요.','받은 캐릭터 카드는 가방에서 다시 볼 수 있어요.','상영작 메뉴에서 오늘 시간표를 볼 수 있어요.','캐릭터 메뉴에서 옷을 바꿔 입을 수 있어요.'];
const NPC_MOOD=['오늘 상영작, 기대돼요.','파리의 겨울엔 역시 극장이죠.','엔딩 크레딧까지 다 보는 편이에요.','맨 앞줄 가운데가 제일 좋아요.','어제 본 영화가 아직도 머릿속에 맴돌아요.','흑백영화는 볼수록 빠져들어요.','상영 전 이 설렘이 제일 좋아요.','혼자 보는 영화도 꽤 근사하답니다.','다음 주 상영작도 꼭 보러 올 거예요.','눈이 오니까 영화가 더 보고 싶네요.','극장 로비에서 사람 구경하는 것도 재미있어요.','좋아하는 대사 하나쯤은 다들 있잖아요?','오늘은 어떤 간식이랑 볼까 고민 중이에요.'/* QA463: 팝콘은 미국 극장 이야기로만 */,'미국 영화 보면 꼭 팝콘 봉지를 들고 먹던데, 파리는 분위기가 영 다르죠.','극장 안에 팝콘이 들어오면 여기가 영화관인지 매점인지 모르겠어요.','팝콘 얘기는 들었지만, 파리 극장에선 통하지 않을 얘기예요.'];
const NPC_STAFF=['어서 오세요, 씨네 랑데뷰입니다.','상영 시작 전에 미리 자리 잡으세요.','오늘도 만석이면 좋겠네요.','필요한 게 있으면 언제든 말씀하세요.','상영관 안에서는 조용히 부탁드려요.','이 극장은 1965년부터 그대로예요.','좋은 저녁 되세요.'];
const NPCLN={};
function npcLines(name){if(NPCLN[name])return NPCLN[name];let info='';try{info=CHARINFO[name]||''}catch(e){}const fm=(info.match(/[《〈]([^》〉]+)[》〉]/)||[])[1]||'',out=[];
 info.split(/(?<=[.!?요다])\s+/).map(t=>t.trim()).filter(t=>t.length>4&&t.length<=48).slice(0,3).forEach(t=>out.push(t));
 if(name==='마들렌 할머니')out.push('영화 볼 땐 에스키모 아이스크림이죠.','극장에서 옥수수를 튀겨 먹는다니, 미국 사람들은 참 별나지요.')/* QA308 → QA463: 팝콘은 바다 건너 이야기 */;
 const staff=/영사기사|직원|우브뢰즈|자닌|모지|퍼재컬리|올드 톰|^맥스$/.test(name);if(staff)NPC_STAFF.forEach(t=>out.push(t));
 if(fm){out.push(`《${fm}》 이야기라면 밤새도 할 수 있어요.`,`《${fm}》, 다들 보셨어요?`)}
 let h=0;for(const ch of name)h=(h*31+ch.charCodeAt(0))>>>0;for(let k=0;out.length<10&&k<NPC_MOOD.length*2;k++){const t=NPC_MOOD[(h+k*5)%NPC_MOOD.length];if(!out.includes(t))out.push(t)}
 return NPCLN[name]=out.slice(0,10)}
const OWNER_RUMORS=['이 극장 사장님, 실제로 본 사람이 아무도 없대요.',/* 269(12/16 00:49 서인님): 「첫사랑을 기다리며 지었대요」 1줄 삭제 */'첫사랑이 언젠가 표를 사러 올 거라고, 매표소 불은 밤새 안 끈대요.','토요일 밤마다 2층 발코니 끝에서 강 건너 초록 불빛을 오래 바라보는 신사가 있대요.','개관 파티 때 샴페인 탑이 천장까지 닿았는데, 정작 사장님은 안 나타났대요.','사장님 재산이 어디서 났는지는 아무도 몰라요. 바다 건너에서 왔다는 말만 있어요.','맨 뒷줄 가운데 자리는 늘 비워 둔대요. 그 사람이 오면 앉을 자리라고.','그 첫사랑이 제일 좋아하던 영화가 걸리는 날엔 극장 전체에 하얀 꽃이 놓인대요.','매표소에 가끔 이름 없는 흰 봉투가 놓여 있대요. 안에는 초대장 한 장.'];
const ODD_RUMORS=['비 오는 밤엔 상영이 끝난 뒤에도 박수 소리가 한 번 더 들린대요.','1관 커튼은 아무도 안 만졌는데 혼자 살짝 흔들릴 때가 있대요.','로비 시계는 가끔 1분씩 거꾸로 간대요. 아무도 안 고쳐요.','영사실 고양이가 좋아하는 영화가 걸리면 스크린 앞에 와서 앉는대요.','2층 카페 커피를 마시면 그날 밤 꿈이 흑백으로 나온대요.','크리스마스 트리 꼭대기 별은 진짜 별똥별 조각이라던데요.','공중전화로 아무 번호나 누르면 가끔 옛날 영화 대사가 들린대요.','이 극장 의자 하나엔 유명한 배우 이름이 몰래 새겨져 있대요.','계단 난간을 끝까지 손으로 짚고 올라가면 소원이 이뤄진대요.'];
function hallLine(c){const hid=+String(curZone(c)).slice(1),h=CFG.HALLS.find(x=>x.id===hid);let t='',on=false;try{const now=nowS(),sc=scrAt(h,now);on=!!(sc&&sc.start<=now&&now<sc.end&&curSp&&curSp.hall===hid);const n=sc&&sc.end>now?sc:listS(h,now,1)[0];t=n&&n.film&&n.film.title||''}catch(e){}
 const T=t?['《'+t+'》 드디어 보네요. 오래 기다렸어요.','《'+t+'》, 큰 화면으로 보는 건 처음이에요.','《'+t+'》 마지막 장면이 그렇게 좋대요. 설레요.','이번 《'+t+'》 필름 상태가 아주 좋다던데요.','《'+t+'》 보고 나면 한동안 여운이 길 것 같아요.']:[];
 const P=['쉿, 지금 제일 좋은 장면이에요.','이 장면, 숨도 못 쉬겠어요.','소리 낮춰서 얘기할게요. 영화 좋죠?'];
 const R=['불이 꺼지기 직전 이 순간이 제일 설레요.','커튼이 열릴 때 그 소리, 정말 좋지 않아요?','가운데 줄이 명당이에요. 고개도 안 아프고요.','영사기 돌아가는 소리가 들리면 마음이 편해져요.','상영 중엔 조용히 부탁드려요. 다 같이 보는 거니까요.'];
 const K=['상영 전에 안내원 자닌한테 에스키모 노르 하나 사 두세요. 녹기 전에 먹는 게 포인트예요.','카라멜 베베르는 소리가 안 나서 상영 중에 먹기 딱 좋아요.','쇼콜라 리볼리는 은박지 소리 조심! 불 꺼지기 전에 까 두세요.'];
 const L=on?P.concat(T.slice(0,2)):T.concat(R,K);return L[Math.random()*L.length|0]}
const RUMORS=/* QA102: 떠도는 소문(설명 없이 흘리기만) */['영사실 문은 왜 늘 잠겨 있지? 밤에도 영사기 소리가 난대요','이 극장 지하에 개관 때 필름이 아직 남아 있다던데','옥상에서 개선문이 보인다는 얘기 들었어요','라탱 지구에 이 극장이랑 같은 포스터를 거는 작은 극장이 있대요','계단 밑 철문, 열려 있는 거 본 적 있어요?'];
let CINE_BUBGAP={v:8,t:0};
function cineBubGap(){const n=performance.now();if(n-CINE_BUBGAP.t>500){CINE_BUBGAP.t=n;try{let pr=CINE_BUBGAP.el;if(!pr||!pr.isConnected){pr=CINE_BUBGAP.el=document.createElement('div');pr.setAttribute('aria-hidden','true');pr.style.cssText='position:fixed;left:-99px;top:0;width:1px;visibility:hidden;pointer-events:none;height:var(--cine-speech-nameplate-gap)';document.body.appendChild(pr)}const v=pr.getBoundingClientRect().height;if(isFinite(v))CINE_BUBGAP.v=v}catch(e){}/* calc() 토큰도 실제 px 로 */}return CINE_BUBGAP.v}
function cineHugBubble(el){if(!el||typeof document==='undefined'||!document.createRange)return;const fit=()=>{try{el.style.width='';const tn=el.firstChild;if(!tn)return;const r=document.createRange();r.selectNodeContents(el);const rs=[...r.getClientRects()];if(rs.length<2)return;let w=0;rs.forEach(x=>{w=Math.max(w,x.width)});const bw=el.getBoundingClientRect().width,sc=el.offsetWidth&&bw?bw/el.offsetWidth:1;w/=sc||1/* 등장 모션 배율(scale)을 빼고 실제 폭 */;const cs=getComputedStyle(el),pad=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight)+parseFloat(cs.borderLeftWidth)+parseFloat(cs.borderRightWidth);if(w>0)el.style.width=Math.ceil(w+pad+1)+'px'}catch(e){}};requestAnimationFrame(fit);try{document.fonts&&document.fonts.ready.then(()=>requestAnimationFrame(fit))}catch(e){}}
function bubble(t){t=String(t==null?'':t).replace(/^[\s“”"'‘’]+|[\s“”"'‘’]+$/g,'')/* 12/13 서인님: 말풍선 안 앞뒤 따옴표는 빼고 보여 준다 */;
 /* 칸반 94(1단계 · 말풍선): 3D 캔버스 그림 대신 공통 마스터 .cine-speech 를 실제 HTML 로 화면 좌표에 띄운다. 3D 쪽에는 그리지 않는 자리표(투명 스프라이트)만 둬서
    기존의 붙이기 · 떼기 · 숨기기 코드가 그대로 동작한다(떼어지면 HTML 도 정리). window.CINE_DOM_BUBBLE=false 면 예전 캔버스 경로(되돌리기용) — 두 경로를 같이 쓰지 않음 */
 if(typeof window!=='undefined'&&typeof document!=='undefined'&&window.CINE_DOM_BUBBLE!==false&&document.body){let L=document.getElementById('cine-bubble-layer');if(!L){L=document.createElement('div');L.id='cine-bubble-layer';L.className='cine-bubble-layer';L.setAttribute('aria-hidden','true');{/* 218(12/15 16:07 서인님 「이름표가 다른 요소 위로 뚫고 나옴」): 말풍선 층은 늘 이름표 층 바로 뒤(위) — 만들어지는 순서에 따라 이름표가 말풍선을 덮던 것 */const NL=document.getElementById('cine-nameplate-layer');if(NL&&NL.parentNode===document.body)NL.after(L);else if(R&&R.domElement&&R.domElement.parentNode===document.body)R.domElement.after(L);else document.body.prepend(L)}}const el=document.createElement('div');el.className='cine-speech cine-speech--world'+(/^[\s\p{Extended_Pictographic}\p{Emoji_Modifier}\u200d\ufe0f\u20e3]+$/u.test(String(t||''))&&/\p{Extended_Pictographic}/u.test(String(t||''))?' cine-speech--emoji':'')/* 228(12/15 서인님): 이모지만 있는 말풍선은 이모지 크기 토큰(24) */;{/* 12/21 21:06 서인님 「글자와 함께 쓰인 이모지는 글자 크기에 맞게 · 큰 이모지는 이모지만 있을 때만」 */const t_=String(t||'');if(!el.classList.contains('cine-speech--emoji')&&/\p{Extended_Pictographic}/u.test(t_)){const w_=document.createElement('span')/* 말풍선은 flex — 글자와 이모지를 한 덩어리로 */;t_.split(/(\p{Extended_Pictographic}(?:\ufe0f|\u200d\p{Extended_Pictographic})*)/u).forEach((p,i)=>{if(!p)return;if(i%2){const s=document.createElement('span');s.className='cine-speech-emo';s.textContent=p;w_.appendChild(s)}else w_.appendChild(document.createTextNode(p))});el.appendChild(w_)}else el.textContent=t_}el.style.visibility='hidden';L.appendChild(el);cineHugBubble(el);const sp=new THREE.Sprite(new THREE.SpriteMaterial({visible:false,transparent:true,depthTest:false}));sp.userData.dom=el;sp.scale.set(.001,.001,1);sp.renderOrder=11;return sp}
 /* 14-C-5: 크기 · 여백 · 색은 마스터 .cine-speech(516:965) 계산값 × 1.6(캔버스 배율, 기존 화면 크기 유지) */const m=typeof cineMaster==='function'?cineMaster():null,S=m&&m.sp,M=1.6;
 /* 12/12 칸반(말풍선 폰트 토큰): 글꼴 · 자간도 마스터 계산값을 그대로 쓰고, 측정 · 그리기 모두 같은 자간 */const fam=S&&S.family?S.family:'"Noto Sans KR",sans-serif',LS=S?S.ls*M:0;
 const fs=S?S.fs*M:24,lh=S?S.lh*M:32,px=S?S.px*M:18,py=S?S.pt*M:12,rad=S?S.r*M:18,minH=S?S.minH*M:0,fw=S?S.fw:400,maxW=fs*16,c=document.createElement('canvas'),x=c.getContext('2d'),f=`${fw} ${fs}px ${fam}`/* QA294: 말풍선 글자 한 단계 얇게 */;const ef=`${fw} ${Math.round(fs*1.15)}px ${fam}`;
 const setLS=()=>{try{if('letterSpacing' in x)x.letterSpacing=LS+'px'}catch(e){}};x.font=f;setLS();const lines=[];let cur='';
 for(const ch of String(t||'')){
  if(ch==='\n'){lines.push(cur);cur='';continue}
  if(cur&&emoW(x,cur+ch,f,ef)>maxW&&!/[.,!?…·)」』\]~]/.test(ch)/* QA409: 마침표 등은 줄 첫머리로 넘기지 않음 */){lines.push(cur);cur=ch}else cur+=ch;
 }
 if(cur||!lines.length)lines.push(cur);
 const onlyE=lines.every(l=>!l.replace(/\s/g,'')||emoSplit(l.replace(/\s/g,'')).every(p=>p.e))/* QA252: 박수처럼 이모지만 있으면 좌우 여백 없이 딱 맞게 */;
 const tw=Math.max(...lines.map(l=>emoW(x,onlyE?l.trim():l,f,ef))),w=Math.ceil(onlyE?tw:S?tw:Math.max(tw,60))+2*px,h=Math.ceil(Math.max(lines.length*lh+2*py,minH)),top=(h-lines.length*lh)/2;
 const Q=Math.min(2,Math.max(1,(typeof window!=='undefined'&&window.devicePixelRatio)||1))/* 12/12 서인님(말풍선 글자가 팝오버보다 흐림): 고해상도 화면 배율만큼 선명하게 그림 */;const sh=S&&S.sh,mg=sh?Math.ceil((sh.b+Math.max(Math.abs(sh.x),Math.abs(sh.y)))*M):0/* 칸반 89: 마스터 그림자(soft) 여백 */;c.width=Math.ceil((w+2*mg)*Q);c.height=Math.ceil((h+2*mg)*Q);x.scale(Q,Q);x.translate(mg,mg);x.font=f;setLS()/* 캔버스 크기를 다시 정하면 상태가 지워지므로 다시 적용 */;x.fillStyle=S?S.bg:'#FFFFFF';if(sh){x.shadowColor=sh.c;x.shadowBlur=sh.b*M*Q;x.shadowOffsetX=sh.x*M*Q;x.shadowOffsetY=sh.y*M*Q}/* 그림자 값은 변환 배율을 타지 않아 직접 곱함 */x.beginPath();x.roundRect?x.roundRect(0,0,w,h,rad):x.rect(0,0,w,h);x.fill();x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetX=0;x.shadowOffsetY=0;
 x.fillStyle=S?S.ink:'#2a1418';x.textBaseline='middle';lines.forEach((l,i)=>emoDraw(x,onlyE?l.trim():l,px,top+lh*i+lh/2,f,ef));
 const tx=new THREE.CanvasTexture(c);tx.generateMipmaps=false;tx.minFilter=THREE.LinearFilter/* 12/12: 축소용 흐림 단계(밉맵) 끔 — 글자가 뭉개져 얇아 보이던 원인 */;const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthTest:false}));
 sprite.userData.pad=[mg/(w+2*mg),mg/(h+2*mg)];sprite.scale.set((w+2*mg)/96,(h+2*mg)/96,1)/* QA86 · 12/12: 캔버스 1px 의 월드 크기는 고정(= 예전 기준 글자 24px 에서의 .8/(24×3.2)). 글자 크기를 fs 로 나누던 방식은 토큰 글자 크기를 바꿔도 화면 글자 크기가 그대로였음 */;sprite.renderOrder=11;return sprite;
}
function emoSplit(s){const r=[];for(const ch of String(s)){const e=/[\p{Extended_Pictographic}\p{Emoji_Modifier}\u200D\uFE0F]/u.test(ch);const L=r[r.length-1];if(L&&L.e===e)L.t+=ch;else r.push({t:ch,e})}return r}
function emoW(x,s,f,ef){let w=0;emoSplit(s).forEach(p=>{x.font=p.e?ef:f;w+=x.measureText(p.t).width});x.font=f;return w}
function emoDraw(x,s,X,Y,f,ef){emoSplit(s).forEach(p=>{x.font=p.e?ef:f;x.fillText(p.t,X,Y);X+=x.measureText(p.t).width});x.font=f}
const BUB_MAX=120;
function qaLine(t){t=String(t||'').replace(/\s+/g,' ').trim();if(t.length<=BUB_MAX)return t;const sen=t.match(/[^.!?…。]+[.!?…。]*["”’」』)\]]*\s*|[.!?…。]+\s*/g)||[t];let out='';for(const x of sen){if((out+x).trim().length>BUB_MAX)break;out+=x}out=out.trim();if(out)return out;let k=t.lastIndexOf(' ',BUB_MAX-1);if(k<BUB_MAX*.6)k=BUB_MAX-1;return t.slice(0,k).trim()+'…'}
function bubMotion(){if(bubMotion.c)return bubMotion.c;let cs=null;try{cs=getComputedStyle(document.documentElement)}catch(e){}const g=(k,d)=>{const v=cs&&cs.getPropertyValue(k).trim();return v||d},ms=v=>{const n=parseFloat(v);return /ms$/.test(v)?n:/s$/.test(v)?n*1000:n},bz=v=>{const m=String(v).match(/cubic-bezier\(([^)]+)\)/);const [x1,y1,x2,y2]=m?m[1].split(',').map(parseFloat):[0,0,1,1];const B=(t,a,b)=>3*a*t*(1-t)*(1-t)+3*b*t*t*(1-t)+t*t*t;return x=>{if(x<=0)return 0;if(x>=1)return 1;let lo=0,hi=1,t=x;for(let i=0;i<20;i++){t=(lo+hi)/2;if(B(t,x1,x2)<x)lo=t;else hi=t}return B(t,y1,y2)}};let rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}return bubMotion.c={rm,inD:ms(g('--motion-bubble-in-duration','200ms')),inE:bz(g('--motion-bubble-in-easing','cubic-bezier(0,0,.2,1)')),inS:parseFloat(g('--motion-bubble-in-scale','.96')),outD:ms(g('--motion-bubble-out-duration','150ms')),outE:bz(g('--motion-bubble-out-easing','cubic-bezier(.4,0,1,1)')),outS:parseFloat(g('--motion-bubble-out-scale','.98'))}}
function bubOut(c,s){/* 퇴장: 투명도 1→0 · 크기 1→.98, 끝나면 떼어냄 */if(!c||!s)return 0;const u=c.userData;if(u.b===s){u.b=null;u.bt=0}const M_=bubMotion();if(M_.rm||!s.parent){c.remove(s);return 0}if(!s.userData.dying)s.userData.dying=performance.now();setTimeout(()=>{if(s.parent)s.parent.remove(s)},M_.outD+20);return M_.outD}
function npcLive(text,duration){let live=$('npcSpeech');if(!live){live=document.createElement('div');live.id='npcSpeech';live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.style.cssText='position:fixed;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:pre-wrap';document.body.appendChild(live)}live.textContent=text;setTimeout(()=>{if(live.textContent===text)live.textContent=''},duration*1000+400)}
function sayB(c,t,dur=5){dur=Math.max(1,Math.min(dur,20));const v=qaLine(noEmo(txT(t)));if(!v)return;const u=c.userData;{/* 칸반 91: 대화 중에는 한 번에 한 사람만 말함 — 나 ↔ 대화 상대 중 새로 말하는 쪽이 나오면 상대 말풍선은 닫고, 주변 NPC 의 혼잣말은 대화 동안 쉼(다른 실제 유저는 그대로) */const ses=typeof ACTOR_SESSION!=='undefined'&&ACTOR_SESSION,tg=ses&&ses.target;if(tg&&!u.remote){if(c!==me&&c!==tg&&u.npc)return;const other=c===me?tg:c===tg?me:null;if(other&&other.userData.b)sayB.wait=bubOut(other,other.userData.b)/* 앞 사람 말풍선이 다 사라진 뒤 등장 */}}qa481One(c);{const ses_=typeof ACTOR_SESSION!=='undefined'&&ACTOR_SESSION;if(ses_&&!u.remote&&(c===me||c===ses_.target))npcLive((c===me?'나':(u.displayName||''))+': '+v,dur)}if(u.b)c.remove(u.b);const s=bubble(v);s.userData.born=performance.now()+(sayB.wait||0);sayB.wait=0;qa78Bubble(c,s);c.add(s);u.b=s;u.bt=dur;setTimeout(()=>{if(u.b===s)bubOut(c,s)},dur*1000+400)}
function sayX(c,t,dur=5){/* QA240: 이모지 그대로 보이는 말풍선 · 12/12: 120자 */const u=c.userData;qa481One(c);if(u.b)c.remove(u.b);const s=bubble(qaLine(String(t)));qa78Bubble(c,s);c.add(s);u.b=s;u.bt=dur;setTimeout(()=>{if(u.b===s){c.remove(s);u.b=null}},dur*1000+400)}
Object.assign(LOOK,{'오딜':{skin:SK.lt,hair:0x8a7f78,hs:'bob',coat:0x6a4a52,open:0,scarf:0xd9c9a0,skirt:0x3a3034,legs:0x2a2624,shoe:0x1c1c1e,ear:1}});
CHARINFO['오딜']='상영관 다섯째 줄, 늘 같은 자리예요. 로켓 속 두 눈과 함께 보거든요.';
function beep(){CinemaAudio.effect('punch')}
function qa13PunchPoint(){return {x:340/420*100,y:(66.0361-1.54)/250*100}}
function qa13Punch(w){const p=qa13PunchPoint();w.dataset.punched='true';
 try{w.animate([{transform:'none'},{transform:'translateY(4px)'},{transform:'none'}],{duration:220})}catch(e){}beep();return p}
function qa358Lift(o){return Object.assign(o,winterWardrobe(o))}
const USER_LOOK50=Array.from({length:50},(_,i)=>{
 const cols=[0xbe9a6b,0x777a48,0x813b43,0x78929e,0xac5738,0x573521,0x393638,0xb39745,0x79566c,0x8a9b84];
 const patterns=['check','hound','tartan','window','cord','winterHerring','tweed','stripe','check','tweed'];
 const hairs=['bob','short','wavy','curly','sidebang','pomp','flip','slick','fullbang','wavy'/* 12/22: 아프로 제거 */,'lowbun','curtainbang','pony']/* QA160 */,hats=[null,'flat','cloche','beret','fedora'];
 const p=i%10,f=(i/10)|0,c=cols[p];
 return (typeof qa358Lift==='function'?qa358Lift:o=>o)({skin:[SK.lt,SK.md,SK.tn,SK.dk,SK.lt][f],hair:[0x5a3a26,0x2e201c,0x6b4632,0x2b2526,0x81533c][f],
   hs:hairs[(i*7+f)%hairs.length],coat:c,pat:[patterns[p],c,0x2c2420],shirt:[0xf1e8d4,0xe6d3b2,0xd6d6ce][p%3],
   pants:[0x493e32,0x353a3c,0x5b4e42,0x454038,0x3b3835][p%5],
   ...(hats[f]?{hat:hats[f],hatc:c}:{}),...(p%4===0?{scarf:0xe3c19e}:{})});
});
function qaGuestName(name){return String(name||'관객').replace(/\s+/g,' ').trim().slice(0,14).normalize('NFC')}
function qaUserLook(name='관객'){const identity=qaGuestName(name),avatarId=hash('cine-guest-v1:'+identity)%USER_LOOK50.length;return {...USER_LOOK50[avatarId],avatarId}}
const RAND_FILMS='대부|1972;쇼생크 탈출|1994;타이타닉|1997;포레스트 검프|1994;시네마 천국|1988;펄프 픽션|1994;바람과 함께 사라지다|1939;로마의 휴일|1953;카사블랑카|1942;죽은 시인의 사회|1989;사운드 오브 뮤직|1965;인생은 아름다워|1997;티파니에서 아침을|1961;레옹|1994;백 투 더 퓨처|1985;스타워즈|1977;매트릭스|1999;양들의 침묵|1991;사랑은 비를 타고|1952;모던 타임즈|1936;비포 선라이즈|1995;트루먼 쇼|1998;굿 윌 헌팅|1997;7인의 사무라이|1954;사이코|1960;시민 케인|1941;파이트 클럽|1999;뻐꾸기 둥지 위로 날아간 새|1975;중경삼림|1994;2001: 스페이스 오디세이|1968;샤이닝|1980;좋은 친구들|1990;세븐|1995;석양의 무법자|1966;택시 드라이버|1976;블레이드 러너|1982;지옥의 묵시록|1979;현기증|1958;12인의 성난 사람들|1957;시티 라이트|1931;아마데우스|1984;네 멋대로 해라|1960;400번의 구타|1959;샤레이드|1963;이창|1954;오즈의 마법사|1939;졸업|1967;벤허|1959;아라비아의 로렌스|1962;쉘부르의 우산|1964;쥴 앤 짐|1962;파리, 텍사스|1984;위대한 독재자|1940;뜨거운 것이 좋아|1959;닥터 지바고|1965;해리가 샐리를 만났을 때|1989;사랑과 영혼|1990;노팅 힐|1999;로미오와 줄리엣|1968;웨스트 사이드 스토리|1961;애니 홀|1977;달콤한 인생|1960;8과 1/2|1963;동경 이야기|1953;자전거 도둑|1948;라쇼몽|1950;제7의 봉인|1957;페르소나|1966;베를린 천사의 시|1987;마지막 황제|1987;패왕별희|1993;아비정전|1990;해피 투게더|1997;트레인스포팅|1996;세 가지 색: 블루|1993;세 가지 색: 레드|1994;그랑 블루|1988;전망 좋은 방|1985;모리스|1987;경멸|1963;미치광이 피에로|1965;5시부터 7시까지의 클레오|1962;히로시마 내 사랑|1959;천국의 아이들|1945;메트로폴리스|1927;칼리가리 박사의 밀실|1920;미남 세르주|1958;사형대의 엘리베이터|1958;피아니스트를 쏴라|1960;착한 여자들|1960;롤라|1961;파리는 우리의 것|1961;지난해 마리앙바드에서|1961;여자는 여자다|1961;뮤리엘|1963;알파빌|1965;남성, 여성|1966;로슈포르의 숙녀들|1967;수집가|1967;훔친 키스|1968;모드 집에서의 하룻밤|1969;모르는 여인의 편지|1948;이브의 모든 것|1950;태양은 가득히|1960;한밤의 카우보이|1969;영혼의 줄리에타|1965;부르주아의 은밀한 매력|1972;천국보다 낯선|1984;내 어머니의 모든 것|1999;그녀에 대해 알고 있는 두세 가지 것들|1967;악마에 대한 동정|1968;할 수 있는 자가 구하라|1980;카르멘이라는 이름|1983;마리아에게 경배를|1985;누벨바그|1990;몽소 빵집의 소녀|1963;수잔느의 경력|1963;클레르의 무릎|1970;오후의 연정|1972;갈루아인 페르스발|1978;비행사의 아내|1981;아름다운 결혼|1982;해변의 폴린|1983;보름달이 뜨는 밤|1984;녹색 광선|1986;레네트와 미라벨의 네 가지 모험|1987;내 여자친구의 남자친구|1987;봄 이야기|1990;겨울 이야기|1992;나무, 시장, 메디아테크|1993;파리의 랑데부|1995;여름 이야기|1996;가을 이야기|1998'.split(';').filter((x,i)=>+x.split('|')[1]<1990&&![69,71,81,90,91,116,126].includes(i+1)/* 12/25 16:42 서인님: 이 번호(영화 카드 번호와 같은 순서)는 랜덤 이름에서 제외 */).map(x=>{const [t0,y]=x.split('|'),t=t0.replace(': ',' ')/* '세 가지 색 블루'처럼 쌍점 빼서 9자 안에 */,yy="'"+y.slice(2),c9=t.length>9?t.slice(0,8).trimEnd()+'…':t,cut=t.length>14?t.slice(0,13).trimEnd()+'…':t/* QA412: 최대 14자(넘으면 13자 + …) */,Y=(window.QA399Y=window.QA399Y||{});Y[t.length>9?c9+yy:t+' '+yy]=cut/* QA399: 예전 연도 붙은 이름 → 새 이름 */;if(c9!==cut)Y[c9]=cut/* QA412: 9자로 잘렸던 이름 → 전체 제목 */;return cut}).filter(n=>!n.endsWith('…')&&n.length<=10)/* 321(12/16 09:57 서인님 「…이 생기는 긴 제목은 빼고 최대 14글자」) → 322(서인님 「이름표에 10자만 들어가게」): 10자 이하만 */;
var HCH={};
function hallChan(hid){const H=HALLN[hid];if(!H)return;HCH[hid]=HCH[hid]||1;if(H.seats.every(q=>q.taken)){HCH[hid]++;H.seats.forEach(q=>{const c=q.taken;if(c&&c!==me){q.taken=null;if(c.userData){c.visible=false;c.userData.seat=null}}});toast(`${hallCfg(hid).name}이 가득 차서 채널 ${HCH[hid]}로 입장했어요`);paintSeats()}}
let toastT;
const BGM={on:store.get('aic.bgm')!==0,ctx:null,g:null,t:0,bar:0,timer:null,
 bars:[[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],[60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72],[57,60,64,67,72],[50,57,62,66,72],[55,59,62,67,71],[55,58,64,67,73],[53,57,62,69,74],[53,56,62,65,71],[52,55,60,67,72],[52,53,57,60,65],[50,53,57,60,65],[43,50,55,59,65],[48,52,55,60,64],[48,55,58,60,64],[41,53,57,60,64],[42,48,57,60,63],[44,53,59,60,62],[43,53,55,59,62],[43,52,55,60,64],[43,50,55,60,65],[43,50,55,59,65],[43,51,57,60,66],[43,52,55,60,67],[43,50,55,60,65],[43,50,55,59,65],[36,48,55,58,64]],
 init(){if(this.ctx)return;const C_=window.AudioContext||window.webkitAudioContext;if(!C_)return;const c=this.ctx=new C_();this.g=c.createGain();this.g.gain.value=0;
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800;const cv=c.createConvolver(),L=c.sampleRate*2.6,b=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3)}cv.buffer=b;
  const wet=c.createGain();wet.gain.value=.28;this.dry=c.createGain();this.dry.connect(lp);this.dry.connect(cv);cv.connect(wet);wet.connect(lp);lp.connect(this.g);this.g.connect(c.destination);this.t=c.currentTime+.2},
 note(m,t,d,v){const c=this.ctx,f=440*Math.pow(2,(m-69)/12);[[1,v],[2,v*.28],[3,v*.08]].forEach(([h,a])=>{const o=c.createOscillator(),e=c.createGain();o.type='sine';o.frequency.value=f*h;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(a,t+.012);e.gain.exponentialRampToValueAtTime(a*.35,t+.35);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e);e.connect(this.dry);o.start(t);o.stop(t+d+.05)})},
 /* 로비 재즈(11/9): 스윙 워킹 베이스 + 찰스턴 컴핑 + 가끔 멜로디 + 브러시 라이드 */
 ride(t,v){const c=this.ctx;if(!this.nb){const L=c.sampleRate,b=c.createBuffer(1,L,c.sampleRate),d=b.getChannelData(0);for(let k=0;k<L;k++)d[k]=Math.random()*2-1;this.nb=b}const s=c.createBufferSource();s.buffer=this.nb;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=7000;const e=c.createGain();e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.0001,t+.12);s.connect(f);f.connect(e);e.connect(this.g);s.start(t,Math.random()*.8);s.stop(t+.14)},
 sched(){const c=this.ctx;if(!c)return;const B=60/92,SW=B*.66;while(this.t<c.currentTime+1.4){const ch=this.bars[this.bar%this.bars.length],nx=this.bars[(this.bar+1)%this.bars.length],t=this.t;let r=ch[0];while(r>45)r-=12;let nr=nx[0];while(nr>45)nr-=12;
  const walk=[r,r+(ch[1]-ch[0]),r+(ch[2]-ch[0]),nr+(nr>r?-1:1)];walk.forEach((n,k)=>this.note(n,t+k*B,B*.95,.07));
  const vo=ch.slice(1,4);[[1+.66,.022],[3,.02]].forEach(([b,v])=>vo.forEach(n=>this.note(n,t+b*B,B*.55,v)));if(this.bar%2===0)vo.forEach(n=>this.note(n,t,B*.9,.018));
  for(let k=0;k<4;k++){this.ride(t+k*B,k%2?.018:.012);if(k%2)this.ride(t+k*B+SW,.008)}
  if(Math.random()<.7){const pool=ch.slice(2).map(n=>n+12);let bt=Math.random()<.5?0:.66;for(let q=0;q<3;q++){if(Math.random()<.65)this.note(pool[(Math.random()*pool.length)|0],t+(q+bt)*B,B*.8,.03);bt=Math.random()<.5?0:.66}}
  this.t+=4*B;this.bar++}},
 vol(){if(!this.ctx)return;const sp=me&&me.userData.seat,cine=sp&&sp.kind==='cine',z=me?curZone(me):'L0',tree=!!(window.QA_TREE_ON||window.QA304ON||window.QA_TREE_STOPPING),target=!this.on||cine||tree||z==='B'||z[0]==='H'||(typeof space==='number'&&space>0)?0:.22;/* 지하 아지트(B)에서는 로비 음악 끔 · QA-carol: 점등식 동안 로비 BGM 덕킹 */if(z==='B'||z[0]==='H'||(typeof space==='number'&&space>0)){this.g.gain.cancelScheduledValues(this.ctx.currentTime);this.g.gain.setValueAtTime(0,this.ctx.currentTime)}else this.g.gain.setTargetAtTime(target,this.ctx.currentTime,.8)},
 start(){this.init();if(!this.ctx)return;if(this.ctx.state==='suspended')this.ctx.resume();if(!this.timer)this.timer=setInterval(()=>{this.sched();this.vol()},400);this.sched();this.vol()},
 btn(){const b=$('bgmb');if(b){b.innerHTML=lucide(this.on?'music':'musicoff',18);b.title=this.on?'배경음악 끄기':'배경음악 켜기';b.classList.toggle('off',!this.on)}}};
const EMO=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{2604}\u{2606}-\u{2714}\u{2716}-\u{27BF}\u{2B50}\u{2B06}\u{1F1E6}-\u{1F1FF}][️‍\u{1F3FB}-\u{1F3FF}]*(?:‍[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]️?)*\s?/gu,noEmo=t=>String(t).replace(EMO,'').replace(/\s{2,}/g,' ').trim();
function cineToastEmoji(t){const R=[[/찜/,'🕶️']/* 12/22 06:00 서인님 */,[/가방|넣었|담았/,'👜'],[/선물|답례|건넸|건넨/,'🎁'],[/사진|찍/,'📷'],[/티켓|입장|펀칭|관람권/,'🎟️'],[/잠겨|잠긴|열쇠|비밀문/,'🔒'],[/수첩|적었|메모/,'📒'],[/호감|친분|친구/,'💗'],[/꽃/,'💐'],[/정답|축하|완료|획득/,'🎉'],[/주문|먹|마셨|간식|커피/,'☕'],[/영상|상영|영화/,'🎬'],[/소리|음악/,'🎵'],[/미션|퀴즈/,'🧩'],[/좌석|앉/,'💺'],[/공유|링크|복사/,'🔗'],[/저장|불러/,'💾'],[/없어요|못|안 돼|다시|실패|아직/,'💡']];for(const [re,e] of R)if(re.test(t))return e;return '💬'}
function cineToastKind(t){const s=String(t||'');/* 12/22 04:15 서인님 「획득 · 아이템 알림은 확인 후 X 로 꺼야 꺼지게」: 자동으로 사라지지 않고 X 로만 닫힘 */if(/가방|수첩 「|수첩에|수집함|획득|얻었|받았어요|선물했|선물을 받|찜해|찜한|카드를|카드예요|모은|샀어요|구매했|넣었어요|담았어요|발견했어요/.test(s)&&!/가까운 빈 바닥/.test(s))return {kind:'sticky',close:true,ms:0};const tv=n=>{try{const v=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n));return isFinite(v)&&v>0?v:null}catch(e){return null}};/* 165 재수정(GPT 7699907603 ④): 저장 지속성 경고 · 멈춤도 필수 조치(자동 닫힘 없음) */if(/저장에 실패|저장 권한이 만료|저장하지 못|서버에 저장하지|저장 공간이 부족|이 브라우저에만 저장|이 접속 동안만 보관|기록이 사라질 수|화면이 멈췄어요/.test(s))return {kind:'sticky',close:true,ms:0};/* 165 재수정 ③: 단계가 바뀌는 중요한 진행 안내는 확인용(친분 +1 같은 단순 반복은 일반) */if(/새 미션|수첩에 적었|수첩에 넣었|가방에 넣었|단서|전할 말을 들었|가까워졌|초대장 지급|초대장을 (확인|가방)|문이 열|정답!|이미 쓰는 아이디|선물을 받지 못|다시 시도해 주세요|화면을 다시 불러오는/.test(s))return {kind:'confirm',close:true,ms:tv('--ds-dim-motion-notice-toast-confirm-duration')||10000};return {kind:'normal',close:false,ms:tv('--ds-dim-motion-notice-toast-duration')||5000}}
const CINE_TOAST_SHORT=/가까운 빈 바닥을 눌러/;
function cineToastNext(){const q=toast._q||[];const busy=!!(window.QA_TREE_ON||document.querySelector('dialog[open]'));for(let i=q.length-1;i>=0;i--){if(cineToastKind(q[i][0]).kind==='normal'&&(busy||Date.now()-q[i][2]>4000))q.splice(i,1)}if(!q.length)return;if(busy){window.cineToastWake&&cineToastWake();return}/* 필수(닫힘 없음)는 맨 뒤 — 뒤에 온 확인용 · 일반을 계속 막지 않게 */let i=q.findIndex(x=>cineToastKind(x[0]).kind!=='sticky');if(i<0)i=0;const n=q.splice(i,1)[0];toast._drain=true;try{toast(n[0],n[1])}finally{toast._drain=false}}
function toast(t,ms){const K_=cineToastKind(t);if(K_.kind!=='normal'||typeof ms!=='number'||!CINE_TOAST_SHORT.test(String(t)))ms=K_.ms;/* 165 재수정 ①(GPT 7699907603): 대기열 — 일반만 4초 지나면 버림. 확인용 · 필수는 유효한 동안 보존(같은 글자 중복 제거)하고 모달 · 점등식이 끝난 뒤 보여 줌. 필수(닫힘 없음)가 떠 있어도 새 확인용 · 필수는 앞에 보여 주고 필수는 뒤로 미룸 */{const q=toast._q||(toast._q=[]),ce=document.getElementById('toast'),busy=!!(window.QA_TREE_ON||document.querySelector('dialog[open]'));if(window.QA_TREE_ON&&K_.kind==='normal')return/* QA33: 점등식 중 일반 알림 없음 */;
  if(!toast._drain){if(toast._cur===t&&ce&&!ce.hidden)return;if(q.some(x=>x[0]===t))return}
  const showing=ce&&!ce.hidden&&ce.style.opacity!=='0'&&toast._cur&&toast._cur!==t;
  if(!toast._drain&&(showing||(busy&&K_.kind!=='normal'))){if(showing&&toast._curKind==='sticky'&&K_.kind!=='normal'&&!busy){q.unshift([toast._cur,0,Date.now()])}else{q.push([t,ms,Date.now()]);if(busy&&window.cineToastWake)cineToastWake();return}}
  toast._cur=t;toast._curKind=K_.kind}t=noEmo(t);const emo=cineToastEmoji(t);const e=$('toast');if(e.classList.contains('cine-notice-toast')){/* 153 B안: 이모지 · 글자 독립 요소(간격 8 = 마스터 gap, 공백 문자 없음), 폭은 마스터 min160/max416 Hug — QA34 독바 폭 맞춤 삭제 */e.style.width='';e.style.maxWidth='';const em=document.createElement('span');em.className='cine-notice-toast__emoji';em.setAttribute('aria-hidden','true');if(emo==='🕶️')em.innerHTML='<svg viewBox="0 0 28 20" width="24" height="17" aria-hidden="true"><path d="M2 5.2 0.8 3.6M26 5.2l1.2-1.6M12.2 7.4c1.1-.9 2.5-.9 3.6 0" fill="none" stroke="#8f1f33" stroke-width="1.7" stroke-linecap="round"/><path d="M7.2 17.4C3.4 14.6 1.4 12 1.4 8.9c0-2.5 1.7-4.2 3.6-4.2 1.1 0 1.8.5 2.2 1.3.4-.8 1.1-1.3 2.2-1.3 1.9 0 3.6 1.7 3.6 4.2 0 3.1-2 5.7-5.8 8.5ZM20.8 17.4C17 14.6 15 12 15 8.9c0-2.5 1.7-4.2 3.6-4.2 1.1 0 1.8.5 2.2 1.3.4-.8 1.1-1.3 2.2-1.3 1.9 0 3.6 1.7 3.6 4.2 0 3.1-2 5.7-5.8 8.5Z" fill="#c2273f" stroke="#8f1f33" stroke-width="1.2"/><path d="M4 8.6c.1-1 .6-1.6 1.3-1.8M17.6 8.6c.1-1 .6-1.6 1.3-1.8" fill="none" stroke="#ffd9de" stroke-width="1.1" stroke-linecap="round"/></svg>'/* 12/25 18:17 서인님: 찜 알림 = 하트 선글라스 */;else em.textContent=emo;const msg=document.createElement('span');msg.className='cine-notice-toast__text';msg.textContent=t;e.replaceChildren(em,msg);if(K_.close){const x=document.createElement('button');x.type='button';x.className='cine-notice-toast__close';x.setAttribute('aria-label','알림 닫기');x.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';['pointerdown','pointerup','touchstart','touchend','mousedown'].forEach(ev=>x.addEventListener(ev,z=>z.stopPropagation()));x.addEventListener('click',z=>{z.stopPropagation();z.preventDefault();toast._hide&&toast._hide()});e.append(x)}e.dataset.toastKind=K_.kind}else{try{const a=$('act'),w=a&&a.offsetWidth;e.style.width=w>100?w+'px':'';e.style.maxWidth='none'}catch(x){}/* QA34: 하단 네비와 같은 가로 길이 */e.textContent=emo+' '+t}e.hidden=false;e.style.opacity=1;clearTimeout(toastT);const g_=toast._gen=(toast._gen||0)+1/* 165: 앞 알림의 늦은 숨김(300ms 뒤)이 새 알림을 숨기지 않게 */;const hide_=()=>{if(toast._gen!==g_)return;clearTimeout(toastT);toast._tm=null;toast._hide=null;e.style.opacity=0;setTimeout(()=>{if(toast._gen!==g_)return;e.hidden=true;toast._cur=null;toast._curKind=null;cineToastNext()},300)};toast._hide=hide_;
 /* 165: 시간은 완전히 보인 뒤부터(fade 300 뒤), 필수 조치는 자동 닫힘 없음, 확인용은 마우스 올림 · 포커스 · 터치 중 멈췄다가 남은 시간 재개 */
 if(K_.kind==='sticky'){toastT=0;toast._tm=null}else{const tm={left:ms+300,at:0,run(){this.at=Date.now();clearTimeout(toastT);toastT=setTimeout(hide_,this.left)},pause(){if(!this.at)return;clearTimeout(toastT);this.left=Math.max(0,this.left-(Date.now()-this.at));this.at=0}};toast._tm=K_.kind==='confirm'?tm:null;tm.run()}
 if(!e._t165){e._t165=1;const P=()=>{toast._tm&&toast._tm.pause()},Rn=()=>{toast._tm&&!toast._tm.at&&toast._tm.run()};e.addEventListener('pointerenter',P);e.addEventListener('pointerleave',Rn);e.addEventListener('focusin',P);e.addEventListener('focusout',Rn);e.addEventListener('touchstart',P,{passive:true});e.addEventListener('touchend',()=>setTimeout(Rn,1500),{passive:true})}}
const PORN='<svg class="porn" viewBox="0 0 190 22" aria-hidden="true" fill="none" stroke="#983e49" stroke-width="1.3" stroke-linecap="round"><path d="M95 11c-6-9-16-9-17-1 0 5 6 6 8 2M95 11c6-9 16-9 17-1 0 5-6 6-8 2M78 10c-10-5-22 5-34 2-6-1-9-5-14-5-6 0-8 4-6 7 2 2 6 1 6-2M112 10c10-5 22 5 34 2 6-1 9-5 14-5 6 0 8 4 6 7-2 2-6 1-6-2"/><circle cx="95" cy="15" r="2.2"/><circle cx="66" cy="10" r="1.6"/><circle cx="124" cy="10" r="1.6"/></svg>';
let PLEG=0;
function panel(html,formCase){html=html.replace(/<h3>([^<]*)<\/h3>/,(m,t)=>'<h3>'+t.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u,'')+'</h3>');html=html.replace(/>([^<>]+)</g,(m,t)=>'>'+t.replace(EMO,'')+'<').replace(/(placeholder|title)="([^"]*)"/g,(m,a,v)=>a+'="'+v.replace(EMO,'')+'"');const p=$('pn');p.hidden=false;p.classList.toggle('leg',!!PLEG);delete p.dataset.cinePanelForm;if(!PLEG&&formCase&&window.UI545&&window.CinePanelForm?.render(p,html,formCase)){p.onclick=e=>{if(e.target===p)closePanel()};return}if(PLEG){p.innerHTML='<div class="pbox"><button class="x" data-a="close">✕</button>'+html+'</div>';p.onclick=e=>{if(e.target===p)closePanel()};return}/* 피그마 패널 가이드: 이중 레터프레스 테두리 + 장식 헤더(오너먼트·제목·괘선) */let ttl='';html=html.replace(/^\s*<h3>([^<]*)<\/h3>/,(m,t)=>{ttl=t;return ''});
 p.innerHTML='<div class="pbox"><div class="pin"><div class="phd">'+PORN+'<h3>'+ttl+'</h3><i class="prule"></i><button class="x" data-a="close" aria-label="닫기"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>'+html+'</div></div>';p.onclick=e=>{if(e.target===p)closePanel()}}
const closePanel=()=>{try{window.CinePovQuiz&&CinePovQuiz.close()}catch(e){}/* 71: 공통 POV 퀴즈도 같이 닫힘 */try{const m=window.UI545?.modal;if(m?.element?.querySelector('.vc-booth')&&m.element.open)m.close()}catch(e){}$('pn').hidden=true;delete $('pn').dataset.cinePanelForm;$('pn').innerHTML='';if(window.lpaRevert)window.lpaRevert()/* QA74: 저장하지 않은 로비 미리보기는 닫을 때 되돌림 */};
const TCPAL={1:['#f5bcd8','#f5bcd8'],2:['#f5bcd8','#f5bcd8']};
const tcNo=n=>String(n||'').replace(/\D/g,'').padStart(6,'0').slice(-6);
function tc3({tag='div',attrs='',hall=1,hn,title,no,act,punched=false,punchX=50,punchY=45,cls='',date=0}){const ds=date?(d=>d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0'))(new Date(date*1000)):''/* QA284: 발매 날짜 도장 */;const [paper,stubc]=TCPAL[hall]||TCPAL[1];return `<${tag} class="tc3 ${cls}" data-punched="${punched}" style="--c:${paper};--sc:${stubc}"${attrs}><i class="tc3-f1"></i><i class="tc3-f2"></i><div class="tc3-face"><div class="tc3-brand">Ciné Rendez-vous</div><div class="tc3-hn">★ ${hn} ★</div><div class="tc3-ti">${esc(title)}</div></div><div class="tc3-stub"><span class="tc3-no">${no}</span><span class="tc3-act">${act}</span>${ds?`<div class="tc3-stamp"><b>${ds}</b><span>CINÉ RENDEZ-VOUS</span></div>`:''}</div></${tag}>`}
const tcHTML=(t,b=1)=>{const now=nowS(),can=t.end>now,on=b&&can;return `<div class="tcw">${tc3({hall:t.hall,hn:t.hn,title:t.title,no:tcNo(t.no),act:can?(b?'':'자유석'):(t.punched?'관람 완료':'기간 만료'),punched:t.punched,punchX:t.punchX||50,punchY:t.punchY||45,cls:can?'':'ex',date:t.start||0,visitorNo:t.visitorNo,month:t.month,day:t.day,purchasedAt:t.purchasedAt,punch:t.punch})}${on?`<button type="button" class="qa88-buy" data-a="enter" data-id="${t.id}">입장하기</button>`:''}</div>`}/* QA93: 주 버튼은 티켓 아래 */;
const bkHTML=(hl,sc)=>{const t=TK.find(k=>k.hall===hl.id);if(t)return tcHTML(t);return `<div class="tcw">${tc3({hall:hl.id,hn:hl.name,title:sc.film.title,no:'ENTRÉE',act:''})}<button type="button" class="qa88-buy" data-a="buy" data-s="${sc.id}">구매하기</button></div>`}/* QA88: 티켓 안 버튼 대신 아래 큰 버튼(초대장 버튼과 같은 모양) */;
const SC={};
PANELS.booth=({booth(){let h='<h3>🎫 매표소</h3><p class="sub">관을 선택하면 티켓이 바로 발급돼요 · 상영 시간 없이 좌석에 앉으면 바로 시작 · 보유 '+TK.length+'/'+CFG.MAX_TICKETS+'장</p>';
  CFG.HALLS.forEach(hl=>{if(CLOSEDH.has(hl.id))return/* QA22: 매표소엔 상영 중인 관만 */;const sc=hallSC(hl);SC[sc.id]=sc;const own=TK.some(k=>k.hall===hl.id);h+=bkHTML(hl,sc)});
  panel(h)}}).booth;
A.buy=({buy:async d=>{const s=SC[d.s];if(!s||!me)return;/* QA170: 매표소 창을 닫지 않고 광고 뒤 같은 티켓에서 이어서 펀칭 */const ok=await AdService.show({kind:'ticket',label:`${s.hall.name} 「${s.film.title}」 티켓 1장`});if(!ok){toast('광고를 끝까지 봐야 티켓을 받을 수 있어요');return}
  if(window.QA342&&QA342.full())return;const r=API.buyTicket(s);refTK();if(r.err){toast(r.err);return}if(window.QA342&&QA342.locked())toast('티켓은 손에 들었어요');paintSeats();/* QA17: 펀칭 전 완료 알림 문구 제거 */
  /* 12/11 칸반 24: 구매하기 → '지금 입장할까요?' 얼럿 → 지금 입장하기(오버레이 위 펀칭 → 걸어서 입장) / 나중에하기(펀칭 없이 가방 보관) */
  if(window.QA338&&window.UI545&&document.documentElement.classList.contains('ui545')){const tk=r.ok;/* 매표소 창(dialog top layer)이 얼럿을 가리지 않게 먼저 닫는다 */closePanel();try{const m=window.UI545.modal;if(m.element&&m.element.querySelector('.vc-booth'))m.close('close',true)}catch(e){}/* 12/13 #9 7658645100: 발권 직후 = 공통 오브제 오버레이(티켓 그림 + 하단 문구 + 2 CTA). 같은 tk 를 단일 렌더러에 넘김, 「나중에」는 가방 보관 알림 · 「입장하기」는 기존 qa24Enter */try{const inv=window.UI545&&UI545.inv;if(inv&&inv.overlay&&window.cinemaTicketPreview){inv.overlay({t:'ticket',kind:'ticket',title:tk.title},{reward:true,title:'티켓이 준비됐어요.',art:cinemaTicketPreview({title:tk.title,hallId:tk.hall,hall:tk.hn},tk),buttons:[['나중에',()=>toast('가방에 보관했어요')],['구매하기',()=>cine296Go(tk)/* 296(12/16 05:54 서인님): 검표원에게 걸어가 티켓 확인 팝오버 · 12/21 04:22 서인님: 버튼 「입장하기」 → 「구매하기」 */,true]]});return}}catch(e){}QA338.view({pattern:'notice',html:'<div class="tx">지금 입장할까요?</div>',modal:1,btns:[['나중에하기',()=>toast('가방에 보관했어요')],['지금 입장하기',()=>qa24Enter(tk),1]]});return}
  await punchHere(r.ok);API.punch(r.ok.id);refTK();const hid=r.ok.hall;/* QA86: 순간이동 대신 펀칭 후 상영관 문으로 걸어 들어감 */if(me.userData.seat)standUp(me,true);toast(`${s.hall.name}으로 입장합니다`);QA86_JUST=r.ok.id;ENTER_TK=r.ok.id;hallChan(hid);HALLN[hid].entryUntil=performance.now()/1000+4;walkTo(me,HCX[hid],-1.7,'H'+hid,{after:qa142View})}}).buy;
A.enter=({enter:d=>{const tk=TK.find(k=>k.id===d.id);/* 12/11 칸반 24: 미사용 티켓은 어디서 입장하든 오버레이 위에서 펀칭한 뒤 입장 */if(tk&&!tk.punched&&window.UI545&&window.UI545.inv&&document.documentElement.classList.contains('ui545')){qa24Enter(tk);return}if(tk&&!tk.punched&&document.querySelector('#pn:not([hidden]) .tcw [data-id="'+d.id+'"],.vc-modal[open] .vc-booth .tcw [data-id="'+d.id+'"]')){/* QA170: 매표소 창의 이 티켓에 그대로 펀칭한 뒤 입장 */punchHere(tk).then(()=>{API.punch(tk.id);refTK();QA86_JUST=tk.id;enterHall(tk.id)});return}enterHall(d.id)}}).enter;
const ADMIN_SESSION_KEY='aic.admin.authenticated.v1';
let ADM=store.get(ADMIN_SESSION_KEY)===true,ADMD=null;
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function punchHere(tk){return new Promise(res=>{try{PANELS.booth()}catch(e){}const btn=document.querySelector('#pn:not([hidden]) .tcw [data-id="'+tk.id+'"],.vc-modal[open] .vc-booth .tcw [data-id="'+tk.id+'"]'),w=btn&&btn.closest('.tcw');if(!w){showPunch(tk).then(res);return}btn.disabled=true;const un149=cine149Lock(w.closest('dialog,#pn')||w)/* 149: 펀칭 · 가방으로 넣기 동안 매표소 창 잠금 */;
 setTimeout(()=>{const point=qa13Punch(w.querySelector('.tc3'),tk.punch);tk.punch=point;const tickets=API.tickets(),saved=tickets.find(t=>t.id===tk.id);if(saved){saved.punch=point;store.set('aic.tickets',tickets)}/* 칸반 97: 펀칭 자리 v2 를 처음 한 번 저장 */},250);setTimeout(()=>{qa363Stow(w,()=>{un149();closePanel();res()})},1500)})}
function qa363Stow(w,done){/* QA363: 펀칭한 티켓이 가방 쪽으로 작아지며 들어감(0.3초) */let settled=false,timer;const finish=()=>{if(settled)return;settled=true;clearTimeout(timer);done()};try{const r=w.getBoundingClientRect(),b=document.querySelector('#act [data-a="bag"]'),t=b&&b.offsetParent?b.getBoundingClientRect():{left:innerWidth/2-10,top:innerHeight-40,width:20,height:20};const dx=t.left+t.width/2-(r.left+r.width/2),dy=t.top+t.height/2-(r.top+r.height/2);if(matchMedia('(prefers-reduced-motion: reduce)').matches||!w.animate)return finish();const anim=w.animate([{transform:'none',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.12)`,opacity:.2}],{duration:300,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});anim.onfinish=finish;anim.oncancel=finish;timer=setTimeout(finish,600)}catch(e){finish()}}
function showPunch(tk){/* QA16·17: 펀칭 소리만 남기고 서랍·음성 제거 */return new Promise(res=>{const p=$('punch');p.hidden=false;p.innerHTML=`<div class="tkw tkw3" id="ptk">${tc3({hall:tk.hall,hn:tk.hn,title:tk.title,no:tcNo(tk.no),act:'입장하기',visitorNo:tk.visitorNo,month:tk.month,day:tk.day,purchasedAt:tk.purchasedAt})}</div>`;
 setTimeout(()=>{const w=$('ptk');if(!w)return;const point=qa13Punch(w.querySelector('.tc3'),tk.punch);tk.punch=point;
  const tickets=API.tickets(),saved=tickets.find(t=>t.id===tk.id);if(saved){saved.punch=point;store.set('aic.tickets',tickets)}},200);
 setTimeout(()=>{p.hidden=true;p.innerHTML='';res()},1900)})}
let QA24_BUSY=false;
function cine149Lock(el){if(!el)return ()=>{};const L=e=>{e.preventDefault();e.stopImmediatePropagation()},pe=el.style.pointerEvents;el.style.pointerEvents='none';el.setAttribute('aria-busy','true');['cancel','keydown','keyup'].forEach(t=>el.addEventListener(t,L,true));let done=false;return ()=>{if(done)return;done=true;el.style.pointerEvents=pe;el.removeAttribute('aria-busy');['cancel','keydown','keyup'].forEach(t=>el.removeEventListener(t,L,true))}}
async function qa24Enter(tk,opt198){if(!tk||QA24_BUSY)return;QA24_BUSY=true;try{closePanel();try{const m=window.UI545.modal;if(m.element&&m.element.querySelector('.vc-booth'))m.close('close',true)}catch(e){}if(me&&me.userData.seat)standUp(me,true);
  if(!tk.punched){let ov=null,go=null;const chose=new Promise(r=>go=r);/* 사용성 m14: 펀칭 뒤 저절로 닫지 않고 「입장하기」를 눌러 들어감 · 닫으면 입장하지 않음(펀칭은 저장) */try{ov=opt198&&opt198.staff?/* 198(12/14 서인님): 검표원에게 티켓 주기 — 타이틀 「즐거운 관람되세요」만, 영화 제목 본문 없음, 버튼 없이 펀칭 후 자동 입장 */window.UI545.inv.overlay({kind:'ticket',title:tk.title,ticket:tk},{reward:true,title:'즐거운 관람되세요',buttons:[],onClose:()=>go(false)}):window.UI545.inv.overlay({kind:'ticket',title:tk.title,ticket:tk},{buttons:[['입장하기',()=>go(true),true,true]],onClose:()=>go(false)})}catch(e){}
   if(ov&&ov.element){cine149Lock(ov.element)/* 149: 창은 입장 직전 ov.close()로만 닫힘 */;await (window.boxPunchPlay?boxPunchPlay(ov.element,tk)/* 12/26 손으로 펀칭(ticket_play.js) */:new Promise(r=>setTimeout(r,450)));const point=tk.punch&&tk.punch.version===2?tk.punch:CineTicket1965.newPunch();tk.punch=point/* 칸반 97: 펀칭 자리 v2(520×260 기준) */;
    try{const old=ov.element.querySelector('.cine-ticket'),nu=window.cinemaTicketPreview({hall:tk.hn||'',hallId:tk.hall,title:tk.title||''},{...tk,punched:true,punch:point});if(old&&nu){old.replaceWith(nu);if(nu.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)nu.animate([{transform:'none'},{transform:'translateY(4px)'},{transform:'none'}],{duration:220})}}catch(e){}try{beep()}catch(e){}
    /* 182(12/14 서인님): 입장하기 → 펀칭 → 0.5초 뒤 바로 입장(다시 누르지 않음). 그 사이 닫으면 입장 안 함 */var enter=await Promise.race([chose,new Promise(r=>setTimeout(()=>r(true),500))]);try{ov.close()}catch(e){}}
   else await showPunch(tk);
   API.punch(tk.id,tk.punch);refTK();QA86_JUST=tk.id;if(typeof enter!=='undefined'&&enter===false)return}
  enterHall(tk.id)}finally{QA24_BUSY=false}}
let ENTER_TK=null;
let QA17_NOTK=false;
function qa17NoTicket(st){if(st)say(st,'티켓이 없네요. 매표소에서 티켓을 구입해 주세요.',6);QA17_NOTK=true;if(typeof hudUpd==='function')hudUpd()}
function qa17GoBooth(){QA17_NOTK=false;hudUpd();if(!me)return;/* 12/21 06:29 서인님 「매표소 가기 누르면 매표소로」: QA17_BOOTH 는 좌표 객체(userData.act 없음)라 approachObject 가 바로 돌아가 아무 일도 없던 것 → 로비 매표소 클릭 칸(cineStaffTap('booth'))을 찾아 같은 방식으로 걸어가 매표 */const h=INTER.find(o=>o.userData&&o.userData.act&&o.parent&&/cineStaffTap\('booth'/.test(String(o.userData.act.fn))&&o.userData.act.pt&&o.userData.act.pt.zone==='L0');if(h){approachObject(h.userData.act,h);return}const p=globalThis.QA17_BOOTH;if(p)walkTo(me,p.x,p.z,p.zone)}
function qa142View(){if(!me)return;me.rotation.y=Math.PI;camYaw=Math.PI;yawV=0;camPitchT=.24;camDistT=5.6/* QA216: 입장 기본 뷰 = 맨 뒤에서 스크린 전체와 객석이 한눈에(뒷벽에서 멈춤) */}
let selSeat=null,QA86_JUST=null;
function hideSit(){selSeat=null;$('sitbox').hidden=true;paintSeats();hudUpd()}
const QA20={obj:null,follow:null,ft:0};
function qa20Side(zc){if(!me||!zc||zc[0]!=='H'||me.userData.seat)return null;const hid=+zc[1],H=HALLN[hid];if(!H)return null;
 for(const hb of AVATAR_HITS){const a=hb.userData.giftAvatar;if(!a||a===me||!a.userData.remote||!a.visible||curZone(a)!==zc)continue;const i=H.seats.findIndex(s=>Math.abs(s.x-a.position.x)<.4&&Math.abs(s.z-a.position.z)<.4);if(i<0)continue;
  for(const j of[i+1,i-1]){const sj=H.seats[j];if(sj&&Math.floor(j/SEATS_PER_SIDE)===Math.floor(i/SEATS_PER_SIDE)&&!sj.taken)return {hid,seat:sj,name:a.userData.displayName}}}return null}
function qa20Ctx(zc,inH,sp,cine){const X=[],add=(a,t,x)=>X.push(`<button type="button" class="cine-hud-action" data-style="liquid" data-size="medium" data-a="${a}"${x||''}>${t}</button>`)/* 12/11: 액션 버튼은 만들 때부터 공통 부품(HUD / Action) — 옛 #ctxbar button 규칙과 화면용 덮어쓰기는 삭제 */;
 if(me){
  if(window.boxCtx&&boxCtx(add)){}else if(window.QA_TREE_ON||window.QA304ON){add('qa13stop','중단하기',window.QA_TREE_STOPPING?' disabled':'')}
  else if(selSeat&&!$('sitbox').hidden){add('sit',selSeat.label+'번 앉기',' class="ivory"');add('ctxother','다른 자리 앉기');add('sitx','취소')}
  else if(QA20.obj){add('ctxobj',QA20.obj.act.ctx);add('ctxlook','살펴보기')}
  else if(EAT&&!EAT.cancel&&!inH){add('qa341stop','그만 먹기')}
  else if(cine){/* QA26: 좋아요 = 컨텍스트 액션 바의 토글 칩(관람 중·종료 후) · 수 표시 */const fid=typeof QA21!=='undefined'&&(CINE_DONE?QA21.endFilm():QA21.curFilm());/* QA131: '이 영화 좋아요' 칩 삭제(데이터·QA21 기능은 유지 — 마이페이지에서 쓸 수 있음) *//* QA95: 상영관에선 먹기 없음(들고 있기만) *//* QA260: 액션 바에서 상영작 칩 삭제(퀵바에 있음) */}
  else if(!cine){
   if(ORD&&ORD.st==='ready'&&!inH)add('oget','간식받기')/* QA94: 상영관에선 숨김 */;
   const nearSeat=!sp&&NEARSP&&Math.hypot(me.position.x-NEARSP.x,me.position.z-NEARSP.z)<1.8&&!(me.userData.path&&me.userData.path.length);
   if(HELD.length&&!QA115_OFF&&!nearSeat&&!(window.QA255&&QA255.sel)){if(HELD.some(x=>!isFlower(x.k))&&!inH){/* 190(12/14 서인님): 「먹기」 버튼 삭제 — 간식(매대 · 가방)을 누르면 바로 먹음 */}/* QA290: 의자·아이템을 고른 동안에는 손에 든 것 버튼을 숨김 *//* QA219: 상영관에선 퀵바 '간식먹기'로 *//* QA114: 들고 있으면 어디서든 먹기(관람 좌석만 예외 — 앉을 때 묻는 방식) */;/* QA136: 선물하기는 캐릭터를 골랐을 때만(캐릭터 메뉴) */;if(!inH&&!EAT&&!(window.QA342&&QA342.locked()))add('qa286bag','가방에 넣기')/* QA286: 손에 든 것을 가방에 넣기 · QA341: 버리기는 가방에서만 */}
   if(sp&&(sp.kind!=='cine'||!document.body.classList.contains('cineseat'))){/* QA93: 상영 화면을 닫으면 상영관 좌석도 일어나기 *//* QA486: 손 흔들기 삭제 *//* 12/22 05:12 서인님: 테이블이 있는 자리에 앉으면 일어서기 · (간식 있으면) 앉아서 먹기 · (맞은편에 사람이 있으면) 앉아서 대화하기 */if(sp.kind!=='cine'&&sp.__tbl!=null&&!EAT){add('seatStand','일어서기');if(HELD.some(x=>!isFlower(x.k)))add('seatEat','앉아서 먹기');if(window.cineSeatMate&&cineSeatMate(sp))add('seatTalk','앉아서 대화하기')}}
   else if(!sp&&NEARSP&&Math.hypot(me.position.x-NEARSP.x,me.position.z-NEARSP.z)<1.8&&!(me.userData.path&&me.userData.path.length)){add('sitnear','앉기')/* 12/22 05:12 서인님: 의자를 눌렀을 때 「앉아서 먹기」 삭제 */}
   if(QA17_NOTK&&(zc==='L0'||zc==='L1'))add('ctxbooth','매표소 가기')/* QA260: 검표원을 눌렀을 때만 — 다른 걸 누르면 사라짐 */
   if(inH&&!sp){const sd=qa20Side(zc);if(sd)add('ctxside',sd.name+' 옆자리 앉기')/* QA135: 하단 퀵바와 겹치던 상영작 칩 삭제 */}
   /* 12/13 서인님: 십자말풀이는 액션 버튼이 아니라 아지트의 마리와 대화할 때(「도와주기」) — 71(12/12) 버튼 삭제 */
   if(zc==='P'&&window.QA421ROB&&typeof qa305Open==='function'&&!qa305Won())add('qa305open','퍼즐 풀기')/* QA305 · QA421: 영사기사와 이야기한 뒤에만 */
   /* QA413: 아지트 영상 멈춤·재생은 화면·영사기 터치로(버튼 없음) */
   {/* 12/11 칸반 50: 가까운 NPC — 「OO와 대화하기」. 가장 가까운 한 명만, 거리가 바뀌면 이름도 바뀜 */const n50=window.QA50NPC;if(n50&&!ACTOR_SESSION&&!inH&&!(me.userData.path&&me.userData.path.length>3)){const nm=n50.userData.displayName||'',last=nm.charCodeAt(nm.length-1),jong=last>=0xAC00&&last<=0xD7A3?(last-0xAC00)%28!==0:false;add('qa50talk',nm+(jong?'과':'와')+' 대화하기')}}
   if(window.QA306)add('qa306shot','같이 사진 찍기');/* QA338: 사진 찍기는 퀵바 카메라로 *//* QA94: 앉아서도 */;
   if(QA20.follow)add('ctxunfollow','따라가기 멈추기')}}
 {/* 12/21 21:01: 팝오버가 열린 동안 = 선물하기 · 함께 사진찍기만 */const am_=$('actorMenu');if(am_&&ACTOR_SESSION&&(window.ACTOR_CTX||[]).length){X.length=0;ACTOR_CTX.forEach(([k,t])=>add(k,t))}}
 /* QA255: compose selected-object actions before rendering so the same live buttons survive subsequent HUD ticks. */
 if(window.qa255ContextActions)window.qa255ContextActions(X);
 if(window.cineOrderCtx)window.cineOrderCtx(X);/* 칸반 114: 매대 위 내 주문 음식 — [먹기/마시기] [가방에 넣기] */
 let cb=$('ctxbar');if(!cb){cb=document.createElement('div');cb.id='ctxbar';cb.setAttribute('role','toolbar');cb.setAttribute('aria-label','지금 할 수 있는 일');document.body.appendChild(cb)}
 const html=X.join('');if(cb._h!==html){cb.innerHTML=html;cb._h=html;window.UI545?.bindContextActions?.(cb)}
 const hide=!X.length||(!!$('actorMenu')&&!(window.ACTOR_CTX||[]).length)||(typeof LAYED!=='undefined'&&LAYED);if(cb.hidden!==hide)cb.hidden=hide}
function qa20Nearest(){let best=null,bd=6;for(const hb of AVATAR_HITS){const a=hb.userData.giftAvatar;if(!a||a===me||!a.visible||curZone(a)!==curZone(me)||a.userData.counterStaff&&false)continue;const d=Math.hypot(a.position.x-me.position.x,a.position.z-me.position.z);if(d<bd){bd=d;best=a}}return best}
function qa44SayEmoji(c,txt){const u=c.userData;if(u.b)c.remove(u.b);const s=bubble(txt);qa78Bubble(c,s);c.add(s);u.b=s;u.bt=3.2;setTimeout(()=>{if(u.b===s){c.remove(s);u.b=null}},3200)}
function qa20Emote(kind,target){if(!me)return;qa44SayEmoji(me,kind==='wave'?'👋':'👏👏👏')/* QA44: 박수·손흔들기는 이모지 말풍선 */;me.userData.hop=.6;if(target&&!target.userData.remote&&target!==me){/* QA173: 손을 흔들면 어떤 NPC든 돌아보고 손 흔들며 반갑게 인사 */setTimeout(()=>{if(!target.visible)return;const u=target.userData;if(!u.seat)target.rotation.y=Math.atan2(me.position.x-target.position.x,me.position.z-target.position.z);const G=['반가워요!','어머, 안녕하세요!','봉주르! 반가워요.','오, 안녕하세요! 좋은 저녁이에요.','반가워요, 영화 보러 오셨어요?'];sayB(target,kind==='wave'?G[(Math.random()*G.length)|0]:'박수 고마워요!',3);u.hop=.6;if(kind==='wave'&&u.arms&&u.arms[1]){const A_=u.arms[1],x0=A_.rotation.x,z0=A_.rotation.z,t0=performance.now();(function w(){const k=(performance.now()-t0)/1400;if(k>=1){A_.rotation.x=x0;A_.rotation.z=z0;return}A_.rotation.x=-2.6;A_.rotation.z=-.35+Math.sin(k*Math.PI*6)*.35;requestAnimationFrame(w)})()}},500)}}
const QA68={key:'aic.photos',max:10,list:null,cur:null};
function qa68List(){if(QA68.list)return QA68.list;try{const v=JSON.parse(localStorage.getItem(QA68.key)||'[]');QA68.list=Array.isArray(v)?v.filter(p=>p&&typeof p.src==='string'&&p.src.startsWith('data:image/')):[]}catch(e){QA68.list=[]}return QA68.list}
function qa68Persist(){try{localStorage.setItem(QA68.key,JSON.stringify(QA68.list));return true}catch(e){return false}}
function qa68Blob(src){const [h,b]=src.split(','),bin=atob(b),u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return new Blob([u],{type:(h.match(/data:([^;]+)/)||[])[1]||'image/jpeg'})}
async function qa68Download(blob){const ext=blob.type==='image/png'?'png':'jpg',name='cine-rendezvous-'+new Date().toISOString().slice(0,19).replace(/[-:T]/g,'')+'.'+ext;
 try{const file=new File([blob],name,{type:blob.type});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'씨네 랑데부'});return true}}catch(e){if(e&&e.name==='AbortError')return false}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);return true}
function qa68Close(){const o=document.getElementById('qa68photo');if(o)o.hidden=true;const c=QA68.cur;QA68.cur=null;if(c&&c.url)URL.revokeObjectURL(c.url)}
function qa68Show(cur){QA68.cur=cur;let o=document.getElementById('qa68photo');
 if(!o){o=document.createElement('div');o.id='qa68photo';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','qa68-title');
  o.innerHTML='<div class="ph-content"><div class="ph-header"><h2 id="qa68-title"></h2><p id="qa68-desc"></p></div><button type="button" class="ph-close" data-ph="close" aria-label="닫기"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button><div class="ph-frame"><img alt="찍은 사진 미리보기"></div><div class="ph-footer"><button type="button" class="ph-btn primary" data-ph="keep">가방에 넣기</button><button type="button" class="ph-btn outline" data-ph="drop">버리기</button><button type="button" class="ph-btn outline" data-ph="down">다운받기</button></div></div>';
  document.body.appendChild(o);
  o.addEventListener('click',async e=>{const b=e.target.closest('[data-ph]'),c=QA68.cur;if(!b){if(e.target===o&&c&&c.idx!=null)qa68Close();return}if(!c)return;const k=b.dataset.ph;
   if(k==='close'){qa68Close();if(c.idx==null)toast('사진을 버렸어요')}
   else if(k==='drop'){if(c.idx!=null){qa68List().splice(c.idx,1);qa68Persist()}qa68Close();toast('사진을 버렸어요');if(c.idx!=null)PANELS.bag()}
   else if(k==='down'){const ok=await qa68Download(c.full||qa68Blob(c.small));if(ok)toast('사진을 내려받았어요')}
   else if(k==='keep'){const L=qa68List();if(L.length>=QA68.max){toast('가방에 사진은 '+QA68.max+'장까지 넣을 수 있어요. 가방에서 사진을 버린 뒤 다시 넣어 주세요');return}L.push({src:c.small,t:Date.now()});const saved=qa68Persist();qa68Close();toast(saved?'사진을 가방에 넣었어요':'사진을 가방에 넣었어요. 저장 공간이 부족해 이 접속 동안만 보관돼요')}});
  o.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){const c=QA68.cur;qa68Close();if(c&&c.idx==null)toast('사진을 버렸어요')}});o.addEventListener('keyup',e=>e.stopPropagation());
  ['pointerdown','pointerup','pointermove','mousedown','mouseup','touchstart','touchmove','touchend','wheel'].forEach(t_=>o.addEventListener(t_,e=>e.stopPropagation(),{passive:true}))}
 const inBag=cur.idx!=null;o.querySelector('#qa68-title').textContent=inBag?'가방 속 사진':'사진을 찍었어요';o.querySelector('#qa68-desc').textContent=inBag?'내려받거나 버릴 수 있어요.':'가방에 넣어두거나, 내려받거나, 버릴 수 있어요.'/* 사용성 m7: 사진은 수집함(사진첩)에 — 버튼 · 안내 · 토스트 용어 통일 */;
 o.querySelector('img').src=cur.src;o.querySelector('[data-ph=keep]').hidden=inBag;o.hidden=false;try{o.querySelector(inBag?'[data-ph=down]':'[data-ph=keep]').focus()}catch(e){}}
async function qa20Photo(){try{const fl=document.createElement('div');fl.style.cssText='position:fixed;inset:0;background:#fff;opacity:.35;z-index:90;pointer-events:none;transition:opacity .28s ease-out';document.body.appendChild(fl);requestAnimationFrame(()=>{fl.style.opacity='0'});setTimeout(()=>fl.remove(),340)/* 12/13: 셔터 번쩍임을 약하고 짧게(.85·0.5초 → .35·0.28초) */;
 try{CinemaAudio.effect&&CinemaAudio.effect('click')}catch(e){}const cv=R.domElement;let full=null;/* QA194: 캐릭터가 잘 보이게 클로즈업해서 찍음 */const shoot=()=>{/* 12/11 22:38 서인님: 사진에는 말풍선이 찍히지 않게 — 찍는 순간만 숨겼다가 되돌린다 */const hb=[];try{new Set([...NPCS,me]).forEach(c=>{const b=c&&c.userData&&c.userData.b;if(b&&b.visible){b.visible=false;hb.push(b)}})}catch(e){}try{window.cineNameplateShot&&cineNameplateShot(true)}catch(e){}/* 94: 사진에는 기존처럼 이름표가 남게 */window.qa124Render?qa124Render():R.render(S,C);const pr=(typeof createImageBitmap==='function'?createImageBitmap(cv).catch(()=>new Promise(r=>cv.toBlob(r,'image/png'))):new Promise(r=>cv.toBlob(r,'image/png')));try{window.cineNameplateShot&&cineNameplateShot(false)}catch(e){}/* 12/13 서인님(사진찍기 때 깜빡이며 버퍼링): 화면 전체를 PNG 로 압축했다 다시 푸는 대신 그린 화면을 바로 비트맵으로 */;hb.forEach(b=>{b.visible=true});return pr};full=await (window.qa194CloseCam?qa194CloseCam(shoot):shoot());try{const f_=window.qa20Shot;window.qa20Shot=null;f_&&f_()}catch(e){}/* 사용성 151: 찍는 순간이 끝나면 바로 알림 — 인화(1~2초) 동안 HUD 없는 빈 화면이 되지 않게 */if(!full){toast('사진을 찍지 못했어요');return}
 /* QA102: 즉석 카메라 인화 — 정사각 사진 + 하얀 테두리 + 색 바랜 톤 + 손글씨 날짜.
    12/10 서인님 지시: Figma Overlay artwork Kind=Photo(1380:58050 · 391.5×466.666, 18:2x 서인님 수정본) — 좌우 18 · 위 17.583(좌우와 같게) · 사진 355.5(1:1) · 글자 y 407.083, 2줄(1줄 한글 15 · 줄 높이 22 / 2줄 날짜 Damion 16.568 · 줄 높이 23, #8a7d6b) · 아래 14.58.
    글자 1줄: 장소 + 함께 찍은 사람(혼자면 장소만), 2줄: 날짜. 인화 1080×1287(배율 1080/391.5) */const im=await createImageBitmap(full);let side=Math.min(im.width,im.height),sx=(im.width-side)/2,sy=(im.height-side)/2;{/* 12/11 22:50: 카메라 프레임 화면에서 찍으면 화면에 보이던 프레임 영역 그대로 */const cp=window.QA57CROP;if(cp&&cp.w>0&&cp.h>0){side=Math.max(1,Math.min(cp.w*im.width,cp.h*im.height,im.width,im.height));sx=Math.max(0,Math.min(im.width-side,cp.x*im.width+(cp.w*im.width-side)/2));sy=Math.max(0,Math.min(im.height-side,cp.y*im.height+(cp.h*im.height-side)/2))}}const PW=1080,K=PW/391.5,PH=Math.round(466.66571*K),IX=Math.round(18*K),IS=PW-IX*2,IY=IX/* 12/10 18:10 서인님 지시: 위 여백 = 좌우 여백(Figma 17.583 ≈ 18) */,TY=407.082764*K,L1=22*K,LH=23*K,FS=Math.round(16.568*K),KS=Math.round(15*K)/* 12/10 18:21 서인님 지시: 한글 줄만 15px, 날짜는 16.568 */;const pr=document.createElement('canvas');pr.width=PW;pr.height=PH;const g=pr.getContext('2d');g.fillStyle='#f7f3ea';g.fillRect(0,0,PW,PH);/* 12/26 14:30 서인님 「효과 빼줘」: 갈색 인화 색감 · 노란 막 · 가장자리 그늘 없이 화면 색 그대로 */g.drawImage(im,sx,sy,side,side,IX,IY,IS,IS);try{im.close()}catch(e){}g.fillStyle='#8a7d6b';g.textAlign='center';g.textBaseline='middle';const place=(()=>{try{return ({L0:'로비',L1:'2층',P:'1관 영사실',K:'지하 복도',B:'아지트',H1:'1관',H2:'2관',H3:'3관',H4:'4관',H5:'5관',H6:'6관'}[curZone(me)]||'로비')}catch(e){return '로비'}})();{const pg=window.QA263_PAIR,nm=pg&&pg.userData&&pg.userData.displayName;let line='씨네랑데부 '+place+'에서';if(nm){/* QA353: 같이 찍은 사람 — 혼자 찍으면 장소만 */const c0=nm.charCodeAt(nm.length-1),jong=c0>=0xAC00&&c0<=0xD7A3?(c0-0xAC00)%28:0;line+=' '+nm+(jong?'과':'와')+' 함께'}const FF='Damion, "Noto Sans KR", sans-serif',DATE='Paris · déc. 1965';/* 12/10 18:16 서인님 지시: 날짜는 Figma 글꼴(Damion). 웹폰트는 화면에 쓰인 적이 없으면 아직 안 받아져 있어 캔버스가 대체 글꼴로 그리므로, 그리기 전에 받아 둔다(최대 2초, 실패해도 촬영은 계속) */try{if(document.fonts&&document.fonts.load)await Promise.race([Promise.all([document.fonts.load(FS+'px Damion',DATE),document.fonts.load(KS+'px "Noto Sans KR"',line)]),new Promise(r=>setTimeout(r,2000))])}catch(e){}let fs=KS;g.font=fs+'px '+FF;/* 이름이 길어 사진 폭을 넘으면 한 줄에 들어가게 글자만 줄임 */const tw=g.measureText(line).width;if(tw>IS){fs=Math.max(24,Math.floor(fs*IS/tw));g.font=fs+'px '+FF}g.fillText(line,PW/2,TY+L1/2);g.font=FS+'px '+FF;g.fillText(DATE,PW/2,TY+L1+LH/2)}const print=await new Promise(r=>pr.toBlob(r,'image/jpeg',.92));if(!print){toast('사진을 찍지 못했어요');return}const sm=document.createElement('canvas');sm.width=600;sm.height=Math.round(600*PH/PW);sm.getContext('2d').drawImage(pr,0,0,sm.width,sm.height);const url=URL.createObjectURL(print);qa68Show({src:url,url,full:print,small:sm.toDataURL('image/jpeg',.85),idx:null,place})}catch(e){toast('사진을 찍지 못했어요')}}
Object.assign(A,{
 ctxother:()=>{hideSit();toast('앉고 싶은 다른 좌석을 눌러 주세요')},
 ctxobj:()=>{const O=QA20.obj;QA20.obj=null;hudUpd();if(O)O.act.fn()},
 ctxlook:()=>{const O=QA20.obj;if(O&&O.act.info)toast(O.act.info)},
 ctxgift:()=>{const t=qa20Nearest();if(!t){toast('선물할 사람이 근처에 없어요');return}selectAvatar(t,{gift:1});const iv=setInterval(()=>{const s_=ACTOR_SESSION;if(!s_||s_.target!==t){clearInterval(iv);return}if(s_.phase==='menu'){clearInterval(iv);actorGift()}},150);setTimeout(()=>clearInterval(iv),15000)},
 ctxwave:()=>qa20Emote('wave'),
 ctxbooth:()=>qa17GoBooth(),
 ctxside:()=>{const r=qa20Side(curZone(me));if(!r){toast('옆자리가 비어 있지 않아요');return}pickSeat(r.hid,r.seat)},
 ctxphoto:()=>qa20Photo(),
 ctxunfollow:()=>{QA20.follow=null;hudUpd()},
 qlike:()=>{if(!window.CINE_REVIEWS_VISIBLE)return;const id=QA21.curFilm();if(!id)return;QA21.toggle(id);hudUpd()},
 ctxreview:()=>{if(!window.CINE_REVIEWS_VISIBLE)return;const id=QA21.endFilm();if(id)QA21.openReview(id);else PANELS.club()},
 actorHint:()=>{const s_=ACTOR_SESSION;if(!s_)return;const n=s_.target.userData.displayName,q=QA18_GIFT[n];if(q)sayB(s_.target,q[1],8)},
 actorWave:()=>{const s_=ACTOR_SESSION;qa20Emote('wave',s_&&s_.target)},
 actorClap:()=>{const s_=ACTOR_SESSION;qa20Emote('clap',s_&&s_.target)},
 /* 168(12/14 서인님): 「패션이 멋져요 ♥」 — 내 머리 위 하트, NPC 는 돌아보고 고맙다고 답함 *//* 12/21 06:35·06:39 서인님: 「패션이 멋져요」 — 내 머리 위 핑크 하트 말풍선(점프 없음 · 팝오버 글자는 그대로), NPC 는 돌아보고 자기 옷을 설명 */actorPraise:()=>{const s_=ACTOR_SESSION,g=s_&&s_.target;if(!g||!me)return;try{sayX(me,'패션이 멋져요 💖',3)/* sayB 는 이모지를 지움 → 이모지가 보이는 sayX */}catch(e){try{qa44SayEmoji(me,'💖')}catch(_){}}/* 12/21 21:01 서인님 「패션이 멋져요 하면 '패션이 멋져요 💖' 로」 */if(g.userData.remote)return/* 다른 유저: 하트만(답변은 그 사람이 직접) */;try{cineFavSave(g)}catch(e){}setTimeout(()=>{if(!g.visible)return;try{const u=g.userData;if(!u.seat)g.rotation.y=Math.atan2(me.position.x-g.position.x,me.position.z-g.position.z)}catch(e){}const nm=g.userData.displayName,own=(typeof CINE_FASHION!=='undefined'&&CINE_FASHION[nm])||(typeof QA408TALK!=='undefined'&&QA408TALK[nm]&&QA408TALK[nm][0]);const L=['고마워요! 오늘은 제일 아끼는 옷을 입고 왔어요.','정말요? 극장 오는 날이라 조금 신경 썼거든요.'];const t=own?'고마워요! '+own:L[Math.random()*L.length|0];window.__favMsg=null;try{(typeof sayB==='function'?sayB:say)(g,t,Math.max(6,Math.min(12,t.length/9)))}catch(e){}},450)},
 actorFollow:()=>{const s_=ACTOR_SESSION;if(!s_)return;const t=s_.target;dismissActor();QA20.follow=t;QA20.ft=0;toast(t.userData.displayName+'님을 따라가요');hudUpd()}});
Object.assign(A,{ctxbooth:()=>qa17GoBooth()});
function approachObject(act,object){if(!me||typeof act?.fn!=='function')return;const face=object?.getWorldPosition?object.getWorldPosition(new THREE.Vector3()):act.pt;if(!face)return;const base=act.pt||{x:face.x,z:face.z,zone:curZone(me)},zone=base.zone||curZone(me),level=zone==='L1'||zone==='H2'?1:0;const u=me.userData;u.manualVX=u.manualVZ=0;u.manualDrift=u.manualMoving=false;Object.keys(K).forEach(k=>K[k]=0);
 let point=null;const candidates=[{x:base.x,z:base.z}];for(const radius of [.45,.85,1.3,1.8])for(let k=0;k<12;k++){const angle=k*Math.PI/6;candidates.push({x:base.x+Math.sin(angle)*radius,z:base.z+Math.cos(angle)*radius})}
 for(const p of candidates){const b=bounds(zone,p.x,p.z);if(!b||zoneOf(p.x,p.z,level)!==zone||p.x<b[0]||p.x>b[1]||p.z<b[2]||p.z>b[3]||blocked(p.x,p.z,level))continue;if(curZone(me)===zone&&['L0','L1','B'].includes(zone)&&Math.hypot(me.position.x-p.x,me.position.z-p.z)>.3&&!furnitureRoute(me,p.x,p.z,zone))continue;point=p;break}
 if(!point){toast('다가갈 수 있는 자리가 없어요');return}const finish=()=>{const target=object?.getWorldPosition?object.getWorldPosition(new THREE.Vector3()):face;const dx=target.x-me.position.x,dz=target.z-me.position.z;if(Math.hypot(dx,dz)>.02)me.rotation.y=Math.atan2(dx,dz);act.fn();hudUpd()};
 if(curZone(me)===zone&&Math.hypot(me.position.x-point.x,me.position.z-point.z)<.3){me.userData.path=[];me.userData.after=null;finish()}else walkTo(me,point.x,point.z,zone,{avoidFurniture:true,exactTarget:true,after:finish})}
function qa49Fade(){const f=$('fade');if(!f)return;f.style.transition='none';f.style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transition='opacity .22s';f.style.opacity=0}))}
let camYaw=Math.PI,camYawS=Math.PI,camPitch=.3,camPitchT=.3,camDist=5.6,camDistT=5.6,yawV=0,sYaw=0,sPitch=0;
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
let camDrag=false;
const K={};
let yt=null,ytReady=false,ytWant=null,ytMuted=true,curSp=null,curSc=null,CINE_DONE=false;
const vf=$('vf');
const ytScript=document.createElement('script');
ytScript.src='https://www.youtube.com/iframe_api';
document.head.appendChild(ytScript);
window.onYouTubeIframeAPIReady=()=>{ytReady=true;if(ytWant)ytPlay(ytWant)};
function cmsg(t){const m=$('cmsg');m.hidden=!t;m.textContent='';if(t){const sp=document.createElement('span');sp.textContent=t;m.appendChild(sp)}}
const live=on=>$('cine').classList.toggle('live',!!on);
function learnDur(id,D){D=Math.ceil(D||0);if(D<5||D>6*3600)return;let ch=false;const t=nowS();
 CFG.HALLS.forEach(h=>{if(!h.films.some(f=>f.id===id&&f.auto&&Math.abs(f.dur-D)>1))return;const cur=scrAt(h,t),keep=cur.film.id===id?cur:null;
  h.films.forEach(f=>{if(f.id===id&&f.auto)f.dur=D});ch=true;
  if(keep){const i=h.films.indexOf(keep.film);let o=0;for(let k=0;k<i;k++)o+=h.films[k].dur+CFG.GAP;h.anchor=keep.start-o}});
 if(ch){DURS[id]=D;store.set('aic.durs',DURS);drawScreens();if(curSp)syncCine()}}
function onEnded(){live(0);if(!curSc)return;CINE_DONE=true;hudUpd();cmsg('');$('cr').textContent='🎞 상영 종료';/* QA78: 끝나면 다시 보기 버튼 */if(curSp)curSp._last=curSc.film;$('watch').hidden=true/* 276(12/16 01:20 서인님): 영화가 끝난 뒤 스크린 가운데 「다시 보기」 버튼 삭제 */}
function ytPlay(w){ytWant=w;if(!ytReady||!window.YT||!YT.Player)return;const off=Math.max(0,Math.floor(nowS()-w.start));
 if(yt&&yt.loadVideoById){yt.loadVideoById({videoId:w.id,startSeconds:off});if(ytMuted)yt.mute();return}
 if(yt)return;yt=new YT.Player('yt',{videoId:w.id,playerVars:{autoplay:1,mute:1,controls:0/* 272(12/16 서인님): 유튜브 UI 숨김 — 재생/멈춤은 스크린 가운데 우리 버튼(마우스를 올릴 때) */,disablekb:0,fs:0,modestbranding:1,rel:0,iv_load_policy:3,playsinline:1,start:off,cc_load_policy:1,cc_lang_pref:'ko',hl:'ko',origin:location.origin},events:{onReady:e=>{e.target.mute();e.target.playVideo();cmsg('')},onError:e=>live(0)||cmsg('영상을 재생할 수 없어요 (오류 '+e.data+')'),onStateChange:e=>{const st=e.data;if(st===1){document.body.classList.add('qa135play');live(1);cmsg('');$('watch').hidden=true;try{learnDur(curSc&&curSc.film.id,yt.getDuration())}catch(x){}}else if(st===0){live(0);try{learnDur(curSc&&curSc.film.id,yt.getDuration())}catch(x){}onEnded()}else if(curSp&&st!==3)$('watch').hidden=false}}})}
const UC={};
const idbO=()=>new Promise((res,rej)=>{try{const r=indexedDB.open('aic-videos',1);r.onupgradeneeded=()=>r.result.createObjectStore('v');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});
const idbGet=async k=>{try{const d=await idbO();return await new Promise(res=>{const q=d.transaction('v').objectStore('v').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}catch(e){return null}};
async function idbUrl(k){const b=await idbGet(k);if(!b)return null;return URL.createObjectURL(b)}
function playFilm(sc){CINE_DONE=false;const f=sc.film;live(0);
 if(f.src&&f.src.startsWith('idb:')&&!UC[f.src]){cmsg('업로드 영상 불러오는 중…');idbUrl(f.src.slice(4)).then(u=>{if(u){UC[f.src]=u;playFilm(sc)}else cmsg('업로드 파일을 찾을 수 없어요 · 올린 브라우저에서만 재생돼요')});return}
 const SRC=f.src?(UC[f.src]||f.src):'';
 if(f.src){ytWant=null;try{if(yt&&yt.pauseVideo)yt.pauseVideo()}catch(e){}const y=$('yt');if(y)y.style.display='none';vf.hidden=false;vf.muted=ytMuted;vf.onended=onEnded;vf.onplaying=()=>{live(1);cmsg('');$('watch').hidden=true};/* 12/04: 파일 상영작 — 인트로가 첫 재생을 멈추면 play() 약속이 취소돼 live가 안 붙고 화면이 계속 가려졌음. 실제로 돌기 시작할 때마다 표시(유튜브 onStateChange 1과 같은 처리) */
  const go=()=>{const off=Math.max(0,nowS()-sc.start);try{vf.currentTime=Math.min(off,Math.max(0,(vf.duration||1e9)-1))}catch(e){}vf.play().then(()=>{live(1);cmsg('');$('watch').hidden=true}).catch(()=>{$('watch').hidden=false})};
  if(vf.dataset.src!==SRC){vf.dataset.src=SRC;vf.src=SRC;vf.onloadedmetadata=()=>{learnDur(f.id,vf.duration);go()};vf.onerror=()=>cmsg('영상을 불러올 수 없어요 · 링크를 확인해 주세요 (업로드 파일은 올린 브라우저에서만 재생돼요)')}else go()}
 else{vf.pause();vf.hidden=true;const y=$('yt');if(y)y.style.display='';ytPlay({id:f.id,start:sc.start})}}
var CMODE='live',CTIP=0,CWIDE=false;
const liveStart=f=>{const t=nowS(),d=Math.max(60,f.dur||600);return t-((t-dayStart())%d)};
function openCine(sp){document.body.classList.remove('qa135play');/* QA85: 상영 전후 같은 시점(기준 버전 방식) */QA85_CINE=true;rs();CWIDE=false;CINE_DONE=false;curSp=sp;{const f_=nowFilm(hallCfg(sp.hall));$('ctt').textContent=f_.title;const b=$('cyt'),label='유튜브에서 보기'/* QA219 · QA370: B안 */;b.title=label;b.setAttribute('aria-label',label);let span=$('qa-yt-label');if(!span){span=document.createElement('span');span.id='qa-yt-label';b.appendChild(span)}span.textContent=label}document.body.classList.add('cineseat');CMODE='full';CTIP=0;sp._st=0;{const h=hallCfg(sp.hall),f=nowFilm(h),ro=window.QA234OFF&&QA234OFF.f===f.id&&QA234OFF.h===sp.hall?QA234OFF.e:0/* QA234: 멈춘 부분부터 */;window.QA234OFF=null;ODS[sp.hall]=mkS(h,f,nowS()-ro)}($('cine').classList.remove('lv'),document.body.classList.remove('cinelv'));$('watch').hidden=false;seatedHall=sp.hall;rs();$('cine').hidden=false;$('ctl').hidden=false;$('hint').hidden=true;syncCine()}
function syncCine(){if(!curSp)return;const t=nowS();let s=curS(curSp.hall);if(s.end<=t&&CMODE==='live'){const h=hallCfg(curSp.hall),f=nowFilm(h);ODS[curSp.hall]=mkS(h,f,liveStart(f));s=curS(curSp.hall)}if(s.end<=t){CINE_DONE=true;hudUpd();if(curSc){ODI[curSp.hall]=(ODI[curSp.hall]||0)+1;curSp._last=curSc.film}curSc=null;live(0);try{vf.pause();if(yt&&yt.pauseVideo)yt.pauseVideo()}catch(e){}$('watch').hidden=false;$('watch').textContent='다시 보기';cmsg('');$('cr').textContent='🎞 상영 종료';return}
 if(!curSc||curSc.id!==s.id){curSc=s;cmsg('');playFilm(s)}else curSc=s;$('cr').textContent='🎞 '+s.film.title+' · '+s.film.credit}
function closeCine(){document.body.classList.remove('qa135play');CINE_DONE=false;QA85_CINE=false;rs();document.body.classList.remove('cineseat');setFull(0);($('cine').classList.remove('lv'),document.body.classList.remove('cinelv'));if(curSp)delete ODS[curSp.hall];$('watch').textContent='영화 보기';live(0);$('watch').hidden=true;curSp=null;curSc=null;seatedHall=0;rs();$('cine').hidden=true;$('ctl').hidden=true;$('hint').hidden=false;try{vf.pause();if(yt&&yt.stopVideo)yt.stopVideo()}catch(e){}}
$('watch').onclick=()=>{if(curSp&&CINE_DONE){/* QA78: 다시 보기 — 방금 본 작품을 처음부터 */const h=hallCfg(curSp.hall),f=curSp._last||(curSc&&curSc.film)||nowFilm(h);ODS[curSp.hall]=mkS(h,f,nowS());curSc=null;CINE_DONE=false;$('watch').textContent='영화 보기';cmsg('');syncCine();hudUpd();return}if(curSp&&!curSp._st){curSp._st=1;const h=hallCfg(curSp.hall);ODS[curSp.hall]=mkS(h,nowFilm(h),nowS());curSc=null;syncCine()}if(curSp&&!curSc){const h=hallCfg(curSp.hall);ODS[curSp.hall]=mkS(h,nowFilm(h),nowS());$('watch').textContent='영화 보기';cmsg('');syncCine();return}ytMuted=false;$('snd').textContent='🔊 소리';try{if(curSc&&curSc.film.src){vf.muted=false;vf.play()}else if(yt&&yt.playVideo){yt.unMute();yt.setVolume(window.QA157V!=null?QA157V:85)/* QA157: 기본 85%(15% 작게)·볼륨 막대 값 */;yt.playVideo()}else if(curSc)playFilm(curSc)}catch(e){}};
$('snd').onclick=()=>{ytMuted=!ytMuted;try{if(curSc&&curSc.film.src)vf.muted=ytMuted;else ytMuted?yt.mute():yt.unMute()}catch(e){}$('snd').textContent=ytMuted?'🔇 소리':'🔊 소리'};
let FULL=0;
function setFull(on){FULL=on?1:0;$('cine').classList.toggle('full',!!FULL);document.body.classList.toggle('cfull',!!FULL);$('full').textContent=FULL?'⤡ 작게 보기':'⛶ 크게 보기';try{if(FULL&&!document.fullscreenElement&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});else if(!FULL&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}}
$('full').onclick=()=>setFull(!FULL);
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&FULL)setFull(0)});
$('cyt').onclick=()=>$('ext').onclick();
$('ext').onclick=()=>{const s=curSc||curS(curSp?curSp.hall:(()=>{try{return +String(curZone(me))[1]||1}catch(e){return 1}})())/* QA371 */;window.open((s.film.src&&(UC[s.film.src]||s.film.src))||('https://www.youtube.com/watch?v='+s.film.id),'_blank')};
const IT={americano:['☕','아메리카노'],espresso:['☕','에스프레소'],latte:['🥛','라떼'],tea:['🍵','차'],cake:['🍰','케이크'],croi:['🥐','크루아상'],cola:['🥤','콜라'],hotdog:['🌭','핫도그'],nacho:['🧀','나초'],pretzel:['🥨','프레첼'],churro:['🍩','츄러스'],ice:['🍦','콘 아이스크림'],candy:['🍭','막대사탕'],caramel:['🍬','캐러멜'],fruitc:['🍭','과일 봉봉'/* QA485: 노션 이름 */],lemon:['🍋','리모나드 에투알'],coffee:['☕','커피'],snack:['🍫','스낵'],popw:['🍿','팝콘'],poprb:['🍿','팝콘 아르캉시엘'],soda:['🥤','소다 드링크'],choco:['🍫','초콜릿 바'],wine:['🍷','레드 와인'],wwine:['🥂','화이트 와인'],cheese:['🧀','치즈 플레이트'],rose1:['🌹','장미꽃 한 송이'],glacier:['🍫','에스키모 노르'/* QA466: 글라시에 노르 → 에스키모 노르(회사 이름 Glacier Nord는 포장에 그대로) */],bebert:['🍬','카라멜 베베르'],rivoli:['🍫','쇼콜라 리볼리'],crokm:['🥪','크로크 무슈'],jbeurre:['🥖','잠봉뵈르 바게트'],madel:['🧁','버터 마들렌'],tarte:['🥧','타르트 타탱'],kir:['🍷','키르'],rosebouquet:['💐','장미 꽃다발'],/* QA476: 간식 표(11/29) 신규추가 3종 */creme:['☕','크림커피'],parfait:['🍫','파르페 랑데부'],allonge:['☕','카페 알롱제'],eclair:['🥖','에클레르'],millef:['🍰','밀푀유'],macaron:['🍪','마카롱'],vinchaud:['🍷','뱅 쇼'],diabolo:['🥤','디아볼로 망트'],liegeois:['🍨','카페 리에주아'],chocchaud:['☕','쇼콜라 쇼']/* QA477: 아메리카노 대신 — 당시 파리 카페의 긴 커피 */,cone:['🍦','콘 아이스크림'],/* QA485: 노션 간식 표(11/29) 신규추가 2종 */reglisse:['🍬','감초 봉봉'],/* 12/03: 1층 매점 신규 — Sucette au caramel */sucette:['🍭','캐러멜 막대사탕'],cacahuete:['🥜','구운 땅콩'],/* QA485: 개관 기념 선물(판매 메뉴에 없음, 사용자당 1회) */openchoc:['🍫','첫 방문 기념 초콜릿']};
const FLOWERS=new Set(['rose1','rosebouquet']);
const isFlower=k=>FLOWERS.has(k)||k==='openchoc'/* 12/22 05:23 서인님: 첫 방문 기념 초콜릿은 먹지 않는 기념품(받은 선물) — 먹을 수 없는 것 = 꽃과 같은 취급 */;
const MENU={vendor:['rose1','rosebouquet'],/* QA485: 노션 간식 표(11/29 정리)의 '파는 곳' 기준. 판매 중단(디아볼로·라떼·마카롱·밀푀유·콜라/소다·차·키르·파르페)과 표에서 지운 품목(마들렌·잠봉뵈르 등)은 메뉴에서 뺌 */shop:['glacier','rivoli','fruitc','bebert','lemon','reglisse','sucette'],cafe:['espresso','creme','vinchaud','eclair','cake','croi'],cbcafe:['allonge','chocchaud','liegeois','cake','croi'],cbwine:['wine','wwine','cheese'],cbsnack:['crokm'],ouv:['glacier','cone','bebert','rivoli','cacahuete']};
const VEN={ouv:{name:'안내원 자닌'/* QA462: 우브뢰즈 → 안내원 자닌(Travelling avant, 1987) */,pt:{x:200,z:-3.2,zone:'H1'},ct:[200,1,-3.2]},vendor:{name:'꽃 파는 소녀 · 《시티 라이트》',pt:{x:0,z:0,zone:'L0'}},shop:{name:'🍿 매점',pt:{x:5.0,z:14.0,zone:'L0'}},cafe:{name:'☕ 카페',pt:{x:5.0,z:9.85,zone:'L0'}},/* 지하 아지트 바 3곳(광고 보고 이용) */cbcafe:{name:'아지트 카페',pt:{x:BCX-6,z:BCZ-5.4,zone:'B'},ct:[BCX-6,1.08,BCZ-6.4]},cbwine:{name:'와인 바',pt:{x:BCX+6,z:BCZ-5.4,zone:'B'},ct:[BCX+6,1.08,BCZ-6.4]},cbsnack:{name:'스낵 바',pt:{x:BCX-6,z:BCZ+5.4,zone:'B'},ct:[BCX-6,1.08,BCZ+6.4]}};
const MAXH=Infinity;
let HELD=[],ORD=null,SLOW=null;
const SNACK_MAX=Infinity/* 12/24 22:52 서인님: 간식 최대 주문 개수 제한 모두 제거 */,SNACK_LIMIT_MSG=''/* 224: 공간 무관 같은 안내 → 317(12/16 09:22 서인님): 가진 개수 제한 없음 · 한 번에 5개까지 구매 */;
function snackRoom(){/* 317(12/16 09:22 서인님 「소지 개수는 제어하지 말고 한 번 구매할 때 5개까지만」): 가방 · 받지 않은 주문과 상관없이 한 번에 살 수 있는 수 */return SNACK_MAX}
function snackPurchaseBlocked(){return !!(window.QA234SEQ||(curSp&&!CINE_DONE&&!window.QA421P/* 12/22 02:47: 잠시멈춤 중엔 안내원에게 살 수 있음 */))}
function snackPurchaseGuard(v,items=[]){if(v==='ouv'&&snackPurchaseBlocked()){toast('상영 중에는 간식을 구매할 수 없어요');return false}if(v!=='vendor'&&(snackRoom()<=0||items.filter(k=>!isFlower(k)).length>snackRoom())){toast(SNACK_LIMIT_MSG);return false}return true}
function foodDesignTextures(){if(foodDesignTextures.cache)return foodDesignTextures.cache;
 const waffle=art(256,256,(c,w,h)=>{c.fillStyle='#bc8546';c.fillRect(0,0,w,h);for(let y=-256;y<512;y+=32){for(const sign of [-1,1]){c.beginPath();c.moveTo(0,y);c.lineTo(w,y+sign*w);c.strokeStyle='#865329';c.lineWidth=7;c.stroke();c.beginPath();c.moveTo(0,y-3);c.lineTo(w,y+sign*w-3);c.strokeStyle='#e5b271';c.lineWidth=4;c.stroke()}}});
 const candy=art(512,512,(c,w,h)=>{const image=c.createImageData(w,h),colors=[[16,149,183],[238,239,213],[54,157,88],[246,241,207],[246,201,52],[252,240,210],[223,72,49],[251,235,210]];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(x-w/2)/(w/2),dy=(y-h/2)/(h/2),r=Math.hypot(dx,dy),angle=Math.atan2(dy,dx),phase=((angle+3.6*r)/(Math.PI*2)*2%1+1)%1,band=Math.floor(phase*colors.length),col=colors[band],light=.86+.14*Math.sqrt(Math.max(0,1-r*r)),idx=(y*w+x)*4;image.data[idx]=col[0]*light;image.data[idx+1]=col[1]*light;image.data[idx+2]=col[2]*light;image.data[idx+3]=255}c.putImageData(image,0,0)});
 return foodDesignTextures.cache={waffle,candy}}
function qaSucArt(c,W,H,used){const cx=W/2,cy=H/2,R=Math.min(W,H);c.fillStyle='#f3e4c4';c.fillRect(0,0,W,H);c.save();c.translate(cx,cy);for(let i=0;i<28;i++){c.fillStyle=i%2?'#e2802e':'#efb547';c.beginPath();c.moveTo(0,0);c.arc(0,0,R,i*Math.PI*2/28,(i+1)*Math.PI*2/28);c.closePath();c.fill()}c.restore();c.strokeStyle='#f3e4c4';c.lineWidth=R*.05;c.strokeRect(R*.025,R*.025,W-R*.05,H-R*.05);c.strokeStyle='#7a2e14';c.lineWidth=R*.012;c.strokeRect(R*.06,R*.06,W-R*.12,H-R*.12);
 c.fillStyle='#f6ead0';c.beginPath();c.arc(cx,cy,R*.33,0,7);c.fill();c.strokeStyle='#7a2e14';c.lineWidth=R*.016;c.stroke();c.lineWidth=R*.006;c.beginPath();c.arc(cx,cy,R*.30,0,7);c.stroke();
 c.fillStyle='#e9a53a';c.beginPath();c.arc(cx-R*.12,cy-R*.15,R*.075,0,7);c.fill();c.fillStyle='#f6ead0';c.beginPath();c.arc(cx-R*.095,cy-R*.17,R*.068,0,7);c.fill();c.fillStyle='#e2802e';[[.11,-.2,.018],[.17,-.13,.012],[.06,-.25,.01]].forEach(([x,y,r])=>{c.save();c.translate(cx+R*x,cy+R*y);c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,rr=k%2?R*r*.45:R*r;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fill();c.restore()});
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#6a2a12';c.font='italic 700 '+Math.round(R*.105)+'px Georgia,serif';c.fillText('Clair',cx+R*.04,cy-R*.02);c.fillText('de Lune',cx,cy+R*.09);c.font='700 '+Math.round(R*.04)+'px Georgia,serif';c.fillText('SUCETTE AU CARAMEL',cx,cy+R*.2);
 c.fillStyle='#f6ead0';c.fillRect(R*.1,H-R*.17,W-R*.2,R*.08);c.fillStyle='#7a2e14';c.font='600 '+Math.round(R*.034)+'px Georgia,serif';c.fillText('CARAMEL AU BEURRE · PARIS 1974',cx,H-R*.13);
 if(used){c.globalCompositeOperation='multiply';const g_=c.createRadialGradient(cx,cy,R*.1,cx,cy,R*.75);g_.addColorStop(0,'rgba(255,255,255,0)');g_.addColorStop(1,'rgba(150,110,70,.35)');c.fillStyle=g_;c.fillRect(0,0,W,H);[[0,.5,1,.5,.16],[.5,0,.5,1,.12]].forEach(([a,b,d,e,o])=>{const lg=c.createLinearGradient(W*a,H*b,W*d,H*e);c.strokeStyle='rgba(110,70,35,'+o+')';c.lineWidth=R*.006;c.beginPath();c.moveTo(W*a,H*b);c.lineTo(W*d,H*e);c.stroke()});c.globalCompositeOperation='source-over'}}
function qaSucTex(){if(window.__qaSucT)return window.__qaSucT;const cv=document.createElement('canvas');cv.width=256;cv.height=394;qaSucArt(cv.getContext('2d'),256,394,0);const t=new THREE.CanvasTexture(cv);t.repeat.set(1/.112,1/.172);t.offset.set(.5,.5);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;try{t.colorSpace=THREE.SRGBColorSpace}catch(e){}window.__qaSucT=t;return t}
function itemMesh(k){const g=new THREE.Group(),Cy=(rt,rb,h,c,y,x=0,z=0,seg=10)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat(c));m.position.set(x,y,z);g.add(m);return m},Sp=(r,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),mat(c));m.position.set(x,y,z);g.add(m);return m},Bx=(w,h,d,c,x,y,z)=>B(w,h,d,c,x,y,z,g);
 if(k==='popw')popTub(0,0,0,.55,g);
 else if(k==='poprb'){popTub(0,0,0,.55,g,0x7fd6ff);const RB=[0xff8fb1,0xffd84a,0x7fd6ff,0xa8e06a,0xc79bff,0xffa860];let q=0;g.traverse(o=>{if(o.isMesh&&o.geometry===puffG)o.material=mat(RB[q++%RB.length])})}
 else if(k.startsWith('pop'))popTub(0,0,0,.55,g,FL[+k.slice(3)][1]);
 else if(k==='soda'){Cy(.08,.06,.24,0x2f8fd9,.12);Cy(.082,.075,.05,0xf6ecd0,.17);Cy(.085,.085,.02,0xf6ecd0,.25);const st=Cy(.008,.008,.14,0xffffff,.32,.02);st.rotation.z=.2;const lm=Cy(.04,.04,.012,0xf2e050,.25,.06);lm.rotation.x=Math.PI/2}
  else if(isFlower(k)){
    // 영화 《시티 라이트》 꽃 파는 소녀의 상품. QA17: 꽃다발 = 흰 포장지 원뿔 + 붉은 장미 7송이 + 노란 리본
    const rose=(x,y,z,s,col,col2)=>{const bl=Sp(.05*s,col,x,y,z);bl.scale.set(1.05,.72,1.05);
      for(let j=0;j<6;j++){const a=j*Math.PI/3,pt=Sp(.03*s,j%2?col:col2,x+Math.cos(a)*.036*s,y-.006*s,z+Math.sin(a)*.036*s);pt.scale.set(1.15,.6,1.15)}
      const sw=new THREE.Mesh(new THREE.TorusGeometry(.024*s,.007*s,6,18),mat(col2));sw.rotation.x=Math.PI/2;sw.position.set(x,y+.03*s,z);g.add(sw)};
    if(k==='rosebouquet'){
      const PAPER=new THREE.MeshPhongMaterial({color:0xfbfaf6,side:THREE.DoubleSide,shininess:12});
      const cone=new THREE.Mesh(new THREE.CylinderGeometry(.17,.045,.34,20,1,true),PAPER);cone.position.set(0,.2,0);g.add(cone);
      const flap=new THREE.Mesh(new THREE.CylinderGeometry(.165,.07,.24,20,1,true,-Math.PI*.45,Math.PI*.9),PAPER);flap.position.set(0,.2,.015);flap.rotation.x=-.08;g.add(flap);
      const sleeve=new THREE.Mesh(new THREE.CylinderGeometry(.05,.045,.09,14,1,true),PAPER);sleeve.position.set(0,-.01,0);g.add(sleeve);
      const tie=new THREE.Mesh(new THREE.TorusGeometry(.05,.009,6,20),mat(0xf2c230));tie.rotation.x=Math.PI/2;tie.position.y=.06;g.add(tie);
      [-1,1].forEach(sd=>{const t=Bx(.012,.07,.006,0xf2c230,sd*.02,.03,.05);t.rotation.z=sd*.45});
      [[0,0],[.08,.03],[-.075,.04],[.03,-.08],[-.05,-.06],[.07,-.06],[-.02,.085]].forEach(([x,z],i)=>rose(x,.38+(i?0:.03)-Math.hypot(x,z)*.12,z,1.05,0xe2402d,0xc8301f));
      for(let l=0;l<3;l++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.03,8,5),mat(0x3f8a45));leaf.scale.set(.6,.25,1.4);const a=l*2.1;leaf.position.set(Math.cos(a)*.12,.35,Math.sin(a)*.12);g.add(leaf)}
    }else{
      const stem=Cy(.008,.009,.44,0x3c7749,.19,0,0);
      for(let l=0;l<2;l++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.032,8,5),mat(0x538750));leaf.scale.set(.5,.28,1);leaf.position.set(l?.025:-.025,.19+l*.07,0);leaf.rotation.z=l?-.45:.45;g.add(leaf)}
      rose(0,.43,0,1,0xe2402d,0xc8301f);
    }
  }
  else if(k==='caramel'){Bx(.15,.05,.09,0xe6a43c,0,.025,0);Bx(.152,.052,.035,0x7a1f2b,0,.025,0);Bx(.05,.054,.092,0xf6ecd0,.045,.025,0)}
 else if(k==='fruitc'){/* QA172: 줄무늬 종이 고깔 봉지(cornet) + 알록달록 사탕 */const T=window.qa172Tex&&qa172Tex('cornet');const cn=new THREE.Mesh(new THREE.ConeGeometry(.075,.2,24,1,true),T?new THREE.MeshLambertMaterial({map:T,side:THREE.DoubleSide}):mat(0xf3e6c8));cn.rotation.x=Math.PI;cn.position.y=.1;g.add(cn);[[0xe0457b,-.025,.0],[0xf2c230,.025,.012],[0x59b86b,0,-.03],[0xd9382c,.01,.03],[0x6aa7d8,-.03,-.02]].forEach(([c,x,z],i_)=>{const b_=Sp(.022,c,x,.2+(i_%2)*.015,z);b_.scale.set(1,.8,1)})}
 else if(k==='lemon'){/* QA172: 스윙 마개(도자기 마개+철사) 유리병 레모네이드 */const gl=new THREE.MeshPhongMaterial({color:0xdfe8c0,transparent:true,opacity:.75,shininess:110,specular:0xffffff});const b1=Cy(.042,.045,.17,0xe9f0b8,.085,0,0,20);b1.material=gl;const nk=Cy(.016,.04,.06,0xe9f0b8,.2,0,0,16);nk.material=gl;Cy(.04,.04,.15,0xf3e7a0,.08,0,0,20).scale.set(.95,1,.95);const T=window.qa172Tex&&qa172Tex('etoile');if(T){const lb=new THREE.Mesh(new THREE.CylinderGeometry(.0435,.0435,.065,24,1,true),new THREE.MeshLambertMaterial({map:T}));lb.position.y=.09;g.add(lb)}Cy(.019,.019,.024,0xf6f2ea,.245,0,0,14);const w1=Cy(.003,.003,.07,0xb0b0b0,.225,.02,0);w1.rotation.z=.25;const w2=Cy(.003,.003,.07,0xb0b0b0,.225,-.02,0);w2.rotation.z=-.25}
 else if(k==='glacier'){/* QA172: 둥근 초콜릿 코팅 막대 아이스크림 + 반쯤 벗긴 종이 포장 */const ch=new THREE.MeshPhongMaterial({color:0x3b1d0e,shininess:70,specular:0x5a3a20});const st_=Bx(.016,.08,.006,0xd9b878,0,.035,0);const body=new THREE.Mesh(new THREE.CylinderGeometry(.036,.036,.11,24),ch);body.scale.z=.45;body.position.y=.13;g.add(body);const tp=new THREE.Mesh(new THREE.SphereGeometry(.036,24,12,0,Math.PI*2,0,Math.PI/2),ch);tp.scale.z=.45;tp.position.y=.185;g.add(tp);const bt=new THREE.Mesh(new THREE.SphereGeometry(.036,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),ch);bt.scale.z=.45;bt.position.y=.075;g.add(bt);
  const T=window.qa163Lab&&qa163Lab('glacier');const wr=new THREE.Mesh(new THREE.CylinderGeometry(.039,.039,.07,24,1,true),T?new THREE.MeshLambertMaterial({map:T,side:THREE.DoubleSide}):mat(0xf2e6c8));wr.scale.z=.5;wr.position.y=.085;g.add(wr);[-1,1].forEach(sd=>{const fl=new THREE.Mesh(new THREE.PlaneGeometry(.04,.05),new THREE.MeshLambertMaterial({color:0xf2e6c8,side:THREE.DoubleSide}));fl.position.set(sd*.03,.03,.012*sd);fl.rotation.set(.3,sd*.6,sd*.5);g.add(fl)})}
 else if(k==='bebert'){/* QA172: 종이 캐러멜 상자 + 양끝을 비튼 낱개 포장 캐러멜 */Bx(.15,.05,.09,0xd9822b,0,.025,0);const L=window.qa163Lab&&qa163Lab('bebert');if(L){const p=new THREE.Mesh(new THREE.PlaneGeometry(.146,.086),new THREE.MeshLambertMaterial({map:L}));p.rotation.x=-Math.PI/2;p.position.set(0,.0505,0);g.add(p)}[[-.03,-.01,.3],[.025,.015,-.5],[.0,-.02,1.2]].forEach(([x,z,r])=>{const t_=new THREE.Group();t_.position.set(x,.062,z);t_.rotation.y=r;g.add(t_);const c_=new THREE.Mesh(new THREE.CylinderGeometry(.011,.011,.03,12),mat(0xf6ecd0));c_.rotation.z=Math.PI/2;t_.add(c_);[-1,1].forEach(sd=>{const e_=new THREE.Mesh(new THREE.ConeGeometry(.011,.014,8),mat(0xf6ecd0));e_.rotation.z=sd*Math.PI/2;e_.position.x=sd*.021;t_.add(e_)})})}
 else if(k==='rivoli'){/* QA172: 종이 띠 + 반쯤 벗긴 금박 + 칸이 나뉜 초콜릿 */const chm=new THREE.MeshPhongMaterial({color:0x4a2614,shininess:50,specular:0x3a2010});Bx(.2,.022,.1,0xc9a24a,0,.011,0);for(let a=0;a<3;a++)for(let b=0;b<3;b++){const q=new THREE.Mesh(new THREE.BoxGeometry(.028,.012,.028),chm);q.position.set(.05+a*.03-.03+.01,.027,-.03+b*.03);g.add(q)}const sl=Bx(.11,.026,.104,0x1f2a44,-.045,.013,0);const L=window.qa163Lab&&qa163Lab('rivoli');if(L){const p=new THREE.Mesh(new THREE.PlaneGeometry(.108,.1),new THREE.MeshLambertMaterial({map:L}));p.rotation.x=-Math.PI/2;p.position.set(-.045,.0265,0);g.add(p)}}
 else if(k==='sucette'||k==='sucette_w'){/* 12/03: 캐러멜 막대사탕(Sucette au caramel) — 레퍼런스(프랑스 전통 「fer de lance」 막대사탕)처럼 위가 뾰족한 창끝 모양의 납작한 캐러멜 + 끝이 뾰족한 나무 막대. sucette_w는 매점 진열용 직사각형 종이 개별 포장 */const W_=k==='sucette_w';Cy(.0062,.0062,.24,0xe2c89a,.13,0,0,12);const pt=new THREE.Mesh(new THREE.ConeGeometry(.0062,.02,12),mat(0xe2c89a));pt.rotation.x=Math.PI;pt.position.y=0;g.add(pt);if(!W_){const sh=new THREE.Shape();sh.moveTo(0,.088);sh.bezierCurveTo(.012,.06,.042,.03,.043,-.005);sh.bezierCurveTo(.044,-.035,.026,-.055,.011,-.066);sh.lineTo(-.011,-.066);sh.bezierCurveTo(-.026,-.055,-.044,-.035,-.043,-.005);sh.bezierCurveTo(-.042,.03,-.012,.06,0,.088);const dg=new THREE.ExtrudeGeometry(sh,{depth:.008,bevelEnabled:true,bevelThickness:.006,bevelSize:.005,bevelSegments:6,curveSegments:32});dg.translate(0,0,-.004);const cm=new THREE.MeshPhongMaterial({color:0xb8621c,shininess:90,specular:0x8a6a40,transparent:true,opacity:.94});const dr=new THREE.Mesh(dg,cm);dr.position.y=.316;g.add(dr);/* 사탕 양면에 찍힌 도장(양각) — 레퍼런스 제품처럼 가로 타원 테 안에 상표 글씨. 상표는 「Ciné Rendez-vous」 */const ST=window.__qaSucStamp||(window.__qaSucStamp=(()=>{const cv=document.createElement('canvas');cv.width=448;cv.height=256;const c=cv.getContext('2d'),W=448,H=256;const draw=(col,dx,dy)=>{c.save();c.translate(dx,dy);c.strokeStyle=col;c.fillStyle=col;c.lineWidth=9;c.beginPath();c.ellipse(W/2,H/2,W*.45,H*.42,0,0,Math.PI*2);c.stroke();c.lineWidth=3;c.beginPath();c.ellipse(W/2,H/2,W*.405,H*.34,0,0,Math.PI*2);c.stroke();c.textAlign='center';c.textBaseline='middle';c.font='italic 700 122px Georgia,serif';c.fillText('C.R',W/2,H*.52);c.restore()};draw('rgba(60,20,0,.55)',3,4);draw('rgba(255,225,170,.75)',-2,-3);draw('rgba(214,140,60,1)',0,0);const t=new THREE.CanvasTexture(cv);try{t.colorSpace=THREE.SRGBColorSpace}catch(e){}return t})());const sm=new THREE.MeshPhongMaterial({map:ST,transparent:true,depthWrite:false,shininess:90,specular:0x8a6a40,polygonOffset:true,polygonOffsetFactor:-2});[1,-1].forEach(sd=>{const pl=new THREE.Mesh(new THREE.PlaneGeometry(.074,.042),sm);pl.position.set(0,.316-.004,sd*.0101);if(sd<0)pl.rotation.y=Math.PI;g.add(pl)})}else{const rr=new THREE.Shape(),w=.052,h=.082,r=.01;rr.moveTo(-w+r,-h);rr.lineTo(w-r,-h);rr.quadraticCurveTo(w,-h,w,-h+r);rr.lineTo(w,h-r);rr.quadraticCurveTo(w,h,w-r,h);rr.lineTo(-w+r,h);rr.quadraticCurveTo(-w,h,-w,h-r);rr.lineTo(-w,-h+r);rr.quadraticCurveTo(-w,-h,-w+r,-h);const eg=new THREE.ExtrudeGeometry(rr,{depth:.012,bevelEnabled:true,bevelThickness:.006,bevelSize:.004,bevelSegments:4,curveSegments:8});eg.translate(0,0,-.006);const pk=new THREE.Mesh(eg,[new THREE.MeshLambertMaterial({map:qaSucTex()}),new THREE.MeshLambertMaterial({color:0xf1e2c2})]);pk.position.y=.33;g.add(pk);const cr=new THREE.Mesh(new THREE.BoxGeometry(.108,.012,.006),new THREE.MeshLambertMaterial({color:0xe9d6ae}));cr.position.y=.418;g.add(cr);const tw=new THREE.Mesh(new THREE.CylinderGeometry(.016,.008,.026,10,1,true),new THREE.MeshLambertMaterial({color:0xf1e2c2,side:THREE.DoubleSide}));tw.position.y=.236;g.add(tw)}}
 else if(k==='reglisse'){/* QA485: 감초 봉봉 — 종이 봉지 + 검은 감초 사탕(동글·말이) */const T=window.qa163Lab&&qa163Lab('reglisse');const bag=Bx(.1,.12,.05,0xf1e8d6,0,.06,0);if(T){const p=new THREE.Mesh(new THREE.PlaneGeometry(.096,.11),new THREE.MeshLambertMaterial({map:T}));p.position.set(0,.06,.0256);g.add(p)}Bx(.104,.012,.054,0xe4d6bb,0,.126,0);const lq=new THREE.MeshPhongMaterial({color:0x151012,shininess:80,specular:0x6a5a60});[[-.03,.02],[.0,-.025],[.035,.015]].forEach(([x,z],i_)=>{const r_=new THREE.Mesh(new THREE.TorusGeometry(.012,.006,8,16),lq);r_.rotation.x=Math.PI/2;r_.position.set(x+.07,.008,z);g.add(r_);const b_=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,.012,12),lq);b_.position.set(x-.07,.006,z*.8+(i_-1)*.01);g.add(b_)})}
 else if(k==='cacahuete'){/* QA485: 구운 땅콩 — 윗단을 접은 크라프트 종이 봉투 + 껍질째 땅콩 */const kr=0xb98a55;Cy(.042,.036,.13,kr,.065,0,0,10);const fold=Cy(.044,.044,.02,0xa67945,.135,0,0,10);fold.rotation.y=.2;const sh=new THREE.MeshLambertMaterial({color:0xcfa268});[[-.015,.01,.3],[.015,-.008,-.6],[.0,.015,1.1],[.012,.012,.2]].forEach(([x,z,r],i_)=>{const n_=new THREE.Group();n_.position.set(x,.148+(i_%2)*.008,z);n_.rotation.set(.4,r,.3);g.add(n_);[-1,1].forEach(sd=>{const b_=new THREE.Mesh(new THREE.SphereGeometry(.009,10,8),sh);b_.scale.set(1.15,1,1);b_.position.x=sd*.007;n_.add(b_)})})}
 else if(k==='openchoc'){/* QA485: 첫 방문 기념 초콜릿 — 그림(opening-chocolate.webp)과 같은 분홍 원형 틴 + 금색 테두리, 뚜껑을 비스듬히 열고 트러플이 보이게 */const pk=0xe8b9c0,gd=new THREE.MeshPhongMaterial({color:0xc9a24a,shininess:80,specular:0xfff0c0});Cy(.085,.085,.05,pk,.025,0,0,28);const r1=Cy(.087,.087,.008,0,.05,0,0,28);r1.material=gd;const r2=Cy(.087,.087,.006,0,.003,0,0,28);r2.material=gd;Cy(.08,.08,.004,0x5a1a24,.049,0,0,28);[[0,0],[.045,0],[-.045,0],[.022,.04],[-.022,.04],[.022,-.04],[-.022,-.04]].forEach(([x,z],i_)=>Sp(.018,[0x3b1d0e,0x6a3a1e,0x4a2614][i_%3],x,.06,z));const lid=new THREE.Group();lid.position.set(.07,.06,0);lid.rotation.z=-1.1;g.add(lid);const lt=new THREE.Mesh(new THREE.CylinderGeometry(.088,.088,.014,28),mat(pk));lt.position.x=.088;lid.add(lt);const lr=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.006,28),gd);lr.position.set(.088,-.005,0);lid.add(lr)}
 else if(k==='crokm'){Cy(.12,.12,.008,0xf6f0e4,.004,0,0,24);Bx(.14,.02,.1,0xe0b070,0,.018,0);Bx(.13,.012,.092,0xf2d27a,0,.034,0);Bx(.14,.02,.1,0xd8a060,0,.05,0);Bx(.12,.007,.082,0xe2a846,0,.063,0)}
 else if(k==='jbeurre'){const b_=Cy(.034,.034,.26,0xd9a35a,.04,0,0,14);b_.rotation.z=Math.PI/2;const w_=Cy(.037,.037,.1,0xf3ecdc,.04,.07,0,14);w_.rotation.z=Math.PI/2;Bx(.15,.008,.05,0xe89a9a,-.04,.06,0);[-.1,-.03,.04].forEach(x=>Bx(.012,.004,.05,0xb8742e,x,.073,0))}
 else if(k==='madel'){Cy(.1,.1,.005,0xfaf6ee,.003,0,0,24);[[-.04,-.02,.3],[.035,-.025,-.4],[0,.04,1.6]].forEach(([x,z,r])=>{const m_=Sp(.042,0xe0a850,x,.02,z);m_.scale.set(.85,.42,1.25);m_.rotation.y=r})}
 else if(k==='tarte'){Cy(.12,.12,.008,0xf6f0e4,.004,0,0,24);const t_=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.045,16,1,false,0,Math.PI/3),mat(0xb5652a));t_.position.y=.03;g.add(t_);const c_=new THREE.Mesh(new THREE.CylinderGeometry(.105,.105,.008,16,1,false,0,Math.PI/3),mat(0x7a3a14));c_.position.y=.056;g.add(c_)}
 else if(k==='choco'){Bx(.2,.03,.1,0x5a2e1a,0,.02,0);Bx(.12,.032,.102,0xc9a24a,.05,.02,0);Bx(.08,.034,.104,0x8a1f2b,-.06,.02,0)}
 else if(k==='cola'){Cy(.08,.06,.24,0xd9382c,.12);Cy(.082,.075,.05,0xf6ecd0,.17);Cy(.085,.085,.02,0xf6ecd0,.25);const st=Cy(.008,.008,.14,0xffffff,.32,.02);st.rotation.z=.2}
 else if(k==='espresso'){/* QA195: 받침 위 작은 에스프레소 잔 */Cy(.095,.085,.014,0xf6f2ea,.007);Cy(.05,.038,.075,0xf6f2ea,.052);Cy(.046,.046,.006,0x2a170c,.087);Cy(.044,.044,.003,0x7a4a26,.0905);const hd=new THREE.Mesh(new THREE.TorusGeometry(.022,.007,6,12,Math.PI),mat(0xf6f2ea));hd.rotation.z=-Math.PI/2;hd.position.set(.052,.055,0);g.add(hd)}
 else if(k==='eclair'){/* QA478: 접시 위 초콜릿 에클레르 */Cy(.11,.1,.012,0xf6f2ea,.006,0,0,20);const b=Cy(.034,.034,.13,0xd9a35a,.046,0,0,14);b.rotation.z=Math.PI/2;[-.065,.065].forEach(x=>{const e=Sp(.034,0xd9a35a,x,.046,0)});const gl=new THREE.Mesh(new THREE.SphereGeometry(.034,14,10),mat(0x3b1d0e));gl.scale.set(2.5,.32,.82);gl.position.y=.073;g.add(gl)}
 else if(k==='millef'){/* QA478: 파이 세 겹 + 크림 두 겹 + 흰 설탕옷과 초콜릿 줄 */Cy(.11,.1,.012,0xf6f2ea,.006,0,0,20);[.022,.058,.094].forEach(y=>Bx(.13,.012,.07,0xd9a35a,0,y,0));[.04,.076].forEach(y=>Bx(.124,.024,.064,0xfff1d0,0,y,0));Bx(.13,.006,.07,0xfbf7f0,0,.103,0);[-.04,-.013,.014,.041].forEach(x=>Bx(.006,.002,.07,0x3b1d0e,x,.107,0))}
 else if(k==='macaron'){/* QA478: 접시 위 클래식 마카롱 세 개(초콜릿·커피·라즈베리) */Cy(.11,.1,.012,0xf6f2ea,.006,0,0,20);[[0x6b3a1e,-.045,.02],[0xd9b48a,.045,.02],[0xd9607a,0,-.035]].forEach(([c,x,z])=>{Cy(.036,.034,.016,c,.022,x,z,18);Cy(.032,.032,.008,0xfff1d0,.034,x,z,18);Cy(.034,.036,.016,c,.046,x,z,18)})}
 else if(k==='vinchaud'||k==='diabolo'){/* QA478: 유리잔 음료 — 뱅 쇼(손잡이 잔·오렌지·계피) / 디아볼로 망트(긴 잔·빨대) */const vc=k==='vinchaud',H=vc?.11:.15,R=vc?.05:.042,liq=new THREE.Mesh(new THREE.CylinderGeometry(R-.004,R*.82-.004,H-.02,18),new THREE.MeshPhongMaterial({color:vc?0x8a1d27:0x6fcf8f,shininess:60}));liq.position.y=H/2-.004;g.add(liq);const gls=new THREE.Mesh(new THREE.CylinderGeometry(R,R*.82,H,18,1,true),new THREE.MeshPhongMaterial({color:0xeaf6f6,transparent:true,opacity:.3,shininess:120,depthWrite:false,side:THREE.DoubleSide}));gls.position.y=H/2;g.add(gls);Cy(R*.82,R*.82,.008,0xdfe9ea,.004,0,0,18);
  if(vc){const hd=new THREE.Mesh(new THREE.TorusGeometry(.03,.007,6,12,Math.PI),new THREE.MeshPhongMaterial({color:0xeaf6f6,transparent:true,opacity:.55}));hd.rotation.z=-Math.PI/2;hd.position.set(R,.055,0);g.add(hd);const o=Cy(.032,.032,.008,0xf2a23a,H-.012,0,.018,16);o.rotation.x=.5;const cs=Bx(.012,.13,.012,0x8a5a34,-.018,H*.62,-.01);cs.rotation.z=.25}
  else{const st=Cy(.006,.006,.19,0xfbf7f0,.12,.014,0,8);st.rotation.z=-.16;Sp(.016,0xeafaf0,-.01,H-.03,.01);Sp(.014,0xeafaf0,.012,H-.045,-.012)}}
 else if(k==='liegeois'){/* QA478: 굽 달린 유리잔에 커피 아이스크림 + 샹티이 크림 */Cy(.045,.05,.008,0xdfe9ea,.004,0,0,16);Cy(.008,.008,.04,0xdfe9ea,.028,0,0,8);const cup=new THREE.Mesh(new THREE.CylinderGeometry(.058,.028,.12,18),new THREE.MeshPhongMaterial({color:0x8a5a34,shininess:50}));cup.position.y=.108;g.add(cup);Cy(.058,.058,.012,0xc79a6c,.172,0,0,18);[[0,.195,0,.04],[-.022,.19,.014,.028],[.022,.19,-.012,.028],[0,.225,0,.026]].forEach(([x,y,z,r])=>Sp(r,0xfffaf0,x,y,z));Sp(.01,0x3b1d0e,0,.252,0);const wf=Bx(.03,.07,.004,0xd9a35a,.03,.22,-.02);wf.rotation.z=-.35}
 else if(k==='chocchaud'){/* QA478: 받침 위 잔에 담긴 진한 쇼콜라 쇼 + 크림 한 덩이 */Cy(.115,.1,.014,0xf6f2ea,.007,0,0,20);Cy(.07,.05,.095,0xf6f2ea,.061,0,0,20);Cy(.065,.065,.006,0x4a2412,.107,0,0,20);Sp(.026,0xfffaf0,.008,.118,0);const hd=new THREE.Mesh(new THREE.TorusGeometry(.026,.008,6,12,Math.PI),mat(0xf6f2ea));hd.rotation.z=-Math.PI/2;hd.position.set(.07,.064,0);g.add(hd)}
 else if(k==='allonge'){/* QA477: 받침 위 조금 큰 잔에 담긴 긴 블랙 커피 */Cy(.11,.096,.014,0xf6f2ea,.007,0,0,20);Cy(.062,.046,.105,0xf6f2ea,.066,0,0,20);Cy(.057,.057,.006,0x2a170c,.117,0,0,20);Cy(.05,.05,.003,0x6a4226,.1205,0,0,16);const hd=new THREE.Mesh(new THREE.TorusGeometry(.027,.008,6,12,Math.PI),mat(0xf6f2ea));hd.rotation.z=-Math.PI/2;hd.position.set(.062,.068,0);g.add(hd)}
 else if(k==='creme'){/* QA476: 받침 위 도자기 잔에 담긴 크림커피 */Cy(.115,.1,.014,0xf6f2ea,.007,0,0,20);Cy(.068,.046,.09,0xf6f2ea,.059,0,0,20);Cy(.063,.063,.006,0xc79a6c,.102,0,0,20);Cy(.04,.04,.004,0xf3e2c8,.105,0,0,16);const hd=new THREE.Mesh(new THREE.TorusGeometry(.026,.008,6,12,Math.PI),mat(0xf6f2ea));hd.rotation.z=-Math.PI/2;hd.position.set(.068,.062,0);g.add(hd);const spn=Bx(.012,.004,.075,0xcfd3d6,-.085,.016,.01);spn.rotation.y=.5}
 else if(k==='parfait'){/* QA476: 견과 알갱이를 붙인 초콜릿 코팅 막대 아이스크림 */const ch=new THREE.MeshPhongMaterial({color:0x5a3018,shininess:30,specular:0x3a2416});Bx(.016,.08,.006,0xd9b878,0,.035,0);const body=new THREE.Mesh(new THREE.CylinderGeometry(.038,.038,.11,20),ch);body.scale.z=.5;body.position.y=.13;g.add(body);const tp=new THREE.Mesh(new THREE.SphereGeometry(.038,20,10,0,Math.PI*2,0,Math.PI/2),ch);tp.scale.z=.5;tp.position.y=.185;g.add(tp);const bt=new THREE.Mesh(new THREE.SphereGeometry(.038,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),ch);bt.scale.z=.5;bt.position.y=.075;g.add(bt);for(let i=0;i<14;i++){const a=i*2.399,y=.085+(i/14)*.1;Sp(.007,0xe2c08a,Math.cos(a)*.036,y,Math.sin(a)*.019)}}
 else if(k==='cone'){/* QA476: 와플 콘 + 종이 슬리브 + 바닐라·딸기 두 덩이 */const cn=Cy(.046,.004,.15,0xd9a35a,.075,0,0,16);Cy(.04,.02,.07,0xf6ecd0,.06,0,0,16);Cy(.0405,.034,.018,0xb3202e,.085,0,0,16);Cy(.05,.046,.012,0xc98f47,.152,0,0,16);const s1=new THREE.Mesh(new THREE.SphereGeometry(.05,14,10),mat(0xfff1d0));s1.position.y=.18;g.add(s1);const s2=new THREE.Mesh(new THREE.SphereGeometry(.042,14,10),mat(0xf2a9b8));s2.position.y=.235;g.add(s2)}
 else if(['americano','coffee','latte','tea'].includes(k)){const col={americano:0xf6ecd0,coffee:0xf6ecd0,latte:0xffffff,tea:0xdcefd8}[k],sl={americano:0x8a5a34,coffee:0x8a5a34,latte:0xe9a8b4,tea:0x6f9470}[k];Cy(.07,.055,.2,col,.1);Cy(.073,.065,.07,sl,.1);Cy(.075,.075,.025,0x3a1f33,.21)}
 else if(k==='hotdog'){const b=Cy(.05,.05,.26,0xf0d49a,.06);b.rotation.z=Math.PI/2;const s_=Cy(.03,.03,.32,0xb5472f,.09);s_.rotation.z=Math.PI/2;const m=Cy(.01,.01,.26,0xf2c230,.12);m.rotation.z=Math.PI/2}
 else if(k==='nacho'){Bx(.22,.05,.16,0xf6ecd0,0,.03,0);for(let i=0;i<5;i++){const c=Cy(0,.05,.03,0xf2b230,.08,-.07+i*.035,(i%2)*.03-.015,3);c.rotation.x=Math.PI/2}Cy(.035,.035,.03,0xf2c230,.07,.07,.04)}
 else if(k==='pretzel'){const t=new THREE.Mesh(new THREE.TorusGeometry(.08,.025,6,14),mat(0xa0622c));t.position.y=.12;g.add(t)}
 else if(k==='churro'){Cy(.05,.04,.1,0xf6ecd0,.05);[-.02,.02].forEach((x,i)=>{const c=Cy(.015,.015,.26,0xc98a3e,.17,x);c.rotation.z=i?.1:-.1})}
 else if(k==='ice'){
 const tx=foodDesignTextures(),cone=new THREE.Mesh(new THREE.CylinderGeometry(.066,.004,.225,40),new THREE.MeshPhongMaterial({map:tx.waffle,bumpMap:tx.waffle,bumpScale:.003,color:0xeab67b,shininess:8}));cone.position.y=.1125;g.add(cone);
 const cream=new THREE.Group();cream.position.y=.225;g.add(cream);const vanilla=new THREE.MeshPhongMaterial({color:0xfff2df,shininess:42,specular:0x827665});
 const core=new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(0,0),new THREE.Vector2(.062,.004),new THREE.Vector2(.060,.025),new THREE.Vector2(.044,.078),new THREE.Vector2(.027,.127),new THREE.Vector2(.012,.170),new THREE.Vector2(0,.19)],40),vanilla);cream.add(core);
 const vertices=[],uv=[],indices=[],steps=180,rings=12,turns=3.45;
 for(let i=0;i<=steps;i++){const u=i/steps,angle=u*Math.PI*2*turns,rad=.058*Math.pow(1-u,.88),y=.012+.185*u,thick=.018*Math.pow(1-u,.48)+.0015,cx=Math.cos(angle)*rad,cz=Math.sin(angle)*rad;
 for(let j=0;j<=rings;j++){const v=j/rings*Math.PI*2;vertices.push(cx+Math.cos(angle)*Math.cos(v)*thick,y+Math.sin(v)*thick*.78,cz+Math.sin(angle)*Math.cos(v)*thick);uv.push(u,j/rings);if(i<steps&&j<rings){const q=i*(rings+1)+j;indices.push(q,q+1,q+rings+1,q+1,q+rings+2,q+rings+1)}}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();cream.add(new THREE.Mesh(geo,vanilla));
 const curl=[];for(let i=0;i<=20;i++){const u=i/20;curl.push(new THREE.Vector3(-.009+.025*u*u,.190+.026*u,.002))}cream.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curl),20,.0035,8,false),vanilla));
 const drips=[];for(let i=0;i<5;i++){const a=i*Math.PI*2/5,d=Sp(.0075,0xffefdb,Math.cos(a)*.060,.220,Math.sin(a)*.060);d.visible=false;drips.push(d)}g.userData.ice={cream,drips};
 }
 else if(k==='candy'){
 const tx=foodDesignTextures();Cy(.007,.007,.28,0xf1e7d1,.14,0,0,16);const face=new THREE.MeshPhongMaterial({map:tx.candy,color:0xffffff,shininess:100,specular:0xa9a7a1}),rim=new THREE.MeshPhongMaterial({color:0xf2c95f,shininess:85});
 const disc=new THREE.Mesh(new THREE.CylinderGeometry(.093,.093,.022,64,1,false),[rim,face,face]);disc.rotation.x=Math.PI/2;disc.position.y=.355;g.add(disc);
 }
 else if(k==='wine'||k==='wwine'||k==='kir'){const gl=new THREE.MeshPhongMaterial({color:0xf4f8f6,transparent:true,opacity:.38,shininess:120,specular:0xffffff});Cy(.042,.042,.008,0xeef2f0,.004);Cy(.006,.006,.12,0xeef2f0,.066);const bw=Cy(.05,.03,.1,0xffffff,.17);bw.material=gl;Cy(.044,.03,.05,k==='wine'?0x6a0f1e:k==='kir'?0xa8203a:0xe3cf7a,.15)}
 else if(k==='cheese'){Bx(.26,.022,.17,0x8a5a34,0,.011,0);[[-.06,.02,0xf2c94c],[.03,-.03,0xf6e3a0],[.07,.04,0xe8b84a]].forEach(([x,z,c])=>{const w=Cy(.055,.055,.045,c,.045,x,z,3);w.rotation.y=x*9});Sp(.018,0x7a2a4a,-.1,.035,-.05);Sp(.018,0x7a2a4a,-.085,.035,-.065);Sp(.018,0x3f6b3a,.1,.035,-.05)}
 else if(k==='cake'){Bx(.14,.09,.14,0xe9a8b4,0,.05,0);Bx(.145,.025,.145,0xfff0c8,0,.105,0);Sp(.02,0xc0392b,0,.13,0)}
 else if(k==='croi'){const t=new THREE.Mesh(new THREE.TorusGeometry(.07,.035,6,10,Math.PI),mat(0xd99a3e));t.rotation.x=-Math.PI/2;t.position.y=.04;g.add(t)}
 else Bx(.14,.2,.06,k==='snack'?0x9a6ad6:0xcccccc,0,.1,0);
 g.scale.setScalar(1.2);if(!isFlower(k)){const food=new THREE.Group();food.scale.setScalar(1.3);while(g.children.length)food.add(g.children[0]);g.add(food)}return g}
function setCarry(ch,items){ch.userData.carryItems=items.slice();const u=ch.userData,n=ch.children[0];if(u.carry&&u.carry.holds)u.carry.holds.forEach(h=>{if(h.parent)h.parent.remove(h)})/* 손에 붙였던 것 떼기 */;if(u.carry&&u.carry.g)n.remove(u.carry.g);u.carry=null;if(u.arms)u.arms.forEach(a=>a.rotation.x=0);if(!items.length)return;
 const g=new THREE.Group();n.add(g);const ms=[];
 if(items.length<=2){/* 12/22 08:10 서인님 「간식 · 꽃이 손에 안 잡히는 경우 — 반드시 손에 쥐게」: 몸 앞 고정 자리(±0.44, 0.95, 0.5)에 띄우던 것을 → 팔(손) 자식으로 붙임. 팔 끝(손) 위치를 팔 모양에서 재서, 물건 아래 35% 지점을 손에 쥐고 똑바로 세움 */
  items.forEach((it,i)=>{const m=itemMesh(it.k),arm=ch!==me&&u.arms&&u.arms[i?0:1]/* 내 캐릭터는 carryPose(QA115)가 매 프레임 손 위치에 맞춰 쥐므로 그대로 */;m.userData.item=it;ms.push(m);
   if(!arm){m.position.set(i?-.44:.44,.95*(u.bodyK||1),.5);m.scale.setScalar(1.2);m.userData.b=1.2;g.add(m);return}
   arm.rotation.x=-1.15;ch.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(arm.matrixWorld).invert(),hb=new THREE.Box3(),tmp=new THREE.Box3();arm.traverse(o=>{if(o.isMesh&&o.geometry&&!(o.userData&&o.userData.item)){o.geometry.computeBoundingBox();tmp.copy(o.geometry.boundingBox).applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));hb.union(tmp)}});
   const handY=hb.isEmpty()?-.55:hb.min.y+Math.min(.06,(hb.max.y-hb.min.y)*.08),nws=n.getWorldScale(new THREE.Vector3()).y,aws=arm.getWorldScale(new THREE.Vector3()).y,s=1.2*nws/(aws||1);
   m.updateMatrixWorld(true);const ib=new THREE.Box3().setFromObject(m),ih=ib.isEmpty()?.3:ib.max.y-ib.min.y,iy0=ib.isEmpty()?0:ib.min.y-m.position.y;
   const hold=new THREE.Group();hold.position.set(0,handY,.02);hold.rotation.x=1.15/* 팔이 앞으로 든 만큼 되돌려 물건은 똑바로 */;arm.add(hold);m.scale.setScalar(s);m.position.set(0,-(iy0+ih*.35)*s,.03);m.userData.b=s;hold.add(m)})}
 else{const tr=new THREE.Group();tr.position.set(0,1.0*(u.bodyK||1),.55);g.add(tr);B(.92,.03,.5,0x7a1f3d,0,0,0,tr);B(.92,.05,.03,BR,0,.03,.24,tr);B(.92,.05,.03,BR,0,.03,-.24,tr);
  items.forEach((it,i)=>{const m=itemMesh(it.k),c=i%3,r=Math.floor(i/3);m.position.set(-.27+c*.27,.02,-.11+r*.22);m.scale.setScalar(1.02);m.userData.b=1.02;tr.add(m);m.userData.item=it;ms.push(m)})}
 u.carry={g,n:items.length,ms,holds:ms.map(m=>m.parent).filter(p=>p&&p!==g)};if(u.arms){u.arms[1].rotation.x=-1.15;if(items.length>1)u.arms[0].rotation.x=-1.15}}
function cafeCt189(){if(VEN.cafe.ct)return;let top=null;S.traverse(o=>{if(!top&&o.userData&&o.userData.cafeTop)top=o});if(!top)return;const bb=new THREE.Box3().setFromObject(top),x=bb.min.x+.2,z=Math.min(bb.max.z-.5,Math.max(bb.min.z+.5,VEN.cafe.pt.z-.5))/* 바리스타 앞 진열 유리 옆 빈 자리 */;let y=bb.max.y;try{const R=new THREE.Raycaster(new THREE.Vector3(x,2.2,z),new THREE.Vector3(0,-1,0),0,1.6);R.camera=C;const objs=[];S.traverse(o=>{if(o.isMesh&&o.visible&&!(o.material&&o.material.visible===false))objs.push(o)});const h=R.intersectObjects(objs,false)[0];if(h)y=h.point.y/* 실제 보이는 상판 높이(깊이 보정 후) */}catch(e){}VEN.cafe.ct=[x,y,z];VEN.cafe.ctAxis='z'}
let CTRG=null;
function counterShow(items){if(CTRG){S.remove(CTRG);INTER.splice(INTER.indexOf(CTRG.userData.hb),1);S.remove(CTRG.userData.hb);CTRG=null}if(!items.length)return;try{if(ORD&&ORD.v==='cafe')cafeCt189()}catch(e){}const V=VEN[ORD&&VEN[ORD.v]?ORD.v:'shop'],pt=V.pt,ct=V.ct,g=new THREE.Group();g.position.set(ct?ct[0]:5.85,ct?ct[1]:1.16,ct?ct[2]:pt.z);S.add(g);if(ct&&me&&curZone(me)==='B')g.visible=true;
 items.forEach((k,i)=>{const m=itemMesh(k),o=(i-(items.length-1)/2)*.3,az=V.ctAxis==='z';m.position.set(ct&&!az?o:0,0,ct&&!az?0:o);g.add(m)});const hb=ct?hitbox(ct[0],ct[1]+.4,ct[2],Math.max(.8,items.length*.32),.8,.8,{fn:()=>A.oget(),pt:{x:pt.x,z:pt.z,zone:pt.zone}}):hitbox(5.85,1.75,pt.z,.8,.8,Math.max(.8,items.length*.32),{fn:()=>A.oget(),pt:{x:pt.x,z:pt.z,zone:pt.zone}});g.userData.hb=hb;CTRG=g}
const LUC={trash2:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',share:'<path d="M4.8 4h14.4a1.8 1.8 0 0 1 1.56 2.7L13.36 19.5a1.8 1.8 0 0 1-3.32-.51L8.5 12 3.53 7.08A1.8 1.8 0 0 1 4.8 4Z"/><path d="m8.5 12 6.5-3.5"/>',avatar:'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',cpause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',volon:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',voloff:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',giftmenu:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8H7.5A2.5 2.5 0 1 1 10 5.5L12 8Zm0 0h4.5A2.5 2.5 0 1 0 14 5.5L12 8Z"/>',cresume:'<polygon points="6 3 20 12 6 21 6 3"/>',screq:'<rect width="20" height="16" x="2" y="4" rx="2"/> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',music:'<path d="M9 18V5l12-2v13"/> <circle cx="6" cy="18" r="3"/> <circle cx="18" cy="16" r="3"/>',musicoff:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/> <line x1="22" x2="16" y1="9" y2="15"/> <line x1="16" x2="22" y1="9" y2="15"/>',tix:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/> <path d="M13 5v2"/> <path d="M13 17v2"/> <path d="M13 11v2"/>',bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/> <path d="M3 6h18"/> <path d="M16 10a4 4 0 0 1-8 0"/>',tt:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/> <path d="m6.2 5.3 3.1 3.9"/> <path d="m12.4 3.4 3.1 4"/> <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',sitnear:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/> <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/> <path d="M5 18v2"/> <path d="M19 18v2"/>',standme:'<path d="m18 9-6-6-6 6"/> <path d="M12 3v14"/> <path d="M5 21h14"/>',cstand:'<path d="M9 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',oget:'<path d="M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4"/> <path d="M10 22 9 8"/> <path d="m14 22 1-14"/> <path d="M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z"/>',eatn:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/> <path d="M7 2v20"/> <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',trash:'<path d="M3 6h18"/> <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/> <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/> <line x1="10" x2="10" y1="11" y2="17"/> <line x1="14" x2="14" y1="11" y2="17"/>',exithall:'<path d="M13 4h3a2 2 0 0 1 2 2v14"/> <path d="M2 20h3"/> <path d="M13 20h9"/> <path d="M10 12v.01"/> <path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/>',goup:'<path d="m5 12 7-7 7 7"/> <path d="M12 19V5"/>',csnd:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/> <path d="M16 9a5 5 0 0 1 0 6"/> <path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',csndx:'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/> <line x1="22" x2="16" y1="9" y2="15"/> <line x1="16" x2="22" y1="9" y2="15"/>',cfull:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/> <path d="M21 8V5a2 2 0 0 0-2-2h-3"/> <path d="M3 16v3a2 2 0 0 0 2 2h3"/> <path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',cfullx:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/> <path d="M21 8h-3a2 2 0 0 1-2-2V3"/> <path d="M3 16h3a2 2 0 0 1 2 2v3"/> <path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',cstart:'<polygon points="19 20 9 12 19 4 19 20"/> <line x1="5" x2="5" y1="19" y2="5"/>',clive:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/> <circle cx="9" cy="7" r="4"/> <path d="M22 21v-2a4 4 0 0 0-3-3.87"/> <path d="M16 3.13a4 4 0 0 1 0 7.75"/>',reel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="7.5" r="1.6"/><circle cx="12" cy="16.5" r="1.6"/><circle cx="7.5" cy="12" r="1.6"/><circle cx="16.5" cy="12" r="1.6"/>',icecream:'<path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11"/><path d="M17 7A5 5 0 0 0 7 7"/><path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4"/>',popcorn:'<path d="M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4"/> <path d="M10 22 9 8"/> <path d="m14 22 1-14"/> <path d="M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z"/>',soda:'<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/> <path d="M5 8h14"/> <path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/> <path d="m12 8 1-6h2"/>',coffee:'<path d="M10 2v2"/> <path d="M14 2v2"/> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/> <path d="M6 2v2"/>',ticket:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/> <path d="M13 5v2"/> <path d="M13 17v2"/> <path d="M13 11v2"/>'};
const lucide=(k,sz=22)=>`<svg class="lucide" viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${LUC[k]||''}</svg>`;
let NEARSP=null;
let QA88_N=0,QA115_OFF=false;
function refreshMe(){const n=HELD.length,was=Math.max(0,QA88_N-1),now=Math.max(0,n-1);if(n>QA88_N||!n)QA115_OFF=false;if(now>was&&!(window.QA342&&QA342.locked()))toast(`나머지 ${now-was}개는 가방에 넣었어요`);QA88_N=n;if(me)setCarry(me,QA115_OFF?[]:HELD.slice(0,1))/* QA115: 다 먹으면 손은 빈손, 나머지는 가방에 그대로 *//* QA96: 손에는 1개만, 나머지는 가방 */;hudUpd()}
function objectParticle(text){const last=String(text).trim().slice(-1),code=last.charCodeAt(0);if(code>=0xAC00&&code<=0xD7A3)return (code-0xAC00)%28?'을':'를';if(/\d/.test(last))return '013678'.includes(last)?'을':'를';return '를'}
let GIFT_TARGET=null;
const GIFT_EATERS=new Set();
let GIVE_OFFER=null;
function dismissActor(){const session=ACTOR_SESSION;ACTOR_SESSION=null;if(session&&session.target&&$('actorMenu'))window.QA_BYE={g:session.target,t:performance.now()}/* 285(12/16 03:55 서인님 「세 번째 클릭은 다시 팝오버」): 실제로 떠 있던 메뉴를 닫을 때만 「방금 닫음」 — 메뉴 없이 다시 누르면 바로 뜸 */;const el=$('actorMenu');if(el)el.remove();{const lv=$('npcSpeech');if(lv)lv.textContent=''}/* 사용성 m11: 대화를 끝내면 읽기 영역도 비움 */GIFT_TARGET=null;if(!session)return;
 if(session.cam){try{if(session.cam.cut){(session.cam.hid||[]).forEach(o=>{o.visible=true});qa49Fade();camYaw=camYawS=session.cam.yaw;yawV=0;camPitch=camPitchT=session.cam.pitch;camDist=camDistT=session.cam.dist;window.QA49CAM=null;snapCam=true}else{camPitchT=session.cam.pitch;camDistT=session.cam.dist}}catch(e){}}
 const u=session.target.userData;u.interactionPause=false;
 if(me&&me.userData.after===session.finish){me.userData.path=[];me.userData.after=null;me.userData.spot=null;me.userData.navRequest=null}
 if(!u.giftEating&&!u.flowerPurchase){u.path=session.saved.path;u.spot=session.saved.spot;u.after=session.saved.after;u.roamActive=session.saved.roamActive}
 hudUpd()}
function actorFrontPoint(target){const u=target.userData,zone=curZone(target),r=target.rotation.y;
 /* QA317: NPC가 어느 쪽을 보고 있든 내가 있는 쪽에서 다가가고 NPC가 나를 돌아봄 — 카운터 직원(손님 쪽이 정해져 있음)과 다른 유저는 예전처럼 정면으로.
    앉아 있는 NPC는 고개만 돌릴 수 있어서 등 뒤(±109° 밖)로는 가지 않음 */
 if(me&&target!==me&&!u.remote&&!u.counterStaff&&curZone(me)===zone){const dx=me.position.x-target.position.x,dz=me.position.z-target.position.z,dm=Math.hypot(dx,dz),b=Math.atan2(dx,dz),arc=u.seat?1.25:4/* 316(12/16 09:17 서인님 「앉은 NPC 는 몸통 그대로, 고개만 나에게」): 고개가 돌 수 있는 범위(±1.3) 안에서만 다가감(예전 ±1.9 는 고개가 다 못 돌아 등 뒤처럼 보임) */,okA=a=>Math.abs(Math.atan2(Math.sin(a-r),Math.cos(a-r)))<=arc;
  const near_=u.seat?2.3:1.25/* 280(12/16 02:19 서인님 「조금 더 가까이 — 파리지앵 장 정도」): 서 있는 NPC 는 1.25m 안일 때만 걷지 않음(앉은 NPC 는 의자 때문에 그대로) */;if(dm>=(u.seat?1:.8)&&dm<=near_&&okA(b)&&(!u.seat||Math.abs(Math.atan2(Math.sin(b-r),Math.cos(b-r)))<=.7)/* 303: 앉은 NPC 는 거의 정면(±40°)일 때만 제자리 */&&!blocked(me.position.x,me.position.z,u.lvl))return {x:me.position.x,z:me.position.z,zone};/* 이미 말 걸 만한 거리면 걷지 않음 */
  for(const d of (u.seat?[1.4,1.7,2,2.4,2.8,3.2]:[1.05,1.25,1.4,1.7,2,2.4,2.8,3.2])/* 280: 서 있는 NPC 는 1.05m 부터 */)for(const turn of [0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6,2.2,-2.2,Math.PI]){const a=(u.seat?r:b)+turn/* 303(12/16 서인님): 앉은 NPC 는 그 사람 정면부터 찾아 마주 봄 */;if(!okA(a))continue;const x=target.position.x+Math.sin(a)*d,z=target.position.z+Math.cos(a)*d;
   if(zoneOf(x,z,u.lvl)===zone&&!blocked(x,z,u.lvl)&&furnitureRoute(me,x,z,zone))return {x,z,zone}}}
 for(const d of [1.4,1.7,2,2.4,2.8,3.2])for(const turn of [0,.35,-.35,.7,-.7,1.1,-1.1,Math.PI]){
  const x=target.position.x+Math.sin(r+turn)*d,z=target.position.z+Math.cos(r+turn)*d;
  if(zoneOf(x,z,u.lvl)===zone&&!blocked(x,z,u.lvl)&&(!me||curZone(me)!==zone||furnitureRoute(me,x,z,zone)))return {x,z,zone}}
 return null}
function qaNpcReachablePoint(target){
 let p=actorFrontPoint(target);if(p||!me||target.userData.remote)return p;
 const u=target.userData,zone=curZone(target);
 if(u.seat||u.counterStaff||u.trayVendor||zone!==curZone(me))return null;
 const origin=target.position.clone(),origHome=u.roamHome&&u.roamHome.clone(),lvl=u.lvl;
 for(const radius of [1.0,1.6,2.4,3.2,4.0,5.2])for(let n=0;n<24;n++){
   const a=n*Math.PI/12,x=origin.x+Math.sin(a)*radius,z=origin.z+Math.cos(a)*radius;
   if(zoneOf(x,z,lvl)!==zone||blocked(x,z,lvl)||npcAtBoard(x,z,lvl))continue;
   if(!furnitureRoute(me,x,z,zone))continue;
   target.position.set(x,origin.y,z);u.path=[];u.spot=null;u.after=null;
   u.roamHome=target.position.clone();u.roamNext=performance.now()/1000+12;
   p=actorFrontPoint(target);if(p)return p;
 }
 target.position.copy(origin);u.roamHome=origHome||origin;return null;
}
function actx(k,t){if(!ACTOR_CTX.some(x=>x[0]===k))ACTOR_CTX.push([k,t]);setTimeout(()=>{try{hudUpd()}catch(e){}},0);return ''}
function showActorMenu(target,localMenu){window.ACTOR_CTX=[];if(window.QA_BYE&&QA_BYE.g===target&&performance.now()-QA_BYE.t<900)return;/* 사용성 167: 「다음에 봐요」 직후 같은 탭이 바닥 NPC 를 다시 짚어 메뉴가 되살아나지 않게 */if(!target.userData.remote&&!localMenu){npcCard(target,target.userData.displayName);return}const u_=target.userData,useLabel=u_.trayVendor?'구경하기':u_.buff?'퀴즈 풀기':u_.counterStaff?(VSTAFF.shop===target||VSTAFF.cafe===target?'주문하기':'티켓 받기'):'';let el=$('actorMenu');if(!el){el=document.createElement('div');el.id='actorMenu';el.setAttribute('role','menu');document.body.appendChild(el)}
 el.dataset.dialogue=u_.remote?'remote':'npc';delete el.dataset.awaiting;el.setAttribute('aria-label',target.userData.displayName+'에게 대답하기');el.classList.toggle('cine-npc-menu',!u_.remote)/* 14-C-5: Figma NPC / Choice menu 마스터 */;const bt=(a,ic,t)=>'<button role="menuitem"'+(u_.remote?' class="cine-hud-action" data-style="liquid" data-size="medium"':' class="cine-npc-choice" data-role="standard"'/* 12/26 06:44 서인님: 「다음에 봐요」도 같은 글자색 */)+' data-a="'+a+'">'+(u_.remote?'<span>'+t+'</span>':'<span class="cine-choice-label"><span class="cine-choice-text">'+t+'</span></span>')+'</button>'/* QA20: 액션 칩은 아이콘 없이 글자만 */;const hint_=!u_.remote&&typeof QA18_GIFT!=='undefined'&&QA18_GIFT[u_.displayName];
 if(u_.buff&&!u_.remote){/* QA39: 알프레도 할아버지 — '대화하기'를 누르면 퀴즈. 일반 말걸기 없음 */el.innerHTML=(typeof hasInv==='function'&&hasInv()?bt('actorClub','','아지트 가기'):bt('actorUse','','퀴즈 풀기'))+actx('actorGift','선물이 있어요')+actx('actorPhotoCam','함께 사진찍기')+bt('actorBye','','다음에 봐요')/* 12/11 22:02 서인님: 선물 · 함께 사진찍기는 기본 메뉴에 항상 *//* QA94: 초대장이 있으면 아지트 안내 · 들고 있으면 선물 *//* QA75: 알프레도는 퀴즈 풀기 하나만 */;if(!(typeof hasInv==='function'&&hasInv()))try{sayB(target,'허허, 영화 퀴즈 하나 풀어 볼래요? 맞히면 특별한 곳에 초대할게요.',8)}catch(e){}/* QA366: 퀴즈를 할지 먼저 묻고, '퀴즈 풀기'를 눌러야 시작 */{const c=$('qa17cta');if(c)c.hidden=true}actorMenuTick();return}
 const _giv=typeof qa295Has==='function'?qa295Has():HELD.length;el.innerHTML=u_.remote?((_giv?actx('actorGift','선물하기'):'')+bt('actorClap','','박수')+bt('actorPraise','','패션이 멋져요'/* 208(12/15 서인님): 글자 옆 하트 제거 */)/* 168: 다른 유저에게도 */+bt('actorFollow','','따라가기')):((u_.boothStaff?bt('boxBuy','','티켓 구매하기')/* 294(12/16 05:54 서인님): 매표소 팝오버 */:useLabel&&!u_.trayVendor/* 12/22 12:34 서인님: 꽃 파는 소녀 = 미션 NPC — 미션 버튼은 step 메뉴(cineDlgBtns)에서 */?bt('actorUse','',u_.trayVendor?'꽃을 사고 싶어요':u_.counterStaff?(useLabel==='주문하기'?'주문하기'/* 204 v9 · 12/21 06:39 서인님: 크루아상 이모지 삭제 */:'티켓을 받고 싶어요'):useLabel):'')+(u_.ticketHall?boxStaffBtns(u_,bt)/* 12/21: 티켓 주기 → 입장하기 *//* 198: 맨 위 */:'')+(/* 237(12/15 19:22 서인님): 직원 NPC(매점 · 카페 · 매표소 · 검표원)는 업무만 */((u_.counterStaff&&!u_.trayVendor)||!!u_.ticketHall||(typeof STAFF!=='undefined'&&Object.values(STAFF).includes(target)))?(u_.boothStaff?'':bt('actorBye','',u_.ticketHall?'괜찮아요':'닫기'))/* 12/21: 검표원은 「괜찮아요」 */:((typeof cineDlgBtns==='function'?cineDlgBtns(target,bt):'')/* 12/22 12:14 서인님: 피그잼 NPC 대화 규칙 — 만남 단계(처음 · 구면 · 친구) × step 별 메뉴(script npc-dialogue-steps-20261222) */+actx('actorGift','선물하기')+actx('actorPhotoCam','함께 사진찍기')+bt('actorBye','','다음에 봐요'/* 305(12/16 07:52 서인님): 대화 종료 → 다음에 봐요 */))))/* 12/11 22:02 서인님: 대화 · 선물 · 함께 사진찍기는 기본 메뉴에 항상 *//* QA263·271: NPC = 말걸기 · 선물하기 · 같이 사진찍기 (누르면 자기소개는 자동) */;{const c=$('qa17cta');if(c)c.hidden=true}actorMenuTick()}
function selectAvatar(target,opt={}){if(target&&target.userData&&target.userData.counterStaff&&!target.userData.trayVendor&&typeof cineStaffTap==='function'){const k_=VSTAFF.shop===target?'shop':VSTAFF.cafe===target?'cafe':target.userData.boothStaff?'booth':null;if(k_&&window.__STPT&&__STPT[k_]){cineStaffTap(k_,__STPT[k_]);return}}/* 292(12/16 05:54 서인님 「모든 직원 상호작용 = 인사 + 팝오버」): 매점 · 카페 · 매표소 직원을 눌러도 카운터와 같은 흐름 */if(!me||!target||target===me||!target.visible)return;if(curZone(target)!==curZone(me)){toast('같은 공간의 아바타를 선택해 주세요');return}
 dismissActor();const u=target.userData,session={target,phase:'approach',saved:{path:[...(u.path||[])],spot:u.spot,after:u.after,roamActive:u.roamActive}};ACTOR_SESSION=session;
 u.interactionPause=true;u.path=[];u.spot=null;u.after=null;u.roamActive=false;u.walkVel=0;
 const mu=me.userData;mu.manualVX=mu.manualVZ=0;mu.manualDrift=mu.manualMoving=false;Object.keys(K).forEach(k=>K[k]=0);
 session.gift=!!opt.gift;const seatNear=!!me.userData.seat&&(me.userData.seat.kind==='cine'||opt.seated/* 12/22 05:23: 앉아서 대화하기 = 앉은 채로 */)&&Math.hypot(target.position.x-me.position.x,target.position.z-me.position.z)<3.2;/* QA94: 앉은 채 가까운 상대는 일어나지 않고 바로 메뉴 → 303(12/16 07:52 서인님 「일어서서 NPC 앞으로 가 마주 보고」): 상영관 좌석(영화 관람 중)만 예외, 그 밖의 의자는 일어나서 앞으로 감(앉은 NPC 도 같음) */if(me.userData.seat&&!seatNear){const sp0_=me.userData.seat;standUp(me,true);/* 303: 의자 · 소파 안에서는 길을 못 찾으므로, 길이 안 나오면 일어나며 의자 앞(없으면 옆)의 빈 바닥으로 한 걸음 */if(sp0_.kind!=='cine'&&!actorFrontPoint(target)){const lv_=me.userData.lvl||0,ox_=me.position.x,oz_=me.position.z,zn_=curZone(me);let ok_=false;for(const rr_ of [.45,.6,.75,.9,1.1,1.3]){for(const tn_ of [0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,2.2,-2.2,Math.PI]){const x_=ox_+Math.sin(sp0_.rot+tn_)*rr_,z_=oz_+Math.cos(sp0_.rot+tn_)*rr_;if(blocked(x_,z_,lv_)||zoneOf(x_,z_,lv_)!==zn_)continue;me.position.x=x_;me.position.z=z_;if(actorFrontPoint(target)){ok_=true;me.rotation.y=Math.atan2(x_-ox_,z_-oz_);break}}if(ok_)break}if(!ok_){me.position.x=ox_;me.position.z=oz_}}}const point=seatNear?null:qaNpcReachablePoint(target);if(!seatNear&&!point){dismissActor();toast('다가갈 수 있는 자리가 없어요');return}
 session.finish=()=>{if(ACTOR_SESSION!==session)return;if(!target.visible||curZone(target)!==curZone(me)){dismissActor();return}
  if(!me.userData.seat)me.rotation.y=Math.atan2(target.position.x-me.position.x,target.position.z-me.position.z);try{if(!u.remote&&!me.userData.seat&&typeof cine281Turn==='function')cine281Turn(target)}catch(e){}if(typeof qa317Face==='function')qa317Face(target)/* QA317: 서 있으면 몸을, 앉아 있으면 고개를 내 쪽으로 */;else if(!u.seat)target.rotation.y=Math.atan2(me.position.x-target.position.x,me.position.z-target.position.z);GIFT_TARGET=target;
  /* 12/11 18:47 서인님 제보(캐릭터를 고르자 화면이 크게 돌고 구도가 어색해짐): NPC 를 눌러도 카메라는 전혀 움직이지 않는다. 팝오버만 NPC 옆(오른쪽 우선, 자리가 없으면 왼쪽) 머리 높이에 붙인다 */
  /* 12/11 19:45 서인님 승인 — 미리보기(주소 끝 ?npcdlg=1 일 때만): 대화가 시작되면 화면을 짧게 끊어 두 사람이 나란히 보이는 대화 구도로 바꾸고(회전 없음), 선택지는 화면 아래 가운데에 고정. 끝나면 같은 방식으로 원래 화면. 기본 화면에는 영향 없음 */
  if(typeof window!=='undefined'&&window.QA49P&&!u.remote&&!me.userData.seat&&typeof camYaw!=='undefined'){try{const T0=window.QA49T,sep=Math.hypot(target.position.x-me.position.x,target.position.z-me.position.z),asp=innerWidth/innerHeight,T={pitch:T0.pitch,vp:T0.vp,dist:Math.min(9,Math.max(T0.dist,(sep*1.25+1.9)/Math.min(1,asp*1.15)))}/* 세로 화면은 폭이 좁아 두 사람이 다 들어오게 더 물러남 */,th=Math.atan2(target.position.x-me.position.x,target.position.z-me.position.z),dx=(target.position.x-me.position.x)/2,dz=(target.position.z-me.position.z)/2,zn=curZone(me),lvl=me.userData.lvl||0;
   const ok=y=>{let n=0;for(let k=1;k<=6;k++){const f=k/6,x=me.position.x+dx-Math.sin(y)*T.dist*f,z=me.position.z+dz-Math.cos(y)*T.dist*f;if(zoneOf(x,z,lvl)!==zn)n+=3;else if(typeof blocked==='function'&&blocked(x,z,lvl))n+=1}return n};
   const near=y=>{let d=y-camYaw;return Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))},A=th+Math.PI/2,B=th-Math.PI/2,sa=ok(A),sb=ok(B),yaw=sa<sb?A:sb<sa?B:(near(A)<=near(B)?A:B);
   /* 카메라와 두 사람 사이에 끼어 화면을 가리는 다른 인물은 대화 동안만 숨김 */const mx=me.position.x+dx,mz=me.position.z+dz,cx=mx-Math.sin(yaw)*T.dist,cz=mz-Math.cos(yaw)*T.dist,hid=[];NPCS.forEach(o=>{if(o===me||o===target||!o.visible||(o.userData.lvl||0)!==lvl)return;const px=o.position.x-cx,pz=o.position.z-cz,vx=mx-cx,vz=mz-cz,t=Math.max(0,Math.min(.8,(px*vx+pz*vz)/(vx*vx+vz*vz))),d=Math.hypot(px-vx*t,pz-vz*t);if(d<1.15){o.visible=false;hid.push(o)}});session.cam={yaw:camYaw,pitch:camPitchT,dist:camDistT,cut:1,hid};qa49Fade();camYaw=camYawS=yaw;yawV=0;camPitch=camPitchT=T.pitch;camDist=camDistT=T.dist;window.QA49CAM={dx,dz,vp:T.vp};snapCam=true}catch(e){}}
  if(u.remote){session.phase='menu';showActorMenu(target)}
  else if(HELD.length&&(session.gift||!(u.counterStaff&&!u.trayVendor)&&!(typeof STAFF!=='undefined'&&Object.values(STAFF).includes(target)))){/* QA94: 직원·검표원은 들고 있어도 첫 반응 동일(선물은 하단 '선물하기') · QA15: 꽃 포함 들고 있는 모든 물건을 NPC·직원 누구에게나 선물 · QA271(12/13 서인님 변경): 누르기만 해서는 말하지 않음 — 자기소개는 「대화하기」로 시작 */session.phase='menu';showActorMenu(target,true)}
  else if(typeof STAFF!=='undefined'&&Object.keys(STAFF).some(h=>STAFF[h]===target)&&(()=>{const hid=+Object.keys(STAFF).find(h=>STAFF[h]===target),t=nowS();return !CLOSEDH.has(hid)&&!TK.some(k=>STAFF[k.hall]===target&&k.end>t)})()){/* QA16·17: 티켓 없이 검표원 선택 시 말풍선 안내 */session.phase='greeting';qa17NoTicket(target)}
  else{
   /* 12/13 서인님: NPC 를 눌렀을 때는 말하지 않는다(자기소개는 「대화하기」 첫 대답) */session.phase='greeting';
   if(u.trayVendor||u.buff||!u.counterStaff){/* QA20: 꽃 사기·퀴즈 풀기·말걸기 등은 컨텍스트 액션 바로 */session.phase='menu';showActorMenu(target,true)}
   else if(u.counterStaff){session.phase='menu';showActorMenu(target,true)}
  }hudUpd()};
 if(seatNear)session.finish();else if(Math.hypot(me.position.x-point.x,me.position.z-point.z)>.25)walkTo(me,point.x,point.z,point.zone,{avoidFurniture:true,exactTarget:true,after:session.finish});else session.finish()}
function actorMenuTick(){const session=ACTOR_SESSION;if(!session)return;const target=session.target;
 if(!me||!target.visible||curZone(target)!==curZone(me)){dismissActor();return}
 if(session.phase==='approach'&&!me.userData.path.length){if(Math.hypot(me.position.x-target.position.x,me.position.z-target.position.z)<=2.3)session.finish();else if((session.retries||0)<3){session.retries=(session.retries||0)+1;const point=qaNpcReachablePoint(target);if(point)walkTo(me,point.x,point.z,point.zone,{avoidFurniture:true,exactTarget:true,after:session.finish});else dismissActor()}else dismissActor();return}
 if(session.phase==='greeting'&&performance.now()/1000>=target.userData.introUntil){dismissActor();return}
 /* 12/13 서인님: 바닥을 눌러 걸어가거나 상대와 멀어지면(4m 넘게) 팝오버를 닫고 대화를 끝냄 — 멀리서 대화가 이어지던 오류 */if(session.phase!=='approach'&&!target.userData.remote){const dd=Math.hypot(me.position.x-target.position.x,me.position.z-target.position.z);if(dd>4){dismissActor();return}}
 if(session.phase==='panel'&&$('pn').hidden&&!target.userData.flowerPurchase){dismissActor();return}
 if(session.phase==='chat'&&!$('mpchat')?.classList.contains('open')){dismissActor();return}
 const el=$('actorMenu');if(el&&el.dataset.dialogue!=='npc')el.hidden=false;
}
function cinePlaceNpcPopover(){
 const target=ACTOR_SESSION?.target,el=$('actorMenu');
 if(!target||el?.dataset.dialogue!=='npc')return;
 const p=target.localToWorld(new THREE.Vector3(0,2.5,0)).project(C);
 el.hidden=false/* 12/11 18:59 서인님: 메뉴가 캐릭터를 따라다니며 자꾸 가려서 — 화면 고정 위치로(아래 참고). NPC 가 화면 밖이어도 메뉴는 유지 */;
 if(el.dataset.awaiting==='true')return;
 const w=el.offsetWidth,h=el.offsetHeight;
 if(!w||!h)return;

 const vv=window.visualViewport,vw=vv?.width||innerWidth,vh=vv?.height||innerHeight,vx=vv?.offsetLeft||0,vy=vv?.offsetTop||0;
 const dock=document.querySelector('#ui545 .vc-hud:not(.vc-zone-hud) .vc-dock'),dr=dock?.getBoundingClientRect();
 const bottom=dr&&dr.height&&dr.top>vy?Math.min(vy+vh,dr.top):vy+vh-76;
 /* 12/11 19:58 서인님 최종 결정(칸반 3 · 19 · 27 · 49): NPC 선택지 메뉴는 동물의 숲처럼 화면 오른쪽 아래에 고정 — PC 는 오른쪽 아래 모서리(하단 메뉴와 같은 바닥선), 모바일(699px 이하)은 하단 메뉴 바로 위 오른쪽. 알림 토스트와 같은 밝은 면(data-cine-surface=light)으로 표시 */
 /* 12/11 21:46 서인님: PC · 모바일 공통 — 하단 메뉴보다 위, 오른쪽 */const mobile=vw<=699,M=mobile?12:24,q={x:vx+vw-w-M,y:Math.max(vy+12,bottom-h-12),side:'fixed-bottom-right'};
 if(el.dataset.cineSurface!=='light')el.dataset.cineSurface='light';
 el.dataset.placement=q.side;
 el.style.setProperty('--cine-npc-left',q.x+'px');el.style.setProperty('--cine-npc-top',q.y+'px');
}
function actorUse(){const session=ACTOR_SESSION;if(!session)return;const target=session.target,u=target.userData,el=$('actorMenu');if(el)el.remove();session.phase='panel';if(u.trayVendor){VSTAFF.vendor=target;opanel('vendor')}else if(u.buff)openPanel('quiz');else if(u.counterStaff){const v_=VSTAFF.shop===target?'shop':VSTAFF.cafe===target?'cafe':null;if(v_){session.phase='panel';opanel(v_);return/* 293(12/16 05:54 서인님): 인사 · 「무엇을 드릴까요」는 터치 때 — 「주문하기」는 바로 주문 창 */}if(v_){/* 204 v9: 「주문하기 🥐」 → 점원 인사 말풍선 + 「메뉴 선택」 → 기존 주문 모달 */session.phase='menu';try{say(target,'어서오세요! 어떤 걸로 드릴까요?')}catch(_){}const m=document.createElement('div');m.id='actorMenu';m.className='cine-npc-menu';m.dataset.dialogue='npc';m.setAttribute('role','menu');const b=document.createElement('button');b.type='button';b.className='cine-npc-choice';b.setAttribute('role','menuitem');b.dataset.role='standard';b.innerHTML='<span class="cine-choice-label"><span class="cine-choice-text"></span></span>';b.querySelector('.cine-choice-text').textContent=(window.CineOrderPickup204&&CineOrderPickup204.COPY.choose)||'메뉴 선택';b.onclick=ev=>{ev.stopPropagation();m.remove();session.phase='panel';opanel(v_)};m.append(b);document.body.appendChild(m);try{actorMenuTick()}catch(_){}}else openPanel('booth')}}
function actorGift(){if(!ACTOR_SESSION)return;ACTOR_SESSION.phase='panel';const el=$('actorMenu');if(el)el.remove();giftMenu()}
function actorClub(){dismissActor();trapShow(true);if(qa52Direct())return;if(BUFF)sayB(BUFF,'저 책장 뒤 비밀문으로 가 보세요',5);if(!me)return;if(me.userData.seat)standUp(me,true);walkTo(me,TRAP.x+.1,TRAP.z,'L0',{avoidFurniture:true,after:()=>{me.rotation.y=-Math.PI/2;toast('비밀문을 눌러 들어가세요');hudUpd()}})}
Object.assign(A,{actorGift,actorUse,actorClub,actorBye:()=>{const g=ACTOR_SESSION?.target;try{if(g&&g.userData.sitMate&&window.cineSitEnd)cineSitEnd(g)}catch(e){}/* 12/22 05:23 서인님: 같이 앉은 NPC 는 「다음에 봐요」에 일어남 */if(g?.userData.b){g.remove(g.userData.b);g.userData.b=null}if(me?.userData.b){me.remove(me.userData.b);me.userData.b=null}dismissActor()}});
function giftMenu(){const target=GIFT_TARGET;if(!target)return;if(!HELD.length){toast('선물할 물건이 없어요');return}if(target.userData.giftEating){toast('지금 선물을 받고 있어요');return}const ok=i=>i!==eatingI()&&!HELD[i].slow;if(!HELD.some((_,i)=>ok(i))){toast('먹는 중인 건 선물할 수 없어요');return}if(HELD.length===1){confirmGift(0);return}panel('<h3>'+esc(target.userData.displayName)+'에게 주기</h3><p class="sub">건네줄 선물을 골라주세요.</p>'+HELD.map((it,i)=>'<div class="rw"><b>'+esc(IT[it.k][1])+''+'</b><button data-a="giftchoose" data-i="'+i+'"'+(ok(i)?'':' disabled')+'>'+(ok(i)?'선택':'먹는 중')+'</button></div>').join(''))}
function confirmGift(index){const target=GIFT_TARGET,it=HELD[index];if(!target||!it)return;if(index===eatingI()||it.slow){toast('먹는 중인 건 선물할 수 없어요');return}GIVE_OFFER=null;closePanel();giveItem(index)}
const QA18_GIFT={'뤼시앵':['고마워요. 이런 친절이 아직 세상에 있다는 게 위로가 되네요.','이 영화클럽에선 다들 조금씩 길을 잃은 사람들이에요. 그래서 편해요.','꽃이라니… 오늘 밤은 덜 쓸쓸하겠어요.','bow'],'엘로디':['어머, 고마워요. 이 순간을 사진으로 남기고 싶네요.','요즘은 셔터보다 클럽 스크린을 더 오래 봐요. 거기 답이 있을 것 같아서요.','꽃이라니, 흑백 사진으로 찍어도 예쁘겠어요.','bow'],'카미유':['고마워요! 무대 인사 받은 것처럼 설레네요.','첫 촬영 날엔 이 클럽 사람들이 꼭 응원해 주기로 했어요.','꽃다발이라니, 커튼콜 같아요.','hop'],'필리프':['고맙네. 오늘 원고는 조금 너그럽게 쓰겠군.','이 클럽 사람들 한줄평이 내 원고보다 날카로울 때가 있다네.','꽃이라… 별점 다섯 개를 주고 싶군.','bow'],'앙드레':['고맙소. 오늘 손님은 운이 좋구려.','손님들 얘기로는 이 극장 지하에 밤마다 불이 켜진대요. 비밀 영화클럽이라던데, 알프레도 영감님이 뭘 아는 눈치예요.','꽃이라니, 택시 백미러에 꽂아 둬야겠소.','bow'],'쥘리에트':['어머, 고마워요! 다음 스케치에 당신을 그려 넣을게요.','비밀 영화클럽 벽엔 옛날 신문이 잔뜩 붙어 있대요. 언젠가 꼭 그려 보고 싶어요.','꽃이네요! 정물화로 그려야겠어요.','hop'],'마르셀':['메르시! 오늘 받은 팁 중에 최고네요.','쉿, 2층 카페 직원이 그러는데 서가 뒤로 사라지는 손님들이 있대요. 비밀 클럽이 있나 봐요.','꽃이라니, 카페 테이블에 꽂아 둘게요.','ser'],'시몬':['고마워요. 책 사이에 끼워 둘 추억이 하나 늘었네요.','이 극장 책장 중 하나는 책보다 문이 더 중요하대요. 비밀 영화클럽 초대장이 있어야 열린다지요.','꽃이라니, 시집 옆에 두면 딱 좋겠어요.','bow'],'가스통':['허허, 고맙네. 편지 대신 선물을 받는 날도 오는구먼.','옛날에 지하로 가는 편지를 배달한 적이 있지. 받는 사람이 「영화클럽」이라고만 적혀 있었다네.','꽃이라… 아내 무덤에 가져가야겠군.','bow'],'이베트':['어머, 메르시! 오늘 밤 노래는 당신에게 바칠게요.','지하 영화클럽에서 레코드랑 필름 소리가 같이 들린대요. 거기서 한 곡 부르고 싶어요.','꽃이라니, 무대 위에 던져 줄 사람이 생겼네요.','hop'],
'앨런':['오, 이거 나 주는 거야? 고마워, 진짜로.','잠깐, 이 극장 지하에 비밀 영화클럽이 있다는 거 알아? 나 같은 불안한 사람도 받아 준대.','꽃이라니… 다음 데이트 장면에 쓰면 딱이겠다.','bow'],
'셜록 영사기사':['흥미롭군요. 이 선물에서 당신의 친절이 추리됩니다.','추리 하나 더. 책장 앞에서 사람들이 사라지는 건 우연이 아닙니다. 비밀 영화클럽이 그 아래에 있지요.','장미의 향으로 미루어 보아, 방금 꽃 파는 소녀를 만나셨군요.','bow'],
'마커스 교수':['허허, 참 사려 깊으시네요. 감사히 받을게요.','여담입니다만, 이 극장엔 강의 계획서에 없는 장소가 하나 있어요. 비밀 영화클럽이라고 들어 보셨나요?','꽃이라… 시티 라이트의 마지막 장면이 떠오르는군요.','bow'],
'세실리아':['어머, 나한테요? 영화 속 주인공이 된 기분이에요.','있잖아요, 이 극장엔 비밀 영화클럽이 있대요. 스크린 속으로 들어가는 것만큼 설레는 얘기죠.','장미… 카이로의 보랏빛 장미처럼 아름다워요.','hop'],
'토토':['와! 고마워요! 알프레도 아저씨한테 자랑해야지!','근데 비밀 영화클럽 알아요? 알프레도 아저씨는 만날 그 클럽 얘기만 해요!','엄마 갖다 드려야겠다! 고마워요!','hop'],
'이자벨':['고마워요. 파리의 밤처럼 근사한 선물이네요.','파리에선 비밀 클럽이 유행이었죠. 여기에도 하나 있대요. 책장 너머, 영화를 사랑하는 사람들만 아는 곳.','꽃향기에 영화관 공기가 달라졌어요.','bow'],
'매튜':['고맙습니다. 이런 다정함이 오래 기억에 남아요.','혹시 이 극장 아래에 영화클럽이 있다는 소문 들었어요? 조용히, 영화 이야기만 하는 곳이래요.','꽃이 참 단정하게 묶였네요. 고마워요.','bow'],
'프레더 프레데르센':['감사합니다. 위와 아래의 세계를 잇는 건 결국 마음이지요.','위층이 있으면 아래층도 있는 법. 이 극장 지하엔 영화를 사랑하는 이들의 비밀 클럽이 있습니다.','꽃 한 송이가 기계의 도시보다 강하군요.','bow'],
'조니 그레이':['고마워요. 오늘은 마음이 좀 놓이네요.','이 극장 어딘가에 비밀 영화클럽이 있대요. 쓸쓸한 날엔 거기가 위로가 될지도요.','꽃이라니, 쑥스럽네요. 고마워요.','bow'],
'존 심스':['고마워요… 군중 속에서도 이런 일이 생기는군요.','군중 속에서 들은 얘긴데요, 퀴즈 하나만 맞히면 비밀 영화클럽에 초대받는대요.','꽃을 받다니, 오늘은 특별한 날이네요.','bow'],
'버드 백스터':['이거 정말 고마워요! 오늘 야근도 버틸 수 있겠어요.','사무실 소문 하나! 이 극장엔 아는 사람만 가는 비밀 영화클럽이 있대요. 진짜예요!','어… 꽃이요? 프랜에게 보여줘도 될까요?','hop'],
'프랜 큐벨릭':['고마워요. 깨진 거울로 봐도 기분 좋은 선물이에요.','깨진 거울 말고 좋은 걸 보고 싶다면, 비밀 영화클럽을 찾아보세요.','장미… 이런 거 받아 본 지 오래됐어요.','bow'],
'이브 해링턴':['어머, 저를 기억해 주시다니. 감사해요.','무대 뒤에서 들었는데, 진짜 영화광들은 따로 모인대요. 비밀 영화클럽에서요.','꽃다발은 원래 스타의 몫인데… 영광이에요.','bow'],
'로레인 베인스':['어머, 고마워요! 이런 선물은 처음이에요.','친구가 그러는데, 이 극장엔 비밀 영화클럽이 있대요! 저도 꼭 가 보고 싶어요.','꽃이라니, 무도회 날처럼 설레요!','hop'],
'수잔 밴스':['고마워요. 잘 받을게요.','작은 비밀이요. 이 극장엔 영화클럽이 숨어 있어요. 찾는 과정이 더 신나요.','장미가 참 예뻐요. 고마워요.','bow'],
'마리옹 슈타이너':['Merci! 정말 다정하시네요.','천사들이 모이는 곳이 도서관이라면, 영화광들이 모이는 곳은 비밀 영화클럽이에요.','꽃이라니, 서커스 공연 날 같아요.','hop'],
'테스 맥길':['고마워요. 일 잘하는 사람은 작은 호의도 잊지 않죠.','일 잘하는 사람의 정보예요. 비밀 영화클럽 입장권은 돈으로 못 사요. 퀴즈로만 얻죠.','꽃 받는 건 언제나 좋네요. 고마워요.','bow'],
'테리 맬로이':['고마워. 나도 누군가에게 잘해 줄 수 있었는데.','부두에서 들었는데, 이 극장엔 아는 사람만 들어가는 클럽이 있대. 거기선 다들 진짜 친구지.','꽃이라… 비둘기들한테도 보여 줘야겠군.','bow'],
'샘 스페이드':['고맙소. 이런 건 증거품으로 보관하지.','단서 하나 주지. 이 극장엔 비밀 영화클럽이 있어. 찾는 건 당신 몫이오.','장미라… 몰타의 매보다 값지군.','bow'],
'조 길리스':['고마워요. 할리우드에서 받은 것 중 제일 솔직한 선물이네요.','시나리오 작가의 직감이요. 이 극장엔 아직 안 쓴 장면이 있어요. 비밀 영화클럽이라는.','꽃이라니, 선셋 대로의 저택보다 낫네요.','bow'],
'조지 베일리':['고마워요! 이런 작은 친절이 삶을 멋지게 만들죠.','그리고 이건 이웃끼리만 아는 얘긴데요, 이 극장엔 비밀 영화클럽이 있어요!','클래런스가 날개를 단 기분이에요!','hop'],
'릭 블레인':['고마워요. 오늘은 제가 신세를 지네요.','세상 많은 영화관 중 여길 찾아왔다면, 비밀 영화클럽도 찾을 수 있을 거요.','꽃이라… 파리를 떠올리게 하는군.','bow'],
'일사 런드':['고마워요. 오래 기억할게요.','그때 그 노래처럼… 비밀 영화클럽에선 옛 노래가 흘러나온대요.','장미… 파리의 봄이 생각나요.','bow'],
'앤 공주':['어머, 고마워요! 공식 일정보다 훨씬 즐거워요.','공식 일정엔 없는 곳이 제일 재미있죠. 이 극장의 비밀 영화클럽처럼요!','꽃이라니, 스페인 계단에서 받은 것 같아요!','hop'],
'조 브래들리':['고마워요. 특종감이네요.','특종 하나 줄게요. 이 극장 지하에 비밀 영화클럽이 있어요. 기사로는 못 쓰지만요.','꽃이라니, 공주님께 드려도 될까요?','bow'],
'찰스 포스터 케인':['아주 훌륭한 선물이네요. 고마워요.','내 신문 1면감이지. 이 극장 지하의 비밀 영화클럽 말일세.','장미꽃 봉오리… 아니, 로즈버드인가?','bow'],
'홀리 골라이틀리':['어머, 달링! 티파니만큼 근사한 선물이에요.','달링, 비밀 영화클럽 알아요? 티파니만큼 근사한 곳이래요.','꽃이라니, 티파니 쇼윈도 같아요!','hop'],
'도로시 게일':['정말 고마워요! 토토도 좋아하겠어요.','무지개 너머 어딘가처럼… 이 극장 어딘가에 비밀 영화클럽이 있대요!','꽃이라니, 양귀비 들판 같아요!','hop'],
'돈 록우드':['고마워요! 빗속에서도 노래하고 싶은 기분이에요.','빗속에서 노래하듯 알려 줄게요. 비밀 영화클럽엔 멋진 레코드 플레이어가 있어요!','꽃이라니, 캐시에게 보여 줘야겠어요!','hop'],
'스칼렛 오하라':['어머, 고마워요. 내일은 내일의 해가 뜨겠죠.','내일 생각해도 되지만, 비밀 영화클럽은 오늘 꼭 찾아보세요.','장미라니, 무도회 드레스에 꽂아야겠어요.','bow'],
'마리아 폰 트랩':['고마워요! 내가 좋아하는 것 목록에 추가할게요.','제가 좋아하는 것 하나 더! 비밀 영화클럽이요. 좋은 사람들이 모인답니다.','꽃이라니, 에델바이스만큼 사랑스러워요.','hop'],
'노마 데즈먼드':['고마워요. 난 여전히 크다고요, 작아진 건 영화예요.','진짜 스타들은 사람들 눈에 안 띄는 곳에 모여요. 비밀 영화클럽처럼.','꽃이라니, 팬레터보다 반가워요.','bow'],
'해리 라임':['고맙군. 비엔나 하수도보다 따뜻한 선물이야.','지하로 통하는 길은 늘 있지. 이 극장엔 영화광들의 비밀 클럽이 있어.','꽃이라… 대관람차 위에서 받았으면 좋았을걸.','bow'],
'벤자민 브래독':['어… 고마워요. 이럴 땐 뭐라고 해야 하죠?','미래에 대한 조언 하나… 영화클럽이요. 이 극장에 숨어 있대요.','꽃이라니… 일레인에게 전해 줘도 될까요?','bow'],
'엘렌 리플리':['고마워요. 잠깐 쉬면서 먹을게요.','정찰 보고. 이 극장 지하에 사람들이 모이는 공간이 있어요. 비밀 영화클럽이래요.','꽃이라니, 노스트로모호엔 이런 게 없었죠.','bow'],
'마이클 코를레오네':['고마워요. 호의는 잊지 않을게요.','가족끼리만 아는 얘기요. 이 극장엔 아무나 못 들어가는 영화클럽이 있소.','꽃이라… 시칠리아의 봄 같군.','bow'],
'비토 콜레오네':['이 호의는 기억할게요. 고마워요.','친구라면 알려 주지. 이 극장엔 영화를 아는 사람들의 비밀 클럽이 있다네.','장미라… 정원에 심어 두겠네.','bow'],
'트래비스 비클':['나한테 주는 거야? 그래, 고마워.','너, 비밀 영화클럽 알아? 이 극장 지하에 있어. 밤거리보다 훨씬 낫지.','꽃이라… 이런 건 처음 받아 보는군.','bow'],
'스카티 퍼거슨':['고마워요. 어지럼증이 좀 가라앉는 기분이에요.','어지럽지 않다면 아래로 내려가 보세요. 이 극장엔 비밀 영화클럽이 있다더군요.','꽃다발… 매들린이 들던 것과 닮았네요.','bow'],
'마티 맥플라이':['와, 끝내주는데요! 고마워요!','그리고 비밀 영화클럽! 이 극장에 숨어 있대요. 1985년에도 없던 거예요!','꽃이요? 엄마… 아니, 제니퍼에게 줘야겠어요!','hop'],
'필리스 디트릭슨':['고마워요. 당신, 생각보다 친절하네요.','확실한 정보예요. 이 극장엔 초대받은 사람만 가는 영화클럽이 있어요.','장미라니, 발찌보다 마음에 들어요.','bow'],
'레이 킨셀라':['고마워요. 만들면 그들이 올 거예요.','만들면 그들이 올 거예요. 이 극장의 비밀 영화클럽처럼요.','꽃이라니, 애니에게 보여 줘야겠어요.','bow'],
'제프리스':['고맙소. 창밖만 보던 내겐 큰 선물이오.','창밖으로 지켜보니 책장 앞에서 사람들이 사라지더군. 비밀 영화클럽이 있는 게 틀림없소.','꽃이라… 리사가 좋아하겠소.','bow'],
'쥬느비에브':['고마워요. 우산 가게에 비가 그친 것 같아요.','노래처럼 말해 줄게요. 비밀 영화클럽엔 레코드와 필름이 가득하대요.','꽃이라니, 쉘부르의 봄 같아요.','hop'],
'귀도':['Buongiorno! 고마워요, 정말 아름다운 인생이에요!','Principessa! 비밀 하나 알려 줄게요. 이 극장엔 영화클럽이 숨어 있어요! 정말이에요!','꽃이라니, 도라에게 바치는 꽃이네요!','hop'],
'파트리샤':['고마워요! 뉴욕 헤럴드 트리뷴!','뉴욕 헤럴드 트리뷴 특보! 이 극장에 비밀 영화클럽이 있대요!','꽃이라니, 파리 거리에서 받은 것 같아요.','hop'],
'앙투안 두아넬':['고마워요. 학교보다 영화관이 훨씬 좋아요.','몰래 알려 줄게요. 어른들은 책장 너머 영화클럽에 모인대요.','꽃이라니… 엄마한테 드릴래요.','bow'],
'미스 모지':['어머, 매점 직원한테 선물이라니! 고마워요.','매점 직원 비밀 하나! 이 극장엔 비밀 영화클럽이 있어요. 알프레도 할아버지께 물어보세요.','꽃이라니, 매대에 꽂아 둘게요.','hop'],
'미시즈 퍼재컬리':['고마워요. 매표소 일이 한결 즐거워지네요.','매표소에선 안 파는 표가 있어요. 비밀 영화클럽 초대장이요.','꽃이라니, 매표소 창가에 두어야겠어요.','bow'],
'올드 톰':['허허, 고맙구먼. 검표 일 사십 년에 처음이야.','검표원 사십 년에 아는 비밀이 있지. 이 극장 지하엔 영화클럽이 있다네.','꽃이라니, 우리 할멈이 좋아하겠구먼.','bow'],
'알프레도 할아버지':['허허, 고마워요. 덕분에 영사실 생각이 나네요.','비밀 영화클럽에 잘 어울리겠어요. 퀴즈를 맞히면 초대장을 드릴게요.','장미라… 엘레나 생각이 나네요.','bow']
};
function giftCharacterLines(name,flower){const q=QA18_GIFT[name];if(q)return flower?[q[2],q[1]]:[q[0],q[1]];const warm=['조지 베일리','버드 백스터','프랜 큐벨릭','조 브래들리','일사 런드','로레인 베인스','마리아 폰 트랩','수잔 밴스'];const noir=['샘 스페이드','해리 라임','조 길리스','테리 맬로이','트래비스 비클','스카티 퍼거슨','존 심스'];const elegant=['홀리 골라이틀리','노마 데즈먼드','스칼렛 오하라','이브 해링턴','필리스 디트릭슨','마리옹 슈타이너'];
 const special={
 '조지 베일리':['고마워요! 이런 작은 친절이 삶을 멋지게 만들죠.','비밀 영화클럽 이야기는 들었나요? 여기엔 좋은 이웃들만 아는 이야기가 있답니다.'],
 '마커스 교수':['허허, 참 사려 깊으시네요. 감사히 받을게요.','이곳을 평범한 영화관으로만 생각하셨나요? 비밀 영화클럽… 흥미로운 이름이지요.'],
 '알프레도 할아버지':['허허, 고마워요. 덕분에 영사실 생각이 나네요.','여긴 그저 영화만 보는 곳이 아니에요. 비밀 영화클럽 이야기가 궁금하면 저와 더 얘기해 봐요.'],
 '토토':['와! 고마워요! 알프레도 아저씨한테도 자랑해야겠어요!','비밀 영화클럽 알아요? 여기 영화관엔 숨겨진 곳이 있대요!'],
 '마티 맥플라이':['와, 끝내주는데요! 고마워요!','여기 그냥 영화관이 아닌 것 같아요. 비밀 영화클럽이라니, 이건 정말 굉장한데요!'],
 '릭 블레인':['고마워요. 오늘은 제가 신세를 지네요.','세상 많은 영화관 중에 여길 찾아오셨네요. 비밀 영화클럽 얘기는 들어 보셨어요?'],
 '비토 콜레오네':['이 호의는 기억할게요. 고마워요.','이 영화관에는 특별한 친구들이 모이는 자리가 있어요. 비밀 영화클럽이라고 하죠.'],
 '마이클 코를레오네':['고마워요. 호의는 잊지 않을게요.','여긴 단순한 영화관이 아니에요. 비밀 영화클럽에 대해 알아보면 좋겠네요.'],
 '도로시 게일':['정말 고마워요! 토토도 좋아하겠어요.','이곳에도 노란 벽돌길처럼 비밀스러운 길이 있을까요? 비밀 영화클럽이 있다던데요.'],
 '찰스 포스터 케인':['아주 훌륭한 선물이네요. 고마워요.','이 극장에는 아직 기사로 쓰이지 않은 비밀이 있어요. 영화클럽이라는 이름을 기억해 두세요.'],
 '엘렌 리플리':['고마워요. 잠깐 쉬면서 먹을게요.','여긴 보이는 게 전부가 아니에요. 비밀 영화클럽에 대해 들은 게 있나요?']};
 if(special[name])return special[name];if(noir.includes(name))return ['고마워요. 잠시 쉬어 가는 것도 나쁘지 않겠네요.','여긴 그냥 영화관이 아니에요. 비밀 영화클럽… 그 단서를 따라가 보세요.'];if(elegant.includes(name))return ['어머, 다정하시네요. 감사히 즐길게요.','이 극장엔 특별한 손님들의 비밀 영화클럽이 있다던데요. 궁금하지 않으세요?'];if(warm.includes(name))return ['정말 고마워요. 덕분에 기분 좋은 시간이 되겠어요.','비밀 영화클럽에 대해 알고 있나요? 여긴 그냥 영화관이 아닌 것 같아요.'];
 return ['고마워요! 영화 보며 즐기기에 딱 좋겠네요.','비밀 영화클럽 이야기를 들어봤나요? 이 영화관에는 아직 모르는 이야기가 숨어 있어요.']}
function qa47GiftCam(target){const t0=performance.now();let side=0;clearInterval(qa47GiftCam.iv);qa47GiftCam.iv=setInterval(()=>{if(!me||!target||camDrag||performance.now()-t0>7000||(me.userData.seat)){clearInterval(qa47GiftCam.iv);return}
  const a=Math.atan2(target.position.x-me.position.x,target.position.z-me.position.z),wrap=v=>Math.atan2(Math.sin(v),Math.cos(v));if(!side){const cx=s=>Math.abs(me.position.x-Math.sin(a+s*1.25)*4.6);side=Math.abs(cx(1)-cx(-1))>.6?(cx(1)<cx(-1)?1:-1):(Math.abs(wrap(a+Math.PI/2-camYaw))<=Math.abs(wrap(a-Math.PI/2-camYaw))?1:-1)}
  const n=performance.now(),k=1-Math.exp(-Math.min(.5,(n-(qa47GiftCam.lt||n-33))/1000)*4);qa47GiftCam.lt=n;const want=a+side*1.25;camYaw+=wrap(want-camYaw)*k;yawV=0;camPitchT+=(.22-camPitchT)*k;camDistT+=(4.6-camDistT)*k},33)}
function giveItem(index){const target=GIFT_TARGET,it=HELD[index];if(!me||!target||target===me||!it)return;try{qa47GiftCam(target)}catch(e){}if(target.userData.remote&&it._giving!==2){/* 원격 유저도 같은 다가가기·건네기 모션을 거친 뒤 전송 */}if(target.userData.giftEating){toast('지금 선물을 받고 있어요');return}if(curZone(target)!==curZone(me)||!target.visible){toast('같은 공간에 있는 아바타에게 줄 수 있어요');return}
 closePanel();target.userData.path=[];target.userData.giftPauseUntil=performance.now()/1000+20;if(Math.hypot(target.position.x-me.position.x,target.position.z-me.position.z)>1.7){const a=Math.atan2(me.position.x-target.position.x,me.position.z-target.position.z);target.userData.path=[];target.userData.giftPauseUntil=performance.now()/1000+20;walkTo(me,target.position.x+Math.sin(a)*1.15,target.position.z+Math.cos(a)*1.15,curZone(target),{after:()=>{const i=HELD.indexOf(it);if(i>=0){GIFT_TARGET=target;giveItem(i)}}});return}
 /* 건네는 모션: 상대를 향해 서서 팔을 뻗고(0.65초) 그다음 전달 */if(!it._giving){it._giving=1;me.userData.path=[];me.rotation.y=Math.atan2(target.position.x-me.position.x,target.position.z-me.position.z);if(!target.userData.isPlayer)target.rotation.y=Math.atan2(me.position.x-target.position.x,me.position.z-target.position.z);me.userData.reach=.8;setTimeout(()=>{const i=HELD.indexOf(it);if(i<0){delete it._giving;return}it._giving=2;GIFT_TARGET=target;giveItem(i)},650);return}
 if(target.userData.remote){if(it._sending)return;it._sending=1;const name0=IT[it.k]?IT[it.k][1]:it.k;window.qa15GiftToPeer(target.userData.peerId,it.k,(ok,why)=>{delete it._sending;delete it._giving;if(!ok){toast(why==='full'?'상대의 손이 가득 차서 전달하지 못했어요':'전달하지 못했어요. 연결 상태를 확인해 주세요');return}const i=HELD.indexOf(it);if(i>=0)HELD.splice(i,1);if(!HELD.length){EAT=null;SLOW=null}QA88_N=HELD.length;QA115_OFF=HELD.length>0/* QA397: 선물한 뒤엔 빈손 — 다음 간식은 가방에서 직접 꺼냄 */;refreshMe();rainbowTick(performance.now()/1000);toast(name0+objectParticle(name0)+' 건넸어요');GIFT_TARGET=null;hudUpd()});return}
 delete it._giving;HELD.splice(index,1);if(!HELD.length){EAT=null;SLOW=null}QA88_N=HELD.length;QA115_OFF=HELD.length>0/* QA397: 선물한 뒤엔 빈손 — 다음 간식은 가방에서 직접 꺼냄 */;refreshMe();rainbowTick(performance.now()/1000);
 const name=IT[it.k]?IT[it.k][1]:it.k;
 if(it.k==='poprb'){target.userData.qaRainbowUntil=performance.now()/1000+5;QA_RB_TARGETS.add(target)}if(target.userData.isPlayer){const items=(target.userData.carryItems||[]).concat([it]);setCarry(target,items);toast(name+objectParticle(name)+' 건넸어요');return}
 const u=target.userData,previous=u.carryItems||[];u.path=[];u.spot=null;u.after=null;u.roamActive=false;u.giftEating={elapsed:0,item:it,previous,yaw:target.rotation.y,lines:QA18_GIFT[u.displayName]||!isFlower(it.k)?giftCharacterLines(u.displayName,isFlower(it.k)).slice():['장미라니, 정말 아름답네요. 고마워요.','오늘은 이 꽃을 오래 기억할 것 같아요.']};u.storyUntil=performance.now()/1000+12;target.rotation.y=Math.atan2(me.position.x-target.position.x,me.position.z-target.position.z);setCarry(target,[it]);GIFT_EATERS.add(target);sayB(target,u.giftEating.lines[0],4);{const gq=(QA18_GIFT[u.displayName]||[])[3]||'bow';u.giftEating.gesture=gq;if(gq==='hop')u.hop=.7}toast(name+objectParticle(name)+' 건넸어요');GIFT_TARGET=null;hudUpd();/* 12/11 칸반 50: 선물 자체의 카드 보상 삭제 — 카드는 친한 사이(10점) 도달 때 한 번(QA50AFF) */
}
function opanel(v){$('pn').dataset.k=v;const pb=document.querySelector('#pn .pbox'),st=pb&&!$('pn').hidden?pb.scrollTop:0;
 if(ORD&&ORD.st!=='compose'){if(ORD.v!==v){toast('다른 곳에서 주문한 메뉴가 진행 중이에요');return}
  /* 팝업 없이: 준비 중이면 짧은 알림, 나왔으면 바로 받아서 손에 듦 */closePanel();if(ORD.st==='prep')toast('간식을 준비하고 있어요');else A.oget();return}
 if(!ORD||ORD.v!==v)ORD={v,q:{},ad:false,st:'compose'};
 const tot=Object.values(ORD.q).reduce((a,b)=>a+b,0),room=v==='vendor'?MAXH-HELD.length:snackRoom();
 const STAFF_INTRO={
  vendor:{title:'꽃 파는 소녀',speech:'저는 1931년 영화 《시티 라이트》의 꽃 파는 소녀예요. 사람들에게 장미를 선물하세요. 꽃을 사시면 좋은 정보를 드릴게요.'},
  shop:{title:'미스 모지 · 매점 주문',speech:'어서 오세요! 저는 매점 직원 미스 모지예요. 영화를 즐기실 간식을 골라 주세요.'},
  cafe:{title:'카페 주문',speech:'봉주르! 카페에 오신 걸 환영해요. 영화 한 편의 여운과 함께 따뜻한 음료를 즐겨 보세요.'},
  ouv:{title:'안내원 자닌 · 간식',speech:'봉수아! 상영 전에 간식 하나 어떠세요? 아이스크림 바, 캐러멜, 초콜릿이 있어요.'},
  cbcafe:null,
  cbwine:null,
  cbsnack:null
 };
 const staff=STAFF_INTRO[v];
 let h=`<h3>${staff?staff.title:VEN[v].name+' · 주문'}</h3>`;
 if(staff)h+=`<p class="sub staff-dialogue" style="margin:8px 0 18px">&quot;${staff.speech}&quot;</p>`;

 if(room<=0)h+='<p>🎒 '+SNACK_LIMIT_MSG+'</p>';
 if(window.qa115Card){/* QA238: 꽃 파는 소녀도 메뉴판처럼 그림 카드 */h+='<div class="qa115-car" role="list">'+MENU[v].map(k=>qa115Card(k,ORD.q[k]||0,tot>=room)).join('')+'</div>'}else{h+='<div class="og">';MENU[v].forEach(k=>{const q=ORD.q[k]||0,hd=HELD.some(x=>x.k===k);h+=`<button type="button" class="rw qa213r${q?' on':''}" data-a="qa213t" data-k="${k}" aria-pressed="${q?'true':'false'}" ${hd||(!q&&tot>=room)?'disabled':''}><span class="m"><b>${IT[k][0]} ${IT[k][1]}</b></span><span class="qa213-ck">${hd?'가방에 있어요':(q?'✓ 선택됨':'선택')}</span></button>`});h+='</div>'}
 
 h+=`<button class="p" data-a="obuy" ${tot||v==='vendor'?'':'disabled'} style="width:100%">${v==='vendor'?'꽃 받기':'간식 주문하기'}</button>`;
 const car0=document.querySelector('#pn .qa115-car'),sl=car0&&!$('pn').hidden?car0.scrollLeft:0;panel(h);const nb=document.querySelector('#pn .pbox');if(nb)nb.scrollTop=st;const car=document.querySelector('#pn .qa115-car');if(car)car.scrollLeft=sl}
const eatLeft=it=>it.left==null?1:it.left;
var TRASH=TRASH||[];
function goTrash(only){if(!me||!HELD.length){toast('버릴 것이 없어요');return}
 const zc=curZone(me),hz=zc[0]==='H';let best=null,bd=1e9;TRASH.forEach(tr=>{if(tr.g.layers.mask!==1)return;const same=tr.pt.zone===zc||(!hz&&tr.pt.zone[0]!=='H');if(!same)return;const d=Math.hypot(tr.pt.x-me.position.x,tr.pt.z-me.position.z)+(tr.pt.zone===zc?0:15);if(d<bd){bd=d;best=tr}});
 if(!best){toast('근처에 휴지통이 없어요');return}if(me.userData.seat)standUp(me);const tr=best;
 walkTo(me,tr.pt.x,tr.pt.z,tr.pt.zone,{after:()=>{me.rotation.y=Math.atan2(tr.g.position.x-me.position.x,tr.g.position.z-me.position.z);let nm='';const hadRb=only?only.k==='poprb':HELD.some(x=>x.k==='poprb');if(only){const i=HELD.indexOf(only);if(i<0)return;HELD.splice(i,1);nm=IT[only.k]?IT[only.k][1]:''}else HELD=[];if(hadRb)me.userData.rbUntil=0;/* 무지개 팝콘을 버리면 효과 즉시 종료 */if(!HELD.length){EAT=null;SLOW=null}rainbowTick(performance.now()/1000);me.userData.reach=.6;refreshMe();toast(nm?nm+objectParticle(nm)+' 버렸어요':'버렸어요')}})}
function askTrash(){if(!me||!HELD.length){toast('버릴 것이 없어요');return}if(HELD.length===1){const it=HELD[0],nm=IT[it.k][1];notice('간식 버리기',esc(nm)+objectParticle(nm)+' 정말 버리시겠어요?',[['버리기',()=>goTrash(it)],['취소',null]]);return}
 panel('<h3>간식 버리기</h3><p class="sub">무엇을 버릴지 골라주세요.</p>'+HELD.map((it,i)=>'<div class="rw"><div class="m"><b>'+esc(IT[it.k][1])+'</b></div><button data-a="trash1" data-i="'+i+'">버리기</button></div>').join('')+'<button class="p" data-a="trashall" style="width:100%">모두 버리기</button>')}
const SNACKW={items:[],hid:0,gap:0,next:0,asked:null};
function qa100Tag(){if(!me)return;const t=me.getObjectByName('avatar-tag');if(!t)return;const nm=me.userData.displayName||'',em=SNACKW.items.map(k=>IT[k][0]).join('')||(EAT&&!EAT.cancel?IT[EAT.it.k][0]:'')/* QA341: 먹는 동안 이름표에 간식 */;const ns=nameTag(em?nm+' '+em:nm,true),old=t.material.map;t.material.map=ns.material.map;t.material.needsUpdate=true;try{old&&old.dispose()}catch(e){}t.userData.px=ns.userData.px;t.userData.npText=ns.userData.npText/* 94 · 193: DOM 이름표가 읽는 글자도 함께 갱신(이름 + 간식 이모지) */;try{qa78Scale(t)}catch(e){}}
function qa100Ask(){/* QA230: 관람 시작 때 간식 고르기 시트 없이 바로 상영 */if(window.QA134&&QA134.start){QA134.start();return}const ed=HELD.map((x,i)=>isFlower(x.k)?-1:i).filter(i=>i>=0);if(!ed.length){if(window.QA134&&QA134.start)QA134.start();return}if(window.QA134&&QA134.pick){QA134.pick(ed);return}/* QA135: 상영관 모달은 어두운 시트 */panel('<h3>간식을 먹으면서 영화를 볼까요?</h3><p class="sub">고른 간식은 영화를 보는 동안 하나씩 먹어요.</p>'+ed.map(i=>`<div class="rw qa100-row"><label class="qa100-l"><input type="checkbox" class="qa100-sn" data-i="${i}" checked><b>${IT[HELD[i].k][0]} ${IT[HELD[i].k][1]}</b></label></div>`).join('')+'<div class="qa100-act"><button type="button" data-a="snackno">그냥 볼게요</button><button type="button" class="p" data-a="snackgo">먹으면서 보기</button></div>')}
function qa100Tick(){if(!me)return;const sp=me.userData.seat,inSeat=sp&&sp.kind==='cine'&&curZone(me)[0]==='H';
 if(inSeat&&SNACKW.asked!==sp){SNACKW.asked=sp;if(!SNACKW.items.length)setTimeout(()=>{if(me.userData.seat===sp&&$('pn').hidden)qa100Ask()},700);else setTimeout(()=>{if(me.userData.seat===sp&&window.QA134)QA134.start()},700)/* QA141 */}
 if(!inSeat)SNACKW.asked=null;
 if(!SNACKW.items.length)return;
 if(!inSeat){const left=SNACKW.items.splice(0);left.forEach(k=>HELD.push({k}));QA88_N=HELD.length;refreshMe();toast('남은 간식 '+left.length+'개는 가방에 넣었어요');qa100Tag();hudUpd();return}/* 상영 중 나가면 남은 간식은 가방으로 */
 const t=nowS();if(t>=SNACKW.next){const k0=SNACKW.items.shift();try{window.qa121Keep&&qa121Keep(k0)}catch(e){}SNACKW.next+=SNACKW.gap;qa100Tag();if(!SNACKW.items.length)toast('간식을 다 먹었어요')}}
function eatingI(){return EAT&&EAT.it?HELD.indexOf(EAT.it):-1}
function startEat(i){/* 간식 하나 20초(QA341_EAT) · 남긴 양은 이어 먹기 · 상영관에서도 먹음 */if(!me||EAT)return;/* QA133: 관람 좌석에서도 먹기 *//* QA114: 상영관에서도 먹기 · 관람 좌석에선 앉을 때 묻는 방식만 */const ed=HELD.map((x,j)=>isFlower(x.k)?-1:j).filter(j=>j>=0);if(i==null){if(!ed.length)return;if(ed.length>1){PANELS.eatpick();return}i=ed[0]}const it=HELD[i];if(!it||isFlower(it.k)||it.slow)return;closePanel();if(i>0||QA115_OFF){if(i>0){HELD.splice(i,1);HELD.unshift(it)}QA115_OFF=false;QA88_N=HELD.length;refreshMe()}if(me.userData.carry&&me.userData.carry.ms)me.userData.carry.ms.forEach(m=>{if(m.userData.bp){m.position.copy(m.userData.bp);m.rotation.x=m.rotation.z=0}});const n=performance.now()/1000,D=QA341_EAT*eatLeft(it);EAT={t:0,t0:n,until:n+D,it,l0:eatLeft(it),d:D}/* QA341: 남긴 건 이어서 */;try{qa100Tag()}catch(e){}hudUpd()}
const QA341_EAT=20/* 190(12/15 서인님): 간식 하나 먹는 시간 20초 */;
function eatTick(dt,t){if(!me)return;qa100Tick();/* QA114: 관람 좌석에 앉을 때만 멈춤 */;const u=me.userData,cr=u.carry;if(!cr||!HELD.length){EAT=null;return}const walking=u.path&&u.path.length,sp=u.seat,cine=sp&&sp.kind==='cine';
 const two=true/* QA96: 손엔 늘 1개 */;if(two&&!walking&&u.arms){u.arms[1].rotation.x=-1.15;if(HELD.length>1)u.arms[0].rotation.x=-1.15}
 cr.ms.forEach((m,j)=>{const L=eatLeft(HELD[j]||{});m.scale.setScalar(m.userData.b*(.62+.38*L))});
 if(!EAT)return;const nw_=performance.now()/1000;if(!EAT.cancel)EAT.it.left=Math.max(0,EAT.l0*(EAT.until-nw_)/EAT.d);if(nw_>EAT.until){const done=EAT;EAT=null;try{qa100Tag()}catch(e){}if(!done.cancel){const k=HELD.indexOf(done.it);if(k>=0){HELD.splice(k,1);QA88_N=HELD.length;QA115_OFF=HELD.length>0;refreshMe();const nm=IT[done.it.k][1];const wr=window.qa121Keep&&qa121Keep(done.it.k);toast(nm+objectParticle(nm)+' 다 먹었어요'+(wr&&window.CINE_WRAPS!==false?' · 포장지를 간직했어요':''));/* 12/11 22:02: 선물 항목은 기본 메뉴에 항상 둔다(QA103 정리 삭제) */}}/* QA100: 다 먹으면 사라짐 */cr.ms.forEach(m=>{if(m.userData.bp){m.position.copy(m.userData.bp);m.rotation.x=m.rotation.z=0}});if(u.arms)u.arms.forEach(a=>a.rotation.z=0);hudUpd();return}/* 먹어도 줄지 않음: 계속 먹을 수 있음 */const edibles=HELD.map((v,i)=>isFlower(v.k)?-1:i).filter(i=>i>=0);if(!edibles.length){EAT=null;return}const i=HELD.indexOf(EAT.it);if(i!==0){EAT=null;hudUpd();return}/* QA95: 고른 것만 */cr.ms.forEach((m2,j)=>{if(j!==i&&m2.userData.bp){m2.position.copy(m2.userData.bp);m2.rotation.x=m2.rotation.z=0;const a2=u.arms&&u.arms[m2.userData.bp.x>0?1:0];if(a2)a2.rotation.z=0}});
 const it=HELD[i];/* 무지개 모드: 시작 후 1분, 마지막 20초 동안 서서히 사라짐 */const dr=it.k==='cola'||it.k==='coffee'||it.k==='soda',now=performance.now()/1000,rdt=Math.min(.5,now-(EAT.lt||now));EAT.lt=now;
 if(!walking&&!sp&&!(typeof ACTOR_SESSION!=='undefined'&&ACTOR_SESSION)){/* QA103: NPC와 마주 보는 중엔 카메라 쪽으로 돌지 않음(서로 당겨 떨리던 현상) */const a=Math.atan2(C.position.x-me.position.x,C.position.z-me.position.z);let d=a-me.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));me.rotation.y+=d*Math.min(1,dt*5)}
 /* QA115: 손·입 동작은 carryPose에서 */}
function carryPose(t){if(!me)return;const u=me.userData,cr=u.carry;if(!cr)return;
 /* QA115: 손에 정확히 쥐고(물건 아래쪽 1/3을 감싸 쥠), 한 입 주기(약 1.7초)마다 입까지 올려 베어 물고 오물오물, 베어 물 때마다 조금씩 작아짐 */
 const now=performance.now()/1000,CY=1.7,el=EAT?now-EAT.t0:0,ph0=EAT?el%CY:0,rise=EAT?(ph0<.45?ph0/.45:ph0<1.15?1:Math.max(0,(CY-ph0)/.55)):0,ph=rise*rise*(3-2*rise),idx=EAT?HELD.indexOf(EAT.it):-1,n=me.children[0],V3=new THREE.Vector3();
 cr.ms.forEach((m,i)=>{const it=HELD[i];if(!it)return;
 if(it.k==='ice'&&m.userData.ice){if(it.meltAt==null)it.meltAt=now;const f=clampN((now-it.meltAt-8)/75,0,1),ice=m.userData.ice;ice.cream.scale.set(1+.10*f,1-.56*f,1+.10*f);ice.drips.forEach((d,j)=>{d.visible=f>.03;d.scale.set(1,1+f*(5+j),1);d.position.y=.220-f*.045-((now*.025+j*.019)%.07)*f})}
 if(HELD.length>2){if(!m.userData.trayOrigin)m.userData.trayOrigin={parent:m.parent,pos:m.position.clone()};const o=m.userData.trayOrigin;if(i===idx){cr.g.add(m)}else{if(m.parent!==o.parent)o.parent.add(m);m.position.copy(o.pos);m.rotation.set(0,0,0)}}
 if((HELD.length<=2||i===idx)&&u.arms){
  if(!m.userData.bb){const sv=[m.position.clone(),m.rotation.clone(),m.scale.clone()],pr=m.parent;pr.remove(m);m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.set(1,1,1);m.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(m);m.position.copy(sv[0]);m.rotation.copy(sv[1]);m.scale.copy(sv[2]);pr.add(m);m.userData.bb={lo:b.min.y,hi:b.max.y}}
  const bb=m.userData.bb,dr=/lemon|cola|soda|coffee|americano|latte|tea|creme|allonge|vinchaud|diabolo|chocchaud|wine|wwine|kir/.test(it.k),gy=bb.lo+(bb.hi-bb.lo)*(it.k==='choco'||it.k==='caramel'?.5:.3);
  const side=i===0||HELD.length>2?1:-1,arm=u.arms[side===1?1:0],q=i===idx?ph:0,eating=i===idx;
  /* 베어 문 만큼 작아짐(3입) */let sc=m.userData.b;if(eating){const bites=Math.min(3,Math.floor((el+CY-.45)/CY));sc*=1-.14*bites;if(bites!==m.userData.bite){m.userData.bite=bites}}else if(m.userData.bite){m.userData.bite=0}m.scale.setScalar(sc);
  /* 입 위치(몸 기준) */let mouth=V3.set(0,1.32,.24);if(u.head){u.head.getWorldPosition(mouth);n.worldToLocal(mouth);mouth.y-=.13;mouth.z+=.22}
  const tilt=(dr?.95:.45)*q,top=(bb.hi-gy)*sc,rest=new THREE.Vector3(side*.35,.87,.41),tgt=new THREE.Vector3(side*.07,mouth.y-top*Math.cos(tilt)+(it.k==='ice'?.08:.02),mouth.z+top*Math.sin(tilt)+.03),target=rest.lerp(tgt,q),dir=target.sub(arm.position).normalize();arm.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),dir);
  me.updateMatrixWorld(true);const hand=arm.localToWorld(new THREE.Vector3(0,-.5,.03));n.worldToLocal(hand);m.rotation.set(-tilt,0,0);const grip=new THREE.Vector3(0,gy*sc,0).applyEuler(m.rotation);m.position.copy(hand).sub(grip);
 }});
 if(u.head)u.head.rotation.x=EAT?(.05*ph+(ph>.95&&ph0>.45&&ph0<1.15?Math.sin(now*15)*.035:0)):0;
}
function rainbowTick(t){if(!me)return;const u=me.userData,on=u.rbUntil&&performance.now()/1000<u.rbUntil;if(!on&&!u.rbOn)return;const n=me.children[0],cg=u.carry&&u.carry.g;
 n.traverse(o=>{if(!o.isMesh||!o.material||!o.material.emissive)return;let p=o.parent;while(p&&p!==n){if(p===cg)return;p=p.parent}const m=o.material;if(m.userData.e0==null)m.userData.e0=m.emissive.getHex();
  if(on){const y=o.getWorldPosition(new THREE.Vector3()).y,left=u.rbUntil-performance.now()/1000,k=Math.min(1,left/1.5)/* QA421: 5초만, 끝 1.5초에 사라짐 */;m.emissive.setHSL(((t*.35+y*.45)%1+1)%1,.85,.24);if(k<1)m.emissive.lerp(new THREE.Color(m.userData.e0),1-k*k)}else m.emissive.setHex(m.userData.e0)});
 if(on&&!u.rbOn){u.rbOn=1;0}if(!on)u.rbOn=0}
const QA_RB_TARGETS=new Set();
const qa117Ord=()=>{const f={};HELD.forEach((x,j)=>{if(f[x.k]==null)f[x.k]=j});return HELD.map((x,j)=>[x,j]).sort((a,b)=>f[a[0].k]-f[b[0].k]||a[1]-b[1])};
Object.assign(A,{obuy:async()=>{if(!ORD)return;const v=ORD.v,items=[];Object.entries(ORD.q).forEach(([k,q])=>{for(let i=0;i<q;i++)items.push(k)});if(!items.length){toast(v==='vendor'?'장미꽃 수량을 먼저 선택해 주세요.':'메뉴 수량을 먼저 선택해 주세요.');return}if(!snackPurchaseGuard(v,items))return;closePanel();const q0={...ORD.q},sf=VSTAFF[v];if(sf&&sf.userData.r0==null)sf.userData.r0=sf.rotation.y;
  /* QA05: no walking during the flower purchase/ad; customer and vendor face each other. */
  const flowerCustomer=me,flowerWalk=v==='vendor'&&me?{path:[...(me.userData.path||[])],after:me.userData.after,spot:me.userData.spot,zone:curZone(me)}:null;
  if(flowerWalk){me.userData.flowerPurchase=true;if(sf)sf.userData.flowerPurchase=true;
   me.userData.path=[];me.userData.after=null;me.userData.spot=null;me.userData.walkVel=0;me.userData.manualVX=0;me.userData.manualVZ=0;me.userData.manualDrift=false;
   Object.keys(K).forEach(k=>K[k]=0);
   if(sf){const ax=sf.position.x-me.position.x,az=sf.position.z-me.position.z;
    me.rotation.y=Math.atan2(ax,az);sf.rotation.y=Math.atan2(-ax,-az);}}
  const resumeFlowerWalk=()=>{if(!flowerWalk)return;
    flowerCustomer.userData.flowerPurchase=false;if(sf)sf.userData.flowerPurchase=false;
    if(me===flowerCustomer&&curZone(me)===flowerWalk.zone&&!me.userData.path.length&&!me.userData.seat){
      me.userData.path=flowerWalk.path;me.userData.after=flowerWalk.after;me.userData.spot=flowerWalk.spot;}};
  let ok=false;try{ok=await AdService.show({kind:'order',label:VEN[v].name+(v==='vendor'?' 꽃 구매':' 주문 간식'),items});}
  catch(error){toast('광고를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');}
  finally{resumeFlowerWalk();}
  if(!ok){ORD={v,q:q0,ad:false,st:'compose'};if(v!=='vendor')counterShow([]);hudUpd();notice(v==='vendor'?'꽃가게':'매점','광고를 끝까지 보지 않아 주문이 취소됐어요',[['광고 다시 보기',()=>A.obuy()],['닫기',null]]);return}
  if(v==='vendor'){const nm_=[...new Set(items)].map(k=>IT[k][1]+(items.filter(x=>x===k).length>1?' '+items.filter(x=>x===k).length+'개':'')).join(', ');/* 12/25 17:35 서인님: 산 꽃은 바로 손에(들고 있던 간식은 가방으로) */const take_=()=>{HELD.unshift(...items.map(k=>({k})));QA115_OFF=false;try{window.boxHandFree&&boxHandFree()}catch(e){}refreshMe();hudUpd()};if(!(typeof EAT!=='undefined'&&EAT&&!EAT.cancel&&window.cineEatSwapThen&&cineEatSwapThen(take_)))take_();ORD=null;if(sf)say(sf,'알프레도 할아버지와 대화하면 비밀 클럽에 대한 정보를 얻을 수 있어요.',7);notice('꽃 파는 소녀',nm_+objectParticle(nm_)+' 받았어요.<br>“알프레도 할아버지와 대화하면 비밀 클럽에 대한 정보를 얻을 수 있어요.”',[['확인',null]]);return}
  /* #9 7659737677 · 칸반 114: 매점 · 카페 · 아지트 바는 준비 대기열 — 하나씩 준비해 매대에 놓고, 매대에서 하나씩 집음(자동 수령 없음) */if(window.cineOrderQueued&&cineOrderQueued(v)){ORD=null;cineOrderEnqueue(v,items);return}
  /* QA16: 구매 즉시 완료 알림 + 하단 네비 위 간식받기 버튼 */Object.assign(ORD,{ad:true,st:'ready',items,readyAt:nowS(),notify:0});counterShow(items);if(sf)say(sf,'주문하신 간식이 나왔습니다');hudUpd();setTimeout(()=>{if(ORD&&ORD.st==='ready')A.oget()},400)/* QA94: 결제 직후 바로 받음(티켓 발급→자동 입장과 같은 흐름). 자리를 떠났으면 간식받기 칩으로 */}});
Object.assign(A,{qa341stop:()=>{if(!EAT)return;EAT.cancel=1;EAT.until=0;setTimeout(()=>{if(window.QA342&&QA342.locked()){hudUpd();return}/* 가방이 없으면 손에 그대로 */QA115_OFF=true;refreshMe();toast('남은 간식은 가방에 넣었어요')},80)}});
Object.assign(A,{csnd:()=>{$('snd').onclick();hudUpd()}});
Object.assign(A,{cfull:()=>{setFull(!FULL);hudUpd()}});
Object.assign(A,{cstand:()=>{if(!me||!me.userData.seat)return;/* QA83: 상단 X — 상영이 끝났든 아니든 앉은 채 착석 시점으로. 그만보기: 자리에 앉은 채 불 켜진 와이드 샷 */const sp=me.userData.seat;window.QA172FZ=true;document.body.classList.add('qa172end');closeCine();CWIDE=false/* QA171·172: 앉은 시점·화각 그대로 고정하고 불만 서서히 켜짐 */;FOVT=C.fov;document.body.classList.remove('cineseat');hudUpd()}});
Object.assign(A,{exithall:d=>{/* QA72: 착석 중에도 바로 퇴장 */const go=(cut)=>{if(me&&me.userData.seat){CWIDE=false;standUp(me,true)}if(cut){/* 사용성 142: 관람 중 「나가기」를 확인하면 어두운 상영관을 걸어 나가지 않고 화면을 짧게 끊어 바로 로비 출구 앞으로 */const k=+d.k,e=EXIT[k],u=me.userData;if(e){u.path=[];u.after=null;u.spot=null;u.lvl=e.l;me.position.set(e.x,0,e.z+(k===1?1.6:.8));me.position.y=targetY(me);me.rotation.y=0;try{qa49Fade()}catch(_){}camYaw=camYawS=0;yawV=0;snapCam=true;hudUpd();return}}exitHall(+d.k);hudUpd()};/* QA230: 상영 중이면 한 번 묻기 (195: 이미 「영화를 그만보고 나갈까요?」에서 고른 경우 d.ok — 다시 묻지 않음) */if(!d.ok&&curSp&&!CINE_DONE&&window.QA134&&QA134.sheet){/* 230(12/15 서인님): 묻는 동안 영상 잠시 멈춤 — 계속 보기 · 닫기면 멈춘 곳부터 이어 재생 */const wasP=!!window.QA421P||!(curSc&&!window.QA234SEQ)/* 시작 연출 중 · 영상 없음은 건드리지 않음 */;if(!wasP)try{A.qa219stop()}catch(_){}const back=()=>{if(!wasP&&window.QA421P)try{A.qa219play()}catch(_){}};QA134.sheet('<b>로비로 나갈까요?</b><small>지금 관람은 종료돼요.</small>'/* QA367 · QA370: B안 14 */,[{t:'계속 보기',fn:back},{t:'나가기',pri:true,fn:()=>go(true)}],back,{x:1}/* 314(12/16 08:53 서인님): X 추가 */);try{const q=document.querySelectorAll('.qa134');q[q.length-1].classList.add('qa370x')}catch(e){};return}go()}});
const TXK='aic.txt',THK='aic.theme',HG=/[가-힣]/;
let TXO=store.get(TXK)||{},THO=store.get(THK)||{},TXRE=null,TXM={},TXCAT=null,TXD=null,THD=null,TXF='all',TXTAB='txt',TXLV=[];
function txT(s){return TXRE&&typeof s==='string'?s.replace(TXRE,m=>TXM[m]):s}
const QUIZ=[['「시민 케인」에서 케인이 마지막으로 남긴 말은?',['로즈버드','마더','카사블랑카','굿바이'],0],['「카사블랑카」에서 릭이 운영하는 가게는?',['호텔','카페','서점','영화관'],1],['「로마의 휴일」에서 앤 공주가 기자와 함께 탄 탈것은?',['자전거','마차','스쿠터','보트'],2],['「시네마 천국」에서 토토에게 영화를 가르쳐 준 영사기사의 이름은?',['알프레도','귀도','루이지','마르첼로'],0],['「오즈의 마법사」에서 도로시가 집에 돌아가려고 신은 구두의 색은?',['파란색','은색','금색','빨간색'],3],['「사랑은 비를 타고」에서 진 켈리가 빗속에서 들고 춤추는 것은?',['모자','우산','지팡이','꽃다발'],1],['「티파니에서 아침을」 첫 장면에서 홀리가 아침을 먹는 곳은?',['카페','공원 벤치','보석상 쇼윈도 앞','호텔 방'],2],['「현기증」에서 주인공 스카티가 앓는 증상은?',['불면증','고소공포증','기억상실','폐소공포증'],1],['「졸업」의 마지막 장면에서 벤자민이 일레인을 데리고 나오는 곳은?',['졸업식장','결혼식장','공항','기차역'],1],['「대부」에서 비토 코를레오네가 상대에게 하는 유명한 제안은?',['거절할 수 없는 제안','마지막 경고','영원한 우정','비밀 협상'],0],['「택시 드라이버」에서 트래비스가 거울 앞에서 하는 말은?',["You talkin' to me?","Here's looking at you","I'll be back",'Follow the money'],0],['「백 투 더 퓨처」에서 마티가 타는 타임머신 자동차는?',['머스탱','들로리언','캐딜락','폭스바겐'],1],['「화양연화」의 두 주인공이 이웃으로 사는 도시는?',['상하이','타이베이','홍콩','마카오'],2],['「쉘부르의 우산」에서 쥬느비에브의 엄마가 하는 가게는?',['빵집','꽃집','우산 가게','모자 가게'],2],['「400번의 구타」 마지막 장면에서 앙투안이 달려간 곳은?',['바다','숲','기차역','학교'],0],['「선셋 대로」에서 노마 데즈먼드는 어떤 배우였나요?',['뮤지컬 배우','무성영화 스타','연극 배우','오페라 가수'],1]];
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const QUIZ_LEVELS={high:[QUIZ[0],QUIZ[7],QUIZ[14],QUIZ[15]],medium:[QUIZ[2],QUIZ[3],QUIZ[5],QUIZ[9]],low:[
 ['영화를 보는 곳은 어디일까요?',['영화관','수영장','세탁소','주차장'],0],
 ['영화관에서 스크린을 보며 먹는 대표 간식은?',['팝콘','치약','연필','비누'],0],
 ['영화가 끝난 뒤 제작진 이름이 올라오는 화면은?',['메뉴판','엔딩 크레딧','버스 시간표','일기예보'],1]]};
let QUIZ_ROUND=null;
function nextQuiz(){const k=dayKey(),saved=store.get('aic.quiz.attempts')||{},attempt=(Number(saved.count)||0)+1,level=attempt===1?'high':attempt===2?'medium':'low';store.set('aic.quiz.attempts',{day:k,count:attempt});const pool=QUIZ_LEVELS[level];QUIZ_ROUND={q:pool[Math.random()*pool.length|0],level,attempt,answered:false};return QUIZ_ROUND}
const todayQ=()=>QUIZ_ROUND?.q||nextQuiz().q;
const hasInv=()=>!!store.get('aic.club');
const invCard=()=>`<div class="invc"><b>CINE CLUB · INVITATION</b><strong>영화클럽 초대장</strong><i>${esc(window.MYNAME||'')} 님을 지하 아지트에 초대합니다<br>로비 왼쪽 책장 뒤 비밀문으로 내려오세요</i></div>`;
Object.assign(PANELS,{invite(){panel(`<h3>비밀영화클럽 초대장</h3><div class="iv2">
 <svg class="iv2-l" viewBox="0 0 696 756" aria-hidden="true"><path d="M0 250Q0 222 24 206L310 14Q348-8 386 14L672 206Q696 222 696 250V756H0Z" fill="#d9a0bb"/></svg>
 <div class="iv2-card"><div class="iv2-title">Cine Club</div><div class="iv2-msg"><p>${esc(window.MYNAME||'영화애호가')} 님을</p><p>영화클럽 아지트에 초대합니다.</p></div></div>
 <svg class="iv2-l iv2-top" viewBox="0 0 696 756" aria-hidden="true"><defs><filter id="iv2s" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#32130f" flood-opacity=".18"/></filter><radialGradient id="iv2w" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#6e2620"/><stop offset=".7" stop-color="#5d211c"/><stop offset="1" stop-color="#4a1712"/></radialGradient></defs>
  <path d="M0 312Q0 290 26 296L348 522L0 756Z" fill="#e3aac4" filter="url(#iv2s)"/><path d="M696 312Q696 290 670 296L348 522L696 756Z" fill="#e3aac4" filter="url(#iv2s)"/>
  <path d="M0 756L348 520L696 756Z" fill="#e8b4ca" filter="url(#iv2s)"/>
  <g transform="translate(348 543)" filter="url(#iv2s)"><path d="M0-58C10-58 14-48 24-48S40-54 46-44 44-28 52-20 62-8 58 2 46 14 48 24 44 42 34 46 20 46 12 54 2 62-8 58-18 48-28 50-44 50-48 40-46 26-54 18-62 8-58-2-48-10-50-20-48-36-40-44-24-46-16-54-8-58 0-58Z" fill="url(#iv2w)" stroke="#5d211c" stroke-width="1"/></g></svg>
</div>
<button class="p iv-ok" data-a="invaccept">초대장 수락</button>
<p class="iv2-cap">초대장을 수락하면 영화클럽으로 가는 문이 열려요</p>`)}});
Object.assign(PANELS,{quiz(){const vm=window.QSRC==='vend';window.QSRC=null;const round=nextQuiz(),q=round.q,label={high:'상',medium:'중',low:'하'}[round.level];
  /* 71(12/12): 공통 POV 퀴즈(Figma 2018:15437) — 사진 칸 · 흰 띠 질문 · 보기 2열 · 닫기. 채점은 A.quizans 그대로 */closePanel();CinePovQuiz.open({key:'quiz',title:vm?'COFFEE 자판기':'알프레도',...(vm?{label:'COFFEE / NOTE'}:{src:'../media/alfredo.webp',alt:'알프레도'})/* #9 7660735524: 71번 승인 원본(41d11d1) 복구 */,lines:[vm?'컵 대신 쪽지 한 장이 나왔다.':'허허, 영화 퀴즈 하나 풀어 볼래요?',q[0]],choices:q[1].map((o,i)=>({text:o,act:'quizans',adm:ADM&&i===q[2]})),variant:'2018:15437'});if(BUFF)sayB(BUFF,'천천히 생각해 보게나',5)}});
Object.assign(A,{quizans:d=>{const round=QUIZ_ROUND;if(!round||round.answered)return;round.answered=true;const q=round.q,i=+d.i,ok=i===q[2];document.querySelectorAll('#cine-pov-quiz .cine-choice-row')/* 71: 공통 POV 보기 */.forEach((b,k)=>{b.disabled=true;if(k===q[2]){b.classList.add('ok');if(b.classList.contains('cine-choice-row'))b.dataset.state='correct'}else if(k===i){b.classList.add('no');if(b.classList.contains('cine-choice-row'))b.dataset.state='wrong'}});store.set('aic.quiz',dayKey());
  if(ok){if(BUFF)sayB(BUFF,'허허, 맞았어요! 우리 클럽에 초대할게요',6);setTimeout(()=>{if(QUIZ_ROUND===round&&CinePovQuiz.isOpen('quiz')){CinePovQuiz.close();openPanel('invite')}},900)}
  else{if(BUFF)sayB(BUFF,'아깝네요. 조금 더 쉬운 걸로 다시 해 봐요',5);toast('정답은 「'+q[1][q[2]]+'」예요');CinePovQuiz.action('다시 풀기',()=>A.quizretry())}}});
Object.assign(A,{quizretry:()=>openPanel('quiz')});
Object.assign(A,{qa71cross:(opt={})=>{/* 71 → 12/13 서인님: 정답은 「수미상관」 고정. 가로 1 수미상_ · 세로 2 영화_ 가 마지막 칸 「관」을 함께 쓰는 십자 모양(Figma 2025:15464 칸 · 색 그대로, POV 칸 안) */
  closePanel();CinePovQuiz.open({key:'cross',title:'십자말풀이',lines:['가로 1  이야기의 처음과 끝이 서로 호응하는 구성 방식','세로 2  영화를 보러 가는 곳'],variant:'2025:15464',onClose:opt.onClose,crossword:{grid:{cols:4,rows:3,cells:[{r:0,c:3,ch:'영',n:2},{r:1,c:3,ch:'화'},{r:2,c:0,input:true,n:1,label:'가로 1 첫째 칸'},{r:2,c:1,input:true,label:'가로 1 둘째 칸'},{r:2,c:2,input:true,label:'가로 1 셋째 칸'},{r:2,c:3,input:true,label:'가로 1 · 세로 2 마지막 칸'}]},onSubmit:(v,ui)=>{const ok=v==='수미상관'/* 157 A안: 가로 4칸 직접 입력, 4글자 전체 검증(세로 영·화 + 마지막 관 교차) */;ui.inputs.forEach(x=>{x.dataset.state=ok?'correct':'wrong'});if(ok){ui.inputs.forEach(x=>x.disabled=true);ui.button.disabled=true;store.set('aic.cross',dayKey());toast('정답! 「수미상관」 · 「영화관」');setTimeout(()=>{if(CinePovQuiz.isOpen('cross'))CinePovQuiz.close();try{opt.onSolved&&opt.onSolved()}catch(e){}try{hudUpd()}catch(e){}},1100)}else{toast('다시 생각해 보세요');setTimeout(()=>ui.inputs.forEach(x=>{x.value='';x.dataset.filled='false';delete x.dataset.state;x.focus()}),700)}}}})}});
Object.assign(A,{invaccept:()=>{store.set('aic.club',1);closePanel();dismissActor();trapShow(true);try{const K=JSON.parse(localStorage.getItem('aic.keeps')||'[]');if(!K.some(x=>x&&x.nm==='영화클럽 초대장')){K.push({nm:'영화클럽 초대장',from:'알프레도 할아버지',t:Date.now()});localStorage.setItem('aic.keeps',JSON.stringify(K))}}catch(e){}/* QA285: 초대장은 가방 소지품에 보관 */
  if(me){if(me.userData.seat)standUp(me,true);walkTo(me,TRAP.x+.1,TRAP.z,'L0',{avoidFurniture:true,after:()=>{me.rotation.y=-Math.PI/2;toast('초대장을 가방에 넣었어요');hudUpd();setTimeout(()=>{try{if(typeof DOOR_T!=='undefined'&&DOOR_T<0&&hasInv())DOOR_T=0}catch(e){}},700)/* QA285: 문 앞에 닿으면 저절로 열리고 들어감 */}});hudUpd()}toast('책장 뒤에 비밀문이 있어요. 문 앞까지 안내할게요');if(BUFF)sayB(BUFF,'저 책장 뒤 비밀문으로 가 보세요',6);}});
var TRAP=new THREE.Group();
var DOOR_T=-1;
var SHELF_REVEALED=false,SHELF_T=0;
function doorPlace(){if(typeof TRAP==='undefined'||!TRAP.userData.hb||!window.SHELF)return;const _sz=SHELF.g.position.z,z=_sz<0?Math.max(-10.4,Math.min(-5.8,_sz)):Math.max(2.6,Math.min(LD-1.2,_sz));/* 12/19: 책장이 살롱(z<0)에 있으면 살롱 벽 범위로 */TRAP.position.z=TRAP.z=z;TRAP.userData.hb.position.z=z;TRAP.userData.hb.userData.act.pt.z=z}
function trapShow(reveal=false){doorPlace();if(reveal&&!SHELF_REVEALED){CinemaAudio.effect('shelf');SHELF_REVEALED=true}TRAP.visible=SHELF_REVEALED;const hb=TRAP.userData.hb,k=INTER.indexOf(hb);if(SHELF_REVEALED&&k<0)INTER.push(hb);if(!SHELF_REVEALED&&k>=0)INTER.splice(k,1);doorPose(SHELF_T)}
function doorPose(q){if(!window.SHELF)return;const e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2,s=SHELF;s.sl.position.x=-s.SL*e;s.hb.position.z=s.g.position.z+s.SL*e;s.hb.userData.act.pt.z=s.hb.position.z;const k=INTER.indexOf(s.hb);if(q>=1&&k>=0)INTER.splice(k,1);if(q<1&&k<0)INTER.push(s.hb);if(q===0||q===1)OBS=null}
var LAYED=false;
const SOFT_MATERIALS=new Set();
function softenSurface(m){if(!m||typeof m!=='object'||SOFT_MATERIALS.has(m)||m.userData?.jalk118Approved)return;SOFT_MATERIALS.add(m);if(m.isMeshPhongMaterial){m.shininess=Math.max(6,Math.min(38,m.shininess*.6));if(m.specular)m.specular.multiplyScalar(.58);m.needsUpdate=true}}
const CLAY_DONE=new WeakSet();
function clayify(m){if(!m||typeof m!=='object'||CLAY_DONE.has(m)||m.userData&&m.userData.keep)return;CLAY_DONE.add(m);if(!(m.isMeshPhongMaterial||m.isMeshLambertMaterial)||m.transparent)return;const metal=m.isMeshPhongMaterial&&m.userData.metal;if(m.isMeshPhongMaterial&&!metal){m.shininess=Math.min(m.shininess,7);if(m.specular)m.specular.multiplyScalar(.3)}if(m.color){/* QA483: 맑지만 튀지 않게 — 채도를 조금 낮추고 어두운 색을 들어 올리며 누런 기를 덜어 냄(전에는 색을 0.9배로 눌러 어두웠음) */const c=m.color,l=.3*c.r+.59*c.g+.11*c.b,S=.86;let r=l+(c.r-l)*S,g=l+(c.g-l)*S,b=l+(c.b-l)*S;r=.05+r*.93;g=.05+g*.93;b=.055+b*.94;const mm=(r+g)/2;if(b<mm)b+=(mm-b)*.22;c.setRGB(r,g,b)}if(m.emissive)m.emissive.multiplyScalar(metal?.8:.5);m.needsUpdate=true}
function clayObject(root){root.traverse(o=>{if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(clayify)})}
function softenObject(root){if(root&&root.userData&&root.userData.legs)clayObject(root);root.traverse(o=>{if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m&&m.isMeshPhongMaterial&&m.shininess>=70&&!SOFT_MATERIALS.has(m))m.userData.metal=1;softenSurface(m)});if(o.isSprite&&o.material&&o.material.map===haloTex){o.material.opacity*=.78;o.scale.multiplyScalar(1.10)}})}
/* QA13: five-second lobby ceremony, then a glowing star. No timers or permanent light drift. */
function qa13TreePhase(s){/* QA34: 0~10초 NPC가 모이며 전구가 하나씩 켜짐 · 10초 별 점등(빛+금빛 반짝이) · 10~16초 인사·박수 · 33초까지 점등 유지 · QA-carol2(12/18): 33~36초 조명 복구·음원 페이드아웃 후 종료 */return {bulbs:Math.min(1,Math.max(0,s/5.8)),star:s>=6,sparkle:s>=6,dim:s<.6?1-s/.6*.72:.28/* QA36·58: 어둠 속에서 트리만 잘 보이게 — 20% 덜 어둡게 */}}
const QA15EventAudio={ctx:null,nodes:[],src:'../assets/audio/we-wish-you-a-merry-christmas.mp3',el:null,playing:false,unlocked:false,vol:.6,ac:null,srcNode:null,gain:null,fadeK:1,
 audio(){if(this.el)return this.el;try{const a=this.el=new Audio(this.src);a.preload='auto';a.loop=false;a.volume=this.vol;try{a.setAttribute('playsinline','')}catch(e){}return a}catch(e){return null}},
 graph(){/* QA-carol2(12/18): iOS Safari는 audio.volume 이 읽기 전용이라 Web Audio GainNode 로 음량·페이드아웃 제어 · createMediaElementSource 는 같은 <audio> 에 1회만 연결, 실패하면 audio.volume 폴백 */if(this.gain)return true;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;const a=this.audio();if(!a)return false;const c=this.ac||(this.ac=new AC());if(!this.srcNode){this.srcNode=c.createMediaElementSource(a);this.gain=c.createGain();this.srcNode.connect(this.gain);this.gain.connect(c.destination)}this.ctx=c;this.gain.gain.value=this.vol*this.fadeK;try{a.volume=1}catch(e){}if(c.state==='suspended'){try{const r=c.resume();if(r&&r.catch)r.catch(()=>{})}catch(e){}}return true}catch(e){this.gain=null;return false}},
 setFade(k){/* k: 1=기본 음량(vol=.6) · 0=무음 — 마지막 3초(33~36초) 페이드아웃·수동 중지 1.4초 페이드에서 호출 */k=Math.max(0,Math.min(1,+k||0));this.fadeK=k;const v=this.vol*k,g=this.gain;if(g){try{g.gain.value=v}catch(e){}return g.gain.value}const a=this.el||this.audio();if(a){try{a.volume=Math.max(0,Math.min(1,v))}catch(e){}return a.volume}return v},
 unlock(){/* iOS Safari: 사용자 터치(제스처) 안에서 한 번 재생해 두어야 걸어간 뒤 비동기 start()의 play()가 막히지 않음 */const a=this.audio();if(!a||this.unlocked)return;try{this.graph();a.muted=true;try{a.load()}catch(e){}const p=a.play();const done=()=>{if(!this.playing){try{a.pause();a.currentTime=0}catch(e){}try{a.muted=false}catch(e){}}};if(p&&p.then)p.then(done).catch(()=>{try{a.muted=false}catch(e){}this.unlocked=false});else done();this.unlocked=true}catch(e){}},
 play(){const a=this.audio();if(!a)return;this.playing=true;try{a.pause()}catch(e){}try{a.currentTime=0}catch(e){}try{a.muted=false}catch(e){}this.graph();this.setFade(1);if(!this.gain){try{a.volume=this.vol}catch(e){}}try{if(this.ac&&this.ac.state==='suspended'){const r=this.ac.resume();if(r&&r.catch)r.catch(()=>{})}}catch(e){}try{const p=a.play();if(p&&p.catch)p.catch(()=>{this.playing=false})}catch(e){this.playing=false}},
 bells(){/* 별이 켜질 때에도 같은 캐롤이 이어짐 — 멈춰 있으면 이어 재생 */const a=this.el;if(!a||!this.playing)return;if(a.paused){try{const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}window.__qaBellsAt=performance.now()},
 stop(){for(const n of this.nodes){try{n.stop()}catch{}}this.nodes=[];this.playing=false;const a=this.el;if(a){try{a.pause()}catch(e){}try{a.currentTime=0}catch(e){}try{a.muted=false}catch(e){}}this.setFade(1)},
 magic(){this.play()}};
addEventListener('pointerdown',()=>{try{QA15EventAudio.unlock()}catch(e){}},{passive:true});
addEventListener('touchend',()=>{try{QA15EventAudio.unlock()}catch(e){}},{passive:true});
addEventListener('click',()=>{try{QA15EventAudio.unlock()}catch(e){}},{passive:true});
function qa14TreeAudio(kind){/* QA-carol(12/18): 점등 시작('magic')과 별 인사('greet') 모두 첨부 캐롤 MP3 한 곡으로 이어짐 — 합성 멜로디·종소리·영어 음성 대신 */if(kind==='magic')QA15EventAudio.magic();else if(window.QA_TREE_ON&&!window.QA_TREE_STOPPING)QA15EventAudio.bells()}
function qa13SetupTree(){
 const tree=S.getObjectByName('lobby-christmas-display');if(!tree)return;
 let dots=tree.children.find(o=>o.isInstancedMesh&&o.count===144),star=tree.children.find(o=>o.geometry&&o.geometry.type==='ExtrudeGeometry');if(!dots||!star)return;
 star.material=new THREE.MeshPhongMaterial({color:0xe2b650,emissive:0xffc94a,emissiveIntensity:0,shininess:90,specular:0xfff0c0});/* QA18: 금빛 별 */
 const starLight=new THREE.PointLight(0xffe5b9,0,1.2,2)/* QA34: 벽까지 비추지 않게 */;starLight.position.set(0,3.48,.18);tree.add(starLight);
 dots.material=dots.material.clone();dots.material.color.set(0xffffff);const lit=new THREE.Color(0xffe9b4),unlit=new THREE.Color(0x665a35);
 const setBulbs=(p,t=0,sparkle=false)=>{for(let k=0;k<dots.count;k++){const c=k/dots.count<p?lit.clone().multiplyScalar(sparkle?.72+.4*Math.pow(Math.sin(t*4+k*1.7),2):1):unlit;dots.setColorAt(k,c)}dots.instanceColor.needsUpdate=true};setBulbs(.22);
 let active=null;
 /* QA31: 빛은 작은 전구마다 발산(전구 위치의 가산 광점) · 별이 켜지는 순간 별에서 밝은 빛 */
 const GL={pts:null,lit:0,l:new THREE.PointLight(0xffd99a,0,5.5,2),sl:new THREE.PointLight(0xfff0c8,0,9,2),sh:null,on:-1};GL.l.position.set(0,1.9,1.4)/* QA37: 홀 가운데 트리 — 앞뒤에서 비춤 */;tree.add(GL.l);GL.l2=new THREE.PointLight(0xffd99a,0,5.5,2);GL.l2.position.set(0,1.9,-1.4);tree.add(GL.l2);GL.sl.position.copy(starLight.position);tree.add(GL.sl);
 {dots.updateMatrix();const m4=new THREE.Matrix4(),v=new THREE.Vector3(),pos=new Float32Array(dots.count*3);for(let k=0;k<dots.count;k++){dots.getMatrixAt(k,m4);v.setFromMatrixPosition(m4).applyMatrix4(dots.matrix);pos.set([v.x,v.y,v.z],k*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setDrawRange(0,0);GL.pts=new THREE.Points(g,new THREE.PointsMaterial({map:haloTex,color:0xffd58a,size:.4/* QA325: 전구 하나하나가 따로 보이는 작은 빛(큰 빛이 겹쳐 트리 둘레에 딱딱한 테두리가 생겼음) */,sizeAttenuation:true,transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false}));GL.pts.renderOrder=9;tree.add(GL.pts);
  GL.sh=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex,color:0xfff1c8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));GL.sh.position.copy(star.position);GL.sh.renderOrder=10;GL.sh.visible=false;tree.add(GL.sh);
  /* QA325: 바닥에 번지는 따뜻한 빛 — 전구가 켜진 만큼 트리 둘레 바닥이 은은하게 밝아짐 */GL.pool=new THREE.Mesh(new THREE.CircleGeometry(5.2,32),new THREE.MeshBasicMaterial({map:haloTex,color:0xffb866,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));GL.pool.rotation.x=-Math.PI/2;GL.pool.position.y=.03;GL.pool.renderOrder=8;GL.pool.visible=false;tree.add(GL.pool)}
 function qa30Glow(k,s=0,starOn=false){k=Math.max(0,Math.min(1,k));const n=Math.round(k*dots.count);GL.pts.geometry.setDrawRange(0,n);GL.pts.material.opacity=n?.85:0;GL.pts.visible=n>0;GL.l.intensity=(.6+1.8*k)*(GL.pts.visible?1:0);GL.l2.intensity=GL.l.intensity*.6;GL.pool.visible=n>0;GL.pool.material.opacity=.75*k;
  if(starOn){if(GL.on<0)GL.on=s;const e=s-GL.on,a=Math.min(1,e/.55),ease=1-Math.pow(1-a,3),flash=e<.35?e/.35:Math.max(0,1-(e-.35)/1.4),tw=1+.06*Math.sin(e*5.3)+.04*Math.sin(e*8.7+1.3)/* QA240: 실제 빛처럼 — 서서히 차오르고 한 번 번쩍인 뒤 은은하게 일렁임 */;GL.ease=ease;GL.flash=flash;GL.sh.visible=true;/* QA315: 별 불빛은 은은한 후광만(십자 광선 없음) */GL.sh.material.opacity=Math.min(1,(.3+.55*ease+.35*flash)*tw)*.6;GL.sh.scale.setScalar((.7+1.6*ease+1.3*flash)*tw*.9);GL.sl.intensity=0/* QA34: 벽에 반점이 생기지 않게 빛 번짐(광륜)만 */}
  else{GL.on=-1;GL.ease=0;GL.flash=0;GL.sh.visible=false;GL.sl.intensity=0}}
 window.qa34StarFace=()=>{if(!me)return;const wp=star.getWorldPosition(new THREE.Vector3());star.rotation.y=Math.atan2(C.position.x-wp.x,C.position.z-wp.z)-tree.rotation.y}/* QA34: 별은 지금 보는 시점에서 바로 보이게 */;
 function release(){active.guests.forEach(({c,home,x,z,zone})=>{const u=c.userData;u.treeCeremony=false;u.roamNext=performance.now()/1000+12;if(home&&!home.taken)walkToSpot(c,home);else walkTo(c,x,z,zone)})}
 function finish(cancelled=false){if(!active)return;qa30Glow(0);window.QA_TREE_ON=false;window.QA_TREE_STOPPING=false;setTimeout(()=>{try{const a=box.userData.act;if(me&&curZone(me)==='L0'&&Math.hypot(me.position.x-a.pt.x,me.position.z-a.pt.z)<3.6){QA20.obj={act:a,pt:a.pt};hudUpd()}}catch(e){}},0)/* QA33: 점등식 후 트리 칩(트리 점등·살펴보기) 복귀 */;active.lights.forEach(([l,i])=>l.intensity=i);active.mats.forEach(([k,c],m)=>m[k].copy(c));active.glow.forEach(e=>e.h.material.opacity=active.opacity.get(e));release();QA15EventAudio.stop();active=null;setBulbs(cancelled?.22:1);star.material.emissiveIntensity=cancelled?0:1.25;starLight.intensity=cancelled?0:.55;try{hudUpd()}catch(e){}}
 /* Stop from the current lighting state, never restart the choreography. */
 function stopTree(){if(!active||active.cancel)return;const colors=[];for(let k=0;k<dots.count;k++){const c=new THREE.Color();dots.getColorAt(k,c);colors.push(c)}active.cancel={at:performance.now(),lights:active.lights.map(([l])=>l.intensity),mats:new Map([...active.mats].map(([m,[k]])=>[m,m[k].clone()])),glow:active.glow.map(e=>e.h.material.opacity),colors,pts:GL.pts.material.opacity,l:GL.l.intensity,l2:GL.l2.intensity,sh:GL.sh.material.opacity,pool:GL.pool.material.opacity,star:star.material.emissiveIntensity,starLight:starLight.intensity};window.QA_TREE_STOPPING=true;/* QA-carol2: 즉시 정지 대신 fadeTree 1.4초 페이드아웃 뒤 finish() 에서 stop() */active.guests.forEach(({c})=>{const u=c.userData;if(u.b){c.remove(u.b);u.b=null}u.hop=0});hudUpd()}
 function fadeTree(){const q=active.cancel,u=Math.min(1,(performance.now()-q.at)/1400),p=u*u*(3-2*u),f=1-p;try{QA15EventAudio.setFade(f)}catch(e){}active.lights.forEach(([l,i],j)=>l.intensity=q.lights[j]*f+i*p);active.mats.forEach(([k,c],m)=>m[k].copy(q.mats.get(m)).lerp(c,p));active.glow.forEach((e,j)=>e.h.material.opacity=q.glow[j]*f+active.opacity.get(e)*p);for(let k=0;k<dots.count;k++)dots.setColorAt(k,q.colors[k].clone().lerp(k/dots.count<.22?lit:unlit,p));dots.instanceColor.needsUpdate=true;GL.pts.material.opacity=q.pts*f;GL.l.intensity=q.l*f;GL.l2.intensity=q.l2*f;GL.sh.material.opacity=q.sh*f;GL.pool.material.opacity=q.pool*f;star.material.emissiveIntensity=q.star*f;starLight.intensity=q.starLight*f;if(u>=1)finish(true)}
 A.qa13stop=()=>{if(window.QA_TREE_ON)stopTree();else if(window.QA304ON&&window.qa304Stop)window.qa304Stop()};
 function gather(){active.gathered=true;/* QA34: 가까운 NPC부터, 최소 3명 이상 */const cand=NPCS.filter(c=>c.visible&&!c.userData.counterStaff&&!c.userData.interactionPause&&!c.userData.giftEating).sort((a,b)=>a.position.distanceTo(tree.position)-b.position.distanceTo(tree.position));(cand.length>=3?cand:NPCS).forEach((c,i)=>{const u=c.userData;if(u.interactionPause||u.giftEating)return;const n_=Math.max(3,Math.min(10,NPCS.length)),a_=Math.PI*((tree.position.x<-4?.1:.42)+(tree.position.x<-4?.8:1.16)*((i%10)/(n_-1||1)))/* QA58: 트리가 왼쪽 벽 앞이면 벽 반대쪽 반원으로 모임 */,R_=2.5+(i>=10?1.1:0),goal={x:tree.position.x+Math.sin(a_)*R_,z:tree.position.z+Math.cos(a_)*R_}/* QA37: 트리를 둘러싸는 반원(입구 쪽은 비움) */;active.guests.push({c,home:u.seat||u.home,x:c.position.x,z:c.position.z,zone:curZone(c),goal});u.treeCeremony=true;walkTo(c,goal.x,goal.z,'L0')})}
 /* QA63: 점등을 누르면 먼저 트리가 가장 잘 보이는 자리로 걸어가 트리를 바라본 뒤 시작 */
 const VIEW={x:tree.position.x+3.4,z:tree.position.z+.6};let viewing=0;
 function goView(){if(viewing)return;try{QA15EventAudio.unlock()}catch(e){}const wrap=v=>Math.atan2(Math.sin(v),Math.cos(v)),t0=performance.now();let settle=0;try{if(Math.hypot(me.position.x-VIEW.x,me.position.z-VIEW.z)>.6)walkTo(me,VIEW.x,VIEW.z,'L0')}catch(e){}
  viewing=setInterval(()=>{if(!me||curZone(me)!=='L0'||active){clearInterval(viewing);viewing=0;return}const now=performance.now(),arrived=!(me.userData.path||[]).length||now-t0>9000;if(!arrived)return;if(!settle){settle=now;me.userData.path=[]}
   const a=Math.atan2(tree.position.x-me.position.x,tree.position.z-me.position.z),k=1-Math.exp(-Math.min(.5,(now-(goView.lt||now-40))/1000)*4.5);goView.lt=now;me.rotation.y+=wrap(a-me.rotation.y)*k;if(!camDrag){camYaw+=wrap(a-camYaw)*k;yawV=0;camPitchT+=(.22-camPitchT)*k;camDistT+=(5.4-camDistT)*k}
   if((now-settle>700&&(camDrag||Math.abs(wrap(a-camYaw))<.06))||now-settle>3000){clearInterval(viewing);viewing=0;start.ready=true;start()}},40)}
 function start(){if(active||!me||curZone(me)!=='L0')return;try{QA15EventAudio.unlock()}catch(e){}if(!start.ready){goView();return}start.ready=false;/* 12/21 08:25 서인님 「점등식 때 벽등 꺼줘」: QA33(벽등은 소등하지 않음) 규칙 삭제 — 벽등 전구빛·광륜·벽 번짐·발광 재질도 다른 로비 조명처럼 꺼짐 */const nearSc=o=>false;const lights=[];S.traverse(o=>{let own=false;for(let p=o;p;p=p.parent)if(p===tree)own=true;if(o.isLight&&!own&&o.visible&&o.intensity>0&&!nearSc(o))lights.push([o,o.intensity])});
 /* QA17: 점등식 동안 매점·벽등 등 로비 발광체도 함께 어둡게 */const skip=new Set([...HSET,...CLUBG]),mats=new Map(),wp=new THREE.Vector3(),glow=EMG.filter(e=>{for(let p=e.h;p;p=p.parent)if(skip.has(p)||p===tree)return false;if(nearSc(e.h))return false;return e.h.position.z<LD-.05&&Math.abs(e.h.position.x)<LW+1});S.traverse(o=>{if(!o.isMesh||!o.visible)return;for(let p=o;p;p=p.parent)if(skip.has(p)||p===tree)return;o.getWorldPosition(wp);if(wp.z>LD-.05||Math.abs(wp.x)>LW+1||wp.y<-1)return;[].concat(o.material).forEach(m=>{if(!m||mats.has(m))return;if(m.isMeshBasicMaterial)mats.set(m,['color',m.color.clone()]);else if(m.emissive&&(m.emissive.r+m.emissive.g+m.emissive.b)>0)mats.set(m,['emissive',m.emissive.clone()])})});
 window.QA_TREE_ON=true;window.QA_TREE_STOPPING=false;window.__qaBellsAt=0;active={at:performance.now(),lights,glow,opacity:new Map(glow.map(e=>[e,e.h.material.opacity])),mats,guests:[],gathered:false,greetingAt:null,awe:false};gather();setBulbs(0);star.material.emissiveIntensity=0;starLight.intensity=0;qa14TreeAudio('magic');hudUpd()}
 const box=hitbox(tree.position.x,2.2,tree.position.z,2,4.5,2/* QA260: 클릭 영역을 트리 크기로 줄여 옆 소파를 가리지 않게 */,{ctx:'트리 점등',info:'불을 끄고 점등식을 시작할 수 있는 크리스마스 트리예요. 점등 장면은 나에게만 보여요.',fn:start,pt:{x:tree.position.x+3.4,z:tree.position.z+.6,zone:'L0'}});box.name='qa13-tree-click';
 window.qa13TreeTick=function(){if(!active)return;if(!me||curZone(me)!=='L0'){finish(!!active.cancel);return}if(active.cancel){fadeTree();return}const s=(performance.now()-active.at)/1000,p=qa13TreePhase(s),endS=36/* QA-carol2(12/18): 총 36초 — 33초까지 점등 상태 유지, 마지막 3초(33~36초)에 조명 복구·음원 페이드아웃 후 종료 */;if(s>=endS){finish();return}
 /* QA39: 감탄 음성 제거 — 전구→별→산타→종소리 순서 */
 if(s>=6.6&&!active.gathered)gather();
 if(active.gathered&&active.greetingAt===null)active.guests.forEach(({c,goal})=>{if(!(c.userData.path||[]).length&&(curZone(c)!=='L0'||Math.hypot(c.position.x-goal.x,c.position.z-goal.z)>.5)){walkTo(c,goal.x,goal.z,'L0')}});
 if(active.gathered&&!active.clapAt&&s>=1.2&&active.greetingAt===null){active.clapAt=s;active.clapped=true;active.guests.forEach(({c})=>sayX(c,'👏',Math.max(1,6-s)))}/* QA240: 별이 반짝이기 전까지는 박수만 */
 if(active.gathered&&active.greetingAt===null&&s>=6/* QA39: 전구가 다 켜지면 바로 별·산타 인사 */){active.greetingAt=s;qa14TreeAudio('greet');active.guests.forEach(({c},i)=>{c.rotation.y=Math.atan2(tree.position.x-c.position.x,tree.position.z-c.position.z);sayX(c,['메리 크리스마스! 🎄','따뜻한 크리스마스 보내세요. 🎁','함께해서 행복한 밤이에요. ✨','메리 크리스마스! 🎅','즐거운 성탄 보내세요. ⛄','메리 크리스마스! 🔔'][i%6],10)})}/* QA240: 인사말 + 크리스마스 이모지, 10초 */
 
 if(active.clapped&&s<33)active.guests.forEach(({c},i)=>{const u=c.userData;if(!(u.path||[]).length&&!(u.hop>0)&&Math.random()<.04)u.hop=.6})
 const since=active.greetingAt===null?0:s-active.greetingAt,dim=s>=endS-3?Math.min(1,p.dim+(s-(endS-3))/3*(1-p.dim))/* QA39·58: 마지막 3초(33~36초)에 걸쳐 서서히 밝아짐 */:p.dim;active.lights.forEach(([l,i])=>l.intensity=i*dim);active.glow.forEach(e=>e.h.material.opacity=active.opacity.get(e)*dim);active.mats.forEach(([k,c],m)=>m[k].copy(c).multiplyScalar(Math.max(.1,dim)));setBulbs(p.bulbs,s,p.sparkle);qa30Glow(p.bulbs,s,p.star);star.material.emissiveIntensity=p.star?(GL.ease||0)*1.25+(GL.flash||0)*.7:0;starLight.intensity=p.star?(GL.ease||0)*.55+(GL.flash||0)*.3:0;if(s>=endS-3){/* QA63: 끝날 때 트리 조명(전구 빛·별빛)도 서서히 꺼짐 · QA-carol2: 마지막 3초 동안 음원도 페이드아웃 */const f=Math.max(0,1-(s-(endS-3))/3);GL.pts.material.opacity*=f;GL.l.intensity*=f;GL.l2.intensity*=f;if(GL.sh)GL.sh.material.opacity*=f;GL.pool.material.opacity*=f;try{QA15EventAudio.setFade(f)}catch(e){}}if(s>=endS)finish()/* QA240 */};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finish(!!(active&&active.cancel))});
 /* 12/19 통합: 블렌더 새 트리 media/models/xmas_tree_1965.glb 로드 뒤 코드 트리 시각물을 숨기고, 트리의 tree_light_001~180(이름 보존) 위치에 전구 InstancedMesh(dots)를 만들어 점등식이 그대로 몰아가게 한다. 별은 tree_star 객체를 그대로 쓴다. */
 tree.userData.qa13Purge=function(){tree.children.slice().forEach(o=>{if(o===GL.pool||o===GL.pts||o===GL.sh)return;if(o.isMesh)tree.remove(o)})};/* 12/20: 코드 트리 형상(전나무·방울·갈런드·코드 전구·별·선물상자) 제거 — 빛·광륜·바닥 빛은 유지 */
 tree.userData.qa13BindGLB=function(root){
  const L_=[];root.traverse(o=>{if(o.isMesh&&/^tree_light_\d+$/.test(o.name||''))L_.push(o)});const starN=root.getObjectByName('tree_star');if(L_.length!==180||!starN)return false;
  root.updateMatrixWorld(true);
  tree.children.forEach(o=>{if(o===root||o===GL.pool||o===GL.pts||o===GL.sh)return;if(o.isMesh||o.isPoints||o.isSprite)o.visible=false});/* 전나무·방울·갈런드·코드 전구 144·코드 별·코드 선물상자 숨김 — 조명·광륜·바닥 빛은 유지 */
  L_.forEach(o=>{o.visible=false});/* 이름(tree_light_001~180)은 그대로 보존 — 보이는 전구는 아래 InstancedMesh 한 덩어리(드로우콜 1) */
  const im=new THREE.InstancedMesh(L_[0].geometry,new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),L_.length),m4=new THREE.Matrix4(),q0=new THREE.Quaternion(),s3=new THREE.Vector3(1.6,1.6,1.6),v3=new THREE.Vector3();
  L_.forEach((o,k)=>{v3.copy(o.position).multiplyScalar(1.6);m4.compose(v3,q0,s3);im.setMatrixAt(k,m4)});im.instanceMatrix.needsUpdate=true;im.name='xmas-tree-lights-180';im.frustumCulled=false;tree.add(im);dots=im;
  {const pos=new Float32Array(180*3);for(let k=0;k<180;k++){im.getMatrixAt(k,m4);v3.setFromMatrixPosition(m4);pos[k*3]=v3.x;pos[k*3+1]=v3.y;pos[k*3+2]=v3.z}GL.pts.geometry.setAttribute('position',new THREE.BufferAttribute(pos,3));GL.pts.geometry.setDrawRange(0,0)}/* 점등식 중 발광점(GL.pts)을 새 전구 자리로 */
  star=starN;star.material=new THREE.MeshPhongMaterial({color:0xe2b650,emissive:0xffc94a,emissiveIntensity:0,shininess:90,specular:0xfff0c0});/* 점등식 별 — 코드 별과 같은 금빛 재질 */
  starN.getWorldPosition(v3);GL.sh.position.copy(tree.worldToLocal(v3));setBulbs(.22);return true};
}
qa13SetupTree();
/* 12/19 통합: 새 크리스마스 트리 media/models/xmas_tree_1965.glb — 로드 성공 시 코드 트리를 새 모델로 바꾸고(lobby-christmas-display 안에 1.6배) 점등식이 새 전구 180개·tree_star 를 그대로 몰아간다. 실패 시 코드 트리 그대로(대체 경로). */
CINE_PURGE.push(()=>{const t=S.getObjectByName('lobby-christmas-display');if(t&&t.userData.qa13Purge)t.userData.qa13Purge()});/* 12/20: 옛 코드 트리 형상 제거 */
if(window.cineModel)cineModel('xmas_tree_1965').then(m=>{if(!m)return;try{
 const tree=S.getObjectByName('lobby-christmas-display');if(!tree||!tree.userData.qa13BindGLB)return;const root=m.root;
 const _tc=new Map(),_tf=src=>{if(_tc.has(src))return _tc.get(src);const nm=src.name||'';let c=src.color?src.color.clone():new THREE.Color(1,1,1);const ro=src.roughness!=null?src.roughness:.6;let mm;
  if(nm==='tree_light'){if(R.outputEncoding===THREE.LinearEncoding)c.convertLinearToSRGB();mm=new THREE.MeshBasicMaterial({color:c,toneMapped:false})}
  else{mm=window.cineOrigMat(src)}/* 12/20 14:18 서인님: 원본 색 그대로 */
  _tc.set(src,mm);return mm};
 root.traverse(o=>{if(o.isMesh)o.material=Array.isArray(o.material)?o.material.map(_tf):_tf(o.material)});
 root.name='xmas-tree-1965-glb';root.scale.setScalar(1.6);root.position.set(0,0,0);root.rotation.y=0;tree.add(root);
 if(!tree.userData.qa13BindGLB(root)){tree.remove(root)}
}catch(e){console.warn('xmas tree glb',e)}})
const LOOK10=[/* QA41: 여 6 · 남 4, 레퍼런스 원단 패턴 적용, 안경 2 · 선글라스 1 */
 {id:'w26',n:'플래드 스커트',o:{skin:SK.lt,hair:0x6b4632,hs:'wavy',coat:0xe9dcc3,shirt:0xb3202e,scarf:0xb3202e,skirt:0xc79a2a,skirtPat:['tartan',0xc79a2a,0x4a3020],legs:0x1c1c1e,shoe:0x1c1c1e,hat:'beret',hatc:0xefe4cf}},
 {id:'w04',n:'하운드투스 재킷',o:{skin:SK.dk,hair:0x2b2526,hs:'curly',coat:0xd9cdb8,pat:['hound',0xd9cdb8,0x3a1a1c],shirt:0xf3ecdc,skirt:0x2a1a1c,legs:0x1c1c1e,shoe:0x1c1c1e,glasses:0x1a1a1a,ear:1}},
 {id:'w05',n:'아가일 니트',o:{bag:'cross',skin:SK.lt,hair:0xd9b46a,hs:'pony',coat:0x3a2420,pat:['argyle',0x3a2420,[0xf0a8a0,0xcfc070,0xb34a3a],[4,1.6]],open:0,nobtn:1,skirt:0x3a2420,legs:SK.lt,shoe:0x4a2a1a,ear:1}},
 {id:'w03',n:'레트로 원피스',o:{skin:SK.lt,hair:0x2e201c,hs:'flip',dress:0xb5552e,dressPat:['scallop',0xb5552e,[0x6fb6c2,0xeadfc8],[5,2]],legs:SK.lt,shoe:0xf1ece0,sung:1}},
 {id:'w23',n:'도트 원피스',o:{bag:'shoulder',skin:SK.lt,hair:0x9a4a2a,hs:'wavy',dress:0x3f5a34,dressPat:['dots4',0x3f5a34,[0xd9b878],[4,1.8]],scarf:0xb3202e,belt:0x2c4026,legs:SK.lt,shoe:0x5a3a26}},
 {id:'w06',n:'헤링본 코트',o:{skin:SK.md,hair:0x3a2620,hs:'wavy',coat:0xa8492c,pat:['herring',0xa8492c,0xe6d6b8],shirt:0xf0e6d2,skirt:0x5a1f2a,skirtPat:['vstripe',0x5a1f2a,[0xc9983a,0x8a7a3a,0xd9b060],[5,1]],legs:0x3a2620,shoe:0x3a2620,hat:'beret',hatc:0x5a1f2a}},
 {id:'m00',n:'코듀로이 재킷',o:{skin:SK.lt,hair:0x6b4632,hs:'mop',coat:0x6e1f2a,pat:['cord',0x6e1f2a,0x3a0c14],shirt:0xf0e6d2,tneck:0xf0e6d2,pants:0x5a3a26,shoe:0x4a2a1a}},
 {id:'m11',n:'컬러블록 점퍼',o:{bag:'cross',skin:SK.lt,hair:0xd9b46a,hs:'slick',coat:0xa8242c,pat:['block',0xa8242c,[0x5a3420,0xc9a43a,0x8a8a4a],[3,1.2]],shirt:0xf3ecdc,pants:0x4a3020,shoe:0xf1ece0}},
 {id:'m12',n:'아가일 카디건',o:{skin:SK.dk,hair:0x1e1a1a,hs:'short',coat:0x8a5a3a,pat:['argyle',0x8a5a3a,[0xe6dccb,0x2a1e1a,0x2a1e1a],[4,1.6]],shirt:0xf3ecdc,tie:0x5a1f2a,pants:0x6e6a66,shoe:0x2a2624,glasses:0x1a1a1a}},
 {id:'m07',n:'체크 트렌치',o:{bag:'shoulder',skin:SK.lt,hair:0x2e201c,hs:'short',coat:0x6a4226,pat:['tartan',0x6a4226,0x2a1612],dbl:1,belt:0x4a2c1a,shirt:0xf3ecdc,tie:0x2a2624,skirt:0x6a4226,skirtPat:['tartan',0x6a4226,0x2a1612],legs:0x2a2a30,shoe:0x1c1c1e,hat:'fedora',hatc:0x2a2624}},
 /* QA160: 복고풍 5종 추가 */
 {id:'r01',n:'풀뱅 미니 원피스',o:{skin:SK.lt,hair:0x3a2620,hs:'fullbang',dress:0xd9822b,dressPat:['dots4',0xd9822b,[0xf3ecdc],[4,1.8]],belt:0x2a1a14,legs:SK.lt,shoe:0xf1ece0,gsq:1,ear:1}},
 {id:'r02',n:'가죽 라이더 재킷',o:{skin:SK.md,hair:0x1e1a1a,hs:'pomp',coat:0x1a1718,dbl:1,btn:0xc9c9c9,belt:0x1a1718,shirt:0xf3ecdc,pants:0x2a3a5e,shoe:0x1c1c1e}},
 {id:'r03',n:'70s 나팔바지',o:{skin:SK.dk,hair:0x1e1610,hs:'afro',coat:0xd6a12a,pat:['cord',0xd6a12a,0x8a5a1a],shirt:0xb3202e,pants:0x6a3a1e,flare:1,belt:0x3a2416,shoe:0x4a2a1a,sung:1}},
 {id:'r04',n:'트위드 투피스',o:{bag:'shoulder',skin:SK.lt,hair:0x2e201c,hs:'bun',coat:0xe9a8b8,pat:['tweed',0xe9a8b8,0x6a3a4a],open:0,skirt:0xe9a8b8,skirtPat:['tweed',0xe9a8b8,0x6a3a4a],legs:SK.lt,shoe:0x1c1c1e,ear:1}},
 {id:'r05',n:'스리피스 정장',o:{skin:SK.lt,hair:0x2b2526,hs:'slick',coat:0x3a3a40,pat:['stripe',0x3a3a40,0x8a8a90],dbl:1,vest:0x3a3a40,shirt:0xf3ecdc,bow:0x7a1f30,pants:0x3a3a40,shoe:0x1c1c1e,stache:0x2b2526}}];
LOOK10.push(
 {id:'winter-dress-01',n:'헤링본 멜빵 원피스',o:{skin:SK.lt,hair:0x5a3a26,hs:'fullbang',dress:0x393638,dressPat:QA381P.winter1.slice(),pinafore:1,pinaforeInner:0x393638,tneck:0x393638,shirt:0x393638,bot:'mini',open:0,nobtn:1,pinaforePocket:1,legs:0x393638,shoe:0x393638}},
 {id:'winter-dress-02',n:'머스터드 코듀로이 원피스',o:{skin:SK.lt,hair:0x2e201c,hs:'sidebang',dress:0xb39745,dressPat:['cord',0xb39745,0xbe9a6b],pinafore:1,pinaforeInner:0xac5738,tneck:0xac5738,shirt:0xac5738,bot:'mini',open:0,nobtn:1,pinaforeButtons:1,pinaforePocket:1,legs:0x813b43,shoe:0x393638}},
 {id:'winter-dress-03',n:'빈티지 체크 원피스',o:{skin:SK.lt,hair:0x3a2620,hs:'curtainbang',dress:0x78929e,dressPat:['plaid',0x78929e,[0xe5dbc5,0x393638,0x813b43]],pinafore:1,pinaforeInner:0x393638,tneck:0x393638,shirt:0x393638,bot:'mini',open:0,nobtn:1,pinaforeButtons:1,legs:0x393638,shoe:0x393638}},
 {id:'winter-dress-04',n:'멀티 트위드 원피스',o:{skin:SK.lt,hair:0x6b4632,hs:'lowbun',dress:0xe5dbc5,dressPat:QA381P.winter2.slice(),pinafore:1,pinaforeInner:0x777a48,tneck:0x777a48,shirt:0x777a48,bot:'mini',open:0,nobtn:1,pinaforePocket:1,pinaforeButtons:1,legs:0x573521,shoe:0x393638}}
);
// Retro wardrobe: preserve original fabric palettes across preview and spawn.
function retroLook(id,n,hs,hair,details){
 const o={retro:true,skin:SK.lt,hs,hair,shoe:0x352222,pants:0x32292a,...details};
 if(/^rc\d\d$/.test(id))o.classic=id;
 if(['rc01','rc03','rc04','rc05'].includes(id)){o.open=0;o.nobtn=1}
 if(['rm02','rm03','rm05','rm06','rm08','rp06','rp09','rp10','rc03','rc05'].includes(id))o.open=0;
 if(['rm02','rm08'].includes(id))o.nobtn=1;

 for(const k of ['pat','pantsPat','dressPat','skirtPat','hatPat','scarfPat'])
  if(typeof o[k]==='string')o[k]=QA381P[o[k]].slice();
 const repeats={hound:[3,1.25],hound2:[6,2.4],ogee:[4,1.45],trellis:[4,1.5],tvchain:[3,1.25],argyle:[3,1.25],grid2:[4,1.6],scallop:[2,1],ikat:[2,1],awning:[4,1]};
 for(const k of ['pat','dressPat','skirtPat']){
  const p=o[k];if(!p||p[3])continue;
  const rep=repeats[p[0]];
  if(rep)p[3]=k==='skirtPat'?[rep[0],rep[1]*.35]:rep;
  if(p[0]==='daisyrow')p[3]=[3,1];
 }
 return {id,n,o};
}
const classicLookCount=LOOK10.length;
LOOK10.push(
 retroLook('gw01','하운드투스 베레','bangs_annakarina',0x342019,{coat:0xead6b0,pat:['hound2',0xeadcca,[0x392a23]],dbl:1,skirt:0xd9c6aa,skirtPat:['hound2',0xeadcca,[0x392a23]],bot:'mini',legs:0x312327,hat:'beret',hatc:0x7f1e31,frame:'cateye_tort',bag:'boxbag',bagc:0x702334}),
 retroLook('gw02','네이비 피코트','pixie_seberg',0xe3bb74,{coat:0x182f48,dbl:1,open:1,scarfPat:0,shirt:'stripe',scarf:0xb2332b,pants:0x1c2631,bag:'messenger',bagc:0x8f4826,shoeStyle:'ankle'}),
 retroLook('gw03','옵아트 웨이브','wavy_sidepart',0x593525,{dress:0xd19a35,dressPat:['trellis',0xb28732,[0xe8c466,0x764a22,0x9e6b24]],bot:'mini',legs:0x67662a,frame:'mod_white_round',scarf:0xf3e4c9,scarfLong:1,scarfPat:0,shoeStyle:'knee',shoe:0x844728}),
 retroLook('gw04','폴카도트 카디건','fullbang',0x2b1917,{coat:0x732538,open:1,shirt:0x195444,skirt:0x155245,skirtPat:'e5',bot:'knee',belt:0x55311c,legs:SK.lt,bag:'chainbag',bagc:0x2e2426,shoeStyle:'ankle'}),
 retroLook('gw05','캐멀 트렌치','sidebang',0x743d22,{coat:0xc29159,dbl:1,belt:0x734020,scarf:0x91522f,scarfPat:['tartan',0x672930,0xcea574],bot:'knee',skirt:0xc29159,legs:0x693821,shoeStyle:'knee',bag:'hobo_suede',bagc:0xa55b29})
);
LOOK10.push(
 retroLook('rm01','어닝 스트라이프','bowl_mod',0x271917,{coat:0x89293a,pat:['retroStripe',0xf6dfb6,[0x702237,0xb07a32],[6,1]],glasses:0x63391e,tneck:0xf4e5cf,open:1,shirt:0xf5e7d1,pants:0x702038,flare:1,shoeStyle:'chelsea_cream',shoe:0xead7b4}),
 retroLook('rm02','지그재그 보헤미안','shag_70s',0x79401e,{coat:0xe7c796,pat:['zig',0xf0ddb9,[0xa2482e,0x6c7438,0xd09332],[6,1]],bag:'messenger',bagc:0x794328,nobtn:1,frame:'amber_sq70',pants:0xa44928,flare:1}),
 retroLook('rm03','틸 옵아트','short',0x282020,{coat:0x176763,pat:['retroCircle',0x245553,[0xe0c993,0xcda956,0x244947],[4,1.65]],longCoat:1,glasses:0x34251f,scarfPat:0,hat:'newsboy',hatPick:1,hatc:0x83654b,scarf:0xd49526,pants:0xe1cfaa}),
 retroLook('rm04','소르본 아가일','curly',0x573424,{coat:0x5b2e20,pat:['argyle',0x5b2e20,[0x9f4340,0xd79a36,0x936141],[5,2.5]],glasses:0x382118,knitSleeve:0xf2dfbd,bow:0x6a2632,shirt:0xfbead4,hat:'beret',hatc:0xd99b27,pants:0x747039,bag:'camera_strap'}),
 retroLook('rm05','하운드투스 아티스트','wavy_sidepart',0x241919,{coat:0xefe1ce,pat:['hound2',0xf6e3ca,[0x782c30],[8,3]],glasses:0x30201c,pants:0x956434,pantsPat:['plaid',0xaa7441,[0x613d25,0xd9aa65,0x75412e],[2,3]],scarf:0xb43129,scarfPat:['tartan',0xa62425,0x421617],scarfLong:1,bag:'briefcase',bagc:0x573324}),
 retroLook('rm06','멤피스 컬러블록','perm_80s',0x39261c,{coat:0x196475,pat:['retroBands',0x21666a,[0xe5a435,0x892b36],[1,1]],nobtn:1,frame:'mod_white_round',pants:0x806f64,shoeStyle:'hightop_80s',shoe:0xf5e3c7}),
 retroLook('rm07','플럼 타탄','shag_70s',0x59371e,{coat:0x552045,pat:['plaid',0x612c3d,[0x37232b,0xc59160,0xe0ba85],[5,2]],longCoat:1,dbl:1,open:1,tneck:0xd8a546,frame:'lennon_amber',pants:0x6a2039,flare:1,bag:'messenger',bagc:0x995227}),
 retroLook('rm08','스텝 다이아','short',0x392c21,{coat:0xe5cc9e,pat:['stepdia',0xe9d8b7,[0xb55632,0x244f4c],[4,1]],glasses:0x34261c,hat:'flat',hatPick:1,hatc:0x5a3d30,scarf:0x166b64,scarfPat:['starlat',0x215453,[0xe0dabe,0x9ab6a4,0x233c48]],scarfLong:1,pants:0x154d4c,pantsPat:['cord',0x154d4c,0x103a38]}),
 retroLook('rm09','러스트 헤링본','sidebang',0x553725,{coat:0xa34b2f,pat:['herring',0xa3522b,0x783c22],longCoat:1,glasses:0x372121,bag:'briefcase',bagc:0x59311e,hat:'flat',hatPick:1,hatPat:'winter2',scarf:0xe1b16c,scarfPat:['plaid',0xcb963e,[0x6c6a30,0xf4e2be,0xf5dcaf],[1,2]],pants:0x432418,flare:1}),
 retroLook('rm10','크림 윈도우페인','short',0x29211d,{coat:0xe7dac0,pat:['grid2',0xefe0c6,[0xa66b58,0xdcbca0]],glasses:0x372321,open:1,shirt:0xc58929,tneck:0xc58929,pants:0x213f34,hat:'beret',hatc:0x802037,bag:'vinyl_tote',bagc:0xb38955})
);
// Second reference sheet, in reading order.
LOOK10.push(
 retroLook('rp01','로즈 하운드투스 코트','pixie_seberg',0xe2bf84,{coat:0xeab3aa,pat:'p1',dbl:1,tneck:0xffefd9,skirt:0xeab3aa,skirtPat:'p1',bot:'mini',legs:0xfff6e8,shoeStyle:'mod_white_boot',shoe:0xfff6e8}),
 retroLook('rp02','핑크 오지 원피스','fullbang',0x281d1a,{dress:0xe9a4c0,dressPat:'p4',shirt:0xffeed8,bot:'mini',legs:0x73732d,shoeStyle:'maryjane',shoe:0x503223}),
 retroLook('rp03','다이아몬드 카디건','wavy_sidepart',0x623925,{coat:0xc58435,pat:'p5',open:1,tneck:0xffedca,hat:'beret',hatc:0x241e20,skirt:0x383636,bot:'mini',legs:0x752437,shoeStyle:'ankle'}),
 retroLook('rp04','민트 서클 코트','short',0x1e1c1b,{coat:0x659990,pat:['retroCircle',0x75aba4,[0x38716d,0xe0dbb1,0x79904e],[4,1.6]],skirt:0x659990,skirtPat:['retroCircle',0x75aba4,[0x38716d,0xe0dbb1,0x79904e],[4,0.5]],bot:'mini',legs:0x433b38,shoe:0x211f1e,shoeStyle:'ankle'}),
 retroLook('rp05','네이비 피코트와 별 머플러','mop',0x553827,{coat:0x1c273d,dbl:1,hat:'beanie_knit',hatc:0xf4e7cd,scarf:0x366c71,scarfPat:'r2',scarfLong:1,pants:0x242327,shoe:0x201d1c}),
 retroLook('rp06','블랙 니트와 데이지 스커트','fullbang',0xe8c080,{coat:0x1f1c1c,tneck:0x1f1c1c,nobtn:1,skirt:0x231c1a,skirtPat:['retroDaisy',0x211c1a,[0xffedcf,0xb83b26,0xdaa334,0x428788],[4,1]],bot:'mini',legs:0xb12e29,shoeStyle:'maryjane',shoe:0x171616}),
 retroLook('rp07','틸 체인 원피스','perm_80s',0x241b19,{dress:0x1f786f,dressPat:'r4',glasses:0x33211d,bot:'mini',legs:0x392d2b,shoeStyle:'knee'}),
 retroLook('rp08','선셋 스캘럽 케이프','bob',0x9f4928,{coat:0xc88732,pat:['retroWave',0xbc6426,[0xd4aa39,0xf8e6a2],[4,1.6]],capeCut:'round',hat:'fedora',hatPick:1,hatc:0xbb8d62,open:1,tneck:0x814a22,pants:0x252423,flare:1}),
 retroLook('rp09','와인 이카트 판초','wavy',0x30221e,{coat:0xe6dcc6,pat:'r7',capeCut:'point',tneck:0x782534,nobtn:1,pants:0x283348,shoeStyle:'knee',shoe:0x84502f}),
 retroLook('rp10','어닝 더플코트','mop',0x533729,{coat:0xe9d4aa,pat:['retroStripe',0xf0ddbc,[0x993b37,0xc77736],[3,1]],scarf:0x343332,scarfPat:0,scarfLong:1,pants:0x292629,shoe:0x583c2e})
);
// Third reference sheet. The lower row also appears on the fourth sheet.
LOOK10.push(
 retroLook('rc01','핑크 하운드투스 투피스','pixie_seberg',0xe9c377,{coat:0xe9a79d,pat:['hound2',0xf2b4aa,[0xd88781],[8,3]],skirt:0xe9a79d,skirtPat:['hound2',0xf2b4aa,[0xd88781],[8,3]],bot:'mini',scarf:0xf6f2e9,scarfPat:0,legs:0xf6f2e9,bag:'boxbag',bagc:0xf1d4c0,shoeStyle:'mod_white_boot',shoe:0xf6f2e9}),
 retroLook('rc02','레트로 TV 미니 드레스','curly',0x211918,{dress:0x496a60,dressPat:['classicTV',0x496a60,[0xe9d5b8,0xd67750],[6,3.9]],bot:'mini',glasses:0x251b19,legs:0x393536,shoeStyle:'knee'}),
 retroLook('rc03','모드 데이지 미니','bob',0xdcb46b,{coat:0x222121,tneck:0x222121,nobtn:1,skirt:0x343033,skirtPat:['retroDaisy',0x343033,[0xf3e5cb,0xbc4638,0xe3a135,0xf3e5cb],[3,1]],bot:'mini',legs:0xab302b,shoeStyle:'maryjane',shoe:0x161618}),
 retroLook('rc04','베레와 그린 도트','bangs_annakarina',0x291916,{coat:0x622631,open:0,shirt:0x385849,skirt:0x385849,skirtPat:['classicDot',0x385849,[0xcdd4b0],[4.3,1.05]],bot:'mini',hat:'beret',hatc:0x792136,frame:'cateye_tort',bag:'hand',bagc:0x211c1d,legs:0x38252a}),
 retroLook('rc05','머스터드 오지 재킷','wavy_sidepart',0x643926,{coat:0x8b5f2d,pat:['classicWave',0x813d20,[0xe2b963,0x664623,0xb59a42],[7,2.8]],hat:'beret',hatc:0x282328,scarf:0xffedcd,scarfPat:0,skirt:0x302b30,bot:'mini',legs:0x752132,shoeStyle:'ankle'}),
 retroLook('rc06','페도라 트렌치','slick',0x1d1917,{coat:0xb69a78,dbl:1,belt:0xaa8d6a,hat:'fedora',hatPick:1,hatc:0x262422,shirt:0xfff4da,tie:0x212020,pants:0x353333,bag:'briefcase',bagc:0x67391f,shoe:0x292422,longCoat:1}),
 retroLook('rc07','버건디 코듀로이 재킷','sidebang',0x241d1a,{coat:0x642630,pat:['classicPin',0x642630,[0x7b3540,0x461c26],[10,1]],open:1,tneck:0x181718,glasses:0x24211f,bag:'messenger',bagc:0x703e24,pants:0x212122}),
 retroLook('rc08','마리니에르 피코트','short',0x392820,{coat:0x212634,dbl:1,open:1,shirt:'stripe',hat:'beanie_knit',hatc:0x202638,scarf:0x363748,scarfPat:['plaid',0x292c38,[0x181d2c,0xb48a66,0x715445],[3,0.65]],scarfLong:1,pants:0x343b52,shoe:0x292524}),
 retroLook('rc09','시어링 재킷과 앰버 안경','shag_70s',0x6c462b,{coat:0x70482f,open:1,shear:0xe4d1b2,tneck:0xefe2ca,frame:'amber_sq70',bag:'messenger',bagc:0xb2996b,pants:0x56242c,flare:1,shoe:0x995d31}),
 retroLook('rc10','차콜 핀스트라이프 코트','slick',0x211d1c,{coat:0x353336,pat:['classicPin',0x353336,[0x696464,0x29272b],[6,1]],dbl:1,scarf:0x752837,scarfPat:['plaid',0x572431,[0x361829,0xb48277,0x753447],[3,.8]],scarfLong:1,pants:0x201e1d,shoe:0x231f1e,longCoat:1})
);
const QA40={thumbs:null,sel:null,announceT:0};
const hex6=n=>n.toString(16).padStart(6,'0');
const QA66={items:{gl:['none','round','sun','square'],hat:['none','beret','flatcap','fedora','cloche','bowler'],bag:['none','crossbody','shoulder','rattan','briefcase','messenger'],shoes:['loafer','ballet','sneaker','ankle','knee','maryjane']},legacy:{gl:{'0':'none','1':'round','2':'sun'},hat:{flat:'flatcap',cap:'flatcap'},bag:{cross:'crossbody'},shoes:{}},open:false,P:null};
const retroOptions={
 makeup:[['godard','윙 아이라인'],['twiggy','트위기 속눈썹'],['mod_shadow','모드 블루 섀도'],['smoky','스모키 아이'],['red_lip','레드 립'],['beauty_mark','뷰티 마크']],
 hs:[['short','쇼트컷'],['bob','칼단발'],['mop','모프컷'],['pomp','퐁파두르'],['slick','올백'],['curly','컬리'],['wavy','웨이브'],['pony','포니테일'],['bun','올림머리'],['lowbun','로우번'],['flip','플립 단발'],['curtainbang','커튼뱅'],['pixie_seberg','픽시컷'],['twiggy','트위기 컷'],['bangs_annakarina','일자 풀뱅'],['wavy_sidepart','사이드 웨이브'],['part28','사이드 파트'],['band_bang','머리띠 뱅'],['bang_long','뱅 긴 생머리'],['gypsy_long','집시 긴 생머리']],
 glasses:[['cateye_tort','톨토이즈 캣아이'],['hepburn_black','햅번 선글라스'],['amber_sq70','앰버 스퀘어'],['lennon_amber','앰버 틴트']],
 hat:[['newsboy','뉴스보이 캡'],['beanie_knit','니트 비니'],['pillbox','필박스 햇']],
 bag:[['boxbag','박스백'],['chainbag','퀼팅 체인백'],['hobo_suede','프린지 호보백'],['dome_circle','서클 돔백'],['dome_flower','플라워 돔백'],['curve_red','레드 커브백'],['curve_mustard','머스터드 커브백'],['camera_strap','필름 카메라'],['vinyl_tote','비닐 토트']],
 shoes:[['mod_white_boot','고고 부츠'],['chelsea_cream','첼시 부츠']],
 stockings:[['fishnet','망사 스타킹'],['sheer_black','블랙 (찢김)'],['sheer_coffee','커피'],['sheer_pink','핑크']]
};
for(const k of boxJewel.KEYS)retroOptions[k]=boxJewel.DEF[k][1].map(r=>[r[0],r[1]])/* 쥬얼리 6부위 */;
const retroHas=(k,id)=>retroOptions[k].some(row=>row[0]===id);
for(const [k,list] of Object.entries(retroOptions)){
 const key=k==='glasses'?'gl':k;
 if(!QA66.items[key]){QA66.items[key]=[key==='hs'?'default':'none'];QA66.legacy[key]={}}
 QA66.items[key].push(...list.map(row=>row[0]));
}
QA66.items.gl.push('mod_white_round');QA66.items.shoes.push('hightop_80s')/* 12/27: 목록에서는 뺐지만 이미 저장한 모습은 유지 */; Object.assign(QA66.legacy.hs,{shag_70s:'curtainbang',perm_80s:'curly',sidebang:'wavy_sidepart',fullbang:'bangs_annakarina',bowl_mod:'mop'})/* 12/25: 뺀 스타일로 저장된 모습은 가장 가까운 레트로 스타일로 */;
function retroThumbs(section){
 const cacheKey=section==='hs'?'hairThumbs':'retroThumbs';
 if(!QA40[cacheKey]){
  const pairs=Object.entries(retroOptions).filter(([key])=>(key==='hs')===(section==='hs')).filter(([key])=>!boxJewel.DEF[key]&&key!=='stockings').flatMap(([key,rows])=>rows.map(([id])=>[key,id]));
  const looks=pairs.map(([k,id])=>qa44Build('m00',{[k==='glasses'?'gl':k]:id,hat:k==='hat'?id:'none',gl:k==='glasses'?id:'none',bag:k==='bag'?id:'none'},'Paris'));
  const faces=new Set(pairs.map(([k],i)=>k==='makeup'?i:-1)),images=looks.map((o,i)=>(faces.has(i)?qa40Body([{...o,hs:'part28'}],'face'):boxModBag(pairs[i][1])?qa40Body([o],'bag'):qa40Render([o]))[0]);
  QA40[cacheKey]=Object.fromEntries(pairs.map(([,id],i)=>[id,images[i]]));if(section!=='hs')Object.assign(QA40[cacheKey],boxJewel.thumbs());
 }
 return QA40[cacheKey];
}
const CINE_FAV_KEYS=['classic','capeCut','longCoat','knitSleeve','frame','makeup','hatPick','retro','scarfPat','bagc','glc','coat','open','shirt','pants','skirt','dress','legs','shoe','scarf','hat','hatc','tie','vest','apron','sweater','pat','dbl','btn','belt','bow','bib','pockets','dots','dressPat','skirtPat','pantsPat','tneck','fair','shear','nobtn','shoeStyle','stk'];
function cineFavList(){try{return JSON.parse(localStorage.getItem('aic.favlooks')||'[]')||[]}catch(e){return []}}
function cineFavSpec(d){const cur=(me&&me.userData.displayName)||d.nickname,{id,c}=qa66FromDraft(d,cur);return cineFavClothes(qa44Build(id,c,cur))}
function cineFavHas(d){try{const k=JSON.stringify(cineFavSpec(d));return cineFavList().some(x=>x.mine&&JSON.stringify(x.o)===k)}catch(e){return false}}
function cineFavAdd(d){const L=cineFavList(),o=cineFavSpec(d);let n=1;while(L.some(x=>x.n==='내 조합 '+n))n++;L.push({n:'내 조합 '+n,o,mine:1,t:Date.now()});try{localStorage.setItem('aic.favlooks',JSON.stringify(L))}catch(e){}}
function cineFavCards(name){const F=cineFavList();if(!F.length)return [];const ids=F.map(x=>'fav~'+encodeURIComponent(x.n)),im=qa40Render(ids.map(id=>winterWardrobe(qa44Build(id,{},name))));return F.map((x,i)=>({id:ids[i],label:x.n,image:im[i],mine:!!x.mine}))}
function cineFavClothes(o){o=o||{};if(o.ch&&CHAR[o.ch])o=Object.assign({},CHAR[o.ch],o);const w={};CINE_FAV_KEYS.forEach(k=>{if(o[k]!=null)w[k]=JSON.parse(JSON.stringify(o[k]))});return w}
function cineFavSave(g,really){const nm=g&&g.userData&&g.userData.displayName;if(!nm)return;const L=cineFavList(),src=g.userData.lookSrc||LOOK[nm]||{};if(L.some(x=>x.n===nm)){window.__favMsg=null;return}window.__favMsg=null/* 12/22 13:02 서인님: 「패션이 멋져요」를 누르면 바로 찜(상단 알림) — 「이 패션 찜하기」 메뉴 삭제 */;L.push({n:nm,o:cineFavClothes(src),t:Date.now()});try{localStorage.setItem('aic.favlooks',JSON.stringify(L))}catch(e){}try{toast('이 패션을 캐릭터 설정에 찜해두었어요.')}catch(e){}/* 12/22 06:00 서인님: 찜하기 누르면 상단 알림(🎀) */}
function cineFavBase(id,name){let nm='';try{nm=decodeURIComponent(String(id).slice(4))}catch(e){}const seed=name||(me&&me.userData.displayName)||'관객',mine=!name||!me||name===me.userData.displayName/* 다른 접속자는 그 사람 기본 얼굴 */,saved=mine?qa40Saved():null,b=JSON.parse(JSON.stringify(saved&&!String(saved.id).startsWith('fav~')?qa66BaseRaw(saved.id,seed):qaUserLook(seed)));const f=(cineFavList().find(x=>x.n===nm)||{}).o||cineFavClothes(LOOK[nm])/* 다른 사람 화면: 고정 인물은 같은 옷, 무작위 옷 인물은 기본 옷차림으로 보일 수 있음 */;const body={};['hair','hs','skin','ear','stache','kid','avatarId'].forEach(k=>{if(b[k]!=null)body[k]=b[k]})/* 12/22 03:43 서인님 「의상을 바꾸면 이전 옷이 일부 남는 경우 — 전체를 고른 스타일로」: 얼굴 · 머리만 남기고 옷은 모두 새로 */;return Object.assign(body,JSON.parse(JSON.stringify(f)))}
function qa66BaseRaw(id,name){const L=LOOK10.find(l=>l.id===id);let seed=name||(me&&me.userData.displayName)||'관객';if(!L&&String(id).startsWith('auto~'))try{seed=decodeURIComponent(String(id).slice(5))||seed}catch(e){}return JSON.parse(JSON.stringify(L?L.o:qaUserLook(seed)))}
function qa66Base(id,name){if(String(id).startsWith('fav~'))return cineFavBase(id,name);const L=LOOK10.find(l=>l.id===id);let seed=name||(me&&me.userData.displayName)||'관객';if(!L&&String(id).startsWith('auto~'))try{seed=decodeURIComponent(String(id).slice(5))||seed}catch(e){}return JSON.parse(JSON.stringify(L?L.o:qaUserLook(seed)))}
function qa66Nat(o){return {stockings:o.stk||'none',hs:o.hs&&o.hs!=='default'?hairKey(o.hs):'default',makeup:o.makeup||'none',gl:o.frame?o.frame:o.sung?'sun':o.gsq?'square':(o.glasses!=null&&o.glasses!==false)?'round':'none',hat:retroHas('hat',o.hat)?o.hat:!o.hat?'none':({beret:'beret',flat:'flatcap',cap:'flatcap',fedora:'fedora',cloche:'cloche',bowler:'bowler'})[o.hat]||'other',bag:retroHas('bag',o.bag)?o.bag:!o.bag?'none':({cross:'crossbody',shoulder:'shoulder',rattan:'rattan',briefcase:'briefcase',messenger:'messenger'})[o.bag]||'other',shoes:o.shoeStyle||'default',...Object.fromEntries(boxJewel.KEYS.map(k=>[k,o.jw&&o.jw[k]||'none']))}}
function qa44Parse(str){const p=String(str||'').split(',');if(p[0]!=='auto'&&!/^auto~[A-Za-z0-9%._~!*'()-]{1,200}$/.test(p[0])&&!/^fav~[A-Za-z0-9%._~!*'()-]{1,200}$/.test(p[0])&&!LOOK10.some(l=>l.id===p[0]))return null;const col=v=>/^[0-9a-f]{6}$/i.test(v||'')?parseInt(v,16):null,pid=v=>v&&QA381P[v]?v:null/* QA381: 패턴 ID */,it=(k,v)=>{v=QA66.legacy[k][v]||v;return QA66.items[k].includes(v)?v:'-'};return {id:p[0],c:{stockings:it('stockings',p[21]),top:col(p[1]),bot:col(p[2]),gl:it('gl',p[3]),hat:it('hat',p[4]),bag:it('bag',p[5]),shoes:it('shoes',p[6]),hatc:col(p[7]),glc:col(p[8]),bagc:col(p[9]),shoec:col(p[10]),tp:pid(p[11]),bp:pid(p[12]),hp:pid(p[13]),ts:QA408S.top[p[14]]?p[14]:null,bs:QA408S.bottom[p[15]]?p[15]:null,mf:p[16]==='1',hs:it('hs',p[17]),makeup:it('makeup',p[18]),hair:col(p[19]),...boxJewel.unpack(p[20])}}}
function qa44Spec(id,c){const h=v=>v==null?'-':hex6(v);return [id,h(c.top),h(c.bot),c.gl||'-',c.hat||'-',c.bag||'-',c.shoes||'-',h(c.hatc),h(c.glc),h(c.bagc),h(c.shoec)].concat((()=>{const e=[c.tp||'-',c.bp||'-',c.hp||'-',c.ts||'-',c.bs||'-',c.mf?'1':'-',c.hs||'-',c.makeup||'-',h(c.hair),boxJewel.pack(c),c.stockings||'-'];while(e.length&&e[e.length-1]==='-')e.pop();return e})()).join(',')}
function qa44Build(id,c,name){const o=qa66Base(id,name);c=c||{};
 /* QA381: 색 칩 = 민무늬 색, 패턴 칩 = 패턴 고유 색(둘 중 하나) */const PP=k=>QA381P[k]?QA381P[k].slice():null;
 if(c.top!=null){if(o.dress){o.dress=c.top;o.dressPat=null}else{o.coat=c.top;o.pat=null}}else if(PP(c.tp)){if(o.dress)o.dressPat=PP(c.tp);else{o.pat=PP(c.tp);if(o.vest&&!o.critic)delete o.vest}}
 if(c.bot!=null){if(o.skirt){o.skirt=c.bot;o.skirtPat=null}else if(o.dress)o.legs=c.bot;else{o.pants=c.bot;o.pantsPat=null}}else if(PP(c.bp)){if(o.skirt)o.skirtPat=PP(c.bp);else if(o.dress)o.dressPat=PP(c.bp);else o.pantsPat=PP(c.bp)}
 if(c.gl&&c.gl!=='-'){delete o.frame;delete o.glasses;delete o.sung;delete o.gsq;if(retroHas('glasses',c.gl)){o.frame=c.gl;delete o.glc}else if(c.gl==='round')o.glasses=0x1a1a1a;else if(c.gl==='sun')o.sung=1;else if(c.gl==='square')o.gsq=1}
 if(c.glc!=null)o.glc=c.glc;
 if(c.stockings&&c.stockings!=='-'){if(c.stockings==='none')delete o.stk;else o.stk=c.stockings}
 if(retroHas('hs',c.hs)&&c.hs!==o.hs){o.hs=c.hs;delete o.long}
 if(c.makeup==='none')delete o.makeup;else if(retroHas('makeup',c.makeup))o.makeup=c.makeup;
 if(c.bag&&c.bag!=='-'&&(o.retro||retroHas('bag',c.bag))){delete o.camera;delete o.tote}
 if(retroHas('shoes',c.shoes)&&c.shoec==null)o.shoe=c.shoes==='chelsea_cream'?0xead7b4:0xf8f3e8;
 if(c.hat==='none')delete o.hat;else if(c.hat&&c.hat!=='-'){o.hat=c.hat==='flatcap'?'flat':c.hat;o.hatPick=1;if(!o.hatc)o.hatc=0x3a2a22}
 if(c.hatc!=null){o.hatc=c.hatc;o.hatPat=null}else if(PP(c.hp))o.hatPat=PP(c.hp);
 if(c.bag==='none')delete o.bag;else if(c.bag&&c.bag!=='-')o.bag=c.bag==='crossbody'?'cross':c.bag;
 if(c.bagc!=null)o.bagc=c.bagc;
 if(c.shoes&&c.shoes!=='-')o.shoeStyle=c.shoes;
 if(c.shoec!=null)o.shoe=c.shoec;
 if(c.ts&&QA408S.top[c.ts]||c.bs&&QA408S.bottom[c.bs]){delete o.pinafore;delete o.pinaforeInner}const sT=c.ts&&QA408S.top[c.ts],sB=c.bs&&QA408S.bottom[c.bs];qa408Apply(o,c,name);
 /* 사용자가 직접 고른 단색/패턴은 스타일 프리셋 무늬보다 우선(옷 모양은 유지, 그 부위 프리셋 무늬만 해제/대체) */
 if(sT){if(c.top!=null){o.coat=c.top;delete o.pat;delete o.softPat}else if(PP(c.tp)){o.pat=PP(c.tp);delete o.softPat}}
 if(sB){const tgt=o.dress?'dress':(o.skirt!=null?'skirt':'pants');if(c.bot!=null){o[tgt]=c.bot;delete o[tgt+'Pat']}else if(PP(c.bp))o[tgt+'Pat']=PP(c.bp)}
 /* 12/04 후속: ① 바지형 하의(나팔바지)에 사용자가 색·패턴을 고르면 스타킹색 legs가 바지를 덮지 않게 함(mk의 legC=o.legs||pants) ② 모드 원피스는 상의 스타일이 없어 상의 패턴 칩이 지워지므로 원피스에 적용(하의 칩을 고르면 하의 칩 우선) */
 if(sB&&!o.dress&&o.skirt==null&&(c.bot!=null||PP(c.bp)))delete o.legs;
 if(isDressStyle(c.bs)&&!sT&&o.dress!=null&&c.bot==null&&!PP(c.bp)){if(c.top!=null){o.dress=c.top;delete o.dressPat}else if(PP(c.tp))o.dressPat=PP(c.tp)}
 if(c.hair!=null)o.hair=c.hair;
 for(const k of boxJewel.KEYS)if(boxJewel.has(k,c[k]))(o.jw=o.jw||{})[k]=c[k];if(o.jw&&o.jw.jscarf){delete o.scarf;delete o.scarfLong}/* 스카프를 고르면 머플러 대신 */
 o.lookId=qa44Spec(id,c);
 /* 12/04 후속: 사용자가 편집기에서 직접 고른 단색(상의·하의·모자·소품)은 겨울 의상 12색으로 바꾸지 않고 고른 색 그대로 보여 준다(12색이 7색으로 합쳐지던 문제). 기본 의상·패턴 색은 기존대로 재매핑 */
 const w=winterWardrobe(o);
 for(const [v,ks] of [[c.top,['coat','dress']],[c.bot,['skirt','dress','pants','legs']],[c.hatc,['hatc']],[c.glc,['glc']],[c.bagc,['bagc']],[c.shoec,['shoe']]])if(typeof v==='number')for(const k of ks)if(o[k]===v)w[k]=v;
 return w}
function qa40Saved(){try{const v=localStorage.getItem('aic.look');return v?qa44Parse(v):null}catch(e){return null}}
function qa40MyLook(name){const s=qa40Saved();return s?qa44Build(s.id,s.c,name):qaUserLook(name)}
function qa40Rebuild(av,name,look,isMe){const u=av.userData,oldN=av.children[0],oldSeat=!!(u.seatedLegs&&u.seatedLegs.visible),oldLegs=(u.legs||[]).map(l=>({v:l.visible,rx:l.rotation.x})),oldArms=(u.arms||[]).map(a=>a.rotation.x);
 const g=mk(name,0,{...look,me:isMe?1:0}),nu=g.userData,newN=g.children[0];if(g.parent)g.parent.remove(g);
 g.children.slice().forEach(c=>{if(c.userData&&c.userData.giftAvatar){const i=AVATAR_HITS.indexOf(c);if(i>=0)AVATAR_HITS.splice(i,1)}});
 if(u.carry&&u.carry.g&&oldN)oldN.remove(u.carry.g);u.carry=null;
 av.children.slice().forEach(c=>{if(c===oldN||c.name==='avatar-tag'||c.name==='avatar-shadow'){av.remove(c);c.traverse(q=>{if(q.geometry&&q.geometry.dispose)q.geometry.dispose()})}});
 const tagS=g.children.find(c=>c.name==='avatar-tag'),sh=g.children.find(c=>c.name==='avatar-shadow');
 if(oldN){newN.position.copy(oldN.position);newN.scale.copy(oldN.scale);newN.rotation.copy(oldN.rotation)}
 av.add(newN);av.children.splice(av.children.indexOf(newN),1);av.children.unshift(newN);if(sh)av.add(sh);if(tagS)av.add(tagS);
 u.legs=nu.legs;u.arms=nu.arms;u.seatedLegs=nu.seatedLegs;u.head=nu.head;u.bodyK=nu.bodyK;u.displayName=name;u.lookOpts=look;
 if(oldSeat){u.seatedLegs.visible=true}u.legs.forEach((l,i)=>{if(oldLegs[i]){l.visible=oldLegs[i].v;l.rotation.x=oldLegs[i].rx}});u.arms.forEach((a,i)=>{if(oldArms[i]!=null)a.rotation.x=oldArms[i]});
 try{if(typeof softenObject==='function')softenObject(av)}catch(e){}
 try{setCarry(av,u.carryItems||[])}catch(e){}}
function qa40Announce(){clearTimeout(QA40.announceT);QA40.announceT=setTimeout(()=>{const s=qa40Saved();if(s&&window.qa40MpSendLook)window.qa40MpSendLook(qa44Spec(s.id,s.c))},700)}
function winterPreviewFrame(cam,av,k=1){const b=new THREE.Box3().setFromObject(av),h=Math.max(1.45,b.max.y-b.min.y),cy=b.min.y+h/2,t=Math.tan(cam.fov*Math.PI/360),rad=Math.hypot(Math.max(Math.abs(b.min.x),Math.abs(b.max.x)),Math.max(Math.abs(b.min.z),Math.abs(b.max.z)));const d=(Math.max(h*.60/t,rad/(t*cam.aspect))+rad*.35)/k/* k: 화면 속 크기 배율 */;cam.position.set(0,cy,d);cam.lookAt(0,cy,0);cam.updateMatrixWorld()}
function qa40Trim(src){try{const W=src.width,H=src.height,t=document.createElement('canvas');t.width=W;t.height=H;const x=t.getContext('2d');x.drawImage(src,0,0);const d=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y++)for(let i=0;i<W;i++)if(d[(y*W+i)*4+3]>10){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return src.toDataURL('image/png');
 const A=105/116,bw=x1-x0+1,bh=y1-y0+1,pad=1.12;let h=bh*pad,w=bw*pad;if(w/h<A)w=h*A;else h=w/A;const cx=(x0+x1+1)/2,cy=(y0+y1+1)/2,o=document.createElement('canvas');o.width=210;o.height=232;o.getContext('2d').drawImage(t,cx-w/2,cy-h/2,w,h,0,0,210,232);return o.toDataURL('image/png')}catch(e){return src.toDataURL('image/png')}}
function qa40Render(list){const out=[];try{const W=180,H=240;if(!QA40.rr){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H,false);try{r.outputEncoding=R.outputEncoding}catch(e){}
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x8a8480,.46));const d=new THREE.DirectionalLight(0xffffff,.3)/* QA483: 너무 어둡고 누래서 중립 흰빛으로 조금 밝게 *//* QA453: 카드 속 인물이 하얗게 날아가 빛을 줄임 */;d.position.set(1.5,3,4);sc.add(d);const cam=new THREE.PerspectiveCamera(23,W/H,.1,30);cam.position.set(0,.78,3.45);cam.lookAt(0,.64,0);QA40.rr={r,sc,cam}}
  const {r,sc,cam}=QA40.rr;list.forEach(o=>{const a=mk('',0,{...o,me:0,notag:1,parent:sc});a.rotation.y=.32;winterPreviewFrame(cam,a);r.render(sc,cam);out.push(qa40Trim(r.domElement));sc.remove(a);a.traverse(q=>{if(q.geometry&&q.geometry.dispose)q.geometry.dispose()})})}catch(e){}return out}
/* 한 부위만 크게: 얼굴(메이크업) · 윗옷 · 아래옷 · 전신 카드 그림 */
function qa40Body(list,part){qa40Render([]);const out=[],{r,sc,cam}=QA40.rr;list.forEach(o=>{try{const a=mk('',0,{...o,me:0,notag:1,parent:sc});a.rotation.y=part==='face'?.12:.32;a.updateMatrixWorld(true);const hd=a.getObjectByName('wig').parent,b=new THREE.Box3(),v=new THREE.Vector3();a.traverse(m=>{if(!m.isMesh||!m.geometry||!m.geometry.attributes.position)return;for(let q=m;q;q=q.parent)if(!q.visible)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i+=3)b.expandByPoint(v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld))});
 const neck=hd.localToWorld(new THREE.Vector3(0,0,0)).y,feet=b.min.y,H=neck-feet,[lo,hi]=part==='face'?[neck-H*.03,b.max.y+H*.02]:part==='top'?[feet+H*.36,neck+H*.16]:part==='bottom'?[feet-H*.03,feet+H*.74]:[feet-H*.02,b.max.y+H*.02],W=210,h=232;r.setSize(W,h,false);const t=Math.tan(cam.fov*Math.PI/360),d=(hi-lo)/2/t;cam.aspect=W/h;cam.position.set(0,(lo+hi)/2,d+(part==='face'?.18:.12));cam.lookAt(0,(lo+hi)/2,0);{const bg=part==='bag'&&a.getObjectByName('handbag');if(bg){/* 가방만 정면으로 */a.traverse(m=>{if(m.isMesh){let q=m;while(q&&q!==bg)q=q.parent;if(!q)m.visible=false}});const bb=new THREE.Box3().setFromObject(bg),c=bb.getCenter(new THREE.Vector3()),nz=new THREE.Vector3(.25,.12,1).transformDirection(bg.matrixWorld);if(nz.x>0)nz.multiplyScalar(-1).setY(.15);cam.position.copy(c).addScaledVector(nz.normalize(),bb.getSize(new THREE.Vector3()).y*.62/t+.1);cam.lookAt(c)}}cam.updateProjectionMatrix();r.render(sc,cam);out.push(r.domElement.toDataURL('image/png'));sc.remove(a);a.traverse(q=>{if(q.geometry&&q.geometry.dispose)q.geometry.dispose()})}catch(e){console.warn(e);out.push('')}});r.setSize(180,240,false);cam.aspect=180/240;cam.updateProjectionMatrix();return out}
function qa40Thumbs(){if(QA40.thumbs2)return QA40.thumbs2;const imgs=qa40Render(LOOK10.map(L=>winterWardrobe(L.o))),out={};LOOK10.forEach((L,i)=>out[L.id]=imgs[i]);QA40.thumbs2=out;return out}
let QA381C=null;
function qa381Chips(){if(QA381C)return QA381C;
 {const seen=new Set(Object.values(QA381P).map(P=>P[0]+P[1]+'_'+P[2]));let n=1;for(const L of LOOK10)for(const k of ['pat','dressPat','skirtPat','pantsPat','scarfPat','hatPat']){const P=L.o&&L.o[k];if(!Array.isArray(P))continue;const key=P[0]+P[1]+'_'+P[2];if(seen.has(key))continue;seen.add(key);QA381P['x'+n++]=P.slice()}}QA381C=Object.keys(QA381P).map(k=>{const P=QA381P[k];let img='';try{const t=patTex(P[0],P[1],P[2]);img=t.image.toDataURL('image/png')}catch(e){}return {id:'pat:'+k,img,name:(window.FABTEX&&FABTEX[k]||{}).name}});return QA381C}
const QA66_HEX=v=>v==null?null:'#'+hex6(v).toUpperCase(),QA66_NUM=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?parseInt(v.slice(1),16):null;
const QA422SC=[['mari','flare','off'],['peacoat','none','on','e2'],['aran','mini','off'],['fair','longsk','off'],['shear','flare','off','e8'],['safari','none','on']/* 12/22 04:50 서인님: 「코듀로이 · 주름 롱스커트」 꾸미기 목록에서 삭제 */,['tee','flare','off','e7'],['none','mod','off','e9'],['tneck','mini','on','p2']]/* 12/22 05:12 서인님 「선택지 의상은 패턴 1가지 이상」: 무늬 없던 피코트 · 시어링 · 타이포 티 · 모드 원피스 · 터틀넥에 하의(원피스) 무늬 추가(4번째 값 = 하의 패턴), 기존 무늬는 그대로 */;
const classicStyleCount=QA422SC.length;
QA422SC.push(['awning_blazer','flare','off'],['argyle_vest','tartan_trouser','off'],['colorblock_jumper','cord_flare','off'],['herring_coat','flare','on']);
function qa422StyleChars(name){if(QA40.scKey3!==name){const L=QA422SC.map((t,i)=>{const b=LOOK10[i%LOOK10.length].id;return {b,t,c:{...(t[0]!=='none'?{ts:t[0]}:{}),...(t[1]!=='none'?{bs:t[1]}:{}),...(t[2]==='on'?{mf:true}:{}),...(t[3]?{bp:t[3]}:{})}}}),im=qa40Render(L.map(x=>qa44Build(x.b,x.c,name)));QA40.scKey3=name;QA40.sc=L.map((x,i)=>({id:'st:'+x.t.join('-'),base:x.b,style:{top:x.t[0],bottom:x.t[1],muffler:x.t[2]},...(x.t[3]?{colors:{bottom:'pat:'+x.t[3]}}:{}),label:[x.t[0]!=='none'?QA408S.top[x.t[0]][0]:'',x.t[1]!=='none'?QA408S.bottom[x.t[1]][0]:''].filter(Boolean).join(' · '),image:im[i]}))}return QA40.sc}
function qa66Draft(id,c,name){const nat=qa66Nat(qa66Base(id,name)),pick=k=>(!c[k]||c[k]==='-')?nat[k]:c[k];return {nickname:name,character:id,items:{hs:pick('hs'),makeup:pick('makeup'),glasses:pick('gl'),hat:pick('hat'),bag:pick('bag'),shoes:pick('shoes'),stockings:pick('stockings'),...Object.fromEntries(boxJewel.KEYS.map(k=>[k,pick(k)]))},colors:{hair:QA66_HEX(c.hair),top:c.tp?'pat:'+c.tp:QA66_HEX(c.top),bottom:c.bp?'pat:'+c.bp:QA66_HEX(c.bot),hat:c.hp?'pat:'+c.hp:QA66_HEX(c.hatc),glasses:QA66_HEX(c.glc),bag:QA66_HEX(c.bagc),shoes:QA66_HEX(c.shoec)},style:{top:c.ts||'none',bottom:c.bs||'none',muffler:c.mf?'on':'off'}}}
function qa66FromDraft(d,name){const id=d.character,nat=qa66Nat(qa66Base(id,name)),it=(k,v)=>(!v||v===nat[k]||v==='other'||v==='default')?'-':v,I=d.items||{},K=d.colors||{},pk=v=>typeof v==='string'&&v.startsWith('pat:')&&QA381P[v.slice(4)]?v.slice(4):null;return {id,c:{stockings:it('stockings',I.stockings),tp:pk(K.top),bp:pk(K.bottom),hp:pk(K.hat),hair:QA66_NUM(K.hair),top:QA66_NUM(K.top),bot:QA66_NUM(K.bottom),hs:it('hs',I.hs),makeup:it('makeup',I.makeup),gl:it('gl',I.glasses),hat:it('hat',I.hat),bag:it('bag',I.bag),shoes:it('shoes',I.shoes),...Object.fromEntries(boxJewel.KEYS.map(k=>[k,it(k,I[k])])),hatc:QA66_NUM(K.hat),glc:QA66_NUM(K.glasses),bagc:QA66_NUM(K.bag),shoec:QA66_NUM(K.shoes),ts:d.style&&QA408S.top[d.style.top]?d.style.top:null,bs:d.style&&QA408S.bottom[d.style.bottom]?d.style.bottom:null,mf:!!(d.style&&d.style.muffler==='on')}}}
function qa66DropAvatar(P){if(!P||!P.av)return;P.sc.remove(P.av);P.av.traverse(q=>{if(q.userData&&q.userData.giftAvatar){const i=AVATAR_HITS.indexOf(q);if(i>=0)AVATAR_HITS.splice(i,1)}if(q.geometry&&q.geometry.dispose)q.geometry.dispose();if(q.material)(Array.isArray(q.material)?q.material:[q.material]).forEach(m=>{if(m&&m.dispose)m.dispose()})});P.av=null}
/* 12/25 13:10 서인님 「미리보기 캐릭터를 20% 더」: 그림을 미리보기 칸 전체에 맞추고(발이 잘리지 않게), 보이는 부분만 재서 가운데에 둠. PC 약 252px(이전 210), 낮은 칸(모바일)은 높이의 88% */
function qa66Fit(P){const w=P.host.clientWidth,h=P.host.clientHeight;if(!w||!h||!P.av)return;if(P.w!==w||P.h!==h){P.w=w;P.h=h;P.r.setSize(w,h,false);for(const [k,v] of [['width','100%'],['height','100%'],['max-width','none'],['max-height','none'],['aspect-ratio','auto'],['object-fit','fill'],['display','block']])P.r.domElement.style.setProperty(k,v,'important');P.box=null}
 if(!P.box){const ry=P.av.rotation.y;P.av.rotation.y=0;P.av.updateMatrixWorld(true);const b=new THREE.Box3(),v=new THREE.Vector3();P.av.traverse(m=>{if(!m.isMesh||!m.geometry||!m.geometry.attributes.position)return;for(let q=m;q;q=q.parent)if(!q.visible)return;if([].concat(m.material).every(x=>x.visible===false||x.opacity===0))return;const a=m.geometry.attributes.position;for(let i=0;i<a.count;i+=3)b.expandByPoint(v.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld))});P.av.rotation.y=ry;P.box=b;
  const H=b.max.y-b.min.y,R=Math.max(-b.min.x,b.max.x,-b.min.z,b.max.z),t=Math.tan(P.cam.fov*Math.PI/360),f=Math.max(.66,Math.min(.95,277/h))/* 12/25 15:52 서인님: 10% 더 크게 */,z=P.zoom||1,d=Math.max(H/(2*t*f),R/(t*w/h*.94))+R*.4;P.cam.aspect=w/h;const vis=2*t*(d-R*.4)/z,cy=z>1?Math.max((b.min.y+b.max.y)/2,b.max.y+vis*.05-vis/2)/* 확대하면 얼굴 쪽으로 */:(b.min.y+b.max.y)/2;P.cam.zoom=z;P.cam.position.set(0,cy,d);P.cam.lookAt(0,cy,0);P.cam.updateProjectionMatrix()}}
/* 12/25 15:52 서인님: 돌릴 수 있다는 좌우 화살표(누르면 45°씩)와 − · + 확대 단추. 확대는 마우스 휠 · 두 손가락으로도 됨 */
function qa66Tools(P){const h=P.host,Z=[.7,.85,1,1.25,1.55,1.9,2.3];h.style.position='relative';P.zoom=1;
 const st=document.createElement('style');st.textContent='.pv-b{position:absolute;display:grid;place-items:center;width:36px;height:44px;padding:0;border:0;border-radius:10px;background:none;color:#f3e6d6;opacity:.38;cursor:pointer;transition:opacity .15s;-webkit-tap-highlight-color:transparent}.pv-b svg{width:22px;height:22px;pointer-events:none}@media(hover:hover) and (pointer:fine){.pv-b:hover{opacity:.9}}.pv-b:active{opacity:1}.pv-b:focus-visible{opacity:1;outline:2px solid currentColor;outline-offset:-4px}.pv-b:disabled{opacity:.14;cursor:default}.pv-l{left:0;top:50%;margin-top:-22px}.pv-r{right:0;top:50%;margin-top:-22px}.pv-o{left:0;bottom:0}.pv-i{right:0;bottom:0}';
 const mk_=(c,label,d,fn)=>{const b=document.createElement('button');b.type='button';b.className='pv-b '+c;b.setAttribute('aria-label',label);b.title=label;b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();fn()});return b};
 const turn=a=>{if(!P.av)return;const from=P.av.rotation.y,to=(P.goal!=null?P.goal:from)+a,t0=performance.now();P.goal=to;const id=P.turnId=(P.turnId||0)+1;(function go(){if(QA66.P!==P||P.turnId!==id)return;const k=Math.min(1,(performance.now()-t0)/260),e=1-Math.pow(1-k,3);P.yaw=from+(to-from)*e;if(k<1)requestAnimationFrame(go);else P.goal=null})()};
 const set=P.setZoom=z=>{P.zoom=Math.max(Z[0],Math.min(Z[Z.length-1],z));P.box=null;out.disabled=P.zoom<=Z[0]+.001;inn.disabled=P.zoom>=Z[Z.length-1]-.001},step=s=>set(s>0?Z.find(z=>z>P.zoom+.01)||Z[Z.length-1]:[...Z].reverse().find(z=>z<P.zoom-.01)||Z[0]);
 const out=mk_('pv-o','작게 보기','M5 12h14',()=>step(-1)),inn=mk_('pv-i','크게 보기','M12 5v14M5 12h14',()=>step(1));
 h.append(st,mk_('pv-l','왼쪽으로 돌리기','m14.5 6-6 6 6 6',()=>turn(-Math.PI/4)),mk_('pv-r','오른쪽으로 돌리기','m9.5 6 6 6-6 6',()=>turn(Math.PI/4)),out,inn);
 const c=P.r.domElement;c.addEventListener('wheel',e=>{e.preventDefault();set(P.zoom*(e.deltaY<0?1.06:.94))},{passive:false});c.addEventListener('pointerdown',()=>{P.turnId=(P.turnId||0)+1;P.goal=null});
 const T=new Map();let d0=0,z0=1;const gap=()=>{const [a,b]=[...T.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};c.addEventListener('pointerdown',e=>{T.set(e.pointerId,[e.clientX,e.clientY]);if(T.size===2){d0=gap();z0=P.zoom}});c.addEventListener('pointermove',e=>{if(!T.has(e.pointerId))return;T.set(e.pointerId,[e.clientX,e.clientY]);if(T.size===2&&d0)set(z0*gap()/d0)});['pointerup','pointercancel'].forEach(t=>c.addEventListener(t,e=>T.delete(e.pointerId)))}
/* 12/25 13:12 서인님 「미리보기를 마우스로 좌우로 돌려 보게」: 끌면 돌고, 놓으면 그 각도에 멈춤. 두 번 누르면 다시 저절로 돎 */
function qa66Spin(P){const c=P.r.domElement;c.tabIndex=0;c.style.cursor='grab';c.style.touchAction='pan-y';let g=null;const turn=a=>{if(P.av){P.yaw=a}};c.addEventListener('pointerdown',e=>{g={id:e.pointerId,x:e.clientX,a:P.av?P.av.rotation.y:0};P.yaw=g.a;c.style.cursor='grabbing';try{c.setPointerCapture(e.pointerId)}catch(x){}});c.addEventListener('pointermove',e=>{if(g&&e.pointerId===g.id)turn(g.a+(e.clientX-g.x)*.014)});['pointerup','pointercancel'].forEach(t=>c.addEventListener(t,()=>{g=null;c.style.cursor='grab'}));c.addEventListener('dblclick',()=>{P.yaw=null;P.t0=performance.now()});c.addEventListener('keydown',e=>{const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;if(d&&P.av){e.preventDefault();turn(P.av.rotation.y+d*.26)}})}
function qa66Preview(host,draft,face=false){let P=QA66.P;if(!P||P.host!==host){qa66Dispose(host);const W=384,H=488,r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(W,H,false);try{r.outputEncoding=R.outputEncoding}catch(e){}
   const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x8a8480,.64));const dl=new THREE.DirectionalLight(0xffffff,.41)/* 302(12/16 서인님 「얼굴색 통일」 → 로비 얼굴색 기준): 같은 피부색이 화면마다 다른 조명 때문에 하얗게 보였음 → 로비 얼굴 밝기(실측)에 맞춰 빛 세기만 낮춤 — QA483 중립 흰빛은 유지 *//* QA483: 꾸미기 미리보기도 첫 입장 화면과 같은 밝기로 *//* QA453: 미리보기 얼굴이 하얗게 떠서 빛을 줄임 */;dl.position.set(1.5,3,4);sc.add(dl);const cam=new THREE.PerspectiveCamera(2*Math.atan(Math.tan(23*Math.PI/360)/1.1)*180/Math.PI/* 12/12 서인님: 꾸미기 미리보기 캐릭터 10% 크게 */,W/H,.1,30);cam.position.set(0,.78,3.45);cam.lookAt(0,.64,0);
   r.domElement.setAttribute('role','img');r.domElement.setAttribute('aria-label','내 캐릭터 착용 미리보기. 끌거나 화살표 키로 돌려 볼 수 있어요');host.replaceChildren(r.domElement);P=QA66.P={host,r,sc,cam,av:null,raf:0,t0:performance.now(),yaw:null};qa66Spin(P);qa66Tools(P);
   const loop=()=>{if(QA66.P!==P)return;P.raf=requestAnimationFrame(loop);if(P.av){P.av.rotation.y=P.yaw!=null?P.yaw:.3+Math.sin((performance.now()-P.t0)/1000*.7)*.55;qa66Fit(P);P.r.render(P.sc,P.cam)}};loop()}
 if(!!P.face!==face&&P.setZoom){
  if(face){P.lastView={zoom:P.zoom,yaw:P.yaw};P.yaw=0;P.setZoom(1.9)}
  else{P.yaw=P.lastView?.yaw;P.setZoom(P.lastView?.zoom||1)}
  P.face=face
 }
 qa66DropAvatar(P);const cur=(me&&me.userData.displayName)||draft.nickname,{id,c}=qa66FromDraft(draft,cur),o=qa44Build(id,c,cur);P.av=mk('',0,{...o,me:0,notag:1,parent:P.sc});try{clayObject(P.av)}catch(e){}P.box=null;qa66Fit(P);P.r.render(P.sc,P.cam)}
function qa66Dispose(host){const P=QA66.P;QA66.open=false;if(!P)return;QA66.P=null;cancelAnimationFrame(P.raf);qa66DropAvatar(P);try{P.r.dispose();P.r.forceContextLoss()}catch(e){}try{P.r.domElement.remove()}catch(e){}}
async function qa66Save(draft){if(!me)throw new Error('no avatar');const u=me.userData,nm=qaGuestName(draft.nickname),fd=qa66FromDraft(draft,u.displayName),c=fd.c,id=fd.id==='auto'&&nm!==u.displayName?'auto~'+encodeURIComponent(u.displayName):fd.id/* 닉네임을 바꿔도 기본 캐릭터 모습은 유지 */,spec=qa44Spec(id,c),prev=qa40Saved(),prevSpec=prev?qa44Spec(prev.id,prev.c):qa44Spec('auto',{}),nameChanged=nm!==u.displayName,lookChanged=spec!==prevSpec;if(!nameChanged&&!lookChanged)return;
 localStorage.setItem('aic.look',spec);localStorage.setItem('aic.nick',nm);
 qa40Rebuild(me,nm,qa44Build(id,c,nm),true);try{const ni=document.getElementById('nick');if(ni)ni.value=nm}catch(e){}
 try{if(nameChanged&&window.qa40MpRename)window.qa40MpRename(nm);else qa40Announce()}catch(e){}
 try{toast(nameChanged&&lookChanged?'캐릭터와 닉네임을 바꿨어요':nameChanged?'닉네임을 바꿨어요':'캐릭터를 바꿨어요')}catch(e){}}
function qa66Shield(){const host=[...document.body.children].reverse().find(el=>el.shadowRoot&&el.shadowRoot.querySelector('dialog'));if(!host||host.__qa66)return;host.__qa66=1;['keydown','keyup','keypress','pointerdown','pointerup','pointermove','pointercancel','mousedown','mouseup','click','dblclick','wheel','touchstart','touchmove','touchend','contextmenu'].forEach(t=>host.addEventListener(t,e=>e.stopPropagation(),{passive:true}))}
async function qa40Open(entry){if(!me||QA66.open)return;QA66.open=true;try{closePanel()}catch(e){}
 try{if(!document.getElementById('qa66-font')){const l=document.createElement('link');l.id='qa66-font';l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css';document.head.appendChild(l)}}catch(e){}
 try{const {openAvatarEditor}=await import(window.UI545?'../ui545/editor.js':'../editor/editor.js')/* QA484: V5.45 편집 창 */,name=me.userData.displayName||'관객',sv=qa40Saved()||{id:'auto',c:{}},th=qa40Thumbs();
    const autoId=String(sv.id).startsWith('auto')?sv.id:'auto';if(QA40.autoKey!==autoId+'|'+name){QA40.autoKey=autoId+'|'+name;QA40.autoImg=qa40Render([qa66Base(autoId,name)])[0]||''}
  /* QA422: 스타일 탭 대신 — 1970년대 파리 스타일을 입은 캐릭터를 캐릭터 목록에 섞어 둠 */const SC=qa422StyleChars(name),plain=LOOK10.slice(0,classicLookCount).filter(L=>L.id!=='winter-dress-02'/* 12/22 03:45 서인님: 머스터드 코듀로이 원피스는 개성이 약해 목록에서 뺌(이미 입은 사람은 그대로) */).map(L=>({id:L.id,label:L.n,image:th[L.id]})),mix=[];plain.forEach((c,i)=>{mix.push(c);if(i<classicStyleCount&&SC[i])mix.push(SC[i])});
  mix.push(...SC.slice(plain.length,classicStyleCount));
  // Keep the original gallery intact, followed by retro presets and outfit cards.
  mix.push(...LOOK10.slice(classicLookCount).map(L=>({id:L.id,label:L.n,image:th[L.id]})),...SC.slice(classicStyleCount));
  const characters=[{id:autoId,label:'기본 캐릭터',image:QA40.autoImg},...mix];const favorites=cineFavCards(name)/* 12/22 03:36 서인님: 캐릭터 설정 「찜한 패션」 */;
  window.boxCharEd=await openAvatarEditor((window.boxCharArgs||(x=>x))({nameOf:id=>(LOOK10.find(L=>L.id===id)||{}).n||'기본 캐릭터',wear:window.cineWear,jewels:Object.fromEntries(boxJewel.KEYS.map(k=>[k,boxJewel.label(k)])),retroOptions,retroThumbs,patterns:qa381Chips(),styles:null,characters,favorites,favSave:cineFavAdd,favHas:cineFavHas,favList:()=>cineFavCards(name),onFavRemove:id=>{try{const nm=decodeURIComponent(String(id).slice(4)),L=cineFavList().filter(x=>x.n!==nm);localStorage.setItem('aic.favlooks',JSON.stringify(L))}catch(e){}}/* 12/22 05:45 서인님: 찜한 패션 슬롯 삭제 */,initial:qa66Draft(sv.id,sv.c,name),baseline:qa66Draft(sv.id,{},name),renderPreview:qa66Preview,disposePreview:qa66Dispose,save:qa66Save,entry:entry==='name'?'name':'character',/* 12/04: 캐릭터 전환 시 이전 캐릭터의 기본 모자가 남던 문제 — 캐릭터별 기본 소품을 편집기에 알려 준다 */naturalItems:id=>{const n=qa66Nat(qa66Base(id,name));return {stockings:n.stockings,hs:n.hs,makeup:n.makeup,glasses:n.gl,hat:n.hat,bag:n.bag,shoes:n.shoes,...Object.fromEntries(boxJewel.KEYS.map(k=>[k,n[k]]))}}}));qa66Shield()}
 catch(e){QA66.open=false;console.warn('avatar editor',e);try{toast('캐릭터 꾸미기 창을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.')}catch(_){}}}
/* QA110 → QA171: 상영 전 인트로 — 관리자에 등록한 인트로 영화(기본: 1965 뉴스)를 차례로 튼 뒤, 인트로가 소리와 함께 페이드아웃되고 본편이 소리와 함께 페이드인. 인트로 동안 본편은 멈춰 있어 소리가 겹치지 않음. 영화가 끝나면 엔딩 자막이 올라가고 FIN → 앉은 자리 그대로 불이 서서히 켜짐 */
(function(){const KEY='aic.preshow',NEWS0='https://youtu.be/f0he6rxMKOg'/* 2026-12-05: 뉴스 영상 새 판(씨네 랑데부에서 만나요 · 이전 Ho4BYQ6DR18) · 2026-12-04: 상영 전 뉴스 영상을 유튜브로 교체(이전 기본값 media/news-1979.mp4). 유튜브 화면은 재생 중에만 보이게 처리 → ytClip */;
 const get=()=>{const o=store.get(KEY)||{};let L=Array.isArray(o.intros)?o.intros.filter(f=>f&&f.src):null;if(!L){L=[{title:'1965 뉴스',src:(o.news&&o.news.on&&o.news.src)||NEWS0}];if(o.trailer&&o.trailer.on&&o.trailer.src)L.push({title:'단편',src:o.trailer.src})}return {intros:L,v:3}};
 const css=document.createElement('style');css.textContent=`#qa110pre,#qa171end{position:absolute;inset:0;z-index:6;overflow:hidden;background:#000;transition:opacity 1.6s ease}
#qa110pre video,#qa110pre iframe,#qa110pre canvas{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:0!important;object-fit:contain;background:#000;transition:opacity 1.2s ease}
#qa175snd{all:unset;position:absolute;left:50%;bottom:14%;transform:translateX(-50%);z-index:7;height:40px;padding:0 18px;border-radius:999px;background:rgba(28,20,22,.78);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#f6e7cc;font:var(--type-weight-medium) var(--type-size-14)/40px var(--type-family-ui);cursor:pointer;pointer-events:auto!important;box-shadow:0 10px 30px -10px rgba(0,0,0,.6);animation:qa175p 1.6s ease-in-out infinite}@keyframes qa175p{50%{box-shadow:0 0 0 6px rgba(246,231,204,.12)}}
/* 12/05: 본편 로딩 표시(#qa340cine)가 떠 있는 동안에는 「소리 켜기」 칩이 진행 막대와 겹치지 않게 숨긴다(로딩이 끝나면 다시 보임) */#cine:has(#qa340cine) #qa175snd{display:none}
#qa171end{pointer-events:none;color:#efe6d2;font-family:Georgia,'Noto Serif KR',serif;text-align:center}

#qa171end .fin{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:italic 500 clamp(40px,11vh,120px)/1 Georgia,serif;letter-spacing:.08em;opacity:0;transition:opacity 1.4s ease}
`;document.head.appendChild(css);
 const ytId=u=>{const m=String(u||'').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return m&&m[1]};
 const wait=ms=>new Promise(r=>setTimeout(r,ms));const VOL=()=>Math.max(0,Math.min(1,(window.QA157V!=null?QA157V:85)/100)),MUTED=()=>typeof ytMuted!=='undefined'&&ytMuted;
 let RUN=0,SHOWN=0,CUR=null,SKIP=null,MORE=0;
 /* QA323 본편 제어 — 인트로 동안 유튜브 본편은 소리만 끄고 막 뒤에서 미리 돌려 둔다. 멈췄다 다시 틀면 유튜브가 재생 버튼·막대를 몇 초 띄우기 때문(업로드 영상은 그런 UI가 없어 예전처럼 멈춰 둠) */
 const LOCAL=()=>typeof vf!=='undefined'&&vf&&!vf.hidden,YT=()=>typeof yt!=='undefined'&&yt&&yt.playVideo?yt:null,ytState=()=>{try{return YT().getPlayerState()}catch(e){return -9}};
 /* 아이폰·아이패드는 손대지 않은 '소리 켜기'를 막으면서 영상까지 멈춘다 → 소리 없이 이어 틀고 '소리 켜기' 칩으로 */
 const NOAUTO=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
 let HOLDT=0;
 function holdFilm(){try{if(typeof vf!=='undefined'&&vf){vf.muted=true;if(!vf.paused)vf.pause()}}catch(e){}
  try{const y=YT();if(!y)return;y.mute();const st=ytState();if(LOCAL()){if(st===1)y.pauseVideo()}else if(st!==1&&st!==3&&performance.now()-HOLDT>1000){HOLDT=performance.now();y.playVideo()}}catch(e){}}
 const rolling=()=>{try{return LOCAL()?!vf.paused:ytState()===1}catch(e){return true}};
 const audible=()=>{try{return rolling()&&(MUTED()||!(LOCAL()?vf.muted:(yt.isMuted&&yt.isMuted())))}catch(e){return true}};
 /* 본편 시작: 처음으로 되감고(전체 보기), 실제로 돌기 시작한 뒤에 막을 걷는다(로딩 표시가 보이지 않게) */
 async function startFilm(my){const full=typeof CMODE!=='undefined'&&CMODE==='full';
  try{if(LOCAL()){vf.volume=0;if(full)vf.currentTime=0;vf.muted=MUTED();vf.play().catch(()=>{})}
   else if(YT()){yt.setVolume(0);if(full&&yt.seekTo)yt.seekTo(0,true);if(!MUTED()&&!NOAUTO)yt.unMute();yt.playVideo();for(let i=0;i<25&&my===RUN&&!(ytState()===1&&(!full||yt.getCurrentTime()<4));i++)await wait(100)}}catch(e){}}
 function clip(box,src){return new Promise(res=>{const more=MORE,id=ytId(src);let el,fin=0;const done=()=>{if(fin)return;fin=1;CUR=null;res(el)};SKIP=done;
  if(id){el=ytEl(id);SKIP=()=>el.__ytEnd?el.__ytEnd():done()}
  else{el=document.createElement('video');el.src=src;el.playsInline=true;el.volume=VOL();el.muted=MUTED();el.onended=done;el.onerror=done;const r=el.play();if(r&&r.catch)r.catch(()=>{el.muted=true;el.play().catch(()=>{})});setTimeout(done,180000)}
  CUR=el;box.appendChild(el);if(id)ytClip(el,done,more)})}
 /* 2026-12-04 유튜브 인트로 — 유튜브 자체 화면(제목·채널 표시·재생 버튼·막대)은 재생 전·일시정지·종료 때 나타난다(공식 안내). 영상 위를 가리거나 잘라내는 것은 유튜브 정책상 금지라, 플레이어를 '실제로 재생 중'일 때만 보이게 하고 그 밖(로딩·버퍼링·일시정지·종료·오류)에는 통째로 숨긴다. 끝나기 직전엔 종료 화면이 뜨기 전에 먼저 페이드아웃. 공식 매개변수만 사용(controls=0·disablekb=1·fs=0·iv_load_policy=3·rel=0·playsinline=1·enablejsapi=1·origin) */
 const YTC={apiMs:10000,startMs:15000,stallMs:12000,lead:2.2,maxMs:900000};
 const ytEl=id=>{const el=document.createElement('iframe');el.allow='autoplay; encrypted-media';el.referrerPolicy='strict-origin-when-cross-origin';el.tabIndex=-1;el.title='상영 전 영상';el.style.cssText='opacity:0'/* 205(12/15 서인님): 상영 전 뉴스도 마우스를 올리거나 누르면 유튜브 UI */;
  el.src='https://www.youtube.com/embed/'+id+'?autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&rel=0&playsinline=1&enablejsapi=1&origin='+encodeURIComponent(location.origin);return el};
 const rm=el=>{try{el.__ytKill&&el.__ytKill()}catch(e){}el.remove()};
 function ytClip(el,done,more){const T0=performance.now();let pl=null,ready=0,seen=0,over=0,held=0,shown=0,good=T0,t1=0,iv=0,last=-9,snd=null,noSnd=0,unT=0,rs=0,tap=0;
  const vol=()=>Math.round(VOL()*100);
  const show=on=>{on=on?1:0;if(!on&&tap&&!seen)return/* 12/05: 직접 눌러 재생하도록 드러낸 동안에는 숨기지 않는다 */;if(shown===on)return;shown=on;el.style.transition=on?'':'none';el.style.opacity=on?'1':'0'};
  const kill=()=>{clearInterval(iv);iv=0;try{pl&&pl.destroy&&pl.destroy()}catch(e){}};
  const end=hard=>{if(over)return;over=1;clearInterval(iv);iv=0;if(hard)show(0);done()};
  /* 소리: 처음엔 음소거로 시작(자동재생 허용) → 사용자가 소리를 켠 상태면 재생 시작 후 켠다. 브라우저가 막아 멈추면 음소거로 이어 재생 */
  const sync=()=>{try{const want=!(MUTED()||NOAUTO||noSnd);if(want!==snd){snd=want;if(want){unT=performance.now();pl.unMute();pl.setVolume(vol())}else pl.mute()}else if(want&&Math.abs(pl.getVolume()-vol())>2)pl.setVolume(vol())}catch(e){}};
  const recover=()=>{if(rs>=3)return;rs++;try{if(performance.now()-unT<2500){noSnd=1;snd=null;pl.mute()}pl.playVideo()}catch(e){}};
  const state=s=>{if(over||s===last)return;last=s;
   if(s===1){seen=1;if(tap){tap=0;el.style.pointerEvents=''/* 205: 재생이 시작돼도 유튜브 UI 조작은 그대로 */}good=performance.now();if(!t1)t1=good;if(!held){show(1);sync()}}
   else if(s===0)end(1);
   else{if(!(held&&seen&&s===2))show(0)/* 12/11 칸반 26: 관객이 일시정지한 동안에는 보던 화면을 그대로 둔다(가리지 않고 유튜브 자체 정지 화면 그대로) */;if(s===2&&!held&&seen)recover()}};
  const boot=()=>{try{pl=new window.YT.Player(el,{events:{onReady:()=>{ready=1;try{pl.mute();pl.playVideo()}catch(e){}},onStateChange:e=>state(e.data),onError:()=>end(1)}})}catch(e){end(1)}};
  const tick=()=>{if(over)return;if(!el.isConnected){end(1);kill();return}const now=performance.now();
   if(!pl){if(window.YT&&window.YT.Player)boot();else if(now-T0>YTC.apiMs)end(1);return}
   if(!ready){if(now-T0>YTC.startMs)end(1);return}
   let s=-9;try{s=pl.getPlayerState()}catch(e){}state(s);if(over)return;
   /* 12/05: 아이폰·아이패드는 저전력 모드 등에서 유튜브 자동 재생을 막아 뉴스가 한 번도 시작되지 않고 건너뛰어졌다 → 3초 안에 시작하지 못하면 유튜브 플레이어를 그대로 드러내 사용자가 재생 버튼을 직접 누를 수 있게 한다(영상 위를 가리지 않음, 정책 준수). 15초 안에 누르지 않으면 기존처럼 본편으로 넘어간다 */
   if(NOAUTO&&!seen&&!tap&&!held&&now-T0>3000){tap=1;good=now;shown=1;el.style.transition='';el.style.opacity='1';el.style.pointerEvents='auto'}
   if(s===1){good=now;if(!held){sync();if(!more){let d=0,c=0;try{d=pl.getDuration();c=pl.getCurrentTime()}catch(e){}if(d>5&&d-c<=YTC.lead){end(0);return}}}}
   if(!held&&now-good>(seen?YTC.stallMs:YTC.startMs)){end(1);return}
   if(t1&&now-t1>YTC.maxMs)end(1)};
  el.__yt=1;el.__ytEnd=()=>end(1);el.__ytKill=kill;
  el.__ytVol=v=>{try{pl.setVolume(Math.round(Math.max(0,Math.min(1,v))*100))}catch(e){}};
  el.__ytPause=p=>{held=p?1:0;try{if(p){pl.pauseVideo();if(!seen)show(0)}else{good=performance.now();rs=0;pl.playVideo()}}catch(e){}};
  iv=setInterval(tick,200);tick()}
 /* QA186: 뉴스 전 — TV 지지직 대신 영사기 필름 노이즈(빛 깜빡임·세피아 그레인·세로 스크래치·먼지·프레임 흔들림) + 영사기 따각따각·필름 잡음 */function snow(box,ms,my){return new Promise(res=>{const cv=document.createElement('canvas'),Wd=320,Hd=180;cv.width=Wd;cv.height=Hd;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .9s ease;background:#000';box.appendChild(cv);requestAnimationFrame(()=>requestAnimationFrame(()=>{cv.style.opacity='.5'}))/* QA237: 노이즈 화면 절반 어둡게 · 페이드인 */;const x=cv.getContext('2d'),t0=performance.now();
  const gr=document.createElement('canvas');gr.width=Wd;gr.height=Hd;const gx=gr.getContext('2d'),gi=gx.createImageData(Wd,Hd);
  try{const A_=CinemaAudio;if(A_&&!A_.muted&&!MUTED()){const c=A_.init();if(c&&A_.master){const sr=c.sampleRate,n=c.createBuffer(1,Math.ceil(sr*ms/1000),sr),d=n.getChannelData(0);let lp=0;for(let i=0;i<d.length;i++){lp=lp*.92+(Math.random()*2-1)*.08;d[i]=lp*.5;const ph=(i/sr*24)%1;if(ph<.012)d[i]+=(Math.random()*2-1)*.55*(1-ph/.012);if(Math.random()<.0004)d[i]+=(Math.random()<.5?-1:1)*.9}/* 저음 필름 잡음 + 초당 24번 따각 + 가끔 툭 */const so=c.createBufferSource();so.buffer=n;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.6;const gg=c.createGain();gg.gain.setValueAtTime(.0001,c.currentTime);gg.gain.linearRampToValueAtTime(.07*VOL(),c.currentTime+.12);gg.gain.setValueAtTime(.07*VOL(),c.currentTime+ms/1000-.3);gg.gain.linearRampToValueAtTime(.0001,c.currentTime+ms/1000);so.connect(bp).connect(gg).connect(A_.master);so.start()}}}catch(e){}
  let last=0,scr=[];(function f(){const now=performance.now(),k=(now-t0)/ms;if(k>=1||my!==RUN){cv.remove();res();return}
   if(now-last>=41){last=now;/* 12/11 칸반 48(LU): 필름 노이즈·깜빡임·흔들림 삭제 → 고요한 영사 빛 */if(true){const g=x.createRadialGradient(Wd/2,Hd/2,10,Wd/2,Hd/2,Wd*.62);g.addColorStop(0,'rgb(170,154,122)');g.addColorStop(.7,'rgb(108,91,66)');g.addColorStop(1,'rgb(20,14,8)');x.fillStyle=g;x.fillRect(0,0,Wd,Hd);cv.style.opacity=k>.8?(1-k)*5*.92:k<.1?k*10*.92:.92;requestAnimationFrame(f);return}const fl=.55+Math.random()*.35+(Math.random()<.08?.25:0),jy=(Math.random()*4-2)|0,jx=(Math.random()*2-1)|0;
    const g=x.createRadialGradient(Wd/2+jx,Hd/2+jy,10,Wd/2,Hd/2,Wd*.62);g.addColorStop(0,`rgba(${236*fl|0},${214*fl|0},${170*fl|0},1)`);g.addColorStop(.7,`rgba(${150*fl|0},${126*fl|0},${92*fl|0},1)`);g.addColorStop(1,'rgba(20,14,8,1)');x.fillStyle=g;x.fillRect(0,0,Wd,Hd);
    const D_=gi.data;for(let i=0;i<D_.length;i+=4){const v=Math.random()*255;D_[i]=v;D_[i+1]=v*.92;D_[i+2]=v*.78;D_[i+3]=34}gx.putImageData(gi,0,0);x.drawImage(gr,0,0);
    if(Math.random()<.25)scr.push({x:Math.random()*Wd,l:2+Math.random()*6});scr=scr.filter(()=>Math.random()<.85);x.strokeStyle='rgba(30,20,12,.55)';x.lineWidth=1;scr.forEach(o=>{o.x+=Math.random()*2-1;x.beginPath();x.moveTo(o.x,0);x.lineTo(o.x+Math.random()*2-1,Hd);x.stroke()});
    if(Math.random()<.35){x.strokeStyle='rgba(255,246,220,.5)';x.beginPath();const sx=Math.random()*Wd;x.moveTo(sx,Math.random()*Hd);x.lineTo(sx+Math.random()*3,Math.random()*Hd);x.stroke()}
    for(let q=0,m=(Math.random()*6)|0;q<m;q++){x.fillStyle=Math.random()<.7?'rgba(20,12,6,.75)':'rgba(255,248,230,.6)';x.beginPath();x.ellipse(Math.random()*Wd,Math.random()*Hd,.6+Math.random()*2.2,.6+Math.random()*1.4,Math.random()*3,0,7);x.fill()}
    if(Math.random()<.06){x.fillStyle='rgba(10,6,3,.9)';x.fillRect(0,(Math.random()*Hd)|0,Wd,2)}/* 프레임선 튐 */
    const vg=x.createRadialGradient(Wd/2,Hd/2,Hd*.4,Wd/2,Hd/2,Wd*.6);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=vg;x.fillRect(0,0,Wd,Hd)}
   cv.style.opacity=k>.8?(1-k)*5*.92:k<.1?k*10*.92:.92;requestAnimationFrame(f)})()})}
 const ramp=(ms,fn)=>new Promise(res=>{const t0=performance.now();const step=()=>{const k=Math.min(1,(performance.now()-t0)/ms);fn(k);if(k<1)requestAnimationFrame(step);else res()};step()});
 async function run(){const hall=typeof curSp!=='undefined'&&curSp?curSp.hall:1;if(SHOWN===hall)return;/* 같은 관에서 자리만 옮기면 다시 틀지 않음 */const cine=$('cine');if(!cine)return;const my=++RUN;SHOWN=hall;let box=$('qa110pre');if(box)box.remove();
  const P={intros:[]};box=document.createElement('div');box.id='qa110pre';cine.appendChild(box);window.__qa171fade=true;
  holdFilm();const hold=setInterval(()=>{if(my!==RUN){clearInterval(hold);return}holdFilm();if(CUR&&CUR.tagName==='VIDEO'){CUR.muted=MUTED();if(!CUR.__fading)CUR.volume=VOL()}},200);
  /* QA173: 간식 고르는 창이 떠 있는 동안은 아무것도 시작하지 않음 */while(my===RUN&&document.querySelector('.qa134[data-kind="snack"]'))await wait(150)/* 12/12 칸반 26: 자리 옮기기 같은 다른 확인 창(.qa134)이 떠 있으면 상영 전 순서가 영영 멈춰 본편이 시작되지 않던 것 */;if(my!==RUN)return;
  /* 12/22 02:27 서인님: 랑데뷰 뉴스 전 지지직(영사기 필름 노이즈) 화면 삭제 */   /* 12/22 01:54 서인님 「서서히 어두워지는 불 → 랑데뷰 뉴스라고 나오고 이어서 영화」: 뉴스 앞 제목 카드(본편 제목 카드와 같은 모양) */
  let last=null,ix=0;for(const f of P.intros){if(my!==RUN)return;if(last)rm(last);MORE=++ix<P.intros.length;last=await clip(box,f.src)}
  clearInterval(hold);if(my!==RUN)return;
  /* 인트로 페이드아웃(영상·소리) */if(last){last.__fading=1;const yv=!!last.__yt,v0=last.tagName==='VIDEO'?last.volume:VOL();last.style.opacity=0;await ramp(1200,k=>{try{if(last.tagName==='VIDEO')last.volume=v0*(1-k);else if(yv)last.__ytVol(v0*(1-k))}catch(e){}});rm(last)}
  if(my!==RUN)return;
  /* QA284: 본편 제목이 떴다가 사라진 뒤 영화 시작 */if(window.qa284Title)await qa284Title(box,()=>my===RUN);
  if(my!==RUN)return;
  /* 12/11 칸반 26: 일시정지 중에는 본편을 시작하지 않고 기다린다 */while(my===RUN&&window.QA421P)await wait(150);if(my!==RUN)return;
  /* 본편 페이드인(영상·소리) */const V=VOL();await startFilm(my);if(my!==RUN)return;/* 12/04: 인트로가 도는 동안에도 상영 시간이 흘러, 본편이 인트로 길이만큼 일찍 닫히고 엔딩 크레딧이 안 나왔음 → 본편이 실제로 시작한 지점에 상영 시간을 다시 맞춤 */try{const o=curSp&&ODS[curSp.hall];if(o){let vt=0;try{vt=LOCAL()?vf.currentTime:(YT()&&yt.getCurrentTime?yt.getCurrentTime():0)}catch(e){}const d=o.end-o.start,st=nowS()-(isFinite(vt)&&vt>0?vt:0);if(st>o.start){o.start=st;o.end=st+d;if(curSc&&curSc!==o&&curSc.id===o.id){curSc.start=o.start;curSc.end=o.end}}}}catch(e){}
  box.style.opacity=0;box.style.pointerEvents='none';await ramp(1600,k=>{try{if(LOCAL())vf.volume=V*k;else if(YT())yt.setVolume(Math.round(V*100*k))}catch(e){}});
  window.__qa171fade=false;if(my===RUN)box.remove();ensure(my)}
 /* QA175: 소리 있는 자동 재생이 막히면 → 멈추지 않고 소리 없이 이어 재생 + '소리 켜기' 칩(한 번 누르면 소리). 재생 자체가 안 되면 '영화 보기' 버튼 */
 async function ensure(my){for(let i=0;i<3&&!(NOAUTO&&rolling());i++){await wait(700);if(my!==RUN)return;if(audible())return}
  if(!rolling()){try{if(LOCAL()){vf.muted=true;vf.play().catch(()=>{})}else if(YT()){yt.mute();yt.playVideo()}}catch(e){}await wait(900);if(my!==RUN)return}
  if(!rolling()){document.body.classList.add('qa141need');try{$('watch').hidden=false}catch(e){}return}
  soundChip(my)}
 function soundChip(my){const cine=$('cine');if(!cine||$('qa175snd')||MUTED())return;const b=document.createElement('button');b.id='qa175snd';b.type='button';b.textContent='🔊 소리 켜기';cine.appendChild(b);
  b.onclick=e=>{e.stopPropagation();const V=VOL();try{if(typeof vf!=='undefined'&&vf&&!vf.hidden){vf.muted=false;vf.volume=V;vf.play().catch(()=>{})}else if(yt){yt.unMute();yt.setVolume(Math.round(V*100));if(yt.getPlayerState&&yt.getPlayerState()!==1)yt.playVideo()}}catch(err){}try{ytMuted=false;hudUpd()}catch(err){}b.remove()};
  const rm=setInterval(()=>{if(my!==RUN||!b.isConnected){clearInterval(rm);b.remove()}},500)}
 /* 엔딩: 자막이 올라가고 FIN → 그 뒤에 원래 종료 처리(불이 서서히 켜짐) */
 const _oe=onEnded;onEnded=function(){const cine=$('cine');if(!cine||!curSc||$('qa171end')){return _oe.apply(this,arguments)}const args=arguments,me_=this;
  const o=document.createElement('div');o.id='qa171end';o.innerHTML='<div class="fin">Fin</div>';cine.appendChild(o);
  document.body.classList.add('qa172end');window.QA172FZ=true;/* QA172: 끝나면 카운트다운 대신 엔딩 크레딧 → Fin 화면 유지, 시점 고정 */setTimeout(()=>{const fn=o.querySelector('.fin');if(fn)fn.style.opacity=1;/* 12/22 02:39 서인님 「Fin 이 나오면 불이 서서히 켜지면서 커튼이 닫힘」: Fin 순간부터 점등(약 4초)과 커튼 닫힘(약 3초)을 같이 */try{const h_=curSp&&curSp.hall;if(h_){window.CINE_FIN=h_;if(window.QA234CT)QA234CT[h_]=0}}catch(e){}},600);setTimeout(()=>{_oe.apply(me_,args)},3900)};/* 12/26 12:48 서인님: 올라가던 크레딧 글자 삭제. Fin 과 불 켜짐·커튼 닫힘만 남김 */
 const oo=window.openCine,oc=window.closeCine;
 if(typeof oo==='function')window.openCine=function(){document.body.classList.remove('qa172end');window.QA172FZ=false;const e_=$('qa171end');if(e_)e_.remove();const r=oo.apply(this,arguments);try{run()}catch(e){}return r};
 if(typeof oc==='function')window.closeCine=function(){RUN++;SHOWN=0;window.__qa171fade=false;const b=$('qa110pre');if(b)b.remove();const e=$('qa171end');if(e)e.remove();return oc.apply(this,arguments)};
 /* 관리자: 인트로 영화 — 본편 전에 차례로 나오는 영상 목록(순서만 정함) */
 let ED=null;const grab=()=>{if(!ED)return;document.querySelectorAll('#pn [data-itt]').forEach(i=>{const f=ED[+i.dataset.itt];if(f)f.title=i.value.trim()||f.title})};
 PANELS.admpre=()=>{if(!ADM){PANELS.admlogin();return}if(!ED)ED=get().intros.map(f=>({...f}));const short=v=>{try{return decodeURIComponent(String(v).split('/').pop())}catch(e){return v}};
  panel('<h3>인트로 영화</h3><div class="admcf"><p class="sub">자리에 앉으면 위에서부터 차례로 나온 뒤, 페이드로 본편이 시작돼요.</p>'+ED.map((f,i)=>`<div class="rw"><div class="m"><input data-itt="${i}" value="${esc(f.title||'')}" maxlength="40" aria-label="${i+1}번 제목"><i>${esc(short(f.src))}</i></div><button data-a="itmv" data-i="${i}" ${i?'':'disabled'} aria-label="위로">↑</button><button data-a="itdel" data-i="${i}">삭제</button></div>`).join('')+(ED.length?'':'<p class="sub">인트로가 없으면 앉자마자 본편이 시작돼요.</p>')+
   `<div class="adh" style="margin-top:12px"><div style="font-weight:500;margin-bottom:6px">인트로 추가</div><input id="it_t" placeholder="제목" maxlength="40"><input id="it_u" placeholder="영상 주소 (mp4 · webm · YouTube)"><input id="it_f" type="file" accept="video/mp4,video/webm,.mp4,.webm"><button class="p" data-a="itadd" style="width:100%;margin-top:6px">+ 추가</button></div><div style="display:flex;gap:8px;margin-top:12px"><button class="p" data-a="presave">저장</button><button data-a="itreset">기본값으로</button></div></div>`)};
 const re=()=>PANELS.admpre();
 Object.assign(A,{admpre:()=>{ED=null;re()},itmv:d=>{grab();const i=+d.i;if(i>0)[ED[i-1],ED[i]]=[ED[i],ED[i-1]];re()},itdel:d=>{grab();ED.splice(+d.i,1);re()},itreset:()=>{ED=[{title:'1965 뉴스',src:NEWS0}];re();toast('기본값을 불러왔어요 · 저장해야 적용돼요')},
  itadd:async()=>{grab();let src=($('it_u').value||'').trim(),title=($('it_t').value||'').trim();const file=$('it_f')?.files[0];if(file){if(!window.CinemaCloud?.enabled){toast('파일은 영상 저장소 연결 후 올릴 수 있어요');return}try{toast('영상 올리는 중…');const r=await window.CinemaCloud.upload(file,()=>{});src=r&&(r.url||r.src);if(!title)title=file.name.replace(/\.[^.]+$/,'')}catch(e){toast(e.message||'업로드 실패');return}}
   if(!src||!(ytId(src)||/^https:\/\/.+\.(mp4|webm)(\?.*)?$/i.test(src)||/^media\/\S+\.(mp4|webm)$/i.test(src))){toast('mp4·webm 또는 YouTube 주소를 넣어 주세요');return}ED.push({title:title||'인트로 '+(ED.length+1),src});re()},
  presave:()=>{if(!ADM)return;grab();store.set(KEY,{v:3,intros:ED.map(f=>({title:f.title,src:f.src}))});toast('인트로 영화를 저장했어요');ED=null;re()}});
 window.QA110={run,get,soundChip:()=>soundChip(RUN),ytcfg:YTC};window.QA169={skip:()=>{if(SKIP)SKIP()}};
})();
(function(){
const DESC={glacier:'바닐라 아이스크림에 초콜릿을 입힌 막대 아이스크림이에요.',bebert:'말랑한 버터 캐러멜이 한 상자 들어 있어요.',rivoli:'은박지에 싼 달콤한 밀크 초콜릿이에요.',crokm:'버터에 구운 식빵 사이에 잠봉과 그뤼에르 치즈. 파리 카페의 고전.',jbeurre:'바게트에 버터와 잠봉을 듬뿍. 파리지앵의 가장 단순하고 완벽한 한 끼.',madel:'조개 모양 버터 마들렌 세 개. 프루스트가 홍차에 적셔 먹던 바로 그 과자.',tarte:'캐러멜라이즈한 사과를 뒤집어 구운 타르트 타탱 한 조각.',kir:'화이트 와인에 카시스 리큐어를 더한 부르고뉴식 식전주.',ice:'바삭한 와플 콘에 바닐라 아이스크림을 소복이. 천천히 먹으면 흘러내려요.',choco:'은박지에 싼 진한 초콜릿 바. 상영 중에도 소리 없이 먹기 좋아요.',fruitc:'딸기·레몬·박하 맛 새콤한 사탕이 종이 봉지에 담겨 있어요.',caramel:'버터 향 가득한 말랑한 캐러멜 한 상자. 파리 극장의 오랜 단골 간식.',lemon:'유리병에 담긴 톡 쏘는 레모네이드예요.',poprb:'알록달록 색을 입힌 달콤한 팝콘이에요.',americano:'갓 내린 진한 커피. 상영 전 잠을 깨우는 한 잔.',espresso:'작은 잔에 담긴 진한 파리식 에스프레소예요.',latte:'우유 거품을 듬뿍 올린 부드러운 커피.',tea:'따뜻한 홍차 한 잔. 영화의 여운과 함께.',cake:'촉촉한 스펀지에 크림을 올린 조각 케이크.',croi:'버터 향이 바삭한 크루아상. 파리의 아침 맛.',wine:'붉은 와인 한 잔. 시네클럽의 긴 토론에 어울려요.',wwine:'차갑게 식힌 화이트 와인 한 잔.',cheese:'치즈 몇 가지를 곁들인 작은 접시.',creme:'에스프레소에 따뜻한 우유를 더한 파리 카페의 크림커피예요.',allonge:'에스프레소에 뜨거운 물을 더해 길게 내린 파리식 블랙 커피예요.',eclair:'길쭉한 슈에 크림을 채우고 초콜릿을 입힌 파리 제과점의 기본 과자.',millef:'얇은 파이 겹 사이에 크림을 넣고 흰 설탕옷을 입힌 과자.',macaron:'두 장의 과자 사이에 크림을 넣은 파리식 마카롱. 초콜릿·커피·라즈베리 맛.',vinchaud:'계피와 오렌지를 넣어 따뜻하게 데운 와인. 12월의 파리에 어울리는 한 잔.',diabolo:'레모네이드에 박하 시럽을 탄 초록색 음료.',liegeois:'유리잔에 커피 아이스크림을 담고 샹티이 크림을 올린 디저트.',chocchaud:'초콜릿을 진하게 녹인 옛날식 핫초콜릿.',parfait:'견과를 뿌린 초콜릿을 입힌 막대 아이스크림이에요.',cone:'바삭한 와플 콘에 아이스크림을 올렸어요.',popw:'버터 향 고소한 팝콘 한 통.',nacho:'바삭한 나초에 치즈 소스.',pretzel:'짭짤하게 구운 프레첼.',hotdog:'따끈한 소시지를 빵에 끼운 핫도그.',churro:'설탕을 묻힌 바삭한 츄러스.',soda:'시원한 탄산음료 한 컵.'};
Object.assign(DESC,{"sucette":"버터 캐러멜을 납작한 물방울 모양으로 굳힌 나무 막대사탕. 하나씩 종이에 싸여 있어요.","fruitc": "딸기·레몬·박하 맛 새콤한 사탕이 종이 봉지에 담겨 있어요.", "wine": "붉은 와인 한 잔. 시네클럽의 긴 토론에 어울려요.", "lemon": "유리병에 담긴 톡 쏘는 레모네이드예요.", "vinchaud": "계피와 오렌지를 넣어 따뜻하게 데운 와인. 12월의 파리에 어울리는 한 잔.", "rivoli": "은박지에 싼 달콤한 밀크 초콜릿이에요.", "chocchaud": "초콜릿을 진하게 녹인 옛날식 핫초콜릿.", "glacier": "바닐라 아이스크림에 초콜릿을 입힌 막대 아이스크림이에요.", "espresso": "작은 잔에 담긴 진한 파리식 에스프레소예요.", "eclair": "길쭉한 슈에 크림을 채우고 초콜릿을 입힌 파리 제과점의 기본 과자.", "cheese": "치즈 몇 가지를 곁들인 작은 접시.", "bebert": "말랑한 버터 캐러멜이 한 상자 들어 있어요.", "liegeois": "유리잔에 커피 아이스크림과 커피를 담고 샹티이 크림을 올린 디저트.", "allonge": "에스프레소에 뜨거운 물을 더해 길게 내린 파리식 블랙 커피예요.", "coffee": "COFFEE 자판기에서 바로 받는 따뜻한 커피.", "cake": "촉촉한 스펀지에 크림을 올린 조각 케이크.", "cone": "바삭한 와플 콘에 아이스크림을 올렸어요.", "crokm": "버터에 구운 식빵 사이에 잠봉과 그뤼에르 치즈. 파리 카페의 고전.", "croi": "버터 향이 바삭한 크루아상. 파리의 아침 맛.", "creme": "에스프레소에 따뜻한 우유를 더한 프랑스 전통 카페 메뉴. 도자기 잔과 소서에 제공.", "wwine": "차갑게 식힌 화이트 와인 한 잔."});
Object.assign(DESC,{"glacier": "초콜릿을 입힌 바닐라 막대 아이스크림.", "crokm": "잠봉과 그뤼에르를 넣어 구운 크로크무슈.", "jbeurre": "바게트에 버터와 잠봉을 듬뿍 넣었어요.", "madel": "조개 모양 버터 마들렌 세 개.", "tarte": "사과를 캐러멜라이즈한 타르트 타탱.", "kir": "화이트 와인에 카시스를 더한 식전주.", "ice": "와플 콘에 바닐라 아이스크림을 소복이.", "choco": "은박지에 싼 진한 초콜릿 바.", "fruitc": "딸기·레몬·박하 맛 새콤한 사탕.", "caramel": "버터 향 가득한 말랑한 캐러멜.", "americano": "갓 내린 진한 커피 한 잔.", "croi": "버터 향이 바삭한 크루아상.", "wine": "시네클럽 토론에 어울리는 붉은 와인.", "creme": "에스프레소에 따뜻한 우유를 더한 커피.", "allonge": "뜨거운 물로 길게 내린 블랙 커피.", "eclair": "크림을 채우고 초콜릿을 입힌 슈.", "millef": "얇은 파이 겹 사이에 크림을 넣은 과자.", "macaron": "크림을 넣은 파리식 마카롱.", "vinchaud": "계피와 오렌지를 넣어 데운 와인.", "liegeois": "커피 아이스크림에 샹티이 크림을 올렸어요.", "parfait": "견과를 뿌린 초콜릿 막대 아이스크림.", "sucette": "버터 캐러멜로 만든 막대사탕.", "coffee": "자판기에서 받는 따뜻한 커피."});
window.QA115_DESC=DESC;
})();
(function(){
const KEY='aic.wraps';
const D={
  fruitc:{nm:'사탕 종이 봉지',v:[{t:'ACIDULÉS',s:'Fraise · Citron · Menthe'}]},
  sucette:{nm:'막대사탕 포장지',v:[{t:'CLAIR DE LUNE',s:'Sucette au caramel'}]},
  lemon:{nm:'레모네이드 라벨',v:[{t:'ÉTOILE',s:'Limonade pétillante'}]},
  glacier:{nm:'아이스크림 바 포장지',v:[{t:'GLACIER NORD',s:'Vanille enrobée chocolat'}]},
  bebert:{nm:'캐러멜 상자 뚜껑',v:[{t:'CARAMEL BÉBERT',s:'Caramels tendres au beurre'}]},
  rivoli:{nm:'초콜릿 은박지',v:[{t:'CHOCOLAT RIVOLI',s:'Chocolat au lait'}]},
  cone:{nm:'콘 아이스크림 포장지',v:[{t:'Cornet glacé',s:''}]},
  croi:{nm:'크루아상 종이 봉지',v:[{t:'Croissant',s:''}]},
  reglisse:{nm:'감초 봉봉 포장지',v:[{t:'Réglisse',s:''}]},
  /* QA485: 첫 방문 기념 초콜릿을 먹으면 자동 수집되는 빈 틴케이스(opening-chocolate-empty.webp) */openchoc:{nm:'첫 방문 기념 초콜릿 틴케이스',limited:1,v:[{t:'',s:'첫 방문 기념 한정판'}]}
 };
const get=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'{}')||{};let ch=0;Object.keys(o).forEach(id=>{if(/^pop/.test(id)){delete o[id];ch=1;return}const [k,vi]=id.split(':');if(vi==='1'){/* 예전 한정판은 기본판 수량에 합침 */o[k+':0']=(o[k+':0']||0)+(o[id]||0);delete o[id];ch=1}});if(ch)try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}return o}catch(e){return {}}},put=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
window.qa121Keep=function(k){if(!D[k])return null;const id=k+':0',o=get();o[id]=(o[id]||0)+1;put(o);return {id,rare:false}};
function draw(k,vi){if(window.QA177&&QA177.img(k))return QA177.img(k)/* QA177: 관리자가 올린 포장지 이미지 */;return (window.QA287PKG||{})[k]||''/* QA287: 패키지 일러스트 */}
window.qa121Api={D,get,draw};
})();
/* QA127: 상영관 좌석표 — 입장부터 좌측 하단. 빈자리를 누르면 그 자리로(앉아 있으면 상영을 끊지 않고 바로 옮김) */
(function(){const el=document.createElement('div');el.id='qa127map';el.hidden=true;el.className='min';el.innerHTML='<div class="hd"><button class="open" type="button" aria-label="좌석표 보기">좌석표 보기</button><button class="x" type="button" aria-label="좌석표 닫기"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div><i class="scr"></i><div class="g"></div>';el.querySelector('.open').onclick=()=>el.classList.remove('min');el.querySelector('.x').onclick=()=>el.classList.add('min');/* 사용성 m12: 좌석표가 펼쳐져 있으면 ESC 로도 접힘 */document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!el.hidden&&!el.classList.contains('min')&&!document.querySelector('dialog[open]')){el.classList.add('min');e.stopPropagation()}});document.body.appendChild(el);const g=el.querySelector('.g'),MOB=matchMedia('(max-width:699px)');let hall=0,btn=[];
 const build=h=>{hall=h;el.classList.add('min')/* QA371: B안 — 처음엔 닫힘, 퀵바 '좌석표'로 열기 *//* QA156: 상영관에 처음 들어가면 좌석표 펼친 상태 · QA327: 모바일은 접힌 버튼으로 */;g.innerHTML='';btn=[];for(let i=0;i<NSEAT;i++){const c=i%NSR;if(c===SEATS_PER_SIDE){const sp_=document.createElement('span');g.appendChild(sp_)}const b=document.createElement('button');b.type='button';b.dataset.i=i;b.title=seatLabel(i);b.setAttribute('aria-label',seatLabel(i)+' 좌석');g.appendChild(b);btn.push(b)}};
 const swap=sp=>{const u=me.userData,old=u.seat;if(old===sp)return;if(sp.taken&&sp.taken!==me){toast('이미 누가 앉아 있어요');return}
  window.__qa130ok=0;
  if(old&&old.kind==='cine'&&old.hall===sp.hall){toast(seatLabel(HALLN[sp.hall].seats.indexOf(sp))+' 좌석으로 이동합니다')/* QA176: 확인창 없이 알림만 띄우고 바로 이동 */;old.taken=null;sp.taken=me;u.seat=sp;me.position.set(sp.x,sp.y,sp.z);me.rotation.y=sp.rot;if(curSp===old)curSp=sp;try{paintSeats()}catch(e){}paint();return}
  pickSeat(sp.hall,sp)};
 const stop=e=>e.stopPropagation();['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click'].forEach(t=>el.addEventListener(t,stop));
 el.addEventListener('click',e=>{const b=e.target.closest('.g button');if(!b||!hall)return;const sp=HALLN[hall].seats[+b.dataset.i];if(!sp)return;/* QA474: 누르면 바로 가지 않고 먼저 확인 */const u=me.userData;if(sp===u.seat||sp===u.pendingSeat)return;if(sp.taken&&sp.taken!==me){toast('이미 누가 앉아 있어요');return}ask(sp)});
 const paint=()=>{const z=me?curZone(me):'';const h=z&&z[0]==='H'?+z.slice(1):0;if(!h){el.hidden=true;return}if(h!==hall)build(h);el.hidden=false;const S_=HALLN[h].seats,ms=me.userData.seat||me.userData.pendingSeat||null;S_.forEach((sp,i)=>{const b=btn[i];if(!b)return;const m=sp===ms||sp.taken===me,t=!m&&!!sp.taken;b.classList.toggle('me',m);b.classList.toggle('tk',t);const lb=seatLabel(i)+' 좌석'+(m?' · 내 자리':t?' · 다른 관객이 앉은 자리':' · 빈자리');if(b.getAttribute('aria-label')!==lb)b.setAttribute('aria-label',lb)})};
 let wasPlay=false;setInterval(()=>{try{paint();const st_=me&&me.userData.seat,pl=!!(st_&&st_.kind==='cine'&&(window.QA234SEQ||(typeof curSc!=='undefined'&&curSc&&!CINE_DONE)));if(pl&&!wasPlay)el.classList.add('min')/* QA269: 영화가 시작되면 좌석표는 접어서 버튼으로 */;wasPlay=pl}catch(e){}},350);/* QA130: 앉아 있을 때 다른 자리를 누르면 확인창 — 영상은 잠시 멈추고, 닫으면 이어서(멈춘 시간만큼 상영 시각도 미룸) */
 let pend=null,pausedAt=0,watchT=0;
 const pause=()=>{pausedAt=nowS();try{if(yt&&yt.pauseVideo)yt.pauseVideo()}catch(e){}try{vf.pause()}catch(e){}};
 const resume=()=>{if(!pausedAt)return;const d=nowS()-pausedAt;pausedAt=0;try{const o=curSp&&ODS[curSp.hall];if(o&&d>0){o.start+=d;if(o.end!=null)o.end+=d}}catch(e){}try{if(d>0&&ytWant&&ytWant.start!=null)ytWant.start+=d;if(d>0&&curSc&&curSp&&curSc!==ODS[curSp.hall]){curSc.start+=d;if(curSc.end!=null)curSc.end+=d}}catch(e){}/* 12/11 칸반 26: 멈춘 시간만큼 유튜브 재생 기준·현재 상영 기록도 같이 밀어, 다시 불러올 때 건너뛰지 않게 */try{if(curSc&&yt&&yt.playVideo)yt.playVideo()}catch(e){}try{if(curSc&&vf.src)vf.play().catch(()=>{})}catch(e){}};
 const ask=sp=>{pend=sp;pause();el.classList.add('min')/* 시트와 겹치지 않게 좌석표 접기 */;const L=seatLabel(HALLN[sp.hall].seats.indexOf(sp));const no=()=>{pend=null;resume()};const seated=!!(me.userData.seat&&me.userData.seat.kind==='cine');if(window.QA134)QA134.sheet(seated?`${L} 자리로 옮길까요?`:`${L} 자리에 앉을까요?`,[{t:'아니요',fn:no},{t:seated?'옮기기':'앉기',pri:1,fn:()=>A.qa130yes()}],no);else A.qa130yes()};
 A.qa130yes=()=>{const sp=pend;pend=null;clearInterval(watchT);if(sp){window.__qa130ok=1;swap(sp)}resume()};
 A.qa130no=()=>{pend=null;clearInterval(watchT);closePanel();resume()};
 window.QA127_MAP={paint,swap}})();
/* 12/27 서인님 「여기도 이미지 필요해」: 가방 탭 단독 그림 5종(박스백·퀼팅 체인백·프린지 호보백·필름 카메라·비닐 토트).
   착용 3D 렌더(retroThumbs) 대신 editor/assets/<id>.png 단독 상품 그림을 쓴다(돔백·커브백 4종과 같은 210×232 투명 PNG).
   꾸미기 창 · 관리자 목록 모두 retroThumbs 결과를 그대로 쓰므로 여기서 5종만 그림 경로로 바꾼다. */
(function(){const BAG_ICON={boxbag:'../editor/assets/boxbag.png',chainbag:'../editor/assets/chainbag.png',hobo_suede:'../editor/assets/hobo_suede.png',camera_strap:'../editor/assets/camera_strap.png',vinyl_tote:'../editor/assets/vinyl_tote.png'},orig=retroThumbs;
 window.retroThumbs=retroThumbs=function(section){const t=orig(section);if(section!=='hs')for(const k in BAG_ICON)if(k in t)t[k]=BAG_ICON[k];return t}})();
