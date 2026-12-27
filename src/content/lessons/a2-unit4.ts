import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u4";

const RECORDS =
  "Our planet is full of amazing records. The highest mountain in the world is Mount Everest, at 8,849 metres. Climbing it is one of the most dangerous adventures on Earth, but hundreds of people try every year.\nThe Pacific is the largest and deepest ocean. It is bigger than all the land on Earth together. The Sahara is the biggest hot desert, but it is not the biggest desert of all. That record goes to Antarctica, because a desert is a place with very little rain or snow.\nAntarctica is also the coldest place on the planet. In 1983, scientists at a station there recorded a temperature of minus 89.2 degrees Celsius. The largest island is Greenland. It is huge, but its population is tiny: only about 57,000 people live there.";

export const a2Unit4: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Records and extremes", titleKo: "기록과 극한 표현",
    objective: "기록과 극한을 말할 때 쓰는 단어(record, famous, popular, ancient, huge, tiny)를 자연스러운 짝과 함께 익힙니다.",
    vocabIds: ["record", "famous", "popular", "ancient", "huge", "tiny"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "fill", tags: ["vocab:famous"], sentence: "Jeonju is famous ___ bibimbap.",
        answers: ["for"], traps: { with: "'~로 유명하다'는 famous for입니다.", by: "famous by는 쓰지 않습니다." },
        feedback: fb("어떤 것 때문에 유명한지는 famous for + 명사로 말합니다.", "be famous for + 명사", "known for(~로 알려진)도 같은 전치사를 씁니다.", "Busan is famous for its beaches.", "부산은 해변으로 유명하다."),
      },
      {
        id: `${U}-l1-e2`, type: "mcq", tags: ["vocab:record"], prompt: "She ran faster than anyone before. She ___ the world record.",
        options: [
          { text: "broke", why: "정답. 기존 기록을 넘어서면 break a record입니다." },
          { text: "made", why: "make a record는 '음반을 내다'라는 뜻으로 들릴 수 있습니다." },
          { text: "won", why: "win은 경기·상에 씁니다. 기록에는 쓰지 않습니다." },
        ],
        answer: 0,
        feedback: fb("기록을 깨는 것은 break a record, 새 기록을 세우는 것은 set a record입니다.", "break / set a record", "명사 record는 앞 강세 [레커드]입니다.", "He set a new record in the 100 metres.", "그는 100미터에서 신기록을 세웠다."),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:popular"], sentence: "This app is very popular to teenagers.",
        answers: ["This app is very popular with teenagers", "This app is very popular among teenagers"],
        feedback: fb("'~에게 인기 있다'는 popular with (또는 among) + 사람입니다.", "popular with + 사람", "to를 쓰면 틀립니다. 전치사까지 한 덩어리로 외우세요.", "The café is popular with students.", "그 카페는 학생들에게 인기 있다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:huge", "vocab:tiny"], prompt: "Which pair are opposites?",
        options: [
          { text: "huge – tiny", why: "정답. 엄청 큰 ↔ 아주 작은." },
          { text: "ancient – old", why: "둘 다 '오래된'이라는 비슷한 뜻입니다." },
          { text: "famous – popular", why: "famous와 popular는 '유명한, 인기 있는'으로 비슷한 뜻입니다. 반대말은 huge와 tiny입니다." },
        ],
        answer: 0,
        feedback: fb("huge(엄청 큰)와 tiny(아주 작은)는 크기의 양 끝을 나타내는 반대말입니다.", "huge ↔ tiny", "이런 강한 형용사에는 very를 붙이지 않습니다: very huge ✗.", "Their house is huge, but the garden is tiny.", "그들의 집은 엄청 크지만 정원은 아주 작다."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:ancient"], sentence: "Gyeongju has many ___ tombs from the Silla period.",
        answers: ["ancient"], traps: { old: "old도 가능하지만, 천 년이 넘은 유적에는 ancient가 더 정확합니다.", modern: "신라 시대 무덤은 현대적이지 않습니다." },
        feedback: fb("수백, 수천 년 된 역사적인 것은 ancient로 묘사합니다.", "ancient + 유적·도시·역사", "발음은 [에인션트]입니다.", "Rome is an ancient city.", "로마는 고대 도시다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:popular"], ko: "이것이 저희 가게에서 가장 인기 있는 메뉴예요.",
        words: ["This", "is", "our", "most", "popular", "dish"], answers: ["This is our most popular dish"],
        feedback: fb("소유격(our)이 있으면 the 대신 소유격 + most + 형용사를 씁니다.", "our most popular + 명사", "the our most ✗. the와 소유격은 함께 쓰지 않습니다.", "It's my favorite place.", "내가 가장 좋아하는 곳이야."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:tiny"], source: "내 첫 아파트는 아주 작았어.",
        answers: ["My first apartment was tiny", "My first flat was tiny", "My first apartment was very small", "My first flat was very small"],
        feedback: fb("tiny는 '아주 작은'이라는 뜻이라 very small 대신 한 단어로 말할 수 있습니다.", "tiny = very small", "강한 형용사를 쓰면 문장이 더 생생해집니다.", "The bathroom was tiny.", "욕실이 아주 작았다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Superlatives", titleKo: "최상급",
    objective: "the + -est와 the most로 '가장 ~한'을 말하고, 불규칙 최상급과 범위(in / of), one of the + 복수 명사를 씁니다.",
    grammarTopicId: "superlatives",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:superlatives"], sentence: "Seoul is the ___ city in Korea. (big)",
        answers: ["biggest"], traps: { bigest: "단모음 + 단자음으로 끝나면 자음을 겹칩니다: biggest.", "most big": "1음절 형용사는 -est입니다." },
        feedback: fb("big은 자음을 겹쳐 the biggest가 됩니다.", "big → bigger → the biggest", "hot → the hottest, thin → the thinnest도 같은 규칙입니다.", "August is the hottest month.", "8월이 가장 더운 달이다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:superlatives"], sentence: "It's the ___ palace in Seoul. (famous)",
        answers: ["most famous"], traps: { famousest: "2음절 이상 형용사는 the most + 형용사입니다.", "more famous": "여럿 중 '가장'이면 최상급 most입니다." },
        feedback: fb("famous는 2음절이라 the most famous입니다.", "the most + 긴 형용사", "비교급이 more면 최상급은 most입니다.", "It's the most expensive hotel in town.", "그곳이 시내에서 가장 비싼 호텔이다."),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:superlatives"], sentence: "Hallasan is highest mountain in South Korea.",
        answers: ["Hallasan is the highest mountain in South Korea"],
        feedback: fb("최상급 앞에는 the가 필요합니다.", "the + 최상급", "한국어에는 관사가 없어 the를 빠뜨리기 쉽습니다. 최상급을 쓸 때마다 the를 확인하세요.", "Jeju is the largest island in Korea.", "제주는 한국에서 가장 큰 섬이다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:superlatives"], prompt: "The Nile is one of the longest ___ in the world.",
        options: [
          { text: "river", why: "one of the 뒤에는 복수 명사가 와야 합니다." },
          { text: "rivers", why: "정답. one of the + 최상급 + 복수 명사." },
          { text: "river's", why: "소유격이 아니라 복수형이 필요합니다." },
        ],
        answer: 1,
        feedback: fb("'가장 ~한 것들 중 하나'는 여러 개 중 하나이므로 복수 명사를 씁니다.", "one of the + 최상급 + 복수 명사", "주어가 one이면 동사는 단수: One of the rivers is …", "It's one of the best films of the year.", "올해 최고의 영화 중 하나다."),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:superlatives"], prompt: "Choose the correct phrase: \"the coldest day ___ the year\"",
        options: [
          { text: "in", why: "in은 장소나 집단에 씁니다(in the world)." },
          { text: "of", why: "정답. 기간이나 복수 집단 범위에는 of를 씁니다." },
          { text: "from", why: "최상급의 범위에는 from을 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("최상급 범위: 장소·집단은 in, 기간·복수는 of입니다.", "in the world / of the year / of all", "the best of all(모든 것 중 최고)도 함께 외우세요.", "It was the happiest day of my life.", "내 인생에서 가장 행복한 날이었다."),
      },
      {
        id: `${U}-l2-e6`, type: "transform", tags: ["grammar:superlatives"], instruction: "Use the superlative of 'bad'.", source: "That was a very bad movie. No movie was worse.",
        answers: ["That was the worst movie", "That was the worst movie ever", "It was the worst movie", "That was the worst movie of all"],
        feedback: fb("bad의 최상급은 불규칙 the worst입니다.", "bad → worse → the worst", "good → better → the best와 짝지어 외우세요.", "It was the worst traffic of the year.", "올해 최악의 교통 체증이었다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:superlatives"], source: "그는 우리 반에서 가장 키가 커.",
        answers: ["He is the tallest in our class", "He's the tallest in our class", "He is the tallest student in our class", "He's the tallest student in our class", "He's the tallest person in our class", "He is the tallest in my class", "He's the tallest in my class", "He's the tallest student in my class"],
        feedback: fb("집단(우리 반) 안에서의 최고는 the + 최상급 + in + 집단입니다.", "the tallest in our class", "명사(student)는 생략할 수 있습니다.", "She's the youngest in my family.", "그녀는 우리 가족 중 막내다."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: stress in superlatives", titleKo: "발음: 최상급의 강세",
    objective: "최상급에서 형용사 원래의 강세를 유지하고 -est를 약한 /ɪst/로 붙이며, 모음 앞 the를 /ði/로 발음합니다.",
    pronunciationId: "superlative-stress",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:superlative-stress"], prompt: "Where is the stress in 'the happiest'?",
        options: [
          { text: "the HAP-pi-est", why: "정답. 원래 형용사 HAPpy의 강세가 그대로 유지됩니다." },
          { text: "the hap-pi-EST", why: "-est는 약하게 /ɪst/로 붙입니다. 강세를 받지 않습니다." },
          { text: "THE hap-pi-est", why: "the는 기능어라 약하게 말합니다." },
        ],
        answer: 0,
        feedback: fb("어미 -est를 붙여도 형용사의 강세 위치는 바뀌지 않습니다.", "HAPpy → HAPpiest", "강세 음절을 길고 높게, -est는 짧게 말하세요.", "the EAsiest way", "가장 쉬운 방법"),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:superlative-stress", "listening"],
        audio: "It's the oldest building in the city.", options: ["the oldest", "the older"], answers: ["the oldest"],
        feedback: fb("-est의 /st/가 들리고, 모음 앞 the가 /ði/[디]로 발음됩니다.", "the oldest /ði ˈoʊldɪst/", "비교급 older는 than과, 최상급 oldest는 the와 짝을 이룹니다.", "the easiest question", "가장 쉬운 질문"),
      },
      {
        id: `${U}-l3-e3`, type: "mcq", tags: ["pron:superlative-stress"], prompt: "How is 'the' pronounced in 'the highest'?",
        options: [
          { text: "/ðə/ [더]", why: "정답. highest는 자음 소리 /h/로 시작하므로 /ðə/입니다." },
          { text: "/ði/ [디]", why: "/ði/는 모음 소리 앞에서 씁니다(the oldest)." },
          { text: "/de/ [데]", why: "th를 /d/로 바꾸면 안 됩니다." },
        ],
        answer: 0,
        feedback: fb("the는 다음 단어의 첫 '소리'로 결정됩니다. h가 소리 나면 자음이라 /ðə/입니다.", "자음 소리 앞 /ðə/ · 모음 소리 앞 /ði/", "the hour처럼 h가 묵음이면 /ði/입니다.", "the best / the oldest", "최고의 / 가장 오래된"),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:superlative-stress", "listening"],
        audio: "It's the most expensive one.", options: ["the most expensive", "the more expensive"], answers: ["the most expensive"],
        feedback: fb("most는 /moʊst/로 입술을 둥글게 오므리는 [모우스트]입니다. more는 /mɔːr/로 r로 끝납니다.", "most /moʊst/ ≠ more /mɔːr/", "강세는 형용사의 -PEN-에 가장 크게 옵니다.", "the most beautiful view", "가장 아름다운 경치"),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:superlative-stress", "speaking"],
        target: "It's the biggest city in the country.",
        feedback: fb("biggest city에서 t가 거의 사라져 [비기스시티]처럼 이어집니다. BIG과 CI-에 강세를 두세요.", "the BIGgest CIty", "-est 뒤에 [으]를 붙이지 않도록 짧게 끊으세요.", "the fastest train", "가장 빠른 기차"),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:superlative-stress", "speaking"],
        target: "It's the most beautiful place I've ever seen.",
        feedback: fb("the most BEAU-tiful에서 강세는 BEAU-, 끝의 SEEN도 강하게 말합니다. I've ever는 [아이브에버]로 이어집니다.", "the most BEAUtiful PLACE I've ever SEEN", "most의 t는 뒤 자음 앞에서 약해집니다.", "the most amazing trip", "가장 놀라운 여행"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Your best experience", titleKo: "말하기: 최고의 경험",
    objective: "지금까지의 최고·최악의 경험을 최상급과 I've ever로 말하고, 언제·왜를 덧붙여 질문에 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:superlative-ever"],
        target: "It was the best trip I've ever taken.",
        feedback: fb("the best trip과 I've ever taken을 한 호흡으로 이어 말하세요.", "the best + 명사 + I've ever + 과거분사", "take a trip이라서 과거분사는 taken입니다.", "It was the best meal I've ever had.", "내가 먹어 본 식사 중 최고였다."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:superlative-ever"],
        target: "What's the best food you've ever eaten?", promptKo: "The best food I've ever eaten is/was …로 시작해서 답하세요.",
        requirements: [
          { pattern: "\\bthe best\\b", label: "the best" },
          { pattern: "\\b(i've|i have) ever\\b", label: "I've ever + 과거분사" },
        ],
        feedback: fb("질문의 구조를 그대로 받아 The best food I've ever eaten was …로 답하면 쉽습니다.", "The best … I've ever eaten was …", "eat의 과거분사는 eaten입니다(ate ✗).", "The best food I've ever eaten was my mom's kimchi stew.", "내가 먹어 본 최고의 음식은 엄마의 김치찌개였다."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:superlatives"],
        target: "When was the happiest day of your life?", promptKo: "가장 행복했던 날을 말하세요. 예: The happiest day of my life was my graduation.",
        requirements: [
          { pattern: "\\bthe happiest\\b|\\bmy happiest\\b", label: "the happiest" },
          { pattern: "\\b(was|when)\\b", label: "과거 (was / when …)" },
        ],
        feedback: fb("the happiest day of my life처럼 기간 범위는 of로 말합니다.", "the happiest day of my life", "happy → the happiest (y → iest).", "The happiest day of my life was when my son was born.", "내 인생에서 가장 행복한 날은 아들이 태어난 날이었다."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "grammar:superlative-ever"],
        target: "What's the most beautiful place you've ever visited?", promptKo: "가 본 곳 중 가장 아름다운 곳과 이유를 말하세요.",
        requirements: [
          { pattern: "\\bthe most\\b", label: "the most …" },
          { pattern: "\\b(because|the view|it was|it's)\\b", label: "이유나 묘사" },
        ],
        feedback: fb("장소를 말한 뒤 because 또는 It was …로 이유를 덧붙이세요.", "The most beautiful place I've ever visited is … because …", "visited 대신 been to도 자연스럽습니다.", "The most beautiful place I've ever been to is Jeju because of the sea.", "가 본 곳 중 가장 아름다운 곳은 바다 때문에 제주야."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:superlatives"],
        target: "What was the worst day you've had this year?", promptKo: "올해 최악의 날과 무슨 일이 있었는지 말하세요.",
        requirements: [
          { pattern: "\\bthe worst\\b", label: "the worst" },
        ],
        feedback: fb("bad의 최상급 the worst로 최악의 경험을 말하고, 과거형으로 무슨 일이 있었는지 덧붙이세요.", "The worst day was … I …", "worst [워r스트]는 혀를 말아 발음합니다.", "The worst day was when I lost my wallet.", "최악의 날은 지갑을 잃어버린 날이었다."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:superlative-ever"],
        audio: "That was the scariest thing I've ever done.",
        answers: ["That was the scariest thing I've ever done", "That was the scariest thing I have ever done"],
        feedback: fb("scary → the scariest, do → done. I've ever done은 '지금까지 해 본'입니다.", "the scariest thing I've ever done", "done은 do의 과거분사입니다(did ✗).", "It was the hardest thing I've ever done.", "내가 해 본 일 중 가장 힘들었다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Geography", titleKo: "지리",
    objective: "지리 기록을 말할 때 쓰는 명사(mountain, river, ocean, desert, island, population)와 the의 쓰임을 익힙니다.",
    vocabIds: ["mountain", "river", "ocean", "desert", "island", "population"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:island"], prompt: "Jeju is a big ___. You need a plane or a boat to get there.",
        options: [
          { text: "island", why: "정답. 바다로 둘러싸인 땅이라 비행기나 배가 필요합니다." },
          { text: "desert", why: "사막은 비가 거의 오지 않는 건조한 곳입니다." },
          { text: "river", why: "강은 흐르는 물로, 그 위에 갈 수 있는 땅이 아닙니다." },
        ],
        answer: 0,
        feedback: fb("바다로 둘러싸인 땅은 island입니다. s는 소리가 나지 않습니다.", "island [아일런드]", "'섬에서'는 on the island입니다.", "We stayed on a small island.", "우리는 작은 섬에 머물렀다."),
      },
      {
        id: `${U}-l5-e2`, type: "correct", tags: ["vocab:desert"], sentence: "It never rains in the dessert.",
        answers: ["It never rains in the desert", "It almost never rains in the desert"],
        feedback: fb("사막은 desert(s 하나, 앞 강세)이고, dessert(s 두 개, 뒤 강세)는 디저트입니다.", "DEsert 사막 / desSERT 디저트", "디저트는 달콤해서 s가 하나 더 있다고 기억하세요.", "Let's have ice cream for dessert.", "후식으로 아이스크림 먹자."),
      },
      {
        id: `${U}-l5-e3`, type: "fill", tags: ["vocab:population"], sentence: "China and India have very ___ populations.",
        answers: ["large", "big", "huge"], traps: { many: "population은 many가 아니라 large / small로 말합니다.", much: "much는 셀 수 없는 양에 씁니다. 인구의 크기는 large입니다." },
        feedback: fb("인구가 많다는 large population, 적다는 small population입니다.", "a large / small population", "'인구가 몇 명이다'는 a population of + 숫자.", "The town has a population of 20,000.", "그 도시의 인구는 2만 명이다."),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:river"], prompt: "Which is correct?",
        options: [
          { text: "Han River is beautiful at night.", why: "강 이름 앞에는 the가 필요합니다." },
          { text: "The Han River is beautiful at night.", why: "정답. 강·바다·대양 이름 앞에는 the를 씁니다." },
          { text: "The Han river are beautiful at night.", why: "강 하나이므로 is입니다." },
        ],
        answer: 1,
        feedback: fb("강, 바다, 대양, 사막 이름 앞에는 the를 붙입니다. 산과 섬 하나의 이름에는 보통 붙이지 않습니다.", "the Han River, the Pacific, the Sahara / Mount Halla, Jeju", "산맥이나 섬 무리는 복수라 the를 씁니다: the Alps, the Philippines.", "The Nile flows through Egypt.", "나일강은 이집트를 지나 흐른다."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:mountain"], sentence: "We ___ the mountain in five hours.",
        answers: ["climbed"], traps: { rode: "산을 '오르다'는 climb입니다.", went: "went 뒤에는 up이나 to가 필요합니다: went up the mountain." },
        feedback: fb("산을 오르는 것은 climb (a mountain)입니다. b는 소리가 나지 않습니다.", "climb a mountain [클라임]", "등산하러 가다는 go hiking도 자주 씁니다.", "We climbed Bukhansan last Sunday.", "우리는 지난 일요일에 북한산에 올랐다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:ocean"], ko: "태평양은 세계에서 가장 깊은 대양이다.",
        words: ["The", "Pacific", "is", "the", "deepest", "ocean", "in", "the", "world"], answers: ["The Pacific is the deepest ocean in the world"],
        feedback: fb("대양 이름(the Pacific)과 최상급(the deepest) 모두 the가 필요합니다.", "the + 대양 이름 / the + 최상급", "deep → the deepest (모음 두 개라 자음을 겹치지 않음).", "Lake Baikal is the deepest lake in the world.", "바이칼호는 세계에서 가장 깊은 호수다."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:island"], source: "제주는 한국에서 가장 큰 섬이야.",
        answers: ["Jeju is the biggest island in Korea", "Jeju is the largest island in Korea", "Jeju is the biggest island in South Korea", "Jeju is the largest island in South Korea", "Jeju Island is the biggest island in Korea", "Jeju Island is the largest island in Korea"],
        feedback: fb("the + 최상급 + 명사 + in + 장소의 순서입니다.", "the largest island in Korea", "지리 기록에는 biggest보다 largest를 더 자주 씁니다.", "Greenland is the largest island in the world.", "그린란드는 세계에서 가장 큰 섬이다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "the + superlative + I've ever…", titleKo: "최상급 + I've ever",
    objective: "the + 최상급 + 명사 + I've ever + 과거분사로 지금까지의 경험 중 최고·최악을 말하고, 같은 구조로 질문합니다.",
    grammarTopicId: "superlative-ever",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:superlative-ever"], sentence: "This is the best pizza I've ever ___. (have)",
        answers: ["had"], traps: { have: "I've ever 뒤에는 과거분사가 옵니다.", haved: "have의 과거분사는 had입니다." },
        feedback: fb("have의 과거분사는 had입니다. I've ever had = 지금까지 먹어 본.", "have → had → had", "음식·음료에는 eaten / drunk 대신 had를 자주 씁니다.", "It's the best tea I've ever had.", "내가 마셔 본 차 중 최고다."),
      },
      {
        id: `${U}-l6-e2`, type: "correct", tags: ["grammar:superlative-ever"], sentence: "It's the funniest movie I've ever saw.",
        answers: ["It's the funniest movie I've ever seen", "It is the funniest movie I have ever seen"],
        feedback: fb("I've(have) 뒤에는 과거형 saw가 아니라 과거분사 seen이 옵니다.", "see → saw → seen", "현재완료 = have + 과거분사. 과거형과 과거분사가 다른 동사를 특히 주의하세요.", "It's the worst book I've ever read.", "내가 읽은 책 중 최악이다."),
      },
      {
        id: `${U}-l6-e3`, type: "order", tags: ["grammar:superlative-ever"], ko: "그녀는 내가 만나 본 사람 중 가장 친절해.",
        words: ["She's", "the", "kindest", "person", "I've", "ever", "met"], answers: ["She's the kindest person I've ever met"],
        feedback: fb("the + 최상급 + 명사 뒤에 I've ever + 과거분사를 붙입니다.", "the kindest person I've ever met", "meet → met → met.", "He's the smartest person I've ever worked with.", "그는 내가 같이 일해 본 사람 중 가장 똑똑하다."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:superlative-ever"], prompt: "Where does 'ever' go?",
        options: [
          { text: "the best film I ever have seen", why: "ever는 have와 과거분사 사이에 옵니다." },
          { text: "the best film I've seen ever", why: "ever를 맨 끝에 두면 어색합니다." },
          { text: "the best film I've ever seen", why: "정답. have + ever + 과거분사." },
        ],
        answer: 2,
        feedback: fb("ever는 have(’ve)와 과거분사 사이에 둡니다.", "I've + ever + 과거분사", "질문에서도 같은 위치: Have you ever been to Japan?", "Have you ever seen snow?", "눈 본 적 있어?"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:superlative-ever"], instruction: "Rewrite using 'the most … I've ever …'.", source: "I've never visited such a beautiful place.",
        answers: ["It's the most beautiful place I've ever visited", "This is the most beautiful place I've ever visited", "It is the most beautiful place I have ever visited", "This is the most beautiful place I have ever visited"],
        feedback: fb("'이렇게 ~한 곳은 처음이다'(never … such)는 '가 본 곳 중 가장 ~하다'(the most … ever)로 바꿀 수 있습니다.", "never … such a + 형용사 = the most + 형용사 … ever", "never와 ever를 함께 쓰지 않도록 주의하세요.", "I've never seen such a big dog. = It's the biggest dog I've ever seen.", "이렇게 큰 개는 처음 봐."),
      },
      {
        id: `${U}-l6-e6`, type: "fill", tags: ["grammar:superlative-ever"], sentence: "It's the hardest test she ___ ever taken.",
        answers: ["has", "'s"], traps: { have: "주어가 she(3인칭 단수)라서 has입니다.", is: "현재완료는 have/has + 과거분사입니다." },
        feedback: fb("3인칭 단수 주어에는 has + ever + 과거분사입니다.", "she has ever taken", "she's ever taken처럼 줄여 쓸 수 있습니다.", "It's the longest walk he's ever done.", "그가 해 본 산책 중 가장 길다."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:superlative-ever"], source: "가 본 곳 중 가장 좋았던 데가 어디야?",
        answers: ["What's the best place you've ever been to?", "What is the best place you have ever been to?", "What's the best place you've ever visited?", "Where is the best place you've ever been?", "What's the best place you've ever been?"],
        feedback: fb("경험을 묻는 질문은 What's the + 최상급 + 명사 + you've ever + 과거분사?입니다.", "What's the best place you've ever been to?", "장소 경험은 been to 또는 visited로 말합니다.", "What's the scariest film you've ever seen?", "본 영화 중 가장 무서운 건 뭐야?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: world records", titleKo: "읽기: 세계 기록",
    objective: "지구의 자연 기록에 관한 글을 읽고 최상급 정보를 정확히 찾으며, 사막의 정의처럼 예상과 다른 사실을 이해합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading", "grammar:superlatives"], passage: RECORDS, question: "How high is Mount Everest?",
        options: [
          { text: "8,849 metres", why: "정답: 'Mount Everest, at 8,849 metres.'" },
          { text: "89.2 metres", why: "89.2는 남극에서 기록된 기온(영하 89.2도)입니다." },
          { text: "57,000 metres", why: "57,000은 그린란드의 인구입니다." },
        ],
        answer: 0,
        feedback: fb("at + 숫자는 높이·속도·온도 등의 수치를 덧붙일 때 씁니다.", "the highest mountain, at 8,849 metres", "숫자 질문은 숫자 옆 단위(metres, degrees, people)를 함께 확인하세요.", "The tower is 555 metres high.", "그 타워는 높이가 555미터다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading"], passage: RECORDS, question: "Which is the biggest desert of all?",
        options: [
          { text: "The Sahara", why: "Sahara는 가장 큰 '더운' 사막입니다. 전체 기록은 아닙니다." },
          { text: "Antarctica", why: "정답: 'That record goes to Antarctica.'" },
          { text: "Greenland", why: "그린란드는 가장 큰 섬입니다." },
        ],
        answer: 1,
        feedback: fb("the biggest hot desert와 the biggest desert of all을 구별해야 합니다. 수식어 하나가 답을 바꿉니다.", "the biggest hot desert ≠ the biggest desert of all", "최상급 앞뒤의 수식어(hot, in Asia)까지 읽으세요.", "It's the biggest city in Europe, but not in the world.", "유럽에서 가장 큰 도시지만 세계에서는 아니다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: RECORDS, question: "Why is Antarctica called a desert?",
        options: [
          { text: "Because it is very hot.", why: "남극은 가장 추운 곳입니다." },
          { text: "Because it has very little rain or snow.", why: "정답: 'a desert is a place with very little rain or snow.'" },
          { text: "Because it has a lot of sand.", why: "본문은 모래가 아니라 강수량으로 사막을 정의합니다." },
        ],
        answer: 1,
        feedback: fb("because 뒤에 사막의 정의(비나 눈이 거의 오지 않는 곳)가 나옵니다.", "a place with very little rain or snow", "Why 질문은 본문의 because를 먼저 찾으세요.", "It's called a desert because it rarely rains.", "비가 거의 오지 않아서 사막이라고 부른다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:population"], passage: RECORDS, question: "What is surprising about Greenland?",
        options: [
          { text: "It is small, but many people live there.", why: "반대입니다. 섬은 크고 인구는 적습니다." },
          { text: "It is huge, but very few people live there.", why: "정답: 'It is huge, but its population is tiny.'" },
          { text: "It is the coldest place on Earth.", why: "가장 추운 곳은 남극입니다." },
        ],
        answer: 1,
        feedback: fb("huge와 tiny라는 반대말이 but으로 연결되어 놀라운 대조를 만듭니다.", "huge, but … tiny", "but 앞뒤의 반대말을 찾으면 글쓴이가 강조하는 점이 보입니다.", "The house is huge, but the rent is low.", "집은 엄청 큰데 월세는 싸다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:comparatives"], passage: RECORDS, question: "What does the text say about the Pacific?",
        options: [
          { text: "It is bigger than all the land on Earth together.", why: "정답. 본문 그대로입니다." },
          { text: "It is smaller than the Sahara.", why: "본문에 그런 비교는 없고 사실도 아닙니다." },
          { text: "It is the second largest ocean.", why: "본문은 the largest and deepest라고 합니다." },
        ],
        answer: 0,
        feedback: fb("최상급(the largest)과 비교급(bigger than)이 함께 쓰여 크기를 강조합니다.", "the largest … / bigger than …", "기록 설명문에서는 최상급과 비교급이 자주 섞여 나옵니다.", "It's bigger than all the other parks together.", "다른 공원들을 모두 합친 것보다 크다."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "grammar:superlatives"], source: "Antarctica is also the coldest place on the planet.",
        answers: ["남극은 또한 지구에서 가장 추운 곳이다", "남극은 지구에서 가장 추운 곳이기도 하다", "남극은 지구상에서 가장 추운 곳이기도 하다", "남극은 또 지구에서 가장 추운 곳이다"],
        feedback: fb("the coldest place on the planet = 지구에서 가장 추운 곳. also는 앞의 기록(가장 큰 사막)에 정보를 더합니다.", "the + 최상급 + on the planet / on Earth", "on Earth, in the world, on the planet은 모두 '세계/지구에서'입니다.", "It's the driest place on Earth.", "지구에서 가장 건조한 곳이다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: a quiz show", titleKo: "듣기: 퀴즈 쇼",
    objective: "한국 지리 퀴즈 쇼를 듣고 최상급 질문과 답을 파악하며, 최상급 문장을 받아 적습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:superlatives"],
        audio: "What's the highest mountain in South Korea?",
        answers: ["What's the highest mountain in South Korea?", "What is the highest mountain in South Korea?", "What's the highest mountain in South Korea"],
        feedback: fb("highest의 gh는 소리가 나지 않아 [하이스트]로 들립니다.", "high → the highest /ˈhaɪɪst/", "퀴즈 질문은 What's the + 최상급 + 명사 + in …? 구조가 대부분입니다.", "What's the longest river in Korea?", "한국에서 가장 긴 강은 뭐야?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:mountain"],
        audio: "That's right! Hallasan, on Jeju Island, is the highest. It's one thousand nine hundred and forty-seven metres high.", options: ["1,497 metres", "1,947 metres", "1,974 metres"], answers: ["1,947 metres"],
        feedback: fb("one thousand nine hundred and forty-seven = 1,947입니다. 영국식은 hundred 뒤에 and를 넣습니다.", "1,947 = one thousand nine hundred and forty-seven", "forty(40)와 fourteen(14)처럼 -ty와 -teen을 구별해서 들으세요.", "It's two thousand and twenty-six.", "2026년이다."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "type", tags: ["listening", "vocab:island"],
        audio: "Jeju is also the largest island in the country.",
        answers: ["Jeju is also the largest island in the country"],
        feedback: fb("the largest island의 -est 뒤 /t/는 다음 모음과 이어져 [라r저스타일런드]처럼 들립니다.", "large → the largest", "island의 s는 묵음입니다.", "It's the largest park in the city.", "그 도시에서 가장 큰 공원이다."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "choose", tags: ["listening", "vocab:river"],
        audio: "Next question. Which is the longest river in South Korea: the Han, the Nakdong, or the Geum?", options: ["The Han", "The Nakdong", "The Geum"], answers: ["The Nakdong"],
        feedback: fb("낙동강은 약 510km로 남한에서 가장 긴 강입니다. 한강은 서울을 지나 유명하지만 더 짧습니다.", "the longest river in South Korea = the Nakdong", "선택 의문문은 A, B, or C 순서로 마지막에서 음이 내려갑니다.", "Which is the biggest: Seoul, Busan, or Incheon?", "서울, 부산, 인천 중 어디가 가장 커?"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "type", tags: ["listening", "grammar:superlatives"],
        audio: "That was the most difficult question of the night.",
        answers: ["That was the most difficult question of the night"],
        feedback: fb("the most difficult는 긴 형용사의 최상급, of the night은 기간 범위입니다.", "the most difficult + of + 기간", "most의 t는 뒤 자음(d) 앞에서 약해집니다.", "It was the most exciting game of the season.", "시즌 중 가장 흥미진진한 경기였다."),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:superlatives"],
        target: "Ask a quiz question about your country.", promptKo: "당신의 나라에 관한 퀴즈 질문을 최상급으로 만들어 말하세요. 예: What's the oldest palace in Seoul?",
        requirements: [
          { pattern: "\\b(what|which|where|who)\\b", label: "의문사 (What / Which …)" },
          { pattern: "\\bthe (most [a-z]+|[a-z]+est|best|worst)\\b", label: "the + 최상급" },
        ],
        feedback: fb("퀴즈 질문은 What's / Which is + the + 최상급 + 명사 + in …?으로 만듭니다.", "Which is the + 최상급 + 명사 + in …?", "질문 끝은 wh-의문문이라 내려서 말합니다.", "Which is the busiest subway station in Seoul?", "서울에서 가장 붐비는 지하철역은 어디일까?"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: a review of the best place", titleKo: "쓰기: 최고의 장소 리뷰",
    objective: "가 본 곳 중 최고의 장소(식당·카페·여행지)를 최상급과 I've ever로 소개하는 짧은 리뷰를 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:superlatives"], prompt: "Which sentence is best for the START of a review?",
        options: [
          { text: "Mimi's Kitchen is the best Italian restaurant I've ever been to.", why: "정답. 첫 문장에서 장소와 전체 평가를 분명히 밝힙니다." },
          { text: "The toilets were clean.", why: "세부 사항이라 리뷰의 첫 문장으로는 약합니다." },
          { text: "I went there.", why: "어디인지, 어땠는지 알 수 없습니다." },
        ],
        answer: 0,
        feedback: fb("리뷰는 장소 이름과 최상급 평가로 시작하면 독자의 관심을 끌 수 있습니다.", "Name + is the best … I've ever been to.", "이어서 음식, 분위기, 가격, 추천 순으로 쓰세요.", "Café Luna is the cosiest café in my town.", "카페 루나는 우리 동네에서 가장 아늑한 카페다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "grammar:superlatives"], sentence: "The pasta was the most delicious in the menu.",
        answers: ["The pasta was the most delicious on the menu", "The pasta was the most delicious dish on the menu"],
        feedback: fb("'메뉴에서'는 on the menu입니다. 범위를 나타내는 전치사도 명사에 따라 달라집니다.", "on the menu / in the world / of the year", "the most delicious dish처럼 명사를 넣으면 더 분명합니다.", "It's the cheapest dish on the menu.", "메뉴에서 가장 싼 요리다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:superlatives", "grammar:superlative-ever"],
        prompt: "Write a short review (5–7 sentences) of the best place you have ever visited — a restaurant, café, or travel spot.",
        promptKo: "가 본 곳 중 최고의 장소에 대한 리뷰를 5~7문장으로 쓰세요. 최상급(the best / the most …), I've ever + 과거분사, one of the + 복수 명사, 추천 문장을 넣으세요.",
        minWords: 50,
        requirements: [
          { pattern: "\\bthe (most [a-z]+|[a-z]+est|best|worst)\\b", label: "the + 최상급" },
          { pattern: "\\b(i've|i have) ever\\b", label: "I've ever + 과거분사" },
          { pattern: "\\bone of the\\b", label: "one of the + 복수 명사" },
          { pattern: "\\b(recommend|you should|must try|must visit|don't miss)\\b", label: "추천 (I recommend … / You should …)" },
        ],
        sample: "Haneul Café in Gangneung is the best café I've ever been to. It's on a hill, so it has one of the most beautiful views of the sea. The coffee is a bit expensive, but it's the freshest coffee in town. The most popular dessert is the sweet potato cake. It was the softest cake I've ever eaten. I really recommend it, but go early because it gets crowded.",
        feedback: fb("리뷰는 전체 평가 → 구체적인 최고 포인트 → 단점 → 추천 순으로 쓰면 설득력이 있습니다.", "the best … I've ever + 과거분사 / one of the most … / I recommend …", "최상급 앞 the와 과거분사 형태(been, eaten, had)를 마지막에 점검하세요.", "It's one of the friendliest places in the city.", "그 도시에서 가장 친절한 곳 중 하나다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 4 exam", titleKo: "4단원 시험",
    objective: "A2 4단원의 기록·지리 어휘, 최상급, the + 최상급 + I've ever, 듣기·읽기·쓰기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:superlatives"], sentence: "Monday is the ___ day of the week for me. (busy)",
        answers: ["busiest"], traps: { busyest: "자음 + y는 y를 i로 바꿉니다: busiest.", "most busy": "-y로 끝나는 2음절은 -iest가 자연스럽습니다." },
        feedback: fb("busy → the busiest (y → i + est).", "busy → busier → the busiest", "easy → the easiest, happy → the happiest.", "It's the busiest station in Seoul.", "서울에서 가장 붐비는 역이다."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:superlatives"], prompt: "It's ___ hotel in the city.",
        options: [
          { text: "the most expensive", why: "정답. 긴 형용사의 최상급은 the most." },
          { text: "the expensivest", why: "긴 형용사에는 -est를 붙이지 않습니다." },
          { text: "most expensive", why: "최상급 앞에 the가 빠졌습니다." },
        ],
        answer: 0,
        feedback: fb("expensive는 3음절이라 the most expensive입니다.", "the most + 긴 형용사", "the를 빠뜨리지 마세요.", "It's the most expensive city in Asia.", "아시아에서 가장 비싼 도시다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:superlatives"], sentence: "Seoul is one of the biggest city in the world.",
        answers: ["Seoul is one of the biggest cities in the world", "Seoul is one of the largest cities in the world"],
        feedback: fb("one of the + 최상급 뒤에는 복수 명사가 와야 합니다.", "one of the biggest cities", "city → cities (자음 + y → ies).", "It's one of the oldest temples in Korea.", "한국에서 가장 오래된 절 중 하나다."),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["grammar:superlative-ever"], sentence: "It's the longest book I've ever ___. (read)",
        answers: ["read"], traps: { readed: "read는 불규칙입니다: read – read – read (발음은 /red/).", reading: "I've ever 뒤에는 과거분사입니다." },
        feedback: fb("read의 과거분사는 철자가 같은 read(발음 /red/)입니다.", "read /riːd/ → read /red/ → read /red/", "철자는 같아도 과거·과거분사는 [레드]로 발음합니다.", "It's the best article I've ever read.", "내가 읽은 기사 중 최고다."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:desert"], prompt: "Which place gets almost no rain?",
        options: [
          { text: "a desert", why: "정답. 사막은 비가 거의 오지 않는 곳입니다." },
          { text: "a dessert", why: "dessert는 식후 디저트입니다." },
          { text: "an ocean", why: "ocean은 넓은 바다(대양)입니다. 비가 거의 오지 않는 곳은 desert(사막)입니다." },
        ],
        answer: 0,
        feedback: fb("desert(사막)와 dessert(디저트)는 철자 s 하나 차이로 뜻이 전혀 다릅니다.", "desert ≠ dessert", "강세도 다릅니다: DEsert / desSERT.", "The Gobi Desert is in Mongolia and China.", "고비 사막은 몽골과 중국에 있다."),
      },
      {
        id: `${U}-ex-e6`, type: "fill", tags: ["vocab:famous"], sentence: "This street is famous ___ its street food.",
        answers: ["for"], traps: { with: "famous for가 맞습니다.", of: "famous of는 쓰지 않습니다." },
        feedback: fb("'~로 유명하다'는 famous for입니다.", "be famous for", "popular with(사람)와 전치사를 구별하세요.", "The market is famous for its fish.", "그 시장은 생선으로 유명하다."),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "type", tags: ["listening", "grammar:superlative-ever"],
        audio: "It's the most beautiful beach I've ever been to.",
        answers: ["It's the most beautiful beach I've ever been to", "It is the most beautiful beach I have ever been to"],
        feedback: fb("I've ever been to는 '가 본 적 있는'이라는 장소 경험입니다. to를 놓치지 마세요.", "the most … I've ever been to", "been to의 to는 약하게 [터]로 들립니다.", "It's the best museum I've ever been to.", "가 본 박물관 중 최고다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: RECORDS, question: "Which is the largest and deepest ocean?",
        options: [
          { text: "The Atlantic", why: "대서양은 나오지 않습니다. The Pacific is the largest and deepest ocean이라고 했습니다." },
          { text: "The Pacific", why: "정답: 'The Pacific is the largest and deepest ocean.'" },
          { text: "The Indian Ocean", why: "인도양은 나오지 않습니다. 최상급 largest and deepest가 붙은 이름을 찾으세요." },
        ],
        answer: 1,
        feedback: fb("최상급 두 개(the largest and deepest)를 and로 연결해 the를 한 번만 썼습니다.", "the largest and deepest", "최상급을 and로 이을 때 두 번째 the는 생략할 수 있습니다.", "It's the cheapest and fastest way.", "가장 싸고 빠른 방법이다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:superlative-stress", "speaking"],
        target: "It's the oldest and most famous temple in the city.",
        feedback: fb("the oldest의 the는 모음 앞이라 [디]입니다. OLD-, FA-, TEM-, CI-에 강세를 두세요.", "the OLDest and most FAmous TEMple", "-est와 most를 약하게, 형용사를 강하게 말하세요.", "the easiest and cheapest way", "가장 쉽고 싼 방법"),
      },
      {
        id: `${U}-ex-e10`, type: "write", tags: ["writing", "grammar:superlative-ever"],
        prompt: "Write 3–4 sentences about the best or worst experience you have ever had.",
        promptKo: "지금까지의 최고 또는 최악의 경험을 3~4문장으로 쓰세요. the + 최상급과 I've ever + 과거분사를 넣으세요.",
        minWords: 25,
        requirements: [
          { pattern: "\\bthe (most [a-z]+|[a-z]+est|best|worst)\\b", label: "the + 최상급" },
          { pattern: "\\b(i've|i have) ever\\b", label: "I've ever + 과거분사" },
        ],
        sample: "The best concert I've ever been to was in Seoul last year. The singer was amazing, and it was the loudest crowd I've ever heard. We sang together for three hours.",
        feedback: fb("최상급 + I've ever로 경험의 크기를 말하고, 과거형으로 그날의 일을 덧붙이면 생생한 글이 됩니다.", "The best … I've ever + 과거분사 + was …", "과거분사 형태(been, heard, seen, eaten)를 다시 확인하세요.", "It was the worst flight I've ever taken.", "내가 타 본 비행 중 최악이었다."),
      },
    ],
  },
];
