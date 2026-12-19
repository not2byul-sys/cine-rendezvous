import os,sys; exec(open('/tmp/items/lib.py').read())
ITEM=os.environ['ITEM']
def place(objs,rz,loc):
    for o in objs:
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); o.rotation_euler=(0,0,rz); o.location=loc
if ITEM=='rack':
    W,H,D=.8,1.0,.4; hx=W/2
    MAG=[flat('mg%d'%k,c,.65) for k,c in enumerate(['#d9cdb4','#3a3432','#b9a98c','#8f9a8a','#c9b9a0','#5a4a40','#e3dccb','#a89a86'])]
    for sx in (-1,1):                                           # side panels: tall at the back, sloping front, small ear at the top; short feet
        x0,x1=sorted((sx*hx,sx*(hx-.03))); P=[(-D/2,.06),(-D/2,.36),(.03,H-.04),(.09,H+.03),(D/2,H+.05),(D/2,.06)]
        V=[(x0,y,z) for (y,z) in P]+[(x1,y,z) for (y,z) in P]; n=len(P); F=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
        mesh_from(V,F,M['wv'],.01,'side')
        for sy in (-1,1): box(x0,x1,sy*(D/2-.05)-.04,sy*(D/2-.05)+.04,0,.06,M['wdk'],.01)
    n=28; rise=.13; a=hx-.03; P=[(a*(-1+2*k/n), H+.05+rise*(1-(abs(-1+2*k/n))**2.0)**(1/1.6)) for k in range(n+1)]
    V=[(x,D/2-.03,z) for (x,z) in P]+[(-a,D/2-.03,.08),(a,D/2-.03,.08)]+[(x,D/2,z) for (x,z) in P]+[(-a,D/2,.08),(a,D/2,.08)]; m=n+3
    F=[tuple(list(range(n+1))+[n+2,n+1]),tuple([m+n+1,m+n+2]+list(range(m+n,m-1,-1)))]+[(k,k+1,m+k+1,m+k) for k in range(n)]+[(n,n+2,m+n+2,m+n),(n+1,0,m,m+n+1)]
    mesh_from(V,F,M['wv'],.008,'back')
    box(-hx+.03,hx-.03,-D/2,-D/2+.02,.08,.36,M['wv'],.006); box(-hx+.03,hx-.03,-D/2,D/2-.03,.08,.1,M['wdk'],0)   # tall front board under the lowest tier + floor
    for k in range(3):
        z=.3+.24*k; y=-.16+.085*k
        box(-hx+.03,hx-.03,y,y+.1,z,z+.02,M['wdk'],.004)
        if k: box(-hx+.03,hx-.03,y-.012,y,z,z+.07,M['wdk'],.006)
        for i in range(4):
            cx=-hx+.13+i*((W-.26)/3); c=MAG[(i*3+k*5)%8]; d=MAG[(i*3+k*5+1)%8]
            for (w_,h_,dz,mat,dy) in ((.155,.24,.0,c,.0),(.12,.1,.05,d,-.004),(.12,.035,-.07,d,-.004)):
                bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,0)); o=bpy.context.active_object; o.scale=(w_,.012,h_); fin(o,mat,0)
                o.rotation_euler=(math.radians(-16),0,0); o.location=(cx,y+.05+dy+math.sin(math.radians(16))*(.12+dz),z+.02+.12+dz)
    render('rack',1.9,.58,az=45,el=31,res=(900,760))
elif ITEM=='bistro':
    lathe([(0,.722),(.35,.722),(.356,.735),(.35,.752),(0,.752)],M['walnut'],56)                      # table top
    lathe([(.0,.0),(.0,.72)],M['iron'],8) if False else None
    lathe([(.028,.10),(.05,.14),(.03,.2),(.028,.36),(.045,.42),(.028,.48),(.03,.68),(.07,.722),(0,.722)],M['iron'],24)   # cast-iron column
    for k in range(3):                                                                               # three curved feet
        a=math.radians(90+120*k); c,s_=math.cos(a),math.sin(a)
        tube_path([(0,0,.2),(c*.08,s_*.08,.16),(c*.17,s_*.17,.08),(c*.25,s_*.25,.03),(c*.29,s_*.29,.02)],.02,M['iron'],8); sphere(.03,(c*.29,s_*.29,.025),M['iron'],(1,1,.7),12)
    def chair(rz,loc):
        n0=len(ALL); SH=.46
        lathe([(0,SH-.02),(.2,SH-.02),(.207,SH),(.2,SH+.015),(.17,SH+.02),(0,SH+.014)],M['bent'],40)
        for sx in (-1,1): tube_path([(sx*.15,-.14,SH-.01),(sx*.18,-.18,0)],.017,M['bent'],8)        # front legs
        hoop=[(-.185,.17,0),(-.175,.15,SH)]+[(-.185*math.cos(math.radians(t)),.17+.04*math.sin(math.radians(t)),.72+.24*math.sin(math.radians(t))) for t in range(0,181,15)]+[(.175,.15,SH),(.185,.17,0)]
        tube_path(hoop,.018,M['bent'],8)                                                             # back legs + outer hoop in one bend
        inner=[(-.12,.155,SH+.01)]+[(-.12*math.cos(math.radians(t)),.175+.03*math.sin(math.radians(t)),.68+.2*math.sin(math.radians(t))) for t in range(0,181,15)]+[(.12,.155,SH+.01)]
        tube_path(inner,.014,M['bent'],8)
        torus(.155,.009,(0,0,.24),(0,0,0),M['bent'],32)                                              # leg ring
        place(ALL[n0:],rz,loc)
    chair(math.radians(102),(-.72,-.15,0)); chair(math.radians(-82),(.76,.1,0))
    render('bistro',2.9,.42,az=45,el=33,res=(900,720))
elif ITEM=='pastry':
    W,D=3.0,.95; hx,hy=W/2,D/2; TOP=.9
    box(-hx,hx,-hy,hy,0,.1,M['wdk'],.012); box(-hx+.02,hx-.02,-hy+.02,hy-.02,.1,TOP-.04,M['wv'],.006); box(-hx-.02,hx+.02,-hy-.03,hy+.02,TOP-.04,TOP,M['tan'],.012)
    def bead(u0,u1,z0,z1,face):
        t=.022
        for (a0,a1,c0,c1) in ((u0,u1,z0,z0+t),(u0,u1,z1-t,z1),(u0,u0+t,z0,z1),(u1-t,u1,z0,z1)):
            if face=='F': box(a0,a1,-hy+.006,-hy+.02,c0,c1,M['wdk'],.006)
            else: box(hx-.02,hx-.006,a0,a1,c0,c1,M['wdk'],.006)
    for k in range(3): a=-hx+.1+k*((W-.2)/3); bead(a+.04,a+(W-.2)/3-.04,.2,TOP-.14,'F')
    bead(-hy+.1,hy-.1,.2,TOP-.14,'R')
    # glass display case on the left 62%: wooden frame, slanted front glass, two trays of pastries
    x0,x1=-hx+.03,.2; yb=hy-.05; yf=-hy+.03; yt=-.06; ZT=1.42
    CUR=[(yf+.015+(yt-yf-.015)*(1-math.cos(math.radians(t))), TOP+.05+(ZT-.012-TOP-.05)*math.sin(math.radians(t))) for t in range(0,91,9)]
    box(x0,x1,yf,yb,TOP,TOP+.05,M['wdk'],.008)
    for x in (x0+.015,x1-.015):
        box(x-.015,x+.015,yb-.03,yb,TOP+.05,ZT,M['wdk'],.004)                                        # back posts
        tube_path([(x,y,z) for (y,z) in CUR],.014,M['wdk'],6)                                          # curved front posts
        box(x-.015,x+.015,yt,yb,ZT-.025,ZT,M['wdk'],.004)
    box(x0,x1,yt-.012,yt+.012,ZT-.025,ZT,M['wdk'],.004); box(x0,x1,yb-.03,yb,ZT-.025,ZT,M['wdk'],.004)
    V=[(x0,y,z) for (y,z) in CUR]+[(x1,y,z) for (y,z) in CUR]; k_=len(CUR); mesh_from(V,[(i,i+1,k_+i+1,k_+i) for i in range(k_-1)],M['glass'],0,'gl')
    for x in (x0+.004,x1-.004): mesh_from([(x,yb,TOP+.05)]+[(x,y,z) for (y,z) in CUR]+[(x,yb,ZT-.012)],[tuple(range(len(CUR)+2))],M['glass'],0,'gl')
    box(x0,x1,yt,yb,ZT-.006,ZT-.002,M['glass'],0)
    for (z,ya,yb_) in ((TOP+.06,yf+.06,yb-.06),(TOP+.27,yf+.12,yb-.06)):
        box(x0+.04,x1-.04,ya,yb_,z,z+.012,M['tan'],.003)
        rows=2 if yb_-ya>.4 else 1
        for r in range(rows):
            for i in range(6):
                px=x0+.16+i*((x1-x0-.32)/5); py=ya+.12+r*.3; kind=(i+r)%3
                if kind==0: sphere(.045,(px,py,z+.035),M['pastry'],(1.3,.8,.6),12)
                elif kind==1: torus(.035,.016,(px,py,z+.028),(0,0,0),M['pastry2'],16)
                else: cyl(.04,.03,(px,py,z+.027),(0,0,0),M['choc'],0,16); sphere(.012,(px,py,z+.047),M['red'],(1,1,1),8)
    def cloche(cx,cy,z,r,stand=True):
        if stand: lathe([(0,z),(r*.55,z),(r*.5,z+.012),(.012,z+.02),(.012,z+.07),(r*1.05,z+.085),(r*1.05,z+.095),(0,z+.095)],M['white'],32,loc=(cx,cy,0)); zz=z+.095
        else: lathe([(0,z),(r*1.08,z),(r*1.08,z+.01),(0,z+.01)],M['white'],32,loc=(cx,cy,0)); zz=z+.01
        for q in range(7): an=q*2*math.pi/6; rr=0 if q==6 else r*.42; sphere(r*.28,(cx+rr*math.cos(an),cy+rr*math.sin(an),zz+r*.2+(r*.3 if q==6 else 0)),M['pastry'] if q%2 else M['pastry2'],(1,1,.75),10)
        lathe([(r,zz)]+[(r*math.cos(math.radians(t)),zz+r*.95*math.sin(math.radians(t))) for t in range(0,91,10)],M['glass'],32,loc=(cx,cy,0)); sphere(.014,(cx,cy,zz+r*.95+.01),M['glass'],(1,1,1),10)
    cloche(1.0,.05,TOP,.23,True); cloche(-hx+.25,.2,ZT,.1,False)
    box(.32,.6,-.3,.0,TOP,TOP+.03,M['dark'],.004)
    for i in range(3):
        for j in range(3): sphere(.025,(.38+i*.08,-.24+j*.09,TOP+.045),M['choc'],(1,1,.7),8)
    render('pastry',4.3,.7,az=45,el=36,res=(1000,640))
