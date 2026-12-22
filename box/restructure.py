import json
s=open('/tmp/pp/boxes_v1.js',encoding='utf-8').read()
head,body=s.split('window.BOXES = [\n',1)
B=[json.loads(l.rstrip(',')) for l in body.split('\n') if l.startswith('{')]
log=[]
B=[b for b in B if b['name']!='카드 줍기']; log.append('삭제: 카드 줍기')
B=[b for b in B if not (b['zone']=='L0' and b['name']=='상호작용' and abs(b['x']+5.9)<.1 and abs(b['z']-2)<.1)]
B=[b for b in B if not (b['zone']=='L0' and b['name']=='벽' and abs(b['x']+5.9)<.1 and abs(b['z']-2)<.1 and b['w']<3)]
for b in B:
  if b['zone']=='R' and b['name']=='벽' and abs(b['x']-800)<.05 and abs(b['z'])<.05 and b['d']>2: b.update(name='루프탑 문(TOIT)',type='door')
DX,DY=-787.38,10.28
for b in B:
  if b['zone']=='R': b['x']=round(b['x']+DX,2); b['y']=round(b['y']+DY,2)
B=[b for b in B if b['name'] not in ('3층 계단 문','3층 계단(3층↔2층)')]
B.append({'name':'3층 계단(2층↔3층)','type':'stair','zone':'L1','shape':'box','x':6.8,'y':7.71,'z':-1.65,'w':1.2,'h':5.14,'d':4.5,'rotY':0,'ramp':{'axis':'z','lo':-3.9,'hi':0.6,'y0':5.14,'y1':10.28}})
log.append('3층을 2층 위(10.28)로 옮기고 계단으로 이음')
furn=[b for b in B if b['type'] in('seat','table','counter') and b['h']>=.3]
def inside(a,f,m=.15): return a is not f and abs(a['x']-f['x'])<=f['w']/2+m and abs(a['z']-f['z'])<=f['d']/2+m and abs(a['y']-f['y'])<=f['h']/2+m
na=0
for a in B:
  if a['type']=='seat' and a['h']<.3:
    f=next((f for f in furn if inside(a,f)),None); a.update(type='anchor',kind='앉는 자리',of=f['name'] if f else '',name='앉는 자리'); na+=1
  elif a['type']=='item' and not a['name'].startswith(('상영관','문','책장','아지트','3층','루프탑')):
    f=next((f for f in furn if f['w']*f['d']>=a['w']*a['d'] and inside(a,f,.3)),None)
    if f: a.update(type='anchor',kind='누르는 자리',of=f['name'],name='누르는 자리 · '+a['name']); na+=1
log.append(f'표시점 {na}개')
W=[b for b in B if b['name']=='벽']; rest=[b for b in B if b['name']!='벽']
groups={}
for b in W:
  ax='x' if b['w']<=b['d'] else 'z'; bot=b['y']-b['h']/2
  base=round(bot/5.14)  # 층(0 · 5.14 · 10.28)
  band='low' if bot-base*5.14<1.0 else 'high'  # 문 위 벽은 따로 — 문 구멍을 막지 않게
  groups.setdefault((b['zone'],ax,round(b[ax]/0.25),base,band),[]).append(b)
NW=[]
for (zone,ax,_,base,band),g in groups.items():
  along='z' if ax=='x' else 'x'; L='d' if ax=='x' else 'w'; cur=None; out=[]
  for b in sorted(g,key=lambda b:b[along]-b[L]/2):
    a0,a1=b[along]-b[L]/2,b[along]+b[L]/2; y0,y1=b['y']-b['h']/2,b['y']+b['h']/2
    if cur and a0<=cur['a1']+.3: cur['a1']=max(cur['a1'],a1);cur['y0']=min(cur['y0'],y0);cur['y1']=max(cur['y1'],y1);cur['n']+=1;cur['p'].append(b[ax])
    else:
      if cur: out.append(cur)
      cur={'a0':a0,'a1':a1,'y0':y0,'y1':y1,'n':1,'p':[b[ax]]}
  out.append(cur)
  for m in out:
    p=sum(m['p'])/len(m['p']); ln=m['a1']-m['a0']; c=(m['a0']+m['a1'])/2; h=m['y1']-m['y0']
    b={'name':'벽','type':'structure','zone':zone,'shape':'box','y':round(m['y0']+h/2,2),'h':round(h,2),'rotY':0,'merged':m['n']}
    b.update(x=round(p,2),z=round(c,2),w=.2,d=round(ln,2)) if ax=='x' else b.update(x=round(c,2),z=round(p,2),w=round(ln,2),d=.2)
    NW.append(b)
# 문 자리는 벽에 구멍을 냄(문 아래 띠 벽만)
DOORISH=[b for b in B if b['type']=='door' or b['name'] in('상영관 문','상영관 출구')]
cut=[]
for w in NW:
  ax='x' if w['w']<=w['d'] else 'z'; along='z' if ax=='x' else 'x'; L='d' if ax=='x' else 'w'
  spans=[(w[along]-w[L]/2,w[along]+w[L]/2)]
  for d in DOORISH:
    dax='x' if d['w']<=d['d'] else 'z'
    if dax!=ax or abs(d[ax]-w[ax])>.35 or d['y']-d['h']/2>w['y']+w['h']/2 or d['y']+d['h']/2<w['y']-w['h']/2 or w['y']-w['h']/2>d['y']+d['h']/2-.3: continue  # 문 높이 안에 걸치는 벽만
    dl=d['d'] if dax=='x' else d['w']; d0,d1=d[along]-dl/2,d[along]+dl/2; ns=[]
    for a0,a1 in spans:
      if d1<=a0 or d0>=a1: ns.append((a0,a1))
      else:
        if d0-a0>.05: ns.append((a0,d0))
        if a1-d1>.05: ns.append((d1,a1))
    spans=ns
  for a0,a1 in spans:
    n=dict(w); n[along]=round((a0+a1)/2,2); n[L]=round(a1-a0,2); cut.append(n)
NW=cut
log.append(f'벽 {len(W)} → {len(NW)}(문 자리 구멍 포함)')
FLS=[b for b in rest if b['name'] in('바닥','천장')]; others=[b for b in rest if b['name'] not in('바닥','천장')]
top=lambda b:b['y']+b['h']/2; keep=[]
for b in sorted(FLS,key=lambda b:-(b['w']*b['d'])):
  if any(abs(top(k)-top(b))<.2 and abs(b['x']-k['x'])+b['w']/2<=k['w']/2+.05 and abs(b['z']-k['z'])+b['d']/2<=k['d']/2+.05 for k in keep): continue
  keep.append(b)
log.append(f'바닥 · 천장 {len(FLS)} → {len(keep)}')
# 3층 바닥에 계단 구멍(경사로 자리)
RX0,RX1,RZ0,RZ1=6.2,7.4,-3.9,0.6
holed=[]
for b in keep:
  t=b['y']+b['h']/2
  if b['zone']=='R' and abs(t-10.28)<.8:
    x0,x1,z0,z1=b['x']-b['w']/2,b['x']+b['w']/2,b['z']-b['d']/2,b['z']+b['d']/2
    if x1>RX0 and x0<RX1 and z1>RZ0 and z0<RZ1:
      parts=[(x0,RX0,z0,z1),(RX1,x1,z0,z1),(max(x0,RX0),min(x1,RX1),z0,RZ0),(max(x0,RX0),min(x1,RX1),RZ1,z1)]
      for a0,a1,c0,c1 in parts:
        if a1-a0>.05 and c1-c0>.05: n=dict(b); n.update(x=round((a0+a1)/2,2),w=round(a1-a0,2),z=round((c0+c1)/2,2),d=round(c1-c0,2)); holed.append(n)
      continue
  holed.append(b)
keep=holed
B=NW+keep+others
s2=head+'window.BOXES = [\n'+',\n'.join(json.dumps(r,ensure_ascii=False) for r in B)+'\n];\n'
s2=s2.replace('   추출:','   12/22 20:49 서인님 「바로 게임으로 만든다면」: 벽 조각 합침(층 · 문 위 띠 따로) · 덧댄 판 삭제 · 판정 → 가구 표시점(type anchor) · 3층을 실제 위치(2층 위)로 옮겨 계단으로 이음\n   추출:')
open('/tmp/box/box/boxes.js','w',encoding='utf-8').write(s2)
print('\n'.join(log),len(B))
