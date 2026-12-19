# Salon double door (catalogue item 1, 12/19 23:55): walnut frame with stepped cornice, brass plaque, two leaves with a frosted
# glass panel (brass inlay line with notched corners), a raised lower panel, a brass kick plate and slanted brass push bars.
# Blender x = width, -y = front (lobby side), z = up. Frame 2.14 wide x 3.0 high x 0.22 deep, sits on y=0 (wall plane), z=0 floor.
# Nodes: static_salon_frame, door_salon_L / door_salon_R (origin on the hinge line, so the game can turn them).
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
def wood_image(name, dark, light, seed, W=512, H=1024):
    """seamless walnut grain tile (streaks along V); byte image, so the pixels are sRGB display values"""
    rng = np.random.default_rng(seed); fu = np.fft.fftfreq(W)[None, :]*W; fv = np.fft.fftfreq(H)[:, None]*H
    def field(su, sv):
        f = np.fft.fft2(rng.standard_normal((H, W)))*np.exp(-(fu/su)**2-(fv/sv)**2); x = np.real(np.fft.ifft2(f)); return (x-x.min())/(x.max()-x.min())
    broad = field(4, 1.6); mid = field(11, 2.2); streak = field(46, 3.0); pores = field(170, 7); warp = field(2.5, 2.5)
    t = np.clip(.42*broad+.26*mid+.2*streak+.12*pores+.05*np.sin((np.arange(W)[None, :]/W*2*np.pi*5)+warp*9), 0, 1); t = (t-t.min())/(t.max()-t.min()); t = t**1.15
    d = np.array([int(dark[i:i+2], 16)/255 for i in (1, 3, 5)]); l = np.array([int(light[i:i+2], 16)/255 for i in (1, 3, 5)])
    c = d[None, None, :]*(1-t[..., None])+l[None, None, :]*t[..., None]; c *= (.9+.1*pores[..., None])
    px = np.concatenate([np.clip(c, 0, 1), np.ones((H, W, 1))], axis=2).astype(np.float32)
    img = bpy.data.images.new(name, W, H, alpha=False); img.pixels = px[::-1].ravel().tolist(); img.filepath_raw = OUT+name+'.png'; img.file_format = 'PNG'; img.save(); img.pack(); return img
GRAIN = wood_image('salon_walnut_grain', '#4f2a16', '#8a5230', 11)
def wood(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; t = nt.nodes.new('ShaderNodeTexImage'); t.image = GRAIN
    nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .45; return m
MT = dict(wv=wood('walnut_upright'), wh=wood('walnut_across'), brass=flat('brass_antique', '#b0914f', .38, 1), glass=flat('frosted_glass', '#bdb9ad', .55), ink=flat('plaque_letters', '#3a2414', .6))
BUF = {}
def box(ob, mk, x0, x1, y0, y1, z0, z1):
    V = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]
    F = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    b = BUF.setdefault(ob, {}).setdefault(mk, ([], [])); o = len(b[0]); b[0].extend(V); b[1].extend([tuple(i+o for i in f) for f in F])
def tube(ob, mk, p0, p1, r, m=10):
    p0 = Vector(p0); p1 = Vector(p1); d = (p1-p0).normalized(); a = d.cross(Vector((0, 0, 1)));
    if a.length < 1e-4: a = Vector((1, 0, 0))
    a.normalize(); c = d.cross(a); V = []; F = []
    for k in range(m):
        t = 2*math.pi*k/m; off = (a*math.cos(t)+c*math.sin(t))*r; V += [tuple(p0+off), tuple(p1+off)]
    for k in range(m): i = k*2; j = ((k+1) % m)*2; F.append((i, i+1, j+1, j))
    F.append(tuple(range(2*m-2, -1, -2))); F.append(tuple(range(1, 2*m, 2)))
    b = BUF.setdefault(ob, {}).setdefault(mk, ([], [])); o = len(b[0]); b[0].extend(V); b[1].extend([tuple(i+o for i in f) for f in F])

# ---------------- measures (reference: leaves = 78% of the height, door about 2/3 as wide as tall) ----------------
HW = 1.00; JW = .15; IN = HW-JW          # jamb outer / width / clear half width .85
D = .14                                   # frame half depth
ZL = 2.36                                 # leaf height
FR = 'static_salon_frame'
for s in (-1, 1):                          # jambs + plinth blocks
    x0, x1 = sorted((s*IN, s*HW)); box(FR, 'wv', x0, x1, -D, D, 0, 2.84)
    x0, x1 = sorted((s*(IN-.02), s*(HW+.03))); box(FR, 'wv', x0, x1, -D-.03, D+.03, 0, .30); box(FR, 'wh', x0+.012, x1-.012, -D-.018, D+.018, .30, .33)
    x0, x1 = sorted((s*(IN+.035), s*(HW-.035))); box(FR, 'wv', x0, x1, -D-.012, D+.012, .40, 2.74)          # raised fillet on the jamb face
box(FR, 'wh', -IN, IN, -D+.01, D-.01, ZL+.005, 2.84)                                                         # header board
box(FR, 'wh', -IN, IN, -D-.012, D+.012, ZL+.005, ZL+.085)                                                     # transom rail above the leaves
box(FR, 'wh', -IN+.06, IN-.06, -D-.002, D+.002, ZL+.13, 2.79)                                                 # header field
box(FR, 'wh', -HW, HW, -D, D, 2.84, 2.97); box(FR, 'wh', -HW-.015, HW+.015, -D-.015, D+.015, 2.97, 3.0)   # top casing, same section as the jambs, with a thin cap (reference has no big cornice)
# brass plaque (stadium outline) on the header, lobby side
PW, PH, PZ, PY = .40, .105, ZL+.275, -D-.002; n = 10; O = []
for k in range(n+1): a = -math.pi/2+math.pi*k/n; O.append((PW-PH+PH*math.cos(a)+0, PZ+PH*math.sin(a)))
for k in range(n+1): a = math.pi/2+math.pi*k/n; O.append((-(PW-PH)+PH*math.cos(a), PZ+PH*math.sin(a)))
m = len(O); V = [(x, PY-.014, z) for x, z in O]+[(x, PY, z) for x, z in O]; F = [tuple(range(m)), tuple(range(2*m-1, m-1, -1))]+[(i, i+m, (i+1) % m+m, (i+1) % m) for i in range(m)]
b = BUF[FR].setdefault('brass', ([], [])); o = len(b[0]); b[0].extend(V); b[1].extend([tuple(i+o for i in f) for f in F])

def leaf(ob, s):
    """leaf in hinge-local coords: hinge line at x=0, the leaf runs toward the middle (s=+1 for the left leaf, -1 for the right)"""
    W = IN-.005; T = .028                                     # width, half thickness
    def bx(mk, a, b_, y0, y1, z0, z1): x0, x1 = sorted((s*a, s*b_)); box(ob, mk, x0, x1, y0, y1, z0, z1)
    ST = .105                                                  # stile / rail width
    bx('wv', 0, ST, -T, T, .02, ZL); bx('wv', W-ST, W, -T, T, .02, ZL)                                # stiles
    for (z0, z1) in ((.02, .34), (.84, .96), (ZL-.10, ZL)): bx('wh', ST, W-ST, -T, T, z0, z1)         # bottom, lock and top rails
    bx('wv', ST, W-ST, -T+.014, T-.014, .34, .84)                                                    # sunk field of the lower panel
    bx('glass', ST, W-ST, -.008, .008, .96, ZL-.10)                                                  # frosted glass
    for f in (-1, 1):                                          # same on both faces
        y = f*T; o_ = lambda d0, d1: tuple(sorted((y+f*d0, y+f*d1)))
        bx('wv', ST+.07, W-ST-.07, *o_(-.014, .004), .41, .77)                                       # raised lower panel
        for (a, b_, z0, z1) in ((ST, W-ST, .34, .365), (ST, W-ST, .815, .84), (ST, ST+.025, .365, .815), (W-ST-.025, W-ST, .365, .815)): bx('wh' if b_-a > .1 else 'wv', a, b_, *o_(-.014, .006), z0, z1)   # panel moulding
        for (a, b_, z0, z1) in ((ST, W-ST, .96, .982), (ST, W-ST, ZL-.122, ZL-.10), (ST, ST+.022, .982, ZL-.122), (W-ST-.022, W-ST, .982, ZL-.122)): bx('wh' if b_-a > .1 else 'wv', a, b_, *o_(-.02, .004), z0, z1)   # glazing bead
        bx('brass', .012, W-.012, *o_(0, .006), .02, .25)                                            # kick plate
        # brass inlay line on the glass, corners stepped inward
        gx0, gx1, gz0, gz1 = ST+.022+.055, W-ST-.022-.055, .982+.055, ZL-.122-.055; nn = .06; w = .009; yy = tuple(sorted((f*.008, f*.0115)))
        segs = [(gx0+nn, gx1-nn, gz0, gz0+w), (gx0+nn, gx1-nn, gz1-w, gz1), (gx0, gx0+w, gz0+nn, gz1-nn), (gx1-w, gx1, gz0+nn, gz1-nn)]
        for (cx, dx) in ((gx0, 1), (gx1, -1)):
            for (cz, dz) in ((gz0, 1), (gz1, -1)):
                a, b_ = sorted((cx, cx+dx*(nn+w))); c, d = sorted((cz+dz*nn, cz+dz*(nn+w))); segs.append((a, b_, c, d))       # short run toward the corner
                a, b_ = sorted((cx+dx*nn, cx+dx*(nn+w))); c, d = sorted((cz, cz+dz*(nn+w))); segs.append((a, b_, c, d))       # short rise toward the corner
        for (a, b_, z0, z1) in segs: bx('brass', a, b_, yy[0], yy[1], z0, z1)
        # slanted push bar: low at the hinge side, high at the meeting side
        pa = (s*(.075), f*(T+.065), .84); pb = (s*(W-.055), f*(T+.065), 1.28); tube(ob, 'brass', pa, pb, .017)
        bx('brass', W-.082, W-.028, *o_(0, .008), 1.0, 1.46)                                           # upright brass pull plate on the meeting stile
        for p in (pa, pb):
            tube(ob, 'brass', (p[0], f*(T+.004), p[2]), (p[0], f*(T+.065), p[2]), .013, 8)
        tube(ob, 'brass', (pa[0], f*(T+.001), pa[2]), (pa[0], f*(T+.009), pa[2]), .034, 12)     # round rose at the hinge end only (the other end lands on the pull plate)
    for z in (.32, 1.2, 2.08): tube(ob, 'brass', (s*.004, -T-.006, z-.055), (s*.004, -T-.006, z+.055), .011, 8)              # hinge knuckles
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
# lettering on the plaque
font = bpy.data.fonts.load('/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf')
bpy.ops.object.text_add(); t = bpy.context.active_object; t.data.body = 'SALON'; t.data.font = font; t.data.size = .135; t.data.extrude = .002; t.data.align_x = 'CENTER'; t.data.align_y = 'CENTER'; t.data.space_character = 1.25; t.data.resolution_u = 3
bpy.ops.object.convert(target='MESH'); t = bpy.context.active_object; t.rotation_euler = (math.pi/2, 0, 0); t.location = (0, PY-.016, PZ); t.data.materials.append(MT['ink'])
bpy.ops.object.select_all(action='DESELECT'); t.select_set(True); frame.select_set(True); bpy.context.view_layer.objects.active = frame; bpy.ops.object.join()
for o in (frame, L, Rr):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    md = o.modifiers.new('bev', 'BEVEL'); md.width = .006; md.segments = 2; md.limit_method = 'ANGLE'; md.angle_limit = math.radians(50); bpy.ops.object.modifier_apply(modifier='bev')
    if not o.data.uv_layers: o.data.uv_layers.new(name='UVMap')
    wi = {i: m_.name for i, m_ in enumerate(o.data.materials) if m_.name.startswith('walnut')}
    for p in o.data.polygons: p.select = (p.material_index in wi)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.uv.cube_project(cube_size=1.0, correct_aspect=False, clip_to_bounds=False, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    uvl = o.data.uv_layers.active.data
    for p in o.data.polygons:
        if p.material_index in wi:
            across = wi[p.material_index] == 'walnut_across' or abs(p.normal.z) > .7
            for li in p.loop_indices:
                u, v = uvl[li].uv; uvl[li].uv = (v/.6, u/1.2) if across else (u/.6, v/1.2)        # grain along the length of each member
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
allv = [o.matrix_world @ Vector(c) for o in (frame, L, Rr) for c in o.bound_box]
print('REPORT', {o.name: tris(o) for o in (frame, L, Rr)}, 'total', sum(tris(o) for o in (frame, L, Rr)), 'W %.3f D %.3f H %.3f zmin %.3f' % (max(v.x for v in allv)-min(v.x for v in allv), max(v.y for v in allv)-min(v.y for v in allv), max(v.z for v in allv)-min(v.z for v in allv), min(v.z for v in allv)))
bpy.ops.object.select_all(action='DESELECT')
for o in (frame, L, Rr): o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+'salon_door.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='JPEG', export_jpeg_quality=85); print('GLB', os.path.getsize(OUT+'salon_door.glb'))
if os.environ.get('NORENDER'): raise SystemExit(0)
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0)); g = bpy.context.active_object; g.data.materials.append(flat('ground', '#f1ecdf', .95))
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#f1ecdf'); bg.inputs['Strength'].default_value = .9
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area((-4, -7, 6), (0, 0, 1.5), 6, 900, (1, .96, .9)); area((6, -3, 3), (0, 0, 1.5), 7, 300, (1, .97, .94)); area((-7, 2, 4), (0, 0, 1.5), 6, 420, (1, .97, .94)); area((2, 7, 5), (0, 0, 1.5), 6, 400, (1, .97, .94))
cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = int(os.environ.get('S', '32')); scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.2
for name, loc, sc, res in (('iso', (-10, -10, 9.66), 4.3, (560, 900)), ('front', (0, -14, 1.5), 3.5, (700, 900)), ('side', (-14, 0, 1.5), 3.5, (300, 900)), ('top', (0, 0, 14), 2.6, (900, 300))):
    co.location = loc; co.rotation_euler = (Vector((0, 0, 1.5))-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cam.ortho_scale = sc; scn.render.resolution_x, scn.render.resolution_y = res; scn.render.filepath = OUT+name+'.png'; bpy.ops.render.render(write_still=True)
