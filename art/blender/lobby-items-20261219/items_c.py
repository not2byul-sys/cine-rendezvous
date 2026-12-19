import os,sys,random; exec(open('/tmp/items/lib.py').read())
ITEM=os.environ['ITEM']
def grid_surface(nu,nv,fn,mat,name='surf',closed_u=False):
    V=[fn(i/nu,j/nv) for i in range(nu+(0 if closed_u else 1)) for j in range(nv+1)]; F=[]; m=nv+1; cnt=nu+(0 if closed_u else 1)
    for i in range(nu):
        i2=(i+1)%cnt if closed_u else i+1
        for j in range(nv): F.append((i*m+j,i2*m+j,i2*m+j+1,i*m+j+1))
    return mesh_from([tuple(v) for v in V],F,mat,0,name)
if ITEM=='chesterfield':
    LE=flat('leather_c','#7d4022',.62); LD=flat('leather_cd','#55290f',.6)
    nt=LE.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']; tc=N.new('ShaderNodeTexCoord')
    n1=N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=5; n1.inputs['Detail'].default_value=6; L.new(tc.outputs['Object'],n1.inputs['Vector'])
    cr=N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.3; cr.color_ramp.elements[0].color=rgb('#6a341a'); cr.color_ramp.elements[1].position=.75; cr.color_ramp.elements[1].color=rgb('#8a4a28'); L.new(n1.outputs['Fac'],cr.inputs['Fac']); L.new(cr.outputs['Color'],b.inputs['Base Color'])
    n2=N.new('ShaderNodeTexVoronoi'); n2.inputs['Scale'].default_value=220; L.new(tc.outputs['Object'],n2.inputs['Vector']); bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.12; bp.inputs['Distance'].default_value=.002; L.new(n2.outputs['Distance'],bp.inputs['Height']); L.new(bp.outputs['Normal'],b.inputs['Normal'])
    W,D=2.2,.92; hx,hy=W/2,D/2; AW=.25; SH=.42; TOP=.72; RR=.135; ZR=TOP-RR
    # carcass: arms + back slabs (plain leather outside), base rail, rolls
    box(-hx+.01,hx-.01,-hy+.02,hy-.02,.09,.29,LE,.015)
    for sx in (-1,1):
        x0,x1=sorted((sx*hx,sx*(hx-AW))); box(x0,x1,-hy,hy,.09,ZR,LE,.07,5)
        cyl(RR-.004,D-.02,(sx*(hx-AW/2),0,ZR),(math.radians(90),0,0),LE,0,32)
        # scroll front of the arm: face disc + raised nail-head ring
        sphere(RR-.006,(sx*(hx-AW/2),-hy+.012,ZR),LE,(1,.42,1),28); torus(RR-.012,.007,(sx*(hx-AW/2),-hy-.004,ZR),(math.radians(90),0,0),LD,36)
        for q in (-1,1): box(sx*(hx-AW/2)+q*(AW/2-.02)-.006,sx*(hx-AW/2)+q*(AW/2-.02)+.006,-hy-.006,-hy+.004,.12,ZR-.02,LD,.002)
    box(-hx+AW,hx-AW,hy-AW,hy,.09,ZR,LE,.025); cyl(RR-.004,W-AW,(0,hy-AW/2,ZR),(0,math.radians(90),0),LE,0,32)
    for sx in (-1,1): sphere(RR+.034,(sx*(hx-AW/2),hy-AW/2,ZR),LE,(1,1,1),28)
    # three seat cushions, slightly domed
    cw=(W-2*AW-.02)/3
    for k in range(3):
        a=-hx+AW+.01+k*cw; x0,x1=a+.005,a+cw-.005; y0,y1=-hy+.0,hy-AW-.005
        def cush(u,v,x0=x0,x1=x1,y0=y0,y1=y1):
            e=lambda t:min(1,(.5-abs(t-.5))/.09); r=(e(u)*e(v))**.35; return (x0+(x1-x0)*u,y0+(y1-y0)*v,.34+.11*r+.012*math.sin(math.pi*u)*math.sin(math.pi*v))
        grid_surface(22,22,cush,LE,'cushion'); box(x0+.004,x1-.004,y0+.004,y1-.004,.28,.36,LE,.01)
    # diamond-buttoned upholstery: one height field wrapped over the inner face and the roll
    du,dv=.22,.16; AMP=.02
    PV=[(0.0,SH+.03+(ZR-SH-.03)*i/8) for i in range(9)]+[(RR*(1-math.cos(math.radians(t))),ZR+RR*math.sin(math.radians(t))) for t in range(8,169,8)]
    LS=[0]
    for i in range(1,len(PV)): LS.append(LS[-1]+math.hypot(PV[i][0]-PV[i-1][0],PV[i][1]-PV[i-1][1]))
    NRM=[(1,0) if i<9 else (math.cos(math.radians((i-8)*8)),math.sin(math.radians((i-8)*8))) for i in range(len(PV))]
    def interp(L):
        for i in range(1,len(LS)):
            if L<=LS[i]:
                f=(L-LS[i-1])/(LS[i]-LS[i-1]); return (PV[i-1][0]+(PV[i][0]-PV[i-1][0])*f, PV[i-1][1]+(PV[i][1]-PV[i-1][1])*f, NRM[i-1][0]+(NRM[i][0]-NRM[i-1][0])*f, NRM[i-1][1]+(NRM[i][1]-NRM[i-1][1])*f)
        return (PV[-1][0],PV[-1][1],NRM[-1][0],NRM[-1][1])
    def panel(origin,U,OUT,length):
        O=Vector(origin); U=Vector(U); OUT=Vector(OUT); UP=Vector((0,0,1)); tot=LS[-1]; nu=int(length/.012); nv=int(tot/.012); off=(length%du)/2
        def fn(a,b):
            uu=length*a; L=tot*b; back,z,nx,nz=interp(L); p_=(uu-off)/du; q_=L/dv; s_=p_+q_; t_=p_-q_
            ds=abs(s_-round(s_)); dt=abs(t_-round(t_)); cs=math.exp(-(ds/.11)**2); ct=math.exp(-(dt/.11)**2)
            h=AMP*(abs(math.sin(math.pi*s_))*abs(math.sin(math.pi*t_)))**.8-.022*cs*ct
            edge=min(1,uu/.05,(length-uu)/.05,L/.03,(tot-L)/.03); h*=max(0,edge)**.5
            n=(OUT*nx+UP*nz).normalized(); return O+U*uu-OUT*back+UP*z+n*(h+.004)
        grid_surface(nu,nv,fn,LE,'tuft')
        k0=int(-off/du)-1
        for i in range(k0,int(length/du)+3):
            for j in range(0,int(tot/dv)+2):
                for (ps,qs) in ((i,j),(i+.5,j+.5)):
                    uu=ps*du+off; L=qs*dv
                    if .06<uu<length-.06 and .04<L<tot-.04:
                        back,z,nx,nz=interp(L); n=(OUT*nx+UP*nz).normalized(); p=O+U*uu-OUT*back+UP*z+n*(-.012); sphere(.017,tuple(p),LD,(1,1,1),10)
    panel((-hx+AW,hy-AW,0),(1,0,0),(0,-1,0),W-2*AW)
    for sx in (-1,1): panel((sx*(hx-AW),-hy+.03,0) if sx<0 else (sx*(hx-AW),hy-AW,0),(0,1,0) if sx<0 else (0,-1,0),(-sx,0,0),D-AW-.03)
    for sx in (-1,1):
        for sy in (-1,1): lathe([(0,0),(.03,0),(.045,.025),(.04,.06),(.03,.09),(0,.09)],M['wdk'],16,loc=(sx*(hx-.09),sy*(hy-.09),0))
    render('chesterfield',3.5,.36,az=38,el=38,res=(1000,650))
elif ITEM=='borne':
    VE=flat('velvet_c','#640d19',1.0); VD=flat('velvet_cd','#3a070e',1.0)
    lathe([(0,.004),(2.06,.004),(2.06,.012),(0,.012)],flat('rug_c','#d5cab6',.95),80); lathe([(2.06,.004),(2.2,.004),(2.2,.012),(2.06,.012)],flat('rugb_c','#b88f73',.95),80)
    lathe([(0,.07),(.93,.07),(.95,.09),(.95,.17),(0,.17)],M['walnut'],64)
    for k in range(8): a=math.radians(45*k+22.5); lathe([(0,0),(.03,0),(.04,.03),(.03,.07),(0,.07)],M['brass'],12,loc=(.88*math.cos(a),.88*math.sin(a),0))
    lathe([(.42,.17),(.955,.17),(.955,.4),(.42,.42)],VD,64)
    N=8; g=.9
    for k in range(N):
        a0=k*360/N+g/2; a1=(k+1)*360/N-g/2
        lathe([(.40,.17),(.95,.17),(.985,.21),(.995,.36),(.975,.43),(.92,.465),(.47,.465),(.43,.45)],VE,12,a0,a1)
    # centre back: fluted (vertical pleats), tapering, with a brass dome and finial
    PR=[(.45,.44),(.44,.55),(.41,.68),(.36,.8),(.30,.9),(.25,.97)]; NF=20
    def flute(a,b):
        th=2*math.pi*a; t=b*(len(PR)-1); i=min(int(t),len(PR)-2); f=t-i; r=PR[i][0]+(PR[i+1][0]-PR[i][0])*f; z=PR[i][1]+(PR[i+1][1]-PR[i][1])*f
        r*=1+.04*abs(math.cos(NF*th/2))**.6-.02; return (r*math.cos(th),r*math.sin(th),z)
    grid_surface(NF*8,12,flute,VE,'back',closed_u=True)
    lathe([(0,.955),(.26,.955),(.265,.97),(.25,.985),(.18,1.01),(.09,1.025),(0,1.03)],M['gold'],40)
    lathe([(0,1.02),(.05,1.02),(.06,1.035),(.035,1.055),(.03,1.07),(.065,1.11),(.075,1.14),(.05,1.18),(.02,1.195),(.016,1.22),(.03,1.24),(.02,1.265),(0,1.275)],M['brass'],28)
    render('borne',5.6,.3,az=20,el=31,res=(1100,580))

elif ITEM=='cafe':
    # measured from the reference: front run 3.4 m, left run 2.7 m, body+top .97 m, big rounded near corner (r .6), run depth .75
    WR=wood('wood_r','#6d3218','#93502c','Z',.4); WRd=wood('wood_rd','#5a2812','#7c4022','Z',.4); ST=flat('stone_c','#a8978a',.4); GD=flat('gold_c','#c9a04e',.35,1); SL=flat('steel_c','#b9b7b3',.3,.35)
    LX,LY=3.4,2.7; x0,y0=-LX/2,-LY/2; x1,y1=LX/2,LY/2; RD=.75; RC=.6; H=.93
    def body(xa,xb,ya,yb):
        box(xa,xb,ya,yb,0,.09,GD,.006); box(xa+.012,xb-.012,ya+.012,yb-.012,.09,H-.09,WR,.003)
        for i,(e,z) in enumerate(((.0,H-.09),(.012,H-.06),(.024,H-.03))): box(xa-e,xb+e,ya-e,yb+e,z,z+.03,GD,.006)
        box(xa-.035,xb+.035,ya-.035,yb+.035,H,H+.035,ST,.008)
    GX0,GX1=x0+RC+.1,x0+RC+1.4
    body(x0+RC,GX0,y0,y0+RD); body(GX1,x1,y0,y0+RD)   # front run, left open where the glass case sits
    box(GX0,GX1,y0,y0+RD,0,.09,GD,.006); box(GX0,GX1,y0+.012,y0+RD-.012,.09,.4,WR,.003); box(GX0,GX1,y0+RD-.05,y0+RD-.012,.4,H,WRd,0)
    body(x0,x0+RD,y0+RC,y1)            # left run
    body(x0+RD,x0+RD+1.9,y1-RD,y1)     # back run (machines)
    cx,cy=x0+RC,y0+RC                   # round corner: quarter turn, with matching plinth / band / top
    for (prof,mat) in (([(0,0),(RC,0),(RC,.09),(0,.09)],GD),([(0,.09),(RC-.012,.09),(RC-.012,H-.09),(0,H-.09)],WR),([(0,H-.09),(RC,H-.09),(RC,H-.06),(RC+.012,H-.06),(RC+.012,H-.03),(RC+.024,H-.03),(RC+.024,H),(0,H)],GD),([(0,H),(RC+.035,H),(RC+.035,H+.035),(0,H+.035)],ST)):
        lathe(prof,mat,24,180,270,loc=(cx,cy,0))
    box(cx,x0+RD,cy,y0+RD,0,H+.035,WR,0) if False else None
    box(x0+RC-.02,x0+RD+.0,y0+RC-.02,y0+RD,H,H+.035,ST,0); box(x0+RC-.02,x0+RD,y0+RC-.02,y0+RD,.09,H,WRd,0)
    def bead(u0,u1,z0,z1,plane,c,t=.02):
        for (a0,a1,c0,c1) in ((u0,u1,z0,z0+t),(u0,u1,z1-t,z1),(u0,u0+t,z0,z1),(u1-t,u1,z0,z1)):
            if plane=='y': box(a0,a1,c-.012,c+.003,c0,c1,WRd,.005)
            else: box(c-.012,c+.003,a0,a1,c0,c1,WRd,.005)
        if plane=='y': box(u0+.06,u1-.06,c-.006,c+.003,z0+.06,z1-.06,WRd,.004)
        else: box(c-.006,c+.003,u0+.06,u1-.06,z0+.06,z1-.06,WRd,.004)
    PZ0,PZ1=.17,H-.15
    for k in range(2): a=y0+RC+.1+k*1.0; bead(a,a+.9,PZ0,PZ1,'x',x0+.012)                       # two panels on the left run
    for (r_,z_) in ((RC-.006,PZ0),(RC-.006,PZ1-.02)): lathe([(r_,z_),(r_+.012,z_),(r_+.012,z_+.02),(r_,z_+.02)],WRd,20,188,262,loc=(cx,cy,0))
    # glass pastry case set into the front run right after the corner, then two panels
    gx0,gx1=GX0+.012,GX1-.012; gz0,gz1=.42,1.42; gy0,gy1=y0+.0,y0+RD-.06
    bead(gx0+.04,gx1-.04,PZ0,gz0-.06,'y',y0+.012)
    pw=(x1-GX1-.24)/2
    for k in range(2): a=GX1+.08+k*(pw+.08); bead(a,a+pw,PZ0,PZ1,'y',y0+.012)
    box(x1-.006,x1+.003,y0+.1,y0+RD-.1,PZ0,PZ0+.02,WRd,.005); box(x1-.006,x1+.003,y0+.1,y0+RD-.1,PZ1-.02,PZ1,WRd,.005); box(x1-.006,x1+.003,y0+.1,y0+.12,PZ0,PZ1,WRd,.005); box(x1-.006,x1+.003,y0+RD-.12,y0+RD-.1,PZ0,PZ1,WRd,.005)
    FR=flat('frame_c','#4a4640',.4,.5)
    for (x,y) in ((gx0,gy0),(gx1,gy0),(gx0,gy1),(gx1,gy1)): box(x-.012,x+.012,y-.012,y+.012,gz0,gz1,FR,.002)
    for z in (gz0,gz1):
        for (a0,a1,b0,b1) in ((gx0,gx1,gy0-.012,gy0+.012),(gx0,gx1,gy1-.012,gy1+.012),(gx0-.012,gx0+.012,gy0,gy1),(gx1-.012,gx1+.012,gy0,gy1)): box(a0,a1,b0,b1,z-.012,z+.012,FR,.002)
    box(gx0,gx1,gy0-.003,gy0+.003,gz0,gz1,M['glass'],0); box(gx0-.003,gx0+.003,gy0,gy1,gz0,gz1,M['glass'],0); box(gx1-.003,gx1+.003,gy0,gy1,gz0,gz1,M['glass'],0); box(gx0,gx1,gy0,gy1,gz1-.003,gz1+.003,M['glass'],0)
    box(gx0,gx1,gy0+.02,gy1,gz0-.02,gz0,GD,0)
    for k in range(3):
        z=gz0+.03+k*.32; box(gx0+.03,gx1-.03,gy0+.04,gy1-.04,z,z+.012,M['white'],.002)
        for i in range(4):
            px=gx0+.2+i*.29; py=gy0+.22+(i%2)*.24
            cyl(.13,.012,(px,py,z+.02),(0,0,0),M['white'],0,24); kind=(i+k)%3
            if kind==0: cyl(.12,.03,(px,py,z+.04),(0,0,0),M['pastry'],.008,24); cyl(.09,.012,(px,py,z+.058),(0,0,0),M['pastry2'],0,20)
            elif kind==1:
                for q in range(3): sphere(.055,(px-.07+q*.07,py,z+.05),M['pastry2'],(1.3,.9,.6),10)
            else: torus(.07,.03,(px,py,z+.05),(0,0,0),M['pastry'],20)
    TZ=H+.035
    cyl(.1,.012,(gx0+.3,y0+.35,gz1+.008),(0,0,0),M['white'],0,24); sphere(.07,(gx0+.3,y0+.35,gz1+.05),M['pastry2'],(1.2,1.2,.7),14)       # bun on the case
    # espresso machine + grinder on the back run
    mx,my=x0+RD+.75,y1-RD/2
    box(mx-.42,mx+.42,my-.26,my+.26,TZ,TZ+.07,FR,.006); box(mx-.42,mx+.42,my-.06,my+.26,TZ+.07,TZ+.5,SL,.012); box(mx-.42,mx+.42,my-.26,my+.26,TZ+.4,TZ+.5,SL,.012)
    box(mx-.4,mx+.4,my-.262,my-.255,TZ+.41,TZ+.47,FR,.002)
    for i in range(9): cyl(.012,.006,(mx-.32+i*.08,my-.266,TZ+.44),(math.radians(90),0,0),M['white'],0,10)
    for gxx in (-.2,.2):
        cyl(.05,.07,(mx+gxx,my-.16,TZ+.36),(0,0,0),FR,0,20); tube_path([(mx+gxx,my-.18,TZ+.33),(mx+gxx+.04,my-.36,TZ+.3)],.014,M['black'],6); cyl(.035,.03,(mx+gxx,my-.18,TZ+.31),(0,0,0),SL,0,16)
    box(mx-.4,mx+.4,my-.25,my-.07,TZ+.07,TZ+.085,FR,.002)
    for i in range(6):
        for j in range(3): cyl(.04,.06,(mx-.33+i*.13,my-.12+j*.13,TZ+.53),(0,0,0),M['white'],.004,16,.03)
    gxx,gyy=mx+.62,my
    box(gxx-.1,gxx+.1,gyy-.13,gyy+.13,TZ,TZ+.34,flat('grind','#3a2418',.5),.012); cyl(.075,.12,(gxx,gyy,TZ+.4),(0,0,0),flat('grind2','#3a2418',.5),0,20)
    lathe([(.07,TZ+.46),(.115,TZ+.64),(.115,TZ+.66),(0,TZ+.66)],M['glass'],20,loc=(gxx,gyy,0)); lathe([(0,TZ+.46),(.06,TZ+.46),(.1,TZ+.58),(0,TZ+.58)],M['choc'],16,loc=(gxx,gyy,0)); cyl(.12,.02,(gxx,gyy,TZ+.67),(0,0,0),M['black'],0,20)
    # POS on the far end of the left run, canisters beside it
    px,py=x0+.36,y1-.45
    box(px-.09,px+.09,py-.09,py+.09,TZ,TZ+.02,M['black'],.003); tube_path([(px,py,TZ),(px+.03,py,TZ+.18)],.02,M['black'],6)
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,0)); o=bpy.context.active_object; o.scale=(.02,.36,.26); fin(o,M['black'],.006); o.rotation_euler=(0,math.radians(-15),0); o.location=(px+.02,py,TZ+.3)
    box(px-.07,px+.07,py-.42,py-.26,TZ,TZ+.05,M['black'],.008)
    for (qx,qy,r,h,mat) in ((x0+.5,y1-.12,.055,.2,flat('amber','#b07a45',.4)),(x0+.66,y1-.2,.05,.12,SL)): cyl(r,h,(qx,qy,TZ+h/2),(0,0,0),mat,.006,20); cyl(r*.7,.03,(qx,qy,TZ+h+.015),(0,0,0),mat,.004,16)
    # near the corner: cup and saucer, lidded metal jar
    cyl(.09,.01,(x0+.5,y0+.75,TZ+.005),(0,0,0),M['white'],0,24); cyl(.055,.07,(x0+.5,y0+.75,TZ+.045),(0,0,0),M['white'],.004,20,.04); cyl(.045,.006,(x0+.5,y0+.75,TZ+.078),(0,0,0),M['pastry2'],0,16)
    cyl(.075,.13,(x0+.8,y0+.45,TZ+.065),(0,0,0),SL,.006,24); lathe([(0,TZ+.13),(.08,TZ+.13),(.06,TZ+.16),(.015,TZ+.175),(.015,TZ+.19),(0,TZ+.195)],SL,20,loc=(x0+.8,y0+.45,0))
    # cake dome behind the case (on the front run, inner side)
    dx,dy,r=gx1-.25,y0+RD+.35,.2
    box(gx1-.6,gx1+.1,y0+RD-.02,y0+RD+.7,0,H,WRd,0) if False else None
    lathe([(0,gz1),(r*.5,gz1),(r*.45,gz1+.012),(.014,gz1+.02),(.014,gz1+.07),(r*1.05,gz1+.085),(r*1.05,gz1+.095),(0,gz1+.095)],M['glass'],32,loc=(gx0+.95,y0+.4,0)); zz=gz1+.095
    cyl(r*.6,.07,(gx0+.95,y0+.4,zz+.035),(0,0,0),M['pastry'],.01,24)
    lathe([(r,zz)]+[(r*math.cos(math.radians(t)),zz+r*.9*math.sin(math.radians(t))) for t in range(0,91,10)],M['glass'],32,loc=(gx0+.95,y0+.4,0)); sphere(.02,(gx0+.95,y0+.4,zz+r*.9+.015),M['glass'],(1,1,1),10)
    # right end of the front run: plate of pastries, napkin caddy
    ex=x1-.75
    cyl(.14,.012,(ex,y0+.35,TZ+.006),(0,0,0),M['white'],0,24)
    for q in range(4): sphere(.045,(ex-.06+q*.04,y0+.33+(q%2)*.05,TZ+.04),M['pastry2'],(1.3,.9,.6),10)
    box(ex+.3,ex+.56,y0+.2,y0+.42,TZ,TZ+.06,flat('caddy','#3b2a2a',.5),.01)
    for q in range(3): box(ex+.33+q*.075,ex+.39+q*.075,y0+.23,y0+.39,TZ+.06,TZ+.17,M['cream'] if q!=1 else flat('caddy2','#4a3636',.5),.006)
    # back display cabinet behind the back run: closed panelled cupboards below, three open shelves above, crown with the CAFÉ sign
    bx0,bx1=x0,x0+3.0; by0,by1=y1+.06,y1+.5; BH=2.35; CB=.98
    box(bx0,bx1,by0,by1,0,.09,GD,.006); box(bx0+.012,bx1-.012,by0+.012,by1,.09,CB,WR,.003); box(bx0-.02,bx1+.02,by0-.03,by1,CB,CB+.035,ST,.006)
    for k in range(4): a=bx0+.08+k*.72; bead(a,a+.64,.17,CB-.1,'y',by0+.024)
    box(bx0,bx1,by1-.03,by1,CB+.035,BH,WRd,0)                                                     # back board
    for x in (bx0+.02,(bx0+bx1)/2,bx1-.02): box(x-.02,x+.02,by0+.06,by1,CB+.035,BH,WR,.004)        # uprights
    SHZ=[CB+.44,CB+.84,CB+1.22]
    for z in SHZ: box(bx0,bx1,by0+.04,by1,z,z+.03,WR,.004)
    for e,(z0_,z1_) in enumerate(((BH,BH+.06),(BH+.06,BH+.12))): box(bx0-.03*(e+1),bx1+.03*(e+1),by0+.04-.03*(e+1),by1,z0_,z1_,WR if e==0 else GD,.008)
    random.seed(3); cols=['#9fc0b0','#b9c46a','#c99a3e','#b06a3a','#a8553a','#6f8f6a']
    for si,z in enumerate([CB+.035]+SHZ[:2]):
        zt=z+(.0 if si==0 else .03)
        for half in (0,1):
            xa=bx0+.1+half*1.5; kind=(si+half)%3
            for i in range(6):
                px=xa+.1+i*.21; py=by0+.26
                if kind==0:   # bottles
                    bm=flat('bb%d%d%d'%(si,half,i),cols[(i+si)%6],.25); lathe([(0,zt),(.045,zt),(.05,zt+.02),(.05,zt+.2),(.035,zt+.24),(.016,zt+.27),(.016,zt+.32),(0,zt+.32)],bm,14,loc=(px,py,0))
                elif kind==1: # glass jars with lids
                    lathe([(0,zt),(.065,zt),(.07,zt+.02),(.07,zt+.18),(.055,zt+.2),(0,zt+.2)],M['glass'],16,loc=(px,py,0)); cyl(.055,.1,(px,py,zt+.06),(0,0,0),random.choice((M['pastry'],M['choc'],M['pastry2'],M['cream'])),0,14); cyl(.06,.025,(px,py,zt+.21),(0,0,0),GD,.003,16)
                else:         # stacked cups and saucers
                    for q in range(3): cyl(.05,.05,(px,py,zt+.025+q*.055),(0,0,0),M['white'],.004,14,.036)
    bpy.ops.object.text_add(location=((bx0+bx1)/2,by0-.0,BH+.14),rotation=(math.radians(90),0,0)); t=bpy.context.active_object; t.data.body='CAFÉ'; t.data.align_x='CENTER'; t.data.size=.5; t.data.extrude=.07; t.data.offset=.012; t.data.space_character=1.22; bpy.ops.object.convert(target='MESH'); t=bpy.context.active_object; t.data.materials.append(GD); ALL.append(t)
    render('cafe',6.4,1.35,az=54,el=14,res=(1000,900))
elif ITEM=='tree':
    random.seed(11)
    G=[flat('g%d'%k,c,.9) for k,c in enumerate(['#343f17','#3f4c1d','#4b5a24','#2e3814','#566628'])]
    lathe([(0,0),(.36,0),(.38,.015),(.38,.06),(.36,.075),(0,.075)],M['walnut'],40); lathe([(.375,.02),(.385,.02),(.385,.05),(.375,.05)],M['brass'],40); lathe([(0,.075),(.045,.075),(.035,.45),(0,.45)],M['wdk'],10)
    H0,H1=.26,2.12; R0=.82
    lathe([(0,H0),(R0*.5,H0+.03),(.02,H1-.05),(0,H1)],G[0],16)
    def bough(L,rad,a,droop,z,r0=0.03):
        """a fuzzy, slightly up-curving bough: tapered ellipsoid with jittered vertices"""
        bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=7,ring_count=5,location=(0,0,0)); o=bpy.context.active_object
        for v in o.data.vertices:
            t=(v.co.z+1)/2; k=(1-t)**.6*random.uniform(.55,1.25); v.co.x*=rad*k*1.7; v.co.y*=rad*k*.75; v.co.z=(t-.0)*L; v.co.y+=.12*L*t*t
        fin(o,random.choice(G),0); d=Vector((math.cos(a)*math.cos(droop),math.sin(a)*math.cos(droop),-math.sin(droop))); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.location=tuple(d*r0+Vector((0,0,z)))
    T=26
    for t in range(T):
        f=t/(T-1); z=H0+.1+(H1-H0-.16)*f; L=R0*(1-f)**.85+.05; n=max(6,int(30-22*f))
        for k in range(n):
            a=2*math.pi*(k+.5*(t%2))/n+random.uniform(-.12,.12); dr=math.radians(random.uniform(6,22)); Lk=L*random.uniform(.78,1.06)
            bough(Lk,.07+.03*(1-f),a,dr,z)
            for da in (.3,-.3): bough(Lk*.62,.055+.02*(1-f),a+da*random.uniform(.7,1.2),dr+.08,z-.02)
    def surf(f,a,k=1.0):
        z=H0+.1+(H1-H0-.16)*f; L=(R0*(1-f)**.85+.05)*k; return (L*math.cos(math.radians(14))*math.cos(a),L*math.cos(math.radians(14))*math.sin(a),z-L*math.sin(math.radians(14))+.02)
    TIN=flat('tinsel','#d8b04a',.35,1)
    for s_ in range(2):                                         # tinsel garland in swags: thick, ragged
        Q=240
        for q in range(Q):
            f=.93-q/Q*.88+.012*math.sin(q*.21+s_); a=2*math.pi*(q/Q*3.6)+s_*math.pi+.05*math.sin(q*.13); sag=(.04+.05*abs(math.sin(q*.07+s_)))*abs(math.sin(q*.29)); x,y,z=surf(f,a,.97)
            sphere(random.uniform(.024,.04),(x+random.uniform(-.015,.015),y+random.uniform(-.015,.015),z-sag+random.uniform(-.015,.015)),TIN,(1,1,random.uniform(.6,1.1)),5)
    for i in range(66):
        f=random.uniform(.05,.9); a=random.uniform(0,2*math.pi); x,y,z=surf(f,a,.98); r=random.choice((.032,.038,.045))*(1-.25*f)
        sphere(r,(x,y,z-r),random.choice((M['red'],M['red'],M['red'],M['red'],M['gold'],M['ornw'])),(1,1,1),12); cyl(.008,.012,(x,y,z+.004),(0,0,0),M['gold'],0,6)
    for i in range(34):                                         # gold bells, larger than the baubles
        f=random.uniform(.04,.92); a=random.uniform(0,2*math.pi); x,y,z=surf(f,a,1.0); k=1-.25*f
        lathe([(0,z),(.012*k,z),(.02*k,z-.02*k),(.035*k,z-.05*k),(.04*k,z-.085*k),(.058*k,z-.105*k),(.058*k,z-.112*k),(0,z-.1*k)],M['gold'],14,loc=(x,y,0)); sphere(.014*k,(x,y,z-.115*k),M['brass'],(1,1,1),8)
    LT=flat('light','#ffd58a',.5,0,9)
    for i in range(170): f=random.uniform(.03,.95); a=random.uniform(0,2*math.pi); sphere(.011,surf(f,a,random.uniform(.8,1.0)),LT,(1,1,1),5)
    V=[];F=[]
    for k in range(10): r=.095 if k%2==0 else .038; a=math.radians(90+36*k); V+=[(r*math.cos(a),-.006,H1+.27+r*math.sin(a)),(r*math.cos(a),.006,H1+.27+r*math.sin(a))]
    V+=[(0,-.02,H1+.27),(0,.02,H1+.27)]
    for k in range(10): i=2*k; j=2*((k+1)%10); F+=[(20,i,j),(21,j+1,i+1),(i,i+1,j+1,j)]
    mesh_from(V,F,M['gold'],0,'star'); cyl(.012,.24,(0,0,H1+.08),(0,0,0),M['gold'],0,8)
    render('tree',3.1,1.2,az=30,el=10,res=(700,900))
