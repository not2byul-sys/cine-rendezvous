import bpy, math, os
from mathutils import Vector, Matrix
bpy.ops.wm.read_factory_settings(use_empty=True); scn=bpy.context.scene
def lin(c): return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def rgb(h): h=h.lstrip('#'); return tuple(lin(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
def flat(name,col,rough=.5,metal=0,emit=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=rgb(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=rgb(col); b.inputs['Emission Strength'].default_value=emit
    return m
import numpy as np
def wood_image(name,dark,light,seed,W=512,H=1024):
    """seamless walnut grain tile (long streaks along V), made with a periodic filtered noise so it repeats without a seam"""
    rng=np.random.default_rng(seed); fu=np.fft.fftfreq(W)[None,:]*W; fv=np.fft.fftfreq(H)[:,None]*H
    def field(su,sv): 
        f=np.fft.fft2(rng.standard_normal((H,W)))*np.exp(-(fu/su)**2-(fv/sv)**2); x=np.real(np.fft.ifft2(f)); return (x-x.min())/(x.max()-x.min())
    broad=field(4,1.6); mid=field(11,2.2); streak=field(46,3.0); pores=field(170,7); warp=field(2.5,2.5)
    t=np.clip(.42*broad+.26*mid+.2*streak+.12*pores+.05*np.sin((np.arange(W)[None,:]/W*2*np.pi*5)+warp*9),0,1); t=(t-t.min())/(t.max()-t.min()); t=t**1.15
    d=np.array([int(dark[i:i+2],16)/255 for i in (1,3,5)]); l=np.array([int(light[i:i+2],16)/255 for i in (1,3,5)])
    rgbv=d[None,None,:]*(1-t[...,None])+l[None,None,:]*t[...,None]; rgbv*=(.9+.1*pores[...,None])
    px=np.concatenate([np.clip(rgbv,0,1),np.ones((H,W,1))],axis=2).astype(np.float32)   # byte image in sRGB: store display values as they are
    img=bpy.data.images.new(name,W,H,alpha=False); img.pixels=px[::-1].ravel().tolist(); img.filepath_raw='/tmp/booth2/'+name+'.png'; img.file_format='PNG'; img.save(); img.pack(); return img
def wood(name,dark,light,rough=.45,seed=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; t=nt.nodes.new('ShaderNodeTexImage'); t.image=wood_image(name+'_grain',dark,light,seed)
    nt.links.new(t.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough; return m
def texf(name,path,rough):                 # 12/20 07:44: Dreamina textures (walnut from the booth reference, soft marble, cream panel)
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; im=bpy.data.images.load(path); im.pack(); t=nt.nodes.new('ShaderNodeTexImage'); t.image=im
    nt.links.new(t.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough; return m
TX='/tmp/booth2/tex/'
MT=dict(wood=texf('walnut',TX+'walnut.jpg',.45),wood_dk=texf('walnut_dark',TX+'walnut_dark.jpg',.45),brass=flat('brass_antique','#a48a55',.4,1),marble=texf('counter_marble',TX+'marble.jpg',.35),cream=texf('interior_cream',TX+'cream.jpg',.8),
 cream_dk=texf('interior_cream_bead',TX+'cream_dark.jpg',.75),floor=flat('interior_floor','#5a4030',.8),lamp=flat('dome_lamp','#fff0cf',.5,0,1.5),pink=flat('ticket_pink','#e3a8ae',.7),mint=flat('ticket_mint','#a8d3c2',.7),dark=flat('register_dark','#3a2f22',.5),
 glass=flat('booth_glass','#eef3f2',.03))
gb=MT['glass'].node_tree.nodes['Principled BSDF']; gnt=MT['glass'].node_tree   # glass: plain alpha (the game loader has no transmission) + a reflection-streak picture (RGBA)
gim=bpy.data.images.load(TX+'glass_reflect.png'); gim.pack(); gt=gnt.nodes.new('ShaderNodeTexImage'); gt.image=gim; gnt.links.new(gt.outputs['Color'],gb.inputs['Base Color']); gnt.links.new(gt.outputs['Alpha'],gb.inputs['Alpha'])
try: MT['glass'].blend_method='BLEND'
except Exception: pass
BUF={}; SM={}
def add(mk,V,F,smooth=False):
    b=BUF.setdefault(mk,([],[],[])); o=len(b[0]); b[0].extend([tuple(v) for v in V]); b[1].extend([tuple(i+o for i in f) for f in F]); b[2].extend([smooth]*len(F))
# ---------------- measured from the 4-view reference; scaled so the total height is 1.2 x the old booth (2.66 -> 3.19 m)
K=3.19/338                                   # metres per reference pixel
A=152.5*K; B=133*K; YM=.10; YB=YM+112*K      # half width 1.44, front bulge 1.255, straight rear part 1.057 -> depth 2.31
ZK=26*K; ZC=116*K; ZG0=ZC+.06; ZG1=248*K; ZF=280*K; ZT=293*K; ZR=ZT+.03; RISE=42*K
def P(u,off=0.0):
    """plan outline: u 0..1 left side (back->front), 1..2 front half-ellipse (left->right), 2..3 right side (front->back). off = outward offset"""
    if u<=1: return Vector((-A-off, YB+(YM-YB)*u, 0))
    if u>=2: return Vector((A+off, YM+(YB-YM)*(u-2), 0))
    t=math.pi*(1+(u-1)); c,s=math.cos(t),math.sin(t); n=Vector((c/A,s/B,0)).normalized(); return Vector((A*c,YM+B*s,0))+n*off
def us(u0,u1,step=None):
    """sample points: straight sides need only their ends, the curve gets ~48 segments"""
    pts=[u0]; brk=[1,2]
    for b in brk:
        if u0<b<u1: pts.append(b)
    pts.append(u1); out=[]
    for a,b in zip(pts[:-1],pts[1:]):
        n=1 if (b<=1 or a>=2) else max(2,int(round(48*(b-a))))
        for i in range(n): out.append(a+(b-a)*i/n)
    out.append(u1); return out
def band(mk,u0,u1,z0,z1,o_in,o_out,caps=(1,1),inner=False,smooth=True,outer=True):
    U=us(u0,u1); V=[];F=[]
    for u in U:
        a=P(u,o_in); b=P(u,o_out); V+=[(a.x,a.y,z0),(b.x,b.y,z0),(b.x,b.y,z1),(a.x,a.y,z1)]
    for i in range(len(U)-1):
        k=i*4; j=k+4
        if outer: F.append((k+1,j+1,j+2,k+2))
        if caps[1]: F.append((k+2,j+2,j+3,k+3))
        if caps[0]: F.append((k,j,j+1,k+1))
        if inner: F.append((k+3,j+3,j,k))
    n=len(U)-1; F.append((0,1,2,3)); F.append((n*4+3,n*4+2,n*4+1,n*4))
    add(mk,V,F,smooth)
def post(mk,u,z0,z1,w=.07,o_in=-.03,o_out=.03):
    """upright following the outline tangent at u"""
    c=P(u); e=1e-3; t=(P(min(3,u+e))-P(max(0,u-e))).normalized(); n=Vector((t.y,-t.x,0))
    if (P(u,.1)-c).dot(n)<0: n=-n
    p=[c+t*(-w/2)+n*o_in,c+t*(w/2)+n*o_in,c+t*(w/2)+n*o_out,c+t*(-w/2)+n*o_out]
    V=[(q.x,q.y,z0) for q in p]+[(q.x,q.y,z1) for q in p]; add(mk,V,[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)])
def bead(mk,u0,u1,z0,z1,t=.035,o=.018):
    band(mk,u0,u1,z0,z0+t,0,o); band(mk,u0,u1,z1-t,z1,0,o)
    du=t/ (P(u1)-P(u0)).length*(u1-u0) if (P(u1)-P(u0)).length>0 else .01
    band(mk,u0,u0+du,z0+t,z1-t,0,o); band(mk,u1-du,u1,z0+t,z1-t,0,o)
def box(mk,x0,x1,y0,y1,z0,z1):
    V=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]; add(mk,V,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
def lathe(mk,prof,seg=20,c=(0,0),a0=0,a1=360):
    V=[];F=[];n=len(prof); full=a1-a0>=360; S=seg if full else seg+1
    for k in range(S):
        a=math.radians(a0+(a1-a0)*k/seg)
        for (r,z) in prof: V.append((c[0]+r*math.cos(a),c[1]+r*math.sin(a),z))
    for k in range(seg):
        k2=(k+1)%S if full else k+1
        for i in range(n-1): F.append((k*n+i,k2*n+i,k2*n+i+1,k*n+i+1))
    add(mk,V,F,True)
def tube(mk,pts,r,m=6):
    V=[];F=[];n=len(pts)
    for k,p in enumerate(pts):
        a=Vector(pts[max(k-1,0)]); b=Vector(pts[min(k+1,n-1)]); t=(b-a).normalized(); up=Vector((0,0,1)) if abs(t.z)<.9 else Vector((0,1,0)); u=t.cross(up).normalized(); v=t.cross(u).normalized()
        for j in range(m): an=2*math.pi*j/m; V.append(Vector(p)+u*r*math.cos(an)+v*r*math.sin(an))
    for k in range(n-1):
        for j in range(m): a=k*m+j; b=k*m+(j+1)%m; F.append((a,b,b+m,a+m))
    add(mk,V,F,True)
UF=1+math.acos(.87/A)/math.pi                # front posts sit at x = -/+0.87 on the curve
UPOST=[UF,3-UF]; UCORN=[1,2]
# ---- brass kick plate, lower panelled body, mouldings ----
band('brass',0,3,0,ZK,0,.03,caps=(0,1)); band('wood',0,3,ZK,ZC,0,0,caps=(0,0)); band('wood_dk',0,3,ZK,ZK+.06,0,.035); band('wood_dk',0,3,ZC-.07,ZC,0,.04)
PZ0,PZ1=ZK+.13,ZC-.14
bead('wood_dk',UPOST[0]+.045,UPOST[1]-.045,PZ0,PZ1)                        # big centre panel
bead('wood_dk',1.05,UPOST[0]-.045,PZ0,PZ1); bead('wood_dk',UPOST[1]+.045,1.95,PZ0,PZ1)   # curved side panels
bead('wood_dk',.1,.9,PZ0,PZ1); bead('wood_dk',2.1,2.9,PZ0,PZ1)             # rear straight parts, lower
for u in UPOST+UCORN+[0.02,2.98]: post('wood',u,ZK,ZG1,.085,-.03,.03)
# ---- counter: thin marble shelf following the curve, projecting outside and forming the desk inside ----
band('marble',.97,2.03,ZC,ZC+.05,-.38,.11,inner=True)
# ---- rear straight walls above the counter: wood, one tall panel each side ----
band('wood',0,1,ZC,ZG1,0,0,caps=(0,0)); band('wood',2,3,ZC,ZG1,0,0,caps=(0,0)); bead('wood_dk',.1,.9,ZC+.12,ZG1-.1); bead('wood_dk',2.1,2.9,ZC+.12,ZG1-.1)
# ---- frieze + cornice + flat deck ----
band('wood',0,3,ZG1,ZT,0,0,caps=(0,0)); band('wood_dk',0,3,ZG1,ZG1+.06,0,.04); band('wood_dk',0,3,ZF-.03,ZF+.04,0,.05); band('wood',0,3,ZF+.04,ZT,0,.11); band('wood_dk',0,3,ZT,ZR,0,.085)
U=us(0,3); V=[tuple(P(u,.085)+Vector((0,0,ZR))) for u in U]; add('wood',V,[tuple(range(len(V)))])
# ---- roof: shallow barrel running front-to-back, its front end leaning back (as in the side views) ----
RW=140*K; RY0=YB+.07; RYF=-1.157*0+ (YM-B)+ (182-157)*K; RLEAN=33*K; n=28
PR=[(RW*(-1+2*k/n), RISE*(1-(abs(-1+2*k/n))**2.1)**(1/1.8)) for k in range(n+1)]
V=[];F=[]
for (x,h) in PR: V+=[(x,RY0,ZR+h),(x,RYF+RLEAN*(h/RISE),ZR+h)]
for k in range(n): i=k*2; F.append((i,i+1,i+3,i+2))
add('wood',V,F,True)
V=[(x,RY0,ZR+h) for (x,h) in PR]; add('wood',V,[tuple(range(len(V)))])                                   # flat back gable
V=[(x,RYF+RLEAN*(h/RISE),ZR+h) for (x,h) in PR]; add('wood_dk',V,[tuple(range(len(V)-1,-1,-1))])         # leaning front face
for (x,h) in (PR[0],PR[-1]): pass
tube('wood_dk',[(x,RYF+RLEAN*(h/RISE)-.01,ZR+h+.012) for (x,h) in PR],.022,6); tube('wood_dk',[(x,RY0,ZR+h+.012) for (x,h) in PR],.022,6)
# ---- back: one plain face (hidden against the wall) ----
add('wood',[(-A-.085,YB,0),(A+.085,YB,0),(A+.085,YB,ZR),(-A-.085,YB,ZR)],[(3,2,1,0)])
# ---- interior: cream walls with simple panel beads, floor, ceiling, dome lamp ----
band('cream',0,3,0,ZG1,-.045,-.045,caps=(0,0),outer=False,inner=True) if False else None
U=us(0,1)+us(2,3)
for (u0,u1) in ((0,1),(2,3)):
    a=P(u0,-.05); b=P(u1,-.05); add('cream',[(a.x,a.y,0),(b.x,b.y,0),(b.x,b.y,ZG1),(a.x,a.y,ZG1)],[(0,1,2,3)] if u0==0 else [(3,2,1,0)])
Uc=us(1,2); V=[];F=[]
for u in Uc: p=P(u,-.05); V+=[(p.x,p.y,0),(p.x,p.y,ZC)]
for i in range(len(Uc)-1): k=i*2; F.append((k,k+2,k+3,k+1))
add('cream',V,F,True)
add('cream',[(-A+.05,YB-.03,0),(A-.05,YB-.03,0),(A-.05,YB-.03,ZG1),(-A+.05,YB-.03,ZG1)],[(0,1,2,3)])
for k in range(5):                                                                                           # panelled back wall (cream on cream)
    x0=-A+.14+k*((2*A-.28)/5); x1=x0+(2*A-.28)/5-.1
    for (a0,a1,c0,c1) in ((x0,x1,.5,.53),(x0,x1,ZG1-.2,ZG1-.17),(x0,x0+.03,.5,ZG1-.17),(x1-.03,x1,.5,ZG1-.17)): box('cream_dk',a0,a1,YB-.045,YB-.03,c0,c1)
Uf=us(0,3); V=[tuple(P(u,-.04)+Vector((0,0,.004))) for u in Uf]; add('floor',V,[tuple(range(len(V)))])
V=[tuple(P(u,-.04)+Vector((0,0,ZG1+.001))) for u in Uf]; add('cream',V,[tuple(range(len(V)-1,-1,-1))])
lathe('lamp',[(.0,ZG1-.11),(.07,ZG1-.1),(.12,ZG1-.06),(.14,ZG1-.01)],20,(0,.1)); lathe('brass',[(.14,ZG1-.012),(.155,ZG1-.012),(.155,ZG1)],20,(0,.1))
# ---- glass: one curved sheet round the whole front, with two arched ticket openings; brass hoops frame them ----
N=96; Ug=[1+i/N for i in range(N+1)]; S=[0]
for i in range(1,N+1): S.append(S[-1]+(P(Ug[i])-P(Ug[i-1])).length)
def u_at(s):
    for i in range(1,N+1):
        if s<=S[i]: return Ug[i-1]+(Ug[i]-Ug[i-1])*(s-S[i-1])/(S[i]-S[i-1])
    return 2
def s_of_x(x):
    for i in range(N+1):
        if P(Ug[i]).x>=x: return S[i]
    return S[-1]
HW=22*K; HS=ZC+.05; HZ=HS+ (60*K-HW)                                        # opening half-width .21, straight part, then a round head
SC=[s_of_x(-.45),s_of_x(.45)]
def in_hole(s,z):
    for sc in SC:
        d=abs(s-sc)
        if d<HW and z<HZ: return True
        if math.hypot(d,z-HZ)<HW: return True
    return False
NZ=24; ZS=[ZG0+(ZG1-ZG0)*j/NZ for j in range(NZ+1)]; V=[];F=[]
for i in range(N+1):
    p=P(Ug[i],-.012)
    for z in ZS: V.append((p.x,p.y,z))
for i in range(N):
    for j in range(NZ):
        if in_hole((S[i]+S[i+1])/2,(ZS[j]+ZS[j+1])/2): continue
        a=i*(NZ+1)+j; b=a+NZ+1; F.append((a,b,b+1,a+1))
add('glass',V,F,True)
for sc in SC:
    pts=[]
    for (ds,z) in [(-HW,HS),(-HW,HZ)]+[(-HW*math.cos(math.radians(t)),HZ+HW*math.sin(math.radians(t))) for t in range(15,166,15)]+[(HW,HZ),(HW,HS)]:
        p=P(u_at(sc+ds),-.012); pts.append((p.x,p.y,z))
    tube('brass',pts,.02,6)
band('wood_dk',1,2,ZG0-.01,ZG0+.03,-.03,.03)                                 # sill bead under the glass
# ---- props: cash register by the left opening, one pink + mint ticket-roll set in the middle, staff stool ----
def at(x,y,z,fn):
    fn(x,y,z)
p=P(u_at(SC[0]),-.24); rx,ry=p.x,p.y; ang=math.atan2(-(ry-YM),-(rx))*0  
box('brass',rx-.17,rx+.17,ry-.12,ry+.14,ZC+.05,ZC+.2); box('dark',rx-.15,rx+.15,ry-.13,ry-.1,ZC+.07,ZC+.18)
V=[];F=[];m=10
for k in range(m+1): a=math.pi*k/m; V+=[(rx-.17,ry+.14-.13+.13*math.cos(a)*-1*-1*0+ (.01+.12*math.cos(a)),ZC+.2+.13*math.sin(a)),(rx+.17,ry+.01+.12*math.cos(a),ZC+.2+.13*math.sin(a))]
for k in range(m): i=k*2; F.append((i,i+2,i+3,i+1))
add('brass',V,F,True)
for r_ in range(3):
    for c_ in range(5): box('cream',rx-.13+c_*.056,rx-.095+c_*.056,ry-.145-r_*.012,ry-.13,ZC+.09+r_*.03,ZC+.105+r_*.03)
tube('brass',[(rx+.17,ry,ZC+.16),(rx+.23,ry,ZC+.16),(rx+.23,ry-.06,ZC+.2)],.01,6)
tx,ty=0,(YM-B)+.22; box('wood_dk',tx-.11,tx+.11,ty-.05,ty+.05,ZC+.05,ZC+.075)
for (ox,mk) in ((-.05,'pink'),(.05,'mint')):
    V=[];F=[];m=14
    for k in range(m): a=2*math.pi*k/m; V+=[(tx+ox-.03,ty+.05*math.cos(a),ZC+.125+.05*math.sin(a)),(tx+ox+.03,ty+.05*math.cos(a),ZC+.125+.05*math.sin(a))]
    for k in range(m): i=k*2; j=((k+1)%m)*2; F.append((i,j,j+1,i+1))
    add(mk,V,F,True); add(mk,[V[i] for i in range(0,2*m,2)],[tuple(range(m))]); add(mk,[V[i] for i in range(1,2*m,2)],[tuple(range(m-1,-1,-1))])
sx,sy=0,.3; lathe('wood',[(0,.66),(.19,.66),(.2,.68),(.19,.7),(0,.705)],18,(sx,sy)); lathe('wood_dk',[(.15,.3),(.165,.3),(.165,.32),(.15,.32)],14,(sx,sy))
for k in range(4): a=math.pi/4+k*math.pi/2; tube('wood',[(sx+.12*math.cos(a),sy+.12*math.sin(a),.66),(sx+.19*math.cos(a),sy+.19*math.sin(a),.0)],.02,5)
# ---- build objects ----
def build(name,keys):
    V=[];F=[];MI=[];SMO=[];mats=[]
    for mk in keys:
        v,fc,sm=BUF[mk]; o=len(V); V.extend(v); F.extend([tuple(i+o for i in f) for f in fc]); MI.extend([len(mats)]*len(fc)); SMO.extend(sm); mats.append(MT[mk])
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F); me.update()
    for m in mats: me.materials.append(m)
    for p,mi,sm in zip(me.polygons,MI,SMO): p.material_index=mi; p.use_smooth=sm
    o=bpy.data.objects.new(name,me); scn.collection.objects.link(o); return o
glass=build('booth_glass',['glass']); body=build('billetterie_body',[k for k in BUF if k!='glass'])
# lettering: antique-brass serif, each letter set on the curved frieze
font=bpy.data.fonts.load('/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'); txt='BILLETTERIE'; SIZE=.26; widths=[]; objs=[]
for ch in txt:
    bpy.ops.object.text_add(); t=bpy.context.active_object; t.data.body=ch; t.data.font=font; t.data.size=SIZE; t.data.extrude=.012; t.data.align_x='CENTER'; t.data.resolution_u=3
    bpy.ops.object.convert(target='MESH'); t=bpy.context.active_object; widths.append(max(t.dimensions.x,.03)); objs.append(t)
gap=.05; total=sum(widths)+gap*(len(txt)-1); s0=S[N//2]-total/2; zt=(ZG1+.06+ZF-.03)/2-SIZE*.34
for ch,wd,t in zip(txt,widths,objs):
    sc=s0+wd/2; s0+=wd+gap; u=u_at(sc); c=P(u,.004); tg=(P(u+1e-3)-P(u-1e-3)).normalized(); nr=Vector((tg.y,-tg.x,0)); 
    if nr.y>0: nr=-nr
    M=Matrix(((tg.x,0,-nr.x*-1*-1,c.x),(tg.y,0,-nr.y*-1*-1,c.y),(0,1,0,zt),(0,0,0,1)))   # local x -> tangent, local y -> up, local z -> outward
    M=Matrix(((tg.x,0,nr.x,c.x),(tg.y,0,nr.y,c.y),(0,1,0,zt),(0,0,0,1))); t.matrix_world=M; t.data.materials.append(MT['brass'])
bpy.ops.object.select_all(action='DESELECT')
for t in objs: t.select_set(True)
body.select_set(True); bpy.context.view_layer.objects.active=body; bpy.ops.object.join()
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
if not body.data.uv_layers: body.data.uv_layers.new(name='UVMap')
wood_idx=[i for i,m in enumerate(body.data.materials) if m.name.startswith('walnut')]
tex_idx=[i for i,m in enumerate(body.data.materials) if m.name.startswith(('walnut','counter_marble','interior_cream'))]
bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); bpy.context.view_layer.objects.active=body
for p in body.data.polygons: p.select=(p.material_index in tex_idx)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.uv.cube_project(cube_size=1.0,correct_aspect=False,clip_to_bounds=False,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
uvl=body.data.uv_layers.active.data
for p in body.data.polygons:
    if p.material_index in wood_idx:
        horiz=abs(p.normal.z)>.7
        for li in p.loop_indices:
            u,v=uvl[li].uv
            if horiz: uvl[li].uv=(v/.6,u/1.2)        # tops: grain runs across the width
            else: uvl[li].uv=(u/.6,v/1.2)
# glass: box-projected UVs (1 picture per 1.2 m) for the reflection streaks
bpy.ops.object.select_all(action='DESELECT'); glass.select_set(True); bpy.context.view_layer.objects.active=glass
if not glass.data.uv_layers: glass.data.uv_layers.new(name='UVMap')
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.cube_project(cube_size=1.2,correct_aspect=False,clip_to_bounds=False,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
bb=[body.matrix_world@Vector(c) for c in body.bound_box]; xs=[v.x for v in bb]; ys=[v.y for v in bb]; zs=[v.z for v in bb]
print('REPORT body',tris(body),'glass',tris(glass),'total',tris(body)+tris(glass),'mats',len(body.data.materials),'W %.3f D %.3f H %.3f zmin %.3f'%(max(xs)-min(xs),max(ys)-min(ys),max(zs)-min(zs),min(zs)))
print('DIMS counter %.2f glass %.2f-%.2f frieze_top %.2f inner_w %.2f inner_d %.2f'%(ZC+.05,ZG0,ZG1,ZT,2*A-.1,YB-(YM-B)-.1))

def flatten_for_export():
    """glTF cannot carry Blender's procedural wood grain: replace it by the grain's mid colour so the file is brown (not white) before baking. Returns what to re-link."""
    saved=[]
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        b=m.node_tree.nodes.get('Principled BSDF')
        if not b: continue
        inp=b.inputs['Base Color']
        if inp.is_linked:
            l=inp.links[0]; src=l.from_socket; node=l.from_node; col=None
            if node.type=='VALTORGB':
                e=node.color_ramp.elements; col=[(e[0].color[i]+e[len(e)-1].color[i])/2 for i in range(3)]+[1.0]
            if col:
                m.node_tree.links.remove(l); inp.default_value=col; saved.append((m,src,inp))
    return saved
_sv=flatten_for_export()
bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); glass.select_set(True); bpy.ops.export_scene.gltf(filepath='/tmp/booth2/billetterie_v2.glb',export_format='GLB',use_selection=True,export_apply=True,export_yup=True,export_image_format='JPEG',export_jpeg_quality=85); print('GLB',os.path.getsize('/tmp/booth2/billetterie_v2.glb'))
for (m_,src_,inp_) in _sv: m_.node_tree.links.new(src_,inp_)
if os.environ.get('NORENDER'): raise SystemExit(0)
# ---- previews: front, left side, back ----
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,0)); g=bpy.context.active_object; g.data.materials.append(flat('ground','#f1ecdf',.95))
w=bpy.data.worlds.new('w'); scn.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs['Color'].default_value=rgb('#f1ecdf'); bg.inputs['Strength'].default_value=.9
def area(loc,tgt,size,power,col):
    d=bpy.data.lights.new('a','AREA'); d.size=size; d.energy=power; d.color=col; o=bpy.data.objects.new('a',d); scn.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((-4,-7,6),(0,0,1.5),6,900,(1,.96,.9)); area((6,-3,3),(0,0,1.5),7,300,(1,.97,.94)); area((-7,2,4),(0,0,1.5),6,420,(1,.97,.94)); area((2,7,5),(0,0,1.5),6,500,(1,.97,.94))
pl=bpy.data.lights.new('in','POINT'); pl.energy=16; pl.color=(1,.9,.72); po=bpy.data.objects.new('in',pl); scn.collection.objects.link(po); po.location=(0,.1,ZG1-.25)
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; co=bpy.data.objects.new('c',cam); scn.collection.objects.link(co); scn.camera=co
scn.render.engine='CYCLES'; scn.cycles.device='CPU'; scn.cycles.samples=int(os.environ.get('S','40')); scn.cycles.use_denoising=True; scn.view_settings.view_transform='Standard'; scn.view_settings.exposure=-.2
for name,loc in (('front',(0,-14,1.9)),('left',(14,0,1.9)),('back',(0,14,1.9))):
    co.location=loc; co.rotation_euler=(Vector((0,0,1.62))-Vector(loc)).to_track_quat('-Z','Y').to_euler(); cam.ortho_scale=3.9; scn.render.resolution_x,scn.render.resolution_y=(820,860); scn.render.filepath='/tmp/booth2/'+name+'.png'; bpy.ops.render.render(write_still=True)
