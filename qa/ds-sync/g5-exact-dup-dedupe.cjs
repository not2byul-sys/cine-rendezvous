// 사용: node qa/ds-sync/g5-exact-dup-dedupe.cjs <저장소> [--apply] [--json 보고서.json]
// G5-1: 같은 파일(같은 <style> 블록) 안에서 문맥·선택자·속성·값·!important가 모두 같은 중복 선언의 앞쪽만 제거(마지막 것이 항상 이김 → 결과 동일)
const fs=require('fs'),path=require('path');const ROOT=process.argv[2],APPLY=process.argv.includes('--apply');
function scan(clean,start,end,context,rows){let pos=start;
 while(pos<end){while(pos<end&&/\s|;/.test(clean[pos]))pos++;if(pos>=end)break;let q="",p=0,b=0,k=pos;
  for(;k<end;k++){let ch=clean[k];if(q){if(ch==="\\")k++;else if(ch===q)q="";continue}if(ch==='"'||ch==="'"){q=ch;continue}if(ch==="\\"){k++;continue}if(ch==="(")p++;else if(ch===")")p--;else if(ch==="[")b++;else if(ch==="]")b--;else if(!p&&!b&&(ch==="{"||ch===";"||ch==="}"))break}
  if(k>=end)break;const pre=clean.slice(pos,k).trim();if(clean[k]!=="{"){pos=k+1;continue}
  let depth=1,z=k+1;q="";for(;z<end&&depth;z++){let ch=clean[z];if(q){if(ch==="\\")z++;else if(ch===q)q="";continue}if(ch==='"'||ch==="'"){q=ch;continue}if(ch==="\\"){z++;continue}if(ch==="{")depth++;else if(ch==="}")depth--}
  if(depth)throw Error('unclosed');
  if(/^@(media|supports|container|layer|scope)\b/i.test(pre))scan(clean,k+1,z-1,[...context,pre],rows);
  else if(/^@/.test(pre)){}// keyframes/font-face 등 제외
  else{let t=k+1,dp=0,db=0,dc=0,nested=false;q="";
   for(let i=t;i<=z-1;i++){const ch=clean[i];if(q){if(ch==="\\")i++;else if(ch===q)q="";continue}if(ch==='"'||ch==="'"){q=ch;continue}if(ch==="\\"){i++;continue}
    if(ch==="(")dp++;else if(ch===")")dp--;else if(ch==="[")db++;else if(ch==="]")db--;else if(ch==="{"){dc++;nested=true}else if(ch==="}"&&i<z-1)dc--;
    if((ch===";"||i===z-1)&&!dp&&!db&&!dc){const d=clean.slice(t,i).trim();const a=d.match(/^(--[\w-]+|[-\w]+)\s*:\s*([\s\S]+)$/);
     if(a&&!nested){const imp=/!\s*important\s*$/i.test(a[2]);const ds=t+clean.slice(t,i).search(/\S/);rows.push({selector:pre.replace(/\s+/g,' '),context:context.join('|'),prop:a[1].startsWith('--')?a[1]:a[1].toLowerCase(),value:a[2].replace(/!\s*important\s*$/i,'').trim().replace(/\s+/g,' '),imp,s:ds,e:ch===";"?i+1:i})}
     t=i+1}}}
  pos=z}}
function blocks(file,text){if(!file.endsWith('.html'))return [{name:file,s:0,e:text.length}];const out=[];const re=/<style\b([^>]*)>([\s\S]*?)<\/style>/gi;let m;while(m=re.exec(text)){const id=(m[1].match(/id=["']?([^"'\s>]+)/)||[])[1]||('@'+m.index);const s=m.index+m[0].indexOf('>')+1;out.push({name:file+'#'+id,s,e:s+m[2].length})}return out}
const files=['index.html',...fs.readdirSync(path.join(ROOT,'ui545')).filter(f=>f.endsWith('.css')).map(f=>'ui545/'+f),...fs.readdirSync(path.join(ROOT,'ui545/components')).filter(f=>f.endsWith('.css')).map(f=>'ui545/components/'+f),...fs.readdirSync(path.join(ROOT,'ui545/tokens')).filter(f=>f.endsWith('.css')).map(f=>'ui545/tokens/'+f)];
const report=[];let total=0;
for(const f of files){const fp=path.join(ROOT,f);let text=fs.readFileSync(fp,'utf8');const clean=text.replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' '));const cut=[];
 for(const bl of blocks(f,text)){const rows=[];scan(clean,bl.s,bl.e,[],rows);const g=new Map();for(const r of rows){const k=[r.context,r.selector,r.prop].join('\u0000');if(!g.has(k))g.set(k,[]);g.get(k).push(r)}
  for(const [k,l] of g){if(l.length<2)continue;if(new Set(l.map(r=>r.value+'|'+r.imp)).size!==1)continue;for(const r of l.slice(0,-1)){cut.push(r)}report.push({block:bl.name,selector:l[0].selector,context:l[0].context,prop:l[0].prop,value:l[0].value,imp:l[0].imp,removed:l.length-1,keptLine:text.slice(0,l[l.length-1].s).split('\n').length})}}
 total+=cut.length;if(APPLY&&cut.length){cut.sort((a,b)=>b.s-a.s);for(const r of cut)text=text.slice(0,r.s)+text.slice(r.e);fs.writeFileSync(fp,text)}}
const by={};for(const r of report)by[r.block]=(by[r.block]||0)+r.removed;
console.log(JSON.stringify({groups:report.length,removed:total,byBlock:by},null,0));if(process.argv.includes('--json'))fs.writeFileSync(process.argv[process.argv.indexOf('--json')+1],JSON.stringify(report,null,1));
