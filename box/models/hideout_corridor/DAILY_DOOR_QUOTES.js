/*!
 * DAILY_DOOR_QUOTES.js
 * 씨네 랑데부 · 아지트 비밀문 「공중전화식 클로즈업」 — 매일 바뀌는 누벨바그 명대사·선언문 30선
 * ─────────────────────────────────────────────────────────────────────────────
 * · 30개 모두 프랑스어 원문과 출처(작품·글·연도)를 확인한 실제 문장입니다. (지어낸 인용구 없음)
 *   자세한 출처·검증 링크는 같은 폴더의 DAILY_DOOR_QUOTES.md 요약 표 참고.
 * · 하루 1개씩 순환합니다. 기준은 한국 시간(Asia/Seoul, UTC+9) 달력 날짜라
 *   같은 날에는 누가 어느 기기에서 눌러도 같은 문장이 나옵니다. (30일 주기)
 * · 2026-12-24(KST) = 1번(Astruc, 카메라-스틸로) … 30일 뒤 2027-01-22(KST) = 30번(Le Samouraï)
 *
 * ── 공중전화식 클로즈업 UI에 바로 붙이는 5줄 복붙 예시 ──────────────────────────
 *   // 0) 페이지에 <script src="DAILY_DOOR_QUOTES.js"></script> 를 먼저 불러 둔다.
 *   const q = window.getDailyDoorQuote();                 // 오늘(KST)의 문장 1개
 *   quoteFrEl.textContent  = q.fr;                        // 프랑스어 원문
 *   quoteKoEl.textContent  = q.ko;                        // 한국어 번역
 *   quoteSrcEl.textContent = '— ' + q.source;             // 출처 (감독·작품·연도)
 *   quoteCardEl.dataset.type = q.type;                    // 'manifesto' | 'dialogue' (카드 스타일 분기용)
 * ─────────────────────────────────────────────────────────────────────────────
 * API
 *   window.DAILY_DOOR_QUOTES / module.exports.DAILY_DOOR_QUOTES — 30개 배열
 *   window.getDailyDoorQuote(date = new Date())  → 오늘의 문장 객체 { id, type, fr, ko, source }
 *   window.getDailyDoorQuoteIndex(date)          → 오늘의 인덱스 (0~29, 미리보기·디버그용)
 *   window.getKstDateKey(date)                   → 'YYYY-MM-DD' (Asia/Seoul 기준 날짜 키)
 *   Node: const { DAILY_DOOR_QUOTES, getDailyDoorQuote } = require('./DAILY_DOOR_QUOTES.js');
 */
(function () {
  'use strict';

  var DAILY_DOOR_QUOTES = [
    {
      id: 1,
      type: 'manifesto',
      fr: "Le cinéma est en train tout simplement de devenir un moyen d'expression, ce qu'ont été tous les autres arts avant lui, ce qu'ont été en particulier la peinture et le roman… C'est pourquoi j'appelle ce nouvel âge du cinéma celui de la Caméra-stylo.",
      ko: "영화는 이제 막 하나의 표현 수단이 되어 가고 있다. … 그래서 나는 영화의 이 새로운 시대를 ‘카메라-스틸로’의 시대라 부른다.",
      source: "Alexandre Astruc, « Naissance d'une nouvelle avant-garde : la caméra-stylo » (L'Écran français, 1948)"
    },
    {
      id: 2,
      type: 'dialogue',
      fr: "Quand on parlait, je parlais de moi, et toi de toi. Alors que tu aurais dû parler de moi, et moi de toi.",
      ko: "우리가 이야기할 때 나는 내 얘기만, 너는 네 얘기만 했지. 정작 너는 나에 대해, 나는 너에 대해 말했어야 했는데.",
      source: "Jean-Luc Godard, À bout de souffle (1960)"
    },
    {
      id: 3,
      type: 'dialogue',
      fr: "Des fois je leur dirais des choses qui seraient la vérité, ils me croiraient pas, alors je préfère dire des mensonges.",
      ko: "가끔은 사실인 걸 말해도 부모님은 날 믿지 않아. 그래서 차라리 거짓말을 하는 편이 낫더라.",
      source: "François Truffaut, Les Quatre Cents Coups (1959)"
    },
    {
      id: 4,
      type: 'manifesto',
      fr: "La photographie ne crée pas, comme l'art, de l'éternité, elle embaume le temps, elle le soustrait seulement à sa propre corruption.",
      ko: "사진은 예술처럼 영원을 창조하지 않는다. 사진은 시간을 방부 처리할 뿐, 시간을 그 부패로부터 잠시 떼어 놓을 뿐이다.",
      source: "André Bazin, « Ontologie de l'image photographique » (1945)"
    },
    {
      id: 5,
      type: 'dialogue',
      fr: "Moi, je crois qu'on est toujours responsable de ce qu'on fait. Je lève la main : je suis responsable. Je tourne la tête à droite : je suis responsable. Je suis malheureuse : je suis responsable. Je fume une cigarette : je suis responsable. Je ferme les yeux : je suis responsable. J'oublie que je suis responsable, mais je le suis.",
      ko: "난 사람은 언제나 자기가 하는 일에 책임이 있다고 믿어. 손을 들면, 나는 책임이 있어. 고개를 오른쪽으로 돌리면, 나는 책임이 있어. 나는 불행해, 나는 책임이 있어. 담배를 피워, 나는 책임이 있어. 눈을 감아, 나는 책임이 있어. 내가 책임이 있다는 걸 잊어도, 나는 책임이 있어.",
      source: "Jean-Luc Godard, Vivre sa vie (1962)"
    },
    {
      id: 6,
      type: 'dialogue',
      fr: "Même les grands sentiments sont farcis de petites vanités. Et les grands esprits de sottises.",
      ko: "위대한 감정일수록 사소한 허영으로 가득 차 있다. 위대한 정신일수록 어리석음으로 가득 차 있고.",
      source: "Agnès Varda, Cléo de 5 à 7 (1962)"
    },
    {
      id: 7,
      type: 'dialogue',
      fr: "Tu m'as dit “Je t'aime”, je t'ai dit “Attends”. J'allais dire “Prends-moi”, tu m'as dit “Va-t'en”.",
      ko: "너는 내게 “사랑해”라고 했고, 나는 “기다려”라고 했어. 내가 “나를 데려가”라고 말하려는데, 너는 “저리 가”라고 했지.",
      source: "François Truffaut, Jules et Jim (1962)"
    },
    {
      id: 8,
      type: 'dialogue',
      fr: "Tu me tues, tu me fais du bien.",
      ko: "당신은 나를 죽인다. 그리고 나를 좋게 한다.",
      source: "Alain Resnais, Hiroshima mon amour (1959) — scénario de Marguerite Duras"
    },
    {
      id: 9,
      type: 'dialogue',
      fr: "Quand on choisit, on ne sait pas, sinon c'est pas un choix. Il y a toujours un risque.",
      ko: "선택할 때는 모르는 거야. 알면 그건 선택이 아니지. 언제나 위험은 있어.",
      source: "Éric Rohmer, Conte d'hiver (1992)"
    },
    {
      id: 10,
      type: 'dialogue',
      fr: "Je t'aime totalement, tendrement, tragiquement.",
      ko: "나는 너를 전적으로, 다정하게, 비극적으로 사랑해.",
      source: "Jean-Luc Godard, Le Mépris (1963)"
    },
    {
      id: 11,
      type: 'dialogue',
      fr: "On ne meurt d'amour qu'au cinéma.",
      ko: "사랑 때문에 죽는 건 영화 속에서뿐이다.",
      source: "Jacques Demy, Les Parapluies de Cherbourg (1964)"
    },
    {
      id: 12,
      type: 'manifesto',
      fr: "Quand l'essentiel d'un événement est dépendant d'une présence simultanée de deux ou plusieurs facteurs de l'action, le montage est interdit.",
      ko: "사건의 본질이 둘 이상의 요소가 동시에 존재하는 데 달려 있다면, 몽타주는 금지된다.",
      source: "André Bazin, « Montage interdit » (Cahiers du cinéma, 1956)"
    },
    {
      id: 13,
      type: 'dialogue',
      fr: "Les films sont plus harmonieux que la vie, Alphonse. Il n'y a pas d'embouteillages dans les films, il n'y a pas de temps mort. Les films avancent comme des trains, tu comprends ? Comme des trains dans la nuit.",
      ko: "영화는 삶보다 조화롭단다, 알퐁스. 영화에는 교통 체증도, 빈틈도 없어. 영화는 기차처럼 달려가, 알겠니? 밤 속을 달리는 기차처럼.",
      source: "François Truffaut, La Nuit américaine (1973)"
    },
    {
      id: 14,
      type: 'manifesto',
      fr: "Si on ouvrait des gens, on trouverait des paysages. Si on m'ouvrait moi, on trouverait des plages.",
      ko: "사람을 열어 보면 풍경이 나온다. 내 안을 열어 보면, 바닷가가 나온다.",
      source: "Agnès Varda, Les Plages d'Agnès (2008)"
    },
    {
      id: 15,
      type: 'dialogue',
      fr: "Une minute de silence, ça peut durer très longtemps. Une vraie minute de silence dure une éternité.",
      ko: "1분간의 묵념은 아주 길어질 수도 있어. 진짜 1분의 침묵은 영원처럼 길어.",
      source: "Jean-Luc Godard, Bande à part (1964)"
    },
    {
      id: 16,
      type: 'dialogue',
      fr: "À quoi reconnaît-on que l'on est amoureux ? C'est très simple. On est amoureux quand on commence à agir contre son intérêt.",
      ko: "사랑에 빠졌는지는 어떻게 알까? 아주 간단하다. 자기 이익에 반하는 짓을 하기 시작하면, 그때 사랑에 빠진 것이다.",
      source: "François Truffaut, L'Amour en fuite (1979)"
    },
    {
      id: 17,
      type: 'dialogue',
      fr: "C'est étrange, le soleil et la mort voyagent ensemble.",
      ko: "이상하지. 태양과 죽음은 늘 함께 다닌다.",
      source: "Jacques Demy, Les Parapluies de Cherbourg (1964)"
    },
    {
      id: 18,
      type: 'manifesto',
      fr: "Dans L'Année dernière à Marienbad, c'est “l'année dernière” qui compte, pas “Marienbad”. Je n'y ai jamais été, et pas une image du film n'y a été tournée. C'est un leurre. Le film est construit sur l'incertitude, sur des sensations.",
      ko: "〈지난해 마리엔바드에서〉에서 중요한 건 ‘마리엔바드’가 아니라 ‘지난해’다. 나는 그곳에 가 본 적도 없고, 그곳에서 찍은 장면도 단 한 컷도 없다. 그건 하나의 미끼다. 이 영화는 불확실성 위에, 감각 위에 세워져 있다.",
      source: "Alain Resnais, entretien avec Antoine de Baecque (Libération, 2004)"
    },
    {
      id: 19,
      type: 'dialogue',
      fr: "— Pourquoi t'as l'air triste ? — Parce que tu me parles avec des mots et moi, je te regarde avec des sentiments.",
      ko: "— 왜 슬퍼 보여? — 너는 말로 나에게 말하잖아. 나는 감정으로 너를 바라보고 있고.",
      source: "Jean-Luc Godard, Pierrot le fou (1965)"
    },
    {
      id: 20,
      type: 'dialogue',
      fr: "Ce papier est ta peau, cette encre est mon sang. J'appuie fort pour qu'il entre.",
      ko: "이 종이는 네 살갗이고, 이 잉크는 내 피다. 스며들도록 세게 눌러 쓴다.",
      source: "François Truffaut, Jules et Jim (1962)"
    },
    {
      id: 21,
      type: 'dialogue',
      fr: "Sincèrement, je crois que je sers mieux la cause de l'humanité en paressant qu'en travaillant. C'est vrai, il faut avoir le courage de ne pas travailler.",
      ko: "솔직히 나는 일하는 것보다 빈둥거리며 인류라는 대의에 더 이바지한다고 믿는다. 정말이야, 일하지 않는 데도 용기가 필요하다.",
      source: "Éric Rohmer, La Collectionneuse (1967)"
    },
    {
      id: 22,
      type: 'dialogue',
      fr: "La vie est peut-être triste, mais elle est toujours belle, parce que je me sens libre.",
      ko: "인생은 어쩌면 슬프지만, 언제나 아름다워. 내가 자유롭다고 느끼니까.",
      source: "Jean-Luc Godard, Pierrot le fou (1965)"
    },
    {
      id: 23,
      type: 'dialogue',
      fr: "— C'est une perle et un crapaud. — Vous et moi.",
      ko: "— 진주와 두꺼비예요. — 당신과 나네요.",
      source: "Agnès Varda, Cléo de 5 à 7 (1962)"
    },
    {
      id: 24,
      type: 'manifesto',
      fr: "L'homme qui décide, à ce moment-là, de faire un travelling avant pour recadrer le cadavre en contre-plongée, en prenant soin d'inscrire exactement la main levée dans un angle de son cadrage final, cet homme n'a droit qu'au plus profond mépris.",
      ko: "그 순간 시체를 앙각으로 다시 담으려고 카메라를 앞으로 밀기로 결정하고, 마지막 화면 구석에 들린 손까지 정확히 끼워 넣은 그 남자에게 어울리는 것은, 가장 깊은 경멸뿐이다.",
      source: "Jacques Rivette, « De l'abjection » (Cahiers du cinéma, 1961) — à propos de Kapò"
    },
    {
      id: 25,
      type: 'dialogue',
      fr: "La vie est faite de morceaux qui ne se joignent pas.",
      ko: "인생은 서로 이어지지 않는 조각들로 이루어져 있다.",
      source: "François Truffaut, Les Deux Anglaises et le Continent (1971)"
    },
    {
      id: 26,
      type: 'dialogue',
      fr: "Mais je ne pourrai jamais vivre sans toi, je ne pourrai pas, je pars pas, j'en mourrai.",
      ko: "하지만 너 없이 살 수는 없어. 못 살아, 안 떠나, 나 죽어 버릴 거야.",
      source: "Jacques Demy, Les Parapluies de Cherbourg (1964)"
    },
    {
      id: 27,
      type: 'dialogue',
      fr: "Tu n'as rien vu à Hiroshima. Rien.",
      ko: "당신은 히로시마에서 아무것도 보지 못했다. 아무것도.",
      source: "Alain Resnais, Hiroshima mon amour (1959) — scénario de Marguerite Duras"
    },
    {
      id: 28,
      type: 'manifesto',
      fr: "Je cherche surtout à ne pas emmerder le spectateur.",
      ko: "무엇보다 관객을 지루하게 만들지 않으려고 한다.",
      source: "Claude Chabrol, entretien à L'Express (2007)"
    },
    {
      id: 29,
      type: 'manifesto',
      fr: "Le cinéma, c'est l'enfance de l'art.",
      ko: "영화는 예술의 유년기다.",
      source: "Jean-Luc Godard, Jean-Luc Godard par Jean-Luc Godard (1998)"
    },
    {
      id: 30,
      type: 'manifesto',
      fr: "Il n'y a pas de plus profonde solitude que celle du samouraï. Si ce n'est celle d'un tigre dans la jungle... Peut-être...",
      ko: "사무라이의 고독보다 더 깊은 고독은 없다. 정글 속 호랑이의 고독이 아니라면…… 어쩌면.",
      source: "Jean-Pierre Melville, Le Samouraï (1967)"
    }
  ];

  var MS_PER_DAY = 86400000;
  var KST_OFFSET_MS = 9 * 60 * 60 * 1000; // Asia/Seoul (UTC+9, 서머타임 없음)
  // 2026-12-24(KST)에 id 1이 나오도록 맞춘 기준일
  var ANCHOR_DAY = Math.floor(Date.UTC(2026, 11, 24) / MS_PER_DAY);

  function toDate(value) {
    if (value instanceof Date) return new Date(value.getTime());
    if (value === undefined || value === null) return new Date();
    return new Date(value);
  }

  /** date(기본: 지금)가 속한 Asia/Seoul 달력 날짜 키 'YYYY-MM-DD' */
  function getKstDateKey(date) {
    var d = toDate(date);
    if (isNaN(d.getTime())) d = new Date();
    var kst = new Date(d.getTime() + KST_OFFSET_MS);
    var y = kst.getUTCFullYear();
    var m = String(kst.getUTCMonth() + 1).padStart(2, '0');
    var day = String(kst.getUTCDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function dayNumberFromKey(key) {
    var p = key.split('-');
    return Math.floor(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])) / MS_PER_DAY);
  }

  /** 오늘의 문장 인덱스(0~29). 같은 KST 날짜 → 항상 같은 값. */
  function getDailyDoorQuoteIndex(date) {
    var dayNum = dayNumberFromKey(getKstDateKey(date));
    var len = DAILY_DOOR_QUOTES.length;
    return ((dayNum - ANCHOR_DAY) % len + len) % len;
  }

  /**
   * 해당 날짜(기본: 지금)의 한국 시간 날짜 기준 '오늘의 비밀문 명대사' 1개를 돌려준다.
   * @param {Date|string|number} [date] 생략하면 현재 시각
   * @returns {{id:number, type:'manifesto'|'dialogue', fr:string, ko:string, source:string}}
   */
  function getDailyDoorQuote(date) {
    return DAILY_DOOR_QUOTES[getDailyDoorQuoteIndex(date)];
  }

  var api = {
    DAILY_DOOR_QUOTES: DAILY_DOOR_QUOTES,
    getDailyDoorQuote: getDailyDoorQuote,
    getDailyDoorQuoteIndex: getDailyDoorQuoteIndex,
    getKstDateKey: getKstDateKey
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.DAILY_DOOR_QUOTES = DAILY_DOOR_QUOTES;
    window.getDailyDoorQuote = getDailyDoorQuote;
    window.getDailyDoorQuoteIndex = getDailyDoorQuoteIndex;
    window.getKstDateKey = getKstDateKey;
  }
})();
