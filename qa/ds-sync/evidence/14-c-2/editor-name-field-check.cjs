// 14-C-2 확인: 편집 창(ui545/editor.js)을 토큰이 로드된 빈 문서에서 열고, 이름 칸 · 이름 수정 입력의 실제 계산값과 캡처를 남긴다.
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT=path.resolve(process.argv[2]),TAG=process.argv[3];
const MIME={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg'};
const HTML=`<!doctype html><html><head><link rel="stylesheet" href="/ui545/tokens/tokens.css"><link rel="stylesheet" href="/ui545/components/input.css"></head><body style="margin:0;background:#1a0f13">
<script type="module">import {openAvatarEditor} from '/ui545/editor.js';window.__open=()=>openAvatarEditor({initial:{nickname:'올드보이'},characters:[{id:'a',label:'A',image:''}],save:async()=>true});</script></body></html>`;
(async()=>{const srv=await new Promise(r=>{const s=http.createServer((q,res)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f==='/__t.html'){res.writeHead(200,{'content-type':'text/html'});return res.end(HTML)}const fp=path.join(ROOT,f);if(!fs.existsSync(fp)||fs.statSync(fp).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(fp)]||'application/octet-stream'});fs.createReadStream(fp).pipe(res)}).listen(0,'127.0.0.1',()=>r(s))});
const b=await chromium.launch();const out={};
for(const w of [1280,390,320]){const p=await b.newPage({viewport:{width:w,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto(`http://127.0.0.1:${srv.address().port}/__t.html`);await p.waitForFunction(()=>window.__open);await p.evaluate(()=>{window.__open()});await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{const root=document.getElementById('ui545-editor').shadowRoot;const f=root.querySelector('.preview .name-row'),i=f.querySelector('input'),e=f.querySelector('.nm-edit'),pv=root.querySelector('.preview');const cs=(el,ks)=>{const c=getComputedStyle(el);return Object.fromEntries(ks.map(k=>[k,c[k]]))};const rc=el=>{const x=el.getBoundingClientRect();return [Math.round(x.x),Math.round(x.y),Math.round(x.width*10)/10,Math.round(x.height*10)/10].join(',')};
return {field:{rect:rc(f),pv:rc(pv),...cs(f,['height','paddingLeft','paddingRight','borderTopWidth','borderTopColor','borderTopLeftRadius','backgroundColor','color','fontSize','fontWeight','lineHeight','letterSpacing','fontFamily'])},value:{rect:rc(i),...cs(i,['color','fontSize','fontWeight','paddingLeft','borderTopWidth','backgroundColor'])},edit:{rect:rc(e),...cs(e,['width','height','borderTopWidth','borderTopLeftRadius','paddingLeft','fontSize'])},order:[...f.children].map(c=>c.tagName).join('>'),val:i.value}});
await p.screenshot({path:`/tmp/c2/${TAG}-${w}.png`});
// 이름 수정 창
await p.evaluate(()=>document.getElementById('ui545-editor').shadowRoot.querySelector('.nm-edit').click());await p.waitForTimeout(300);
r.modalInput=await p.evaluate(()=>{const root=document.getElementById('ui545-editor').shadowRoot,m=root.querySelector('.nm-modal'),i=m.querySelector('input');const c=getComputedStyle(i);return {open:m.open,focused:root.activeElement===i,...Object.fromEntries(['height','paddingLeft','paddingRight','borderTopWidth','borderTopColor','borderTopLeftRadius','backgroundColor','color','fontSize','fontWeight','letterSpacing'].map(k=>[k,c[k]])),width:Math.round(i.getBoundingClientRect().width)}});
await p.screenshot({path:`/tmp/c2/${TAG}-${w}-modal.png`});
await p.keyboard.type('X');await p.keyboard.press('Enter');await p.waitForTimeout(200);
r.after=await p.evaluate(()=>{const root=document.getElementById('ui545-editor').shadowRoot;return {val:root.querySelector('.preview input').value,modalOpen:root.querySelector('.nm-modal').open,focusOnEdit:root.activeElement&&root.activeElement.classList.contains('nm-edit')}});
r.errs=errs;out[w]=r;await p.close()}
await b.close();srv.close();console.log(JSON.stringify(out,null,1))})();
