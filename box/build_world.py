# /box/ 원본 목록 만들기 (B안 · 12/22 서인님)
# 단위 1 = 1m, 캐릭터 1.40m. 층 높이 4.50m. 물건 크기 = 실제 제품 치수.
# 기존 게임은 방 배치 · 물건 자리만 참고(게임 값 × 0.875 = m). 코드 · 판정 상자는 가져오지 않음.
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
K = .875
r2 = lambda v: round(v, 3)
OUT = os.path.join(os.path.dirname(__file__), 'world')
os.makedirs(OUT, exist_ok=True)
F1, F2, F3 = 0.0, 4.5, 9.0
# 12/23 00:17 서인님 「로비를 기존보다 30% 넓게 · 비율 유지 · 벽 물건은 벽에 붙게 · 정문 쪽으로 넓어지게」:
# 가로 · 세로 각각 ×1.3(15.75 → 20.475m). 뒤쪽 벽(z 1.75 · 1관 / 살롱 문 · 2층 발코니 쪽)은 그대로 두고 정문 쪽(+z)과 양옆으로 늘림. 로비 2층(발코니)은 같은 가로로 맞춤(옆벽 · 계단이 이어지게)
LS = 1.3
LX0, LX1, LZ0 = -7.875 * LS, 7.875 * LS, 1.75
LZ1 = LZ0 + 15.75 * LS
sz = lambda z: LZ0 + (z - LZ0) * LS      # 예전 로비 z → 넓힌 로비 z(뒤쪽 벽 기준 비례)
sxl = lambda x: x * LS                   # 예전 로비 x → 넓힌 로비 x(가운데 기준 비례)

# 12/23 「3층 넓이를 1층 전체 면적만큼」: 3층 라운지 = 로비 1층과 같은 20.475 × 20.475m(뒤쪽 벽 z -3.5 · 계단 자리 그대로, 양옆 · 앞으로 넓힘). 루프탑은 크기 그대로 새 동쪽 벽 밖으로
UZ0 = -3.5
UZ1 = UZ0 + (LZ1 - LZ0)
RZ = UZ0 + .3 * (UZ1 - UZ0)                                  # 12/23 01:36 「3층의 70%는 야외 루프탑」: 안쪽 30% = 실내 라운지, 앞쪽 70% = 루프탑
# 12/23 04:00 「3층 실내의 크기를 20% 더 키워줘」: 실내 깊이 ×1.2(가로는 건물 폭 그대로). 루프탑 크기 · 가구는 그대로 앞(+z)으로 밀림
DZ3 = .2 * (RZ - UZ0); RZ += DZ3; UZ1 += DZ3
roof_x = lambda x: LX0 + (x - 7.7) / 7.9 * (LX1 - LX0)           # 예전 루프탑 x → 지금 루프탑 x(비례)
roof_z = lambda z: RZ + (z - UZ0) / 8.75 * (UZ1 - RZ)            # 예전 루프탑 z → 지금 루프탑 z(비례)
uxl = lambda x: LX0 + (x - .7) / 7.0 * (LX1 - LX0)           # 예전 라운지 x → 넓힌 라운지 x(비례)
uz = lambda z: UZ0 + (z - UZ0) / 8.75 * (RZ - UZ0)          # 예전 라운지 z → 넓힌 라운지 z(뒤쪽 벽 기준 비례)

# 12/23 01:34 「살롱 공간 2배」: 6.04 × 12.25(74㎡) → 8.58 × 17.25(148㎡). 문 · 동쪽 벽은 그대로, 서쪽 = 로비 서쪽 벽선까지, 안쪽(-z)으로 넓힘
SX0, SX1, SZ1 = LX0, -1.66, 1.75
SZ0 = SZ1 - 17.25
SDX = (SX0 + SX1) / 2 - (-4.68)                              # 가운데 물건의 좌우 이동
SDZ = SZ0 - (-10.5)                                          # 안쪽 벽 물건의 앞뒤 이동
SW = SX0 - (-7.7)                                            # 서쪽 벽 물건 곁의 가구 이동
ssz = lambda z: SZ1 - (SZ1 - z) * 17.25 / 12.25              # 예전 살롱 z → 넓힌 살롱 z(문 쪽 기준 비례)

# 12/23 01:53 「3층 올라가는 구조가 안 좋아 · 2층도 넓게」: 2층을 로비 위로 z 8.0 까지 내밀고(깊이 5.25 → 11.5m), 2→3층 계단은 뒷벽 → 서쪽 벽(로비 계단과 좌우 대칭)
BZ1 = 4.875  # 12/23 05:53 「2층 돌출 절반」: 1층 뒷벽(1.75)에서 6.25 → 3.125m
S3X0, S3X1, S3LO, S3HI = LX1 - .15 - 2.2, LX1 - .15, 1.3, -2.2   # 12/23 02:08 「2층 계단 쪽에 같이 · 연달아」: 로비 계단 바로 뒤에 일직선으로

# ---------- 방 껍데기: 바닥 사각형 · 바닥 높이 · 층고 (문 구멍은 doors 에서) ----------
rooms = [
  {"id": "lobby",    "name": "로비 1층", "floor": F1, "height": 9.0, "rect": [LX0, LX1, LZ0, LZ1], "wallTop": {"-z": F2}},
  {"id": "salon",    "name": "살롱",     "floor": F1, "height": 4.0, "rect": [SX0, SX1, SZ0, SZ1]},
  {"id": "balcony",  "name": "로비 2층", "floor": F2, "height": 4.5, "rect": [LX0, LX1, -3.5, BZ1], "open": ["+z"], "railingEdges": ["+z"]},
  {"id": "lounge",   "name": "3층 라운지", "floor": F3, "height": 3.06, "rect": [LX0, LX1, UZ0, RZ]},
  {"id": "rooftop",  "name": "루프탑",   "floor": F3, "height": 0, "rect": [LX0, LX1, RZ, UZ1], "railing": 1.1, "open": ["-z"]},
  {"id": "hall1",    "name": "1관",      "floor": F1, "height": 10.15, "rect": [200 - 7.44, 200 + 7.44, -15.75, 0]},
  {"id": "hall2",    "name": "2관",      "floor": F1, "height": 10.15, "rect": [300 - 7.44, 300 + 7.44, -15.75, 0]},
  # 12/24 13:08 서인님이 2 · 3 · 4관 상영작을 정해 모두 엶: 3 · 4관 안 = 2관과 같은 방
  {"id": "hall3",    "name": "3관",      "floor": F1, "height": 10.15, "rect": [400 - 7.44, 400 + 7.44, -15.75, 0]},
  {"id": "hall4",    "name": "4관",      "floor": F1, "height": 10.15, "rect": [900 - 7.44, 900 + 7.44, -15.75, 0]},
  {"id": "hall5",    "name": "5관",      "floor": F1, "height": 10.15, "rect": [1000 - 7.44, 1000 + 7.44, -15.75, 0]},  # 12/24 22:10 관 하나 더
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
  # 12/24 22:10 서인님 「기존 기록실 문이 있던 곳에 2관」: 1층 = 1 · 2관, 2층 문 셋은 왼쪽부터 3 · 4 · 5관
  {"id": "door_lobby_hall2",   "rooms": ["lobby"],            "axis": "z", "at": 1.75, "c": 6.2,   "w": 2.3, "h": 2.3, "leaves": 2, "portal": "portal_hall2_in"},
  {"id": "door_balcony_hall3", "rooms": ["balcony"],          "axis": "z", "at": -3.5, "c": -6.2,  "w": 2.3, "h": 2.3, "leaves": 2, "portal": "portal_hall3_in"},
  {"id": "door_balcony_hall4", "rooms": ["balcony"],          "axis": "z", "at": -3.5, "c": 0.0,   "w": 2.3, "h": 2.3, "leaves": 2, "portal": "portal_hall4_in"},
  {"id": "door_balcony_hall5", "rooms": ["balcony"],          "axis": "z", "at": -3.5, "c": 6.2,   "w": 2.3, "h": 2.3, "leaves": 2, "portal": "portal_hall5_in"},
  {"id": "door_lounge_rooftop","rooms": ["lounge", "rooftop"],"axis": "z", "at": RZ,   "c": 0.0, "w": 2.3, "h": 2.3, "leaves": 2},
  # 12/23 02:25 「기존 게임과 같은 구조」: 3층 계단 없음 — 2층 동쪽 벽(로비 계단 쪽) 문으로 3층에 드나듦
  {"id": "door_balcony_lounge","rooms": ["balcony"],          "axis": "x", "at": LX1, "c": -.6,  "w": 1.6, "h": 2.3, "leaves": 2, "portal": "portal_lounge_in"},
  {"id": "door_hall1_exit",    "rooms": ["hall1"],            "axis": "z", "at": 0.0,  "c": 200.0, "w": 3.15,"h": 3.15,"leaves": 2, "portal": "portal_lobby_from_hall1"},
  {"id": "door_hall2_exit",    "rooms": ["hall2"],            "axis": "z", "at": 0.0,  "c": 300.0, "w": 3.15,"h": 3.15,"leaves": 2, "portal": "portal_lobby_from_hall2"},
  {"id": "door_hall3_exit",    "rooms": ["hall3"],            "axis": "z", "at": 0.0,  "c": 400.0, "w": 3.15,"h": 3.15,"leaves": 2, "portal": "portal_balcony_from_hall3"},
  {"id": "door_hall4_exit",    "rooms": ["hall4"],            "axis": "z", "at": 0.0,  "c": 900.0, "w": 3.15,"h": 3.15,"leaves": 2, "portal": "portal_balcony_from_hall4"},
  {"id": "door_hall5_exit",    "rooms": ["hall5"],            "axis": "z", "at": 0.0,  "c": 1000.0, "w": 3.15,"h": 3.15,"leaves": 2, "portal": "portal_balcony_from_hall5"},
  {"id": "door_lobby_club",    "rooms": ["lobby"],            "axis": "x", "at": LX0,"c": sz(3.5),  "w": 2.9, "h": 2.2, "leaves": 1, "portal": "portal_club_in", "panel": "bookshelf"},
  {"id": "door_club_booth",    "rooms": ["club"],             "axis": "x", "at": 507.875,"c": 2.19, "w": 1.14, "h": 2.2, "leaves": 1, "portal": "portal_booth_in"},
  {"id": "door_booth_exit",    "rooms": ["booth"],            "axis": "z", "at": 2.98,   "c": 701.05, "w": .9, "h": 2.2, "leaves": 1, "portal": "portal_club_from_booth"},
  {"id": "door_club_exit",     "rooms": ["club"],             "axis": "z", "at": 6.56,   "c": 507.0, "w": 1.2, "h": 2.2, "leaves": 1, "portal": "portal_lobby_from_club"},
]
portals = {  # 도착 표시점(위치 · 바라보는 방향)
  "portal_lounge_in": [-3.7, F3, -.4, 1.5708], "portal_balcony_from_lounge": [LX1 - 1.5, F2, -.6, -1.5708],
  "portal_salon_view": [-5.16, F1, -3.1, 3.1416],
  "portal_hall1_in": [200, F1, -1.9, 3.1416], "portal_lobby_from_hall1": [0, F1, 3.0, 0],
  "portal_hall2_in": [300, F1, -1.9, 3.1416], "portal_lobby_from_hall2": [6.2, F1, 3.0, 0],
  "portal_hall3_in": [400, F1, -1.9, 3.1416], "portal_balcony_from_hall3": [-6.2, F2, -2.3, 0],
  "portal_hall4_in": [900, F1, -1.9, 3.1416], "portal_balcony_from_hall4": [0, F2, -2.3, 0],
  "portal_hall5_in": [1000, F1, -1.9, 3.1416], "portal_balcony_from_hall5": [6.2, F2, -2.3, 0],
  "portal_booth_in": [699.475, F1, .96, 3.1416], "portal_club_from_booth": [506.7, F1, 2.19, -1.5708],
  "portal_club_in": [505.5, F1, 2.7, -2.606], "portal_lobby_from_club": [LX0 + 1.475, F1, sz(3.5), 1.57],
}
# ---------- 계단: 경사로 + 윗방 바닥 구멍 ----------
# 12/22 23:36 서인님 「계단 본체 폭 2.2m 기준」: 두 계단 폭 1.4 / 1.2 → 2.2m (로비 계단은 서쪽으로, 2→3층 계단은 북쪽으로 넓힘)
# 12/22 22:24 서인님 「경사 가파르게, 바닥 면적 30% 줄이기」: 폭 그대로 · 길이 ×0.7 (로비 5.0 → 3.5m, 2→3층 4.5 → 3.15m). 위 끝(도착 자리)은 그대로, 아래 끝을 당김
stairs = [
  {"id": "stair_lobby_balcony",  "from": "lobby",   "to": "balcony", "x0": LX1 - .15 - 2.2, "x1": LX1 - .15, "lo": 5.25, "hi": 1.75, "y0": F1, "y1": F2},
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
  "chair_lounge":   C("라운지 체어(그레테 잘크)", .70, .83, .80, anchors=[seat("1", 0, .05, .40)]),
  # 12/22 23:36 서인님 「3D 교체 기준 — 상자 = 3D 모델 전체를 감싸는 크기(게임 실측)」로 고친 것: 원형 소파 · 트리 · 부스 3 · 샹들리에 · 벽등 · 화분 · 스탠드 · 냉장고
  "sofa_round":     C("원형 소파", 1.74, 1.1, 1.74, 'cylinder', anchors=[seat(str(i), r2(.72 * __import__('math').sin(i * 1.0472)), r2(.72 * __import__('math').cos(i * 1.0472)), .42, r2(i * 1.0472 + 3.1416)) for i in range(6)]),
  "sofa_chester3":  C("체스터필드 3인 소파", 2.1, .78, .9, anchors=[seat(str(i), x, .05, .45) for i, x in enumerate((-.6, 0, .6))]), 
  "sofa_chester1":  C("체스터필드 1인 소파", 1.0, .78, .9, anchors=[seat("1", 0, .05, .45)]),
  "sofa_club":      C("아지트 소파 1칸", .65, .80, .75, anchors=[seat("1", 0, .05, .42)]),
  "floor_lamp":     C("플로어 스탠드(갓 포함)", .5, 1.6, .5, 'cylinder'),
  "rug":            C("러그", 2.8, .01, 4.2, col=False),
  "booth_ticket":   C("매표 부스", 2.97, 3.08, 2.42, anchors=[{"id": "counter_ticket", "p": [0, 0, -1.71], "staff": [0, 0, -.44], "fn": "buy_ticket"}]),
  "bar_cafe":       C("카페 부스(카운터 · 진열장 · 머신 · 뒷벽 포함)", 3.4, 2.8, 2.0, anchors=[{"id": "counter_cafe", "p": [0, 0, -1.4], "staff": [0, 0, -.4], "fn": "menu_cafe"}]),  # 12/23 00:00 서인님 「매점 크기로 카페도 똑같이」 · 손님 = 앞면 0.4m 앞 · 직원 = 부스 안
  "bar_snack":      C("매점 부스(카운터 · 유리 진열대 · 뒷벽 포함)", 3.4, 2.8, 2.0, anchors=[{"id": "counter_snack", "p": [0, 0, -1.4], "staff": [0, 0, -.4], "fn": "menu_snack"}]),
  "phone_booth":    C("공중전화 박스", .95, 2.4, .95, anchors=[act("phone", "phone", 0, -.8)]),
  "trash_bin":      C("휴지통", .40, .70, .40, 'cylinder', anchors=[act("trash", "trash", 0, -.5, .8)]),
  "tree_xmas":      C("크리스마스 트리", 2.42, 3.91, 2.32, 'cylinder', anchors=[act("tree", "tree_light", 0, -1.0, 1.3)]),
  "tree_mini":      C("작은 트리", .7, 1.1, .7, 'cylinder', anchors=[act("tree", "tree_light", 0, -.7)]),
  "plant_large":    C("큰 화분(극락조 · 잎 포함)", 1.0, 1.7, 1.0, 'cylinder'),
  "plant_small":    C("작은 화분(잎 포함)", .7, 1.1, .7, 'cylinder'),
  "side_table_vase":C("협탁 · 화병", .5, 1.1, .4),
  "bookstand":      C("간이 책꽂이", .8, 1.0, .3, anchors=[act("books", "books", 0, -.6)]),
  "wall_lamp":      C("벽등", .53, .31, .30, wall=True, col=False),
  "poster":         C("포스터 액자", .69, 1.02, .04, wall=True, col=False, anchors=[act("poster", "poster", 0, -.8)]),
  "poster_big":     C("큰 포스터(앨리스의 저녁)", 1.0, 1.5, .04, wall=True, col=False, anchors=[act("poster", "film_info", 0, -.9)]),
  "board":          C("상영 게시판", 1.0, 1.0, .06, wall=True, col=False, anchors=[act("board", "timetable", 0, -.8)]),
  "gallery":        C("클래식 포스터 갤러리", 2.0, 1.2, .05, wall=True, col=False),
  "clock":          C("벽시계", .8, .8, .06, wall=True, col=False),
  "door_archive":   C("ARCHIVES 철문(잠김)", 1.0, 2.1, .1, wall=True, anchors=[act("archive", "archive_locked", 0, -.7)]),
  "chandelier_big": C("가운데 샹들리에(체인 포함)", 1.3, 1.6, 1.3, 'cylinder', col=False),
  "chandelier":     C("양옆 샹들리에(체인 포함 · 가운데의 0.7배)", .91, 1.12, .91, 'cylinder', col=False),
  "seat_cinema":    C("관람석", .55, 1.0, .6, anchors=[seat("1", 0, .05, .45)]),
  "screen":         C("스크린", 13.0, 7.3, .05, wall=True, col=False),
  "screen_club":    C("아지트 스크린(200인치)", 4.43, 2.49, .05, wall=True, col=False),
  "coffee_machine": C("커피 자판기", .7, 1.85, .85, anchors=[act("coffee", "vending", 0, -.7)]),
  "record_player":  C("레코드 플레이어", 1.4, .6, .5, anchors=[act("record", "record", 0, -.6)]),
  "trophy":         C("영화 월드컵 트로피", 1.05, 1.65, .6, anchors=[act("worldcup", "worldcup", 0, -.8)]),
  "fridge":         C("음료 냉장고(유리문)", .7, 1.62, .55),  # 이전 0.45 × 0.40 × 0.80 은 높이 · 깊이가 뒤바뀐 오류 → 게임 실측(0.8 × 1.85 × 0.62 × 0.875)
  "bar_self":       C("셀프 바", 2.6, 1.0, .9, anchors=[act("selfbar", "self_bar", 0, -.8)]),
  "video_shelf":    C("비디오 선반", 2.6, 1.6, .5, anchors=[act("video", "video_pick", 0, -.8)]),
  "railing":        C("난간", .05, 1.1, .05, col=True),
  "entrance_main":  C("정문(양문 · 문틀 · 위 간판)", 3.4, 3.6, .3, wall=True, col=False),  # 12/23 00:17 「정문도 표시」: 로비 앞쪽 벽 가운데. 바깥 공간이 없어 드나드는 문이 아니라 표시용(벽은 그대로 막힘)
  # 3층(12/22 22:45 「3층에 기존 아이템이 많이 없어」): 게임 3층 라운지 · 루프탑에 있던 것
  "bookcase":       C("책장(3층)", 1.2, 1.2, .35),
  "coat_stand":     C("코트걸이", .45, 1.8, .45, 'cylinder'),
  "umbrella_stand": C("우산꽂이", .25, .5, .25, 'cylinder'),
  "poster_small":   C("액자 포스터(3층)", .54, .75, .03, wall=True, col=False),
  "planter":        C("화분 상자(루프탑)", 2.2, .75, .5),
  "string_lights":  C("전구줄 7.4m(루프탑)", 7.4, .45, .05, wall=True, col=False),
  "string_lights_long": C("전구줄 8m(루프탑)", 8.0, .45, .05, wall=True, col=False),
  # 계단 난간(3D로 교체할 물건): 크기 = 두께 · (오르는 높이 + 난간 높이 0.9) · 계단 길이. 앞(-Z) 쪽이 위층. 충돌은 계단 옆벽이 맡음
  "rail_stair_lobby":   {**C("계단 난간(로비 1층→2층)", .06, 4.5 + 1.1, 3.5, 'rail', col=False), "rh": 1.1, "stair": "stair_lobby_balcony"},
  "rail_stair_lounge":  {**C("계단 난간(2층→3층)", .06, 4.5 + .9, 3.5, 'rail', col=False), "rh": .9, "stair": "stair_balcony_lounge"},
}
# 12/23 01:25 서인님 「정문 리스 · 살롱 = 영화애호가 토론 + 와인 + 대기 · 실제 형태 말고 실제 치수 · 조명 표시」. 조명 = 노랑, 리스 = 초록(박스 구분용)
LIGHT, GREEN = "#ffd45a", "#6f9a63"
catalog.update({
  "wreath":       {**C("리스 장식(정문)", .8, .8, .1, wall=True, col=False), "tint": GREEN},
  "wine_bar":     C("와인 바 카운터", 2.86, 1.21, 0.66),
  "wine_rack":    C("와인 랙(뒷벽 진열장)", 2.64, 2.2, 0.44),
  "wine_fridge":  C("와인 셀러(냉장)", 0.66, 1.76, 0.66),
  "bar_stool":    C("바 스툴", .38, .75, .38, 'cylinder', anchors=[{**seat("1", 0, 0, .75), "back": True}]),
  "table_high":   C("스탠딩 테이블", .6, 1.05, .6, 'cylinder'),
  "salon_screen": C("토론용 스크린(80인치)", 1.8, 1.05, .05, wall=True, col=False),
  "pendant_big":  {**C("조명 · 펜던트(토론석, 줄 포함)", .7, 1.6, .7, 'cylinder', col=False), "tint": LIGHT},
  "pendant_bar":  {**C("조명 · 바 펜던트(줄 포함)", .3, 1.5, .3, 'cylinder', col=False), "tint": LIGHT},
  "table_lamp":   {**C("조명 · 테이블 램프", .3, .45, .3, 'cylinder', col=False), "tint": LIGHT},
})
catalog.update({
  "pendant_bar_low": {**C("조명 · 바 펜던트(3층, 줄 포함)", .3, .8, .3, 'cylinder', col=False), "tint": LIGHT},
  "pendant_lounge":  {**C("조명 · 라운지 펜던트(3층, 줄 포함)", .7, .8, .7, 'cylinder', col=False), "tint": LIGHT},
})
catalog.update({
  "magazine_rack": C("영화잡지 거치대", .9, 1.2, .35),
  "magazine_wall": C("영화잡지 진열장", 2.4, 1.8, .35),
  "magazine":      {**C("영화잡지", .3, .05, .22, col=False), "tint": "#c9605a"},
})
for k in ("floor_lamp", "wall_lamp", "chandelier", "chandelier_big"): catalog[k]["tint"] = LIGHT

for k, v in catalog.items():
  v["model"] = f"models/{k}.glb"
  v.setdefault("rotY", 0)  # GLB 앞뒤 방향 맞춤(라디안, y축). 박스 앞 = -Z. 들여올 때 이 값만큼 돌린 뒤 자동 배율 · 바닥 가운데 정렬

# ---------- 단일 배치 목록 (원본) ----------
# 12/22 22:04 서인님 지시: 상식 기준으로 전체 재배치. 기존 게임 위치는 "어느 벽 · 어느 구역에 무엇이 있었나"만 참고하고,
# 실제 거리는 아래 규칙으로 계산한다 (게임 좌표 × 0.875 를 그대로 복사하던 방식 폐기).
#   ① 앞 = -Z. rot 은 face() 로 "어느 쪽을 보는지"에서 계산 (이전 값은 앞뒤가 섞여 있었음)
#   ② 벽에 붙는 물건: 벽 안쪽 면(벽 두께 0.2 → 방 경계 ±0.1)에서 5cm 띄움. 벽걸이는 벽 면에 붙임
#   ③ 카페 원탁 세트: 원탁 가장자리 ↔ 의자 앞 10cm, 의자는 원탁 중심 기준 같은 거리 · 같은 각도 간격(대칭)
#   ④ 소파 ↔ 커피 테이블 45cm. 연결 소파 칸은 빈틈 없이 붙임
#   ⑤ 통로: 문 앞 1m · 계단 입구 1.2m · 로비 가운데(입구 ↔ 1관 문) 폭 1.6m 비움
#   ⑥ 바 카운터: 뒤에 직원 통로 1.0m, 손님 쪽 앞에 0.9m 표시점
#   ⑧ 물건 사이 틈은 0.42m 이하(못 들어감) 또는 0.6m 이상(지나감) — 캐릭터(지름 0.4m)가 끼어 갇히지 않게
#   ⑦ 같은 층 바닥 물건끼리 겹침 0 (러그 · 샹들리에 · 벽걸이는 제외) — check_layout.py 로 확인(겹침 · 벽 관통 · 통로 막힘)
import math
P = []
SEQ = [0]                                                  # 물건 번호(id) — 살롱을 바꿔도 다른 물건 id 가 그대로이게(user_moves 가 id 로 찾음)
GRP = [None]  # 12/22 22:45 서인님 「의자 세트 같은 건 하나를 옮기면 같이 묶어서」: with group("이름") 안에서 놓은 물건은 같은 group 값 → 하나 옮기면 다 같이 옮겨짐
class group:
  n = 0
  def __init__(self, name): group.n += 1; self.id = f"set_{group.n:02d}_{name}"
  def __enter__(self): GRP[0] = self.id
  def __exit__(self, *a): GRP[0] = None
def put(kind, room, x, z, rot=0, y=None, note=""):
  SEQ[0] += 1
  P.append({"id": f"{kind}_{SEQ[0]:03d}", "kind": kind, "room": room, "x": r2(x), "z": r2(z), "rot": r2(rot), **({"y": r2(y)} if y is not None else {}), **({"note": note} if note else {}), **({"group": GRP[0]} if GRP[0] else {})})
def face(dx, dz): return math.atan2(-dx, -dz)          # 앞(-Z)이 (dx, dz) 방향을 보게 하는 rot
FACE = {"+x": face(1, 0), "-x": face(-1, 0), "+z": face(0, 1), "-z": face(0, -1)}
INWARD = {"-x": "+x", "+x": "-x", "-z": "+z", "+z": "-z"}
RM = {r["id"]: r for r in rooms}
WT, GAP = .1, .05
def inner(room): a = RM[room]["rect"]; return a[0] + WT, a[1] - WT, a[2] + WT, a[3] - WT
def on_wall(kind, room, side, along, gap=None, y=None, note="", back=0):
  """side 벽에 붙임(-x = 서쪽 벽 …), 앞은 방 안쪽. along = 벽을 따라간 좌표. back = 벽과 물건 사이 추가 간격(바 직원 통로 등)"""
  c = catalog[kind]; g = (0 if c["wall"] else GAP) if gap is None else gap; off = g + back + c["d"] / 2; x0, x1, z0, z1 = inner(room)
  x, z = {"-x": (x0 + off, along), "+x": (x1 - off, along), "-z": (along, z0 + off), "+z": (along, z1 - off)}[side]
  put(kind, room, x, z, FACE[INWARD[side]], y, note)
TBL_GAP = .10
def cafe_set(room, x, z, dirs=((-1, 0), (1, 0)), note="", extra=0):
 with group("cafe"):
  put("table_cafe", room, x, z, note=note); R = catalog["table_cafe"]["w"] / 2 + TBL_GAP + catalog["chair_thonet"]["d"] / 2 + extra
  for dx, dz in dirs:
    n = math.hypot(dx, dz); ux, uz = dx / n, dz / n; put("chair_thonet", room, x + ux * R, z + uz * R, face(-ux, -uz))
TRI = ((1, 0), (-.5, .866), (-.5, -.866))
SOFA_GAP = .45
g = lambda v: v * K  # 게임 값 → m (샹들리에 등 위치 참고용)

# ── 로비 1층 (12/23 넓힘: 안쪽 x ±10.14 · z 1.85..22.13 / 남쪽 벽 = 1관 · 살롱 문(자리 그대로), 서쪽 벽 = 아지트 문, 동쪽 벽 = 계단 · 카페 · 매점, 북쪽 벽 = 정문)
LI = inner("lobby")
on_wall("entrance_main", "lobby", "+z", 0, y=catalog["entrance_main"]["h"] / 2, note="정문(로비 앞쪽 벽 가운데) · 드나들 수 없음(바깥 공간 없음)")
on_wall("booth_ticket", "lobby", "-x", sz(7.22))                               # 서쪽 벽 · 아지트 문 위쪽, 창구는 동쪽(방 안)
on_wall("plant_small", "lobby", "-x", sz(7.22) - 1.35 - GAP - .35)             # 아지트 문과 매표 부스 사이
on_wall("tree_xmas", "lobby", "-x", sz(7.22) + 1.485 + GAP + catalog["tree_xmas"]["w"] / 2, gap=.2)       # 매표 부스 옆 · 크기 = 게임 실측(2.64×4.47×2.76) ×.875
zc = sz(13.75)                                                                  # 서쪽 소파 세트 중심
_g = group("sofa"); _g.__enter__()
on_wall("sofa_chester3", "lobby", "-x", zc)
sx = LI[0] + GAP + catalog["sofa_chester3"]["d"]
tx = sx + SOFA_GAP + catalog["table_coffee"]["d"] / 2
put("table_coffee", "lobby", tx, zc, FACE["+x"])
for s in (-1, 1): put("sofa_chester1", "lobby", tx, zc + s * (catalog["table_coffee"]["w"] / 2 + SOFA_GAP + catalog["sofa_chester1"]["d"] / 2), face(0, -s))
put("rug", "lobby", LI[0] + 1.4, zc, note="소파 세트 밑"); _g.__exit__()
on_wall("floor_lamp", "lobby", "-x", zc + 1.05 + .1 + .25)                      # 3인 소파 북쪽 끝 옆
on_wall("phone_booth", "lobby", "+z", LI[0] + GAP + .475)                       # 정문 쪽 서쪽 구석
on_wall("plant_large", "lobby", "+z", LI[0] + GAP + .95 + GAP + .5)             # 공중전화 옆
for s, cx in ((-1, sxl(-2.3)),):                                                # 라운지 체어 4개: 마주 보는 2쌍(가운데 통로 서쪽)
 with group("lounge_chairs"):
  for z in (sz(6.4), sz(6.4) + .71 + GAP):                                      # 같은 쪽 두 의자는 붙임(사이에 끼지 않게)
    put("chair_lounge", "lobby", cx - .95, z, FACE["+x"]); put("chair_lounge", "lobby", cx + .95, z, FACE["-x"])
for x in (-2.2, 2.2): put("sofa_round", "lobby", sxl(x), sz(10.0))             # 가운데 통로 양옆 대칭
cafe_set("lobby", sxl(-4.15), sz(16.54)); cafe_set("lobby", sxl(4.6), sz(16.49))
on_wall("bar_cafe", "lobby", "+x", sz(9.8), note="부스 전체 · 계단 입구(z 5.25~6.45) 비움")
on_wall("bar_snack", "lobby", "+x", sz(13.98), note="부스 전체")
on_wall("trash_bin", "lobby", "+x", LI[3] - GAP - 1.0 - GAP - .2)          # 북동 구석 큰 화분 옆
on_wall("plant_large", "lobby", "+x", LI[3] - GAP - .5)
on_wall("trash_bin", "lobby", "-z", -3.4)                                       # 남쪽 벽(그대로) · 살롱 문과 1관 문 사이
on_wall("plant_small", "lobby", "-z", -2.8)                                     # 남쪽 벽 · 휴지통과 1관 문 왼쪽 화병 사이
for x in (-2.1, 2.1): on_wall("side_table_vase", "lobby", "-z", x)              # 1관 문 양옆
on_wall("door_archive", "lobby", "-z", 4.68, y=1.05)
on_wall("poster_big", "lobby", "-z", 3.24, y=1.4)
for x in (-2.1, 2.1): on_wall("wall_lamp", "lobby", "-z", x, y=2.0)
for z in (6.9, sz(10.5), sz(14.9)): on_wall("wall_lamp", "lobby", "-x", z, y=2.6)   # 서쪽 벽(매표 부스 높이 2.8 피함)
for z in (8.0, (sz(9.8) + 1.7 + sz(13.98) - 1.7) / 2, sz(13.98) + 1.7 + 1.25): on_wall("wall_lamp", "lobby", "+x", z, y=2.6)    # 동쪽 벽은 부스(높이 2.4) 사이에만
on_wall("board", "lobby", "+x", 8.9, y=1.6, note="NOW SHOWING · 계단과 카페 사이")
on_wall("board", "lobby", "-x", sz(15.85), y=1.6, note="COMING SOON")
on_wall("gallery", "lobby", "-x", sz(12.4), y=2.2)
on_wall("clock", "lobby", "-x", sz(7.6), y=3.4)
for s in ("-x", "+x"):
  for z in (3.15, 4.4): on_wall("poster", "lobby", s, sz(z), y=5.6)            # 2층 높이에서 보이는 로비 벽 포스터
put("chandelier_big", "lobby", 0, sz(7.1), y=9.0 - .1 - .8)                        # 윗끝(체인)이 천장 아래면(8.9m)에 닿게 — 3층 바닥에 비치지 않게
for x, z in ((-6, 17), (6, 17), (-6, 11), (6, 11), (-6, 5), (6, 5)): put("chandelier", "lobby", sxl(g(x)), sz(g(z)), y=9.0 - .1 - .56)

# ── 살롱 (안쪽 x -7.6..-1.76 · z -10.4..1.65 / 문 z 1.75)
SEQ[0] += 6                                                # 예전 살롱 물건 6개의 번호 자리(새 살롱은 아래 「살롱」에서)

# ── 로비 2층 (안쪽 x -7.775..7.775 · z -3.4..1.65 / 2관 문 x -1.15..1.15 · 3층 계단 x 1.8..6.3 뒷벽)
cafe_set("balcony", -4.9, -0.35)
with group("balcony_sofa"):
  for x in (-2.0, -2.65, -3.3): on_wall("sofa_club", "balcony", "-z", x)          # 2관 문 서쪽, 3칸 붙임
on_wall("tree_mini", "balcony", "-z", -4.2)
on_wall("plant_large", "balcony", "-z", LX0 + .1 + GAP + .5)
on_wall("plant_small", "balcony", "+z", LX0 + .1 + GAP + .35)
for x in (-7.0, -5.6): on_wall("poster", "balcony", "-z", x, y=6.3)
on_wall("poster_big", "balcony", "-z", -4.0, y=6.2, note="3층 계단 옆판에 가리지 않게 서쪽으로")
for x in (-2.27, 2.27): on_wall("wall_lamp", "balcony", "-z", x, y=7.0)
for s in ("-x", "+x"): on_wall("wall_lamp", "balcony", s, -1.75, y=7.0)

# ── 계단 난간: 열린 쪽(벽 없는 쪽)에만. 계단 옆벽 위에 얹힘
on_rail = lambda kind, room, x, z, rot: put(kind, room, x, z, rot, note="계단 옆벽 위")
on_rail("rail_stair_lobby", "lobby", LX1 - .15 - 2.2 - .05, (5.25 + 1.75) / 2, FACE["-z"])           # 로비 계단 서쪽(방 쪽). 동쪽은 벽
on_rail("rail_stair_lounge", "balcony", S3X0 - .05, (S3LO + S3HI) / 2, FACE["-z"])        # 2층→3층 계단 서쪽(방 쪽). 동쪽은 벽

# ── 3층 라운지 · 루프탑 (게임 3층 배치를 참고: 게임 x 792~800 = 라운지, 800~809 = 루프탑. 3층 계단 구멍 x 3.15~6.3 · z -3.4~-2.2, 도착 x 6.3~7.6 비움)
cafe_set("lounge", uxl(5.12), uz(0.35), TRI, extra=.12)
put("rug", "lounge", uxl(5.1), uz(0.35), FACE["-x"], note="둥근 탁자 밑 · 긴 쪽 동서")
_g = group("lounge_sofa"); _g.__enter__()                                       # 서쪽 벽 체스터필드 세트(게임: 보관소 응접 세트 복제)
lc = uz(-0.2)
on_wall("sofa_chester3", "lounge", "-x", lc)
ltx = LX0 + WT + GAP + catalog["sofa_chester3"]["d"] + SOFA_GAP + catalog["table_coffee"]["d"] / 2
put("table_coffee", "lounge", ltx, lc, FACE["+x"])
for s in (-1, 1): put("sofa_chester1", "lounge", ltx, lc + s * (catalog["table_coffee"]["w"] / 2 + SOFA_GAP + catalog["sofa_chester1"]["d"] / 2), face(0, -s))
_g.__exit__()
on_wall("bookcase", "lounge", "-x", uz(2.28))
on_wall("coat_stand", "lounge", "+z", -2.95); on_wall("umbrella_stand", "lounge", "+z", -2.5)
on_wall("plant_large", "lounge", "-x", UZ0 + WT + GAP + .5); on_wall("plant_small", "lounge", "+x", uz(-.8)); on_wall("plant_large", "lounge", "+z", LX1 - WT - GAP - .5 - 1.2)
for z in (-2.63, -1.53, .35, 1.44, 2.54): on_wall("poster_small", "lounge", "-x", uz(z), y=F3 + 1.71)
for x in (.2, 1.6): on_wall("poster_small", "lounge", "-z", x, y=F3 + 1.71)
for x in (5.43, 6.65): on_wall("poster_small", "lounge", "+z", uxl(x), y=F3 + 1.71)
for z in (-1.4, 3.15): on_wall("poster_small", "lounge", "+x", uz(z), y=F3 + 1.71)
for z in (-2.08, .9): on_wall("wall_lamp", "lounge", "-x", uz(z), y=F3 + 2.45)
on_wall("wall_lamp", "lounge", "-z", uxl(2.7), y=F3 + 2.45)
for z in (-.6, 2.35): on_wall("wall_lamp", "lounge", "+x", uz(z), y=F3 + 2.45)
cafe_set("rooftop", roof_x(10.43), roof_z(-1.4)); cafe_set("rooftop", roof_x(12.53), roof_z(2.8))
on_wall("planter", "rooftop", "+x", roof_z(-.44)); on_wall("planter", "rooftop", "+z", roof_x(9.45))
on_wall("string_lights", "rooftop", "-z", roof_x(11.6), y=F3 + 2.5); on_wall("string_lights", "rooftop", "+z", roof_x(11.6), y=F3 + 2.5)
on_wall("string_lights_long", "rooftop", "+x", roof_z(.875), y=F3 + 2.3)

# ── 상영관: 관람석 8열 × 8석 (스크린을 봄) · 스크린 아래 끝 1.75m
cols = (-5.65, -4.2, -2.75, -1.3, 1.3, 2.75, 4.2, 5.65); rows = (-14.2, -12.33, -10.46, -8.58, -6.71, -4.84, -2.97, -1.1)
for hx, hid in ((200, "hall1"), (300, "hall2")):
  for ri, rz in enumerate(rows):
    for ci, cx in enumerate(cols): put("seat_cinema", hid, hx + cx * K, rz * K, FACE["-z"], note=f"{'ABCDEFGH'[ri]}{ci+1:02d}")
  on_wall("screen", hid, "-z", hx, y=1.75 + catalog["screen"]["h"] / 2)
  on_wall("trash_bin", hid, "+z", hx + 6.5, note="출구 옆 구석")

# ── 아지트 (안쪽 x 492.225..507.775 · z -6.46..6.46 / 출구 동쪽 벽 z 4.95..6.25)
# 12/24 05:20 「그대로 가져다 연결」: 보이는 것은 게임 방(room_club.json) 그대로라, 충돌 · 앉는 자리 · 누르는 자리도 게임 자리(×.875, 위에서 본 그림으로 실측)에 맞춤. 물건 번호가 밀리지 않게 개수는 예전과 같음
catalog.update({
  "sofa_club_g": C("아지트 소파 1칸(게임 자리)", .64, .80, .70, anchors=[seat("1", 0, -.13, .53)]),
  "table_club":  C("아지트 큰 탁자", 2.92, .45, 1.6), "table_projector": C("영사기 탁자", 1.45, 1.6, .87), "table_club_snack": C("간식 탁자", 1.8, .8, .7),
  "bookcase_club": C("아지트 벽 책장", 4.84, 3.0, .35), "globe_club": C("둥근 스탠드", .7, 1.2, .7, "cylinder"), "tree_club": C("아지트 트리", 1.1, 2.2, 1.1, "cylinder", anchors=[act("tree", "tree_light", 0, -.9)]),
  "lamp_club": C("스탠드", .3, 1.5, .3, "cylinder"), "plant_club": C("구석 화분", .5, 1.2, .5, "cylinder"),
  "record_club": C("레코드장", .72, .9, .46, anchors=[act("record", "record", 0, -.6)]),
})
_g = group("club_sofa"); _g.__enter__()
put("table_club", "club", 500, -.53)
for s in (-1, 1):                                                               # 양옆 3칸씩, 탁자를 봄
  for dz in (-.64, 0, .64): put("sofa_club_g", "club", 500 + s * 2.62, -.53 + dz, FACE["+x" if s < 0 else "-x"])
for dx in (-.64, 0, .64): put("sofa_club_g", "club", 500 + dx, -2.79, FACE["+z"])   # 스크린 앞 3칸: 스크린을 등지고 탁자를 봄(게임 그대로)
_g.__exit__()
on_wall("screen_club", "club", "-z", 500, y=2.6)
on_wall("video_shelf", "club", "-z", 494.75)
put("bar_self", "club", 505.25, -5.65, FACE["+z"])
put("bar_self", "club", 493.1, 1.4, FACE["+x"])
put("bar_self", "club", 494.75, 5.65, FACE["-z"])
on_wall("record_club", "club", "+x", -4.5)
on_wall("fridge", "club", "+x", -3.76)
put("coffee_machine", "club", 506.9, 4.38); P.pop()                            # 게임에서 지금 꺼져 있음(번호만 유지)
on_wall("trophy", "club", "-x", 5.15)
on_wall("trash_bin", "club", "-x", 5.95)
put("tree_club", "club", 497.73, 5.71, FACE["-z"])
# 지하 복도는 빈 방(게임에 걸어 들어가는 문 없음). 영사실 = 아지트 동쪽 벽 문(모양 · 가구는 게임에서 뽑은 것)

# ---------- 살롱(안쪽 x -10.14..-1.76 · z -15.4..1.65 / 문 z 1.75): 문 쪽 = 대기, 가운데 = 토론, 안쪽 = 와인 ----------
# 대기: 서쪽 3인 소파 + 커피 테이블, 동쪽 1인 소파 2 + 협탁
wz, ez = ssz(-1.2), ssz(-1.25)
with group("salon_wait_w"):
  on_wall("sofa_chester3", "salon", "-x", wz)
  put("table_coffee", "salon", -5.7 + SW, wz, FACE["+x"])
with group("salon_wait_e"):
  for dz in (.9, -.9): on_wall("sofa_chester1", "salon", "+x", ez + dz)
  on_wall("side_table_vase", "salon", "+x", ez)
  put("table_lamp", "salon", -2.01, ez, y=1.1 + .225)
on_wall("coat_stand", "salon", "+z", -2.15); on_wall("umbrella_stand", "salon", "+z", -2.65)
on_wall("floor_lamp", "salon", "-x", wz - 1.35)
# 12/23 01:43 「살롱은 영화잡지를 보며 대기하는 장소」: 가운데 = 잡지 열람석, 양옆 = 잡지 거치대, 안쪽 = 잡지 진열장 · 1인 열람석
tx_, tz_ = -4.68 + SDX, ssz(-5.1)
with group("salon_table"):
  put("table_oval", "salon", tx_, tz_)
  for sx_ in (-1, 1):
    for dz in (-.55, .55): put("chair_lounge", "salon", tx_ + sx_ * (.55 + .6 + .4), tz_ + dz, face(-sx_, 0))
  put("rug", "salon", tx_, tz_)
  put("pendant_big", "salon", tx_, tz_, y=3.9 - .8)
on_wall("bookcase", "salon", "+x", ssz(-3.4))
for side in ("-x", "+x"):
  for z in (-7.4, -8.5): on_wall("magazine_rack", "salon", side, z)
on_wall("magazine_wall", "salon", "-z", -4.95 + SDX)
for x, d in ((-8.4, 1), (-3.5, -1)):                          # 안쪽 1인 열람석 2곳(가운데를 봄)
  with group("salon_read"):
    put("chair_lounge", "salon", x, -13.0, face(d, 0)); put("side_table_vase", "salon", x, -12.34, FACE["+x"]); put("floor_lamp", "salon", x, -13.65)
  put("magazine", "salon", x, -12.34, y=1.1 + .025)
for x, z in ((tx_, tz_ - .45), (tx_, tz_ + .4), (-5.7 + SW, wz)): put("magazine", "salon", x, z, y=.45 + .025)
# 와인바는 3층 라운지로 옮김(12/23 01:43) — 아래 「3층 라운지 꾸밈」
on_wall("bookstand", "salon", "-z", -2.6 + SDX)
on_wall("record_player", "salon", "-x", ssz(-7.6))
on_wall("plant_large", "salon", "-z", -7.05 + SW); on_wall("plant_small", "salon", "+x", -9.0 + SDZ)
# 벽 장식 · 조명
on_wall("gallery", "salon", "+x", ez, y=2.3)
for dz in (.6, -.6): on_wall("poster", "salon", "-x", wz + dz, y=1.9)
for z in (.6, -3.4, -8.9): on_wall("wall_lamp", "salon", "-x", ssz(z), y=2.5)
for z in (.3, -3.0, -8.6): on_wall("wall_lamp", "salon", "+x", ssz(z), y=2.5)
put("chandelier", "salon", -4.68 + SDX, wz, y=3.9 - .56)
on_wall("wreath", "lobby", "+z", 0, y=4.07, back=.3, note="정문 문 위(게임 높이)")

# ---------- 3층 라운지 꾸밈(안쪽 x ±10.14 · z -3.4..2.54 / 루프탑 문 x -1.15..1.15) · 12/23 01:43 「와인바를 3층으로 · 라운지 꾸며줘」 ----------
# 서쪽 = 와인바(살롱에서 이동), 가운데 = 원탁 · 원형 소파, 동쪽 = 소파 좌석
BX = 6.0                                                         # 12/23 02:38 「3층에 올라가자마자 동선이 막혀」: 계단 입구 앞 · 옆을 비우고 동쪽으로
with group("lounge_bar"):
  put("wine_bar", "lounge", BX, -1.82, FACE["+z"])
  for dx in (-.95, -.32, .32, .95): put("bar_stool", "lounge", BX + dx, -1.2)
  for dx in (-.8, 0, .8): put("pendant_bar_low", "lounge", BX + dx, -1.9, y=F3 + 2.96 - .4)
on_wall("wine_rack", "lounge", "-z", BX)
on_wall("wine_fridge", "lounge", "-z", BX + 1.7)
put("table_high", "lounge", .35, -1.7)
on_wall("record_player", "lounge", "+z", 1.9)
with group("lounge_seat_e"):
  on_wall("sofa_chester3", "lounge", "+x", -.2)
  put("table_coffee", "lounge", 8.24, -.2, FACE["+x"])
  for z in (-.65, .35): put("chair_lounge", "lounge", 6.94, z, FACE["+x"])
  put("rug", "lounge", 8.4, -.2)
  put("pendant_lounge", "lounge", 8.24, -.2, y=F3 + 2.96 - .4)
on_wall("floor_lamp", "lounge", "+x", -1.6)
with group("lounge_round"):
  put("sofa_round", "lounge", 3.8, .7)
  put("pendant_lounge", "lounge", 3.8, .7, y=F3 + 2.96 - .4)

# ---------- 서인님이 「배치 편집」으로 직접 옮긴 자리(user_moves.json · 3층 확장 전 좌표) → 지금 좌표로 바꿔 덮어씀 ----------
UM = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "user_moves.json")))
BY = {p["id"]: p for p in P}
_t = UM["table_cafe_082"]                                     # 3층 세트는 모양(간격)을 유지한 채 기준 물건 위치만 비례 이동
_sets = [("table_coffee_088", ("rug_086", "sofa_chester3_087", "table_coffee_088", "sofa_chester1_089", "sofa_chester1_090")),
         ("table_cafe_113", ("table_cafe_113", "chair_thonet_114", "chair_thonet_115")),
         ("table_cafe_116", ("table_cafe_116", "chair_thonet_117", "chair_thonet_118"))]
for i, (room, x, z) in UM.items():
  if room == "rooftop":
    c = UM[next(k for k, m in _sets if i in m)]
    x, z = roof_x(c[1]) + x - c[1], roof_z(c[2]) + z - c[2]
  elif room == "lounge":
    if i in ("table_cafe_082", "chair_thonet_083", "chair_thonet_084", "chair_thonet_085"): x, z = uxl(_t[1]) + x - _t[1], uz(_t[2]) - .35 + z - _t[2]   # 루프탑 문 앞을 비우려고 0.35m 안쪽
    elif i == "bookcase_091": x, z = LX0 + (x - .7), uz(z)     # 서쪽 벽과의 간격 유지
    elif i == "plant_small_095": x, z = LX1 - (7.7 - x), uz(z) # 동쪽 벽과의 간격 유지
  if i == "tree_mini_070": x, z = -9.0, BZ1 - .8                    # 새 3층 계단 자리라 2층 앞쪽 난간 옆으로
  BY[i].update(room=room, x=r2(x), z=r2(z))

BY[next(p["id"] for p in P if p["kind"] == "bookcase" and p["room"] == "lounge")].update(x=-3.9, z=r2(RZ - WT - GAP - .175), rot=r2(FACE["-z"]))  # 계단 구멍 자리라 루프탑 쪽 벽으로

BY["plant_large_094"].update(x=5.3, z=r2(RZ - WT - GAP - .5))  # 3층 계단 도착 자리를 비움 → 루프탑 쪽 벽

# ---------- 12/23 02:06 「3층 와인바 10% 크게 · 루프탑 = 와인바 야외좌석(참고 사진 5장) · 3층 실내는 작은 좌석 2개만」 ----------
ORANGE, LEAF, WARM = "#ff9a3c", "#6f9a63", "#ffd45a"
def K2(k, name, w, h, d, tint=None, **kw):
  catalog[k] = C(name, w, h, d, **kw)
  if tint: catalog[k]["tint"] = tint
def seats(n, w, y): return [seat(str(i), r2((i - (n - 1) / 2) * w / n), .05, y) for i in range(n)]
K2("sofa_out3", "야외 모듈 소파 3인(티크 · 쿠션)", 2.1, .75, .85, anchors=seats(3, 1.95, .43))
K2("sofa_out2", "야외 모듈 소파 2인", 1.5, .75, .85, anchors=seats(2, 1.35, .43))
K2("chair_out", "야외 암체어", .8, .75, .8, anchors=seats(1, .8, .43))
K2("sofa_floor", "낮은 쿠션 소파 3인", 2.1, .6, .9, anchors=seats(3, 1.95, .3))
K2("pouf", "푸프(니트 · 라탄)", .55, .35, .55, shape='cylinder', anchors=[seat("1", 0, 0, .35)])
K2("table_low", "원형 낮은 테이블", .7, .38, .7, shape='cylinder')
K2("firepit", "원형 화로 테이블", 1.0, .45, 1.0, ORANGE, shape='cylinder')
K2("lantern", "랜턴(촛불)", .22, .4, .22, WARM, shape='cylinder', col=False)
K2("olive_tree", "올리브 나무(화분 포함)", 1.0, 2.2, 1.0, LEAF, shape='cylinder')
K2("topiary", "둥근 회양목 화분", .6, .9, .6, LEAF, shape='cylinder')

# 3층 계단은 없앰(번호가 밀리지 않게 만든 뒤에 난간만 뺌) · 동쪽 문 옆 스탠드 정리
P[:] = [p for p in P if p["kind"] != "rail_stair_lounge" and not (p["room"] == "lounge" and p["kind"] == "floor_lamp")]
del catalog["rail_stair_lounge"]

# 걷어내기: 3층 실내 좌석 전부 · 루프탑 예전 가구(번호가 밀리지 않게 만든 뒤에 뺌)
_drop = {"chair_thonet", "table_cafe", "rug", "sofa_chester3", "table_coffee", "sofa_chester1", "sofa_round", "chair_lounge", "bar_stool", "table_high", "pendant_lounge"}
P[:] = [p for p in P if not (p["room"] in ("lounge", "rooftop") and p["kind"] in _drop)]

# 실내: 작은 좌석 2개(작은 라운지 체어 2 + 사이 탁자). 앞(-z)을 비워 걸어가 앉을 수 있게
put("table_cafe", "lounge", 3.6, .3)
for x in (2.8, 4.4): put("chair_lounge", "lounge", x, .3)

R = "rooftop"
_n0 = len(P)
# ① 서쪽 앞 · 난간 전망 ㄱ자 티크 소파(사진 1)
put("rug", R, -6.8, 14.6, FACE["+x"])
put("sofa_out3", R, -7.0, 16.2, FACE["-z"]); put("sofa_out2", R, -9.0, 14.7, FACE["+x"])
put("table_coffee", R, -6.9, 14.55); put("chair_out", R, -4.6, 14.55, FACE["-x"])
put("olive_tree", R, -9.45, 16.3)
for x in (-4.9, -4.2): put("topiary", R, x, 16.4)
# ② 동쪽 앞 · 긴 소파 + 원형 낮은 테이블 + 스탠드(사진 2)
put("rug", R, 6.4, 14.5, FACE["+x"])
for x in (4.9, 7.15): put("sofa_out3", R, x, 16.2, FACE["-z"])
put("sofa_out3", R, 9.4, 14.2, FACE["-x"])
for x, z in ((4.9, 14.7), (6.2, 14.35), (7.6, 14.65)): put("table_low", R, x, z)
put("floor_lamp", R, 9.55, 16.3); put("olive_tree", R, 2.6, 16.3)
# ③ 서쪽 가운데 · 낮은 쿠션 라운지 + 랜턴(사진 3)
put("rug", R, -7.7, 8.4)
put("sofa_floor", R, -9.6, 8.4, FACE["+x"]); put("sofa_floor", R, -7.8, 10.5, FACE["-z"])
put("table_low", R, -7.8, 8.4)
put("pouf", R, -7.7, 6.8); put("pouf", R, -6.3, 7.6)
for x, z in ((-9.7, 10.6), (-9.6, 6.4), (-6.3, 10.6)): put("lantern", R, x, z)
# ④ 동쪽 가운데 · 화로 라운지(사진 4 · 5)
put("rug", R, 6.8, 8.4, FACE["+x"])
put("firepit", R, 6.8, 8.4)
put("sofa_out3", R, 6.8, 10.45, FACE["-z"]); put("sofa_out3", R, 9.4, 8.4, FACE["-x"])
put("chair_out", R, 4.7, 8.4, FACE["+x"]); put("chair_out", R, 6.8, 6.3, FACE["+z"])
put("table_low", R, 9.4, 10.6); put("lantern", R, 9.75, 6.4)
for x in (8.3, 9.0, 9.7): put("topiary", R, x, 11.95)
_pl = [p for p in P if p["room"] == R and p["kind"] == "planter"]     # 예전 화분 상자는 소파 자리를 피해 옮김
_pl[0].update(x=r2(LX1 - .35), z=4.5); _pl[1].update(x=0.0, z=r2(UZ1 - .35), rot=r2(FACE["-z"]))
# 문 앞 · 스탠딩 와인석 2
for x in (-3.4, 3.4):
  put("table_high", R, x, 4.6)
  put("bar_stool", R, x, 5.3); put("bar_stool", R, x, 3.9, FACE["+z"])

for p in P[_n0:]: p["z"] = r2(p["z"] + DZ3)
_pl[0].update(z=r2(4.5 + DZ3))

# ---------- 구조물(3D 교체 가능 목록) · 12/22 23:36 서인님 「벽 · 바닥 · 천장 / 문짝 · 문틀(3.3m) / 계단 본체(폭 2.2m) / 2층 난간」 ----------
# struct 가 붙은 종류는 /box/ 에서 박스로 그리지 않음(벽 · 바닥 · 계단은 방 목록에서 코드가 그림). 같은 이름의 GLB 가 models/ 에 오면 그 자리 코드 모양을 숨기고 GLB 로 바꿈. 충돌은 계속 코드 판정 사용
def S_(name, w, h, d, kind, ref, **k): return {"name": name, "w": r2(w), "h": r2(h), "d": r2(d), "shape": "box", "col": False, "wall": False, "anchors": [], "struct": {"type": kind, "ref": ref, **k}}
for r in rooms:
  x0, x1, z0, z1 = r["rect"]; top = r.get("height") or r.get("railing") or 0
  hh = max([top] + list((r.get("wallTop") or {}).values()) + [0]) if r.get("height") else (r.get("railing") or 0)
  catalog[f"shell_{r['id']}"] = S_(f"방 껍데기 · {r['name']}(바닥 + 벽 + 문 위 벽)", x1 - x0 + .2, max(hh, .1), z1 - z0 + .2, "shell", r["id"])
  P.append({"id": f"shell_{r['id']}", "kind": f"shell_{r['id']}", "room": r["id"], "x": r2((x0 + x1) / 2), "z": r2((z0 + z1) / 2), "rot": 0, "y": r2(r["floor"] + max(hh, .1) / 2), "note": "구조물 · 원점 = 바닥 가운데"})
  if r.get("height"):
    catalog[f"ceiling_{r['id']}"] = S_(f"천장 · {r['name']}", x1 - x0, .1, z1 - z0, "ceiling", r["id"])
    P.append({"id": f"ceiling_{r['id']}", "kind": f"ceiling_{r['id']}", "room": r["id"], "x": r2((x0 + x1) / 2), "z": r2((z0 + z1) / 2), "rot": 0, "y": r2(r["floor"] + r["height"] - .05), "note": "구조물"})
FRAME_W, FRAME_H = 1.0, 1.1   # 문틀 = 문 구멍 + 가로 1.0m · 위 1.1m (구멍 2.3 → 문틀 3.3m 기준). 방 모서리에 닿으면 그만큼 줄임
for d in doors:
  r = next(x for x in rooms if x["id"] == d["rooms"][0]); a0, a1 = (r["rect"][2], r["rect"][3]) if d["axis"] == "x" else (r["rect"][0], r["rect"][1])
  fw = min(d["w"] + FRAME_W, 2 * min(d["c"] - a0, a1 - d["c"])); fh = d["h"] + FRAME_H
  inward = (1 if d["at"] <= (r["rect"][0] + r["rect"][1]) / 2 else -1) if d["axis"] == "x" else (1 if d["at"] <= (r["rect"][2] + r["rect"][3]) / 2 else -1)
  rot = FACE["+x" if inward > 0 else "-x"] if d["axis"] == "x" else FACE["+z" if inward > 0 else "-z"]
  catalog[f"frame_{d['id']}"] = S_(f"문틀 · {d['id']}(구멍 {d['w']} × {d['h']})", fw, fh, .3, "door_frame", d["id"])
  P.append({"id": f"frame_{d['id']}", "kind": f"frame_{d['id']}", "room": r["id"], "x": r2(d["at"] if d["axis"] == "x" else d["c"]), "z": r2(d["c"] if d["axis"] == "x" else d["at"]), "rot": r2(rot), "note": "구조물 · 앞 = 방 안쪽"})
  lw = d["w"] / d.get("leaves", 2); key = f"leaf_{lw:g}x{d['h']:g}".replace(".", "_")
  if key not in catalog: catalog[key] = S_(f"문짝 {lw:g} × {d['h']:g}m(경첩 = 왼쪽 끝, 오른쪽 문짝은 좌우 뒤집어 씀)", lw, d["h"], .05, "door_leaf", key)
  catalog[key]["struct"].setdefault("doors", []).append(d["id"])
for s in stairs:
  run = abs(s["hi"] - s["lo"]); cw = (s["x1"] - s["x0"]) if s.get("axis", "z") == "z" else (s["z1"] - s["z0"]); up = 1 if s["hi"] > s["lo"] else -1
  catalog[f"body_{s['id']}"] = S_(f"계단 본체 · {s['id']}(폭 {cw:g} · 길이 {run:g} · 높이 {s['y1'] - s['y0']:g}, 옆벽 포함 · 앞 = 위층 쪽)", cw, s["y1"] - s["y0"], run, "stair", s["id"])
  mid = (s["lo"] + s["hi"]) / 2; c = ((s["x0"] + s["x1"]) / 2) if s.get("axis", "z") == "z" else ((s["z0"] + s["z1"]) / 2)
  x, z = (c, mid) if s.get("axis", "z") == "z" else (mid, c)
  rot = FACE["+z" if up > 0 else "-z"] if s.get("axis", "z") == "z" else FACE["+x" if up > 0 else "-x"]
  P.append({"id": f"body_{s['id']}", "kind": f"body_{s['id']}", "room": s["from"], "x": r2(x), "z": r2(z), "rot": r2(rot), "note": "구조물"})
bal = next(x for x in rooms if x["id"] == "balcony")
catalog["rail_balcony"] = S_("2층 난간(로비 쪽 트인 면 전체 · 계단 자리 포함 길이)", stairs[0]["x0"] - bal["rect"][0], 1.1, .2, "railing", "balcony")
P.append({"id": "rail_balcony", "kind": "rail_balcony", "room": "balcony", "x": r2((bal["rect"][0] + stairs[0]["x0"]) / 2), "z": bal["rect"][3], "rot": 0, "note": "구조물 · 앞 = 2층 안쪽(-Z)"})
# 12/23 06:01 「양쪽으로 한 개씩 더」: 정문 앞 카페 좌석 2 → 4 (바깥쪽, 테이블 간격 2.5m). 기존 id 가 밀리지 않게 여기서 추가
cafe_set("lobby", -6.92, 20.8); cafe_set("lobby", 7.39, 20.88)
# 12/23 06:03 원형 소파 뒤 응접 좌석 2세트(참고 사진: 암체어 4 + 작은 원탁) — 그레이박스
catalog["armchair_set"] = C("응접 암체어", .75, .8, .75, anchors=[seat("1", 0, .05, .43)])
catalog["table_set"] = C("응접 작은 원탁", .5, .55, .5, 'cylinder')
for cx in (-2.86, 2.86):
  with group("armchair"):  # 하나를 옮기면 세트 전체가 함께(12/23 06:22). 원형 소파와 1.3m
    put("table_set", "lobby", cx, 9.5)
    for dx in (-1, 1):
      for dz in (-.42, .42): put("armchair_set", "lobby", cx + dx * .775, 9.5 + dz, face(-dx, 0))
# 12/23 06:05 · 06:06 참고 사진: 1층 뒷벽 = 포스터·살롱문·램프·1관문·램프·포스터·작은문 순, 2층 뒷벽 = 포스터(작·작·큰)·벽등·2관문·벽등·큰 포스터 2
catalog["picture_light"] = {**C("그림 조명", .5, .07, .14, wall=True, col=False), "tint": LIGHT}
catalog["sign_salon"] = C("간판 SALON", 1.3, .32, .04, wall=True, col=False)
catalog["sign_salle1"] = C("간판 SALLE 1", 1.3, .32, .04, wall=True, col=False)
on_wall("poster_big", "lobby", "-z", -8.3, y=1.4)
for x in (-8.3, 4.27): put("picture_light", "lobby", x, 1.95, FACE["+z"], y=2.28)
for x in (-2.1, 2.1): put("table_lamp", "lobby", x, 2.1, y=1.1 + .225)
put("sign_salon", "lobby", -5.16, 1.93, FACE["+z"], y=2.85); put("sign_salle1", "lobby", 0, 1.93, FACE["+z"], y=2.85)
for x in (4.1, 6.3): on_wall("poster_big", "balcony", "-z", x, y=6.2)
for x in (-4.0, 4.1, 6.3): put("picture_light", "balcony", x, -3.32, FACE["+z"], y=7.07)
# 12/23 06:07 서쪽 벽 3인 소파 위 포스터 3 + 그림 조명 3
for z in (16.02, 16.92, 17.82):
  on_wall("poster", "lobby", "-x", z, y=1.95)
  put("picture_light", "lobby", LX0 + .2, z, FACE["+x"], y=2.6)
P[:] = [p for p in P if p["id"] != "gallery_045"]  # 같은 자리의 옛 갤러리 회색 판 → 포스터 3장으로 대체
# 12/23 06:08 매표 부스 10% 확대에 맞춰 옆 화분 · 위 시계만 살짝 비킴
for p in P:
  if p["id"] == "plant_small_003": p["z"] = 6.95
  if p["id"] == "clock_046": p["y"] = 3.6
# 12/23 06:29 정문 통창(임시 그레이박스). 모양 확정 전: 문 양옆 큰 창 + 문 위 창, 아래 끝 = 징두리 윗선(1.2m)
catalog["window_front"] = C("정문 통창(임시)", 5.0, 4.4, .04, wall=True, col=False)
catalog["window_top"] = C("정문 위 창(임시)", 3.6, 1.6, .04, wall=True, col=False)
for x in (-4.6, 4.6): on_wall("window_front", "lobby", "+z", x, y=3.4)
on_wall("window_top", "lobby", "+z", 0, y=5.4)
# 12/23 06:22 「기존의 가죽 소파는 삭제」 = 왼쪽 세트 뒤 초록 가죽 라운지 의자 4개
P[:] = [p for p in P if p["id"] not in ("chair_lounge_013", "chair_lounge_014", "chair_lounge_015", "chair_lounge_016")]
# 12/23 06:32 「위치변경한 아이템 적용」: 브라우저 저장값(box2.placements)에서 읽은 자리. 묶기 전 흩어진 응접 의자는 제외
MOVED = {"bar_cafe_025": (9.08, 12.46), "bar_snack_026": (9.12, 17.45), "wall_lamp_041": (9.99, 14.81),
  "table_cafe_019": (-3.78, 20.72), "chair_thonet_020": (-4.44, 20.72), "chair_thonet_021": (-3.12, 20.72),
  "table_cafe_022": (3.87, 20.79), "chair_thonet_023": (3.21, 20.79), "chair_thonet_024": (4.53, 20.79),
  "table_cafe_395": (6.96, 20.88), "chair_thonet_396": (6.3, 20.88), "chair_thonet_397": (7.62, 20.88)}
for p in P:
  if p["id"] in MOVED: p["x"], p["z"] = MOVED[p["id"]]
put("table_projector", "club", 500, 3.85); put("table_club_snack", "club", 494.75, 3.76); on_wall("bookcase_club", "club", "-x", -3.24); put("globe_club", "club", 493.97, -2.32)   # 아지트 충돌(게임 자리)
for x in (496.46, 503.54): put("lamp_club", "club", x, -3.15)
for x in (492.63, 507.33): put("plant_club", "club", x, -6.15)
# ---------- 12/24 05:57 서인님 「이전 게임의 크기로 늘려줘. 의자와 테이블 모두」 ----------
# 예전 기준 = 실제 제품 치수(토넷 214 = 폭 43 · 높이 84cm)라 게임 의자(높이 1.16)가 72% 로 줄어 있었음 → 게임 실측 × 캐릭터 키 비율(1.40 / 1.49)
FG = 1.40 / 1.49
def game_size(k, w, h, d, seat_y=None):                       # w · h · d = 게임에서 잰 크기
  c = catalog[k]; f = w * FG / c["w"]; oh = c["h"]; c.update(w=r2(w * FG), h=r2(h * FG), d=r2(d * FG))
  for a in c["anchors"]:
    if a["id"].startswith("seat_"): a["p"] = [r2(a["p"][0] * f), r2(a["p"][1] * c["h"] / oh if seat_y is None else seat_y), r2(a["p"][2] * f)]
game_size("chair_thonet", .53, 1.16, .60); game_size("chair_lounge", .90, 1.13, .95)
game_size("sofa_chester3", 2.58, .99, .94); game_size("sofa_chester1", 1.33, .99, .94); game_size("sofa_round", 1.99, 1.27, 1.99)
game_size("armchair_set", .90, 1.13, .95); game_size("sofa_club", .73, .91, .80)
game_size("table_cafe", .84, .80, .84); game_size("table_oval", 1.24, .57, 2.24); game_size("table_set", .70, .64, .70)
_at = {p["id"]: p for p in P}
def move(i, **kw): _at[i].update({k: r2(v) for k, v in kw.items()})
for t in [p for p in P if p["kind"] == "table_cafe" and p["room"] in ("lobby", "balcony")]:    # 카페 좌석: 의자 간격도 게임과 같게(탁자 가운데에서 .84)
  for c in P:
    if c["kind"] == "chair_thonet" and c.get("group") == t.get("group"): move(c["id"], x=t["x"] + math.copysign(.84 * FG + .03, c["x"] - t["x"]))
for c in P:                                                     # 로비 응접 좌석 2세트
  if c["kind"] == "armchair_set": cx = math.copysign(2.86, c["x"]); move(c["id"], x=cx + math.copysign(.92, c["x"] - cx), z=9.5 + math.copysign(.47, c["z"] - 9.5))
move("sofa_chester1_007", x=-8.4, z=15.3); move("sofa_chester1_008", x=-8.4, z=18.54); move("table_coffee_006", x=-8.4)
for i, x in (("067", -1.95), ("068", -2.65), ("069", -3.35)): move("sofa_club_" + i, x=x, z=-2.95)
move("chair_lounge_299", z=-13.12); move("chair_lounge_303", z=-13.12)
for p in P:
  if p["kind"] == "floor_lamp" and p["room"] == "salon" and p["z"] < -13: p["z"] = -13.85
move("floor_lamp_285", z=_at["floor_lamp_285"]["z"] - .22)
move("chair_lounge_347", x=2.7); move("chair_lounge_348", x=4.5)
# ---------- 12/24 06:14 서인님 「로비 오브제 3D」 ----------
catalog["pedestal"] = C("단상(1관 문 양옆)", .49, 1.1, .49); catalog["floor_lamp"].update(w=.56, d=.56)
for p in P:
  if p["kind"] == "side_table_vase" and p["room"] == "lobby": p["kind"] = "pedestal"; p["z"] = 2.11
move("plant_small_003", x=-9.7); move("plant_large_028", x=9.52, z=21.5); move("trash_bin_027", z=20.72); move("plant_large_012", x=-9.5, z=19.72)
catalog["magazine_stand"] = C("간이책장", .5, 1.3, .3); on_wall("magazine_stand", "lobby", "-x", 13.55)   # 12/24 06:27 「로비 소파 옆」
# ---------- 12/24 07:20 서인님 「카페랑 매점을 전체적으로 10%씩 키워줘」: 부스 · 진열품 · 직원 자리까지 ×1.1, 등(벽 쪽)은 그대로 두고 앞 · 양옆으로 커짐 ----------
for _k in ("bar_cafe", "bar_snack"):
  _c = catalog[_k]; _d0 = _c["d"]; _c.update({q: r2(_c[q] * 1.1) for q in "whd"})
  for _a in _c["anchors"]: _a["p"] = [r2(v * 1.1) for v in _a["p"]]; _a["staff"] = [r2(v * 1.1) for v in _a["staff"]]
  for p in P:
    if p["kind"] == _k: p["x"] = r2(p["x"] - (_c["d"] - _d0) / 2)
# ---------- 12/24 07:23 서인님 「모든 것의 사이즈 기준은 카페의자」 ----------
# 카페 의자 = 실제 84cm · 장면 1.09 → 실제 치수로 만든 물건은 모두 ×1.3. 건물(문 · 계단 · 벽)과 부스류(카페 · 매점 = 07:20 지시 1.1배, 매표소 · 전화 박스 · 와인 바), 트리 · 원형 소파(게임 비율)는 그대로
FCH = 1.3
REAL = {"plant_small": (.7, 1.1, .7), "plant_large": (1.0, 1.7, 1.0), "sofa_chester3": (2.1, .78, .9), "sofa_chester1": (1.0, .78, .9), "table_coffee": (1.2, .45, .6), "rug": (2.8, .01, 4.2), "floor_lamp": (.56, 1.6, .56),
  "table_cafe": (.6, .75, .6), "trash_bin": (.4, .7, .4), "pedestal": (.49, 1.1, .49), "poster_big": (1.0, 1.5, .04), "board": (1.0, 1.0, .06), "clock": (.8, .8, .06), "poster": (.69, 1.02, .04), "sofa_club": (.65, .80, .75), "tree_mini": (.7, 1.1, .7),
  "bookcase": (1.2, 1.2, .35), "coat_stand": (.45, 1.8, .45), "umbrella_stand": (.25, .5, .25), "poster_small": (.54, .75, .03), "planter": (2.2, .75, .5), "side_table_vase": (.5, 1.1, .4), "table_lamp": (.3, .45, .3), "table_oval": (1.1, .45, 2.0),
  "chair_lounge": (.70, .83, .80), "magazine_rack": (.9, 1.2, .35), "magazine_wall": (2.4, 1.8, .35), "magazine": (.3, .05, .22), "bookstand": (.8, 1.0, .3), "record_player": (1.4, .6, .5), "gallery": (2.0, 1.2, .05), "wall_lamp": (.53, .31, .30),   # 12/24 08:54 서인님: 벽등 1.5배
  "chandelier": (.91, 1.12, .91), "chandelier_big": (1.3, 1.6, 1.3), "pendant_big": (.7, 1.6, .7), "pendant_bar_low": (.3, .8, .3), "sofa_out3": (2.1, .75, .85), "sofa_out2": (1.5, .75, .85), "chair_out": (.8, .75, .8), "olive_tree": (1.0, 2.2, 1.0), "topiary": (.6, .9, .6),
  "table_low": (.7, .38, .7), "sofa_floor": (2.1, .6, .9), "pouf": (.55, .35, .55), "lantern": (.22, .4, .22), "firepit": (1.0, .45, 1.0), "table_high": (.6, 1.05, .6), "bar_stool": (.38, .75, .38), "table_set": (.5, .55, .5), "armchair_set": (.75, .8, .75),
  "picture_light": (.5, .07, .14), "magazine_stand": (.5, 1.3, .3)}
SCN = {"lobby", "balcony", "salon", "lounge", "rooftop"}                 # 상영관 · 아지트 · 영사실은 원래 게임 모양이라 제외
old = {k: dict(w=v["w"], h=v["h"], d=v["d"]) for k, v in catalog.items()}
_club = {k: C(catalog[k]["name"], old[k]["w"], old[k]["h"], old[k]["d"], catalog[k]["shape"], catalog[k]["col"], json.loads(json.dumps(catalog[k]["anchors"])), catalog[k]["wall"]) for k in REAL if any(p["kind"] == k and p["room"] not in SCN for p in P)}
for k, v in _club.items():                                              # 같은 종류가 아지트 등에도 있으면 그쪽은 예전 크기를 따로 둠
  catalog[k + "_raw"] = v
  for p in P:
    if p["kind"] == k and p["room"] not in SCN: p["kind"] = k + "_raw"
for k, (w, h, d) in REAL.items():
  c, o = catalog[k], old[k]; c.update(w=r2(w * FCH), h=r2(h * FCH), d=r2(d * FCH))
  for a in c["anchors"]: a["p"] = [r2(a["p"][0] * c["w"] / o["w"]), r2(a["p"][1] * c["h"] / o["h"]), r2(a["p"][2] * c["d"] / o["d"])]
for p in P:
  if p["id"] in ("poster_420", "picture_light_421"): p["z"] = 15.72     # 커진 액자 3개 사이 간격
  if p["id"] in ("poster_424", "picture_light_425"): p["z"] = 18.12
  if p["id"] == "wall_lamp_038": p["z"] = 13.4                           # 커진 벽등이 트리에 묻히지 않게
  if p["id"] in ("wall_lamp_035", "wall_lamp_036"): p["y"] = 2.6          # 단상 위 램프와 겹치지 않게
# 12/24 08:15 서인님이 보낸 로비 의자 · 테이블 · 소파 3D: 높이는 의자 기준 그대로, 가로 · 깊이는 새 모양의 비율로
catalog["sofa_arm_red"] = json.loads(json.dumps(catalog["sofa_chester1"])); catalog["sofa_arm_red"]["name"] = "붉은 암체어(가죽 소파 옆)"; old["sofa_arm_red"] = dict(old["sofa_chester1"])
for p in P:
  if p["kind"] == "sofa_chester1" and p["room"] == "lobby": p["kind"] = "sofa_arm_red"
for k, w, h, d in (("chair_thonet", .53, 1.09, .66), ("table_cafe", .90, .975, .90), ("table_set", .67, .72, .67), ("armchair_set", .91, 1.04, .87), ("sofa_arm_red", .90, 1.04, .96)):
  c = catalog[k]; f = d / c["d"]; c.update(w=w, h=h, d=d)
  for a in c["anchors"]: a["p"][2] = r2(a["p"][2] * f)
for t in [p for p in P if p["kind"] == "table_cafe" and p["room"] in ("lobby", "balcony")]:
  for c in P:
    if c["kind"] == "chair_thonet" and c.get("group") == t.get("group"): move(c["id"], x=t["x"] + math.copysign(.86, c["x"] - t["x"]))
import relayout; relayout.run(P, catalog, old, {r["id"]: r for r in rooms}, SCN)
for p in P:                                                      # 3인 소파와 앞 탁자 사이 .76m(걸어 들어가 앉는 자리) · 1인 소파도 같이
  if p["id"] in ("table_coffee_006", "table_coffee_278"):
    q = next(q for q in P if q["id"] == {"table_coffee_006": "sofa_chester3_005", "table_coffee_278": "sofa_chester3_277"}[p["id"]]); nx = r2(q["x"] + catalog["sofa_chester3"]["d"] / 2 + .76 + catalog["table_coffee"]["d"] / 2); dx = nx - p["x"]; p["x"] = nx
    if p["room"] == "lobby":
      for m in P:
        if m["id"] == "sofa_chester1_007": m["z"] = 14.8                       # 탁자 옆으로 드나드는 길 .75m
        if m["id"] == "sofa_chester1_008": m["z"] = 19.04
        if m["id"] == "plant_large_012": m["z"] = 20.3
        if m["id"] in ("sofa_chester1_007", "sofa_chester1_008", "rug_009"): m["x"] = r2(m["x"] + dx * (1 if m["kind"] != "rug" else .6))
for p in P:                                                      # 12/24 08:54 벽등 1.5배: 부스 · 액자 · 안내판 · 화분과 닿지 않게 옆으로 조금, 로비 양옆 벽은 높이도 같이
  p["z"] = {"wall_lamp_037": 6.68, "wall_lamp_039": 19.13, "wall_lamp_041": 14.955, "wall_lamp_078": -1.5}.get(p["id"], p["z"])
  if p["id"] in ("wall_lamp_037", "wall_lamp_038", "wall_lamp_039", "wall_lamp_040", "wall_lamp_041", "wall_lamp_042"): p["y"] = 2.72
# ---------- 12/24 09:43 서인님이 편집 화면(?edit=1)에서 직접 옮긴 자리 = world/edit_applied.json 그대로 ----------
_ed = json.load(open(os.path.join(OUT, "edit_applied.json")))
for p in P:
  if p["id"] in _ed: p.update(_ed[p["id"]])
  if p["id"] in _ed and p["kind"] == "wall_lamp": p["x"] = round(math.copysign(10.1385 - catalog["wall_lamp"]["d"] / 2, p["x"]), 3)   # 12/24 19:07 벽등 기존 크기: 옮긴 높이 · 앞뒤는 그대로, 뒤만 벽에 붙임
# 12/24 11:20 서인님 「더 크게 · 더 내려오게」: 아래 원래 크기에서 몸체 1.5배, 내려온 길이 약 1.45배
# 12/24 09:43 샹들리에 = 원래 게임 크기 · 길이(게임 × .875): 가운데 몸체 1.5m · 천장에서 3.16m, 양옆 0.7배 · 2.38m. 살롱(천장 3.9m)은 줄 없는 원래 크기
catalog["chandelier_salon"] = dict(json.loads(json.dumps(catalog["chandelier"])), name="살롱 샹들리에", w=.92, h=1.14, d=.92)
for k, w, h in (("chandelier_big", 1.97, 3.95), ("chandelier", 1.38, 3.05)): catalog[k].update(w=w, h=h, d=w)
for p in P:
  if p["kind"] in ("chandelier", "chandelier_big"):
    if p["room"] == "salon": p["kind"] = "chandelier_salon"; p["y"] = 3.9 - .57
    else: p["y"] = round(8.9 - catalog[p["kind"]]["h"] / 2, 4)
# 12/24 10:06 서인님: 소파 뒤 액자 3개 = 보내 주신 포스터(index.html 의 POSTER). 보내 주신 액자 비율(가로 .71)에 맞춰 폭만 넓힘
catalog["poster_frame"] = dict(json.loads(json.dumps(catalog["poster"])), name="포스터 액자(소파 뒤)", w=.94, d=.045)
for p in P:
  if p["id"] in ("poster_420", "poster_422", "poster_424"): p["kind"] = "poster_frame"
# 12/24 11:23 서인님 「2층의 회색박스들도 1층과 같은 3D · 없으면 테스트 배포에서」: 1인 소파 3칸 → 1층과 같은 가죽 3인 소파(게임도 2층은 가죽 소파), 왼쪽 액자 2개는 게임처럼 가로 사진
P[:] = [p for p in P if p["id"] not in ("sofa_club_067", "sofa_club_069")]
catalog["poster_land"] = dict(json.loads(json.dumps(catalog["poster"])), name="가로 사진 액자", w=1.35, h=1.03, d=.045)
for p in P:
  if p["id"] == "sofa_club_068": p.update(kind="sofa_chester3", z=-2.74)
  if p["id"] in ("poster_073", "poster_074"): p.update(kind="poster_land", x={"poster_073": -7.35, "poster_074": -5.8}[p["id"]])
# 12/24 12:55 서인님 「좌석 30% 줄여줘 · 스크린이랑 공간 크기는 고정」: 좌석 크기와 간격을 .7배(관 가운데 · z −6.7 기준). 보이는 좌석은 index.html 상영관 비주얼에서 같은 식으로 줄임
HS, HSZ = .7, -6.7
for p in P:
  if p["kind"] == "seat_cinema": _hx = 200 if p["room"] == "hall1" else 300; p.update(x=round(_hx + (p["x"] - _hx) * HS, 3), z=round(HSZ + (p["z"] - HSZ) * HS, 3))
_c = catalog["seat_cinema"]; _c.update(w=round(_c["w"] * HS, 3), h=round(_c["h"] * HS, 3), d=round(_c["d"] * HS, 3))
for a in _c["anchors"]: a["p"] = [round(v * HS, 3) for v in a["p"]]
# 3 · 4관 물건 = 2관 것을 그대로 옮겨 놓음(이름 뒤에 _h3 · _h4, 다른 물건 번호는 그대로)
for _n, _dx in ((3, 100), (4, 600), (5, 700)):
  P += [{**p, "id": f'{p["id"]}_h{_n}', "room": f"hall{_n}", "x": round(p["x"] + _dx, 3)} for p in list(P) if p["room"] == "hall2" and p["kind"] in ("seat_cinema", "screen", "trash_bin", "trash_bin_raw")]
# 12/24 12:18 관 3개: 문 사이 · 양 끝으로 2층 물건을 다시 놓음(소파 + 포스터 = 2 · 3관 사이, 포스터 2장 = 3 · 4관 사이, 벽등 = 양 끝, 가로 사진 = 왼쪽 벽)
_B2 = {"sofa_club_068": dict(x=-3.1), "poster_big_075": dict(x=-3.1, y=6.6), "picture_light_417": dict(x=-3.1, y=7.735), "poster_big_415": dict(x=2.42), "picture_light_418": dict(x=2.42), "poster_big_416": dict(x=3.78), "picture_light_419": dict(x=3.78),
  "wall_lamp_076": dict(x=-8.95, y=7.1), "wall_lamp_077": dict(x=8.95, y=7.1), "plant_small_072": dict(x=8.95), "poster_073": dict(x=-10.115, z=1.0, rot=-1.571), "poster_074": dict(x=-10.115, z=2.75, rot=-1.571), "table_cafe_064": dict(x=-3.1), "chair_thonet_065": dict(x=-3.96), "chair_thonet_066": dict(x=-2.24)}
for p in P:
  if p["id"] in _B2: p.update(_B2[p["id"]])
  if p["id"] == "phone_booth_011": p.update(room="salon", x=-9.56, z=.97, rot=-1.571)  # 살롱 서쪽 벽, 문은 실내 방향
  if p["id"] in ("poster_big_034", "picture_light_410"): p.update(x=3.47)  # 12/24 22:10 2관 포스터: 1관 오른쪽 벽등과 2관 문틀 사이 가운데
  if p['id'] in ('board_043','board_044'): p.update(kind='poster_big',y=6.45,x=math.copysign(10.112,p['x']))
  if p['id'] in ('poster_047','poster_048','poster_049','poster_050'):
    p.update(kind='poster_big', y=6.45,z=4.25 if p['id'] in ('poster_047','poster_049') else 6.07,x=math.copysign(10.112,p['x']))
  if p['id'] in ('poster_073','poster_074'): p.update(z=.61 if p['id']=='poster_073' else 2.43,y=6.45)
  if p['id'] in ('poster_big_415','picture_light_418'): p.update(x=2.19)
  if p['id'] in ('poster_big_416','picture_light_419'): p.update(x=4.01)
# 12/24 22:10 기록실 문 → 2관 문. 1관 포스터 + 그림 조명은 살롱 문틀과 1관 왼쪽 벽등 사이(물건 번호가 밀리지 않게 맨 뒤에 더함)
P[:] = [p for p in P if p["id"] != "door_archive_033"]
# Full-bleed portraits, with a common 3:4 outer frame.
P[:] = [p for p in P if p["id"] not in {"poster_047", "poster_048"}]
for k,width in [('poster_frame',.94),('poster',.897),('poster_small',.702),('poster_big',1.30)]:
  catalog[k].update(w=width,h=width*4/3)
catalog['poster_big']['name']='대형 세로 포스터'
pairs={'poster_big_034':'picture_light_410','poster_big_408':'picture_light_409','poster_big_075':'picture_light_417','poster_big_415':'picture_light_418','poster_big_416':'picture_light_419','poster_420':'picture_light_421','poster_422':'picture_light_423','poster_424':'picture_light_425'}
by_id={p['id']:p for p in P}
for key,lamp in pairs.items():
  p=by_id[key]
  p['kind']='poster_frame'
  if key.startswith('poster_big_'): p['y']=1.75 if p['room']=='lobby' else 6.425
  by_id[lamp].update(y=round(p['y']+.94*2/3+.16,4))
# Wide moulding centre in the 4.5 m repeating wall map.
for key,side,bay in [('poster_049',-1,2),('board_044',-1,3),('board_043',1,2),('poster_050',1,3)]:
  by_id[key].update(kind='poster_big',x=side*10.112,rot=round(side*math.pi/2,3),y=6.587,z=round(4.5*(bay+416.5/1024),4))
for k, v in catalog.items(): v.setdefault("model", f"models/{k}.glb"); v.setdefault("rotY", 0)

# NPC 시작 자리(예시 · 이름으로만 씀)
npc = [{"id": "npc_spawn_lobby_1", "room": "lobby", "p": [sxl(-1), F1, sz(14)], "face": 3.14}, {"id": "npc_spawn_lobby_2", "room": "lobby", "p": [sxl(3), F1, sz(6)], "face": 0}, {"id": "npc_spawn_balcony_1", "room": "balcony", "p": [-3, F2, -1], "face": 0}, {"id": "npc_spawn_lounge_1", "room": "lounge", "p": [r2(uxl(3)), F3, r2(uz(2))], "face": 0}]
spawn = {"id": "spawn_entry", "p": [0, F1, r2(LZ1 - 2.5)], "face": 3.14}   # 정문 안쪽 2.5m, 상영관 쪽을 봄

# 12/23 02:32 「3층에 내려가는 계단처럼 보이는 입구를 게임에서처럼」: 라운지 바닥 계단 구멍(게임 위치 비례) · -z 쪽이 입구, 들어서면 2층 문 앞으로
# 12/23 04:00 「3층 계단이 회오리처럼 · 올라오면 동쪽(방 안쪽 긴 방향)이 보이게」: 원형(나선) 계단 구멍 2.4 × 2.4m, 입구 = 동쪽 면의 북쪽 절반
wells = [{"id": "well_lounge_down", "room": "lounge", "spiral": True, "x0": -6.7, "x1": -4.3, "z0": -1.0, "z1": 1.4, "portal": "portal_balcony_from_lounge"}]
# 12/23 「계단 앞 자투리 바닥 없애기」: 로비 계단 아래 끝 너머 2층 바닥을 계단 구멍에 합침
holes = [{"room": "balcony", "x0": stairs[0]["x0"], "x1": LX1, "z0": stairs[0]["hi"], "z1": BZ1}]
json.dump({"wells": wells, "holes": holes, "unit": "m", "character": {"height": 1.4, "radius": .2}, "floors": [F1, F2, F3], "rooms": rooms, "doors": doors, "stairs": stairs, "portals": portals}, open(f"{OUT}/rooms.json", "w"), ensure_ascii=False, indent=1)
KA = {k: v.pop("anchors") for k, v in catalog.items()}
json.dump(catalog, open(f"{OUT}/catalog.json", "w"), ensure_ascii=False, indent=1)
for _s, _t in (("poster_big_034", "poster_hall1"), ("picture_light_410", "picture_light_hall1")): P.append({**next(p for p in P if p["id"] == _s), "id": _t, "x": -3.15})
json.dump(P, open(f"{OUT}/placements.json", "w"), ensure_ascii=False, indent=0)
json.dump({"kinds": {k: a for k, a in KA.items() if a}, "spawn": spawn, "npc": npc, "note": "kinds = 물건 종류별 표시점(물건 원점 기준 상대 좌표, 앞 = -Z, 위 = +Y, 회전은 물건을 따라감). 코드는 이름(seat_* · door_* · portal_* · stair_* · counter_* · interact_* · npc_spawn_*)으로만 찾음"}, open(f"{OUT}/anchors.json", "w"), ensure_ascii=False, indent=1)
os.makedirs(os.path.join(os.path.dirname(__file__), "models"), exist_ok=True)
mi = os.path.join(os.path.dirname(__file__), "models", "index.json")
if not os.path.exists(mi): json.dump([], open(mi, "w"))  # 넣은 GLB 이름 목록(종류 id). 없으면 박스로 표시
print(len(P), "placements ·", len(catalog), "kinds ·", len(rooms), "rooms")

