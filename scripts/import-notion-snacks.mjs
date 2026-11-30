#!/usr/bin/env node
// Import the 29 exact Notion originals. Node 18+; no third-party packages.
// node scripts/import-notion-snacks.mjs --dir /path/to/exported/images
// or NOTION_TOKEN=<integration secret> node scripts/import-notion-snacks.mjs
// Run from repository root. The token and signed URLs are never written to disk.
// All source files are validated before any game assets or index.html are changed.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const manifest = [
  {
    "key": "cone",
    "name": "콘 아이스크림",
    "page": "4264e628d9ae81dd94f6c5106790ac09",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "빈티지_파리풍_바닐라_아이스크림_콘.png"
  },
  {
    "key": "cone",
    "name": "콘 아이스크림",
    "page": "4264e628d9ae81dd94f6c5106790ac09",
    "kind": "package",
    "field": "제품실사패키지",
    "filename": "Vintage_Cornet_Glace-Eistutensleeve.webp"
  },
  {
    "key": "cacahuete",
    "name": "구운 땅콩",
    "page": "4264e628d9ae81fdbb1deecee641c5e7",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "image.png"
  },
  {
    "key": "fruitc",
    "name": "과일 봉봉",
    "page": "4254e628d9ae8181a139cd9e9bed66b5",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "fruitc_c.png"
  },
  {
    "key": "fruitc",
    "name": "과일 봉봉",
    "page": "4254e628d9ae8181a139cd9e9bed66b5",
    "kind": "package",
    "field": "제품실사패키지",
    "filename": "fruitc_pkg_c.png"
  },
  {
    "key": "lemon",
    "name": "리모나드 에투알",
    "page": "4254e628d9ae81698ee8e556376e0d0f",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "lemon_c.png"
  },
  {
    "key": "lemon",
    "name": "리모나드 에투알",
    "page": "4254e628d9ae81698ee8e556376e0d0f",
    "kind": "package",
    "field": "제품실사패키지",
    "filename": "lemon_pkg_c.png"
  },
  {
    "key": "bebert",
    "name": "카라멜 베베르",
    "page": "4254e628d9ae810c901bd3cf2435824c",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "bebert_c.png"
  },
  {
    "key": "bebert",
    "name": "카라멜 베베르",
    "page": "4254e628d9ae810c901bd3cf2435824c",
    "kind": "package",
    "field": "제품실사패키지",
    "filename": "bebert_pkg_c.png"
  },
  {
    "key": "glacier",
    "name": "에스키모 노르",
    "page": "4254e628d9ae817eb5b1cad644b8e250",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "빈티지_초콜릿_아이스크림_패키지.webp"
  },
  {
    "key": "glacier",
    "name": "에스키모 노르",
    "page": "4254e628d9ae817eb5b1cad644b8e250",
    "kind": "package",
    "field": "제품실사패키지",
    "filename": "glacier_pkg_c.png"
  },
  {
    "key": "rivoli",
    "name": "쇼콜라 리볼리",
    "page": "4254e628d9ae819ca74be29da0eca951",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "rivoli_c.png"
  },
  {
    "key": "rivoli",
    "name": "쇼콜라 리볼리",
    "page": "4254e628d9ae819ca74be29da0eca951",
    "kind": "package",
    "field": "제품실사패키지",
    "filename": "rivoli_pkg_c.png"
  },
  {
    "key": "espresso",
    "name": "에스프레소",
    "page": "4254e628d9ae81f7ab25cce2596da640",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "레드_스트라이프_카페_에스프레소_컵.webp"
  },
  {
    "key": "creme",
    "name": "크림커피",
    "page": "4264e628d9ae81ad8439ca9172faa72b",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "아이보리_카페_크렘_컵과_소서.webp"
  },
  {
    "key": "cake",
    "name": "케이크",
    "page": "4254e628d9ae81119d7ed8313e6b5726",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "딸기잼_크림_케이크와_파티세리_상자.webp"
  },
  {
    "key": "croi",
    "name": "크루아상",
    "page": "4254e628d9ae81249cd3f57a14c75e0b",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "푸른_무늬_봉투의_황금_크루아상.png"
  },
  {
    "key": "croi",
    "name": "크루아상",
    "page": "4254e628d9ae81249cd3f57a14c75e0b",
    "kind": "package",
    "field": "제품실사패키지",
    "filename": "croissant_pkg_c.png"
  },
  {
    "key": "crokm",
    "name": "크로크 무슈",
    "page": "4254e628d9ae81429198d17c72c46fd6",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "파리_카페의_크로크무슈_샌드위치.png"
  },
  {
    "key": "wine",
    "name": "레드 와인",
    "page": "4254e628d9ae813b9854d8a03020006e",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "레드와인.webp"
  },
  {
    "key": "wwine",
    "name": "화이트 와인",
    "page": "4254e628d9ae818abdccef21990f542b",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "카페_랑데부_화이트_와인잔-2.webp"
  },
  {
    "key": "cheese",
    "name": "치즈 플레이트",
    "page": "4254e628d9ae8180ad83d51a2b942f4e",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "빈티지_프랑스식_치즈_플레이트.webp"
  },
  {
    "key": "eclair",
    "name": "에클레르",
    "page": "4264e628d9ae8145a4e2f2ea9be131bd",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "빈티지_수채화_초콜릿_에클레어.webp"
  },
  {
    "key": "vinchaud",
    "name": "뱅 쇼",
    "page": "4264e628d9ae8155b016e2d875ef3807",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "빈티지_글라스_머그의_뱅쇼_세트.webp"
  },
  {
    "key": "chocchaud",
    "name": "쇼콜라 쇼",
    "page": "4264e628d9ae81698fe5cb3821b1757c",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "빈티지_카페_쇼콜라_쇼드_세트.webp"
  },
  {
    "key": "liegeois",
    "name": "카페 리에주아",
    "page": "4264e628d9ae81a0aedeca865756fd49",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "빈티지_카페_리에주_디저트_글라스.webp"
  },
  {
    "key": "allonge",
    "name": "카페 알롱제",
    "page": "4264e628d9ae81ab88ede98fdd35e368",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "아이보리_세라믹_카페_컵과_쟁반.webp"
  },
  {
    "key": "reglisse",
    "name": "감초 봉봉",
    "page": "4264e628d9ae8122b36ee1f520bbe220",
    "kind": "product",
    "field": "제품실사이미지",
    "filename": "검은_감초_나선_사탕_파우치.png"
  },
  {
    "key": "reglisse",
    "name": "감초 봉봉",
    "page": "4264e628d9ae8122b36ee1f520bbe220",
    "kind": "package",
    "field": "제품실사패키지",
    "filename": "reglisse_pkg_c.png"
  }
];
const ix = process.argv.indexOf('--dir');
const dir = ix >= 0 ? process.argv[ix+1] : null;
const token = process.env.NOTION_TOKEN;
if (ix >= 0 && !dir) throw new Error('--dir requires a directory');
if (!dir && !token) throw new Error('Provide --dir with original attachments or NOTION_TOKEN with read access to the snack database');
const files = new Map();
async function walk(d) {
  for (const e of await fs.readdir(d,{withFileTypes:true})) {
    const p=path.join(d,e.name);
    if(e.isDirectory()) await walk(p);
    else if(e.isFile()) {
      const k=e.name.normalize('NFC');
      files.set(k,[...(files.get(k)||[]),p]);
    }
  }
}
if(dir) await walk(dir);
const pages = new Map();
async function getPage(id) {
  if(!pages.has(id)) {
    const res=await fetch('https://api.notion.com/v1/pages/'+id,{headers:{Authorization:'Bearer '+token,'Notion-Version':'2022-06-28'}});
    if(!res.ok) throw new Error('Notion page '+id+' HTTP '+res.status);
    pages.set(id,await res.json());
  }
  return pages.get(id);
}
async function getBytes(a) {
  if(dir) {
    const matches=files.get(a.filename)||[];
    assert.equal(matches.length,1,'Expected exactly one exported file: '+a.filename);
    return fs.readFile(matches[0]);
  }
  const page=await getPage(a.page);
  const matches=(page.properties[a.field]?.files||[]).filter(f=>String(f.name).normalize('NFC')===a.filename);
  assert.equal(matches.length,1,'Notion original changed or missing: '+a.filename);
  const f=matches[0];
  assert.equal(f.type,'file','Notion-hosted original required: '+a.filename);
  const url=new URL(f.file.url);
  assert.equal(url.protocol,'https:');
  const res=await fetch(url);
  if(!res.ok) throw new Error('Download '+a.filename+' HTTP '+res.status);
  return Buffer.from(await res.arrayBuffer());
}
function extOf(b) {
  if(b.length>=8&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'png';
  if(b.length>=12&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')return 'webp';
  if(b.length>=3&&b[0]===255&&b[1]===216&&b[2]===255)return 'jpg';
  throw new Error('Not a PNG, WebP or JPEG image');
}
const assets=[];
for (const a of manifest) {
  const bytes=await getBytes(a);
  const ext=extOf(bytes);
  const expected=path.extname(a.filename).toLowerCase().slice(1).replace('jpeg','jpg');
  assert.equal(ext,expected,'File format mismatch: '+a.filename);
  assets.push({...a,bytes,output:'qa95_assets/snack/notion/'+a.key+(a.kind==='package'?'_pkg':'')+'.'+ext});
}
assert.equal(new Set(assets.map(a=>a.output)).size,29);
const index=await fs.readFile('index.html','utf8');
const marker=' window.QA287SNACK=P;window.QA287PKG=G;';
assert.equal(index.split(marker).length,2,'QA287 anchor changed; inspect integration before proceeding');
const P=Object.fromEntries(assets.filter(a=>a.kind==='product').map(a=>[a.key,a.output]));
const G=Object.fromEntries(assets.filter(a=>a.kind==='package').map(a=>[a.key,a.output]));
const extras={cone:{nm:'콘 아이스크림 포장지',v:[{t:'Cornet glacé',s:''}]},croi:{nm:'크루아상 종이 봉지',v:[{t:'Croissant',s:''}]},reglisse:{nm:'감초 봉봉 포장지',v:[{t:'Réglisse',s:''}]}};
const begin=' /* NOTION_SNACK_ASSETS_BEGIN */',end=' /* NOTION_SNACK_ASSETS_END */';
let next=index;
const start=next.indexOf(begin);
if(start>=0){const finish=next.indexOf(end,start);assert.ok(finish>=0,'Incomplete previous import');next=next.slice(0,start)+next.slice(finish+end.length);}
const block=begin+'\n Object.assign(P,'+JSON.stringify(P)+');Object.assign(G,'+JSON.stringify(G)+');\n if(window.qa121Api)for(const [k,v] of Object.entries('+JSON.stringify(extras)+'))if(!window.qa121Api.D[k])window.qa121Api.D[k]=v;\n'+end+'\n';
next=next.replace(marker,block+marker);
await fs.mkdir('qa95_assets/snack/notion',{recursive:true});
for (const a of assets) await fs.writeFile(a.output,a.bytes);
await fs.writeFile('index.html',next);
console.log('Imported '+assets.length+' originals (21 products, 8 packages). Check git diff and run QA before commit.');
