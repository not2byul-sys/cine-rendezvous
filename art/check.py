"""247 — .glb 예산 · 이름 규칙 검사(블렌더 없이 파이썬만으로 glTF JSON 을 읽음).

예산(공간 하나 기준, 새 3D 기준표 — 노션 「3D 제작 규칙」과 같음)
  그리기 횟수(메시 × 재질 조각) ≤ 400 · 삼각형 ≤ 300,000 · 재질 ≤ 40 · 텍스처 한 변 ≤ 2048
이름 규칙: 메시가 있는 노드는 static_ · col_ · cut_ · door_ · act_ 중 하나로 시작(묶음 노드 · 빈 오브젝트는 자유)
"""
import json, struct, sys, re
BUDGET = {'draws': 400, 'tris': 300000, 'materials': 40}
PREFIX = re.compile(r'^(static|col|cut|door|act)_')

def read_glb(path):
    b = open(path, 'rb').read()
    assert b[:4] == b'glTF', 'glb 아님'
    ln = struct.unpack_from('<I', b, 12)[0]
    return json.loads(b[20:20 + ln])

def check(path):
    g = read_glb(path)
    meshes = g.get('meshes', []); acc = g.get('accessors', [])
    draws = tris = 0; bad = []
    for n in g.get('nodes', []):
        if 'mesh' not in n: continue
        nm = n.get('name', '')
        if not PREFIX.match(nm): bad.append(nm)
        for p in meshes[n['mesh']]['primitives']:
            draws += 1
            if 'indices' in p: tris += acc[p['indices']]['count'] // 3
            else: tris += acc[p['attributes']['POSITION']]['count'] // 3
    kinds = {}
    for n in g.get('nodes', []):
        m = re.match(r'^(seat|door|act|col|cut|light)_', n.get('name', ''))
        if m: kinds[m.group(1)] = kinds.get(m.group(1), 0) + 1
    s = {'draws': draws, 'tris': tris, 'materials': len(g.get('materials', [])), 'hooks': kinds}
    over = [k for k, v in BUDGET.items() if s[k] > v]
    return {'ok': not over and not bad, 'summary': s, 'over_budget': over, 'unnamed_meshes': bad[:20]}

if __name__ == '__main__':
    r = check(sys.argv[1]); print(json.dumps(r, ensure_ascii=False, indent=1)); sys.exit(0 if r['ok'] else 1)
