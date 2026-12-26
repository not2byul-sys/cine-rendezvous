/* 선물 답례 = 알려 주기(12/26 12:57 서인님 「소품 획득 기능 숨기기. NPC 가 선물을 받으면 공간 해금 · 경험 카드 · POV 플레이 정보를 주게」)
   선물을 건네면 고맙다는 말 다음에, 아직 열지 못한 공간 · 아직 못 모은 경험 카드 · 가까이 보기 놀이를 하나씩 알려 줌. 이미 한 것과 들은 것은 건너뛰고, 갈래(공간 → 카드 → 놀이)를 돌아가며.
   다 들으면 안 한 것부터 다시. 남은 것이 없으면 그 인물의 원래 답례 말. 소품 자료는 지우지 않고 숨기기만 함(보이게 하려면 index.html 의 boxNoProps 를 false 로)
   원래 게임 giftTick 이 /box/ 에는 없어 받은 뒤 말이 안 나오고 같은 인물에게 다시 줄 수 없던 것도 여기서 끝맺음 */
(() => {
  const W = window, D = document, J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const rank = () => +localStorage.getItem('aic.rank') || 0, club = () => !!J('aic.club', 0), card = id => J('aic.discover', []).some(x => x && x.id === id), T = (id, txt, done, need) => ({ id, txt, done: done || (() => false), need, when: [need && (/rank/.test(need) ? '살롱에 들어갈 수 있을 때' : '아지트에 들어갈 수 있을 때'), done && '아직 하지 않았을 때'].filter(Boolean).join(', ') });
  const TIPS = [
    [ /* 공간 */
      T('salon', '살롱은 랑데부 회원만 들어갈 수 있어요. 상영관 입장, 간식 구매, 대화를 한 번씩 하면 회원이 돼요.', () => rank() >= 1),
      T('club', '이 극장에는 비밀 영화클럽이 있어요. 알프레도 할아버지의 영화 퀴즈를 풀면 초대장을 받을 수 있어요.', club),
      T('booth', '비밀 아지트 안쪽에 문이 하나 더 있어요. 1관 영사실로 이어져요.', null, club),
      T('etoile', '친구 5명, 영화 카드 5장, 간식 5개, 경험 카드 1장, 영화 1편, 방문 3일을 채우면 에투알 회원이 돼요.', () => rank() >= 2, () => rank() >= 1)],
    [ /* 경험 카드 */
      T('D06', '1층 크리스마스 트리를 눌러 보세요. 점등식을 보면 경험 카드를 받을 수 있어요.', () => card('D06')),
      T('D05', '낮에 정문 옆 유리창으로 가 보세요. 경험 카드를 받을 수 있어요.', () => card('D05')),
      T('D04', '저녁이나 밤에 정문 옆 유리창으로 가 보세요. 낮과는 다른 경험 카드를 받을 수 있어요.', () => card('D04')),
      T('D14', '카페 테이블에 앉으면 설탕통이 있어요. 각설탕을 하나 먹어 보면 경험 카드가 생겨요.', () => card('D14')),
      T('D13', '상영관 안 휴지통도 그냥 지나치지 마세요. 뒤져 보면 경험 카드를 받을 수 있어요.', () => card('D13')),
      T('D08', '상영 중에 에스키모를 드셔 보세요. 그때만 받을 수 있는 경험 카드가 있어요.', () => card('D08')),
      T('D12', '바닥에 타로카드 한 장이 떨어져 있어요. 주우면 경험 카드가 돼요.', () => card('D12')),
      T('D02', '티켓을 열 번째로 사는 날에는 특별한 경험 카드를 받을 수 있어요.', () => card('D02')),
      T('D07', '책장을 눌러 가까이 들여다보세요. 경험 카드를 받을 수 있어요.', () => card('D07'))],
    [ /* 가까이 보기 */
      T('window', '정문 유리창에 입김을 불면 손으로 글씨를 쓸 수 있어요. 남기면 경험 카드도 생겨요.', () => card('D18')),
      T('trash', '휴지통 안을 가까이 보면 1965년 신문과 영수증을 하나씩 꺼내 볼 수 있어요.', () => card('D19')),
      T('poster', '벽에 걸린 영화 포스터를 누르면 가까이에서 볼 수 있어요. 상영 중인 영화는 티켓도 살 수 있고요.'),
      T('plant', '로비 화분을 눌러 보세요. 가까이에서 물을 줄 수 있어요.'),
      T('dome', '카페 카운터의 유리돔을 누르면 안에 있는 디저트를 가까이 볼 수 있어요. 그 자리에서 주문도 돼요.'),
      T('desk', '살롱 책상에서는 타자기로 편지를 쓰고 우표까지 붙일 수 있어요.', null, () => rank() >= 1),
      T('phone', '살롱의 공중전화에 동전을 넣고 다이얼을 돌려 볼 수 있어요. 동전은 가끔 바닥에 떨어져 있어요.', null, () => rank() >= 1)]];
  const next = () => { const S = J('aic.tipseen', []), ok = t => !t.off && !t.done() && (!t.need || t.need()), n = +localStorage.getItem('aic.tipn') || 0;
    for (const again of [0, 1]) for (let i = 0; i < 3; i++) { const g = (n + i) % 3, t = TIPS[g].filter(ok).sort((a, b) => S.indexOf(a.id) - S.indexOf(b.id)).find(q => again || !S.includes(q.id)); if (t) { put('aic.tipseen', S.filter(x => x !== t.id).concat(t.id)); localStorage.setItem('aic.tipn', String(g + 1)); return t.now || t.txt; } } return ''; };
  const same = g => { try { return g.visible && curZone(g) === curZone(me); } catch (e) { return g.visible; } };
  /* 다른 창(카드 획득 등)이 떠 있으면 닫힌 뒤에 말함. 너무 늦거나 멀어지면 하지 않음(들은 것으로 치지 않음) */
  const tell = (g, ms, old) => { const t0 = performance.now(), iv = setInterval(() => { const dt = performance.now() - t0; if (dt < ms) return; if (dt > 60000 || !same(g)) return clearInterval(iv); if (D.querySelector('dialog[open]') || D.getElementById('actorMenu')) return; clearInterval(iv); const s = next() || old; if (s) sayB(g, s, 9); }, 250); };
  W.boxTip = tell; W.boxTips = TIPS;
  /* 관리자 「내용 → 선물 답례 안내」: 글을 바꾸거나 나오지 않게(content.js 의 tips) */
  W.boxTipSet = c => TIPS.flat().forEach(t => { const v = (c || {})[t.id] || {}; t.now = v.txt || ''; t.off = !!v.off; });
  const start = () => { if (typeof QA50AFF === 'undefined' || typeof sayB !== 'function') return setTimeout(start, 300);
    const add = QA50AFF.add; QA50AFF.add = function (g, kind) { if (kind !== 'gift' || !g || !g.userData || g.userData.remote) return add.apply(this, arguments); const u = g.userData, m0 = J('aic.meet', {})[u.displayName] || {}, r = add.apply(this, arguments), p = QA50AFF.pts(u.displayName), talk = p >= QA50AFF.S1 && !m0.st1 || p >= QA50AFF.S2 && !m0.gift; /* 이번 선물로 사이가 가까워지면 그 말과 카드가 먼저 */
      const e = u.giftEating; tell(g, talk ? 10500 : 4000, e && e.lines[1]); if (e) setTimeout(() => { if (u.giftEating !== e) return; try { setCarry(g, e.previous); } catch (x) {} u.giftEating = null; u.giftPauseUntil = performance.now() / 1000 + 2; GIFT_EATERS.delete(g); }, 3800); return r; }; };
  start();
})();
