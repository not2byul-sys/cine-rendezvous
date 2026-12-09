const a=require(process.argv[2]),b=require(process.argv[3]);const IGN=/^(transition|animation)/;let tot=0,el=0;const sample=[];
for(const k of Object.keys(a)){if(k.endsWith('/errs')){if(JSON.stringify(a[k])!==JSON.stringify(b[k]))console.log('errs differ',k,a[k],b[k]);continue}
 const A=a[k].snap,B=b[k]?.snap||{};if(a[k].ok!==b[k]?.ok)console.log('open differs',k,a[k].ok,b[k]?.ok);
 const keys=new Set([...Object.keys(A),...Object.keys(B)]);let d=0;
 for(const e of keys){if(!A[e]||!B[e]){d++;if(sample.length<30)sample.push(k+' presence '+e.slice(-90));continue}for(const p in A[e]){if(IGN.test(p))continue;if(A[e][p]!==B[e][p]){d++;if(sample.length<30)sample.push(k+' '+e.slice(-80)+' '+p+': '+A[e][p]+' → '+B[e][p])}}}
 tot+=d;el+=keys.size;console.log(k,'elements',keys.size,'diffs',d,'open',a[k].ok)}
console.log('TOTAL elements',el,'diffs',tot);sample.forEach(s=>console.log(' ',s));
