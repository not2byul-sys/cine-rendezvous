/* QA485: 노션 간식 표(11/29) 동기화 · 첫 방문 기념 초콜릿 */
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const menu=()=>{const m=html.match(/const MENU=(\{vendor:[^;]*?\});/);return Function('return '+m[1].replace(/\/\*[\s\S]*?\*\//g,''))()};
test('QA485: 판매 장소별 메뉴 = 노션 파는 곳',()=>{const M=menu();
 assert.deepStrictEqual(M.shop,['glacier','rivoli','fruitc','bebert','lemon','reglisse','sucette']);
 assert.deepStrictEqual(M.ouv,['glacier','cone','bebert','rivoli','cacahuete']);
 assert.deepStrictEqual(M.cafe,['espresso','creme','vinchaud','eclair','cake','croi']);
 assert.deepStrictEqual(M.cbcafe,['allonge','chocchaud','liegeois','cake','croi']);
 assert.deepStrictEqual(M.cbwine,['wine','wwine','cheese']);assert.deepStrictEqual(M.cbsnack,['crokm'])});
test('QA485: 판매 중단·삭제 품목은 어떤 메뉴에도 없고, 판매하지 않는 4종은 게임에 없다',()=>{const all=Object.values(menu()).flat();
 for(const k of ['diabolo','latte','macaron','millef','cola','soda','tea','kir','parfait','madel','jbeurre','americano'])assert.ok(!all.includes(k),k);
 for(const n of ['트랑슈','페피토','푸스푸스','프티포'])assert.ok(!html.includes(n),n)});
test('QA485: 기존 상품 ID는 남겨 보유품을 그대로 먹을 수 있다',()=>{for(const k of ['diabolo','latte','macaron','millef','tea','kir','parfait','madel','jbeurre'])assert.ok(new RegExp('[{,]\\s*'+k+":\\['").test(html),k)});
test('QA485: 신규 2종 — 이름·3D',()=>{assert.ok(html.includes("reglisse:['🍬','감초 봉봉']")&&html.includes("cacahuete:['🥜','구운 땅콩']"));assert.ok(html.includes("k==='reglisse'")&&html.includes("k==='cacahuete'"))});
test('QA485: 첫 방문 기념 초콜릿 — 판매와 분리, 1회 지급 기록은 계정 저장 키, 먹으면 빈 틴케이스',()=>{
 assert.ok(!Object.values(menu()).flat().includes('openchoc'));
 assert.ok(html.includes("'aic.openchoc'/* QA485"),'계정 저장 키');
 assert.ok(/openchoc:\{nm:'첫 방문 기념 초콜릿 틴케이스',limited:1/.test(html),'틴케이스 수집');
 assert.ok(html.includes("ASSET+'opening-chocolate.png'")&&html.includes("ASSET+'opening-chocolate-empty.png'"));
 for(const f of ['opening-chocolate.png','opening-chocolate-empty.png'])assert.ok(fs.existsSync(path.join(__dirname,'..','qa95_assets','snack',f)),f);
 assert.ok(html.includes("wr({t:Date.now(),st:'held',unread:true})"),'두 번 주지 않음')});
test('V5.45 온보딩: 확정 코드 그대로 · 데모 메뉴 없음 · 게임 연결',()=>{const ob=fs.readFileSync(path.join(__dirname,'..','ui545','onboarding.js'),'utf8'),oc=fs.readFileSync(path.join(__dirname,'..','ui545','onboarding.css'),'utf8');
 for(const t of ['씨네 랑데부에 오신 것을 환영해요!','개관을 기념해<br>특별한 초콜릿을 선물로 드려요.','초콜릿을 먹고 나면<br>케이스도 수집할 수 있어요.','소중한 추억을 간직해요','나중에 할게요','저장하고 시작하기'])assert.ok(ob.includes(t),t);
 assert.ok(!ob.includes('data-mode')&&!oc.includes('.preview{'),'상태 전환 메뉴 제외');
 assert.ok(oc.includes('.vc-onboard .claim{min-width:170px;margin-top:24px;border-radius:24px}'));
 assert.ok(html.includes('<script src="ui545/onboarding.js"></script>'));
 assert.ok(html.includes("if(given()&&(acct()||window.UI545))"),'등록자는 초콜릿을 받은 뒤엔 온보딩 없음');
 assert.ok(html.includes("if(reg)new MutationObserver"),'등록자는 선물 단계만');
 const inv=fs.readFileSync(path.join(__dirname,'..','ui545','inv.js'),'utf8');assert.ok(inv.includes("if(id==='notebook'&&!noteOn()){b.disabled=true"),'미등록 수첩 비활성화')});
test('QA485: 초콜릿 보상 유실 방지 — held면 새 페이지에서 되돌리고, 접속 중 사라지면 gone',()=>{assert.ok(html.includes("if(o.st==='held'&&!has){const blank=!HELD.length||QA115_OFF")&&html.includes("o.st='gone'")&&html.includes("localStorage.getItem('aic.heldRestore')"))});
test('QA485: 모바일 상영관 — 3D 공간만 3:2로 자르고 영상은 화면 안에 원본 비율로',()=>{const more=fs.readFileSync(path.join(__dirname,'..','ui545','more.js'),'utf8');assert.ok(more.includes('C.setViewOffset(fw,H,(fw-W)/2,0,W,H)')&&more.includes('Math.round(H*1.5)')&&more.includes('Math.min(L+Wd,innerWidth)'))});

test('First-visit gift: non-blocking, auto-store without equipping, existing bag and detail',()=>{
 assert.ok(html.includes("if(window.UI545&&UI545.inv){if(!given()){give();giftNotice()}"));
 assert.ok(html.includes("QA88_N=HELD.length;QA115_OFF=blank"));
 /* 12/11 서인님 지시: 환영 Overlay 를 먼저, 닫힌 뒤에 가방(Overlay 뒤로 가방 모달이 비치지 않게) */assert.ok(html.includes("const openBag=()=>{try{U.inv.open('bag','snack')}catch(x){}};const item=U.inv.data.snack().find(x=>x.k===K);if(item)U.inv.overlay(item,{reward:true,welcome:true,"));assert.ok(html.includes("buttons:[['확인',null,true]],onClose:openBag});else openBag()"));assert.ok(!html.includes("U.inv.open('bag','snack');const item="))/* 20 G4: 첫 상세 = Figma Welcome gift 1711:14387 Overlay(기존 가방 열기 유지) */;
 assert.ok(/U\.inv\.overlay\(item,\{reward:true,welcome:true,[^}]*buttons:\[\['확인',null,true\]\],onClose:openBag\}\)/.test(html));
 assert.ok(html.includes("document.body.classList.add('vc-first-gift-unread')"));
 const css=fs.readFileSync(path.join(__dirname,'..','ui545','app.css'),'utf8');
 assert.ok(css.includes('#vc-first-gift')&&css.includes('background:#f0d5d6'));
});
test('Tree cancellation: context action, gradual fade, cleanup for both spaces',()=>{
 assert.ok(html.includes("add('qa13stop','중단하기'"));
 assert.ok(html.includes("function fadeTree()")&&html.includes('if(u>=1)finish(true)'));
 assert.ok(html.includes('window.qa304Stop=')&&html.includes('if(u>=1)endPerf()'));
 assert.ok(html.includes('QA_TREE_STOPPING=false')&&html.includes('QA15EventAudio.stop()'));
});
