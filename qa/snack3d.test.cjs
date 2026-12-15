/* 164 ⑤: 미리 만든 간식 3D 그림이 지금 3D 모델 · 그림 카메라 코드와 짝이 맞는지 확인.
   실패하면: NODE_PATH=<playwright> node scripts/build-snack-thumbs.cjs 로 다시 뽑는다. */
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const { snack3dHash } = require('../scripts/snack3d-source.cjs');
const man = (() => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'media/snack3d/manifest.js'), 'utf8'), ctx); return ctx.window.CINE_SNACK3D })();
test('164 ⑤: 간식 3D 그림 지문이 지금 모델 코드와 같다(모델을 고치면 그림을 다시 뽑아야 함)', () => {
  assert(man && man.src, 'manifest 없음');
  assert.equal(man.src, snack3dHash(ROOT), '3D 모델/카메라 코드가 바뀜 → scripts/build-snack-thumbs.cjs 다시 실행');
});
test('164 ⑤: manifest 에 적힌 그림 파일이 모두 있다', () => {
  for (const set of ['a', 'b']) for (const k of man[set]) assert(fs.existsSync(path.join(ROOT, 'media/snack3d', set, k + '.webp')), set + '/' + k + '.webp 없음');
});
