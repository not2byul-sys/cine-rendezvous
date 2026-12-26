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
    ['orangeade', '오렌지 탄산', '오렌지 과육이 든 톡 쏘는 탄산음료.', '🍊'],
    ['citron_presse', '생레몬 워터 + 각설탕', '갓 짠 레몬에 물과 각설탕을 곁들여요.', '🍋'],
    ['sirop', '그르나딘·민트 시럽 워터', '시럽을 시원한 물에 타서 얼음을 띄웠어요.', '🥤'],
    ['eau_gazeuse', '탄산·미네랄 워터', '초록 유리병에 담긴 톡 쏘는 물.', '💧'],
    /* 12/24 20:26 서인님 「노션 간식리스트의 이미지와 메뉴로 일괄 업데이트」: 새 카페 그림 14종. 이름 · 이모지 · 파는 곳 = 노션 간식 테이블, 설명은 노션이 비어 있어 같은 말투로 지음 */
    ['tea_black', '홍차', '레몬 한 조각을 띄운 따뜻한 홍차.', '🍵'], ['tea_mint', '민트 티', '생민트 잎을 우려 향이 맑은 차.', '🍵'], ['pain_choc', '팽 오 쇼콜라', '버터 결 사이에 초콜릿을 넣어 구운 빵.', '🥐'],
    ['apple_pie', '애플파이', '얇게 썬 사과를 겹겹이 올려 구운 파이.', '🥧'], ['jus_orange', '오렌지 주스', '오렌지를 바로 짜서 담은 주스.', '🍊'],
    ['iced_coffee', '아이스 커피', '진하게 내려 얼음에 부은 커피.', '🧊'], ['iced_latte', '아이스 라떼', '차가운 우유에 에스프레소를 천천히 부었어요.', '🧊'], ['soda_mint', '민트 소다', '민트 시럽을 탄산수에 탄 초록빛 음료.', '🥤'], ['milk_tea', '밀크티', '홍차에 따뜻한 우유를 부드럽게 섞었어요.', '🍵'],
    ['vienna', '비엔나 커피', '뜨거운 커피에 생크림을 듬뿍 올렸어요.', '☕'], ['tea_chamomile', '캐모마일 티', '캐모마일 꽃을 띄운 은은한 차.', '🍵'], ['soda_peach', '피치 소다', '복숭아 시럽을 탄 달콤한 탄산음료.', '🍑'], ['tarte_citron', '레몬 타르트', '새콤한 레몬 크림을 채운 바삭한 타르트.', '🥧'], ['almond_cake', '아몬드 잼 케이크', '아몬드 크림과 잼을 겹겹이 쌓은 케이크.', '🍰'],
    /* 12/25 12:14: 노션에 새로 올라온 5종 */
    ['lemonade', '레모네이드', '레몬즙에 물과 설탕을 섞고 얼음을 띄운 음료.', '🍋'], ['syrup_soda', '시럽 소다', '붉은 시럽을 탄산수에 탄 음료.', '🥤'], ['sparkling', '스파클링 워터', '레몬 한 조각을 넣은 탄산수.', '💧'],
    ['caramel_reglisse', '카라멜 레글리스', '감초를 넣은 캐러멜. 하나씩 종이에 싸여 있어요.', '🍬'], ['baton_glace', '바통 글라세 (우유 아이스바)', '우유로 만든 막대 아이스바.', '🍦'],
    /* 12/26 13:31 서인님: 살롱 와인 바(노션 판매처 「살롱」). 키르는 원래 게임 메뉴라 그림만 새로 */ ['champagne', '샴페인', '작은 기포가 끊임없이 올라오는 샴페인 한 잔.', '🥂']];
  /* 파는 곳과 순서 = 노션 「판매처」 · 「공간 순서」. 살롱 = 와인 바(12/26) */
  const PLACE = { /* 12/25 12:14 서인님 「간식 리스트 업데이트했어. 이대로 반영해줘」: 아래 전부 노션 표 그대로. 다른 점 두 가지 = 아이스 라떼는 10:12 지시(당시 파리에 없음)로 뺌 · 아몬드 잼 케이크는 카페 유리돔에 진열돼 있어 카페에도 둠 */
    /* 12/25 18:06 서인님: 낮은 등급부터, 등급 안에서는 같은 품목끼리(사탕 → 초콜릿 · 과자 → 아이스크림 → 음료). 카라멜 레글리스 · 소금 버터 캐러멜 봉지는 판매 삭제 */
    shop: ['fruitc', 'reglisse', 'sucette', 'esquimau', 'eau_gazeuse', /* 랑데부 */ 'dragee', 'pate_fruit', 'cone', 'lemon', 'orangeade', /* 에투알 */ 'pastille', 'nougat', 'marron', 'noisette', 'baton_glace'],
    cafe: ['espresso', 'creme', 'eclair', 'cake', 'croi', 'sable', 'citron_presse', 'tea_black', 'tea_mint', 'pain_choc', 'apple_pie', 'jus_orange', 'allonge', 'milk_tea', 'lemonade', 'syrup_soda', 'almond_cake'],
    ouv: ['cone', 'cacahuete', 'glacier', 'rivoli', 'bebert'], fridge: ['lemon'], bar: ['chocchaud', 'crokm', 'liegeois', 'soda_mint', 'bebert', 'glacier'],
    lounge: ['wine', 'wwine', 'vinchaud', 'cheese', 'vienna', 'tea_chamomile', 'soda_peach', 'tarte_citron', 'almond_cake', 'sirop', 'sparkling'], salon: ['kir', 'champagne'] };
  window.boxPlace = PLACE; /* content.js(관리자)가 바꿈 */
  const NEWPIC = ['espresso', 'creme', 'eclair', 'cake', 'croi', 'allonge', 'crokm', 'liegeois', 'chocchaud', 'cacahuete', 'rose1', 'rosebouquet', 'kir']; /* 원래 있던 메뉴도 노션에 남긴 그림으로 */
  const IS = new Set(NEW.map(n => n[0])), KEY = 'box.snacks', W = window;
  NEW.forEach(([k, name, desc, em]) => { IT[k] = [em, name]; W.QA115_DESC[k] = desc; W.QA287SNACK[k] = 'models/snacks/' + k + '.webp'; });
  Object.assign(W.QA115_DESC, { crokm: '버터에 구운 식빵 사이에 잠봉과 그뤼에르 치즈. 파리 카페의 고전.', croi: '버터 향이 바삭한 크루아상. 파리의 아침 맛.', wine: '붉은 와인 한 잔. 시네클럽의 긴 토론에 어울려요.', sucette: '버터 캐러멜로 만든 막대사탕.' }); /* 설명 = 노션 */
  NEWPIC.forEach(k => { W.QA287SNACK[k] = 'models/snacks/' + k + '.webp'; });
  ['shop', 'cafe', 'ouv'].forEach(v => MENU[v].splice(0, MENU[v].length, ...PLACE[v]));
  W.qa115Thumb = k => W.QA287SNACK[k] || '';

  /* 새 간식은 원래 게임이 모르는 이름이라, 게임과 함께 쓰는 가방 기록(aic.heldLocal · 계정 저장)에는 넣지 않고 따로 저장한다 */
  HELD.map = function (f) { return Array.prototype.map.call(f.length >= 2 ? this : this.filter(x => !IS.has(x.k)), f); }; /* 인수가 하나인 호출(게임 기록 저장)은 새 간식을 뺌. 번호(i)를 받는 호출(먹기 · 가방 순서)은 실제 가방 순서 그대로 */
  /* 게임의 가방 복구(qa341-save)는 가방이 비어 있을 때만 하므로, 새 간식보다 먼저 여기서 되돌려 둔다 */
  try { const old = localStorage.getItem('aic.heldRestore') || localStorage.getItem('aic.heldLocal'); JSON.parse(old || '[]').forEach(x => { if (x && x.k && !/^pop/.test(x.k)) HELD.push({ k: x.k, left: x.left == null ? undefined : x.left, gift: x.g ? 1 : undefined }); }); localStorage.removeItem('aic.heldRestore'); } catch (e) {}
  /* 새 간식은 손에 드는 3D 모양이 아직 없어, 메뉴 그림을 얇은 판으로 들고 있게 한다 */
  const mesh0 = itemMesh, pic = {};
  itemMesh = k => { if (!IS.has(k)) return mesh0(k); const d3 = W.boxSnack3D && boxSnack3D(k); if (d3) return d3; /* 3D 모형(snack_3d.js). 없는 것만 그림 판으로 */ const g = new THREE.Group(); pic[k] = pic[k] || (() => { const t = new THREE.TextureLoader().load(`models/snacks/${k}.webp`); t.encoding = THREE.sRGBEncoding; return new THREE.MeshBasicMaterial({ map: t, alphaTest: .5, side: THREE.DoubleSide }); })();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), pic[k]); m.position.y = .17; g.add(m); /* 그림 비율대로(정사각으로 눌려 보이던 것) */ const im = pic[k].map.image, fit = () => { const i = pic[k].map.image, q = i && i.width / i.height; if (!q) return; m.scale.set(Math.min(1, q), Math.min(1, 1 / q), 1); m.position.y = .17 * m.scale.y; }; if (im && im.width) fit(); else { const t = setInterval(() => { if (pic[k].map.image && pic[k].map.image.width) { clearInterval(t); fit(); } }, 80); setTimeout(() => clearInterval(t), 15000); } return g; };
  setTimeout(() => [...PLACE.shop, ...PLACE.cafe].forEach(k => IS.has(k) && itemMesh(k)), 4000); /* 쟁반에 올라오기 전에 그림을 미리 읽음 */
  /* 매점 카운터 위 진열: 파는 상품 그대로(손에 드는 3D 와 같은 모양) */
  { const put = () => { const b = W.__box; if (!b || !W.boxSnack3D || !b.ITEMS.length) return setTimeout(put, 500); const it = b.ITEMS.find(i => i.p.kind === 'bar_snack'); if (!it) return; const g = new THREE.Group(); g.name = 'shop_display';
      [['marron', 0, .95, .3], ['dragee', .02, 1.2, 0], ['noisette', .04, 1.43, -.35], ['pastille', -.01, 1.66, 0], ['eau_gazeuse', .16, 1.32, 0], ['eau_gazeuse', .17, 1.55, 0]].forEach(([k, dx, dz, ry]) => { const m = boxSnack3D(k); if (!m) return; const q = m.getObjectByName('grip'); if (q) q.parent.remove(q); m.scale.setScalar(.72); m.position.set(it.p.x - .72 + dx, 1.012, it.p.z - 1.87 + dz); m.rotation.y = -Math.PI / 2 + ry; g.add(m); }); g.traverse(o => { o.userData.deco = true; }); W.boxBright && boxBright(g); b.S.add(g); W.boxShopDisplay = g; }; put(); }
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
  const hitFlag = () => { if (!W.__box) return setTimeout(hitFlag, 200); W.__box.ITEMS.forEach(i => { if (W.boxCounterKind(i.p.kind) || i.p.kind === 'wine_bar' || i.p.kind === 'bar_salon') i.m.userData.hit = true; }); };
  hitFlag(); /* 카운터 · 라운지 와인바의 눈에 안 보이는 상자도 누를 수 있게(index.html pickables 의 userData.hit 규칙) — 보이는 카운터 모델은 장식이라 누르기에서 빠져 있음 */
  W.boxCounter = k => k === 'bar_snack' ? (W.boxOrder(), true) : k === 'bar_cafe' ? (W.boxOrderCafe(), true) : false;
  /* 씨네필 클럽(게임 4166 · 4172줄): 스낵바 = 게임 뷔페 탁자의 음식, 냉장고 = 게임 냉장고의 음료. 창 · 무료 · 5개 한도는 게임의 clubSelf 그대로 */
  W.boxSelf = kind => kind === 'bar_salon' ? clubSelf('살롱 와인 바', PLACE.salon) : kind === 'wine_bar' ? clubSelf('루프탑 라운지', PLACE.lounge) : kind === 'fridge' ? clubSelf('냉장고', PLACE.fridge) : (W.boxHideBar && boxHideBar()) || clubSelf('스낵바', PLACE.bar);
  W.boxSelfKind = p => !!p && ((p.room === 'club' && (p.kind === 'fridge' || p.kind === 'bar_self')) || (p.room === 'lounge' && p.kind === 'wine_bar') || p.kind === 'bar_salon');
})();
