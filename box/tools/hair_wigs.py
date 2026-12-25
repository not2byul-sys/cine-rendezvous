# 레트로 가발 16종 조각 도구 — python3 hair_wigs.py out.json → box/hair_wigs.js 의 D 에 넣음
import numpy as np, base64, json, sys
from skimage.measure import marching_cubes
import fast_simplification as fs
from scipy.ndimage import map_coordinates
H=.0125; X0,Y0,Z0=-.86,.94,-1.02; NX,NY,NZ=138,132,146
X,Y,Z=np.meshgrid(X0+H*np.arange(NX),Y0+H*np.arange(NY),Z0+H*np.arange(NZ),indexing='ij'); X=X.astype(np.float32);Y=Y.astype(np.float32);Z=Z.astype(np.float32)
AZ=np.arctan2(X,Z); AA=np.abs(AZ); pi=np.pi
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
HEAD=ell((0,1.6,0),(.446,.499,.446))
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
def bowl_mod(): # 사순 모드 컷: 매끈한 반구, 자로 그은 듯한 앞머리
    u=crown((0,-.08)); g=strand(u,26,7,.15); d=ell((0,1.655,0),(.56,.56,.555))-.011*g; low=ell((0,1.45,-.2),(.42,.27,.26))-.008*g; d=np.minimum(d,99)
    cap_=nape(d,[(0,1.685),(.8,1.68),(1.2,1.60),(1.6,1.50),(2.1,1.44),(pi,1.42)],0,.03); low=nape(low,[(0,1.7),(1.2,1.6),(1.7,1.5),(2.0,1.32),(2.4,1.22),(pi,1.20)],0,.03)
    return np.minimum(cap_,low),g
@style
def bob(): # 턱선에서 안으로 말린 둥근 단발 + 옆으로 넘긴 앞머리
    u=part(.17,-.25,.40,.5); g=strand(u,17,8); d=ell((0,1.655,-.02),(.535,.54,.535)); body=ell((0,1.44,-.07),(.565,.32,.50)); d=su(d,body,.14); d=su(d,ell((-.12,1.99,.2),(.34,.12,.26)),.1)-.026*g+groove(.17,-.25,.4)
    d=bottom(d,[(0,1.2),(1.1,1.205),(pi,1.20)],.11,.02*(g-.5)); return cut(d,[(-pi,.8),(-1.32,.9),(-1.05,1.42),(-.75,1.66),(-.3,1.72),(.15,1.80),(.42,1.83),(.8,1.70),(1.05,1.42),(1.32,.9),(pi,.8)],.05,.03*(g-.5),signed=True),g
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
def curly(): # 푸들 컷: 동글동글 말린 핀컬 덩어리
    rng=np.random.RandomState(5); d=ell((0,1.65,-.03),(.49,.51,.49)); n=74; acc=np.zeros_like(X); best=np.full_like(X,9)
    for i in range(n):
        yy=1-2*(i+.5)/n; ph=i*2.39996; r=np.sqrt(1-yy*yy); q=np.array([r*np.sin(ph),yy,r*np.cos(ph)]); c=np.array([0,1.66,-.03])+q*np.array([.465,.50,.46]); a=np.arctan2(q[0],q[2])
        if c[1]<1.25 or (abs(a)<1.02 and c[1]<1.80): continue
        R=.114+.020*rng.rand(); D=np.sqrt((X-c[0])**2+(Y-c[1])**2+(Z-c[2])**2)
        # 소용돌이 홈
        t=np.cross(q,[0,1,0]) if abs(q[1])<.9 else np.array([1,0,0]); t=t/np.linalg.norm(t); b=np.cross(q,t); du=(X-c[0])*t[0]+(Y-c[1])*t[1]+(Z-c[2])*t[2]; dv=(X-c[0])*b[0]+(Y-c[1])*b[1]+(Z-c[2])*b[2]; rr=np.sqrt(du*du+dv*dv); s=.5+.5*np.cos(2*pi*rr/.062+np.arctan2(dv,du)*(1 if i%2 else -1)); s=s*ss(R*1.1,R*.5,rr)+.4*ss(R*.5,R*1.1,rr)
        m=D-R-.014*s; near=m<best; acc=np.where(near,s,acc); best=np.where(near,m,best); d=su(d,m,.022)
    d=cut(d,[(0,1.76),(.6,1.74),(.9,1.62),(1.05,1.42),(1.25,1.30),(1.7,1.26),(pi,1.2)],.03); return d,acc
@style
def pony(): # 60년대 하이 포니테일: 뒤로 당겨 묶고 끝이 말려 올라감
    a=(0,1.98,-.44); u=np.arctan2(X,(Y-1.98)*.8+.0001-(Z+.44)*.0+(Z+.44)*.9)/(2*pi); u=back(1.62); g=strand(u,20,14,.3); d=ell((0,1.63,-.02),(.49,.515,.50)); d=su(d,ell((0,1.95,-.10),(.33,.17,.33)),.12); d=su(d,ell((-.05,1.93,.28),(.28,.12,.20)),.1)-.021*g
    d=cut(d,[(0,1.80),(.35,1.77),(.7,1.76),(.95,1.68),(1.1,1.50),(1.2,1.46),(1.33,1.62),(1.75,1.62),(1.95,1.46),(2.3,1.32),(pi,1.30)],.04,.03*(g-.5)*ss(1,.6,AA))
    P=[(0,1.98,-.45),(0,2.02,-.60),(0,1.90,-.76),(0,1.66,-.80),(0,1.42,-.74),(0,1.30,-.78),(0,1.31,-.90)]; t=tubeP(P,[.085,.13,.165,.165,.13,.09,.035]); ga=strand(np.arctan2(X,Z+.72+0*Y)/(2*pi)+.03*np.sin(Y*9),11,3); t=t-.022*ga; return np.minimum(d,su(d,t,.03)),np.where(t<d,ga,g)
@style
def bun(): # 비하이브 올림머리: 높이 쌓은 정수리 + 옆으로 쓸어 넘긴 앞머리
    u=back(1.60); g1=strand(u,19,15,.3); d=ell((0,1.635,-.03),(.495,.515,.505)); hive=ell((0,2.14,-.12),(.375,.34,.36)); sp=np.arctan2(X,Z+.12)/(2*pi); band=.5+.5*np.cos(2*pi*((Y+.25*Z-1.92)/.19+sp)); band=band**.7; g=np.where(Y>1.98,.65*band+.35*g1,g1)
    d=su(d,hive,.10); d=su(d,ell((-.09,1.94,.33),(.30,.12,.17)),.08)-.018*g1-.017*band*ss(1.96,2.08,Y); d=su(d,ell((0,1.42,-.40),(.17,.15,.10)),.09)
    return nape(d,[(0,1.795),(.4,1.755),(.75,1.74),(.98,1.66),(1.1,1.46),(1.2,1.42),(1.33,1.62),(1.75,1.62),(1.95,1.46),(2.3,1.33),(pi,1.30)],.02*(g1-.5)),g
@style
def lowbun(): # 가운데 가르마 + 귀 위로 붙여 내린 머리 + 낮은 쉬뇽
    u=part(0,-.15,.44,.45); g=strand(u,17,16,.3); d=ell((0,1.625,-.02),(.505,.51,.50))-.018*g+groove(0,-.15,.46,.018,.03); d=cut(d,[(0,1.875),(.25,1.83),(.6,1.72),(.9,1.58),(1.15,1.47),(1.6,1.43),(1.95,1.36),(2.4,1.28),(pi,1.26)],.04)
    c=(0,1.40,-.56); b=ell(c,(.25,.195,.19)); a=np.arctan2(Y-c[1],X-c[0]); rr=np.sqrt((X-c[0])**2+((Y-c[1])*1.25)**2); sp=(.5+.5*np.cos(2*pi*rr/.085+a))**.7; b=b-.024*sp; return su(d,b,.045),np.where(b<d,sp,g)
def bake(name,tris):
    d,g=S[name](); d=np.asarray(d,np.float32); v,f,_,_=marching_cubes(d,0,spacing=(H,H,H)); v+= [X0,Y0,Z0]
    # 머리통 속에 숨는 면은 버림
    hd=np.sqrt(((v-[0,1.6,0])**2/np.array([.446,.499,.446])**2).sum(1)); keep=(hd[f]>.93).any(1); f=f[keep]
    import trimesh; m=trimesh.Trimesh(v,f,process=True); C=m.split(only_watertight=False); C=[c for c in C if len(c.faces)>600]; m=trimesh.util.concatenate(C)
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
        v,f,n,c=bake(k,4400); q=np.round((v-[0,1.6,0])/1.2*32767).astype('<i2'); nn=np.round(n*127).astype('i1'); cc=np.round(np.clip(c,0,1)*255).astype('u1'); assert len(v)<65536
        out[k]=[len(v),len(f),base64.b64encode(q.tobytes()+f.astype('<u2').tobytes()+nn.tobytes()+cc.tobytes()).decode()]; print(k,len(v),len(f),v.min(0).round(2),v.max(0).round(2),flush=True)
    return out
if __name__=='__main__':
    out=main(sys.argv[2:] or list(S)); p=sys.argv[1]
    try: old=json.load(open(p)); old.update(out); out=old
    except Exception: pass
    json.dump(out,open(p,'w'))
