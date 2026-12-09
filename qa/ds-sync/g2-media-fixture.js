/* Seven rectangular Media variants, using real existing representative assets.
   Artwork-specific card/photo/invitation masters are deliberately excluded. */
'use strict';
const g2Media=[];
const mediaRoot=document.getElementById('media-matrix');
for(const [ratio,kind] of [['1:1','thumbnail'],['1:1','empty'],['4:5','thumbnail'],['4:5','empty'],['3:4','thumbnail'],['3:4','poster'],['3:4','unavailable']]){
 const wrap=document.createElement('div');wrap.className='media-example';
 const caption=document.createElement('small');caption.textContent=ratio+' · '+kind;
 const el=document.createElement('div');el.className='cine-media';el.dataset.ratio=ratio;el.dataset.kind=kind;let img;
 if(kind==='empty'||kind==='unavailable'){const inner=document.createElement('div');inner.className='cine-media__'+kind;inner.append(g2MediaGlyph(kind));el.append(inner);}
 else{img=document.createElement('img');img.src='data:image/png;base64,'+G2_EXACT_ART[kind==='poster'?'screening':ratio==='1:1'?'slot':ratio==='4:5'?'media45':'media34'].data;img.alt=kind==='poster'?'Figma 상영작 포스터':'Figma 원본 썸네일';el.append(img)}
 wrap.append(caption,el);mediaRoot.append(wrap);g2Media.push({ratio,kind,el,img});
}
function g2CheckMedia(issues){const eq=(k,a,b)=>{if(a!==b)issues.push(k+': '+a+' ≠ '+b)};for(const s of g2Media){const k='media/'+s.ratio+'/'+s.kind,r=s.el.getBoundingClientRect(),c=getComputedStyle(s.el);if(r.width===189)eq(k+' height',r.height,s.ratio==='1:1'?189:s.ratio==='4:5'?236:252);eq(k+' overflow',c.overflow,'hidden');if(s.kind==='empty'||s.kind==='unavailable'){const g=s.el.querySelector('svg').getBoundingClientRect();eq(k+' glyph width',g.width,32);eq(k+' glyph height',g.height,32);if(Math.abs(g.x+g.width/2-r.x-r.width/2)>.02||Math.abs(g.y+g.height/2-r.y-r.height/2)>.02)issues.push(k+' glyph off center');}if(s.img&&(!s.img.complete||!s.img.naturalWidth))issues.push(k+' artwork load failed');if(s.kind==='unavailable')eq(k+' surface',normalizeColor(c.backgroundColor),normalizeColor('#39252c'));if(r.right>innerWidth)issues.push(k+' page overflow');}eq('media variants',g2Media.length,7)}
