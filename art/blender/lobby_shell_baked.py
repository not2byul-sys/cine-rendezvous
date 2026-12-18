"""Lobby shell (walls + floor border) per Figma 38:82 front/rear views -> /tmp/door/out/lobby_shell.glb
Game coords (x, y up, z); Blender = (x, -z, y). Inner wall faces: west x=-8.8, east x=+8.8, entrance z=19.85, back (under mezzanine) z=2.0.
Each wall is one object with its own baked texture: colour x soft contact shading under a neutral white sky (no lamps), so the game's own lighting sets the mood."""
import bpy, math, os, bmesh
from mathutils import Vector
OUT = '/tmp/door/out'; os.makedirs(OUT, exist_ok=True)
TEX = int(os.environ.get('TEX', '2048')); SAMPLES = int(os.environ.get('SAMPLES', '20')); ONLY = os.environ.get('ONLY')
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)
def P(x, y, z): return (x, -z, y)

def nmat(name, c1, c2, scale=(6, 6, 6), noise=4.0, rough=0.7, bump=0.05, emit=0.0, brick=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links; b = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = scale; L.new(tc.outputs['Object'], mp.inputs['Vector'])
    n1 = N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = noise; n1.inputs['Detail'].default_value = 8; n1.inputs['Roughness'].default_value = 0.6; n1.inputs['Distortion'].default_value = 0.8
    L.new(mp.outputs['Vector'], n1.inputs['Vector'])
    cr = N.new('ShaderNodeValToRGB'); e = cr.color_ramp.elements; e[0].position = 0.35; e[0].color = rgb(c1); e[1].position = 0.8; e[1].color = rgb(c2)
    L.new(n1.outputs['Fac'], cr.inputs['Fac']); col = cr.outputs['Color']
    if brick:  # faint ashlar joints for stone
        bt = N.new('ShaderNodeTexBrick'); bt.inputs['Scale'].default_value = 1.0; bt.inputs['Mortar Size'].default_value = 0.006; bt.inputs['Brick Width'].default_value = brick[0]; bt.inputs['Row Height'].default_value = brick[1]
        bt.inputs['Color1'].default_value = (1, 1, 1, 1); bt.inputs['Color2'].default_value = (.96, .96, .96, 1); bt.inputs['Mortar'].default_value = (.72, .70, .66, 1)
        tc2 = N.new('ShaderNodeTexCoord'); mp2 = N.new('ShaderNodeMapping'); mp2.inputs['Rotation'].default_value = brick[2]; L.new(tc2.outputs['Object'], mp2.inputs['Vector']); L.new(mp2.outputs['Vector'], bt.inputs['Vector'])
        mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1.0
        L.new(col, mx.inputs[6]); L.new(bt.outputs['Color'], mx.inputs[7]); col = mx.outputs[2]
    L.new(col, b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = 0.004; L.new(n1.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs['Normal'], b.inputs['Normal'])
    if emit: b.inputs['Emission Color'].default_value = rgb(c2); b.inputs['Emission Strength'].default_value = emit
    return m
M = dict(
    plaster=nmat('plaster', '#cdb595', '#dcc6a6', noise=2.2, rough=0.9, bump=0.03),
    stone=nmat('stone', '#c4aa86', '#d6be9a', noise=3.0, rough=0.85, bump=0.06, brick=(1.25, 0.46, (math.radians(90), 0, 0))),
    wood_v=nmat('wood_v', '#4a2314', '#74391f', scale=(13, 13, 0.8), noise=3.2, rough=0.4, bump=0.1),
    wood_h=nmat('wood_h', '#4a2314', '#74391f', scale=(0.8, 0.8, 13), noise=3.2, rough=0.4, bump=0.1),
    wood_x=nmat('wood_x', '#4a2314', '#74391f', scale=(0.8, 13, 13), noise=3.2, rough=0.4, bump=0.1),
    iron=nmat('iron', '#1b1614', '#262019', rough=0.5, bump=0.0),
    brass=nmat('brass', '#b08a45', '#caa45a', rough=0.45, bump=0.0),
    white=nmat('white', '#e6e1d6', '#f1ede4', rough=0.6, bump=0.0),
    photo=nmat('photo', '#5a4a3c', '#b3a089', scale=(3, 3, 3), noise=1.6, rough=0.6, bump=0.0),
    shade=nmat('shade', '#f3d9a8', '#ffe9c0', rough=0.6, bump=0.0, emit=1.6),
    band=nmat('band', '#b79a78', '#c6aa88', noise=3.0, rough=0.5, bump=0.0),
)
PARTS = {'west': [], 'east': [], 'entrance': [], 'back': []}; GLASS = []; CUR = ['west']
def fin(o, mat, bevel=0.0, group=None):
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    if bevel:
        md = o.modifiers.new('bv', 'BEVEL'); md.width = bevel; md.segments = 2; md.limit_method = 'ANGLE'; bpy.ops.object.modifier_apply(modifier='bv')
    o.data.materials.append(mat)
    (GLASS if group == 'glass' else PARTS[group or CUR[0]]).append(o); return o
def box(x0, x1, y0, y1, z0, z1, mat, bevel=0.0, group=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); o = bpy.context.active_object
    o.scale = (abs(x1 - x0), abs(z1 - z0), abs(y1 - y0)); return fin(o, mat, bevel, group)

# ---------------- side walls ----------------
ZP = [2.25, 6.65, 11.05, 15.45, 19.6]; TOPY = 8.5
def side(s):
    """s=-1 west (windows in the two bays nearest the back), s=+1 east."""
    CUR[0] = 'west' if s < 0 else 'east'; X = s * 8.8
    def w(d0, d1, y0, y1, z0, z1, mat, bevel=0.0, group=None):  # d = depth from the wall face into the room
        return box(X - s * d0, X - s * d1, y0, y1, z0, z1, mat, bevel, group)
    w(-.02, .02, 0, TOPY, 2.0, 19.85, M['plaster'])                       # plaster field
    w(.02, .07, 0, 1.2, 2.0, 19.85, M['wood_v'])                          # wainscot backing
    w(.02, .13, 0, .2, 2.0, 19.85, M['wood_h'], .012)                     # skirting
    w(.02, .12, 1.2, 1.3, 2.0, 19.85, M['wood_h'], .014)                  # chair rail
    w(.02, .10, 8.2, TOPY, 2.0, 19.85, M['plaster'], .02)                 # frieze under the cornice
    for z in ZP:                                                          # pilasters, floor to cornice
        w(.02, .17, .5, 7.9, z - .26, z + .26, M['wood_v'], .014)
        w(.02, .21, 0, .5, z - .32, z + .32, M['wood_v'], .016)
        w(.17, .185, .7, 7.7, z - .14, z + .14, M['wood_v'], .008)
        for k, (y0, y1, e) in enumerate(((7.9, 8.0, .30), (8.0, 8.12, .34), (8.12, 8.2, .38))): w(.02, .17 + .03 * (k + 1), y0, y1, z - e, z + e, M['wood_h'], .01)
    for i in range(4):
        z0, z1 = ZP[i] + .32, ZP[i + 1] - .32; zc = (z0 + z1) / 2; wd = z1 - z0
        for a, b_ in ((z0 + .15, zc - .08), (zc + .08, z1 - .15)):       # wainscot raised panels
            w(.07, .085, .32, 1.08, a, b_, M['wood_v'], .01)
        if s < 0 and i < 2:                                               # window bay: 2 columns x 2 rows + wood spandrel
            w(.02, .09, 1.3, 7.2, z0 + .1, z1 - .1, M['wood_v'], .01)
            w(.09, .105, 3.5, 4.25, z0 + .3, z1 - .3, M['wood_v'], .01)
            for c in (zc - .95, zc + .95):
                for (y0, y1) in ((1.45, 3.35), (4.45, 6.75)):
                    w(.085, .095, y0, y1, c - .62, c + .62, M['white'], group='glass')
                    for (a, b_, p, q) in ((c - .72, c - .62, y0 - .1, y1 + .1), (c + .62, c + .72, y0 - .1, y1 + .1), (c - .72, c + .72, y0 - .1, y0), (c - .72, c + .72, y1, y1 + .1)):
                        w(.09, .16, p, q, a, b_, M['white'], .008)
                    w(.09, .13, y0, y1, c - .025, c + .025, M['white']); w(.09, .13, (y0 + y1) / 2 - .02, (y0 + y1) / 2 + .02, c - .62, c + .62, M['white'])
                    w(.09, .2, y0 - .16, y0 - .1, c - .8, c + .8, M['wood_h'], .01)
                # iron balconette on the upper row
                w(.2, .23, 5.25, 5.29, c - .7, c + .7, M['iron']); w(.2, .23, 4.5, 4.54, c - .7, c + .7, M['iron'])
                for k in range(8): w(.205, .225, 4.5, 5.27, c - .7 + k * .2 - .01, c - .7 + k * .2 + .01, M['iron'])
        else:                                                             # plaster bay: relief frame, pictures, sconces
            for (a, b_, p, q) in ((z0 + .25, z0 + .31, 1.7, 7.6), (z1 - .31, z1 - .25, 1.7, 7.6), (z0 + .25, z1 - .25, 1.7, 1.76), (z0 + .25, z1 - .25, 7.54, 7.6)):
                w(.02, .04, p, q, a, b_, M['plaster'], .008)
            for c in (zc - .75, zc + .75):
                w(.02, .06, 2.0, 3.0, c - .4, c + .4, M['wood_v'], .012); w(.06, .066, 2.07, 2.93, c - .33, c + .33, M['photo'])
            for c in (z0 + .35, z1 - .35) if i % 2 == 0 else (zc,):
                w(.02, .035, 2.95, 3.25, c - .06, c + .06, M['brass'], .006); w(.035, .16, 3.12, 3.15, c - .012, c + .012, M['brass'])
                w(.1, .22, 3.15, 3.32, c - .07, c + .07, M['shade'], .02)
    if s > 0:                                                             # radiator near the entrance (Figma rear view)
        for k in range(9): w(.06, .2, .12, .88, 17.0 + k * .11, 17.08 + k * .11, M['white'], .012)
        w(.06, .2, .88, .93, 16.96, 18.0, M['white'], .01)
side(-1); side(1)

# ---------------- back wall under the mezzanine (z = 2.0, facing +z) ----------------
CUR[0] = 'back'
for (x0, x1) in ((1.85, 6.84), (-3.0, -1.85)):
    box(x0, x1, 0, 3.88, 1.98, 2.02, M['plaster']); box(x0, x1, 0, 1.2, 2.02, 2.07, M['wood_h']); box(x0, x1, 0, .2, 2.02, 2.13, M['wood_h'], .012); box(x0, x1, 1.2, 1.3, 2.02, 2.12, M['wood_h'], .014)
    n = max(1, round((x1 - x0) / 1.3)); wd = (x1 - x0) / n
    for k in range(n): box(x0 + k * wd + .12, x0 + (k + 1) * wd - .12, .32, 1.08, 2.07, 2.085, M['wood_h'], .01)

# ---------------- entrance wall (z = 19.85, facing -z): stone, three arches ----------------
CUR[0] = 'entrance'; Z0 = 19.85
def e(x0, x1, y0, y1, d0, d1, mat, bevel=0.0, group=None): return box(x0, x1, y0, y1, Z0 - d1, Z0 - d0, mat, bevel, group)
wall = e(-8.8, 8.8, 0, TOPY, -.3, 0, M['stone'])
ARCH = [(0.0, 2.25, 0.0, 3.3), (-5.55, 1.6, 0.9, 3.9), (5.55, 1.6, 0.9, 3.9)]   # centre x, half width, sill y, spring y
for (cx, r, sill, spr) in ARCH:                                                  # cut the openings (box + half cylinder)
    cut = []
    bpy.ops.mesh.primitive_cube_add(size=1, location=P(cx, (sill + spr) / 2, Z0 + .15)); o = bpy.context.active_object; o.scale = (2 * r, 1.2, spr - sill); cut.append(o)
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=1.2, vertices=48, location=P(cx, spr, Z0 + .15), rotation=(math.radians(90), 0, 0)); cut.append(bpy.context.active_object)
    for c in cut:
        bpy.context.view_layer.objects.active = wall; md = wall.modifiers.new('b', 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.object = c; md.solver = 'EXACT'; bpy.ops.object.modifier_apply(modifier='b')
        bpy.data.objects.remove(c, do_unlink=True)
def arc_bar(cx, spr, r, a0, a1, wid, d0, d1, mat, n=20):                          # curved trim made of short segments
    for k in range(n):
        a = math.radians(a0 + (a1 - a0) * (k + .5) / n); seg = math.radians(a1 - a0) / n * r * 1.08
        bpy.ops.mesh.primitive_cube_add(size=1, location=P(cx + r * math.cos(a), spr + r * math.sin(a), Z0 - (d0 + d1) / 2)); o = bpy.context.active_object
        o.scale = (seg, abs(d1 - d0), wid); o.rotation_euler = (0, -(a - math.pi / 2), 0); fin(o, mat)
e(-8.8, 8.8, 0, .9, 0, .1, M['stone'], .02)                                       # plinth course (the openings are re-cut by the pilaster rhythm below)
for (cx, r, sill, spr) in ARCH:
    arc_bar(cx, spr, r + .16, 0, 180, .32, 0, .09, M['stone'], 24)                # archivolt
    for sx in (-1, 1): e(cx + sx * (r + .0), cx + sx * (r + .32), sill, spr, 0, .09, M['stone'], .012)   # jamb trim
    e(cx - .16, cx + .16, spr + r + .0, spr + r + .42, 0, .13, M['stone'], .02)   # keystone
    if sill > 0: e(cx - r - .32, cx + r + .32, sill - .12, sill, 0, .16, M['stone'], .015)
for px in (-8.45, -3.55, 3.55, 8.45):                                             # stone pilasters between the arches
    e(px - .36, px + .36, .9, 6.3, 0, .16, M['stone'], .016); e(px - .42, px + .42, 0, .9, 0, .22, M['stone'], .02)
    for k, (y0, y1, ex) in enumerate(((6.3, 6.42, .40), (6.42, 6.56, .44), (6.56, 6.64, .48))): e(px - ex, px + ex, y0, y1, 0, .16 + .03 * (k + 1), M['stone'], .01)
for k, (y0, y1, d) in enumerate(((6.64, 6.9, .1), (6.9, 7.05, .16), (7.05, 7.14, .22))): e(-8.8, 8.8, y0, y1, 0, d, M['stone'], .012)   # entablature
# the plinth course crossed the centre doorway: remove that part by covering nothing -> cut it out instead
bpy.ops.object.select_all(action='DESELECT')
pl = [o for o in PARTS['entrance'] if abs(o.dimensions.x - 17.6) < .01 and abs(o.dimensions.z - .9) < .05][0]
bpy.ops.mesh.primitive_cube_add(size=1, location=P(0, .45, Z0)); c = bpy.context.active_object; c.scale = (4.5, 1.0, 1.0)
bpy.context.view_layer.objects.active = pl; md = pl.modifiers.new('b', 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.object = c; md.solver = 'EXACT'; bpy.ops.object.modifier_apply(modifier='b'); bpy.data.objects.remove(c, do_unlink=True)
# window and door joinery inside the arches (set back in the wall thickness)
for (cx, r, sill, spr) in ARCH:
    centre = (sill == 0); fm = M['wood_v'] if centre else M['iron']; fh = M['wood_h'] if centre else M['iron']; t = .07 if centre else .045; dz0, dz1 = -.17, -.11
    e(cx - r, cx + r, sill, spr + r, -.16, -.15, M['white'], group='glass')
    arc_bar(cx, spr, r - t / 2, 0, 180, t, dz0, dz1, fh, 22)
    for sx in (-1, 1): e(cx + sx * r - (t if sx > 0 else 0), cx + sx * r + (0 if sx > 0 else t), sill, spr, dz0, dz1, fm)
    e(cx - r, cx + r, spr - t / 2, spr + t / 2, dz0, dz1, fh)
    if centre:
        e(cx - r, cx + r, sill, .04, dz0, dz1, M['brass'])
        for k in range(1, 4): e(cx - r + 2 * r * k / 4 - .05, cx - r + 2 * r * k / 4 + .05, 0, spr, dz0, dz1, fm)        # 4 door leaves
        for k in range(4):
            x0 = cx - r + 2 * r * k / 4 + .05; x1 = cx - r + 2 * r * (k + 1) / 4 - .05
            e(x0, x1, 0, .5, dz0, dz1, fh); e(x0, x1, 3.1, spr, dz0, dz1, fh); e(x0, x0 + .09, .5, 3.1, dz0, dz1, fm); e(x1 - .09, x1, .5, 3.1, dz0, dz1, fm)
            e(x0 + .09, x1 - .09, 1.75, 1.81, dz0, dz1, fh)
        for hx in (-.14, .14): e(hx - .015, hx + .015, 1.2, 1.75, .0 - .1, .0 - .06, M['brass'], .006)
        for ang in (30, 60, 90, 120, 150):                                                                              # fanlight spokes
            a = math.radians(ang); L = r - .05
            bpy.ops.mesh.primitive_cube_add(size=1, location=P(cx + L / 2 * math.cos(a), spr + L / 2 * math.sin(a), Z0 + .14)); o = bpy.context.active_object
            o.scale = (L, .06, .045); o.rotation_euler = (0, -a, 0); fin(o, fh)
        arc_bar(cx, spr, r * .5, 0, 180, .045, dz0, dz1, fh, 14)
    else:
        for k in range(1, 4):
            x = cx - r + 2 * r * k / 4; h = spr + math.sqrt(max(0, r * r - (x - cx) ** 2)); e(x - t / 2, x + t / 2, sill, h, dz0, dz1, fm)
        for yy in (sill + 1.0, sill + 2.0, spr + .75):
            hw = r if yy <= spr else math.sqrt(max(0, r * r - (yy - spr) ** 2)); e(cx - hw, cx + hw, yy - t / 2, yy + t / 2, dz0, dz1, fh)
# floor border band (Figma: a darker line running inside the walls)
for (x0, x1, z0, z1) in ((-7.6, 7.6, 18.45, 18.7), (-7.6, 7.6, 3.3, 3.55), (-7.6, -7.35, 3.3, 18.7), (7.35, 7.6, 3.3, 18.7)):
    box(x0, x1, .001, .006, z0, z1, M['band'], group='entrance')

# ---------------- join, cull hidden faces, bake each wall into its own texture ----------------
def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.active_object; o.name = name
    for p in o.data.polygons: p.use_smooth = False
    return o
OBJ = {k: join(v, 'static_shell_' + k) for k, v in PARTS.items()}; GL = join(GLASS, 'static_glass_shell')
NRM = {'west': Vector((-1, 0, 0)), 'east': Vector((1, 0, 0)), 'entrance': Vector((0, -1, 0)), 'back': Vector((0, 1, 0))}   # blender-space direction INTO the wall
for k, o in OBJ.items():
    bm = bmesh.new(); bm.from_mesh(o.data); kill = [f for f in bm.faces if f.normal.dot(NRM[k]) > .95 or (f.normal.z < -.95 and f.calc_center_median().z < .0005)]
    bmesh.ops.delete(bm, geom=kill, context='FACES'); bm.to_mesh(o.data); bm.free()
w_ = bpy.data.worlds.new('w'); scn.world = w_; w_.light_settings.distance = 0.55   # contact shading only: short-range occlusion, no directional light
import numpy as np
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = SAMPLES; scn.cycles.use_denoising = True; scn.cycles.max_bounces = 3
scn.view_settings.view_transform = 'Standard'; scn.render.bake.margin = 6
mats = list(M.values()); stats = {}
for k, o in OBJ.items():
    if ONLY and k != ONLY: continue
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.0)
    bpy.ops.uv.select_all(action='SELECT')
    try: bpy.ops.uv.pack_islands(rotate=True, margin=0.0012)
    except Exception as ex: print('pack', ex)
    bpy.ops.object.mode_set(mode='OBJECT')
    sz = TEX if k != 'back' else TEX // 2
    img = bpy.data.images.new('bake_' + k, sz, sz, alpha=False); ao = bpy.data.images.new('ao_' + k, sz, sz, alpha=False)
    def target(im):
        for m in mats:
            n = m.node_tree.nodes.get('BAKE') or m.node_tree.nodes.new('ShaderNodeTexImage'); n.name = 'BAKE'; n.image = im
            for x in m.node_tree.nodes: x.select = False
            n.select = True; m.node_tree.nodes.active = n
    target(img); bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'})
    target(ao); bpy.ops.object.bake(type='AO')
    c = np.array(img.pixels[:], dtype=np.float32).reshape(-1, 4); a_ = np.array(ao.pixels[:], dtype=np.float32).reshape(-1, 4)
    c[:, :3] *= (0.42 + 0.58 * np.clip(a_[:, :1], 0, 1)); img.pixels = c.ravel().tolist()
    img.filepath_raw = OUT + '/shell_' + k + '.png'; img.file_format = 'PNG'; img.save()
    bm_ = bpy.data.materials.new('shell_' + k); bm_.use_nodes = True; tn = bm_.node_tree.nodes.new('ShaderNodeTexImage'); tn.image = img
    bm_.node_tree.links.new(tn.outputs['Color'], bm_.node_tree.nodes['Principled BSDF'].inputs['Base Color']); o['bakemat'] = bm_.name
    stats[k] = sum(len(p.vertices) - 2 for p in o.data.polygons); print('BAKED', k, stats[k])
for k, o in OBJ.items():
    if o.get('bakemat'): o.data.materials.clear(); o.data.materials.append(bpy.data.materials[o['bakemat']])
gm = bpy.data.materials.new('shell_glass'); gm.use_nodes = True; gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = rgb('#aeb9c2'); GL.data.materials.clear(); GL.data.materials.append(gm)
bpy.ops.object.select_all(action='DESELECT')
for o in list(OBJ.values()) + [GL]:
    if o is GL or o.get('bakemat'): o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT + '/lobby_shell.glb', export_format='GLB', use_selection=True, export_image_format='JPEG', export_jpeg_quality=86, export_apply=True, export_yup=True)
print('EXPORT done', stats, os.path.getsize(OUT + '/lobby_shell.glb'))
