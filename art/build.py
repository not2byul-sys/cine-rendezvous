"""247 — 블렌더 스크립트 → .glb → 최적화 → media/models/ 한 번에.

사용:
  python art/build.py <이름> [<이름> ...]     예) python art/build.py sample_lounge
  (bpy 모듈이 있는 파이썬 — pip install bpy — 또는 blender -b --python-expr 로 같은 함수 실행)

단계
  1) art/blender/<이름>.py 의 build(out) 실행 → art/out/<이름>.raw.glb
  2) gltf-transform(있으면): 중복 재질 · 메시 합치기(dedup · join · flatten) · 압축(meshopt) → media/models/<이름>.glb
     없으면 1)의 결과를 그대로 복사
  3) art/check.py 로 예산 검사(그리기 횟수 · 삼각형 · 재질 · 이름 규칙), media/models/manifest.json 갱신
"""
import sys, os, json, shutil, subprocess, importlib.util
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'art', 'out'); MODELS = os.path.join(ROOT, 'media', 'models')

def gltf_transform():
    for c in (os.environ.get('GLTF_TRANSFORM'), shutil.which('gltf-transform')):
        if c and os.path.exists(c): return c
    return None

def build(name):
    os.makedirs(OUT, exist_ok=True); os.makedirs(MODELS, exist_ok=True)
    spec = importlib.util.spec_from_file_location(name, os.path.join(ROOT, 'art', 'blender', name + '.py'))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    raw = os.path.join(OUT, name + '.raw.glb'); dst = os.path.join(MODELS, name + '.glb')
    mod.build(raw)
    gt = gltf_transform()
    if gt:
        tmp = os.path.join(OUT, name + '.opt.glb')
        # 이름 규칙이 붙은 노드(seat_ · door_ · act_ · col_ · cut_ · light_)는 지우지 않게 flatten/join 은 static_ 끼리만 효과
        subprocess.run([gt, 'dedup', raw, tmp], check=True)
        subprocess.run([gt, 'meshopt', tmp, dst], check=True)
    else:
        shutil.copyfile(raw, dst)
    sys.path.insert(0, os.path.join(ROOT, 'art'))
    from check import check
    rep = check(dst)
    man_p = os.path.join(MODELS, 'manifest.json')
    man = json.load(open(man_p)) if os.path.exists(man_p) else {}
    man[name] = {'file': 'media/models/' + name + '.glb', 'bytes': os.path.getsize(dst), **rep['summary']}
    json.dump(man, open(man_p, 'w'), ensure_ascii=False, indent=1)
    print(json.dumps(rep, ensure_ascii=False, indent=1))
    return rep

if __name__ == '__main__':
    bad = [n for n in sys.argv[1:] if not build(n)['ok']]
    sys.exit(1 if bad else 0)
