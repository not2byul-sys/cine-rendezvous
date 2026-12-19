import bpy, bmesh, math, os
from mathutils import Vector, Matrix
bpy.ops.wm.read_factory_settings(use_empty=True); scn=bpy.context.scene
def lin(c): return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h=h.lstrip('#'); return tuple(lin(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
def wood(name,dark,light,axis='Z',rough=.38):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']
    tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); s={'Z':(9,9,.7),'X':(.7,9,9),'Y':(9,.7,9)}[axis]; mp.inputs['Scale'].default_value=s; L.new(tc.outputs['Object'],mp.inputs['Vector'])
    n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=2.2; n.inputs['Detail'].default_value=10; n.inputs['Roughness'].default_value=.62; n.inputs['Distortion'].default_value=1.4; L.new(mp.outputs['Vector'],n.inputs['Vector'])
    cr=N.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=.3; e[0].color=rgb(dark); e[1].position=.85; e[1].color=rgb(light); L.new(n.outputs['Fac'],cr.inputs['Fac']); L.new(cr.outputs['Color'],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=rough; bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.03; bp.inputs['Distance'].default_value=.003; L.new(n.outputs['Fac'],bp.inputs['Height']); L.new(bp.outputs['Normal'],b.inputs['Normal'])
    try: b.inputs['Coat Weight'].default_value=.12; b.inputs['Coat Roughness'].default_value=.3
    except Exception: pass
    m['grain_axis']=axis; m['wood_cols']=(dark,light)
    return m
def flat(name,col,rough=.5,metal=0,emit=0,alpha=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=rgb(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=rgb(col); b.inputs['Emission Strength'].default_value=emit
    if alpha<1: b.inputs['Transmission Weight'].default_value=1.0; b.inputs['IOR'].default_value=1.05
    return m
M=dict(wv=wood('wood_v','#56290f','#7a4226','Z'),wh=wood('wood_h','#56290f','#7a4226','X'),wd=wood('wood_d','#5a2c12','#80472a','Y',.42),wdk=wood('wood_dark','#4c2410','#6c3a22','Z'),
 walnut=wood('walnut','#6b3a1e','#8e5430','X',.4),tan=wood('tan','#b08a5a','#c9a674','X',.5),bent=wood('bent','#6a341a','#8b4a28','Z',.35),
 brass=flat('brass','#c9a253',.3,1),gold=flat('gold','#d9b560',.35,1),silver=flat('silver','#c9c6c0',.25,1),steel=flat('steel','#b9bbbd',.3,1),iron=flat('iron','#1d1b1a',.5,.6),black=flat('black','#141414',.45),
 glass=flat('glass','#eef4f5',.02,0,0,.25),stone=flat('stone','#b7b0a6',.35),cream=flat('cream','#e6dcc6',.8),white=flat('white','#f1eee8',.5),dark=flat('dark','#1a120e',.9),
 velvet=flat('velvet','#7a1622',.95),velvet2=flat('velvet2','#8c1d2a',.95),leather=flat('leather','#9a5a34',.5),leather2=flat('leather2','#7e4627',.5),rug=flat('rug','#d8cdb6',.95),rugb=flat('rugb','#b98f6a',.95),
 fir=flat('fir','#1f4a2a',.8),fir2=flat('fir2','#2c5e34',.8),red=flat('red','#a61e22',.25),ornw=flat('ornw','#d9d6d0',.2,1),
 pastry=flat('pastry','#c98a4a',.7),pastry2=flat('pastry2','#e0b070',.7),choc=flat('choc','#5a2f1c',.6),pink=flat('pink','#d99a9a',.6))
COVERS=[flat('cv%d'%k,c,.6) for k,c in enumerate(['#b4423a','#d9b25a','#4f7a8c','#e6dcc6','#6a8f5a','#c9764a','#3d4a6b','#d8c9a0'])]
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



def sphere(r,loc,mat,scale=(1,1,1),seg=20):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=loc,segments=seg,ring_count=max(6,seg//2)); o=bpy.context.active_object; o.scale=scale; return fin(o,mat)
def torus(R,r,loc,rot,mat,seg=40):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=seg,minor_segments=10,location=loc,rotation=rot); return fin(bpy.context.active_object,mat)
def tube_path(pts,rad,mat,m=8,closed=False):
    """round tube through 3D points"""
    V=[];F=[];n=len(pts)
    for k,p in enumerate(pts):
        a=Vector(pts[(k-1)%n if closed else max(k-1,0)]); b=Vector(pts[(k+1)%n if closed else min(k+1,n-1)]); t=(b-a).normalized()
        up=Vector((0,0,1)) if abs(t.z)<.95 else Vector((1,0,0)); u=t.cross(up).normalized(); v=t.cross(u).normalized()
        for j in range(m):
            an=2*math.pi*j/m; q=Vector(p)+u*rad*math.cos(an)+v*rad*math.sin(an); V.append(tuple(q))
    for k in range(n if closed else n-1):
        for j in range(m): a=k*m+j; b=k*m+(j+1)%m; c=((k+1)%n)*m+(j+1)%m; d=((k+1)%n)*m+j; F.append((a,b,c,d))
    return mesh_from(V,F,mat,0,'tube')
def lathe(profile,mat,seg=40,a0=0,a1=360,loc=(0,0,0)):
    """revolve (r,z) points around the z axis"""
    V=[];F=[];n=len(profile); full=(a1-a0)>=360
    S_=seg if full else seg+1
    for k in range(S_):
        a=math.radians(a0+(a1-a0)*k/seg); c,s_=math.cos(a),math.sin(a)
        for (r,z) in profile: V.append((loc[0]+r*c,loc[1]+r*s_,loc[2]+z))
    for k in range(seg):
        k2=(k+1)%S_ if full else k+1
        for i in range(n-1): F.append((k*n+i,k2*n+i,k2*n+i+1,k*n+i+1))
    return mesh_from(V,F,mat,0,'lathe')

import numpy as np
def wood_image(name,dark,light,seed,W=512,H=1024):
    """seamless wood tile (long streaks along V), periodic filtered noise; byte image so pixels are sRGB display values"""
    rng=np.random.default_rng(seed); fu=np.fft.fftfreq(W)[None,:]*W; fv=np.fft.fftfreq(H)[:,None]*H
    def field(su,sv):
        f=np.fft.fft2(rng.standard_normal((H,W)))*np.exp(-(fu/su)**2-(fv/sv)**2); x=np.real(np.fft.ifft2(f)); return (x-x.min())/(x.max()-x.min())
    broad=field(4,1.6); mid=field(11,2.2); streak=field(46,3.0); pores=field(170,7); warp=field(2.5,2.5)
    t=np.clip(.42*broad+.26*mid+.2*streak+.12*pores+.05*np.sin((np.arange(W)[None,:]/W*2*np.pi*5)+warp*9),0,1); t=(t-t.min())/(t.max()-t.min()); t=t**1.15
    d=np.array([int(dark[i:i+2],16)/255 for i in (1,3,5)]); l=np.array([int(light[i:i+2],16)/255 for i in (1,3,5)])
    c=d[None,None,:]*(1-t[...,None])+l[None,None,:]*t[...,None]; c*=(.9+.1*pores[...,None])
    px=np.concatenate([np.clip(c,0,1),np.ones((H,W,1))],axis=2).astype(np.float32)
    img=bpy.data.images.new(name,W,H,alpha=False); img.pixels=px[::-1].ravel().tolist(); img.filepath_raw='/tmp/items/'+name+'.png'; img.file_format='PNG'; img.save(); img.pack(); return img
def flatten_for_export():
    """12/20 04:15: glTF cannot carry Blender's procedural grain, so wood materials get a real seamless wood image (same two colours) with world-scale UVs; other procedural colours fall back to the ramp's mid colour"""
    saved=[]; woods={}
    for k,m in enumerate(bpy.data.materials):
        if not m.use_nodes: continue
        b=m.node_tree.nodes.get('Principled BSDF')
        if not b: continue
        inp=b.inputs['Base Color']
        if inp.is_linked:
            l=inp.links[0]; src=l.from_socket; node=l.from_node; col=None
            if node.type=='VALTORGB':
                e=node.color_ramp.elements; col=[(e[0].color[i]+e[len(e)-1].color[i])/2 for i in range(3)]+[1.0]
            m.node_tree.links.remove(l)
            if 'wood_cols' in m:
                dk,lt=m['wood_cols']; t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=wood_image(m.name+'_grain',dk,lt,7+k); m.node_tree.links.new(t.outputs['Color'],inp); woods[m.name]=m['grain_axis']
            elif col: inp.default_value=col
            saved.append((m,src,inp))
    G={'Z':Vector((0,0,1)),'X':Vector((1,0,0)),'Y':Vector((0,1,0))}
    for o in ALL:
        if o.type!='MESH': continue
        me=o.data
        if not any(m and m.name in woods for m in me.materials): continue
        if not me.uv_layers: me.uv_layers.new(name='UVMap')
        ul=me.uv_layers.active.data; Mw=o.matrix_world; R=Mw.to_3x3()
        for p in me.polygons:
            m=me.materials[p.material_index] if me.materials else None
            if not m or m.name not in woods: continue
            n=(R@p.normal).normalized(); g=G[woods[m.name]]
            if abs(n.dot(g))>.9: g=G['X'] if abs(n.x)<.9 else G['Y']
            g=(g-n*n.dot(g)).normalized(); a=n.cross(g).normalized()
            for li in p.loop_indices:
                c=Mw@me.vertices[me.loops[li].vertex_index].co; ul[li].uv=(c.dot(a)/.5,c.dot(g)/1.0)
    return saved
def render(name,scale,tz,az=45,el=29,res=(900,900),ground='#e9e2d6',S=40):
    bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,0)); g=bpy.context.active_object; g.data.materials.append(flat('ground',ground,.9))
    w=bpy.data.worlds.new('w'); scn.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs['Color'].default_value=rgb('#efe9df'); bg.inputs['Strength'].default_value=.85
    def area(loc,tgt,size,power,col):
        d=bpy.data.lights.new('a','AREA'); d.size=size; d.energy=power; d.color=col; o=bpy.data.objects.new('a',d); scn.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    area((-6,-2,7),(0,0,tz),6,600,(1,.96,.9)); area((3,-6,3),(0,0,tz),7,230,(1,.97,.94)); scn.view_settings.exposure=float(os.environ.get('EXP','-0.25'))
    cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=scale; co=bpy.data.objects.new('c',cam); scn.collection.objects.link(co); scn.camera=co
    scn.render.engine='CYCLES'; scn.cycles.device='CPU'; scn.cycles.samples=int(os.environ.get('S',S)); scn.cycles.use_denoising=True; scn.view_settings.view_transform='Standard'; scn.render.resolution_x,scn.render.resolution_y=res
    e=math.radians(el); a=math.radians(az); d=14; loc=(-d*math.cos(e)*math.sin(a),-d*math.cos(e)*math.cos(a),tz+d*math.sin(e)); co.location=loc; co.rotation_euler=(Vector((0,0,tz))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    scn.render.filepath='/tmp/items/'+name+'.png'; bpy.ops.render.render(write_still=True)
    print('TRIS',name,sum(len(p.vertices)-2 for o in ALL for p in o.data.polygons))
    flatten_for_export()
    g.hide_render=True; bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in ALL]; bpy.ops.export_scene.gltf(filepath='/tmp/items/'+name+'.glb',export_format='GLB',use_selection=True,export_apply=True)
