# 배치 검사: 같은 층 바닥 물건 겹침 · 벽 관통 · 문 앞 / 계단 입구 / 로비 가운데 통로 막힘. 실행: python3 box/check_layout.py
import json,math,sys
import os
D=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'world')
R={r['id']:r for r in json.load(open(D+'/rooms.json'))['rooms']}
C=json.load(open(D+'/catalog.json')); P=json.load(open(D+'/placements.json'))
def fp(p):
  c=C[p['kind']];r=p.get('rot',0);w,d=c['w'],c['d']
  cs,sn=abs(math.cos(r)),abs(math.sin(r));hw=(w*cs+d*sn)/2;hd=(w*sn+d*cs)/2
  return p['x']-hw,p['x']+hw,p['z']-hd,p['z']+hd
def cyl_ok(a,b):
  ca,cb=C[a['kind']],C[b['kind']]
  if ca['shape']!='cylinder': a,b,ca,cb=b,a,cb,ca
  if ca['shape']!='cylinder' or cb['shape']=='cylinder': return False
  r=b.get('rot',0);dx,dz=a['x']-b['x'],a['z']-b['z'];lx=dx*math.cos(r)-dz*math.sin(r);lz=dx*math.sin(r)+dz*math.cos(r)
  qx=max(-cb['w']/2,min(cb['w']/2,lx));qz=max(-cb['d']/2,min(cb['d']/2,lz));return math.hypot(lx-qx,lz-qz)>=ca['w']/2
fl=lambda p:R[p['room']]['floor']
items=[p for p in P if not C[p['kind']]['wall'] and not C[p['kind']].get('struct') and p['kind'] not in('rug','chandelier','chandelier_big','chandelier_salon','screen','pendant_big','pendant_bar','pendant_bar_low','pendant_lounge','magazine','table_lamp')]
bad=0
for i,a in enumerate(items):
  A=fp(a)
  for b in items[i+1:]:
    if fl(a)!=fl(b): continue
    B=fp(b);ox=min(A[1],B[1])-max(A[0],B[0]);oz=min(A[3],B[3])-max(A[2],B[2])
    if ox>.005 and oz>.005 and not cyl_ok(a,b): print('겹침',a['id'],b['id'],round(ox,2),round(oz,2));bad+=1
  r=R[a['room']]['rect']
  if 'stair' in C[a['kind']]: continue  # 계단 난간은 위층으로 이어짐
  if A[0]<r[0]+.1-.005 or A[1]>r[1]-.1+.005 or A[2]<r[2]+.1-.005 or A[3]>r[3]-.1+.005: print('벽 관통',a['id'],[round(v,2) for v in A],r);bad+=1
print('total',bad)
Z=[('lobby','로비 가운데 통로',-.8,.8,1.85,22.1),('lobby','계단 입구',7.89,10.09,5.25,6.45),('lobby','1관 문 앞',-1.15,1.15,1.85,2.85),('lobby','살롱 문 앞',-6.31,-4.01,1.85,2.85),('lobby','아지트 문 앞',-10.14,-9.14,2.58,5.48),
   ('balcony','2관 문 앞',-1.15,1.15,-3.4,-2.4),('balcony','3층 문 앞',8.9,10.24,-1.4,.2),('balcony','로비 계단 구멍',7.89,10.09,1.75,5.25),('balcony','로비 계단 도착',7.89,10.09,.4,1.65),('lobby','정문 앞',-1.7,1.7,20.9,22.1),('lounge','내려가는 계단',-6.6,-4.4,-1.2,1.6),('lounge','계단 입구 앞',-6.6,-4.4,-2.4,-1.2),('lounge','루프탑 문 앞',-1.15,1.15,1.54,2.54),
   ('club','출구 문 앞',506.775,507.775,4.95,6.25),('salon','살롱 문 안쪽',-6.31,-4.01,.65,1.65)]
zb=0
for room,n,x0,x1,z0,z1 in Z:
  for p in items:
    if p['room']!=room: continue
    A=fp(p)
    if min(A[1],x1)-max(A[0],x0)>.005 and min(A[3],z1)-max(A[2],z0)>.005: print('통로 막힘',n,p['id']);zb+=1
print('clear',zb)
# 좁은 틈: 캐릭터(지름 0.4m)가 비집고 들어가 갇히지 않게 — 바닥 물건 사이는 0.42m 이하(못 들어감)거나 0.6m 이상(지나갈 수 있음)
nb=0
for i,a in enumerate(items):
  A=fp(a)
  for b in items[i+1:]:
    if fl(a)!=fl(b) or a['room']!=b['room']: continue
    if a.get('group') and a.get('group')==b.get('group') and 'table' in a['kind']+b['kind']: continue
    B=fp(b);gx=max(B[0]-A[1],A[0]-B[1]);gz=max(B[2]-A[3],A[2]-B[3])
    ox=min(A[1],B[1])-max(A[0],B[0]);oz=min(A[3],B[3])-max(A[2],B[2])
    g=gx if oz>0 else (gz if ox>0 else None)
    if g is not None and .42<g<.6: print('좁은 틈',a['id'],b['id'],round(g,2));nb+=1
print('narrow',nb)

# 벽걸이끼리 겹침(같은 방 · 같은 벽 면 · 가로 · 높이 범위)
wb=0;WI=[p for p in P if C[p['kind']]['wall'] and p.get('y') is not None]
for i,a in enumerate(WI):
  for b_ in WI[i+1:]:
    if a['room']!=b_['room'] or abs(a['rot']-b_['rot'])>.01: continue
    ca,cb=C[a['kind']],C[b_['kind']];r=a['rot'];along=lambda p:p['x']*math.cos(r)-p['z']*math.sin(r);plane=lambda p:p['x']*math.sin(r)+p['z']*math.cos(r)
    if abs(plane(a)-plane(b_))>.15: continue
    ox=min(along(a)+ca['w']/2,along(b_)+cb['w']/2)-max(along(a)-ca['w']/2,along(b_)-cb['w']/2);oy=min(a['y']+ca['h']/2,b_['y']+cb['h']/2)-max(a['y']-ca['h']/2,b_['y']-cb['h']/2)
    if ox>.01 and oy>.01: print('벽걸이 겹침',a['id'],b_['id'],round(ox,2),round(oy,2));wb+=1
print('wall',wb)
# 벽걸이 ↔ 바닥 물건(같은 방): 평면에서 겹치고 높이도 겹치면(예: 벽등이 부스 안에 묻힘)
wf=0
for a in WI:
  ca=C[a['kind']];A=fp(a)
  for b_ in items:
    if b_['room']!=a['room']: continue
    cb=C[b_['kind']];B=fp(b_);fl_=R[b_['room']]['floor']
    if min(A[1],B[1])-max(A[0],B[0])>.005 and min(A[3],B[3])-max(A[2],B[2])>.005 and a['y']-ca['h']/2 < fl_+cb['h'] and a['y']+ca['h']/2 > fl_:
      print('벽걸이가 물건에 묻힘',a['id'],b_['id']);wf+=1
print('wallfloor',wf)
