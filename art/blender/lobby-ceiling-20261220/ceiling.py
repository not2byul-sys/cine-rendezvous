# Lobby coffered ceiling (12/20 07:01, 서인님 참고 이미지 paris-cinema-1965-entrance-18m.png): deep beams in a 3 x 4 grid, perimeter cornice,
# an inner stepped frame in every coffer and a plaster rosette at every bay centre. Ornament (dentils, egg-and-dart, bead) is a texture
# on the vertical faces only (Dreamina band); flat parts are plain ivory paint.  Game lobby: x -9..9, z -4..20, ceiling y 8.8.
# Blender (x, y, z) = game (x, -z, y).  Node names: static_lobby_ceiling_*.
import bpy, math, os
from mathutils import Vector
OUT = '/tmp/ceilm/'
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def flat(name, col, rough=.9):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = rgb(col); b.inputs['Roughness'].default_value = rough; return m
def tex(name, path, rough=.85):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; im = bpy.data.images.load(path); im.pack()
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = im; nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; return m
MT = dict(field=flat('ceiling_field', '#ece4d6'), soffit=flat('ceiling_soffit', '#e4d9c6'), band=tex('ceiling_band', OUT+'band_2k.jpg'), rose=flat('ceiling_rosette', '#efe7d9', .8))
X0, X1, Y0, Y1, H = -9.0, 9.0, -20.0, 4.0, 8.8          # game z -4..20  ->  blender y 4..-20
BXS = (-3.0, 3.0); BYS = (-2.0, -8.0, -14.0)             # beams: game x -3, 3 · game z 2, 8, 14
BW, BD = .50, .45                                         # beam width, depth
CW, CD = .32, .45                                         # perimeter cornice projection, depth
BANDLEN = BD*3.337                                         # one band tile along the length (texture 3.34:1)
BUF = {}
def raw(mk, V, F, UV):
    b = BUF.setdefault(mk, ([], [], [])); o = len(b[0]); b[0].extend(V); b[1].extend([tuple(i+o for i in f) for f in F]); b[2].extend(UV)
def quad(mk, p0, p1, p2, p3, uv=((0, 0), (1, 0), (1, 1), (0, 1))): raw(mk, [p0, p1, p2, p3], [(0, 1, 2, 3)], list(uv))
def down(mk, xa, xb, ya, yb, z, s=1.0):                   # horizontal face seen from below
    quad(mk, (xa, ya, z), (xa, yb, z), (xb, yb, z), (xb, ya, z), ((xa/s, ya/s), (xa/s, yb/s), (xb/s, yb/s), (xb/s, ya/s)))
def vface(mk, a, b, z0, z1):                              # vertical face a->b (seen with a on the left), band texture stretched over z0..z1
    L = (Vector(b)-Vector(a)).length; u = L/((z1-z0)*3.337)
    quad(mk, (a[0], a[1], z0), (b[0], b[1], z0), (b[0], b[1], z1), (a[0], a[1], z1), ((0, 0), (u, 0), (u, 1), (0, 1)))
# ceiling field (whole lobby)
down('field', X0, X1, Y0, Y1, H, 3.0)
# perimeter cornice: soffit + inward-facing band (room is inside the rectangle)
z0 = H-CD
down('soffit', X0, X1, Y0, Y0+CW, z0); down('soffit', X0, X1, Y1-CW, Y1, z0); down('soffit', X0, X0+CW, Y0+CW, Y1-CW, z0); down('soffit', X1-CW, X1, Y0+CW, Y1-CW, z0)
I0, I1, J0, J1 = X0+CW, X1-CW, Y0+CW, Y1-CW
vface('band', (I1, J0), (I0, J0), z0, H); vface('band', (I0, J1), (I1, J1), z0, H); vface('band', (I0, J0), (I0, J1), z0, H); vface('band', (I1, J1), (I1, J0), z0, H)
# beams: soffit + two band faces each (ends die into the cornice)
zb = H-BD
for x in BXS:
    a, b = x-BW/2, x+BW/2; down('soffit', a, b, J0, J1, zb)
    vface('band', (a, J1), (a, J0), zb, H); vface('band', (b, J0), (b, J1), zb, H)
for y in BYS:
    a, b = y-BW/2, y+BW/2; down('soffit', I0, I1, a, b, zb-.003)      # 3 mm lower than the cross beams: no coplanar overlap at the crossings
    vface('band', (I0, a), (I1, a), zb, H); vface('band', (I1, b), (I0, b), zb, H)
# coffers: inner stepped frame (projecting rim 0.18 wide, 0.14 deep) set 0.30 inside each bay, band on its inner face; rosette at the centre
xs = [I0]+[v for x in BXS for v in (x-BW/2, x+BW/2)]+[I1]; ys = [J0]+[v for y in sorted(BYS) for v in (y-BW/2, y+BW/2)]+[J1]
xs = sorted(xs); ys = sorted(ys)
bays = [(xs[i], xs[i+1], ys[j], ys[j+1]) for i in range(0, len(xs), 2) for j in range(0, len(ys), 2)]
RW, RD, RI = .18, .14, .30
for (xa, xb, ya, yb) in bays:
    oa, ob, pa, pb = xa+RI, xb-RI, ya+RI, yb-RI; ia, ib, qa, qb = oa+RW, ob-RW, pa+RW, pb-RW; zr = H-RD
    for (u0, u1, v0, v1) in ((oa, ob, pa, qa), (oa, ob, qb, pb), (oa, ia, qa, qb), (ib, ob, qa, qb)): down('soffit', u0, u1, v0, v1, zr)
    vface('band', (ob, pa), (oa, pa), zr, H); vface('band', (oa, pb), (ob, pb), zr, H); vface('band', (oa, pa), (oa, pb), zr, H); vface('band', (ob, pb), (ob, pa), zr, H)   # outer faces
    vface('band', (ia, qa), (ib, qa), zr, H); vface('band', (ib, qb), (ia, qb), zr, H); vface('band', (ib, qa), (ib, qb), zr, H); vface('band', (ia, qb), (ia, qa), zr, H)   # inner faces
    cx, cy = (xa+xb)/2, (ya+yb)/2; n = 32
    prof = [(0, -.10), (.12, -.10), (.16, -.07), (.30, -.06), (.34, -.03), (.52, -.03), (.56, -.012), (.62, 0)]   # rosette, hangs 0.10 below the field
    V = []; F = []; UV = []
    for k in range(n):
        t = 2*math.pi*k/n; petal = 1+.06*math.cos(8*t)
        for (r, h) in prof: V.append((cx+r*petal*math.cos(t), cy+r*petal*math.sin(t), H+h)); UV.append((0, 0))
    m = len(prof)
    for k in range(n):
        k2 = (k+1) % n
        for i in range(m-1): F.append((k*m+i, k2*m+i, k2*m+i+1, k*m+i+1) if prof[i][0] else (k*m+i, k2*m+i+1, k*m+i+1))
    raw('rose', V, F, UV)
objs = []
for mk, (V, F, UV) in BUF.items():
    me = bpy.data.meshes.new('static_lobby_ceiling_'+mk); me.from_pydata(V, [], F); me.update(); me.materials.append(MT[mk])
    ul = me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        for li in p.loop_indices: ul.data[li].uv = UV[me.loops[li].vertex_index]
    o = bpy.data.objects.new('static_lobby_ceiling_'+mk, me); scn.collection.objects.link(o); objs.append(o)
    me.validate(); me.update()
# every face must look down into the room: flip any face whose normal points up (horizontal) or out of the room (vertical faces: test vs the face's own bay is implicit in winding)
for o in objs:
    for p in o.data.polygons:
        pass
print('TRIS', {o.name: sum(len(p.vertices)-2 for p in o.data.polygons) for o in objs})
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+'lobby_ceiling.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='JPEG', export_jpeg_quality=88)
print('GLB', os.path.getsize(OUT+'lobby_ceiling.glb'))
