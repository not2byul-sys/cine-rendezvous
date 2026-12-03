// Figma 핸드오프 토큰 JSON → ui545/tokens/tokens.css (빌드 시점 정적 생성, 런타임 생성 아님)
// 사용: node scripts/build-design-tokens.mjs <핸드오프 tokens 디렉터리> [--check]
import fs from 'node:fs';
import path from 'node:path';
const dir = process.argv[2], check = process.argv.includes('--check');
if (!dir) { console.error('tokens 디렉터리 필요'); process.exit(1); }
const FILES = ['primitives', 'semantic', 'responsive', '3d-primitives', '3d-semantic'];
const cols = FILES.map(f => JSON.parse(fs.readFileSync(path.join(dir, f + '.json'), 'utf8')));
const byId = new Map(), nameOf = new Map();
cols.forEach((c, ci) => c.variables.forEach(v => byId.set(v[0], { v, ci, modes: c.collection.modes })));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// 이름 규칙: webSyntax가 있으면 그대로(Figma 원천), 없으면 컬렉션 접두어 + 슬러그
const PFX = ['--ds-p-', '--cine-', '--', '--ds-3dp-', '--cine-3d-'];
function cssName(id) {
  if (nameOf.has(id)) return nameOf.get(id);
  const { v, ci } = byId.get(id);
  const n = v[5] ? v[5].replace(/^var\((.*)\)$/, '$1') : PFX[ci] + slug(v[1]);
  nameOf.set(id, n); return n;
}
// 단위: 원시 숫자(primitives)는 단위 없는 값(400이 굵기·크기로 공용). 소비 변수는 FONT_WEIGHT만 그대로, 그 외 FLOAT는 calc(var()*1px)
const hex2 = n => Math.round(n * 255).toString(16).padStart(2, '0');
function fmt(v, val) {
  if (val && val.type === 'VARIABLE_ALIAS') {
    const t = byId.get(val.id);
    return v[2] === 'FLOAT' && t.ci === 0 && !v[4].includes('FONT_WEIGHT') ? `calc(var(${cssName(val.id)}) * 1px)` : `var(${cssName(val.id)})`;
  }
  if (v[2] === 'COLOR') { const a = Math.round(val.a * 255); return '#' + hex2(val.r) + hex2(val.g) + hex2(val.b) + (a === 255 ? '' : hex2(val.a)); }
  if (v[2] === 'STRING') return `'${val}', sans-serif`;
  const n = +(+val).toFixed(4);
  // 소비 컬렉션(semantic/responsive)의 리터럴 길이 변수는 px 단위 부여. FONT_WEIGHT 등 단위 없는 값은 그대로
  if (v[2] === 'FLOAT' && byId.get(v[0]).ci >= 1 && /^(ALL_SCOPES|WIDTH_HEIGHT|CORNER_RADIUS|GAP|STROKE_FLOAT)/.test(v[4][0] || '') && !v[4].includes('FONT_WEIGHT')) return n + 'px';
  return String(n);
}
const out = ['/* 자동 생성: scripts/build-design-tokens.mjs — 직접 수정 금지. 원천: design-handoff-20261203 tokens/*.json (' + cols.reduce((a, c) => a + c.variables.length, 0) + ' 변수) */'];
const seen = new Set(); let count = 0;
FILES.forEach((f, ci) => {
  const c = cols[ci], modes = c.collection.modes;
  if (modes.length === 1) {
    out.push(`/* ${c.collection.name} (${c.variables.length}) */`, ':root{');
    c.variables.forEach(v => { const n = cssName(v[0]); if (seen.has(n)) throw new Error('중복 ' + n); seen.add(n); count++; out.push(`  ${n}:${fmt(v, v[3][modes[0].modeId])};`); });
    out.push('}');
  } else {
    // 모드: 첫 모드(PC)=:root, 두 번째(Mobile)=≤480px (README 기준)
    const emit = m => c.variables.map(v => `  ${cssName(v[0])}:${fmt(v, v[3][m.modeId])};`);
    c.variables.forEach(v => { const n = cssName(v[0]); if (seen.has(n)) throw new Error('중복 ' + n); seen.add(n); count++; });
    out.push(`/* ${c.collection.name} (${c.variables.length}) · 모드 ${modes[0].name} */`, ':root{', ...emit(modes[0]), '}',
      `/* 모드 ${modes[1].name} */`, '@media (max-width:480px){:root{', ...emit(modes[1]), '}}');
  }
});
const total = cols.reduce((a, c) => a + c.variables.length, 0);
if (count !== total) throw new Error('변수 수 ' + count + ' ≠ 원본 ' + total);
const css = out.join('\n') + '\n';
const target = new URL('../ui545/tokens/tokens.css', import.meta.url);
if (check) { if (fs.readFileSync(target, 'utf8') !== css) { console.error('tokens.css 불일치'); process.exit(1); } console.log('OK', count); }
else { fs.writeFileSync(target, css); console.log('wrote', count, css.length, 'bytes'); }
