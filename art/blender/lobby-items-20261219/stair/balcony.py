# 2F balcony balustrade (12/20 01:42, same reference and style as stair.glb): slim iron bars, every third pair joined into a tall round-ended loop, wooden handrail, wooden fascia on the slab edge.
# Built in game coordinates (drops in at the origin): along the balcony edge z 1.93, x -8.80..6.78, floor y 4.2, handrail top y 5.21 (the game's present rail: z 1.9, top 5.21).
# Blender X = game x, Blender Y = -game z, Blender Z = game y. Nodes: static_balcony_rail (iron + handrail), static_balcony_fascia (wood band on the slab edge).
import bpy, math, os
from mathutils import Vector
import numpy as np
OUT = '/tmp/balc/'
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def flat(name, col, rough=.5, metal=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = rgb(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; return m
def field(rng, W, H, su, sv):
    fu = np.fft.fftfreq(W)[None, :]*W; fv = np.fft.fftfreq(H)[:, None]*H
    f = np.fft.fft2(rng.standard_normal((H, W)))*np.exp(-(fu/su)**2-(fv/sv)**2); x = np.real(np.fft.ifft2(f)); return (x-x.min())/(x.max()-x.min())
def img(name, px):
    H, W = px.shape[:2]; im = bpy.data.images.new(name, W, H, alpha=False); im.pixels = np.concatenate([np.clip(px, 0, 1), np.ones((H, W, 1))], axis=2).astype(np.float32)[::-1].ravel().tolist()
    im.filepath_raw = OUT+name+'.png'; im.file_format = 'PNG'; im.save(); im.pack(); return im
def tex(name, image, rough):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; t = nt.nodes.new('ShaderNodeTexImage'); t.image = image
    nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; return m
rng = np.random.default_rng(31); W_, H_ = 512, 1024
t = .30*field(rng, W_, H_, 3, 1.2)+.24*field(rng, W_, H_, 14, 1.8)+.31*field(rng, W_, H_, 70, 2.4); p_ = field(rng, W_, H_, 200, 9); t = t+.15*p_; t = ((t-t.min())/(t.max()-t.min()))**1.2
d_ = np.array([0x4a, 0x26, 0x12])/255; l_ = np.array([0x8c, 0x56, 0x2e])/255
WOOD = img('balcony_walnut_grain', (d_[None, None, :]*(1-t[..., None])+l_[None, None, :]*t[..., None])*(.93+.07*p_[..., None]))
rng = np.random.default_rng(8); c_ = .55*field(rng, 256, 256, 6, 6)+.45*field(rng, 256, 256, 90, 90)
CARPET = img('unused_carpet', np.array([.36, .055, .085])[None, None, :]*(.8+.32*c_[..., None]))
MT = dict(stone=flat('step_stone_cream', '#d6c8ae', .55), plaster=flat('spandrel_plaster', '#e2d8c2', .9), carpet=tex('carpet_burgundy', CARPET, .95), iron=flat('iron_black', '#1b1917', .5, .7),
          wv=tex('walnut_upright', WOOD, .42), wh=tex('walnut_level', WOOD, .42), ws=tex('walnut_raking', WOOD, .42), wx=tex('walnut_across', WOOD, .42), dark=flat('newel_dark', '#231a15', .45, .3))
X0, X1 = 6.85, 8.80; ZF, ZT = 5.8, 2.0; N = 16; RISE = 4.2/N; GO = (ZF-ZT)/N
SLOPE = Vector((0, GO, RISE)).normalized()                      # blender-space direction up the stair
GRAIN = dict(walnut_upright=Vector((0, 0, 1)), walnut_level=Vector((0, 1, 0)), walnut_raking=SLOPE, walnut_across=Vector((1, 0, 0)))
def pitch(zg): return 4.2*(ZF-zg)/(ZF-ZT)+RISE                  # height of the line through the nosings above game z
BUF = {}
def raw(ob, mk, V, F):
    b = BUF.setdefault(ob, {}).setdefault(mk, ([], [])); o = len(b[0]); b[0].extend([tuple(v) for v in V]); b[1].extend([tuple(i+o for i in f) for f in F])
def box(ob, mk, x0, x1, zg0, zg1, y0, y1):
    """game-space box: x, game z, height"""
    x0, x1 = sorted((x0, x1)); a, b = sorted((-zg0, -zg1)); y0, y1 = sorted((y0, y1))
    raw(ob, mk, [(x0, a, y0), (x1, a, y0), (x1, b, y0), (x0, b, y0), (x0, a, y1), (x1, a, y1), (x1, b, y1), (x0, b, y1)], [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
def prism(ob, mk, poly, x0, x1):
    """poly = [(game z, height)] going round; extruded across x"""
    x0, x1 = sorted((x0, x1)); n = len(poly); V = [(x0, -zg, y) for zg, y in poly]+[(x1, -zg, y) for zg, y in poly]
    raw(ob, mk, V, [tuple(range(n)), tuple(range(2*n-1, n-1, -1))]+[(i, i+n, (i+1) % n+n, (i+1) % n) for i in range(n)])

RAIL, FASC = 'static_balcony_rail', 'static_balcony_fascia'
XA, XB, ZR, Y0 = -8.80, 6.78, 1.93, 4.2
YB_, YM, YT = Y0+.085, Y0+.80, Y0+.915                         # bottom rail, arcade springing line, top iron rail
box(RAIL, 'iron', XA, XB, ZR+.017, ZR-.017, YB_, YB_+.016); box(RAIL, 'iron', XA, XB, ZR+.017, ZR-.017, YT, YT+.016)
box(RAIL, 'wh', XA, XB, ZR+.036, ZR-.036, YT+.016, YT+.078); box(RAIL, 'wh', XA, XB, ZR+.025, ZR-.025, YT+.078, YT+.1)          # wooden handrail with a rounded-over top
NB = 8; bay = (XB-XA)/NB; sp = bay/15
for i in range(NB+1):                                          # stouter standards between the bays, standing on the floor
    x = XA+i*bay; x = min(max(x, XA+.016), XB-.016); box(RAIL, 'iron', x-.016, x+.016, ZR+.016, ZR-.016, Y0, YT)
    box(RAIL, 'iron', x-.024, x+.024, ZR+.024, ZR-.024, Y0, Y0+.03)
def strip(pts, w=.0055):
    """thin square iron section along a polyline in the x / height plane"""
    V = []; F = []; n = len(pts)
    for i, (x, y) in enumerate(pts):
        a = pts[min(i+1, n-1)]; b = pts[max(i-1, 0)]; t = Vector((a[0]-b[0], a[1]-b[1])).normalized(); nx, ny = -t.y*w, t.x*w
        V += [(x+nx, -(ZR+w), y+ny), (x-nx, -(ZR+w), y-ny), (x-nx, -(ZR-w), y-ny), (x+nx, -(ZR-w), y+ny)]
    for i in range(n-1):
        for k in range(4): k2 = (k+1) % 4; F.append((i*4+k, i*4+k2, (i+1)*4+k2, (i+1)*4+k))
    F.append((3, 2, 1, 0)); F.append(tuple((n-1)*4+k for k in range(4))); raw(RAIL, 'iron', V, F)
for i in range(NB):
    for j in range(15):
        x0 = XA+i*bay+j*sp; x1 = x0+sp
        if j: box(RAIL, 'iron', x0-.0065, x0+.0065, ZR+.0065, ZR-.0065, YB_+.016, YT)       # slim bars
        if j % 3 == 1:                                                                        # every third gap is a tall loop: the pair of bars is joined by a round head and a round foot (reference pattern)
            r = sp/2; hgt = .075
            strip([(x0+r-r*math.cos(math.pi*k/8), YT-.03-hgt+hgt*math.sin(math.pi*k/8)) for k in range(9)]); strip([(x0+r-r*math.cos(math.pi*k/8), YB_+.046+hgt-hgt*math.sin(math.pi*k/8)) for k in range(9)])
# wooden fascia on the slab edge
box(FASC, 'wh', XA, 6.85, 2.03, 2.0, 3.86, Y0+.02); box(FASC, 'wh', XA, 6.85, 2.065, 2.0, Y0-.03, Y0+.03); box(FASC, 'wh', XA, 6.85, 2.05, 2.0, Y0-.055, Y0-.03)
box(FASC, 'wh', XA, 6.85, 2.045, 2.0, 3.86, 3.9); box(FASC, 'wh', XA, 6.85, 2.037, 2.0, 3.9, 3.915); box(FASC, 'wh', XA, 6.85, 2.036, 2.0, 4.02, 4.03)
def build(name):
    V = []; F = []; MI = []; mats = []
    for mk, (v, fc) in BUF[name].items():
        o = len(V); V.extend(v); F.extend([tuple(i+o for i in f) for f in fc]); MI.extend([len(mats)]*len(fc)); mats.append(MT[mk])
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update()
    for m_ in mats: me.materials.append(m_)
    for p, mi in zip(me.polygons, MI): p.material_index = mi
    o = bpy.data.objects.new(name, me); scn.collection.objects.link(o); return o
objs = [build(RAIL), build(FASC)]
for o in objs:
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    if o.name == FASC:                                                              # thin iron needs no bevel; the wood band gets a crisp arris
        md = o.modifiers.new('bev', 'BEVEL'); md.width = .003; md.segments = 1; md.limit_method = 'ANGLE'; md.angle_limit = math.radians(40); bpy.ops.object.modifier_apply(modifier='bev')
    ul = o.data.uv_layers.new(name='UVMap'); names = {i: m_.name for i, m_ in enumerate(o.data.materials)}
    for p in o.data.polygons:
        nm = names[p.material_index]; nrm = p.normal
        if nm in GRAIN:                                                               # grain runs along each member: v along the grain, u across it in the face
            g = GRAIN[nm]
            if abs(nrm.dot(g)) > .9: g = Vector((1, 0, 0)) if abs(nrm.x) < .9 else Vector((0, 1, 0))
            a = nrm.cross(g).normalized(); sc = (.42, 1.5)
        else: g = Vector((0, 0, 1)) if abs(nrm.z) < .9 else Vector((0, 1, 0)); a = nrm.cross(g).normalized(); sc = (.6, .6)
        for li in p.loop_indices: co = o.data.vertices[o.data.loops[li].vertex_index].co; ul.data[li].uv = (co.dot(a)/sc[0], co.dot(g)/sc[1])
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
allv = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
print('REPORT', {o.name: tris(o) for o in objs}, 'total', sum(tris(o) for o in objs), 'game x %.2f..%.2f  y %.2f..%.2f  z %.2f..%.2f' % (min(v.x for v in allv), max(v.x for v in allv), min(v.z for v in allv), max(v.z for v in allv), -max(v.y for v in allv), -min(v.y for v in allv)))
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+'balcony_rail.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='JPEG', export_jpeg_quality=88); print('GLB', os.path.getsize(OUT+'balcony_rail.glb'))
if os.environ.get('NORENDER'): raise SystemExit(0)
# ---- preview set
def prop(x0, x1, zg0, zg1, y0, y1, m):
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x0+x1)/2, -(zg0+zg1)/2, (y0+y1)/2)); c = bpy.context.active_object; c.scale = (abs(x1-x0), abs(zg1-zg0), abs(y1-y0)); c.data.materials.append(m)
cream = flat('wall_cream', '#d6ccb6', .9)
prop(-8.9, 8.8, -4.1, -4.0, 4.2, 8.8, cream); prop(-8.8, 6.85, -4, 2.0, 3.88, 4.2, flat('slab', '#b9a98a', .7)); prop(-8.8, 8.8, 1.9, 2.0, 0, 3.88, cream); prop(-9, 9, -4, 14, -.1, 0, flat('floor', '#cdbfa6', .6)); prop(-8.9, -8.8, -4, 14, 0, 8.8, cream)
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#e6e2d8'); bg.inputs['Strength'].default_value = .35
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
G = lambda x, y, zg: (x, -zg, y)
area(G(-2, 8, 9), G(0, 4.6, 2), 6, 900, (1, .97, .93)); area(G(5, 5, 8), G(0, 4.6, 2), 6, 300, (1, .98, .96)); area(G(0, 7.5, -1), G(0, 4.5, 1), 5, 300, (1, .97, .93))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = int(os.environ.get('S', '36')); scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.15
for name, typ, loc, tgt, v, res in (('angle', 'PERSP', G(-1.5, 1.7, 10.5), G(-1, 4.5, 2), 30, (1300, 620)), ('front', 'ORTHO', G(-5.2, 4.55, 20), G(-5.2, 4.55, 2), 4.2, (1300, 500)), ('detail', 'PERSP', G(-5.4, 5.0, 3.6), G(-6.3, 4.72, 1.93), 45, (1000, 700))):
    cam.type = typ
    if typ == 'ORTHO': cam.ortho_scale = v
    else: cam.lens = v
    co.location = loc; co.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scn.render.resolution_x, scn.render.resolution_y = res; scn.render.filepath = OUT+'balcony_'+name+'.png'; bpy.ops.render.render(write_still=True)
