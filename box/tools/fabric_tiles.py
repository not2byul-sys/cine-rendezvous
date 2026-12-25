import numpy as np, cv2, base64
from PIL import Image, ImageDraw
U='/mnt/user-data/uploads/%s-image.png'; N=160; rng=np.random.RandomState(2)
def load(i): return cv2.cvtColor(np.array(Image.open(U%i).convert('RGB')),cv2.COLOR_RGB2BGR).astype(np.float32)
def flat(a,s=60): # 큰 얼룩(조명 차이)만 고르게
    l=cv2.GaussianBlur(a,(0,0),s); return np.clip(a*(l.mean((0,1))/np.maximum(l,1)),0,255)
def search(a,x,y,wr,hr,k=4): # 이음매가 가장 잘 맞는 반복 크기
    s=cv2.resize(a,None,fx=1/k,fy=1/k,interpolation=cv2.INTER_AREA); best=None; b=5
    X=range(x[0]//k,x[1]//k+1,max(1,(x[1]-x[0])//k//6 or 1)); Y=range(y[0]//k,y[1]//k+1,max(1,(y[1]-y[0])//k//6 or 1))
    def cost1(ax,p0,L0,q0,L1,p): # p 만큼 떨어진 띠끼리 차이
        if ax==0: A=s[q0:q0+L1,p0:p0+b];B=s[q0:q0+L1,p0+p:p0+p+b]
        else: A=s[p0:p0+b,q0:q0+L1];B=s[p0+p:p0+p+b,q0:q0+L1]
        return np.abs(A-B).mean() if A.shape==B.shape and A.size else 1e9
    for x0 in X:
        for y0 in Y:
            hs=min(range(hr[0]//k,hr[1]//k+1),key=lambda h:cost1(1,y0,0,x0,wr[1]//k,h)); ws=min(range(wr[0]//k,wr[1]//k+1),key=lambda w:cost1(0,x0,0,y0,hs,w)); c=cost1(1,y0,0,x0,ws,hs)+cost1(0,x0,0,y0,hs,ws)
            if best is None or c<best[0]: best=(c,x0,y0,ws,hs)
    c,x0,y0,w,h=best
    # 원본 해상도에서 ±k 미세 조정
    def full(ax,x0,y0,w,h):
        if ax==0: A=a[y0:y0+h,x0:x0+12];B=a[y0:y0+h,x0+w:x0+w+12]
        else: A=a[y0:y0+12,x0:x0+w];B=a[y0+h:y0+h+12,x0:x0+w]
        return np.abs(A-B).mean() if A.shape==B.shape else 1e9
    x0,y0,w,h=x0*k,y0*k,w*k,h*k; w=min(range(w-k,w+k+1),key=lambda q:full(0,x0,y0,q,h)); h=min(range(h-k,h+k+1),key=lambda q:full(1,x0,y0,w,q)); print('  반복',x0,y0,w,h,round(c,1)); return x0,y0,w,h
def tile(a,x,y,w,h,b):
    b=min(b,a.shape[1]-x-w,a.shape[0]-y-h); r=a[y:y+h+b,x:x+w+b].copy(); t=np.linspace(0,1,b)[None,:,None] if b>0 else None
    if b>0: r[:,:b]=r[:,:b]*t+r[:,w:w+b]*(1-t); r=r[:,:w]; t=np.linspace(0,1,b)[:,None,None]; r[:b]=r[:b]*t+r[h:h+b]*(1-t); r=r[:h]
    return cv2.resize(r,(N,N),interpolation=cv2.INTER_AREA)
def croc():
    S=640; im=np.zeros((S,S,3),np.float32); g=np.zeros((S,S),np.float32); yy,xx=np.mgrid[0:S,0:S].astype(np.float32); rows=6; H=S/rows
    wob=10*np.sin(xx*2*np.pi/S)+6*np.sin(xx*4*np.pi/S+1); R=(yy+wob)/H; r=np.floor(R).astype(int)%rows; fy=R-np.floor(R); d=np.zeros((S,S),np.float32); sh=np.zeros_like(d)
    for i in range(rows):
        n=9; c=np.cumsum(rng.uniform(.8,1.25,n)); c=np.concatenate([[0],c/c[-1]*S]); off=rng.uniform(0,S); X=(xx+off+5*np.sin(fy*np.pi+i))%S; k=np.clip(np.searchsorted(c,X.ravel(),side='right')-1,0,n-1).reshape(S,S); a,b=c[k],c[k+1]; fx=(X-a)/(b-a); e=np.minimum(np.minimum(fx,1-fx)*(b-a),np.minimum(fy,1-fy)*H); m=r==i; d[m]=e[m]; t=rng.uniform(-.14,.14,n); sh[m]=t[k][m]; g[m]=((1-fx)*.5+(1-fy)*.5)[m]
    l=np.clip(d/15,0,1)**.6; base=np.array([28,118,104],np.float32); v=(.42+.62*l)*(1+sh)*(.82+.36*g); im=base*v[...,None]; hl=np.exp(-((d-7)/3.2)**2)*np.clip(g*1.7-.75,0,1); im+=hl[...,None]*np.array([120,180,170])*.75; im*=1+.05*cv2.GaussianBlur(rng.randn(S,S).astype(np.float32),(0,0),2.2)[...,None]*3; return cv2.resize(np.clip(im,0,255),(N,N),interpolation=cv2.INTER_AREA)
T={}
def add(k,nm,t,rep): T[k]=(nm,t,rep)
a=load('536a9c83'); a=flat(a); x,y,w,h=search(a,(20,200),(20,400),(240,330),(240,340),2); add('tx_denim_light','라이트 데님',tile(a,x,y,w,h,14),[4,1.8])
a=load('a98a8cbe'); add('tx_denim_dark','인디고 데님',tile(flat(a[80:1960]),100,200,560,560,120),[4,1.8])
a=load('9cd29246'); add('tx_leather_cream','크림 가죽',tile(flat(a),40,250,430,430,110),[3,1.3])
a=load('dee3a2d9'); add('tx_leather_tan','탠 가죽',tile(flat(a,90),20,200,560,560,140),[2,1])
a=load('61c66eb8'); add('tx_leather_brown','브라운 가죽',tile(flat(a),10,260,290,290,80),[3,1.3])
add('tx_croc_green','그린 크로코',croc(),[3,1.3])
a=load('b9a7c398'); add('tx_croc_ivory','아이보리 크로코',tile(flat(a),10,480,590,620,100),[2,1])
a=load('e87f429b'); a=flat(a,120); x,y,w,h=search(a,(20,120),(100,300),(240,560),(240,560)); add('tx_basket_knit','바스켓 니트',tile(a,x,y,w,h,24),[3,1.3])
a=load('43c7582a'); x,y,w,h=search(a,(20,160),(20,160),(460,500),(560,600)); add('tx_check_brown','브라운 체크',tile(a,x,y,w,h,12),[3,1.1])
a=load('188a1ab6'); x,y,w,h=search(a,(4,60),(4,60),(120,300),(120,300),2); add('tx_hound_pink','핑크 하운드투스',tile(a,x,y,w,h,6),[3,1.3])
a=load('6e709555'); x,y,w,h=search(a,(4,60),(4,60),(240,420),(120,420),2); add('tx_hound_multi','멀티 하운드투스',tile(a,x,y,w,h,5),[3,1.3])
a=load('05d7c346'); x,y,w,h=search(a,(20,200),(20,200),(490,570),(540,620)); add('tx_glen','글렌 체크',tile(a,x,y,w,h,10),[3,1.3])
a=load('cdc669f4'); a=flat(a,150); x,y,w,h=search(a,(40,300),(40,300),(300,700),(200,700)); add('tx_herring_tweed','헤링본 트위드',tile(a,x,y,w,h,30),[4,1.8])
a=load('5c6d6200'); x,y,w,h=search(a,(60,260),(40,260),(380,840),(440,940)); add('tx_plaid_retro','레트로 플래드',tile(a,x,y,w,h,10),[3,1.3])
a=load('9255540e'); x,y,w,h=search(a,(20,300),(0,60),(460,500),(300,340)); add('tx_aran','아란 케이블',tile(a,x,y,w,h,14),[3,2.0])
a=load('0ec88936'); add('tx_leopard','레오파드',tile(a,12,150,440,440,34),[2.5,1.1])
a=load('b3da0de0'); add('tx_leather_black','블랙 가죽',tile(flat(a,50),40,250,430,430,110),[3,1.3])
sheet=np.zeros((3*340,6*340,3),np.uint8); js=[]
for i,(k,(nm,t,rep)) in enumerate(T.items()):
    im=Image.fromarray(cv2.cvtColor(np.clip(t,0,255).astype(np.uint8),cv2.COLOR_BGR2RGB)); q=im.quantize(64,method=Image.MEDIANCUT,dither=Image.FLOYDSTEINBERG); pal=(q.getpalette()+[0]*192)[:192]; idx=np.array(q,np.uint8); m=np.array(im).reshape(-1,3).mean(0).astype(int); back=cv2.cvtColor(np.array(q.convert('RGB')),cv2.COLOR_RGB2BGR); sheet[i//6*340:i//6*340+320,i%6*340:i%6*340+320]=np.tile(back,(2,2,1))
    js.append("    %s: ['%s', 0x%02x%02x%02x, %s, '%s']"%(k,nm,*m,rep,base64.b64encode(bytes(pal)+idx.tobytes()).decode()))
cv2.imwrite('/tmp/px/tx/sheet.png',sheet); open('/tmp/px/tx/data.txt','w').write(',\n'.join(js)); print(len(','.join(js)))
