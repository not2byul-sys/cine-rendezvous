#!/usr/bin/env python3
"""마스터 계약 수정안 적용(12-3-A 도구). 원본 계약 폴더를 바꾸지 않고, 수정안대로 고친 사본 폴더를 만든다.
사용: python3 apply-master-amendment.py <원본 r3/prep 마스터 계약 폴더> <수정안.json> <출력 폴더> [<교차 인덱스.json> <출력 교차 인덱스.json>]
- 원본 파일의 git blob 이 수정안의 baseBlob 과 다르면 멈춘다.
- retargetContracts: nodeId · figmaProperty · cssProperty · variableIds · cssTarget(from) 이 모두 같은 줄 하나만 cssTarget 을 to 로 바꾼다(정확히 1줄이 아니면 멈춘다).
- reuse: basicReuse 의 nodeId 가 같고 expectedSelector 가 from 인 항목 하나만 to 로 바꾼다(from 이 null 이면 reason 이 removeReason 과 같아야 하고, reason 을 지운다).
- 줄 수 · 보류 수는 바뀌지 않는다(대상 선택자만 바뀜). 인덱스의 blob 을 새 파일 지문으로 고친다. 잠금은 binding-propagation-check.cjs --write-lock=master 로 따로 한다."""
import sys, json, hashlib, os, shutil
src, prop, out = sys.argv[1], sys.argv[2], sys.argv[3]
def gblob(b): return hashlib.sha1(b'blob ' + str(len(b)).encode() + b'\0' + b).hexdigest()
P = json.load(open(prop, encoding='utf8'))
os.makedirs(out, exist_ok=True)
for f in os.listdir(src):
    if f.endswith('.json'): shutil.copyfile(os.path.join(src, f), os.path.join(out, f))
idx_name = 'master-property-contract-index.json'
idx = json.load(open(os.path.join(out, idx_name), encoding='utf8'))
log = []
for p in P.get('patch', []):
    name = os.path.basename(p['path']); fp = os.path.join(out, name); raw = open(fp, 'rb').read()
    if gblob(raw) != p['baseBlob']: sys.exit(f'원본 지문 다름: {name} {gblob(raw)} != {p["baseBlob"]}')
    d = json.loads(raw.decode('utf8'))
    vs = [v for v in d['variants'] if v.get('variantId') == p['variantId']]
    if len(vs) != 1: sys.exit(f'변형 {p["variantId"]} 가 {len(vs)}개')
    v = vs[0]
    for r in p.get('retargetContracts', []):
        hit = [c for c in v['contracts'] if c.get('nodeId') == r['nodeId'] and c.get('figmaProperty') == r['figmaProperty'] and c.get('cssProperty') == r['cssProperty'] and c.get('variableIds') == r['variableIds'] and c.get('cssTarget') == r['from']]
        if len(hit) != 1: sys.exit(f'대상 줄이 정확히 1개가 아님({len(hit)}): {name} {r["nodeId"]} {r["figmaProperty"]} {r["cssProperty"]}')
        hit[0]['cssTarget'] = r['to']; log.append(f'{name} {r["nodeId"]} {r["figmaProperty"]}/{r["cssProperty"]}: 대상 {r["from"]} → {r["to"]}')
    for r in p.get('reuse', []):
        hit = [u for u in v.get('basicReuse', []) if u.get('nodeId') == r['nodeId'] and u.get('expectedSelector') == r['from']]
        if len(hit) != 1: sys.exit(f'재사용 항목이 정확히 1개가 아님({len(hit)}): {name} {r["nodeId"]}')
        u = hit[0]
        if r['from'] is None:
            if u.get('reason') != r.get('removeReason'): sys.exit(f'재사용 사유가 수정안과 다름: {name} {r["nodeId"]}: {u.get("reason")}')
            u['reason'] = None
        u['expectedSelector'] = r['to']; log.append(f'{name} {r["nodeId"]} 재사용: {r["from"]} → {r["to"]}')
    nb = (json.dumps(d, ensure_ascii=False, indent=1) + '\n').encode('utf8'); open(fp, 'wb').write(nb)
    fe = [f for f in idx['files'] if name.endswith('-' + f['name'] + '.json')]
    if len(fe) != 1: sys.exit(f'인덱스에 {name} 항목이 {len(fe)}개')
    fe[0]['blob'] = gblob(nb)
moved = 0
for p in P.get('patches', []):
    # 수정안 2 형식: 보류(deferred) 줄을 정확히 같은 내용으로 찾아 빼고, 대응(contracts) 줄로 옮긴다(원본 ID · 변수 순서 그대로)
    name = 'master-property-contract-' + p['name'] + '.json'; fp = os.path.join(out, name); raw = open(fp, 'rb').read()
    if gblob(raw) != p['baseBlob']: sys.exit(f'원본 지문 다름: {name} {gblob(raw)} != {p["baseBlob"]}')
    d = json.loads(raw.decode('utf8')); vs = [v for v in d['variants'] if v.get('variantId') == p['variantId']]
    if len(vs) != 1: sys.exit(f'변형 {p["variantId"]} 가 {len(vs)}개')
    v = vs[0]
    for r in p['rows']:
        hit = [i for i, x in enumerate(v.get('deferred', [])) if x == r['from']]
        if len(hit) != 1: sys.exit(f'보류 줄이 정확히 1개가 아님({len(hit)}): {name} {r["from"].get("nodeId")} {r["from"].get("figmaProperty")}')
        f0, t0 = dict(r['from']), dict(r['to']); f0.pop('reason', None); f0.pop('cssTarget', None); t1 = dict(t0); t1.pop('cssTarget', None)
        if f0 != t1: sys.exit(f'대상 선택자 말고 다른 칸이 바뀜: {name} {r["from"].get("nodeId")} {r["from"].get("figmaProperty")}')
        if not t0.get('cssTarget'): sys.exit('대상 선택자 없음')
        v['deferred'].pop(hit[0]); v['contracts'].append(t0); moved += 1; log.append(f'{name} {t0["nodeId"]} {t0["figmaProperty"]}/{t0["cssProperty"]}: 보류 → 대응 {t0["cssTarget"]}')
    nb = (json.dumps(d, ensure_ascii=False, indent=1) + '\n').encode('utf8'); open(fp, 'wb').write(nb)
    fe = [f for f in idx['files'] if f['name'] == p['name']]
    if len(fe) != 1: sys.exit(f'인덱스에 {p["name"]} 항목이 {len(fe)}개')
    fe[0]['blob'] = gblob(nb)
if moved:
    st = idx['stats']; st['mapped'] += moved
    if st.get('deferred', 0) >= moved: st['deferred'] -= moved
    else: sys.exit('인덱스 보류 수보다 옮긴 줄이 많음')
    if 'after' in P and (st['mapped'], st['deferred'] + st.get('hidden', 0)) != (P['after']['mapped'], P['after']['deferred']): sys.exit(f'수정안의 after 와 다름: {st}')
idx['amendments'] = idx.get('amendments', []) + [{'proposal': os.path.basename(prop), 'status': P.get('status'), 'baseCommit': P.get('baseCommit'), 'changes': len(log)}]
open(os.path.join(out, idx_name), 'w', encoding='utf8').write(json.dumps(idx, ensure_ascii=False, indent=1) + '\n')
if len(sys.argv) > 5:
    X = json.load(open(sys.argv[4], encoding='utf8')); n = 0
    allsel = {}
    for p in P.get('patch', []):
        for r in p.get('reuse', []): allsel[r['nodeId']] = r['to']
    for ref in X.get('basicReferences', []):
        if ref.get('nodeId') in allsel:
            ref['gptSelector'] = allsel[ref['nodeId']]; ref['gptReason'] = None
            if ref.get('status') == '미표현': ref['status'] = '수정안 반영(선택자 확정)'
            ref['note'] = (ref.get('note') or '') + ' · 수정안 ' + os.path.basename(prop) + ' 반영'; n += 1
    open(sys.argv[5], 'w', encoding='utf8').write(json.dumps(X, ensure_ascii=False, indent=1) + '\n'); log.append(f'교차 인덱스 재사용 항목 {n}개 선택자 갱신')
print('\n'.join(log)); print(f'바뀐 것 {len(log)}건')
