/* 아이디 등록 데이터 보호 수정(12/27) Node 모의 검증 — 화면·저장소·서버 함수를 모의해 실제 코드를 실행한다.
   실행: node scripts/id-registration-data-safety.test.mjs */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const results = [];
let pass = 0, fail = 0;
function check(name, cond, detail) {
  if (cond) { pass++; results.push(`PASS  ${name}${detail ? ' — ' + detail : ''}`); }
  else { fail++; results.push(`FAIL  ${name}${detail ? ' — ' + detail : ''}`); }
}
const wait = ms => new Promise(r => setTimeout(r, ms));
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ── 1) 서버 함수 (functions/api/save.js) ─────────────────────── */
class MemoryKV {
  constructor() { this.map = new Map(); }
  async get(key, type) { const v = this.map.get(key); if (v == null) return null; return type === 'json' ? JSON.parse(v) : v; }
  async put(key, val) { this.map.set(key, String(val)); }
  async list({ prefix = '', limit = 1000 } = {}) { return { keys: [...this.map.keys()].filter(k => k.startsWith(prefix)).slice(0, limit).map(name => ({ name })) }; }
}
const saveMod = await import(pathToFileURL(path.join(root, 'functions/api/save.js')).href);
const kv = new MemoryKV();
const callSave = async (body) => {
  const res = await saveMod.onRequestPost({ request: { json: async () => body }, env: { SETTINGS: kv } });
  return { status: res.status, body: await res.json() };
};
{
  const a = await callSave({ op: 'create', id: 'memo_paris', pin: '1234', data: { memos: '[{"t":"기존 메모"}]' } });
  check('S1 새 ID 등록 성공', a.status === 200 && a.body.ok === true, JSON.stringify(a.body));
  const b = await callSave({ op: 'create', id: 'memo_paris', pin: '1234', data: {} });
  check('S2 시나리오55 같은 ID·같은 번호·빈 기록 신규 등록 → taken 거부', b.status === 409 && b.body.error === 'taken', `${b.status} ${JSON.stringify(b.body)}`);
  const stored = await kv.get('u:memo_paris', 'json');
  check('S3 서버 기존 메모 그대로 유지(덮어쓰기 0)', stored && stored.d.memos === '[{"t":"기존 메모"}]', stored ? JSON.stringify(stored.d) : 'none');
  const c = await callSave({ op: 'load', id: '  MEMO_PARIS ', pin: '1234' });
  check('S4 시나리오56 위 등록 후 다시 불러오기 → 기존 메모 반환', c.status === 200 && c.body.ok === true && c.body.data.memos === '[{"t":"기존 메모"}]', JSON.stringify(c.body));
  const d = await callSave({ op: 'create', id: 'memo_paris', pin: '9999', data: {} });
  check('S5 다른 번호 신규 등록도 taken', d.status === 409 && d.body.error === 'taken');
  const e = await callSave({ op: 'save', id: 'memo_paris', pin: '1234', data: { memos: '[{"t":"수정"}]' } });
  check('S6 기존 계정 저장(save)은 정상', e.status === 200 && e.body.ok === true);
  const f = await callSave({ op: 'create', id: '새아이디', pin: '1234', data: {} });
  check('S7 새 ID는 여전히 등록 가능', f.status === 200 && f.body.ok === true);
  const big = { memos: 'x'.repeat(8_000_100) };
  const g = await callSave({ op: 'create', id: '큰기록', pin: '1234', data: big });
  check('S8 too_large 서버 응답 유지', g.status === 413 && g.body.error === 'too_large');
}

/* ── 2) 프론트 모의 화면·저장소 ───────────────────────────────── */
const gp3 = fs.readFileSync(path.join(root, 'box/game_parts_3.js'), 'utf8');
const qaStart = gp3.indexOf('/* QA341: 아이디 + 비밀번호');
const qaEnd = gp3.indexOf('(function(){\nlet el=null,n=0,tm=0;', qaStart);
if (qaStart < 0 || qaEnd < 0) throw new Error('QA341 블록을 찾지 못함');
const QA341_SRC = gp3.slice(qaStart, qaEnd);
const invSrc = fs.readFileSync(path.join(root, 'ui545/inv.js'), 'utf8');
const ocStart = invSrc.indexOf('function onInvClose(k)');
const ocEnd = invSrc.indexOf('\n/* 12/11: 선물하기', ocStart);
if (ocStart < 0 || ocEnd < 0) throw new Error('onInvClose 블록을 찾지 못함');
const ONCLOSE_SRC = invSrc.slice(ocStart, ocEnd);

class StorageMock {
  constructor() { this.map = new Map(); this.failSet = false; this.failGet = false; }
  getItem(k) { if (this.failGet) throw Object.assign(new Error('SecurityError'), { name: 'SecurityError' }); return this.map.has(k) ? this.map.get(k) : null; }
  setItem(k, v) { if (this.failSet) throw Object.assign(new Error('QuotaExceededError'), { name: 'QuotaExceededError' }); this.map.set(String(k), String(v)); }
  removeItem(k) { if (this.failSet) throw Object.assign(new Error('SecurityError'), { name: 'SecurityError' }); this.map.delete(String(k)); }
  clear() { this.map.clear(); }
}

function createQA338(env) {
  let active = null;
  const buttonsOf = (w) => w.buttons || [];
  function close() { if (active) { active._removed = true; active = null; } }
  function makeView(o) {
    const w = {
      id: 'qa338v', dataset: { cinePattern: '1' }, _removed: false, _done: false,
      classList: { add() {}, contains() { return false; } },
      _listeners: { click: [], input: [], keydown: [] },
      addEventListener(type, fn, capture) { (this._listeners[type] ||= []).push({ fn, capture: !!capture }); },
      remove() { this._removed = true; if (active === this) active = null; },
      appendChild() {},
      _o: o, title: o.title || '', html: o.html || '',
    };
    const html = o.html || '';
    const mkBtn = (label, i, primary) => ({
      textContent: label, dataset: { i: String(i) }, _primary: primary,
      closest(sel) {
        if (sel === '.zb button.pri') return this._primary ? this : null;
        if (sel === '.zb button') return this;
        if (sel === '[data-qa341]') return this.qa341 ? this : null;
        return null;
      },
    });
    w.buttons = (o.btns || []).map((b, i) => { const x = mkBtn(String(b[0]), i, !!b[2]); x.fn = b[1]; return x; });
    const inputs = {};
    for (const id of ['qa341id', 'qa341pin', 'qa341pin2']) {
      const m = html.match(new RegExp('id="' + id + '"[^>]*'));
      if (m) {
        const vm2 = m[0].match(/value="([^"]*)"/);
        inputs[id] = { id, value: vm2 ? vm2[1] : '', attrs: {}, selected: false,
          setAttribute(k, v) { this.attrs[k] = v; }, focus() { env.document.activeElement = this; }, select() { this.selected = true; } };
      }
    }
    const errEl = html.includes('id="qa341err"') ? { id: 'qa341err', hidden: true, textContent: '', attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } } : null;
    const extraBtns = [];
    if (html.includes('id="qa341taken"')) {
      for (const [key, label] of [['load', '기록 불러오기'], ['other', '다른 아이디 쓰기']]) {
        extraBtns.push({ textContent: label, dataset: { qa341: key }, qa341: key, closest(sel) { return sel === '[data-qa341]' ? this : null; } });
      }
    }
    const takenEl = html.includes('id="qa341taken"') ? { id: 'qa341taken', hidden: true, _btns: extraBtns } : null;
    w._form = { inputs, errEl, takenEl, extraBtns };
    w.querySelector = (sel) => {
      if (sel.startsWith('#')) {
        const id = sel.slice(1);
        if (inputs[id]) return inputs[id];
        if (id === 'qa341err') return errEl;
        if (id === 'qa341taken') return takenEl;
        return null;
      }
      if (sel === '.zb button.pri') return w.buttons.find(b => b._primary) || null;
      if (sel === '.zb button') return w.buttons[0] || null;
      return null;
    };
    w.textContent = [o.title || '', html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(), w.buttons.map(b => b.textContent).join(' ')].join(' ');
    /* 실제 QA338.view 의 버블 클릭 처리와 같은 역할(취소·알림 버튼)만 재현 */
    w.addEventListener('click', async (e) => {
      if (w._done) return;
      const b = e.target.closest && e.target.closest('.zb button');
      if (!b) return;
      const fn = (o.btns || [])[+b.dataset.i]?.[1];
      if (typeof fn !== 'function') return; /* 'go' = 폼 주 버튼은 폼 캡처 핸들러가 처리 */
      w._done = true; close();
      try { await fn(); } catch (err) { env.errors.push(err); }
    }, false);
    return w;
  }
  async function click(w, target) {
    const ev = { target, _stop: false, stopImmediatePropagation() { this._stop = true; }, stopPropagation() { this._stop = true; }, preventDefault() {} };
    const ls = w._listeners.click || [];
    for (const phase of [true, false]) {
      for (const l of ls) {
        if (l.capture !== phase) continue;
        let r; try { r = l.fn(ev); } catch (e) { env.errors.push(e); }
        if (r && typeof r.then === 'function') { try { await r; } catch (e) { env.errors.push(e); } }
        if (ev._stop) return;
      }
    }
  }
  function clickLabel(w, label) {
    const b = w.buttons.find(x => x.textContent === label);
    if (!b) throw new Error('버튼 없음: ' + label + ' / ' + w.buttons.map(x => x.textContent).join(','));
    return click(w, b);
  }
  return {
    get active() { return active; }, close, click, clickLabel, buttonsOf,
    api: { view(o) { close(); active = makeView(o); return active; }, close, ask() {}, card() {}, item() {}, cut: u => u, close_() {} },
  };
}

function makeEnv({ seed = {}, server = null, failSet = false, failGet = false } = {}) {
  const localStorage = new StorageMock(), sessionStorage = new StorageMock();
  for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v);
  if (failSet) localStorage.failSet = true;
  if (failGet) localStorage.failGet = true;
  const env = { localStorage, sessionStorage, errors: [], toasts: [], reloads: [], requests: [], server: server || (async () => ({ ok: false, error: 'net' })) };
  env.document = { activeElement: null, getElementById() { return null; }, querySelector(sel) { return sel.startsWith('#qa338v') && env.qa338.active && env.qa338.active.dataset.stale ? env.qa338.active : null; }, createElement() { return { className: '', appendChild() {}, style: {} }; }, body: { appendChild() {} } };
  const qa338 = createQA338(env);
  env.qa338 = qa338;
  const sandbox = {
    console, localStorage, sessionStorage, document: env.document,
    navigator: { sendBeacon: () => true }, location: { reload: () => env.reloads.push(1) },
    fetch: async (url, opts) => { const body = JSON.parse(opts.body); env.requests.push(body); const r = await env.server(body); return { json: async () => r, status: 200 }; },
    toast: (t) => env.toasts.push(String(t)), hudUpd: () => {}, esc: (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    HELD: [], A: {}, QA338: qa338.api, addEventListener: () => {}, matchMedia: () => ({ matches: false }),
    setTimeout, clearTimeout, setInterval: (fn, ms) => setInterval(fn, ms).unref(), clearInterval,
    Blob: globalThis.Blob, URL: globalThis.URL, performance: globalThis.performance,
    getComputedStyle: () => ({ display: 'block' }),
  };
  sandbox.window = sandbox;
  const context = vm.createContext(sandbox);
  env.context = context; env.window = sandbox;
  vm.runInContext(QA341_SRC, context, { filename: 'box/game_parts_3.js:qa341' });
  vm.runInContext(`
    const U = { previewOnly: false };
    const safe = (f, d) => { try { return f(); } catch (e) { return d; } };
    const J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
    const W = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    const registered = () => !!J('aic.acct', null);
    const giftAskKey = 'aic.giftRegistrationPrompt';
    ${ONCLOSE_SRC}
    window.__onInvClose = onInvClose;
  `, context, { filename: 'ui545/inv.js:onInvClose' });
  const origForm = sandbox.QA341.form;
  sandbox.__autoCalls = 0;
  sandbox.QA341.form = function (...a) { sandbox.__autoCalls++; return origForm.apply(this, a); };
  return env;
}

async function submitForm(env, w, { id, pin, pin2 }) {
  w._form.inputs.qa341id.value = id;
  w._form.inputs.qa341pin.value = pin;
  if (w._form.inputs.qa341pin2) w._form.inputs.qa341pin2.value = pin2 != null ? pin2 : pin;
  const b = w.buttons.find(x => x._primary);
  await env.qa338.click(w, b);
}
const btnLabels = w => w.buttons.map(b => b.textContent);

/* ── 3) 01 신규 등록 taken UI ─────────────────────────────────── */
{
  const env = makeEnv({ server: async (b) => b.op === 'create' ? { ok: false, error: 'taken' } : { ok: false, error: 'net' } });
  env.window.QA341.form('new');
  let w = env.qa338.active;
  await submitForm(env, w, { id: 'dup', pin: '1234', pin2: '1234' });
  check('T1 taken 응답 → 폼 내 「이미 쓰는 아이디예요」 표시', w._form.errEl.textContent.includes('이미 쓰는 아이디예요') && w._form.errEl.hidden === false, w._form.errEl.textContent);
  const labels = w._form.extraBtns.map(b => b.textContent);
  check('T1 taken 아래 「기록 불러오기」·「다른 아이디 쓰기」 버튼', eq(labels, ['기록 불러오기', '다른 아이디 쓰기']) && w._form.takenEl.hidden === false, labels.join(', '));
  check('T1 taken일 때 aic.acct 남기지 않음', env.localStorage.getItem('aic.acct') === null);
  await env.qa338.click(w, w._form.extraBtns.find(b => b.dataset.qa341 === 'other'));
  check('T1 「다른 아이디 쓰기」 → 입력창 포커스 유지', env.document.activeElement === w._form.inputs.qa341id && w._form.takenEl.hidden === true);
  await submitForm(env, w, { id: 'dup', pin: '1234', pin2: '1234' });
  await env.qa338.click(w, w._form.extraBtns.find(b => b.dataset.qa341 === 'load'));
  const w2 = env.qa338.active;
  check('T1 「기록 불러오기」 → 불러오기 모드 + 아이디 프리필', w2 !== w && w2.title === '이어하기' && w2._form.inputs.qa341id.value === 'dup' && !w2._form.inputs.qa341pin2, `${w2.title} / ${w2._form.inputs.qa341id.value}`);
}

/* ── 4) 02 기록 교체: 8개 키 각각 경고 + 3버튼 ─────────────────── */
const EIGHT = [
  ['aic.keeps', '[{"nm":"낡은 영사기 렌즈 캡"}]'],
  ['aic.favlooks', '[{"n":"서인"}]'],
  ['aic.memos', '[{"t":"메모 하나"}]'],
  ['aic.rank', '"1"'],
  ['aic.tkarch', '[{"id":"tk1"}]'],
  ['aic.cm.mine', '[{"i":"c1","t":1}]'],
  ['aic.clubDoor', '"1"'],
  ['aic.nick', '"서인"'],
];
for (const [key, val] of EIGHT) {
  const server = async (b) => b.op === 'load' ? { ok: true, data: { 'aic.memos': '[{"t":"새 기록"}]' }, t: 1 } : { ok: false, error: 'net' };
  const env = makeEnv({ seed: { [key]: val }, server });
  env.window.QA341.form('load');
  const w = env.qa338.active;
  await submitForm(env, w, { id: 'target', pin: '2222' });
  const notice = env.qa338.active;
  const ok = notice !== w && notice.title === '이 기기의 기록을 먼저 저장할까요?' && eq(btnLabels(notice), ['먼저 저장하기', '저장하지 않고 바꾸기', '취소']) && env.localStorage.getItem(key) === val;
  check(`T2 ${key} 1개만 남긴 상태 → 교체 전 3버튼 확인 + 즉시 삭제 안 함`, ok, `${notice.title} / ${btnLabels(notice).join(', ')} / 유지=${env.localStorage.getItem(key) === val}`);
}

/* ── 5) 02 「취소」 유지 / 「저장하지 않고 바꾸기」 교체 ─────── */
{
  const server = async (b) => b.op === 'load' ? { ok: true, data: { 'aic.memos': '[{"t":"새 기록"}]' }, t: 1 } : { ok: false, error: 'net' };
  const env = makeEnv({ seed: { 'aic.keeps': '[{"nm":"x"}]' }, server });
  env.window.QA341.form('load');
  let w = env.qa338.active;
  await submitForm(env, w, { id: 'target', pin: '2222' });
  let notice = env.qa338.active;
  await env.qa338.clickLabel(notice, '취소');
  check('T3 「취소」 → 기존 기록 유지·교체 안 함', env.localStorage.getItem('aic.keeps') === '[{"nm":"x"}]' && env.reloads.length === 0 && env.qa338.active === null);
  env.window.QA341.form('load');
  w = env.qa338.active;
  await submitForm(env, w, { id: 'target', pin: '2222' });
  notice = env.qa338.active;
  await env.qa338.clickLabel(notice, '저장하지 않고 바꾸기');
  check('T3 「저장하지 않고 바꾸기」 → 정상 교체', env.localStorage.getItem('aic.keeps') === null && env.localStorage.getItem('aic.memos') === '[{"t":"새 기록"}]' && JSON.parse(env.localStorage.getItem('aic.acct')).id === 'target' && env.reloads.length === 1,
    `keeps=${env.localStorage.getItem('aic.keeps')} memos=${env.localStorage.getItem('aic.memos')} reloads=${env.reloads.length}`);
}

/* ── 6) 02 「먼저 저장하기」 동작 ────────────────────────────── */
{
  const creates = [];
  const server = async (b) => {
    if (b.op === 'load') return { ok: true, data: { 'aic.memos': '[{"t":"새 기록"}]' }, t: 1 };
    if (b.op === 'create') { creates.push(b); return { ok: true, t: 2 }; }
    return { ok: false, error: 'net' };
  };
  const env = makeEnv({ seed: { 'aic.keeps': '[{"nm":"x"}]' }, server });
  env.window.QA341.form('load');
  let w = env.qa338.active;
  await submitForm(env, w, { id: 'target', pin: '2222' });
  let notice = env.qa338.active;
  await env.qa338.clickLabel(notice, '먼저 저장하기');
  const regForm = env.qa338.active;
  const opened = regForm && regForm.title === '이 기기의 기록을 먼저 저장할까요?' && btnLabels(regForm).includes('저장하고 불러오기');
  check('T3b 「먼저 저장하기」(비회원) → 현재 기록 등록 폼 열기', opened, regForm ? regForm.title + ' / ' + btnLabels(regForm).join(', ') : 'none');
  if (opened) {
    await submitForm(env, regForm, { id: 'savefirst', pin: '3333', pin2: '3333' });
    check('T3b 먼저 저장 성공 → 현재 기록을 새 아이디로 업로드 후 대상 기록 불러오기', creates.length === 1 && creates[0].id === 'savefirst' && creates[0].data['aic.keeps'] === '[{"nm":"x"}]' && JSON.parse(env.localStorage.getItem('aic.acct')).id === 'target' && env.localStorage.getItem('aic.memos') === '[{"t":"새 기록"}]' && env.reloads.length === 1,
      `creates=${creates.length} acct=${env.localStorage.getItem('aic.acct')} memos=${env.localStorage.getItem('aic.memos')} reloads=${env.reloads.length}`);
  }
}

/* ── 7) 03 「나중에」 뒤 diary escape 재호출 0회 ──────────────── */
{
  const env = makeEnv();
  env.window.__onInvClose('bag')('close');
  await wait(320);
  const first = env.qa338.active;
  check('T4 bag close 첫 자동 안내 1회 표시', env.window.__autoCalls === 1 && first && first.title === '아이템이 사라질 수 있어요.', `calls=${env.window.__autoCalls}`);
  if (first) await env.qa338.clickLabel(first, '괜찮아요');
  env.window.__onInvClose('diary')('escape');
  await wait(320);
  env.window.__onInvClose('bag')('backdrop');
  await wait(320);
  check('T4 「나중에」 선택 후 diary escape·다른 메뉴 → 자동 등록창 재호출 0회', env.window.__autoCalls === 1 && env.qa338.active === null, `calls=${env.window.__autoCalls}`);
  /* 새 방문(새 컨텍스트)에서는 다시 1회 가능한지 */
  const env2 = makeEnv();
  env2.window.__onInvClose('diary')('escape');
  await wait(320);
  check('T4 새 방문에서는 자동 안내 다시 1회', env2.window.__autoCalls === 1 && !!env2.qa338.active && env2.qa338.active.title === '아이템이 사라질 수 있어요.', `calls=${env2.window.__autoCalls}`);
}

/* ── 8) 03 localStorage 쓰기 예외 → 폼 내부 안내 ─────────────── */
{
  const env = makeEnv({ failSet: true });
  env.window.QA341.form('new');
  const w = env.qa338.active;
  await submitForm(env, w, { id: 'newid', pin: '1234', pin2: '1234' });
  const txt = w._form.errEl.textContent || '';
  check('T5 localStorage 쓰기 예외 → 예외 누출 0회', env.errors.length === 0, env.errors.map(String).join(' | '));
  check('T5 폼 내부 오류 안내 표시 + 버튼 재활성', w._form.errEl.hidden === false && txt.includes('다시 시도해 주세요') && w.buttons.find(b => b._primary).disabled === false, txt);
}
{
  /* 읽기·쓰기 모두 SecurityError 인 경우에도 예외 누출 0 */
  const env = makeEnv({ failGet: true, failSet: true });
  env.window.QA341.form('new');
  const w = env.qa338.active;
  await submitForm(env, w, { id: 'newid', pin: '1234', pin2: '1234' });
  check('T5b SecurityError(읽기·쓰기 모두) → 예외 누출 0 + 안내', env.errors.length === 0 && w._form.errEl.hidden === false && (w._form.errEl.textContent || '').includes('다시 시도해 주세요'), `${env.errors.length} / ${w._form.errEl.textContent}`);
}

/* ── 8b) 연결 복귀 후 정상 재등록(대기 해제) ─────────────────── */
{
  const reqs = [];
  const env = makeEnv({ seed: { 'aic.acct': JSON.stringify({ id: 'pendok', pin: '1234' }), 'aic.acctPending': '1', 'aic.keeps': '[{"nm":"x"}]' }, server: async (b) => { reqs.push(b); return b.op === 'create' ? { ok: true, t: 1 } : { ok: false, error: 'net' }; } });
  await env.window.QA341.push('save');
  check('T6b 연결 복귀 후 정상 → create 재시도 성공·대기 해제', reqs.length === 1 && reqs[0].op === 'create' && env.localStorage.getItem('aic.acctPending') === null && JSON.parse(env.localStorage.getItem('aic.acct')).id === 'pendok');
}

/* ── 9) 개선 42 오프라인 대기 후 복귀 taken (실제 서버 함수와 연결) ── */
{
  const kv2 = new MemoryKV();
  const realServer = async (b) => {
    const res = await saveMod.onRequestPost({ request: { json: async () => b }, env: { SETTINGS: kv2 } });
    return res.json();
  };
  await realServer({ op: 'create', id: 'dup', pin: '1234', data: { memos: '[{"t":"서버 원본"}]' } });
  const reqs = [];
  const server = async (b) => { reqs.push(b); return realServer(b); };
  const env = makeEnv({ seed: { 'aic.acct': JSON.stringify({ id: 'dup', pin: '1234' }), 'aic.acctPending': '1', 'aic.keeps': '[{"nm":"x"}]' }, server });
  await env.window.QA341.push('save');
  const notice = env.qa338.active;
  const after = await kv2.get('u:dup', 'json');
  check('T6 오프라인 복귀 후 taken → 요청은 create 1회, 서버 덮어쓰기 0회(원본 유지)', reqs.length === 1 && reqs[0].op === 'create' && after && after.d.memos === '[{"t":"서버 원본"}]', `ops=${JSON.stringify(reqs.map(r => r.op))} server=${after && after.d.memos}`);
  check('T6 taken → 계정·대기 해제, 기기 기록 유지', env.localStorage.getItem('aic.acct') === null && env.localStorage.getItem('aic.acctPending') === null && env.localStorage.getItem('aic.keeps') === '[{"nm":"x"}]');
  check('T6 「이미 쓰는 아이디예요」+ 「기록 불러오기」/「다른 아이디 쓰기」 안내', !!notice && notice.title === '이미 쓰는 아이디예요' && notice.textContent.includes('이미 쓰는 아이디예요') && eq(btnLabels(notice), ['기록 불러오기', '다른 아이디 쓰기']), notice ? notice.title + ' / ' + btnLabels(notice).join(', ') : 'none');
  if (notice) {
    await env.qa338.clickLabel(notice, '다른 아이디 쓰기');
    const f = env.qa338.active;
    check('T6 안내의 「다른 아이디 쓰기」 → 새 등록 폼', !!f && f.title === '다른 아이디로 등록하기' && f._form.inputs.qa341pin2 != null, f ? f.title : 'none');
  }
}

/* ── 10) too_large 는 오프라인 대기로 넘기지 않고 폼 안내 ─────── */
{
  const env = makeEnv({ server: async (b) => b.op === 'create' ? { ok: false, error: 'too_large' } : { ok: false, error: 'net' } });
  env.window.QA341.form('new');
  const w = env.qa338.active;
  await submitForm(env, w, { id: 'bigid', pin: '1234', pin2: '1234' });
  check('T7 too_large → 폼 내부 명확한 안내, 대기 상태로 넘기지 않음', w._form.errEl.hidden === false && (w._form.errEl.textContent || '').includes('너무 커서') && env.localStorage.getItem('aic.acctPending') === null && env.localStorage.getItem('aic.acct') === null, w._form.errEl.textContent || '');
}

/* ── 결과 ─────────────────────────────────────────────────── */
console.log(results.join('\n'));
console.log(`\nID 등록 데이터 보호 모의 테스트: ${pass} PASS / ${fail} FAIL (총 ${pass + fail}건)`);
if (fail) process.exit(1);
