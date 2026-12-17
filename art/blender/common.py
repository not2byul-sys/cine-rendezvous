"""247 — 씨네 랑데부 3D 제작 공통 도구 (Blender 5.x · bpy 모듈로도 실행)

규칙(게임이 이름으로 기능을 연결함 — art/README.md 참고)
  - 단위 m, Y-up(Blender Z-up 은 glTF 내보내기가 변환), 앞 = -Y(Blender) → 게임 +Z
  - 오브젝트 이름 앞머리
      seat_<종류>_<번호>   앉을 자리(빈 오브젝트, 위치 = 엉덩이 자리, 회전 Z = 앉아서 보는 방향)
      door_<이름>          여닫는 문(피벗 = 경첩)
      act_<동작>_<이름>    누르면 반응하는 물건(살펴보기 등)
      col_<이름>           걸어서 지나갈 수 없는 곳(보이지 않는 상자 · 메시는 내보내지만 게임이 숨김)
      cut_<방향>           카메라가 넘어가면 잘라 내는 벽(x+ · x- · z+ · z-)
      light_<이름>         점광원(빈 오브젝트, 사용자 속성 intensity · distance · color)
      static_<이름>        움직이지 않는 장식(게임이 합쳐서 그림)
  - 재질은 PALETTE 에서만 — 같은 이름 = 같은 재질(합치기 · 그리기 횟수에 중요)
"""
import bpy, math

PALETTE = {
    # 이름: (색 hex, roughness, metallic)
    'floor_cream': ('E1DBD1', 0.85, 0.0),
    'floor_pink':  ('D2BDA3', 0.85, 0.0),
    'wall_wood':   ('865A32', 0.7, 0.0),
    'wall_dark':   ('563115', 0.7, 0.0),
    'burgundy':    ('6B1D2B', 0.6, 0.0),
    'brass':       ('C9A24A', 0.35, 0.8),
    'green_velvet':('3F6B4A', 0.9, 0.0),
    'cream':       ('F3E6C8', 0.8, 0.0),
    'black':       ('141414', 0.6, 0.0),
}

def hex_rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) / 255 for i in (0, 2, 4))

def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

_MATS = {}
def mat(name):
    """팔레트 재질(같은 이름이면 같은 재질 하나를 재사용)."""
    if name in _MATS: return _MATS[name]
    hx, rough, metal = PALETTE[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')
    r, g, b = (srgb_to_linear(c) for c in hex_rgb(hx))
    bsdf.inputs['Base Color'].default_value = (r, g, b, 1)
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Metallic'].default_value = metal
    _MATS[name] = m
    return m

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _MATS.clear()

def box(name, size, loc, material, parent=None, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(scale=True)
    if bevel:
        md = o.modifiers.new('bevel', 'BEVEL'); md.width = bevel; md.segments = 2
    o.data.materials.append(mat(material))
    if parent: o.parent = parent
    return o

def cyl(name, r, h, loc, material, parent=None, seg=16):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=seg, location=loc)
    o = bpy.context.active_object; o.name = name
    o.data.materials.append(mat(material))
    if parent: o.parent = parent
    return o

def empty(name, loc, rot_z=0.0, parent=None, **props):
    o = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(o)
    o.location = loc; o.rotation_euler = (0, 0, rot_z)
    for k, v in props.items(): o[k] = v
    if parent: o.parent = parent
    return o

def group(name, loc=(0, 0, 0)):
    return empty(name, loc)

def export(path):
    """glTF 바이너리(.glb)로 내보내기 — 모디파이어 적용, 사용자 속성(extras) 포함, Y-up."""
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_apply=True,
                              export_extras=True, export_yup=True, export_cameras=False,
                              export_lights=False)
