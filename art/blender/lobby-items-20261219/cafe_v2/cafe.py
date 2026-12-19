# Lobby café "CAFÉ RENDEZ-VOUS — comptoir · espresso" (12/20 03:16). Texture-first: the Dreamina front elevation (3840x2160, sign changed, no stools)
# is laid on the counter front and the back-bar front as alpha-cut pictures; sides use the reference sheet's side views.
# Heights matched to buvette.glb: counter top 0.95 m, back-bar cornice 2.47 m (crest to 2.75). Horizontal scale from the image: 0.00131 m/px.
# Blender x = width, -y = front (customers), z = up; origin = centre of the footprint on the floor; back = one flat plane.
# Nodes: static_cafe_body (3D boxes, marble, stools) and static_cafe_pics (the picture planes, alpha MASK).
import bpy, math, os
from mathutils import Vector
OUT = '/tmp/cafe/'; BUV = '/tmp/buv/'
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def flat(name, col, rough=.5, metal=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = rgb(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; return m
def tex(name, path, rough=.45, alpha=False):
    im = bpy.data.images.load(path); im.pack(); m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = im; nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough
    if alpha:
        r = nt.nodes.new('ShaderNodeMath'); r.operation = 'ROUND'; nt.links.new(t.outputs['Alpha'], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs['Alpha'])
        try: m.blend_method = 'CLIP'
        except Exception: pass
    return m
MT = dict(wood=tex('walnut', BUV+'buvette_mahogany_grain.png'), marble=tex('counter_marble', BUV+'buvette_marble.png', .3), brass=flat('brass_antique', '#a2854a', .4, 1),
          leather=flat('stool_leather', '#6e2420', .55), pic_cab=tex('pic_backbar_front', OUT+'tex_cabinet_2k.png', .5, True), pic_cnt=tex('pic_counter_front', OUT+'tex_counter_2k.png', .5, True),
          pic_cside=tex('pic_backbar_side', OUT+'tex_cab_side.png'), pic_bside=tex('pic_base_side', OUT+'tex_base_side.png'), pic_end=tex('pic_counter_end', OUT+'tex_counter_end.png'))
K = .00131; CX0 = 1932                                  # image px -> metres; image x of the counter centre
X = lambda px: (px-CX0)*K
BUF = {}; UVS = {}
def raw(ob, mk, V, F, UV=None):
    b = BUF.setdefault(ob, {}).setdefault(mk, ([], [], [])); o = len(b[0]); b[0].extend([tuple(v) for v in V]); b[1].extend([tuple(i+o for i in f) for f in F]); b[2].extend(UV or [None]*len(V))
def box(ob, mk, x0, x1, y0, y1, z0, z1):
    x0, x1 = sorted((x0, x1)); y0, y1 = sorted((y0, y1)); z0, z1 = sorted((z0, z1))
    raw(ob, mk, [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
def quad(ob, mk, p0, p1, p2, p3):                       # p0 bottom-left, p1 bottom-right, p2 top-right, p3 top-left (seen from outside); UV = whole picture
    raw(ob, mk, [p0, p1, p2, p3], [(0, 1, 2, 3)], [(0, 0), (1, 0), (1, 1), (0, 1)])
def lathe(ob, mk, prof, c, seg=20):
    V = []; F = []; n = len(prof)
    for k in range(seg):
        a = 2*math.pi*k/seg
        for (r, h) in prof: V.append((c[0]+r*math.cos(a), c[1]+r*math.sin(a), c[2]+h))
    for k in range(seg):
        k2 = (k+1) % seg
        for i in range(n-1):
            q = (k*n+i, k2*n+i, k2*n+i+1, k*n+i+1)
            if prof[i][0] == 0: q = (q[0], q[2], q[3])
            elif prof[i+1][0] == 0: q = (q[0], q[1], q[3])
            F.append(q)
    raw(ob, mk, V, F)
def tube(ob, mk, p0, p1, r, m=8):
    p0 = Vector(p0); p1 = Vector(p1); d = (p1-p0).normalized(); a = d.cross(Vector((0, 0, 1)))
    if a.length < 1e-4: a = Vector((1, 0, 0))
    a.normalize(); c = d.cross(a); V = []; F = []
    for k in range(m): t = 2*math.pi*k/m; off = (a*math.cos(t)+c*math.sin(t))*r; V += [p0+off, p1+off]
    for k in range(m): i = k*2; j = ((k+1) % m)*2; F.append((i, i+1, j+1, j))
    raw(ob, mk, V, F)
BODY, PICS = 'static_cafe_body', 'static_cafe_pics'
# ---------------- front counter ----------------
YF, YB = -1.05, -.45; ZT = .95
BX0, BX1 = X(602), X(3263)                              # wooden body behind the picture
box(BODY, 'wood', BX0+.01, BX1-.01, YF+.006, YB, 0, ZT-.035)
n = 12; RR = (YB-YF+.06)/2; cy = (YF-.03+YB+.03)/2; MX0, MX1 = X(535)+RR, X(3332)-RR    # marble slab with round ends
P = [(MX1+RR*math.sin(math.pi*k/n), cy-RR*math.cos(math.pi*k/n)) for k in range(n+1)]+[(MX0-RR*math.sin(math.pi*k/n), cy+RR*math.cos(math.pi*k/n)) for k in range(n+1)]
m = len(P); raw(BODY, 'marble', [(x, y, ZT-.035) for x, y in P]+[(x, y, ZT) for x, y in P], [tuple(range(m-1, -1, -1)), tuple(range(m, 2*m))]+[(i, (i+1) % m, (i+1) % m+m, i+m) for i in range(m)])
H = lambda py: (2075-py)*K
quad(PICS, 'pic_cnt', (X(520), YF-.037, 0), (X(3345), YF-.037, 0), (X(3345), YF-.037, H(1350)), (X(520), YF-.037, H(1350)))   # just in front of the marble edge
for s in (-1, 1):                                       # counter ends: the reference side view
    x = BX0 if s < 0 else BX1
    a, b = (YB, YF+.006) if s < 0 else (YF+.006, YB)
    quad(PICS, 'pic_end', (x+s*.002, a, 0), (x+s*.002, b, 0), (x+s*.002, b, ZT-.035), (x+s*.002, a, ZT-.035))
# ---------------- back bar ----------------
CB = 1.05; CBY = .50; CUY = .65                         # back plane, front of the lower base, front of the upper cabinet
KX0, KX1 = X(761), X(3153); ZC = 2.47
ZB = ZC-(1350-367)*K                                     # 12/20 04:13: no stretch - the picture keeps the image's own scale and the back counter rises to meet it (1.18 m)
V_ = lambda py: ZB+(1350-py)*K
box(BODY, 'wood', KX0, KX1, CBY, CB, 0, ZB-.035); box(BODY, 'marble', KX0-.02, KX1+.02, CBY-.03, CB, ZB-.035, ZB)
box(BODY, 'wood', KX0, KX1, CUY, CB, ZB, ZC-.02)
quad(PICS, 'pic_cab', (X(690), CUY-.004, V_(1352)), (X(3230), CUY-.004, V_(1352)), (X(3230), CUY-.004, V_(180)), (X(690), CUY-.004, V_(180)))
for s in (-1, 1):
    x = KX0 if s < 0 else KX1; a, b = (CB, CUY) if s < 0 else (CUY, CB); a2, b2 = (CB, CBY) if s < 0 else (CBY, CB)
    quad(PICS, 'pic_cside', (x+s*.002, a, ZB), (x+s*.002, b, ZB), (x+s*.002, b, ZC-.02), (x+s*.002, a, ZC-.02))
    quad(PICS, 'pic_bside', (x+s*.002, a2, 0), (x+s*.002, b2, 0), (x+s*.002, b2, ZB-.035), (x+s*.002, a2, ZB-.035))
box(BODY, 'wood', KX0-.04, KX1+.04, CUY-.06, CB, ZC-.02, ZC)                              # cornice top (the picture carries its face)
# ---------------- three bar stools ----------------
for x in (-1.25, -.5, .25):
    c = (x, YF-.42, 0)
    lathe(BODY, 'leather', [(0, .72), (.17, .72), (.19, .74), (.19, .775), (.16, .795), (0, .8)], c, 22)
    lathe(BODY, 'wood', [(0, .69), (.15, .69), (.15, .72), (0, .72)], c, 18)
    for k in range(4):
        a = math.pi/4+k*math.pi/2; tube(BODY, 'wood', (x+.12*math.cos(a), c[1]+.12*math.sin(a), .69), (x+.18*math.cos(a), c[1]+.18*math.sin(a), 0), .016, 6)
    lathe(BODY, 'brass', [(.145, .26), (.155, .26), (.155, .275), (.145, .275)], c, 18)

def build(name):
    V = []; F = []; MI = []; UV = []; mats = []
    for mk, (v, fc, uv) in BUF[name].items():
        o = len(V); V.extend(v); F.extend([tuple(i+o for i in f) for f in fc]); MI.extend([len(mats)]*len(fc)); UV.extend(uv); mats.append(MT[mk])
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update()
    for m_ in mats: me.materials.append(m_)
    for p, mi in zip(me.polygons, MI): p.material_index = mi
    o = bpy.data.objects.new(name, me); scn.collection.objects.link(o)
    ul = me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        nm = me.materials[p.material_index].name
        for li in p.loop_indices:
            vi = me.loops[li].vertex_index
            if UV[vi] is not None: ul.data[li].uv = UV[vi]; continue
            co = me.vertices[vi].co; nr = p.normal
            g = Vector((0, 0, 1)) if abs(nr.z) < .7 else Vector((1, 0, 0)); a = nr.cross(g).normalized(); sc = 1.3 if nm == 'counter_marble' else (.42 if nm == 'walnut' else 1)
            ul.data[li].uv = (co.dot(a)/sc, co.dot(g)/(1.5 if nm == 'walnut' else sc))
    return o
objs = [build(BODY), build(PICS)]
o = objs[0]; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
allv = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
print('REPORT', {o.name: tris(o) for o in objs}, 'W %.3f D %.3f H %.3f zmin %.3f ymax %.3f' % (max(v.x for v in allv)-min(v.x for v in allv), max(v.y for v in allv)-min(v.y for v in allv), max(v.z for v in allv)-min(v.z for v in allv), min(v.z for v in allv), max(v.y for v in allv)))
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+'cafe.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='AUTO'); print('GLB', os.path.getsize(OUT+'cafe.glb'))
if os.environ.get('NORENDER'): raise SystemExit(0)
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0)); bpy.context.active_object.data.materials.append(flat('ground', '#eee9dd', .95))
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#eee9dd'); bg.inputs['Strength'].default_value = .8
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area((-4, -7, 6), (0, 0, 1.2), 6, 700, (1, .97, .93)); area((6, -3, 3), (0, 0, 1.2), 7, 250, (1, .98, .96)); area((-7, 2, 4), (0, 0, 1.2), 6, 300, (1, .98, .96))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = int(os.environ.get('S', '30')); scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.2
for name, typ, loc, tgt, v, res in (('front', 'ORTHO', (0, -14, 1.4), (0, 0, 1.4), 4.3, (1040, 760)), ('angle', 'PERSP', (-3.8, -5.8, 2.4), (0, -.1, 1.1), 40, (1040, 800)), ('left', 'ORTHO', (-14, 0, 1.4), (0, 0, 1.4), 3.4, (760, 760))):
    cam.type = typ
    if typ == 'ORTHO': cam.ortho_scale = v
    else: cam.lens = v
    co.location = loc; co.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scn.render.resolution_x, scn.render.resolution_y = res; scn.render.filepath = OUT+'cafe_'+name+'.png'; bpy.ops.render.render(write_still=True)
