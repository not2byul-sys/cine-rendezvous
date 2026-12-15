"""247 — 파이프라인 확인용 견본: 로비 라운지 한 묶음(안락의자 2 · 둥근 탁자 · 스탠드 · 앉을 자리 · 충돌 상자 · 조명)
실행: python art/build.py sample_lounge   (bpy 모듈 또는 blender -b -P)
"""
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from common import reset, box, cyl, empty, group, export

def armchair(name, x, y, rot):
    g = group(name, (x, y, 0)); g.rotation_euler = (0, 0, rot)
    box('static_' + name + '_seat', (0.7, 0.62, 0.14), (0, 0, 0.42), 'green_velvet', g, bevel=0.03)
    box('static_' + name + '_back', (0.7, 0.12, 0.55), (0, 0.27, 0.74), 'green_velvet', g, bevel=0.03)
    for sx in (-0.33, 0.33):
        box('static_' + name + '_arm' + ('L' if sx < 0 else 'R'), (0.06, 0.6, 0.06), (sx, 0, 0.62), 'wall_wood', g)
        for sy in (-0.26, 0.26):
            box('static_' + name + '_leg', (0.05, 0.05, 0.36), (sx, sy, 0.18), 'wall_wood', g)
    # 앉을 자리: 엉덩이 위치, 앉아서 보는 방향 = 의자 앞(-Y)
    empty('seat_armchair_' + name, (0, -0.05, 0.48), 0.0, g)
    return g

def build(out):
    reset()
    root = group('lounge')
    armchair('chairA', -0.9, 0, math.radians(-20)).parent = root
    armchair('chairB', 0.9, 0, math.radians(20)).parent = root
    t = group('table', (0, -0.6, 0)); t.parent = root
    cyl('static_table_top', 0.45, 0.04, (0, 0, 0.62), 'burgundy', t, 32)
    cyl('static_table_leg', 0.05, 0.6, (0, 0, 0.3), 'wall_wood', t)
    cyl('static_table_foot', 0.22, 0.03, (0, 0, 0.015), 'wall_wood', t, 24)
    box('col_table', (0.95, 0.95, 0.7), (0, -0.6, 0.35), 'black', root)  # 게임이 숨기고 충돌로만 씀
    l = group('lamp', (0, -0.6, 0.64)); l.parent = root
    cyl('static_lamp_pole', 0.015, 0.25, (0, 0, 0.125), 'brass', l)
    cyl('static_lamp_shade', 0.12, 0.14, (0, 0, 0.3), 'cream', l, 20)
    empty('light_lamp', (0, -0.6, 0.95), 0.0, root, intensity=0.6, distance=3.0, color='FFE8C4')
    act = empty('act_look_lamp', (0, -0.6, 0.9), 0.0, root, label='스탠드 살펴보기')
    export(out)

if __name__ == '__main__':
    build(sys.argv[-1] if sys.argv[-1].endswith('.glb') else 'art/out/sample_lounge.glb')
