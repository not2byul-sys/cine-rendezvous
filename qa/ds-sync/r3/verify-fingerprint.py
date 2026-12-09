# r3 토큰 파일 ↔ 실제 Figma 지문 대조. 사용: python3 verify-fingerprint.py <r3/tokens 디렉터리> figma-fingerprint-20261209.json
# 파일·컬렉션·개수·묶음 수가 하나라도 다르면 실패(종료 코드 1). 값은 색 8비트 · 수치 소수 3자리로 양자화해 비교하므로 원본 정밀도 전체 일치를 뜻하지는 않는다.
# 지문: 변수마다 id|name|type|모드별 값(색 8비트 · 수치 소수 3자리)|scopes|webSyntax|description 을 ID순 25개씩 묶어 FNV-1a(UTF-16).
# Figma 쪽 지문은 같은 규칙의 읽기 전용 스크립트로 Figma 안에서 계산해 저장한 것(figma-fingerprint-*.json).
import json,glob,math,sys
def fnv(s):
    h=0x811c9dc5
    b=s.encode('utf-16-le')
    for i in range(0,len(b),2):
        h^=b[i]|(b[i+1]<<8); h=(h*0x01000193)&0xffffffff
    return '%08x'%h
q=lambda x,k: math.floor(x*k+0.5)
def val(x):
    if isinstance(x,dict) and x.get('type')=='VARIABLE_ALIAS': return '@'+x['id']
    if isinstance(x,dict) and 'r' in x: return 'c%d,%d,%d,%d'%(q(x['r'],255),q(x['g'],255),q(x['b'],255),q(x.get('a',1),1000))
    if isinstance(x,bool): return 'b'+('true' if x else 'false')
    if isinstance(x,(int,float)): return 'n%d'%q(x,1000)
    return 's'+str(x)
def canon(v):
    vid,name,typ,vbm,scopes,web=v[:6]; desc=v[6] if len(v)>6 else ''
    return '|'.join([vid,name,typ,';'.join(m+'='+val(vbm[m]) for m in sorted(vbm)),','.join(scopes),web or '',desc or ''])
fig={c['id']:c for c in json.load(open(sys.argv[2]))}
files=sorted(glob.glob(sys.argv[1].rstrip('/')+'/*.json'))
bad=[];tot=0;seen=set()
if not files: bad.append('토큰 파일이 없음: '+sys.argv[1])
for f in files:
    d=json.load(open(f)); cid=d['collection']['id']; vs=sorted(d['variables'],key=lambda v:v[0])
    if cid in seen: bad.append(f.split('/')[-1]+': 같은 컬렉션 ID가 두 파일에 있음 '+cid)
    seen.add(cid)
    if len(set(v[0] for v in vs))!=len(vs): bad.append(f.split('/')[-1]+': 변수 ID 중복')
    ch=[fnv('\n'.join(canon(v) for v in vs[i:i+25])) for i in range(0,len(vs),25)]
    if cid not in fig: bad.append(f.split('/')[-1]+': Figma 지문에 없는 컬렉션 '+cid); continue
    fc=fig[cid]['chunks'].split(); tot+=len(vs)
    if len(vs)!=fig[cid]['n']: bad.append('%s: 변수 수 %d ≠ Figma %d'%(f.split('/')[-1],len(vs),fig[cid]['n']))
    if len(ch)!=len(fc): bad.append('%s: 묶음 수 %d ≠ Figma %d'%(f.split('/')[-1],len(ch),len(fc)))
    mism=[i for i in range(max(len(ch),len(fc))) if i>=len(ch) or i>=len(fc) or ch[i]!=fc[i]]
    print(f.split('/')[-1].ljust(26),'n file/figma',len(vs),fig[cid]['n'],'chunks',len(ch),len(fc),'mismatch',mism)
    if mism: bad.append('%s: 불일치 묶음 %s'%(f.split('/')[-1],mism))
for cid in fig:
    if cid not in seen: bad.append('파일에 없는 컬렉션 '+cid)
chunks=sum(len(c['chunks'].split()) for c in fig.values())
if tot!=sum(c['n'] for c in fig.values()): bad.append('총 변수 수 %d ≠ Figma %d'%(tot,sum(c['n'] for c in fig.values())))
print('total',tot,'/ Figma',sum(c['n'] for c in fig.values()),'· 묶음',chunks,'· 문제',len(bad))
for b in bad: print('  실패:',b)
sys.exit(1 if bad else 0)
