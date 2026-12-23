#!/usr/bin/env python3
"""카페 뒤 선반 그림(거울 · 커피 캔 · 병 · 잔 · 접시)과 유리 쇼케이스 그림을 Blender 로 그려 저장 → models/cafe/src/cafe_shelf.jpg, vitrine.jpg
구성 = 4면도 FRONT. 단위 m, 카메라 = 정면(직교). 게임에는 이 그림을 평평한 판으로만 씀."""
import bpy, math, sys, os, numpy as np
from PIL import Image, ImageDraw, ImageFont
D='box/models/cafe/src/'; T='/tmp/px/bake/'
def reset(w,h,sx,cx,cy,z=-5,pitch=0,samples=96):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=samples; s.cycles.use_denoising=True; s.cycles.max_bounces=6; s.view_settings.view_transform='Standard'; s.render.resolution_x=w; s.render.resolution_y=h; s.render.image_settings.file_format='JPEG'; s.render.image_settings.quality=95
    c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); s.collection.objects.link(c); s.camera=c; c.data.type='ORTHO'; c.data.ortho_scale=sx; p=math.radians(pitch); c.location=(cx,-5*math.cos(p),cy+5*math.sin(p)); c.rotation_euler=(math.pi/2-p,0,0)
    wd=bpy.data.worlds.new('w'); s.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(1,.95,.88,1); return s,wd.node_tree.nodes['Background'].inputs[1]
lin=lambda c:tuple(((v/255+.055)/1.055)**2.4 if v>10 else v/255/12.92 for v in c)+(1,)
MATS={}
def mat(k,col=(200,200,200),rough=.4,metal=0,img=None,trans=0,emit=0):
    if k in MATS: return MATS[k]
    m=bpy.data.materials.new(k); m.use_nodes=True; b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=lin(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if img: t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(os.path.abspath(img)); m.node_tree.links.new(t.outputs[0],b.inputs['Base Color'])
    MATS[k]=m; return m
def lathe(P,x,z,y,m,n=40,rx=0):  # x 가로, z 높이, y 깊이(앞 = -)
    v=[];f=[];u=[]; L=[0]
    for a,b in zip(P,P[1:]): L.append(L[-1]+math.hypot(b[0]-a[0],b[1]-a[1]))
    for i,(r,h) in enumerate(P):
        for j in range(n+1): a=2*math.pi*j/n; v.append((x+r*math.sin(a),y-r*math.cos(a),z+h))
    for i in range(len(P)-1):
        for j in range(n): k=i*(n+1)+j; f.append((k,k+1,k+n+2,k+n+1)); u+=[(j/n+.5,L[i]/L[-1]),((j+1)/n+.5,L[i]/L[-1]),((j+1)/n+.5,L[i+1]/L[-1]),(j/n+.5,L[i+1]/L[-1])]
    me=bpy.data.meshes.new('l'); me.from_pydata(v,[],f); q=me.uv_layers.new(); q.data.foreach_set('uv',[c for p in u for c in p]); me.materials.append(m); [setattr(p,'use_smooth',True) for p in me.polygons]; o=bpy.data.objects.new('l',me); bpy.context.scene.collection.objects.link(o); o.data.set_sharp_from_angle(angle=.7); return o
def box(x0,x1,y0,y1,z0,z1,m,bev=.004):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object; o.scale=(x1-x0,y1-y0,z1-z0); bpy.ops.object.transform_apply(scale=True); o.data.materials.append(m)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=2
    q=o.data.uv_layers.active.data
    for p in o.data.polygons:
        for l in p.loop_indices:
            c=o.data.vertices[o.data.loops[l].vertex_index].co; w=(x1-x0)>(z1-z0); a,b2=(c.x+o.location.x,c.z+o.location.z); q[l].uv=(b2/.9,a/.9) if w else (a/.9,b2/.9)
    return o
def light(x,z,y,e,size=.05,col=(1,.72,.42),spot=None):
    l=bpy.data.lights.new('l','SPOT' if spot else 'AREA' if size>.2 else 'POINT'); l.energy=e; l.color=col
    if spot: l.spot_size=spot; l.spot_blend=1; l.shadow_soft_size=size
    elif size>.2: l.size=size
    else: l.shadow_soft_size=size
    o=bpy.data.objects.new('l',l); bpy.context.scene.collection.objects.link(o); o.location=(x,y,z); return o
F=lambda n,s:ImageFont.truetype(n,s)
import glob
SER=(glob.glob('/usr/share/fonts/**/*Serif-Bold*.ttf',recursive=True)+glob.glob('/usr/share/fonts/**/*Serif*Bold*.ttf',recursive=True)+[None])[0]
def can(k,bg,ink=(238,226,196)):
    a=Image.new('RGB',(1024,420),bg); d=ImageDraw.Draw(a); gold=(196,160,92)
    for y in (16,28,392,404): d.line((0,y,1024,y),fill=gold,width=4)
    d.ellipse((512-110,95,512+110,335),fill=ink,outline=gold,width=6); d.ellipse((512-96,109,512+96,321),outline=(120,86,50),width=2)
    for dy,w in ((175,60),(205,74),(235,50)): d.line((512-w,dy,512+w,dy),fill=(96,62,40),width=6)
    d.polygon([(512,122),(524,150),(500,150)],fill=(96,62,40)); a.save(T+k+'.png'); return T+k+'.png'
def label(k,bg,ac):
    a=Image.new('RGB',(1024,300),bg); d=ImageDraw.Draw(a); d.rectangle((512-160,14,512+160,286),outline=ac,width=5)
    for dy,w,h in ((80,110,16),(125,130,26),(180,90,8),(205,100,8),(238,60,10)): d.rectangle((512-w,dy-h//2,512+w,dy+h//2),fill=ac)
    a.save(T+k+'.png'); return T+k+'.png'
SHELF='''# ───── ① 선반(가로 ±1.415, 높이 .90~2.19) ─────
W0,Z0,Z1=1.415,.90,2.19; s,amb=reset(1700,int(1700*(Z1-Z0)/(2*W0)),2*W0,0,(Z0+Z1)/2); MATS.clear(); amb.default_value=.55
wood=mat('wood',img='box/models/confiserie/walnut-wood.jpg',rough=.45); dark=mat('dark',(48,28,22),.5); gold=mat('gold',(190,150,84),.3,1); brass=mat('brass',(176,138,74),.28,1); white=mat('white',(240,238,232),.18); steel=mat('steel',(205,207,208),.22,1)
box(-1.5,1.5,.10,.16,.8,2.3,wood,0)
# 거울(은은한 은빛 그라데이션 + 금선)
g=np.zeros((600,600,3),np.float32); yy,xx=np.mgrid[0:600,0:600]/600.; b=.70+.10*np.sin((xx*1.1+yy*.9)*5.2)*.6+.10*np.exp(-((xx+yy-1.05)/.13)**2)+.05*(1-yy); g[:]=b[...,None]*np.array([1.0,.975,.93]); Image.fromarray((g.clip(0,1)*255).astype(np.uint8)).save(T+'mir.png')
def mirror(x0,x1,z0,z1,cut=.045):
    c=cut; P=[(x0+c,z0),(x1-c,z0),(x1,z0+c),(x1,z1-c),(x1-c,z1),(x0+c,z1),(x0,z1-c),(x0,z0+c)]
    m=bpy.data.materials.new('mir'); m.use_nodes=True; b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(T+'mir.png'); m.node_tree.links.new(t.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.35
    me=bpy.data.meshes.new('m'); me.from_pydata([(x,.098,z) for x,z in P],[],[tuple(range(8))]); u=me.uv_layers.new(); u.data.foreach_set('uv',[c2 for x,z in P for c2 in ((x-x0)/(x1-x0),(z-z0)/(z1-z0))]); me.materials.append(m); bpy.context.scene.collection.objects.link(bpy.data.objects.new('m',me))
    for ins,w in ((.022,.0035),):
        Q=[(x+(ins if x<(x0+x1)/2 else -ins),z+(ins if z<(z0+z1)/2 else -ins)) for x,z in P]
        for (a,b1),(c1,d1) in zip(Q,Q[1:]+Q[:1]):
            L=math.hypot(c1-a,d1-b1); bpy.ops.mesh.primitive_cube_add(size=1,location=((a+c1)/2,.094,(b1+d1)/2)); o=bpy.context.object; o.scale=(L,.004,w); o.rotation_euler=(0,-math.atan2(d1-b1,c1-a),0); o.data.materials.append(gold)
mirror(-.50,.50,.96,2.06,.06)
for sx in (-1,1):
    a,b=sorted((sx*.80,sx*1.375)); mirror(a,b,1.735,2.06); mirror(a,b,1.36,1.655,.02); mirror(a,b,.94,1.285,.02)
    a,b=sorted((sx*.70,sx*1.415)); 
    for z in (1.68,1.31): box(a,b,-.06,.10,z-.035,z,wood,.003)
for x in (-1.085,0,1.085): box(x-.36 if x else -.6,x+.36 if x else .6,-.02,.10,2.10,2.20,dark,.004); light(x,2.09,-.01,5.2,.02,spot=2.2)
# 왼쪽 위: 커피 캔 5 (화면 왼쪽 = -x 로 그린 뒤 그대로 씀)
for i,(k,bg,h) in enumerate((('c1',(128,28,30),.175),('c2',(116,76,44),.180),('c3',(34,74,54),.150),('c4',(214,192,128),.215),('c5',(206,190,140),.215))):
    x=-1.325+i*.123; m=mat(k,img=can(k,bg),rough=.32); r=.050; lathe([(0,.0),(r,.0),(r,h-.02)],x,1.68,.0,m); lathe([(r+.002,h-.022),(r+.002,h-.004),(r-.004,h),(0,h)],x,1.68,.0,mat('lid'+k,tuple(int(v*.8) for v in bg),.25))
BT=[(0,0),(.034,.0),(.036,.006),(.036,.155),(.030,.185),(.015,.215),(.0135,.262)]
def bottle(x,z,col,lab,ac,cap,h=1.,y=0.,sc=1.):
    n=f'b{x:.2f}{z:.2f}'; P=[(r*sc,q*h) for r,q in BT]; lathe(P,x,z,y,mat('g'+n,col,.08)); lathe([(.0365*sc,.040*h),(.0365*sc,.130*h)],x,z,y,mat('l'+n,img=label(n,lab,ac),rough=.6)); lathe([(.0145*sc,.225*h),(.0145*sc,.268*h),(.013*sc,.272*h),(0,.272*h)],x,z,y,mat('k'+n,cap,.35))
cre=(236,226,200)
for i,(c,l,a,k,h) in enumerate((((26,20,20),cre,(110,30,34),(30,26,26),1.08),((70,26,16),cre,(120,60,30),(30,22,20),1.10),((168,140,44),(240,232,206),(110,96,40),(214,196,150),1.0),((206,168,100),cre,(150,110,60),(222,206,170),.72),((44,18,14),cre,(60,40,34),(104,30,30),1.08),((92,34,16),(228,206,160),(120,50,30),(176,140,80),1.08),((36,82,40),(236,232,212),(40,84,48),(222,212,180),1.0))): bottle(.80+i*.092,1.68,c,l,a,k,h*1.05)
for i,(c,l,k) in enumerate((((84,34,18),cre,(176,140,80)),((28,20,18),cre,(170,136,84)),((60,22,16),cre,(28,24,24)))): bottle(-.955+i*.080,1.31,c,l,(110,60,36),k,1.05)
bottle(-.86,.90,(54,34,20),cre,(110,70,40),(30,26,24),.86); bottle(-.775,.90,(150,140,120),(196,160,92),(120,90,50),(190,150,84),.86)
def cup(x,z,fl=1):
    lathe([(0,.004),(.022,.0),(.024,.004),(.040,.028),(.043,.055),(.0405,.055),(.037,.028),(0,.008)],x,z,0,white); bpy.ops.mesh.primitive_torus_add(major_radius=.0155,minor_radius=.0036,location=(x+.052*fl,0,z+.031),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.data.materials.append(white); [setattr(p,'use_smooth',True) for p in o.data.polygons]
for x in (.835,.965):
    for k in range(3): cup(x,1.31+k*.046)
for x in (1.10,1.225,1.345): cup(x,1.31)
for x,n in ((.84,15),(1.015,11)):
    for k in range(n): lathe([(0,.002),(.045,.0),(.075-.002*(k%2),.010),(.076-.002*(k%2),.013),(.045,.006),(0,.006)],x,.90+k*.0135,0,white)
for x in (1.17,1.262,1.350):
    for k in (0,.055): lathe([(0,.0),(.030,.0),(.037,.13),(.039,.132),(.039,.136),(.035,.134),(0,.128)],x,.90+k,0,steel)
for x,h in ((-.53,.13),(-.455,.155),(.545,.15)):
    lathe([(0,0),(.030,0),(.031,h),(.028,h),(.027,.01),(0,.01)],x,.90,-.02,brass)
    for a,b in ((-.25,.0),(.12,.01),(.32,-.01)): bpy.ops.mesh.primitive_cylinder_add(radius=.0028,depth=.20,location=(x+b+a*.04,-.02,.90+h+.03),rotation=(0,a,0)); bpy.context.object.data.materials.append(brass)
light(0,2.6,-2.4,46,1.6,(1,.94,.86)); s.render.filepath=os.path.abspath(D+'cafe_shelf.jpg'); bpy.ops.render.render(write_still=True)
'''
if '--vitrine' not in sys.argv: exec(SHELF)
# ───── ② 유리 쇼케이스(가로 .72 × 높이 .33) ─────
s,amb=reset(1000,458,.72,0,.165,pitch=15); MATS.clear(); amb.default_value=.9; wood=mat('w',(70,44,34),.5); steel=mat('st',(150,150,146),.3,1)
box(-.4,.4,.16,.17,-.05,.45,mat('bk',(120,112,104),.35),0); box(-.4,.4,-.2,.17,-.02,0,wood,0)
gl=mat('gl',(196,214,208),.05); box(-.37,.37,-.10,.15,.160,.166,gl,.001); plate=mat('pl',(242,240,234),.2)
def food(f,name,x,z,sc,rot,dy=0,y0=0):
    b4=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.abspath(f)); new=[o for o in bpy.data.objects if o not in b4]
    for o in new:
        if o.type=='MESH' and o.data.name.startswith(name):
            M=o.matrix_world.copy(); o.parent=None; zz=min((M@v.co).z for v in o.data.vertices); o.data.transform(M); o.matrix_world.identity(); o.rotation_mode='XYZ'; o.scale=(sc,)*3; o.rotation_euler=(0,0,rot); o.location=(x,dy,z-zz*sc+y0)
        else: bpy.data.objects.remove(o)
C='box/models/cafe/'
for z in (0,.166):
    for x in (-.235,0,.235): lathe([(0,.004),(.060,.0),(.088,.010),(.089,.012),(.060,.006),(0,.006)],x,z,0,plate)
food(C+'pastry_cloche.glb','croissant',-.235,.172,.56,math.pi); food(C+'cake_cloche.glb','treat_food',0,.172,.60,math.pi+.2); food(C+'eclair_tray.glb','treat_food',.235,.172,.66,.95)
food(C+'eclair_tray.glb','treat_food',-.235,.006,.66,-.85); food(C+'pastry_cloche.glb','croissant',0,.006,.56,.6); food(C+'cake_cloche.glb','treat_food',.235,.006,.60,math.pi-.3)
light(0,.42,-.25,2.2,.3,(1,.86,.66)); s.render.filepath=os.path.abspath(D+'vitrine.jpg'); bpy.ops.render.render(write_still=True)
