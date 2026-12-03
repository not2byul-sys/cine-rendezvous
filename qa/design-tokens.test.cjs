// 디자인 토큰 CSS 정합 검사 (정적): 548 변수 중복 없음·var() 참조 해소·모드 정의
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const css = fs.readFileSync(path.join(__dirname, '../ui545/tokens/tokens.css'), 'utf8');
const rootDecls = [...css.matchAll(/^ {2}(--[\w-]+):(.*);$/gm)];
test('548개 변수 + 모바일 모드 55개 중복 정의(responsive) 구조', () => {
  const names = rootDecls.map(m => m[1]);
  const mobile = css.slice(css.indexOf('@media (max-width:480px)'), css.indexOf('/* CINÉ DS v1 · 3D Primitives'));
  const mobileNames = [...mobile.matchAll(/^ {2}(--[\w-]+):/gm)].map(m => m[1]);
  assert.strictEqual(mobileNames.length, 55);
  assert.strictEqual(new Set(names).size - 0, 548);
  assert.strictEqual(names.length, 548 + 55);
});
test('모든 var() 참조가 정의되어 있음', () => {
  const defined = new Set(rootDecls.map(m => m[1]));
  for (const m of rootDecls) for (const r of m[2].matchAll(/var\((--[\w-]+)\)/g)) assert.ok(defined.has(r[1]), m[1] + ' → ' + r[1]);
});
test('3D 변수는 --cine-3d-* / --ds-3dp-* 네임스페이스로 분리', () => {
  const d3 = rootDecls.filter(m => /^--(cine-3d-|ds-3dp-)/.test(m[1]));
  assert.strictEqual(d3.length, 143);
});
