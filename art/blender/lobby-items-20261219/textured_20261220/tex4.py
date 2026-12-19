# 12/20 03:25: texture the ticket booth, Christmas tree, round sofa and SALLE 1 door with their original reference images (no upscaling).
# WHICH=booth|tree|borne|salle1
import bpy, math, os
from mathutils import Vector
from PIL import Image
W_ = os.environ['WHICH']; OUT = '/tmp/tex4/'; B = '/tmp/arch/art/blender/lobby-items-20261219/'
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def photo(name, path, rough=.5, alpha=False):
    im = bpy.data.images.load(path); im.pack(); m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = im; nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough
    if alpha: r = nt.nodes.new('ShaderNodeMath'); r.operation = 'ROUND'; nt.links.new(t.outputs['Alpha'], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs['Alpha'])
    return m, im.size
def joined(path, keep=None):
    bpy.ops.import_scene.gltf(filepath=path); objs = [o for o in scn.objects if o.type == 'MESH']
    return objs
def project(o, mat, size, pick):
    """replace every material of o by one photo material; UV of each face = pick(normal, co) in image pixels"""
    me = o.data; me.materials.clear(); me.materials.append(mat)
    for p in me.polygons: p.material_index = 0
    if not me.uv_layers: me.uv_layers.new(name='UVMap')
    while len(me.uv_layers) > 1: me.uv_layers.remove(me.uv_layers[-1])
    ul = me.uv_layers[0]; M = o.matrix_world; R = M.to_3x3()
    for p in me.polygons:
        n = (R @ p.normal).normalized()
        for li in p.loop_indices:
            co = M @ me.vertices[me.loops[li].vertex_index].co; px, py = pick(n, co); ul.data[li].uv = (px/size[0], 1-py/size[1])
def bounds(objs):
    v = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]; return [min(a.x for a in v), max(a.x for a in v), min(a.y for a in v), max(a.y for a in v), min(a.z for a in v), max(a.z for a in v)]
def lerp(a, b, t): return a+(b-a)*t

if W_ == 'booth':
    objs = joined('/tmp/booth2/billetterie_v2.glb'); body = [o for o in objs if o.name.startswith('billetterie_body')][0]; glass = [o for o in objs if o.name.startswith('booth_glass')][0]
    import bmesh
    bm = bmesh.new(); bm.from_mesh(body.data); mats = body.data.materials
    dead = [f for f in bm.faces if mats[f.material_index].name.startswith('brass') and f.calc_center_median().z > 2.3]   # the modelled brass letters: the picture carries the sign
    bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(body.data); bm.free(); print('letters removed', len(dead))
    x0, x1, y0, y1, z0, z1 = bounds([body]); mat, size = photo('booth_photo', OUT+'booth_sheet.jpg')
    F, BK, L, R_ = (124, 39, 451, 381), (700, 39, 1027, 379), (142, 474, 416, 812), (738, 474, 1011, 812)   # FRONT, BACK, LEFT (seen from +x), RIGHT (seen from -x)
    def pick(n, c):
        tz = (c.z-z0)/(z1-z0)
        if n.z > .22: return lerp(170, 405, (c.x-x0)/(x1-x0)), lerp(60, 46, (c.y-y0)/(y1-y0))          # roof top: a strip of the dome's own wood
        if n.y > .6: r, t = BK, (x1-c.x)/(x1-x0)
        elif n.y < -.35 or n.z < -.7: r, t = F, (c.x-x0)/(x1-x0)
        elif n.x > 0: r, t = L, (c.y-y0)/(y1-y0)
        else: r, t = R_, (y1-c.y)/(y1-y0)
        return lerp(r[0], r[2], t), lerp(r[3], r[1], tz)
    project(body, mat, size, pick)
    gm = glass.data.materials[0]; gb = gm.node_tree.nodes['Principled BSDF']; gb.inputs['Alpha'].default_value = .08; gb.inputs['Transmission Weight'].default_value = 0.0; gb.inputs['IOR'].default_value = 1.5
    out = [body, glass]; FILE = 'billetterie_v2'
elif W_ == 'tree':
    mat, size = photo('tree_photo', OUT+'tree_sheet.png', .8, True)
    F, BK, L, R_ = (128, 39, 384, 461), (634, 45, 896, 461), (126, 554, 384, 973), (640, 554, 897, 973)
    H = 2.42; Wd = H*(F[2]-F[0])/(F[3]-F[1]); V = []; Fc = []; UV = []
    def card(pts, r, flip=False):
        o = len(V); V.extend(pts); Fc.append((o, o+1, o+2, o+3)); u0, u1 = (r[0], r[2]) if not flip else (r[2], r[0])
        UV.extend([(u0, r[3]), (u1, r[3]), (u1, r[1]), (u0, r[1])])
    e = .0015; w = Wd/2
    card([(-w, -e, 0), (w, -e, 0), (w, -e, H), (-w, -e, H)], F)                 # seen from the front (-y)
    card([(w, e, 0), (-w, e, 0), (-w, e, H), (w, e, H)], BK)                    # seen from the back
    card([(e, -w, 0), (e, w, 0), (e, w, H), (e, -w, H)], L)                     # seen from +x
    card([(-e, w, 0), (-e, -w, 0), (-e, -w, H), (-e, w, H)], R_)                # seen from -x
    me = bpy.data.meshes.new('tree_body'); me.from_pydata(V, [], Fc); me.update(); me.materials.append(mat); ul = me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        for li in p.loop_indices: px, py = UV[me.loops[li].vertex_index]; ul.data[li].uv = (px/size[0], 1-py/size[1])
    o = bpy.data.objects.new('tree_body', me); scn.collection.objects.link(o); out = [o]; FILE = 'xmas_tree_1965'
elif W_ == 'borne':
    objs = joined('/tmp/items/borne.glb')
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); body = bpy.context.active_object; body.name = 'static_borne_sofa'; body.data.name = 'static_borne_sofa'
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    mat, size = photo('borne_photo', OUT+'borne_ref.jpg')
    T = math.radians(30); d = Vector((0, math.cos(T), -math.sin(T))); up = Vector((0, math.sin(T), math.cos(T)))
    x0, x1, y0, y1, z0, z1 = bounds([body]); R = (36, 32, 334, 186)   # the model includes the round rug, so the whole rug is the picture's extent
    def s_of(c, hidden): y = -abs(c.y) if hidden else c.y; return y*up.y+c.z*up.z
    me = body.data; vis = [me.vertices[i].co for p in me.polygons if p.normal.dot(d) < 0 for i in p.vertices]
    smin = min(s_of(c, False) for c in vis); smax = max(s_of(c, False) for c in vis)
    def pick(n, c):
        hid = n.dot(d) > 0
        return lerp(R[0], R[2], (c.x-x0)/(x1-x0)), lerp(R[3], R[1], (s_of(c, hid)-smin)/(smax-smin))
    project(body, mat, size, pick); out = [body]; FILE = 'borne'
elif W_ == 'salle1':
    REF = Image.open('/mnt/user-data/uploads/76bc6fdb-image.png').convert('RGB')
    HW, IN, ZL, TOP = 1.85, 1.44, 3.44, 3.865; PPM = 300; W, H = int(2*HW*PPM), int(TOP*PPM); tx = Image.new('RGB', (W, H))
    def put(crop, a0, a1, z0, z1):
        a, b = int((a0+HW)*PPM), int((a1+HW)*PPM); c, d = int((TOP-z1)*PPM), int((TOP-z0)*PPM); tx.paste(REF.crop(crop).resize((b-a, d-c), Image.LANCZOS), (a, c))
    put((682, 398, 975, 768), -IN, IN, 0, ZL)                                      # leaves
    put((660, 398, 682, 768), -HW, -IN, 0, ZL); put((975, 398, 998, 768), IN, HW, 0, ZL)   # side casings
    put((660, 332, 998, 398), -HW, HW, ZL, TOP-.07)                                # frieze with the SALLE 1 plaque and the head casing
    put((648, 304, 1016, 332), -HW, HW, TOP-.07, TOP)                              # cornice
    tx.save(OUT+'salle1_door_photo.jpg', quality=92); mat, size = photo('salle1_door_photo', OUT+'salle1_door_photo.jpg', .45)
    YF0, YF1, YL0, YL1 = -.225, .24, .023, .20                                     # frame depth; leaves recessed behind it (as in the game's salle1_door.glb)
    def obj(name, boxes, org):
        V = []; Fc = []
        for (x0, x1, y0, y1, z0, z1) in boxes:
            o = len(V); V += [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]
            Fc += [tuple(i+o for i in f) for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))]
        V = [(x-org[0], y-org[1], z) for x, y, z in V]
        me = bpy.data.meshes.new(name); me.from_pydata(V, [], Fc); me.update(); me.materials.append(mat); o = bpy.data.objects.new(name, me); scn.collection.objects.link(o); o.location = (org[0], org[1], 0)
        ul = me.uv_layers.new(name='UVMap')
        for p in me.polygons:
            n = p.normal
            for li in p.loop_indices:
                co = me.vertices[me.loops[li].vertex_index].co; x = co.x+org[0]; z = co.z
                if abs(n.y) > .5: u = (x+HW)/(2*HW); u = u if n.y < 0 else 1-u; v = z/TOP
                elif abs(n.x) > .5: u = (-HW+.05+(co.y+org[1]-YF0)*.3+HW)/(2*HW); v = z/TOP
                else: u = (x+HW)/(2*HW); v = (ZL+.06+(co.y+org[1]-YF0)*.05)/TOP
                ul.data[li].uv = (u, v)
        return o
    fr = obj('static_salle1_frame', [(-HW, -IN, YF0, YF1, 0, ZL), (IN, HW, YF0, YF1, 0, ZL), (-HW, HW, YF0, YF1, ZL, TOP)], (0, 0))
    Lf = obj('door_salle1_L', [(-IN, -.003, YL0, YL1, .014, ZL-.005)], (-IN, .15)); Rf = obj('door_salle1_R', [(.003, IN, YL0, YL1, .014, ZL-.005)], (IN, .15))
    out = [fr, Lf, Rf]; FILE = 'salle1_door'
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
b = bounds(out); print('REPORT', FILE, {o.name: tris(o) for o in out}, 'W %.3f D %.3f H %.3f zmin %.3f' % (b[1]-b[0], b[3]-b[2], b[5]-b[4], b[4]))
bpy.ops.object.select_all(action='DESELECT')
for o in out: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+FILE+'.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='AUTO'); print('GLB', os.path.getsize(OUT+FILE+'.glb'))
for o in list(scn.objects):
    if o not in out: bpy.data.objects.remove(o)
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0)); bpy.context.active_object.data.materials.append(photo('g', OUT+'booth_sheet.jpg')[0]); g = bpy.context.active_object
gm = bpy.data.materials.new('ground'); gm.use_nodes = True; gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = rgb('#eee9dd'); g.data.materials.clear(); g.data.materials.append(gm)
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#eee9dd'); bg.inputs['Strength'].default_value = .9
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
bb = bounds(out); c0 = Vector(((bb[0]+bb[1])/2, (bb[2]+bb[3])/2, (bb[4]+bb[5])/2)); S_ = max(bb[1]-bb[0], bb[3]-bb[2], bb[5]-bb[4])
area(c0+Vector((-.8, -1.4, 1.2))*S_*1.5, c0, S_*1.5, 160*S_*S_, (1, .98, .95)); area(c0+Vector((1.3, -.6, .5))*S_*1.5, c0, S_*1.5, 60*S_*S_, (1, .98, .96)); area(c0+Vector((0, 1.4, .8))*S_*1.5, c0, S_*1.5, 60*S_*S_, (1, .98, .96))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = 24; scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.1
for name, dirv in (('front', Vector((0, -1, 0))), ('angle', Vector((-.55, -1, .38))), ('side', Vector((1, 0, 0))), ('back', Vector((.35, 1, .2)))):
    cam.type = 'ORTHO'; cam.ortho_scale = S_*1.15; co.location = c0+dirv.normalized()*S_*4; co.rotation_euler = (c0-co.location).to_track_quat('-Z', 'Y').to_euler()
    scn.render.resolution_x, scn.render.resolution_y = 640, 640; scn.render.filepath = OUT+FILE+'_'+name+'.png'; bpy.ops.render.render(write_still=True)
