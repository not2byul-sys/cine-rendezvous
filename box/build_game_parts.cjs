/* !! 12/25: ChatGPT 가 game_parts_1.js 에 의상(무늬 · 레트로 복장)을 직접 넣어 둠 → 이 파일을 다시 돌리면 지워짐. 돌리지 말고 game_parts_* 의 해당 줄만 고칠 것(아래 swap 에도 같은 내용을 남김) */
/* 게임 index.html 에서 버튼 창(HUD)에 필요한 함수 · 값만 글자 그대로 뽑아 box/game_parts_1~4.js 로 저장한다. 게임 파일은 읽기만 한다.
   실행: npm i --prefix /tmp/gp acorn eslint-scope && NODE_PATH=/tmp/gp/node_modules node box/build_game_parts.cjs
   바꾸는 것은 파일 경로뿐: 'media/…' 처럼 게임 폴더 기준인 글자를 '../media/…' 로. */
const fs = require('fs'), path = require('path'), acorn = require('acorn'), { analyze } = require('eslint-scope');
const root = path.join(__dirname, '..'), html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const parse = c => acorn.parse(c, { ecmaVersion: 2022, ranges: true, allowReturnOutsideFunction: true });
const lineAt = i => html.slice(0, i).split('\n').length;
const unit = (src, n, id, line) => { const code = src.slice(n.start, n.end), u = { id, line, code, names: [], free: new Set() };
  const ids = p => { if (!p) return; if (p.type === 'Identifier') u.names.push(p.name); else if (p.type === 'ObjectPattern') p.properties.forEach(q => ids(q.value || q.argument)); else if (p.type === 'ArrayPattern') p.elements.forEach(ids); else if (p.type === 'AssignmentPattern') ids(p.left) };
  if (/^(Function|Class)Declaration$/.test(n.type)) u.names.push(n.id.name); if (n.type === 'VariableDeclaration') n.declarations.forEach(d => ids(d.id));
  for (const x of code.matchAll(/window\.([A-Za-z_$][\w$]*)\s*=(?!=)/g)) u.names.push('window.' + x[1]);
  analyze(parse(code), { ecmaVersion: 2022 }).globalScope.through.forEach(r => u.free.add(r.identifier.name)); for (const x of code.matchAll(/window\.([A-Za-z_$][\w$]*)/g)) u.free.add(x[1]); return u };
const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].filter(m => !/src=/.test(m[1])).map(m => ({ id: (m[1].match(/id="([^"]+)"/) || [])[1] || 'main', src: m[2], at: m.index + m[0].indexOf('>') + 1 }));
const get = id => scripts.find(s => s.id === id && (id !== 'main' || s.src.length > 5e5));

/* 1) 스크립트 안쪽 함수 묶음에서 고를 것: [스크립트, 필요한 이름, 이름 없는 줄 중 남길 것] */
const NEST = [
  ['qa115-menu', ['window.QA115_DESC'], /^Object\.assign\(DESC/], ['qa295-gift', ['window.QA50AFF', 'window.qa295Items', 'window.qa295Has', 'window.qa295Open', 'window.giftMenu'], /^\{const _gi=giveItem/], ['qa121-wrappers', ['window.qa121Api', 'window.qa121Keep']], ['qa194-js', ['window.qa194Portrait', 'window.qa255Compose', 'window.qa255Cards', 'window.cineCardMeta'], /^\(function hook\(\)|^if\(typeof _bub/], ['qa266-donate', ['window.qa266Theater', 'window.qa266Cfg']],
  ['qa267-share', ['window.qa267Share'], null, /put\(\)|setInterval/], ['qa287-snack', '*'], ['qa305-puzzle', ['window.QA305STAR']], ['qa338-view', ['window.QA338', 'CAM', 'camOff', 'face'], /^A\.camshot=|^\{const open=A\.camshot;A\.actorPhotoCam=/], ['qa336-props', ['window.QA336']], ['qa356-spin', ['window.QA356'], /qa20Photo/], ['qa341-save', '*'],
  ['cine244-donate', '*'], ['cine-film-talk-20261221', '*'], ['cine-friend-20261221', '*'], ['npc-dialogue-steps-20261222', '*'], ['qa263-npcmenu', ['window.qa421Tell'], /^Object\.assign\(A,\{\s*actorHello|^Object\.assign\(A,\{\s*actorPhoto:|^const _cc=window\.qa194CloseCam/], ['cine-discover-20261222', ['window.cineDiscover']], ['cine222-swap', '*'], /* cine-order-queue(상단 대기창)는 12/24 19:40 쟁반(game_flow.js)으로 대신함 */ ['cine292-staff', '*'], ['qa342-lock', ['window.QA342']],
  /* 4단계 상영관: 관람 순서(소등 → 커튼 → 뉴스 → 영화) · 멈춤/이어보기 · 좌석표 · 나가기 */
  ['qa110-preshow', '*'], ['qa127-seatmap', '*'], ['qa133-cine-js', '*'], ['qa149-lock-js', '*'], ['qa157-vol-js', '*'], ['qa219-hall', [], /^A\.qa219(play|stop)=|QA234CT=|const _st=A\.qa219stop/], ['qa284-title', '*'], ['qa293-away', '*'], ['qa340-cine', '*'], ['qa371-hud', '*'], ['cine205-ytui', '*'], ['cine195-leave', '*'], ['cine183-snack', '*'], ['cine-marie-crossword', ['window.CineMarie', 'solved', 'relay', 'waiting', 'done'], /^Object\.assign\(A,\{marieHelp|^const sm=showActorMenu|^showActorMenu=function\(target\)\{const r=sm\.apply/], ['cine-club-snob', ['window.CineSnob']], ['cine194-react', '*'],
  /* 씨네필 클럽: 냉장고 · 스낵바에서 꺼내기(무료) */
  ['cine216-self', '*'] ].filter(x => x[1]);
/* 8단계: 크리스마스 점등식(로비 트리) 추출 */
NEST.push(['qa13-winter-ceremony', '*']);
/* 8단계: 경험 카드 발견 조건(정문 · 앉기 · 점등식 · 바닥 카드 · 휴지통). 열 번째 티켓(API.buyTicket) · 상영 중 에스키모(startEat)는 다른 작업이 맡아 뺌 */
NEST.find(x => x[0] === 'cine-discover-20261222')[2] = /^const hookDoor|^hookDoor\(\)|^const SEED|^const seatOk|^const seatPlace|^const seatCard|^try\{const os=sit|^setInterval\(\(\)=>\{try\{if\(window\.QA_TREE_ON|^\(function\(\)\{const K='aic\.tarot'|^try\{const oa=askTrash/;
/* 2) 최상위에서 고를 것과, 따라가지 않을 것(game_bridge.js 가 대신 준다) */
NEST.push(['qa406-dice', '*']); /* 12/25 09:10 서인님 「처음 입장할 때 나오는 캐릭터 선택 화면이 없네」 */
const WANT = ['RAND_FILMS', 'openPanel', 'qa24Enter', 'punchHere', 'showPunch', 'openCine', 'closeCine', 'syncCine', 'playFilm', 'setFull', 'onEnded', 'ytScript', 'qa17NoTicket', 'qa117Ord', 'qa363Stow', 'beep', 'bkHTML', 'tcHTML', 'tc3', 'hallSC', 'qa20Ctx', 'QA20', 'startEat', 'eatTick', 'carryPose', 'setCarry', 'refreshMe', 'itemMesh', 'qa100Tick', 'qa100Tag', 'eatLeft', 'QA341_EAT', 'QA88_N', 'showActorMenu', 'actorMenuTick', 'cinePlaceNpcPopover', 'npcCard', 'dismissActor', 'sayB', 'say', 'sayX', 'mk', 'qa40Open', 'qa66Save', 'qa40MyLook', 'softenObject', 'clayObject', 'BGM', 'CinemaAudio', 'CFG', 'CONFIG', 'hallCfg', 'listS', 'nowS', 'nowFilm', 'filmBoardInfo', 'filmInfoId', 'CLOSEDH', 'IT', 'isFlower', 'QA68', 'qa68List', 'qa68Persist', 'qa68Blob', 'qa68Download', 'qa68Show', 'qa20Photo', 'qa277Intro', 'esc', 'LUC', 'lucide', 'objectParticle', 'store', 'toast', 'AdService', 'cineVisitorNo', 'CHARINFO', 'sitLegPose', 'dayStart', 'MENU', 'SNACK_LIMIT_MSG', 'snackRoom', 'snackPurchaseGuard', 'QUIZ', 'QUIZ_LEVELS', 'nextQuiz', 'todayQ', 'dayKey', 'invCard'];
WANT.push('askTrash'); /* 8단계: 휴지통(D13) */
const STOP = new Set(['place', 'HALLN', 'SCW', 'SCH', 'rs', 'standUp', 'sit', 'exitHall', 'EXIT', 'pickSeat', 'releaseSeatCamera', 'drawScreens', 'seatedHall', 'QA85_CINE', 'CUSE', 'FOVT', 'C_FOV0', 'targetY', 'camYaw', 'yawV', 'snapCam', 'enterHall', 'paintSeats', 'S', 'R', 'C', 'me', 'NPCS', 'INTER', 'AVATAR_HITS', 'A', 'PANELS', 'API', 'TK', 'refTK', 'HELD', 'ORD', 'nameTag', 'walkTo', 'hudUpd', 'curZone', 'ACTOR_SESSION', 'holdAdd', 'EAT', 'camDistT', 'camPitchT', 'space', 'curSp', 'curSc', 'CINE_DONE', 'SPOTS', 'LAYI', 'npcLook', 'QA115_OFF', '$', 'BUFF', 'EMG', 'walkToSpot']);
const main = get('main'), top = []; for (const s of [get('config'), main, get('qa40-avatar-picker')]) for (const n of parse(s.src).body) top.push(unit(s.src, n, s.id, lineAt(s.at + n.start)));
const decl = new Map(); top.forEach(u => u.names.forEach(k => decl.set(k, u)));
const queue = [...WANT], nested = [];
for (const [id, want, keep, drop] of NEST) { const s = get(id); if (!s) throw new Error('스크립트 없음: ' + id); if (want === '*') { if (id === 'qa13-winter-ceremony') s.src = s.src.slice(0, s.src.indexOf('document.fonts.ready.then')); /* 점등식 부분만(뒤는 게임 입장 · 눈 쌓임) */ const whole = unit(s.src, { type: 'x', start: 0, end: s.src.length }, id, lineAt(s.at)); whole.free.forEach(f => queue.push(f)); nested.push({ id, line: whole.line, code: s.src.trim() }); continue }
  const call = parse(s.src).body.find(n => n.type === 'ExpressionStatement' && n.expression.type === 'CallExpression'); let body = call.expression.callee.body.body; if (body.length === 1 && body[0].type === 'TryStatement') body = body[0].block.body;
  const us = body.map(n => unit(s.src, n, id, lineAt(s.at + n.start))), by = new Map(); us.forEach(u => u.names.forEach(k => { if (!by.has(k)) by.set(k, u) }));
  const inc = new Set(), q = [...want]; us.forEach(u => { if (keep && keep.test(u.code)) { inc.add(u); u.free.forEach(f => q.push(f)) } });
  while (q.length) { const u = by.get(q.shift()); if (!u || inc.has(u)) continue; inc.add(u); u.free.forEach(f => q.push(f)) }
  const pick = us.filter(u => inc.has(u) && !(drop && !u.names.length && drop.test(u.code))); pick.forEach(u => u.free.forEach(f => { if (!by.has(f)) queue.push(f) })); nested.push({ id, line: lineAt(s.at), code: '(function(){\n' + pick.map(u => u.code).join('\n') + '\n})();' }) }
const inc = new Set(); while (queue.length) { const n = queue.shift(); if (STOP.has(n)) continue; const u = decl.get(n); if (!u || inc.has(u)) continue; inc.add(u); u.free.forEach(f => queue.push(f)) }
/* 인물 · 옷 표에 나중에 내용을 더하는 줄(이름 없는 문장)도 함께 */
const ACTORA = /^Object\.assign\(A,\{[\s\S]*\bactor(Hint|Bye|Praise|Wave|Clap)\b/; for (const u of top) if (u.names.every(n => n.startsWith('window.')) && ACTORA.test(u.code) && !inc.has(u)) { inc.add(u); u.free.forEach(f => queue.push(f)) }
const TABLE = /(Object\.assign\((LOOK|CHARINFO|CHAR)\b|\b(LOOK|CHARINFO)\[[^\]]+\]\s*=(?!=)|\bLOOK10\.push\(|^QA381P[.[])/; for (const u of top) if (!u.names.length && TABLE.test(u.code) && !inc.has(u)) { inc.add(u); u.free.forEach(f => queue.push(f)) }
while (queue.length) { const n = queue.shift(); if (STOP.has(n)) continue; const u = decl.get(n); if (!u || inc.has(u)) continue; inc.add(u); u.free.forEach(f => queue.push(f)) }
for (const id of ['cine-marie-crossword', 'cine-club-snob']) { const s = get(id), nm = s.src.match(/const NM='[^']+'/)[0], q = [...s.src.matchAll(/^\s*(?:CHARINFO|LOOK)\[NM\]=.*;$/gm)].map(m => m[0].trim()); nested.push({ id, line: lineAt(s.at), code: '{' + nm + ';\n' + q.join('\n') + '}' }) }
{ const s = get('qa167-scene'), m = s.src.match(/PAR=\[/), c = s.src.slice(m.index + 4); let d = 0, i = 0; do { if (c[i] === '[') d++; if (c[i] === ']') d--; i++ } while (d); const names = s.src.match(/\['장','미셸'[^\]]*\]/)[0], lines = [...c.slice(0, i).matchAll(/lines:\[('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g)].map(x => x[1]);
  nested.push({ id: 'qa167-scene', line: lineAt(s.at), code: '[' + lines.join(',') + '].forEach((t,i)=>{const n=' + names + '[i];if(n&&!CHARINFO[n])CHARINFO[n]=t});' }); console.log('파리 사람 소개', lines.length) }
/* 3) 큰 Object.assign(A,{…}) 표에서 이름으로 항목만 글자 그대로 뽑음(표 전체는 상영관 · 주문 등 딸린 것이 많아 통째로는 안 가져옴) */
const APROPS = ['qa341stop', 'obuy', 'cstand', 'exithall', 'csnd', 'cfull', 'ctxbooth', 'quizans', 'quizretry', 'invaccept', 'quiz', 'invite', 'qa71cross'];
const walk = (n, f) => { if (!n || typeof n.type !== 'string') return; f(n); for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(x => walk(x, f)); else if (v && typeof v.type === 'string') walk(v, f) } };
walk({ type: 'Program', body: parse(main.src).body }, c => { if (c.type !== 'CallExpression' || !(c.callee.type === 'MemberExpression' && c.callee.object.name === 'Object' && c.callee.property.name === 'assign' && c.arguments[0] && ['A', 'PANELS'].includes(c.arguments[0].name) && c.arguments[1] && c.arguments[1].type === 'ObjectExpression')) return;
  for (const pr of c.arguments[1].properties) { const k = pr.key && (pr.key.name || pr.key.value); if (!APROPS.includes(k)) continue; const code = 'Object.assign(' + c.arguments[0].name + ',{' + main.src.slice(pr.start, pr.end) + '});'; const u = { id: 'main', line: lineAt(main.at + pr.start), code, names: [], free: new Set() }; analyze(parse(code), { ecmaVersion: 2022 }).globalScope.through.forEach(r => u.free.add(r.identifier.name)); top.push(u); inc.add(u); u.free.forEach(f => queue.push(f)); } });
while (queue.length) { const n = queue.shift(); if (STOP.has(n)) continue; const u = decl.get(n); if (!u || inc.has(u)) continue; inc.add(u); u.free.forEach(f => queue.push(f)) }
/* 4) const 객체({…})에서 이름으로 항목(메서드)만 글자 그대로 뽑아 box 쪽 같은 이름 객체에 붙임 */
const GRAFT = { PANELS: ['booth'], API: ['buyTicket', 'punch'], A: ['buy', 'enter'] };
walk({ type: 'Program', body: parse(main.src).body }, c => { if (c.type !== 'VariableDeclarator' || !c.id || !GRAFT[c.id.name] || !c.init || c.init.type !== 'ObjectExpression') return;
  for (const pr of c.init.properties) { const k = pr.key && (pr.key.name || pr.key.value); if (!GRAFT[c.id.name].includes(k)) continue; const code = c.id.name + '.' + k + '=({' + main.src.slice(pr.start, pr.end) + '}).' + k + ';'; const u = { id: 'main', line: lineAt(main.at + pr.start), code, names: [], free: new Set() }; analyze(parse(code), { ecmaVersion: 2022 }).globalScope.through.forEach(r => u.free.add(r.identifier.name)); top.push(u); inc.add(u); u.free.forEach(f => queue.push(f)); } });
while (queue.length) { const n = queue.shift(); if (STOP.has(n)) continue; const u = decl.get(n); if (!u || inc.has(u)) continue; inc.add(u); u.free.forEach(f => queue.push(f)) }
/* 4-2) 상영관 검표원 응대(guide: 티켓 있으면 「입장하시겠어요?」 + 팝오버, 없으면 안내) — 게임 상영관 빌드 안에 있어 통째로는 못 가져오고 그 함수 본문만 글자 그대로 뽑아 STAFF[id] 기준으로 감쌈 */
walk({ type: 'Program', body: parse(main.src).body }, c => { if (c.type !== 'VariableDeclarator' || !c.id || c.id.name !== 'guide' || !c.init || c.init.type !== 'ArrowFunctionExpression') return;
  const code = 'window.__guide198=window.__guide198||{};[1,2].forEach(id=>{window.__guide198[id]=()=>{const st=STAFF[id];if(!st)return;const ' + main.src.slice(c.start, c.end) + ';guide()}});'; const u = { id: 'main', line: lineAt(main.at + c.start), code, names: [], free: new Set() }; analyze(parse(code), { ecmaVersion: 2022 }).globalScope.through.forEach(r => u.free.add(r.identifier.name)); top.push(u); inc.add(u); u.free.forEach(f => queue.push(f)); });
while (queue.length) { const n = queue.shift(); if (STOP.has(n)) continue; const u = decl.get(n); if (!u || inc.has(u)) continue; inc.add(u); u.free.forEach(f => queue.push(f)) }
/* 4-3) 상영관 안내원 자닌(손전등 · 간식 바구니를 들고 내 자리로 와서 판매): qa219-hall 스크립트 맨 바깥의 두 묶음 — 상영관 간식 구매 래퍼(A.obuy ouv)와 안내원 부르기(A.usherCall · A.qa230buy) */
{ const s = get('qa219-hall'); const call = parse(s.src).body.find(n => n.type === 'ExpressionStatement' && n.expression.type === 'CallExpression'); for (const n of call.expression.callee.body.body) { const code = s.src.slice(n.start, n.end); if (!(code.startsWith('(function(){const _ob=A.obuy;') || code.startsWith('(function(){const legs=(u,ph)=>'))) continue;
  const u = { id: 'qa219-hall', line: lineAt(s.at + n.start), code, names: [], free: new Set() }; analyze(parse(code), { ecmaVersion: 2022 }).globalScope.through.forEach(r => u.free.add(r.identifier.name)); top.push(u); inc.add(u); u.free.forEach(f => queue.push(f)); } }
while (queue.length) { const n = queue.shift(); if (STOP.has(n)) continue; const u = decl.get(n); if (!u || inc.has(u)) continue; inc.add(u); u.free.forEach(f => queue.push(f)) }
/* 5) 이름 없는 줄 중 영화 재생에 필요한 것: 유튜브 불러오기 · 영화 보기/소리/크게 보기 버튼 */
const CINE = /^(\$\('(watch|snd|cyt|full)'\)\.onclick=|ytScript\.src=|document\.head\.appendChild\(ytScript\)|window\.onYouTubeIframeAPIReady=|\$\('ext'\)\.onclick=|document\.addEventListener\('fullscreenchange')/; for (const u of top) if (CINE.test(u.code) && !inc.has(u)) { inc.add(u); u.free.forEach(f => queue.push(f)) }
while (queue.length) { const n = queue.shift(); if (STOP.has(n)) continue; const u = decl.get(n); if (!u || inc.has(u)) continue; inc.add(u); u.free.forEach(f => queue.push(f)) }
const L = [...top.filter(u => inc.has(u)), ...nested].sort((a, b) => a.line - b.line);
/* 12/24 04:02 서인님: 소문 · 힌트를 수첩에 적기와 「~ 수첩에 적었어요」 알림은 이번 버전에서 뺌(대사는 그대로) */
const NOMEMO = /if\(L\.kind==='소문'\|\|L\.kind==='힌트'\)\{try\{[\s\S]*?\}catch\(e\)\{\}\}/;
const NOMEMO2 = /try\{const M=J\('aic\.memos',\[\]\)[^\n]*?에게 들은 힌트를 수첩에 적었어요'\),1200\)\}\}catch\(e\)\{\}/; /* 「비밀 이야기 있어?」 대답 */
const fix = c => c.replace(NOMEMO, '').replace(NOMEMO2, '').replace(/(['"`(])(\.\/)?(qa95_assets|assets|media|ui545|editor|vendor|qa-assets)\//g, '$1../$3/')
  /* 회색 공간의 상영관은 휴대폰에서도 8줄 × 8석(배치 목록 그대로)이라 좌석표도 8 × 8 로 맞춤 */
  .replace("((typeof QA386M!=='undefined'&&QA386M)?'IJ':'')", "''").replace("SEATS_PER_SIDE=(typeof QA386M!=='undefined'&&QA386M)?3:4", 'SEATS_PER_SIDE=4');
/* 12/24 12:13 서인님: 회색 공간 1관 상영작 = 하멜른의 피리 부는 사나이(유튜브, 실제 5211초) → 12/24 22:10 러브 어페어(실제 5198초), 하멜른은 2관으로. 상영 전 「랑데뷰 뉴스」(제목 카드 · 영상)는 뺌 */
const swap = (list => { const hit = list.map(() => 0); return { run: c => list.reduce((x, [from, to], i) => x.replace(from, () => { hit[i]++; return to }), c), check: () => hit.forEach((n, i) => { if (n !== 1) throw new Error('바꿀 곳 ' + i + ' = ' + n + '곳(1곳이어야 함)') }) } })([
  [/\/\* 12\/04: 앨리스의 저녁 최종편집본[^\n]*?\*\/\{id:'alice-dinner-20261204',[^\n]*?license:'제작자 제공 파일'\}/, "{id:'CYqOYzvmDjU',title:'러브 어페어',dir:'Love Affair · 1939',credit:'Leo McCarey',dur:5198,auto:true,color:'#d8b48c',syn:'대서양 횡단 여객선에서 사랑에 빠진 프랑스 남자와 미국 가수가 6개월 뒤 재회를 약속한다. 훗날 〈어페어 투 리멤버〉로 다시 만들어진 로맨스의 원작이다.',source:'YouTube · Film Masters TV',license:'유튜브 공개 영상(임베드)'}"],
  /* 12/24 13:08 · 22:10 서인님: 2관 하멜른(원래 1관) · 3관 로열 웨딩 · 4관 소공녀 · 5관 샤레이드 */
  [/\{id:'r4_aMhM6w74',[^\n]*?license:'제작자 공개 영상\(임베드\)'\}\]\},/, "{id:'ENPBNSDsCeU',title:'하멜른의 피리 부는 사나이',dir:'The Pied Piper of Hamelin · 1957',credit:'Bretaigne Windust',dur:5211,auto:true,color:'#9fd8c9',syn:'원작 동화를 해피엔딩으로 바꾼 아기자기한 컬러 뮤지컬.',source:'YouTube · YouLook Film Hits',license:'유튜브 공개 영상(임베드)'}]},\n  {id:3,name:'3관',genre:'',hue:300,films:[{id:'Isi_bUuHiLI',title:'로열 웨딩',dir:'Royal Wedding · 1951',credit:'Stanley Donen',dur:5556,auto:true,color:'#e8a0c4',syn:'영국 왕실 결혼식을 앞두고 런던으로 떠난 남매 댄서에게 예기치 않은 사랑이 찾아온다. 프레드 아스테어가 벽과 천장 위에서 추는 명장면으로 유명하다.',source:'YouTube · Classic Movie Haven',license:'유튜브 공개 영상(임베드)'}]},\n  {id:4,name:'4관',genre:'',hue:30,films:[{id:'WtqETOgYx7Q',title:'소공녀',dir:'The Little Princess · 1939',credit:'Walter Lang',dur:5566,auto:true,color:'#e0b06a',syn:'아버지가 전쟁터로 떠난 뒤 하루아침에 빈털터리가 된 세라가 기숙학교에서 버티는 이야기다. 따뜻한 색감의 테크니컬러와 훈훈한 결말이 매력적인 셜리 템플 주연작이다.',source:'YouTube · Global Well-Being',license:'유튜브 공개 영상(임베드)'}]},\n  {id:5,name:'5관',genre:'',hue:210,films:[{id:'VhGNhwOtbVs',title:'샤레이드',dir:'Charade · 1963',credit:'Stanley Donen',dur:6785,auto:true,color:'#8fb0d8',syn:'파리로 돌아온 레지나는 남편의 죽음과 사라진 거액의 비밀에 휘말린다. 정체를 알 수 없는 매력적인 남자와 쫓고 쫓기는 경쾌한 서스펜스 로맨스다.',source:'YouTube · Cult Cinema Classics',license:'유튜브 공개 영상(임베드)'}]},"],
  /* 12/24 19:40 서인님: 매표소 팝오버는 「티켓 구매하기」 하나 · 검표원 버튼은 game_flow.js(맥스 = 2 · 3 · 4관 입장 + 구매) */
  [/bt\('actorBuyH1','','1관 티켓 구매하기'\)\+bt\('actorTT','','상영표 보기'\)/, "bt('boxBuy','','티켓 구매하기')"],
  ["(u_.ticketHall&&typeof TK!=='undefined'&&TK.some(k=>k.hall===u_.ticketHall&&k.end>nowS())?bt('actorTicket','','입장하기')", "(u_.ticketHall?boxStaffBtns(u_,bt)"],
  ["?bt('actorBye','',u_.ticketHall?'괜찮아요':'닫기')", "?(u_.boothStaff?'':bt('actorBye','',u_.ticketHall?'괜찮아요':'닫기'))"],
  /* 쟁반에서 집은 메뉴의 액션 버튼 */
  ["if(window.QA_TREE_ON||window.QA304ON){add(", "if(window.boxCtx&&boxCtx(add)){}else if(window.QA_TREE_ON||window.QA304ON){add("],
  /* 잠시멈춤 알림에서 X(또는 바깥 · Esc) = 그대로 이어서 재생 */
  ["m.open({notice:true,title:'영화를 잠시 멈출까요?',", "m.open({notice:true,onClose:r=>{if(/^(close|escape|backdrop)$/.test(r)&&window.QA421P)try{A.qa219play()}catch(e){}},title:'영화를 잠시 멈출까요?',"],
  ["H1:'1관',H2:'2관'}[curZone(me)]", "H1:'1관',H2:'2관',H3:'3관',H4:'4관',H5:'5관'}[curZone(me)]"],
  /* 박스는 로비 → 2층이 멀어 15초 안에 못 갈 수 있음: 도착 확인을 5분까지 */
  ['else if(performance.now()-t0>15000)clearInterval(iv)', 'else if(performance.now()-t0>300000)clearInterval(iv)'],
  /* 계단 앞뒤에서 걷기가 잠깐 끊겨도 취소로 보지 않음(10초 넘게 멈춰 있을 때만 취소) */
  ['else if(idle&&!near&&performance.now()-t0>800){clearInterval(iv)}', 'else if(idle&&!near&&performance.now()-t0>800){if(++go.n>66)clearInterval(iv)}'],
  ['walkTo(me,pt.x,pt.z,pt.zone,{after:fire});const t0=', 'walkTo(me,pt.x,pt.z,pt.zone,{after:fire});go.n=0;const t0='],
  /* 2관 티켓을 사면 옮겨 선 맥스 앞으로 걸어감(원래 값은 게임 좌표) */
  ["hid===1?{x:-1.8,z:BF+2.1,zone:'L0'}:{x:-1.6,z:LB+1.4,zone:'L1'}", "hid<3?{x:st.position.x,z:st.position.z+1.1,zone:'L0'}:{x:st.position.x+1.1,z:st.position.z+.5,zone:'L1'}"],
  /* 12/24 13:25 서인님: 리액션은 3개만(👍 👏 ❤️), 간식 말풍선은 검정 대신 다른 말풍선과 같은 흰색 */
  [/const EM=\['🔥','👍'[^\n]*?'🥸'\]/, "const EM=['👍','👏','❤️']"],
  ["try{sp.userData.dom&&sp.userData.dom.classList.add('cine-speech--snack')}catch(e){}", ''],
  /* 12/24 12:55 한글 자막: 자막을 켠 채 시작(언어는 game_hall.js 가 한국어로 바꿈) */
  ['playsinline:1,start:off,', "playsinline:1,start:off,cc_load_policy:1,cc_lang_pref:'ko',hl:'ko',"],
  /* 12/24 22:10 검표원 한 명이 여러 관을 맡음(올드 톰 1 · 2관, 맥스 3 · 4 · 5관) · 맥스 소개글의 관 번호 */
  ['!TK.some(k=>k.hall===hid&&k.end>t)})()', '!TK.some(k=>STAFF[k.hall]===target&&k.end>t)})()'],
  ['지금은 이 극장 2관의 문을', '지금은 이 극장 2층 상영관의 문을'], ['모시며 2관 문 앞을', '모시며 2층 상영관 문 앞을'],
  ['CLOSEDH=new Set([2])', 'CLOSEDH=new Set()'],
  ['const P=get();if(!P.intros.length)return;', 'const P={intros:[]};'],
  /* 12/25 09:18 서인님 「90년대 영화들은 너무 요즘 같아 · 모두 제외」: 1990년 이후 33편은 NPC가 좋아하는 영화 · 카드 · 무작위 닉네임에서 뺌(목록 순번 = 포스터 파일 번호라 목록 자체는 그대로) */
  /* 12/25 10:12 서인님 「좋아하는 이유 빈칸 고치기」: 이유를 묻지 않고 바로 「저도 좋아해요」를 눌러도 이유를 채움(콘솔이 쓰는 영화별 문장 film_reasons.json 이 있으면 그것을 먼저) · 카드 앞면 「추천」 칸에 사람 이름 */
  ["why=st.why||'';", "why=st.why||(st.why=reason(f));"],
  ["U.inv.overlay({kind:'card',film:1,title:t,n:t,src}", "U.inv.overlay({kind:'card',film:1,title:t,n:t,src,from}"],
  ["const reason=f=>{const [t,y,c,o,ch]=f,", "const reason=f=>{const own=window.boxFilmWhy&&boxFilmWhy[f[0]];if(own&&own.length)return pick(own);const [t,y,c,o,ch]=f,"],
  /* 12/25 09:48 · 10:12 서인님: 버튼을 누른 순간의 장면 = 카드 그림(pov.js 가 boxDiscArt 에 넣어 줌) */
  ["qa255Compose(d[1],blank(),0,'',null,{pre:'D'", "qa255Compose(d[1],(window.boxDiscArt&&boxDiscArt[d[0]])||blank(),0,'',null,{pre:'D'"],
  ['return FILMS[h%FILMS.length]}', 'const O=FILMS.filter(f=>f[1]<1990);return O[h%O.length]}'],
  ["filter(x=>x&&x.n&&typeof x.src==='string')", "filter(x=>x&&x.n&&typeof x.src==='string'&&!FILMS.some(f=>f[0]===x.n&&f[1]>=1990))"],
  ["map(x=>{const [t0,y]=x.split('|')", "filter(x=>+x.split('|')[1]<1990).map(x=>{const [t0,y]=x.split('|')"],
  ["if(window.qa284Title)await qa284Title(box,()=>my===RUN,{title:'랑데뷰 뉴스',sub:'Paris · 1965'});if(my!==RUN)return;", '']]);
/* 게임에서 ui545 파일들이 끼어드는 줄 번호로 나눔(불러오는 순서 유지) */
const cutLine = f => lineAt(html.indexOf(f)), cuts = [cutLine('src="ui545/pattern-dialog.js"'), cutLine('src="ui545/overlay-pattern.js"'), cutLine('src="ui545/app.js"'), Infinity]; let from = 0;
cuts.forEach((to, i) => { const part = L.filter(u => u.line >= from && u.line < to); from = to; const f = 'game_parts_' + (i + 1) + '.js';
  fs.writeFileSync(path.join(__dirname, f), '/* 자동 생성 — box/build_game_parts.cjs 가 게임 index.html 에서 그대로 뽑음. 직접 고치지 않는다 */\n' + part.map(u => swap.run(fix(u.code))).join('\n') + '\n'); console.log(f, part.length + '개', part.map(u => u.id + ':' + u.line).filter((x, k, a) => !/^main|^qa40/.test(x)).join(' ')) });
swap.check(); console.log('최상위', inc.size); if (process.argv[2]) { const def = new Set([...inc].flatMap(u => u.names)); console.log([...inc].filter(u => u.id === 'main').map(u => u.line + ' ' + u.names.join(',').slice(0, 40) + ' ' + u.code.length).join('\n')) }
