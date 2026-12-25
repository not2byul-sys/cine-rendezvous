# 📜 아지트 비밀문 — 매일 바뀌는 누벨바그 명대사·선언문 30선

씨네 랑데부 아지트 비밀문을 터치했을 때 뜨는 **공중전화식 클로즈업**에 매일 하나씩 바뀌어 보여 줄 문장 30개입니다.
같은 폴더의 **`DAILY_DOOR_QUOTES.js`** 하나만 불러오면 바로 쓸 수 있습니다.

- **한국 시간(Asia/Seoul) 날짜 기준 하루 1개**, 30일 주기로 순환 (`getDailyDoorQuote()`)
- 같은 날에는 누가 어느 기기에서 눌러도 같은 문장이 나옵니다.
- **2026-12-24(KST) = 1번**(Astruc, 카메라-스틸로) → **2027-01-22(KST) = 30번**(Le Samouraï) → 다음 날 다시 1번
- 구성: **선언·평론(manifesto) 9개 · 영화 대사(dialogue) 21개** — 30개 모두 프랑스어 원문·출처를 확인한 실제 문장입니다. 지어낸 인용구는 없습니다.
- 다룬 감독·글쓴이: 고다르(6+1) · 트뤼포(6) · 바르다(3) · 드미(3) · 레네(3) · 로메르(2) · 바쟁(2) · 아스트뤽(1) · 리베트(1) · 샤브롤(1) · 멜빌(1)

```js
// 페이지에 <script src="DAILY_DOOR_QUOTES.js"></script> 를 먼저 불러 둔 뒤
const q = window.getDailyDoorQuote();          // 오늘(KST)의 문장 객체
quoteFrEl.textContent  = q.fr;                 // 프랑스어 원문
quoteKoEl.textContent  = q.ko;                 // 한국어 번역
quoteSrcEl.textContent = '— ' + q.source;      // 출처
quoteCardEl.dataset.type = q.type;             // 'manifesto' | 'dialogue'
```

| # | 구분 | 원문 (français) | 한국어 | 출처 (source) |
|---:|:---:|---|---|---|
| 1 | manifesto | Le cinéma est en train tout simplement de devenir un moyen d'expression, ce qu'ont été tous les autres arts avant lui, ce qu'ont été en particulier la peinture et le roman… C'est pourquoi j'appelle ce nouvel âge du cinéma celui de la Caméra-stylo. | 영화는 이제 막 하나의 표현 수단이 되어 가고 있다. … 그래서 나는 영화의 이 새로운 시대를 ‘카메라-스틸로’의 시대라 부른다. | Alexandre Astruc, « Naissance d'une nouvelle avant-garde : la caméra-stylo » (L'Écran français, 1948) |
| 2 | dialogue | Quand on parlait, je parlais de moi, et toi de toi. Alors que tu aurais dû parler de moi, et moi de toi. | 우리가 이야기할 때 나는 내 얘기만, 너는 네 얘기만 했지. 정작 너는 나에 대해, 나는 너에 대해 말했어야 했는데. | Jean-Luc Godard, À bout de souffle (1960) |
| 3 | dialogue | Des fois je leur dirais des choses qui seraient la vérité, ils me croiraient pas, alors je préfère dire des mensonges. | 가끔은 사실인 걸 말해도 부모님은 날 믿지 않아. 그래서 차라리 거짓말을 하는 편이 낫더라. | François Truffaut, Les Quatre Cents Coups (1959) |
| 4 | manifesto | La photographie ne crée pas, comme l'art, de l'éternité, elle embaume le temps, elle le soustrait seulement à sa propre corruption. | 사진은 예술처럼 영원을 창조하지 않는다. 사진은 시간을 방부 처리할 뿐, 시간을 그 부패로부터 잠시 떼어 놓을 뿐이다. | André Bazin, « Ontologie de l'image photographique » (1945) |
| 5 | dialogue | Moi, je crois qu'on est toujours responsable de ce qu'on fait. Je lève la main : je suis responsable. Je tourne la tête à droite : je suis responsable. Je suis malheureuse : je suis responsable. Je fume une cigarette : je suis responsable. Je ferme les yeux : je suis responsable. J'oublie que je suis responsable, mais je le suis. | 난 사람은 언제나 자기가 하는 일에 책임이 있다고 믿어. 손을 들면, 나는 책임이 있어. 고개를 오른쪽으로 돌리면, 나는 책임이 있어. 나는 불행해, 나는 책임이 있어. 담배를 피워, 나는 책임이 있어. 눈을 감아, 나는 책임이 있어. 내가 책임이 있다는 걸 잊어도, 나는 책임이 있어. | Jean-Luc Godard, Vivre sa vie (1962) |
| 6 | dialogue | Même les grands sentiments sont farcis de petites vanités. Et les grands esprits de sottises. | 위대한 감정일수록 사소한 허영으로 가득 차 있다. 위대한 정신일수록 어리석음으로 가득 차 있고. | Agnès Varda, Cléo de 5 à 7 (1962) |
| 7 | dialogue | Tu m'as dit “Je t'aime”, je t'ai dit “Attends”. J'allais dire “Prends-moi”, tu m'as dit “Va-t'en”. | 너는 내게 “사랑해”라고 했고, 나는 “기다려”라고 했어. 내가 “나를 데려가”라고 말하려는데, 너는 “저리 가”라고 했지. | François Truffaut, Jules et Jim (1962) |
| 8 | dialogue | Tu me tues, tu me fais du bien. | 당신은 나를 죽인다. 그리고 나를 좋게 한다. | Alain Resnais, Hiroshima mon amour (1959) — scénario de Marguerite Duras |
| 9 | dialogue | Quand on choisit, on ne sait pas, sinon c'est pas un choix. Il y a toujours un risque. | 선택할 때는 모르는 거야. 알면 그건 선택이 아니지. 언제나 위험은 있어. | Éric Rohmer, Conte d'hiver (1992) |
| 10 | dialogue | Je t'aime totalement, tendrement, tragiquement. | 나는 너를 전적으로, 다정하게, 비극적으로 사랑해. | Jean-Luc Godard, Le Mépris (1963) |
| 11 | dialogue | On ne meurt d'amour qu'au cinéma. | 사랑 때문에 죽는 건 영화 속에서뿐이다. | Jacques Demy, Les Parapluies de Cherbourg (1964) |
| 12 | manifesto | Quand l'essentiel d'un événement est dépendant d'une présence simultanée de deux ou plusieurs facteurs de l'action, le montage est interdit. | 사건의 본질이 둘 이상의 요소가 동시에 존재하는 데 달려 있다면, 몽타주는 금지된다. | André Bazin, « Montage interdit » (Cahiers du cinéma, 1956) |
| 13 | dialogue | Les films sont plus harmonieux que la vie, Alphonse. Il n'y a pas d'embouteillages dans les films, il n'y a pas de temps mort. Les films avancent comme des trains, tu comprends ? Comme des trains dans la nuit. | 영화는 삶보다 조화롭단다, 알퐁스. 영화에는 교통 체증도, 빈틈도 없어. 영화는 기차처럼 달려가, 알겠니? 밤 속을 달리는 기차처럼. | François Truffaut, La Nuit américaine (1973) |
| 14 | manifesto | Si on ouvrait des gens, on trouverait des paysages. Si on m'ouvrait moi, on trouverait des plages. | 사람을 열어 보면 풍경이 나온다. 내 안을 열어 보면, 바닷가가 나온다. | Agnès Varda, Les Plages d'Agnès (2008) |
| 15 | dialogue | Une minute de silence, ça peut durer très longtemps. Une vraie minute de silence dure une éternité. | 1분간의 묵념은 아주 길어질 수도 있어. 진짜 1분의 침묵은 영원처럼 길어. | Jean-Luc Godard, Bande à part (1964) |
| 16 | dialogue | À quoi reconnaît-on que l'on est amoureux ? C'est très simple. On est amoureux quand on commence à agir contre son intérêt. | 사랑에 빠졌는지는 어떻게 알까? 아주 간단하다. 자기 이익에 반하는 짓을 하기 시작하면, 그때 사랑에 빠진 것이다. | François Truffaut, L'Amour en fuite (1979) |
| 17 | dialogue | C'est étrange, le soleil et la mort voyagent ensemble. | 이상하지. 태양과 죽음은 늘 함께 다닌다. | Jacques Demy, Les Parapluies de Cherbourg (1964) |
| 18 | manifesto | Dans L'Année dernière à Marienbad, c'est “l'année dernière” qui compte, pas “Marienbad”. Je n'y ai jamais été, et pas une image du film n'y a été tournée. C'est un leurre. Le film est construit sur l'incertitude, sur des sensations. | 〈지난해 마리엔바드에서〉에서 중요한 건 ‘마리엔바드’가 아니라 ‘지난해’다. 나는 그곳에 가 본 적도 없고, 그곳에서 찍은 장면도 단 한 컷도 없다. 그건 하나의 미끼다. 이 영화는 불확실성 위에, 감각 위에 세워져 있다. | Alain Resnais, entretien avec Antoine de Baecque (Libération, 2004) |
| 19 | dialogue | — Pourquoi t'as l'air triste ? — Parce que tu me parles avec des mots et moi, je te regarde avec des sentiments. | — 왜 슬퍼 보여? — 너는 말로 나에게 말하잖아. 나는 감정으로 너를 바라보고 있고. | Jean-Luc Godard, Pierrot le fou (1965) |
| 20 | dialogue | Ce papier est ta peau, cette encre est mon sang. J'appuie fort pour qu'il entre. | 이 종이는 네 살갗이고, 이 잉크는 내 피다. 스며들도록 세게 눌러 쓴다. | François Truffaut, Jules et Jim (1962) |
| 21 | dialogue | Sincèrement, je crois que je sers mieux la cause de l'humanité en paressant qu'en travaillant. C'est vrai, il faut avoir le courage de ne pas travailler. | 솔직히 나는 일하는 것보다 빈둥거리며 인류라는 대의에 더 이바지한다고 믿는다. 정말이야, 일하지 않는 데도 용기가 필요하다. | Éric Rohmer, La Collectionneuse (1967) |
| 22 | dialogue | La vie est peut-être triste, mais elle est toujours belle, parce que je me sens libre. | 인생은 어쩌면 슬프지만, 언제나 아름다워. 내가 자유롭다고 느끼니까. | Jean-Luc Godard, Pierrot le fou (1965) |
| 23 | dialogue | — C'est une perle et un crapaud. — Vous et moi. | — 진주와 두꺼비예요. — 당신과 나네요. | Agnès Varda, Cléo de 5 à 7 (1962) |
| 24 | manifesto | L'homme qui décide, à ce moment-là, de faire un travelling avant pour recadrer le cadavre en contre-plongée, en prenant soin d'inscrire exactement la main levée dans un angle de son cadrage final, cet homme n'a droit qu'au plus profond mépris. | 그 순간 시체를 앙각으로 다시 담으려고 카메라를 앞으로 밀기로 결정하고, 마지막 화면 구석에 들린 손까지 정확히 끼워 넣은 그 남자에게 어울리는 것은, 가장 깊은 경멸뿐이다. | Jacques Rivette, « De l'abjection » (Cahiers du cinéma, 1961) — à propos de Kapò |
| 25 | dialogue | La vie est faite de morceaux qui ne se joignent pas. | 인생은 서로 이어지지 않는 조각들로 이루어져 있다. | François Truffaut, Les Deux Anglaises et le Continent (1971) |
| 26 | dialogue | Mais je ne pourrai jamais vivre sans toi, je ne pourrai pas, je pars pas, j'en mourrai. | 하지만 너 없이 살 수는 없어. 못 살아, 안 떠나, 나 죽어 버릴 거야. | Jacques Demy, Les Parapluies de Cherbourg (1964) |
| 27 | dialogue | Tu n'as rien vu à Hiroshima. Rien. | 당신은 히로시마에서 아무것도 보지 못했다. 아무것도. | Alain Resnais, Hiroshima mon amour (1959) — scénario de Marguerite Duras |
| 28 | manifesto | Je cherche surtout à ne pas emmerder le spectateur. | 무엇보다 관객을 지루하게 만들지 않으려고 한다. | Claude Chabrol, entretien à L'Express (2007) |
| 29 | manifesto | Le cinéma, c'est l'enfance de l'art. | 영화는 예술의 유년기다. | Jean-Luc Godard, Jean-Luc Godard par Jean-Luc Godard (1998) |
| 30 | manifesto | Il n'y a pas de plus profonde solitude que celle du samouraï. Si ce n'est celle d'un tigre dans la jungle... Peut-être... | 사무라이의 고독보다 더 깊은 고독은 없다. 정글 속 호랑이의 고독이 아니라면…… 어쩌면. | Jean-Pierre Melville, Le Samouraï (1967) |

## 📅 날짜별 순환 (KST)

| 날짜 | # | 날짜 | # | 날짜 | # |
|---|---:|---|---:|---|---:|
| 2026-12-24 | 1 | 2027-01-03 | 11 | 2027-01-13 | 21 |
| 2026-12-25 | 2 | 2027-01-04 | 12 | 2027-01-14 | 22 |
| 2026-12-26 | 3 | 2027-01-05 | 13 | 2027-01-15 | 23 |
| 2026-12-27 | 4 | 2027-01-06 | 14 | 2027-01-16 | 24 |
| 2026-12-28 | 5 | 2027-01-07 | 15 | 2027-01-17 | 25 |
| 2026-12-29 | 6 | 2027-01-08 | 16 | 2027-01-18 | 26 |
| 2026-12-30 | 7 | 2027-01-09 | 17 | 2027-01-19 | 27 |
| 2026-12-31 | 8 | 2027-01-10 | 18 | 2027-01-20 | 28 |
| 2027-01-01 | 9 | 2027-01-11 | 19 | 2027-01-21 | 29 |
| 2027-01-02 | 10 | 2027-01-12 | 20 | 2027-01-22 | 30 |

→ 2027-01-23(KST)부터 다시 1번으로 돌아갑니다.

## 🔎 원문·출처 검증 링크

| # | 확인한 곳 |
|---:|---|
| 1 | [Astruc, L'Écran français 1948 원문 스캔(p.325)](https://web.archive.org/web/20261208160631/http://fgimello.free.fr/documents/seminaire_astruc/camera_stylo-1948.pdf) · [fr.wikipedia Caméra-stylo](https://fr.wikipedia.org/wiki/Cam%C3%A9ra-stylo) |
| 2 | [Ciné-club de Caen — À bout de souffle (대사 전재)](https://www.cineclubdecaen.com/realisateur/godard/aboutdesouffle.htm) |
| 3 | [fr.wikiquote — Les Quatre Cents Coups](https://fr.wikiquote.org/wiki/Les_Quatre_Cents_Coups) |
| 4 | [fr.wikipedia Arrêt sur image (Bazin, p.14 인용)](https://fr.wikipedia.org/wiki/Arr%C3%AAt_sur_image) |
| 5 | [Ciné-club de Caen — Vivre sa vie (대사 전재)](https://www.cineclubdecaen.com/realisateur/godard/vivresavie.htm) |
| 6, 23 | [fr.wikiquote — Cléo de 5 à 7](https://fr.wikiquote.org/wiki/Cl%C3%A9o_de_5_%C3%A0_7) |
| 7, 13, 16, 20, 25 | [Télérama — François Truffaut, les mots d'auteur d'un cinéaste](https://www.telerama.fr/cinema/francois-truffaut-les-mots-d-auteur-d-un-cineaste-4301-31468.php) |
| 8, 27 | [Clip.Cafe — Hiroshima mon amour 대사](https://clip.cafe/hiroshima-mon-amour-1959/je-te-rencontre/) · [fr.wikipedia Hiroshima, mon amour](https://fr.wikipedia.org/wiki/Hiroshima,_mon_amour) |
| 9, 21 | [fr.wikiquote — Éric Rohmer](https://fr.wikiquote.org/wiki/%C3%89ric_Rohmer) |
| 10 | [Le Mépris 대사 전재 (Sottolestelle)](https://www.sottolestelle.fr/2011/10/21/vendredi-cinema-le-mepris-1963/) · [Explication de film](https://explicationdefilm.com/2020/12/29/le-mepris/) |
| 11, 17, 26 | [fr.wikiquote — Les Parapluies de Cherbourg](https://fr.wikiquote.org/wiki/Les_Parapluies_de_Cherbourg) |
| 12 | [fr.wikipedia André Bazin — « Montage interdit » (p.59) 인용](https://fr.wikipedia.org/wiki/Andr%C3%A9_Bazin) |
| 13 | [1001 films — La Nuit américaine](https://www.1001films.org/2008/10/101-truffaut-la-nuit-amricaine.html) |
| 14 | [fr.wikiquote — Agnès Varda / Les Plages d'Agnès](https://fr.wikiquote.org/wiki/Agn%C3%A8s_Varda) |
| 15 | [Clip.Cafe — Bande à part 대사](https://clip.cafe/band-of-outsiders-1964/bon-comme-on-na-rien-a-se-dire-on-pourrait-faire-1-minute-de-silence-parfois-vous-etes-trop-b/) · [Rialto Pictures pressbook](https://www.rialtopictures.com/attachment/en/56d076fc6aa72c8630e65aa7/Press/5757180a5aa83759471e598f) |
| 18 | [fr.wikipedia L'Année dernière à Marienbad — Libération(2004) 인용](https://fr.wikipedia.org/wiki/L%27Ann%C3%A9e_derni%C3%A8re_%C3%A0_Marienbad) |
| 19, 22 | [Pierrot le fou 대사집 PDF](http://www.dallenogare.biz/cours/wp-content/uploads/2022/09/20220918-repliques-pierrot-le-fou.pdf) |
| 24 | [fr.wikipedia Kapò — « De l'abjection » (Cahiers du cinéma n°120, 1961) 인용](https://fr.wikipedia.org/wiki/Kap%C3%B2) |
| 28 | [L'Express 인터뷰 제목 (2007-08-06)](https://www.lexpress.fr/culture/cinema/claude-chabrol-je-cherche-surtout-a-ne-pas-emmerder-le-spectateur_475999.html) · [fr.wikipedia Claude Chabrol](https://fr.wikipedia.org/wiki/Claude_Chabrol) |
| 29 | [fr.wikiquote — Jean-Luc Godard (Jean-Luc Godard par Jean-Luc Godard, 1998, t.1 p.412)](https://fr.wikiquote.org/wiki/Jean-Luc_Godard) |
| 30 | [fr.wikiquote — Le Samouraï](https://fr.wikiquote.org/wiki/Le_Samoura%C3%AF) |

### ⚠️ 검증하면서 걸러 낸 것

- **“Le cinéma substitue à notre regard un monde qui s'accorde à nos désirs”** — 《Le Mépris》 오프닝에서 고다르가 **바쟁**에게 붙였지만, 실제 저자는 **미셸 무를레(Michel Mourlet)** 의 「Sur un art ignoré」(Cahiers du cinéma, 1959)이고 원문도 “Le cinéma est un regard qui se substitue au nôtre…”로 다릅니다. 바쟁 인용으로 넣지 않았습니다.
- **“Le cinéma, c'est la vérité 24 images par seconde”** — 고다르에게 널리 붙지만 출처가 불분명해 제외했습니다.
- **《Le Samouraï》 오프닝 자막**은 영화 안에서 “Le Bushido — Le livre du samouraï”를 출처로 달지만, 실제로는 멜빌이 쓴 문장입니다. 그래서 출처를 책이 아닌 **영화(1967)** 로 적었습니다.

## 🛠 함수 API

`DAILY_DOOR_QUOTES.js`는 브라우저(`window.*`)와 Node(`module.exports`) 양쪽에서 동작합니다.

| 이름 | 설명 |
|---|---|
| `DAILY_DOOR_QUOTES` | 30개 배열. 각 항목 `{ id, type: 'manifesto' \| 'dialogue', fr, ko, source }` |
| `getDailyDoorQuote(date = new Date())` | 해당 날짜의 **Asia/Seoul 달력 날짜** 기준 문장 객체 1개. 같은 KST 날짜 → 항상 같은 문장 |
| `getDailyDoorQuoteIndex(date)` | 오늘의 인덱스(0~29). 미리보기·디버그용 |
| `getKstDateKey(date)` | `'YYYY-MM-DD'` (Asia/Seoul 기준 날짜 키) |

```js
const { DAILY_DOOR_QUOTES, getDailyDoorQuote } = require('./DAILY_DOOR_QUOTES.js');
DAILY_DOOR_QUOTES.length;                                   // 30
getDailyDoorQuote(new Date('2026-12-24T00:00:00+09:00'));   // id 1
getDailyDoorQuote(new Date('2026-12-24T23:59:59+09:00'));   // id 1 (같은 날)
getDailyDoorQuote(new Date('2026-12-23T23:59:59+09:00'));   // id 30 (전날 밤)
getDailyDoorQuote(new Date('2026-12-25T00:00:00+09:00'));   // id 2
```
