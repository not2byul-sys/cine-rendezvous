#!/usr/bin/env python3
"""카페(CAFÉ RENDEZ-VOUS) → box/models/bar_cafe.glb. 매점과 같은 방식(단순한 형태 + 구운 텍스처 + 조명 영향 없는 재질).
12/23 21:14 서인님 첨부: 4면도(cafe_4view) · 뒤 장식장(cabinet) · 에스프레소 머신 · 벽등 GLB. 도구는 build_confiserie.py 의 것을 그대로 불러 씀.
먼저 build_cafe_cards.py(선반 · 쇼케이스 그림)를 돌려야 함. 상자 3.4 × 2.8 × 2.0 m, 앞 = -Z, 화면 왼쪽 = +X"""
import sys, os
B = open('box/build_confiserie.py').read(); CF = 'box/models/cafe/src/'; TMP = '/tmp/px/bake/'
cut = lambda a, b: B[B.index(a):B.index(b)]
exec(B[:B.index('# ───── 카운터: 앞')])
import glob
OUT = os.path.abspath('box/models/bar_cafe.glb')
from PIL import ImageDraw
# ── 그림 준비: 간판(파츠 1번에서 자름)
cab = Image.open(CF + 'cabinet.png').convert('RGB'); SX0, SY0, SX1, SY1 = 300, 126, 724, 290
cab.crop((SX0, SY0, SX1, SY1)).resize(((SX1 - SX0) * 3, (SY1 - SY0) * 3), Image.LANCZOS).save(CF + 'cafe_sign.jpg', quality=94)
for n in ('cafe_sign', 'cafe_shelf', 'vitrine'): Image.open(CF + n + '.jpg').save(SRC + n + '.jpg', quality=94)
Y = .90; TILE['slate'] = .5; TILE['glassy'] = 1.
def mold(x0, x1, z, prof, mat='walnut'): sweep(mat, [(x1, z), (x0, z)], prof)
def corbel(cx, hw, y1, z, s=1.):  # 세로 홈 있는 소용돌이 받침(자세한 모형 전용)
    p = [(0, y1 - .115 * s), (.008 * s, y1 - .112 * s), (.016 * s, y1 - .098 * s), (.013 * s, y1 - .085 * s), (.018 * s, y1 - .06 * s), (.034 * s, y1 - .035 * s), (.036 * s, y1 - .018 * s), (.030 * s, y1 - .008 * s), (.030 * s, y1)]
    mold(cx - hw, cx + hw, z, p)
    for k in (-.62, -.22, .22, .62): mold(cx + k * hw - hw * .11, cx + k * hw + hw * .11, z, [(a + .006, b) for a, b in p[1:-1]])
def pilaster(x0, x1, y0, y1, z, d, lo=False):  # 세로 홈 기둥(까치발이 올라가므로 황동 꽃은 없음)
    box('walnut', x0, x1, y0, y1, z - d, z, 'FLR', 'v'); w = (x1 - x0) * .74; s = (x1 - x0 - w) / 2; p = w / 4
    for i in range(4): box('walnut', x0 + s + p * i + p * .16, x0 + s + p * (i + 1) - p * .16, y0 + .06, y1 - .13, z - d - .009, z - d, '', 'v')
    box('walnut', x0 - .006, x1 + .006, y0, y0 + .045, z - d - .010, z)
# ───── 앞 카운터 ─────
X, ZF, ZB, R = 1.575, -.955, -.45, .24
hp, lp = ring(X, ZF, ZB, R, 17), ring(X, ZF, ZB, R, 6)
sweep('walnut', hp, [(0, .10), (0, .80)], grain='v'); sweep('walnut', lp, [(0, .10), (0, .80)], lo=True, hq=False)
sweep('walnut', hp, [(.016, .10), (.016, .122), (.008, .136), (0, .146)]); sweep('walnut', hp, [(0, .735), (.008, .742), (.008, .752), (0, .758)])
sweep('brass', hp, [(.028, 0), (.028, .088), (.022, .098), (0, .102)]); sweep('brass', lp, [(.026, 0), (.026, .096), (0, .103)], lo=True, hq=False)
sweep('brass', hp, [(.004, .792), (.030, .797), (.036, .806), (.030, .815), (.036, .824), (.044, .840), (.040, .852), (.030, .858)]); sweep('brass', lp, [(0, .790), (.034, .797), (.043, .840), (.043, .858)], lo=True, hq=False)
hm, lm = ring(X, ZF, ZB, R, 17), ring(X, ZF, ZB, R, 6)
sweep('marble', hm, [(.040, .858), (.052, .861), (.055, .868), (.055, .890), (.050, .897), (.040, .90)]); sweep('marble', lm, [(.040, .8575), (.055, .8575), (.055, .90), (.038, .8995)], lo=True, hq=False)
exec(cut("def slab(outer", "e = .043"))
top = lambda k, e: [(X + e, ZB)] + arc(X - R, ZF + R, R + e, 0, -90, k) + arc(-X + R, ZF + R, R + e, -90, -180, k) + [(-X - e, ZB)]
slab(top(17, .040), Y, 0, lo=False); slab(top(6, .055), Y, 0, hq=False)
quad('walnut_dark', FACE['B'](-X, X, 0, Y, -1, ZB), w=.35)
for x in (1.277, .46, -.37, -1.264):
    pilaster(x - .042, x + .042, .146, .79, ZF, .016); box('walnut', x - .046, x + .046, .655, .79, ZF - .018, ZF); corbel(x, .040, .79, ZF - .010)
for x0, x1, y0, y1 in ((.555, 1.18, .205, .735), (-.275, .365, .205, .735), (-1.165, -.465, .205, .505), (1.345, 1.345, 0, 0)):
    if x1 - x0 > .1: panel((x1, y0, ZF), (-1, 0, 0), x1 - x0, y1 - y0, .030)
for s in (1, -1):
    panel((X, .205, -.50) if s > 0 else (-X, .205, -.69), (0, 0, -1) if s > 0 else (0, 0, 1), .19, .53)
# 유리 쇼케이스(카운터 앞면에 박힘)
VX0, VX1, VY0, VY1, VZ = -1.18, -.46, .565, .925, -1.026
low([(FACE['F'](VX0, VX1, VY0 + .02, VY1 - .015, VZ + .004, 0), [(0, 0), (.72, 0), (.72, .33), (0, .33)])], 1.3, 'vitrine')
for a in ((VX0 - .012, VX1 + .012, VY0, VY0 + .022), (VX0 - .012, VX1 + .012, VY1 - .018, VY1), (VX0 - .012, VX0 + .010, VY0 + .022, VY1 - .018), (VX1 - .010, VX1 + .012, VY0 + .022, VY1 - .018)): box('brass', *a, VZ, ZF + .01, 'FLRTD', w=.8)
quad('glassy', FACE['T'](VX0, VX1, 0, VY1 - .004, VZ, -.62), w=.6); box('brass', VX0 - .012, VX1 + .012, Y, VY1, -.63, -.60, 'FBT', w=.6)
for s in (VX0 - .012, VX1): box('brass', s, s + .012, Y, VY1, ZF + .01, -.63, 'LRT', w=.6)
# ───── 뒤 장식장 ─────
CX, BZ = 1.60, .50
box('walnut', -CX, CX, 0, .86, BZ, 1.0, 'FLR', 'v', w=.6)
for x0, x1 in ((-1.42, -.75), (-.60, -.02), (.02, .60), (.75, 1.42)): panel((x1, .14, BZ), (-1, 0, 0), x1 - x0, .60)
for s in (1, -1): panel((s * CX, .14, .95 if s > 0 else .55), (0, 0, -1) if s > 0 else (0, 0, 1), .40, .62)
U = lambda x, z: [(x, 1.0), (x, z), (-x, z), (-x, 1.0)]
sweep('walnut', U(CX, BZ), [(.02, 0), (.02, .075), (.008, .09), (0, .10)])
sweep('marble', U(CX, BZ), [(.0, .858), (.034, .861), (.038, .868), (.038, .892), (.030, .90)]); sweep('marble', U(CX, BZ), [(0, .858), (.037, .858), (.037, .90), (.028, .8995)], lo=True, hq=False)
slab([(CX + .03, 1.0), (CX + .03, BZ - .03), (-CX - .03, BZ - .03), (-CX - .03, 1.0)], Y, 0, lo=False); slab([(CX + .037, 1.0), (CX + .037, BZ - .037), (-CX - .037, BZ - .037), (-CX - .037, 1.0)], Y, 0, hq=False)
T0, ZC, W0 = 2.19, .785, 1.415
box('walnut', -1.585, 1.585, Y, T0, .80, 1.0, 'LR', 'v')
low([(FACE['F'](-W0, W0, Y, T0, ZC, 0), [(0, 0), (2 * W0, 0), (2 * W0, T0 - Y), (0, T0 - Y)])], 1.1, 'cafe_shelf')
for x in (-1.50, -.67, .67, 1.50):
    h = .085; box('walnut', x - h, x + h, Y, T0, .60, .80, 'FLR', 'v'); panel((x + .052, 1.02, .60), (-1, 0, 0), .104, .86, .014)
    box('walnut', x - h - .008, x + h + .008, Y, Y + .085, .590, .60); mold(x - h - .008, x + h + .008, .60, [(.012, Y + .085), (.010, Y + .096), (0, Y + .104)])
    corbel(x, .062, T0 - .005, .60, 1.25)
for s in (1, -1): panel((s * 1.585, 1.0, .96 if s > 0 else .64), (0, 0, -1) if s > 0 else (0, 0, 1), .32, 1.10)
for sx in (1, -1):
    a, b = sorted((sx * .755, sx * W0))
    for y in (1.68, 1.31): box('walnut', a, b, y - .035, y, .665, ZC, 'FT', w=.8); mold(a, b, .665, [(0, y - .035), (.005, y - .029), (.003, y - .018), (.007, y - .008), (.005, y)])
# 칠판(왼쪽 칸 앞에 기대 놓음)
box('slate', 1.075, 1.385, .925, 1.455, .600, .612, 'F'); box('walnut', 1.055, 1.405, .905, 1.475, .612, .640, 'LRT', 'v')
for a in ((1.055, 1.405, .905, .930), (1.055, 1.405, 1.450, 1.475), (1.055, 1.080, .930, 1.450), (1.380, 1.405, .930, 1.450)): box('walnut', *a, .592, .612, 'F')
# 위 띠 · 처마
box('walnut', -1.595, 1.595, 2.164, 2.37, .575, 1.0, 'FLRD')
sweep('walnut', U(1.595, .575), [(0, 2.164), (.012, 2.168), (.018, 2.180), (.012, 2.192), (0, 2.200)])
crown = [(0, 2.335), (.008, 2.340), (.012, 2.352), (.012, 2.362), (.024, 2.374), (.046, 2.398), (.072, 2.418), (.078, 2.428), (.090, 2.434), (.090, 2.462)]
sweep('walnut', U(1.595, .575), crown); sweep('walnut', U(1.595, .575), [(.006, 2.338), (.082, 2.428), (.090, 2.462)], lo=True, hq=False)
quad('walnut', FACE['T'](-1.685, 1.685, 0, 2.462, .485, 1.0), w=.35)
# 간판: 그림의 윤곽대로 자른 판
a_ = np.asarray(cab).astype(int); bgc = np.median(a_[:40].reshape(-1, 3), 0); dk = (np.abs(a_ - bgc).sum(2) > 90)
wx = lambda px: (512 - px) / 250; wy = lambda py: Y + (605 - py) / 250
cols = np.unique(np.r_[310, np.linspace(321, 440, 8), np.linspace(446, 578, 23), np.linspace(584, 703, 8), 714].astype(int)); tops = [int(np.where(dk[:300, c])[0].min()) for c in cols]
fr = [(wx(c), min(wy(t + 1), 2.798)) for c, t in zip(cols, tops)]; yb = wy(283); SZ = .465; CA, CB = wy(191), wy(207)  # 위쪽 처마만 몸통보다 넓음
bot = lambda i, j: (CA if i == 0 else yb, yb) if 0 < i < len(fr) - 2 else ((CA, CB) if i == 0 else (CB, CA))
ps = [[(fr[i][0], bot(i, 0)[0], SZ), (fr[i + 1][0], bot(i, 0)[1], SZ), (fr[i + 1][0], fr[i + 1][1], SZ), (fr[i][0], fr[i][1], SZ)] for i in range(len(fr) - 1)]
org = (wx(SX0), wy(SY1)); wd_, hd_ = (SX1 - SX0) / 250, (SY1 - SY0) / 250
low([(q, [(org[0] - x, y - org[1]) for x, y, _ in q]) for q in ps], 1.45, 'cafe_sign'); SIGN = len(LOW) - 1
for i in range(len(fr) - 1): quad('walnut', [(fr[i][0], fr[i][1], SZ), (fr[i + 1][0], fr[i + 1][1], SZ), (fr[i + 1][0], fr[i + 1][1], .66), (fr[i][0], fr[i][1], .66)], w=.45)
BL, BR = fr[1][0], fr[-2][0]
for (x, y_), n in ((fr[0], 'L'), (fr[-1], 'R')): quad('walnut', FACE[n](x, x, CA, y_, SZ, .66), w=.6)
for x, n in ((BL, 'L'), (BR, 'R')): quad('walnut', FACE[n](x, x, yb, CB, SZ, .66), w=.6)
quad('walnut', [(fr[0][0], CA, SZ), (fr[0][0], CA, .66), (BL, CB, .66), (BL, CB, SZ)][::-1], w=.5); quad('walnut', [(fr[-1][0], CA, .66), (fr[-1][0], CA, SZ), (BR, CB, SZ), (BR, CB, .66)][::-1], w=.5)
quad('walnut', FACE['D'](BR, BL, yb, 0, SZ, .60), w=.5); quad('walnut_dark', FACE['B'](BR, BL, 2.46, 2.60, 0, .66), w=.3)

# ───── Blender 장면 ─────
FX = cut('# ───── Blender 장면', '# ───── 소품(Tripo')
FX = FX.replace("'brass': [160, 133, 84]}", "'brass': [160, 133, 84], 'slate': [44, 44, 43], 'glassy': [150, 156, 150]}").replace("'brass': 'brushed-brass'}", "'brass': 'brushed-brass', 'slate': 'slate', 'glassy': 'glassy'}")
rg = np.random.default_rng(3); n_ = rg.normal(0, 1, (512, 512)).astype(np.float32); import cv2
n_ = cv2.GaussianBlur(n_, (0, 0), 18) * 18 + cv2.GaussianBlur(n_, (0, 0), 2) * 1.6; Image.fromarray(np.repeat((60 + n_ * 5).clip(20, 120).astype(np.uint8)[..., None], 3, 2)).save(SRC + 'slate.jpg'); Image.fromarray(np.full((8, 8, 3), 160, np.uint8)).save(SRC + 'glassy.jpg')
# 간판 카드는 여러 조각이라 배경용 판은 네모로
_L = LOW[SIGN]; LOW[SIGN] = ([ps_ for ps_ in _L[0]], _L[1], _L[2])
FX = FX.replace("q = polys[0][0]; cards[im] = mesh('card_' + im, [q], [[(0, 0), (1, 0), (1, 1), (0, 1)]]", "Q = [p for p, _ in polys]; mxy = np.array([c for _, u_ in polys for c in u_]).max(0); ex = (wd_, hd_) if im == 'cafe_sign' else mxy; cards[im] = mesh('card_' + im, Q, [[(c[0] / ex[0], c[1] / ex[1]) for c in u_] for _, u_ in polys]")
exec(FX)
# 벽등 불빛이 기둥을 따뜻하게 물들임
SCX = (-1.50, -.67, .67, 1.50)
for x in SCX:
    l = bpy.data.lights.new('lamp', 'POINT'); l.energy = 1.5; l.color = (1, .66, .34); l.shadow_soft_size = .04; o = bpy.data.objects.new('lamp', l); sc.collection.objects.link(o); o.location = bl((x, 1.70, .475))
PC = cut('# ───── 소품(Tripo', 'GAIN = {').replace('bl((x, .88, z))', "bl((x, PY[name], z))").replace("* s * [k, k, 1]", "* s * [k, k * SD.get(name, 1), 1]")
exec(PC)
PY = {'machine': Y, 'register': Y, 'sconce': 1.735}; SD = {'machine': .50}; GAIN = {'machine': (1.25, 1.25, 1.27), 'register': (1.31, 1.31, 1.31), 'sconce': (1.25, 1.22, 1.15)}
DN = '/home/claude/cafe/parts/'
loc = lambda n, big: big if os.path.exists(big) else os.path.abspath(CF + n + '.glb')
props = [prop('machine', loc('machine', DN + 'part-03-espresso-machine.glb'), .70, .15, .655, False, 4200, (0, 0, 1024)),
         prop('register', loc('register', TMP + 'd707ae5f-sample.glb'), .50, -.185, -.715, True, 2600, (1024, 512, 512)),
         prop('sconce', loc('sconce', DN + 'sconce_src.glb'), .165, .67, .465, True, 900, (1536, 512, 512))]
exec(cut('# ───── 가구 텍스처 자리 배치', "F = grow(bake"))
F = grow(bake(lowob, detail, SIZE, SIZE, .045, .11), 8); tex = srgb(F).clip(0, 1)
for k, (x, y, s, rot) in PIX.items():
    w_, h_ = int(round(s[0])), int(round(s[1])); im = Image.open(SRC + k + '.jpg').convert('RGB')
    if k == 'cafe_sign': wt = LOW[SIGN][1]; q_ = np.array([c for _, p in LOW[SIGN][0] for c in p]).max(0); im = im.crop((0, int(round(im.height * (1 - q_[1] / hd_))), int(round(im.width * q_[0] / wd_)), im.height))
    im = im.resize((w_, h_), Image.LANCZOS); q = np.asarray(im)[::-1] / 255.; q = np.pad(q, ((PAD - 2,) * 2, (PAD - 2,) * 2, (0, 0)), 'edge')
    if rot: q = q.transpose(1, 0, 2)[::-1]
    x, y = x - PAD + 2, y - PAD + 2; tex[y:y + q.shape[0], x:x + q.shape[1]] = q
P = np.zeros((1024, 2048, 4), np.float32)
for h_, l in props: a = bake(l, [h_], 2048, 1024, .012, .03); m = a[..., 3] > .5; P[m] = a[m]
ptex = srgb(grow(P, 6)).clip(0, 1)
# 벽등 갓은 켜져 있는 색으로 밝힘
sx_ = ptex[512:1024, 1536:2048]; mn, mx_ = sx_.min(2), sx_.max(2); sh = ((mx_ - mn) < .22) & (mx_ > .42); sx_[sh] = 1 - (1 - sx_[sh]) * .45 * np.array([.35, .75, 1.35]); ptex[512:1024, 1536:2048] = sx_.clip(0, 1)
# 그라인더 사진 자리: 1024~1280 × 0~512
GR = Image.open(CF + 'grinder.png').convert('RGB'); GX0, GY0, GX1, GY1 = 330, 86, 694, 940; gi = np.asarray(GR.crop((GX0, GY0, GX1, GY1)).resize((256, 512), Image.LANCZOS))[::-1] / 255.; ptex[0:512, 1024:1280] = gi
exec(cut('def tris(ob):', 'def globe(c, r)')); exec(cut('def join(L):', 'def stand(x)'))
def grinder():
    s = .60 / 832; cx, cz = -.43, .640; wx_ = lambda px: cx + (512 - px) * s; wy_ = lambda py: Y + (931 - py) * s; uv = lambda px, py: ((1024 + (px - GX0) / (GX1 - GX0) * 256) / 2048, (512 - (py - GY0) / (GY1 - GY0) * 512) / 1024); p, u, t = [], [], []
    cen = 509
    def prism(rows, dp):
        for (y0, h0), (y1, h1) in zip(rows, rows[1:]):
            for f in ('F', 'L', 'R'):
                k = len(p); d0, d1 = h0 * dp, h1 * dp
                if f == 'F': c = [(cen - h0, y0, -d0), (cen + h0, y0, -d0), (cen + h1, y1, -d1), (cen - h1, y1, -d1)]; q = [uv(cen - h0 + 3, y0), uv(cen + h0 - 3, y0), uv(cen + h1 - 3, y1), uv(cen - h1 + 3, y1)]
                else:
                    g = -1 if f == 'L' else 1; e = [(cen + g * h0, y0, g * d0), (cen + g * h0, y0, -g * d0), (cen + g * h1, y1, -g * d1), (cen + g * h1, y1, g * d1)]; c = e; q = [uv(cen + g * (h0 - 4 - (22 if z * g > 0 else 0)), y) for (_, y, z), h0 in zip(e, (h0, h0, h1, h1))]
                p.extend([(wx_(a), wy_(b), cz + z * s) for a, b, z in c]); u.extend(q); t.extend([(k, k + 1, k + 2), (k, k + 2, k + 3)])
    prism([(931, 128), (912, 138), (846, 137), (838, 124), (490, 105), (482, 98)], .82)
    def lat(rows, n=18, f=.97):
        k0 = len(p)
        for y, r in rows:
            for j in range(n + 1): a = 2 * np.pi * j / n; p.append((wx_(cen + r * np.sin(a)), wy_(y), cz - r * np.cos(a) * s)); u.append(uv(cen + r * f * np.sin(a), y))
        for i in range(len(rows) - 1):
            for j in range(n): k = k0 + i * (n + 1) + j; t.extend([(k, k + 1, k + n + 1), (k + 1, k + n + 2, k + n + 1)])
    lat([(488, 104), (470, 108), (462, 108), (458, 74), (440, 72)]); lat([(440, 66), (400, 92), (330, 118), (270, 134), (256, 130), (250, 0)]); lat([(142, 146), (132, 147), (112, 140), (100, 60), (99, 0)])
    p2, t2 = np.array(p), np.array(t); cc = np.array([wx_(cen), 0, cz]); f = p2[t2]; nn = np.cross(f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]); m_ = f.mean(1) - cc; m_[:, 1] = 0; fl = (nn * m_).sum(1) < 0; up = np.abs(nn[:, 1]) > .8 * np.linalg.norm(nn, axis=1); fl = np.where(up, nn[:, 1] < 0, fl); t2[fl] = t2[fl][:, ::-1]
    return p2, np.array(u), t2, (wx_(cen), cz, s, wy_)
gp, gu, gt, (gx, gz, gs, gwy) = grinder()
# ───── 내보내기(디저트 · 유리까지 합침) ─────
def lathe_n(rows, o, n=28):  # (반지름, 높이) m
    r, y = np.array(rows, float).T; a = np.linspace(0, 2 * np.pi, n + 1); dr, dy = np.gradient(r), np.gradient(y); N = np.stack([dy, -dr], 1); N /= np.linalg.norm(N, axis=1)[:, None] + 1e-9
    if N[np.argmax(r), 0] < 0: N = -N
    p = np.stack([np.outer(r, np.sin(a)), np.repeat(y[:, None], n + 1, 1), np.outer(r, np.cos(a))], 2).reshape(-1, 3); q = np.stack([np.outer(N[:, 0], np.sin(a)), np.repeat(N[:, 1][:, None], n + 1, 1), np.outer(N[:, 0], np.cos(a))], 2).reshape(-1, 3)
    t = [f for i in range(len(rows) - 1) for j in range(n) for k in [i * (n + 1) + j] for f in ((k, k + 1, k + n + 2), (k, k + n + 2, k + n + 1))]; return p + o, q, np.array(t)
MESH = {}  # 재질 → 점, uv, 법선, 색, 면
def put(name, p, t, u=None, n=None, c=None):
    m = MESH.setdefault(name, {'p': [], 'u': [], 'n': [], 'c': [], 't': [], 'k': 0}); m['p'].append(p); m['t'].append(np.asarray(t) + m['k']); m['k'] += len(p)
    for k, v in (('u', u), ('n', n), ('c', c)):
        if v is not None: m[k].append(v)
fp, fu, ft = tris(lowob); put('cafe', fp, ft, fu)
for (h_, l) in props:
    q = tris(l)
    if l.name == 'lo_sconce':
        for x in SCX: put('cafe_props', q[0] + [x - .67, 0, 0], q[2], q[1])
    else: put('cafe_props', q[0], q[2], q[1])
put('cafe_props', gp, gt, gu)
hp_ = lathe_n([(66 * gs, gwy(446)), (94 * gs, gwy(400)), (121 * gs, gwy(330)), (137 * gs, gwy(262)), (143 * gs, gwy(200)), (146 * gs, gwy(140))], [gx, 0, gz]); put('glass_dome', hp_[0], hp_[2], n=hp_[1])
IMG = {}
def treat(file, x, z, sc_, yaw):
    b = open('box/models/cafe/' + file, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); bn = b[28 + n:]; c_, s_ = np.cos(yaw), np.sin(yaw); M = np.array([[c_, 0, s_], [0, 1, 0], [-s_, 0, c_]])
    def get(k): a = j['accessors'][k]; v = j['bufferViews'][a['bufferView']]; w = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[a['type']]; return np.frombuffer(bn, {5126: '<f4', 5123: '<u2'}[a['componentType']], a['count'] * w, v['byteOffset']).reshape(-1, w)
    for m in j['meshes']:
        q = m['primitives'][0]; at = q['attributes']; mt = j['materials'][q['material']]; nm = mt['name']; P0 = get(at['POSITION']) * sc_ @ M.T + [x, Y, z]; tr = get(q['indices']).reshape(-1, 3).astype(int)
        if nm.startswith('glass'): put(nm, P0, tr, n=get(at['NORMAL']) @ M.T); continue
        i = j['images'][j['textures'][mt['pbrMetallicRoughness']['baseColorTexture']['index']]['extensions']['EXT_texture_webp']['source']]; v = j['bufferViews'][i['bufferView']]; IMG[nm] = bn[v['byteOffset']:v['byteOffset'] + v['byteLength']]
        put(nm, P0, tr, get(at['TEXCOORD_0']), c=get(at['COLOR_0']) if 'COLOR_0' in at else np.ones((len(P0), 3)))
treat('pastry_cloche.glb', 1.300, -.715, 1.05, 0); treat('cake_cloche.glb', .845, -.715, 1.22, .25); treat('eclair_tray.glb', .390, -.715, 1., 0)
IMG['cafe'] = cut and None
exec(cut('def webp(rgb', 'def glb(parts')); IMG['cafe'], IMG['cafe_props'] = webp(tex), webp(ptex)
out = b''; vw, ac, ms, mt, ig, tx = [], [], [], [], [], []
def view(d, t=None):
    global out; v = {'buffer': 0, 'byteOffset': len(out), 'byteLength': len(d)}; t and v.update(target=t); vw.append(v); out += d + b'\0' * (-len(d) % 4); return len(vw) - 1
def acc(a, ty, ct, tg, mm=False): ac.append({'bufferView': view(a.tobytes(), tg), 'componentType': ct, 'count': a.size if ty == 'SCALAR' else len(a), 'type': ty, **({'min': a.min(0).tolist(), 'max': a.max(0).tolist()} if mm else {})}); return len(ac) - 1
for name in sorted(MESH, key=lambda k: k.startswith('glass')):
    m = MESH[name]; p, t = np.concatenate(m['p']), np.concatenate(m['t']); f = [np.concatenate(m[k]) for k in 'unc' if m[k]]; A = np.hstack([p] + f); _, ix, inv = np.unique(np.round(A, 5), axis=0, return_index=True, return_inverse=True); t = inv.ravel()[t]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
    at = {'POSITION': acc(p[ix].astype('<f4'), 'VEC3', 5126, 34962, True)}
    if m['u']: u = np.concatenate(m['u'])[ix].astype('<f4').copy(); u[:, 1] = 1 - u[:, 1] if name.startswith('cafe') else u[:, 1]; at['TEXCOORD_0'] = acc(u, 'VEC2', 5126, 34962)
    if m['n']: at['NORMAL'] = acc(np.concatenate(m['n'])[ix].astype('<f4'), 'VEC3', 5126, 34962)
    if m['c']: at['COLOR_0'] = acc(np.concatenate(m['c'])[ix].astype('<f4'), 'VEC3', 5126, 34962)
    if name.startswith('glass'): mt.append({'name': name, 'pbrMetallicRoughness': {'baseColorFactor': [.9, .92, .92, .22], 'metallicFactor': 0, 'roughnessFactor': .1}, 'alphaMode': 'BLEND', 'doubleSided': True})
    else: ig.append({'bufferView': view(IMG[name]), 'mimeType': 'image/webp'}); tx.append({'extensions': {'EXT_texture_webp': {'source': len(ig) - 1}}, 'sampler': 0}); mt.append({'name': name, 'pbrMetallicRoughness': {'baseColorTexture': {'index': len(tx) - 1}, 'metallicFactor': 0, 'roughnessFactor': 1}, 'extensions': {'KHR_materials_unlit': {}}})
    assert len(ix) < 65536; ms.append({'name': name, 'primitives': [{'attributes': at, 'indices': acc(t.astype('<u2'), 'SCALAR', 5123, 34963), 'material': len(mt) - 1}]}); print(name, '점', len(ix), '삼각형', len(t), p.min(0).round(3), p.max(0).round(3))
j = {'asset': {'version': '2.0', 'generator': 'build_cafe.py'}, 'extensionsUsed': ['KHR_materials_unlit', 'EXT_texture_webp'], 'extensionsRequired': ['EXT_texture_webp'], 'scene': 0, 'scenes': [{'nodes': list(range(len(ms)))}], 'nodes': [{'name': m['name'], 'mesh': i} for i, m in enumerate(ms)], 'meshes': ms, 'materials': mt, 'textures': tx, 'images': ig, 'samplers': [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 33071, 'wrapT': 33071}], 'accessors': ac, 'bufferViews': vw, 'buffers': [{'byteLength': len(out)}]}
q = json.dumps(j, separators=(',', ':')).encode(); q += b' ' * (-len(q) % 4); path = '/tmp/px/bar_cafe_quick.glb' if QUICK else OUT
open(path, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(q) + len(out)) + struct.pack('<I4s', len(q), b'JSON') + q + struct.pack('<I4s', len(out), b'BIN\0') + out); print(path, round(os.path.getsize(path) / 1e6, 2), 'MB')
Image.fromarray((tex[::-1] * 255).astype(np.uint8)).save('/tmp/px/atlas1c.png'); Image.fromarray((ptex[::-1] * 255).astype(np.uint8)).save('/tmp/px/atlas2c.png')
