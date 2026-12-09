#!/usr/bin/env node
// RF06 G1/G2 준비: 디자인 토큰 소비처 조사 (읽기 전용, 런타임 파일을 바꾸지 않는다)
// 사용: node qa/ds-sync/token-consumers.cjs [repo] > qa/ds-sync/token-consumers.md
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'../..'));
const TOK='ui545/tokens/tokens.css';
const files=execSync('git ls-files',{cwd:ROOT,encoding:'utf8',maxBuffer:1<<26}).split('\n')
  .filter(f=>/\.(css|js|html)$/.test(f)&&!/^(qa|scripts|vendor|node_modules|design-handoff|functions|design-system|editor|lab)/.test(f)&&f!==TOK);
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const sha=execSync('git rev-parse --short HEAD',{cwd:ROOT,encoding:'utf8'}).trim();

// 1) 토큰 정의: 구역(주석)·모드별
const tokSrc=read(TOK);const defs=new Map();let sec='';
for(const line of tokSrc.split('\n')){
  const c=line.match(/^\/\*\s*(.+?)\s*\*\//);if(c&&!/자동 생성/.test(c[1])){sec=c[1].replace(/\s*\(\d+\)/,'').replace(/^CINÉ DS v1 · /,'');continue}
  const m=line.match(/^\s*(--[\w-]+)\s*:\s*(.+?);\s*$/);if(!m)continue;
  if(!defs.has(m[1]))defs.set(m[1],{sec0:sec.replace(/ · 모드 PC$/,''),vals:[]});defs.get(m[1]).vals.push(m[2]);
}
const group=n=>defs.get(n).sec0;
// 토큰 파일 내부 참조(토큰이 토큰을 참조)
const inner=new Map();for(const [n,d] of defs)for(const v of d.vals)for(const r of v.matchAll(/var\((--[\w-]+)/g))inner.set(r[1],(inner.get(r[1])||0)+1);
const resolve=(n,depth=0)=>{const d=defs.get(n);if(!d||depth>8)return null;const v=d.vals[0];const r=v.match(/^var\((--[\w-]+)\)$/);return r?resolve(r[1],depth+1):v};

// 2) 소비처: var(--x) 사용, 로컬 정의
const use=new Map(),localDef=new Map(),perFile={};
for(const f of files){const s=read(f);perFile[f]={tok:0,other:0,names:new Set()};
  for(const m of s.matchAll(/var\(\s*(--[\w-]+)/g)){const n=m[1];if(!use.has(n))use.set(n,new Map());use.get(n).set(f,(use.get(n).get(f)||0)+1);
    if(defs.has(n)){perFile[f].tok++;perFile[f].names.add(n)}else perFile[f].other++}
  for(const m of s.matchAll(/(?:^|[;{\s"'])(--[\w-]+)\s*:/g)){if(!localDef.has(m[1]))localDef.set(m[1],new Set());localDef.get(m[1]).add(f)}
  for(const m of s.matchAll(/setProperty\(\s*['"](--[\w-]+)['"]/g)){if(!localDef.has(m[1]))localDef.set(m[1],new Set());localDef.get(m[1]).add(f)}
}
// 3) 하드코딩 색: 토큰 값과 같은 것(동일값 연결 후보)
const norm=h=>{h=h.toLowerCase();if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');if(h.length===9&&h.endsWith('ff'))h=h.slice(0,7);return h};
const colorTok=new Map();for(const [n] of defs){const v=resolve(n);if(v&&/^#[0-9a-f]{3,8}$/i.test(v)){const k=norm(v);if(!colorTok.has(k))colorTok.set(k,[]);colorTok.get(k).push(n)}}
const hard={};const cssFiles=files.filter(f=>/\.css$/.test(f)||f==='index.html');
for(const f of cssFiles){let s=read(f);if(f==='index.html'){s=[...s.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n')}
  const h={total:0,match:0,uniq:new Map(),nomatch:new Map()};
  for(const m of s.matchAll(/#[0-9a-fA-F]{3,8}\b/g)){if(![4,5,7,9].includes(m[0].length))continue;const k=norm(m[0]);h.total++;
    if(colorTok.has(k)){h.match++;h.uniq.set(k,(h.uniq.get(k)||0)+1)}else h.nomatch.set(k,(h.nomatch.get(k)||0)+1)}
  hard[f]=h}

// 출력
const o=[];const P=s=>o.push(s);
P('# 토큰 소비처 조사 (RF06 G1/G2 준비)');P('');
P(`- 기준 커밋: \`${sha}\` · 생성: \`node qa/ds-sync/token-consumers.cjs > qa/ds-sync/token-consumers.md\``);
P('- 읽기 전용 조사다. 런타임 파일은 바꾸지 않았다. 숫자는 스크립트가 센 값이고, 화면 확인은 포함하지 않는다.');
P(`- 토큰 원천: \`${TOK}\` (자동 생성, 직접 수정 금지) · 조사 대상 ${files.length}개 파일: ${files.map(f=>'`'+f+'`').join(', ')}`);P('');
P('## 1. 토큰 정의와 사용 현황');P('');
P('"직접 사용"은 조사 대상 파일에서 `var(--이름)`으로 쓰는 것, "간접 사용"은 다른 토큰이 참조해서만 쓰이는 것.');P('');
P('| 묶음 | 정의 | 직접 사용 | 간접 사용만 | 미사용 |');P('|---|---:|---:|---:|---:|');
const G={};for(const [n] of defs){const g=group(n);G[g]=G[g]||{d:0,u:0,i:0,x:0,unused:[]};G[g].d++;if(use.has(n))G[g].u++;else if(inner.has(n))G[g].i++;else{G[g].x++;G[g].unused.push(n)}}
let T={d:0,u:0,i:0,x:0};for(const [g,v] of Object.entries(G)){P(`| ${g} | ${v.d} | ${v.u} | ${v.i} | ${v.x} |`);for(const k in T)T[k]+=v[k]}
P(`| **합계** | **${T.d}** | **${T.u}** | **${T.i}** | **${T.x}** |`);P('');
P('## 2. 파일별 소비');P('');P('| 파일 | 토큰 참조(회) | 쓰는 토큰(종) | 토큰 파일에 없는 변수 참조(회) |');P('|---|---:|---:|---:|');
for(const f of files){const p=perFile[f];if(p.tok+p.other)P(`| \`${f}\` | ${p.tok} | ${p.names.size} | ${p.other} |`)}P('');
P('## 3. 가장 많이 쓰는 토큰 (상위 30)');P('');P('| 토큰 | 값 | 회 | 파일 |');P('|---|---|---:|---|');
[...use].filter(([n])=>defs.has(n)).map(([n,m])=>[n,[...m.values()].reduce((a,b)=>a+b,0),m]).sort((a,b)=>b[1]-a[1]).slice(0,30)
  .forEach(([n,c,m])=>P(`| \`${n}\` | \`${(resolve(n)||defs.get(n).vals[0]).slice(0,40)}\` | ${c} | ${[...m].map(([f,k])=>path.basename(f)+' '+k).join(', ')} |`));P('');
P('## 4. 토큰 파일에 없는 변수');P('');
const und=[...use].filter(([n])=>!defs.has(n));const noDef=und.filter(([n])=>!localDef.has(n));
P(`- 토큰 파일 밖에서 정의해 쓰는 변수: ${und.length-noDef.length}종 (예: \`--hud-c-*\` 같은 화면 전용 변수). G1에서 토큰에 연결할지 판단할 대상.`);
P(`- CSS·고정 이름으로는 정의를 찾지 못한 변수: ${noDef.length}종. 직접 확인한 결과: \`--vc-vv-*\` 4종은 \`ui545/app.js\`가 실행 중에 넣고 fallback(0px)도 있음, \`--punch-x/y\`는 fallback 있음, \`--half\`는 \`.vc-seatgrid\` 규칙에서만 쓰는데 이 클래스를 쓰는 곳을 \`index.html\`·\`ui545/*.js\`에서 찾지 못함(안 쓰는 규칙으로 보임, G5 정리 후보).`);P('');
if(noDef.length){P('| 변수 | 회 | 파일 |');P('|---|---:|---|');noDef.map(([n,m])=>[n,[...m.values()].reduce((a,b)=>a+b,0),m]).sort((a,b)=>b[1]-a[1]).slice(0,40).forEach(([n,c,m])=>P(`| \`${n}\` | ${c} | ${[...m.keys()].map(f=>path.basename(f)).join(', ')} |`));P('')}
const pre={};for(const [n,m] of und){if(!localDef.has(n))continue;const p=n.match(/^--[a-z0-9]+(?:-[a-z0-9]+)?/i)[0];pre[p]=pre[p]||{n:0,c:0};pre[p].n++;pre[p].c+=[...m.values()].reduce((a,b)=>a+b,0)}
P('토큰 파일 밖 변수의 머리말별 분포(상위 15):');P('');P('| 머리말 | 종 | 참조(회) |');P('|---|---:|---:|');
Object.entries(pre).sort((a,b)=>b[1].c-a[1].c).slice(0,15).forEach(([p,v])=>P(`| \`${p}-*\` | ${v.n} | ${v.c} |`));P('');
P('## 5. 하드코딩 색 (#hex) — 동일값 연결 후보');P('');
P('토큰 값과 **글자 그대로 같은** 색만 "일치"로 셌다(`rgb()/rgba()` 표기와 비슷한 색은 제외). 일치 항목은 화면이 바뀌지 않는 G1 동일값 연결 후보이고, 불일치 항목은 신규값이라 A-01 승인 대상이다.');P('');
P('| 파일 | #hex 전체(회) | 토큰과 일치(회) | 일치 색(종) | 불일치 색(종) |');P('|---|---:|---:|---:|---:|');
for(const f of cssFiles){const h=hard[f];if(h.total)P(`| \`${f}\` | ${h.total} | ${h.match} | ${h.uniq.size} | ${h.nomatch.size} |`)}P('');
for(const f of ['ui545/app.css','ui545/proto.css']){const h=hard[f];if(!h)continue;
  P(`### ${f} — 일치 색 상위 15`);P('');P('| 색 | 회 | 같은 값의 토큰 |');P('|---|---:|---|');
  [...h.uniq].sort((a,b)=>b[1]-a[1]).slice(0,15).forEach(([k,c])=>P(`| \`${k}\` | ${c} | ${colorTok.get(k).slice(0,3).map(n=>'`'+n+'`').join(', ')}${colorTok.get(k).length>3?' 외 '+(colorTok.get(k).length-3):''} |`));P('');
  P(`불일치 색 상위 10: ${[...h.nomatch].sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,c])=>'`'+k+'` '+c).join(', ')}`);P('')}
P('## 6. 미사용 토큰');P('');
for(const [g,v] of Object.entries(G))if(v.x)P(`- ${g}: ${v.x}종 — ${v.unused.slice(0,8).map(n=>'`'+n+'`').join(', ')}${v.x>8?' …':''}`);P('');
P('미사용은 "지금 화면이 쓰지 않는다"는 뜻이다. 삭제 대상이라는 뜻이 아니며(토큰 파일은 Figma에서 자동 생성), G2 이후 적용 예정분일 수 있다.');
console.log(o.join('\n'));
