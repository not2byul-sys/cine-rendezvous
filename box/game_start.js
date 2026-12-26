/* game_parts · ui545 파일이 모두 올라온 뒤: 음악 버튼, 내 캐릭터 바꾸기, 색 맞춤 */
(() => {
  const D = document, W = window;
  /* 배경음악 버튼: 게임과 같은 표시값. 소리는 브라우저 규칙상 첫 누름 뒤에 시작 */
  const mus = D.getElementById('lobbyMusic'), up = () => { mus.setAttribute('aria-pressed', String(!!BGM.on)); mus.setAttribute('aria-label', BGM.on ? '로비 음악 끄기' : '로비 음악 켜기'); };
  CinemaAudio.updateButton = up; BGM.btn = up; mus.onclick = () => { A.bgm(); up(); }; up();
  addEventListener('pointerdown', () => { if (BGM.on && !BGM.timer) BGM.start(); }, { once: true });
  setInterval(() => { W.space = W.boxB && W.boxB.inHall() ? 1 : 0; }, 400); /* 상영관 안에서는 로비 음악이 멈춤(게임 규칙) */

  /* 창 안의 미리보기 · 얼굴 그림은 게임과 같은 색 계산으로, 회색 공간에 서 있는 캐릭터는 회색 공간의 색 계산으로 만든다 */
  const swap = (raw, f) => { const was = THREE.__gameColor, keep = { ...PATC }; if (raw === !!was) return f(); THREE.__gameColor = raw; for (const k in PATC) delete PATC[k]; Object.assign(PATC, swap[raw] || {}); try { return f(); } finally { swap[raw] = { ...PATC }; for (const k in PATC) delete PATC[k]; Object.assign(PATC, keep); THREE.__gameColor = was; } };
  const raw = f => function () { return swap(true, () => f.apply(this, arguments)); };
  W.boxRaw = raw; qa40Render = raw(qa40Render); qa40Body = raw(qa40Body); qa66Preview = raw(qa66Preview); W.boxJewel.thumbs = raw(W.boxJewel.thumbs); W.qa194Portrait = raw(W.qa194Portrait);
  for (const k of ['open', 'img']) W.QA336[k] = raw(W.QA336[k]);
  W.boxLOOK = () => LOOK; W.boxMakeNpc = n => swap(true, () => { const g = mk(n, 0, { ...LOOK[n], parent: new THREE.Group() }); softenObject(g); return g; });

  /* 내 캐릭터: 저장한 모습(aic.look)이 있으면 그 모습으로. 꾸미기 창에서 저장하면 바로 바뀜 */
  const dress = (name, look) => { const keep = { ...PATC }; for (const k in PATC) delete PATC[k]; /* 무늬 그림을 미리보기와 따로 만든다(색 표시 방식이 다름) */
    const g = swap(true, () => { for (const k in PATC) delete PATC[k]; const g = mk(name, 0, { ...look, me: 1, parent: new THREE.Group() }); softenObject(g); for (const k in PATC) delete PATC[k]; return g; }); Object.assign(PATC, keep);
    /* 게임과 같은 색 값으로 만든 뒤, 회색 공간의 색 계산에 맞게 한 번만 바꿈 */
    const seen = new Set(); g.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { if (seen.has(m)) return; seen.add(m); m.color && m.color.convertSRGBToLinear(); m.emissive && m.emissive.convertSRGBToLinear(); m.specular && m.specular.convertSRGBToLinear(); }); });
    g.children.slice().forEach(c => { if (c.name === 'avatar-tag' || (c.userData && c.userData.giftAvatar)) g.remove(c); }); const u = g.userData; sitLegPose(u, 1); u.seatedLegs.name = 'seated';
    g.traverse(o => { if (o !== g) o.userData = {}; }); W.boxSetMe(g, u); W.me.userData.displayName = name; W.me.userData.arms = u.arms; W.me.userData.bodyK = u.bodyK;
    const K = W.boxB.P.children; K.splice(K.indexOf(g), 1); K.unshift(g); /* 게임은 첫 자식(몸)에 손 물건을 붙임 — 숨은 원통이 아니라 몸이 첫 자식이 되게 */ if (W.__carryInit) refreshMe(); };
  /* 이름도 모습도 정하기 전 = 지금 서 있는 노란 코트(게임의 「머스터드 코듀로이 원피스」) */
  const saved = qa40Saved; qa40Saved = () => saved() || ((localStorage.getItem('aic.nick') || '').trim() ? null : { id: 'winter-dress-02', c: {} });
  qa40Rebuild = (av, name, look) => dress(name, look);
  W.boxMeReady = () => { if (!W.boxB) return setTimeout(W.boxMeReady, 100); const nick = (localStorage.getItem('aic.nick') || '').trim(), n = nick || '하나'; /* 이름을 정하기 전 = 지금 서 있는 노란 코트 캐릭터 */ const P = W.boxB.P, ud = { displayName: n, seat: null }; /* 내 캐릭터 = 플레이어 묶음(P) 그대로: 말풍선·대화가 THREE 물체로 다룸. P.position 은 매 프레임 걷는 위치(pos)를 따라감 */
    /* 말풍선 · 대화가 내 캐릭터를 THREE 물체처럼 다루므로 플레이어 묶음(P)으로 이어 준다. path = 걷는 중이면 비어 있지 않음(게임 actorMenuTick 이 읽음) */
    W.me = P; Object.assign(P.userData, ud); Object.defineProperty(P.userData, 'path', { get: () => (W.boxMoving() ? [1] : []), set: () => {}, configurable: true });
    dress(n, qa40MyLook(n)); }; /* 이름을 정하기 전의 노란 코트도 같은 방법으로 만들어야 팔이 이어져 먹기가 됨 */
  /* 2 · 3 · 4관 티켓 구매 = 게임의 「1관 티켓 구매하기」(actorBuyH1)와 같은 동작(12/24 13:08) */
  [2, 3, 4, 5].forEach(h => { A['actorBuyH' + h] = () => { dismissActor(); try { const hl = hallCfg(h), sc = hallSC(hl); SC[sc.id] = sc; const w = document.createElement('div'); w.innerHTML = bkHTML(hl, sc); const b = w.querySelector('button[data-a]'); if (b && A[b.dataset.a]) A[b.dataset.a]({ ...b.dataset }); else openPanel('booth'); } catch (e) { openPanel('booth'); } }; });
  if (W.boxB && W.boxB.hasMe()) W.boxMeReady();

  /* 12/25 09:10 서인님 「처음 입장할 때 나오는 로딩화면과 캐릭터 선택화면이 없네」: 로비 모델 · 인물 · 그림이 다 올라오면 로딩을 걷고, 이름이 없는 첫 방문이면 게임의 「이대로 입장할까요?」(qa406Dice)를 먼저 보여 줌.
     주소에 ?first=1 = 저장을 바꾸지 않고 첫 입장 화면만 다시 보기, ?nodice = 건너뛰기 */
  const el = D.getElementById('cine-first-load'), q = location.search, had = (localStorage.getItem('aic.nick') || '').trim(), look = /[?&]first=1/.test(q), first = (!had || look) && !/[?&](nodice|edit)/.test(q);
  const M = THREE.DefaultLoadingManager, sleep = ms => new Promise(ok => setTimeout(ok, ms)); let busy = 0; const s0 = M.itemStart, e0 = M.itemEnd; M.itemStart = u => { busy++; s0(u); }; M.itemEnd = u => { busy--; e0(u); };
  const quiet = async () => { const t = performance.now(); let n = 0; while (performance.now() - t < 8000 && n < 4) { await sleep(120); n = busy > 0 ? 0 : n + 1; } };
  const reveal = () => { D.documentElement.dataset.cinemaReady = '1'; if (el) setTimeout(() => { el.classList.add('cine-loaded'); setTimeout(() => el.remove(), 800); }, 350); };
  const enter = (n, seed, dressId) => { mk = mk1; if (look && had) return; try { if (dressId) localStorage.setItem('aic.look', dressId); else if (seed && seed !== n) localStorage.setItem('aic.look', 'auto~' + encodeURIComponent(seed)); localStorage.setItem('aic.nick', n); } catch (e) {} W.MYNAME = n; W.boxMeReady(); };
  const mk1 = mk; Promise.race([(async () => { while (!W.boxLoaded) await sleep(50); await W.boxLoaded; await quiet(); })(), sleep(25000)]).then(async () => { for (let i = 0; i < 100 && !(W.me && W.me.userData.displayName); i++) await sleep(100);
    if (first) try { mk = function () { return swap(true, () => mk1.apply(this, arguments)); }; raw(W.qa406Dice) /* 12/26 18:37 서인님 「첫 입장 캐릭터 조명」: 화면 출력도 게임 색 계산으로(하얗게 떠 보이던 것) */(RAND_FILMS[Math.random() * RAND_FILMS.length | 0], enter); } catch (e) { mk = mk1; console.error('첫 입장', e); } reveal(); });
})();
