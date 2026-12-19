# Lobby café "CAFÉ RENDEZ-VOUS — comptoir · espresso" (12/20 03:16). Texture-first: the Dreamina front elevation (3840x2160, sign changed, no stools)
# is laid on the counter front and the back-bar front as alpha-cut pictures; sides use the reference sheet's side views.
# Heights matched to buvette.glb: counter top 0.95 m, back-bar cornice 2.47 m (crest to 2.75). Horizontal scale from the image: 0.00131 m/px.
# Blender x = width, -y = front (customers), z = up; origin = centre of the footprint on the floor; back = one flat plane.
# Nodes: static_cafe_body (3D boxes, marble, stools) and static_cafe_pics (the picture planes, alpha MASK).
import bpy, math, os
from mathutils import Vector, Matrix
OUT = '/tmp/cafe/'; BUV = '/tmp/buv/'
bpy.ops.wm.read_factory_settings(use_empty=True); scn = bpy.context.scene
def lin(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h = h.lstrip('#'); return tuple(lin(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def flat(name, col, rough=.5, metal=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = rgb(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; return m
def tex(name, path, rough=.45, alpha=False):
    im = bpy.data.images.load(path); im.pack(); m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = im; nt.links.new(t.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough
    if alpha:
        r = nt.nodes.new('ShaderNodeMath'); r.operation = 'ROUND'; nt.links.new(t.outputs['Alpha'], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs['Alpha'])
        try: m.blend_method = 'CLIP'
        except Exception: pass
    return m
MT = dict(wood=tex('walnut', BUV+'buvette_mahogany_grain.png'), marble=tex('counter_marble', BUV+'buvette_marble.png', .3), brass=flat('brass_antique', '#a2854a', .4, 1),
          leather=flat('stool_leather', '#6e2420', .55), pic_cab=tex('pic_backbar_front', OUT+'tex_cabinet_v8_2k.png', .5, True), pic_cnt=tex('pic_counter_front', OUT+'tex_counter_full_2k.png', .5, True),
          pic_cside=tex('pic_backbar_side', OUT+'tex_cab_side.png'), pic_bside=tex('pic_base_side', OUT+'tex_base_side.png'), pic_end=tex('pic_counter_end', OUT+'tex_counter_end.png'), pic_vit=tex('pic_vitrine', OUT+'tex_vitrine.jpg', 1.0))
K = 3.47/(3332-535); CX0 = 1932                   # 12/20 04:20: marble 3.47 m wide = the buvette's marble; KC = the counter's own vertical scale (0.95 m)
KC = .95/(2075-1350)                                  # image px -> metres; image x of the counter centre
X = lambda px: (px-CX0)*K
BUF = {}; UVS = {}
def raw(ob, mk, V, F, UV=None):
    b = BUF.setdefault(ob, {}).setdefault(mk, ([], [], [])); o = len(b[0]); b[0].extend([tuple(v) for v in V]); b[1].extend([tuple(i+o for i in f) for f in F]); b[2].extend(UV or [None]*len(V))
def box(ob, mk, x0, x1, y0, y1, z0, z1):
    x0, x1 = sorted((x0, x1)); y0, y1 = sorted((y0, y1)); z0, z1 = sorted((z0, z1))
    raw(ob, mk, [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
def quad(ob, mk, p0, p1, p2, p3):                       # p0 bottom-left, p1 bottom-right, p2 top-right, p3 top-left (seen from outside); UV = whole picture
    raw(ob, mk, [p0, p1, p2, p3], [(0, 1, 2, 3)], [(0, 0), (1, 0), (1, 1), (0, 1)])
def lathe(ob, mk, prof, c, seg=20):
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
    raw(ob, mk, V, F)
def tube(ob, mk, p0, p1, r, m=8):
    p0 = Vector(p0); p1 = Vector(p1); d = (p1-p0).normalized(); a = d.cross(Vector((0, 0, 1)))
    if a.length < 1e-4: a = Vector((1, 0, 0))
    a.normalize(); c = d.cross(a); V = []; F = []
    for k in range(m): t = 2*math.pi*k/m; off = (a*math.cos(t)+c*math.sin(t))*r; V += [p0+off, p1+off]
    for k in range(m): i = k*2; j = ((k+1) % m)*2; F.append((i, i+1, j+1, j))
    raw(ob, mk, V, F)
BODY, PICS = 'static_cafe_body', 'static_cafe_pics'
# ---------------- front counter ----------------
YF, YB = -1.165, -.565; ZT = .95                   # total depth 2.33 m = the buvette's
BX0, BX1 = X(602), X(3263)                              # wooden body behind the picture
HX0, HX1 = X(1900), X(2950)                           # old gap (full-width case)
HC = HX0+.65                                           # 12/20 04:44: the glass case is half width (0.65 m); the counter runs on to its right
ZCB = .405                                             # case glass starts here; below it the counter's own wood
box(BODY, 'wood', BX0+.01, BX1-.01, YF+.006, YB, 0, ZT-.035)                     # 12/20 05:17: counter whole again - the pastry case stands on top
n = 12; RR = (YB-YF+.06)/2; cy = (YF-.03+YB+.03)/2; MX0, MX1 = X(535)+RR, X(3332)-RR    # marble slab with round outer ends, split at the glass case
def slab(xa, xb, round_left, round_right):
    P = ([(xb+RR*math.sin(math.pi*k/n), cy-RR*math.cos(math.pi*k/n)) for k in range(n+1)] if round_right else [(xb, cy-RR), (xb, cy+RR)]) + \
        ([(xa-RR*math.sin(math.pi*k/n), cy+RR*math.cos(math.pi*k/n)) for k in range(n+1)] if round_left else [(xa, cy+RR), (xa, cy-RR)])
    m = len(P); raw(BODY, 'marble', [(x, y, ZT-.035) for x, y in P]+[(x, y, ZT) for x, y in P], [tuple(range(m-1, -1, -1)), tuple(range(m, 2*m))]+[(i, (i+1) % m, (i+1) % m+m, i+m) for i in range(m)])
slab(MX0, MX1, True, True)
# 12/20 05:17: side table on the left, inside (front counter -> back bar), for the espresso machine
LT0, LT1 = BX0+.01, BX0+.61
box(BODY, 'wood', LT0, LT1, YB, .215, 0, ZT-.035); box(BODY, 'marble', LT0-.02, LT1+.03, YB, .215, ZT-.035, ZT)
H = lambda py: (2075-py)*KC
quad(PICS, 'pic_cnt', (X(520), YF-.037, 0), (X(3345), YF-.037, 0), (X(3345), YF-.037, H(1350)), (X(520), YF-.037, H(1350)))   # just in front of the marble edge
for s in (-1, 1):                                       # counter ends: the reference side view
    x = BX0 if s < 0 else BX1
    a, b = (YB, YF+.006) if s < 0 else (YF+.006, YB)
    quad(PICS, 'pic_end', (x+s*.002, a, 0), (x+s*.002, b, 0), (x+s*.002, b, ZT-.035), (x+s*.002, a, ZT-.035))
# ---------------- back bar ----------------
CB = 1.165; CBY = .215; CUY = .765                    # back counter 0.95 deep so the 3D espresso machine (0.52 deep) stands in front of the shelves                         # back plane, front of the lower base, front of the upper cabinet
KX0, KX1 = X(761), X(3153); ZC = 2.47
ZB = ZC-(1350-367)*K                                     # 12/20 04:13: no stretch - the picture keeps the image's own scale and the back counter rises to meet it (1.18 m)
V_ = lambda py: ZB+(1350-py)*K
box(BODY, 'wood', KX0, KX1, CBY, CB, 0, ZB-.035); box(BODY, 'marble', KX0-.02, KX1+.02, CBY-.03, CB, ZB-.035, ZB)
box(BODY, 'wood', KX0, KX1, CUY, CB, ZB, ZC-.02)
quad(PICS, 'pic_cab', (X(690), CUY-.004, V_(1352)), (X(3230), CUY-.004, V_(1352)), (X(3230), CUY-.004, V_(100)), (X(690), CUY-.004, V_(100)))   # 12/20 04:56: picture 80 px taller so the crest is not cut
for s in (-1, 1):
    x = KX0 if s < 0 else KX1; a, b = (CB, CUY) if s < 0 else (CUY, CB); a2, b2 = (CB, CBY) if s < 0 else (CBY, CB)
    quad(PICS, 'pic_cside', (x+s*.002, a, ZB), (x+s*.002, b, ZB), (x+s*.002, b, ZC-.02), (x+s*.002, a, ZC-.02))
    quad(PICS, 'pic_bside', (x+s*.002, a2, 0), (x+s*.002, b2, 0), (x+s*.002, b2, ZB-.035), (x+s*.002, a2, ZB-.035))
box(BODY, 'wood', KX0-.04, KX1+.04, CUY-.06, CB, ZC-.02, ZC)                              # cornice top (the picture carries its face)
# ---------------- three bar stools ----------------
for x in (-1.25, -.5, .25):
    c = (x, YF-.42, 0)
    lathe(BODY, 'leather', [(0, .72), (.17, .72), (.19, .74), (.19, .775), (.16, .795), (0, .8)], c, 22)
    lathe(BODY, 'wood', [(0, .69), (.15, .69), (.15, .72), (0, .72)], c, 18)
    for k in range(4):
        a = math.pi/4+k*math.pi/2; tube(BODY, 'wood', (x+.12*math.cos(a), c[1]+.12*math.sin(a), .69), (x+.18*math.cos(a), c[1]+.18*math.sin(a), 0), .016, 6)
    lathe(BODY, 'brass', [(.145, .26), (.155, .26), (.155, .275), (.145, .275)], c, 18)

def build(name):
    V = []; F = []; MI = []; UV = []; mats = []
    for mk, (v, fc, uv) in BUF[name].items():
        o = len(V); V.extend(v); F.extend([tuple(i+o for i in f) for f in fc]); MI.extend([len(mats)]*len(fc)); UV.extend(uv); mats.append(MT[mk])
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update()
    for m_ in mats: me.materials.append(m_)
    for p, mi in zip(me.polygons, MI): p.material_index = mi
    o = bpy.data.objects.new(name, me); scn.collection.objects.link(o)
    ul = me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        nm = me.materials[p.material_index].name
        for li in p.loop_indices:
            vi = me.loops[li].vertex_index
            if UV[vi] is not None: ul.data[li].uv = UV[vi]; continue
            co = me.vertices[vi].co; nr = p.normal
            g = Vector((0, 0, 1)) if abs(nr.z) < .7 else Vector((1, 0, 0)); a = nr.cross(g).normalized(); sc = 1.3 if nm == 'counter_marble' else (.42 if nm == 'walnut' else (.07 if nm.startswith('pastry_crust') else (.3 if nm == 'machine_steel' else 1)))
            ul.data[li].uv = (co.dot(a)/sc, co.dot(g)/(1.5 if nm == 'walnut' else sc))
    return o
# ---- 12/20 05:02: espresso grinder modelled on the one painted on the back bar; the painted one is replaced in the picture ----
GR = 'static_cafe_grinder'
def gmat(name, col, rough, metal=0, alpha=None):
    m = flat(name, col, rough, metal)
    if alpha is not None:
        m.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value = alpha
        try: m.blend_method = 'BLEND'
        except Exception: pass
    return m
MT.update(g_chrome=gmat('grinder_chrome', '#c9c9c6', .22, 1), g_glass=gmat('grinder_glass', '#8f9595', .15, 0, .10), g_beans=gmat('coffee_beans', '#3a2214', .6), g_lid=gmat('grinder_lid', '#1c1a18', .4), g_dark=gmat('grinder_dark', '#2a2724', .5))

# ---- 12/20 06:09: espresso machine + grinder remade after the reference photo: compact stainless two-group machine with cup rail, small grinder beside it ----
ES = 'static_cafe_espresso'
MT.update(m_steel=tex('machine_steel', OUT+'brushed_steel_512.jpg', .3), m_black=flat('machine_black', '#151413', .45), m_face=flat('gauge_face', '#f2eee4', .4),
          g_smoke=gmat('grinder_hopper', '#4a3020', .12, 0, .5))
MT['m_steel'].node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 1.0
MC = ((LT0+LT1)/2+.03, -.26, ZT)                     # machine centre on the side table; its front (local -y) turned to the barista aisle (+x)
GC = ((LT0+LT1)/2+.07, .11, ZT)                       # grinder beside it, same facing
def P(c, x, y, z): return (c[0]-y, c[1]+x, c[2]+z)    # local -> world, turned +90 deg about z
def lbox(ob, mk, c, x0, x1, y0, y1, z0, z1):
    V = [P(c, x, y, z) for (x, y, z) in ((x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1))]
    raw(ob, mk, V, [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
def lprism(ob, mk, c, prof, x0, x1):                   # side profile (y, z) extruded along local x
    n = len(prof); V = [P(c, x0, y, z) for (y, z) in prof]+[P(c, x1, y, z) for (y, z) in prof]
    raw(ob, mk, V, [tuple(range(n-1, -1, -1)), tuple(range(n, 2*n))]+[(i, (i+1) % n, (i+1) % n+n, i+n) for i in range(n)])
def ldisc(ob, mk, c, x, z, r, y0, y1, m=20):         # cylinder along local y (faces the front)
    V = [P(c, x+r*math.cos(2*math.pi*k/m), y0, z+r*math.sin(2*math.pi*k/m)) for k in range(m)]+[P(c, x+r*math.cos(2*math.pi*k/m), y1, z+r*math.sin(2*math.pi*k/m)) for k in range(m)]
    raw(ob, mk, V, [tuple(range(m)), tuple(range(2*m-1, m-1, -1))]+[(k, (k+1) % m, (k+1) % m+m, k+m) for k in range(m)])
def llathe(ob, mk, c, prof, x, y, seg=20): lathe(ob, mk, prof, P(c, x, y, 0), seg)
def ltube(ob, mk, c, a, b, r, m=8): tube(ob, mk, P(c, *a), P(c, *b), r, m)
c = MC                                                # machine 0.58 w x 0.44 d x 0.40 h (cups to 0.46)
lbox(ES, 'm_steel', c, -.29, .29, -.22, .22, 0, .05)                                                       # plinth
lbox(ES, 'm_steel', c, -.275, .275, -.225, -.12, .03, .055); lbox(ES, 'm_black', c, -.265, .265, -.22, -.125, .055, .06)   # drip tray + grate
lprism(ES, 'm_steel', c, [(-.12, .05), (.21, .05), (.21, .37), (.19, .395), (-.17, .395), (-.2, .37), (-.2, .215), (-.12, .2)], -.29, .29)  # body: recessed under the groups, rounded top
lbox(ES, 'm_black', c, -.25, .25, -.2015, -.199, .29, .35)                                                  # control strip
for x in (-.14, .14):
    ldisc(ES, 'm_steel', c, x, .32, .026, -.206, -.199); ldisc(ES, 'm_face', c, x, .32, .021, -.208, -.205)    # pressure gauges
    for k in (-1, 1): lbox(ES, 'm_face', c, x+k*.05-.008, x+k*.05+.008, -.205, -.2, .31, .328)           # buttons
    llathe(ES, 'm_steel', c, [(0, .17), (.04, .17), (.045, .2), (.045, .215), (0, .215)], x, -.165, 20)  # group head
    llathe(ES, 'm_steel', c, [(0, .135), (.036, .135), (.038, .16), (0, .16)], x, -.165, 20)              # portafilter basket
    ltube(ES, 'm_black', c, (x, -.2, .15), (x, -.31, .14), .011, 8)                                     # handle
    llathe(ES, 'm_face', c, [(0, .062), (.022, .062), (.028, .11), (0, .105)], x, -.17, 14)              # cup under the spout
ltube(ES, 'm_steel', c, (.27, -.14, .33), (.31, -.18, .12), .006, 6); ltube(ES, 'm_steel', c, (-.27, -.14, .33), (-.31, -.18, .14), .006, 6)   # steam / hot-water wands
for y in (-.17, .16):                                                                                     # cup rail on top
    lbox(ES, 'm_steel', c, -.27, .27, y, y+.01, .395, .42)
for x in (-.27, .26): lbox(ES, 'm_steel', c, x, x+.01, -.17, .17, .395, .42)
for i in range(5):
    for j in range(2):
        llathe(ES, 'p_plate', c, [(0, .395), (.024, .395), (.03, .44), (.026, .445), (0, .44)], -.2+.1*i, -.07+.13*j, 14)   # cups upside down on the warmer
# grinder: 0.16 w x 0.22 d x 0.42 h, dark body, chrome collar, smoked hopper
c = GC
lbox(ES, 'm_steel', c, -.08, .08, -.11, .11, 0, .03)                                                       # foot
llathe(ES, 'm_black', c, [(0, .03), (.06, .03), (.062, .22), (.05, .235), (0, .235)], 0, .02, 22)          # motor body
lbox(ES, 'm_steel', c, -.025, .025, -.09, -.03, .12, .2)                                                    # chute
lbox(ES, 'm_steel', c, -.04, .04, -.11, -.05, .06, .068)                                                    # cup fork
llathe(ES, 'm_steel', c, [(0, .235), (.045, .235), (.045, .26), (0, .26)], 0, .02, 20)                      # collar
llathe(ES, 'g_smoke', c, [(.03, .26), (.045, .29), (.075, .36), (.078, .4), (.078, .405)], 0, .02, 24)      # hopper
llathe(ES, 'g_beans', c, [(0, .262), (.03, .262), (.045, .29), (.068, .345), (0, .35)], 0, .02, 20)
llathe(ES, 'm_black', c, [(0, .42), (.07, .42), (.082, .412), (.082, .402), (0, .402)], 0, .02, 24)          # lid

# ---- 12/20 05:17: glass pastry case standing on the counter (as the reference photo): brass frame, glass walls, two glass shelves, 3D pastries, cake dome on top ----
CS = 'static_cafe_case'
MT.update(p_plate=flat('plate_white', '#f3efe6', .35), p_gold=tex('pastry_crust', OUT+'crust_512.jpg', .5), p_brown=tex('pastry_crust_dark', OUT+'crust_dark_512.jpg', .55),   # 05:18: baked-crust texture (Dreamina) on the breads
          p_cream=flat('pastry_cream', '#efe0bf', .6), p_berry=flat('pastry_berry', '#93253a', .45), p_choc=flat('pastry_choc', '#4a2a17', .5))
cx0, cx1 = HX0+.01, HC-.01; cy0, cy1 = YF+.04, YB-.04; z0, zt = ZT, ZT+.45; t = .012
box(CS, 'brass', cx0, cx1, cy0, cy1, z0, z0+.04)                                                        # plinth
box(CS, 'p_cream', cx0+t, cx1-t, cy0+t, cy1-t, z0+.04, z0+.045)                                         # floor
for (x, y) in ((cx0, cy0), (cx1-t, cy0), (cx0, cy1-t), (cx1-t, cy1-t)): box(CS, 'brass', x, x+t, y, y+t, z0+.04, zt)
for (a0, a1, b0, b1) in ((cx0, cx1, cy0, cy0+t), (cx0, cx1, cy1-t, cy1), (cx0, cx0+t, cy0, cy1), (cx1-t, cx1, cy0, cy1)):
    box(CS, 'brass', a0, a1, b0, b1, zt-.018, zt); box(CS, 'brass', a0, a1, b0, b1, z0+.04, z0+.052)
box(CS, 'g_glass', cx0+t, cx1-t, cy0+.004, cy0+.008, z0+.052, zt-.018); box(CS, 'g_glass', cx0+t, cx1-t, cy1-.008, cy1-.004, z0+.052, zt-.018)
box(CS, 'g_glass', cx0+.004, cx0+.008, cy0+t, cy1-t, z0+.052, zt-.018); box(CS, 'g_glass', cx1-.008, cx1-.004, cy0+t, cy1-t, z0+.052, zt-.018)
box(CS, 'g_glass', cx0+t, cx1-t, cy0+t, cy1-t, zt-.006, zt-.002)                                        # top glass
TIERS = (z0+.045, z0+.185, z0+.315)
for zz in TIERS[1:]: box(CS, 'g_glass', cx0+t, cx1-t, cy0+t, cy1-t, zz-.008, zz)
def blob(mk, c, r, h, seg=14):                                                                          # flattened ball
    P = [(r*math.sin(math.pi*k/8), h*(1-math.cos(math.pi*k/8))/2) for k in range(9)]; P[0] = (0, 0); P[-1] = (0, h); lathe(CS, mk, P, c, seg)
def plate(c, r=.062): lathe(CS, 'p_plate', [(0, 0), (r, 0), (r, .006), (r-.01, .008), (0, .008)], c, 20)
def croissant(c, s=1.0):
    for k, (dx, rr) in enumerate(((-.04, .012), (-.022, .017), (0, .021), (.022, .017), (.04, .012))):
        blob('p_gold', (c[0]+dx*s, c[1]+abs(dx)*.5*s, c[2]), rr*s, rr*1.5*s)
def tart(c): lathe(CS, 'p_gold', [(0, 0), (.042, 0), (.045, .02), (.04, .022), (0, .022)], c, 18); lathe(CS, 'p_berry', [(0, .016), (.036, .016), (.036, .024), (0, .026)], c, 18)
def bun(c, mk='p_brown'): blob(mk, c, .03, .038)
def eclair(c): box(CS, 'p_gold', c[0]-.045, c[0]+.045, c[1]-.012, c[1]+.012, c[2], c[2]+.018); box(CS, 'p_choc', c[0]-.043, c[0]+.043, c[1]-.010, c[1]+.010, c[2]+.018, c[2]+.024)
xs = [cx0+(cx1-cx0)*f for f in (.2, .5, .8)]; ys = (cy0+.16, cy1-.14)
for i, zz in enumerate(TIERS):
    for x in xs:
        for y in ys:
            plate((x, y, zz)); p = (x, y, zz+.008)
            [tart, croissant, bun][i](p) if not (i == 2 and y == ys[0]) else eclair(p)
# cake dome on top
dc = ((cx0+cx1)/2, (cy0+cy1)/2, zt)
lathe(CS, 'brass', [(0, 0), (.13, 0), (.13, .012), (.03, .02), (.025, .06), (.12, .07), (.12, .078), (0, .078)], dc, 24)
lathe(CS, 'p_cream', [(0, .078), (.085, .078), (.085, .14), (0, .14)], dc, 24); lathe(CS, 'p_berry', [(0, .138), (.085, .138), (.08, .148), (0, .15)], dc, 24)
lathe(CS, 'g_glass', [(.115, .078), (.115, .16), (.1, .21), (.06, .24), (0, .25)], dc, 28); lathe(CS, 'brass', [(0, .25), (.015, .25), (.015, .27), (0, .275)], dc, 12)
objs = [build(BODY), build(PICS), build(ES), build(CS)]
# ---- 3D parts from the old café (items_c.py ITEM=cafe): the glass pastry case (with its counter section) and the espresso machine ----
def take(region, shift, name):
    before = set(scn.objects); bpy.ops.import_scene.gltf(filepath='/tmp/items/cafe.glb'); new = [o for o in scn.objects if o not in before and o.type == 'MESH']
    import bmesh
    keep = []
    for o in new:
        bm = bmesh.new(); bm.from_mesh(o.data); bm.transform(o.matrix_world)
        dead = [f for f in bm.faces if not all(region[2*i] <= f.calc_center_median()[i] <= region[2*i+1] for i in range(3))]
        bmesh.ops.delete(bm, geom=dead, context='FACES'); bmesh.ops.translate(bm, vec=Vector(shift), verts=bm.verts)
        o.matrix_world = Matrix.Identity(4); bm.to_mesh(o.data); bm.free()
        (keep if len(o.data.polygons) else []).append(o)
    for o in [o for o in scn.objects if o not in before and o not in keep]: bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in keep: o.select_set(True)
    bpy.context.view_layer.objects.active = keep[0]; bpy.ops.object.join(); j = bpy.context.active_object; j.name = name; return j
cx_case = (HX0+HX1)/2
DECOR = ('pastry', 'pastry2', 'white', 'choc', 'cream', 'steel_c')
def take_case():
    before = set(scn.objects); bpy.ops.import_scene.gltf(filepath='/tmp/items/cafe.glb'); new = [o for o in scn.objects if o not in before and o.type == 'MESH']
    import bmesh
    R = (-1.005, .31, -1.37, -.54, ZCB-.005, 1.75); keep = []
    for o in new:
        bm = bmesh.new(); bm.from_mesh(o.data); bm.transform(o.matrix_world)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if not all(R[2*i] <= f.calc_center_median()[i] <= R[2*i+1] for i in range(3))], context='FACES')
        if bm.verts:
            xs = [v.co.x for v in bm.verts]; deco = o.data.materials and o.data.materials[0].name.split('.')[0] in DECOR and max(xs)-min(xs) < .45   # shelves (white, full width) are not decor
            mn_ = o.data.materials[0].name.split('.')[0] if o.data.materials else ''
            if mn_ in DECOR: bm.clear()                                              # 12/20 04:54: all 3D pastries, plates and shelves go - a picture shows the stock
            else:
                for v in bm.verts:
                    if v.co.x > -.35: v.co.x -= .65                                   # frame, glass: right half pulled in
                    if v.co.z > .95: v.co.z = .95+(v.co.z-.95)*(.25/.47)               # 12/20 04:54: lower - top at 1.20 m (was 1.42)
            bmesh.ops.translate(bm, vec=Vector((cx_case+.35, YF+1.35, 0)), verts=bm.verts)
        o.matrix_world = Matrix.Identity(4); bm.to_mesh(o.data); bm.free()
        if len(o.data.polygons): keep.append(o)
    for o in [o for o in scn.objects if o not in before and o not in keep]: bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in keep: o.select_set(True)
    bpy.context.view_layer.objects.active = keep[0]; bpy.ops.object.join(); j = bpy.context.active_object; j.name = 'static_cafe_case'; return j
# 12/20 04:51: the buvette's cash register (brass block + its front/side pictures) on the café front counter, left of the grinder
def take_from(path, region, shift, name):
    before = set(scn.objects); bpy.ops.import_scene.gltf(filepath=path); new = [o for o in scn.objects if o not in before and o.type == 'MESH']
    import bmesh
    keep = []
    for o in new:
        bm = bmesh.new(); bm.from_mesh(o.data); bm.transform(o.matrix_world)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if not all(region[2*i] <= f.calc_center_median()[i] <= region[2*i+1] for i in range(3))], context='FACES')
        bmesh.ops.translate(bm, vec=Vector(shift), verts=bm.verts); o.matrix_world = Matrix.Identity(4); bm.to_mesh(o.data); bm.free()
        if len(o.data.polygons): keep.append(o)
    for o in [o for o in scn.objects if o not in before and o not in keep]: bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in keep: o.select_set(True)
    bpy.context.view_layer.objects.active = keep[0]; bpy.ops.object.join(); j = bpy.context.active_object; j.name = name; return j
reg = take_from('/tmp/arch/art/blender/lobby-items-20261219/models/buvette.glb', (-1.63, -1.21, -.97, -.65, .955, 1.34), (1.05+1.42, (YF+YB)/2+.81, ZT-.95), 'static_cafe_register'); objs.append(reg)
import bmesh
# ---- 12/20 04:26: the painted wall lamps are gone from the picture; real single-arm sconces (lights/sconce.glb, one arm kept) on the four pilasters ----
def sconce(px, side, i):
    before = set(scn.objects); bpy.ops.import_scene.gltf(filepath='/tmp/lights/sconce.glb'); new = [o for o in scn.objects if o not in before and o.type == 'MESH']
    import bmesh
    for o in new:
        bm = bmesh.new(); bm.from_mesh(o.data); bm.transform(o.matrix_world)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.calc_center_median().x > .012], context='FACES')
        bmesh.ops.scale(bm, vec=Vector((-.55 if side > 0 else .55, .55, .55)), verts=bm.verts)
        if side > 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        bmesh.ops.translate(bm, vec=Vector((X(px), CUY-.006, V_(745))), verts=bm.verts)
        o.matrix_world = Matrix.Identity(4); bm.to_mesh(o.data); bm.free()
    for o in [o for o in scn.objects if o not in before and o not in new]: bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in new: o.select_set(True)
    bpy.context.view_layer.objects.active = new[0]; bpy.ops.object.join(); j = bpy.context.active_object; j.name = 'static_cafe_sconce_%d' % i; return j
for i, (px, side) in enumerate(((805, 1), (1452, -1), (2455, 1), (3110, -1))): objs.append(sconce(px, side, i+1))
o = objs[0]; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
allv = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
print('REPORT', {o.name: tris(o) for o in objs}, 'W %.3f D %.3f H %.3f zmin %.3f ymax %.3f' % (max(v.x for v in allv)-min(v.x for v in allv), max(v.y for v in allv)-min(v.y for v in allv), max(v.z for v in allv)-min(v.z for v in allv), min(v.z for v in allv), max(v.y for v in allv)))
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT+'cafe.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_image_format='AUTO'); print('GLB', os.path.getsize(OUT+'cafe.glb'))
if os.environ.get('NORENDER'): raise SystemExit(0)
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0)); bpy.context.active_object.data.materials.append(flat('ground', '#eee9dd', .95))
w = bpy.data.worlds.new('w'); scn.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('#eee9dd'); bg.inputs['Strength'].default_value = .8
def area(loc, tgt, size, power, col):
    d = bpy.data.lights.new('a', 'AREA'); d.size = size; d.energy = power; d.color = col; o = bpy.data.objects.new('a', d); scn.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area((-4, -7, 6), (0, 0, 1.2), 6, 700, (1, .97, .93)); area((6, -3, 3), (0, 0, 1.2), 7, 250, (1, .98, .96)); area((-7, 2, 4), (0, 0, 1.2), 6, 300, (1, .98, .96))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); scn.collection.objects.link(co); scn.camera = co
scn.render.engine = 'CYCLES'; scn.cycles.device = 'CPU'; scn.cycles.samples = int(os.environ.get('S', '30')); scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.view_settings.exposure = -.2
for name, typ, loc, tgt, v, res in (('front', 'ORTHO', (0, -14, 1.4), (0, 0, 1.4), 4.3, (1040, 760)), ('angle', 'PERSP', (-3.8, -5.8, 2.4), (0, -.1, 1.1), 40, (1040, 800)), ('left', 'ORTHO', (-14, 0, 1.4), (0, 0, 1.4), 3.4, (760, 760))):
    cam.type = typ
    if typ == 'ORTHO': cam.ortho_scale = v
    else: cam.lens = v
    co.location = loc; co.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scn.render.resolution_x, scn.render.resolution_y = res; scn.render.filepath = OUT+'cafe_'+name+'.png'; bpy.ops.render.render(write_still=True)
