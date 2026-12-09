#!/usr/bin/env node
/* 디자인 시스템 구조 검사 (1차 버전 · 2026-12-09, 노션 12.7 / CLAUDE.md 10절)
 *
 * 무엇을 막나: "화면 값은 같은데 토큰을 쓰지 않은" 부품 CSS.
 * 부품 CSS(ui545/components/*.css)의 모든 선언을 읽어 아래를 위반으로 센다.
 *   A. 정의되지 않은 var() 참조            (tokens.css · 부품 CSS 어디에도 정의가 없음)
 *   B. 리터럴 fallback  var(--x, #fff)     (미정의 토큰을 가린다)
 *   C. 디자인 리터럴                        (색 · 길이 · 글자 굵기 · 글꼴 이름 · 숫자) — 토큰이어야 할 값
 * 참고(판정 아님, r3 바인딩 자료가 나오면 판정):
 *   D. 값 이름 primitive 참조 (--ds-p-number-42, --ds-p-color-f5ebdf 처럼 값이 이름인 토큰)
 *   E. Master 파일이 Basic 클래스(.cine-btn · .cine-input · .cine-icon-btn)를 쓰는 횟수
 * 2차(2026-12-09, r3 바인딩 자료 이후) — Basic 3개(button · input · icon-button)에 한해:
 *   F. 바인딩 밖 토큰: Figma가 그 부품에 묶어 두지 않은 토큰을 CSS가 참조
 *   G. 바인딩 미사용: Figma가 묶어 둔 변수를 CSS가 한 번도 참조하지 않음
 *   (Figma 변수 ID → CSS 이름은 ui545/tokens/tokens.map.json, 부품별 ID 집합은 qa/ds-sync/r3/basic-bound-ids.json)
 *   tokens.map.json 이 없는 저장소 상태에서는 F·G를 건너뛰지 않고 실패로 처리한다. --no-bindings · --allow-empty 는 진단용이며 종료 코드는 항상 1(승인 판정에 쓸 수 없음).
 *   F·G는 탐지용이다(파일 전체의 토큰 집합 비교). 승인 기준은 3차 전파 검사(binding-propagation-check.cjs): 변형 · 상태 · 속성마다 그 변수가 실제로 쓰이는지 확인.
 * 부품 CSS가 하나도 없으면 실패(검사 대상 누락을 통과로 보지 않음, --allow-empty 로만 허용).
 * Master 층(탐지 수준, r3/master-bound-ids.json): 부품 CSS 중 Basic 3개를 뺀 나머지를 한 덩어리로 보고
 *   H. Master 바인딩 밖 토큰 / I. Master 바인딩 미사용 / J. Basic 직접 인스턴스 수(Figma) 대비 Basic 클래스 사용 수
 *   패밀리 → 선택자 대응이 아직 없어 파일 전체 집합 비교다. 승인 기준은 master 속성 계약이 나온 뒤의 전파 검사.
 * 아직 없는 것(3차): 속성 단위 대조(어느 속성이 어느 변수인지) · 모드별 값 · Master → Basic 인스턴스 기준 재사용 · 패턴 → 마스터 · 화면 → 패턴.
 *
 * 사용법:
 *   node qa/ds-sync/structure-check.cjs [--root=저장소경로] [--only=basic|파일.css,…] [--out=보고서.md] [--allow=예외.json] [--map=tokens.map.json] [--bound=basic-bound-ids.json] [--no-bindings] [--allow-empty]
 *   node qa/ds-sync/structure-check.cjs --self-test     위반 예시는 실패, 정상 예시는 통과하는지 증명
 * 종료 코드: 위반(A·B·C, 예외 제외)이 0이면 0, 있으면 1.
 */
const fs = require('fs');
const path = require('path');

const args = Object.fromEntries(process.argv.slice(2).map(a => { const m = a.match(/^--([\w-]+)(?:=(.*))?$/); return m ? [m[1], m[2] === undefined ? true : m[2]] : [a, true]; }));
const BASIC = ['button.css', 'input.css', 'icon-button.css'];
const BASIC_CLASS = /\.cine-(?:btn|input|icon-btn)\b/g;

/* CSS → 선언 목록. 괄호 · 따옴표 안의 ; { } 는 구분자로 보지 않는다(data: URL 등). */
function parse(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const out = []; let i = 0;
  (function block(ctx) {
    let buf = '', depth = 0, quote = '';
    const flush = () => { const d = buf.trim(); buf = ''; if (!d || !ctx.length) return; const k = d.indexOf(':'); if (k < 0) return; out.push({ ctx: ctx.join(' » '), prop: d.slice(0, k).trim(), val: d.slice(k + 1).trim() }); };
    while (i < css.length) {
      const ch = css[i++];
      if (quote) { buf += ch; if (ch === quote && css[i - 2] !== '\\') quote = ''; continue; }
      if (ch === '"' || ch === "'") { quote = ch; buf += ch; continue; }
      if (ch === '(') { depth++; buf += ch; continue; }
      if (ch === ')') { depth = Math.max(0, depth - 1); buf += ch; continue; }
      if (depth) { buf += ch; continue; }
      if (ch === '{') { const head = buf.trim().replace(/\s+/g, ' '); buf = ''; block(ctx.concat(head)); continue; }
      if (ch === '}') { flush(); return; }
      if (ch === ';') { flush(); continue; }
      buf += ch;
    }
    flush();
  })([]);
  return out;
}

/* 값 안의 var()를 찾아 [이름, fallback] 을 돌려주고, var() 를 뺀 나머지 문자열을 만든다.
 * 따옴표 문자열과 url(...) 안은 그대로 둔다(그 안의 'var(' · 괄호 · 쉼표를 구조로 읽지 않는다). */
function splitVars(val) {
  const vars = []; let rest = '';
  const strEnd = (t, i) => { const q = t[i]; let j = i + 1; while (j < t.length && !(t[j] === q && t[j - 1] !== '\\')) j++; return Math.min(j + 1, t.length); };
  const parenEnd = (t, i) => { let j = i, d = 1; while (j < t.length && d) { if (t[j] === '"' || t[j] === "'") { j = strEnd(t, j); continue; } if (t[j] === '(') d++; else if (t[j] === ')') d--; j++; } return j; }; // i = 여는 괄호 다음
  for (let i = 0; i < val.length;) {
    if (val[i] === '"' || val[i] === "'") { const j = strEnd(val, i); rest += val.slice(i, j); i = j; continue; }
    if (/^url\(/i.test(val.slice(i, i + 4)) && !/[\w-]/.test(val[i - 1] || ' ')) { const j = parenEnd(val, i + 4); rest += val.slice(i, j); i = j; continue; }
    if (val.startsWith('var(', i) && !/[\w-]/.test(val[i - 1] || ' ')) {
      const j = parenEnd(val, i + 4); const inner = val.slice(i + 4, j - 1); let k = -1, dd = 0;
      for (let t = 0; t < inner.length; t++) { if (inner[t] === '"' || inner[t] === "'") { t = strEnd(inner, t) - 1; continue; } if (inner[t] === '(') dd++; else if (inner[t] === ')') dd--; else if (inner[t] === ',' && !dd) { k = t; break; } }
      const name = (k < 0 ? inner : inner.slice(0, k)).trim(); const fb = k < 0 ? null : inner.slice(k + 1).trim();
      vars.push({ name, fb });
      if (fb !== null) { const sub = splitVars(fb); for (const v of sub.vars) vars.push(v); vars[vars.length - sub.vars.length - 1].fbRest = sub.rest.trim(); }
      rest += ' § '; i = j;
    } else rest += val[i++];
  }
  return { vars, rest };
}

/* 값 → 토큰 목록(문자열 · 함수 중첩 · 수+단위 · #색 · 이름 · 연산자). 정규식 한 줄로 훑지 않고 값의 구조를 읽는다. */
function tokenize(s) {
  let i = 0;
  const list = (close) => { const out = [];
    while (i < s.length) { const ch = s[i];
      if (close && ch === ')') { i++; return out; }
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === '"' || ch === "'") { const st = i++; while (i < s.length && !(s[i] === ch && s[i - 1] !== '\\')) i++; i++; out.push({ t: 'str', v: s.slice(st + 1, i - 1), raw: s.slice(st, i) }); continue; }
      let m = /^(?:--[^\s,()\/*+]+|-?[a-zA-Z_§][\w-]*)/.exec(s.slice(i));
      if (m) { const st = i; i += m[0].length; if (s[i] === '(') { i++; const name = m[0]; if (/^url$/i.test(name)) { let d = 1; while (i < s.length && d) { if (s[i] === '(') d++; else if (s[i] === ')') d--; i++; } out.push({ t: 'func', name, args: [], raw: s.slice(st, i) }); } else { const args = list(true); out.push({ t: 'func', name, args, raw: s.slice(st, i) }); } } else out.push({ t: 'ident', v: m[0], raw: m[0] }); continue; }
      m = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(s.slice(i));
      if (m && !(/^[+-]$/.test(ch) && out.length && out[out.length - 1].t !== 'op' && /\s/.test(s[i + 1] || ' '))) { const st = i; i += m[0].length; const u = /^(?:%|[a-zA-Z]+)/.exec(s.slice(i)); if (u) i += u[0].length; out.push({ t: 'num', n: parseFloat(m[0]), unit: u ? u[0] : '', raw: s.slice(st, i) }); continue; }
      if (ch === '#') { const h = /^#[\w-]+/.exec(s.slice(i)); if (h) { i += h[0].length; out.push({ t: 'hash', v: h[0], raw: h[0] }); continue; } }
      if (ch === '(') { i++; const st = i - 1; const args = list(true); out.push({ t: 'func', name: '', args, raw: s.slice(st, i) }); continue; }
      out.push({ t: 'op', v: ch, raw: ch }); i++;
    }
    return out; };
  return list(false);
}
const NAMED = new Set('aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'.split(' '));
const COLOR_FN = /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)$/i;
const LEN_ABS = /^(?:px|r?em|r?ex|r?ch|r?cap|r?ic|r?lh|cm|mm|q|in|pt|pc)$/i;
const LEN_VIEW = /^(?:[sld]?v[whib]|[sld]?vmin|[sld]?vmax|cq[whib]|cqmin|cqmax)$/i;
const COLOR_PROP = /^--|color|background|border|outline|shadow|^fill$|^stroke$|^text-decoration|^column-rule|^caret|^accent|filter$|^mask/i;
const KEYWORD = /^(?:0|none|auto|inherit|initial|unset|normal|transparent|currentcolor|§|\s)*$/i;
/* var() 를 뺀 나머지에서 디자인 리터럴을 찾는다(값의 구조를 읽어서).
 *   색: #hex, rgb/hsl/hwb/lab/lch/oklab/oklch/color() 함수, 색 이름(색을 받는 속성 · 그라디언트 안)
 *   길이: px · rem · em · ch · lh · pt 등 절대/글자 기준 단위, 화면 · 컨테이너 단위(vw · dvh · cqw …; 크기 속성의 100 만 전체 폭/높이라 제외)
 *   글자 굵기(수 · bold), 글꼴 이름, opacity · line-height · letter-spacing 의 수, color-mix 의 혼합 비율, 토큰으로 만든 색 함수 안의 직접 수(알파 등)
 *   제외: 0, 키워드, url(), calc 안의 단위 변환(§ * 1px), %, 시간 · 각도(Figma 변수 범위 밖) */
function literals(prop, rest) {
  const found = []; if (KEYWORD.test(rest)) return found;
  const p = prop.toLowerCase(), colorProp = COLOR_PROP.test(p), weight = /(^|-)font-weight$|weight$/.test(p), numeric = /^(?:opacity|line-height|letter-spacing)$/.test(p) || /(?:opacity|-line$|spacing)$/.test(p), fullOk = /^(?:(?:min-|max-)?(?:width|height|inline-size|block-size)|flex-basis)$/.test(p); // 100vw · 100cqw 같은 '전체'는 크기 속성에서만 구조 값으로 본다
  const walk = (toks, fn) => toks.forEach((t, i) => {
    if (t.t === 'func') { const name = t.name.toLowerCase(); if (name === 'url') return; if (COLOR_FN.test(name)) { if (!t.raw.includes('§')) { found.push(['색', t.raw]); return; } /* 토큰으로 만든 색: 함수 안에 직접 적힌 수(알파 등)만 잡는다 */ const lit = t.args.filter(a => a.t === 'num' && a.n !== 0 && a.n !== 1 && !(a.unit === '%' && a.n === 100)); if (lit.length) found.push(['색 함수 안의 수', lit.map(a => a.raw).join(' ') + ' ← ' + t.raw.replace(/\s+/g, ' ')]); return; } if (name === 'color-mix') for (const a of t.args) if (a.t === 'num' && a.unit === '%' && a.n !== 0 && a.n !== 100) found.push(['혼합 비율', a.raw]); walk(t.args, name || fn); return; }
    if (t.t === 'hash') { if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(t.v)) found.push(['색', t.v]); return; }
    if (t.t === 'ident') { const v = t.v.toLowerCase(); if (NAMED.has(v) && (colorProp || (fn && /gradient|color-mix|drop-shadow/.test(fn)))) found.push(['색 이름', t.v]); else if (weight && /^(?:bold|bolder|lighter)$/.test(v)) found.push(['글자 굵기', t.v]); return; }
    if (t.t !== 'num' || t.n === 0) return;
    if (LEN_ABS.test(t.unit)) { const mul = x => x && x.t === 'op' && x.v === '*'; if (Math.abs(t.n) === 1 && fn && /^(?:calc|min|max|clamp)$/.test(fn) && (mul(toks[i - 1]) || mul(toks[i + 1]))) return; found.push(['길이', t.raw]); return; }
    if (LEN_VIEW.test(t.unit)) { if (!(t.n === 100 && fullOk)) found.push(['길이(화면 · 컨테이너 단위)', t.raw]); return; }
    if (!t.unit) { if (weight && t.n >= 1 && t.n <= 1000) found.push(['글자 굵기', t.raw]); else if (numeric && t.n !== 1) found.push(['숫자', t.raw]); }
  });
  const toks = tokenize(rest); walk(toks, null);
  if (/(^|-)font-family$|family/.test(p)) { let cur = []; const flush = () => { const f = cur.join(' ').trim(); cur = []; if (f && f !== '§' && !/^(?:sans-serif|serif|monospace|system-ui|ui-sans-serif|ui-serif|ui-monospace|cursive|fantasy|inherit)$/i.test(f)) found.push(['글꼴 이름', f]); }; for (const t of toks) { if (t.t === 'op' && t.v === ',') flush(); else if (t.t === 'ident' || t.t === 'str') cur.push(t.v); } flush(); }
  return found;
}

function check(files, defined, allow, bind) {
  const rows = []; const viol = [];
  // 예외는 파일 · 종류 · 선택자 · 속성 · 값이 모두 글자 그대로 같을 때만 적용한다(정규식 · 일부만 지정 금지)
  // F(바인딩 밖 토큰)는 파일 전체 단위 위반이라, 예외도 "그 토큰을 쓰는 선언(선택자 · 속성) 목록"이 실제와 정확히 같을 때만 적용한다(파일 전체 통째 허용 금지).
  const usesKey = u => (u || []).map(x => x[0] + ' { ' + x[1] + ' }').sort().join(' | ');
  const isAllowed = v => allow.some(a => a.file === v.file && a.kind === v.kind && a.ctx === v.ctx && a.prop === v.prop && a.value === v.value && (v.kind[0] !== 'F' || (Array.isArray(a.uses) && a.uses.length > 0 && usesKey(a.uses) === usesKey(v.uses))));
  for (const f of files) {
    const decls = parse(f.css); const c = { file: f.name, decl: decls.length, A: 0, B: 0, C: 0, D: 0, E: 0, allowed: 0 };
    const add = (kind, d, value) => { const v = { file: f.name, kind, ctx: d.ctx, prop: d.prop, value }; if (isAllowed(v)) { c.allowed++; return; } c[kind[0]]++; viol.push(v); };
    for (const d of decls) {
      const { vars, rest } = splitVars(d.val);
      for (const v of vars) {
        if (!defined.has(v.name)) add('A 미정의 var', d, v.name);
        if (v.fb !== null && v.fbRest !== undefined && v.fbRest.replace(/§/g, '').trim() !== '') add('B 리터럴 fallback', d, v.name + ' → ' + v.fb);
        if (/^--ds-p-/.test(v.name)) c.D++;
      }
      for (const [k, lit] of literals(d.prop, rest)) add('C 리터럴(' + k + ')', d, lit);
    }
    if (!BASIC.includes(f.name)) c.E = (f.css.replace(/\/\*[\s\S]*?\*\//g, '').match(BASIC_CLASS) || []).length;
    c.F = 0; c.G = 0;
    if (bind && bind.files[f.name]) {
      const expect = new Map(); const external = [];
      for (const id of bind.files[f.name].ids) { const v = bind.map.variables[id]; if (v) expect.set(v.name, v.path); else { external.push(id); const g = { file: f.name, kind: 'G 바인딩 미사용', ctx: '(파일 전체)', prop: '(변수 표에 이름 없음)', value: id }; if (isAllowed(g)) c.allowed++; else { c.G++; viol.push(g); } } }
      c.metadata = bind.files[f.name].metadata || [];
      const used = new Set(), usesOf = {};
      for (const d of decls) for (const v of splitVars(d.val).vars) if (bind.tokenNames.has(v.name)) { used.add(v.name); (usesOf[v.name] = usesOf[v.name] || []).push([d.ctx, d.prop]); }
      for (const n of used) if (!expect.has(n)) { const v = { file: f.name, kind: 'F 바인딩 밖 토큰', ctx: '(파일 전체)', prop: '-', value: n, uses: usesOf[n] }; if (isAllowed(v)) c.allowed++; else { c.F++; viol.push(v); } }
      for (const [n, p] of expect) if (!used.has(n)) { const v = { file: f.name, kind: 'G 바인딩 미사용', ctx: '(파일 전체)', prop: p, value: n }; if (isAllowed(v)) c.allowed++; else { c.G++; viol.push(v); } }
      c.external = external;
    }
    rows.push(c);
  }
  return { rows, viol };
}

// 이름에는 한글 등 비ASCII 글자가 올 수 있다(Figma webSyntax 그대로)
const definedIn = css => new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(?:^|[{;\s])(--[^\s:;(){},]+)\s*:/g)].map(m => m[1]));

if (args['self-test']) {
  const tokens = ':root{--cine-cream:#f5ebdf;--cine-space-12:12px;--type-weight-medium:500}';
  const bad = '.x{--a:#fff;color:var(--nope);padding:12px;background:var(--cine-cream,#f5ebdf);font-weight:600;border:1px solid rgba(0,0,0,.2)}';
  const good = '.x{--x-pad:var(--cine-space-12);color:var(--cine-cream);padding:0 var(--x-pad);display:flex;width:100%;margin:0;height:calc(var(--cine-space-12) * 1px);font-weight:var(--type-weight-medium);background:linear-gradient(transparent,transparent),var(--cine-cream)}';
  const run = css => { const def = new Set([...definedIn(tokens), ...definedIn(css)]); return check([{ name: 'sample.css', css }], def, []); };
  const b = run(bad), g = run(good); const kinds = new Set(b.viol.map(v => v.kind[0]));
  const fakeBind = { map: { variables: { 'VariableID:1:1': { name: '--cine-cream', path: 'semantic/cream' }, 'VariableID:1:2': { name: '--cine-space-12', path: 'space/12' } } }, files: { 'button.css': { ids: ['VariableID:1:1', 'VariableID:1:2'] } }, tokenNames: new Set(['--cine-cream', '--cine-space-12', '--type-weight-medium']) };
  const runB = css => check([{ name: 'button.css', css }], new Set([...definedIn(tokens), ...definedIn(css)]), [], fakeBind);
  const fb = runB('.b{color:var(--cine-cream);font-weight:var(--type-weight-medium)}'), fg = runB('.b{color:var(--cine-cream);padding:var(--cine-space-12)}');
  const fk = new Set(fb.viol.map(v => v.kind[0]));
  const FA = uses => [{ file: 'button.css', kind: 'F 바인딩 밖 토큰', ctx: '(파일 전체)', prop: '-', value: '--type-weight-medium', reason: 'r', approvedBy: 't', uses }];
  const runFA = (css, uses) => check([{ name: 'button.css', css }], new Set([...definedIn(tokens), ...definedIn(css)]), FA(uses), fakeBind).viol.filter(v => v.kind[0] === 'F').length;
  const fCss = '.b{color:var(--cine-cream);padding:var(--cine-space-12);font-weight:var(--type-weight-medium)}', fCss2 = fCss + '.c{font-weight:var(--type-weight-medium)}';
  const fAllow = [runFA(fCss, [['.b', 'font-weight']]), runFA(fCss2, [['.b', 'font-weight']]), runFA(fCss, [['.b', 'font-weight'], ['.c', 'font-weight']]), runFA(fCss, undefined)];
  console.log('F 예외(쓰는 자리 정확 · 자리 하나 더 씀 · 목록에 없는 자리 포함 · 자리 목록 없음): 남은 F ' + fAllow.join(' · '));
  console.log('바인딩 위반 예시: ' + fb.viol.map(v => v.kind + ' ' + v.value).join(' | ') + ' / 바인딩 정상 예시: ' + fg.viol.length + '건');
  // 3차(리터럴 판정 보강): 색 이름 · 새 색 함수 · 컨테이너 단위 · calc 안의 길이 · bold 를 잡고, 전체 폭(100cqw) · 키워드 · 시간은 잡지 않는다
  const b2 = run('.y{color:red;background:oklch(70% 0.1 200);width:50cqw;border-color:hwb(0 0% 0%);padding:calc(var(--cine-space-12) + 4px);font-weight:bold;background-image:linear-gradient(white,var(--cine-cream));margin:1777px}');
  const g2 = run('.y{width:100cqw;height:100dvh;color:currentColor;transition:color .2s ease;border:0 solid transparent;inset:0;flex:1 1 0;white-space:nowrap;height:calc(var(--cine-space-12) * 1px);transform:rotate(45deg)}');
  // 회귀: 문자열 · url 안의 괄호와 'var(' 는 구조로 읽지 않고, 토큰으로 만든 색 함수는 통째로 리터럴이 아니며(직접 적힌 알파만), 100cqw 는 크기 속성에서만 제외
  const r3 = run('.z{content:"a) var(--nope2) (";background:url("x(1).png") var(--cine-cream);color:rgb(from var(--cine-cream) r g b / 0.38);border-color:rgb(from var(--cine-cream) r g b);padding:100cqw;width:100cqw;font-family:"Noto Sans, KR",sans-serif}');
  const got3 = r3.viol.map(v => v.kind + ' ' + v.value); const want3 = ['C 리터럴(색 함수 안의 수) 0.38 ← rgb(from § r g b / 0.38)', 'C 리터럴(길이(화면 · 컨테이너 단위)) 100cqw', 'C 리터럴(글꼴 이름) Noto Sans, KR'];
  console.log('회귀 사례: ' + got3.join(' | '));
  const want2 = ['C 리터럴(색 이름) red', 'C 리터럴(색) oklch(70% 0.1 200)', 'C 리터럴(길이(화면 · 컨테이너 단위)) 50cqw', 'C 리터럴(색) hwb(0 0% 0%)', 'C 리터럴(길이) 4px', 'C 리터럴(글자 굵기) bold', 'C 리터럴(색 이름) white', 'C 리터럴(길이) 1777px'];
  const got2 = b2.viol.map(v => v.kind + ' ' + v.value); const ok2 = JSON.stringify(got2) === JSON.stringify(want2) && g2.viol.length === 0 && JSON.stringify(got3) === JSON.stringify(want3);
  console.log('리터럴 보강 위반 예시: ' + got2.join(' | ')); console.log('리터럴 보강 정상 예시: ' + g2.viol.length + '건' + (g2.viol.length ? ' ' + JSON.stringify(g2.viol) : ''));
  const ok = JSON.stringify(fAllow) === '[0,1,1,1]' && ok2 && kinds.has('A') && kinds.has('B') && kinds.has('C') && b.viol.length >= 6 && g.viol.length === 0 && fk.has('F') && fk.has('G') && fg.viol.length === 0;
  console.log('위반 예시: ' + b.viol.length + '건 (' + b.viol.map(v => v.kind + ' ' + v.value).join(' | ') + ')');
  console.log('정상 예시: ' + g.viol.length + '건' + (g.viol.length ? ' ' + JSON.stringify(g.viol) : ''));
  console.log(ok ? '자체 검증 통과: 위반 예시는 실패, 정상 예시는 통과' : '자체 검증 실패');
  process.exit(ok ? 0 : 1);
}

const root = path.resolve(args.root || path.join(__dirname, '../..'));
const compDir = path.join(root, 'ui545/components');
const read = p => fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
// --only=basic | a.css,b.css : 그 파일만 판정한다(13-A용 Basic 전용 gate). Master 층(H · I · J)은 섞지 않는다. 미정의 var 판정에는 전체 부품의 정의를 그대로 쓴다.
const allFiles = fs.existsSync(compDir) ? fs.readdirSync(compDir).filter(f => f.endsWith('.css')).sort().map(f => ({ name: f, css: read(path.join(compDir, f)) })) : [];
const only = args.only ? (args.only === 'basic' ? BASIC : String(args.only).split(',').map(x => x.trim()).filter(Boolean)) : null;
const files = only ? allFiles.filter(f => only.includes(f.name)) : allFiles;
const tokenDefs = definedIn(read(path.join(root, 'ui545/tokens/tokens.css')));
const defined = new Set([...tokenDefs, ...allFiles.flatMap(f => [...definedIn(f.css)])]);
const legacyDefs = new Set([...definedIn(read(path.join(root, 'ui545/app.css'))), ...definedIn(read(path.join(root, 'ui545/proto.css')))]);
const allow = args.allow ? JSON.parse(read(path.resolve(args.allow)) || '[]') : [];
let bind = null, fatal = [];
if (!files.length && !args['allow-empty']) fatal.push('부품 CSS가 없음: ' + compDir);
if (only) for (const o of only) if (!allFiles.some(f => f.name === o)) fatal.push('--only 에 적은 파일이 없음: ' + o);
if (!args['no-bindings']) {
  const mapPath = path.resolve(args.map || path.join(root, 'ui545/tokens/tokens.map.json')), boundPath = path.resolve(args.bound || path.join(__dirname, 'r3/basic-bound-ids.json'));
  if (!fs.existsSync(mapPath)) fatal.push('tokens.map.json 없음(12-2 토큰이 들어온 저장소 상태에서 실행): ' + mapPath);
  else if (!fs.existsSync(boundPath)) fatal.push('basic-bound-ids.json 없음: ' + boundPath);
  else {
    const map = JSON.parse(read(mapPath)), bjson = JSON.parse(read(boundPath)), bfiles = bjson.files || {};
    // 묶인 ID 목록은 수정안까지 적용한 계약에서 파생된 것이어야 한다: 목록에 적힌 계약 · 수정안 지문 = 잠금 파일의 지문
    if (!args.bound) { const lk = f => { const q = path.join(__dirname, 'r3', f); return fs.existsSync(q) ? JSON.parse(read(q)).sha256 : null; }; const cs = lk('basic-contract.lock.json'), as = lk('basic-contract-amendment.lock.json'), src = bjson.source || {};
      if (!cs || src.contractSha256 !== cs) fatal.push('basic-bound-ids.json 이 잠긴 계약에서 파생된 것이 아님(계약 지문 불일치) — binding-propagation-check.cjs --write-bound-ids 로 다시 만든다');
      const locks = [as]; for (let n = 2; lk('basic-contract-amendment-' + n + '.lock.json'); n++) locks.push(lk('basic-contract-amendment-' + n + '.lock.json')); const have = src.amendments || (src.amendmentSha256 ? [src.amendmentSha256] : []);
      if (JSON.stringify(have) !== JSON.stringify(locks.filter(Boolean))) fatal.push('basic-bound-ids.json 이 잠긴 수정안 전부(순서대로)까지 적용된 것이 아님(수정안 지문 불일치)'); }
    if (!map.variables || !Object.keys(map.variables).length) fatal.push('tokens.map.json 에 변수가 없음');
    for (const b of BASIC) { if (!bfiles[b] || !(bfiles[b].ids || []).length) fatal.push('바인딩 ID 집합이 비어 있음: ' + b); if (!files.some(f => f.name === b)) fatal.push('필수 Basic 부품 CSS 없음: ' + b); }
    bind = { map, files: bfiles, tokenNames: new Set(Object.values(map.variables || {}).map(v => v.name).concat(map.asisKeep || [], map.asisFrozen || [])) };
  }
}
// 예외는 좁게: 파일 · 종류 · 선택자 · 속성 · 값 · 사유 · 승인자가 모두 있어야 한다
for (const a of allow) if (!a || !a.file || !a.kind || !a.ctx || !a.prop || !a.value || !a.reason || !a.approvedBy) fatal.push('예외 형식 오류(file · kind · ctx · prop · value · reason · approvedBy 필수): ' + JSON.stringify(a));
for (const a of allow) if (a && a.kind && a.kind[0] === 'F' && !(Array.isArray(a.uses) && a.uses.length && a.uses.every(u => Array.isArray(u) && u.length === 2 && u[0] && u[1]))) fatal.push('예외 형식 오류: F(바인딩 밖 토큰) 예외에는 uses(그 토큰을 쓰는 [선택자, 속성] 목록)가 필요: ' + JSON.stringify(a).slice(0, 120));
if (fatal.length) { console.error('구조 검사 실패(검사 대상 누락):\n- ' + fatal.join('\n- ')); process.exit(1); }
const { rows, viol } = check(files, defined, allow, bind);
// Master 층(탐지): Basic이 아닌 부품 CSS 전체 ↔ Master 49패밀리의 바인딩 변수 합집합
let master = null;
if (bind && !only) {
  const mp = path.resolve(args.master || path.join(__dirname, 'r3/master-bound-ids.json'));
  if (!fs.existsSync(mp)) { console.error('구조 검사 실패(검사 대상 누락):\n- master-bound-ids.json 없음: ' + mp); process.exit(1); }
  const mb = JSON.parse(read(mp)); if (!(mb.families || []).length) { console.error('구조 검사 실패: master-bound-ids.json 이 비어 있음'); process.exit(1); }
  const expect = new Map(), ext = new Set(mb.externalIds || []);
  for (const f of mb.families) for (const id of f.tokenIds) { const v = bind.map.variables[id]; if (v) expect.set(v.name, v.path); }
  const basicNames = new Set(); for (const b of BASIC) for (const id of bind.files[b].ids) { const v = bind.map.variables[id]; if (v) basicNames.add(v.name); }
  const used = new Set(); let basicUse = 0;
  for (const f of files) if (!BASIC.includes(f.name)) { for (const d of parse(f.css)) for (const v of splitVars(d.val).vars) if (bind.tokenNames.has(v.name)) used.add(v.name); basicUse += (f.css.replace(/\/\*[\s\S]*?\*\//g, '').match(BASIC_CLASS) || []).length; }
  const H = [...used].filter(n => !expect.has(n) && !basicNames.has(n)), I = [...expect.keys()].filter(n => !used.has(n));
  const need = mb.families.reduce((a, f) => a + (f.basicInstances || 0), 0);
  for (const n of H) viol.push({ file: '(Master 전체)', kind: 'H Master 바인딩 밖 토큰', ctx: '(Master CSS 전체)', prop: '-', value: n });
  for (const n of I) viol.push({ file: '(Master 전체)', kind: 'I Master 바인딩 미사용', ctx: '(Master CSS 전체)', prop: expect.get(n), value: n });
  if (basicUse < need) viol.push({ file: '(Master 전체)', kind: 'J Basic 재사용 부족', ctx: '(Master CSS 전체)', prop: 'Figma 직접 인스턴스 ' + need, value: 'Basic 클래스 사용 ' + basicUse });
  master = { families: mb.families.length, expect: expect.size, used: used.size, H: H.length, I: I.length, need, basicUse, ext: ext.size };
}
const sum = k => rows.reduce((n, r) => n + r[k], 0);
const L = [];
L.push('# 구조 검사 결과 (1·2차)' + (only ? ' — ' + only.join(' · ') + ' 전용' : ''), '', '- 대상: `' + path.relative(process.cwd(), compDir) + '` 부품 CSS ' + files.length + '개, 토큰 정의 ' + tokenDefs.size + '개(`ui545/tokens/tokens.css`)', '- 위반 합계(A·B·C·F·G·H·I·J): **' + viol.length + '건** · 예외 처리 ' + sum('allowed') + '건', '', '| 파일 | 선언 | A 미정의 var | B 리터럴 fallback | C 디자인 리터럴 | F 바인딩 밖 토큰 | G 바인딩 미사용 | D 값 이름 primitive 참조(참고) | E Basic 클래스 사용(참고) |', '|---|---|---|---|---|---|---|---|---|');
for (const r of rows) L.push('| ' + r.file + ' | ' + r.decl + ' | ' + r.A + ' | ' + r.B + ' | ' + r.C + ' | ' + (BASIC.includes(r.file) && bind ? r.F : '—') + ' | ' + (BASIC.includes(r.file) && bind ? r.G : '—') + ' | ' + r.D + ' | ' + (BASIC.includes(r.file) ? '—' : r.E) + ' |');
L.push('| **합계** | ' + sum('decl') + ' | ' + sum('A') + ' | ' + sum('B') + ' | ' + sum('C') + ' | ' + sum('F') + ' | ' + sum('G') + ' | ' + sum('D') + ' | ' + sum('E') + ' |', '');
if (master) L.push('- Master 층(탐지): 패밀리 ' + master.families + ' · Figma가 묶은 변수 ' + master.expect + '개 · Master CSS가 쓰는 토큰 ' + master.used + '개 → **H 바인딩 밖 ' + master.H + ' · I 미사용 ' + master.I + '** · Basic 직접 인스턴스 ' + master.need + '개 대비 Basic 클래스 사용 ' + master.basicUse + '회 · 외부 변수 ' + master.ext + '종(판정 제외)');
for (const r of rows) if (r.metadata && r.metadata.length) L.push('- ' + r.file + ': 비표시 메타데이터 변수 ' + r.metadata.length + '개(칠해지지 않는 컨테이너의 바인딩 — 판정 제외, 통과 아님) ' + r.metadata.join(', '));
const byKind = {}; for (const v of viol) byKind[v.kind] = (byKind[v.kind] || 0) + 1;
L.push('종류별: ' + Object.entries(byKind).map(([k, n]) => k + ' ' + n).join(' · '), '');
const undef = [...new Set(viol.filter(v => v.kind[0] === 'A').map(v => v.value))];
if (undef.length) L.push('미정의 var 이름: ' + undef.map(n => '`' + n + '`' + (legacyDefs.has(n) ? '(app.css/proto.css에만 정의)' : '')).join(', '), '');
{ const fu = viol.filter(v => v.kind[0] === 'F' && v.uses); if (fu.length) { L.push('## F 바인딩 밖 토큰이 쓰인 자리', '', '| 파일 | 토큰 | 선택자 | 속성 |', '|---|---|---|---|'); for (const v of fu) for (const [c, p] of v.uses) L.push('| ' + v.file + ' | `' + v.value + '` | `' + c.replace(/\|/g, '\\|') + '` | `' + p + '` |'); L.push(''); } }
L.push('## 위반 목록', '', '| 파일 | 종류 | 선택자 | 속성 | 값 |', '|---|---|---|---|---|');
for (const v of viol) L.push('| ' + v.file + ' | ' + v.kind + ' | `' + v.ctx.replace(/\|/g, '\\|') + '` | `' + v.prop + '` | `' + String(v.value).replace(/\|/g, '\\|') + '` |');
const report = L.join('\n') + '\n';
if (args.out) fs.writeFileSync(path.resolve(args.out), report);
console.log(L.slice(0, 8 + rows.length + 7).join('\n'));
const diag = args['no-bindings'] || args['allow-empty'];
console.log(viol.length ? '\n구조 검사 실패: 위반 ' + viol.length + '건' : diag ? '\n위반 0건이지만 진단 모드(--no-bindings/--allow-empty)라 승인 판정으로 쓸 수 없음' : '\n구조 검사 통과');
process.exit(viol.length || diag ? 1 : 0);
