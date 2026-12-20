/* 247 — 블렌더 제작 3D(.glb) 불러오기 + 이름 규칙 → 게임 기능 연결.
   media/models/manifest.json 에 있는 모델만 불러오고, 없거나 실패하면 null → 호출한 쪽이 지금의 코드 3D 를 그대로 씀(대체 경로).
   사용: cineModel('lobby').then(m => { if (!m) return; scene.add(m.root); m.seats … m.colliders … })
   켜기/끄기: window.CINE_MODELS=false 면 전부 건너뜀(비교·장애 대응). */
(function () {
  'use strict';
  if (!window.THREE || !THREE.GLTFLoader) return;
  var manifest = null, cache = {};
  function getManifest() {
    if (manifest) return manifest;
    manifest = fetch('media/models/manifest.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
    return manifest;
  }
  /* 12/20: 처음 로딩 화면이 3D 모델·무늬 이미지가 다 불러와질 때까지 기다리도록 진행 상태를 알림 */
  (function () { var M = THREE.DefaultLoadingManager, L = 0, T = 0, p0 = M.onProgress, s0 = M.onStart;
    M.onStart = function (u, l, t) { L = l; T = t; if (s0) s0.apply(this, arguments); };
    M.onProgress = function (u, l, t) { L = l; T = t; if (p0) p0.apply(this, arguments); };
    window.CINE_ASSETS_BUSY = function () { return (window.CINE_MODELS_PENDING || 0) > 0 || L < T; }; })();
  var loader = new THREE.GLTFLoader();
  if (window.MeshoptDecoder) loader.setMeshoptDecoder(window.MeshoptDecoder);

  function hooks(root) {
    var out = { root: root, seats: [], doors: [], acts: [], colliders: [], cuts: [], lights: [], statics: [] };
    root.updateMatrixWorld(true);
    root.traverse(function (o) {
      var n = o.name || '', p = n.split('_')[0];
      if (p === 'seat') out.seats.push({ obj: o, kind: n.split('_')[1] || '', pos: o.getWorldPosition(new THREE.Vector3()), ry: o.getWorldQuaternion(new THREE.Quaternion()) });
      else if (p === 'door') out.doors.push(o);
      else if (p === 'act') out.acts.push({ obj: o, verb: n.split('_')[1] || '', label: (o.userData && o.userData.label) || '' });
      else if (p === 'col') { o.visible = false; out.colliders.push(new THREE.Box3().setFromObject(o)); }
      else if (p === 'cut') out.cuts.push(o);
      else if (p === 'light') {
        var u = o.userData || {}, L = new THREE.PointLight(new THREE.Color('#' + (u.color || 'ffffff')), +u.intensity || 1, +u.distance || 0);
        L.position.copy(o.position); o.parent && o.parent.add(L); out.lights.push(L);
      } else if (p === 'static' && o.isMesh) { o.matrixAutoUpdate = false; o.updateMatrix(); out.statics.push(o); }
    });
    return out;
  }

  window.cineModel = function (name) {
    if (window.CINE_MODELS === false) return Promise.resolve(null);
    if (cache[name]) return cache[name];
    cache[name] = getManifest().then(function (man) {
      var e = man && man[name];
      if (!e || !e.file) return null;
      window.CINE_MODELS_PENDING = (window.CINE_MODELS_PENDING || 0) + 1; /* 12/20 입장 가림막: 불러오는 중인 모델 수 */
      return new Promise(function (res) {
        var done = function (v) { window.CINE_MODELS_PENDING = Math.max(0, (window.CINE_MODELS_PENDING || 1) - 1); res(v); };
        loader.load(e.file, function (g) { done(hooks(g.scene)); }, undefined, function (err) {
          console.warn('[247] 모델 불러오기 실패 → 코드 3D 사용:', name, err && err.message); done(null);
        });
      });
    });
    return cache[name];
  };
})();
