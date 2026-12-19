# 1965 Paris cinema brass lights (12/20 00:55): chandelier (4-view reference) + two-arm wall sconce (3-view reference).
# Measured from the references in pixels, then scaled: chandelier 1.50 m across the shades, sconce 0.60 m across the shades.
# Blender x = width, -y = front, z = up.
#   chandelier.glb : static_chandelier_body (brass) + static_chandelier_glass (5 opal shades + bowl). Origin = ceiling fixing point, hangs down.
#   sconce.glb     : static_sconce_body (brass) + static_sconce_glass (2 fluted shades). Origin = centre of the back plate on the wall plane (wall behind = +y).
import bpy, math, os, sys
from mathutils import Vector
OUT = '/tmp/lights/'; WHICH = os.environ.get('WHICH', 'chandelier')
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def flat(name, col, rough=.5, metal=0, emit=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = rgb(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = rgb(emit); b.inputs['Emission Strength'].default_value = 1.0   # strength stays 1.0 so the file needs no glTF extension
    return m
import numpy as np
def glow_image():
    """12/20 01:06: no yellow cast - near-neutral soft white, brightest around the lamp and fading gently toward the rim and the base (v = height)"""
    H, W = 256, 16; v = np.linspace(0, 1, H)[:, None]; g = .50+.42*np.exp(-((v-.42)/.34)**2); col = np.array([1.0, .972, .925])
    px = np.concatenate([np.clip(g[..., None]*col[None, None, :]*np.ones((H, W, 1)), 0, 1), np.ones((H, W, 1))], axis=2).astype(np.float32)
    img = bpy.data.images.new('opal_glow', W, H, alpha=False); img.pixels = px.ravel().tolist(); img.filepath_raw = OUT+'opal_glow.png'; img.file_format = 'PNG'; img.save(); img.pack(); return img
def glass_mat():
    m = flat('opal_glass_lit', '#f1efea', .4); nt = m.node_tree; b = nt.nodes['Principled BSDF']; t = nt.nodes.new('ShaderNodeTexImage'); t.image = glow_image()
    nt.links.new(t.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 1.0; return m
MT = dict(brass=flat('brass_antique', '#b09052' if WHICH == 'chandelier' else '#8c7340', .38 if WHICH == 'chandelier' else .46, 1), glass=glass_mat())
BUF = {}
def raw(mk, V, F, UV=None):
    b = BUF.setdefault(mk, ([], [], [])); o = len(b[0]); b[0].extend([tuple(v) for v in V]); b[1].extend([tuple(i+o for i in f) for f in F]); b[2].extend(UV if UV else [(.5, .5)]*len(V))
def lathe(mk, prof, seg=32, c=(0, 0, 0), axis='z', flute=0, depth=.035, rmin=.03):
    """profile = [(radius, height)], closed onto the axis where radius is 0. axis 'z' = upright, 'y' = pointing to the front (-y)."""
    V = []; F = []; UV = []; n = len(prof); h0 = min(h for _, h in prof); h1 = max(h for _, h in prof)
    for k in range(seg):
        a = 2*math.pi*k/seg
        for (r, h) in prof:
            UV.append((.5, (h-h0)/(h1-h0)))                       # v = height within the piece: drives the soft glow gradient on the glass
            rr = r*(1+depth*math.cos(flute*a)) if (flute and r > rmin) else r
            V.append((c[0]+rr*math.cos(a), c[1]+rr*math.sin(a), c[2]+h) if axis == 'z' else (c[0]+rr*math.cos(a), c[1]-h, c[2]+rr*math.sin(a)))
    for k in range(seg):
        k2 = (k+1) % seg
        for i in range(n-1):
            q = (k*n+i, k2*n+i, k2*n+i+1, k*n+i+1) if axis == 'z' else (k*n+i, k*n+i+1, k2*n+i+1, k2*n+i)
            if prof[i][0] == 0: q = (q[0], q[2], q[3]) if axis == 'z' else (q[0], q[1], q[2])
            elif prof[i+1][0] == 0: q = (q[0], q[1], q[3]) if axis == 'z' else (q[0], q[1], q[3])
            F.append(q)
    raw(mk, V, F, UV)
def smooth(pts, sub=6):
    """Catmull-Rom through the points"""
    P = [Vector(p) for p in pts]; P = [P[0]]+P+[P[-1]]; out = []
    for i in range(1, len(P)-2):
        for j in range(sub):
            t = j/sub; p0, p1, p2, p3 = P[i-1], P[i], P[i+1], P[i+2]
            out.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t*t*t))
    out.append(P[-2]); return out
def sweep(mk, pts, r, m=10, closed=False):
    P = [Vector(p) for p in pts]; n = len(P); V = []; F = []
    t0 = (P[1]-P[0]).normalized(); up = Vector((0, 0, 1)) if abs(t0.z) < .9 else Vector((1, 0, 0)); a = t0.cross(up).normalized()
    for i in range(n):
        t = ((P[(i+1) % n]-P[i-1]) if (closed or 0 < i < n-1) else (P[1]-P[0] if i == 0 else P[-1]-P[-2])).normalized()
        a = (a-t*a.dot(t)).normalized(); b = t.cross(a)
        rr = r(i/(n-1)) if callable(r) else r
        for k in range(m): th = 2*math.pi*k/m; V.append(P[i]+(a*math.cos(th)+b*math.sin(th))*rr)
    for i in range(n-1 if not closed else n):
        i2 = (i+1) % n
        for k in range(m): k2 = (k+1) % m; F.append((i*m+k, i*m+k2, i2*m+k2, i2*m+k))
    if not closed: F.append(tuple(range(m-1, -1, -1))); F.append(tuple(range((n-1)*m, n*m)))
    raw(mk, V, F)
def pol(r, ang, z): a = math.radians(ang); return (r*math.cos(a), r*math.sin(a), z)

if WHICH == 'chandelier':
    K = 1.5/291                                  # metres per reference pixel (front view: 291 px across the shades)
    lathe('brass', [(0, 0), (.137, 0), (.139, -.012), (.125, -.03), (.075, -.058), (.04, -.072), (.03, -.085), (0, -.085)])             # ceiling canopy
    z = -.085; i = 0                                                                                                              # chain: oval links, turned 90 degrees in turn
    while z > -.70:
        L = .062; w = .019; loop = [(w*math.cos(t), (L/2-w)*(1 if math.sin(t) > 0 else -1)+w*math.sin(t)) for t in [2*math.pi*k/14 for k in range(14)]]
        pts = [((u, 0, z-L/2+v) if i % 2 == 0 else (0, u, z-L/2+v)) for (u, v) in loop]; sweep('brass', pts, .0055, 6, closed=True); z -= L-.016; i += 1
    ZH = -.753                                                                                                                    # hub top (ref y 218)
    sweep('brass', [(.034*math.cos(t), 0, ZH+.03+.034*math.sin(t)) for t in [2*math.pi*k/16 for k in range(16)]], .007, 6, closed=True)   # hanging loop
    lathe('brass', [(0, ZH), (.155, ZH), (.162, ZH-.01), (.158, ZH-.03), (.118, ZH-.042), (.098, ZH-.06), (.094, ZH-.092), (.07, ZH-.105), (0, ZH-.105)])
    ZR = -1.474                                                                                                                   # lower ring top (ref y 358)
    for k in range(10):                                                                                                           # cage rods, flaring down to the ring
        ang = 18+36*k; prof = [(.098, ZH-.07), (.112, -.96), (.138, -1.11), (.178, -1.25), (.235, -1.38), (.285, -1.45), (.30, ZR)]           # steep at the top, flaring out near the ring
        sweep('brass', smooth([pol(r, ang, zz) for (r, zz) in prof], 5), .0085, 8)
    lathe('brass', [(0, ZR+.004), (.275, ZR+.004), (.275, ZR), (.314, ZR), (.324, ZR-.012), (.314, ZR-.022), (.314, ZR-.07), (.326, ZR-.08), (.314, ZR-.093), (.287, ZR-.093), (.287, ZR-.08), (0, ZR-.08)], 48)   # ring band with rims, closed top plate
    lathe('glass', [(.287, ZR-.09)]+[(.287*math.cos(t), ZR-.10-.245*math.sin(t)) for t in [math.pi/2*k/14 for k in range(14)]]+[(0, ZR-.345)], 56)   # opal bowl
    lathe('brass', [(0, ZR-.336), (.026, ZR-.34), (.034, ZR-.352), (.02, ZR-.362), (.027, ZR-.372), (.012, ZR-.382), (0, ZR-.386)], 20)   # finial
    R = 131*K                                                                                                                     # arm reach to the shade centre
    for ang in (90, 18, 162, -54, -126):                                                                                          # five arms; the fifth points to the back, as in the front view
        prof = [(.30, ZR-.05), (.37, ZR-.105), (.46, ZR-.15), (.545, ZR-.155), (.62, ZR-.11), (.665, ZR-.03), (R, ZR+.03)]
        sweep('brass', smooth([pol(r, ang, zz) for (r, zz) in prof], 6), lambda t: .016-.004*t, 10)
        c = pol(R, ang, 0); ZC = ZR+.031                                                                                           # cup under the shade (ref y 352..340)
        lathe('brass', [(0, ZC-.012), (.022, ZC-.012), (.03, ZC), (.066, ZC+.03), (.074, ZC+.05), (.068, ZC+.058), (.05, ZC+.062), (0, ZC+.062)], 24, c)
        ZS = ZC+.062; H = 72*K                                                                                                     # shade: straight opal cylinder, rounded bottom edge, open top
        lathe('glass', [(0, ZS), (.08, ZS), (.1, ZS+.012), (.108, ZS+.035), (.108, ZS+H-.012), (.103, ZS+H), (.096, ZS+H-.008), (.096, ZS+.04), (.07, ZS+.02), (0, ZS+.02)], 32, c)
    NAMES = ('static_chandelier_body', 'static_chandelier_glass'); FILE = 'chandelier'
else:
    K = .60/394                                  # front view: 394 px across the shades
    lathe('brass', [(0, 0), (.107, 0), (.107, .009), (.1, .016), (.092, .017), (.086, .024), (.07, .027), (.062, .034), (.052, .037), (.05, .05), (.046, .066), (.036, .082), (.02, .093), (0, .096)], 48, axis='y')   # stepped back plate with a domed boss
    for sg in (-1, 1):
        J = Vector((sg*.058, -.094, 0)); E = Vector((sg*138*K, -161*K-.0, 0))                                                        # joint beside the boss (front 38 px, side 62 px) and the shade axis (front 138 px, top 161 px)
        sweep('brass', [(sg*.02, -.06, 0), tuple(J)], .0105, 10)                                                                   # short stub out of the boss
        prof = [(0, -.006), (.07, -.05), (.2, -.108), (.38, -.153), (.57, -.167), (.75, -.152), (.89, -.125), (.975, -.1), (1, -.082)]
        sweep('brass', smooth([tuple(J+(E-J)*t+Vector((0, 0, z))) for (t, z) in prof], 6), .0088, 10)                               # the U-shaped arm
        lathe('brass', [(0, -.026), (.012, -.026), (.019, -.016), (.021, -.002), (.019, .012), (.009, .019), (.012, .027), (.006, .037), (.008, .044), (.003, .051), (0, .055)], 20, tuple(J))   # ball joint with a turned finial
        c = tuple(E)
        lathe('brass', [(0, -.086), (.011, -.086), (.013, -.078), (.02, -.074), (.02, -.058), (.013, -.054), (.012, -.044), (.026, -.04), (.029, -.036), (.029, .006), (.032, .008), (.032, .014), (0, .014)], 24, c)   # cup holder with a collar underneath
        lathe('glass', [(0, .014), (.034, .014), (.047, .026), (.066, .05), (.076, .085), (.078, .12), (.08, .146), (.085, .164), (.093, .177), (.089, .176), (.081, .163), (.076, .146), (.074, .12), (.072, .085), (.062, .052), (.044, .03), (0, .024)], 120, c, flute=20, depth=.03, rmin=.04)   # fluted tulip shade
    NAMES = ('static_sconce_body', 'static_sconce_glass'); FILE = 'sconce'

objs = []
for nm, mk in zip(NAMES, ('brass', 'glass')):
    v, f, uvs = BUF[mk]; me = bpy.data.meshes.new(nm); me.from_pydata(v, [], f); me.update(); me.materials.append(MT[mk])
    ul = me.uv_layers.new(name='UVMap')
    for lp in me.loops: ul.data[lp.index].uv = uvs[lp.vertex_index]
    o = bpy.data.objects.new(nm, me); scn.collection.objects.link(o); objs.append(o)
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.0002); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    for p in me.polygons: p.use_smooth = True
    md = o.modifiers.new('es', 'EDGE_SPLIT'); md.split_angle = math.radians(38); bpy.ops.object.modifier_apply(modifier='es')   # smooth curves, crisp turned rims
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
allv = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
print('REPORT', FILE, {o.name: tris(o) for o in objs}, 'total', sum(tris(o) for o in objs), 'W %.3f D %.3f H %.3f  z %.3f..%.3f  y %.3f..%.3f' % (max(v.x for v in allv)-min(v.x for v in allv), max(v.y for v in allv)-min(v.y for v in allv), max(v.z for v in allv)-min(v.z for v in allv), min(v.z for v in allv), max(v.z for v in allv), min(v.y for v in allv), max(v.y for v in allv)))
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+FILE+'.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True); print('GLB', os.path.getsize(OUT+FILE+'.glb'))
if os.environ.get('NORENDER'): raise SystemExit(0)
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#e6e4df'); bg.inputs['Strength'].default_value = .7
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = int(os.environ.get('S', '40')); scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.35; scn.render.film_transparent = False
if WHICH == 'chandelier':
    c0 = (0, 0, -.93); area((-3, -4, 1), c0, 4, 260, (1, .985, .965)); area((4, -2, -1), c0, 4, 120, (1, .97, .94)); area((0, 3, -3), c0, 4, 120, (1, .97, .94))
    views = (('front', 'ORTHO', (0, -9, -.93), c0, 2.1, (760, 900)), ('side', 'ORTHO', (9, 0, -.93), c0, 2.1, (760, 900)), ('bottom', 'ORTHO', (0, -.001, -9), (0, 0, -1), 1.75, (700, 700)), ('top', 'ORTHO', (0, -.001, 8), (0, 0, -1), 1.75, (700, 700)), ('angle', 'PERSP', (-2.2, -3.6, -2.35), (0, 0, -1.1), 50, (900, 900)))
else:
    bpy.ops.mesh.primitive_plane_add(size=6, location=(0, .001, 0), rotation=(math.pi/2, 0, 0)); bpy.context.active_object.data.materials.append(flat('wall', '#dcd7cc', .9))
    c0 = (0, -.15, -.02); area((-1.5, -2.5, 1.2), c0, 2, 60, (1, .985, .965)); area((2, -1.5, -.3), c0, 2, 25, (1, .97, .94))
    views = (('front', 'ORTHO', (0, -6, -.02), (0, 0, -.02), .78, (900, 620)), ('side', 'ORTHO', (-6, -.17, -.02), (0, -.17, -.02), .78, (700, 620)), ('top', 'ORTHO', (0, -.171, 6), (0, -.17, 0), .78, (900, 620)), ('angle', 'PERSP', (-.75, -1.25, .22), (0, -.12, -.01), 50, (900, 720)))
for name, typ, loc, tgt, v, res in views:
    cam.type = typ
    if typ == 'ORTHO': cam.ortho_scale = v
    else: cam.lens = v
    co.location = loc; co.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scn.render.resolution_x, scn.render.resolution_y = res; scn.render.filepath = OUT+FILE+'_'+name+'.png'; bpy.ops.render.render(write_still=True)
