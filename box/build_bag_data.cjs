/* 가방 창이 쓰는 간식 이름 · 사진 경로를 게임 index.html 에서 그대로 뽑아 box/world/bag.json 으로 저장.  실행: node box/build_bag_data.cjs */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), t = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cut = (a, b) => { const i = t.indexOf(a); if (i < 0) throw new Error('못 찾음: ' + a); return t.slice(i, t.indexOf(b, i)); };
const fl = t.match(/const FL=\[\[.*?\]\];/)[0];
const it = new Function(fl + cut('const IT={', 'const FLOWERS=') + ';return IT')();
const win = {}; new Function('window', 'setTimeout', cut('(function(){const B=\'qa95_assets/snack/\'', '/* 미리 받아 두면') + '})()')(win, () => {});
const src = win.QA287SNACK; src.openchoc = src.openchoc || t.match(/ASSET\s*=\s*'([^']+)'/)[1] + 'opening-chocolate.png';
for (const [k, p] of Object.entries(src)) if (!fs.existsSync(path.join(root, p))) throw new Error('사진 없음: ' + k + ' ' + p);
fs.writeFileSync(path.join(__dirname, 'world/bag.json'), JSON.stringify({ names: Object.fromEntries(Object.entries(it).map(([k, v]) => [k, v])), photos: src }));
console.log(Object.keys(it).length + '종 이름, ' + Object.keys(src).length + '종 사진 / 사진 없는 것:', Object.keys(it).filter(k => !src[k]).join(' '));
