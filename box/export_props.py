# 실제 게임을 띄워, 파일 없이 코드로만 그리는 로비 1층 가구(소파 · 전화 부스 · 의자 · 화분 · 책장)와 1관 영사실를 모양 그대로 뽑음 → box/models/game/props.json
# 사용: 저장소 루트에서 python3 -m http.server 8765 를 띄운 뒤 python3 box/export_props.py. 게임 코드는 건드리지 않음
import json
from playwright.sync_api import sync_playwright
JS = r'''()=>{
 const R=v=>Math.round(v*1e3)/1e3, IMG=new Map(), small=t=>{const im=t&&t.image;if(!im||!im.width||Math.max(im.width,im.height)<=512)return t;if(!IMG.has(im)){const k=512/Math.max(im.width,im.height),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);IMG.set(im,cv)}const c=t.clone();c.image=IMG.get(im);c.needsUpdate=true;return c}, loader=new THREE.ObjectLoader(), GEO=new Map(), MAT=new Map();
 const plain=g=>{const b=new THREE.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=g.attributes[k];if(!a)continue;const n=a.count,s=a.itemSize,out=new Float32Array(n*s),get=['getX','getY','getZ','getW'];for(let i=0;i<n;i++)for(let j=0;j<s;j++)out[i*s+j]=R(a[get[j]](i));b.setAttribute(k,new THREE.BufferAttribute(out,s))}if(g.index)b.setIndex(Array.from(g.index.array));(g.groups||[]).forEach(q=>b.addGroup(q.start,q.count,q.materialIndex));return b};
 const keep=g=>{if(GEO.has(g))return GEO.get(g);let r=null;if(g.parameters&&!/Shape|Extrude|Lathe|Tube|Polyhedron|Text/.test(g.type)){try{const j=g.toJSON(),q=loader.parseGeometries([j],{})[j.uuid],a=g.attributes.position.array,c=q.attributes.position.array;if(a.length===c.length&&a.every((v,i)=>Math.abs(v-c[i])<1e-4))r=g}catch(e){}}r=r||plain(g);GEO.set(g,r);return r};
 const mat=m=>{if(!MAT.has(m)){const u=m.userData;m.userData={};const c=m.clone();m.userData=u;c.envMap=null;for(const k of ['map','emissiveMap','specularMap','bumpMap','normalMap','roughnessMap','alphaMap'])if(c[k])c[k]=small(c[k]);MAT.set(m,c)}return MAT.get(m)};
 const seen=m=>m.visible&&!(m.transparent&&m.opacity<.05);
 const clean=src=>{const marks=[];src.traverse(o=>{marks.push([o,o.userData]);o.userData={}});const c=src.clone(true);
  const person=[];let i=0;const flat=[];src.traverse(o=>flat.push(o));const cl=[];c.traverse(o=>cl.push(o));marks.forEach(([o,u])=>o.userData=u);
  flat.forEach((o,k)=>{if(o.userData&&o.userData.npc)person.push(cl[k])});
  const drop=[...person];c.traverse(o=>{if(o.isSprite||o.isLight||!o.visible||(o.isMesh&&![].concat(o.material).some(seen)))drop.push(o)});drop.forEach(o=>o.parent&&o.parent.remove(o));
  const inst=[];c.traverse(o=>{if(o.isInstancedMesh)inst.push(o)});inst.forEach(o=>{const p=new THREE.Group(),M=new THREE.Matrix4();for(let k=0;k<o.count;k++){o.getMatrixAt(k,M);const m=new THREE.Mesh(o.geometry,o.material);M.decompose(m.position,m.quaternion,m.scale);p.add(m)}p.position.copy(o.position);p.quaternion.copy(o.quaternion);p.scale.copy(o.scale);o.parent.add(p);o.parent.remove(o)});
  c.traverse(o=>{o.updateMatrix();if(o.isMesh){o.geometry=keep(o.geometry);o.material=Array.isArray(o.material)?o.material.map(mat):mat(o.material)}});return c};
 const root=new THREE.Group(), meshes=o=>{let n=0;o.traverse(m=>{if(m.isMesh&&seen([].concat(m.material)[0]))n++});return n};
 S.updateMatrixWorld(true);
 const add=(key,objs,drop)=>{const g=new THREE.Group();g.name=key;objs.forEach(o=>{const c=clean(o);if(o.parent&&o.parent!==S){c.applyMatrix4(o.parent.matrixWorld);c.updateMatrix()}g.add(c)});root.add(g)};
 const lay=id=>LAYI.find(i=>i.id===id&&!i.del), main=id=>lay(id).objs.map(e=>e.o).sort((a,b)=>meshes(b)-meshes(a))[0];
 /* 파일(.glb)이 있는 매표소 · 트리 · 원형 소파 · 벽등 · 샹들리에 · 살롱 문은 /box/ 가 그 파일을 직접 읽음 */
 add('sofa_chester3',[main('salon-sofa')]);
 add('sofa_chester1',[main('salon-arm-1')]);
 add('phone_booth',[main('phonetbl')]);
 const made=fn=>{const n=S.children.length,sp=SPOTS.length;fn();const o=S.children.slice(n);o.forEach(x=>x.updateMatrixWorld(true));return o};
 let o=made(()=>bentwoodChair(0,0,0));add('chair_thonet',o);o.forEach(x=>S.remove(x));
 o=made(()=>vArm(0,0,0));add('chair_lounge',o);o.forEach(x=>S.remove(x));
 o=made(()=>window.plant(0,0,0,'bop',0));add('plant_large',o);o.forEach(x=>S.remove(x));
 o=made(()=>window.plant(0,0,0,'fig',0));add('plant_small',o);o.forEach(x=>S.remove(x));
 /* 간행물 책장(아지트 비밀문): 벽에서 떼어 원점 · 앞 = +Z */
 add('bookcase',[window.SHELF.g]);{const c=root.children[root.children.length-1].children[0];c.position.set(0,0,0);c.rotation.set(0,0,0);c.updateMatrix()}
 /* 1관 영사실(아지트에서 문으로): 방 안 전부(바닥 따로) + 영사기사, 아지트 쪽 문 */
 {const fl=S.children.find(o=>o.userData&&o.userData.zone==='P'&&o.isMesh),room=S.children.filter(o=>o!==fl&&Math.abs(o.position.x-PCX)<6&&!o.isLight),door=S.children.find(o=>o.isGroup&&Math.abs(o.position.x-(BCX+CBW-.05))<.01&&Math.abs(o.position.z-(BCZ+2.5))<.01);
  [fl,door,...room].forEach(o=>o.visible=true);add('cabine',room);add('cabine_floor',[fl]);add('cabine_door',[door]);
  const [r,f,d]=root.children.slice(-3);[r,f].forEach(g=>g.children.forEach(c=>{c.position.x-=PCX;c.updateMatrix()}));const c=d.children[0];c.position.set(0,0,0);c.rotation.set(0,0,0);c.updateMatrix()}
 const stat={};root.children.forEach(g=>{const b=new THREE.Box3().setFromObject(g),s=b.getSize(new THREE.Vector3());stat[g.name]=[meshes(g),...s.toArray().map(R)]});
 return {stat,object:root.toJSON()}}'''
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 1280, 'height': 720})
    g.goto('http://localhost:8765/index.html', wait_until='domcontentloaded', timeout=120000)
    g.wait_for_function('document.documentElement.dataset.cinemaReady', timeout=180000)
    g.wait_for_timeout(5000); g.locator('#qa338v button', has_text='이대로 입장').click(timeout=120000, force=True)
    g.wait_for_function('typeof me!=="undefined"&&!!me', timeout=180000); g.wait_for_timeout(40000)
    r = g.evaluate(JS)
    b.close()
json.dump(r['object'], open('box/models/game/props.json', 'w'), ensure_ascii=False, separators=(',', ':'))
for k, v in r['stat'].items(): print(k, v)
