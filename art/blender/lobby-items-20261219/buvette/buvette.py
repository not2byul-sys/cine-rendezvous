# Cinema snack counter "CINÉ RENDEZ-VOUS — comptoir & buffet" (12/20 02:02, 4-view reference).
# Measured from the FRONT view with the counter top fixed at 0.95 m (same as the cafe): 0.00766 m per pixel ->
#   counter 3.42 wide (marble 3.47), 2.30 deep, U-shaped; back cabinet 2.50 wide x 0.51 deep, top of cornice 2.47, lamps to 2.70; side boards 0.66 x 0.86.
# Blender x = width, -y = front (customers), z = up; origin = centre of the footprint on the floor. The back is one flat plane (y = +1.15).
# Nodes: static_buvette_body, static_buvette_glass (showcase front, counter case, jars).
import bpy, math, os
from mathutils import Vector, Matrix
import numpy as np
OUT = '/tmp/buv/'
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def flat(name, col, rough=.5, metal=0, emit=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = rgb(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = rgb(emit); b.inputs['Emission Strength'].default_value = 1.0
    return m
def field(rng, W, H, su, sv):
    fu = np.fft.fftfreq(W)[None, :]*W; fv = np.fft.fftfreq(H)[:, None]*H
    f = np.fft.fft2(rng.standard_normal((H, W)))*np.exp(-(fu/su)**2-(fv/sv)**2); x = np.real(np.fft.ifft2(f)); return (x-x.min())/(x.max()-x.min())
def img(name, px):
    H, W = px.shape[:2]; im = bpy.data.images.new(name, W, H, alpha=False); im.pixels = np.concatenate([np.clip(px, 0, 1), np.ones((H, W, 1))], axis=2).astype(np.float32)[::-1].ravel().tolist()
    im.filepath_raw = OUT+name+'.png'; im.file_format = 'PNG'; im.save(); im.pack(); return im
def tex(name, image, rough):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; t = nt.nodes.new('ShaderNodeTexImage'); t.image = image
    nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; return m
rng = np.random.default_rng(41); W_, H_ = 512, 1024
t = .30*field(rng, W_, H_, 3, 1.2)+.24*field(rng, W_, H_, 14, 1.8)+.31*field(rng, W_, H_, 70, 2.4); p_ = field(rng, W_, H_, 200, 9); t = t+.15*p_; t = ((t-t.min())/(t.max()-t.min()))**1.25
d_ = np.array([0x2b, 0x13, 0x0c])/255; l_ = np.array([0x5e, 0x2d, 0x1c])/255
WOOD = img('buvette_mahogany_grain', (d_[None, None, :]*(1-t[..., None])+l_[None, None, :]*t[..., None])*(.93+.07*p_[..., None]))
rng = np.random.default_rng(3); a_ = field(rng, 512, 512, 3, 3); b_ = field(rng, 512, 512, 9, 9); vein = np.exp(-((a_-.5)/.035)**2)*.5+np.exp(-((b_-.52)/.02)**2)*.3
MARB = img('buvette_marble', np.array([.90, .86, .79])[None, None, :]*(1-.08*np.clip(vein, 0, 1)[..., None])*(.96+.05*field(rng, 512, 512, 40, 40)[..., None]))
MT = dict(wv=tex('mahogany_upright', WOOD, .4), wx=tex('mahogany_along_x', WOOD, .4), wy=tex('mahogany_along_y', WOOD, .4), marble=tex('counter_marble', MARB, .3), brass=flat('brass_antique', '#a2854a', .4, 1),
          inner=flat('cabinet_inside', '#2a1610', .7), cream=flat('sign_cream', '#e9dfc6', .7), ink=flat('sign_ink', '#3a2218', .7), cork=flat('cork_board', '#b58a5c', .9), slate=flat('chalk_slate', '#23262a', .85), chalk=flat('chalk_white', '#e6e3da', .9),
          paper=flat('paper_cream', '#efe6cf', .8), red=flat('label_red', '#a8342c', .7), pink=flat('candy_pink', '#e7a7b4', .6), mint=flat('candy_mint', '#aed6c2', .6), yellow=flat('candy_yellow', '#ecd27a', .6), white=flat('candy_white', '#f3efe6', .6),
          choc=flat('chocolate', '#4b2a1a', .5), tan=flat('biscuit_tan', '#c99a5e', .7), green=flat('bottle_green', '#3f5a3c', .25), amber=flat('bottle_amber', '#7a4a1e', .25), blue=flat('tin_blue', '#3f6a86', .5), tray=flat('showcase_tray', '#d9c79e', .5),
          lit=flat('showcase_inside', '#e9dcba', .8, 0, '#4a4230'), globe=flat('globe_lamp', '#fbf3e2', .4, 0, '#d8ceb8'), glass=flat('buvette_glass', '#eef3f2', .03))
# ---- flat graphics are image textures, not modelled lettering (12/20 02:14): the two boards are cut out of the reference sheet, the sign and the card are drawn at full sharpness
from PIL import Image, ImageDraw, ImageFont, ImageFilter
REF = Image.open(os.environ.get('REF', '/mnt/user-data/uploads/a9f4bc9f-image.png')).convert('RGB')
def load(name, pil):
    pil.save(OUT+name+'.png'); im = bpy.data.images.load(OUT+name+'.png'); im.pack(); return im
def cut(name, crop, k=8):
    c = REF.crop(crop); c = c.resize((c.width*k, c.height*k), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=3, percent=120, threshold=2)); return load(name, c)
def drawn(name, size, lines, bg='#e9dfc6', rule=None):
    im = Image.new('RGB', size, bg); d = ImageDraw.Draw(im); d.rectangle([10, 10, size[0]-11, size[1]-11], outline='#6b4a2e', width=4)
    for (txt, font, px, cy, col) in lines:
        f = ImageFont.truetype('/usr/share/fonts/truetype/liberation/'+font, px); w = d.textlength(txt, font=f); d.text(((size[0]-w)/2, cy-px*.58), txt, font=f, fill=col)
    if rule: d.line([size[0]*.3, rule, size[0]*.7, rule], fill='#a8342c', width=6)
    return load(name, im)
MT['pic_slate'] = tex('pic_tarifs_board', cut('pic_tarifs_board', (458, 114, 532, 214)), .85); MT['pic_cork'] = tex('pic_programme_board', cut('pic_programme_board', (43, 114, 117, 214)), .9)
MT['pic_sign'] = tex('pic_sign', drawn('pic_sign', (1760, 400), [('CINÉ RENDEZ-VOUS', 'LiberationSerif-Bold.ttf', 146, 170, '#3a2218'), ('CINÉMA  ·  COMPTOIR & BUFFET', 'LiberationSans-Bold.ttf', 58, 315, '#3a2218')]), .7)
MT['pic_card'] = tex('pic_glaces_card', drawn('pic_glaces_card', (480, 340), [('GLACES', 'LiberationSerif-Bold.ttf', 96, 150, '#3a2218')], rule=235), .7)
# 12/20 02:15: the upper three shelf rows of the back cabinet are the user's close-up of the reference (shelves, pilasters, arches and goods as one picture)
_c = Image.open('/mnt/user-data/uploads/691260d7-image.png').convert('RGB').crop((14, 45, 836, 392)); _c = _c.resize((_c.width*3, _c.height*3), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2, percent=80, threshold=2))
MT['pic_cab'] = tex('pic_cabinet_shelves', load('pic_cabinet_shelves', _c), .6)
PIC = {}
def pic(mk, x0, x1, y, z0, z1):
    """a picture on a quad facing the front; its UVs are taken from the quad itself"""
    M = XF[0]; o = M @ Vector((x0, y, z0)); PIC[MT[mk].name] = (o, (M @ Vector((x1, y, z0)))-o, (M @ Vector((x0, y, z1)))-o); raw(mk, [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], [(0, 1, 2, 3)])
gb = MT['glass'].node_tree.nodes['Principled BSDF']; gb.inputs['Transmission Weight'].default_value = 1.0; gb.inputs['IOR'].default_value = 1.05; gb.inputs['Alpha'].default_value = .22
GRAIN = dict(mahogany_upright=Vector((0, 0, 1)), mahogany_along_x=Vector((1, 0, 0)), mahogany_along_y=Vector((0, 1, 0)))
BUF = {}; XF = [Matrix.Identity(4)]
def raw(mk, V, F):
    b = BUF.setdefault(mk, ([], [])); o = len(b[0]); M = XF[0]; b[0].extend([tuple(M @ Vector(v)) for v in V]); b[1].extend([tuple(i+o for i in f) for f in F])
def box(mk, x0, x1, y0, y1, z0, z1):
    x0, x1 = sorted((x0, x1)); y0, y1 = sorted((y0, y1)); z0, z1 = sorted((z0, z1))
    raw(mk, [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
def lathe(mk, prof, c, seg=10):
    V = []; F = []; n = len(prof)
    for k in range(seg):
        a = 2*math.pi*k/seg
        for (r, h) in prof: V.append((c[0]+r*math.cos(a), c[1]+r*math.sin(a), c[2]+h))
    for k in range(seg):
        k2 = (k+1) % seg
        for i in range(n-1):
            q = (k*n+i, k2*n+i, k2*n+i+1, k*n+i+1)
            if prof[i][0] == 0: q = (q[0], q[2], q[3])
            elif prof[i+1][0] == 0: q = (q[0], q[1], q[3])
            F.append(q)
    raw(mk, V, F)
def cyl(mk, c, r, z0, z1, seg=10): lathe(mk, [(0, z0), (r, z0), (r, z1), (0, z1)], (c[0], c[1], 0), seg)
def vprism(mk, poly, z0, z1):
    """poly = [(x, y)] counter-clockwise seen from above; extruded upward"""
    n = len(poly); raw(mk, [(x, y, z0) for x, y in poly]+[(x, y, z1) for x, y in poly], [tuple(range(n-1, -1, -1)), tuple(range(n, 2*n))]+[(i, (i+1) % n, (i+1) % n+n, i+n) for i in range(n)])
def yprism(mk, poly, y0, y1):
    """poly = [(x, z)] counter-clockwise seen from the front; extruded front to back"""
    n = len(poly); raw(mk, [(x, y0, z) for x, z in poly]+[(x, y1, z) for x, z in poly], [tuple(range(n)), tuple(range(2*n-1, n-1, -1))]+[(i, i+n, (i+1) % n+n, (i+1) % n) for i in range(n)])

# ---------------- counter: U plan, rounded front corners ----------------
HX, YF, YB = 1.71, -1.15, 1.15; FD = .68; AW = .55; R = .12      # half width, front, back, front run depth, arm width, corner radius
YI = YF+FD; XI = HX-AW                                             # inner edges of the front run and of the arms
def ushape(mk, z0, z1, o=0.0, oi=0.0, front=True):
    """the U footprint between two heights (no overlapping pieces); o = overhang outside, oi = overhang toward the aisle; front=False leaves out the front run between the piers"""
    if front: box(mk, -(HX-R), HX-R, YF-o, YI+oi, z0, z1)
    else:
        for s in (-1, 1): box(mk, s*SX, s*(HX-R), YF-o, YI+oi, z0, z1)              # piers only
        box(mk, -SX, SX, YF+SD, YI+oi, z0, z1)                                       # and the part behind the showcase
    for s in (-1, 1):
        box(mk, s*(XI-oi), s*(HX+o), YI+oi, YB, z0, z1)                              # arm
        box(mk, s*(HX-R), s*(HX+o), YF+R, YI+oi, z0, z1)                             # strip beside the front run
        cx, cy = s*(HX-R), YF+R; rr = R+o; n = 6
        P = [(cx, cy)]+[(cx+s*rr*math.sin(math.pi/2*k/n), cy-rr*math.cos(math.pi/2*k/n)) for k in range(n+1)]
        vprism(mk, P if s > 0 else P[::-1], z0, z1)
SX = 1.135; SD = .42; Z0, Z1 = .41, .84
ushape('brass', 0, .115, .012, .012); ushape('wv', .115, Z0-.02); ushape('wv', Z0-.02, Z1+.02, front=False); ushape('wv', Z1+.02, .90); ushape('marble', .90, .95, .028, .02)
for s in (-1, 1): box('brass', s*(XI-.004), s*(HX+.004), YI-.001, YB, .115, .13)   # brass edge of the plinth is carried on a hair above the kick
# front: piers with a raised panel, showcase between them, panel band under the showcase
yf = YF
for s in (-1, 1):
    a, b = s*(SX+.07), s*(HX-R-.02)
    for (p, q, z0, z1) in ((a, b, .21, .235), (a, b, .80, .825), (a, a+s*.025, .235, .80), (b-s*.025, b, .235, .80)): box('wx' if abs(p-q) > .1 else 'wv', p, q, yf-.014, yf, z0, z1)
    box('wv', a+s*.06, b-s*.06, yf-.008, yf, .28, .755); box('brass', s*(SX+.012), s*(SX+.052), yf-.01, yf, .845, .885)        # raised field; brass rosette at the head of the pier
box('wx', -SX, SX, yf-.012, yf, .135, .16); box('wx', -SX, SX, yf-.012, yf, .375, .40)
for i in range(4):
    a = -SX+.03+i*(2*SX-.06)/4; b = a+(2*SX-.06)/4-.03; box('wv', a+.03, b-.03, yf-.007, yf, .185, .35)
    for (p, q, z0, z1) in ((a, b, .165, .18), (a, b, .355, .37)): box('wx', p, q, yf-.012, yf, z0, z1)
# showcase: 4 lit bays behind one sheet of glass, brass frame
box('lit', -SX, SX, yf+SD-.006, yf+SD, Z0, Z1); box('lit', -SX, SX, yf+.012, yf+SD, Z1-.006, Z1)                 # open-fronted lit interior: back and ceiling (the floor follows)
for s_ in (-1, 1): box('lit', s_*(SX-.006), s_*SX, yf+.012, yf+SD, Z0, Z1)
raw('lit', [(-SX, yf+.012, Z0+.002), (SX, yf+.012, Z0+.002), (SX, yf+SD, Z0+.002), (-SX, yf+SD, Z0+.002)], [(0, 1, 2, 3)])
for (p, q, z0, z1) in ((-SX, SX, Z0-.02, Z0), (-SX, SX, Z1, Z1+.02)): box('brass', p, q, yf-.016, yf+.014, z0, z1)
for i in range(5): x = -SX+i*2*SX/4; box('brass', x-.011, x+.011, yf-.016, yf+.014, Z0, Z1)
box('glass', -SX, SX, yf-.006, yf-.002, Z0, Z1)
GOOD = [('tan', 'choc', 'tan'), ('choc', 'red', 'choc'), ('choc', 'pink', 'tan'), ('pink', 'mint', 'yellow')]
for i in range(4):
    a = -SX+i*2*SX/4+.03; w = 2*SX/4-.06
    for tier, zt in enumerate((Z0+.03, Z0+.215)):
        box('tray', a, a+w, yf+.05, yf+.36, zt, zt+.012); box('brass', a, a+w, yf+.05, yf+.36, zt-.004, zt)
        for r_ in range(2):
            for k in range(6):
                x = a+.04+k*(w-.08)/5; y = yf+.12+r_*.14; mk = GOOD[i][(k+tier+r_) % 3]
                if i == 3: cyl(mk, (x, y), .028, zt+.012, zt+.04, 8)                 # macarons
                elif i == 0 and tier == 1: lathe('tan', [(0, 0), (.022, .075), (0, .075)], (x, y, zt+.012), 8)   # cones
                else: box(mk, x-.026, x+.026, y-.026, y+.026, zt+.012, zt+.04)       # chocolates, pastries
        box('paper', a+w/2-.03, a+w/2+.03, yf+.03, yf+.034, zt+.012, zt+.045)        # price ticket
# arm sides: three panels, brass rosettes at the heads of the stiles
for s in (-1, 1):
    x = s*HX; ys = [YF+R+.02, -.36, .40, YB-.02]
    for j in range(3):
        a, b = ys[j]+.05, ys[j+1]-.05
        for (p, q, z0, z1) in ((a, b, .21, .235), (a, b, .80, .825), (a, a+.025, .235, .80), (b-.025, b, .235, .80)): box('wy' if abs(p-q) > .1 else 'wv', x, x+s*.014, p, q, z0, z1)
        box('wv', x, x+s*.008, a+.06, b-.06, .28, .755)
    for yy in ys[1:3]: box('brass', x, x+s*.01, yy-.02, yy+.02, .845, .885)
# ---------------- back cabinet ----------------
CX, CY0, CYB, CB = 1.25, YB-.51, YB-.67, YB                       # half width, front of the upper carcass, front of the lower base
box('wv', -XI, XI, CYB, CB, .115, .90); box('marble', -XI+.02, XI-.02, CYB-.02, CB-.02, .90, .95); box('brass', -XI, XI, CYB-.012, CYB, 0, .115)
for (p, q, z0, z1) in ((-XI+.04, XI-.04, .2, .22), (-XI+.04, XI-.04, .8, .82)): box('wx', p, q, CYB-.012, CYB, z0, z1)
for i in range(4): a = -XI+.06+i*(2*XI-.12)/4; box('wv', a+.04, a+(2*XI-.12)/4-.04, CYB-.008, CYB, .26, .76)
ZC0, ZC1 = .95, 2.20; DV = .80                                    # shelf zone; dividers between the side bays and the middle
box('inner', -CX, CX, CB-.02, CB, ZC0, 2.40)                       # flat back
for x in (-DV, DV): box('inner', x-.025, x+.025, CY0+.02, CB-.02, ZC0, 2.36)
for s in (-1, 1):                                                 # panelled wooden sides
    box('wv', s*(CX-.05), s*CX, CY0-.012, CB, ZC0, 2.40); box('inner', s*(CX-.052), s*(CX-.05), CY0+.02, CB-.02, ZC0, 2.36)
    for (p, q, z0, z1) in ((CY0+.05, CB-.06, 1.1, 1.125), (CY0+.05, CB-.06, 2.25, 2.275), (CY0+.05, CY0+.075, 1.125, 2.25), (CB-.085, CB-.06, 1.125, 2.25)): box('wy' if abs(p-q) > .1 else 'wv', s*CX, s*(CX+.012), p, q, z0, z1)
    box('wv', s*CX, s*(CX+.006), CY0+.11, CB-.12, 1.17, 2.2)
box('inner', -CX+.05, CX-.05, CY0+.02, CB-.02, 2.36, 2.40)
box('wx', -CX+.05, CX-.05, CY0-.012, CB-.02, 1.306, 1.334)       # the one modelled shelf: everything above it is the picture
for x in (-CX+.035, CX-.035, -DV, DV):                             # pilasters on the face, brass capitals
    box('wv', x-.045, x+.045, CY0-.012, CY0+.02, ZC0, 1.306); box('wx', x-.055, x+.055, CY0-.02, CY0+.02, ZC0, ZC0+.07)
pic('pic_cab', -CX, CX, CY0-.013, 1.334, 2.40)
box('wx', -CX, CX, CY0-.012, CB, 2.40, 2.425)
for (z0, z1, e) in ((2.425, 2.44, .02), (2.44, 2.458, .045), (2.458, 2.47, .065)):                                                    # cornice either side of the centre block (the back stays flat)
    for s in (-1, 1): box('wx', s*.70, s*(CX+e), CY0-.012-e, CB, z0, z1)
box('wx', -.70, .70, CY0-.10, CB, 2.22, 2.585); box('wx', -.72, .72, CY0-.115, CB, 2.585, 2.60)                              # raised centre block carrying the sign
box('cream', -.615, .615, CY0-.108, CY0-.10, 2.265, 2.545); pic('pic_sign', -.615, .615, CY0-.109, 2.265, 2.545)
for s in (-1, 1):                                                 # globe lamps on short brass stems
    c = (s*.86, CY0+.2, 2.47); lathe('brass', [(0, 0), (.04, 0), (.045, .012), (.016, .024), (.014, .05), (.03, .058), (0, .06)], c, 12); lathe('globe', [(0, .055)]+[(.085*math.sin(math.pi*k/8), .14-.085*math.cos(math.pi*k/8)) for k in range(1, 8)]+[(0, .225)], c, 14)
# ---- goods on the shelves
def jar(x, y, z, r=.062, h=.17, fill='pink', lid='brass'):
    lathe('glass', [(0, 0), (r, 0), (r*1.04, h*.12), (r*1.04, h*.72), (r*.72, h*.86), (r*.72, h)], (x, y, z), 10)
    lathe(fill, [(0, .004), (r*.9, .004), (r*.93, h*.62), (0, h*.66)], (x, y, z), 8); lathe(lid, [(0, h), (r*.78, h), (r*.78, h+.02), (.012, h+.026), (.014, h+.045), (0, h+.05)], (x, y, z), 10)
def bottle(x, y, z, mk='green', h=.21):
    lathe(mk, [(0, 0), (.026, 0), (.027, h*.55), (.012, h*.74), (.011, h*.95), (.014, h), (0, h)], (x, y, z), 8); box('paper', x-.02, x+.02, y-.0285, y-.027, z+h*.18, z+h*.42)
def pack(x, y, z, w, h, mk, d=.07):
    box(mk, x-w/2, x+w/2, y-d/2, y+d/2, z, z+h); box('paper', x-w/2+.012, x+w/2-.012, y-d/2-.002, y-d/2, z+h*.3, z+h*.7)
YS = CY0+.16; ROWS = (ZC0, 1.334, 1.614, 1.904)
for s in (-1, 1):
    for k, x in enumerate((s*.905, s*1.085)): jar(x, YS, ROWS[0], fill=('pink', 'white', 'mint', 'yellow')[(k+(s > 0)) % 4])
cyl('blue', (-.55, YS), .05, ROWS[0], ROWS[0]+.09, 10); bottle(-.36, YS, ROWS[0], 'yellow', .2); pack(-.16, YS, ROWS[0], .15, .2, 'paper'); jar(.6, YS, ROWS[0], .07, .19, 'yellow')
# ---- on the counter (front run)
ZT = .95; yc = YF+.34
x = -1.42                                                          # brass cash register
box('brass', x-.18, x+.18, yc-.16, yc+.16, ZT, ZT+.09); yprism('brass', [(x-.17, ZT+.09), (x+.17, ZT+.09), (x+.17, ZT+.2), (x-.17, ZT+.2)][::-1], yc-.02, yc+.15)
raw('brass', [(x-.17, yc-.15, ZT+.09), (x+.17, yc-.15, ZT+.09), (x+.17, yc-.02, ZT+.2), (x-.17, yc-.02, ZT+.2), (x-.17, yc-.02, ZT+.09), (x+.17, yc-.02, ZT+.09)], [(0, 1, 2, 3), (0, 3, 4), (1, 5, 2)])
box('brass', x-.13, x+.13, yc+.02, yc+.13, ZT+.2, ZT+.31); box('inner', x-.1, x+.1, yc+.018, yc+.02, ZT+.225, ZT+.285); box('brass', x-.15, x+.15, yc, yc+.15, ZT+.31, ZT+.33)
for (cx_, w) in ((-1.03, .1), (-.9, .1)): box('paper', cx_-w/2, cx_+w/2, yc-.06, yc-.05, ZT, ZT+.12); box('red', cx_-w/2+.012, cx_+w/2-.012, yc-.062, yc-.06, ZT+.07, ZT+.1)
box('cream', -.2, .04, yc-.07, yc-.06, ZT, ZT+.17); pic('pic_card', -.2, .04, yc-.071, ZT, ZT+.17)   # "GLACES" card
x0, x1, y0, y1, zt = .11, .78, yc-.17, yc+.17, ZT+.32              # glass case with macarons
for (p, q, a, b) in ((x0, x1, y0, y0+.014), (x0, x1, y1-.014, y1), (x0, x0+.014, y0, y1), (x1-.014, x1, y0, y1)): box('brass', p, q, a, b, ZT, ZT+.03); box('brass', p, q, a, b, zt-.014, zt)
for (cx_, cy_) in ((x0, y0), (x1-.012, y0), (x0, y1-.012), (x1-.012, y1-.012)): box('brass', cx_, cx_+.012, cy_, cy_+.012, ZT+.03, zt-.014)
box('glass', x0+.012, x1-.012, y0+.004, y0+.008, ZT+.03, zt-.014); box('glass', x0+.012, x1-.012, y1-.008, y1-.004, ZT+.03, zt-.014); box('glass', x0+.004, x0+.008, y0+.012, y1-.012, ZT+.03, zt-.014); box('glass', x1-.008, x1-.004, y0+.012, y1-.012, ZT+.03, zt-.014); box('glass', x0, x1, y0, y1, zt, zt+.004)
box('tray', x0+.02, x1-.02, y0+.02, y1-.02, ZT+.03, ZT+.042)
for r_ in range(3):
    for k in range(7): cyl(('pink', 'mint', 'yellow', 'white', 'choc')[(k+r_) % 5], (x0+.07+k*.088, y0+.075+r_*.095), .03, ZT+.042, ZT+.075, 8)
x = .95                                                            # ice-cream cones in a brass stand
lathe('brass', [(0, 0), (.07, 0), (.07, .012), (.012, .02), (.012, .16), (0, .16)], (x, yc, ZT), 10); box('brass', x-.11, x+.11, yc-.035, yc+.035, ZT+.15, ZT+.162)
for k in (-1, 0, 1): lathe('tan', [(0, 0), (.036, .19), (0, .19)], (x+k*.075, yc, ZT+.1), 8)
for (x, r) in ((1.22, .085), (1.44, .08)): jar(x, yc, ZT, r, .24, 'tan')   # biscuit jars
# ---- side boards, swung a little forward on the cabinet sides
def board(s, mk):
    XF[0] = Matrix.Translation((s*(CX+.03), CB-.04, 0)) @ Matrix.Rotation(-s*math.radians(16), 4, 'Z')
    a, b = (0, .66) if s > 0 else (-.66, 0)
    box('wv', a, b, -.03, 0, 1.32, 2.18); pic(mk, a+.045, b-.045, -.031, 1.365, 2.135)
    for (p, q, z0, z1) in ((a, b, 1.32, 1.365), (a, b, 2.135, 2.18), (a, a+.045, 1.365, 2.135), (b-.045, b, 1.365, 2.135)): box('wx' if abs(p-q) > .1 else 'wv', p, q, -.042, -.03, z0, z1)   # raised frame round the picture
    XF[0] = Matrix.Identity(4)
board(-1, 'pic_cork'); board(1, 'pic_slate')

# ---------------- build, lettering, UVs ----------------
def build(name, keys):
    V = []; F = []; MI = []; mats = []
    for mk in keys:
        v, fc = BUF[mk]; o = len(V); V.extend(v); F.extend([tuple(i+o for i in f) for f in fc]); MI.extend([len(mats)]*len(fc)); mats.append(MT[mk])
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update()
    for m_ in mats: me.materials.append(m_)
    for p, mi in zip(me.polygons, MI): p.material_index = mi
    o = bpy.data.objects.new(name, me); scn.collection.objects.link(o); return o
glass = build('static_buvette_glass', ['glass']); body = build('static_buvette_body', [k for k in BUF if k != 'glass'])
serif = bpy.data.fonts.load('/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'); sans = bpy.data.fonts.load('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'); T = []
def text(s, font, size, loc, mk, rotz=0.0, space=1.0):
    bpy.ops.object.text_add(); t = bpy.context.active_object; t.data.body = s; t.data.font = font; t.data.size = size; t.data.extrude = .0015; t.data.align_x = 'CENTER'; t.data.align_y = 'CENTER'; t.data.space_character = space; t.data.resolution_u = 2
    bpy.ops.object.convert(target='MESH'); t = bpy.context.active_object; t.matrix_world = Matrix.Translation(loc) @ Matrix.Rotation(rotz, 4, 'Z') @ Matrix.Rotation(math.pi/2, 4, 'X'); t.data.materials.append(MT[mk]); T.append(t)
for o in (body, glass):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    for p in o.data.polygons: p.use_smooth = True
    md = o.modifiers.new('es', 'EDGE_SPLIT'); md.split_angle = math.radians(40); bpy.ops.object.modifier_apply(modifier='es')
    ul = o.data.uv_layers.new(name='UVMap') if not o.data.uv_layers else o.data.uv_layers.active; names = {i: m_.name for i, m_ in enumerate(o.data.materials)}
    for p in o.data.polygons:
        nm = names[p.material_index]; nrm = p.normal
        if nm in GRAIN:
            g = GRAIN[nm]
            if abs(nrm.dot(g)) > .9: g = Vector((1, 0, 0)) if abs(nrm.x) < .9 else Vector((0, 1, 0))
            a = nrm.cross(g).normalized(); sc = (.42, 1.5)
        elif nm == 'counter_marble': g = Vector((0, 1, 0)) if abs(nrm.y) < .9 else Vector((0, 0, 1)); a = nrm.cross(g).normalized(); sc = (1.3, 1.3)
        elif nm in PIC:
            o_, u_, v_ = PIC[nm]
            for li in p.loop_indices: co = o.data.vertices[o.data.loops[li].vertex_index].co-o_; ul.data[li].uv = (co.dot(u_)/u_.length_squared, co.dot(v_)/v_.length_squared)
            continue
        else: continue
        for li in p.loop_indices: co = o.data.vertices[o.data.loops[li].vertex_index].co; ul.data[li].uv = (co.dot(a)/sc[0], co.dot(g)/sc[1])
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
allv = [o.matrix_world @ Vector(c) for o in (body, glass) for c in o.bound_box]
print('REPORT body', tris(body), 'glass', tris(glass), 'total', tris(body)+tris(glass), 'mats', len(body.data.materials)+1, 'W %.3f D %.3f H %.3f zmin %.3f ymax %.3f' % (max(v.x for v in allv)-min(v.x for v in allv), max(v.y for v in allv)-min(v.y for v in allv), max(v.z for v in allv)-min(v.z for v in allv), min(v.z for v in allv), max(v.y for v in allv)))
bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); glass.select_set(True)
gb.inputs['Transmission Weight'].default_value = 0.0; gb.inputs['IOR'].default_value = 1.5    # export plain alpha glass: the game's loader has no transmission / ior extensions
bpy.ops.export_scene.gltf(filepath=OUT+'buvette.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='JPEG', export_jpeg_quality=88); print('GLB', os.path.getsize(OUT+'buvette.glb'))
gb.inputs['Transmission Weight'].default_value = 1.0; gb.inputs['IOR'].default_value = 1.05
if os.environ.get('NORENDER'): raise SystemExit(0)
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0)); bpy.context.active_object.data.materials.append(flat('ground', '#eee9dd', .95))
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#eee9dd'); bg.inputs['Strength'].default_value = .75
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area((-4, -7, 6), (0, 0, 1.2), 6, 800, (1, .97, .93)); area((6, -3, 3), (0, 0, 1.2), 7, 280, (1, .98, .96)); area((-7, 2, 4), (0, 0, 1.2), 6, 380, (1, .98, .96)); area((0, 1, 7), (0, 0, 1), 5, 350, (1, .98, .96))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = int(os.environ.get('S', '36')); scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.25
for name, typ, loc, tgt, v, res in (('front', 'ORTHO', (0, -14, 1.38), (0, 0, 1.38), 4.3, (1040, 760)), ('left', 'ORTHO', (-14, 0, 1.38), (0, 0, 1.38), 4.3, (760, 760)), ('top', 'ORTHO', (0, -.001, 14), (0, 0, 0), 4.3, (1040, 700)), ('angle', 'PERSP', (-3.6, -5.6, 2.7), (0, -.1, 1.15), 40, (1040, 800))):
    cam.type = typ
    if typ == 'ORTHO': cam.ortho_scale = v
    else: cam.lens = v
    co.location = loc; co.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scn.render.resolution_x, scn.render.resolution_y = res; scn.render.filepath = OUT+'buvette_'+name+'.png'; bpy.ops.render.render(write_still=True)
