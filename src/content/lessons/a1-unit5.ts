import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u5";

const GUIDE =
  "Welcome to Maple Street! It's a quiet street, but there are a lot of useful places. There's a small supermarket on the corner. It's open 24 hours. Next to the supermarket, there's a bakery with great bread. The library is opposite the bakery, and there's a park behind the library. There isn't a bank on Maple Street, but there are two banks near the station, a five-minute walk away. There are also three cafés. The best one is between the bookshop and the flower shop.";

export const a1Unit5: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Places in town", titleKo: "동네 장소",
    objective: "은행·병원·도서관·마트·공원·역처럼 동네의 장소 이름을 익히고, 각 장소에서 하는 일과 연결합니다.",
    vocabIds: ["bank", "hospital", "library", "supermarket", "park", "station"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:library"], prompt: "Where do you borrow books?",
        options: [
          { text: "At a bookstore", why: "bookstore는 책을 사는 곳입니다." },
          { text: "At a library", why: "정답. library는 책을 빌리는 도서관입니다." },
          { text: "At a bank", why: "bank는 돈을 다루는 곳입니다." },
        ],
        answer: 1,
        feedback: fb("library는 도서관(빌리는 곳), bookstore/bookshop은 서점(사는 곳)입니다.", "library = 도서관 / bookstore = 서점", "library를 '서점'으로 오해하는 실수가 아주 흔합니다.", "I borrowed three books from the library.", "도서관에서 책을 세 권 빌렸다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:station"], sentence: "Get off the subway at City Hall ___.",
        answers: ["Station", "station"], traps: { stop: "지하철역은 station, 버스 정류장이 stop입니다." },
        feedback: fb("지하철·기차역은 station입니다. 역 이름 앞에는 the를 쓰지 않습니다.", "역 이름 + Station", "버스는 bus stop, 지하철·기차는 station.", "The bus stop is outside the station.", "버스 정류장은 역 밖에 있다."),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:hospital"], prompt: "You have a small cold. Where do you usually go?",
        options: [
          { text: "To the hospital", why: "가벼운 감기로 종합병원에 가는 것은 일반적이지 않습니다." },
          { text: "To the doctor's (a clinic)", why: "정답. 가벼운 진료는 동네 의원(the doctor's, a clinic)." },
          { text: "To the station", why: "역은 교통 장소입니다." },
        ],
        answer: 1,
        feedback: fb("영어 hospital은 큰 병원(입원, 응급)을 뜻합니다. 동네 의원은 clinic, the doctor's라고 합니다.", "hospital = 큰 병원 / clinic = 의원", "'병원 가야 해'는 보통 'I need to see a doctor.'", "I went to the dentist's yesterday.", "어제 치과에 갔다."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:supermarket"], sentence: "I go to the mart every Saturday.",
        answers: ["I go to the supermarket every Saturday", "I go to the grocery store every Saturday"],
        feedback: fb("'마트'는 한국식 표현입니다. 영어로는 supermarket 또는 grocery store라고 합니다.", "마트 = supermarket / grocery store", "Walmart 같은 상표 이름 외에는 mart를 단독으로 쓰지 않습니다.", "There's a supermarket in my building.", "우리 건물에 마트가 있다."),
      },
      {
        id: `${U}-l1-e5`, type: "order", tags: ["vocab:park"], ko: "우리는 저녁 먹고 공원에서 산책한다.",
        words: ["We", "take", "a", "walk", "in", "the", "park", "after", "dinner"], answers: ["We take a walk in the park after dinner"],
        feedback: fb("take a walk는 '산책하다', 공원 안에서는 in the park입니다.", "take a walk in the park", "go for a walk도 같은 뜻입니다.", "Let's go for a walk.", "산책하러 가자."),
      },
      {
        id: `${U}-l1-e6`, type: "translate", direction: "ko-en", tags: ["vocab:bank"], source: "은행에 가야 해요.",
        answers: ["I need to go to the bank", "I have to go to the bank", "I must go to the bank"],
        feedback: fb("'go to the bank'는 특정 지점이 아니어도 the를 씁니다(일상적인 장소).", "go to the bank / the post office", "go to school, go to bed는 관사 없이 씁니다(목적 중심). 함께 비교해 두세요.", "I need to go to the post office.", "우체국에 가야 해."),
      },
      {
        id: `${U}-l1-e7`, type: "listen", mode: "choose", tags: ["listening", "vocab:station"],
        audio: "The hospital is near the station.", options: ["병원은 역 근처에 있다.", "병원은 역 안에 있다.", "은행은 역 근처에 있다."], answers: ["병원은 역 근처에 있다."],
        feedback: fb("near = 근처에. hospital과 station 두 장소를 정확히 들어야 합니다.", "near the station", "near는 [니어], 짧게 들립니다.", "The school is near my house.", "학교는 우리 집 근처에 있다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "There is / There are", titleKo: "There is·are",
    objective: "There is/are로 장소에 무엇이 있는지 처음 소개하고, 뒤의 명사에 맞춰 is와 are를 고릅니다.",
    grammarTopicId: "there-is-are",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:there-is-are"], sentence: "There ___ two cafés on my street.",
        answers: ["are"], traps: { is: "two cafés는 복수이므로 are입니다." },
        feedback: fb("be동사는 뒤에 오는 명사에 맞춥니다. 복수 → are.", "There are + 복수", "There를 보지 말고 뒤의 명사를 보세요.", "There are five rooms in the house.", "그 집에는 방이 다섯 개 있다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:there-is-are"], sentence: "There ___ a big supermarket near my house.",
        answers: ["is", "'s"], traps: { are: "a big supermarket은 단수입니다." },
        feedback: fb("단수 명사(a supermarket) → There is (There's).", "There is + a/an + 단수", "구어에서는 There's로 줄여 말합니다.", "There's a cat on the roof.", "지붕 위에 고양이가 있다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:there-is-are"], sentence: "In my town has a big museum.",
        answers: ["There is a big museum in my town", "There's a big museum in my town", "My town has a big museum"],
        feedback: fb("장소(In my town)는 주어가 될 수 없습니다. 존재는 There is, 또는 town을 주어로 has를 씁니다.", "There is … in my town / My town has …", "'~에 ~이 있다'를 그대로 옮기면 이 실수가 생깁니다.", "There are many trees in our school.", "우리 학교에는 나무가 많다."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:there-is-are"], instruction: "의문문으로 바꾸세요.",
        source: "There is a pharmacy near here.", answers: ["Is there a pharmacy near here?"],
        feedback: fb("be동사를 there 앞으로 옮기면 의문문이 됩니다.", "Is there …?", "길을 물을 때 가장 많이 쓰는 질문입니다.", "Is there an ATM in this building?", "이 건물에 ATM 있어요?"),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:there-is-are", "grammar:short-answers"], prompt: "\"Is there a gym in your apartment?\" — \"No, ___.\"",
        options: [
          { text: "it isn't", why: "There is 질문에는 there로 답합니다." },
          { text: "there isn't", why: "정답." },
          { text: "there aren't", why: "질문이 단수(Is there a gym)이므로 isn't." },
        ],
        answer: 1,
        feedback: fb("There is/are 질문의 짧은 대답은 Yes, there is / No, there isn't.", "No, there isn't.", "질문의 단수·복수를 대답에서도 유지하세요.", "Are there any shops? — Yes, there are.", "가게 있어요? — 네, 있어요."),
      },
      {
        id: `${U}-l2-e6`, type: "transform", tags: ["grammar:there-is-are", "grammar:some-any"], instruction: "부정문으로 바꾸세요 (any 사용).",
        source: "There are some buses after midnight.", answers: ["There aren't any buses after midnight", "There are not any buses after midnight"],
        feedback: fb("복수 부정은 There aren't any + 복수 명사입니다.", "There aren't any …", "There are no buses도 같은 뜻입니다.", "There aren't any taxis here.", "여기는 택시가 하나도 없다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:there-is-are"], source: "우리 동네에는 공원이 세 개 있어요.",
        answers: ["There are three parks in my neighbourhood", "There are three parks in my neighborhood", "There are three parks in my town", "My neighborhood has three parks", "My neighbourhood has three parks"],
        feedback: fb("'어디에 무엇이 있다'는 There are + 무엇 + 장소. 한국어와 어순이 반대입니다.", "There are three parks in …", "장소 표현은 문장 끝에 두세요.", "There are two hospitals in my city.", "우리 도시에는 병원이 두 개 있다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: plural -s endings", titleKo: "발음: 복수형 -s",
    objective: "복수형 -s를 /s/(shops), /z/(schools), /ɪz/(buses) 세 가지로 구별해 발음하고, 끝에 '으' 모음을 붙이지 않습니다.",
    pronunciationId: "plural-s",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:plural-s"], prompt: "How is the -s in 'buses' pronounced?",
        options: [
          { text: "/s/", why: "bus는 /s/로 끝나므로 /s/만 붙이면 소리가 합쳐져 버립니다." },
          { text: "/z/", why: "유성음으로 끝나는 단어의 경우입니다." },
          { text: "/ɪz/", why: "정답. 쉿 소리(/s/)로 끝나면 모음을 하나 더해 /ɪz/." },
        ],
        answer: 2,
        feedback: fb("/s/ /z/ /ʃ/ /tʃ/ /dʒ/로 끝나는 단어는 -es를 /ɪz/로 발음해 음절이 하나 늘어납니다.", "bus → buses /ˈbʌsɪz/", "place → places, church → churches도 같은 규칙입니다.", "There are three churches in town.", "동네에 교회가 세 개 있다."),
      },
      {
        id: `${U}-l3-e2`, type: "mcq", tags: ["pron:plural-s"], prompt: "Which word ends with /z/?",
        options: [
          { text: "banks", why: "bank는 무성음 /k/로 끝나 /s/입니다." },
          { text: "schools", why: "정답. school은 유성음 /l/로 끝나 /z/." },
          { text: "streets", why: "street은 무성음 /t/로 끝나 /s/입니다." },
        ],
        answer: 1,
        feedback: fb("마지막 소리가 유성음(모음, l, m, n, d 등)이면 -s는 /z/로 울립니다.", "유성음 + s = /z/", "목에 손을 대고 마지막 소리가 울리는지 확인하세요.", "Cafés and schools are open.", "카페와 학교가 문을 열었다."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:plural-s", "listening"],
        audio: "There are two banks.", options: ["There's a bank.", "There are two banks."], answers: ["There are two banks."],
        feedback: fb("banks 끝의 /s/는 아주 짧지만, two와 are도 복수를 알려 주는 단서입니다.", "two banks /bæŋks/", "단어 끝 소리가 약할 때는 주변 단어(two, are)로 수를 확인하세요.", "There are three shops.", "가게가 세 개 있다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "type", tags: ["pron:plural-s", "listening"],
        audio: "There are a lot of places to visit.", answers: ["There are a lot of places to visit"],
        feedback: fb("places는 /ɪz/가 붙어 2음절 [플레이시즈]입니다. a lot of는 [얼라러브]처럼 이어집니다.", "places /ˈpleɪsɪz/", "a lot of 뒤에는 복수 또는 셀 수 없는 명사가 옵니다.", "There are a lot of trees here.", "여기는 나무가 많다."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:plural-s", "speaking"],
        target: "There are parks, schools, and buses.",
        feedback: fb("parks(/s/), schools(/z/), buses(/ɪz/) 세 가지 소리를 한 문장에서 연습합니다.", "/s/ · /z/ · /ɪz/", "끝에 '으'를 붙이지 말고 자음으로 끝내세요: [팍스]가 아닌 [팍s].", "We have cats, dogs, and horses.", "우리는 고양이, 개, 말이 있다."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:plural-s", "speaking"],
        target: "The streets near the station have many shops.",
        feedback: fb("streets, shops는 /s/로 끝납니다. -ts 묶음([츠])을 한 번에 내세요.", "streets /striːts/ · shops /ʃɑːps/", "자음이 겹치는 끝소리를 천천히 연습한 뒤 속도를 올리세요.", "The hospitals are busy.", "병원들이 붐빈다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Describe your neighbourhood", titleKo: "말하기: 우리 동네",
    objective: "There is/are와 장소 전치사로 자신의 동네를 설명하고, 동네에 대한 질문에 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:there-is-are"],
        target: "There's a nice café near my apartment.",
        feedback: fb("There's는 [데어즈]로 짧게, 강세는 nice와 café에 둡니다.", "There's a + 형용사 + 장소", "형용사(nice, big, small)를 넣으면 묘사가 살아납니다.", "There's a small park behind my house.", "우리 집 뒤에 작은 공원이 있다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:there-is-are"],
        target: "What is there in your neighbourhood?", promptKo: "동네에 있는 장소 두 가지 이상을 There is/are로 말하세요.",
        requirements: [
          { pattern: "\\b(there is|there's|there are)\\b", label: "There is / There are" },
          { pattern: "\\b(park|bank|cafe|café|supermarket|library|station|hospital|school|shop|restaurant|gym|store)s?\\b", label: "장소 어휘" },
        ],
        feedback: fb("동네 소개는 There is/are + 장소를 이어 말하면 됩니다.", "There's a … and there are …", "is/are를 뒤 명사에 맞췄는지 확인하세요.", "There's a library and there are two cafés.", "도서관이 하나 있고 카페가 두 개 있다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "vocab:near"],
        target: "Is there a subway station near your home?", promptKo: "Yes, there is / No, there isn't로 답하고 위치나 거리를 덧붙이세요.",
        requirements: [
          { pattern: "\\b(yes,? there is|no,? there isn't|no,? there is not|no,? there's not)\\b", label: "Yes, there is / No, there isn't" },
        ],
        feedback: fb("짧은 대답 뒤에 거리(It's a five-minute walk)나 위치를 덧붙이면 좋습니다.", "Yes, there is. It's …", "'걸어서 5분'은 a five-minute walk(minute에 -s 없음).", "No, there isn't. The nearest one is far.", "아니요, 없어요. 가장 가까운 곳도 멀어요."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:next-to"],
        target: "Where is your favourite café?", promptKo: "장소 전치사(next to, opposite, behind, near…)를 써서 위치를 설명하세요.",
        requirements: [
          { pattern: "\\b(next to|opposite|behind|in front of|between|near|across from)\\b", label: "장소 전치사" },
          { pattern: "\\b(it's|it is)\\b", label: "It's …" },
        ],
        feedback: fb("이미 말한 특정 장소의 위치는 'It's + 전치사 + 기준 장소'로 말합니다.", "It's next to / opposite …", "이때는 There is가 아니라 It's를 씁니다.", "It's opposite the post office.", "우체국 맞은편에 있어요."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:there-is-are"],
        target: "What's missing in your neighbourhood?", promptKo: "동네에 없는 것을 There isn't / There aren't any로 말해 보세요.",
        requirements: [
          { pattern: "\\b(there isn't|there aren't|there is no|there are no|there's no)\\b", label: "There isn't / There aren't / There's no" },
        ],
        feedback: fb("없는 것은 There isn't a… / There aren't any… / There's no…로 말합니다.", "There isn't a … / There aren't any …", "단수는 isn't a, 복수는 aren't any.", "There aren't any good bakeries.", "괜찮은 빵집이 하나도 없다."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:there-is-are"],
        audio: "Is there a bank near here?", answers: ["Is there a bank near here?", "Is there a bank near here"],
        feedback: fb("Is there a는 [이즈데어러]처럼 이어서 빠르게 들립니다.", "Is there a … near here?", "길을 물을 때 쓰는 문장이니 통째로 외워 두세요.", "Is there a restroom near here?", "이 근처에 화장실 있어요?"),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Prepositions of place", titleKo: "장소 전치사",
    objective: "next to, between, opposite, behind, in front of, near로 건물과 물건의 위치를 정확히 설명합니다.",
    vocabIds: ["next-to", "between", "opposite", "behind", "in-front-of", "near"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:opposite"], prompt: "The bank is on one side of the street. The café is on the other side, facing it. The café is ___ the bank.",
        options: [
          { text: "next to", why: "next to는 같은 쪽, 바로 옆입니다." },
          { text: "opposite", why: "정답. 길 건너 마주 보는 위치는 opposite (미국: across from)." },
          { text: "behind", why: "behind는 뒤쪽입니다." },
        ],
        answer: 1,
        feedback: fb("opposite는 '마주 보는 맞은편'입니다.", "opposite = across from", "opposite 뒤에는 of를 쓰지 않습니다.", "My office is opposite the station.", "내 사무실은 역 맞은편에 있다."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:between"], sentence: "The pharmacy is ___ the bank and the bakery.",
        answers: ["between"], traps: { among: "among은 셋 이상 사이(가운데)입니다. 둘 사이는 between.", next: "next to는 한쪽 옆입니다." },
        feedback: fb("두 대상 사이는 between A and B입니다.", "between A and B", "and로 연결된 두 장소가 between의 신호입니다.", "Sit between Mina and Jun.", "미나와 준 사이에 앉아."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:in-front-of"], sentence: "Let's meet in front the station.",
        answers: ["Let's meet in front of the station"],
        feedback: fb("in front of는 세 단어가 한 덩어리입니다. of를 빼면 틀립니다.", "in front of + 장소", "반대로 behind, next to(to 포함), opposite에는 of가 없습니다.", "Wait for me in front of the cinema.", "영화관 앞에서 기다려."),
      },
      {
        id: `${U}-l5-e4`, type: "correct", tags: ["vocab:behind"], sentence: "There's a garden behind of the house.",
        answers: ["There's a garden behind the house", "There is a garden behind the house"],
        feedback: fb("behind는 혼자서 전치사이므로 of가 필요 없습니다.", "behind + 장소", "'뒤에'를 at the back of로 말할 때만 of가 붙습니다.", "The car park is behind the hotel.", "주차장은 호텔 뒤에 있다."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:near"], prompt: "Which is correct?",
        options: [
          { text: "Is there a bank near here?", why: "정답." },
          { text: "Is there a bank near to here?", why: "near 뒤에 to를 쓰지 않는 것이 자연스럽습니다." },
          { text: "Is there a bank close here?", why: "close를 쓰려면 close to here처럼 to가 필요합니다." },
        ],
        answer: 0,
        feedback: fb("near는 바로 장소를 받고, close는 close to로 씁니다.", "near here / close to here", "가장 가까운 곳: the nearest bank.", "Where's the nearest subway station?", "가장 가까운 지하철역이 어디예요?"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:next-to"], ko: "편의점은 꽃집 바로 옆에 있어요.",
        words: ["The", "convenience", "store", "is", "right", "next", "to", "the", "flower", "shop"], answers: ["The convenience store is right next to the flower shop"],
        feedback: fb("'바로 옆'은 right next to. right는 '바로, 딱'이라는 강조입니다.", "right next to", "right behind, right in front of처럼 다른 전치사에도 붙일 수 있습니다.", "The bus stop is right in front of my house.", "버스 정류장은 우리 집 바로 앞에 있다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:opposite"], source: "약국은 병원 맞은편에 있어요.",
        answers: ["The pharmacy is opposite the hospital", "The pharmacy is across from the hospital", "The drugstore is across from the hospital", "The drugstore is opposite the hospital"],
        feedback: fb("약국은 pharmacy(미국에서 drugstore도), '맞은편'은 opposite / across from.", "opposite / across from", "opposite of ✗ — of 없이 쓰세요.", "The park is across from the school.", "공원은 학교 맞은편에 있다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Is there…? Are there…?", titleKo: "있는지 묻기",
    objective: "Is there…? / Are there any…? / How many … are there?로 장소에 무엇이 있는지 묻고, There is와 It is를 구별해 답합니다.",
    grammarTopicId: "there-is-are",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:there-is-are", "grammar:some-any"], sentence: "Are there ___ good restaurants near the hotel?",
        answers: ["any"], traps: { some: "있는지 묻는 일반 질문에는 any를 씁니다.", a: "restaurants는 복수라 a를 쓸 수 없습니다." },
        feedback: fb("복수 명사가 있는지 물을 때는 Are there any + 복수?", "Are there any + 복수?", "단수면 Is there a …?", "Are there any parking spaces?", "주차 공간 있어요?"),
      },
      {
        id: `${U}-l6-e2`, type: "order", tags: ["grammar:there-is-are"], ko: "너희 학교에는 학생이 몇 명 있어?",
        words: ["How", "many", "students", "are", "there", "in", "your", "school"], answers: ["How many students are there in your school"],
        feedback: fb("수를 물을 때는 How many + 복수 명사 + are there?", "How many … are there?", "대답: There are about 500 students.", "How many rooms are there?", "방이 몇 개 있어요?"),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:there-is-are"], prompt: "\"Is there a post office near here?\" — \"Yes, ___ next to the bank.\"",
        options: [
          { text: "there is", why: "there is로 끝나면 위치를 덧붙이기 어렵습니다. 위치를 말할 때는 it's." },
          { text: "it's", why: "정답. 이미 언급한 그 우체국의 위치는 It's + 장소로 말합니다." },
          { text: "there are", why: "우체국은 하나(단수)입니다." },
        ],
        answer: 1,
        feedback: fb("처음 소개할 때는 There is, 이미 말한 그것의 위치를 설명할 때는 It is를 씁니다.", "Yes, there is. It's next to …", "'Yes, there is. It's next to the bank.'처럼 두 문장으로 말해도 좋습니다.", "Is there a gym? — Yes, it's on the 3rd floor.", "헬스장 있어요? — 네, 3층에 있어요."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:there-is-are"], sentence: "Are there a bus to the airport?",
        answers: ["Is there a bus to the airport"],
        feedback: fb("a bus는 단수이므로 Is there…?", "Is there a + 단수?", "질문에서도 be동사를 뒤의 명사에 맞춥니다.", "Is there a train to Busan tonight?", "오늘 밤 부산행 기차 있어요?"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:there-is-are"], instruction: "밑줄 친 수(three)를 묻는 질문으로 바꾸세요: There are three cafés on this street.",
        source: "There are three cafés on this street.", answers: ["How many cafés are there on this street?"],
        feedback: fb("숫자를 묻는 질문은 How many + 명사 + are there + 장소?", "How many … are there …?", "there are가 are there로 순서가 바뀝니다.", "How many people are there in your family?", "가족이 몇 명이에요?"),
      },
      {
        id: `${U}-l6-e6`, type: "mcq", tags: ["grammar:there-is-are"], prompt: "Which sentence is correct?",
        options: [
          { text: "There is many people in the park.", why: "many people은 복수이므로 are입니다." },
          { text: "There are many people in the park.", why: "정답." },
          { text: "There have many people in the park.", why: "There 구문에는 have를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("people은 복수 명사입니다(person의 복수). 따라서 There are.", "people = 복수", "-s가 없어도 복수인 명사(people, children)에 주의하세요.", "There are a lot of children here.", "여기 아이들이 많다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:there-is-are"], source: "이 건물에 엘리베이터 있어요?",
        answers: ["Is there an elevator in this building?", "Is there a lift in this building?", "Is there an elevator in this building"],
        feedback: fb("단수 질문 Is there + an + elevator. elevator는 모음으로 시작해 an.", "Is there an …?", "영국에서는 lift라고 합니다.", "Is there a restroom on this floor?", "이 층에 화장실 있어요?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a neighbourhood guide", titleKo: "읽기: 동네 안내문",
    objective: "거리 안내문을 읽고 장소의 위치 관계(next to, opposite, behind, between)를 머릿속 지도로 그립니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "vocab:next-to"], passage: GUIDE, question: "What is next to the supermarket?",
        options: [
          { text: "A bakery", why: "정답: 'Next to the supermarket, there's a bakery.'" },
          { text: "The library", why: "도서관은 빵집 맞은편입니다." },
          { text: "A bank", why: "Maple Street에는 은행이 없습니다." },
        ],
        answer: 0,
        feedback: fb("Next to the supermarket이 문장 앞에 나오고 there's a bakery가 이어집니다. 장소 표현이 앞에 올 수도 있습니다.", "Next to X, there's Y.", "전치사구가 문장 앞에 나와도 뜻은 같습니다.", "Behind the school, there's a river.", "학교 뒤에는 강이 있다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:behind"], passage: GUIDE, question: "Where is the park?",
        options: [
          { text: "Opposite the bakery", why: "빵집 맞은편은 도서관입니다." },
          { text: "Behind the library", why: "정답: 'there's a park behind the library.'" },
          { text: "Near the station", why: "역 근처에 있는 것은 은행 두 곳입니다." },
        ],
        answer: 1,
        feedback: fb("위치 관계를 차례로 연결하세요: 마트 → 옆에 빵집 → 맞은편에 도서관 → 뒤에 공원.", "behind the library", "위치 설명 글은 간단한 그림을 그리며 읽으면 정확해집니다.", "The parking lot is behind the store.", "주차장은 가게 뒤에 있다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:there-is-are"], passage: GUIDE, question: "Is there a bank on Maple Street?",
        options: [
          { text: "Yes, there are two.", why: "두 은행은 역 근처에 있습니다." },
          { text: "No, there isn't.", why: "정답: 'There isn't a bank on Maple Street.'" },
          { text: "Yes, next to the café.", why: "café 옆에 은행이 있다는 말은 없습니다. There isn't a bank가 직접적인 답입니다." },
        ],
        answer: 1,
        feedback: fb("There isn't a bank on Maple Street, but there are two banks near the station. but 앞뒤의 장소가 다릅니다.", "There isn't … but there are …", "질문의 장소(on Maple Street)를 정확히 확인하세요.", "There isn't a gym here, but there's one downtown.", "여기엔 헬스장이 없지만 시내에는 있다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:between"], passage: GUIDE, question: "Where is the best café?",
        options: [
          { text: "Between the bookshop and the flower shop", why: "정답." },
          { text: "On the corner", why: "모퉁이에 있는 것은 마트입니다." },
          { text: "Next to the bank", why: "은행은 역 근처에 있습니다. The best one is 다음의 between … and …를 읽으세요." },
        ],
        answer: 0,
        feedback: fb("between A and B = A와 B 사이에.", "between the bookshop and the flower shop", "The best one에서 one은 café를 대신합니다.", "The red one is mine.", "빨간 거 내 거야."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: GUIDE, question: "Which is TRUE about the supermarket?",
        options: [
          { text: "It closes at night.", why: "본문은 24시간 영업이라고 합니다." },
          { text: "It is open all day and night.", why: "정답: 'It's open 24 hours.'" },
          { text: "It is next to the station.", why: "마트는 모퉁이(on the corner)에 있습니다." },
        ],
        answer: 1,
        feedback: fb("open 24 hours = 24시간 영업 = 하루 종일 연다.", "open 24 hours", "on the corner = 모퉁이에.", "The pharmacy is open until 10 p.m.", "약국은 밤 10시까지 연다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: where is the bank?", titleKo: "듣기: 은행이 어디예요",
    objective: "길을 묻고 답하는 짧은 대화를 듣고 장소의 위치와 거리를 정확히 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:there-is-are"],
        audio: "Excuse me, is there a pharmacy near here?", answers: ["Excuse me, is there a pharmacy near here?", "Excuse me is there a pharmacy near here"],
        feedback: fb("길을 물을 때는 Excuse me로 시작해 Is there a … near here?로 묻습니다.", "Excuse me, is there a …?", "pharmacy는 [파머시], ph가 /f/ 소리입니다.", "Excuse me, where is the station?", "실례합니다, 역이 어디예요?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:opposite"],
        audio: "Yes, there's one opposite the post office.", options: ["우체국 옆", "우체국 맞은편", "우체국 뒤"], answers: ["우체국 맞은편"],
        feedback: fb("opposite = 맞은편. there's one의 one은 앞에서 물은 pharmacy를 가리킵니다.", "opposite the post office", "one은 같은 종류의 '하나'를 대신하는 말입니다.", "Is there an ATM? — Yes, there's one inside.", "ATM 있어요? — 네, 안에 하나 있어요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "It's about a ten-minute walk.", options: ["걸어서 약 10분", "버스로 10분", "걸어서 약 2분"], answers: ["걸어서 약 10분"],
        feedback: fb("a ten-minute walk = 걸어서 10분 거리. minute에 -s가 없는 것은 형용사처럼 쓰였기 때문입니다.", "a ten-minute walk", "about은 '약, 대략'입니다.", "It's a five-minute drive.", "차로 5분 거리예요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:between"],
        audio: "The bakery is between the bank and the café.", answers: ["The bakery is between the bank and the café", "The bakery is between the bank and the cafe"],
        feedback: fb("between A and B 구조를 들으면 두 장소를 모두 적어야 합니다.", "between A and B", "between의 강세는 뒤 음절: be-TWEEN.", "The shop is between two banks.", "그 가게는 은행 두 곳 사이에 있다."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:there-is-are"],
        audio: "Sorry, there aren't any banks around here. Try the main street.", options: ["There are many banks here.", "There are no banks nearby.", "The bank is closed."], answers: ["There are no banks nearby."],
        feedback: fb("there aren't any = 하나도 없다. around here = 이 근처에.", "there aren't any … around here", "Sorry로 시작하는 대답은 대개 '없다'는 소식입니다.", "There aren't any toilets on this floor.", "이 층에는 화장실이 없어요."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "type", tags: ["listening", "vocab:in-front-of"],
        audio: "I'll meet you in front of the library.", answers: ["I'll meet you in front of the library", "I will meet you in front of the library"],
        feedback: fb("in front of는 [인프런터브]처럼 이어서 들립니다.", "in front of + 장소", "약속 장소를 정할 때 가장 흔한 표현입니다.", "Meet me in front of exit 2.", "2번 출구 앞에서 만나."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: my street", titleKo: "쓰기: 우리 동네 거리",
    objective: "There is/are와 장소 전치사를 써서 자신의 거리를 소개하는 글을 5~6문장으로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:there-is-are"], sentence: "There is two bakeries and a bank.",
        answers: ["There are two bakeries and a bank"],
        feedback: fb("나열할 때 be동사는 바로 뒤 첫 명사에 맞춥니다. two bakeries → are.", "There are two … and a …", "순서를 바꾸면 There's a bank and two bakeries도 가능합니다.", "There's a sofa and two chairs.", "소파 하나와 의자 두 개가 있다."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "vocab:opposite"], ko: "우리 집 맞은편에 작은 공원이 있다.",
        words: ["There's", "a", "small", "park", "opposite", "my", "house"], answers: ["There's a small park opposite my house"],
        feedback: fb("There's + 무엇 + 전치사 + 기준 장소 순서입니다.", "There's a … opposite …", "형용사(small)는 명사 앞에 둡니다.", "There's a big tree in front of my school.", "우리 학교 앞에 큰 나무가 있다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:there-is-are"],
        prompt: "Describe your street or neighbourhood in 5–6 sentences.",
        promptKo: "우리 동네(거리)를 5~6문장으로 소개하세요. There is와 There are를 모두 쓰고, 장소 전치사 2개 이상, 없는 것 하나(There isn't…)를 넣으세요.",
        minWords: 40,
        requirements: [
          { pattern: "\\b(there is|there's)\\b", label: "There is / There's" },
          { pattern: "\\bthere are\\b", label: "There are" },
          { pattern: "\\b(next to|opposite|behind|in front of|between|near|across from)\\b[\\s\\S]*\\b(next to|opposite|behind|in front of|between|near|across from)\\b", label: "장소 전치사 2개 이상" },
          { pattern: "\\b(there isn't|there aren't|there is no|there are no|there's no)\\b", label: "없는 것 (There isn't …)" },
        ],
        sample: "I live on a busy street in Mapo. There's a big supermarket next to my building. There are three cafés on my street, and my favourite one is opposite the bus stop. There's a small park behind the school. There isn't a library near my house, so I study at a café. I like my street.",
        feedback: fb("동네 소개는 가까운 곳부터 차례로 There is/are + 위치로 쓰고, 없는 것과 그 결과(so…)로 마무리하면 좋습니다.", "There is/are + 장소 + 전치사구", "is/are가 뒤 명사와 맞는지, 전치사 뒤 of 사용이 맞는지 점검하세요.", "There isn't a gym, so I run in the park.", "헬스장이 없어서 공원에서 달린다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 5 exam", titleKo: "5단원 시험",
    objective: "장소 어휘, There is/are, 장소 전치사, 복수형 -s 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:there-is-are"], sentence: "There ___ some water in the bottle.",
        answers: ["is", "'s"], traps: { are: "water는 셀 수 없는 명사라 단수 취급(is)합니다." },
        feedback: fb("셀 수 없는 명사(water)는 There is.", "There is + 셀 수 없는 명사", "some이 있어도 단수 취급은 그대로입니다.", "There's some bread on the table.", "식탁 위에 빵이 좀 있다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["vocab:opposite"], prompt: "Choose the correct sentence.",
        options: [
          { text: "The bank is opposite of the school.", why: "전치사 opposite 뒤에 of를 쓰지 않습니다." },
          { text: "The bank is opposite the school.", why: "정답." },
          { text: "The bank is in opposite the school.", why: "in이 필요 없습니다." },
        ],
        answer: 1,
        feedback: fb("opposite, behind, near는 of 없이, in front of는 of와 함께 씁니다.", "opposite + 장소", "of가 필요한 것: in front of, at the back of.", "The café is near the park.", "카페는 공원 근처에 있다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:there-is-are"], sentence: "Is there any shops on this street?",
        answers: ["Are there any shops on this street"],
        feedback: fb("shops는 복수 → Are there any …?", "Are there any + 복수?", "any 뒤 명사가 복수면 Are.", "Are there any trains tonight?", "오늘 밤 기차 있어요?"),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:library"], sentence: "I borrow books from the ___ every week.",
        answers: ["library"], traps: { bookstore: "서점에서는 책을 사지, 빌리지 않습니다.", bookshop: "서점에서는 책을 삽니다." },
        feedback: fb("책을 빌리는 곳은 library.", "borrow from the library", "library ≠ 서점.", "The library has a quiet study room.", "도서관에는 조용한 열람실이 있다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:there-is-are"], prompt: "\"Are there any cafés here?\" — \"___\"",
        options: [
          { text: "Yes, they are.", why: "There 질문에는 there로 답합니다." },
          { text: "Yes, there are.", why: "정답." },
          { text: "Yes, there is.", why: "질문이 복수(Are there)이므로 are." },
        ],
        answer: 1,
        feedback: fb("Are there…?의 짧은 대답은 Yes, there are / No, there aren't.", "Yes, there are.", "질문의 be동사를 그대로 대답에 씁니다.", "Is there a lift? — No, there isn't.", "엘리베이터 있어요? — 아니요."),
      },
      {
        id: `${U}-ex-e6`, type: "order", tags: ["vocab:between"], ko: "주차장은 호텔과 병원 사이에 있다.",
        words: ["The", "parking", "lot", "is", "between", "the", "hotel", "and", "the", "hospital"], answers: ["The parking lot is between the hotel and the hospital"],
        feedback: fb("특정한 주차장의 위치는 'The … is + 전치사구'로 말합니다.", "between A and B", "There is로 시작하지 않는 이유: '그 주차장'이라는 특정한 대상이기 때문입니다.", "The gym is between the bank and the café.", "헬스장은 은행과 카페 사이에 있다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:plural-s"],
        audio: "There are three churches.", options: ["three church", "three churches"], answers: ["three churches"],
        feedback: fb("churches는 /ɪz/가 붙어 음절이 하나 늘어난 [처치즈]로 들립니다.", "church → churches /ˈtʃɜːrtʃɪz/", "/ɪz/는 비교적 잘 들리는 복수 표시입니다.", "There are two buses.", "버스가 두 대 있다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: GUIDE, question: "How many cafés are there on Maple Street?",
        options: [
          { text: "One", why: "The best one은 그중 가장 좋은 카페를 말합니다." },
          { text: "Two", why: "2는 역 근처 은행의 수입니다." },
          { text: "Three", why: "정답: 'There are also three cafés.'" },
        ],
        answer: 2,
        feedback: fb("숫자는 There are 뒤에 나옵니다.", "There are three cafés.", "숫자가 여러 개 나오는 글은 무엇의 숫자인지 짝지어 읽으세요.", "There are four bedrooms.", "침실이 네 개 있다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:plural-s"],
        target: "There are two banks, three cafés, and four buses.",
        feedback: fb("banks /s/, cafés /z/, buses /ɪz/를 구별하며 나열 억양으로 말하세요.", "/s/ · /z/ · /ɪz/", "앞 항목은 올리고 마지막 buses에서 내립니다.", "There are cats, dogs, and horses.", "고양이, 개, 말이 있다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:there-is-are", "vocab:near"], source: "우리 집 근처에는 지하철역이 없어요.",
        answers: ["There isn't a subway station near my house", "There's no subway station near my house", "There is no subway station near my house", "There isn't a subway station near my home"],
        feedback: fb("없는 것은 There isn't a … / There's no …, '근처에'는 near(+ 장소).", "There isn't a … near …", "near 뒤에 to를 쓰지 않습니다.", "There isn't a hospital near here.", "이 근처에는 병원이 없어요."),
      },
    ],
  },
];
