const boot=require('./boot.cjs'),path=require('path'),fs=require('fs');const ROOT=path.resolve(process.argv[2]),OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
(async()=>{const FD='/tmp/fonts/node_modules/@fontsource';const realFonts=process.argv[4]==='fonts';
const preRoute=async p=>{if(!realFonts)return;/* 검사 환경 전용: 구글 폰트 요청을 npm @fontsource 파일로 대신 응답(실제 글꼴 모양 확인용) */
 await p.route('https://fonts.googleapis.com/**',r=>{let css="@font-face{font-family:'Damion';font-style:normal;font-weight:400;src:url(https://fonts.gstatic.com/local/damion/damion-latin-400-normal.woff2) format('woff2')}\n";css+=fs.readFileSync(FD+'/noto-sans-kr/400.css','utf8').replace(/url\(\.\/files\//g,'url(https://fonts.gstatic.com/local/noto-sans-kr/');r.fulfill({status:200,contentType:'text/css',headers:{'access-control-allow-origin':'*'},body:css})});
 await p.route('https://fonts.gstatic.com/local/**',r=>{const m=r.request().url().match(/local\/([^/]+)\/(.+)$/);const f=path.join(FD,m[1],'files',m[2]);if(!fs.existsSync(f))return r.fulfill({status:404,body:''});r.fulfill({status:200,contentType:'font/woff2',headers:{'access-control-allow-origin':'*'},body:fs.readFileSync(f)})})};
const {p,errs,close}=await boot(ROOT,1280,720,false,{preRoute});const R={};const log=(k,v)=>{R[k]=v;console.log(k,typeof v==='string'?v:JSON.stringify(v))};
await p.evaluate(()=>{window.__ft=[];const o=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,x,y){if(this.canvas.width===1080)window.__ft.push({t,x:+x.toFixed(2),y:+y.toFixed(2),font:this.font,fill:this.fillStyle,align:this.textAlign,base:this.textBaseline,h:this.canvas.height});return o.apply(this,arguments)}});
const cap=async()=>{await p.evaluate(()=>{window.__ft.length=0;try{closePanel()}catch(e){};document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(e){}});if(typeof dismissActor==='function')dismissActor();A.camshot()});await p.locator('#qa338cam').waitFor({state:'visible',timeout:30000});await p.waitForTimeout(800);await p.locator('#qa338cam button[data-k="s"]').click();await p.locator('dialog[open] .ui545-photo[data-photo-state="captured"]').waitFor({state:'visible',timeout:30000});await p.waitForTimeout(900)};
const analyze=name=>p.evaluate(async()=>{const c=QA68.cur;const bmp=await createImageBitmap(c.full);const cv=document.createElement('canvas');cv.width=bmp.width;cv.height=bmp.height;const g=cv.getContext('2d');g.drawImage(bmp,0,0);const W=cv.width,H=cv.height;const px=(x,y)=>g.getImageData(x,y,1,1).data;const isBg=d=>Math.abs(d[0]-247)<10&&Math.abs(d[1]-243)<10&&Math.abs(d[2]-234)<12;
 /* 사진 영역: 가운데 세로줄 · 가로줄에서 배경이 아닌 구간 */
 const col=g.getImageData(W/2|0,0,1,H).data,rowAt=y=>g.getImageData(0,y,W,1).data;let top=-1,bot=-1;for(let y=0;y<H;y++){const d=[col[y*4],col[y*4+1],col[y*4+2]];if(!isBg(d)){top=y;break}}
 /* 사진은 연속 영역: top에서 내려가며 '행 전체의 80%가 비배경'인 마지막 행 */
 const dense=y=>{const r=rowAt(y);let n=0;for(let x=0;x<W;x+=4){if(!isBg([r[x*4],r[x*4+1],r[x*4+2]]))n++}return n/(W/4)};let y=top;while(y<H&&dense(y)>.6)y++;bot=y-1;
 const mid=rowAt((top+bot)/2|0);let left=-1,right=-1;for(let x=0;x<W;x++){if(!isBg([mid[x*4],mid[x*4+1],mid[x*4+2]])){left=x;break}}for(let x=W-1;x>=0;x--){if(!isBg([mid[x*4],mid[x*4+1],mid[x*4+2]])){right=x;break}}
 /* 글자 행: 사진 아래에서 비배경 픽셀이 있는 행 묶음 */
 const rows=[];let cur=null;for(let yy=bot+3;yy<H;yy++){const has=dense(yy)>0.004;if(has&&!cur)cur=[yy,yy];else if(has)cur[1]=yy;else if(cur){rows.push(cur);cur=null}}if(cur)rows.push(cur);
 const small=await new Promise(r=>{const i=new Image();i.onload=()=>r([i.naturalWidth,i.naturalHeight]);i.src=c.small});
 return {print:[W,H],image:{left,top,right:W-1-right,bottom:H-1-bot,w:right-left+1,h:bot-top+1},textRows:rows,small,dataUrl:cv.toDataURL('image/jpeg',.9)}});
const save=(name,a)=>{fs.writeFileSync(path.join(OUT,name+'.jpg'),Buffer.from(a.dataUrl.split(',')[1],'base64'));delete a.dataUrl;return a};
/* 1) 혼자 · 로비 */
await cap();log('혼자·로비 인화',save('polaroid-solo-lobby',await analyze()));log('혼자·로비 글자',await p.evaluate(()=>window.__ft.slice()));log('글꼴 상태',await p.evaluate(()=>({damion:document.fonts.check('46px Damion','Paris'),noto:document.fonts.check('46px "Noto Sans KR"','씨네'),loaded:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/"/g,'')).filter((v,i,a)=>a.indexOf(v)===i)})));await p.screenshot({path:path.join(OUT,'captured-solo-1280.png')});
/* 저장 → 작은 사진 크기 */
await p.evaluate(()=>{const d=document.querySelector('dialog[open] .ui545-photo')?.closest('dialog');[...d.querySelectorAll('button')].find(b=>/^(수집하기|수집함에 넣기)$/.test(b.textContent.trim()))?.click()});await p.waitForTimeout(1500);
log('저장된 사진',await p.evaluate(async()=>{const L=qa68List();const s=L.at(-1).src;const dim=await new Promise(r=>{const i=new Image();i.onload=()=>r([i.naturalWidth,i.naturalHeight]);i.src=s});return {count:L.length,dim,persisted:JSON.parse(localStorage.getItem('aic.photos')||'[]').length}}));
await p.evaluate(()=>UI545.inv.open('notebook','photo'));await p.waitForTimeout(1000);await p.evaluate(()=>document.querySelector('dialog.vc-modal[open] .cine-slot button.iv-card')?.click());await p.waitForTimeout(1400);await p.screenshot({path:path.join(OUT,'overlay-solo-1280.png')});
log('상세 Overlay 사진 칸',await p.evaluate(()=>{const o=[...document.querySelectorAll('dialog.cine-overlay[open]')].pop();const a=o?.querySelector('.cine-overlay__art'),i=o?.querySelector('img');const r=e=>{const b=e.getBoundingClientRect();return [+b.width.toFixed(2),+b.height.toFixed(2)]};return o?{art:r(a),img:r(i),natural:[i.naturalWidth,i.naturalHeight],fit:getComputedStyle(i).objectFit}:null}));
/* 2) 함께 찍은 사람(내부 값 QA263_PAIR 지정) · 로비 */
log('함께 대상',await p.evaluate(()=>{const n=NPCS.find(n=>n!==me&&!n.userData.remote&&n.userData.displayName);window.QA263_PAIR=n;return n.userData.displayName}));await cap();log('함께·로비 인화',save('polaroid-pair-lobby',await analyze()));log('함께·로비 글자',await p.evaluate(()=>window.__ft.slice()));
/* 긴 이름 */
await p.evaluate(()=>{window.QA263_PAIR={userData:{displayName:'알프레도 할아버지와 마들렌 할머니의 오랜 친구'}}});await cap();log('긴 이름 글자',await p.evaluate(()=>window.__ft.slice()));save('polaroid-long-name',await analyze());
/* 3) 혼자 · 1관 */
await p.evaluate(async()=>{window.QA263_PAIR=null;document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(e){}});me.position.set(HCX[1],me.position.y,-8);me.userData.lvl=HL[1];await new Promise(r=>setTimeout(r,2500))});
try{await cap();log('혼자·1관 글자',await p.evaluate(()=>window.__ft.slice()));save('polaroid-solo-hall1',await analyze())}catch(e){log('1관 촬영',e.message.slice(0,160))}
log('pageErrors',errs);fs.writeFileSync(path.join(OUT,'polaroid-measure.json'),JSON.stringify(R,null,1));await close()})();
