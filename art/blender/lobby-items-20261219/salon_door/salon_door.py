# Salon double door v3 (12/20 02:28 "이 문도 텍스처링해줘"): the reference elevation itself is the texture.
# Same sizes and node names as v2 (frame 3.70 x 3.865, clear opening 2.88 x 3.44, hinge lines x -/+1.44); the modelled glazing bars, glass, push rods and mouldings are gone -
# flat slabs carry the picture, front and back. Blender x = width, -y = front, z = up.
import bpy, math, os
from mathutils import Vector
from PIL import Image, ImageFilter
OUT = '/tmp/sdoor/'
class UpRef:
    """12/20 02:47: reference used 4x upscaled (Real-ESRGAN x4plus); crop boxes stay in original-pixel coordinates"""
    def __init__(s_, path, k): s_.im = Image.open(path).convert('RGB'); s_.k = k
    def crop(s_, b): return s_.im.crop(tuple(int(v*s_.k) for v in b))
REF = UpRef(os.environ.get('REF_UP', '/tmp/up/door_x4.png'), 4)
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
HW, IN, ZL, TOP, D, T = 1.85, 1.44, 3.44, 3.865, .10, .025
PPM = 640                                            # texture pixels per metre
W, H = int(2*HW*PPM), int(TOP*PPM); tx = Image.new('RGB', (W, H))
def put(crop, x0, x1, z0, z1):                       # a piece of the reference, placed by its position on the door (metres)
    a, b = int((x0+HW)*PPM), int((x1+HW)*PPM); c, d = int((TOP-z1)*PPM), int((TOP-z0)*PPM); tx.paste(REF.crop(crop).resize((b-a, d-c), Image.LANCZOS), (a, c))
put((178, 400, 468, 768), -IN, IN, 0, ZL)            # the two leaves: almost true to scale (6% wider)
put((152, 400, 178, 768), -HW, -IN, 0, ZL); put((468, 400, 494, 768), IN, HW, 0, ZL)     # side casings (plain mouldings, widened to the game's casing)
put((152, 336, 494, 372), -HW, HW, ZL, ZL+.355)      # frieze with the SALON plaque, cut to the height available (not squashed)
put((152, 304, 494, 311), -HW, HW, ZL+.355, TOP)     # cornice
tx.save(OUT+'salon_door_photo.png')
img = bpy.data.images.load(OUT+'salon_door_photo.png'); img.pack()
m = bpy.data.materials.new('salon_door_photo'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; t = nt.nodes.new('ShaderNodeTexImage'); t.image = img; nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .45
def obj(name, boxes, ox=0.0):
    V = []; F = []
    for (x0, x1, y0, y1, z0, z1) in boxes:
        o = len(V); V += [(x0-ox, y0, z0), (x1-ox, y0, z0), (x1-ox, y1, z0), (x0-ox, y1, z0), (x0-ox, y0, z1), (x1-ox, y0, z1), (x1-ox, y1, z1), (x0-ox, y1, z1)]
        F += [tuple(i+o for i in f) for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))]
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update(); me.materials.append(m); o = bpy.data.objects.new(name, me); scn.collection.objects.link(o); o.location = (ox, 0, 0)
    ul = me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        n = p.normal
        for li in p.loop_indices:
            co = me.vertices[me.loops[li].vertex_index].co; x = co.x+ox; y = co.y; z = co.z
            if abs(n.y) > .5: u = (x+HW)/(2*HW); u = u if n.y < 0 else 1-u; v = z/TOP          # front: the picture; back: the same picture, not mirrored when seen from behind
            elif abs(n.x) > .5: u = (-HW+.05+(y+D)*.4+HW)/(2*HW); v = z/TOP                     # edges: a strip of plain casing wood
            else: u = (x+HW)/(2*HW); v = (ZL+.02+(y+D)*.1)/TOP                                  # tops and bottoms: the plain band under the frieze
            ul.data[li].uv = (u, v)
    return o
frame = obj('static_salon_frame', [(-HW, -IN, -D, D, 0, ZL), (IN, HW, -D, D, 0, ZL), (-HW, HW, -D, D, ZL, TOP-.07), (-HW-.045, HW+.045, -D-.045, D+.045, TOP-.07, TOP)])
L = obj('door_salon_L', [(-IN, -.003, -T, T, .012, ZL-.005)], -IN); R = obj('door_salon_R', [(.003, IN, -T, T, .012, ZL-.005)], IN)
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
print('REPORT', {o.name: tris(o) for o in (frame, L, R)}, 'total', sum(tris(o) for o in (frame, L, R)), 'texture', tx.size)
bpy.ops.object.select_all(action='DESELECT')
for o in (frame, L, R): o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+'salon_door.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='JPEG', export_jpeg_quality=90); print('GLB', os.path.getsize(OUT+'salon_door.glb'))
if os.environ.get('NORENDER'): raise SystemExit(0)
def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def flat(name, col, rough=.9):
    mm = bpy.data.materials.new(name); mm.use_nodes = True; mm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = rgb(col); mm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = rough; return mm
def prop(x0, x1, y0, y1, z0, z1, mm):
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x0+x1)/2, (y0+y1)/2, (z0+z1)/2)); c = bpy.context.active_object; c.scale = (x1-x0, y1-y0, z1-z0); c.data.materials.append(mm)
cream = flat('wall_cream', '#c9bea6'); prop(-6, -1.83, 0, .06, 0, 5, cream); prop(1.83, 6, 0, .06, 0, 5, cream); prop(-1.83, 1.83, 0, .06, 3.85, 5, cream); prop(-8, 8, -9, 6, -.05, 0, flat('floor', '#cdbfa6', .6))
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#e9e2d2'); bg.inputs['Strength'].default_value = .5
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area((-4.5, -6, 5.5), (0, 0, 2), 5, 700, (1, .98, .95)); area((5, -5, 3), (0, 0, 1.8), 6, 300, (1, .98, .96))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = 24; scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.1
for name, typ, loc, tgt, v, res in (('front', 'ORTHO', (0, -14, 1.95), (0, 0, 1.95), 4.25, (900, 900)), ('angle', 'PERSP', (-3.4, -6.2, 1.65), (0, 0, 1.95), 42, (900, 900))):
    cam.type = typ
    if typ == 'ORTHO': cam.ortho_scale = v
    else: cam.lens = v
    co.location = loc; co.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scn.render.resolution_x, scn.render.resolution_y = res; scn.render.filepath = OUT+'v3_'+name+'.png'; bpy.ops.render.render(write_still=True)
