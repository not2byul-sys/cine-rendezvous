// Figma 핸드오프 토큰 JSON(r3) → ui545/tokens/tokens.css + tokens.map.json (빌드 시점 정적 생성, 런타임 생성 아님)
// 사용: node scripts/build-design-tokens.mjs <핸드오프 r3/tokens 디렉터리> [--check]
//   예: git archive origin/design-handoff-20261203 docs/design-handoff-20261203/r3 | tar -x -C /tmp/h && node scripts/build-design-tokens.mjs /tmp/h/docs/design-handoff-20261203/r3/tokens
//
// 기준(CLAUDE.md 9·10절, 2026-12-09 사용자 지시): 개발 UI = AS-IS, 최신 승인 Figma = TO-BE.
//   · r3의 모든 변수(8 컬렉션)를 Figma 값 그대로 CSS 변수로 내보낸다(TO-BE). Figma에 없는 값·이름은 만들지 않는다.
//   · 이 단계(토큰 추가)에서는 기존 화면이 바뀌지 않아야 한다. 그래서 옛 이름 중
//       (a) 이어받는 Figma 변수가 없는 이름은 "AS-IS 호환층"에 옛 선언 그대로,
//       (b) Figma 값이 달라졌는데 현재 코드가 쓰는 이름은 scripts/design-tokens/asis-freeze.json 에 올려 옛 값으로 둔다.
//     (b)의 Figma 변수는 경로 기반 이름(--ds-…)으로 TO-BE 값을 함께 내보낸다. 소비처를 Figma 바인딩 근거로 옮기면 고정 목록에서 뺀다(G5에서 0).
// 이름 규칙: ① r2와 같은 변수 ID → r2 CSS 이름(scripts/design-tokens/r2-ids.json) ② webSyntax 있음 → 그 이름 ③ 그 외 → --ds-<컬렉션 키>-<slug(경로)>.
//   이름 충돌은 덮어쓰지 않고 빌드 실패.
// 단위 규칙: 옛 이름이 있는 변수는 AS-IS의 단위(px/수)를 따른다. 새 변수는 scope 없는 원시 수·FONT_WEIGHT·OPACITY·opacity/* 는 단위 없는 수, 그 외 FLOAT는 px.
//   px 변수가 단위 없는 수를 참조하면 calc(var() * 1px). BOOLEAN은 1/0. STRING은 '값', sans-serif(글꼴 이름).
// 모드: Responsive = :root(PC) + @media (max-width:480px)(Mobile, 핸드오프 README 기준) · Surface = :root(On dark) + [data-cine-surface="light"]
//   Overlay Geometry = [data-cine-overlay="detail|reward|invitation|pov"](Mobile은 미디어 쿼리) · custom-center · custom-bottom, :root 는 기본 모드
//   Overlay Media type = [data-cine-media="…"], :root 는 기본 모드
import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const dir = argv.find(a => !a.startsWith('--')), check = argv.includes('--check');
if (!dir) { console.error('r3 tokens 디렉터리 필요'); process.exit(1); }
const local = p => new URL(p, import.meta.url);
const COLLECTIONS = [['palette', 'pal'], ['color', 'color'], ['typography', 'type'], ['dimension', 'dim'], ['responsive', 'rsp'], ['surface', 'surface'], ['overlay-geometry', 'ovg'], ['overlay-media-type', 'ovm']];
const MOBILE = '@media (max-width:480px)';
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ── 입력
const cols = COLLECTIONS.map(([f, key]) => ({ key, file: f, ...JSON.parse(fs.readFileSync(path.join(dir, f + '.json'), 'utf8')) }));
const r2ids = JSON.parse(fs.readFileSync(local('./design-tokens/r2-ids.json'), 'utf8'));
const freezeList = JSON.parse(fs.readFileSync(local('./design-tokens/asis-freeze.json'), 'utf8'));
const freeze = new Set(freezeList.map(x => x.name));
const asisCss = fs.readFileSync(local('./design-tokens/asis-r2.css'), 'utf8');
let manifest = null; try { manifest = JSON.parse(fs.readFileSync(path.join(dir, '..', 'EXPORT-MANIFEST.json'), 'utf8')); } catch (e) {}

// ── AS-IS(12/03 r2 기준 현재 tokens.css) 선언과 계산값
export function parseTokenCss(css) {
  const root = new Map(), mobile = new Map(), scoped = [];
  let block = null;
  for (const line of css.split('\n')) {
    if (/\{$/.test(line)) { block = line; continue; }
    if (/^\}+$/.test(line)) { block = null; continue; }
    const m = line.match(/^ {2}(--[^\s:;(){}]+):(.*);$/); if (!m || !block) continue;
    if (block === ':root{') root.set(m[1], m[2]);
    else if (block === MOBILE + '{:root{') mobile.set(m[1], m[2]);
    else scoped.push([block, m[1], m[2]]);
  }
  return { root, mobile, scoped };
}
export function resolveValue(t, name, isMobile, depth = 0) {
  const v = isMobile && t.mobile.has(name) ? t.mobile.get(name) : t.root.get(name);
  if (v === undefined || depth > 24) return undefined;
  let m = v.match(/^var\((--[^\s,()]+)\)$/); if (m) return resolveValue(t, m[1], isMobile, depth + 1);
  m = v.match(/^calc\(var\((--[^\s,()]+)\) \* 1px\)$/); if (m) { const r = resolveValue(t, m[1], isMobile, depth + 1); return r === undefined ? undefined : r + 'px'; }
  return v;
}
const asis = parseTokenCss(asisCss);
const asisKind = name => { const r = resolveValue(asis, name, false); return r === undefined ? null : /^-?[\d.]+px$/.test(r) ? 'px' : /^-?[\d.]+$/.test(r) ? 'num' : null; };

// ── 이름
const byId = new Map();
for (const c of cols) for (const v of c.variables) byId.set(v[0], { id: v[0], v, c });
const baseName = e => r2ids[e.id] || (e.v[5] ? e.v[5].replace(/^var\((.*)\)$/, '$1') : null) || pathName(e);
const pathName = e => '--ds-' + e.c.key + '-' + slug(e.v[1]);
const outName = e => freeze.has(baseName(e)) ? pathName(e) : baseName(e);
const owner = new Map();
for (const e of byId.values()) { const n = outName(e); if (owner.has(n)) throw new Error('이름 충돌 ' + n + ' : ' + owner.get(n).v[1] + ' ↔ ' + e.v[1]); owner.set(n, e); }
for (const n of freeze) if (!asis.root.has(n)) throw new Error('고정 목록의 이름이 AS-IS에 없음: ' + n);

// ── 단위·값
const kindMemo = new Map();
function kind(e) {
  if (kindMemo.has(e.id)) return kindMemo.get(e.id);
  const t = e.v[2], sc = e.v[4]; let k;
  if (t === 'COLOR') k = 'color'; else if (t === 'STRING') k = 'str'; else if (t === 'BOOLEAN') k = 'bool';
  else k = (asis.root.has(baseName(e)) && asisKind(baseName(e))) || ((!sc.length || sc.includes('FONT_WEIGHT') || sc.includes('OPACITY') || /^opacity\//.test(e.v[1])) ? 'num' : 'px');
  kindMemo.set(e.id, k); return k;
}
const hex2 = n => Math.round(n * 255).toString(16).padStart(2, '0');
function literal(e, val) {
  const k = kind(e);
  if (k === 'color') { const a = Math.round((val.a === undefined ? 1 : val.a) * 255); return '#' + hex2(val.r) + hex2(val.g) + hex2(val.b) + (a === 255 ? '' : hex2(val.a)); }
  if (k === 'str') return `'${val}', sans-serif`;
  if (k === 'bool') return val ? '1' : '0';
  const n = +(+val).toFixed(4); return k === 'px' ? n + 'px' : String(n);
}
// 별칭을 끝까지 따라가 숫자 리터럴을 얻는다(단위가 맞지 않는 참조를 값으로 풀 때만 사용)
function numberOf(e, modeId, depth = 0) {
  const val = modeId in e.v[3] ? e.v[3][modeId] : e.v[3][e.c.collection.defaultMode];
  if (val && val.type === 'VARIABLE_ALIAS') { if (depth > 24) throw new Error('순환 별칭 ' + e.v[1]); return numberOf(byId.get(val.id), modeId, depth + 1); }
  return +(+val).toFixed(4);
}
const unitNotes = [];
function fmt(e, modeId) {
  const val = e.v[3][modeId];
  if (val === undefined) throw new Error('모드 값 누락 ' + e.v[1] + ' @' + modeId);
  if (val && val.type === 'VARIABLE_ALIAS') {
    const t = byId.get(val.id); if (!t) throw new Error('미정의 별칭 ' + e.v[1] + ' → ' + val.id);
    const k = kind(e), tk = kind(t);
    if (k === tk) return `var(${outName(t)})`;
    if (k === 'px' && tk === 'num') return `calc(var(${outName(t)}) * 1px)`;
    if (k === 'num' && tk === 'px') { unitNotes.push(e.v[1] + ' → ' + t.v[1]); return String(numberOf(t, modeId)); } // AS-IS 단위(수)를 지키기 위해 값으로 풂
    throw new Error(`타입 불일치 ${e.v[1]}(${k}) → ${t.v[1]}(${tk})`);
  }
  return literal(e, val);
}
// 순환 별칭 검사
for (const e of byId.values()) for (const m of Object.keys(e.v[3])) { let cur = e, n = 0; for (;;) { const x = cur.v[3][m in cur.v[3] ? m : cur.c.collection.defaultMode]; if (!(x && x.type === 'VARIABLE_ALIAS')) break; cur = byId.get(x.id); if (!cur) throw new Error('미정의 별칭 ' + e.v[1]); if (++n > 24) throw new Error('순환 별칭 ' + e.v[1]); } }

// ── 출력
const out = [], emitted = new Set(); let count = 0;
const decls = (c, modeId) => c.variables.map(v => `  ${outName(byId.get(v[0]))}:${fmt(byId.get(v[0]), modeId)};`);
const block = (head, lines, tail = '}') => out.push(head, ...lines, tail);
const modeSlug = s => slug(s.replace(/·/g, ' '));
for (const c of cols) {
  const modes = c.collection.modes, n = c.variables.length;
  c.variables.forEach(v => { emitted.add(outName(byId.get(v[0]))); count++; });
  out.push(`/* ${c.collection.name} (${n})${modes.length > 1 ? ' · 모드 ' + modes.map(m => m.name).join(' / ') : ''} */`);
  if (modes.length === 1) { block(':root{', decls(c, modes[0].modeId)); continue; }
  if (c.key === 'rsp') { block(':root{', decls(c, modes[0].modeId)); block(MOBILE + '{:root{', decls(c, modes[1].modeId), '}}'); continue; }
  if (c.key === 'surface') { block(':root{', decls(c, modes[0].modeId)); block(`[data-cine-surface="${modeSlug(modes[1].name).replace(/^on-/, '')}"]{`, decls(c, modes[1].modeId)); continue; }
  block(':root{', decls(c, c.collection.defaultMode));
  if (c.key === 'ovg') {
    for (const m of modes) {
      const mm = m.name.match(/^(.*?)\s*·\s*(PC|Mobile)$/);
      if (!mm) block(`[data-cine-overlay="${modeSlug(m.name)}"]{`, decls(c, m.modeId));
      else if (mm[2] === 'PC') block(`[data-cine-overlay="${modeSlug(mm[1])}"]{`, decls(c, m.modeId));
      else block(`${MOBILE}{[data-cine-overlay="${modeSlug(mm[1])}"]{`, decls(c, m.modeId), '}}');
    }
  } else for (const m of modes) block(`[data-cine-media="${modeSlug(m.name)}"]{`, decls(c, m.modeId));
}
const total = cols.reduce((a, c) => a + c.variables.length, 0);
if (count !== total || emitted.size !== total) throw new Error('변수 수 ' + emitted.size + ' ≠ 원본 ' + total);

// AS-IS 호환층: r3가 이름을 이어받지 않은 옛 이름(그대로) + 고정 목록(옛 계산값)
const legacy = [...asis.root.keys()].filter(n => !emitted.has(n));
const keep = legacy.filter(n => !freeze.has(n)), frozen = legacy.filter(n => freeze.has(n));
for (const n of freeze) if (!frozen.includes(n)) throw new Error('고정 목록 이름을 r3 변수가 그대로 쓰고 있음(이름 규칙 확인): ' + n);
out.push(`/* AS-IS 호환층(임시) · Figma r3에 같은 ID·webSyntax가 없는 옛 이름 (${keep.length}) — 옛 선언 그대로. 소비처를 r3 토큰으로 옮긴 뒤 G5에서 정리 */`);
block(':root{', keep.map(n => `  ${n}:${asis.root.get(n)};`));
const keepMobile = keep.filter(n => asis.mobile.has(n));
if (keepMobile.length) block(MOBILE + '{:root{', keepMobile.map(n => `  ${n}:${asis.mobile.get(n)};`), '}}');
out.push(`/* AS-IS 고정(임시) · Figma 값이 달라졌지만 현재 코드가 쓰는 이름 (${frozen.length}) — 옛 계산값. TO-BE 값은 위 --ds-* 이름. scripts/design-tokens/asis-freeze.json */`);
block(':root{', frozen.map(n => `  ${n}:${resolveValue(asis, n, false)};`));
const frozenMobile = frozen.filter(n => resolveValue(asis, n, true) !== resolveValue(asis, n, false));
if (frozenMobile.length) block(MOBILE + '{:root{', frozenMobile.map(n => `  ${n}:${resolveValue(asis, n, true)};`), '}}');

const src = manifest ? `${manifest.revision} · 원본 커밋 ${String(manifest.rawSnapshotCommit || '').slice(0, 7)}` : 'r3';
out.unshift(`/* 자동 생성: scripts/build-design-tokens.mjs — 직접 수정 금지. 원천: design-handoff-20261203 ${src} tokens/*.json (Figma 변수 ${total}개) + AS-IS 호환층 ${keep.length} · 고정 ${frozen.length} */`);
const css = out.join('\n') + '\n';

// 미정의 참조 검사
const defined = new Set([...css.matchAll(/^ {2}(--[^\s:;(){}]+):/gm)].map(m => m[1]));
for (const m of css.matchAll(/var\((--[^\s,()]+)\)/g)) if (!defined.has(m[1])) throw new Error('미정의 참조 ' + m[1]);

// ID → CSS 이름 표(구조 검사·부품 재연결에서 "Figma 바인딩 변수 → 써야 할 CSS 변수"를 찾는 용도)
const map = { revision: manifest ? manifest.revision : 'r3', rawSnapshotCommit: manifest ? manifest.rawSnapshotCommit : null, counts: { figma: total, asisKeep: keep.length, asisFrozen: frozen.length }, variables: {}, asisKeep: keep, asisFrozen: frozen, unitResolved: unitNotes };
for (const e of byId.values()) { const o = { name: outName(e), path: e.v[1], collection: e.c.collection.name, type: e.v[2], unit: kind(e) }; if (outName(e) !== baseName(e)) o.asisName = baseName(e); if (r2ids[e.id]) o.sameIdAsR2 = true; map.variables[e.id] = o; }
const mapJson = JSON.stringify(map, null, 1) + '\n';

const target = local('../ui545/tokens/tokens.css'), mapTarget = local('../ui545/tokens/tokens.map.json');
if (check) {
  if (fs.readFileSync(target, 'utf8') !== css || fs.readFileSync(mapTarget, 'utf8') !== mapJson) { console.error('tokens.css / tokens.map.json 불일치'); process.exit(1); }
  console.log('OK', total, '+', keep.length, '+', frozen.length);
} else { fs.writeFileSync(target, css); fs.writeFileSync(mapTarget, mapJson); console.log('wrote', total, 'figma +', keep.length, 'keep +', frozen.length, 'frozen ·', css.length, 'bytes', unitNotes.length ? '· 값으로 푼 참조 ' + unitNotes.length : ''); }
