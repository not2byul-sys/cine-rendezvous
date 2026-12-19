# 12/20 03:37: keep each model's shape; only swap surface materials for Dreamina material textures (walnut, velvet, fir needles).
# SRC=in.glb DST=out.glb MAP="material=texture.jpg:tile_m,..."
import bpy, os, math
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
bpy.ops.import_scene.gltf(filepath=os.environ['SRC'])
MAP = {}
for it in os.environ['MAP'].split(','):
    k, v = it.split('='); f, t = v.split(':'); MAP[k] = (f, float(t))
IM = {}
def img(f):
    if f not in IM: IM[f] = bpy.data.images.load('/tmp/mat/'+f); IM[f].pack()
    return IM[f]
done = set()
for m in bpy.data.materials:
    base = m.name.split('.')[0]
    if base not in MAP or not m.use_nodes: continue
    nt = m.node_tree; b = [n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'][0]
    for l in list(b.inputs['Base Color'].links): nt.links.remove(l)
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = img(MAP[base][0]); nt.links.new(t.outputs['Color'], b.inputs['Base Color']); done.add(base)
    if base.startswith('velvet'): b.inputs['Roughness'].default_value = .85
for o in [o for o in scn.objects if o.type == 'MESH']:
    me = o.data
    if not me.uv_layers: me.uv_layers.new(name='UVMap')
    ul = me.uv_layers[0]; M = o.matrix_world; R = M.to_3x3()
    for p in me.polygons:
        base = me.materials[p.material_index].name.split('.')[0] if me.materials else ''
        if base not in MAP: continue
        tile = MAP[base][1]; n = (R @ p.normal).normalized(); ax = max(range(3), key=lambda i: abs(n[i]))
        for li in p.loop_indices:
            c = M @ me.vertices[me.loops[li].vertex_index].co
            u, v = ((c.y, c.z) if ax == 0 else (c.x, c.z) if ax == 1 else (c.x, c.y))      # walnut: grain runs up the faces
            ul.data[li].uv = (u/tile, v/tile)
print('RETEX', sorted(done))
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=os.environ['DST'], export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='JPEG', export_jpeg_quality=88)
print('GLB', os.path.getsize(os.environ['DST']))
