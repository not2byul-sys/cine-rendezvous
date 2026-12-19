# 12/20 04:39 서인님: 그림(텍스처 사진) 면은 광택 없이, 조명 영향 없이 — pic_* 재질에 KHR_materials_unlit + roughness 1 / metallic 0
import json, struct, sys
src, dst = sys.argv[1], sys.argv[2]
b = open(src, 'rb').read(); assert b[:4] == b'glTF'
jl = struct.unpack('<I', b[12:16])[0]; js = json.loads(b[20:20+jl]); rest = b[20+jl:]
n = []
for m in js.get('materials', []):
    if m.get('name', '').startswith('pic_'):
        pbr = m.setdefault('pbrMetallicRoughness', {}); pbr['roughnessFactor'] = 1.0; pbr['metallicFactor'] = 0.0
        pbr.pop('metallicRoughnessTexture', None); m.setdefault('extensions', {})['KHR_materials_unlit'] = {}; n.append(m['name'])
if n:
    u = js.setdefault('extensionsUsed', [])
    if 'KHR_materials_unlit' not in u: u.append('KHR_materials_unlit')
j = json.dumps(js, separators=(',', ':')).encode(); j += b' '*((4-len(j) % 4) % 4)
out = struct.pack('<4sII', b'glTF', 2, 12+8+len(j)+len(rest)) + struct.pack('<I4s', len(j), b'JSON') + j + rest
open(dst, 'wb').write(out); print(dst, len(n), n)
