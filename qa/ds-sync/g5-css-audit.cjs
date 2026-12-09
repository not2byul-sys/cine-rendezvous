'use strict';
function scanCSS(source){
 const raw=source.text,clean=raw.replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g," "));
 const rows=[],warnings=[];const line=i=>(source.offset||0)+1+raw.slice(0,i).split("\n").length-1;
 function walk(start,end,context){
  let pos=start;
  while(pos<end){
   while(pos<end&&/\s|;/.test(clean[pos]))pos++;if(pos>=end)break;
   let q="",p=0,b=0,k=pos;
   for(;k<end;k++){let ch=clean[k];if(q){if(ch==="\\")k++;else if(ch===q)q="";continue}if(ch==='"'||ch==="'"){q=ch;continue}if(ch==="\\"){k++;continue}if(ch==="(")p++;else if(ch===")")p--;else if(ch==="[")b++;else if(ch==="]")b--;else if(!p&&!b&&(ch==="{"||ch===";"||ch==="}"))break}
   if(k>=end)break;const pre=clean.slice(pos,k).trim();if(clean[k]!== "{"){pos=k+1;continue}
   let depth=1,z=k+1;q="";
   for(;z<end&&depth;z++){let ch=clean[z];if(q){if(ch==="\\")z++;else if(ch===q)q="";continue}if(ch==='"'||ch==="'"){q=ch;continue}if(ch==="\\"){z++;continue}if(ch==="{")depth++;else if(ch==="}")depth--}
   if(depth){warnings.push({line:line(pos),reason:"unclosed block"});break}
   if(/^@(media|supports|container|layer|document|scope|starting-style|(?:-\w+-)?keyframes)\b/i.test(pre)){walk(k+1,z-1,[...context,pre])}
   else{
    let t=k+1,dp=0,db=0,dc=0;q="";
    for(let i=t;i<=z-1;i++){
     const ch=clean[i];if(q){if(ch==="\\")i++;else if(ch===q)q="";continue}if(ch==='"'||ch==="'"){q=ch;continue}if(ch==="\\"){i++;continue}
     if(ch==="(")dp++;else if(ch===")")dp--;else if(ch==="[")db++;else if(ch==="]")db--;else if(ch==="{")dc++;else if(ch==="}"&&i<z-1)dc--;
     if((ch===";"||i===z-1)&&!dp&&!db&&!dc){const d=clean.slice(t,i).trim();const a=d.match(/^(--[\w-]+|[-\w]+)\s*:\s*([\s\S]+)$/);if(a){const important=/!\s*important\s*$/i.test(a[2]);rows.push({selector:pre,context,property:a[1].startsWith("--")?a[1]:a[1].toLowerCase(),value:a[2].replace(/!\s*important\s*$/i,"").trim(),important,path:source.path,line:line(t+clean.slice(t,i).search(/\S|$/)),ruleLine:line(pos)})}else if(d)warnings.push({line:line(t),reason:"unparsed declaration/nesting"});t=i+1}
    }
   }
   pos=z;
  }
 }
 walk(0,clean.length,[]);return {rows,warnings}
}
function audit(sources){
 const bySource=[],groups=new Map(),all=[];
 for(const source of sources){const {rows,warnings}=scanCSS(source);all.push(...rows);bySource.push({path:source.path,declarations:rows.length,important:rows.filter(x=>x.important).length,warnings});for(const row of rows){const key=JSON.stringify([row.context,row.selector,row.property]);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(row)}}
 const duplicates=[],conflicts=[];
 for(const list of groups.values()){if(list.length<2)continue;const distinct=new Set(list.map(x=>JSON.stringify([x.value,x.important])));const record={selector:list[0].selector,context:list[0].context,property:list[0].property,occurrences:list.map(({path,line,value,important})=>({path,line,value,important})),review:"review-only; preserve cascade, source order, old UI and admin exclusions"};
 (distinct.size===1?duplicates:conflicts).push(record)}
 return {summary:{sources:sources.length,declarations:all.length,important:all.filter(x=>x.important).length,duplicateGroups:duplicates.length,conflictGroups:conflicts.length,warnings:bySource.reduce((a,b)=>a+b.warnings.length,0)},bySource,duplicates,conflicts}
}
module.exports={scanCSS,audit};
