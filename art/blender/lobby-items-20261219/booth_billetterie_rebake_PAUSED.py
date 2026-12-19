import bpy, bmesh, math, os
from mathutils import Vector, Matrix
bpy.ops.wm.read_factory_settings(use_empty=True); scn=bpy.context.scene
def lin(c): return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h=h.lstrip('#'); return tuple(lin(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
def wood(name,dark,light,axis='Z',rough=.38):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']
    tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); s={'Z':(6,6,.55),'X':(.55,6,6),'Y':(6,.55,6)}[axis]; mp.inputs['Scale'].default_value=s; L.new(tc.outputs['Object'],mp.inputs['Vector'])
    n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.8; n.inputs['Detail'].default_value=10; n.inputs['Roughness'].default_value=.62; n.inputs['Distortion'].default_value=1.4; L.new(mp.outputs['Vector'],n.inputs['Vector'])
    cr=N.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=.3; e[0].color=rgb(dark); e[1].position=.85; e[1].color=rgb(light); L.new(n.outputs['Fac'],cr.inputs['Fac']); L.new(cr.outputs['Color'],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=rough; bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.03; bp.inputs['Distance'].default_value=.003; L.new(n.outputs['Fac'],bp.inputs['Height']); L.new(bp.outputs['Normal'],b.inputs['Normal'])
    try: b.inputs['Coat Weight'].default_value=.12; b.inputs['Coat Roughness'].default_value=.3
    except Exception: pass
    return m
def flat(name,col,rough=.5,metal=0,emit=0,alpha=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=rgb(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=rgb(col); b.inputs['Emission Strength'].default_value=emit
    if alpha<1: b.inputs['Transmission Weight'].default_value=1.0; b.inputs['IOR'].default_value=1.05
    return m
M=dict(wv=wood('wood_v','#7c3c1c','#b96c40','Z'),wh=wood('wood_h','#7c3c1c','#b96c40','X'),wd=wood('wood_d','#80401e','#be7044','Y',.42),wdk=wood('wood_dark','#6c3317','#a05a33','Z'),tan=wood('tan','#b98548','#deb074','X',.5),text=flat('text','#e6cda4',.6),silver=flat('silver','#c9c6c0',.25,1),case=flat('case','#b5aba0',.35),casedk=flat('casedk','#6f675f',.4),wall_in=flat('wall_in','#d6bc8a',.8),in_dk=flat('in_dk','#4a3d35',.8),
 brass=flat('brass','#c9a253',.28,1),gold=flat('gold','#e6c066',.3,1),dark=flat('dark','#1a120e',.9),glass=flat('glass','#e9f0f2',.02,0,0,.25),cream=flat('cream','#e8dcc0',.7),red=flat('red','#8f2a22',.7),ink=flat('ink','#2a2a30',.7),lamp=flat('lamp','#ffd9a0',.5,0,6))
ALL=[]
def fin(o,mat,bev=0,seg=3):
    bpy.context.view_layer.objects.active=o; bpy.ops.object.transform_apply(location=False,rotation=True,scale=True)
    if bev:
        md=o.modifiers.new('b','BEVEL'); md.width=bev*.45; md.segments=2; md.limit_method='ANGLE'; md.angle_limit=math.radians(40); bpy.ops.object.modifier_apply(modifier='b')
    o.data.materials.clear(); o.data.materials.append(mat)
    for p in o.data.polygons: p.material_index=0
    bpy.ops.object.shade_smooth()
    try: o.data.use_auto_smooth=True
    except Exception: pass
    md=o.modifiers.new('wn','WEIGHTED_NORMAL'); md.keep_sharp=True; ALL.append(o); return o
def box(x0,x1,y0,y1,z0,z1,mat,bev=.008,seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.active_object; o.scale=(abs(x1-x0),abs(y1-y0),abs(z1-z0)); return fin(o,mat,bev,seg)
def cyl(r,d,loc,rot,mat,bev=0,v=32,r2=None):
    bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r if r2 is None else r2,depth=d,vertices=v,location=loc,rotation=rot); return fin(bpy.context.active_object,mat,bev)
def mesh_from(verts,faces,mat,bev=0,name='m'):
    me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.update(); o=bpy.data.objects.new(name,me); scn.collection.objects.link(o); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
    bpy.context.view_layer.objects.active=o; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); return fin(o,mat,bev)
def arc_trim(cx,cz,r,a0,a1,wid,y0,y1,mat,n=40,bev=.006,plane='xz'):
    """rectangular section swept along an arc (in the xz plane, extruded y0..y1)"""
    V=[];F=[]
    for k in range(n+1):
        a=math.radians(a0+(a1-a0)*k/n); c,s=math.cos(a),math.sin(a)
        for rr in (r-wid/2,r+wid/2):
            for y in (y0,y1): V.append((cx+rr*c,y,cz+rr*s))
    for k in range(n):
        i=k*4; j=i+4; F+= [(i,i+1,j+1,j),(i+2,j+2,j+3,i+3),(i,j,j+2,i+2),(i+1,i+3,j+3,j+1)]
    F+=[(0,2,3,1),(n*4,n*4+1,n*4+3,n*4+2)]
    return mesh_from(V,F,mat,bev,'arc')
def cut(o,cutters):
    for c in cutters:
        bpy.context.view_layer.objects.active=o; md=o.modifiers.new('c','BOOLEAN'); md.operation='DIFFERENCE'; md.object=c; md.solver='EXACT'; bpy.ops.object.modifier_apply(modifier='c'); bpy.data.objects.remove(c,do_unlink=True)
def raw_box(x0,x1,y0,y1,z0,z1):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.active_object; o.scale=(abs(x1-x0),abs(y1-y0),abs(z1-z0)); return o
def raw_cyl(r,d,loc,rot):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,vertices=64,location=loc,rotation=rot); return bpy.context.active_object


W,D=2.4,1.18; hx,hy=W/2,D/2; FY=-hy
PL=.14; CT=.83; UT=1.78; RB=2.06; RISE=.6
REC=.035   # wall faces sit this far behind the pilaster faces
# ---- plinth, base body, mid band, upper body ----
box(-hx-.05,hx+.05,-hy-.05,hy+.05,0,PL,M['wdk'],.012,4); box(-hx-.02,hx+.02,-hy-.02,hy+.02,PL,PL+.05,M['wh'],.018,4)
box(-hx+REC,hx-REC,-hy+REC,hy-REC,PL,CT,M['wv'],.004)
box(-hx-.03,hx+.03,-hy-.03,hy+.03,CT-.07,CT,M['wh'],.02,4)                       # band under the counter, runs all round
box(-hx+.02,hx+.03,-hy-.13,-hy+.02,CT,CT+.045,M['tan'],.012,3)                     # counter shelf: front only, lighter wood
# pilasters: 4 corners (full height) + 2 on the front between the bays
PX=[(-hx+.06,FY+.06),(hx-.06,FY+.06),(-hx+.06,hy-.06),(hx-.06,hy-.06)]
for (cx,cy) in PX:
    box(cx-.06,cx+.06,cy-.06,cy+.06,PL,UT,M['wv'],.012,4)
for cx in (-.5,.5):
    box(cx-.06,cx+.06,FY,FY+.1,CT,UT,M['wv'],.012,4); box(cx-.06,cx+.06,FY,FY+.1,PL,CT,M['wv'],.012,4)
for (cx,cy) in PX+[(-.5,FY+.05),(.5,FY+.05)]:                                    # small capitals + bases
    box(cx-.075,cx+.075,cy-.075 if abs(cx)>.6 else FY-.015,cy+.075 if abs(cx)>.6 else FY+.1,UT-.09,UT-.03,M['wdk'],.012,3)
# ---- front upper wall: centre arched opening ----
OW,SPR=.86,1.33; R=OW/2
fw=raw_box(-hx+REC,hx-REC,FY+REC,FY+REC+.06,CT,UT); cut(fw,[raw_box(-R,R,FY-.3,FY+.4,CT-.01,SPR),raw_cyl(R,.8,(0,FY,SPR),(math.radians(90),0,0))]); fin(fw,M['wv'],.003)
arc_trim(0,SPR,R+.035,0,180,.07,FY+.005,FY+REC,M['wdk'],48,.01)
for e in (-1,1): box(e*(R+.035)-.035,e*(R+.035)+.035,FY+.005,FY+REC,CT+.05,SPR,M['wdk'],.01)
# side bays on the front: blind arch on top + framed display case below
for e in (-1,1):
    cx=e*.84; y=FY+REC
    arc_trim(cx,1.53,.18,0,180,.024,y-.014,y,M['wdk'],28,.006)
    for q in (-1,1): box(cx+q*.18-.012,cx+q*.18+.012,y-.014,y,1.49,1.53,M['wdk'],.005)
    box(cx-.192,cx+.192,y-.014,y,1.478,1.502,M['wdk'],.005)
    for (a0,a1,c0,c1) in ((cx-.22,cx+.22,.9,.945),(cx-.22,cx+.22,1.4,1.445),(cx-.22,cx-.175,.9,1.445),(cx+.175,cx+.22,.9,1.445)): box(a0,a1,y-.035,y,c0,c1,M['wdk'],.01)
    box(cx-.175,cx+.175,y-.008,y,.945,1.4,M['case'],0); box(cx-.14,cx+.14,y-.011,y,1.13,1.37,M['casedk'],0)
    for k in range(3): box(cx-.13,cx+.13-.05*k,y-.011,y,.98+k*.045,1.0+k*.045,M['casedk'],0)
# ---- base panels (front 3, sides 1) and upper side arched panel: raised bead outlines ----
def bead_rect(u0,u1,z0,z1,side,t=.022,d=.014):
    def pb(a0,a1,c0,c1):
        if side=='F': box(a0,a1,FY+REC-d,FY+REC,c0,c1,M['wdk'],.006)
        elif side=='L': box(-hx+REC-d,-hx+REC,a0,a1,c0,c1,M['wdk'],.006)
        else: box(hx-REC,hx-REC+d,a0,a1,c0,c1,M['wdk'],.006)
    for (a0,a1,c0,c1) in ((u0,u1,z0,z0+t),(u0,u1,z1-t,z1),(u0,u0+t,z0,z1),(u1-t,u1,z0,z1)): pb(a0,a1,c0,c1)
for (a,b) in ((-1.06,-.6),(-.4,.4),(.6,1.06)): bead_rect(a,b,.26,.68,'F')
for sd,sx in (('L',-1),('R',1)):
    bead_rect(-.38,.38,.26,.68,sd)
    xw=sx*(hx-REC); t=arc_trim(0,1.36,.36,0,180,.022,-.007,.007,M['wdk'],40,.006); t.rotation_euler=(0,0,math.radians(90)); t.location=(xw+sx*.007,0,0)
    for q in (-1,1): box(xw-(0 if sx>0 else .014),xw+(.014 if sx>0 else 0),q*.36-.011,q*.36+.011,.96,1.36,M['wdk'],.006)
    box(xw-(0 if sx>0 else .014),xw+(.014 if sx>0 else 0),-.371,.371,.949,.971,M['wdk'],.006)
    box(sx*(hx-REC)-(.0 if sx>0 else .06),sx*(hx-REC)+(.06 if sx>0 else 0),-hy+REC,hy-REC,CT,UT,M['wd'],.003) if False else None
# upper side + back walls
for sx in (-1,1): box(sx*(hx-REC)-(.06 if sx>0 else 0),sx*(hx-REC)+(0 if sx>0 else .06),-hy+REC,hy-REC,CT,UT,M['wd'],.003)
box(-hx+REC,hx-REC,hy-REC-.06,hy-REC,CT,UT,M['wv'],.003)
# ---- interior seen through the opening: cream back wall, glass screen with a small arched pass-through, bell ----
box(-hx+.1,hx-.1,FY+REC+.06,hy-REC-.06,UT-.02,UT,M['in_dk'],0); box(-hx+.1,hx-.1,FY+.0,FY+.2,CT-.005,CT+.012,M['tan'],0)
bpy.ops.mesh.primitive_uv_sphere_add(radius=.075,location=(-.27,FY+.0,CT+.07)); bl=bpy.context.active_object; bl.scale=(1,1,.75); fin(bl,M['silver']); cyl(.014,.025,(-.27,FY+.0,CT+.135),(0,0,0),M['silver'])
# ---- entablature ----
for (z0,z1,e,mat,bv) in ((UT,UT+.09,.0,M['wh'],.006),(UT+.09,UT+.14,.03,M['wdk'],.012),(UT+.14,UT+.22,.06,M['wh'],.012),(UT+.22,RB,.1,M['wdk'],.012)):
    box(-hx-e,hx+e,-hy-e,hy+e,z0,z1,mat,bv,4)
# ---- roof: barrel running front-to-back, rounded shoulders, smooth; fascia with large flat lettering ----
A=hx+.06; n=72; y0,y1=-hy-.06,hy+.06
def prof(u): return RISE*(1-abs(u)**2.15)**(1/1.75)
P=[(A*(-1+2*k/n), RB+prof(-1+2*k/n)) for k in range(n+1)]
V=[];F=[]
for (x,z) in P: V+=[(x,y0,z),(x,y1,z)]
V+=[(0,y0,RB),(0,y1,RB)]; ci=len(V)-2
for k in range(n): i=k*2; F+=[(i,i+2,i+3,i+1),(ci,i+2,i),(ci+1,i+1,i+3)]
mesh_from(V,F,M['wd'],0,'roof')
def tube(y,rad,mat,inset=0.0):
    """round bead following the roof profile at depth y"""
    V=[];F=[];m=10; pts=[(A*(1-inset)*(-1+2*k/n), RB+prof(-1+2*k/n)*(1-inset)) for k in range(n+1)]
    for k,(x,z) in enumerate(pts):
        if k==0: tx,tz=pts[1][0]-x,pts[1][1]-z
        elif k==n: tx,tz=x-pts[n-1][0],z-pts[n-1][1]
        else: tx,tz=pts[k+1][0]-pts[k-1][0],pts[k+1][1]-pts[k-1][1]
        L=math.hypot(tx,tz); nx,nz=-tz/L,tx/L
        for j in range(m):
            a=2*math.pi*j/m; V.append((x+nx*rad*math.cos(a),y+rad*math.sin(a),z+nz*rad*math.cos(a)))
    for k in range(n):
        for j in range(m): a=k*m+j; b=k*m+(j+1)%m; F.append((a,b,b+m,a+m))
    return mesh_from(V,F,mat,0,'tube')
def band(ya,yb,out0,out1,mat,inset=0.0):
    """flat band with a rectangular section following the roof profile (crisp edges)"""
    V=[];F=[]; pts=[(A*(1-inset)*(-1+2*k/n), RB+prof(-1+2*k/n)*(1-inset)) for k in range(n+1)]
    for k,(x,z) in enumerate(pts):
        a=pts[max(k-1,0)]; b=pts[min(k+1,n)]; tx,tz=b[0]-a[0],b[1]-a[1]; L=math.hypot(tx,tz); nx,nz=-tz/L,tx/L
        for o_ in (out0,out1):
            for y in (ya,yb): V.append((x+nx*o_,y,z+nz*o_))
    for k in range(n):
        i=k*4; j=i+4; F+=[(i,i+1,j+1,j),(i+2,j+2,j+3,i+3),(i,j,j+2,i+2),(i+1,i+3,j+3,j+1)]
    F+=[(0,2,3,1),(n*4,n*4+1,n*4+3,n*4+2)]
    return mesh_from(V,F,mat,.004,'band')
band(y0-.02,y0+.07,-.012,.03,M['wdk']); band(y1-.07,y1+.02,-.012,.03,M['wdk']); band(y0+.07,y0+.1,.0,.015,M['wdk'])
band(y0-.012,y0+.0,-.02,.0,M['wdk'],.11)
for sx in (-1,1): box(sx*A-.05,sx*A+.05,y0-.02,y1+.02,RB-.0,RB+.05,M['wdk'],.01)
# lettering: large, flat, straight line across the fascia
txt='BILLETTERIE'; bpy.ops.object.text_add(location=(0,y0-.003,RB+.2),rotation=(math.radians(90),0,0)); t=bpy.context.active_object; t.data.body=txt; t.data.align_x='CENTER'; t.data.align_y='CENTER'; t.data.size=.29; t.data.extrude=.008; t.data.space_character=1.08
bpy.ops.object.convert(target='MESH'); t=bpy.context.active_object; t.data.materials.append(M['text']); ALL.append(t); print('TEXTW',t.dimensions.x)
# ---- render (orthographic, same angle as the reference) ----
bpy.ops.mesh.primitive_plane_add(size=40,location=(0,0,0)); g=bpy.context.active_object; g.data.materials.append(flat('ground','#e9e2d6',.9))
w=bpy.data.worlds.new('w'); scn.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs['Color'].default_value=rgb('#efe9df'); bg.inputs['Strength'].default_value=.8
def area(loc,tgt,size,power,col):
    d=bpy.data.lights.new('a','AREA'); d.size=size; d.energy=power; d.color=col; o=bpy.data.objects.new('a',d); scn.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((-6,-2,7),(0,0,1.3),6,900,(1,.96,.9)); area((3,-6,3),(0,0,1.4),7,330,(1,.97,.94))
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=4.5; co=bpy.data.objects.new('c',cam); scn.collection.objects.link(co); scn.camera=co
scn.render.engine='CYCLES'; scn.cycles.device='CPU'; scn.cycles.samples=int(os.environ.get('S','48')); scn.cycles.use_denoising=True; scn.view_settings.view_transform='Standard'; scn.render.resolution_x=900; scn.render.resolution_y=1000
el=math.radians(float(os.environ.get('EL','29'))); az=math.radians(float(os.environ.get('AZ','45'))); d=12
loc=(-d*math.cos(el)*math.sin(az),-d*math.cos(el)*math.cos(az),1.3+d*math.sin(el)); co.location=loc; co.rotation_euler=(Vector((0,0,1.3))-Vector(loc)).to_track_quat('-Z','Y').to_euler(); scn.render.filepath='/tmp/booth/v2.png'
if not os.environ.get('BAKE'): bpy.ops.render.render(write_still=True)
print('TRIS',sum(len(p.vertices)-2 for o in ALL for p in o.data.polygons))
if os.environ.get('BAKE'):
    import numpy as np
    TEX=int(os.environ.get('TEX','4096'))
    bpy.ops.object.select_all(action='DESELECT')
    for o in ALL:
        for m_ in list(o.modifiers): 
            bpy.context.view_layer.objects.active=o
            try: bpy.ops.object.modifier_apply(modifier=m_.name)
            except Exception: o.modifiers.remove(m_)
        o.select_set(True)
    bpy.context.view_layer.objects.active=ALL[0]; bpy.ops.object.join(); o=bpy.context.active_object; o.name='static_billetterie'
    g.hide_render=True
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=0.0); bpy.ops.uv.select_all(action='SELECT')
    try: bpy.ops.uv.pack_islands(rotate=True,margin=0.0015)
    except Exception as ex: print('pack',ex)
    bpy.ops.object.mode_set(mode='OBJECT')
    img=bpy.data.images.new('bk',TEX,TEX,alpha=False); ao=bpy.data.images.new('ao',TEX,TEX,alpha=False)
    def target(im):
        for m_ in o.data.materials:
            nd=m_.node_tree.nodes.get('BAKE') or m_.node_tree.nodes.new('ShaderNodeTexImage'); nd.name='BAKE'; nd.image=im
            for x in m_.node_tree.nodes: x.select=False
            nd.select=True; m_.node_tree.nodes.active=nd
    for m_ in o.data.materials: m_.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=0
    scn.cycles.samples=10; scn.render.bake.margin=10; w.light_settings.distance=.5
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    target(img); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'COLOR'}); target(ao); bpy.ops.object.bake(type='AO')
    c=np.array(img.pixels[:],dtype=np.float32).reshape(-1,4); a_=np.array(ao.pixels[:],dtype=np.float32).reshape(-1,4); c[:,:3]*=(0.58+0.42*np.clip(a_[:,:1],0,1)); img.pixels=c.ravel().tolist()
    img.filepath_raw='/tmp/booth/billetterie_bake.png'; img.file_format='PNG'; img.save()
    from PIL import Image as _I, ImageFilter as _F
    _p=_I.open('/tmp/booth/billetterie_bake.png').convert('RGB').filter(_F.UnsharpMask(radius=2.5,percent=70,threshold=1)); _p.save('/tmp/booth/billetterie_bake.png'); img.source='FILE'; img.filepath='/tmp/booth/billetterie_bake.png'; img.reload()
    bm=bpy.data.materials.new('billetterie'); bm.use_nodes=True; tn=bm.node_tree.nodes.new('ShaderNodeTexImage'); tn.image=img; bm.node_tree.links.new(tn.outputs['Color'],bm.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
    o.data.materials.clear(); o.data.materials.append(bm)
    for p in o.data.polygons: p.material_index=0
    bpy.ops.export_scene.gltf(filepath='/tmp/booth/booth_billetterie.glb',export_format='GLB',use_selection=True,export_image_format='JPEG',export_jpeg_quality=82,export_apply=True,export_yup=True)
    print('BAKED',sum(len(p.vertices)-2 for p in o.data.polygons),os.path.getsize('/tmp/booth/booth_billetterie.glb'))
