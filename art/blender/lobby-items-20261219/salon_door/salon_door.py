# Salon double door v2 (12/20 00:32 reference "salle1-salon-doors-elevation"): same outer size and leaf lines as the SALLE 1 door in the game
# (frame 3.70 wide x 3.865 high, clear opening 2.88 x 3.44). Dark walnut casing with fine stepped mouldings and a thin cornice, oval brass plaque,
# two glazed leaves (3 x 6 frosted panes each), paired slanted brass push rods, brass kick plates.
# Blender x = width, -y = front (lobby side), z = up; origin = centre of the doorway on the floor.
# Nodes: static_salon_frame, door_salon_L / door_salon_R (origin on the hinge line x -/+1.44).
import bpy, math, os
from mathutils import Vector
import numpy as np
OUT = '/tmp/sdoor/'
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def flat(name, col, rough=.5, metal=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = rgb(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; return m
def save_img(name, px):
    H, W = px.shape[:2]; img = bpy.data.images.new(name, W, H, alpha=False); img.pixels = np.concatenate([np.clip(px, 0, 1), np.ones((H, W, 1))], axis=2).astype(np.float32)[::-1].ravel().tolist()
    img.filepath_raw = OUT+name+'.png'; img.file_format = 'PNG'; img.save(); img.pack(); return img
def field(rng, W, H, su, sv):
    fu = np.fft.fftfreq(W)[None, :]*W; fv = np.fft.fftfreq(H)[:, None]*H
    f = np.fft.fft2(rng.standard_normal((H, W)))*np.exp(-(fu/su)**2-(fv/sv)**2); x = np.real(np.fft.ifft2(f)); return (x-x.min())/(x.max()-x.min())
def wood_image(name, dark, light, seed, W=512, H=1024):
    """seamless dark walnut: fine straight streaks along V with slow tone drift; byte image -> sRGB display values"""
    rng = np.random.default_rng(seed); broad = field(rng, W, H, 3, 1.2); mid = field(rng, W, H, 14, 1.8); streak = field(rng, W, H, 70, 2.4); pores = field(rng, W, H, 200, 9)
    t = .30*broad+.24*mid+.31*streak+.15*pores; t = (t-t.min())/(t.max()-t.min()); t = t**1.25
    d = np.array([int(dark[i:i+2], 16)/255 for i in (1, 3, 5)]); l = np.array([int(light[i:i+2], 16)/255 for i in (1, 3, 5)])
    return save_img(name, (d[None, None, :]*(1-t[..., None])+l[None, None, :]*t[..., None])*(.93+.07*pores[..., None]))
def glass_image(name, seed, N=256):
    rng = np.random.default_rng(seed); a = field(rng, N, N, 4, 4); b = field(rng, N, N, 38, 38); t = .55*a+.45*b      # slow tone drift + small hammered dimples
    base = np.array([.56, .59, .56]); return save_img(name, base[None, None, :]*(.80+.34*t[..., None]))
GRAIN = wood_image('salon_walnut_grain', '#2e1709', '#66391a', 23)
def tex(name, img, rough, metal=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; t = nt.nodes.new('ShaderNodeTexImage'); t.image = img
    nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; return m
MT = dict(wv=tex('walnut_upright', GRAIN, .42), wh=tex('walnut_across', GRAIN, .42), brass=flat('brass_antique', '#94773f', .42, 1), glass=tex('frosted_glass', glass_image('salon_frosted_glass', 5), .3), ink=flat('plaque_letters', '#2a1a10', .6))
BUF = {}
def raw(ob, mk, V, F):
    b = BUF.setdefault(ob, {}).setdefault(mk, ([], [])); o = len(b[0]); b[0].extend([tuple(v) for v in V]); b[1].extend([tuple(i+o for i in f) for f in F])
def box(ob, mk, x0, x1, y0, y1, z0, z1):
    x0, x1 = sorted((x0, x1)); y0, y1 = sorted((y0, y1)); z0, z1 = sorted((z0, z1))
    raw(ob, mk, [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
def tube(ob, mk, p0, p1, r, m=12):
    p0 = Vector(p0); p1 = Vector(p1); d = (p1-p0).normalized(); a = d.cross(Vector((0, 0, 1)))
    if a.length < 1e-4: a = Vector((1, 0, 0))
    a.normalize(); c = d.cross(a); V = []; F = []
    for k in range(m):
        t = 2*math.pi*k/m; off = (a*math.cos(t)+c*math.sin(t))*r; V += [p0+off, p1+off]
    for k in range(m): i = k*2; j = ((k+1) % m)*2; F.append((i, i+1, j+1, j))
    F.append(tuple(range(2*m-2, -1, -2))); F.append(tuple(range(1, 2*m, 2))); raw(ob, mk, V, F)

# ---------------- sizes: taken from media/models/salle1_door.glb so the two doors line up ----------------
HW = 1.85; IN = 1.44; ZL = 3.44; TOP = 3.865; D = .10
FR = 'static_salon_frame'
for s in (-1, 1):
    box(FR, 'wv', s*IN, s*(IN+.05), -D+.02, D-.02, 0, ZL)                      # reveal lining
    box(FR, 'wv', s*(IN+.02), s*HW, -D, D, 0, ZL+.06)                           # casing board
    for f in (-1, 1):
        y = f*D
        box(FR, 'wv', s*(HW-.045), s*HW, y, y+f*.016, .27, ZL+.06)              # outer back band
        box(FR, 'wv', s*(HW-.062), s*(HW-.045), y, y+f*.007, .27, ZL+.06)
        box(FR, 'wv', s*(IN+.02), s*(IN+.046), y, y+f*.013, .27, ZL+.02)        # inner beads, two steps
        box(FR, 'wv', s*(IN+.046), s*(IN+.07), y, y+f*.006, .27, ZL+.02)
        box(FR, 'wv', s*(IN+.012), s*(HW+.012), y, y+f*.024, 0, .25)            # plinth block
        box(FR, 'wh', s*(IN+.016), s*(HW+.008), y, y+f*.016, .25, .268)
box(FR, 'wh', -IN-.02, IN+.02, -D, D, ZL, ZL+.06)                               # head casing
box(FR, 'wh', -HW, HW, -D, D, ZL+.06, 3.765)                                    # frieze board
for f in (-1, 1):
    y = f*D
    box(FR, 'wh', -IN-.046, IN+.046, y, y+f*.013, ZL+.02, ZL+.046); box(FR, 'wh', -IN-.07, IN+.07, y, y+f*.006, ZL+.046, ZL+.07)   # head beads
    box(FR, 'wh', -HW, HW, y, y+f*.016, ZL+.085, ZL+.10)                        # architrave fillet under the frieze
    for (a, b_, z0, z1) in ((-HW+.07, HW-.07, 3.545, 3.553), (-HW+.07, HW-.07, 3.722, 3.730), (-HW+.07, -HW+.078, 3.553, 3.722), (HW-.078, HW-.07, 3.553, 3.722)): box(FR, 'wh' if b_-a > .1 else 'wv', a, b_, y, y+f*.005, z0, z1)   # fine line framing the frieze
for (z0, z1, ex) in ((3.765, 3.787, .018), (3.787, 3.826, .04), (3.826, TOP, .066)): box(FR, 'wh', -HW-ex, HW+ex, -D-ex, D+ex, z0, z1)   # thin cornice
# oval brass plaque with a raised rim
PA, PB, PZ, PY = .44, .108, 3.635, -D; n = 40
def oval(a, b, y0, y1):
    O = [(a*math.cos(2*math.pi*k/n), PZ+b*math.sin(2*math.pi*k/n)) for k in range(n)]; V = [(x, y0, z) for x, z in O]+[(x, y1, z) for x, z in O]
    raw(FR, 'brass', V, [tuple(range(n-1, -1, -1)), tuple(range(n, 2*n))]+[(i, (i+1) % n, (i+1) % n+n, i+n) for i in range(n)])
oval(PA, PB, PY-.007, PY)
O1 = [(PA*math.cos(2*math.pi*k/n), PZ+PB*math.sin(2*math.pi*k/n)) for k in range(n)]; O2 = [((PA-.012)*math.cos(2*math.pi*k/n), PZ+(PB-.012)*math.sin(2*math.pi*k/n)) for k in range(n)]
raw(FR, 'brass', [(x, PY-.011, z) for x, z in O1]+[(x, PY-.011, z) for x, z in O2]+[(x, PY-.007, z) for x, z in O2], [(i, i+n, (i+1) % n+n, (i+1) % n) for i in range(n)]+[(i+n, i+2*n, (i+1) % n+2*n, (i+1) % n+n) for i in range(n)])
for s in (-1, 1):
    for z in (.42, 1.72, 3.02):                                                  # butt hinge knuckles on the jamb
        for f in (-1, 1): tube(FR, 'brass', (s*(IN-.004), f*.031, z-.06), (s*(IN-.004), f*.031, z+.06), .009, 10)

def leaf(ob, s):
    """hinge-local: hinge line x=0, the leaf runs toward the middle (s=+1 left leaf, -1 right leaf)"""
    W = IN-.003; T = .024; SH = .15; SM = .135; Z0 = .012; ZT = 3.435; G0 = .50; G1 = ZT-.16
    def bx(mk, a, b_, y0, y1, z0, z1): box(ob, mk, s*a, s*b_, y0, y1, z0, z1)
    bx('wv', 0, SH, -T, T, Z0, ZT); bx('wv', W-SM, W, -T, T, Z0, ZT)            # stiles
    bx('wh', SH, W-SM, -T, T, G1, ZT); bx('wh', SH, W-SM, -T, T, Z0, G0)        # top and bottom rails
    bx('glass', SH, W-SM, -.004, .004, G0, G1)                                  # one frosted sheet behind the glazing bars
    cw = (W-SM-SH)/3; rh = (G1-G0)/6
    for k in (1, 2): x = SH+k*cw; bx('wv', x-.02, x+.02, -T+.007, T-.007, G0, G1); bx('wv', x-.011, x+.011, -T+.001, T-.001, G0, G1)      # glazing bars: slim nose on a wider bed
    for k in range(1, 6): z = G0+k*rh; bx('wh', SH, W-SM, -T+.007, T-.007, z-.02, z+.02); bx('wh', SH, W-SM, -T+.003, T-.003, z-.011, z+.011)
    for (a, b_, z0, z1) in ((SH, W-SM, G0, G0+.012), (SH, W-SM, G1-.012, G1), (SH, SH+.012, G0, G1), (W-SM-.012, W-SM, G0, G1)): bx('wh' if b_-a > .1 else 'wv', a, b_, -T+.004, T-.004, z0, z1)   # glazing bead round the opening
    for f in (-1, 1):
        y = f*T
        bx('brass', .008, W-.008, y, y+f*.003, Z0+.004, .262)                   # kick plate
        st = T+.06                                                              # paired slanted push rods: low at the hinge side, high at the meeting side
        ends = ((.075, 1.16), (W-.07, 1.76))
        for dz in (0, -.115):
            tube(ob, 'brass', (s*ends[0][0], f*st, ends[0][1]+dz), (s*ends[1][0], f*st, ends[1][1]+dz), .016, 14)
            for (ex, ez) in ends:
                tube(ob, 'brass', (s*ex, y, ez+dz), (s*ex, f*(st+.02), ez+dz), .013, 12)          # stand-off post
                tube(ob, 'brass', (s*ex, f*(st-.022), ez+dz), (s*ex, f*(st+.024), ez+dz), .026, 16) # round boss on the rod end
                tube(ob, 'brass', (s*ex, y, ez+dz), (s*ex, y+f*.008, ez+dz), .034, 16)              # rose on the stile
        if s < 0:                                                                # upright brass plate with round ends on the right leaf's meeting stile (as in the reference)
            px = W-.058; bx('brass', px-.024, px+.024, y, y+f*.005, 1.52, 2.0)
            for pz in (1.52, 2.0): tube(ob, 'brass', (s*px, y, pz), (s*px, y+f*.0045, pz), .024, 16)
leaf('door_salon_L', 1); leaf('door_salon_R', -1)

def build(name, loc):
    V = []; F = []; MI = []; mats = []
    for mk, (v, fc) in BUF[name].items():
        o = len(V); V.extend(v); F.extend([tuple(i+o for i in f) for f in fc]); MI.extend([len(mats)]*len(fc)); mats.append(MT[mk])
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update()
    for m_ in mats: me.materials.append(m_)
    for p, mi in zip(me.polygons, MI): p.material_index = mi
    o = bpy.data.objects.new(name, me); scn.collection.objects.link(o); o.location = loc; return o
frame = build(FR, (0, 0, 0)); L = build('door_salon_L', (-IN, 0, 0)); Rr = build('door_salon_R', (IN, 0, 0))
font = bpy.data.fonts.load('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf')
bpy.ops.object.text_add(); t = bpy.context.active_object; t.data.body = 'SALON'; t.data.font = font; t.data.size = .135; t.data.extrude = .0015; t.data.align_x = 'CENTER'; t.data.align_y = 'CENTER'; t.data.space_character = 1.12; t.data.resolution_u = 4
bpy.ops.object.convert(target='MESH'); t = bpy.context.active_object; t.rotation_euler = (math.pi/2, 0, 0); t.location = (0, PY-.0085, PZ-.004); t.data.materials.append(MT['ink'])
bpy.ops.object.select_all(action='DESELECT'); t.select_set(True); frame.select_set(True); bpy.context.view_layer.objects.active = frame; bpy.ops.object.join()
for o in (frame, L, Rr):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    md = o.modifiers.new('bev', 'BEVEL'); md.width = .0022; md.segments = 1; md.limit_method = 'ANGLE'; md.angle_limit = math.radians(50); bpy.ops.object.modifier_apply(modifier='bev')   # crisp arrises, just enough to catch a highlight
    if not o.data.uv_layers: o.data.uv_layers.new(name='UVMap')
    names = {i: m_.name for i, m_ in enumerate(o.data.materials)}; tx = {i for i, nm in names.items() if nm.startswith('walnut') or nm == 'frosted_glass'}
    for p in o.data.polygons: p.select = (p.material_index in tx)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.uv.cube_project(cube_size=1.0, correct_aspect=False, clip_to_bounds=False, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    uvl = o.data.uv_layers.active.data
    for p in o.data.polygons:
        nm = names[p.material_index]
        if nm == 'frosted_glass':
            for li in p.loop_indices: u, v = uvl[li].uv; uvl[li].uv = (u/.9, v/.9)
        elif nm.startswith('walnut'):
            across = nm == 'walnut_across' or abs(p.normal.z) > .7
            for li in p.loop_indices:
                u, v = uvl[li].uv; uvl[li].uv = (v/.42, u/1.5) if across else (u/.42, v/1.5)        # grain follows the length of each member
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
allv = [o.matrix_world @ Vector(c) for o in (frame, L, Rr) for c in o.bound_box]
print('REPORT', {o.name: tris(o) for o in (frame, L, Rr)}, 'total', sum(tris(o) for o in (frame, L, Rr)), 'W %.3f D %.3f H %.3f zmin %.3f' % (max(v.x for v in allv)-min(v.x for v in allv), max(v.y for v in allv)-min(v.y for v in allv), max(v.z for v in allv)-min(v.z for v in allv), min(v.z for v in allv)))
bpy.ops.object.select_all(action='DESELECT')
for o in (frame, L, Rr): o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+'salon_door.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='JPEG', export_jpeg_quality=88); print('GLB', os.path.getsize(OUT+'salon_door.glb'))
if os.environ.get('NORENDER'): raise SystemExit(0)
# ---- preview set: a wall around the door, floor, warm room light ----
cream = flat('wall_cream', '#c9bea6', .9)
def prop(x0, x1, y0, y1, z0, z1, m):
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x0+x1)/2, (y0+y1)/2, (z0+z1)/2)); c = bpy.context.active_object; c.scale = (x1-x0, y1-y0, z1-z0); c.data.materials.append(m); return c
prop(-6, -1.83, 0, .06, 0, 5, cream); prop(1.83, 6, 0, .06, 0, 5, cream); prop(-1.83, 1.83, 0, .06, 3.85, 5, cream); prop(-8, 8, -9, 6, -.05, 0, flat('floor', '#cdbfa6', .6)); prop(-6, 6, 3.0, 3.05, 0, 5, flat('room_behind', '#8d8676', .9))
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#e9e2d2'); bg.inputs['Strength'].default_value = .32
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area((-4.5, -6, 5.5), (0, 0, 2), 5, 900, (1, .95, .88)); area((5, -5, 3), (0, 0, 1.8), 6, 240, (1, .97, .94)); area((0, 2.2, 2.6), (0, 0, 2), 3, 260, (1, .93, .82))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = int(os.environ.get('S', '40')); scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.1
for name, typ, loc, tgt, v, res in (('front', 'ORTHO', (0, -14, 1.95), (0, 0, 1.95), 4.25, (900, 900)), ('angle', 'PERSP', (-3.4, -6.2, 1.65), (0, 0, 1.95), 42, (900, 900)), ('detail', 'PERSP', (-1.5, -2.3, 1.75), (.1, 0, 1.55), 50, (900, 700)), ('side', 'ORTHO', (-14, 0, 1.95), (0, 0, 1.95), 4.25, (260, 900))):
    cam.type = typ
    if typ == 'ORTHO': cam.ortho_scale = v
    else: cam.lens = v
    co.location = loc; co.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scn.render.resolution_x, scn.render.resolution_y = res; scn.render.filepath = OUT+'v2_'+name+'.png'; bpy.ops.render.render(write_still=True)
