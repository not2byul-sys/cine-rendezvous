import os,sys,random; exec(open('/tmp/items/lib.py').read())
M['leather']=flat('leather_b','#7a4424',.42); M['leather2']=flat('leather2_b','#5e3219',.45)
ITEM=os.environ['ITEM']
def bead(u0,u1,z0,z1,plane,c,t=.022):
    """raised bead rectangle on a vertical face: plane 'y' (face at y=c, u along x) or 'x' (face at x=c, u along y)"""
    for (a0,a1,c0,c1) in ((u0,u1,z0,z0+t),(u0,u1,z1-t,z1),(u0,u0+t,z0,z1),(u1-t,u1,z0,z1)):
        if plane=='y': box(a0,a1,c-.012,c+.004,c0,c1,M['wdk'],.006)
        else: box(c-.004,c+.012,a0,a1,c0,c1,M['wdk'],.006)
if ITEM=='cafe':
    H=.95
    def run(x0,x1,y0,y1,rc=None):
        """one straight counter run: gold plinth, panelled body, gold band, stone top"""
        box(x0,x1,y0,y1,0,.08,M['gold'],.006); box(x0+.015,x1-.015,y0+.015,y1-.015,.08,H-.06,M['wv'],.004); box(x0+.005,x1-.005,y0+.005,y1-.005,H-.06,H-.02,M['gold'],.004); box(x0-.02,x1+.02,y0-.02,y1+.02,H-.02,H+.02,M['stone'],.008)
    run(-1.2,1.55,-.95,-.3); run(.9,1.55,-.3,.75); run(-1.55,.9,.1,.75); box(-1.2,.9,-.3,.1,0,H-.1,M['wdk'],0); box(-1.22,.92,-.32,.12,H-.1,H-.06,M['walnut'],0)
    # rounded front-left corner (quarter round) joining the front run to a short left return
    run(-1.55,-1.2,-.6,.1)
    for (prof,mat) in (([(0,0),(.36,0),(.36,.08),(0,.08)],M['gold']),([(0,.08),(.345,.08),(.345,H-.06),(0,H-.06)],M['wv']),([(0,H-.06),(.355,H-.06),(.355,H-.02),(0,H-.02)],M['gold']),([(0,H-.02),(.38,H-.02),(.38,H+.02),(0,H+.02)],M['stone'])):
        lathe(prof,mat,20,180,270,loc=(-1.2,-.6,0))
    for k in range(3): a=-1.15+k*.42; bead(a,a+.36,.18,H-.14,'y',-.935)
    for k in range(2): a=-.25+k*.48; bead(a,a+.42,.18,H-.14,'x',1.535)
    bead(.98,1.5,.18,H-.14,'y',-.935) if False else None
    # glass pastry case built into the front run
    cx0,cx1,cy0,cy1,cz0,cz1=.12,.86,-.97,-.34,.34,1.3
    box(cx0-.02,cx1+.02,cy0,cy1,.08,cz0,M['wv'],.004); bead(cx0+.04,cx1-.04,.14,cz0-.05,'y',cy0+.012)
    for (x,y) in ((cx0,cy0),(cx1,cy0),(cx0,cy1),(cx1,cy1)): box(x-.012,x+.012,y-.012,y+.012,cz0,cz1,M['brass'],.002)
    for z in (cz0,cz1):
        for (a0,a1,b0,b1) in ((cx0,cx1,cy0-.012,cy0+.012),(cx0,cx1,cy1-.012,cy1+.012),(cx0-.012,cx0+.012,cy0,cy1),(cx1-.012,cx1+.012,cy0,cy1)): box(a0,a1,b0,b1,z-.012,z+.012,M['brass'],.002)
    box(cx0,cx1,cy0-.003,cy0+.003,cz0,cz1,M['glass'],0); box(cx0-.003,cx0+.003,cy0,cy1,cz0,cz1,M['glass'],0); box(cx1-.003,cx1+.003,cy0,cy1,cz0,cz1,M['glass'],0); box(cx0,cx1,cy0,cy1,cz1-.003,cz1+.003,M['glass'],0)
    for k in range(3):
        z=cz0+.04+k*.3; box(cx0+.02,cx1-.02,cy0+.03,cy1-.03,z,z+.012,M['white'],.002)
        for i in range(4):
            for j in range(2):
                px=cx0+.13+i*.16; py=cy0+.18+j*.26; kind=(i+j+k)%3
                if kind==0: sphere(.05,(px,py,z+.04),M['pastry'],(1.3,.85,.6),12)
                elif kind==1: torus(.04,.018,(px,py,z+.03),(0,0,0),M['pastry2'],16)
                else: cyl(.045,.035,(px,py,z+.03),(0,0,0),M['choc'],0,16)
    # espresso machine on the back run
    mx,my,mz=-.75,.44,H+.02
    box(mx-.36,mx+.36,my-.24,my+.24,mz,mz+.08,M['dark'],.006); box(mx-.36,mx+.36,my-.08,my+.24,mz+.08,mz+.42,M['steel'],.012); box(mx-.36,mx+.36,my-.24,my+.24,mz+.36,mz+.44,M['steel'],.012)
    box(mx-.37,mx-.355,my-.24,my+.24,mz,mz+.44,M['black'],.004); box(mx+.355,mx+.37,my-.24,my+.24,mz,mz+.44,M['black'],.004)
    for gx in (-.16,.16):
        cyl(.045,.06,(mx+gx,my-.15,mz+.33),(0,0,0),M['black'],0,20); tube_path([(mx+gx,my-.17,mz+.3),(mx+gx,my-.32,mz+.27)],.012,M['black'],6)
    cyl(.012,.18,(mx-.3,my-.2,mz+.26),(math.radians(25),0,0),M['steel'],0,8)
    for i in range(5):
        for j in range(2): cyl(.035,.055,(mx-.26+i*.13,my+.02+j*.12,mz+.468),(0,0,0),M['white'],.004,16,.028)
    # grinder
    gx,gy=-.12,.44
    box(gx-.09,gx+.09,gy-.12,gy+.12,mz,mz+.3,M['black'],.01); cyl(.07,.1,(gx,gy,mz+.35),(0,0,0),M['black'],0,20); lathe([(.06,mz+.4),(.11,mz+.58),(.11,mz+.6),(0,mz+.6)],M['glass'],20,loc=(gx,gy,0)); cyl(.115,.015,(gx,gy,mz+.61),(0,0,0),M['black'],0,20)
    # POS screen + canisters near the rounded corner
    px,py=-1.1,-.62
    box(px-.07,px+.07,py-.07,py+.07,mz,mz+.015,M['black'],.003); tube_path([(px,py,mz),(px,py+.02,mz+.16)],.015,M['black'],6)
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,0)); o=bpy.context.active_object; o.scale=(.3,.018,.2); fin(o,M['black'],.004); o.rotation_euler=(math.radians(-18),0,math.radians(20)); o.location=(px,py,mz+.24)
    for i,(qx,qy,r,h,mat) in enumerate(((-.72,-.62,.045,.13,M['walnut']),(-.6,-.6,.04,.1,M['walnut']),(-.3,-.62,.05,.07,M['white']),(-.17,-.6,.04,.1,M['steel']))): cyl(r,h,(qx,qy,mz+h/2),(0,0,0),mat,.004,20); cyl(r*1.05,.012,(qx,qy,mz+h+.006),(0,0,0),M['dark'] if i<2 else mat,0,20)
    # cake under a glass dome on the right return, jars at the far end
    cx,cy,r=1.22,-.05,.17
    lathe([(0,mz),(r*.5,mz),(r*.45,mz+.012),(.014,mz+.02),(.014,mz+.08),(r*1.05,mz+.095),(r*1.05,mz+.105),(0,mz+.105)],M['white'],32,loc=(cx,cy,0)); zz=mz+.105
    cyl(r*.7,.08,(cx,cy,zz+.04),(0,0,0),M['pastry2'],0,24); cyl(r*.72,.014,(cx,cy,zz+.086),(0,0,0),M['cream'],0,24)
    lathe([(r,zz)]+[(r*math.cos(math.radians(t)),zz+r*.95*math.sin(math.radians(t))) for t in range(0,91,10)],M['glass'],32,loc=(cx,cy,0)); sphere(.016,(cx,cy,zz+r*.95+.012),M['glass'],(1,1,1),10)
    for i in range(3): cyl(.04,.09,(1.15+i*.1,.45+(i%2)*.1,mz+.045),(0,0,0),M['dark'],.004,16); cyl(.042,.012,(1.15+i*.1,.45+(i%2)*.1,mz+.096),(0,0,0),M['brass'],0,16)
    # wall shelf with bottles and CAFÉ lettering
    sz=1.78; box(-1.45,-.25,.66,.85,sz,sz+.035,M['walnut'],.006)
    for i,c in enumerate((M['fir2'],M['pastry'],M['red'],M['pastry'],M['fir2'])):
        bx=-1.36+i*.09; lathe([(0,sz+.035),(.03,sz+.035),(.03,sz+.16),(.012,sz+.2),(.012,sz+.25),(0,sz+.25)],c,14,loc=(bx,.75,0))
    bpy.ops.object.text_add(location=(-.56,.74,sz+.035),rotation=(math.radians(90),0,0)); t=bpy.context.active_object; t.data.body='CAFÉ'; t.data.align_x='CENTER'; t.data.size=.24; t.data.extrude=.02; bpy.ops.object.convert(target='MESH'); t=bpy.context.active_object; t.data.materials.append(M['gold']); ALL.append(t)
    render('cafe',4.4,.95,az=38,el=22,res=(1000,880))
elif ITEM=='borne':
    lathe([(0,.004),(1.8,.004),(1.8,.012),(0,.012)],flat('rug2','#d9cfbb',.95),72); lathe([(1.8,.004),(1.92,.004),(1.92,.012),(1.8,.012)],flat('rugb2','#c4a183',.95),72)
    lathe([(0,.06),(.9,.06),(.92,.08),(.92,.2),(0,.2)],M['walnut'],64)
    for k in range(6): a=math.radians(60*k+30); cyl(.035,.06,(.84*math.cos(a),.84*math.sin(a),.03),(0,0,0),M['wdk'],0,12)
    VD=flat('velvet_dk','#5c0f19',.95)
    lathe([(.4,.2),(.93,.2),(.93,.42),(.4,.44)],VD,48); lathe([(.3,.44),(.43,.5),(.42,.62),(.34,.76),(.25,.84),(0,.86)],VD,48)      # seam colour behind the wedges
    N=8; g=1.0
    for k in range(N):
        a0=k*360/N+g/2; a1=(k+1)*360/N-g/2
        lathe([(.40,.2),(.92,.2),(.955,.24),(.965,.36),(.94,.43),(.88,.455),(.46,.455),(.42,.44)],M['velvet'],10,a0,a1)
        lathe([(.44,.44),(.46,.5),(.445,.62),(.365,.76),(.275,.84),(.2,.872),(.0,.878)],M['velvet'],10,a0,a1)
    lathe([(0,.875),(.2,.875),(.215,.89),(.2,.905),(0,.905)],M['walnut'],40)
    lathe([(0,.905),(.09,.905),(.1,.915),(.06,.93),(.04,.955),(.08,.995),(.09,1.03),(.06,1.07),(.025,1.08),(.02,1.11),(.036,1.135),(.025,1.16),(0,1.17)],M['brass'],32)
    render('borne',5.0,.35,az=20,el=31,res=(1100,580))
elif ITEM=='chesterfield':
    W,D=2.25,.92; hx,hy=W/2,D/2; AW=.26; SH=.44; TOP=.72; RR=.14
    box(-hx+.02,hx-.02,-hy+.03,hy-.02,.1,.3,M['leather2'],.02)
    for sx in (-1,1):                                           # arms: slab + roll + scroll faces
        x0,x1=sorted((sx*hx,sx*(hx-AW)))
        box(x0,x1,-hy,hy,.1,TOP-RR,M['leather'],.03); cyl(RR+.005,D,(sx*(hx-AW/2),0,TOP-RR),(math.radians(90),0,0),M['leather'],0,28)
    box(-hx+AW,hx-AW,hy-AW,hy,.1,TOP-RR,M['leather'],.03); cyl(RR+.005,W-AW,(0,hy-AW/2,TOP-RR),(0,math.radians(90),0),M['leather'],0,28)   # back slab + roll
    for sx in (-1,1): sphere(RR+.012,(sx*(hx-AW/2),hy-AW/2,TOP-RR),M['leather'],(1,1,1),20)
    cw=(W-2*AW-.02)/3
    for k in range(3):                                          # three seat cushions
        a=-hx+AW+.01+k*cw; box(a+.006,a+cw-.006,-hy+.0,hy-AW-.01,.3,SH+.02,M['leather'],.05,4)
    def tuft(origin,udir,length,outdir,v0,v1,rows,mat):
        """diamond-buttoned panel: flat part v0..v1 then wrapping a quarter of the roll; dimples + buttons"""
        nu=int(length/.02); prof=[]; 
        for i in range(13): prof.append((0.0,v0+(v1-v0)*i/12))
        for t in range(10,151,10): prof.append((-(RR)*(1-math.cos(math.radians(t)))*-1*0+ RR*(math.cos(math.radians(t))-1)*-1, v1+RR*math.sin(math.radians(t))))
        # arc length parameter
        Ls=[0]
        for i in range(1,len(prof)): Ls.append(Ls[-1]+math.hypot(prof[i][0]-prof[i-1][0],prof[i][1]-prof[i-1][1]))
        total=Ls[-1]; du=.14; dv=total/(rows+.3); btn=[]
        for r in range(rows):
            vv=dv*(r+.6); n=int(length/du); off=(du/2 if r%2 else 0)
            for c in range(n+1):
                uu=off+c*du+ (length-n*du)/2 - (du/2 if r%2 else 0)*0
                if .05<uu<length-.05: btn.append((uu,vv))
        up=Vector((0,0,1)); V=[];F=[]; O=Vector(origin); U=Vector(udir); OUT=Vector(outdir)
        for iu in range(nu+1):
            uu=length*iu/nu
            for iv,(po,pz) in enumerate(prof):
                vv=Ls[iv]; d=min((math.hypot(uu-b[0],vv-b[1]) for b in btn),default=9); dep=-.05*math.exp(-(d/.05)**2)
                # inward depth is along -outdir on the flat part, blended to -up on the roll
                ang=0 if iv<=12 else math.radians((iv-12)*10); nrm=(OUT*math.cos(ang)+up*math.sin(ang)).normalized()
                p=O+U*uu+OUT*(-po*-1*0)+ (OUT*-1)*po*-1*0 + OUT*(.0) + up*pz + (OUT*-1)*(po) + nrm*(dep+.02)
                V.append(tuple(p))
        m=len(prof)
        for iu in range(nu):
            for iv in range(m-1): a=iu*m+iv; F.append((a,a+m,a+m+1,a+1))
        o=mesh_from(V,F,mat,0,'tuft')
        for (uu,vv) in btn:
            iv=min(range(m),key=lambda i:abs(Ls[i]-vv)); po,pz=prof[iv]; ang=0 if iv<=12 else math.radians((iv-12)*10); nrm=(OUT*math.cos(ang)+up*math.sin(ang)).normalized()
            p=O+U*uu+up*pz+(OUT*-1)*po+nrm*(-.02); sphere(.016,tuple(p),M['leather2'],(1,1,1),8)
    tuft((-hx+AW,hy-AW,0),(1,0,0),W-2*AW,(0,-1,0),SH+.02,TOP-RR,5,M['leather'])
    for sx in (-1,1): tuft((sx*(hx-AW),-hy+.02,0),(0,1,0),D-AW-.02,(-sx,0,0),SH+.02,TOP-RR,5,M['leather'])
    for sx in (-1,1):
        for sy in (-1,1): lathe([(0,0),(.035,0),(.05,.03),(.045,.07),(.03,.1),(0,.1)],M['wdk'],16,loc=(sx*(hx-.1),sy*(hy-.1),0))
    render('chesterfield',3.6,.4,az=35,el=33,res=(1000,650))
elif ITEM=='tree':
    random.seed(7)
    G=[flat('g%d'%k,c,.85) for k,c in enumerate(['#17381f','#1f4a2a','#285a31','#1b4226'])]
    lathe([(0,0),(.4,0),(.42,.02),(.42,.07),(.4,.09),(0,.09)],M['walnut'],40); lathe([(0,.09),(.05,.09),(.04,.5),(0,.5)],M['wdk'],12)
    H0,H1=.3,2.08; R0=.86
    lathe([(0,H0),(R0*.55,H0+.02),(.02,H1-.02),(0,H1)],G[0],20)
    T=18
    for t in range(T):
        f=t/(T-1); z=H0+.12+(H1-H0-.22)*f; L=R0*(1-f*.9)+.04; n=max(7,int(26-18*f))
        for k in range(n):
            a=2*math.pi*(k+.5*(t%2))/n+random.uniform(-.1,.1); droop=math.radians(random.uniform(10,24)); Lk=L*random.uniform(.8,1.08)
            for (da,sc,ln) in ((0,1,1),(.22,.6,.62),(-.22,.6,.62)):                                   # main shoot + two side twigs
                bpy.ops.mesh.primitive_cone_add(vertices=5,radius1=(.05+.035*(1-f))*sc,radius2=0,depth=Lk*ln,location=(0,0,0)); o=bpy.context.active_object; o.scale=(1,.5,1); fin(o,random.choice(G),0)
                aa=a+da; d=Vector((math.cos(aa)*math.cos(droop),math.sin(aa)*math.cos(droop),-math.sin(droop))); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.location=tuple(d*(Lk*ln*.5+.02)+Vector((0,0,z)))
    def surf(f,a,k=.93):
        z=H0+.12+(H1-H0-.22)*f; r=(R0*(1-f*.9)+.04)*k*math.cos(math.radians(17)); return (r*math.cos(a),r*math.sin(a),z-(R0*(1-f*.9)+.04)*k*math.sin(math.radians(17)))
    for s in range(2):                                                                                # two gold garlands winding down
        pts=[surf(1-q/160*.95-.03,2*math.pi*(q/160*3.2)+s*math.pi,.9+.06*math.cos(q*.55)) for q in range(161)]
        pts=[(x,y,z-.035*abs(math.sin(q*.275))) for q,(x,y,z) in enumerate(pts)]; tube_path(pts,.022,M['gold'],6)
    for i in range(40):
        f=random.uniform(.03,.9); a=random.uniform(0,2*math.pi); sphere(random.choice((.03,.035,.04))*(1-.3*f),surf(f,a,1.0),random.choice((M['red'],M['red'],M['gold'],M['ornw'])),(1,1,1),12)
    V=[];F=[]                                                                                        # five-point star
    for k in range(10): r=.11 if k%2==0 else .045; a=math.radians(90+36*k); V+=[(r*math.cos(a),-.012,H1+.1+r*math.sin(a)),(r*math.cos(a),.012,H1+.1+r*math.sin(a))]
    V+=[(0,-.03,H1+.1),(0,.03,H1+.1)]
    for k in range(10): i=2*k; j=2*((k+1)%10); F+=[(20,i,j),(21,j+1,i+1),(i,i+1,j+1,j)]
    mesh_from(V,F,M['gold'],0,'star'); cyl(.012,.06,(0,0,H1+.0),(0,0,0),M['gold'],0,8)
    render('tree',2.9,1.1,az=30,el=12,res=(700,900))
