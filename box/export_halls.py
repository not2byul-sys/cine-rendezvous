# 실제 게임의 상영관(1 · 2관) 코드 비주얼을 모양 그대로 뽑음 → box/models/game/halls.json. 사용법은 export_props.py 와 같음
import json
from playwright.sync_api import sync_playwright
JS = r'''()=>{
 const R=v=>Math.round(v*1e3)/1e3, IMG=new Map(), small=t=>{const im=t&&t.image;if(!im||!im.width||Math.max(im.width,im.height)<=512)return t;if(!IMG.has(im)){const k=512/Math.max(im.width,im.height),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);IMG.set(im,cv)}const c=t.clone();c.image=IMG.get(im);c.needsUpdate=true;return c}, loader=new THREE.ObjectLoader(), GEO=new Map(), MAT=new Map();
 const plain=g=>{const b=new THREE.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=g.attributes[k];if(!a)continue;const n=a.count,s=a.itemSize,out=new Float32Array(n*s),get=['getX','getY','getZ','getW'];for(let i=0;i<n;i++)for(let j=0;j<s;j++)out[i*s+j]=R(a[get[j]](i));b.setAttribute(k,new THREE.BufferAttribute(out,s))}if(g.index)b.setIndex(Array.from(g.index.array));(g.groups||[]).forEach(q=>b.addGroup(q.start,q.count,q.materialIndex));return b};
 const keep=g=>{if(GEO.has(g))return GEO.get(g);let r=null;if(g.parameters&&!/Shape|Extrude|Lathe|Tube|Polyhedron|Text/.test(g.type)){try{const j=g.toJSON(),q=loader.parseGeometries([j],{})[j.uuid],same=k=>{const a=g.attributes[k],c=q.attributes[k];return !a&&!c||!!a&&!!c&&a.array.length===c.array.length&&a.array.every((v,i)=>Math.abs(v-c.array[i])<1e-4)};/* 모양뿐 아니라 무늬 위치(uv) · 색도 같을 때만 치수로 저장 */if(['position','normal','uv','color'].every(same))r=g}catch(e){}}r=r||plain(g);GEO.set(g,r);return r};
 const mat=m=>{if(!MAT.has(m)){const u=m.userData;m.userData={};const c=m.clone();m.userData=u;c.envMap=null;for(const k of ['map','emissiveMap','specularMap','bumpMap','normalMap','roughnessMap','alphaMap'])if(c[k])c[k]=small(c[k]);MAT.set(m,c)}return MAT.get(m)};
 const seen=m=>m.visible&&!(m.transparent&&m.opacity<.05);
 const clean=src=>{const marks=[];src.traverse(o=>{marks.push([o,o.userData]);o.userData={}});const c=src.isInstancedMesh?new THREE.Group().add(src.clone(true)):src.clone(true);
  const person=[];let i=0;const flat=[];src.traverse(o=>flat.push(o));const cl=[];c.traverse(o=>cl.push(o));marks.forEach(([o,u])=>o.userData=u);
  flat.forEach((o,k)=>{if(o.userData&&o.userData.npc)person.push(cl[k])});
  const drop=[...person];c.traverse(o=>{if(o.isLight||!o.visible||((o.isMesh||o.isSprite)&&![].concat(o.material).some(seen)))drop.push(o)});drop.forEach(o=>o.parent&&o.parent.remove(o));
  const inst=[];c.traverse(o=>{if(o.isInstancedMesh)inst.push(o)});inst.forEach(o=>{const p=new THREE.Group(),M=new THREE.Matrix4(),col=new THREE.Color(),tinted={};for(let k=0;k<o.count;k++){o.getMatrixAt(k,M);let mm=o.material;if(o.instanceColor){o.getColorAt(k,col);const hx=col.getHex();mm=tinted[hx]||(tinted[hx]=Object.assign(o.material.clone(),{color:col.clone()}))}const m=new THREE.Mesh(o.geometry,mm);M.decompose(m.position,m.quaternion,m.scale);if(m.position.lengthSq()>1e-6)p.add(m)}p.position.copy(o.position);p.quaternion.copy(o.quaternion);p.scale.copy(o.scale);o.parent.add(p);o.parent.remove(o)});
  c.traverse(o=>{o.updateMatrix();if(o.isMesh){o.geometry=keep(o.geometry);o.material=Array.isArray(o.material)?o.material.map(mat):mat(o.material)}});return c};
 const root=new THREE.Group(), meshes=o=>{let n=0;o.traverse(m=>{if(m.isMesh&&seen([].concat(m.material)[0]))n++});return n};
 S.updateMatrixWorld(true);
 const add=(key,objs,drop)=>{const g=new THREE.Group();g.name=key;objs.forEach(o=>{const c=clean(o);if(o.parent&&o.parent!==S){c.applyMatrix4(o.parent.matrixWorld);c.updateMatrix()}g.add(c)});root.add(g)};
 const lay=id=>LAYI.find(i=>i.id===id&&!i.del), main=id=>lay(id).objs.map(e=>e.o).sort((a,b)=>meshes(b)-meshes(a))[0];
 /* 상영관 1 · 2관: 게임이 코드로 그린 것 전부(관객 · 직원 제외). 관 가운데 · 바닥 기준으로 옮김 */
 for(const id of [1,2]){const base=H_BASE[id],H=HALLN[id];const list=HALLG[id].filter(o=>!o.isLight&&o!==H.fl&&o!==H.flb&&!(o.userData&&(o.userData.legs||o.userData.npc||o.userData.neverShow))&&o.position.z<.5);
  list.forEach(o=>o.visible=true);add('hall'+id,list);add('hall'+id+'_floor',[H.fl]);const [r,f]=root.children.slice(-2);[r,f].forEach(g=>g.children.forEach(c=>{c.position.x-=HCX[id];c.position.y-=base;c.updateMatrix()}))}
 const stat={};root.children.forEach(g=>{const b=new THREE.Box3().setFromObject(g),s=b.getSize(new THREE.Vector3()),m=b.min;stat[g.name]=[meshes(g),...s.toArray().map(R),...m.toArray().map(R)]});
 return {stat,object:root.toJSON()}}'''
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 1280, 'height': 720})
    g.goto('http://localhost:8765/index.html', wait_until='domcontentloaded', timeout=120000)
    g.wait_for_function('document.documentElement.dataset.cinemaReady', timeout=180000)
    g.wait_for_timeout(5000); g.locator('#qa338v button', has_text='이대로 입장').click(timeout=120000, force=True)
    g.wait_for_function('typeof me!=="undefined"&&!!me', timeout=180000); g.wait_for_timeout(40000)
    r = g.evaluate(JS)
    b.close()
json.dump(r['object'], open('box/models/game/halls.json', 'w'), ensure_ascii=False, separators=(',', ':'))
for k, v in r['stat'].items(): print(k, v)
