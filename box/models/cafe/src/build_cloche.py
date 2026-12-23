"""크루아상 유리돔: 빵 = 서인님 GLB(면 줄임 + 색만), 돔·받침 = 원본 그림의 옆모습을 돌려 만든 유리. 단위: 받침 지름 1.0 → SCALE m"""
import bpy, io, json, struct, numpy as np, cv2
from PIL import Image
SCALE=.36; PX=1/576
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-.055)
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath='bread_src.glb')
o=next(q for q in bpy.data.objects if q.type=='MESH'); o.parent=None; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
me=o.data; im=next(n.image for n in me.materials[0].node_tree.nodes if n.type=='TEX_IMAGE'); W,H=im.size; T=np.array(im.pixels[:]).reshape(H,W,4)[...,:3]
me.calc_loop_triangles(); uv=np.empty(len(me.loops)*2); me.uv_layers.active.data.foreach_get('uv',uv); uv=uv.reshape(-1,2)
co=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); co[:,2]-=co[:,2].min(); 
bad=[]; zs=[]
for p in me.polygons:
    c=uv[list(p.loop_indices)].mean(0); q=T[int(np.clip(c[1],0,.999)*H),int(np.clip(c[0],0,.999)*W)]; sat=(q.max()-q.min())/max(q.max(),1e-3); z=co[list(p.vertices),2].mean(); r=np.hypot(*co[list(p.vertices),:2].mean(0))
    brown=sat>.30 and q[0]>q[2]; bad.append(not(brown and r<.455)); zs.append(z)
bad=np.array(bad); zs=np.array(zs); hist=np.histogram(zs[~bad],20,(0,.7)); print('빵 높이 분포',hist[0]); 
# 받침 윗면 높이 = 회색 면이 가장 많은 위쪽 수평면
nz=np.array([p.normal.z for p in me.polygons]); pl=zs[bad&(nz>.95)&(zs>.25)]; ar=np.array([p.area for p in me.polygons])[bad&(nz>.95)&(zs>.25)]; top=np.average(pl,weights=ar); print('받침 윗면',top)
rr=np.array([np.hypot(*co[list(p.vertices),:2].mean(0)) for p in me.polygons]); bad=(zs<top+.016)|((rr>.445)&(zs<top+.05))  # 색이 아니라 자리로 나눔(받침 윗면 위쪽 = 빵)
import bmesh
b=bmesh.new(); b.from_mesh(me); b.faces.ensure_lookup_table(); bmesh.ops.delete(b,geom=[b.faces[i] for i in np.where(bad)[0]],context='FACES')
bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5)
b.verts.ensure_lookup_table(); seen=set()
for v in list(b.verts):
    if v in seen: continue
    st=[v]; comp=[]; seen.add(v)
    while st:
        x=st.pop(); comp.append(x)
        for e in x.link_edges:
            y=e.other_vert(x)
            if y not in seen: seen.add(y); st.append(y)
    if len(comp)<400: bmesh.ops.delete(b,geom=comp,context='VERTS'); 
b.to_mesh(me); b.free()
z0=min(v.co.z for v in me.vertices); xy=np.array([v.co[:] for v in me.vertices]); c=(xy.min(0)+xy.max(0))/2; k=.92*.86/max(np.hypot(*(xy[:,:2]-c[:2]).T))/2*1.0
k=min(k,.415/np.hypot(*(xy[:,:2]-c[:2]).T).max()); print('빵 배율',k)
for v in me.vertices: v.co=((v.co.x-c[0])*k,(v.co.y-c[1])*k,(v.co.z-z0)*k)
hi=o; lo=o.copy(); lo.data=o.data.copy(); bpy.context.scene.collection.objects.link(lo)
bpy.ops.object.select_all(action='DESELECT'); lo.select_set(True); bpy.context.view_layer.objects.active=lo
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.0005); bpy.ops.object.mode_set(mode='OBJECT')
d=lo.modifiers.new('d','DECIMATE'); lo.data.calc_loop_triangles(); d.ratio=1900/len(lo.data.loop_triangles); bpy.ops.object.modifier_apply(modifier='d')
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.1,island_margin=.012); bpy.ops.object.mode_set(mode='OBJECT')
s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=1
nt=me.materials[0].node_tree; t=next(n for n in nt.nodes if n.type=='TEX_IMAGE'); e=nt.nodes.new('ShaderNodeEmission'); nt.links.new(t.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],next(n for n in nt.nodes if n.type=='OUTPUT_MATERIAL').inputs[0])
S=512; bk=bpy.data.images.new('b',S,S,float_buffer=True,alpha=True); bk.colorspace_settings.name='Non-Color'; bk.generated_color=(0,0,0,0)
m=bpy.data.materials.new('l'); m.use_nodes=True; tn=m.node_tree.nodes.new('ShaderNodeTexImage'); tn.image=bk; m.node_tree.nodes.active=tn; lo.data.materials.clear(); lo.data.materials.append(m)
bpy.ops.object.select_all(action='DESELECT'); hi.select_set(True); lo.select_set(True); bpy.context.view_layer.objects.active=lo
bpy.ops.object.bake(type='EMIT',use_selected_to_active=True,cage_extrusion=.01,max_ray_distance=.03,margin=6,use_clear=False)
A=np.array(bk.pixels[:]).reshape(S,S,4); msk=A[...,3]>.5; C=srgb(A[...,:3]).clip(0,1)
# 색 = 원본 그림의 빵 색 분포에 맞춤(채널별 평균·대비)
R=np.asarray(Image.open('ref.png').convert('RGB'))/255.; reg=R[345:530,250:700]; hs=reg.max(2)-reg.min(2); br=reg[hs>.28]; cur=C[msk]
print('색',cur.mean(0).round(2),'→',br.mean(0).round(2)); 
# 원본 사진의 결을 앞 · 뒤 · 옆 · 위에서 비춰 입힘(면이 보는 방향에 따라 섞음). 그늘은 GLB 색의 넓은 명암만 사용
def geo(ty):
    q=bpy.data.images.new(ty,S,S,float_buffer=True,alpha=True); q.colorspace_settings.name='Non-Color'; tn.image=q; bpy.ops.object.select_all(action='DESELECT'); lo.select_set(True); bpy.context.view_layer.objects.active=lo
    bpy.ops.object.bake(type=ty,use_selected_to_active=False,margin=0,**({'normal_space':'OBJECT'} if ty=='NORMAL' else {})); return np.array(q.pixels[:]).reshape(S,S,4)[...,:3]
for p in lo.data.polygons: p.use_smooth=True
PO,NO=geo('POSITION'),geo('NORMAL')*2-1
ph=R[338:538,240:706].astype(np.float32); ms=((ph.max(2)-ph.min(2))>.22)&(ph[...,0]>ph[...,2]); ms=cv2.morphologyEx(ms.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8)); n_c,lab,stt,_=cv2.connectedComponentsWithStats(ms); ms=(lab==1+stt[1:,4].argmax())
ms=cv2.morphologyEx(ms.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)); er=cv2.erode(ms,np.ones((7,7),np.uint8)); ys,xs=np.where(ms); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max(); print('사진 속 빵',x0,x1,y0,y1)
ph=cv2.inpaint((ph*255).astype(np.uint8),1-er,9,cv2.INPAINT_TELEA)
vx=np.array([v.co[:] for v in lo.data.vertices]); a0,a1=vx.min(0),vx.max(0); t_=(PO-a0)/(a1-a0)
def samp(u,v): return cv2.remap(ph,(x0+u*(x1-x0)).astype(np.float32),(y1-v*(y1-y0)).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)/255.
wy,wx,wz=[np.abs(NO[...,q])**3+1e-4 for q in (1,0,2)]; wz=wz*.35; W_=wy+wx+wz
D=(samp(1-t_[...,0],t_[...,2])*wy[...,None]+samp(t_[...,1],t_[...,2])*wx[...,None]+samp(1-t_[...,0],.25+.7*t_[...,1])*wz[...,None])/W_[...,None]
Y=C@[.3,.59,.11]; sh=cv2.GaussianBlur(np.where(msk,Y,np.median(Y[msk])).astype(np.float32),(0,0),6); sh=(sh/np.percentile(sh[msk],70)).clip(.62,1.08)
C=(D*sh[...,None]**.6*1.06).clip(0,1); m2=np.abs(NO).sum(2)>.5
C[~m2]=br.mean(0); f8=(C*255).astype(np.uint8); k=np.ones((3,3),np.uint8); h=(m2&(np.abs(PO).sum(2)>0)).astype(np.uint8); cu=f8*h[...,None]
for _ in range(8): g_=cv2.dilate(cu,k); nh=cv2.dilate(h,k); cu=np.where(h[...,None]>0,cu,g_); h=nh
C=np.where(h[...,None]>0,cu/255.,br.mean(0))

def arr(ob):
    q=ob.data; q.calc_loop_triangles(); n=len(q.loops); vi=np.empty(n,int); q.loops.foreach_get('vertex_index',vi); p=np.array([v.co[:] for v in q.vertices])[vi]; u=np.empty(n*2); q.uv_layers.active.data.foreach_get('uv',u); t=np.empty(len(q.loop_triangles)*3,int); q.loop_triangles.foreach_get('loops',t)
    return np.stack([p[:,0],p[:,2],-p[:,1]],1),u.reshape(-1,2),t.reshape(-1,3)
BP,BU,BT=arr(lo)
# ── 유리: 원본 옆모습(픽셀, 가운데 x=476, 받침 윗면 y=532) ──
DOME=[(257,531),(257,524),(256,480),(252,425),(244,375),(230,328),(207,291),(176,263),(138,244),(92,233),(48,227),(36,220),(35,211),(40,200),(41,186),(35,173),(20,167),(0,166)]
STAND=[(0,533),(262,533),(276,529),(285,523),(288,528),(288,549),(281,561),(245,569),(62,573),(46,580),(38,602),(38,640),(42,664),(55,688),(88,711),(128,726),(147,736),(148,747),(140,756),(0,758)]
N=32
def fine(P):
    out=[P[0]]
    for i in range(len(P)-1):
        a,b=np.array(P[i],float),np.array(P[i+1],float)
        if np.hypot(*(b-a))>34:
            m0=(b-np.array(P[max(i-1,0)]))/2; m1=(np.array(P[min(i+2,len(P)-1)])-a)/2; out.append(tuple((a+b)/2+(m0-m1)/8))
        out.append(tuple(b))
    return out
def lathe(P,v0,v1):
    r=np.array([a for a,_ in P])*PX; y=(532-np.array([b for _,b in P]))*PX; L=np.r_[0,np.cumsum(np.hypot(np.diff(r),np.diff(y)))]; L/=L[-1]; a=np.linspace(0,2*np.pi,N+1)
    p=np.stack([np.outer(r,np.sin(a)),np.repeat(y[:,None],N+1,1),np.outer(r,np.cos(a))],2).reshape(-1,3); u=np.stack([np.tile(np.linspace(0,1,N+1),(len(P),1)),np.repeat((v0+(v1-v0)*L)[:,None],N+1,1)],2).reshape(-1,2); t=[]
    for i in range(len(P)-1):
        for j in range(N): q=i*(N+1)+j; t+=[(q,q+1,q+N+2),(q,q+N+2,q+N+1)]
    t=np.array(t); f=p[t]; t=t[np.linalg.norm(np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]),axis=1)>1e-9]
    dr,dy=np.gradient(r),np.gradient(y); n=np.stack([dy,-dr],1); n/=np.linalg.norm(n,axis=1)[:,None]+1e-9; n[np.array([a for a,_ in P])==0]=[0,1 if y[-1]>y[0] else -1]
    if n[len(P)//2,0]<0: n=-n
    nn=np.stack([np.outer(n[:,0],np.sin(a)),np.repeat(n[:,1][:,None],N+1,1),np.outer(n[:,0],np.cos(a))],2).reshape(-1,3); return p,nn,t,L,y
dp,du,dt,dL,_=lathe(fine(DOME),.52,.99); sp,su,st_,sL,_=lathe(STAND[::-1],.01,.48)
webp=lambda a:(lambda b:(Image.fromarray((a[::-1]*255+.5).astype(np.uint8)).save(b,'WEBP',quality=92,method=6),b.getvalue())[1])(io.BytesIO())
def glb(parts,path):
    out=b'';vw=[];ac=[];M=[];me_=[];tx=[];ig=[]
    def view(d,t=None):
        nonlocal out; v={'buffer':0,'byteOffset':len(out),'byteLength':len(d)}; t and v.update(target=t); vw.append(v); out+=d+b'\0'*(-len(d)%4); return len(vw)-1
    for i,(name,p,u,t,img,bl) in enumerate(parts):
        if bl:
            p=p*SCALE+[0,(758-532)*PX*SCALE,0]; n=len(ac); t=t.astype('<u2'); p=p.astype('<f4'); u=u.astype('<f4')
            ac+=[{'bufferView':view(p.tobytes(),34962),'componentType':5126,'count':len(p),'type':'VEC3','min':p.min(0).tolist(),'max':p.max(0).tolist()},{'bufferView':view(u.tobytes(),34962),'componentType':5126,'count':len(u),'type':'VEC3'},{'bufferView':view(t.tobytes(),34963),'componentType':5123,'count':t.size,'type':'SCALAR'}]
            M.append({'name':name,'pbrMetallicRoughness':{'baseColorFactor':[.9,.92,.92,.22],'metallicFactor':0,'roughnessFactor':.1},'alphaMode':'BLEND','doubleSided':True}); me_.append({'name':name,'primitives':[{'attributes':{'POSITION':n,'NORMAL':n+1},'indices':n+2,'material':i}]}); print(name,'삼각형',len(t)); continue
        p=p*SCALE+[0,(758-532)*PX*SCALE,0]; key,ix,inv=np.unique(np.round(np.c_[p,u],5),axis=0,return_index=True,return_inverse=True); p=p[ix].astype('<f4'); u=u[ix].astype('<f4').copy(); u[:,1]=1-u[:,1]; t=inv.ravel()[t].astype('<u2'); n=len(ac)
        ac+=[{'bufferView':view(p.tobytes(),34962),'componentType':5126,'count':len(p),'type':'VEC3','min':p.min(0).tolist(),'max':p.max(0).tolist()},{'bufferView':view(u.tobytes(),34962),'componentType':5126,'count':len(u),'type':'VEC2'},{'bufferView':view(t.tobytes(),34963),'componentType':5123,'count':t.size,'type':'SCALAR'}]
        ig.append({'bufferView':view(img),'mimeType':'image/webp'}); tx.append({'extensions':{'EXT_texture_webp':{'source':i}},'sampler':0}); m={'name':name,'pbrMetallicRoughness':{'baseColorTexture':{'index':i},'metallicFactor':0,'roughnessFactor':1},'extensions':{'KHR_materials_unlit':{}}}
        if bl: m.update(alphaMode='BLEND',doubleSided=True)
        M.append(m); me_.append({'name':name,'primitives':[{'attributes':{'POSITION':n,'TEXCOORD_0':n+1},'indices':n+2,'material':i}]}); print(name,'삼각형',len(t),p.min(0).round(3),p.max(0).round(3))
    j={'asset':{'version':'2.0'},'extensionsUsed':['KHR_materials_unlit','EXT_texture_webp'],'extensionsRequired':['EXT_texture_webp'],'scene':0,'scenes':[{'nodes':list(range(len(M)))}],'nodes':[{'name':m['name'],'mesh':i} for i,m in enumerate(M)],'meshes':me_,'materials':M,'textures':tx,'images':ig,'samplers':[{'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':33071}],'accessors':ac,'bufferViews':vw,'buffers':[{'byteLength':len(out)}]}
    q=json.dumps(j,separators=(',',':')).encode(); q+=b' '*(-len(q)%4); open(path,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(q)+len(out))+struct.pack('<I4s',len(q),b'JSON')+q+struct.pack('<I4s',len(out),b'BIN\0')+out)
glb([('croissant',BP,BU,BT,webp(C),0),('glass_stand',sp,su,st_,None,1),('glass_dome',dp,du,dt,None,1)],'pastry_cloche.glb')
import os; print(os.path.getsize('pastry_cloche.glb')/1e6,'MB')
