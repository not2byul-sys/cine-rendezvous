# /box/ 원본 목록 만들기 (B안 · 12/22 서인님)
# 단위 1 = 1m, 캐릭터 1.40m. 층 높이 4.50m. 물건 크기 = 실제 제품 치수.
# 기존 게임은 방 배치 · 물건 자리만 참고(게임 값 × 0.875 = m). 코드 · 판정 상자는 가져오지 않음.
import json, os
K = .875
r2 = lambda v: round(v, 3)
OUT = os.path.join(os.path.dirname(__file__), 'world')
os.makedirs(OUT, exist_ok=True)
F1, F2, F3 = 0.0, 4.5, 9.0

# ---------- 방 껍데기: 바닥 사각형 · 바닥 높이 · 층고 (문 구멍은 doors 에서) ----------
rooms = [
  {"id": "lobby",    "name": "로비 1층", "floor": F1, "height": 9.0, "rect": [-7.875, 7.875, 1.75, 17.5], "wallTop": {"-z": F2}},
  {"id": "salon",    "name": "살롱",     "floor": F1, "height": 4.0, "rect": [-7.7, -1.66, -10.5, 1.75]},
  {"id": "balcony",  "name": "로비 2층", "floor": F2, "height": 4.5, "rect": [-7.875, 7.875, -3.5, 1.75], "open": ["+z"], "railingEdges": ["+z"]},
  {"id": "lounge",   "name": "3층 라운지", "floor": F3, "height": 3.06, "rect": [0.7, 7.7, -3.5, 5.25]},
  {"id": "rooftop",  "name": "루프탑",   "floor": F3, "height": 0, "rect": [7.7, 15.6, -3.5, 5.25], "railing": 1.1, "open": ["-x"]},
  {"id": "hall1",    "name": "1관",      "floor": F1, "height": 10.15, "rect": [200 - 7.44, 200 + 7.44, -15.75, 0]},
  {"id": "hall2",    "name": "2관",      "floor": F1, "height": 10.15, "rect": [300 - 7.44, 300 + 7.44, -15.75, 0]},
  {"id": "club",     "name": "아지트",   "floor": F1, "height": 5.6, "rect": [500 - 7.875, 500 + 7.875, -6.56, 6.56]},
  {"id": "corridor", "name": "지하 복도", "floor": F1, "height": 2.8, "rect": [600 - 1.84, 600 + 1.84, -6.56, 6.56]},
  {"id": "booth",    "name": "영사실",   "floor": F1, "height": 3.15, "rect": [700 - 3.68, 700 + 3.68, -2.98, 2.98]},
]
# 로비 1층 위쪽(2층 높이 이상)은 트여 있음 — 2층 발코니는 로비 뒤쪽(z < 1.75)
# ---------- 문 구멍 = 인접 관계 ----------
# wall: 어느 방의 어느 벽(x/z 값)에 구멍. pair: 이어지는 방(같은 자리 구멍). portal: 순간이동 도착 표시점
doors = [
  {"id": "door_lobby_salon",   "rooms": ["lobby", "salon"],   "axis": "z", "at": 1.75, "c": -5.16, "w": 2.3, "h": 2.3, "leaves": 2},
  {"id": "door_lobby_hall1",   "rooms": ["lobby"],            "axis": "z", "at": 1.75, "c": 0.0,   "w": 2.3, "h": 2.3, "leaves": 2, "portal": "portal_hall1_in"},
  {"id": "door_balcony_hall2", "rooms": ["balcony"],          "axis": "z", "at": -3.5, "c": 0.0,   "w": 2.3, "h": 2.3, "leaves": 2, "portal": "portal_hall2_in"},
  {"id": "door_lounge_rooftop","rooms": ["lounge", "rooftop"],"axis": "x", "at": 7.7,  "c": 0.875, "w": 2.3, "h": 2.3, "leaves": 2},
  {"id": "door_hall1_exit",    "rooms": ["hall1"],            "axis": "z", "at": 0.0,  "c": 200.0, "w": 3.15,"h": 3.15,"leaves": 2, "portal": "portal_lobby_from_hall1"},
  {"id": "door_hall2_exit",    "rooms": ["hall2"],            "axis": "z", "at": 0.0,  "c": 300.0, "w": 3.15,"h": 3.15,"leaves": 2, "portal": "portal_balcony_from_hall2"},
  {"id": "door_lobby_club",    "rooms": ["lobby"],            "axis": "x", "at": -7.875,"c": 3.5,  "w": 2.9, "h": 2.2, "leaves": 1, "portal": "portal_club_in", "panel": "bookshelf"},
  {"id": "door_club_exit",     "rooms": ["club"],             "axis": "x", "at": 507.875,"c": 5.6, "w": 1.3, "h": 2.2, "leaves": 1, "portal": "portal_lobby_from_club"},
]
portals = {  # 도착 표시점(위치 · 바라보는 방향)
  "portal_hall1_in": [200, F1, -1.9, 3.1416], "portal_lobby_from_hall1": [0, F1, 3.0, 0],
  "portal_hall2_in": [300, F1, -1.9, 3.1416], "portal_balcony_from_hall2": [0, F2, -2.3, 0],
  "portal_club_in": [506.5, F1, 4.7, -1.57], "portal_lobby_from_club": [-6.4, F1, 3.5, 1.57],
}
# ---------- 계단: 경사로 + 윗방 바닥 구멍 ----------
stairs = [
  {"id": "stair_lobby_balcony",  "from": "lobby",   "to": "balcony", "x0": 6.2, "x1": 7.6, "lo": 6.75, "hi": 1.75, "y0": F1, "y1": F2},
  {"id": "stair_balcony_lounge", "from": "balcony", "to": "lounge", "axis": "x", "z0": -3.4, "z1": -2.2, "lo": 1.0, "hi": 5.5, "y0": F2, "y1": F3},  # 2층 뒷벽을 따라 동쪽으로 오름 → 3층 라운지 안에 도착
]

# ---------- 물건 종류: 실제 치수(m) · 모양 · 충돌 · 표시점(물건 기준 상대 좌표, 앞 = -Z) ----------
def C(name, w, h, d, shape='box', col=True, anchors=None, wall=False):
  return {"name": name, "w": w, "h": h, "d": d, "shape": shape, "col": col, "wall": wall, "anchors": anchors or []}
seat = lambda i, x, z, y, face=0: {"id": f"seat_{i}", "p": [x, y, z], "face": face}
act = lambda i, fn, x=0, z=-.6, r=1.0: {"id": f"interact_{i}", "p": [x, 0, z], "fn": fn, "r": r}
catalog = {
  "chair_thonet":   C("의자(토넷 214)", .43, .84, .52, anchors=[seat("1", 0, 0, .46)]),
  "table_cafe":     C("카페 원탁", .60, .75, .60, 'cylinder'),
  "table_coffee":   C("커피 테이블", 1.2, .45, .6),
  "table_oval":     C("타원 테이블", 1.1, .45, 2.0),
  "chair_lounge":   C("라운지 체어(그레테 잘크)", .71, .75, .80, anchors=[seat("1", 0, .05, .40)]),
  "sofa_round":     C("원형 소파", 2.2, 1.4, 2.2, 'cylinder', anchors=[seat(str(i), r2(.95 * __import__('math').sin(i * 1.0472)), r2(.95 * __import__('math').cos(i * 1.0472)), .45, r2(i * 1.0472 + 3.1416)) for i in range(6)]),
  "sofa_chester3":  C("체스터필드 3인 소파", 2.1, .78, .9, anchors=[seat(str(i), x, .05, .45) for i, x in enumerate((-.65, 0, .65))]),
  "sofa_chester1":  C("체스터필드 1인 소파", 1.0, .78, .9, anchors=[seat("1", 0, .05, .45)]),
  "sofa_club":      C("아지트 소파 1칸", .65, .80, .75, anchors=[seat("1", 0, .05, .42)]),
  "floor_lamp":     C("플로어 스탠드", .4, 1.6, .4, 'cylinder'),
  "rug":            C("러그", 2.8, .01, 4.2, col=False),
  "booth_ticket":   C("매표 부스", 2.3, 2.5, 2.9, anchors=[{"id": "counter_ticket", "p": [1.6, 0, 0], "staff": [.4, 0, 0], "fn": "buy_ticket"}]),
  "bar_cafe":       C("카페 바", 1.0, 1.05, 3.4, anchors=[{"id": "counter_cafe", "p": [-.9, 0, 0], "staff": [.8, 0, 0], "fn": "menu_cafe"}]),
  "bar_snack":      C("과자 매점 카운터", 1.0, 1.05, 3.4, anchors=[{"id": "counter_snack", "p": [-.9, 0, 0], "staff": [.8, 0, 0], "fn": "menu_snack"}]),
  "phone_booth":    C("공중전화 박스", .95, 2.4, .95, anchors=[act("phone", "phone", 0, -.8)]),
  "trash_bin":      C("휴지통", .40, .70, .40, 'cylinder', anchors=[act("trash", "trash", 0, -.5, .8)]),
  "tree_xmas":      C("크리스마스 트리", 2.1, 3.5, 2.1, 'cylinder', anchors=[act("tree", "tree_light", 0, -1.4, 1.5)]),
  "tree_mini":      C("작은 트리", .7, 1.1, .7, 'cylinder', anchors=[act("tree", "tree_light", 0, -.7)]),
  "plant_large":    C("큰 화분", .6, 1.7, .6, 'cylinder'),
  "plant_small":    C("작은 화분", .45, 1.1, .45, 'cylinder'),
  "side_table_vase":C("협탁 · 화병", .5, 1.1, .4),
  "bookstand":      C("간이 책꽂이", .8, 1.0, .3, anchors=[act("books", "books", 0, -.6)]),
  "wall_lamp":      C("벽등", .35, .5, .2, wall=True, col=False),
  "poster":         C("포스터 액자", .69, 1.02, .04, wall=True, col=False, anchors=[act("poster", "poster", 0, -.8)]),
  "poster_big":     C("큰 포스터(앨리스의 저녁)", 1.0, 1.5, .04, wall=True, col=False, anchors=[act("poster", "film_info", 0, -.9)]),
  "board":          C("상영 게시판", 1.0, 1.0, .06, wall=True, col=False, anchors=[act("board", "timetable", 0, -.8)]),
  "gallery":        C("클래식 포스터 갤러리", 2.0, 1.2, .05, wall=True, col=False),
  "clock":          C("벽시계", .8, .8, .06, wall=True, col=False),
  "door_archive":   C("ARCHIVES 철문(잠김)", 1.0, 2.1, .1, wall=True, anchors=[act("archive", "archive_locked", 0, -.7)]),
  "chandelier_big": C("가운데 샹들리에", 1.2, .9, 1.2, 'cylinder', col=False),
  "chandelier":     C("양옆 샹들리에", .9, .7, .9, 'cylinder', col=False),
  "seat_cinema":    C("관람석", .55, 1.0, .6, anchors=[seat("1", 0, .05, .45)]),
  "screen":         C("스크린", 13.0, 7.3, .05, wall=True, col=False),
  "coffee_machine": C("커피 자판기", .7, 1.85, .85, anchors=[act("coffee", "vending", 0, -.7)]),
  "record_player":  C("레코드 플레이어", .5, .6, 1.4, anchors=[act("record", "record", -.6, 0)]),
  "trophy":         C("영화 월드컵 트로피", .6, 1.65, 1.05, anchors=[act("worldcup", "worldcup", .8, 0)]),
  "fridge":         C("냉장고", .45, .4, .8),
  "bar_self":       C("셀프 바", 2.6, 1.0, .9, anchors=[act("selfbar", "self_bar", 0, -.8)]),
  "video_shelf":    C("비디오 선반", 2.6, 1.6, .5, anchors=[act("video", "video_pick", 0, -.8)]),
  "railing":        C("난간", .05, 1.1, .05, col=True),
}
for k, v in catalog.items():
  v["model"] = f"models/{k}.glb"
  v.setdefault("rotY", 0)  # GLB 앞뒤 방향 맞춤(라디안, y축). 박스 앞 = -Z. 들여올 때 이 값만큼 돌린 뒤 자동 배율 · 바닥 가운데 정렬

# ---------- 단일 배치 목록 (원본) ----------
P = []
def put(kind, room, x, z, rot=0, y=None, note=""):
  P.append({"id": f"{kind}_{len(P)+1:03d}", "kind": kind, "room": room, "x": r2(x), "z": r2(z), "rot": r2(rot), **({"y": r2(y)} if y is not None else {}), **({"note": note} if note else {})})
g = lambda v: v * K  # 게임 값 → m
# 로비 1층 (서쪽 = 매표 · 라운지 / 동쪽 = 계단 · 카페 · 매점)
put("booth_ticket", "lobby", g(-7.47) + .2, g(8.25), 0)
put("phone_booth", "lobby", g(-8.0), g(18.95), 1.57)
put("tree_xmas", "lobby", g(-7.47), g(11.4))
put("sofa_chester3", "lobby", g(-8.14) + .3, g(15.7), 1.57)
put("sofa_chester1", "lobby", g(-6.45), g(17.24), 3.1416)
put("sofa_chester1", "lobby", g(-6.45), g(13.91), 0)
put("table_coffee", "lobby", g(-7.72) + .5, g(15.7), 1.57)
put("floor_lamp", "lobby", g(-8.0), g(17.6))
put("rug", "lobby", g(-7.0), g(15.55))
for z in (7.28, 8.58):
  put("chair_lounge", "lobby", g(-2.58), g(z), 1.57)
  put("chair_lounge", "lobby", g(0.48), g(z), -1.57)
put("sofa_round", "lobby", g(-2.24), g(11))
put("sofa_round", "lobby", g(2.64), g(11))
put("table_cafe", "lobby", g(-4.92), g(18.9)); put("chair_thonet", "lobby", g(-5.54), g(18.9), 1.57); put("chair_thonet", "lobby", g(-3.86), g(18.9), -1.57)
put("table_cafe", "lobby", g(5.27), g(18.85)); put("chair_thonet", "lobby", g(4.65), g(18.85), 1.57); put("chair_thonet", "lobby", g(6.35), g(18.85), -1.57)
put("bar_cafe", "lobby", g(7.69) + .2, g(10.04) + 1.0, note="계단 입구를 막지 않게 게임보다 1m 정문 쪽")
put("bar_snack", "lobby", g(7.66) + .2, g(15.98))
put("trash_bin", "lobby", g(7.45) - .5, g(10.65) - 2.2)
put("trash_bin", "lobby", g(-8.25) + .3, g(2.65) + .4)
put("plant_large", "lobby", g(-8.35) + .1, g(17.35) - .6)
put("plant_large", "lobby", g(8.35) - .2, g(19.35) - .9)
put("plant_small", "lobby", g(-8.2) + .2, g(1.3) + 1.2)
put("plant_small", "lobby", g(8.15) - .3, g(13.1))
put("side_table_vase", "lobby", g(-2.4), g(2.42) + .1)
put("side_table_vase", "lobby", g(2.4), g(2.42) + .1)
put("door_archive", "lobby", g(5.35), 1.75 + .06, 3.1416, y=1.05)
for x in (-2.4, 2.4): put("wall_lamp", "lobby", g(x), 1.75 + .1, 3.1416, y=2.0)
for z in (7, 12, 17):
  put("wall_lamp", "lobby", -7.875 + .1, g(z), 1.57, y=2.6)
  put("wall_lamp", "lobby", 7.875 - .1, g(z), -1.57, y=2.6)
put("board", "lobby", 7.875 - .03, g(7.48), -1.57, y=1.6, note="NOW SHOWING")
put("board", "lobby", -7.875 + .03, g(17), 1.57, y=1.6, note="COMING SOON")
put("gallery", "lobby", -7.875 + .03, g(14.2), 1.57, y=2.2)
put("clock", "lobby", -7.875 + .03, g(8.7), 1.57, y=3.4)
put("poster_big", "lobby", g(3.7), 1.75 + .03, 3.1416, y=1.4)
put("chandelier_big", "lobby", 0, g(8.1), y=7.4)
for x, z in ((-6, 17), (6, 17), (-6, 11), (6, 11), (-6, 5), (6, 5)): put("chandelier", "lobby", g(x), g(z), y=7.6)
# 살롱
put("table_oval", "salon", g(-5.25), g(-8.2))
for x, z in ((-6.78, -8.85), (-3.72, -8.85), (-6.78, -7.55), (-3.72, -7.55)): put("chair_lounge", "salon", g(x), g(z), 1.57 if x < -5 else -1.57)
put("bookstand", "salon", g(-2.9), g(-11.68) + .25)
# 로비 2층
put("table_cafe", "balcony", g(-5.6), g(-0.4)); put("chair_thonet", "balcony", g(-6.35), g(-0.4), 1.57); put("chair_thonet", "balcony", g(-4.85), g(-0.4), -1.57)
for x in (-4.0, -3.3, -2.6): put("sofa_club", "balcony", x, -3.5 + .45, 3.1416, note="뒷벽(오른쪽은 3층 계단 자리)")
put("tree_mini", "balcony", g(-2.05), g(-3.44) + .3)
put("plant_large", "balcony", g(-8.34) + .2, -3.5 + .4)
put("plant_small", "balcony", g(-8.38) + .3, g(1.19) - .2)
for x in (-7.1, -5.15): put("poster", "balcony", g(x), -3.5 + .03, 0, y=6.3)
put("poster_big", "balcony", g(4.9) - 1.0, -3.5 + .03, 0, y=6.2)
for x in (-2.6, 2.6): put("wall_lamp", "balcony", g(x), -3.5 + .1, 0, y=7.0)
for s in (-1, 1): put("wall_lamp", "balcony", s * (7.875 - .1), g(-2), -s * 1.57, y=7.0)
for s in (-1, 1):
  for z in (3.6, 5):
    put("poster", "lobby", s * (7.875 - .03), g(z), -s * 1.57, y=5.6)
# 3층 라운지 · 루프탑 (게임 3층 배치를 새 자리로: x = 7.7 + (gx-800)·0.875, z = gz·0.875 + 0.875)
gx3 = lambda gx: 7.7 + (gx - 800) * K; gz3 = lambda gz: gz * K + .875
for t, cs in ((((797.05, -1.5)), ((798.05, -1.5, -1.57), (796.6, -.68, 2.59), (796.6, -2.32, .55))),
              (((803.12, -2.6)), ((802.5, -2.6, 1.57), (803.9, -2.6, -1.57))),
              (((805.52, 2.2)), ((804.9, 2.2, 1.57), (806.3, 2.2, -1.57)))):
  room = "lounge" if t[0] < 800 else "rooftop"
  put("table_cafe", room, gx3(t[0]), gz3(t[1]))
  for cx, cz, cr in cs: put("chair_thonet", room, gx3(cx), gz3(cz), cr)
# 상영관: 관람석 8열 × 8석 · 스크린
cols = (-5.65, -4.2, -2.75, -1.3, 1.3, 2.75, 4.2, 5.65); rows = (-14.2, -12.33, -10.46, -8.58, -6.71, -4.84, -2.97, -1.1)
for hx, hid in ((200, "hall1"), (300, "hall2")):
  for ri, rz in enumerate(rows):
    for ci, cx in enumerate(cols): put("seat_cinema", hid, hx + cx * K, rz * K, 3.1416, note=f"{'ABCDEFGH'[ri]}{ci+1:02d}")
  put("screen", hid, hx, -15.75 + .05, 0, y=1.6)
  put("trash_bin", hid, hx + 2.8 * K, -.9 * K - .3)
# 아지트 (게임 아지트 배치 × 0.875, 가운데 500 기준)
gc = lambda gx: 500 + (gx - 500) * K
for x, z, r in ((497.06, .05, 1.57), (497.06, -.6, 1.57), (497.06, -1.25, 1.57), (502.94, -1.25, -1.57), (502.94, -.6, -1.57), (502.94, .05, -1.57), (499.35, -3.14, 0), (500, -3.14, 0), (500.65, -3.14, 0)):
  put("sofa_club", "club", gc(x), z * K, r)
put("table_coffee", "club", 500, -.6 * K)
put("trophy", "club", gc(491.7), 6 * K)
put("record_player", "club", gc(508.63), -4.73 * K)
put("coffee_machine", "club", gc(507.9), 5 * K, -1.57)
put("tree_mini", "club", gc(497.4), 6.6 * K)
put("fridge", "club", gc(508.61), -4.3 * K + .6)
put("bar_self", "club", gc(492.1), 1.6 * K, 1.57); put("bar_self", "club", gc(506.18), -6.4 * K + .3); put("bar_self", "club", gc(494), 6.4 * K - .2, 3.1416)
put("video_shelf", "club", gc(494), -7.02 * K + .3)
put("screen", "club", 500, -6.56 + .05, 0, y=1.2)
put("trash_bin", "club", gc(491.7) + .3, 6.8 * K - .4)
# 지하 복도 · 영사실은 빈 방(게임에 걸어 들어가는 문 없음)

# NPC 시작 자리(예시 · 이름으로만 씀)
npc = [{"id": "npc_spawn_lobby_1", "room": "lobby", "p": [-1, F1, 14], "face": 3.14}, {"id": "npc_spawn_lobby_2", "room": "lobby", "p": [3, F1, 6], "face": 0}, {"id": "npc_spawn_balcony_1", "room": "balcony", "p": [-3, F2, -1], "face": 0}, {"id": "npc_spawn_lounge_1", "room": "lounge", "p": [3, F3, 2], "face": 0}]
spawn = {"id": "spawn_entry", "p": [0, F1, 15.0], "face": 3.14}

json.dump({"unit": "m", "character": {"height": 1.4, "radius": .2}, "floors": [F1, F2, F3], "rooms": rooms, "doors": doors, "stairs": stairs, "portals": portals}, open(f"{OUT}/rooms.json", "w"), ensure_ascii=False, indent=1)
KA = {k: v.pop("anchors") for k, v in catalog.items()}
json.dump(catalog, open(f"{OUT}/catalog.json", "w"), ensure_ascii=False, indent=1)
json.dump(P, open(f"{OUT}/placements.json", "w"), ensure_ascii=False, indent=0)
json.dump({"kinds": {k: a for k, a in KA.items() if a}, "spawn": spawn, "npc": npc, "note": "kinds = 물건 종류별 표시점(물건 원점 기준 상대 좌표, 앞 = -Z, 위 = +Y, 회전은 물건을 따라감). 코드는 이름(seat_* · door_* · portal_* · stair_* · counter_* · interact_* · npc_spawn_*)으로만 찾음"}, open(f"{OUT}/anchors.json", "w"), ensure_ascii=False, indent=1)
os.makedirs(os.path.join(os.path.dirname(__file__), "models"), exist_ok=True)
mi = os.path.join(os.path.dirname(__file__), "models", "index.json")
if not os.path.exists(mi): json.dump([], open(mi, "w"))  # 넣은 GLB 이름 목록(종류 id). 없으면 박스로 표시
print(len(P), "placements ·", len(catalog), "kinds ·", len(rooms), "rooms")
