/* 12/24 21:18 서인님: 인물이 말하는 창 = 퀴즈 창(CinePovQuiz) 하나로.
   ① 사진 칸 16:9(가로 그대로 · 세로만) ② 알프레도 퀴즈 10초 초시계 · 못 맞히면 얼럿 ③ boxNpcTalk = 상영관 안내 등 인물 대화가 같이 쓰는 창.
   게임 파일(ui545 · game_parts)은 고치지 않고 여기서 감쌈. 불러오는 순서: game_parts 다음 */
(() => {
  const W = window, D = document, E = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const st = E('style'); st.textContent = `
/* 창 높이가 낮으면(720 안팎) 16:9 를 지킨 채 카드 폭을 줄여 버튼까지 한 화면에 */
#cine-pov-quiz.bx-pov{--cine-pov-art-w:min(100%,max(440px,calc((100dvh - 416px) * 16 / 9 + 48px)))}
#cine-pov-quiz.bx-pov .cine-overlay__stack{align-items:center}
#cine-pov-quiz.bx-pov.cine-pov-quiz .cine-overlay__art{aspect-ratio:auto}
#cine-pov-quiz.bx-pov .cine-pov-quiz__media{height:auto}
#cine-pov-quiz.bx-pov .cine-pov-quiz__photo{position:relative;flex:none;height:auto;min-height:0;aspect-ratio:16/9}
#cine-pov-quiz.bx-pov .cine-overlay__art .cine-pov-quiz__image{position:absolute;inset:0;object-position:50% var(--bx-face,6%)}
#cine-pov-quiz.bx-npc .cine-pov-quiz__question{padding:var(--spacing-16) var(--spacing-24)}
#cine-pov-quiz.bx-npc .cine-choice-row{justify-content:center;text-align:center}#cine-pov-quiz.bx-npc .cine-choice-row__letter{display:none}#cine-pov-quiz.bx-npc .cine-choice-row__label{flex:0 1 auto}
#cine-pov-quiz .bx-watch{position:absolute;top:12px;right:12px;width:56px;height:64px;color:var(--cine-burgundy,#3b151d)}
#cine-pov-quiz .bx-watch svg{display:block;width:100%;height:100%;filter:drop-shadow(0 2px 6px rgba(0,0,0,.35))}
#cine-pov-quiz .bx-watch b{position:absolute;left:0;right:0;top:8px;height:56px;display:grid;place-items:center;font:600 20px/1 var(--type-family-ui);font-variant-numeric:tabular-nums}
#cine-pov-quiz .bx-watch.hurry{color:#b3261e}
@media(prefers-reduced-motion:no-preference){#cine-pov-quiz .bx-watch.hurry{animation:bxTick 1s ease-in-out infinite}}@keyframes bxTick{50%{transform:scale(1.07)}}
@media(max-width:520px){#cine-pov-quiz.bx-pov{--cine-pov-art-w:100%}#cine-pov-quiz .bx-watch{top:8px;right:8px;width:49px;height:56px}#cine-pov-quiz .bx-watch b{top:7px;height:49px;font-size:18px}}`; D.head.append(st);

  /* 12/24 21:20 서인님: 퀴즈 = 장면 사진을 보고 영화 제목 맞히기 10문제. 사진은 피클이 PR #64 로 올림: qa95_assets/quiz_thumbs/<파일>_01.jpg(있으면 _02 도 번갈아 씀).
     아직 올라오지 않은 문제는 나오지 않고, 하나도 없으면 원래 글 퀴즈가 나옴. 난이도(첫 도전 상 → 중 → 하)는 게임과 같음. [난이도, 파일, 정답, 오답 3개] */
  const FILMS = [
    ['high', 'quiz_07_vertigo', '현기증', '이창', '북북서로 진로를 돌려라', '싸이코'],
    ['high', 'quiz_13_umbrellas_of_cherbourg', '쉘부르의 우산', '로슈포르의 숙녀들', '남과 여', '사랑은 비를 타고'],
    ['high', 'quiz_14_the_400_blows', '400번의 구타', '네 멋대로 해라', '쥴 앤 짐', '자전거 도둑'],
    ['medium', 'quiz_02_roman_holiday', '로마의 휴일', '사브리나', '달콤한 인생', '애천'],
    ['medium', 'quiz_05_singin_in_the_rain', '사랑은 비를 타고', '파리의 미국인', '밴드 웨건', '톱 햇'],
    ['medium', 'quiz_06_breakfast_at_tiffanys', '티파니에서 아침을', '마이 페어 레이디', '샤레이드', '화니 페이스'],
    ['medium', 'quiz_12_in_the_mood_for_love', '화양연화', '중경삼림', '아비정전', '색, 계'],
    ['low', 'quiz_03_cinema_paradiso', '시네마 천국', '인생은 아름다워', '일 포스티노', '말레나'],
    ['low', 'quiz_04_wizard_of_oz', '오즈의 마법사', '메리 포핀스', '사운드 오브 뮤직', '이상한 나라의 앨리스'],
    ['low', 'quiz_11_back_to_the_future', '백 투 더 퓨처', 'E.T.', '구니스', '고스트버스터즈']];
  const DIR = '../qa95_assets/quiz_thumbs/', ready = new Map(); const has = f => fetch(DIR + f, { method: 'HEAD' }).then(r => r.ok && /^image\//.test(r.headers.get('content-type') || ''), () => false);
  setTimeout(() => FILMS.forEach(async q => { if (await has(q[1] + '_01.jpg')) { const L = [q[1] + '_01.jpg']; ready.set(q, L); if (await has(q[1] + '_02.jpg')) L.push(q[1] + '_02.jpg'); } }), 6000);
  let vend = false; const next0 = W.nextQuiz, pick = a => a[Math.random() * a.length | 0];
  W.nextQuiz = () => { const r = next0(); if (vend || !ready.size) return r; let seen = store.get('aic.quiz.films') || []; const all = [...ready.keys()]; let left = all.filter(q => !seen.includes(q[1])); if (!left.length) { left = all; seen = []; } /* 한 바퀴 돌 때까지 같은 문제 안 나옴 */
    const lv = left.filter(q => q[0] === r.level), q = pick(lv.length ? lv : left), c = q.slice(2); for (let i = 3; i; i--) { const j = Math.random() * (i + 1) | 0; [c[i], c[j]] = [c[j], c[i]]; } store.set('aic.quiz.films', [...seen, q[1]]);
    r.q = ['어느 영화의 한 장면일까?', c, c.indexOf(q[2])]; r.photo = DIR + pick(ready.get(q)); return r; };

  /* ① 사진이 있는 창은 모두 16:9 */
  const P = W.CinePovQuiz, open0 = P.open; P.open = o => { if (o && o.key === 'quiz' && o.src && QUIZ_ROUND && QUIZ_ROUND.photo) o = { ...o, src: QUIZ_ROUND.photo, alt: '영화의 한 장면', lines: ['허허, 이 사진 좀 보게나.', QUIZ_ROUND.q[0]] }; const r = open0(o); if (r && o && o.src) r.classList.add('bx-pov'); return r; };

  /* ② 초시계 */
  const LIMIT = 10, R = 24, LEN = 2 * Math.PI * R; let timer = 0; const stop = () => { clearInterval(timer); timer = 0; };
  const watch = (root, done) => { stop(); const ph = root.querySelector('.cine-pov-quiz__photo'); if (!ph) return; const w = E('div', 'bx-watch'); w.setAttribute('role', 'timer'); w.setAttribute('aria-label', '남은 시간 ' + LIMIT + '초');
    w.innerHTML = `<svg viewBox="0 0 56 64" fill="none" aria-hidden="true"><path d="M23 2h10M28 2v7M46.500 12.500l3.500 3.500" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="36" r="27" fill="#fff"/><circle cx="28" cy="36" r="${R}" stroke="currentColor" stroke-opacity=".16" stroke-width="4"/><circle class="arc" cx="28" cy="36" r="${R}" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="${LEN}" transform="rotate(-90 28 36)"/></svg>`;
    const n = E('b', '', LIMIT), arc = w.querySelector('.arc'); w.append(n); ph.append(w); let t0 = 0; const im = ph.querySelector('img'), born = performance.now(); /* 사진이 뜬 순간부터 셈(늦어도 4초) */
    timer = setInterval(() => { if (!root.isConnected) return stop(); if (!t0) { if (im && !(im.complete && im.naturalWidth) && performance.now() - born < 4000) return; t0 = performance.now(); } const left = Math.max(0, LIMIT - (performance.now() - t0) / 1000), s = Math.ceil(left); arc.style.strokeDashoffset = LEN * (1 - left / LIMIT); if (n.textContent !== String(s)) { n.textContent = s; w.classList.toggle('hurry', s <= 3); } if (!left) { stop(); done(); } }, 60); };
  const mine = () => P.isOpen('quiz') && P.root().classList.contains('bx-pov'); /* 자판기 쪽지 퀴즈(사진 없음)는 그대로 */
  const failed = late => { const root = P.root(); setTimeout(() => { if (P.root() !== root) return; P.close(); const c = E('p', '', (late ? '시간이 다 됐구먼. ' : '아깝구먼, 틀렸네. ') + '영화를 좀 더 보고 다시 오게나.'); c.style.cssText = 'margin:0;text-align:center;width:100%';
    UI545.modal.open({ title: '알프레도 할아버지', content: c, notice: true, align: 'center', buttons: [{ label: '확인', primary: true, cancel: true, onClick: () => {} }] }); }, late ? 500 : 1100); };
  const quiz0 = PANELS.quiz; PANELS.quiz = function () { vend = W.QSRC === 'vend'; const r = quiz0.apply(this, arguments); if (mine()) { try { if (W.BUFF) sayB(BUFF, '10초 안에 맞혀 보게나', 5); } catch (e) {}
    watch(P.root(), () => { const q = QUIZ_ROUND; if (!q || q.answered || !mine()) return; q.answered = true; P.root().querySelectorAll('.cine-choice-row').forEach(b => b.disabled = true); store.set('aic.quiz', dayKey()); failed(true); }); } return r; };
  const ans0 = A.quizans; A.quizans = d => { const q = QUIZ_ROUND; if (!mine() || !q || q.answered) return ans0(d); stop(); if (+d.i === q.q[2]) return ans0(d);
    q.answered = true; P.root().querySelectorAll('.cine-choice-row').forEach((b, k) => { b.disabled = true; if (k === +d.i) { b.classList.add('no'); b.dataset.state = 'wrong'; } }); store.set('aic.quiz', dayKey()); failed(false); };

  /* ③ 인물 대화 창: { name, photo, face, lines, choices:[[글, 할 일]], onSkip(닫기 · Esc) } → 닫는 함수 */
  W.boxNpcTalk = o => { let live = true; const end = () => { live = false; D.body.classList.remove('bx-talk'); };
    A.bxTalkPick = d => { if (!live) return; const c = o.choices[+d.i]; end(); P.close(); c && c[1](); };
    const root = P.open({ key: 'npc', title: o.name, src: o.photo, label: o.name, alt: o.name, lines: o.lines, choices: (o.choices || []).map(c => ({ text: c[0], act: 'bxTalkPick' })), onClose: () => { if (!live) return; end(); o.onSkip && o.onSkip(); } });
    root.classList.add('bx-npc'); if (o.face) root.style.setProperty('--bx-face', o.face); D.body.classList.add('bx-talk');
    return () => { if (!live) return; end(); if (P.isOpen('npc')) P.close(); }; };
})();
