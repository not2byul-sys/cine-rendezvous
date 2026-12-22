# 실제 게임을 띄워 인물(NPC · 유저) · 정문 리스를 모양 그대로 뽑음 → box/models/game/cast.json
# 사용: 저장소 루트에서 python3 -m http.server 8765 를 띄운 뒤 python3 box/export_game.py. 게임 코드는 건드리지 않음
import json
from playwright.sync_api import sync_playwright
JS = r'''()=>{
 const R=v=>Math.round(v*1e4)/1e4, loader=new THREE.ObjectLoader();
 const plain=g=>{const b=new THREE.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=g.attributes[k];if(a)b.setAttribute(k,new THREE.BufferAttribute(Float32Array.from(a.array,R),a.itemSize))}if(g.index)b.setIndex(Array.from(g.index.array));(g.groups||[]).forEach(q=>b.addGroup(q.start,q.count,q.materialIndex));return b};
 /* 만든 뒤에 점을 옮긴 도형은 매개변수만 저장하면 모양이 달라지므로 점 목록으로 저장 */
 const keep=g=>{if(!g.parameters||/Shape|Extrude|Lathe|Tube|Polyhedron|Text/.test(g.type))return plain(g);try{const j=g.toJSON(),r=loader.parseGeometries([j],{})[j.uuid],a=g.attributes.position.array,c=r.attributes.position.array;if(a.length===c.length&&a.every((v,i)=>Math.abs(v-c[i])<1e-4))return g}catch(e){}return plain(g)};
 const clean=src=>{const marks=[];src.traverse(o=>{marks.push([o,o.userData]);o.userData={}});const c=src.clone(true);marks.forEach(([o,u])=>o.userData=u);
  const drop=[];c.traverse(o=>{if(o.isSprite||o.isLight||(o.isMesh&&[].concat(o.material).every(m=>!m.visible||(m.transparent&&m.opacity<.02))))drop.push(o)});drop.forEach(o=>o.parent&&o.parent.remove(o));
  c.traverse(o=>{o.updateMatrix();if(o.isMesh)o.geometry=keep(o.geometry)});return c};
 const tag=c=>{const u=c.userData;c.children[0].name='body';(u.legs||[]).forEach((l,i)=>l.name='leg'+i);(u.arms||[]).forEach((a,i)=>a.name='arm'+i);if(u.seatedLegs)u.seatedLegs.name='seated'};
 const root=new THREE.Group(),list=[];
 /* 유저: 서 있는 자세 + 숨겨 둔 앉은 다리를 앉은 모양으로 맞춰 둠 */
 const u=me.userData;tag(me);if(u.seatedLegs){sitLegPose(u,1);u.seatedLegs.visible=false}(u.legs||[]).forEach(l=>{l.visible=true;l.rotation.x=0});(u.arms||[]).forEach(a=>{a.rotation.x=0});me.children[0].position.y=0;
 const h=()=>{const b=new THREE.Box3(),m=clean(me);m.position.set(0,0,0);m.rotation.set(0,0,0);m.updateMatrixWorld(true);m.traverse(o=>{let v=true;for(let q=o;q;q=q.parent)if(!q.visible)v=false;if(v&&o.isMesh){o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}});return [b.min.y,b.max.y]};
 const [y0,y1]=h(), F=1.4/(y1-y0);
 const add=(c,key)=>{const m=clean(c);m.position.set(0,0,0);m.rotation.set(0,0,0);m.scale.set(1,1,1);m.name=key;root.add(m)};
 add(me,'me');
 let k=0;const seen=new Set();S.traverse(o=>{const v=o.userData;if(!v||!v.npc||o===me||seen.has(o))return;seen.add(o);tag(o);const w=o.getWorldPosition(new THREE.Vector3()),key='npc'+(k++);
  list.push({key,name:v.displayName||'',x:R(w.x),y:R(w.y),z:R(w.z),ry:R(o.rotation.y),lvl:v.lvl||0,sit:!!v.seat,scale:R(F*me.scale.x*(v.base||.9)/(u.base||.9))});add(o,key)});
 const wr=S.getObjectByName('entrance-christmas-wreath'),g=wr.clone(true);const inst=[];g.traverse(o=>{if(o.isInstancedMesh)inst.push(o)});
 inst.forEach(o=>{const p=new THREE.Group(),mats={},M=new THREE.Matrix4(),col=new THREE.Color();for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);let mat=o.material;if(o.instanceColor){o.getColorAt(i,col);const hx=col.getHex();mat=mats[hx]||(mats[hx]=Object.assign(o.material.clone(),{color:col.clone()}))}const m=new THREE.Mesh(o.geometry,mat);M.decompose(m.position,m.quaternion,m.scale);m.updateMatrix();p.add(m)}o.parent.add(p);o.parent.remove(o)});
 g.position.set(0,0,0);g.traverse(o=>{o.updateMatrix();if(o.isMesh)o.geometry=keep(o.geometry)});g.name='wreath';root.add(g);
 return {player:{scale:R(F*me.scale.x),foot:R(y0*F)},npcs:list,wreathY:R(wr.position.y),object:root.toJSON()}}'''
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); g = b.new_page(viewport={'width': 1280, 'height': 720})
    g.goto('http://localhost:8765/index.html', wait_until='domcontentloaded', timeout=120000)
    g.wait_for_function('document.documentElement.dataset.cinemaReady', timeout=180000)
    g.wait_for_timeout(5000); g.locator('#qa338v button', has_text='이대로 입장').click(timeout=120000, force=True)
    g.wait_for_function('typeof me!=="undefined"&&!!me', timeout=180000); g.wait_for_timeout(40000)
    r = g.evaluate(JS); b.close()
json.dump(r, open('box/models/game/cast.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(r['player'], len(r['npcs']), r['wreathY'])
for n in r['npcs']: print(n['name'], n['x'], n['z'], n['sit'], n['scale'])
