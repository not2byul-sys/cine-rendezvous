#!/usr/bin/env python3
"""공중전화 박스 → box/models/phone_booth.glb (12/23 22:58 서인님 첨부 그림: 부스 · 문 · 전화기 · 수화기)
움직이는 것은 이름 있는 마디로 분리: pb_door(경첩 축) · pb_handset · pb_wheel(다이얼). 동작 = models/phone/phone_booth.js
부스 몸통 = 매점 · 카페와 같은 굽기 / 문 · 옆 유리벽 · 간판 · 전화기 = 첨부 그림을 그대로 입힘. 상자 .95 × 2.4 × .95, 앞 = -Z, 화면 왼쪽 = +X"""
import sys, os
B = open('box/build_confiserie.py').read(); CF = 'box/models/phone/src/'
cut = lambda a, b: B[B.index(a):B.index(b)]
exec(B[:B.index('# ───── 카운터: 앞')])
import cv2
OUT = os.path.abspath('box/models/phone_booth.glb'); PHOTO = '--photo' in sys.argv  # --photo: 굽지 않고 앞서 구운 그림을 씀
rd = lambda n: np.asarray(Image.open(CF + n + '.png').convert('RGBA')).astype(np.float32)
# ───── 부스 몸통(굽기) ─────
X, ZF, ZB, R = .45, -.44, .475, .055; DX = .352; YB, YD, YT = .093, 1.838, 2.06; ZI, XI, ZW, YC = -.37, .41, .40, 1.90
ph, pl = ring(X, ZF, ZB, R, 13), ring(X, ZF, ZB, R, 5)
sweep('brass', ph, [(.018, 0), (.018, .082), (.012, .090), (0, YB)]); sweep('brass', pl, [(.018, 0), (.018, .086), (0, YB)], lo=True, hq=False)
for s in (1, -1):
    for k, lo_ in ((13, False), (5, True)):
        a = arc(X - R, ZF + R, R, 0, -90, k); a = [(X, -.335)] + a + [(DX, ZF)]
        if s < 0: a = [(-x, z) for x, z in a][::-1]
        sweep('walnut', a, [(0, YB), (0, YT)], lo=lo_, hq=not lo_, grain='v')
    f = 'L' if s > 0 else 'R'; g = 'R' if s > 0 else 'L'
    quad('walnut', FACE[f](s * X, s * X, YB, YT, .375, ZB), 'v'); quad('walnut', FACE[f](s * X, s * X, YD, YT, -.335, .375)); panel((s * X, 1.875, .345 if s > 0 else -.305), (0, 0, -1) if s > 0 else (0, 0, 1), .65, .145, .012)
    quad('walnut', FACE[g](s * DX, s * DX, YB, YD, ZF, ZI), 'v')
    # 옆 유리벽: 빛이 들어오는 틈을 만들기 위한 뼈대(자세한 모형 전용)
    x0, x1 = sorted((s * XI, s * X))
    for z0, z1 in ((-.335, -.262), (-.105, -.063), (.101, .141), (.302, .375)): box('walnut', x0, x1, YB, YD, z0, z1, '', 'v')
    for y0, y1 in ((YB, .62), (.875, .92), (1.170, 1.21), (1.47, 1.51), (1.77, YD)): box('walnut', x0, x1, y0, y1, -.335, .375, '')
quad('walnut', FACE['F'](-DX, DX, YD, YT, ZF, 0)); quad('walnut', FACE['D'](-DX, DX, YD, 0, ZF, ZI)); quad('walnut', FACE['B'](-DX, DX, YD, YC, 0, ZI)); sweep('walnut', [(DX, ZF), (-DX, ZF)], [(0, YD), (.008, YD + .003), (.008, YD + .016), (0, YD + .022)])
sweep('walnut', ph, [(0, 2.040), (.012, 2.046), (.013, 2.068), (.021, 2.076), (.025, 2.090), (.022, 2.104), (.012, 2.110), (.022, 2.117), (.025, 2.128), (.020, 2.140), (0, 2.144), (-.012, 2.150), (-.014, 2.163), (-.030, 2.166), (-.032, 2.178)])
sweep('walnut', pl, [(0, 2.042), (.013, 2.05), (.025, 2.090), (.025, 2.130), (.018, 2.142), (-.012, 2.150), (-.032, 2.178)], lo=True, hq=False)
quad('walnut', FACE['T'](-X + .03, X - .03, 0, 2.178, ZF + .03, ZB))
quad('walnut_dark', FACE['T'](-XI, XI, 0, YB, ZF, ZW)); quad('walnut', FACE['D'](-XI, XI, YC, 0, ZI, ZW)); quad('walnut', FACE['F'](-XI, XI, YB, YC, ZW, 0), 'v')
for y0, h in ((1.14, .66), (.22, .66)): panel((.31, y0, ZW), (-1, 0, 0), .62, h, .020)
SY = 1.03; box('walnut', -.33, .33, SY - .026, SY, .215, ZW, 'FTDLR'); sweep('walnut', [(.33, ZW), (.33, .215), (-.33, .215), (-.33, ZW)], [(0, SY - .026), (.006, SY - .020), (.007, SY - .008), (0, SY)])
for x in (.22, -.22): box('walnut', x - .012, x + .012, .90, SY - .026, .345, ZW, 'FLR', 'v'); box('walnut', x - .012, x + .012, .955, SY - .026, .26, .345, 'FDLR')
# 전화기 자리(그늘용)
PX, PY0, PW, PH, PD = -.045, 1.082, .2185, .43, .118
hi_only = lambda: box('walnut_dark', PX - PW / 2, PX + PW / 2, PY0, PY0 + PH, ZW - PD, ZW - .004, '')
hi_only()
if not PHOTO:
    FX = cut('# ───── Blender 장면', '# ───── 소품(Tripo').replace("'walnut': [98, 59, 46], 'walnut_dark': [52, 33, 25]", "'walnut': [128, 70, 37], 'walnut_dark': [84, 46, 26]").replace("'brass': [160, 133, 84]", "'brass': [168, 128, 76]")
    exec(FX)
    l = bpy.data.lights.new('lamp', 'POINT'); l.energy = 4.6; l.color = (1, .90, .76); l.shadow_soft_size = .07; o = bpy.data.objects.new('lamp', l); sc.collection.objects.link(o); o.location = bl((0, 1.80, -.05))
    props = []; exec(cut('# ───── 가구 텍스처 자리 배치', "F = grow(bake"))
    tex = srgb(grow(bake(lowob, detail, SIZE, SIZE, .034, .085), 8)).clip(0, 1); exec(cut('def tris(ob):', 'def globe(c, r)')); fp, fu, ft = tris(lowob); np.savez('/tmp/px/phone_bake.npz', tex=tex, fp=fp, fu=fu, ft=ft)
z = np.load('/tmp/px/phone_bake.npz'); tex, fp, fu, ft = z['tex'], z['fp'], z['fu'], z['ft']
exec(cut('def webp(rgb', 'def glb(parts'))

# ───── 그림을 입힌 부분 ─────
N = {}  # 마디 → 재질 → 조각
def put(node, mat, p, uv, t, sh=1., n=None):
    m = N.setdefault(node, {}).setdefault(mat, dict(p=[], u=[], c=[], n=[], t=[], k=0)); p = np.asarray(p, float); m['p'].append(p); m['u'].append(np.zeros((len(p), 2)) if uv is None else np.asarray(uv, float)); m['c'].append(np.broadcast_to(np.asarray(sh, float).reshape(-1, 1), (len(p), 3)) if np.ndim(sh) else np.full((len(p), 3), sh)); m['n'].append(np.zeros((len(p), 3)) if n is None else np.asarray(n, float)); m['t'].append(np.asarray(t, int).reshape(-1, 3) + m['k']); m['k'] += len(p)
def face(node, mat, q, uv, out, sh=1.):
    q = np.array(q, float); n = np.cross(q[1] - q[0], q[2] - q[0]); put(node, mat, q, uv, [(0, 1, 2), (0, 2, 3)] if n @ np.array(out, float) > 0 else [(0, 2, 1), (0, 3, 2)], sh)
# 그림판 1(부스): 2048 × 2048
A = np.zeros((2048, 2048, 3), np.float32); door, bf, bo = rd('door'), rd('booth_front'), rd('booth_open')
wood = door[300:760, 72:116, :3].copy()
def solid(a): m = (a[..., 3] > 250).astype(np.uint8); m = cv2.erode(m, np.ones((3, 3), np.uint8)); bad = (1 - m).astype(np.uint8); near = cv2.dilate(m, np.ones((15, 15), np.uint8)); r = a[..., :3].copy(); r[m == 0] = 0; w_ = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 4); f = cv2.GaussianBlur(r, (0, 0), 4) / np.maximum(w_, 1e-3)[..., None]; r[m == 0] = f[m == 0]; return r
D = solid(door)
def patch(img, y0, y1, x0, x1, sy, f=14):  # 같은 세로 기둥의 다른 높이에서 베껴 덮음(가장자리는 섞음)
    h, w = y1 - y0, x1 - x0; m = np.zeros((h, w), np.float32); m[f:-f, 3:-3] = 1; m = cv2.GaussianBlur(m, (0, 0), 5)[..., None]; img[y0:y1, x0:x1] = img[y0:y1, x0:x1] * (1 - m) + img[sy:sy + h, x0:x1] * m
patch(D, 740, 900, 677, 731, 560); patch(D, 890, 1050, 677, 731, 1070)
Sd = D.copy(); 
for y, s_ in ((135, 300), (835, 560), (1595, 1200)): patch(Sd, y, y + 150, 60, 96, s_)
DC = (67, 58, 724, 1929); SC_ = (67, 58, 724, 1890)
put_img = lambda im, x, y, w, h: A.__setitem__((slice(y, y + h), slice(x, x + w)), cv2.resize(np.ascontiguousarray(im), (w, h), interpolation=cv2.INTER_AREA if im.shape[0] > h else cv2.INTER_CUBIC).clip(0, 255))
put_img(D[DC[1]:DC[3], DC[0]:DC[2]], 0, 0, 640, 1824); put_img(Sd[SC_[1]:SC_[3], SC_[0]:SC_[2]], 648, 0, 640, 1784)
sg = solid(bf); put_img(sg[318:434, 174:643], 1300, 0, 740, 183); put_img(sg[50:222, 330:486], 1300, 200, 312, 344); put_img(wood, 1700, 200, 88, 460); put_img(sg[1752:1796, 170:640], 1300, 560, 380, 36)
put_img(solid(bo)[470:512, 335:470], 1300, 610, 270, 84)
XH = [(132, 282), (321, 476), (514, 662)]; YH = [(124, 402), (440, 722), (759, 1042), (1080, 1360)]
def lattice(node, C, ax0, ay0, aw, ah, pos, out, sh, holes=True):  # pos(u, v) → 3D, u · v 는 0~1
    x_ = [C[0]] + [v for a, b in XH for v in (a - 3, b + 4)] + [C[2]]; y_ = [C[1]] + [v for a, b in YH for v in (a - 3, b + 4)] + [C[3]]; U = lambda x: (x - C[0]) / (C[2] - C[0]); V = lambda y: (y - C[1]) / (C[3] - C[1])
    for j in range(len(y_) - 1):
        rows = [(0, len(x_) - 1)] if j % 2 == 0 else [(i, i + 1) for i in range(0, len(x_) - 1, 2)]
        for a, b in rows:
            q = [(U(x_[a]), V(y_[j + 1])), (U(x_[b]), V(y_[j + 1])), (U(x_[b]), V(y_[j])), (U(x_[a]), V(y_[j]))]
            face(node, 'booth_photo', [pos(*k) for k in q], [(ax0 + 1.5 + k[0] * (aw - 3), ay0 + 1.5 + k[1] * (ah - 3)) for k in q], out, sh)
    return [(U(a - 3), U(b + 4)) for a, b in XH], [(V(a - 3), V(b + 4)) for a, b in YH]
WUV = lambda k=0: [(1704, 210), (1784, 210), (1784, 640), (1704, 640)]
def reveals(node, xs, ys, pin, pout, sh):  # 유리 칸의 두께
    for a, b in xs:
        for c, d in ys:
            m = (np.array(pin((a + b) / 2, (c + d) / 2)) + pout((a + b) / 2, (c + d) / 2)) / 2
            for (p, q), s_ in ((((a, c), (b, c)), .55), (((a, d), (b, d)), .95), (((a, c), (a, d)), .75), (((b, c), (b, d)), .75)):
                Q = [pin(*p), pin(*q), pout(*q), pout(*p)]; face(node, 'booth_photo', Q, [(1710, 230), (1710, 230 + (90 if p[1] == q[1] else 130)), (1740, 230 + (90 if p[1] == q[1] else 130)), (1740, 230)], m - np.mean(Q, 0), sh * s_)
# 문: 경첩 = 화면 오른쪽(-X). 마디 원점 = 경첩 축
HX, HZ = -DX, ZF + .006; dw, dt = 2 * DX - .006, .034; dy0, dy1 = YB + .004, YD - .003
dp = lambda z_: (lambda u, v: (.003 + u * dw, dy1 - v * (dy1 - dy0), z_))
xs, ys = lattice('pb_door', DC, 0, 0, 640, 1824, dp(0), (0, 0, -1), 1.); lattice('pb_door', DC, 0, 0, 640, 1824, dp(dt), (0, 0, 1), .74); reveals('pb_door', xs, ys, dp(0), dp(dt), 1.)
for q, o_ in (([dp(0)(0, 0), dp(0)(0, 1), dp(dt)(0, 1), dp(dt)(0, 0)], (-1, 0, 0)), ([dp(0)(1, 0), dp(0)(1, 1), dp(dt)(1, 1), dp(dt)(1, 0)], (1, 0, 0)), ([dp(0)(0, 0), dp(0)(1, 0), dp(dt)(1, 0), dp(dt)(0, 0)], (0, 1, 0))): face('pb_door', 'booth_photo', q, [(1710, 210), (1710, 650), (1770, 650), (1770, 210)], o_, .8)
def pane(node, q): q = np.array(q, float); n = np.cross(q[1] - q[0], q[2] - q[0]); n /= np.linalg.norm(n); put(node, 'glass_pane', q, None, [(0, 1, 2), (0, 2, 3)], 1., np.repeat(n[None], 4, 0))
pane('pb_door', [dp(dt / 2)(u, v) for u, v in ((xs[0][0], ys[-1][1]), (xs[-1][1], ys[-1][1]), (xs[-1][1], ys[0][0]), (xs[0][0], ys[0][0]))])
def tube(node, mat, path, rad, uv=None, n=8, sh=None, cap=True, flat=1.):
    P_ = np.array(path, float); m = len(P_); rad = np.broadcast_to(np.asarray(rad, float), (m,)); T_ = np.gradient(P_, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; ref = np.array([0, 0, 1.]) if np.abs(T_[:, 2]).max() < .9 else np.array([1., 0, 0]); a = np.linspace(0, 2 * np.pi, n + 1); p, q, t = [], [], []
    for i in range(m):
        x = np.cross(T_[i], ref); x /= np.linalg.norm(x); y = np.cross(T_[i], x)
        for b in a: d = x * np.cos(b) + y * np.sin(b) * flat; p.append(P_[i] + d * rad[i]); q.append(d / np.linalg.norm(d))
    for i in range(m - 1):
        for j_ in range(n): k = i * (n + 1) + j_; t += [(k, k + n + 1, k + 1), (k + 1, k + n + 1, k + n + 2)]
    p, q, t = np.array(p), np.array(q), np.array(t)
    if cap:
        for i, s_ in ((0, -1), (m - 1, 1)): k = len(p); p = np.r_[p, P_[i][None] + T_[i] * s_ * rad[i] * .35]; q = np.r_[q, T_[i][None] * s_]; t = np.r_[t, [(k, i * (n + 1) + j_, i * (n + 1) + j_ + 1) for j_ in range(n)]]
    f = p[t]; nn = np.cross(f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]); g = q[t].mean(1); t[(nn * g).sum(1) < 0] = t[(nn * g).sum(1) < 0][:, ::-1]; put(node, mat, p, None if uv is None else np.tile(uv, (len(p), 1)), t, 1. if sh is None else sh, q)
def lathe(node, mat, rows, o, ax, n=20, uvf=None, sh=1.):  # rows = (반지름, 축 방향 거리)
    ax = np.array(ax, float); x = np.cross(ax, [0, 1, 0.]) if abs(ax[1]) < .9 else np.array([1., 0, 0]); x /= np.linalg.norm(x); y = np.cross(ax, x); r_, h_ = np.array(rows, float).T; dr, dh = np.gradient(r_), np.gradient(h_); a = np.linspace(0, 2 * np.pi, n + 1); d = np.outer(np.cos(a), x) + np.outer(np.sin(a), y); p, q, t = [], [], []
    for i in range(len(r_)):
        nn = np.array([dh[i], -dr[i]]); nn /= np.linalg.norm(nn) + 1e-9; p.append(np.array(o) + d * r_[i] + ax * h_[i]); q.append(d * nn[0] + ax * nn[1])
    p, q = np.concatenate(p), np.concatenate(q); s_ = np.sign((q * (p - np.array(o) - ax * h_.mean())).sum()); q *= s_ or 1
    for i in range(len(r_) - 1):
        for j_ in range(n): k = i * (n + 1) + j_; t += [(k, k + n + 1, k + 1), (k + 1, k + n + 1, k + n + 2)]
    t = np.array(t); f = p[t]; nn = np.cross(f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]); ok = np.linalg.norm(nn, axis=1) > 1e-10; t, nn = t[ok], nn[ok]; g = q[t].mean(1); bad = (nn * g).sum(1) < 0; t[bad] = t[bad][:, ::-1]; put(node, mat, p, None if uvf is None else uvf(p), t, sh, q)
hx = .003 + (703 - DC[0]) / (DC[2] - DC[0]) * dw; hy = lambda py: dy1 - (py - DC[1]) / (DC[3] - DC[1]) * (dy1 - dy0)
for py in (775, 1003): lathe('pb_door', 'brass', [(0, .012), (.010, .012), (.013, .008), (.0155, .003), (.016, 0)], (hx, hy(py), 0), (0, 0, -1), 14); tube('pb_door', 'brass', [(hx, hy(py), -.008), (hx, hy(py), -.022), (hx, hy(py), -.027)], [.006, .006, .008], n=8)
tube('pb_door', 'brass', [(hx, hy(765), -.027), (hx, hy(775), -.027), (hx, hy(889), -.027), (hx, hy(1003), -.027), (hx, hy(1013), -.027)], [.0055, .0068, .006, .0068, .0055], n=8)
# 옆 유리벽(바깥 · 안) + 간판 + 구슬등 + 천장등
for s in (1, -1):
    sp = lambda x_: (lambda u, v: (x_, YD - v * (YD - YB), -.335 + (u if s > 0 else 1 - u) * .71)); a, b = sp(s * X), sp(s * XI)
    xs, ys = lattice('booth', SC_, 648, 0, 640, 1784, a, (s, 0, 0), 1.); lattice('booth', SC_, 648, 0, 640, 1784, b, (-s, 0, 0), .60); reveals('booth', xs, ys, a, b, .85)
    c = sp(s * .43); pane('booth', [c(u, v) for u, v in ((xs[0][0], ys[-1][1]), (xs[-1][1], ys[-1][1]), (xs[-1][1], ys[0][0]), (xs[0][0], ys[0][0]))])
    for z0, z1 in ((ZI, -.335), (.375, ZW)): face('booth', 'booth_photo', FACE['R' if s > 0 else 'L'](s * XI, s * XI, YB, YC, z0, z1), [(1704, 650), (1784, 650), (1784, 210), (1704, 210)], (-s, 0, 0), .55)
    face('booth', 'booth_photo', FACE['R' if s > 0 else 'L'](s * XI, s * XI, YD, YC, ZI, ZW), [(1704, 400), (1704, 640), (1784, 640), (1784, 400)], (-s, 0, 0), .55)
    face('booth', 'booth_photo', FACE['B'](*sorted((s * DX, s * XI)), YB, YC, 0, ZI), [(1704, 650), (1784, 650), (1784, 210), (1704, 210)], (0, 0, 1), .5)
sw = .3165; face('booth', 'booth_photo', FACE['F'](-sw, sw, 1.868, 2.026, ZF - .004, 0), [(1301, 182), (2039, 182), (2039, 1), (1301, 1)], (0, 0, -1))
for q, o_ in ((FACE['T'](-sw, sw, 0, 2.026, ZF - .004, ZF), (0, 1, 0)), (FACE['D'](-sw, sw, 1.868, 0, ZF - .004, ZF), (0, -1, 0))): face('booth', 'booth_photo', q, [(1710, 230)] * 2 + [(1712, 260)] * 2, o_, .8)
an = np.radians(np.linspace(-66, 90, 13)); lathe('booth', 'booth_photo', [(.0985 * np.cos(q), 2.301 + .0985 * np.sin(q)) for q in an][::-1], (0, 0, 0), (0, 1, 0), 20, lambda p: np.c_[1456 - p[:, 0] / .0989 * 138, 206 + (2.3995 - p[:, 1]) / .1975 * 270])
lathe('booth', 'brass', [(.040, 2.215), (.058, 2.213), (.058, 2.203), (.049, 2.199), (.049, 2.188), (.062, 2.184), (.062, 2.174)], (0, 0, 0), (0, 1, 0), 18)
lathe('booth', 'booth_photo', [(0, 1.856), (.03, 1.858), (.058, 1.867), (.076, 1.882), (.082, 1.8995)], (0, 0, -.04), (0, 1, 0), 18, lambda p: np.c_[1435 + (p[:, 0]) / .082 * 88, 625 + (1.8995 - p[:, 1]) / .0435 * 46], 1.08)

# ───── 전화기 ─────
T = np.zeros((1536, 1536, 3), np.float32); pp = rd('payphone')[..., :3]; fx0, fx1, fy0, fy1 = 300, 935, 126, 1489; FWp, FHp = 691, 1363
put2 = lambda im, x, y, w, h: T.__setitem__((slice(y, y + h), slice(x, x + w)), cv2.resize(np.ascontiguousarray(im), (w, h), interpolation=cv2.INTER_AREA if im.shape[0] > h else cv2.INTER_CUBIC).clip(0, 255))
fr = cv2.resize(pp[fy0:fy1, fx0:fx1], (FWp, FHp), interpolation=cv2.INTER_CUBIC); K_ = FWp / (fx1 - fx0)
# 네 모서리: 둥근 바깥의 배경(회색 번짐)을 검정으로
rx, ry = 66, 66; yy, xx = np.mgrid[0:FHp, 0:FWp].astype(np.float32); ddx = np.maximum(np.maximum(rx - xx, xx - (FWp - rx)), 0); ddy = np.maximum(np.maximum(ry - yy, yy - (FHp - ry)), 0); m = np.clip(np.hypot(ddx, ddy) - rx + 3, 0, 4)[..., None] / 4; fr = fr * (1 - m) + np.array([24, 23, 22]) * m
put2(fr, 0, 0, FWp, FHp); cxp, cyp = (653 - fx0) * K_, 690 - fy0
sd = pp[640:1300, 186:284]; put2(sd, 1230, 0, 200, 900)
# 다이얼 판: 어두운 판 + 구멍 10개(숫자 각도에 맞춤 · 원본 그림은 9개라 맞춰 다시 찍음)
TH = [25, 57, 90, 121, 149, 176.5, 202.5, 230.7, 260, 288.6]; W_, wr = 560, 178.; sc_ = W_ / 2 / 182; gy, gx = np.mgrid[0:W_, 0:W_].astype(np.float32); ux, uy = (gx - W_ / 2 + .5) / sc_, (gy - W_ / 2 + .5) / sc_; rr = np.hypot(ux, uy); th = np.degrees(np.arctan2(-uy, ux))
bs = fr[int(cyp - 60):int(cyp + 30), int(cxp + 118):int(cxp + 150)].reshape(-1, 3); print('판 색', bs.mean(0)); wh = np.full((W_, W_, 3), 0, np.float32) + np.array([74, 69, 63]) * (1 + .16 * np.sin(np.radians(2 * th + 40)))[..., None] * (1 + .05 * np.random.default_rng(1).normal(0, 1, (W_, W_, 1)))
edge = np.exp(-((rr - 173) / 3.) ** 2) + .6 * np.exp(-((rr - 112) / 2.5) ** 2); wh += edge[..., None] * np.array([95, 88, 76])
hcx, hcy = (614 - fx0) * K_, 545 - fy0; ho = cv2.getRectSubPix(fr.astype(np.float32), (84, 84), (float(hcx), float(hcy)))
for t_ in TH:
    c_, s_ = np.cos(np.radians(t_)), np.sin(np.radians(t_)); px, py = 143 * c_, -143 * s_; r2 = np.hypot(ux - px, uy - py); w_ = np.clip((36.5 - r2) / 2.5, 0, 1)[..., None]; s2 = cv2.remap(ho, (ux - px + 41.5).astype(np.float32), (uy - py + 41.5).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); wh = wh * (1 - w_) + s2 * w_
put2(wh, 700, 0, W_ - 40, W_ - 40); WS = (W_ - 40) / W_
hs = solid(rd('handset'))
for i, (c_, ax_, src) in enumerate((((603, 312), (103, 212), 0), ((565, 1560), (118, 240), 1))):  # 귀 · 입 쪽 둥근 면(기울어진 타원 → 원)
    gy, gx = np.mgrid[0:256, 0:256].astype(np.float32) / 127.5 - 1; T[540:796, 700 + i * 262:956 + i * 262] = cv2.remap(hs, (c_[0] + gx * ax_[0]).astype(np.float32), (c_[1] + gy * ax_[1]).astype(np.float32), cv2.INTER_AREA)
put2(pp[575:612, 212:284], 700, 820, 128, 64)
pz = ZW - PD; mx = lambda px: PX + PW / 2 - px / FWp * PW; my = lambda py: PY0 + PH - py / FHp * PH; muv = lambda p: np.c_[(PX + PW / 2 - p[:, 0]) / PW * FWp, (PY0 + PH - p[:, 1]) / PH * FHp]
def rrect(w, h, r, k=6): return np.concatenate([np.c_[cx + r * np.cos(a), cy + r * np.sin(a)] for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)) for a in [np.radians(np.linspace(a0, a0 + 90, k))]])
cen = np.array([PX, PY0 + PH / 2]); bv = .016; L_ = []
for q in np.radians((0, 30, 60, 90)): i_ = bv * (1 - np.cos(q)); L_.append((rrect(PW - 2 * i_, PH - 2 * i_, .021 - i_ * .5) + cen, pz + bv - bv * np.sin(q)))
m_ = len(L_[0][0])
for (a, za), (b, zb) in zip(L_, L_[1:]):
    p = np.r_[np.c_[a, np.full(m_, za)], np.c_[b, np.full(m_, zb)]]; t = [f for i in range(m_) for f in ((i, (i + 1) % m_, m_ + i), ((i + 1) % m_, m_ + (i + 1) % m_, m_ + i))]; f = p[np.array(t)]; nn = np.cross(f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]); g = f.mean(1) - [*cen, ZW]; t = np.array(t); bad = (nn * g).sum(1) < 0; t[bad] = t[bad][:, ::-1]; put('phone', 'phone', p, muv(p), t)
b, zb = L_[-1]; p = np.r_[[[*cen, zb]], np.c_[b, np.full(m_, zb)]]; put('phone', 'phone', p, muv(p), [(0, 1 + (i + 1) % m_, 1 + i) for i in range(m_)])
a, za = L_[0]
for i in range(m_):
    j_ = (i + 1) % m_; q = [(*a[i], za), (*a[j_], za), (*a[j_], ZW), (*a[i], ZW)]; o_ = np.array([*(a[i] + a[j_]) / 2 - cen, 0]); v0, v1 = [(PY0 + PH - y) / PH * 880 + 8 for y in (a[i][1], a[j_][1])]; o_ /= np.linalg.norm(o_); hz = abs(o_[1]) > .7; face('phone', 'phone', q, [(1420, v0), (1420, v1), (1240, v1), (1240, v0)] if not hz else [(1420, 200), (1420, 420), (1240, 420), (1240, 200)], o_, 1. if o_[1] > -.3 else .6)
DC_ = np.array([mx(cxp), my(cyp)]); pm = PH / FHp
def disc(node, mat, r0, r1, z_, uvf, n=36, c=None, sh=1.):
    a = np.linspace(0, 2 * np.pi, n + 1); c = np.zeros(2) if c is None else c; p = np.r_[np.c_[c[0] + r0 * np.cos(a), c[1] + r0 * np.sin(a), np.full(n + 1, z_)], np.c_[c[0] + r1 * np.cos(a), c[1] + r1 * np.sin(a), np.full(n + 1, z_)]]; put(node, mat, p, uvf(p), [f for i in range(n) for f in ((i, i + 1, n + 1 + i), (i + 1, n + 2 + i, n + 1 + i))], sh)
def rim(node, mat, r, z0, z1, c, uv, n=36, sh=1.): a = np.linspace(0, 2 * np.pi, n + 1); d = np.c_[np.cos(a), np.sin(a), 0 * a]; p = np.r_[d * r + [c[0], c[1], z0], d * r + [c[0], c[1], z1]]; t = np.array([f for i in range(n) for f in ((i, n + 1 + i, i + 1), (i + 1, n + 1 + i, n + 2 + i))]); f = p[t]; nn = np.cross(f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]); g = f.mean(1) - [c[0], c[1], (z0 + z1) / 2]; bad = (nn * g).sum(1) < 0; t[bad] = t[bad][:, ::-1]; put(node, mat, p, np.tile(uv, (len(p), 1)), t, np.r_[np.full(n + 1, sh), np.full(n + 1, sh * .6)])
bu = (764, 850); z1 = pz - .009; disc('phone', 'phone', 0.0001, 259 * pm, z1, muv, 40, DC_); rim('phone', 'phone', 259 * pm, z1, pz, DC_, bu, 40, .9)
wz = z1 - .0035; wu = lambda p: np.c_[700 + (W_ / 2 - p[:, 0] / pm * sc_) * WS, (W_ / 2 - p[:, 1] / pm * sc_) * WS]
disc('pb_wheel', 'phone', 96 * pm, wr * pm, 0, wu, 40); rim('pb_wheel', 'phone', wr * pm, 0, .0035, (0, 0), (704, 260), 40, .7)
disc('phone', 'phone', .0001, 107 * pm, wz - .004, muv, 32, DC_); rim('phone', 'phone', 107 * pm, wz - .004, wz, DC_, bu, 32, .8)
st = np.array([(729, 748), (741, 743), (757, 755), (824, 799), (822, 822), (800, 845), (777, 858), (766, 842), (752, 800)], float); sp_ = np.c_[mx((st[:, 0] - fx0) * K_), my(st[:, 1] - fy0)]; p = np.c_[sp_, np.full(len(sp_), wz - .0065)]; k = len(p)
put('phone', 'phone', np.r_[[[*sp_.mean(0), wz - .0065]], p], muv(np.r_[[[*sp_.mean(0), 0]], p]), [(0, 1 + (i + 1) % k, 1 + i) for i in range(k)])
# 고리(황동) + 수화기
hkx = PX + PW / 2; hky = my(480 - fy0); hz_ = ZW - .062
face('phone', 'brass', FACE['L'](hkx + .002, hkx + .002, hky - .040, hky + .042, hz_ - .014, hz_ + .014), None, (1, 0, 0)); N['phone']['brass']['n'][-1][:] = (1, 0, 0)
tube('phone', 'brass', [(hkx, hky - .012, hz_), (hkx + .012, hky - .020, hz_), (hkx + .030, hky - .022, hz_), (hkx + .046, hky - .014, hz_), (hkx + .050, hky + .002, hz_), (hkx + .050, hky + .014, hz_)], [.0085, .0075, .0065, .006, .0055, .005], n=8)
HP = [(-.002, .079), (.010, .080), (.022, .074), (.031, .056), (.0355, .028), (.037, 0), (.0355, -.028), (.031, -.056), (.022, -.074), (.010, -.080), (-.002, -.079)]
def spl(Q, k=3):
    Q = np.array(Q, float); Q = np.r_[[2 * Q[0] - Q[1]], Q, [2 * Q[-1] - Q[-2]]]; o = []
    for i in range(1, len(Q) - 2):
        for t in np.arange(k) / k: o.append(.5 * (2 * Q[i] + (Q[i + 1] - Q[i - 1]) * t + (2 * Q[i - 1] - 5 * Q[i] + 4 * Q[i + 1] - Q[i + 2]) * t * t + (3 * Q[i] - Q[i - 1] - 3 * Q[i + 1] + Q[i + 2]) * t ** 3))
    return np.array(o + [Q[-2]])
hp = spl(HP, 3); rad = spl([(q,) for q in (.024, .0225, .019, .0155, .0135, .013, .0135, .0155, .019, .0225, .024)], 3)[:, 0]
tube('pb_handset', 'bakelite', np.c_[hp, np.zeros(len(hp))], rad, n=14)  # 수화기 마디: 손잡이가 +x 로 불룩, 귀 · 입 쪽은 -x 를 봄
for y, r_, i in ((.079, .0305, 0), (-.079, .032, 1)):
    lathe('pb_handset', 'bakelite', [(0, -.012), (.014, -.011), (.022, -.007), (r_ * .93, .001), (r_, .006), (r_, .020), (r_ * .985, .0245), (r_ * .93, .027), (r_ * .88, .0262)], (0, y, 0), (-1, 0, 0), 22)
    k = 20; a = np.linspace(0, 2 * np.pi, k + 1); q = r_ * .89; u0 = 828 + i * 262; pts = np.r_[[[-.0205, y, 0]], np.c_[np.full(k + 1, -.0264), y + q * np.sin(a), q * np.cos(a)]]; put('pb_handset', 'phone', pts, np.r_[[[u0, 668]], np.c_[u0 + 124 * np.cos(a), 668 - 124 * np.sin(a)]], [(0, 1 + j_, 2 + j_) for j_ in range(k)])
PIV = {'booth': (0, 0, 0), 'phone': (0, 0, 0), 'pb_door': (HX, 0, HZ), 'pb_wheel': (*DC_, wz), 'pb_handset': (hkx + .034, hky - .048, hz_ - .004)}

# ───── 내보내기 ─────
out = b''; vw, ac, ms, mt, ig, tx, nd = [], [], [], [], [], [], []
def view(d, t=None):
    global out; v = {'buffer': 0, 'byteOffset': len(out), 'byteLength': len(d)}; t and v.update(target=t); vw.append(v); out += d + b'\0' * (-len(d) % 4); return len(vw) - 1
def acc(a, ty, ct, tg, mm=False): ac.append({'bufferView': view(a.tobytes(), tg), 'componentType': ct, 'count': a.size if ty == 'SCALAR' else len(a), 'type': ty, **({'min': a.min(0).tolist(), 'max': a.max(0).tolist()} if mm else {})}); return len(ac) - 1
def wp(a, q=90): bf_ = io.BytesIO(); Image.fromarray(a).save(bf_, 'WEBP', quality=q, method=6); return bf_.getvalue()
IM = {'booth_bake': webp(tex), 'booth_photo': wp(A.clip(0, 255).astype(np.uint8)), 'phone': wp(T.clip(0, 255).astype(np.uint8), 93)}; SZ = {'booth_photo': 2048, 'phone': 1536}
Image.fromarray(A.clip(0, 255).astype(np.uint8)).save('/tmp/px/pa.png'); Image.fromarray(T.clip(0, 255).astype(np.uint8)).save('/tmp/px/pt.png'); Image.fromarray((tex[::-1] * 255).astype(np.uint8)).save('/tmp/px/pb.png')
MI = {}
def mat(n):
    if n in MI: return MI[n]
    if n in IM: ig.append({'bufferView': view(IM[n]), 'mimeType': 'image/webp'}); tx.append({'extensions': {'EXT_texture_webp': {'source': len(ig) - 1}}, 'sampler': 0}); mt.append({'name': n, 'pbrMetallicRoughness': {'baseColorTexture': {'index': len(tx) - 1}, 'metallicFactor': 0, 'roughnessFactor': 1}, 'extensions': {'KHR_materials_unlit': {}}})
    elif n.startswith('glass'): mt.append({'name': n, 'pbrMetallicRoughness': {'baseColorFactor': [.9, .92, .92, .22], 'metallicFactor': 0}, 'alphaMode': 'BLEND', 'doubleSided': True})
    else: mt.append({'name': n, 'pbrMetallicRoughness': {'baseColorFactor': [.43, .27, .09, 1] if n == 'brass' else [.012, .011, .010, 1], 'metallicFactor': 0, 'roughnessFactor': .4}})
    MI[n] = len(mt) - 1; return MI[n]
def prim(n, p, u=None, no=None, c=None, t=None): at = {'POSITION': acc(p.astype('<f4'), 'VEC3', 5126, 34962, True)}; u is not None and at.update(TEXCOORD_0=acc(u.astype('<f4'), 'VEC2', 5126, 34962)); no is not None and at.update(NORMAL=acc(no.astype('<f4'), 'VEC3', 5126, 34962)); c is not None and at.update(COLOR_0=acc(np.where(c <= .04045, c / 12.92, ((np.minimum(c, 1.2) + .055) / 1.055) ** 2.4).astype('<f4'), 'VEC3', 5126, 34962)); assert len(p) < 65536; return {'attributes': at, 'indices': acc(t.astype('<u2'), 'SCALAR', 5123, 34963), 'material': mat(n)}
tot = 0; kids = []; fu = np.array(fu); fu[:, 1] = 1 - fu[:, 1]
for node, ps in [('bake', None)] + list(N.items()):
    if ps is None: L = [('booth_bake', prim('booth_bake', fp, fu, t=ft))]; tot += len(ft)
    else:
        L = []
        for n, m in ps.items():
            p, u, c, no, t = [np.concatenate(m[k]) for k in ('p', 'u', 'c', 'n', 't')]; ph_ = n in SZ; L.append((n, prim(n, p, u / SZ[n] if ph_ else None, None if ph_ else no, c if ph_ else None, t))); tot += len(t); print(node, n, len(t), (p.min(0) + PIV[node]).round(3), (p.max(0) + PIV[node]).round(3))
    sub = []
    for n, q in L: ms.append({'name': f'{node}_{n}', 'primitives': [q]}); nd.append({'name': f'{node}_{n}', 'mesh': len(ms) - 1}); sub.append(len(nd) - 1)
    nd.append({'name': node, 'children': sub, **({'translation': [float(v) for v in PIV[node]]} if node in PIV else {})}); kids.append(len(nd) - 1)
nd.append({'name': 'pb_root', 'children': kids})
j = {'asset': {'version': '2.0', 'generator': 'build_phone.py'}, 'extensionsUsed': ['KHR_materials_unlit', 'EXT_texture_webp'], 'extensionsRequired': ['EXT_texture_webp'], 'scene': 0, 'scenes': [{'nodes': [len(nd) - 1]}], 'nodes': nd, 'meshes': ms, 'materials': mt, 'textures': tx, 'images': ig, 'samplers': [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 33071, 'wrapT': 33071}], 'accessors': ac, 'bufferViews': vw, 'buffers': [{'byteLength': len(out)}]}
q = json.dumps(j, separators=(',', ':')).encode(); q += b' ' * (-len(q) % 4); open(OUT, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(q) + len(out)) + struct.pack('<I4s', len(q), b'JSON') + q + struct.pack('<I4s', len(out), b'BIN\0') + out); print('삼각형', tot, '그리기', len(ms), round(os.path.getsize(OUT) / 1e6, 2), 'MB')
