# 12/24 04:37 서인님 「아지트도 그대로 가져다 붙여」: 실제 게임의 아지트 · 1관 영사실을 방째로(벽 · 바닥 · 가구 · 조명 값) 뽑음 → box/models/game/room_club · room_booth.json. 사용법은 export_props.py 와 같음
import json
from playwright.sync_api import sync_playwright
JS = r'''WANT=>{
 const R=v=>Math.round(v*1e3)/1e3, IMG=new Map(), small=t=>{const im=t&&t.image;if(!im||!im.width||Math.max(im.width,im.height)<=1024)return t;if(!IMG.has(im)){const k=1024/Math.max(im.width,im.height),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);IMG.set(im,cv)}const c=t.clone();c.image=IMG.get(im);c.needsUpdate=true;return c}, loader=new THREE.ObjectLoader(), GEO=new Map(), MAT=new Map();
 const plain=g=>{const b=new THREE.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=g.attributes[k];if(!a)continue;const n=a.count,s=a.itemSize,out=new Float32Array(n*s),get=['getX','getY','getZ','getW'];for(let i=0;i<n;i++)for(let j=0;j<s;j++)out[i*s+j]=R(a[get[j]](i));b.setAttribute(k,new THREE.BufferAttribute(out,s))}if(g.index)b.setIndex(Array.from(g.index.array));(g.groups||[]).forEach(q=>b.addGroup(q.start,q.count,q.materialIndex));return b};
 const keep=g=>{if(GEO.has(g))return GEO.get(g);let r=null;if(g.parameters&&!/Shape|Extrude|Lathe|Tube|Polyhedron|Text/.test(g.type)){try{const j=g.toJSON(),q=loader.parseGeometries([j],{})[j.uuid],same=k=>{const a=g.attributes[k],c=q.attributes[k];return !a&&!c||!!a&&!!c&&a.array.length===c.array.length&&a.array.every((v,i)=>Math.abs(v-c.array[i])<1e-4)};/* 모양뿐 아니라 무늬 위치(uv) · 색도 같을 때만 치수로 저장 */if(['position','normal','uv','color'].every(same))r=g}catch(e){}}r=r||plain(g);GEO.set(g,r);return r};
 const mat=m=>{if(!MAT.has(m)){const u=m.userData;m.userData={};const c=m.clone();m.userData=u;c.envMap=null;for(const k of ['map','emissiveMap','specularMap','bumpMap','normalMap','roughnessMap','alphaMap'])if(c[k])c[k]=small(c[k]);MAT.set(m,c)}return MAT.get(m)};
 const seen=m=>m.visible&&m.colorWrite!==false&&!(m.transparent&&m.opacity<.05);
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
 /* 아지트(B) · 1관 영사실(P): 방 안의 것 전부(사람 · 이름표 제외)와 켜진 조명 값. 방 가운데 바닥 = 원점. 그 방에 들어가 있을 때 뽑아야 숨김 · 잘라내기가 풀려 있음 */
 try{cutClear()}catch(e){}
 const [Z,CX,HW]=WANT, box=new THREE.Box3(), c0=new THREE.Vector3(), man=o=>{for(let p=o;p;p=p.parent)if(p===me||(p.userData&&(p.userData.npc||(Z!=='booth'&&p.userData.legs))))return true;return false};
 const list=S.children.filter(o=>{if(o.isLight||man(o)||(o.userData&&o.userData.neverShow)||!o.visible)return false;box.setFromObject(o);if(box.isEmpty())return false;box.getCenter(c0);return Math.abs(c0.x-CX)<HW&&box.max.x-box.min.x<60});
 if(Z==='booth')list.forEach((o,i)=>{if(o.userData&&o.userData.legs)o.name='man_'+i});
 if(Z==='club'&&window.CLUBREELS)CLUBREELS.forEach((r,i)=>r.name='reel_'+i);/* 영사기 릴은 돌아야 해서 이름을 붙임 */
 add('room',list);root.children[0].children.forEach(c=>{c.position.x-=CX;c.updateMatrix()});
 const lights=[];S.traverse(l=>{if(!l.isLight||!l.intensity)return;for(let q=l;q;q=q.parent)if(!q.visible)return;const p=l.getWorldPosition(new THREE.Vector3());if(l.isPointLight&&Math.abs(p.x-CX)>HW)return;lights.push({t:l.type,c:l.color.getHex(),g:l.groundColor?l.groundColor.getHex():0,i:R(l.intensity),d:l.distance||0,k:l.decay||0,p:[R(p.x-(l.isPointLight?CX:0)),R(p.y),R(p.z)]})});
 const stat={};root.children.forEach(g=>{const b=new THREE.Box3().setFromObject(g),s=b.getSize(new THREE.Vector3()),m=b.min;stat[g.name]=[meshes(g),...s.toArray().map(R),...m.toArray().map(R)]});
 return {stat,lights,n:list.length,object:root.toJSON()}}'''
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 1280, 'height': 720})
    g.goto('http://localhost:8765/index.html', wait_until='domcontentloaded', timeout=120000)
    g.wait_for_function('document.documentElement.dataset.cinemaReady', timeout=180000)
    g.wait_for_timeout(5000); g.locator('#qa338v button', has_text='이대로 입장').click(timeout=120000, force=True)
    g.wait_for_function('typeof me!=="undefined"&&!!me', timeout=180000); g.wait_for_timeout(40000)
    out = {}
    for name, x, z, hw in (('club', 'BCX', 'BCZ+3', 11), ('booth', 'PCX', 'PCZ+1', 6)):
        g.evaluate(f"()=>{{me.position.set({x},0,{z});me.userData.path=[];me.userData.lvl=0;snapCam=true}}"); g.wait_for_timeout(9000)
        out[name] = g.evaluate(f"()=>({JS})(['{name}',{x},{hw}])")
    b.close()
for name, r in out.items():
    r['object']['lights'] = r['lights']
    json.dump(r['object'], open(f'box/models/game/room_{name}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print(name, r['n'], r['stat'], len(r['lights']))
