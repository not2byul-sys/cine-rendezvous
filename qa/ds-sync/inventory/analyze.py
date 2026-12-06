import json,os,re,collections,sys
HERE=os.path.dirname(os.path.abspath(__file__)); BASE=os.path.join(HERE,'..','baseline','e89a9bf'); EX=os.path.join(HERE,'out')
def load():
    rows=[]
    for dev in ['pc','mobile']:
        for src,d in [('기준선',f'{BASE}/{dev}'),('추가',f'{EX}/{dev}')]:
            if not os.path.isdir(d): continue
            for f in sorted(os.listdir(d)):
                if not f.endswith('.styles.json'): continue
                j=json.load(open(f'{d}/{f}')); scr=f.replace('.styles.json','')
                if scr.startswith('panel_adm') or scr.startswith('panel__adm') or scr in('panel_adset','panel_adfilmInfo'): grp='관리자'
                else: grp='플레이어'
                for e in j.get('elements',[]): rows.append((dev,src,scr,grp,e))
                for e in j.get('extra',[]) or []:
                    e=dict(e); e['path']=(str(e.get('root'))+' » '+e['path']); rows.append((dev,src,scr,grp,e))
    return rows
rows=load()
px=lambda v: None if v in(None,'','normal','auto','none') else (round(float(v[:-2]),1) if v.endswith('px') else v)
def last(p): return re.sub(r':nth-of-type\(\d+\)','',p.split(' > ')[-1].split(' » ')[-1])
def tag(p): return re.match(r'[a-z0-9]+',last(p)).group(0)
def role(e):
    p=e['path']; t=tag(p); l=last(p)
    if t=='button' or '[role=button]' in l: 
        if re.search(r'tab|iv-tabs',p) : return 'tab'
        if re.search(r'vc-dock',p): return 'dock'
        if re.search(r'close|button\.x$',l): return 'close'
        if re.search(r'card|tile|iv-item|vc-order|option|qo|wcc',l): return 'card-button'
        if re.search(r'vc-glass|vc-channel|ctxbar|actorMenu',p): return 'hud-button'
        if re.search(r'settings-row|\.rw',l): return 'row'
        return 'button'
    if t in('input','textarea','select'): return 'input'
    if t in('dialog',) or re.search(r'^div#pn$|div\.pbox$|vc-modal$|iv-full-view',l): return 'surface'
    return None
out={}
# 1 typography
typo=collections.defaultdict(lambda:{'n':0,'scr':set(),'dev':set(),'ex':None})
for dev,src,scr,grp,e in rows:
    if grp!='플레이어': continue
    if not e.get('text'): continue
    s=e['style']; k=(px(s.get('fontSize')),s.get('fontWeight'),px(s.get('lineHeight')))
    o=typo[k]; o['n']+=1; o['scr'].add(scr); o['dev'].add(dev); o['ex']=o['ex'] or (last(e['path'])[:40]+' "'+e['text'][:14]+'"')
out['typography']=sorted([{'size':k[0],'weight':k[1],'lineHeight':k[2],'count':o['n'],'screens':len(o['scr']),'devices':sorted(o['dev']),'example':o['ex']} for k,o in typo.items()],key=lambda x:(-(x['size'] or 0) if isinstance(x['size'],(int,float)) else 0,x['weight']))
sizes=collections.Counter(); 
for t in out['typography']: sizes[t['size']]+=t['count']
out['fontSizes']=sorted(sizes.items(),key=lambda x:-x[0] if isinstance(x[0],(int,float)) else 0)
wts=collections.Counter()
for t in out['typography']: wts[t['weight']]+=t['count']
out['fontWeights']=wts.most_common()
# 2 per-role specs
def spec(e):
    s=e['style']; return (round(e['rect'][3]),px(s.get('paddingLeft')),px(s.get('fontSize')),s.get('fontWeight'),px(s.get('borderTopLeftRadius')),s.get('backgroundColor'),s.get('color'),px(s.get('borderTopWidth')))
R=collections.defaultdict(lambda:collections.defaultdict(lambda:{'n':0,'scr':set(),'dev':set(),'ex':None}))
for dev,src,scr,grp,e in rows:
    if grp!='플레이어': continue
    r=role(e)
    if not r or r=='surface': continue
    o=R[r][spec(e)]; o['n']+=1; o['scr'].add(scr); o['dev'].add(dev); o['ex']=o['ex'] or (last(e['path'])[:36]+(' "'+e.get('text','')[:10]+'"' if e.get('text') else ''))
out['roles']={}
for r,d in R.items():
    items=sorted([{'height':k[0],'padX':k[1],'font':k[2],'weight':k[3],'radius':k[4],'bg':k[5],'color':k[6],'border':k[7],'count':o['n'],'screens':len(o['scr']),'devices':sorted(o['dev']),'example':o['ex']} for k,o in d.items()],key=lambda x:-x['count'])
    out['roles'][r]={'variants':len(items),'heights':sorted({i['height'] for i in items}),'radii':sorted({str(i['radius']) for i in items}),'fonts':sorted({str(i['font']) for i in items}),'items':items[:40]}
# 3 surfaces
S=collections.defaultdict(lambda:{'n':0,'scr':set()})
for dev,src,scr,grp,e in rows:
    if grp!='플레이어' or role(e)!='surface': continue
    s=e['style']; k=(dev,last(e['path'])[:30],round(e['rect'][2]),px(s.get('borderTopLeftRadius')),px(s.get('paddingLeft')),s.get('backgroundColor'))
    S[k]['n']+=1; S[k]['scr'].add(scr)
out['surfaces']=sorted([{'device':k[0],'el':k[1],'width':k[2],'radius':k[3],'padX':k[4],'bg':k[5],'screens':sorted(o['scr'])[:8],'count':o['n']} for k,o in S.items()],key=lambda x:(x['device'],x['el'],-x['count']))
# 4 scales: radius, gap, padding, colors, shadows
def dist(fn):
    c=collections.Counter(); sc=collections.defaultdict(set)
    for dev,src,scr,grp,e in rows:
        if grp!='플레이어': continue
        for v in fn(e):
            if v is None: continue
            c[v]+=1; sc[v].add(scr)
    return [{'value':k,'count':n,'screens':len(sc[k])} for k,n in c.most_common()]
out['radius']=dist(lambda e:[px(e['style'].get('borderTopLeftRadius'))] if px(e['style'].get('borderTopLeftRadius')) not in(None,0,0.0) else [])
out['gap']=dist(lambda e:[px(e['style'].get('gap','').split(' ')[0])] if e['style'].get('display','') in('flex','inline-flex','grid','inline-grid') and px(e['style'].get('gap','').split(' ')[0]) not in(None,0,0.0) else [])
out['padding']=dist(lambda e:[v for v in {px(e['style'].get(k)) for k in('paddingTop','paddingRight','paddingBottom','paddingLeft')} if v not in(None,0,0.0)])
out['textColor']=dist(lambda e:[e['style'].get('color')] if e.get('text') else [])
out['bgColor']=dist(lambda e:[e['style'].get('backgroundColor')] if e['style'].get('backgroundColor') not in(None,'rgba(0, 0, 0, 0)') else [])
out['borderColor']=dist(lambda e:[e['style'].get('borderTopColor')] if px(e['style'].get('borderTopWidth')) not in(None,0,0.0) else [])
out['shadow']=dist(lambda e:[e['style'].get('boxShadow')] if e['style'].get('boxShadow') not in(None,'none') else [])
out['meta']={'elements':len(rows),'player':sum(1 for r in rows if r[3]=='플레이어'),'screens':{d:len({r[2] for r in rows if r[0]==d}) for d in('pc','mobile')},'extraScreens':sorted({r[2] for r in rows if r[1]=='추가'})}
json.dump(out,open(os.path.join(HERE,'measured.json'),'w'),ensure_ascii=False,indent=1,default=list)
print(json.dumps(out['meta'],ensure_ascii=False)); print('sizes',out['fontSizes']); print('weights',out['fontWeights'])
for r,d in out['roles'].items(): print(r,d['variants'],'h',d['heights'],'r',d['radii'],'f',d['fonts'])
for k in('radius','gap','padding','textColor','bgColor','borderColor','shadow'): print(k,len(out[k]),[(x['value'],x['count']) for x in out[k][:14]])
