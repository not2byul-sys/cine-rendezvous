/* 시네 랑데부 · 간식 30종 스타일 통일(2026-12-24) 매핑 스니펫
   ────────────────────────────────────────────────────────────────
   [적용 방법 — 개발용 3줄]
   1) HTML 에 한 줄 추가 (index.html 의 qa287-snack 스크립트 뒤, box/snack_menu.js 보다 앞):
        <script src="qa95_assets/snack/restyled/SNACK_RESTYLED_MAP.js"></script>
   2) 기존 경로표를 바꿔 끼우기 — index.html 6215줄(window.QA287SNACK=P) 뒤에 한 줄:
        applySnackRestyled(window.QA287SNACK);
      (박스 매점만 바꿀 때: box/snack_menu.js 의 `'models/snacks/' + k + '.webp'` 대신
        `window.SNACK_RESTYLED_PATHS[k] || ('models/snacks/' + k + '.webp')`)
   3) 패키지(포장지) 그림은 이번 작업 범위 밖이라 기존 QA287PKG 경로를 그대로 둔다.
   ────────────────────────────────────────────────────────────────
   파일: qa95_assets/snack/restyled/<key>.webp  (512×512 RGBA WebP · 투명 배경)
   키 이름은 index.html 의 QA287SNACK · box/snack_menu.js 의 간식 키와 완전히 일치 (소문자 snake_case).
   만든 방식: 기존 완료 5종(cone·cacahuete·glacier·rivoli·bebert) 재사용 /
              원본이 이미 같은 톤이던 9종은 정렬·여백만 통일 /
              글자·로고·일러스트가 있던 16종은 같은 화풍으로 새로 제작.
*/
(function (root) {
  var BASE = 'qa95_assets/snack/restyled/';
  var ASSETS = {
    noisette: { key: 'noisette', name: '헤이즐넛 판초콜릿', place: 'shop', path: 'qa95_assets/snack/restyled/noisette.webp', width: 512, height: 512, original: ['box/models/snacks/noisette.webp'] },
    pastille: { key: 'pastille', name: '민트·제비꽃 향 캔디 틴', place: 'shop', path: 'qa95_assets/snack/restyled/pastille.webp', width: 512, height: 512, original: ['box/models/snacks/pastille.webp'] },
    dragee: { key: 'dragee', name: '파스텔 아몬드 당의과', place: 'shop', path: 'qa95_assets/snack/restyled/dragee.webp', width: 512, height: 512, original: ['box/models/snacks/dragee.webp'] },
    nougat: { key: 'nougat', name: '아몬드·꿀 누가 바', place: 'shop', path: 'qa95_assets/snack/restyled/nougat.webp', width: 512, height: 512, original: ['box/models/snacks/nougat.webp'] },
    pate_fruit: { key: 'pate_fruit', name: '과일 젤리 큐브', place: 'shop', path: 'qa95_assets/snack/restyled/pate_fruit.webp', width: 512, height: 512, original: ['box/models/snacks/pate_fruit.webp'] },
    marron: { key: 'marron', name: '설탕 절임 밤', place: 'shop', path: 'qa95_assets/snack/restyled/marron.webp', width: 512, height: 512, original: ['box/models/snacks/marron.webp'] },
    orangeade: { key: 'orangeade', name: '둥근 유리병 오렌지 탄산', place: 'shop', path: 'qa95_assets/snack/restyled/orangeade.webp', width: 512, height: 512, original: ['box/models/snacks/orangeade.webp'] },
    eau_gazeuse: { key: 'eau_gazeuse', name: '탄산·미네랄 워터', place: 'shop', path: 'qa95_assets/snack/restyled/eau_gazeuse.webp', width: 512, height: 512, original: ['box/models/snacks/eau_gazeuse.webp'] },
    espresso: { key: 'espresso', name: '에스프레소', place: 'cafe', path: 'qa95_assets/snack/restyled/espresso.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/espresso.webp', 'box/models/snacks/espresso.webp'] },
    creme: { key: 'creme', name: '크림커피', place: 'cafe', path: 'qa95_assets/snack/restyled/creme.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/creme.webp', 'box/models/snacks/creme.webp'] },
    eclair: { key: 'eclair', name: '에클레르', place: 'cafe', path: 'qa95_assets/snack/restyled/eclair.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/eclair.webp', 'box/models/snacks/eclair.webp'] },
    cake: { key: 'cake', name: '케이크', place: 'cafe', path: 'qa95_assets/snack/restyled/cake.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/cake.webp', 'box/models/snacks/cake.webp'] },
    croi: { key: 'croi', name: '크루아상', place: 'cafe', path: 'qa95_assets/snack/restyled/croi.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/croi.webp', 'box/models/snacks/croi.webp'] },
    sable: { key: 'sable', name: 'Sablés / Madeleines', place: 'cafe', path: 'qa95_assets/snack/restyled/sable.webp', width: 512, height: 512, original: ['box/models/snacks/sable.webp'] },
    citron_presse: { key: 'citron_presse', name: '생레몬 워터 + 각설탕', place: 'cafe', path: 'qa95_assets/snack/restyled/citron_presse.webp', width: 512, height: 512, original: ['box/models/snacks/citron_presse.webp'] },
    rose1: { key: 'rose1', name: '장미꽃 한 송이', place: 'fleuriste', path: 'qa95_assets/snack/restyled/rose1.webp', width: 512, height: 512, original: ['box/models/game/rose1.png'] },
    rosebouquet: { key: 'rosebouquet', name: '장미 꽃다발', place: 'fleuriste', path: 'qa95_assets/snack/restyled/rosebouquet.webp', width: 512, height: 512, original: ['box/models/game/rosebouquet.png'] },
    allonge: { key: 'allonge', name: '카페 알롱제', place: 'fridge', path: 'qa95_assets/snack/restyled/allonge.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/allonge.webp'] },
    chocchaud: { key: 'chocchaud', name: '쇼콜라 쇼', place: 'fridge', path: 'qa95_assets/snack/restyled/chocchaud.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/chocchaud.webp'] },
    crokm: { key: 'crokm', name: '크로크 무슈', place: 'bar', path: 'qa95_assets/snack/restyled/crokm.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/crokm.webp'] },
    liegeois: { key: 'liegeois', name: '카페 리에주아', place: 'bar', path: 'qa95_assets/snack/restyled/liegeois.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/liegeois.webp'] },
    wine: { key: 'wine', name: '레드 와인', place: 'lounge', path: 'qa95_assets/snack/restyled/wine.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/wine.webp'] },
    wwine: { key: 'wwine', name: '화이트 와인', place: 'lounge', path: 'qa95_assets/snack/restyled/wwine.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/wwine.webp'] },
    vinchaud: { key: 'vinchaud', name: '뱅 쇼', place: 'lounge', path: 'qa95_assets/snack/restyled/vinchaud.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/vinchaud.webp'] },
    cheese: { key: 'cheese', name: '치즈 플레이트', place: 'lounge', path: 'qa95_assets/snack/restyled/cheese.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/cheese.webp'] },
    cone: { key: 'cone', name: '콘 아이스크림', place: 'ouv', path: 'qa95_assets/snack/restyled/cone.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/cone.webp'] },
    cacahuete: { key: 'cacahuete', name: '구운 땅콩', place: 'ouv', path: 'qa95_assets/snack/restyled/cacahuete.webp', width: 512, height: 512, original: ['qa95_assets/snack/notion/cacahuete.webp'] },
    glacier: { key: 'glacier', name: '에스키모 노르', place: 'ouv', path: 'qa95_assets/snack/restyled/glacier.webp', width: 512, height: 512, original: ['qa95_assets/snack/glacier_c.webp'] },
    rivoli: { key: 'rivoli', name: '쇼콜라 리볼리', place: 'ouv', path: 'qa95_assets/snack/restyled/rivoli.webp', width: 512, height: 512, original: ['qa95_assets/snack/rivoli_c.webp'] },
    bebert: { key: 'bebert', name: '카라멜 베베르', place: 'ouv', path: 'qa95_assets/snack/restyled/bebert.webp', width: 512, height: 512, original: ['qa95_assets/snack/bebert_c.webp'] },
  };
  var PATHS = {};
  Object.keys(ASSETS).forEach(function (k) { PATHS[k] = ASSETS[k].path; });

  /* target(예: window.QA287SNACK)에 신규 30종 경로를 덮어쓴다. 이 표에 없는 키(패키지·다른 13종)는 건드리지 않는다 */
  function applySnackRestyled(target) {
    if (!target) return target;
    Object.keys(PATHS).forEach(function (k) { target[k] = PATHS[k]; });
    return target;
  }

  root.SNACK_RESTYLED_BASE = BASE;
  root.SNACK_RESTYLED_ASSETS = ASSETS;
  root.SNACK_RESTYLED_PATHS = PATHS;
  root.applySnackRestyled = applySnackRestyled;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SNACK_RESTYLED_BASE: BASE, SNACK_RESTYLED_ASSETS: ASSETS, SNACK_RESTYLED_PATHS: PATHS, applySnackRestyled: applySnackRestyled };
  }
})(typeof window !== 'undefined' ? window : globalThis);
