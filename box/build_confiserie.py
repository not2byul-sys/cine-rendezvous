#!/usr/bin/env python3
"""매점(CONFISERIE) 뒤 장식장 + 앞 카운터 → box/models/bar_snack.glb
12/23 08:15: Tripo 내보내기가 유료라 코드로 제작. 모양 = 파츠 1·2번 그림, 재질 = 첨부 텍스처 3종 + 1번 그림의 간판.
상자 3.4 × 2.8 × 2.0 m, 손님 쪽(앞) = -Z. 화면 왼쪽 = +X."""
import io
import numpy as np, trimesh
from PIL import Image
from trimesh.visual import TextureVisuals
from trimesh.visual.material import PBRMaterial

SRC = 'box/models/confiserie/'
PARTS = {}  # 재질 이름 -> (꼭짓점, uv, 면)


def tri(mat, p, uv):
    v, u, f = PARTS.setdefault(mat, ([], [], []))
    n = len(v)
    v.extend(p); u.extend(uv)
    f.extend([[n, n + i, n + i + 1] for i in range(1, len(p) - 1)])


TILE = {'walnut': .9, 'walnut_dark': .9, 'marble': 1.2, 'brass': .9, 'cream': 1.2, 'globe': 1.0, 'glass': 1.0}


def quad(mat, pts):
    """밖에서 볼 때 반시계 순서의 네 점. UV = 면 위의 실제 길이(나뭇결 세로)."""
    a, b, c, d = map(np.array, pts)
    n = np.abs(np.cross(b - a, d - a))
    i, j = (2, 1) if n[0] >= n[1] and n[0] >= n[2] else (0, 2) if n[1] >= n[2] else (0, 1)
    t = TILE[mat]
    tri(mat, [a, b, c, d], [[q[i] / t, q[j] / t] for q in (a, b, c, d)])


def box(mat, x0, x1, y0, y1, z0, z1):
    quad(mat, [(x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0)])  # 앞(-Z)
    quad(mat, [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)])  # 뒤
    quad(mat, [(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)])  # -X
    quad(mat, [(x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1)])  # +X
    quad(mat, [(x0, y1, z0), (x0, y1, z1), (x1, y1, z1), (x1, y1, z0)])  # 위
    quad(mat, [(x0, y0, z1), (x0, y0, z0), (x1, y0, z0), (x1, y0, z1)])  # 아래


def slab(mat, x0, x1, y0, y1, z0, z1, r):
    """앞 양 모서리가 둥근 판."""
    pts = [(x0, z1)]
    for cx, a0 in ((x0 + r, 180), (x1 - r, 270)):
        for a in np.radians(np.linspace(a0, a0 + 90, 9)):
            pts.append((cx + r * np.cos(a), z0 + r + r * np.sin(a)))
    pts.append((x1, z1))
    s = 0.0
    for (ax, az), (bx, bz) in zip(pts, pts[1:] + pts[:1]):
        L = np.hypot(bx - ax, bz - az); t = TILE[mat]
        tri(mat, [(bx, y0, bz), (ax, y0, az), (ax, y1, az), (bx, y1, bz)],
            [[(s + L) / t, y0 / t], [s / t, y0 / t], [s / t, y1 / t], [(s + L) / t, y1 / t]])
        s += L
    t = TILE[mat]
    top = [(x, y1, z) for x, z in pts][::-1]
    tri(mat, top, [[p[0] / t, p[2] / t] for p in top])
    bot = [(x, y0, z) for x, z in pts]
    tri(mat, bot, [[p[0] / t, p[2] / t] for p in bot])


def frame(x0, x1, y0, y1, z, w=.035, d=.018, mat='walnut'):
    """앞면(z)에 붙는 몰딩 액자."""
    box(mat, x0, x1, y1 - w, y1, z - d, z)
    box(mat, x0, x1, y0, y0 + w, z - d, z)
    box(mat, x0, x0 + w, y0 + w, y1 - w, z - d, z)
    box(mat, x1 - w, x1, y0 + w, y1 - w, z - d, z)


def ball(mat, c, r, ry=None):
    ry = ry or r
    lat, lon = np.radians(np.linspace(-90, 90, 9)), np.radians(np.linspace(0, 360, 17))
    P = lambda a, b: (c[0] + r * np.cos(a) * np.sin(b), c[1] + ry * np.sin(a), c[2] - r * np.cos(a) * np.cos(b))
    for a0, a1 in zip(lat, lat[1:]):
        for b0, b1 in zip(lon, lon[1:]):
            tri(mat, [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)][::-1], [[0, 0]] * 4)


# ───── 뒤 장식장 (z .45 ~ 1.0) ─────
F, B = .47, 1.0
slab('brass', -1.68, 1.68, 0, .09, F - .02, B, .10)
slab('walnut', -1.65, 1.65, .09, .87, F, B, .09)
slab('marble', -1.70, 1.70, .87, .94, .45, B, .11)
for x0, x1 in ((-1.55, -.86), (-.66, .66), (.86, 1.55)):
    frame(x0, x1, .18, .78, F)
    frame(x0 + .08, x1 - .08, .26, .70, F, w=.02, d=.01)
for x in (-.76, .76):
    box('walnut', x - .06, x + .06, .09, .87, F - .03, F)
    box('brass', x - .045, x + .045, .76, .85, F - .042, F - .03)
# 위 선반장 — 폭 = 원본 4면도 TOP 에서 잰 2.56m. 안쪽 = 서인님 첨부 진열 그림(shelf.jpg, 1206 × 832) — 그림의 선반 · 기둥 자리에 입체 선반 · 기둥을 맞춤
box('walnut_dark', -1.15, 1.15, .94, 2.37, .76, B)
IW, IY0, IY1 = 1.036, .94, 2.37
iy = lambda px: IY1 - (IY1 - IY0) * px / 832
tri('shelf', [(IW, IY0, .74), (-IW, IY0, .74), (-IW, IY1, .74), (IW, IY1, .74)], [[0, 0], [1, 0], [1, 1], [0, 1]])
for x, h in ((-1.096, .06), (-.53, .045), (.53, .045), (1.096, .06)):
    box('walnut', x - h, x + h, .94, 2.37, .60, .76)
    box('walnut', x - h - .015, x + h + .015, .94, 1.02, .585, .76)
    for dx in (-h * .42, h * .42):  # 기둥 홈
        box('walnut_dark', x + dx - .005, x + dx + .005, 1.08, 2.18, .597, .60)
    box('brass', x - h * .8, x + h * .8, 2.25, 2.33, .588, .60)
for px in (208, 443, 672):
    box('walnut', -1.04, 1.04, iy(px) - .05, iy(px), .65, .74)
for x0, x1 in ((-1.036, -.575), (-.485, .485), (.575, 1.036)):  # 아치 모서리
    for side, x in ((1, x0), (-1, x1)):
        R = .10
        for a0, a1 in zip(np.linspace(0, 90, 7), np.linspace(0, 90, 7)[1:]):
            q = lambda a: (x + side * R * (1 - np.cos(np.radians(a))), 2.37 - R * (1 - np.sin(np.radians(a))), .62)
            p = [(x, 2.37, .62), q(a0), q(a1)]
            tri('walnut', p if side < 0 else p[::-1], [[v[0] / .9, v[1] / .9] for v in (p if side < 0 else p[::-1])])
box('walnut', -1.20, 1.20, 2.37, 2.49, .57, B)
box('walnut', -1.28, 1.28, 2.49, 2.54, .52, B)
box('walnut', -1.23, 1.23, 2.54, 2.58, .55, B)
# 간판
box('walnut', -.70, .70, 2.37, 2.65, .50, .60)
box('walnut', -.76, .76, 2.65, 2.69, .47, .62)
W, H = .64, .225
tri('sign', [(W, 2.40, .494), (-W, 2.40, .494), (-W, 2.40 + H, .494), (W, 2.40 + H, .494)], [[0, 0], [1, 0], [1, 1], [0, 1]])
# 둥근 등 2개
for x in (-.90, .90):
    box('brass', x - .055, x + .055, 2.58, 2.605, .63, .74)
    box('brass', x - .016, x + .016, 2.605, 2.66, .669, .701)
    ball('globe', (x, 2.73, .685), .07)

# ───── 앞 카운터 (z -1.0 ~ -.45) ─────
f, b = -.98, -.45
slab('brass', -1.69, 1.69, 0, .11, -.99, b, .20)
for s in (-1, 1):  # 양 끝 둥근 장
    x0, x1 = sorted((s * 1.13, s * 1.66))
    pts_r = .18
    slab('walnut', x0, x1, .11, .80, f, b, pts_r if s else .0)
    frame(min(s * 1.19, s * 1.49), max(s * 1.19, s * 1.49), .20, .70, f)
    box('walnut', s * 1.13 - .05, s * 1.13 + .05, .11, .80, f - .02, f)
    box('brass', s * 1.13 - .035, s * 1.13 + .035, .70, .78, f - .032, f - .02)
# 가운데 아래 패널
box('walnut', -1.13, 1.13, .11, .42, f + .02, b)
for x0, x1 in ((-1.04, -.05), (.05, 1.04)):
    frame(x0, x1, .17, .36, f + .02, w=.028)
# 유리 진열장 4칸
box('cream', -1.13, 1.13, .42, .80, -.56, b)
box('marble', -1.13, 1.13, .42, .44, -.95, -.56)
for x in np.linspace(-1.11, 1.11, 5):
    box('brass', x - .014, x + .014, .44, .80, -.96, -.935)
    box('brass', x - .008, x + .008, .44, .80, -.935, -.56)
for y in (.425, .775):
    box('brass', -1.13, 1.13, y, y + .022, -.965, -.935)
box('glass', -1.11, 1.11, .598, .606, -.925, -.57)  # 유리 선반
slab('marble', -1.70, 1.70, .80, .88, -1.0, b + .02, .22)


def img(name):
    return Image.open(SRC + name + '.jpg')


def to_jpg(im):
    b = io.BytesIO()
    im.convert('RGB').save(b, 'JPEG', quality=88)
    return b.getvalue()


def flat(rgb):
    return Image.new('RGB', (8, 8), rgb)


TEX = {'walnut': img('walnut-wood'), 'walnut_dark': Image.eval(img('walnut-wood'), lambda v: int(v * .68)),
       'marble': img('cream-marble'), 'brass': img('brushed-brass'), 'sign': img('sign'), 'shelf': img('shelf'),
       'cream': flat((226, 214, 190)), 'globe': flat((255, 236, 196)), 'glass': flat((214, 228, 228))}
TEX['marble_top'] = TEX['marble']  # 상판 윗면은 조명을 더 받아 하얗게 날아가므로 밝기(index.html TONE)를 따로 맞추려고 나눔
v, u, faces = PARTS['marble']
q = np.array(v)[np.array(faces)]
n = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
up = n[:, 1] > .9 * np.linalg.norm(n, axis=1)
PARTS['marble'] = (v, u, [f for f, t in zip(faces, up) if not t])
PARTS['marble_top'] = (v, u, [f for f, t in zip(faces, up) if t])
TEX['brass_lit'] = TEX['brass']  # 로비 햇빛 방향을 보는 황동 면도 같은 이유로 나눔(빛 방향 = 이 가구 기준 (-1.5, 2, 1))
v, u, faces = PARTS['brass']
q = np.array(v)[np.array(faces)]
n = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
lit = n @ np.array([-1.5, 2, 1]) / 2.69 > .3 * np.linalg.norm(n, axis=1)
PARTS['brass'] = (v, u, [f for f, t in zip(faces, lit) if not t])
PARTS['brass_lit'] = (v, u, [f for f, t in zip(faces, lit) if t])
scene = trimesh.Scene()
for name, (v, u, faces) in PARTS.items():
    m = PBRMaterial(name=name, baseColorTexture=TEX[name], metallicFactor=0.0, roughnessFactor=.8,
                    emissiveFactor=[.55, .45, .3] if name == 'globe' else None,
                    baseColorFactor=[255, 255, 255, 60] if name == 'glass' else None,
                    alphaMode='BLEND' if name == 'glass' else None)
    g = trimesh.Trimesh(vertices=np.array(v), faces=np.array(faces), visual=TextureVisuals(uv=np.array(u), material=m), process=False)
    g.vertex_normals  # 면마다 따로인 꼭짓점이라 각진 음영
    scene.add_geometry(g, geom_name=name)

# ───── 상판 소품: 서인님 첨부 3D(면 수는 gltfpack 으로 줄인 것). 크기 · 자리 = 원본 4면도(FRONT)에서 잰 값, 비율 유지
def prop(name, file, width, x, z, turn):
    m = trimesh.load(SRC + file, force='mesh', process=False)
    lo, hi = m.bounds
    s = -1 if turn else 1  # turn = 180° 돌려 앞면을 손님 쪽(-Z)으로
    v = (m.vertices - [(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2]) * width / (hi - lo)[0] * [s, 1, s] + [x, .88, z]
    _, same = np.unique(m.vertices.round(5), axis=0, return_inverse=True)  # 텍스처 이음새에서 음영이 갈라지지 않게 같은 자리 법선을 합침
    same = same.ravel()
    fn = np.cross(v[m.faces[:, 1]] - v[m.faces[:, 0]], v[m.faces[:, 2]] - v[m.faces[:, 0]])
    acc = np.zeros((same.max() + 1, 3))
    for c in range(3):
        np.add.at(acc, same[m.faces[:, c]], fn)
    nrm = acc[same]
    nrm /= np.maximum(np.linalg.norm(nrm, axis=1, keepdims=True), 1e-9)
    tex = Image.open(io.BytesIO(to_jpg(m.visual.material.baseColorTexture)))
    g = trimesh.Trimesh(vertices=v, faces=m.faces, vertex_normals=nrm, process=False,
                        visual=TextureVisuals(uv=m.visual.uv, material=PBRMaterial(name=name, baseColorTexture=tex, metallicFactor=0.0, roughnessFactor=.8)))
    scene.add_geometry(g, geom_name=name)
    print(name, (g.bounds[1] - g.bounds[0]).round(3).tolist(), len(g.faces), '면')


prop('register', 'cash_register.glb', .50, 1.35, -.72, True)   # 금전등록기(파츠 6): 화면 왼쪽, 손잡이 포함 폭 50cm
prop('candy_rack', 'candy_rack.glb', .47, -1.36, -.715, False)  # 사탕 진열대(파츠 3): 화면 오른쪽, 폭 47cm
prop('dome_lamp', 'dome_lamp.glb', .285, -.70, -.66, False)  # 황동 스탠드(파츠 4): 높이 54cm
prop('candy_jar', 'candy_jar.glb', .222, -.923, -.66, False)  # 핑크 사탕병(파츠 5): 높이 38cm
scene.export('box/models/bar_snack.glb', include_normals=True)
print(scene.bounds.round(3).tolist(), sum(len(p[2]) for p in PARTS.values()), '면')
