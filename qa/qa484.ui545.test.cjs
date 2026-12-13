/* QA484: V5.45 UI 이식 — 연결 구조와 '테스트 데이터를 들여오지 않는다'는 약속을 고정 */
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(R,f),'utf8');
const html=require('./lib/index-source.cjs')(),proto=rd('ui545/proto.js'),app=rd('ui545/app.js'),inv=rd('ui545/inv.js'),pan=rd('ui545/panels.js'),css=rd('ui545/app.css'),pcss=rd('ui545/proto.css');
test('QA484: 새 UI 레이어는 운영 스크립트 뒤에, 정해진 순서로 실린다',()=>{
 const i=n=>html.indexOf(n);for(const n of ['ui545/proto.css','ui545/app.css','ui545/proto.js','ui545/app.js','ui545/inv.js','ui545/panels.js'])assert.ok(i(n)>0,n);
 assert.ok(i('ui545/proto.js')<i('ui545/app.js')&&i('ui545/app.js')<i('ui545/inv.js')&&i('ui545/inv.js')<i('ui545/panels.js'));
 assert.ok(i('ui545/proto.js')>html.lastIndexOf('<script id="'),'운영 스크립트가 모두 끝난 뒤에 실려야 한다')});
test('QA484: 핸드오프 컴포넌트가 그대로 들어 있다',()=>{for(const n of ['window.createCinemaHUD=','window.createCinemaModal=','window.openCinemaOrder=','window.cinemaTicketPreview=','CineTicket1965.render('/* 12/13 칸반 97: 티켓 = 1965 관람권 단일 렌더러 */])assert.ok(proto.includes(n),n);assert.ok(!proto.includes('const TICKET_ART='),'옛 티켓 그림은 지운다');
 assert.ok(pcss.includes('.vc-modal{')&&pcss.includes('.vc-hud .vc-dock')&&!/(^|\})\s*(html|body)\s*\{/.test(pcss),'데모용 html·body 규칙은 빼야 한다')});
test('QA484: 끄는 스위치(?ui545=0)가 있다',()=>{assert.ok(app.includes('ui545=0'))});
test('QA484: 데모의 가짜 데이터·테스트 문구·localStorage 시뮬레이션은 들여오지 않는다',()=>{const mine=app+inv+pan;
 for(const bad of ['Psyche_26','(테스트)','테스트 티켓','sample-','cinema-demo','예시 이미지','YTK21v_oEgk','체스터필드','onReset','12/30'])assert.ok(!mine.includes(bad),bad);
 assert.ok(!proto.includes('cinema-demo-reviews')&&!proto.includes('sample-polaroid'))});
test('QA484: 가방 = 간식·티켓·수첩(소문/감상기록), 수집함 = 소품·카드·패키지·사진첩',()=>{
 assert.ok(inv.includes("bag:[['snack','간식'],['ticket','티켓'],['notebook','수첩']]"));assert.ok(inv.includes("notebook:[['etc','소품'],['people','카드'],['wrap','패키지'],['photo','사진첩']]"));
 /* 12/04: 리뷰 비노출 · 12/12 서인님: 수첩의 「소문」 하위 탭 제목도 삭제 */assert.ok(!inv.includes("of [['things','소문']]"),'수첩 하위 탭(소문) 없음');assert.ok(!inv.includes("['reviews','감상기록']"),'수첩에 감상기록 탭이 남아 있으면 안 됨');
 for(const k of ['aic.keeps','aic.memos','aic.wraps','aic.tickets','qa68List','qa255Cards','HELD'])assert.ok(inv.includes(k),'기존 저장 위치를 그대로 읽어야 한다: '+k)});
test('QA484: 운영 진입점은 그대로 두고 화면만 바꿔 끼운다',()=>{
 assert.ok(html.includes('A.book=()=>window.qa270.openBook();A.bag=()=>window.qa270.openBag();'));assert.ok(inv.includes('window.qa270.openBag=')&&inv.includes('PANELS.tt=function'));
 assert.ok(pan.includes('tc3=function')&&pan.includes('qa13Punch=function')&&pan.includes('opanel=function')&&pan.includes('A.obuy()'),'발권·펀칭·주문은 운영 함수로 이어져야 한다');
 /* 12/05(4197334): 상영 중 멈춤 버튼 표기는 Figma 526:641대로 「일시 정지」 — 이름표만 바꾸고 동작은 운영 버튼(qa219stop)을 그대로 누른다 */assert.ok(app.includes("LABEL={book:'수집함',qa219stop:'일시 정지'}")&&app.includes("b.dataset.a==='tt'"),'퀵메뉴 이름·아지트 구성');assert.ok(app.includes("find(x=>x.dataset.a===a);press(live)"),'퀵메뉴는 운영 버튼을 그대로 누른다')});
test('QA484: 펀칭 자리는 글자와 겹치지 않는 범위에서 한 번 정해 저장값을 쓴다',()=>{/* 칸반 97: 520×260 기준 v2(x394~406 · y80~90), 저장된 자리가 있으면 그대로 */const tk=rd('ui545/ticket1965.js');assert.ok(tk.includes('version:2,x:Math.round(394+random()*12),y:Math.round(80+random()*10)')&&pan.includes('keep&&keep.version===2?keep:CineTicket1965.newPunch()'))});
test('QA484: 미션(퀴즈 풀기)만 채움 버튼',()=>{/* 12/11: 액션 버튼은 화면용 덧댐 없이 공통 부품(.cine-hud-action)의 강조 스타일만 쓴다 — 화면별 채움 규칙은 없어야 한다 */assert.ok(app.includes('퀴즈 풀기')&&app.includes("const style=(m==='true'||b.classList.contains('on'))?'emphasis':'liquid'")&&rd('ui545/components/hud-master.css').includes('.cine-hud-action[data-style="emphasis"]')&&!css.includes('button[data-mission=true]'))});
test('QA484: 감상평 서버 — 별점 1~5, 평균은 실제 집계, 기존 한줄평 보존',async()=>{
 const m=await import('file://'+path.join(R,'functions/api/reviews.js'));const kv={d:{},get:async k=>kv.d[k]?JSON.parse(kv.d[k]):null,put:async(k,v)=>{kv.d[k]=v}},env={REVIEWS:kv};
 const post=b=>m.onRequestPost({request:{json:async()=>b},env}).then(r=>r.json());
 let j=await post({id:'f1',uid:'user00001',op:'review',text:'옛 한줄평',name:'가'});assert.ok(j.ok&&j.film.rated===0&&j.film.avg===null&&j.film.reviews.length===1);
 j=await post({id:'f1',uid:'user00002',op:'review',stars:4,name:'나'});assert.ok(j.ok&&j.film.rated===1&&j.film.avg===4&&j.film.reviews.length===1,'별점만 남기면 한줄평 목록에는 안 나온다');
 j=await post({id:'f1',uid:'user00002',op:'review',stars:2,text:'고쳐 씀',name:'나'});assert.ok(j.film.rated===1&&j.film.avg===2&&j.film.my.s===2,'같은 사람은 한 작품에 하나 — 수정');
 j=await post({id:'f1',uid:'user00003',op:'review',stars:5,name:'다'});assert.strictEqual(j.film.avg,3.5);
 j=await post({id:'f1',uid:'user00004',op:'review',stars:6,name:'라'});assert.strictEqual(j.ok,false);
 j=await post({id:'f1',uid:'user00002',op:'review',text:'글만 고침',name:'나'});assert.strictEqual(j.film.my.s,2,'별점 없이 글만 고치면 별점 유지');
 j=await post({id:'f1',uid:'user00001',op:'like'});assert.ok(j.ok&&j.film.likes===1,'기존 좋아요 동작 유지')});
test('QA484: 감상평 서버 — 별점 추가 전에 쌓인 데이터와의 호환',async()=>{
 const m=await import('file://'+path.join(R,'functions/api/reviews.js'));
 /* 별점 도입 전 KV 모양 그대로: no 없음 · rv에 s 없음 */
 const legacy={likes:['user00001','user00009'],rv:[{u:'user00001',n:'가',t:'옛 한줄평 1',ts:1700000000000},{u:'user00002',n:'나',t:'옛 한줄평 2',ts:1690000000000}]};
 const kv={d:{'f:old':JSON.stringify(legacy)},get:async k=>kv.d[k]?JSON.parse(kv.d[k]):null,put:async(k,v)=>{kv.d[k]=v}},env={REVIEWS:kv};
 const post=b=>m.onRequestPost({request:{json:async()=>b},env}).then(r=>r.json()),get=uid=>m.onRequestGet({request:{url:'http://x/api/reviews?uid='+uid+'&ids=old,none'},env}).then(r=>r.json());
 let g=await get('user00001');const f=g.films.old;
 assert.deepStrictEqual([f.likes,f.liked,f.no,f.disliked],[2,true,0,false],'기존 좋아요 집계 그대로');
 assert.deepStrictEqual(f.reviews.map(r=>[r.n,r.t,r.ts,r.mine]),[['가','옛 한줄평 1',1700000000000,true],['나','옛 한줄평 2',1690000000000,false]],'기존 한줄평 필드·순서 그대로');
 assert.deepStrictEqual([f.rated,f.avg],[0,null],'별점이 없던 작품은 평가 없음');assert.deepStrictEqual(g.films.none.reviews,[],'기록 없는 작품');
 /* 읽기만으로는 저장본이 바뀌지 않는다 */assert.strictEqual(kv.d['f:old'],JSON.stringify(legacy));
 /* 예전 클라이언트(별점 없이 글만 보냄)의 요청도 그대로 동작 */
 let j=await post({id:'old',uid:'user00003',op:'review',text:'예전 앱에서 쓴 글',name:'다'});assert.ok(j.ok&&j.film.reviews.length===3&&j.film.reviews[0].t==='예전 앱에서 쓴 글'&&j.film.rated===0);
 /* 기존 글쓴이가 별점을 더해도 다른 사람 글은 그대로, 본인 것은 하나로 유지 */
 j=await post({id:'old',uid:'user00001',op:'review',stars:5,text:'옛 한줄평 1',name:'가'});const saved=JSON.parse(kv.d['f:old']);
 assert.strictEqual(saved.rv.filter(r=>r.u==='user00001').length,1);assert.ok(saved.rv.some(r=>r.u==='user00002'&&r.t==='옛 한줄평 2'&&r.s===undefined),'남의 옛 기록은 손대지 않는다');
 assert.deepStrictEqual([j.film.rated,j.film.avg],[1,5]);assert.deepStrictEqual(saved.likes,['user00001','user00009'],'좋아요 목록 보존');
 /* 예전 클라이언트가 그 뒤 글만 고쳐도 별점은 남는다 · 지우기(unreview)도 그대로 */
 j=await post({id:'old',uid:'user00001',op:'review',text:'고친 글',name:'가'});assert.strictEqual(JSON.parse(kv.d['f:old']).rv.find(r=>r.u==='user00001').s,5);
 j=await post({id:'old',uid:'user00001',op:'unreview'});assert.ok(j.ok&&j.film.rated===0&&!JSON.parse(kv.d['f:old']).rv.some(r=>r.u==='user00001'));
 j=await post({id:'old',uid:'user00002',op:'dislike'});assert.ok(j.ok&&j.film.no===1&&j.film.likes===2,'no가 없던 저장본에도 아니오가 기록된다');
 /* 예전 화면이 읽는 필드는 모두 그대로 있다 */for(const k of ['likes','liked','no','disliked','reviews'])assert.ok(k in j.film,k)});
test('QA484: 미리보기 얼굴색 — 로비 조명 상쇄값을 미리보기에 곱하지 않고, 썸네일도 같은 톤으로 그린다',()=>{
 assert.ok(html.includes('window.qa484PV=(r,sc,cam)=>{const v=UA.value,s0=v.clone();v.set(1,1,1);try{r.render(sc,cam)}finally{v.copy(s0)}}'));
 assert.strictEqual(html.split('qa484PV(').length-1,3,'꾸미기 미리보기 2곳 + 첫 입장 1곳');assert.ok(html.includes('try{clayObject(a);charTone(a)}catch(e){}'));
 assert.ok(html.includes('m.userData.keep||m.userData.clay'),'복제한 재질에 색 보정을 두 번 하지 않는다')});
test('QA484: 추가 화면 — 편집 창·화질·채널·상영관·선물·안내창',()=>{const more=rd('ui545/more.js'),ed=rd('ui545/editor.js');
 for(const n of ['캐릭터 꾸미기','액세서리','part-picker part-picker-inline cine-editor-options__parts'/* 12/12 칸반 79: 액세서리 = 바로가기 칩 + 부위별 묶음 */,'vc-name-field','renderPreview','save(value)'])assert.ok(ed.includes(n),n);
 assert.ok(html.includes("await import(window.UI545?'./ui545/editor.js':'./editor/editor.js')"));
 assert.ok(html.includes("const q=window.QA484Q;if(q&&q!=='auto')")&&app.includes("['auto','자동'],['high','높음'],['mid','보통'],['low','낮음']"),'화질 설정은 실제 해상도 배율에 연결');
 assert.ok(app.includes('CFG.CHANNELS.length')&&app.includes('hud.setOccupancy({[cur]:n})'),'채널 5개 · 실제 접속 인원만 표시');
 for(const n of ['U.openViewMode','일반 관람','스크린 확대','영상 전체화면','vc-zone-caption','is-idle','SCREEN','U.openClosedHall','showBoard=function','window.qa295Open=function','notice=function','vc-self-pop',"qa40Open(key)"])assert.ok(more.includes(n),n);
 assert.ok(!more.includes('(테스트)')&&!more.includes('예시 점유석'))});
test('QA484 디자인 동기화: 원본에 없는 버튼은 숨기고, 운영 창은 원본 모달로 비춘다',()=>{const more=rd('ui545/more.js');
 assert.ok(css.includes('#qa338v[id].rw .zb button:not(.pri){display:none!important}'),'획득 화면은 수집하기 하나');
 assert.ok(inv.includes('QA336.open(k,{})'),'소품 상세보기에 버리기를 넘기지 않는다');
 assert.ok(css.includes('#qa219play[id][id][id]')&&css.includes('.vc-zone-hud:not([hidden]) .vc-dock button'),'화면 위 영화관람 버튼은 퀵메뉴가 있을 때만 숨김');
 for(const n of ['ui545-proxied','en-support-head','en-support-options',"window.qa266Theater()","qa68Show=function","'outline selected'","window.qa370Snack=function",'vc-modal-row'])assert.ok(more.includes(n),n);
 assert.ok(more.includes("b.click()")&&more.includes("press('keep')")&&more.includes("press('drop')"),'저장·버리기·후원 동작은 운영 버튼을 그대로 누른다')});
test('QA484 디자인 동기화: 초대장은 전체 획득 덮개, 덮개 중에는 말풍선·버튼 줄이 겹치지 않는다',()=>{const more=rd('ui545/more.js');
 assert.ok(pan.includes('invite:true')&&pan.includes('A.invaccept({})')&&pan.includes("'수락하고 입장하기'"));
 /* 12/05(0eee1b5): 말풍선은 그리지 않는 층(31)으로 옮기고, 0번 층으로 덮어쓰지 않고 원래 레이어 마스크를 기억했다가 그대로 되돌린다(동작 검증은 qa/full-cover-ui.cjs) */assert.ok(more.includes('coverBubbleMasks.set(o,o.layers.mask);o.layers.set(31)')&&more.includes('o.layers.mask=mask'),'말풍선은 그리지 않는 층으로 옮겼다가 원래 마스크로 되돌린다');assert.ok(!more.includes('layers.set(0)'),'되돌릴 때 0번 층으로 덮어쓰면 다른 층에 있던 물체가 바뀐다');
 assert.ok(css.includes('html.ui545-cover body #ctxbar[id][id][id][id]'))});
test('QA484 디자인 동기화: 퀴즈는 공통 POV(71), 채점은 운영 함수 그대로',()=>{const more=rd('ui545/more.js'),pov=rd('ui545/pov-quiz.js');
 /* 12/12 칸반 71: 알프레도 · 자판기 · 아지트 입구 퀴즈는 공통 POV(ui545/pov-quiz.js)로 옮김 — 운영 #pn 재배치 코드는 삭제 */assert.ok(!more.includes('quiz-head'),'운영 #pn 퀴즈 재배치 코드 없음');
 for(const n of ['cine-pov-quiz__media','cine-pov-quiz__question','cine-pov-quiz__choices','cine-choice-row',"media:'pov'"])assert.ok(pov.includes(n),n);
 assert.ok(!more.includes('sample-alfredo'));assert.ok(html.includes("act:'quizans'")&&html.includes("CinePovQuiz.open({key:'quiz'"))});
test('QA484 디자인 동기화: 좌석표는 4+4 규격, 매표소는 공통 버건디 모달',()=>{
 assert.ok(css.includes('grid-template-columns:repeat(4,1fr) 9px repeat(4,1fr)')&&css.includes('width:270px!important'));
 /* 12/04: 매표소는 크림 테마가 아니라 공통 버건디 모달(.vc-booth) — 크림 전용 규칙은 없어야 함 */assert.ok(/background:(?:#542932|var\(--cine-wine,#542932\))!important/.test(css)/* G1: 같은 값의 토큰 연결(var(--cine-wine,#542932))도 인정 */&&css.includes('.vc-booth .tcw{display:grid;gap:12px;'));assert.ok(!css.includes(':has(.tcw){--modal-bg:#f5ebdf')&&!css.includes(':has(.tcw) .phd .x{color:#28171d!important}'),'매표소 크림 테마 규칙이 남아 있으면 안 됨');
 assert.ok(css.includes('.vc-order-visual,.vc-extra .gift-image,.iv-image:not(.shared-ticket-art){grid-template:minmax(0,1fr)/minmax(0,1fr)}'))});
