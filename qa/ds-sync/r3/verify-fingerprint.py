# r3 토큰 파일 ↔ 실제 Figma 지문 대조. 사용: python3 verify-fingerprint.py <r3/tokens 디렉터리> figma-fingerprint-20261209.json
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
bad=[];tot=0
for f in sorted(glob.glob(sys.argv[1].rstrip('/')+'/*.json')):
    d=json.load(open(f)); cid=d['collection']['id']; vs=sorted(d['variables'],key=lambda v:v[0])
    ch=[fnv('\n'.join(canon(v) for v in vs[i:i+25])) for i in range(0,len(vs),25)]
    fc=fig[cid]['chunks'].split(); tot+=len(vs)
    mism=[i for i,(a,b) in enumerate(zip(ch,fc)) if a!=b]
    print(f.split('/')[-1].ljust(26),'n file/figma',len(vs),fig[cid]['n'],'chunks',len(ch),len(fc),'mismatch',mism)
    for i in mism: bad.append((f,cid,i,[v[0] for v in vs[i*25:i*25+25]]))
print('total',tot,'mismatching chunks',len(bad))
if False:
    for f,cid,i,ids in bad[:3]:
        d=json.load(open(f)); vs={v[0]:v for v in d['variables']}
        for x in ids[:3]: print(repr(canon(vs[x]))[:300])
