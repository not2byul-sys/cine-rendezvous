# 물건 크기를 바꾼 뒤 자리 다시 잡기: 벽에 붙어 있던 것은 계속 벽에, 위에 얹힌 것은 다시 위에, 겹친 것은 가장 적게 움직여 떼어 놓음 (build_world.py 가 부름)
import math
FIX = {"booth_ticket", "bar_cafe", "bar_snack", "phone_booth", "tree_xmas", "wine_bar", "wine_rack", "wine_fridge", "door_archive", "chair_thonet", "sofa_round", "rail_stair_lobby", "pedestal"}
TOP = {"table_lamp", "magazine"}
SKIP = {"rug", "chandelier", "chandelier_big", "pendant_big", "pendant_bar_low", "pendant_lounge", "magazine", "table_lamp", "string_lights", "string_lights_long"}
ZONES = [("lobby", -.9, .9, 1.85, 22.1), ("lobby", 7.89, 10.09, 5.25, 6.45), ("lobby", -6.31, -4.01, 1.85, 2.85), ("lobby", -10.14, -9.14, 2.58, 5.48), ("balcony", -1.15, 1.15, -3.4, -2.4), ("balcony", 8.9, 10.24, -1.4, .2), ("balcony", 7.89, 10.09, .4, 5.25),
  ("lobby", -1.7, 1.7, 20.9, 22.1), ("lounge", -6.6, -4.4, -2.4, 1.6), ("lounge", -1.15, 1.15, 1.54, 2.54), ("salon", -6.31, -4.01, .65, 1.65)]
def run(P, C, old, R, rooms):
  def half(k, r, dims):
    c = dims[k]; cs, sn = abs(math.cos(r)), abs(math.sin(r)); return (c["w"] * cs + c["d"] * sn) / 2, (c["w"] * sn + c["d"] * cs) / 2
  items = [p for p in P if p["room"] in rooms and p["kind"] in old and not C[p["kind"]].get("struct") and not C[p["kind"]].get("stair")]
  # 1) 천장 · 벽 · 물건 위에 얹힌 것
  for p in items:
    k = p["kind"]; dh = C[k]["h"] - old[k]["h"]
    if k.startswith(("chandelier", "pendant")) and p.get("y") is not None: p["y"] = round(p["y"] - dh / 2, 3)          # 천장 끝은 그대로
    elif k in ("poster_big", "poster", "gallery", "board", "poster_small") and p.get("y") is not None: p["y"] = round(p["y"] + dh / 2, 3)   # 아래 끝은 그대로
  for p in items:                                                      # 그림 조명 = 아래 그림의 윗끝 + .16
    if p["kind"] == "picture_light":
      q = min((q for q in items if q["room"] == p["room"] and q["kind"] in ("poster_big", "poster", "poster_small") and q.get("y") is not None and q["y"] < p["y"] + 1), key=lambda q: math.hypot(q["x"] - p["x"], q["z"] - p["z"]))
      p["y"] = round(q["y"] + C[q["kind"]]["h"] / 2 + .16, 3)
  base = {}
  for p in items:
    if p["kind"] in TOP:
      c = [q for q in items if q["room"] == p["room"] and q["kind"] not in SKIP and not C[q["kind"]].get("wall") and abs(q["x"] - p["x"]) <= half(q["kind"], q["rot"], old)[0] + .02 and abs(q["z"] - p["z"]) <= half(q["kind"], q["rot"], old)[1] + .02]
      if c: base[id(p)] = (min(c, key=lambda q: math.hypot(q["x"] - p["x"], q["z"] - p["z"])), p)
  off = {i: (p["x"] - q["x"], p["z"] - q["z"]) for i, (q, p) in base.items()}
  # 2) 벽에 붙은 것은 벽에
  body = [p for p in items if p["kind"] not in SKIP and not C[p["kind"]].get("wall")]; side = {}
  for p in items:
    if C[p["kind"]].get("wall"):
      if p["kind"] in ("wall_lamp",): r = p["rot"]; dd = (C[p["kind"]]["d"] - old[p["kind"]]["d"]) / 2; p["x"] = round(p["x"] - math.sin(r) * dd, 3); p["z"] = round(p["z"] - math.cos(r) * dd, 3)
  for p in body:
    x0, x1, z0, z1 = R[p["room"]]["rect"]; hx, hz = half(p["kind"], p["rot"], old); nx, nz = half(p["kind"], p["rot"], C); s = {}
    if p["x"] - hx - x0 < .35: s["x"] = p["x"] - hx + nx
    elif x1 - p["x"] - hx < .35: s["x"] = p["x"] + hx - nx
    if p["z"] - hz - z0 < .35: s["z"] = p["z"] - hz + nz
    elif z1 - p["z"] - hz < .35: s["z"] = p["z"] + hz - nz
    side[id(p)] = s; p.update(s)
  # 3) 세트는 가운데에서 바깥으로 벌림
  G = {}
  for p in body: G.setdefault(p.get("group"), []).append(p)
  for g, L in G.items():
    if not g or len(L) < 2 or any(p["kind"] == "chair_thonet" for p in L): continue
    t = next((p for p in L if "table" in p["kind"] or p["kind"] == "firepit"), None); cx, cz = (t["x"], t["z"]) if t else (sum(p["x"] for p in L) / len(L), sum(p["z"] for p in L) / len(L))
    for p in L:
      if p is t: continue
      f = C[p["kind"]]["w"] / old[p["kind"]]["w"]; s = side[id(p)]
      if "x" not in s: p["x"] = cx + (p["x"] - cx) * f
      if "z" not in s: p["z"] = cz + (p["z"] - cz) * f
  # 4) 겹침 풀기
  def ov(a, b):
    ax, az = half(a["kind"], a["rot"], C); bx, bz = half(b["kind"], b["rot"], C); return ax + bx + .02 - abs(a["x"] - b["x"]), az + bz + .02 - abs(a["z"] - b["z"])
  for it in range(400):
    moved = 0
    for i, a in enumerate(body):
      for b in body[i + 1:]:
        if a["room"] != b["room"]: continue
        ox, oz = ov(a, b)
        if ox <= .001 or oz <= .001: continue
        fa, fb = a["kind"] in FIX, b["kind"] in FIX
        if fa and fb: continue
        sa, sb = side[id(a)], side[id(b)]
        lock = lambda ax: (ax in sa or fa) and (ax in sb or fb)
        ax = "x" if (ox < oz and not lock("x")) or lock("z") else "z"; o = ox if ax == "x" else oz
        wa = 0 if fa or ax in sa else 1; wb = 0 if fb or ax in sb else 1
        if wa + wb == 0: continue
        d = 1 if a[ax] >= b[ax] else -1; a[ax] += d * o * wa / (wa + wb); b[ax] -= d * o * wb / (wa + wb); moved += 1
    for p in body:
      if p["kind"] in FIX: continue
      hx, hz = half(p["kind"], p["rot"], C); x0, x1, z0, z1 = R[p["room"]]["rect"]; g = .12
      p["x"] = min(max(p["x"], x0 + g + hx), x1 - g - hx); p["z"] = min(max(p["z"], z0 + g + hz), z1 - g - hz)
      for rm, a0, a1, b0, b1 in ZONES:
        if rm != p["room"]: continue
        q = [p["x"] + hx - a0, a1 - p["x"] + hx, p["z"] + hz - b0, b1 - p["z"] + hz]
        if min(q) > .005:
          k = q.index(min(q)); p["x" if k < 2 else "z"] += (-q[k] if k % 2 == 0 else q[k]); moved += 1
    if not moved: break
  for i, (q, p) in base.items():
    f = R[q["room"]]["floor"]; p["x"], p["z"] = q["x"] + off[i][0], q["z"] + off[i][1]; p["y"] = round(f + C[q["kind"]]["h"] + C[p["kind"]]["h"] / 2, 3)
  for p in items: p["x"], p["z"] = round(p["x"], 3), round(p["z"], 3)
  print("자리 다시 잡기: 반복", it)
