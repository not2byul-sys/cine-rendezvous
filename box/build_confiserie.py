#!/usr/bin/env python3
"""매점(CONFISERIE) → box/models/bar_snack.glb  (Blender 모듈: pip install bpy rectpack)
12/23 18:19 서인님: 단순한 형태 + 구운 텍스처 방식. 원본 = 4면도(FRONT · TOP · LEFT).
 ① 자세한 모형(몰딩 · 홈 · 조각)과 단순한 모형을 함께 만들고 ② 자세한 모형의 색 · 홈 · 틈새 그늘을 단순한 모형의 텍스처에 구움
 ③ 조명 영향을 받지 않는 재질(KHR_materials_unlit)로 내보내, 구운 색이 화면에 그대로 나옴(어두워지지 않음)
게임 좌표: 상자 3.4 × 2.8 × 2.0 m, 손님 쪽(앞) = -Z, 화면 왼쪽 = +X, 위 = +Y. 재질 2개(가구 · 소품)."""
import bpy, sys, os, io, json, struct
import numpy as np
from mathutils import Vector
from rectpack import newPacker
from PIL import Image

QUICK = '--quick' in sys.argv
SRC, OUT = os.path.abspath('box/models/confiserie') + '/', os.path.abspath('box/models/bar_snack.glb')
SIZE, SAMPLES = (1024, 12) if QUICK else (2048, 64)
TRIPO = {'register': 'cash_register', 'candy_rack': 'candy_rack', 'dome_lamp': 'dome_lamp', 'candy_jar': 'candy_jar'}
TILE = {'walnut': .95, 'walnut_dark': .95, 'marble': 1.3, 'brass': .8}
HI, LOW = {}, []  # HI: 재질 → [점들, uv들] / LOW: 차트 = [(점들, 2D 자리)…], 배율, (그림)


def bl(p):  # 게임 좌표 → Blender
    return (p[0], -p[2], p[1])


def hi(mat, pts, uv):
    HI.setdefault(mat, []).append((pts, uv))


def low(polys, w=1.0, img=None):
    LOW.append((polys, w, img))


def quad(mat, pts, grain=None, lo=True, hq=True, w=1.0):
    """밖에서 볼 때 왼아래 → 오른아래 → 오른위 → 왼위. 나뭇결은 긴 쪽(grain 으로 지정 가능)."""
    a, b, c, d = map(np.array, pts)
    W, H = np.linalg.norm(b - a), np.linalg.norm(d - a)
    if hq:
        t = TILE[mat]; o = (a.sum() * .37) % 1, (a @ [.3, .7, .5]) % 1
        q = [(0, 0), (W, 0), (W, H), (0, H)]
        across = (grain or ('h' if W > H else 'v')) == 'h' and mat.startswith('walnut')
        hi(mat, pts, [((y if across else x) / t + o[0], (x if across else y) / t + o[1]) for x, y in q])
    if lo:
        low([(pts, [(0, 0), (W, 0), (W, H), (0, H)])], w)


FACE = {'F': lambda x0, x1, y0, y1, z0, z1: [(x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0)],
        'B': lambda x0, x1, y0, y1, z0, z1: [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)],
        'L': lambda x0, x1, y0, y1, z0, z1: [(x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1)],   # +X
        'R': lambda x0, x1, y0, y1, z0, z1: [(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)],   # -X
        'T': lambda x0, x1, y0, y1, z0, z1: [(x1, y1, z0), (x0, y1, z0), (x0, y1, z1), (x1, y1, z1)],
        'D': lambda x0, x1, y0, y1, z0, z1: [(x1, y0, z1), (x0, y0, z1), (x0, y0, z0), (x1, y0, z0)]}


def box(mat, x0, x1, y0, y1, z0, z1, lo='', grain=None, w=1.0):
    """자세한 모형에는 여섯 면 모두, 단순한 모형에는 lo 에 적은 면만."""
    for k, f in FACE.items():
        quad(mat, f(x0, x1, y0, y1, z0, z1), grain if k in 'FBLR' else None, k in lo, True, w)


def sweep(mat, path, prof, lo=False, hq=True, w=1.0, grain='h'):
    """평면 경로(x, z)를 따라 단면(바깥으로 나온 길이, 높이)을 민 몰딩. 경로의 오른쪽이 바깥."""
    if lo:  # 텍스처에 촘촘히 담기게 긴 직선을 나눔
        q = [path[0]]
        for a, b in zip(path, path[1:]):
            k = max(1, int(np.ceil(np.hypot(b[0] - a[0], b[1] - a[1]) / 1.2))); q += [(a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k) for i in range(1, k + 1)]
        path = q
    P = np.array(path, float); n = len(P)
    seg = P[1:] - P[:-1]; L = np.linalg.norm(seg, axis=1); d = seg / L[:, None]
    nr = np.stack([d[:, 1], -d[:, 0]], 1) * OUTSIDE
    off = np.zeros_like(P); off[0], off[-1] = nr[0], nr[-1]
    for i in range(1, n - 1):
        m = nr[i - 1] + nr[i]; off[i] = m / (m @ nr[i])
    s = np.r_[0, np.cumsum(L)]; pr = np.array(prof, float)
    v = np.r_[0, np.cumsum(np.linalg.norm(pr[1:] - pr[:-1], axis=1))]
    pt = lambda i, j: (P[i][0] + off[i][0] * pr[j][0], pr[j][1], P[i][1] + off[i][1] * pr[j][0])
    polys = []
    for i in range(n - 1):
        for j in range(len(pr) - 1):
            pts = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)]
            q = [(s[i], v[j]), (s[i + 1], v[j]), (s[i + 1], v[j + 1]), (s[i], v[j + 1])]
            if hq:
                t = TILE[mat]; hi(mat, pts, [((y if grain == 'h' else x) / t, (x if grain == 'h' else y) / t) for x, y in q])
            polys.append((pts, q))
    if lo:
        m, cur, s0 = len(pr) - 1, [], 0
        for i in range(n - 1):
            if cur and s[i + 1] - s0 > 1.45: low(cur, w); cur, s0 = [], s[i]
            cur += [(p, [(x - s0, y) for x, y in q]) for p, q in polys[i * m:(i + 1) * m]]
        low(cur, w)


OUTSIDE = -1


def arc(cx, cz, r, a0, a1, k):
    return [(cx + r * np.cos(a), cz + r * np.sin(a)) for a in np.radians(np.linspace(a0, a1, k))]


def ring(X, Z0, Z1, r, k):
    """왼쪽 뒤(+X) → 앞 → 오른쪽 뒤(-X). 앞 모서리만 둥글게."""
    return [(X, Z1)] + arc(X - r, Z0 + r, r, 0, -90, k) + arc(-X + r, Z0 + r, r, -90, -180, k) + [(-X, Z1)]


def panel(origin, ux, W, H, d=.026):
    """벽면에 붙는 액자 몰딩(자세한 모형 전용). origin = 밖에서 볼 때 왼아래, ux = 오른쪽 방향."""
    o, ux, uy = np.array(origin, float), np.array(ux, float), np.array([0, 1, 0.])
    nz = np.cross(ux, uy)
    prof = [(0, 0), (0, d * .7), (.006, d), (.016, d), (.022, d * .55), (.030, d * .6), (.036, d * .15), (.036, -.004)]
    at = lambda x, y, z: tuple(o + ux * x + uy * y + nz * z)
    for (i0, z0), (i1, z1) in zip(prof, prof[1:]):
        a = [(i0, i0), (W - i0, i0), (W - i0, H - i0), (i0, H - i0)]; b = [(i1, i1), (W - i1, i1), (W - i1, H - i1), (i1, H - i1)]
        for k in range(4):
            m = (k + 1) % 4; pts = [at(*a[k], z0), at(*a[m], z0), at(*b[m], z1), at(*b[k], z1)]
            ln = W if k % 2 == 0 else H; t = TILE['walnut']; e = k * .23 + i0
            hi('walnut', pts, [(e, 0), (e, ln / t), (e + .02, ln / t), (e + .02, 0)])


def pilaster(x0, x1, y0, y1, z, d, lo=False):
    """세로 홈 기둥 + 황동 꽃 장식."""
    if d: box('walnut', x0, x1, y0, y1, z - d, z, 'FLR' if lo else '', 'v')
    n = 4; w = (x1 - x0) * .74; s = (x1 - x0 - w) / 2; p = w / n
    for i in range(n):
        box('walnut', x0 + s + p * i + p * .16, x0 + s + p * (i + 1) - p * .16, y0 + .07, y1 - .115, z - d - .009, z - d, '', 'v')
    box('walnut', x0 - .006, x1 + .006, y0, y0 + .05, z - d - .010, z)
    cx, cy, h = (x0 + x1) / 2, y1 - .055, min(.042, (x1 - x0) * .46)
    box('brass', cx - h, cx + h, cy - h, cy + h, z - d - .010, z - d)
    for k in range(8):  # 꽃잎
        a = np.pi / 4 * k; r = h * .5
        SPH.append(((cx + r * np.cos(a), cy + r * np.sin(a), z - d - .010), (h * .30, h * .30, .008)))
    SPH.append(((cx, cy, z - d - .012), (h * .26, h * .26, .012)))


SPH = []
# ───── 카운터: 앞 · 양옆이 한 바퀴로 이어짐 ─────
ZF, ZB, X, R = -.965, 1.0, 1.65, .20
hp, lp = ring(X, ZF, ZB, R, 17), ring(X, ZF, ZB, R, 6)
OPEN = 1.10                                          # 가운데 진열장 반폭
cut = lambda path, side: ([p for p in path if p[0] > OPEN + .01] + [(OPEN, ZF)]) if side > 0 else ([(-OPEN, ZF)] + [p for p in path if p[0] < -OPEN - .01])
for side in (1, -1):
    sweep('walnut', cut(hp, side), [(0, .10), (0, .80)], hq=True, grain='v')
    sweep('walnut', cut(lp, side), [(0, .10), (0, .80)], lo=True, hq=False)
    sweep('walnut', cut(hp, side), [(0, .665), (.012, .672), (.016, .684), (.010, .694), (.004, .698), (.004, .762), (.014, .772), (.020, .792), (.020, .80)])
    sweep('walnut', cut(hp, side), [(.018, .10), (.018, .125), (.010, .140), (0, .150)])
    x = side * 1.155; pilaster(x - .055, x + .055, .10, .80, ZF, .032, True)
    box('brass', x - .062, x + .062, 0, .104, ZF - .044, ZF, 'FLRT')
    a, b = sorted((side * 1.235, side * 1.455)); panel((b, .17, ZF), (-1, 0, 0), b - a, .47)
    for z0, z1 in ((-.70, -.40), (-.22, .42), (.58, .94)):  # 옆면 액자
        panel((X, .17, z1) if side > 0 else (-X, .17, z0), (0, 0, -1) if side > 0 else (0, 0, 1), z1 - z0, .47)
    for zc in (-.31, .50):                          # 옆면 기둥
        for dz in (-.030, -.010, .010, .030):
            s = sorted((side * X, side * (X + .016))); box('walnut', s[0], s[1], .15, .665, zc + dz - .007, zc + dz + .007, '', 'v')
        s = sorted((side * X, side * (X + .026))); box('brass', s[0], s[1], .705, .785, zc - .04, zc + .04)
        for k in range(9):
            a, q = np.pi / 4 * k, 0 if k == 8 else .020
            SPH.append(((side * (X + .026), .745 + q * np.sin(a), zc + q * np.cos(a)), (.008, .012, .012)))
sweep('brass', hp, [(.028, 0), (.028, .088), (.022, .098), (0, .102)])
sweep('brass', lp, [(.026, 0), (.026, .096), (0, .103)], lo=True, hq=False)
hm, lm = ring(X, ZF, ZB, R + .02, 17), ring(X, ZF, ZB, R + .02, 6)
sweep('marble', hm, [(.0, .80), (.038, .803), (.045, .812), (.045, .862), (.040, .874), (.030, .88)])
sweep('marble', lm, [(0, .80), (.043, .80), (.043, .88), (.028, .8795)], lo=True, hq=False)


def slab(outer, y, z1, name='marble', hq=True, lo=True):
    pts = [(x, y, z) for x, z in outer]
    c = [(-p[0], -p[2]) for p in pts]
    t = TILE[name]
    if hq: hi(name, pts, [(u / t, v / t) for u, v in c])
    m = np.min(c, 0)
    if lo: low([(pts, [tuple(np.array(q) - m) for q in c])], .8)


e = .043  # 단순한 모형의 윗면 끝 / 자세한 모형은 둥근 모서리가 시작되는 .030
front = lambda k, e: [(X + e, -.45)] + arc(X + e - R - .02 - e, ZF + R + .02, R + .02 + e, 0, -90, k) + arc(-X + R + .02, ZF + R + .02, R + .02 + e, -90, -180, k) + [(-X - e, -.45)]
slab(front(17, .030), .88, 0, lo=False); slab(front(6, e), .88, 0, hq=False)
for s in (1, -1):
    for q, H in ((e, False), (.030, True)):
        a, b = sorted((s * 1.15, s * (X + q))); o = 0 if H else .003; slab([(b, .47 + o), (b, -.45 - o), (a, -.45 - o), (a, .47 + o)], .88, 0, hq=H, lo=not H)  # 단순한 모형은 3mm 겹쳐 틈이 안 보이게
for q, H in ((e, False), (.030, True)):
    slab([(X + q, 1.0), (X + q, .47), (-X - q, .47), (-X - q, 1.0)], .88, 0, hq=H, lo=not H)
# 안쪽(점원 자리) 벽
quad('walnut_dark', FACE['F'](-1.15, 1.15, 0, .88, .47, 1), w=.35)
quad('walnut_dark', FACE['B'](-1.15, 1.15, 0, .88, -1, -.45), w=.3)
quad('walnut_dark', FACE['L'](-1.65, -1.15, 0, .88, -.45, .47), w=.3)
quad('walnut_dark', FACE['R'](1.15, 1.65, 0, .88, -.45, .47), w=.3)
# 가운데 아래 판
quad('walnut', FACE['F'](-OPEN, OPEN, .10, .375, ZF, 0))
sweep('walnut', [(OPEN, ZF), (-OPEN, ZF)], [(.018, .10), (.018, .125), (.010, .140), (0, .150)])
for x0, x1 in ((-1.05, -.03), (.03, 1.05)):
    panel((x1, .172, ZF), (-1, 0, 0), x1 - x0, .165, .016)
# 유리 진열장: 서인님 첨부 뒷판(showcase.jpg) + 황동 틀. 그림 속 칸막이 자리(1719 px 기준)에 틀을 맞춤
DY0, DY1, DZ, FZ = .395, .785, -.905, ZF - .012
low([(FACE['F'](-OPEN, OPEN, DY0, DY1, DZ, 0), [(0, 0), (2.2, 0), (2.2, .39), (0, .39)])], 1.35, 'showcase')
box('brass', -OPEN, OPEN, .372, DY0 + .004, FZ, DZ, 'FT'); box('brass', -OPEN, OPEN, DY1 - .004, .803, FZ, DZ, 'FD')
fx = lambda u: OPEN - 2 * OPEN * (u - 80) / (2373 - 80)
for u0, u1 in ((60, 84), (617, 655), (1207, 1245), (1800, 1837), (2369, 2393)):
    box('brass', fx(u1), fx(u0), DY0, DY1, FZ, DZ, 'FLR')

# ───── 뒤 장식장 (z .57 ~ 1.0) ─────
IW, IY0, IY1, ZC = 1.036, .88, 2.37, .74
box('walnut', -1.16, 1.16, .88, 2.37, .76, 1.0, 'LR', 'v')
low([(FACE['F'](-IW, IW, IY0, IY1, ZC, 0), [(0, 0), (2.072, 0), (2.072, 1.49), (0, 1.49)])], 1.1, 'shelf')
iy = lambda px: IY1 - (IY1 - IY0) * px / 832
for x, h in ((-1.098, .062), (-.53, .045), (.53, .045), (1.098, .062)):
    pilaster(x - h, x + h, .88, 2.37, .60, 0, False)
    box('walnut', x - h, x + h, .88, 2.37, .60, .76, 'FLR', 'v')
for s in (1, -1):  # 장식장 옆면 액자
    panel((s * 1.16, .95, .97) if s > 0 else (s * 1.16, .95, .79), (0, 0, -1) if s > 0 else (0, 0, 1), .18, 1.34)
for px in (208, 443, 672):
    for x0, x1 in ((-1.036, -.575), (-.485, .485), (.575, 1.036)):
        box('walnut', x0, x1, iy(px) - .045, iy(px), .635, ZC, 'FT', w=.8)
        sweep('walnut', [(x1, .635), (x0, .635)], [(.0, iy(px) - .045), (.006, iy(px) - .038), (.004, iy(px) - .022), (.010, iy(px) - .012), (.008, iy(px))])
for x0, x1 in ((-1.036, -.575), (-.485, .485), (.575, 1.036)):  # 아치 모서리
    for sd, x in ((1, x0), (-1, x1)):
        r = .10
        q = lambda a: (x + sd * r * (1 - np.cos(np.radians(a))), IY1 - r * (1 - np.sin(np.radians(a))), .615)
        for k, H, Lw in ((9, True, False), (4, False, True)):
            an = np.linspace(0, 90, k); pts = [(x, IY1, .615)] + [q(a) for a in an]
            if sd > 0: pts = pts[:1] + pts[1:][::-1]
            pts = pts[::-1]
            c = [(-(p[0]), p[1]) for p in pts]; m = np.min(c, 0)
            if H: hi('walnut', pts, [(u, v) for u, v in c])
            if Lw: low([(pts, [tuple(np.array(z) - m) for z in c])], 1.0)
U = lambda x, z: [(x, 1.0), (x, z), (-x, z), (-x, 1.0)]
box('walnut', -1.18, 1.18, 2.355, 2.50, .585, 1.0, 'FLRD')
sweep('walnut', U(1.18, .585), [(0, 2.352), (.014, 2.356), (.020, 2.366), (.014, 2.378), (.004, 2.386), (0, 2.390)])
crown = [(0, 2.475), (.008, 2.480), (.012, 2.490), (.012, 2.498), (.022, 2.508), (.040, 2.528), (.062, 2.545), (.066, 2.553), (.076, 2.557), (.076, 2.580)]
sweep('walnut', U(1.18, .585), crown)
sweep('walnut', U(1.18, .585), [(.006, 2.475), (.070, 2.550), (.076, 2.580)], lo=True, hq=False)
quad('walnut', FACE['T'](-1.256, 1.256, 0, 2.58, .509, 1.0), w=.35)
# 간판
box('walnut', -.69, .69, 2.37, 2.655, .515, .72, 'FLRD')
sweep('walnut', U(.69, .515)[0:0] + [(.69, .72), (.69, .515), (-.69, .515), (-.69, .72)], [(a, b + .155) for a, b in crown])
sweep('walnut', [(.69, .72), (.69, .515), (-.69, .515), (-.69, .72)], [(.006, 2.630), (.070, 2.705), (.076, 2.735)], lo=True, hq=False)
quad('walnut', FACE['T'](-.766, .766, 0, 2.735, .439, .72), w=.35); quad('walnut', FACE['B'](-.76, .76, 2.58, 2.735, 0, .72), w=.3)
W, H, SY = .635, .222, 2.392
low([(FACE['F'](-W, W, SY, SY + H, .505, 0), [(0, 0), (2 * W, 0), (2 * W, H), (0, H)])], 1.35, 'sign')
box('brass', -W - .012, W + .012, SY - .012, SY + H + .012, .508, .515)

# ───── Blender 장면 ─────
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = False
sc.cycles.max_bounces = 3; sc.cycles.diffuse_bounces = 3; sc.view_settings.view_transform = 'Standard'
lin = lambda c: np.where((c := np.asarray(c, float) / 255) <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.clip(c, 0, None) ** (1 / 2.4) - .055)
# 빛: 위 · 앞 · 왼쪽이 조금 밝은 고른 하늘빛. 앞을 보는 면이 정확히 1.0 을 받으므로 구운 색 = 텍스처 색
wb, wc, wd = .60, .22, .22; wa = 1 - wc * 2 / 3
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree
tc, dp, ad, bg = nt.nodes.new('ShaderNodeTexCoord'), nt.nodes.new('ShaderNodeVectorMath'), nt.nodes.new('ShaderNodeMath'), nt.nodes['Background']
dp.operation = 'DOT_PRODUCT'; dp.inputs[1].default_value = (wd, wc, wb); ad.inputs[1].default_value = wa
nt.links.new(tc.outputs['Generated'], dp.inputs[0]); nt.links.new(dp.outputs['Value'], ad.inputs[0]); nt.links.new(ad.outputs[0], bg.inputs['Strength'])
bg.inputs['Color'].default_value = (1, 1, 1, 1)
TARGET = {'walnut': [98, 59, 46], 'walnut_dark': [52, 33, 25], 'marble': [208, 194, 176], 'brass': [160, 133, 84]}  # 원본 4면도 FRONT 에서 잰 색
FILE = {'walnut': 'walnut-wood', 'walnut_dark': 'walnut-wood', 'marble': 'cream-marble', 'brass': 'brushed-brass'}


def material(name, image, gain=(1, 1, 1), emit=False):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree; n.nodes.clear()
    o, t = n.nodes.new('ShaderNodeOutputMaterial'), n.nodes.new('ShaderNodeTexImage'); t.image = image
    s = n.nodes.new('ShaderNodeEmission' if emit else 'ShaderNodeBsdfDiffuse'); x = n.nodes.new('ShaderNodeVectorMath'); x.operation = 'MULTIPLY'; x.inputs[1].default_value = gain
    n.links.new(t.outputs['Color'], x.inputs[0]); n.links.new(x.outputs[0], s.inputs['Color']); n.links.new(s.outputs[0], o.inputs['Surface'])
    return m


def mesh(name, faces, uvs, mat):
    me = bpy.data.meshes.new(name); v = [bl(p) for f in faces for p in f]; k = 0; F = []
    for f in faces: F.append(list(range(k, k + len(f)))); k += len(f)
    me.from_pydata(v, [], F); u = me.uv_layers.new(name='uv')
    u.data.foreach_set('uv', np.array([c for q in uvs for c in q], float).ravel())
    if mat: me.materials.append(mat)
    ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); return ob


detail = []
for k, items in HI.items():
    im = bpy.data.images.load(SRC + FILE[k] + '.jpg'); px = np.asarray(Image.open(SRC + FILE[k] + '.jpg').convert('RGB'))
    g = lin(TARGET[k]) / lin(px).reshape(-1, 3).mean(0)
    detail.append(mesh('hi_' + k, [i[0] for i in items], [i[1] for i in items], material(k, im, tuple(g))))
brass = bpy.data.materials['brass']
for c, s in SPH:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, location=bl(c)); o = bpy.context.object; o.scale = (s[0], s[2], s[1]); o.data.materials.append(brass); detail.append(o)
blank = lambda n: bpy.data.images.new(n, 8, 8)
cards = {}
for polys, _, im in LOW:  # 그림 판도 장면에 두어 둘레 그늘이 자연스럽게
    if im:
        q = polys[0][0]; cards[im] = mesh('card_' + im, [q], [[(0, 0), (1, 0), (1, 1), (0, 1)]], material(im, bpy.data.images.load(SRC + im + '.jpg'), emit=True)); detail.append(cards[im])


# ───── 소품(Tripo 원본 → 면을 줄이고 색을 옮겨 구움) ─────
def prop(name, src, width, x, z, turn, tris, rect):
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=src)
    new = [o for o in bpy.data.objects if o not in before]; o = next(q for q in new if q.type == 'MESH')
    o.parent = None; o.matrix_world = o.matrix_world
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    v = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3)
    lo, hi_ = v.min(0), v.max(0); s = width / (hi_ - lo)[0]; k = -1 if turn else 1
    v = (v - [(lo[0] + hi_[0]) / 2, (lo[1] + hi_[1]) / 2, lo[2]]) * s * [k, k, 1] + bl((x, .88, z))
    o.data.vertices.foreach_set('co', v.ravel()); o.data.update(); o.name = 'hi_' + name
    img = next(n.image for n in o.data.materials[0].node_tree.nodes if n.type == 'TEX_IMAGE'); o.data.materials[0] = material(name, img, GAIN[name])
    for q in new:
        if q is not o: bpy.data.objects.remove(q)
    l = o.copy(); l.data = o.data.copy(); l.name = 'lo_' + name; sc.collection.objects.link(l)
    bpy.ops.object.select_all(action='DESELECT'); l.select_set(True); bpy.context.view_layer.objects.active = l
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.0004); bpy.ops.object.mode_set(mode='OBJECT')
    l.data.calc_loop_triangles(); d = l.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, tris / len(l.data.loop_triangles)); bpy.ops.object.modifier_apply(modifier='d')
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=np.radians(62), island_margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
    u = l.data.uv_layers.active.data; a = np.empty(len(u) * 2); u.foreach_get('uv', a); a = a.reshape(-1, 2); a = (a - a.min(0)) / (a.max(0) - a.min(0)).max()
    u.foreach_set('uv', ((np.array(rect[:2]) + 4 + a * (np.array(rect[2]) - 8)) / [2048, 1024]).ravel())
    for p in l.data.polygons: p.use_smooth = True
    l.hide_render = True; print(name, 'tri', len(l.data.polygons), (v.max(0) - v.min(0)).round(3)); return o, l


GAIN = {'register': (1.31, 1.31, 1.31), 'candy_rack': (1.0, 1.0, 1.0), 'dome_lamp': (1.0, 1.0, 1.0), 'candy_jar': (1.0, 1.0, 1.0)}
T = '/tmp/px/bake/'
src = lambda n, f: T + f if os.path.exists(T + f) else SRC + TRIPO[n] + '.glb'
props = [prop('register', src('register', 'd707ae5f-sample.glb'), .50, 1.35, -.72, True, 2600, (1024, 512, 512)),
         prop('candy_rack', src('candy_rack', '50bcef29-sample_1.glb'), .47, -1.36, -.715, False, 5200, (0, 0, 1024)),
         prop('dome_lamp', src('dome_lamp', '970ba057-sample_______.glb'), .285, -.70, -.66, False, 1000, (1536, 512, 512)),
         prop('candy_jar', src('candy_jar', 'b940e717-sample_______.glb'), .222, -.923, -.66, False, 1100, (1024, 0, 512))]

# ───── 가구 텍스처 자리 배치: 1m 당 픽셀 수를 들어가는 만큼 최대로 ─────
rects = []
for polys, wt, im in LOW:
    q = np.array([c for _, p in polys for c in p]); rects.append((q.max(0) * wt, wt))
# 긴 띠는 접히지 않게 그대로 두되 텍스처 폭을 넘지 않게
PAD = 3 if QUICK else 6
def pack(S):
    p = newPacker(rotation=True); p.add_bin(SIZE, SIZE)
    for i, (s, _) in enumerate(rects):
        a = np.ceil(s * S).astype(int) + PAD * 2
        if max(a) > SIZE: return None
        p.add_rect(int(a[0]), int(a[1]), i)
    p.pack(); r = p.rect_list(); return r if len(r) == len(rects) else None
a, b, best = 50, 1200, None
while b - a > 3:
    m = (a + b) / 2; r = pack(m)
    if r: a, best = m, (m, r)
    else: b = m
S, place = best; print('차트', len(rects), '1m 당', round(S), 'px')
UV = [None] * len(LOW); PIX = {}
for _, x, y, w_, h_, i in place:
    polys, wt, im = LOW[i]; a = np.ceil(rects[i][0] * S).astype(int) + PAD * 2; rot = (w_, h_) != tuple(a)
    f = lambda c: ((x + PAD + (c[1] if rot else c[0]) * wt * S) / SIZE, (y + PAD + (rects[i][0][0] * S - c[0] * wt * S if rot else c[1] * wt * S)) / SIZE)
    UV[i] = [[f(c) for c in p] for _, p in polys]
    if im: PIX[im] = (x + PAD, y + PAD, rects[i][0] * S, rot)
lowob = mesh('lo_furniture', [p for polys, _, _ in LOW for p, _ in polys], [u for us in UV for u in us], None); lowob.hide_render = True


def bake(ob, sources, w, h, ext, ray):
    im = bpy.data.images.new('bake_' + ob.name, w, h, float_buffer=True, alpha=True); im.colorspace_settings.name = 'Non-Color'; im.generated_color = (0, 0, 0, 0)
    m = bpy.data.materials.new('b_' + ob.name); m.use_nodes = True; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; m.node_tree.nodes.active = t
    ob.data.materials.clear(); ob.data.materials.append(m); ob.hide_render = False
    bpy.ops.object.select_all(action='DESELECT')
    for s in sources: s.select_set(True)
    ob.select_set(True); bpy.context.view_layer.objects.active = ob
    ob.visible_diffuse = ob.visible_glossy = ob.visible_shadow = ob.visible_transmission = False
    bpy.ops.object.bake(type='COMBINED', pass_filter={'DIRECT', 'INDIRECT', 'DIFFUSE', 'EMIT'}, use_selected_to_active=True, cage_extrusion=ext, max_ray_distance=ray, margin=0, use_clear=False)
    ob.hide_render = True
    a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); return a.reshape(h, w, 4)


def grow(a, n):  # 가장자리를 바깥으로 번지게(작게 보일 때 이음새가 비치지 않게)
    import cv2
    rgb, m = a[..., :3].copy(), a[..., 3] > .5
    for _ in range(n):
        k = np.ones((3, 3), np.float32); s = cv2.filter2D(rgb * m[..., None], -1, k, borderType=cv2.BORDER_CONSTANT); c = cv2.filter2D(m.astype(np.float32), -1, k, borderType=cv2.BORDER_CONSTANT)
        new = (~m) & (c > 0); rgb[new] = s[new] / c[new][:, None]; m = m | new
    return rgb


F = grow(bake(lowob, detail, SIZE, SIZE, .045, .11), 8)
tex = srgb(F).clip(0, 1)
for k, (x, y, s, rot) in PIX.items():  # 그림 판은 굽지 않고 원래 그림을 그대로
    w_, h_ = int(round(s[0])), int(round(s[1])); im = Image.open(SRC + k + '.jpg').convert('RGB').resize((w_, h_), Image.LANCZOS)
    q = np.asarray(im)[::-1] / 255.; q = np.pad(q, ((PAD - 2,) * 2, (PAD - 2,) * 2, (0, 0)), 'edge')
    if rot: q = q.transpose(1, 0, 2)[::-1]
    x, y = x - PAD + 2, y - PAD + 2; tex[y:y + q.shape[0], x:x + q.shape[1]] = q
P = np.zeros((1024, 2048, 4), np.float32)
for h_, l in props:
    a = bake(l, [h_], 2048, 1024, .012, .03); m = a[..., 3] > .5; P[m] = a[m]
ptex = srgb(grow(P, 6)).clip(0, 1); alpha = np.ones((1024, 2048))
# 꽃병 그림
V = Image.open(SRC + 'flower_vase.webp'); s = 508 / max(V.size); V = np.asarray(V.resize((int(V.size[0] * s), int(V.size[1] * s)), Image.LANCZOS))[::-1] / 255.
vx, vy, vh, vw = 1538, 2, V.shape[0], V.shape[1]; ptex[0:512, 1536:2048] = V[:, :, :3].mean((0, 1)); alpha[0:512, 1536:2048] = 0
ptex[vy:vy + vh, vx:vx + vw] = V[..., :3]; alpha[vy:vy + vh, vx:vx + vw] = V[..., 3]


# ───── 내보내기 ─────
def tris(ob):
    me = ob.data; me.calc_loop_triangles(); n = len(me.loops)
    vi = np.empty(n, int); me.loops.foreach_get('vertex_index', vi); co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)[vi]
    uv = np.empty(n * 2); me.uv_layers.active.data.foreach_get('uv', uv); t = np.empty(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get('loops', t)
    return np.stack([co[:, 0], co[:, 2], -co[:, 1]], 1), uv.reshape(-1, 2), t.reshape(-1, 3)


def globe(c, r):  # 둥근 등: 텍스처 안 밝은 점 하나를 씀
    la, lo = np.radians(np.linspace(-90, 90, 8)), np.radians(np.linspace(0, 360, 15)); p, t = [], []
    for a in la: p += [(c[0] + r * np.cos(a) * np.sin(b), c[1] + r * np.sin(a), c[2] - r * np.cos(a) * np.cos(b)) for b in lo]
    for i in range(7):
        for j in range(14):
            k = i * 15 + j; t += [(k, k + 15, k + 1), (k + 1, k + 15, k + 16)]
    p = np.array(p); t = np.array(t)[:, ::-1]; n = (p - c) / r
    f = .5 + .5 * np.clip(-n[:, 2] * .6 + n[:, 1] * .5, -1, 1)
    return p, np.stack([np.full(len(p), 2038 / 2048), (100 + f * 128) / 1024], 1), t
xs = np.linspace(0, 1, 148)[:, None, None]; ptex[90:238, 2030:2046] = (1 - xs) * np.array([.96, .83, .62]) + xs * np.array([1, .97, .89]); alpha[90:238, 2030:2046] = 1


def join(L):
    k, p, u, t = 0, [], [], []
    for a, b, c in L: p.append(a); u.append(b); t.append(c + k); k += len(a)
    return np.concatenate(p), np.concatenate(u), np.concatenate(t)


def stand(x):  # 둥근 등 받침(황동): 가로 단면을 돌린 것, 색은 스탠드 텍스처의 황동 자리
    pr = [(.05, 2.58), (.05, 2.596), (.018, 2.606), (.014, 2.63), (.034, 2.648), (.040, 2.660), (0, 2.662)]; p, t, u = [], [], []
    for i, (r, y) in enumerate(pr):
        for j in range(11):
            a = 2 * np.pi * j / 10; p.append((x + r * np.sin(a), y, .685 - r * np.cos(a))); u.append(BR + (.5 + .5 * np.cos(a)) * np.array([0, .024]))
    for i in range(len(pr) - 1):
        for j in range(10): k = i * 11 + j; t += [(k, k + 1, k + 11), (k + 1, k + 12, k + 11)]
    return np.array(p), np.array(u), np.array(t)
xs = np.linspace(0, 1, 40)[:, None, None]; ptex[260:300, 2030:2046] = srgb((1 - xs) * lin([88, 68, 36]) + xs * lin([205, 172, 112])); alpha[260:300, 2030:2046] = 1; BR = np.array([2038 / 2048, 268 / 1024])


def vase():  # 병 = 옆모습을 돌린 입체(그림을 앞에서 비춤), 꽃 = 엇갈린 그림 판 3장
    hgt = .43; sc_ = hgt / 736; cx, cz = .90, -.70; X_ = lambda px: (356 - px) * sc_; Y_ = lambda py: .88 + (736 - py) * sc_
    uv = lambda px, py: ((vx + px * s) / 2048, (vy + (736 - py) * s) / 1024); p, u, t = [], [], []
    gx, gy = np.r_[0, np.linspace(70, 640, 11), 706], np.r_[0, np.linspace(70, 440, 8)]  # 꽃다발 = 앞뒤로 볼록한 면에 그림을 비춤
    for sd in (-1, 1):
        k, m = len(p), len(gx)
        for py in gy:
            for px in gx:
                d = .105 * np.sqrt(max(0, 1 - ((px - 356) / 300) ** 2 - ((py - 265) / 205) ** 2)); p.append((cx + X_(px), Y_(py), cz + sd * d)); u.append(uv(px, py))
        for i in range(len(gy) - 1):
            for j in range(m - 1): q = k + i * m + j; t += [(q, q + 1, q + m), (q + 1, q + m + 1, q + m)]
    rows = [(405, 272, 448), (445, 278, 434), (470, 269, 442), (510, 242, 470), (565, 226, 484), (620, 231, 480), (670, 249, 466), (710, 271, 446), (730, 284, 429)]; k0, N = len(p), 14
    for py, l, r in rows:
        for j in range(N + 1):
            a = 2 * np.pi * j / N; R_ = (r - l) / 2; m = (l + r) / 2; p.append((cx + R_ * sc_ * np.sin(a), Y_(py), cz - R_ * sc_ * np.cos(a))); u.append(uv(m - R_ * .97 * np.sin(a), py))
    for i in range(len(rows) - 1):
        for j in range(N): k = k0 + i * (N + 1) + j; t += [(k + N + 1, k + N + 2, k), (k + 1, k, k + N + 2)]
    return np.array(p), np.array(u), np.array(t)


fur = tris(lowob)
pro = join([tris(l) for _, l in props] + [globe(np.array((x, 2.728, .685)), .072) for x in (-.90, .90)] + [stand(x) for x in (-.90, .90)] + [vase()])


def webp(rgb, al=None):
    q = (np.dstack([rgb, al]) if al is not None else rgb)[::-1]; b = io.BytesIO(); Image.fromarray((q * 255 + .5).astype(np.uint8)).save(b, 'WEBP', quality=90, method=6); return b.getvalue()


def glb(parts, path):
    bin_, views, acc, prim, mats, texs, imgs = b'', [], [], [], [], [], []
    def view(d, target=None):
        nonlocal bin_
        v = {'buffer': 0, 'byteOffset': len(bin_), 'byteLength': len(d)}
        if target: v['target'] = target
        views.append(v); bin_ += d + b'\0' * (-len(d) % 4); return len(views) - 1
    for i, (name, (p, u, t), img, mask) in enumerate(parts):
        key, ix, inv = np.unique(np.round(np.c_[p, u], 5), axis=0, return_index=True, return_inverse=True); p, u, t = p[ix].astype('<f4'), u[ix].astype('<f4').copy(), inv.ravel()[t].astype('<u2'); u[:, 1] = 1 - u[:, 1]
        t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
        n = len(acc); acc += [{'bufferView': view(p.tobytes(), 34962), 'componentType': 5126, 'count': len(p), 'type': 'VEC3', 'min': p.min(0).tolist(), 'max': p.max(0).tolist()},
                              {'bufferView': view(u.tobytes(), 34962), 'componentType': 5126, 'count': len(u), 'type': 'VEC2'}, {'bufferView': view(t.tobytes(), 34963), 'componentType': 5123, 'count': t.size, 'type': 'SCALAR'}]
        imgs.append({'bufferView': view(img), 'mimeType': 'image/webp'}); texs.append({'extensions': {'EXT_texture_webp': {'source': i}}, 'sampler': 0})
        m = {'name': name, 'pbrMetallicRoughness': {'baseColorTexture': {'index': i}, 'metallicFactor': 0, 'roughnessFactor': 1}, 'extensions': {'KHR_materials_unlit': {}}}
        if mask: m.update(alphaMode='MASK', alphaCutoff=.5, doubleSided=True)
        mats.append(m); prim.append({'attributes': {'POSITION': n, 'TEXCOORD_0': n + 1}, 'indices': n + 2, 'material': i}); print(name, '점', len(p), '삼각형', len(t), '그림', round(len(img) / 1024), 'KB')
    ext = ['KHR_materials_unlit', 'EXT_texture_webp']
    j = {'asset': {'version': '2.0', 'generator': 'build_confiserie.py'}, 'extensionsUsed': ext, 'extensionsRequired': ext[1:], 'scene': 0, 'scenes': [{'nodes': list(range(len(prim)))}],
         'nodes': [{'name': m['name'], 'mesh': i} for i, m in enumerate(mats)], 'meshes': [{'name': m['name'], 'primitives': [q]} for m, q in zip(mats, prim)], 'materials': mats, 'textures': texs, 'images': imgs,
         'samplers': [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 33071, 'wrapT': 33071}], 'accessors': acc, 'bufferViews': views, 'buffers': [{'byteLength': len(bin_)}]}
    js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
    open(path, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(bin_)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(bin_), b'BIN\0') + bin_)
    print(path, round(os.path.getsize(path) / 1e6, 2), 'MB')


glb([('confiserie', fur, webp(tex), False), ('confiserie_props', pro, webp(ptex, alpha), True)], '/tmp/px/bar_snack_quick.glb' if QUICK else OUT)
if QUICK or '--save' in sys.argv:
    Image.fromarray((tex[::-1] * 255).astype(np.uint8)).save('/tmp/px/atlas1.png'); Image.fromarray((np.dstack([ptex, alpha])[::-1] * 255).astype(np.uint8)).save('/tmp/px/atlas2.png')
