#!/usr/bin/env python3
"""매점 카운터 위 유리 진열: 사블레·마들렌 돔 · 과일 젤리 돔 · 분홍 사탕병(12/23 20:59 서인님) → box/models/bar_snack.glb 에 더해 넣음
음식 = 메뉴 그림(첨부)의 결을 단순한 모양에 입힘, 유리 = 옆모습을 돌린 모양 + models/cafe/glass.js. 여러 번 돌려도 같은 결과(treat_ 로 시작하는 것을 지우고 다시 넣음)."""
import json, struct, io, numpy as np, cv2
from PIL import Image
S='box/models/cafe/src/'; OUT='box/models/bar_snack.glb'; Y=.88; rng=np.random.default_rng(7)
rd=lambda n:np.asarray(Image.open(S+n+'.png').convert('RGB'))
SB,GE,EC,CK,CJ=rd('sables'),rd('gelee'),rd('eclair'),rd('cake'),np.asarray(Image.open(S+'candy_jar.png').convert('RGB'))
AT=np.zeros((1024,1024,3),np.uint8)
# 그림 자리: 사블레 0,0 256 / 마들렌 256,0 256 / 사탕 512,0 512×256 / 젤리 5색 윗면 y256 · 옆면 y358(102칸) / 사블레 옆면 0,464 256×32 / 에클레르 512,256 512×256
AT[0:256,0:256]=cv2.warpAffine(SB,np.float32([[104/88,0,128-648*104/88],[0,104/67,128-520*104/67]]),(256,256),flags=cv2.INTER_AREA)
AT[464:496,0:256]=cv2.resize(SB[677:711,570:662],(256,32),interpolation=cv2.INTER_AREA)
MD=np.array([(400,686),(368,664),(368,625),(382,576),(408,532),(436,505),(470,490),(505,490),(535,501),(551,520),(553,550),(545,588),(526,624),(500,655),(472,680),(440,691)],float)
MX,MY,MW=355,484,212; AT[0:256,256:512]=cv2.resize(SB[MY:MY+MW,MX:MX+MW],(256,256),interpolation=cv2.INTER_AREA)
for i,(a,b) in enumerate((([(560,200),(630,229),(566,262),(492,230)],[(302,566),(380,592),(388,664),(302,638)]),([(545,558),(595,586),(516,625),(446,586)],[(443,602),(512,636),(514,700),(445,664)]),([(724,553),(756,586),(642,615),(618,575)],[(642,620),(754,596),(756,682),(656,697)]),([(825,505),(886,535),(815,570),(752,532)],[(762,556),(812,578),(812,642),(762,618)]))):
    for q_,yy in ((a,256),(b,358)):
        q_=np.array(q_,float); q_=(q_-q_.mean(0))*.90+q_.mean(0); AT[yy:yy+102,i*102:i*102+102]=cv2.warpPerspective(GE,cv2.getPerspectiveTransform(q_.astype(np.float32),np.float32([[0,0],[102,0],[102,102],[0,102]])),(102,102),flags=cv2.INTER_CUBIC)
# 케이크: 윗면(타원 → 원) 0,512 256 / 단면 2장 256,512 · 448,512 192×140 / 옆면 256,660 384×200 / 크림 640,512 96
AT[512:768,0:256]=cv2.warpAffine(CK,np.float32([[126/335,0,128-576*126/335],[0,126/153,128-352*126/153]]),(256,256),flags=cv2.INTER_AREA)
for x,q_ in ((256,[(433,490),(578,334),(578,570),(444,703)]),(448,[(582,334),(776,472),(764,692),(582,570)])): AT[512:652,x:x+192]=cv2.warpPerspective(CK,cv2.getPerspectiveTransform(np.float32(q_),np.float32([[0,0],[192,0],[192,140],[0,140]])),(192,140),flags=cv2.INTER_CUBIC)
th=np.radians(np.linspace(-78,-27,192)); mx=np.repeat((576+333*np.sin(th))[None],200,0); my=(352+153*np.cos(th))[None]+np.linspace(4,212,200)[:,None]; sd_=cv2.remap(CK,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_CUBIC); AT[660:860,256:640]=np.hstack([sd_,sd_[:,::-1]])
AT[512:608,640:736]=cv2.resize(CK[402:468,366:454],(96,96),interpolation=cv2.INTER_CUBIC)
# 에클레르: 비스듬한 사진을 가로로 눕힘
an=np.degrees(np.arctan2(-(300-985),1165-105)); M=cv2.getRotationMatrix2D((627,655),-an,.93); q=cv2.warpAffine(EC,M,(1254,1254),flags=cv2.INTER_CUBIC,borderValue=(255,255,255)); mk=q.min(2)<235; yy_,xx_=np.where(cv2.morphologyEx(mk.astype(np.uint8),cv2.MORPH_OPEN,np.ones((9,9),np.uint8))); EB=(xx_.min(),yy_.min(),xx_.max(),yy_.max()); print('에클레르',EB); q=q[EB[1]:EB[3],EB[0]:EB[2]]
m_=(q.min(2)<235).astype(np.uint8); m_=cv2.erode(m_,np.ones((7,7),np.uint8)); q=q.copy()
w0=np.array([np.where(m_[:,x])[0].min() if m_[:,x].sum()>40 else np.nan for x in range(q.shape[1])]); w1=np.array([np.where(m_[:,x])[0].max() if m_[:,x].sum()>40 else np.nan for x in range(q.shape[1])]); g_=~np.isnan(w0); X_=np.arange(len(w0)); sm=lambda w:cv2.GaussianBlur(np.interp(X_,X_[g_],w[g_]).astype(np.float32)[None],(0,0),12)[0]; w0,w1=sm(w0)+3,sm(w1)-3
vv_=np.linspace(0,1,q.shape[0])[:,None]; q=cv2.remap(q,np.repeat(X_[None],q.shape[0],0).astype(np.float32),(w0+(w1-w0)*vv_).astype(np.float32),cv2.INTER_CUBIC)
ok=[x for x in range(q.shape[1]) if (m_[:,x].sum()>40)]; q=q[:,ok[26]:ok[-26]]; AT[256:512,512:1024]=cv2.resize(q,(512,256),interpolation=cv2.INTER_AREA)
# 사탕: 원본 사탕 무더기 가운데를 좌우로 뒤집어 이어 붙임
k=1024/600; pt=CJ[int(312*k):int(424*k),int((299-52)*k):int((299+52)*k)]; pt=np.hstack([pt,pt[:,::-1]]); AT[0:256,512:1024]=cv2.resize(pt,(512,256),interpolation=cv2.INTER_CUBIC)
V,U,C,T=[],[],[],[]
def add(p,u,c,t):
    k=sum(map(len,V)); V.append(np.asarray(p,float)); U.append(np.asarray(u,float)/[1024,1024]); C.append(np.broadcast_to(np.asarray(c,float).reshape(len(p),-1),(len(p),3)) if np.ndim(c) else np.full((len(p),3),c)); T.append(np.asarray(t,int)+k)
def rot(ax,a):
    c,s=np.cos(a),np.sin(a); return {'x':np.array([[1,0,0],[0,c,-s],[0,s,c]]),'y':np.array([[c,0,s],[0,1,0],[-s,0,c]]),'z':np.array([[c,-s,0],[s,c,0],[0,0,1]])}[ax]
def sable(M,o,sh=1.,R=.034,h=.0125,n=20):
    a=np.linspace(0,2*np.pi,n,False); ring=lambda r,y:np.stack([r*np.cos(a),np.full(n,y),r*np.sin(a)],1); uv=lambda r:np.stack([128+r*np.cos(a),128+r*np.sin(a)],1)
    m=n+1; a=np.linspace(0,2*np.pi,n+1); ring=lambda r_,y:np.stack([r_*np.cos(a),np.full(m,y),r_*np.sin(a)],1); sd=lambda v:np.stack([2+252*np.abs((np.arange(m)/n*2)%2-1),np.full(m,v)],1); uv=lambda r_:np.stack([128+r_*np.cos(a),128+r_*np.sin(a)],1); p=np.r_[[[0,h*1.03,0]],ring(R*.90,h),ring(R,h*.86),ring(R,h*.86),ring(R*.97,0)]; u=np.r_[[[128,128]],uv(102),uv(117),sd(466),sd(494)]; c=np.r_[[1.],np.full(m,1.),np.full(m,.98),np.full(m,.95),np.full(m,.62)]*sh; t=[]
    for i in range(n):
        j=i+1; t.append((0,1+j,1+i))
        for q in (0,2): a_=1+q*m; t+=[(a_+i,a_+j,a_+m+i),(a_+j,a_+m+j,a_+m+i)]
    add(p@M.T+o,u,c,t)
def madeleine(M,o,sh=1.,L=.074,H=.017):
    px=(MD-MD.mean(0)); up=np.array([775-720,488-962.]); up/=np.linalg.norm(up); rt=np.array([-up[1],up[0]]); s=L/np.ptp(px@up); q=np.stack([px@rt,px@up],1)*s; n=len(q); p=[[0,H,-.004]]; u=[MD.mean(0)]; c=[1.]
    for f,y,cc in ((.55,H*.86,1.),(.86,H*.45,1.),(1.,0,.92)):
        p+=[[a*f,y,-b*f] for a,b in q]; u+=list(px*f*.985+MD.mean(0)); c+=[cc]*n
    p+=[[a*.8,-.005,-b*.8] for a,b in q]; u+=list(px*.93+MD.mean(0)); c+=[.55]*n; t=[]
    for i in range(n):
        j=(i+1)%n; t.append((0,1+i,1+j)); 
        for g in range(3): a_=1+g*n; t+=[(a_+i,a_+n+i,a_+j),(a_+j,a_+n+i,a_+n+j)]
    P_=np.array(p,float); f=P_[np.array(t)]; nn=np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]); t=[q if nn[i]@(f[i].mean(0)-[0,.002,0])>0 else q[::-1] for i,q in enumerate(t)]  # 바깥을 보게
    u=(np.array(u)-[MX,MY])*256/MW+[256,0]; add(np.array(p)@M.T+o,u,np.array(c)*sh,t)
def cube(o,s,yaw,col,sh):
    f=[((0,1,0),(1,0,0),(0,0,1)),((1,0,0),(0,0,1),(0,1,0)),((-1,0,0),(0,0,-1),(0,1,0)),((0,0,1),(-1,0,0),(0,1,0)),((0,0,-1),(1,0,0),(0,1,0))]; M=rot('y',yaw); b=.10
    for i,(n,x,y) in enumerate(f):
        n,x,y=map(lambda q:np.array(q,float),(n,x,y)); e=.985
        p=np.array([n*s/2+(x*a+y*c)*s/2*e for a,c in ((-1,-1),(1,-1),(1,1),(-1,1))])+[0,s/2,0]; tp=256 if i==0 else 358; u=[(col*102+4+a*94,tp+4+c*94) for a,c in ((0,1),(1,1),(1,0),(0,0))]
        cc=np.full(4,sh) if i==0 else np.array([.70,.70,.98,.98])*sh; nn=np.cross(p[1]-p[0],p[2]-p[0]); t=[(0,1,2),(0,2,3)] if nn@n>0 else [(0,2,1),(0,3,2)]; add(p@M.T+o,u,cc,t)
G=[]
def lathe(name,P,s,o,n=32,ys=1.):  # P = (반지름, 위쪽 +) 픽셀
    P=np.array(P,float); r=P[:,0]*s; y=P[:,1]*s*ys; a=np.linspace(0,2*np.pi,n+1); dr,dy=np.gradient(r),np.gradient(y); N=np.stack([dy,-dr],1); N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
    if N[np.argmax(r),0]<0: N=-N
    N[r==0]=[0,1 if y[r==0][0]>y.mean() else -1]; m=len(P); p=np.stack([np.outer(r,np.sin(a)),np.repeat(y[:,None],n+1,1),np.outer(r,np.cos(a))],2).reshape(-1,3); q=np.stack([np.outer(N[:,0],np.sin(a)),np.repeat(N[:,1][:,None],n+1,1),np.outer(N[:,0],np.cos(a))],2).reshape(-1,3); t=[]
    for i in range(m-1):
        for j in range(n): k=i*(n+1)+j; t+=[(k,k+1,k+n+2),(k,k+n+2,k+n+1)]
    t=np.array(t); f=p[t]; t=t[np.linalg.norm(np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]),axis=1)>1e-10]; G.append((name,p+o,q,t))
def fine(P):
    o=[P[0]]
    for i in range(len(P)-1):
        a,b=np.array(P[i],float),np.array(P[i+1],float)
        if np.hypot(*(b-a))>34: o.append(tuple((a+b)/2+((b-np.array(P[max(i-1,0)]))-(np.array(P[min(i+2,len(P)-1)])-a))/16))
        o.append(tuple(b))
    return o
DOME=fine([(257,1),(257,8),(256,52),(252,107),(244,157),(230,204),(207,241),(176,269),(138,288),(92,299),(48,305),(36,312),(35,321),(40,332),(41,346),(35,359),(20,365),(0,366)])
STAND=[(0,-1),(262,-1),(276,3),(285,9),(288,4),(288,-17),(281,-29),(245,-37),(62,-41),(46,-48),(38,-70),(38,-108),(42,-132),(55,-156),(88,-179),(128,-194),(147,-204),(148,-215),(140,-224),(0,-226)]
def cloche(D,x,z,foot,dy):
    s=D/576; y0=Y+226*s*foot; lathe('glass_stand',[(r,h*foot if h<-41 else h) for r,h in STAND],s,[x,Y+ (226*s*foot),z],28); lathe('glass_dome',DOME,s,[x,y0,z],32,dy); return np.array([x,y0+.001,z])
def scale(i0,o,f):  # 음식 크기를 돔에 맞춤(중심 기준)
    for i in range(i0,len(V)): V[i]=(V[i]-o)*f+o
# ① 사블레·마들렌
o=cloche(.43,.38,-.715,.72,.93); i0=len(V)
def lean(a,tau,spin):  # 겉면이 바깥 위쪽을 보게 기대 놓음
    out=np.array([np.cos(a),0,np.sin(a)]); up=np.array([0,1.,0]); y=np.cos(tau)*up+np.sin(tau)*out; z=np.cos(tau)*out-np.sin(tau)*up; return np.stack([np.cross(y,z),y,z],1)@rot('y',spin)
k_=0
for num,rad,hh,tau,ph in ((10,.094,.017,48,.1),(7,.060,.047,40,.45),(4,.028,.073,24,.9)):
    for i in range(num):
        a=2*np.pi*i/num+ph+rng.uniform(-.06,.06); M=lean(a,np.radians(tau+rng.uniform(-5,5)),rng.uniform(-.45,.45)); q=o+[rad*np.cos(a),hh+rng.uniform(-.002,.002),rad*np.sin(a)]; sh=.93+.03*(rad<.07)+.04*(rad<.03)
        madeleine(M,q,sh) if (i+k_)%2 else sable(M,q,sh)
    k_+=1
sable(rot('y',.4)@rot('z',.12),o+[.004,.083,0],1.); madeleine(rot('y',.7)@rot('x',.30),o+[-.004,.099,.0],1.); scale(i0,o,1.18)
# ② 과일 젤리
o=cloche(.385,-.205,-.715,.42,.86); i0=len(V); s=.0300; Yw=rot('y',.55); pre=None
for lay in range(4):
    n=4-lay
    for i in range(n):
        for j in range(n): cube(o+Yw@np.array([(i-(n-1)/2)*(s+.0026),lay*s*.985,(j-(n-1)/2)*(s+.0026)]),s,rng.uniform(-.16,.16)+.55,int((i*2+3*j+lay+(i*j)%2)%4),.90+.033*lay)
scale(i0,o,1.25)
# ③ 분홍 사탕병(원본 옆모습, 600 기준)
JAR=[(0,424),(14,422),(23,410),(23,396),(15,381),(14,374),(20,366),(58,344),(98,316),(103,312),(103,302),(94,296),(93,288),(97,272),(110,232),(114,205),(112,178),(102,145),(84,114),(60,88),(36,72),(28,62),(26,50),(30,36),(66,22),(71,14),(68,4),(0,0)]
sj=.376/424; oj=np.array([-.923,Y,-.66]); lathe('glass_dome',JAR,sj,oj,32)
IN=[(0,236),(60,234),(98,230),(107,222),(110,205),(108,180),(98,147),(80,117),(56,91),(30,77),(0,74)]; r=np.array([a for a,_ in IN])*sj; y=np.array([b for _,b in IN])*sj; n=28; a=np.linspace(0,2*np.pi,n+1); L=np.r_[0,np.cumsum(np.hypot(np.diff(r),np.diff(y)))]
p=np.stack([np.outer(r,np.sin(a)),np.repeat(y[:,None],n+1,1),np.outer(r,np.cos(a))],2).reshape(-1,3); bump=rng.uniform(-1,1,(len(IN),n+1)); bump[:,-1]=bump[:,0]; p[:,1]+=(bump*np.array([0,.003,.0035,.002]+[0]*7)[:,None]).ravel()
u=np.stack([516+np.tile(np.abs((np.linspace(0,2.0,n+1)%1.0)*504),(len(IN),1)),np.repeat((250-np.clip(L/ L[-1],0,1)*0-0*L)[:,None],n+1,1)],2); u[:,:,1]=4+248*np.clip((L-L[3])/(L[-1]-L[3]),0,1)[:,None]
top=np.array([0,1,2,3]); 
for i in top[:3]: u[i,:,0]=768+r[i]/sj*1.9*np.sin(a); u[i,:,1]=125+r[i]/sj*1.0*np.cos(a)
# 회전 이음매에서 그림이 늘어나지 않게 점을 겹쳐 둠
t=[]; uu=u.reshape(-1,2); cc=np.repeat(np.interp(y,[y.min(),y.max()],[.80,1.0])[:,None],n+1,1).ravel(); tri=[]
for i in range(len(IN)-1):
    for j in range(n): k_=i*(n+1)+j; tri.append(((k_,k_+n+1,k_+1),(k_+1,k_+n+1,k_+n+2),i,j))
P2,U2,C2,T2=[],[],[],[]
for a1,b1,i,j in tri:
    x0,x1=516+504*((j*2/n)%1.0),516+504*(((j*2/n)%1.0)+2/n)
    for tr in (a1,b1):
        k0=len(P2)
        for v in tr:
            P2.append(p[v]); C2.append(cc[v]); vi,vj=divmod(v,n+1); U2.append(uu[v] if vi<3 else (x0 if vj==j else x1,uu[v][1]))
        T2.append((k0,k0+1,k0+2))
P2=np.array(P2); ok=[np.linalg.norm(np.cross(P2[q[1]]-P2[q[0]],P2[q[2]]-P2[q[0]]))>1e-10 for q in T2]; add(P2+oj,U2,np.array(C2),[q for q,b in zip(T2,ok) if b])
# ④ 3단 사탕 진열대: 맑은 유리병 9개 + 황동 틀(12/23 21:51 서인님 "작은 사탕통 밝게"). 사탕 = 원본 그림의 9칸
AS=AT[:512].copy(); RK=rd('candy_rack')
TL=[(271,413),(430,413),(582,413),(288,580),(452,580),(608,580),(314,748),(484,748),(640,748)]
for i,(cx,cy) in enumerate(TL):
    x,y=512+(i%5)*102,256+(i//5)*128; q=RK[cy-34:cy+36,cx-44:cx+44].astype(float); q=(q*(1.12 if q.mean()>90 else 1.35)).clip(0,255).astype(np.uint8); AS[y:y+128,x:x+102]=cv2.resize(q,(102,128),interpolation=cv2.INTER_CUBIC)
AS[256:296,410:510]=cv2.resize((RK[806:816,300:660]*1.45).clip(0,255).astype(np.uint8),(100,40),interpolation=cv2.INTER_AREA)
def beam(a,b,w,h=None,sh=1.):
    a,b=np.array(a,float),np.array(b,float); h=h or w; d=(b-a)/np.linalg.norm(b-a); up=np.array([0,1.,0]) if abs(d[1])<.9 else np.array([0,0,1.]); x=np.cross(d,up); x/=np.linalg.norm(x); y=np.cross(x,d)
    c=[a+x*w/2*i+y*h/2*k for i,k in ((-1,-1),(1,-1),(1,1),(-1,1))]+[b+x*w/2*i+y*h/2*k for i,k in ((-1,-1),(1,-1),(1,1),(-1,1))]; m=(a+b)/2
    for q in ((0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(0,1,2,3),(4,5,6,7)):
        p=np.array([c[k] for k in q]); n_=np.cross(p[1]-p[0],p[2]-p[0]); t=[(0,1,2),(0,2,3)] if n_@(p.mean(0)-m)>0 else [(0,2,1),(0,3,2)]; n_/=np.linalg.norm(n_); L_=min(1,np.linalg.norm(b-a)/.47); add(p,[(412,260),(412,292),(412+94*L_,292),(412+94*L_,260)] if q[1]-q[0]!=1 or q[2]-q[1]!=1 else [(412,260),(430,260),(430,292),(412,292)],sh*(1. if n_[1]>.5 else .92 if n_[2]<-.4 else .78 if n_[1]>-.5 else .6),t)
bx0,bx1,bz0,bz1=-1.593,-1.125,-.8965,-.5307; xc=(bx0+bx1)/2; TZ=(-.822,-.712,-.602); TY=(.016,.166,.312)
beam((bx0,Y+.007,(bz0+bz1)/2),(bx1,Y+.007,(bz0+bz1)/2),bz1-bz0,.014)
for k in (1,2):
    z,y=TZ[k],Y+TY[k]-.004
    for d in (-.048,-.024,0,.024,.048): beam((bx0+.006,y,z+d),(bx1-.006,y,z+d),.008 if abs(d)>.04 else .005)
for x in (bx0+.006,bx1-.006):
    beam((x,Y+.012,bz0+.016),(x,Y+TY[1]-.004,TZ[1]-.052),.009); beam((x,Y+.012,TZ[1]-.03),(x,Y+TY[2]-.004,TZ[2]-.052),.009); beam((x,Y+.012,bz1-.008),(x,Y+TY[2]-.004,TZ[2]+.052),.009)
    beam((x,Y+TY[1]-.004,TZ[1]-.056),(x,Y+TY[1]-.004,bz1-.012),.008); beam((x,Y+TY[2]-.004,TZ[2]-.056),(x,Y+TY[2]-.004,TZ[2]+.056),.008)
sj=.000895; PJ=[(0,1),(54,1),(59,7),(66,34),(69,63),(67,92),(62,112),(62,122),(66,125),(66,131),(60,140),(42,152),(24,159),(11,163),(10,170),(16,181),(16,192),(10,201),(0,204)]
for i in range(9):
    k=2-i//3; o=np.array([xc+(1-i%3)*.148,Y+TY[k],TZ[k]]); lathe('glass_dome',PJ,sj,o,18)
    x0,y0=512+(i%5)*102,256+(i//5)*128; n=16; PR=[(0,84),(30,84),(54,80),(63,73),(65,55),(61,30),(54,8),(0,6)]; a=np.linspace(0,2*np.pi,n+1); p=[];u=[];c=[]
    for q,(R_,h_) in enumerate(PR):
        jit=rng.uniform(-3,3,n+1)*(q in (1,2)); jit[-1]=jit[0]
        for m_ in range(n+1):
            p.append([R_*sj*np.sin(a[m_]),(h_+jit[m_])*sj,-R_*sj*np.cos(a[m_])]); w=abs((m_/n*4+1)%2-1)
            u.append((x0+51+R_/65*44*np.sin(a[m_]),y0+42+R_/65*36*np.cos(a[m_])) if q<3 else (x0+4+94*w,y0+6+116*np.clip((76-h_)/68,0,1))); c.append(1. if q<5 else .95 if q<6 else .85)
    p=np.array(p); t=[]
    for q in range(len(PR)-1):
        for m_ in range(n): v=q*(n+1)+m_; t+=[(v,v+1,v+n+1),(v+1,v+n+2,v+n+1)]
    f_=p[np.array(t)]; nn=np.cross(f_[:,1]-f_[:,0],f_[:,2]-f_[:,0]); g=f_.mean(1)-[0,45*sj,0]; t=[q if nn[v]@g[v]>0 else q[::-1] for v,q in enumerate(t) if np.linalg.norm(nn[v])>1e-11]; add(p+o,u,np.array(c),t)
# ───── bar_snack.glb 에 더하기 ─────
b=open(OUT,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); bn=b[28+n:]
chunk=lambda i:bn[j['bufferViews'][i]['byteOffset']:j['bufferViews'][i]['byteOffset']+j['bufferViews'][i]['byteLength']]
FU=json.loads(json.dumps(j)); keep=[i for i,m in enumerate(FU['meshes']) if not m['name'].startswith('treat_')][:2]
out=b'';vw=[];ac=[];ms=[];mt=[];ig=[];tx=[]
def view(d,t=None):
    global out; v={'buffer':0,'byteOffset':len(out),'byteLength':len(d)}; t and v.update(target=t); vw.append(v); out+=d+b'\0'*(-len(d)%4); return len(vw)-1
def acc(a,ty,ct,tg,mm=False):
    ac.append({'bufferView':view(a.tobytes(),tg),'componentType':ct,'count':a.size if ty=='SCALAR' else len(a),'type':ty,**({'min':a.min(0).tolist(),'max':a.max(0).tolist()} if mm else {})}); return len(ac)-1
def image(d): ig.append({'bufferView':view(d),'mimeType':'image/webp'}); tx.append({'extensions':{'EXT_texture_webp':{'source':len(ig)-1}},'sampler':0}); return len(tx)-1
for i in keep:
    m=j['meshes'][i]; q=m['primitives'][0]; M=j['materials'][q['material']]; get=lambda k,dt,w:np.frombuffer(chunk(j['accessors'][k]['bufferView']),dt).reshape(-1,w)
    P,uv,t=get(q['attributes']['POSITION'],'<f4',3),get(q['attributes']['TEXCOORD_0'],'<f4',2),get(q['indices'],'<u2',3)
    if m['name']=='confiserie_props':  # 뿌연 사탕병(그림 자리 1024~1536 × 아래 512)만 뺌
        U_=uv*[2048,1024]; ij=(U_[:,0]>1024)&(U_[:,0]<1536)&(U_[:,1]>512)&(P[:,0]<-.78)&(P[:,0]>-1.06); ij|=U_[:,0]<1020; t=t[~ij[t].all(1)]; us=np.unique(t); mp=np.zeros(len(P),int); mp[us]=np.arange(len(us)); P,uv,t=P[us],uv[us],mp[t].astype('<u2')
    ti=image(chunk(j['images'][j['textures'][M['pbrMetallicRoughness']['baseColorTexture']['index']]['extensions']['EXT_texture_webp']['source']]['bufferView'])); M['pbrMetallicRoughness']['baseColorTexture']['index']=ti; mt.append(M)
    ms.append({'name':m['name'],'primitives':[{'attributes':{'POSITION':acc(P,'VEC3',5126,34962,True),'TEXCOORD_0':acc(uv,'VEC2',5126,34962)},'indices':acc(t,'SCALAR',5123,34963),'material':len(mt)-1}]}); print(m['name'],len(t))
p,u,c,t=np.concatenate(V),np.concatenate(U),np.concatenate(C),np.concatenate(T); lin=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); key,ix,inv=np.unique(np.round(np.c_[p,u,c],5),axis=0,return_index=True,return_inverse=True)
bf=io.BytesIO(); Image.fromarray(AS).save(bf,'WEBP',quality=92,method=6); Image.fromarray(AT).save('/tmp/px/treat.png'); mt.append({'name':'treat_food','pbrMetallicRoughness':{'baseColorTexture':{'index':image(bf.getvalue())},'metallicFactor':0,'roughnessFactor':1},'extensions':{'KHR_materials_unlit':{}}})
ms.append({'name':'treat_food','primitives':[{'attributes':{'POSITION':acc(p[ix].astype('<f4'),'VEC3',5126,34962,True),'TEXCOORD_0':acc((u[ix]*[1,2]).astype('<f4'),'VEC2',5126,34962),'COLOR_0':acc(lin[ix].astype('<f4'),'VEC3',5126,34962)},'indices':acc(inv.ravel()[t].astype('<u2'),'SCALAR',5123,34963),'material':len(mt)-1}]}); print('treat_food',len(t))
for nm in ('glass_stand','glass_dome'):
    L=[g for g in G if g[0]==nm]; k0=0; ps,ns,ts=[],[],[]
    for _,p,q,t in L: ps.append(p); ns.append(q); ts.append(t+k0); k0+=len(p)
    mt.append({'name':nm,'pbrMetallicRoughness':{'baseColorFactor':[.9,.92,.92,.22],'metallicFactor':0,'roughnessFactor':.1},'alphaMode':'BLEND','doubleSided':True})
    ms.append({'name':'treat_'+nm,'primitives':[{'attributes':{'POSITION':acc(np.concatenate(ps).astype('<f4'),'VEC3',5126,34962,True),'NORMAL':acc(np.concatenate(ns).astype('<f4'),'VEC3',5126,34962)},'indices':acc(np.concatenate(ts).astype('<u2'),'SCALAR',5123,34963),'material':len(mt)-1}]}); print(nm,sum(map(len,ts)))
j.update(meshes=ms,materials=mt,images=ig,textures=tx,accessors=ac,bufferViews=vw,buffers=[{'byteLength':len(out)}],nodes=[{'name':m['name'],'mesh':i} for i,m in enumerate(ms)],scenes=[{'nodes':list(range(len(ms)))}])
q=json.dumps(j,separators=(',',':')).encode(); q+=b' '*(-len(q)%4); open(OUT,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(q)+len(out))+struct.pack('<I4s',len(q),b'JSON')+q+struct.pack('<I4s',len(out),b'BIN\0')+out)

# ───── 에클레르 접시(카페용) → models/cafe/eclair_tray.glb ─────
def eclair(M,o,L=.135,W=.043,H=.040,nl=14,na=14):
    p,u,c=[],[],[]
    for i in range(nl+1):
        x=-1+2*i/nl; x=np.sin(x*np.pi/2)*.999; f=(1-abs(x)**3.2)**.5
        for j in range(na+1):
            a=2*np.pi*j/na; y=np.sin(a); z=np.cos(a); p.append([x*L/2,H/2+H/2*f*np.sign(y)*abs(y)**.8,W/2*f*np.sign(z)*abs(z)**.85])
            d=(np.degrees(a)+360)%360; d=d if d<=115 else (230-d if d<=230 else (d-360 if d>345 else -15)); v=np.clip((115-d)/130,0,1); u.append([530+476*(x+1)/2,264+240*v]); c.append(1. if y>-.2 else .55)
    t=[]
    for i in range(nl):
        for j in range(na): k=i*(na+1)+j; t+=[(k,k+1,k+na+1),(k+1,k+na+2,k+na+1)]
    p=np.array(p); f=p[np.array(t)]; n=np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]); g=f.mean(1)-[0,H/2,0]; t=[q if n[i]@g[i]>0 else q[::-1] for i,q in enumerate(t) if np.linalg.norm(n[i])>1e-10]; add(p@M.T+o,u,c,t)

bf=io.BytesIO(); Image.fromarray(AT).save(bf,'WEBP',quality=92,method=6)
def save(path):
    global out,vw,ac,ig,tx
    out=b'';vw,ac,ig,tx=[],[],[],[]; p,u,c,t=np.concatenate(V),np.concatenate(U),np.concatenate(C),np.concatenate(T); lin=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
    mt=[{'name':'treat_food','pbrMetallicRoughness':{'baseColorTexture':{'index':image(bf.getvalue())},'metallicFactor':0,'roughnessFactor':1},'extensions':{'KHR_materials_unlit':{}}}]
    ms=[{'name':'treat_food','primitives':[{'attributes':{'POSITION':acc(p.astype('<f4'),'VEC3',5126,34962,True),'TEXCOORD_0':acc(u.astype('<f4'),'VEC2',5126,34962),'COLOR_0':acc(lin.astype('<f4'),'VEC3',5126,34962)},'indices':acc(t.astype('<u2'),'SCALAR',5123,34963),'material':0}]}]; k=len(t)
    for nm,p,q,t in G:
        mt.append({'name':nm,'pbrMetallicRoughness':{'baseColorFactor':[.9,.92,.92,.22],'metallicFactor':0},'alphaMode':'BLEND','doubleSided':True}); ms.append({'name':'treat_'+nm,'primitives':[{'attributes':{'POSITION':acc(p.astype('<f4'),'VEC3',5126,34962,True),'NORMAL':acc(q.astype('<f4'),'VEC3',5126,34962)},'indices':acc(t.astype('<u2'),'SCALAR',5123,34963),'material':len(mt)-1}]}); k+=len(t)
    J=dict(j); J.update(meshes=ms,materials=mt,images=ig,textures=tx,accessors=ac,bufferViews=vw,buffers=[{'byteLength':len(out)}],nodes=[{'name':m['name'],'mesh':i} for i,m in enumerate(ms)],scenes=[{'nodes':list(range(len(ms)))}]); q=json.dumps(J,separators=(',',':')).encode(); q+=b' '*(-len(q)%4)
    open(path,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(q)+len(out))+struct.pack('<I4s',len(q),b'JSON')+q+struct.pack('<I4s',len(out),b'BIN\0')+out); print(path,k)
Y=0; V,U,C,T,G=[],[],[],[],[]
o=cloche(.41,0,0,.60,.70)  # 크게 4개 + 낮은 유리돔(12/23 21:51 서인님)
for i in range(4): M=rot('y',np.pi/2-.72); eclair(M,o+M@np.array([rng.uniform(-.004,.004),0,(i-1.5)*.0705]),.238 if i in (1,2) else .196,.071,.066,18)
save('box/models/cafe/eclair_tray.glb')
# ───── 홀케이크 돔: 앞(-Z)으로 조각을 뺀 모양 ─────
V,U,C,T,G=[],[],[],[],[]; o=cloche(.33,0,0,1.,1.); Rc,Hc=.116,.082
aL,aR=np.radians(-25.8),np.radians(37.6); tip=np.array([.006*Rc,.14*Rc]); an=np.linspace(aR,2*np.pi+aL,33)  # 각도 0 = 앞, 사진 오른쪽 = +각도
XZ=lambda a,r_=Rc:np.stack([-r_*np.sin(a),-r_*np.cos(a)],1)  # 앞에서 볼 때 오른쪽 = -X
rim=XZ(an); tx_=np.array([-tip[0],tip[1]]); uvt=lambda q:np.stack([128-q[:,0]/Rc*126,640-q[:,1]/Rc*126],1)
pt=np.vstack([tx_[None],rim]); add(np.c_[pt[:,0],np.full(len(pt),Hc),pt[:,1]]+o,uvt(pt),1.,[(0,i+1,i+2) if np.cross(np.r_[rim[i]-tx_,0],np.r_[rim[i+1]-tx_,0])[2]<0 else (0,i+2,i+1) for i in range(32)])
m=33; uu=258+380*np.abs((np.linspace(0,4,m)*.5)%2-1); p_=np.r_[np.c_[rim[:,0],np.full(m,Hc),rim[:,1]],np.c_[rim[:,0],np.zeros(m),rim[:,1]]]; t=[]
for i in range(m-1): t+=[(i,i+1,m+i),(i+1,m+i+1,m+i)]
f=p_[np.array(t)]; nn=np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]); t=[q if nn[i][[0,2]]@f[i].mean(0)[[0,2]]>0 else q[::-1] for i,q in enumerate(t)]
add(p_+o,np.r_[np.c_[uu,np.full(m,662)],np.c_[uu,np.full(m,858)]],np.r_[np.full(m,1.),np.full(m,.93)],t)
for e_,x0,fl in ((rim[-1],256,0),(rim[0],448,1)):  # 왼쪽 단면 · 오른쪽 단면
    a_,b_=(e_,tx_) if not fl else (tx_,e_); q=[[a_[0],Hc,a_[1]],[b_[0],Hc,b_[1]],[b_[0],0,b_[1]],[a_[0],0,a_[1]]]; add(np.array(q)+o,[(x0+2,514),(x0+190,514),(x0+190,650),(x0+2,650)],[1.,.90,.80,.92] if not fl else [.90,1.,.92,.80],[(0,3,1),(1,3,2)])
for a in np.linspace(aR+.13,2*np.pi+aL-.13,17):  # 크림 장식
    c_=XZ(np.array([a]),Rc*.87)[0]; k_=9; q=np.linspace(0,2*np.pi,k_+1); rr=.0125; ps=[[c_[0],Hc+.0135,c_[1]]]+[[c_[0]+.62*rr*np.cos(z),Hc+.0095,c_[1]+.62*rr*np.sin(z)] for z in q]+[[c_[0]+rr*np.cos(z),Hc-.0005,c_[1]+rr*np.sin(z)] for z in q]; us=[[688,560]]+[[688+24*np.cos(z+a),560+24*np.sin(z+a)] for z in q]+[[688+42*np.cos(z+a),560+42*np.sin(z+a)] for z in q]; t=[]
    for i in range(k_): t+=[(0,2+i,1+i),(1+i,2+i,k_+2+i),(2+i,k_+3+i,k_+2+i)]
    add(np.array(ps)+o,us,[1.]+[1.]*(k_+1)+[.88]*(k_+1),t)
save('box/models/cafe/cake_cloche.glb')
