"""12/25 00:25 서인님: 입구 크리스털 샹들리에를 빛나는 부분별로 나눔(불꽃 flame · 초 wax · 구슬 몸통 beads · 물방울 drops · 황동 brass). 모양 · 그림은 받은 파일 그대로, 면을 위치와 그림 색으로 분류하고 법선만 부드럽게 새로 계산.
   python3 -I box/build_chandelier.py <받은 glb> <나갈 glb>"""
import sys, json, struct, io, numpy as np
from PIL import Image
b = open(sys.argv[1], 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); o = 20 + n + 8
def acc(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = {5126: '<f4', 5125: '<u4', 5123: '<u2'}[a['componentType']]; c = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[a['type']]
    return np.frombuffer(b, t, a['count'] * c, o + v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, c)
p = j['meshes'][0]['primitives'][0]; P = acc(p['attributes']['POSITION']); U = acc(p['attributes']['TEXCOORD_0']); F = acc(p['indices']).reshape(-1, 3).astype(int)
v = j['bufferViews'][j['images'][0]['bufferView']]; im = Image.open(io.BytesIO(b[o + v.get('byteOffset', 0):][:v['byteLength']])).convert('RGB'); T = np.asarray(im).astype(float) / 255; H, W = T.shape[:2]
# 부드러운 법선: 같은 자리의 점을 하나로 보고 면적 가중 평균
_, inv = np.unique(np.round(P, 4), axis=0, return_inverse=True); inv = inv.ravel(); fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); N = np.zeros((inv.max() + 1, 3)); [np.add.at(N, inv[F[:, k]], fn) for k in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12; N = N[inv].astype('<f4')
c = P[F].mean(1); r = np.hypot(c[:, 0], c[:, 2]); y = c[:, 1]; uv = U[F]
col = np.mean([T[np.clip((q[:, 1] % 1 * H).astype(int), 0, H - 1), np.clip((q[:, 0] % 1 * W).astype(int), 0, W - 1)] for q in (uv.mean(1), uv @ [0, 0] if False else (uv[:, 0] * .6 + uv[:, 1] * .2 + uv[:, 2] * .2), (uv[:, 0] * .2 + uv[:, 1] * .6 + uv[:, 2] * .2), (uv[:, 0] * .2 + uv[:, 1] * .2 + uv[:, 2] * .6))], axis=0)
mx, mn = col.max(1), col.min(1); sat = (mx - mn) / (mx + 1e-3); warm = col[:, 0] - col[:, 2]
part = np.full(len(F), 'brass', dtype=object); candle = (r > .2) & (y > -.245) & (y < 0)
part[candle & (y > -.170)] = 'flame'; part[candle & (y <= -.170)] = 'wax'
body = (r < .205) & (y > -.48) & (y < .125) & ~candle; part[body & (sat < .36)] = 'beads'
drop = ~body & ~candle & (sat < .27) & ~((r < .03) & (y > .1)); part[drop] = 'drops'
# 얼룩 없애기: 이웃 면 다수결 3번
from collections import defaultdict
E = defaultdict(list); [E[tuple(sorted((inv[f[a]], inv[f[(a + 1) % 3]])))].append(i) for i, f in enumerate(F) for a in range(3)]
nb = defaultdict(set); [nb[a].update(x for x in L if x != a) for L in E.values() for a in L]
for _ in range(4):
    new = part.copy()
    for i in range(len(F)):
        if part[i] in ('flame', 'wax'): continue
        q = [part[k] for k in nb[i] if part[k] not in ('flame', 'wax')]
        if len(q) >= 2:
            m = max(set(q), key=q.count)
            if q.count(m) >= 2: new[i] = m
    part = new
print({k: int((part == k).sum()) for k in ('flame', 'wax', 'beads', 'drops', 'brass')})
f = io.BytesIO(); im.save(f, 'JPEG', quality=88); out = b''; bv = []; ac = []
def put(d, **k):
    global out; bv.append({'buffer': 0, 'byteOffset': len(out), 'byteLength': len(d), **k}); out += d + b'\0' * (-len(d) % 4); return len(bv) - 1
def A(x, ct, ty, **k): i = put(x.tobytes(), target=34963 if ty == 'SCALAR' else 34962); ac.append({'bufferView': i, 'componentType': ct, 'count': len(x), 'type': ty, **k}); return len(ac) - 1
img = put(f.getvalue()); at = {'POSITION': A(P.astype('<f4'), 5126, 'VEC3', min=P.min(0).tolist(), max=P.max(0).tolist()), 'NORMAL': A(N, 5126, 'VEC3'), 'TEXCOORD_0': A(U.astype('<f4'), 5126, 'VEC2')}
K = ['flame', 'wax', 'beads', 'drops', 'brass']; pr = [{'attributes': at, 'indices': A(F[part == k].ravel().astype('<u2'), 5123, 'SCALAR'), 'material': i} for i, k in enumerate(K)]
J = json.dumps({'asset': {'version': '2.0'}, 'scene': 0, 'scenes': [{'nodes': [0]}], 'nodes': [{'mesh': 0, 'name': 'chandelier_crystal'}], 'meshes': [{'primitives': pr}], 'materials': [{'name': k, 'pbrMetallicRoughness': {'baseColorTexture': {'index': 0}, 'metallicFactor': 0}} for k in K], 'textures': [{'source': 0}], 'images': [{'bufferView': img, 'mimeType': 'image/jpeg'}], 'accessors': ac, 'bufferViews': bv, 'buffers': [{'byteLength': len(out)}]}, separators=(',', ':')).encode(); J += b' ' * (-len(J) % 4)
open(sys.argv[2], 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(J) + len(out)) + struct.pack('<I4s', len(J), b'JSON') + J + struct.pack('<I4s', len(out), b'BIN\0') + out)
