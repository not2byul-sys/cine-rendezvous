#!/usr/bin/env node
// Node 18+. Read-only smoke check. Does not create accounts, reviews, or change KV.
const raw=process.argv[2];
if(!raw) throw new Error('Usage: node scripts/check-preview-storage.mjs https://<preview>.pages.dev');
const base=new URL(raw);
if(base.protocol!=='https:'||!base.hostname.endsWith('.cine-rendezvous.pages.dev')||base.username||base.password)throw new Error('Expected a cine-rendezvous preview URL');
const checks=[['reviews','/api/reviews?ids=qa-storage-probe','films'],['save','/api/save?name=qa-storage-probe','taken']];
let failed=false;
for(const [name,route,field] of checks){
 try {
  const r=await fetch(new URL(route,base),{redirect:'error',cache:'no-store'});
  const body=await r.json();
  const pass=r.ok&&body.ok===true&&Object.hasOwn(body,field);
  console.log(name+': HTTP '+r.status+' '+(pass?'READ OK':(body.error||'unexpected response')));
  if(!pass)failed=true;
 } catch(e){console.error(name+': '+e.message);failed=true;}
}
if(failed)process.exitCode=1;
else console.log('Read-only check passed; isolated account and review write/read-back QA is still required.');
