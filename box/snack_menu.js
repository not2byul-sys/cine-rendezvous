/* 12/23 11:21 서인님: 매점 간식 13종 추가. 원래 게임의 메뉴 표는 그대로 두고, 회색 공간의 매점은 새 간식만 판다.
   12/24 00:21 서인님: 매점에서 빠진 기존 7종은 씨네필 클럽의 냉장고 · 스낵바(셀프 바)에서 꺼내 먹는다 → 02:14 최종안에서 클럽에서도 뺌.
   [이름표, 이름(서인님 문구 그대로), 설명, 그림 기호] · 그림 = models/snacks/<이름표>.webp(첨부 그림에서 흰 배경만 뺌) · 주문 창은 게임의 것(ui545/panels.js opanel) 그대로 */
(() => {
  const NEW = [
    ['esquimau', '초콜릿 코팅 바닐라 아이스크림 바', '바닐라 아이스크림에 초콜릿을 매끈하게 입혔어요.', '🍫'],
    ['noisette', '헤이즐넛 판초콜릿', '볶은 헤이즐넛이 씹히는 진한 판초콜릿.', '🍫'],
    ['caramel_sel', '소금 버터 캐러멜 봉지', '짭짤한 버터 캐러멜을 종이 봉지에 담았어요.', '🍬'],
    ['pastille', '민트·제비꽃 향 캔디 틴', '민트와 제비꽃 향 캔디가 든 작은 틴케이스.', '🍬'],
    ['dragee', '파스텔 아몬드 당의과', '아몬드에 파스텔빛 설탕옷을 입혔어요.', '🍬'],
    ['nougat', '아몬드·꿀 누가 바', '꿀로 굳힌 쫀득한 누가에 아몬드가 가득.', '🍯'],
    ['pate_fruit', '과일 젤리 큐브', '과일즙을 졸여 설탕을 묻힌 네모난 젤리.', '🍬'],
    ['marron', '설탕 절임 밤', '설탕에 천천히 졸인 밤 두 알.', '🌰'],
    ['sable', 'Sablés / Madeleines', '바삭한 사블레와 촉촉한 마들렌.', '🍪'],
    ['orangeade', '둥근 유리병 오렌지 탄산', '오렌지 과육이 든 톡 쏘는 탄산음료.', '🍊'],
    ['citron_presse', '생레몬 워터 + 각설탕', '갓 짠 레몬에 물과 각설탕을 곁들여요.', '🍋'],
    ['sirop', '그르나딘·민트 시럽 워터', '시럽을 시원한 물에 타서 얼음을 띄웠어요.', '🥤'],
    ['eau_gazeuse', '탄산·미네랄 워터', '초록 유리병에 담긴 톡 쏘는 물.', '💧']];
  const IS = new Set(NEW.map(n => n[0])), KEY = 'box.snacks', W = window;
  MENU.shop.splice(0);
  const FOOD = ['crokm', 'cake', 'croi', 'liegeois'],
    /* 12/24 02:14 · 03:09 서인님 간식 최종안(노션 간식 테이블): 매점에서 뺀 3종 · 로비 카페의 뱅 쇼와 클럽의 와인 · 치즈는 루프탑 라운지로 · 상영관 간식(에스키모 노르 등)은 안내원만. 이름표는 남겨 두어 이미 가방에 있는 것은 그대로 먹을 수 있다 */
    OFF = new Set(['esquimau', 'caramel_sel', 'sirop']), LOUNGE = ['wine', 'wwine', 'vinchaud', 'cheese'],
    CAFE = new Set(['sable', 'citron_presse']); /* 12/24 11:20 서인님: 사블레 · 마들렌과 생레몬 워터는 매점 → 카페 */
  MENU.cafe.splice(0, MENU.cafe.length, ...MENU.cafe.filter(k => !LOUNGE.includes(k)));
  NEW.forEach(([k, name, desc, em]) => { IT[k] = [em, name]; W.QA115_DESC[k] = desc; W.QA287SNACK[k] = 'models/snacks/' + k + '.webp'; if (!OFF.has(k)) (CAFE.has(k) ? MENU.cafe : MENU.shop).push(k); });
  W.qa115Thumb = k => W.QA287SNACK[k] || '';

  /* 새 간식은 원래 게임이 모르는 이름이라, 게임과 함께 쓰는 가방 기록(aic.heldLocal · 계정 저장)에는 넣지 않고 따로 저장한다 */
  HELD.map = function (f) { return Array.prototype.map.call(f.length >= 2 ? this : this.filter(x => !IS.has(x.k)), f); }; /* 인수가 하나인 호출(게임 기록 저장)은 새 간식을 뺌. 번호(i)를 받는 호출(먹기 · 가방 순서)은 실제 가방 순서 그대로 */
  /* 게임의 가방 복구(qa341-save)는 가방이 비어 있을 때만 하므로, 새 간식보다 먼저 여기서 되돌려 둔다 */
  try { const old = localStorage.getItem('aic.heldRestore') || localStorage.getItem('aic.heldLocal'); JSON.parse(old || '[]').forEach(x => { if (x && x.k && !/^pop/.test(x.k)) HELD.push({ k: x.k, left: x.left == null ? undefined : x.left, gift: x.g ? 1 : undefined }); }); localStorage.removeItem('aic.heldRestore'); } catch (e) {}
  /* 새 간식은 손에 드는 3D 모양이 아직 없어, 메뉴 그림을 얇은 판으로 들고 있게 한다 */
  const mesh0 = itemMesh, pic = {};
  itemMesh = k => { if (!IS.has(k)) return mesh0(k); const g = new THREE.Group(); pic[k] = pic[k] || (() => { const t = new THREE.TextureLoader().load(`models/snacks/${k}.webp`); t.encoding = THREE.sRGBEncoding; return new THREE.MeshBasicMaterial({ map: t, alphaTest: .5, side: THREE.DoubleSide }); })();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), pic[k]); m.position.y = .17; g.add(m); return g; };
  let last = localStorage.getItem(KEY) || '[]'; try { JSON.parse(last).forEach(k => IS.has(k) && HELD.push({ k })); } catch (e) {}
  if (HELD.length) { QA115_OFF = true; QA88_N = HELD.length; } /* 게임처럼 다시 열었을 때는 가방에 있고 손은 빈손 */
  setInterval(() => { const v = JSON.stringify(HELD.filter(x => IS.has(x.k)).map(x => x.k)); if (v !== last) { last = v; try { localStorage.setItem(KEY, v); } catch (e) {} } }, 500);

  /* 주문 → 준비 칩 → 받기 는 게임 그대로(game_parts: A.obuy · cine-order-queue · ui545/snack-pickup.js).
     준비 대기열 기록 aic.orderQ 에는 새 간식을 넣지 않고 box.orderQ 에 따로 둔다(읽을 때 합쳐 줌) */
  {const OQ = 'aic.orderQ', BQ = 'box.orderQ', si = Storage.prototype.setItem, gi = Storage.prototype.getItem;
    Storage.prototype.setItem = function (k, v) { if (this === localStorage && k === OQ) { try { const L = JSON.parse(v); si.call(this, OQ, JSON.stringify(L.filter(o => !IS.has(o.k)))); si.call(this, BQ, JSON.stringify(L.filter(o => IS.has(o.k)))); return; } catch (e) {} } return si.apply(this, arguments); };
    Storage.prototype.getItem = function (k) { const v = gi.apply(this, arguments); if (this === localStorage && k === OQ) { try { return JSON.stringify(JSON.parse(v || '[]').concat(JSON.parse(gi.call(this, BQ) || '[]'))); } catch (e) {} } return v; }; }
  W.boxOrder = () => opanel('shop');
  W.boxOrderCafe = () => opanel('cafe'); /* 카페 = 게임의 PANELS.cafe(opanel('cafe')) · 메뉴는 게임 MENU.cafe 그대로 */
  W.boxCounterKind = k => k === 'bar_snack' || k === 'bar_cafe';
  const hitFlag = () => { if (!W.__box) return setTimeout(hitFlag, 200); W.__box.ITEMS.forEach(i => { if (W.boxCounterKind(i.p.kind) || i.p.kind === 'wine_bar') i.m.userData.hit = true; }); };
  hitFlag(); /* 카운터 · 라운지 와인바의 눈에 안 보이는 상자도 누를 수 있게(index.html pickables 의 userData.hit 규칙) — 보이는 카운터 모델은 장식이라 누르기에서 빠져 있음 */
  W.boxCounter = k => k === 'bar_snack' ? (W.boxOrder(), true) : k === 'bar_cafe' ? (W.boxOrderCafe(), true) : false;
  /* 씨네필 클럽(게임 4166 · 4172줄): 스낵바 = 게임 뷔페 탁자의 음식, 냉장고 = 게임 냉장고의 음료. 창 · 무료 · 5개 한도는 게임의 clubSelf 그대로 */
  W.boxSelf = kind => kind === 'wine_bar' ? clubSelf('루프탑 라운지', LOUNGE) : kind === 'fridge' ? clubSelf('냉장고', MENU.cbcafe.filter(k => !FOOD.includes(k))) : clubSelf('스낵바', FOOD);
  W.boxSelfKind = p => !!p && ((p.room === 'club' && (p.kind === 'fridge' || p.kind === 'bar_self')) || (p.room === 'lounge' && p.kind === 'wine_bar'));
})();
