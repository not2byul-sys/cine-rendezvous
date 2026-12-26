/* 씨네 랑데부 — 영화 퀴즈 썸네일 맵 (자동 생성, 원본: quiz_thumbs/manifest.json)
 * QUIZ 배열(box/game_parts_1.js 의 const QUIZ) index 0~15 에 1:1 대응합니다.
 * 파일: quiz_<QUIZ index 2자리>_<movie_slug>_01.webp (primary) / _02.webp (alt) — 1280×720 WebP q80 (원본 1600×900 JPEG 경량화, 2026-12-27)
 * 사용 예:
 *   const qi = QUIZ.indexOf(round.q);
 *   const t  = window.QUIZ_THUMBS_MAP[qi];
 *   img.src  = '/qa95_assets/quiz_thumbs/' + t.primary; // 배포 경로에 맞게 ROOT 조정
 *   img.alt  = t.altText;
 * ⚠️ 영화 스틸컷 저작권 자산 — 테스트·검수용. 운영 공개 전 검토·교체 필요. */
(function (root) {
  var DIR = 'qa95_assets/quiz_thumbs/'; // 배포 경로에 맞게 조정 (예: '/qa95_assets/quiz_thumbs/' 또는 '../qa95_assets/quiz_thumbs/')
  var QUIZ_THUMBS_MAP = {
    0: {
      quizId: "quiz_00", index: 0, quizLevel: "high",
      question: "「시민 케인」에서 케인이 마지막으로 남긴 말은?",
      choices: ["로즈버드", "마더", "카사블랑카", "굿바이"],
      answerIndex: 0, answerText: "로즈버드",
      movie: "시민 케인", originalTitle: "Citizen Kane", year: 1941, director: "오슨 웰스",
      primary: "quiz_00_citizen_kane_01.webp", alt: "quiz_00_citizen_kane_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "거대한 저택에서 스노우 글로브를 손에 쥔 케인의 모습", altAltText: "모자와 양복 차림으로 단상 연설을 하는 케인",
      sourceUrl: "https://image.tmdb.org/t/p/original/iDm3ZcS3lrFpsv42PSg006oHlaE.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/ruF3Lmd4A8MHbnEBE6lxPMbsHGL.jpg",
      url: DIR + "quiz_00_citizen_kane_01.webp", urlAlt: DIR + "quiz_00_citizen_kane_02.webp"
    },
    1: {
      quizId: "quiz_01", index: 1, quizLevel: null,
      question: "「카사블랑카」에서 릭이 운영하는 가게는?",
      choices: ["호텔", "카페", "서점", "영화관"],
      answerIndex: 1, answerText: "카페",
      movie: "카사블랑카", originalTitle: "Casablanca", year: 1942, director: "마이클 커티즈",
      primary: "quiz_01_casablanca_01.webp", alt: "quiz_01_casablanca_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "카페 무대의 피아노 앞에 앉은 샘과 손님들", altAltText: "서로 마주 보며 이야기하는 릭과 일사",
      sourceUrl: "https://image.tmdb.org/t/p/original/j65IzG43eBm44ogNiryioRcsba2.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/lddKOCOu6EaQBllJpqxuWOgvpVq.jpg",
      url: DIR + "quiz_01_casablanca_01.webp", urlAlt: DIR + "quiz_01_casablanca_02.webp"
    },
    2: {
      quizId: "quiz_02", index: 2, quizLevel: "medium",
      question: "「로마의 휴일」에서 앤 공주가 기자와 함께 탄 탈것은?",
      choices: ["자전거", "마차", "스쿠터", "보트"],
      answerIndex: 2, answerText: "스쿠터",
      movie: "로마의 휴일", originalTitle: "Roman Holiday", year: 1953, director: "윌리엄 와일러",
      primary: "quiz_02_roman_holiday_01.webp", alt: "quiz_02_roman_holiday_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "오드리 헵번과 그레고리 펙이 함께 베스파를 타는 모습", altAltText: "베스파를 타고 달리는 앤 공주와 조",
      sourceUrl: "https://image.tmdb.org/t/p/original/gzRISGjiDMj4xqYE9ES2KNIXxpo.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/6f50k0bAekjxDvVvGC1SupJSzf4.jpg",
      url: DIR + "quiz_02_roman_holiday_01.webp", urlAlt: DIR + "quiz_02_roman_holiday_02.webp"
    },
    3: {
      quizId: "quiz_03", index: 3, quizLevel: "medium",
      question: "「시네마 천국」에서 토토에게 영화를 가르쳐 준 영사기사의 이름은?",
      choices: ["알프레도", "귀도", "루이지", "마르첼로"],
      answerIndex: 0, answerText: "알프레도",
      movie: "시네마 천국", originalTitle: "Nuovo Cinema Paradiso", year: 1988, director: "주세페 토르나토레",
      primary: "quiz_03_cinema_paradiso_01.webp", alt: "quiz_03_cinema_paradiso_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "필름을 든 알프레도와 웃고 있는 어린 토토", altAltText: "영사기를 사이에 두고 마주 본 알프레도와 토토",
      sourceUrl: "https://image.tmdb.org/t/p/original/zoVeIgKzGJzpdG6Gwnr7iOYfIMU.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/LQbept4Ix8zlv1BtUhwSpOeImb.jpg",
      url: DIR + "quiz_03_cinema_paradiso_01.webp", urlAlt: DIR + "quiz_03_cinema_paradiso_02.webp"
    },
    4: {
      quizId: "quiz_04", index: 4, quizLevel: null,
      question: "「오즈의 마법사」에서 도로시가 집에 돌아가려고 신은 구두의 색은?",
      choices: ["파란색", "은색", "금색", "빨간색"],
      answerIndex: 3, answerText: "빨간색",
      movie: "오즈의 마법사", originalTitle: "The Wizard of Oz", year: 1939, director: "빅터 플레밍",
      primary: "quiz_04_wizard_of_oz_01.webp", alt: "quiz_04_wizard_of_oz_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "반짝이는 빨간 루비 슬리퍼를 신은 도로시의 발", altAltText: "노란 벽돌길을 따라 에메랄드 시티로 향하는 도로시 일행",
      sourceUrl: "https://image.tmdb.org/t/p/original/adTKRJF1MkPS1OkrPCRkU7YpmDd.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/g1OvTd1eF346vmx8qsJnjaiooZ6.jpg",
      url: DIR + "quiz_04_wizard_of_oz_01.webp", urlAlt: DIR + "quiz_04_wizard_of_oz_02.webp"
    },
    5: {
      quizId: "quiz_05", index: 5, quizLevel: "medium",
      question: "「사랑은 비를 타고」에서 진 켈리가 빗속에서 들고 춤추는 것은?",
      choices: ["모자", "우산", "지팡이", "꽃다발"],
      answerIndex: 1, answerText: "우산",
      movie: "사랑은 비를 타고", originalTitle: "Singin' in the Rain", year: 1952, director: "진 켈리·스탠리 도넨",
      primary: "quiz_05_singin_in_the_rain_01.webp", alt: "quiz_05_singin_in_the_rain_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "빗속에서 우산을 들고 가로등에 기댄 진 켈리", altAltText: "빗속에서 빨간 우산을 들고 노래하는 진 켈리",
      sourceUrl: "https://image.tmdb.org/t/p/original/3iB7FvqE8t6wS2Itw0KNsv0zNRE.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/gsB1YMzey9fF746lt9kNkSQU7PE.jpg",
      url: DIR + "quiz_05_singin_in_the_rain_01.webp", urlAlt: DIR + "quiz_05_singin_in_the_rain_02.webp"
    },
    6: {
      quizId: "quiz_06", index: 6, quizLevel: null,
      question: "「티파니에서 아침을」 첫 장면에서 홀리가 아침을 먹는 곳은?",
      choices: ["카페", "공원 벤치", "보석상 쇼윈도 앞", "호텔 방"],
      answerIndex: 2, answerText: "보석상 쇼윈도 앞",
      movie: "티파니에서 아침을", originalTitle: "Breakfast at Tiffany's", year: 1961, director: "블레이크 에드워즈",
      primary: "quiz_06_breakfast_at_tiffanys_01.webp", alt: "quiz_06_breakfast_at_tiffanys_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "선글라스를 쓰고 티파니 쇼윈도를 바라보는 홀리", altAltText: "검은 드레스와 롱 시가 홀더를 든 오드리 헵번",
      sourceUrl: "https://image.tmdb.org/t/p/original/1HMoIkfVHckgXFWrabQS7uXPF3W.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/tSHkvXOYJCIs9JiqokHKX9oomLk.jpg",
      url: DIR + "quiz_06_breakfast_at_tiffanys_01.webp", urlAlt: DIR + "quiz_06_breakfast_at_tiffanys_02.webp"
    },
    7: {
      quizId: "quiz_07", index: 7, quizLevel: "high",
      question: "「현기증」에서 주인공 스카티가 앓는 증상은?",
      choices: ["불면증", "고소공포증", "기억상실", "폐소공포증"],
      answerIndex: 1, answerText: "고소공포증",
      movie: "현기증", originalTitle: "Vertigo", year: 1958, director: "알프레드 히치콕",
      primary: "quiz_07_vertigo_01.webp", alt: "quiz_07_vertigo_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "높은 건물 처마에 매달려 도심을 내려다보는 스카티", altAltText: "품 안에 얼굴을 묻은 매들린을 안고 있는 스카티",
      sourceUrl: "https://image.tmdb.org/t/p/original/t90bhvPYQBNdCCyv16odJrOrMuB.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/97Nv4cIsVaf8nesmpjNW5uWWQY3.jpg",
      url: DIR + "quiz_07_vertigo_01.webp", urlAlt: DIR + "quiz_07_vertigo_02.webp"
    },
    8: {
      quizId: "quiz_08", index: 8, quizLevel: null,
      question: "「졸업」의 마지막 장면에서 벤자민이 일레인을 데리고 나오는 곳은?",
      choices: ["졸업식장", "결혼식장", "공항", "기차역"],
      answerIndex: 1, answerText: "결혼식장",
      movie: "졸업", originalTitle: "The Graduate", year: 1967, director: "마이크 니컬스",
      primary: "quiz_08_the_graduate_01.webp", alt: "quiz_08_the_graduate_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "결혼식장에서 일레인의 손을 잡고 뛰쳐나가는 벤자민", altAltText: "버스 뒷좌석에 나란히 앉은 일레인과 벤자민",
      sourceUrl: "https://image.tmdb.org/t/p/original/kGdE1dJqulzV0PhNziEdznFrZFl.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/27gdDuIQm9Fzi8I4hAA0td6oO6w.jpg",
      url: DIR + "quiz_08_the_graduate_01.webp", urlAlt: DIR + "quiz_08_the_graduate_02.webp"
    },
    9: {
      quizId: "quiz_09", index: 9, quizLevel: "medium",
      question: "「대부」에서 비토 코를레오네가 상대에게 하는 유명한 제안은?",
      choices: ["거절할 수 없는 제안", "마지막 경고", "영원한 우정", "비밀 협상"],
      answerIndex: 0, answerText: "거절할 수 없는 제안",
      movie: "대부", originalTitle: "The Godfather", year: 1972, director: "프랜시스 포드 코폴라",
      primary: "quiz_09_godfather_01.webp", alt: "quiz_09_godfather_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "어두운 집무실에서 손짓하며 말하는 비토 코를레오네", altAltText: "고양이를 무릎에 올려놓고 앉아 있는 비토 코를레오네",
      sourceUrl: "https://image.tmdb.org/t/p/original/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/39rtAdg3yx6IDxRg0ZLXefv0aPY.jpg",
      url: DIR + "quiz_09_godfather_01.webp", urlAlt: DIR + "quiz_09_godfather_02.webp"
    },
    10: {
      quizId: "quiz_10", index: 10, quizLevel: null,
      question: "「택시 드라이버」에서 트래비스가 거울 앞에서 하는 말은?",
      choices: ["You talkin' to me?", "Here's looking at you", "I'll be back", "Follow the money"],
      answerIndex: 0, answerText: "You talkin' to me?",
      movie: "택시 드라이버", originalTitle: "Taxi Driver", year: 1976, director: "마틴 스코세이지",
      primary: "quiz_10_taxi_driver_01.webp", alt: "quiz_10_taxi_driver_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "거울을 보며 권총을 겨누는 트래비스", altAltText: "노란 택시 운전석에서 밖을 바라보는 트래비스",
      sourceUrl: "https://image.tmdb.org/t/p/original/a58oc5qGNazb3QOxEH8eG5S7gjr.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/uy4PLm4ltDpx95HfEkij936ZSI.jpg",
      url: DIR + "quiz_10_taxi_driver_01.webp", urlAlt: DIR + "quiz_10_taxi_driver_02.webp"
    },
    11: {
      quizId: "quiz_11", index: 11, quizLevel: null,
      question: "「백 투 더 퓨처」에서 마티가 타는 타임머신 자동차는?",
      choices: ["머스탱", "들로리언", "캐딜락", "폭스바겐"],
      answerIndex: 1, answerText: "들로리언",
      movie: "백 투 더 퓨처", originalTitle: "Back to the Future", year: 1985, director: "로버트 저메키스",
      primary: "quiz_11_back_to_the_future_01.webp", alt: "quiz_11_back_to_the_future_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "플럭스 커패시터가 보이는 은색 들로리언 타임머신", altAltText: "열린 문 옆에 앉은 닥터 브라운과 들로리언 곁에 쪼그려 앉은 마티",
      sourceUrl: "https://image.tmdb.org/t/p/original/mh2f2iwNgoGwDzjmjspszW6oesU.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/qskzmLTbarKnXDbo2HRj4NJ3vcW.jpg",
      url: DIR + "quiz_11_back_to_the_future_01.webp", urlAlt: DIR + "quiz_11_back_to_the_future_02.webp"
    },
    12: {
      quizId: "quiz_12", index: 12, quizLevel: null,
      question: "「화양연화」의 두 주인공이 이웃으로 사는 도시는?",
      choices: ["상하이", "타이베이", "홍콩", "마카오"],
      answerIndex: 2, answerText: "홍콩",
      movie: "화양연화", originalTitle: "In the Mood for Love", year: 2000, director: "왕가위",
      primary: "quiz_12_in_the_mood_for_love_01.webp", alt: "quiz_12_in_the_mood_for_love_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "홍콩의 좁은 골목에서 마주 선 두 사람(장만옥·양조위)", altAltText: "담벼락 옆에 나란히 서 있는 두 사람",
      sourceUrl: "https://image.tmdb.org/t/p/original/ffQFnAUm2Uu4RU0nijpjPRf9TBT.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/4y6aWQmGkj1VLSgGQa6Kn3V1q3g.jpg",
      url: DIR + "quiz_12_in_the_mood_for_love_01.webp", urlAlt: DIR + "quiz_12_in_the_mood_for_love_02.webp"
    },
    13: {
      quizId: "quiz_13", index: 13, quizLevel: null,
      question: "「쉘부르의 우산」에서 쥬느비에브의 엄마가 하는 가게는?",
      choices: ["빵집", "꽃집", "우산 가게", "모자 가게"],
      answerIndex: 2, answerText: "우산 가게",
      movie: "쉘부르의 우산", originalTitle: "Les Parapluies de Cherbourg", year: 1964, director: "자크 드미",
      primary: "quiz_13_umbrellas_of_cherbourg_01.webp", alt: "quiz_13_umbrellas_of_cherbourg_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "색색의 우산이 걸린 가게 안에 서 있는 쥬느비에브", altAltText: "서로를 꼭 끌어안고 있는 쥬느비에브와 기",
      sourceUrl: "https://image.tmdb.org/t/p/original/nPsJCdLgqZt5lxvsyby3pO69KTM.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/bNclGMHMM7d9jL0vGrVZ8N9wMX3.jpg",
      url: DIR + "quiz_13_umbrellas_of_cherbourg_01.webp", urlAlt: DIR + "quiz_13_umbrellas_of_cherbourg_02.webp"
    },
    14: {
      quizId: "quiz_14", index: 14, quizLevel: "high",
      question: "「400번의 구타」 마지막 장면에서 앙투안이 달려간 곳은?",
      choices: ["바다", "숲", "기차역", "학교"],
      answerIndex: 0, answerText: "바다",
      movie: "400번의 구타", originalTitle: "Les Quatre Cents Coups", year: 1959, director: "프랑수아 트뤼포",
      primary: "quiz_14_the_400_blows_01.webp", alt: "quiz_14_the_400_blows_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "바다를 향해 언덕을 달려 내려가는 앙투안", altAltText: "바다를 등지고 카메라를 바라보는 앙투안",
      sourceUrl: "https://image.tmdb.org/t/p/original/eGvvyPQbscWeTNTqZ3DEov4br5i.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/8pPNWufCgKLZ4U71K5GgLZYPC3Q.jpg",
      url: DIR + "quiz_14_the_400_blows_01.webp", urlAlt: DIR + "quiz_14_the_400_blows_02.webp"
    },
    15: {
      quizId: "quiz_15", index: 15, quizLevel: "high",
      question: "「선셋 대로」에서 노마 데즈먼드는 어떤 배우였나요?",
      choices: ["뮤지컬 배우", "무성영화 스타", "연극 배우", "오페라 가수"],
      answerIndex: 1, answerText: "무성영화 스타",
      movie: "선셋 대로", originalTitle: "Sunset Boulevard", year: 1950, director: "빌리 와일더",
      primary: "quiz_15_sunset_boulevard_01.webp", alt: "quiz_15_sunset_boulevard_02.webp",
      width: 1280, height: 720, aspect: 1.778,
      altWidth: 1280, altHeight: 720, altAspect: 1.778,
      altText: "계단 위에서 팔을 치켜든 노마 데즈먼드", altAltText: "도로 이름이 적힌 SUNSET BLVD. 표지판과 지나가는 차",
      sourceUrl: "https://image.tmdb.org/t/p/original/p47ihFj4A7EpBjmPHdTj4ipyq1S.jpg", sourceUrlAlt: "https://image.tmdb.org/t/p/original/xKD9iNhNMkvHmFPSpNcxFfOM8jC.jpg",
      url: DIR + "quiz_15_sunset_boulevard_01.webp", urlAlt: DIR + "quiz_15_sunset_boulevard_02.webp"
    },
  };
  root.QUIZ_THUMBS_MAP = QUIZ_THUMBS_MAP;
  if (typeof module !== 'undefined' && module.exports) module.exports = QUIZ_THUMBS_MAP;
})(typeof window !== 'undefined' ? window : globalThis);
