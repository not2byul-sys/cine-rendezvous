/* QA485: 노션 간식 표(11/29) 동기화 · 개관 기념 초콜릿 */
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const menu=()=>{const m=html.match(/const MENU=(\{vendor:[^;]*?\});/);return Function('return '+m[1].replace(/\/\*[\s\S]*?\*\//g,''))()};
test('QA485: 판매 장소별 메뉴 = 노션 파는 곳',()=>{const M=menu();
 assert.deepStrictEqual(M.shop,['glacier','rivoli','fruitc','bebert','lemon','reglisse']);
 assert.deepStrictEqual(M.ouv,['glacier','cone','bebert','rivoli','cacahuete']);
 assert.deepStrictEqual(M.cafe,['espresso','creme','vinchaud','eclair','cake','croi']);
 assert.deepStrictEqual(M.cbcafe,['allonge','chocchaud','liegeois','cake','croi']);
 assert.deepStrictEqual(M.cbwine,['wine','wwine','cheese']);assert.deepStrictEqual(M.cbsnack,['crokm'])});
test('QA485: 판매 중단·삭제 품목은 어떤 메뉴에도 없고, 판매하지 않는 4종은 게임에 없다',()=>{const all=Object.values(menu()).flat();
 for(const k of ['diabolo','latte','macaron','millef','cola','soda','tea','kir','parfait','madel','jbeurre','americano'])assert.ok(!all.includes(k),k);
 for(const n of ['트랑슈','페피토','푸스푸스','프티포'])assert.ok(!html.includes(n),n)});
test('QA485: 기존 상품 ID는 남겨 보유품을 그대로 먹을 수 있다',()=>{for(const k of ['diabolo','latte','macaron','millef','tea','kir','parfait','madel','jbeurre'])assert.ok(new RegExp('[{,]\\s*'+k+":\\['").test(html),k)});
test('QA485: 신규 2종 — 이름·3D',()=>{assert.ok(html.includes("reglisse:['🍬','감초 봉봉']")&&html.includes("cacahuete:['🥜','구운 땅콩']"));assert.ok(html.includes("k==='reglisse'")&&html.includes("k==='cacahuete'"))});
test('QA485: 개관 기념 초콜릿 — 판매와 분리, 1회 지급 기록은 계정 저장 키, 먹으면 한정판 포장지',()=>{
 assert.ok(!Object.values(menu()).flat().includes('openchoc'));
 assert.ok(html.includes("'aic.openchoc'/* QA485"),'계정 저장 키');
 assert.ok(/openchoc:\{nm:'개관 기념 초콜릿 포장지',limited:1/.test(html),'포장지 수집');
 for(const t of ['극장에 오신 것을 환영해요!','개관을 기념해\\n특별한 초콜릿을 선물로 드려요.','초콜릿을 먹고 나면\\n포장지도 수집할 수 있어요.',"'가방에 넣기'"])assert.ok(html.includes(t),t);
 assert.ok(html.includes("if(given())return;wr({t:Date.now(),st:'held'})"),'두 번 주지 않음')});
test('QA485: 초콜릿 보상 유실 방지 — held면 새 페이지에서 되돌리고, 접속 중 사라지면 gone',()=>{assert.ok(html.includes("if(o.st==='held'&&!has){holdAdd([K])")&&html.includes("o.st='gone'")&&html.includes("localStorage.getItem('aic.heldRestore')"))});
test('QA485: 모바일 상영관 — 3D 공간만 3:2로 자르고 영상은 화면 안에 원본 비율로',()=>{const more=fs.readFileSync(path.join(__dirname,'..','ui545','more.js'),'utf8');assert.ok(more.includes('C.setViewOffset(fw,H,(fw-W)/2,0,W,H)')&&more.includes('Math.round(H*1.5)')&&more.includes('Math.min(L+Wd,innerWidth)'))});
