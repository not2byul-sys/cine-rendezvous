'use strict';
/* 12/05 계정 저장·복원 보강 회귀 검사 (사용자 지시 · 운영 배포 전 리뷰 5건) */
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const app = fs.readFileSync(path.join(__dirname, '../ui545/app.js'), 'utf8');
const proto = fs.readFileSync(path.join(__dirname, '../ui545/proto.js'), 'utf8');

test('변경 감지는 길이가 같은 값의 수정도 다르게 본다', () => {
  const hv = html.match(/const hv=s=>\{[^\n]+?return h\};/);
  const sig = html.match(/const sigOf=\(\)=>\{[^\n]+?return g\};/);
  assert.ok(hv && sig, '변경 감지 함수가 있어야 함');
  const store = { 'aic.nick': '"서인"' };
  const ctx = { KEYS: ['aic.nick'], HELD: [], localStorage: { getItem: k => store[k] ?? null }, Math };
  vm.createContext(ctx); vm.runInContext(hv[0] + sig[0] + ';this.sigOf=sigOf', ctx);
  const a = ctx.sigOf(); store['aic.nick'] = '"이본"'; const b = ctx.sigOf();
  assert.notStrictEqual(a, b);
  store['aic.nick'] = '"서인"'; assert.strictEqual(ctx.sigOf(), a);
});

test('다른 계정을 불러올 때 이전 기록을 지우고, 전환 중에는 저장을 보내지 않는다', () => {
  assert.match(html, /switching=true;[^\n]*KEYS\.forEach\(k=>\{try\{localStorage\.removeItem\(k\)\}catch\(e\)\{\}\}\);Object\.entries\(r\.data\|\|\{\}\)/);
  assert.match(html, /else localStorage\.removeItem\('aic\.heldRestore'\)/);
  assert.match(html, /if\(!a\|\|busy\|\|switching\)return null/);
  assert.match(html, /addEventListener\('pagehide',\(\)=>\{const a=acct\(\);if\(!a\|\|switching\|\|/);
});

test('서버 등록 실패는 대기 상태로 남기고 이후 저장 때 등록을 다시 시도한다', () => {
  assert.match(html, /const retry=op==='save'&&pending\(\);if\(retry\)op='create'/);
  assert.match(html, /서버에 닿지 않아도 가방은 열어 줌 \*\/setPending\(true\)/);
  assert.match(html, /서버에 닿지 않아도 이 브라우저에는 저장 \*\/try\{localStorage\.setItem\('aic\.acctPending','1'\)/);
  assert.match(html, /op==='save'&&r\.error==='none'\)setPending\(true\)/);
  assert.match(html, /op:pending\(\)\?'create':'save'/);
  assert.match(app, /이 기기에만 저장 중/);
});

test('선물 알림을 놓치고 가방을 직접 열어도 등록 안내를 예약한다', () => {
  assert.match(html, /if\(rd\(\)\?\.unread\)try\{window\.UI545&&UI545\.inv&&UI545\.inv\.armGiftRegistration&&UI545\.inv\.armGiftRegistration\(\)\}catch\(x\)\{\}markRead\(\)/);
});

test('HUD 동기화는 같은 값을 다시 쓰지 않는다', () => {
  assert.match(proto, /if\(b\.getAttribute\('aria-pressed'\)===String\(Boolean\(v\)\)&&b\.title\)return;/);
  assert.match(app, /const setH=\(el,v\)=>\{v=!!v;if\(el&&el\.hidden!==v\)el\.hidden=v\};/);
  assert.doesNotMatch(app, /base\.hidden=kind!=='lobby'/);
  assert.match(app, /if\(n\.getAttribute\('aria-pressed'\)!==v\)n\.setAttribute\('aria-pressed',v\)/);
});

test('티켓도 계정 저장 대상이라 계정을 바꾸면 함께 교체된다', () => {
  const m = html.match(/const KEYS=\[([^\]]+)\]/);
  assert.ok(m && /'aic\.tickets'/.test(m[1]));
});
