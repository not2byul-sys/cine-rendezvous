# 레트로 가발 조각 도구 — python3 hair_wigs.py out.json → box/hair_wigs.js 의 D
import numpy as np, base64, json, sys
from skimage.measure import marching_cubes
import fast_simplification as fs
from scipy.ndimage import map_coordinates
H=.0125; pi=np.pi
def grid(long=False):
    global X0,Y0,Z0,X,Y,Z,AZ,AA,HEAD
    X0,Y0,Z0=-.86,(.10 if long else .94),-1.02; NX,NY,NZ=138,(200 if long else 132),146
    X,Y,Z=[q.astype(np.float32) for q in np.meshgrid(X0+H*np.arange(NX),Y0+H*np.arange(NY),Z0+H*np.arange(NZ),indexing='ij')]; AZ=np.arctan2(X,Z); AA=np.abs(AZ); HEAD=ell((0,1.6,0),(.446,.499,.446))
def ell(c,r):
    a=[(X-c[0])/r[0],(Y-c[1])/r[1],(Z-c[2])/r[2]]; k0=np.sqrt(sum(q*q for q in a))+1e-6; k1=np.sqrt(sum((q/s)**2 for q,s in zip(a,r)))+1e-6; return k0*(k0-1)/k1
def cap(a,b,ra,rb):
    a=np.array(a);b=np.array(b);d=b-a;t=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/(d@d),0,1); return np.sqrt((X-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)-(ra+(rb-ra)*t)
def tubeP(P,R):
    d=None
    for i in range(len(P)-1): q=cap(P[i],P[i+1],R[i],R[i+1]); d=q if d is None else su(d,q,.03)
    return d
def su(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def sx(a,b,k): return -su(-a,-b,k)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def curve(P): P=sorted(P); return lambda q: np.interp(q,[p[0] for p in P],[p[1] for p in P])
def smooth(P,n=200):
    from scipy.interpolate import PchipInterpolator as I
    P=sorted(P); f=I([p[0] for p in P],[p[1] for p in P]); xs=np.linspace(P[0][0],P[-1][0],n); ys=f(xs); return lambda q: np.interp(q,xs,ys)
def cut(d,line,k=.045,tip=0,core=.045,signed=False):
    """앞 헤어라인: line(각도)→높이. 그보다 아래·앞쪽을 도려냄. 머리통 속은 남김"""
    f=smooth(line); q=AZ if signed else AA; y=f(q)+tip; e=.01; s=(f(q+e)-f(q-e))/(2*e)/.5
    a=(Y-y)/np.sqrt(1+s*s); c=np.maximum(a,-(HEAD+core)); return sx(d,-c,k)
# 결: u 가 같은 곳이 한 가닥. 굵은 가닥 + 잔결
def clump(u,n,p=.75,jit=.22,seed=0):
    v=u*n+jit*np.sin(u*n*1.7+seed)+jit*.6*np.sin(u*n*.73+seed*2.1); return np.abs(np.cos(pi*v))**p
def strand(u,n,seed=0,fine=.35): return (1-fine)*clump(u,n,seed=seed)+fine*clump(u,n*2.6,1,.1,seed+3)
def crown(c=(0,-.10)): return np.arctan2(X-c[0],Z-c[1])/(2*pi)
def part(px,za,zb,k=.42):
    zp=np.clip(Z,za,zb); return (np.arctan2(Z-zp,np.abs(X-px)+1e-3)/(2*pi)+zp*k)*np.where(X>px,1,-1)
def back(yc=1.62): return np.arctan2(X,Y-yc)/(2*pi)
def groove(px,za,zb,w=.018,dep=.03): # 가르마 홈
    zz=np.clip(Z,za,zb); d=np.sqrt((X-px)**2+(Z-zz)**2); return dep*np.exp(-(d/w)**2)*(Y>1.8)
def bottom(d,P,k=.05,tip=0): f=smooth(P); return sx(d,(f(AA)+tip)-Y,k)
FULL=[(0,0)]
S={}
def style(f): S[f.__name__]=f; return f
EAR_OPEN=[(0,1.80),(.55,1.79),(.95,1.72),(1.12,1.60),(1.2,1.50),(1.3,1.48),(1.38,1.62),(1.75,1.62),(1.95,1.45),(2.2,1.27),(pi,1.24)]
def nape(d,line,tip=0,k=.04): # 귀가 보이는 짧은 머리: 옆·뒤 아래 선까지 한 줄로
    return cut(d,line,k,tip)
@style
def short(): # 옆 가르마 + 살짝 넘긴 앞머리(60년대 신사 머리)
    u=part(.19,-.2,.42); g=strand(u,15,1); d=ell((0,1.625,-.015),(.495,.515,.50)); d=su(d,ell((-.10,2.0,.17),(.36,.155,.30)),.12); d=su(d,ell((-.17,1.98,.33),(.23,.115,.15)),.08); d=d-.022*g+groove(.19,-.2,.42)
    return nape(d,EAR_OPEN,.03*(g-.5)),g
@style
def pixie_seberg(): # 세버그 픽시: 소년처럼 바짝 자른 머리, 옆으로 빗은 짧은 앞머리 가닥
    u=part(.17,-.30,.36,.45); g=strand(u,14,2,.3); d=ell((0,1.612,-.012),(.472,.505,.478)); d=su(d,ell((-.05,1.93,.18),(.35,.13,.27)),.10)-.03*g+groove(.17,-.3,.36,.016,.02)
    L=[(-pi,1.30),(-2.3,1.33),(-1.95,1.45),(-1.72,1.63),(-1.36,1.64),(-1.24,1.44),(-1.13,1.47),(-1.02,1.62),(-.8,1.745),(-.35,1.79),(.1,1.83),(.4,1.845),(.8,1.79),(1.02,1.66),(1.13,1.47),(1.24,1.44),(1.36,1.64),(1.72,1.63),(1.95,1.45),(2.3,1.33),(pi,1.30)]
    return cut(d,L,.03,.10*(g-.5)*ss(1.05,.75,AA)+.06*(g-.5)*ss(1.7,2.1,AA),signed=True),g
@style
def slick(): # 포마드로 붙여 넘긴 올백
    g=strand(back(),24,4,.25); d=ell((0,1.63,-.03),(.487,.505,.505)); d=su(d,ell((0,1.96,.12),(.33,.13,.33)),.12)-.018*g; d=su(d,ell((0,1.40,-.36),(.22,.13,.13)),.08)
    return nape(d,[(0,1.86),(.45,1.85),(.8,1.80),(1.0,1.70),(1.12,1.54),(1.22,1.50),(1.36,1.62),(1.75,1.62),(1.95,1.44),(2.3,1.28),(pi,1.25)]),g
@style
def pomp(): # 50년대 퐁파두르: 높이 말아 올린 앞머리 + 덕테일
    u=back(1.60); g=strand(u,19,5,.3); d=ell((0,1.625,-.03),(.492,.51,.50)); roll=ell((0,2.12,.22),(.36,.235,.30)); roll=sx(roll,-ell((0,1.90,.60),(.30,.13,.16)),.08)
    d=su(d,roll,.13); d=su(d,ell((0,2.05,-.08),(.36,.19,.34)),.12); d=su(d,ell((0,1.44,-.43),(.17,.20,.10)),.09)-.027*g; d=d+.028*np.exp(-(X/.022)**2)*(Z<-.3)*(Y<1.75)
    return nape(d,[(0,1.885),(.45,1.87),(.8,1.80),(1.0,1.68),(1.1,1.48),(1.2,1.42),(1.33,1.62),(1.75,1.62),(1.95,1.42),(2.3,1.28),(pi,1.24)]),g
@style
def mop(): # 비틀스 모프톱
    u=crown((0,-.12)); g=strand(u,19,6); d=ell((0,1.66,-.005),(.55,.545,.545))-.024*g; d=su(d,ell((0,1.42,-.24),(.40,.24,.24)),.1)
    return nape(d,[(0,1.70),(.5,1.69),(.85,1.64),(1.1,1.50),(1.35,1.43),(1.8,1.42),(2.1,1.30),(pi,1.22)],.05*(g-.5)),g
@style
def bob(): # 칼단발: 결이 곧고 끝을 자로 자른 듯한 턱선 단발, 옆 가르마
    u=part(.15,-.25,.42,.5); g=strand(u,30,8,.2); d=ell((0,1.655,-.02),(.53,.54,.53)); R=smooth([(1.0,.565),(1.2,.56),(1.45,.542),(1.62,.515),(1.8,.45),(2.6,.30)])(Y); r=np.sqrt(X**2+((Z+.03)/.955)**2); body=np.maximum(r-R,Y-1.80); d=su(d,body,.09)-.011*g+groove(.15,-.25,.42)
    d=bottom(d,[(0,1.205),(pi,1.235)],.012); return cut(d,[(-pi,.8),(-1.20,.9),(-1.08,1.18),(-.98,1.45),(-.72,1.68),(-.2,1.79),(.15,1.845),(.5,1.79),(.84,1.66),(1.0,1.45),(1.08,1.18),(1.20,.9),(pi,.8)],.025,signed=True),g
@style
def flip(): # 60년대 플립: 부풀린 정수리 + 바깥으로 말려 올라간 끝
    u=part(-.16,-.22,.38,.5); g=strand(u,17,9); d=ell((0,1.70,-.04),(.53,.565,.54)); d=su(d,ell((0,2.08,-.10),(.36,.18,.32)),.13); d=su(d,ell((0,1.42,-.07),(.485,.34,.44)),.10)
    th=np.arctan2(X,Z+.06); r=np.sqrt(X**2+(Z+.06)**2); prof=None
    for (a,b),(c,e),ra,rb in (((.455,1.34),(.50,1.235),.075,.07),((.50,1.235),(.575,1.205),.07,.058),((.575,1.205),(.625,1.265),.058,.034)):
        dr,dy=c-a,e-b; t=np.clip(((r-a)*dr+(Y-b)*dy)/(dr*dr+dy*dy),0,1); q=np.sqrt((r-a-t*dr)**2+(Y-b-t*dy)**2)-(ra+(rb-ra)*t); prof=q if prof is None else su(prof,q,.02)
    prof=sx(prof,(.98-np.abs(th))*.5,.05); d=su(d,prof,.05); d=su(d,ell((.12,2.02,.18),(.34,.13,.26)),.1)-.026*g+groove(-.16,-.22,.38)
    d=bottom(d,[(0,1.14),(pi,1.14)],.03); return cut(d,[(-pi,.8),(-1.24,.9),(-1.04,1.38),(-.8,1.67),(-.42,1.83),(-.15,1.81),(.3,1.72),(.75,1.66),(1.04,1.38),(1.24,.9),(pi,.8)],.05,.03*(g-.5),signed=True),g
@style
def bangs_annakarina(): # 안나 카리나: 눈썹 위 일자 앞머리 + 어깨 위 긴 단발
    u=crown((0,-.06)); g=strand(u,21,10); d=ell((0,1.68,-.03),(.535,.55,.54)); d=su(d,ell((0,1.40,-.10),(.545,.38,.46)),.14); d=su(d,ell((0,2.02,-.12),(.37,.18,.33)),.14)-.024*g
    d=bottom(d,[(0,1.10),(pi,1.08)],.10,.02*(g-.5)); return cut(d,[(0,1.69),(.55,1.685),(.80,1.66),(.93,1.50),(1.06,1.25),(1.2,.85),(pi,.7)],.035,.022*(g-.5)),g
@style
def curtainbang(): # 바르도: 반묶음처럼 부풀린 정수리, 양옆으로 갈라 내린 앞머리, 긴 머리
    u=part(0,-.05,.40,.5); g=strand(u,16,11); g=g; d=ell((0,1.67,-.03),(.53,.54,.54)); d=su(d,ell((0,2.10,-.10),(.37,.23,.33)),.12); d=su(d,ell((0,1.36,-.13),(.56,.42,.43)),.14)
    d=d-.028*g+groove(0,.12,.40,.02,.035)-.012*np.sin(Y*17+AA*2)*ss(1.6,1.3,Y); d=bottom(d,[(0,1.03),(pi,1.0)],.09,.04*(g-.5))
    return cut(d,[(0,1.865),(.2,1.80),(.5,1.70),(.78,1.58),(.93,1.45),(1.06,1.2),(1.18,.85),(pi,.7)],.045,.04*(g-.5)),g
def waves(v,k): return np.sin(v*k)
@style
def wavy(): # 40~50년대 세팅 웨이브: 가로로 굽이치는 S결, 어깨 길이
    v=(Y+.09*AA)*14.5; w=np.sin(v); u=part(.15,-.2,.40,.5)+.020*np.sin(v+1.4)*ss(1.95,1.7,Y); g=strand(u,16,12); lo=ss(1.96,1.76,Y); d=ell((0,1.665,-.03),(.52,.54,.525)); d=su(d,ell((0,1.40,-.12),(.60,.36,.45)),.13); d=su(d,ell((-.13,2.0,.2),(.33,.13,.25)),.1)
    d=d-.022*g-.044*w*lo+groove(.15,-.2,.4); d=bottom(d,[(0,1.10),(pi,1.06)],.12,.03*(g-.5)); return cut(d,[(-pi,.7),(-1.24,.85),(-1.06,1.3),(-.88,1.60),(-.5,1.74),(0,1.80),(.35,1.84),(.8,1.70),(1.06,1.3),(1.24,.85),(pi,.7)],.05,.03*w,signed=True),.65*g+.35*(w*.5+.5)
@style
def wavy_sidepart(): # 베로니카 레이크: 깊은 옆 가르마, 한쪽 눈가로 크게 흐르는 물결
    A=AZ*np.cos(AZ/2)**.6; v=(Y+.16*A)*11.5; w=np.sin(v); u=part(.25,-.2,.38,.5)+.024*np.sin(v+1.4)*ss(1.95,1.7,Y); g=strand(u,15,13); lo=ss(1.97,1.78,Y); d=ell((-.02,1.67,-.03),(.53,.545,.53)); d=su(d,ell((-.02,1.34,-.11),(.56,.42,.45)),.13); d=su(d,ell((-.14,2.02,.17),(.36,.16,.29)),.1); d=su(d,ell((-.36,1.60,.20),(.17,.40,.20)),.1)
    d=d-.022*g-.044*w*lo+groove(.25,-.2,.38); d=bottom(d,[(0,1.03),(pi,1.02)],.10,.03*(g-.5)); return cut(d,[(-pi,.7),(-1.05,.8),(-.86,1.2),(-.70,1.48),(-.45,1.68),(0,1.79),(.42,1.85),(.85,1.70),(1.06,1.35),(1.22,.85),(pi,.7)],.05,.03*w,signed=True),.65*g+.35*(w*.5+.5)
@style
def curly(): # 굵은 세팅 컬: 롤러로 만 듯한 큰 컬 덩어리
    rng=np.random.RandomState(3); d=ell((0,1.65,-.03),(.48,.50,.48)); n=34; acc=np.zeros_like(X); best=np.full_like(X,9)
    for i in range(n):
        yy=1-2*(i+.5)/n; ph=i*2.39996+.35; r=np.sqrt(1-yy*yy); q=np.array([r*np.sin(ph),yy,r*np.cos(ph)]); c=np.array([0,1.66,-.03])+q*np.array([.455,.48,.45]); a=np.arctan2(q[0],q[2])
        if c[1]<1.27 or (abs(a)<1.0 and c[1]<1.82): continue
        R=.175+.022*rng.rand(); D=np.sqrt((X-c[0])**2+(Y-c[1])**2+(Z-c[2])**2)
        t=np.cross(q,[0,1,0]) if abs(q[1])<.9 else np.array([1,0,0]); t=t/np.linalg.norm(t); b=np.cross(q,t); du=(X-c[0])*t[0]+(Y-c[1])*t[1]+(Z-c[2])*t[2]; dv=(X-c[0])*b[0]+(Y-c[1])*b[1]+(Z-c[2])*b[2]; rr=np.sqrt(du*du+dv*dv); s=(.5+.5*np.cos(2*pi*rr/.088+np.arctan2(dv,du)*(1 if i%2 else -1)))**.8
        m=D-R-.024*s; near=m<best; acc=np.where(near,s,acc); best=np.where(near,m,best); d=su(d,m,.018)
    return cut(d,[(0,1.76),(.6,1.74),(.9,1.62),(1.05,1.42),(1.25,1.30),(1.7,1.26),(pi,1.2)],.03),acc
@style
def pony(): # 오드리 헵번: 높이 묶은 포니테일 + 눈썹 위로 짧고 도톰한 앞머리(가닥 끝이 갈라짐)
    g=strand(back(1.62),20,14,.3); d=ell((0,1.63,-.02),(.49,.515,.50)); d=su(d,ell((0,1.96,-.12),(.33,.18,.33)),.12)-.021*g
    d=cut(d,[(0,1.90),(.5,1.86),(.8,1.78),(.97,1.66),(1.1,1.50),(1.2,1.46),(1.33,1.62),(1.75,1.62),(1.95,1.46),(2.3,1.32),(pi,1.30)],.04)
    uf=np.arctan2(X,Z+.35)/(2*pi); gf=strand(uf,38,21,.25); f=ell((0,1.70,.03),(.505,.33,.495)); f=np.maximum(f,-(Z-.10)); f=np.maximum(f,Y-1.99); f=f-.022*gf; f=cut(f,[(0,1.715),(.35,1.71),(.62,1.695),(.82,1.66),(.95,1.75),(1.05,1.95),(pi,2.0)],.02,-.060*(gf-.62)); d2=su(d,f,.035)
    P=[(0,1.98,-.45),(0,2.02,-.60),(0,1.90,-.76),(0,1.66,-.80),(0,1.42,-.74),(0,1.30,-.78),(0,1.31,-.90)]; t=tubeP(P,[.085,.13,.165,.165,.13,.09,.035]); ga=strand(np.arctan2(X,Z+.72)/(2*pi)+.03*np.sin(Y*9),11,3); t=t-.022*ga; return np.minimum(d2,su(d2,t,.03)),np.where(t<d2,ga,np.where(f<d,gf,g))
@style
def twiggy(): # 트위기(1966): 아주 짧고 머리에 착 붙는 보이시 커트. 깊은 옆 가르마에서 앞머리를 이마 위로 매끈하게 빗어 내리고, 귀 앞은 뾰족한 구레나룻
    u=part(.25,-.34,.42,.62); g=strand(u,26,31,.25); d=ell((0,1.605,-.012),(.466,.505,.474)); d=su(d,ell((-.09,1.925,.17),(.33,.115,.28)),.10)-.011*g+groove(.25,-.34,.46,.014,.034)
    L=[(-pi,1.24),(-2.3,1.26),(-1.98,1.42),(-1.76,1.62),(-1.40,1.63),(-1.30,1.46),(-1.20,1.36),(-1.08,1.50),(-.95,1.64),(-.70,1.70),(-.35,1.755),(.05,1.83),(.38,1.925),(.62,1.88),(.92,1.70),(1.08,1.50),(1.20,1.36),(1.30,1.46),(1.40,1.63),(1.76,1.62),(1.98,1.42),(2.3,1.26),(pi,1.24)]
    return cut(d,L,.024,.045*(g-.5)*ss(1.05,.6,AA),signed=True),g
@style
def part28(): # 2:8 가르마: 한쪽으로 깊게 가른 신사 머리, 옆은 바짝
    u=part(.265,-.28,.40,.55); g=strand(u,21,17,.3); d=ell((0,1.62,-.015),(.482,.505,.49)); d=su(d,ell((-.10,1.99,.10),(.35,.15,.34)),.10); d=su(d,ell((-.20,1.96,.31),(.21,.115,.15)),.07)-.017*g+groove(.265,-.28,.44,.018,.042)
    return cut(d,[(-pi,1.25),(-2.2,1.27),(-1.95,1.45),(-1.75,1.62),(-1.38,1.62),(-1.3,1.50),(-1.2,1.50),(-1.12,1.60),(-.95,1.74),(-.5,1.82),(0,1.85),(.5,1.86),(.95,1.76),(1.12,1.60),(1.2,1.50),(1.3,1.50),(1.38,1.62),(1.75,1.62),(1.95,1.45),(2.2,1.27),(pi,1.25)],.03,signed=True),g
def teased(): # 머리띠 뱅의 바탕
    g=strand(crown((0,-.06)),21,22); d=ell((0,1.675,-.03),(.53,.545,.535)); d=su(d,ell((0,2.07,-.20),(.38,.21,.31)),.12); d=su(d,ell((0,1.42,-.10),(.53,.34,.46)),.13); r=np.sqrt(X**2+(Z+.08)**2); lip=np.sqrt(((r-.53)/.085)**2+((Y-1.17)/.06)**2)-1; lip=sx(lip*.06,(1.0-AA)*.5,.05); return su(d,lip,.06),g
@style
def band_bang(): # 머리띠 + 일자 앞머리, 끝은 살짝 바깥으로
    d,g=teased(); d=d-.023*g; d=bottom(d,[(0,1.12),(pi,1.11)],.05,.02*(g-.5)); return cut(d,[(0,1.69),(.55,1.685),(.80,1.66),(.93,1.50),(1.06,1.25),(1.2,.85),(pi,.7)],.035,.022*(g-.5)),g
def band(): # 머리띠(따로 색을 칠함)
    d,g=teased(); d=d-.012; q=Z-.10-(Y-2.0)*.30; s=np.maximum(np.abs(q)-.062,1.34-Y); return sx(d-.022,s,.02),np.ones_like(X)
def long_(aF,yf,yb,n,seed,bang):
    """어깨를 지나 가슴 · 등으로 떨어지는 긴 머리. 몸통(머리 좌표에서 잰 값: 목 .45, 가슴 .60)을 비켜 가고 팔 자리는 비움"""
    u=crown((0,-.06)) if bang else part(0,-.30,.44,.45); g=strand(u,n,seed,.3); d=ell((0,1.655,-.03),(.52,.545,.53)); a=np.arctan2(X,Z); aa=np.abs(a); gl=strand(a/(2*pi),n+6,seed+4,.3)
    Rx=smooth([(.05,.72),(.6,.715),(.85,.68),(1.0,.605),(1.15,.545),(1.3,.522),(1.5,.518),(1.66,.485),(1.85,.40),(2.6,.3)])(Y); Rz=smooth([(.05,.69),(.6,.685),(.85,.655),(1.0,.585),(1.15,.53),(1.3,.505),(1.5,.495),(1.66,.465),(1.85,.38),(2.6,.3)])(Y)
    z=Z+.03*ss(1.0,1.5,Y); t=np.sqrt((X/Rx)**2+(z/Rz)**2); m=(t-1)*np.minimum(Rx,Rz)*.92; o=np.maximum(m,Y-1.86); mix=ss(1.35,1.05,Y); G=g*(1-mix)+gl*mix; d=su(d,o,.09)-.018*G+(0 if bang else groove(0,-.30,.46,.018,.034))
    inner=m+.105; d=sx(d,-inner-3*ss(1.08,1.25,Y),.03)
    f=smooth(aF)(Y); d=sx(d,(f-aa)*.55-3*ss(1.16,1.32,Y),.045); arm=np.minimum((aa-1.20)*.6,(2.0-aa)*.6); arm=np.minimum(arm,(.97-Y)); d=sx(d,arm,.06)
    yb_=yb+(yf-yb)*ss(1.7,1.4,aa)+.035*(gl-.5); d=sx(d,yb_-Y,.04 if not bang else .02); return d,G
def cutup(d,line,k,tip=0): # 얼굴 쪽 선은 턱 위까지만
    f=smooth(line); y=f(AA)+tip; e=.01; s_=(f(AA+e)-f(AA-e))/(2*e)/.5; c=np.maximum(np.maximum((Y-y)/np.sqrt(1+s_*s_),-(HEAD+.045)),1.05-Y); return sx(d,-c,k)
@style
def gypsy_long(): # 집시: 가운데 가르마, 가슴까지 곧게 떨어지는 긴 생머리
    d,g=long_([(0,.60),(.6,.62),(.9,.72),(1.1,.90),(1.3,.95)],.42,.24,20,31,False); return cutup(d,[(0,1.88),(.22,1.82),(.5,1.70),(.74,1.55),(.86,1.38),(.95,1.14),(1.02,.6),(pi,.1)],.035),g
@style
def bang_long(): # 일자 앞머리 + 긴 생머리
    d,g=long_([(0,.70),(.6,.72),(.9,.80),(1.1,.92),(1.3,.97)],.46,.26,24,41,True); return cutup(d,[(0,1.69),(.55,1.685),(.78,1.66),(.89,1.50),(.98,1.14),(1.05,.6),(pi,.1)],.03,.02*(g-.5)),g
LONG={'gypsy_long','bang_long'}
def bake(name,tris):
    grid(name in LONG); d,g=(band if name=='_band' else S[name])(); d=np.asarray(d,np.float32); v,f,_,_=marching_cubes(d,0,spacing=(H,H,H)); v+= [X0,Y0,Z0]
    # 머리통 속에 숨는 면은 버림
    hd=np.sqrt(((v-[0,1.6,0])**2/np.array([.446,.499,.446])**2).sum(1)); keep=(hd[f]>.93).any(1); f=f[keep]
    import trimesh; m=trimesh.Trimesh(v,f,process=True); C=m.split(only_watertight=False); C=[c for c in C if len(c.faces)>300]; m=trimesh.util.concatenate(C)
    vv,ff=fs.simplify(np.asarray(m.vertices,np.float32),np.asarray(m.faces),target_count=tris,agg=3)
    gr=np.gradient(d,H); ix=((vv-[X0,Y0,Z0])/H).T; n=np.stack([map_coordinates(q,ix,order=1,mode='nearest') for q in gr],1); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    fn=np.cross(vv[ff[:,1]]-vv[ff[:,0]],vv[ff[:,2]]-vv[ff[:,0]]); 
    if (fn*n[ff[:,0]]).sum(1).mean()<0: ff=ff[:,::-1]
    # 결 음영 + 오목한 곳 그늘
    s=map_coordinates(np.asarray(g,np.float32),ix,order=1,mode='nearest'); occ=np.zeros(len(vv))
    for r in (.05,.10): occ+=np.clip(map_coordinates(d,((vv+n*r-[X0,Y0,Z0])/H).T,order=1,mode='nearest')/r,0,1)*.5
    c=np.clip(.60+.40*s,0,1)*(.62+.38*occ); return vv,ff,n,c
def main(names):
    out={}
    for k in names:
        v,f,n,c=bake(k,900 if k=='_band' else 5600 if k in LONG else 4400); q=np.round((v-[0,1.6,0])/2*32767).astype('<i2'); nn=np.round(n*127).astype('i1'); cc=np.round(np.clip(c,0,1)*255).astype('u1'); assert len(v)<65536
        out[k]=[len(v),len(f),base64.b64encode(q.tobytes()+f.astype('<u2').tobytes()+nn.tobytes()+cc.tobytes()).decode()]; print(k,len(v),len(f),v.min(0).round(2),v.max(0).round(2),flush=True)
    return out
if __name__=='__main__':
    out=main(sys.argv[2:] or list(S)+['_band']); p=sys.argv[1]
    try: old=json.load(open(p)); old.update(out); out=old
    except Exception: pass
    json.dump(out,open(p,'w'))
