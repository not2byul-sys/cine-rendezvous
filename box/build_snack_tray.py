"""12/24 19:40 서인님: 매점 사탕병 진열대 · 사탕병의 채도를 낮추고 진열대를 우측 매대로 옮김(그 자리엔 쟁반 = game_flow.js).
build_confiserie.py · build_treats.py 로 bar_snack.glb 를 다시 만들었으면 이 파일을 한 번 더 돌린다(두 번 돌려도 한 번만 적용)."""
import json, struct, io, numpy as np
from PIL import Image
F = 'box/models/bar_snack.glb'; SAT = .62; MOVE = (-.03, 0., .80)
b = open(F, 'rb').read(); k = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + k]); B = bytearray(b[28 + k:])
if j['asset'].get('extras', {}).get('tray'): raise SystemExit('이미 적용됨')
def view(i):
  a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; return np.frombuffer(B, 'f4', a['count'] * 3, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, 3)
for m in j['meshes']:
  if m['name'] not in ('treat_food', 'treat_glass_dome', 'treat_glass_stand'): continue
  i = m['primitives'][0]['attributes']['POSITION']; p = view(i); s = (p[:, 0] < -1.1) & (p[:, 2] < -.4); print(m['name'], int(s.sum()))
  p[s] += np.array(MOVE, 'f4'); j['accessors'][i]['min'] = [float(x) for x in p.min(0)]; j['accessors'][i]['max'] = [float(x) for x in p.max(0)]
im = j['images'][j['textures'][j['materials'][2]['pbrMetallicRoughness']['baseColorTexture']['index']].get('extensions', {}).get('EXT_texture_webp', {}).get('source', 2)]; bv = im['bufferView']; v = j['bufferViews'][bv]
pic = Image.open(io.BytesIO(bytes(B[v['byteOffset']:v['byteOffset'] + v['byteLength']]))); a = np.asarray(pic).astype('f4').copy(); H, W = a.shape[:2]; print(pic.size, pic.mode)
q = a[:, W // 2:, :3]; g = (q @ np.array([.299, .587, .114], 'f4'))[..., None]; a[:, W // 2:, :3] = np.clip(g + (q - g) * SAT, 0, 255)
Image.fromarray(a.astype('u1'), pic.mode).convert('RGB').save('/tmp/px/atlas2.png') if False else None
o = io.BytesIO(); Image.fromarray(a.astype('u1'), pic.mode).save(o, 'WEBP', quality=90, method=6); new = o.getvalue()
out = bytearray()
for n, w in enumerate(j['bufferViews']):
  d = new if n == bv else bytes(B[w.get('byteOffset', 0):w.get('byteOffset', 0) + w['byteLength']])
  while len(out) % 4: out.append(0)
  w['byteOffset'] = len(out); w['byteLength'] = len(d); out += d
while len(out) % 4: out.append(0)
j['buffers'][0]['byteLength'] = len(out); j['asset'].setdefault('extras', {})['tray'] = 1
J = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode(); J += b' ' * (-len(J) % 4)
open(F, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(J) + len(out)) + struct.pack('<II', len(J), 0x4E4F534A) + J + struct.pack('<II', len(out), 0x004E4942) + bytes(out)); print(len(b), '→', 28 + len(J) + len(out))
