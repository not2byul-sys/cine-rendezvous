/*
 * CINÉ RENDEZ-VOUS (b03b843) — 1965 레트로 5색 상영 티켓 완전판 (단독 실행 / 무의존성)
 * - 외부 이미지 파일 불필요 (빈티지 코튼지 질감 256×256 타일 내장)
 * - 네 귀퉁이 점 제거 · 깔끔한 아르데코 이중 곡선 테두리
 * - 좌우 세로 숫자 축소 (일련번호 / 1965.MM.DD 자동 날짜 반영)
 * - 상영관(1~5관)별 서로 다른 5색 레트로 종이·잉크 테마
 * - 기존 API.buyTicket() 반환 객체(tk) 그대로 전달하면 즉시 렌더링
 */

(function (global) {
  const PAPER_TEXTURE_URI = 'data:image/jpeg;base64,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';

  const RETRO_TICKET_THEMES = {
    1: { name: '로즈 더스트', paper: '#EAC2B3', ink: '#3C1D1A', salle: 'SALLE 01' },
    2: { name: '세이지 민트', paper: '#C5D8CB', ink: '#1F352B', salle: 'SALLE 02' },
    3: { name: '빈티지 크림', paper: '#EFE4CE', ink: '#3A2B1F', salle: 'SALLE 03' },
    4: { name: '앤티크 머스터드', paper: '#E6CB88', ink: '#3B2814', salle: 'SALLE 04' },
    5: { name: '프렌치 슬레이트 블루', paper: '#BDD0DD', ink: '#1B2D3E', salle: 'SALLE 05' },
  };

  function formatDate1965(tk) {
    if (tk && tk.month && tk.day) {
      return '1965.' + String(tk.month).padStart(2, '0') + '.' + String(tk.day).padStart(2, '0');
    }
    const d = tk && tk.purchasedAt ? new Date(tk.purchasedAt) : new Date();
    return '1965.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0');
  }

  function formatSerial(tk) {
    const raw = (tk && (tk.memNo || tk.no)) || '89257364';
    return String(raw).padStart(8, '0').slice(0, 8);
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const TICKET_OUTLINE = [
    'M 34 10 H 486 A 24 24 0 0 0 510 34',
    'L 510 46 l -8 8 l 8 8 l -8 8 l 8 8 l -8 8 l 8 8 l -8 8 l 8 8 l -8 8 l 8 8 l -8 8 l 8 8 l -8 8 l 8 8 l -8 8 l 8 8 l -8 8 l 8 8 l -8 8 l 8 8 L 510 226',
    'A 24 24 0 0 0 486 250 H 34',
    'A 24 24 0 0 0 10 226',
    'L 10 214 l 8 -8 l -8 -8 l 8 -8 l -8 -8 l 8 -8 l -8 -8 l 8 -8 l -8 -8 l 8 -8 l -8 -8 l 8 -8 l -8 -8 l 8 -8 l -8 -8 l 8 -8 l -8 -8 l 8 -8 l -8 -8 l 8 -8 l -8 -8 L 10 34',
    'A 24 24 0 0 0 34 10 Z',
  ].join(' ');

  function renderSVG(tk, opts) {
    opts = opts || {};
    const hallId = (tk && Number(tk.hall)) || 1;
    const theme = RETRO_TICKET_THEMES[hallId] || RETRO_TICKET_THEMES[1];
    const serial = formatSerial(tk);
    const date1965 = formatDate1965(tk);
    const title = esc((tk && tk.title) || '상영작');
    const salle = (tk && tk.salle) || theme.salle;
    const punched = !!(tk && tk.punched);
    const px = (tk && tk.punch && typeof tk.punch.x === 'number') ? tk.punch.x : 396;
    const py = (tk && tk.punch && typeof tk.punch.y === 'number') ? tk.punch.y : 78;
    const grainOpacity = typeof opts.grainOpacity === 'number' ? opts.grainOpacity : 0.42;
    const uid = hallId + '_' + serial + '_' + Math.random().toString(36).slice(2, 6);

    return `
<svg viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title} ${salle} 티켓" style="width:100%;max-width:460px;height:auto;display:block;font-family:'Noto Serif KR','AppleMyungjo',Georgia,serif;">
  <defs>
    <pattern id="pg_${uid}" width="256" height="256" patternUnits="userSpaceOnUse">
      <image href="${PAPER_TEXTURE_URI}" width="256" height="256" opacity="${grainOpacity}"/>
    </pattern>
    <mask id="pm_${uid}">
      <rect width="520" height="260" fill="white"/>
      ${punched ? `<circle cx="${px}" cy="${py}" r="14.5" fill="black"/>` : ''}
    </mask>
  </defs>

  <g mask="url(#pm_${uid})">
    <path d="${TICKET_OUTLINE}" fill="${theme.paper}"/>
    <path d="${TICKET_OUTLINE}" fill="url(#pg_${uid})" style="mix-blend-mode:multiply;"/>

    <!-- 외곽 단선 & 좌우 스텁 구분선 -->
    <rect x="44" y="30" width="432" height="200" fill="none" stroke="${theme.ink}" stroke-width="1.35" opacity="0.82"/>
    <line x1="94" y1="30" x2="94" y2="230" stroke="${theme.ink}" stroke-width="1.15" opacity="0.8"/>
    <line x1="426" y1="30" x2="426" y2="230" stroke="${theme.ink}" stroke-width="1.15" opacity="0.8"/>

    <!-- 깔끔한 내부 이중 곡선 프레임 (네 귀퉁이 점 없음) -->
    <path d="M 114 38 H 406 A 14 14 0 0 0 418 50 V 210 A 14 14 0 0 0 406 222 H 114 A 14 14 0 0 0 102 210 V 50 A 14 14 0 0 0 114 38 Z"
          fill="none" stroke="${theme.ink}" stroke-width="1.1" opacity="0.8"/>

    <!-- 좌측 일련번호 (작고 단정하게) -->
    <text x="69" y="130" fill="${theme.ink}" opacity="0.78"
          font-family="'Courier New',Georgia,serif" font-size="13" font-weight="500" letter-spacing="2.2"
          text-anchor="middle" dominant-baseline="central" transform="rotate(-90 69 130)">${serial}</text>

    <!-- 우측 날짜 (1965.MM.DD 자동 표시) -->
    <text x="451" y="130" fill="${theme.ink}" opacity="0.78"
          font-family="'Courier New',Georgia,serif" font-size="13" font-weight="500" letter-spacing="1.8"
          text-anchor="middle" dominant-baseline="central" transform="rotate(-90 451 130)">${date1965}</text>

    <!-- 극장명 / 영화 제목 / 상영관 -->
    <text x="260" y="78" fill="${theme.ink}" opacity="0.88" font-family="Georgia,'Times New Roman',serif"
          font-size="12" letter-spacing="2.4" text-anchor="middle">CINÉ RENDEZ-VOUS</text>
    <text x="260" y="134" fill="${theme.ink}" font-size="33" font-weight="700" letter-spacing="1.2"
          text-anchor="middle" dominant-baseline="central">${title}</text>
    <text x="260" y="184" fill="${theme.ink}" opacity="0.85" font-family="Georgia,'Times New Roman',serif"
          font-size="13" letter-spacing="2.6" text-anchor="middle">${salle}</text>
  </g>
</svg>`.trim();
  }

  global.CineTicketRetro1965 = {
    THEMES: RETRO_TICKET_THEMES,
    formatDate1965: formatDate1965,
    renderSVG: renderSVG,
    mount: function (el, tk, opts) {
      const node = typeof el === 'string' ? document.querySelector(el) : el;
      if (node) node.innerHTML = renderSVG(tk, opts);
    },
  };
})(typeof window !== 'undefined' ? window : this);
