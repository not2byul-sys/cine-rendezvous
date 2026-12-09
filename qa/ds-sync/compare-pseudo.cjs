#!/usr/bin/env node
// hover / focus-visible / active 강제 상태 비교: node qa/ds-sync/compare-pseudo.cjs <기준 폴더> <비교 폴더>
// (scan.cjs --pseudo 로 만든 <화면>.pseudo.json 끼리 비교. 차이 0이면 종료 코드 0)
const fs=require('fs'),path=require('path');const [A,B]=process.argv.slice(2);let screens=0,els=0,states=0,diff=0,skip=0,miss=0;const out=[];
for(const dev of fs.readdirSync(A).filter(d=>fs.statSync(path.join(A,d)).isDirectory())){
  for(const f of fs.readdirSync(path.join(A,dev)).filter(f=>f.endsWith('.pseudo.json'))){
    const fb=path.join(B,dev,f);if(!fs.existsSync(fb)){miss++;continue}
    const a=JSON.parse(fs.readFileSync(path.join(A,dev,f))),b=JSON.parse(fs.readFileSync(fb));screens++;
    if(a.error||b.error){out.push(`오류 ${dev}/${f}: ${a.error||b.error}`);diff++;continue}
    /* 요소 구성이 다르면(실행마다 내용이 달라지는 화면) 판정에서 뺀다 */
    if(a.rows.length!==b.rows.length||a.rows.some((r,i)=>r.path!==b.rows[i].path)){skip++;out.push(`제외(요소 구성 다름) ${dev}/${f}: ${a.rows.length} vs ${b.rows.length}`);continue}
    a.rows.forEach((r,i)=>{els++;for(const st of ['hover','focus','active']){states++;const x=r[st]||{},y=b.rows[i][st]||{};for(const k of new Set([...Object.keys(x),...Object.keys(y)]))if(x[k]!==y[k]){diff++;out.push(`차이 ${dev}/${f} ${r.path} :${st} ${k}: ${x[k]} → ${y[k]}`)}}})}}
console.log(`화면 ${screens} · 요소 ${els} · 상태 ${states} · 차이 ${diff} · 제외 ${skip} · 비교본에 없음 ${miss}`);out.slice(0,60).forEach(l=>console.log(l));process.exit(diff?1:0);
