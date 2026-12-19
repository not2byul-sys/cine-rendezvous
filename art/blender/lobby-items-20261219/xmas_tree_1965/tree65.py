import bpy, math, os, random
from mathutils import Vector, Matrix
bpy.ops.wm.read_factory_settings(use_empty=True); scn=bpy.context.scene; random.seed(1965)
def lin(c): return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h=h.lstrip('#'); return tuple(lin(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
def mat(name,col,rough=.6,metal=0,emit=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=rgb(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=rgb(col); b.inputs['Emission Strength'].default_value=emit
    return m
MT=dict(fir_a=mat('fir_a','#4b5326',.85),fir_b=mat('fir_b','#5f6830',.85),fir_c=mat('fir_c','#383f1c',.85),trunk=mat('trunk','#4a3020',.8),brass=mat('brass_antique','#a8843f',.38,1),
 gold=mat('gold_bead','#d2ac55',.35,1),ruby=mat('orn_ruby','#9a1f26',.22),pearl=mat('orn_pearl','#e6dcc8',.3),ogold=mat('orn_gold','#c2a063',.34,1),
 burg=mat('gift_burgundy','#7c2a31',.9),forest=mat('gift_forest','#3f6a4a',.9),cream=mat('gift_cream','#ece2cc',.9),kraft=mat('gift_kraft','#b5a283',.9),ribbon=mat('gift_ribbon','#b8935a',.6,.3),
 star=mat('star_gold','#b69761',.4,1),light=mat('tree_light','#ffcf7a',.5,0,5))
BUF={}
def add(mk,V,F):
    b=BUF.setdefault(mk,([],[])); o=len(b[0]); b[0].extend(V); b[1].extend([tuple(i+o for i in f) for f in F])
def spike(mk,base,tip,w,up=Vector((0,0,1))):
    """3-sided pyramid from base to tip (no cap)"""
    base=Vector(base); tip=Vector(tip); d=(tip-base).normalized(); s=d.cross(up); 
    if s.length<1e-4: s=Vector((1,0,0))
    s.normalize(); u=s.cross(d).normalized()
    p=[base+s*w, base-s*w*.5+u*w*.6, base-s*w*.5-u*w*.6]
    add(mk,[tuple(p[0]),tuple(p[1]),tuple(p[2]),tuple(tip)],[(0,1,3),(1,2,3),(2,0,3)])
def frond(mk,origin,az,el,L,wid=.9):
    """fir bough: stem that lifts at the tip + paired side twigs angled forward (fish-bone), all thin spikes"""
    O=Vector(origin); d=Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el))); side=Vector((-math.sin(az),math.cos(az),0)); upv=side.cross(d)*-1
    if upv.z<0: upv=-upv
    mid=O+d*L*.62; tip=O+d*L+upv*L*.07
    spike(mk,O,mid+d*L*.02,.026); spike(mk,mid,tip,.02)
    n=6
    for i in range(n):
        t=.12+.145*i; base=O+d*L*t+(upv*L*.07*max(0,(t-.62)/.38))
        tl=L*.34*(1-.55*t)*wid*random.uniform(.85,1.15)
        for sg in (-1,1):
            dir_=(d*.62+side*sg*.78+upv*random.uniform(-.08,.14)).normalized(); spike(mk,base,base+dir_*tl,.019)
def uvs(mk,c,r,seg=8,rings=6,sc=(1,1,1)):
    V=[];F=[]
    V.append((c[0],c[1],c[2]+r*sc[2]))
    for i in range(1,rings):
        ph=math.pi*i/rings
        for j in range(seg): th=2*math.pi*j/seg; V.append((c[0]+r*sc[0]*math.sin(ph)*math.cos(th),c[1]+r*sc[1]*math.sin(ph)*math.sin(th),c[2]+r*sc[2]*math.cos(ph)))
    V.append((c[0],c[1],c[2]-r*sc[2])); last=len(V)-1
    for j in range(seg): F.append((0,1+j,1+(j+1)%seg))
    for i in range(rings-2):
        for j in range(seg): a=1+i*seg+j; b=1+i*seg+(j+1)%seg; F.append((a,a+seg,b+seg,b))
    for j in range(seg): a=1+(rings-2)*seg+j; b=1+(rings-2)*seg+(j+1)%seg; F.append((a,last,b))
    add(mk,V,F)
def octa(mk,c,r):
    x,y,z=c; add(mk,[(x+r,y,z),(x-r,y,z),(x,y+r,z),(x,y-r,z),(x,y,z+r),(x,y,z-r)],[(0,2,4),(2,1,4),(1,3,4),(3,0,4),(2,0,5),(1,2,5),(3,1,5),(0,3,5)])
def lathe(mk,prof,seg=20,c=(0,0)):
    V=[];F=[];n=len(prof)
    for k in range(seg):
        a=2*math.pi*k/seg
        for (r,z) in prof: V.append((c[0]+r*math.cos(a),c[1]+r*math.sin(a),z))
    for k in range(seg):
        k2=(k+1)%seg
        for i in range(n-1): F.append((k*n+i,k2*n+i,k2*n+i+1,k*n+i+1))
    add(mk,V,F)
def boxm(mk,x0,x1,y0,y1,z0,z1,rz=0,c=(0,0)):
    P=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]; cs,sn=math.cos(rz),math.sin(rz)
    V=[(c[0]+x*cs-y*sn,c[1]+x*sn+y*cs,z) for (x,y,z) in P]; add(mk,V,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
# ---------------- measured from the 4-view reference: total 2.35 m to the star tip, foliage z .40..2.08, widest radius .70 near the bottom
Z0,Z1,RB=.46,2.06,.70
def rad(f): return RB*(1-f)**.92+.02                       # outline radius at height fraction f
def elev(f): return math.radians(-9+36*f)                  # low boughs droop a little, upper boughs lift
# pedestal (antique brass, trumpet foot) + trunk
lathe('brass',[(0,0),(.15,0),(.155,.01),(.155,.03),(.148,.04),(.135,.05),(.1,.075),(.07,.11),(.052,.16),(.045,.21),(.05,.23),(0,.23)],24)
lathe('trunk',[(.034,.23),(.028,.75)],8)
lathe('fir_c',[(.0,Z0-.05),(RB*.42,Z0+.02),(.02,Z1-.03),(0,Z1+.02)],12)          # dark core so the trunk never shows through
T=19; GK=['fir_a','fir_b','fir_c','fir_a','fir_b']
for t in range(T):
    f=t/(T-1); z=Z0+(Z1-Z0)*f; R=rad(f); e=elev(f); n=max(5,int(25-19*f)); ph=random.uniform(0,6.28)
    for k in range(n):
        az=ph+2*math.pi*k/n+random.uniform(-.1,.1); L=R/max(.5,math.cos(e))*random.uniform(.9,1.06)
        frond(random.choice(GK),(0,0,z+random.uniform(-.02,.02)),az,e+math.radians(random.uniform(-5,5)),L)
        az2=az+math.pi/n+random.uniform(-.1,.1)                                    # shorter inner bough between each pair
        frond(random.choice(GK),(0,0,z+.04+random.uniform(-.02,.02)),az2,e+math.radians(random.uniform(4,14)),L*random.uniform(.55,.72),1.1)
for k in range(5): a=2*math.pi*k/5; spike('fir_b',(0,0,Z1-.04),(.07*math.cos(a),.07*math.sin(a),Z1+.06),.012)
spike('fir_a',(0,0,Z1-.05),(0,0,Z1+.16),.02)
def surf(f,a,k=1.0):
    z=Z0+(Z1-Z0)*f; R=rad(f)*k; e=elev(f); return (R*math.cos(a),R*math.sin(a),z+R*math.tan(e)*.9)
# ornaments: ruby / pearl / gold in a golden-angle spread so every side is balanced
NO=78; seq=['ruby','pearl','ogold','ruby','ogold','pearl','ruby']
for k in range(NO):
    u=(k+.5)/NO; f=1-math.sqrt(1-u*.93)*.985; f=min(.92,max(.02,f)); a=k*math.radians(137.5)+random.uniform(-.15,.15); x,y,z=surf(f,a,.9+random.uniform(-.06,.04)); r=random.choice((.048,.054,.06))*(1-.2*f)
    uvs(seq[k%7],(x,y,z-r-.02),r); add('ogold',[(x-.008,y,z-.02),(x+.008,y,z-.02),(x,y+.008,z-.02),(x,y,z+.012)],[(0,2,3),(2,1,3),(1,0,3)])
# gold bead garland: thin, with irregular spacing and sag
Q=640
for q in range(Q):
    u=q/Q; f=.04+.9*u+.01*math.sin(q*.17); a=2*math.pi*7.2*u**.8+.07*math.sin(q*.11); sag=(.02+.05*abs(math.sin(q*.045+1.3)))*abs(math.sin(q*.21+.6*math.sin(q*.03)))
    x,y,z=surf(f,a,.95+.03*math.sin(q*.37)); octa('gold',(x,y,z-.03-sag),.011)
# gifts round the pedestal: 4 boxes, matte paper + gold ribbon and bow
def gift(mk,cx,cy,w,d,h,rz):
    """matte box with a slightly wider lid, one ribbon band each way, and a two-loop bow with tails"""
    lid=min(.06,h*.28); boxm(mk,-w/2,w/2,-d/2,d/2,0,h-lid,rz,(cx,cy)); boxm(mk,-w/2-.008,w/2+.008,-d/2-.008,d/2+.008,h-lid,h,rz,(cx,cy)); t=.018
    boxm('ribbon',-t,t,-d/2-.011,d/2+.011,0,h+.003,rz,(cx,cy)); boxm('ribbon',-w/2-.011,w/2+.011,-t,t,0,h+.003,rz,(cx,cy))
    c_,s_=math.cos(rz+.5),math.sin(rz+.5)
    for sg in (-1,1):
        uvs('ribbon',(cx+sg*.052*c_,cy+sg*.052*s_,h+.035),.05,6,4,(1 if abs(c_)>abs(s_) else .5,.5 if abs(c_)>abs(s_) else 1,.6))
        spike('ribbon',(cx,cy,h+.012),(cx+sg*.09*c_-.03*s_,cy+sg*.09*s_+.03*c_,h+.004),.012)
    uvs('ribbon',(cx,cy,h+.03),.02,6,4)
# sizes and places measured from the reference (front view): burgundy left, kraft behind it, green front-left, cream front-right, green right
gift('burg',-.47,-.1,.29,.29,.23,.12); gift('kraft',-.25,.14,.2,.2,.21,-.2); gift('forest',-.29,-.36,.28,.26,.155,-.08); gift('cream',.29,-.34,.28,.28,.2,.1); gift('forest',.47,-.06,.28,.26,.23,-.15)
# ---- build tree_body (one object, materials kept) ----
def obj(name,mk_list):
    V=[];F=[];MI=[]; mats=[]
    for mk in mk_list:
        v,fc=BUF[mk]; o=len(V); V.extend(v); F.extend([tuple(i+o for i in f) for f in fc]); MI.extend([len(mats)]*len(fc)); mats.append(MT[mk])
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F); me.update()
    for m in mats: me.materials.append(m)
    for p,mi in zip(me.polygons,MI): p.material_index=mi
    o=bpy.data.objects.new(name,me); scn.collection.objects.link(o); return o
body=obj('tree_body',list(BUF.keys())); BUF.clear()
bpy.context.view_layer.objects.active=body; body.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
for p in body.data.polygons: p.use_smooth = body.data.materials[p.material_index].name.startswith(('orn_','brass','gift_ribbon','gold_bead'))
# ---- tree_star: thin faceted five-point star, own object (origin at its centre) ----
SZ=Z1+.2; V=[];F=[]
for k in range(10): r=.165 if k%2==0 else .066; a=math.radians(90+36*k); V.append((r*math.cos(a),0,r*math.sin(a)))
V+=[(0,-.024,0),(0,.024,0)]
for k in range(10): j=(k+1)%10; F+=[(10,k,j),(11,j,k)]
me=bpy.data.meshes.new('tree_star'); me.from_pydata(V,[],F); me.update(); me.materials.append(MT['star']); star=bpy.data.objects.new('tree_star',me); scn.collection.objects.link(star); star.location=(0,0,SZ)
bpy.ops.object.select_all(action='DESELECT'); star.select_set(True); bpy.context.view_layer.objects.active=star; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
spike('brass',(0,0,Z1+.02),(0,0,SZ-.04),.008); stem=obj('tmp',['brass']); BUF.clear()
bpy.ops.object.select_all(action='DESELECT'); stem.select_set(True); body.select_set(True); bpy.context.view_layer.objects.active=body; bpy.ops.object.join()
# ---- tree_lights: 180 bulbs on one continuous helix, bottom to top; each its own object, parented to the empty tree_lights ----
grp=bpy.data.objects.new('tree_lights',None); scn.collection.objects.link(grp); NL=180; lm=bpy.data.meshes.new('tree_light_mesh'); r=.0095
lm.from_pydata([(r,0,0),(-r,0,0),(0,r,0),(0,-r,0),(0,0,r),(0,0,-r)],[],[(0,2,4),(2,1,4),(1,3,4),(3,0,4),(2,0,5),(1,2,5),(3,1,5),(0,3,5)]); lm.update(); lm.materials.append(MT['light'])
for i in range(NL):
    u=i/(NL-1); f=.015+.955*u; a=2*math.pi*9.5*u**.82; x,y,z=surf(f,a,.99)
    o=bpy.data.objects.new('tree_light_%03d'%(i+1),lm); scn.collection.objects.link(o); o.location=(x,y,z-.012); o.parent=grp
# ---- report ----
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
tb=tris(body); ts=tris(star); tl=tris(bpy.data.objects['tree_light_001'])*NL
print('REPORT body',tb,'star',ts,'lights',tl,'total',tb+ts+tl,'body_materials',len(body.data.materials))
zs=[bpy.data.objects['tree_light_%03d'%(i+1)].location.z for i in range(NL)]; print('LIGHTS_ASC',all(zs[i]<=zs[i+1]+1e-6 for i in range(NL-1)),round(zs[0],3),round(zs[-1],3))
bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath='/tmp/tree65/xmas_tree_1965.glb',export_format='GLB',use_selection=True,export_apply=True,export_yup=True)
print('GLB',os.path.getsize('/tmp/tree65/xmas_tree_1965.glb'))
# ---- preview renders: front, side, top ----
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,0)); g=bpy.context.active_object; gm=mat('ground','#f1ecdf',.95); g.data.materials.append(gm)
w=bpy.data.worlds.new('w'); scn.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs['Color'].default_value=rgb('#f1ecdf'); bg.inputs['Strength'].default_value=.9
def area(loc,tgt,size,power,col):
    d=bpy.data.lights.new('a','AREA'); d.size=size; d.energy=power; d.color=col; o=bpy.data.objects.new('a',d); scn.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((-4,-6,6),(0,0,1.1),6,700,(1,.96,.9)); area((5,-3,3),(0,0,1.1),7,260,(1,.97,.94)); area((0,6,4),(0,0,1.1),6,200,(1,.97,.94)); area((-6,2,3),(0,0,1.1),6,200,(1,.97,.94))
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; co=bpy.data.objects.new('c',cam); scn.collection.objects.link(co); scn.camera=co
scn.render.engine='CYCLES'; scn.cycles.device='CPU'; scn.cycles.samples=int(os.environ.get('S','40')); scn.cycles.use_denoising=True; scn.view_settings.view_transform='Standard'; scn.view_settings.exposure=-.15
for name,loc,tgt,sc,res in (('front',(0,-12,1.3),(0,0,1.17),2.75,(760,900)),('side',(-12,0,1.3),(0,0,1.17),2.75,(760,900)),('top',(0,-.01,12),(0,0,0),1.9,(800,800))):
    co.location=loc; co.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); cam.ortho_scale=sc; scn.render.resolution_x,scn.render.resolution_y=res; scn.render.filepath='/tmp/tree65/'+name+'.png'; bpy.ops.render.render(write_still=True)
