# Lobby staircase + railing (12/20 01:23, reference "cine-3d-frontal-empty": carpeted stair on the right wall, iron balusters, wooden handrail and newel).
# Built to the game's existing stair so it drops in at the origin with no rotation or scale:
#   game x 6.85..8.80 (open side .. wall), z 5.8 (foot) .. 2.0 (top), rise 4.2 in 16 steps (rise .2625, going .2375) - index.html ST / stairs().
# Blender X = game x, Blender Y = -game z, Blender Z = game y  ->  the exported glTF is in game coordinates.
# Nodes: static_stair_body (stone steps, carpet runner, strings, spandrel), static_stair_rail (iron balusters, wooden handrail, newels).
import bpy, math, os
from mathutils import Vector
import numpy as np
OUT = '/tmp/stair/'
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
WOOD = img('stair_walnut_grain', (d_[None, None, :]*(1-t[..., None])+l_[None, None, :]*t[..., None])*(.93+.07*p_[..., None]))
rng = np.random.default_rng(8); c_ = .55*field(rng, 256, 256, 6, 6)+.45*field(rng, 256, 256, 90, 90)
CARPET = img('stair_carpet_pile', np.array([.36, .055, .085])[None, None, :]*(.8+.32*c_[..., None]))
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
BODY, RAIL = 'static_stair_body', 'static_stair_rail'
# ---- steps: stone tread with a nosing, stone riser; burgundy runner down the middle
CX0, CX1 = 7.22, 8.47
FS = .2
for k in range(N):
    h = RISE*(k+1); zf = ZF-GO*k; zb = zf-GO
    if k == 0: zf = ZF+FS                                                             # the first step comes forward to carry the newel
    box(BODY, 'wx', X0+.03, X1, zf+.028, zb-.02, h-.04, h)                          # wooden tread, nosing .028 over the riser; its end is housed in the closed string
    box(BODY, 'wx', X0+.03, X1, zf, zf-.022, h-RISE, h-.04)                            # riser
    box(BODY, 'carpet', CX0, CX1, zf+.036, zb, h, h+.012)                          # runner on the tread
    box(BODY, 'carpet', CX0, CX1, zf+.036, zf+.024, h-RISE+.012, h+.012)              # runner turning down over the nosing and the riser
box(BODY, 'wx', X0-.32, X0+.03, ZF+FS+.028, ZF-GO-.02, RISE-.04, RISE); box(BODY, 'wx', X0-.32, X0+.03, ZF+FS, ZF-GO, 0, RISE-.04)   # wider first step under the newel, as in the reference
V = []; F = []; n = 10                                                                # its rounded end
for (y0, y1, ex) in ((0, RISE-.04, 0), (RISE-.04, RISE, .028)):
    r = (GO+FS)/2+ex/2; cz = ZF+FS-(GO+FS)/2+ex/2-.01*(ex > 0); O = [(X0-.32-r*math.sin(math.pi*i/n), cz+r*math.cos(math.pi*i/n)) for i in range(n+1)]; m = len(O)
    raw(BODY, 'wx', [(x, -zg, y0) for x, zg in O]+[(x, -zg, y1) for x, zg in O], [tuple(range(m-1, -1, -1)), tuple(range(m, 2*m))]+[(i, (i+1) % m, (i+1) % m+m, i+m) for i in range(m)])
# ---- open side: raking string, plaster spandrel above a panelled dado; wall side: raking skirt
us = lambda zg: pitch(zg)-RISE-.2                                                    # underside line of the string
zc = lambda y: ZF-(y+.2)*(ZF-ZT)/4.2                                                 # game z where the underside line reaches height y
TS = .075                                                                             # the closed string stands this far above the nosing line; the balusters sit on its capping
prism(BODY, 'ws', [(ZF, 0), (ZF, pitch(ZF)+TS), (ZT, pitch(ZT)+TS), (ZT, us(ZT)), (zc(0), 0)], X0, X0+.05)             # deep closed string hiding the step ends
prism(BODY, 'ws', [(ZF+.01, pitch(ZF+.01)+TS), (ZF+.01, pitch(ZF+.01)+TS+.03), (ZT, pitch(ZT)+TS+.03), (ZT, pitch(ZT)+TS)], X0-.016, X0+.066)   # string capping
prism(BODY, 'ws', [(ZF, pitch(ZF)+TS-.07), (ZF, pitch(ZF)+TS-.045), (ZT, pitch(ZT)+TS-.045), (ZT, pitch(ZT)+TS-.07)], X0-.01, X0)                # bead under the capping
prism(BODY, 'ws', [(zc(0)+.05, 0), (zc(0)+.05, .0), (ZT, us(ZT)+.045), (ZT, us(ZT))], X0-.012, X0)                                              # bead along the bottom edge
prism(BODY, 'plaster', [(zc(1.2), 1.2), (ZT, us(ZT)), (ZT, 1.2)], X0+.012, X0+.05)                                        # spandrel
prism(BODY, 'wv', [(zc(0), 0), (zc(1.2), 1.2), (ZT, 1.2), (ZT, 0)], X0+.004, X0+.05)                                      # dado field
box(BODY, 'wh', X0-.014, X0+.004, zc(1.2)+.02, ZT, 1.2, 1.262); box(BODY, 'wh', X0-.02, X0+.004, zc(0)-.02, ZT, 0, .2); box(BODY, 'wh', X0-.008, X0+.004, zc(.2)-.0, ZT, .2, .222)   # dado rail, skirting
za = zc(1.2)-.18; nb = 3; wd = (za-ZT-.1)/nb
for i in range(nb):                                                                   # raised panels in the dado
    a = za-i*wd; b = a-wd+.12
    for (p, q, y0, y1) in ((a, b, .34, .36), (a, b, 1.06, 1.08), (a, a-.02, .36, 1.06), (b+.02, b, .36, 1.06)): box(BODY, 'wh' if abs(p-q) > .1 else 'wv', X0-.007, X0+.004, p, q, y0, y1)
WD_ = .9                                                                              # wall side: panelled dado following the rake, this high above the nosings
prism(BODY, 'ws', [(ZF, 0), (ZF, pitch(ZF)+WD_), (ZT, pitch(ZT)+WD_), (ZT, pitch(ZT)-.8), (ZF-.8*(ZF-ZT)/4.2-GO, 0)], X1-.03, X1)
prism(BODY, 'ws', [(ZF, pitch(ZF)+WD_), (ZF, pitch(ZF)+WD_+.05), (ZT, pitch(ZT)+WD_+.05), (ZT, pitch(ZT)+WD_)], X1-.055, X1)             # dado rail
prism(BODY, 'ws', [(ZF, pitch(ZF)+.04), (ZF, pitch(ZF)+.2), (ZT, pitch(ZT)+.2), (ZT, pitch(ZT)+.04)], X1-.045, X1-.03)                   # skirt above the treads
for i in range(4):                                                                    # raking panels
    a_ = ZF-.12-i*.92; b_ = a_-.8
    for (p, q, o0, o1) in ((a_, b_, .3, .32), (a_, b_, .78, .8)): prism(BODY, 'ws', [(p, pitch(p)+o0), (p, pitch(p)+o1), (q, pitch(q)+o1), (q, pitch(q)+o0)], X1-.038, X1-.03)
    for p in (a_, b_+.02): prism(BODY, 'wv', [(p, pitch(p)+.32), (p, pitch(p)+.78), (p-.02, pitch(p-.02)+.78), (p-.02, pitch(p-.02)+.32)], X1-.038, X1-.03)
# ---- railing on the open side
RX = X0+.03; HR = .90                                                                 # centre line of the rail, handrail height above the nosing line
hl = lambda zg: pitch(zg)+HR
prism(RAIL, 'ws', [(ZF+.02, hl(ZF+.02)), (ZF+.02, hl(ZF+.02)+.062), (ZT+.1, hl(ZT+.1)+.062), (ZT+.1, hl(ZT+.1))], RX-.036, RX+.036)   # handrail body
prism(RAIL, 'ws', [(ZF+.02, hl(ZF+.02)+.062), (ZF+.02, hl(ZF+.02)+.084), (ZT+.1, hl(ZT+.1)+.084), (ZT+.1, hl(ZT+.1)+.062)], RX-.025, RX+.025)   # its rounded-over top
prism(RAIL, 'iron', [(ZF+.02, hl(ZF+.02)-.016), (ZF+.02, hl(ZF+.02)), (ZT+.1, hl(ZT+.1)), (ZT+.1, hl(ZT+.1)-.016)], RX-.017, RX+.017)       # iron core rail under the wood
zg = ZF-.06
while zg > ZT+.12:                                                                    # slim square iron balusters standing on the string capping, with a small collar
    b0 = pitch(zg)+TS+.03; box(RAIL, 'iron', RX-.0065, RX+.0065, zg+.0065, zg-.0065, b0, hl(zg)-.014); m_ = (b0+hl(zg))/2
    box(RAIL, 'iron', RX-.012, RX+.012, zg+.012, zg-.012, m_-.03, m_+.03); box(RAIL, 'iron', RX-.011, RX+.011, zg+.011, zg-.011, b0, b0+.022); zg -= .088
def lathe(ob, mk, prof, c, seg=20):
    V = []; F = []; n = len(prof)
    for k in range(seg):
        a = 2*math.pi*k/seg
        for (r, h) in prof: V.append((c[0]+r*math.cos(a), -c[1]+r*math.sin(a), h))
    for k in range(seg):
        k2 = (k+1) % seg
        for i in range(n-1):
            q = (k*n+i, k2*n+i, k2*n+i+1, k*n+i+1)
            if prof[i][0] == 0: q = (q[0], q[2], q[3])
            elif prof[i+1][0] == 0: q = (q[0], q[1], q[3])
            F.append(q)
    raw(ob, mk, V, F)
def newel(zg, y0, h):
    box(RAIL, 'wv', RX-.075, RX+.075, zg+.075, zg-.075, y0, y0+h); box(RAIL, 'wv', RX-.09, RX+.09, zg+.09, zg-.09, y0, y0+.16); box(RAIL, 'wh', RX-.083, RX+.083, zg+.083, zg-.083, y0+.16, y0+.178)
    for (a, b, e) in ((h, h+.022, .095), (h+.022, h+.05, .08), (h+.05, h+.064, .06)): box(RAIL, 'wh', RX-e, RX+e, zg+e, zg-e, y0+a, y0+b)
    for f in (-1, 1): box(RAIL, 'wv', RX+f*.075, RX+f*.079, zg+.05, zg-.05, y0+.24, y0+h-.08); box(RAIL, 'wv', RX-.05, RX+.05, zg+f*.075, zg+f*.079, y0+.24, y0+h-.08)   # sunk face panels
NZ = ZF+.10; NT = hl(ZF+.02)+.07                                                      # foot newel: dark turned post on the wide first step, as in the reference
lathe(RAIL, 'dark', [(0, RISE), (.085, RISE), (.085, RISE+.05), (.06, RISE+.08), (.07, RISE+.2), (.045, RISE+.3), (.036, RISE+.55), (.05, RISE+.62), (.036, RISE+.69), (.033, NT-.2), (.05, NT-.13), (.04, NT-.08), (.062, NT-.04), (.07, NT), (.05, NT+.035), (0, NT+.045)], (RX, NZ))
newel(ZT+.03, 4.2, 1.08)

def build(name):
    V = []; F = []; MI = []; mats = []
    for mk, (v, fc) in BUF[name].items():
        o = len(V); V.extend(v); F.extend([tuple(i+o for i in f) for f in fc]); MI.extend([len(mats)]*len(fc)); mats.append(MT[mk])
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update()
    for m_ in mats: me.materials.append(m_)
    for p, mi in zip(me.polygons, MI): p.material_index = mi
    o = bpy.data.objects.new(name, me); scn.collection.objects.link(o); return o
objs = [build(BODY), build(RAIL)]
for o in objs:
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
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
bpy.ops.export_scene.gltf(filepath=OUT+'stair.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='JPEG', export_jpeg_quality=88); print('GLB', os.path.getsize(OUT+'stair.glb'))
if os.environ.get('NORENDER'): raise SystemExit(0)
# ---- preview set: side wall, back wall, floor, balcony slab
def prop(x0, x1, zg0, zg1, y0, y1, m):
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x0+x1)/2, -(zg0+zg1)/2, (y0+y1)/2)); c = bpy.context.active_object; c.scale = (abs(x1-x0), abs(zg1-zg0), abs(y1-y0)); c.data.materials.append(m)
cream = flat('wall_cream', '#d6ccb6', .9)
prop(X1, X1+.1, -1, 12, 0, 8, cream); prop(0, X1, 1.9, 2.0, 0, 3.88, cream); prop(0, X1, -1, 2.0, 3.88, 4.2, flat('slab', '#6b4226', .6)); prop(0, X1+.1, -1, 12, -.1, 0, flat('floor', '#cdbfa6', .6)); prop(0, X1, -1.1, -1, 4.2, 8, cream)
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#e6e2d8'); bg.inputs['Strength'].default_value = .3
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
G = lambda x, y, zg: (x, -zg, y)
area(G(3, 6.5, 9), G(7.6, 2, 4), 5, 520, (1, .97, .93)); area(G(6, 3, 11), G(7.6, 2, 4), 5, 180, (1, .98, .96)); area(G(4, 7.5, 3), G(7.6, 4.5, 2.5), 4, 180, (1, .97, .93))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = int(os.environ.get('S', '36')); scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.15
for name, typ, loc, tgt, v, res in (('angle', 'PERSP', G(2.6, 1.75, 9.6), G(7.5, 2.3, 3.9), 34, (1000, 800)), ('side', 'ORTHO', G(-10, 2.7, 3.9), G(7.8, 2.7, 3.9), 6.2, (900, 900)), ('front', 'ORTHO', G(7.7, 2.7, 20), G(7.7, 2.7, 3.9), 6.2, (520, 900)), ('detail', 'PERSP', G(5.2, 1.5, 7.3), G(6.95, 1.0, 5.3), 40, (900, 700))):
    cam.type = typ
    if typ == 'ORTHO': cam.ortho_scale = v
    else: cam.lens = v
    co.location = loc; co.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scn.render.resolution_x, scn.render.resolution_y = res; scn.render.filepath = OUT+'stair_'+name+'.png'; bpy.ops.render.render(write_still=True)
