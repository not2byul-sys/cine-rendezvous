# 실제 게임의 상영관(1 · 2관) 코드 비주얼을 모양 그대로 뽑음 → box/models/game/halls.json. 사용법은 export_props.py 와 같음
import json
from playwright.sync_api import sync_playwright
JS = r'''()=>{
 const R=v=>Math.round(v*1e3)/1e3, IMG=new Map(), small=t=>{const im=t&&t.image;if(!im||!im.width||Math.max(im.width,im.height)<=512)return t;if(!IMG.has(im)){const k=512/Math.max(im.width,im.height),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);IMG.set(im,cv)}const c=t.clone();c.image=IMG.get(im);c.needsUpdate=true;return c}, loader=new THREE.ObjectLoader(), GEO=new Map(), MAT=new Map();
 const plain=g=>{const b=new THREE.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=g.attributes[k];if(!a)continue;const n=a.count,s=a.itemSize,out=new Float32Array(n*s),get=['getX','getY','getZ','getW'];for(let i=0;i<n;i++)for(let j=0;j<s;j++)out[i*s+j]=R(a[get[j]](i));b.setAttribute(k,new THREE.BufferAttribute(out,s))}if(g.index)b.setIndex(Array.from(g.index.array));(g.groups||[]).forEach(q=>b.addGroup(q.start,q.count,q.materialIndex));return b};
 const keep=g=>{if(GEO.has(g))return GEO.get(g);let r=null;if(g.parameters&&!/Shape|Extrude|Lathe|Tube|Polyhedron|Text/.test(g.type)){try{const j=g.toJSON(),q=loader.parseGeometries([j],{})[j.uuid],a=g.attributes.position.array,c=q.attributes.position.array;if(a.length===c.length&&a.every((v,i)=>Math.abs(v-c[i])<1e-4))r=g}catch(e){}}r=r||plain(g);GEO.set(g,r);return r};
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
 /* 로비 대형 트리: 게임에 지금 서 있는 모습 그대로(재질 · 전구 · 별 · 선물 상자 · 빛 번짐). 바닥 가운데 기준 */
 const t=S.getObjectByName('lobby-christmas-display');t.visible=true;
 add('tree_xmas',[t]);const g0=root.children[0];
 {const b=new THREE.Box3();g0.updateMatrixWorld(true);g0.traverse(m=>{if(m.isMesh)b.expandByObject(m)});const c=b.getCenter(new THREE.Vector3());g0.children.forEach(o=>{o.position.x-=c.x;o.position.z-=c.z;o.position.y-=b.min.y;o.updateMatrix()});g0.userData={size:b.getSize(new THREE.Vector3()).toArray().map(R)}}
 return {stat:g0.userData,object:root.toJSON()}}'''
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 1280, 'height': 720})
    g.goto('http://localhost:8765/index.html', wait_until='domcontentloaded', timeout=120000)
    g.wait_for_function('document.documentElement.dataset.cinemaReady', timeout=180000)
    g.wait_for_timeout(5000); g.locator('#qa338v button', has_text='이대로 입장').click(timeout=120000, force=True)
    g.wait_for_function('typeof me!=="undefined"&&!!me', timeout=180000); g.wait_for_timeout(40000)
    r = g.evaluate(JS)
    b.close()
json.dump(r['object'], open('box/models/game/tree.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('tree', r['stat'])
