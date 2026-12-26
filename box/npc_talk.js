/* 12/24 21:18 서인님: 인물이 말하는 창 = 퀴즈 창(CinePovQuiz) 하나로.
   ① 사진 칸 16:9(가로 그대로 · 세로만) ② 알프레도 퀴즈 10문제(문제마다 10초 원형 타이머 · 틀리면 정답 공개 · 8개 미만이면 얼럿) ③ boxNpcTalk = 상영관 안내 등 인물 대화가 같이 쓰는 창.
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
#cine-pov-quiz .bx-watch{position:absolute;top:12px;right:12px;width:56px;height:56px;color:var(--cine-burgundy,#3b151d)}
#cine-pov-quiz .bx-watch svg{display:block;width:100%;height:100%;filter:drop-shadow(0 2px 6px rgba(0,0,0,.3))}
#cine-pov-quiz .bx-watch b{position:absolute;inset:0;display:grid;place-items:center;font:600 20px/1 var(--type-family-ui);font-variant-numeric:tabular-nums}
#cine-pov-quiz .bx-watch.hurry{color:#b3261e}
#cine-pov-quiz .bx-step{position:absolute;top:12px;left:12px;height:32px;padding:0 12px;display:flex;align-items:center;gap:10px;border-radius:99px;background:#fff;color:var(--cine-burgundy,#3b151d);font:600 14px/20px var(--type-family-ui);font-variant-numeric:tabular-nums;filter:drop-shadow(0 2px 6px rgba(0,0,0,.3))}#cine-pov-quiz .bx-step i{font-style:normal;font-weight:400}
@media(prefers-reduced-motion:no-preference){#cine-pov-quiz .bx-watch.hurry{animation:bxTick 1s ease-in-out infinite}}@keyframes bxTick{50%{transform:scale(1.07)}}
@media(max-width:520px){#cine-pov-quiz.bx-pov{--cine-pov-art-w:100%}#cine-pov-quiz .bx-watch{top:8px;right:8px;width:48px;height:48px}#cine-pov-quiz .bx-watch b{font-size:18px}#cine-pov-quiz .bx-step{top:8px;left:8px;height:28px;font-size:13px}}
/* Photo dialogue: the speaker, prompt and replies share one paper surface. */
#cine-pov-quiz.bx-scene{--cine-pov-art-w:min(100%,clamp(380px,calc((100dvh - 360px) * 16 / 9),600px));--cine-pov-gap:16px}
#cine-pov-quiz.bx-scene .cine-pov-quiz__media{border-radius:var(--ds-rsp-modal-radius)}
#cine-pov-quiz.bx-scene .cine-pov-quiz__panel{padding:0;gap:0;overflow:visible;flex:none}
#cine-pov-quiz.bx-scene .cine-pov-quiz__photo{border-radius:0}
#cine-pov-quiz.bx-scene .cine-pov-quiz__question{
 width:100%;align-items:flex-start;text-align:left;min-height:0;background:transparent;
 padding:20px 24px 16px;gap:4px;font:400 15px/22px var(--type-family-ui)
}
#cine-pov-quiz.bx-scene .bx-speaker{margin:0 0 2px;color:var(--cine-burgundy);font:600 13px/18px var(--type-family-ui)}
#cine-pov-quiz.bx-scene .cine-pov-quiz__question p:last-child{font-size:17px;line-height:25px;font-weight:500}
#cine-pov-quiz.bx-scene .cine-pov-quiz__choices{box-sizing:border-box;padding:0 24px 24px}
#cine-pov-quiz.bx-scene .cine-choice-row{height:auto;min-height:48px}
#cine-pov-quiz.bx-scene .cine-choice-row__label{white-space:normal;overflow-wrap:anywhere;word-break:keep-all}
#cine-pov-quiz.bx-scene .cine-choice-row:focus-visible{outline:2px solid var(--cine-burgundy);outline-offset:2px}
#cine-pov-quiz.bx-view .cine-choice-row{padding:12px;justify-content:flex-start;text-align:left;background:rgba(255,255,255,.42);border-color:rgba(40,18,25,.25)}
#cine-pov-quiz.bx-view .cine-choice-row__label{display:flex;flex-direction:column;gap:4px;font:500 15px/20px var(--type-family-ui)}
#cine-pov-quiz.bx-scene .cine-pov-quiz__question p.bx-hint{margin-top:4px;font-size:13px;line-height:19px;font-weight:400;opacity:.8}
#cine-pov-quiz.bx-view .bx-detail{font:400 13px/19px var(--type-family-ui);opacity:.8}
#cine-pov-quiz.bx-view .cine-choice-row:is(:hover,:focus-visible,:active){background:var(--cine-burgundy);color:var(--cine-cream);--choice-ink:var(--cine-cream)}
@media(max-width:520px){
 #cine-pov-quiz.bx-scene .cine-pov-quiz__question{padding:16px 16px 12px}
 #cine-pov-quiz.bx-scene .cine-pov-quiz__choices{padding:0 16px 16px}
 #cine-pov-quiz.bx-view .cine-choice-row{padding:10px 14px}
}
`; D.head.append(st);

  /* 12/24 21:20 · 21:35 서인님: 장면 사진을 보고 영화 제목 맞히기 10문제를 이어서 풀고 8개 이상 맞히면 초대장. 쉬운 문제부터 나옴.
     사진(피클 · PR #64) = qa95_assets/quiz_thumbs/<파일>_01.jpg · _02.jpg 중 하나. [난이도, 파일, 정답, 오답 3개] */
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
  W.boxFilmQuiz = { list: FILMS, dir: '../qa95_assets/quiz_thumbs/' }; /* 비밀문 앞 한 문제(corridor.js)도 같은 사진 */
  const DIR = '../qa95_assets/quiz_thumbs/', PASS = 8, need = r => Math.min(PASS, Math.ceil(r.list.length * .8)) /* 관리자에서 문제 수를 바꿔도 80% */, NUM = n => ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'][n] || n, mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ① 사진이 있는 창은 모두 16:9 */
  function layoutScene(root, o) {
    const photo = root.querySelector('.cine-pov-quiz__photo');
    const prompt = root.querySelector('.cine-pov-quiz__question');
    const title = root.querySelector('.cine-overlay__title');
    if (!photo || !prompt || !title) return;
    root.classList.add('bx-scene');
    photo.after(prompt);
    title.className = 'bx-speaker';
    prompt.prepend(title);
    const choices = o.choices || [];
    if (o.key !== 'npc' || choices.length !== 2 || choices[0].text !== '함께보기' || choices[1].text !== '혼자보기') return;
    const labels = root.querySelectorAll('.cine-choice-row__label');
    if (labels.length !== 2) return;
    root.classList.add('bx-view');
    prompt.replaceChildren(title, E('p', '', '영화가 이미 시작됐어요. 어떻게 보시겠어요?'), E('p', 'bx-hint', '보시는 중에도 왼쪽 위에서 언제든 바꾸실 수 있어요.'));
    labels[0].append(E('span','bx-detail','다른 관객과 지금 장면부터'));
    labels[1].append(E('span','bx-detail','나만의 상영관에서 처음부터'));
  }
  const P = W.CinePovQuiz, open0 = P.open; P.open = o => { const r = open0(o); if (r && o && o.src) { r.classList.add('bx-pov'); if (o.key === 'npc' || o.key === 'quiz' || o.key === 'gate') layoutScene(r,o); } return r; };

  /* ② 퀴즈 진행. 한 창 안에서 사진 · 질문 · 보기만 갈아 끼움 */
  const LIMIT = 10, R = 24, LEN = 2 * Math.PI * R; let timer = 0, run = null; const stop = () => { clearInterval(timer); timer = 0; };
  const watch = (el, im, done) => { stop(); const n = el.querySelector('b'), arc = el.querySelector('.arc'), born = performance.now(); let t0 = 0; const paint = left => { arc.style.strokeDashoffset = LEN * (1 - left / LIMIT); n.textContent = Math.ceil(left); el.classList.toggle('hurry', left <= 3); }; paint(LIMIT);
    timer = setInterval(() => { if (!t0) { if (!(im.complete && im.naturalWidth) && performance.now() - born < 4000) return; t0 = performance.now(); } /* 사진이 뜬 순간부터 셈(늦어도 4초) */ const left = Math.max(0, LIMIT - (performance.now() - t0) / 1000); paint(left); if (!left) { stop(); done(); } }, 60); };
  const talk = (t, s) => { try { if (W.BUFF) sayB(BUFF, t, s || 5); } catch (e) {} };
  const show = r => { const q = r.list[r.i], root = r.root, im = root.querySelector('.cine-pov-quiz__image'), ask = root.querySelectorAll('.cine-pov-quiz__question p'); r.open = true; r.c = mix(q.slice(2)); r.ok = r.c.indexOf(q[2]);
    im.src = q.src; ask[0].textContent = r.i ? `${r.i + 1}번째 문제예요.` : `${NUM(r.list.length)} 문제 중 ${need(r)}개를 맞히면 초대장을 드릴게요.`; ask[1].textContent = '어느 영화의 한 장면일까요?'; r.step.innerHTML = `${r.i + 1} / ${r.list.length} <i>맞힘 ${r.hit}</i>`;
    root.querySelectorAll('.cine-choice-row').forEach((b, k) => { b.disabled = false; b.classList.remove('ok', 'no'); delete b.dataset.state; b.querySelector('.cine-choice-row__label').textContent = r.c[k]; }); if (r.list[r.i + 1]) new Image().src = r.list[r.i + 1].src; watch(r.el, im, () => answer(r, -1)); };
  const answer = (r, k) => { if (run !== r || !r.open) return; r.open = false; stop(); const good = k === r.ok, q = r.list[r.i], ask = r.root.querySelectorAll('.cine-pov-quiz__question p'); good ? r.hit++ : r.miss++;
    r.root.querySelectorAll('.cine-choice-row').forEach((b, j) => { b.disabled = true; if (j === r.ok) { b.classList.add('ok'); b.dataset.state = 'correct'; } else if (j === k) { b.classList.add('no'); b.dataset.state = 'wrong'; } });
    ask[0].textContent = good ? '허허, 맞았어요!' : k < 0 ? '시간이 다 됐네요.' : '아깝네요, 틀렸어요.'; ask[1].textContent = good ? `「${q[2]}」` : `정답은 「${q[2]}」예요.`; r.step.innerHTML = `${r.i + 1} / ${r.list.length} <i>맞힘 ${r.hit}</i>`;
    setTimeout(() => { if (run !== r) return; if (r.miss > r.list.length - need(r)) return finish(r, false); if (++r.i < r.list.length) show(r); else finish(r, true); }, good ? 1000 : 2400); };
  const finish = (r, pass) => { run = null; stop(); store.set('aic.quiz', dayKey()); P.close(); if (pass) { talk(`허허, ${r.hit}개나 맞히다니! 우리 클럽에 초대할게요`, 6); openPanel('invite'); return; }
    const c = E('p', '', `${r.hit}개 맞혔어요. ${r.list.length}개 중 ${need(r)}개는 맞혀야 해요. 영화를 좀 더 보고 다시 오세요.`); c.style.cssText = 'margin:0;text-align:center;width:100%;word-break:keep-all';
    UI545.modal.open({ title: '알프레도 할아버지', content: c, notice: true, align: 'center', buttons: [{ label: '확인', primary: true, cancel: true, onClick: () => {} }] }); };
  /* 12/27 02:28 서인님 「10초 초시계 없음」: 자판기 쪽지 퀴즈에도 같은 10초 초시계. 시간이 다 되면 틀림(정답 공개 · 다시 풀기) */
  const clock = () => { const el = E('div', 'bx-watch'); el.setAttribute('role', 'timer'); el.setAttribute('aria-label', '한 문제에 10초'); el.innerHTML = `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#fff"/><circle cx="28" cy="28" r="${R}" stroke="currentColor" stroke-opacity=".16" stroke-width="4"/><circle class="arc" cx="28" cy="28" r="${R}" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="${LEN}" transform="rotate(-90 28 28)"/></svg><b></b>`; return el; };
  const vendWatch = () => { const root = D.querySelector('#cine-pov-quiz'); if (!root) return; const host = root.querySelector('.cine-pov-quiz__media'), el = clock(); host.style.position = 'relative'; host.append(el); watch(el, { complete: true, naturalWidth: 1 }, () => { if (root.isConnected) A.quizans({ i: -1 }); }); };
  /* 비밀문 · 복도 끝 문의 한 문제(corridor.js)도 같은 초시계를 씀(12/27 02:28) */
  W.boxQuizClock = (root, done) => { const host = root.querySelector('.cine-pov-quiz__media'); if (!host) return; const el = clock(), im = root.querySelector('.cine-pov-quiz__image') || { complete: true, naturalWidth: 1 }; host.style.position = 'relative'; host.append(el); watch(el, im, () => { if (root.isConnected) done(); }); }; W.boxQuizStop = stop;
  const quiz0 = PANELS.quiz; PANELS.quiz = function () { if (W.QSRC === 'vend') { const out = quiz0.apply(this, arguments); vendWatch(); return out; } /* 자판기 쪽지 퀴즈 */ W.QSRC = null; closePanel();
    const list = ['low', 'medium', 'high'].flatMap(l => mix(FILMS.filter(q => q[0] === l))).map(q => { const c = q.slice(); c.src = `${DIR}${q[1]}_0${Math.random() < .5 ? 1 : 2}.jpg`; return c; });
    const root = P.open({ key: 'quiz', title: '알프레도', src: list[0].src, alt: '영화의 한 장면', lines: ['-', '-'], choices: [0, 1, 2, 3].map(() => ({ text: '', act: 'quizans' })), onClose: () => { if (run === r) { run = null; stop(); } } });
    const ph = root.querySelector('.cine-pov-quiz__photo'), el = E('div', 'bx-watch'), step = E('div', 'bx-step'); root.style.setProperty('--bx-face', '50%'); el.setAttribute('role', 'timer'); el.setAttribute('aria-label', '한 문제에 10초'); root.querySelector('.cine-pov-quiz__question').setAttribute('aria-live', 'polite');
    el.innerHTML = `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#fff"/><circle cx="28" cy="28" r="${R}" stroke="currentColor" stroke-opacity=".16" stroke-width="4"/><circle class="arc" cx="28" cy="28" r="${R}" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray="${LEN}" transform="rotate(-90 28 28)"/></svg><b></b>`; ph.append(step, el);
    const r = run = { list, i: 0, hit: 0, miss: 0, root, el, step }; talk('한 문제에 10초씩이에요'); show(r); };
  const ans0 = A.quizans; A.quizans = d => { if (run) return answer(run, +d.i); stop(); return ans0(d); };

  /* ③ 인물 대화 창: { name, photo, face, lines, choices:[[글, 할 일]], onSkip(닫기 · Esc) } → 닫는 함수 */
  W.boxNpcTalk = o => { let live = true; const end = () => { live = false; D.body.classList.remove('bx-talk'); };
    A.bxTalkPick = d => { if (!live) return; const c = o.choices[+d.i]; end(); P.close(); c && c[1](); };
    const root = P.open({ key: 'npc', title: o.name, src: o.photo, label: o.name, alt: o.name, lines: o.lines, choices: (o.choices || []).map(c => ({ text: c[0], act: 'bxTalkPick' })), onClose: () => { if (!live) return; end(); o.onSkip && o.onSkip(); } });
    root.classList.add('bx-npc'); if (o.face) root.style.setProperty('--bx-face', o.face); D.body.classList.add('bx-talk');
    return () => { if (!live) return; end(); if (P.isOpen('npc')) P.close(); }; };
})();
