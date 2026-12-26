/* 공중전화 POV 게임 + 동전(12/26 15:12 서인님): 동전을 넣어야 걸 수 있고, 아무 번호나 돌리면 알 수 없는 프랑스어 안내가 나와 끊게 됨. 로맹 미션과는 따로 돌아감.
   동전 = aic.coin(개수). 초콜릿 자판기 밑 · 매표소 옆 화분 밑 · 공중전화 잔돈 통 가운데 한 곳에 무작위로 하나 떨어져 있고, 주우면 3분 뒤 다른 곳에 다시 생김.
   줍는 화면 = 기존 소품 획득 화면(QA338.item). 소리 자리 = media_slots.json 「공중전화」(관리자에서 교체) */
(() => {
  const W = window, D = document, T = THREE, NM = '20상팀 동전', num = () => Math.max(0, +localStorage.getItem('aic.coin') || 0), put = n => { try { localStorage.setItem('aic.coin', String(Math.max(0, n))); } catch (e) {} draw(); };
  const REST = 180000, IDS = ['vend', 'plant', 'phone'], pick = no => { const L = IDS.filter(i => i !== no); return L[Math.random() * L.length | 0]; };
  const spot = () => { let s = null; try { s = JSON.parse(localStorage.getItem('aic.coinspot')); } catch (e) {} if (!s || !IDS.includes(s.id)) { s = { id: pick(), at: 0 }; keep(s); } return s; }, keep = s => { try { localStorage.setItem('aic.coinspot', JSON.stringify(s)); } catch (e) {} };

  /* ── 동전 모양 ── */
  const face = t => { const c = D.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.translate(128, 128); g.fillStyle = '#d9b866'; g.beginPath(); g.arc(0, 0, 128, 0, 7); g.fill(); g.strokeStyle = '#a5823a'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 116, 0, 7); g.stroke(); g.fillStyle = '#7d5f25'; g.textAlign = 'center'; if (t) { g.font = '700 92px Georgia,serif'; g.fillText('20', 0, 16); g.font = '600 27px Georgia,serif'; g.fillText('CENTIMES', 0, 54); g.font = '600 24px Georgia,serif'; g.fillText('1965', 0, 90); } else for (let i = 0; i < 14; i++) { g.save(); g.rotate(i * Math.PI / 7); g.beginPath(); g.ellipse(0, -66, 9, 28, 0, 0, 7); g.fill(); g.restore(); } const x = new T.CanvasTexture(c); x.center.set(.5, .5); x.rotation = Math.PI / 2; return x; };
  const coin = (r = .055, sRGB) => { const g = new T.Group(), a = face(1), b = face(0); if (sRGB) a.encoding = b.encoding = T.sRGBEncoding; const m = map => new T.MeshPhongMaterial({ color: map ? 0xb9b0a0 : 0x9c7d3a, map: map || null, shininess: 60, specular: 0x4a4028, emissive: 0x120d06 }), o = new T.Mesh(new T.CylinderGeometry(r, r, r * .16, 40), [m(), m(a), m(b)]); o.rotation.x = Math.PI / 2; g.add(o); return g; };
  const reg = setInterval(() => { if (!W.QA336 || !QA336.B) return; clearInterval(reg); QA336.B[NM] = () => coin(.62); }, 300);

  /* ── 줍기 ── */
  const got = (n = 1) => { put(num() + n); const s = spot(); keep({ id: pick(s.id), at: Date.now() + REST }); let src = ''; try { src = QA336.img(NM); } catch (e) {} const mission = W.boxRomain && boxRomain.st() === 'coin';
    QA338.item(src, '동전을 주웠어요.', { nm: NM }, () => { toast('동전을 주머니에 넣었어요 · ' + num() + '개'); return false; }, null, mission ? '로맹에게 건네거나 살롱의 공중전화에 넣을 수 있어요.' : '살롱의 공중전화에 넣을 수 있어요.'); };
  /* 지금 이 자리에 있는지. 로맹이 부탁한 동안(동전이 없을 때)에는 어느 곳이든 나옴 */
  const at = id => { const s = spot(); if (W.boxRomain && boxRomain.st() === 'coin' && !num()) return 'yes'; return Date.now() < s.at ? 'rest' : s.id === id ? 'yes' : 'no'; };
  const none = id => toast(at(id) === 'rest' ? '지금은 떨어진 동전이 없어요. 조금 뒤에 다시 찾아보세요' : '여기에는 동전이 없어요');

  /* ── 소리: 관리자에서 바꾼 파일이 있으면 그것, 없으면 아래 기본 소리 ── */
  let AC = null; const quiet = () => typeof CinemaAudio !== 'undefined' && CinemaAudio.muted, ctx = () => { if (!AC) { const C = W.AudioContext || W.webkitAudioContext; if (C) AC = new C(); } if (AC && AC.state === 'suspended') AC.resume().catch(() => {}); return AC; };
  const beep = (f, t, d, v = .06, type = 'sine') => { const c = ctx(); if (!c || quiet()) return; const o = c.createOscillator(), g = c.createGain(), s = c.currentTime + t; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .008); g.gain.setValueAtTime(v, s + Math.max(.01, d - .02)); g.gain.linearRampToValueAtTime(0, s + d); o.connect(g); g.connect(c.destination); o.start(s); o.stop(s + d + .02); return o; };
  const tick = (t, f = 2200, v = .16, d = .025) => { const c = ctx(); if (!c || quiet()) return; const n = c.createBuffer(1, c.sampleRate * d | 0, c.sampleRate), a = n.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / a.length, 3); const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = n; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 1.4; g.gain.value = v * 3; s.connect(b); b.connect(g); g.connect(c.destination); s.start(c.currentTime + t); };
  const SYN = { lift() { tick(0, 900, .3, .05); tick(.09, 1600, .16); }, hang() { tick(0, 600, .4, .07); tick(.07, 1300, .2, .04); }, coin() { [2900, 3700, 2500, 3300].forEach((f, i) => { tick(i * .11, f, .12, .03); beep(f, i * .11, .12, .035, 'triangle'); }); tick(.55, 700, .3, .06); }, dial(n = 5) { for (let i = 0; i < n; i++) tick(.34 + n * .07 + i * .075, 1900, .13); tick(0, 1000, .1); } };
  const one = (k, ...a) => { if (!(W.boxSfx && boxSfx('phone_' + k))) SYN[k](...a); };
  /* 이어지는 소리(신호음 · 통화 중 · 안내) */
  let loop = null; const stop = () => { if (loop) { const l = loop; loop = null; l(); } };
  const tone = () => { stop(); if (boxMedia.has('phone_tone')) { const h = boxMedia.play('phone_tone', { loop: 1 }); loop = () => h.end(); return; } let o = beep(440, 0, 30, .035); loop = () => { try { o && o.stop(); } catch (e) {} }; };
  const busy = () => { stop(); if (boxMedia.has('phone_busy')) { const h = boxMedia.play('phone_busy', { loop: 1 }); loop = () => h.end(); return; } const go = () => beep(440, 0, .5, .05); go(); const t = setInterval(go, 1000); loop = () => clearInterval(t); };
  const voice = end => { stop(); if (boxMedia.has('phone_voice')) { const h = boxMedia.play('phone_voice', { end }); loop = () => h.end(); return; } const a = new Audio('models/sfx/phone_voice.mp3'); let off = false, tm = 0; a.volume = .9; a.muted = !!quiet(); const done = () => { if (off) return; off = true; clearTimeout(tm); end(); }; a.onended = done; const slow = () => { tm = setTimeout(done, 12000); }; a.onerror = slow; a.play().catch(slow); loop = () => { off = true; clearTimeout(tm); a.pause(); }; };
  if (W.boxMedia) boxMedia.syn.phone = k => { if (k === 'tone' || k === 'busy') { (k === 'tone' ? tone : busy)(); setTimeout(stop, 2600); } else if (k === 'voice') voice(() => {}); else if (SYN[k]) one(k); };

  /* ── 전화기 ── */
  let on = false, lifted = false, paid = false, n = 0, talk = 0 /* 1 안내 중 · 2 끊김 신호 */, tm = 0, msg = null, bar = null, put_ = null, hang = null, drop = null;
  D.head.insertAdjacentHTML('beforeend', '<style>#bxPhone{position:fixed;left:50%;bottom:calc(max(12px,env(safe-area-inset-bottom)) + var(--cine-hud-height,68px) + 14px);transform:translateX(-50%);z-index:4;display:grid;justify-items:center;gap:10px;width:max-content;max-width:calc(100vw - 32px)}#bxPhone[hidden]{display:none}#bxPhone p{margin:0;padding:8px 14px;border-radius:12px;background:rgba(30,17,17,.78);color:#f7ecdc;font:var(--type-weight-regular) var(--type-size-13)/20px var(--type-family-ui);text-align:center;word-break:keep-all}#bxPhone div{display:flex;gap:8px}body.phoneview .pbx,body.phoneview #ctxbar,body.phoneview #bxMap{display:none!important}</style>');
  const btn = (t, f) => { const b = D.createElement('button'); b.type = 'button'; b.className = 'cine-hud-action'; b.dataset.style = 'liquid'; b.dataset.size = 'medium'; b.textContent = t; b.onclick = e => { e.stopPropagation(); f(); }; return b; };
  function draw() { if (!bar) return; bar.hidden = !on; if (!on) return; const k = num(); put_.textContent = paid ? '동전을 넣었어요' : '동전 넣기 · ' + k + '개'; put_.disabled = paid || !k || talk > 0; put_.style.opacity = put_.disabled ? '.5' : ''; put_.dataset.style = !paid && k ? 'emphasis' : 'liquid'; hang.textContent = lifted ? '수화기 내려놓기' : '수화기 들기'; hang.dataset.style = talk || paid && !lifted ? 'emphasis' : 'liquid';
    msg.textContent = talk === 1 ? '알 수 없는 프랑스어 안내가 나와요. 수화기를 내려놓으세요.' : talk === 2 ? '전화가 끊겼어요. 수화기를 내려놓으세요.' : paid ? !lifted ? '수화기를 들어 보세요.' : n ? '전화를 거는 중이에요.' : '신호음이 들려요. 다이얼을 돌려 보세요.' : k ? '동전을 넣으면 전화를 걸 수 있어요.' : '동전이 없어서 걸 수 없어요. 로비 어딘가에 떨어져 있을지도 몰라요.'; }
  const make = () => { bar = D.createElement('div'); bar.id = 'bxPhone'; bar.hidden = true; msg = D.createElement('p'); msg.setAttribute('role', 'status'); const r = D.createElement('div'); put_ = btn('', insert); hang = btn('', () => phoneBooth.handset()); r.append(put_, hang, btn('나가기', () => phoneBooth.leave())); bar.append(msg, r); ['pointerdown', 'pointerup'].forEach(t => bar.addEventListener(t, e => e.stopPropagation())); D.body.append(bar); };
  const SLOT = [-.05, 1.461, .214], TRAY = [-.045, 1.165, .2];
  /* 동전이 홈으로 들어감 / 잔돈 통으로 떨어짐 */
  const fly = (from, to, ms, turn) => { const root = phoneBooth.root(); if (!root) return; if (drop) drop(); const g = coin(.0145, true); g.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { m.toneMapped = false; }); }); root.add(g); const t0 = performance.now(); let go = true; drop = () => { go = false; root.remove(g); drop = null; }; (function f() { if (!go) return; const k = Math.min(1, (performance.now() - t0) / ms), e = k * k * (3 - 2 * k); g.position.set(...from.map((v, i) => v + (to[i] - v) * e)); g.rotation.set(0, turn ? Math.PI : Math.PI + (1 - e) * 5, 0); g.scale.y = turn ? 1 : 1 - .82 * Math.max(0, (k - .55) / .45); if (k < 1) requestAnimationFrame(f); else setTimeout(() => drop && drop(), turn ? 700 : 60); })(); };
  function insert() { if (!on || paid || talk) return; if (!num()) { toast('동전이 없어요. 로비에서 먼저 찾아보세요'); return; } put(num() - 1); paid = true; one('coin'); fly([-.05, 1.40, .06], SLOT, 620); setTimeout(() => { if (on && paid && lifted && !n && !talk) tone(); }, 750); draw(); }
  const back = () => { paid = false; put(num() + 1); one('coin'); fly([-.045, 1.2, .2], TRAY, 260, 1); };
  addEventListener('phonebooth', e => { const d = e.detail, t = d.type; if (!bar) make();
    if (t === 'open') { on = true; lifted = paid = false; n = talk = 0; }
    else if (t === 'lift') { lifted = true; one('lift'); if (paid) tone(); }
    else if (t === 'hang') { lifted = false; clearTimeout(tm); stop(); one('hang'); if (talk || n) { paid = false; } else if (paid) { back(); toast('동전이 돌아왔어요'); } n = talk = 0; }
    else if (t === 'spin') { clearTimeout(tm); if (!talk) { if (lifted && paid) stop(); one('dial', 5); } }
    else if (t === 'dial') { if (lifted && paid && !talk) { n++; clearTimeout(tm); tm = setTimeout(() => { if (!on || !lifted || talk) return; talk = 1; draw(); voice(() => { if (talk === 1 && lifted) { talk = 2; busy(); draw(); } }); }, n >= 8 ? 500 : 2200); } }
    else if (t === 'slot') insert();
    else if (t === 'tray') { if (at('phone') === 'yes') got(); else none('phone'); }
    else if (t === 'close') { clearTimeout(tm); stop(); if (paid && !n && !talk) back(); paid = false; n = talk = 0; on = false; }
    draw(); });
  W.boxCoin = { num, add: k => put(num() + k), at, got, none, coin, NM, state: () => ({ on, lifted, paid, n, talk, coins: num(), spot: spot() }) };
})();
