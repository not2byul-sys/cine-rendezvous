"""SALLE 1 door trial — detailed model + baked lighting -> /tmp/door/out/salle1_door.glb
Door-local coords: x right, u up, f front (toward lobby, 0 = lobby wall face). Blender = (x, -f, u)."""
import bpy, math, os, sys, bmesh
from mathutils import Vector

OUT = '/tmp/door/out'; os.makedirs(OUT, exist_ok=True)
TEX = int(os.environ.get('TEX', '2048')); SAMPLES = int(os.environ.get('SAMPLES', '48'))
bpy.ops.wm.read_factory_settings(use_empty=True)
scn = bpy.context.scene
RX90 = (math.radians(90), 0, 0)

def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)

# ---------- materials ----------
def wood(name, dark, light, horizontal=False, rough=0.36):
    """12/20 03:37: Dreamina walnut texture (seamless, 1024 px = 0.6 m) instead of procedural noise; the old dark/light pair now only tints it"""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links; b = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord'); sep = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sep.inputs['Vector'])
    com = N.new('ShaderNodeCombineXYZ'); mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = 1/0.6; mv = N.new('ShaderNodeMath'); mv.operation = 'MULTIPLY'; mv.inputs[1].default_value = 1/0.6
    if horizontal: L.new(sep.outputs['Z'], mu.inputs[0]); L.new(sep.outputs['X'], mv.inputs[0])
    else: L.new(sep.outputs['X'], mu.inputs[0]); L.new(sep.outputs['Z'], mv.inputs[0])
    L.new(mu.outputs[0], com.inputs['X']); L.new(mv.outputs[0], com.inputs['Y'])
    t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load('art/blender/textures/walnut_1024.jpg'); L.new(com.outputs['Vector'], t.inputs['Vector'])
    k = 1.6*(sum(rgb(dark)[:3])+sum(rgb(light)[:3]))/2/(3*.12)                  # darker pairs give a darker tint
    mx = N.new('ShaderNodeMixRGB'); mx.blend_type = 'MULTIPLY'; mx.inputs['Fac'].default_value = 1.0; mx.inputs['Color2'].default_value = (min(1, k*1.05), min(1, k*.82), min(1, k*.68), 1)   # warm reddish walnut like the old door
    L.new(t.outputs['Color'], mx.inputs['Color1']); L.new(mx.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    try: b.inputs['Coat Weight'].default_value = 0.25; b.inputs['Coat Roughness'].default_value = 0.18
    except Exception: pass
    return m

def plain(name, hexc, rough=0.5, metal=0.0, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = rgb(hexc); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = rgb(hexc); b.inputs['Emission Strength'].default_value = emit
    return m

M = dict(
    leaf=wood('leaf', '#4d2412', '#814827'),
    leaf_h=wood('leaf_h', '#4d2412', '#814827', horizontal=True),
    case=wood('case', '#3a1a0e', '#63301b', rough=0.4),
    case_h=wood('case_h', '#3a1a0e', '#63301b', horizontal=True, rough=0.4),
    brass=plain('brass', '#d9b061', rough=0.26, metal=1.0),
    glass=plain('glass', '#241a18', rough=0.08),
    brass_satin=plain('brass_satin', '#b08a45', rough=0.5, metal=1.0),
    enamel=plain('enamel', '#3b2214', rough=0.3),
)
HELP = dict(wall=plain('h_wall', '#efe4cf', 0.9), floor=plain('h_floor', '#e4d8c4', 0.25), dark=plain('h_dark', '#120808', 0.9), wains=plain('h_wains', '#4a2416', 0.5))

# ---------- primitives ----------
PARTS = {'frame': [], 'leafL': [], 'leafR': []}; HELPERS = []
def P(x, u, f): return (x, -f, u)
def _fin(o, name, mat, bevel, group):
    o.name = name; bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    if bevel:
        md = o.modifiers.new('bv', 'BEVEL'); md.width = bevel; md.segments = 2; md.limit_method = 'ANGLE'
        bpy.ops.object.modifier_apply(modifier='bv')
    o.data.materials.append(mat)
    for p in o.data.polygons: p.use_smooth = True
    try:
        bpy.ops.object.shade_auto_smooth(angle=math.radians(40))
    except Exception: pass
    (HELPERS if group is None else PARTS[group]).append(o); return o
def box(group, name, x0, x1, u0, u1, f0, f1, mat, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=P((x0 + x1) / 2, (u0 + u1) / 2, (f0 + f1) / 2))
    o = bpy.context.active_object; o.scale = (abs(x1 - x0), abs(f1 - f0), abs(u1 - u0)); return _fin(o, name, mat, bevel, group)
def cyl(group, name, x, u, f, r, depth, mat, axis='f', bevel=0.0, verts=48):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, vertices=verts, location=P(x, u, f), rotation=RX90 if axis == 'f' else (0, 0, 0))
    return _fin(bpy.context.active_object, name, mat, bevel, group)
def torus(group, name, x, u, f, R, r, mat):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=40, minor_segments=10, location=P(x, u, f), rotation=RX90)
    return _fin(bpy.context.active_object, name, mat, 0, group)
def rect_molding(group, name, x0, x1, u0, u1, f0, w, h, mat, mat_h):
    """raised picture-frame molding (4 strips) on a face at f0."""
    box(group, name + '_l', x0, x0 + w, u0, u1, f0, f0 + h, mat, 0.006)
    box(group, name + '_r', x1 - w, x1, u0, u1, f0, f0 + h, mat, 0.006)
    box(group, name + '_b', x0 + w, x1 - w, u0, u0 + w, f0, f0 + h, mat_h, 0.006)
    box(group, name + '_t', x0 + w, x1 - w, u1 - w, u1, f0, f0 + h, mat_h, 0.006)

# ---------- FRAME (Figma 38:82: plain stepped casing, small sign plate on the wall above) ----------
JB = -.097   # casing back face: just in front of the leaf face (-.10) -> no intersection with the sliding leaves
for s_, tag in ((-1, 'L'), (1, 'R')):
    a_, b_ = (1.44, 1.80) if s_ > 0 else (-1.80, -1.44)
    inner, outer = (a_, b_) if s_ > 0 else (b_, a_)
    ja, jb = (a_ + .02, b_) if s_ > 0 else (a_, b_ - .02)
    box('frame', 'jamb' + tag, ja, jb, 0, 3.22, JB, .16, M['case'], .010)
    bb0, bb1 = (b_ - .11, b_ + .035) if s_ > 0 else (a_ - .035, a_ + .11)
    box('frame', 'backband' + tag, bb0, bb1, 0, 3.22, JB, .205, M['case'], .012)
    ib0, ib1 = (a_ - .012, a_ + .035) if s_ > 0 else (b_ - .035, b_ + .012)
    box('frame', 'bead' + tag, ib0, ib1, 0, 3.22, JB, .178, M['case'], .008)
    box('frame', 'plinth' + tag, a_ - (.016 if s_ > 0 else .05), b_ + (.05 if s_ > 0 else .016), 0, .26, JB, .225, M['case'], .012)
box('frame', 'head', -1.80, 1.80, 3.22, 3.54, JB, .16, M['case_h'], .010)
box('frame', 'headband', -1.835, 1.835, 3.43, 3.575, JB, .205, M['case_h'], .012)
box('frame', 'headbead', -1.44, 1.44, 3.212, 3.255, JB, .178, M['case_h'], .008)
box('frame', 'threshold', -1.44, 1.44, 0, .012, -.24, .03, M['brass_satin'], .003)
# sign plate on the wall above the casing
SU0, SU1 = 3.615, 3.865
box('frame', 'signframe', -.74, .74, SU0, SU1, 0, .034, M['brass'], .008)
box('frame', 'signplate', -.705, .705, SU0 + .035, SU1 - .035, 0, .040, M['enamel'], .004)
font = None
for fp in ('/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'):
    if os.path.exists(fp): font = bpy.data.fonts.load(fp); break
bpy.ops.object.text_add(location=(0, 0, 0)); t = bpy.context.active_object
t.data.body = 'SALLE 1'; t.data.align_x = 'CENTER'; t.data.align_y = 'CENTER'; t.data.size = 0.135; t.data.extrude = 0.003; t.data.resolution_u = 3; t.data.space_character = 1.2
if font: t.data.font = font
bpy.ops.object.convert(target='MESH'); t = bpy.context.active_object
t.rotation_euler = RX90; t.location = P(0, (SU0 + SU1) / 2, .0435); bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
t.data.materials.append(M['brass']); t.name = 'signtext'; PARTS['frame'].append(t)

# ---------- LEAVES (flat slab, dark glass porthole, slim pulls, brass kick plate) ----------
def leaf(group, x0, x1, meet):
    """12/20 03:54: the leaf face (wood, round window, kick plate) is the elevation photo; only the brass pulls stay modelled"""
    a_, b_ = min(x0, x1), max(x0, x1); F = -.10; cx = (a_ + b_) / 2
    box(group, 'slab', a_, b_, .014, 3.44, -.20, F, M['leaf_photo'], .004)
    hx = meet - .10 if meet > cx else meet + .10
    cyl(group, 'pull', hx, 1.55, F + .062, .015, .56, M['brass'], axis='u', bevel=.005, verts=16)
    for hu in (1.35, 1.75):
        cyl(group, 'standoff', hx, hu, F + .034, .010, .056, M['brass'], verts=12)
        cyl(group, 'rose', hx, hu, F + .010, .026, .006, M['brass'], bevel=.002, verts=16)
def photo_mat():
    m = bpy.data.materials.new('leaf_photo'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links; b = N['Principled BSDF']
    g = N.new('ShaderNodeNewGeometry'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], sp.inputs['Vector'])
    mu = N.new('ShaderNodeMapRange'); mu.inputs['From Min'].default_value = -1.44; mu.inputs['From Max'].default_value = 1.44; L.new(sp.outputs['X'], mu.inputs['Value'])
    mv = N.new('ShaderNodeMapRange'); mv.inputs['From Min'].default_value = .014; mv.inputs['From Max'].default_value = 3.44; L.new(sp.outputs['Z'], mv.inputs['Value'])
    cb = N.new('ShaderNodeCombineXYZ'); L.new(mu.outputs['Result'], cb.inputs['X']); L.new(mv.outputs['Result'], cb.inputs['Y'])
    t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load('art/blender/textures/salle1_leaves_photo.png'); t.extension = 'EXTEND'; L.new(cb.outputs['Vector'], t.inputs['Vector']); L.new(t.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .4; return m
M['leaf_photo'] = photo_mat()
leaf('leafL', -1.44, -.003, -.003)
leaf('leafR', .003, 1.44, .003)

# ---------- join groups, set origins ----------
def join(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.active_object; o.name = name; return o
OBJ = {k: join(v, k) for k, v in PARTS.items()}
def set_origin(o, loc):
    scn.cursor.location = loc; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
set_origin(OBJ['frame'], P(0, 0, 0)); set_origin(OBJ['leafL'], P(-1.44, 0, -.15)); set_origin(OBJ['leafR'], P(1.44, 0, -.15))

# drop faces that can never be seen (backs / faces buried against the wall) to save texture space
for k, o in OBJ.items():
    bm = bmesh.new(); bm.from_mesh(o.data); kill = []
    for fc in bm.faces:
        c = o.matrix_world @ fc.calc_center_median(); n = fc.normal
        f = -c.y
        if n.y > 0.95 and ((k != 'frame' and f < -.195) or (k == 'frame' and f < -.09)): kill.append(fc)
        elif n.z < -0.95 and c.z < .002: kill.append(fc)
    bmesh.ops.delete(bm, geom=kill, context='FACES'); bm.to_mesh(o.data); bm.free()

# ---------- bake helpers (not exported): wall, wainscot, floor, dark hall ----------
for s in (-1, 1):
    a, b = (1.76, 6.0) if s > 0 else (-6.0, -1.76)
    box(None, 'h_wall', a, b, .95, 3.88, -1, 0, HELP['wall']); box(None, 'h_wains', a, b, 0, .95, -1, .02, HELP['wains'])
box(None, 'h_top', -6, 6, 3.88, 4.2, -1, .06, HELP['wains']); box(None, 'h_lintel', -1.76, 1.76, 3.5, 3.88, -1, 0, HELP['wall'])
box(None, 'h_floor', -7, 7, -.2, 0, -1.5, 9, HELP['floor'])
box(None, 'h_hall', -1.6, 1.6, 0, 3.2, -2.5, -.26, HELP['dark'])

# ---------- lights / world ----------
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (1.0, .95, .88, 1); bg.inputs['Strength'].default_value = .46
def area(name, loc, target, size, power, color):
    d = bpy.data.lights.new(name, 'AREA'); d.size = size; d.energy = power; d.color = color
    o = bpy.data.objects.new(name, d); scn.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
area('key', P(-1.0, 5.6, 7.0), P(0, 1.9, 0), 7.0, 420, (1, .94, .84))
area('fill', P(3.5, 2.4, 5.0), P(0, 1.6, 0), 5.0, 220, (1, .97, .92))
area('fill2', P(-3.5, 2.0, 5.0), P(0, 1.4, 0), 5.0, 170, (1, .97, .92))
for sx in (-2.4, 2.4):
    d = bpy.data.lights.new('sconce', 'POINT'); d.energy = 26; d.color = (1, .74, .46); d.shadow_soft_size = .12
    o = bpy.data.objects.new('sconce', d); scn.collection.objects.link(o); o.location = P(sx, 2.66, .30)

# ---------- render settings ----------
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = SAMPLES; scn.cycles.use_denoising = True
scn.cycles.max_bounces = 5; scn.render.threads_mode = 'AUTO'
scn.view_settings.view_transform = 'Standard'; scn.view_settings.look = 'None'

if os.environ.get('PREVIEW'):
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); scn.collection.objects.link(cam); scn.camera = cam
    cam.data.lens = 38; cam.location = P(1.5, 2.9, 5.6); cam.rotation_euler = (Vector(P(0, 1.85, 0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scn.render.resolution_x = 900; scn.render.resolution_y = 900; scn.render.filepath = OUT + '/preview.png'
    bpy.ops.render.render(write_still=True); print('PREVIEW done')

# ---------- UV + bake ----------
objs = list(OBJ.values())
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
bpy.context.view_layer.objects.active = objs[0]
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.0, area_weight=0.0, correct_aspect=True, scale_to_bounds=False)
bpy.ops.uv.select_all(action='SELECT')
try: bpy.ops.uv.pack_islands(rotate=True, margin=0.0016)
except Exception as e: print('pack', e)
bpy.ops.object.mode_set(mode='OBJECT')
img = bpy.data.images.new('door_bake', TEX, TEX, alpha=False); img.colorspace_settings.name = 'sRGB'
for m in M.values():
    n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; n.name = 'BAKE'; m.node_tree.nodes.active = n
    for x in m.node_tree.nodes: x.select = False
    n.select = True; m.node_tree.nodes.active = n
scn.render.bake.margin = 8; scn.render.bake.use_clear = True
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
bpy.context.view_layer.objects.active = objs[0]
bpy.ops.object.bake(type='COMBINED')
img.filepath_raw = OUT + '/door_bake.png'; img.file_format = 'PNG'; img.save()
print('BAKE done')

# ---------- swap to one baked material and export ----------
bm_ = bpy.data.materials.new('door65_baked'); bm_.use_nodes = True
b = bm_.node_tree.nodes['Principled BSDF']; tn = bm_.node_tree.nodes.new('ShaderNodeTexImage'); tn.image = img
bm_.node_tree.links.new(tn.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 1.0
for o in objs:
    o.data.materials.clear(); o.data.materials.append(bm_)
for o in objs: o.name = {'frame': 'static_salle1_frame', 'leafL': 'door_salle1_L', 'leafR': 'door_salle1_R'}.get(o.name, o.name)   # names the game and the model check expect
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
tris = sum(len(p.vertices) - 2 for o in objs for p in o.data.polygons)
bpy.ops.export_scene.gltf(filepath=OUT + '/salle1_door.glb', export_format='GLB', use_selection=True, export_image_format='JPEG', export_jpeg_quality=86, export_apply=True, export_yup=True)
print('EXPORT done tris', tris, os.path.getsize(OUT + '/salle1_door.glb'))
