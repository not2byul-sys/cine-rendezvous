/* 164 ⑤: 간식 3D 그림의 원본(3D 모델 · 그림 찍는 카메라) 코드를 index.html 에서 잘라 지문(sha1)을 만든다.
   build-snack-thumbs.cjs 가 그림을 뽑을 때 이 지문을 manifest 에 적고, qa/snack3d.test.cjs 가 지금 코드와 비교한다.
   모델을 고쳤는데 그림을 다시 뽑지 않으면 테스트가 실패한다. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
function block(src, head) {
  const i = src.indexOf(head); if (i < 0) throw new Error('원본 코드를 찾지 못함: ' + head);
  let d = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) { const c = src[k]; if (c === '{') d++; else if (c === '}') { d--; if (d === 0) return src.slice(i, k + 1); } }
  throw new Error('괄호가 닫히지 않음: ' + head);
}
const HEADS = ['function itemMesh(k){', 'function thumb(k){const _p=(window.QA287SNACK', 'const thumb=k=>{const _p=(window.QA287SNACK'];
function snack3dHash(root) {
  const src = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  /* 미리 만든 그림을 고르는 한 줄(manifest 확인)은 지문에서 뺀다 — 그림 내용과 무관 */
  const body = HEADS.map(h => block(src, h).replace(/\{const f=window\.CINE_SNACK3D;[^}]*\}/g, '')).join('\n');
  return crypto.createHash('sha1').update(body).digest('hex').slice(0, 16);
}
module.exports = { snack3dHash };
