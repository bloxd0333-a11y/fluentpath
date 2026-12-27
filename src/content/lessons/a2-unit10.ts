import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a2-u10";

const RECIPE =
  "Easy kimchi pancakes (serves 2)\nYou need: 1 cup of chopped kimchi, a little kimchi juice, 1 cup of flour, 3/4 cup of cold water, half an onion, a few green onions and some oil.\nFirst, chop the onion and the green onions. Then mix the flour and the cold water in a big bowl. Don't add too much water, or the pancakes will be soft. After that, add the kimchi, the kimchi juice and the onions, and mix everything together.\nHeat a little oil in a frying pan. Put half of the mixture in the pan and fry it for about three minutes on each side. When it's golden and crispy, it's ready. You don't need much salt, because kimchi is already salty. Serve the pancakes with a little soy sauce.";

export const a2Unit10: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Containers and quantities", titleKo: "용기와 수량 어휘",
    objective: "셀 수 없는 음식을 세는 용기·단위 단어(bottle, jar, packet, slice, carton, dozen)를 a … of 형태로 익힙니다.",
    vocabIds: ["bottle", "jar", "packet", "slice", "carton", "dozen"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:slice"], prompt: "Which is correct?",
        options: [
          { text: "Can I have a bread?", why: "bread는 셀 수 없어서 a를 붙이지 않습니다." },
          { text: "Can I have a slice of bread?", why: "정답. 단위(slice)를 붙이면 셀 수 있습니다." },
          { text: "Can I have a slices bread?", why: "a와 복수형을 함께 쓸 수 없고 of가 빠졌습니다." },
        ],
        answer: 1,
        feedback: fb("셀 수 없는 명사는 a + 단위 + of로 셉니다.", "a slice of bread / two slices of bread", "단위 명사에 -s를 붙입니다: two slices.", "I'd like a slice of cake.", "케이크 한 조각 주세요."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:carton"], sentence: "Please buy a ___ of milk on your way home.",
        answers: ["carton", "bottle"], traps: { jar: "jar는 잼·꿀 같은 넓은 유리병입니다.", slice: "slice는 얇은 조각입니다." },
        feedback: fb("우유는 종이 팩(carton)이나 병(bottle)으로 셉니다.", "a carton of milk / juice", "cartoon(만화)과 철자가 다릅니다.", "There's a carton of juice in the fridge.", "냉장고에 주스 한 팩이 있어."),
      },
      {
        id: `${U}-l1-e3`, type: "fill", tags: ["vocab:jar"], sentence: "I bought a ___ of honey at the market.",
        answers: ["jar", "bottle"], traps: { packet: "꿀은 보통 유리병(jar)에 들어 있습니다.", carton: "carton은 우유나 주스 팩입니다." },
        feedback: fb("잼·꿀처럼 입구가 넓은 유리병은 jar입니다.", "a jar of honey / jam", "입구가 좁은 병은 bottle.", "Open the jar of jam for me, please.", "잼 병 좀 열어 줘."),
      },
      {
        id: `${U}-l1-e4`, type: "correct", tags: ["vocab:dozen"], sentence: "I need two dozens of eggs.",
        answers: ["I need two dozen eggs"],
        feedback: fb("숫자 뒤의 dozen은 -s와 of 없이 씁니다.", "two dozen eggs / half a dozen eggs", "dozens of는 '수십 개의'라는 다른 뜻입니다.", "Buy a dozen eggs, please.", "계란 12개 사 줘."),
      },
      {
        id: `${U}-l1-e5`, type: "mcq", tags: ["vocab:packet"], prompt: "Which container usually holds noodles or crisps?",
        options: [
          { text: "a packet", why: "정답. 라면·과자 봉지는 packet입니다." },
          { text: "a carton", why: "carton은 우유·주스·계란에 씁니다." },
          { text: "a jar", why: "jar는 잼·꿀·소스에 씁니다." },
        ],
        answer: 0,
        feedback: fb("라면·과자 봉지는 packet(미국: package / bag)입니다.", "a packet of noodles / crisps", "pocket(주머니)과 /æ/ 소리로 구별하세요.", "Let's share a packet of crisps.", "과자 한 봉지 나눠 먹자."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:bottle"], ko: "물 두 병과 빵 한 봉지가 필요해.",
        words: ["We", "need", "two", "bottles", "of", "water", "and", "a", "packet", "of", "bread"], answers: ["We need two bottles of water and a packet of bread"],
        feedback: fb("숫자 + 단위(복수) + of + 셀 수 없는 명사.", "two bottles of water", "단위가 여러 개면 단위에 -s.", "Three cans of cola, please.", "콜라 세 캔 주세요."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:slice"], source: "피자 두 조각 먹었어.",
        answers: ["I ate two slices of pizza", "I had two slices of pizza", "I've eaten two slices of pizza", "I ate two pieces of pizza", "I had two pieces of pizza"],
        feedback: fb("피자 조각은 slice(s) of pizza입니다.", "two slices of pizza", "piece도 쓸 수 있습니다.", "She ate a slice of cake.", "그녀는 케이크 한 조각을 먹었다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "much, many, a lot of", titleKo: "much / many / a lot of",
    objective: "셀 수 있는 명사에는 many, 셀 수 없는 명사에는 much, 둘 다에는 a lot of를 쓰고, How much / How many로 양을 묻습니다.",
    grammarTopicId: "much-many",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "fill", tags: ["grammar:much-many"], sentence: "How ___ eggs do we need for the cake?",
        answers: ["many"], traps: { much: "eggs는 셀 수 있는 복수라 many입니다.", lot: "How a lot은 쓰지 않습니다." },
        feedback: fb("셀 수 있는 복수 명사의 개수는 How many로 묻습니다.", "How many + 복수 명사?", "How many 뒤에는 꼭 복수형.", "How many people are coming?", "몇 명 와?"),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:much-many"], sentence: "How ___ milk is there in the fridge?",
        answers: ["much"], traps: { many: "milk는 셀 수 없는 명사라 much입니다." },
        feedback: fb("셀 수 없는 명사의 양은 How much로 묻습니다.", "How much + 셀 수 없는 명사?", "가격도 How much: How much is it?", "How much water do you drink a day?", "하루에 물을 얼마나 마셔?"),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:much-many"], sentence: "I have many homeworks today.",
        answers: ["I have a lot of homework today", "I have lots of homework today", "I have much homework today"],
        feedback: fb("homework는 셀 수 없는 명사라 복수형이 없고, 긍정문에서는 a lot of가 자연스럽습니다.", "a lot of homework", "advice, information, furniture도 셀 수 없습니다.", "We have a lot of work this week.", "이번 주에 일이 많아."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:much-many"], prompt: "Which sentence sounds most natural?",
        options: [
          { text: "There is much rice in the cupboard.", why: "문법적으로는 가능하지만 긍정문의 much는 매우 딱딱하게 들립니다." },
          { text: "There's a lot of rice in the cupboard.", why: "정답. 긍정문에서는 a lot of가 자연스럽습니다." },
          { text: "There are many rice in the cupboard.", why: "rice는 셀 수 없어서 many와 are를 쓸 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("긍정문에서는 much 대신 a lot of를 씁니다.", "There's a lot of …", "부정문·의문문에서는 much가 자연스럽습니다: There isn't much rice.", "There's a lot of food on the table.", "식탁에 음식이 많아."),
      },
      {
        id: `${U}-l2-e5`, type: "transform", tags: ["grammar:much-many"], instruction: "Make it negative and use 'much'.", source: "We have a lot of time.",
        answers: ["We don't have much time", "We do not have much time"],
        feedback: fb("부정문에서는 much가 자연스럽습니다.", "We don't have much …", "not much = 별로 없다.", "I don't have much money.", "돈이 별로 없어."),
      },
      {
        id: `${U}-l2-e6`, type: "fill", tags: ["grammar:much-many"], sentence: "This soup is too salty. You put in too ___ salt.",
        answers: ["much"], traps: { many: "salt는 셀 수 없는 명사라 too much입니다.", lot: "too a lot은 쓰지 않습니다." },
        feedback: fb("'너무 많아서 문제'는 too much / too many입니다.", "too much + 셀 수 없음 / too many + 복수", "a lot of는 중립, too much는 불만.", "There are too many people here.", "여기 사람이 너무 많아."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:much-many"], source: "양파가 몇 개 필요해요?",
        answers: ["How many onions do you need?", "How many onions do we need?", "How many onions do I need?", "How many onions do you need", "How many onions are needed?"],
        feedback: fb("양파는 셀 수 있으니 How many + 복수형입니다.", "How many onions …?", "onion → onions.", "How many tomatoes do we have?", "토마토 몇 개 있어?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: /æ/ vs /e/", titleKo: "발음: /æ/와 /e/",
    objective: "입을 크게 벌리는 /æ/(pan, bad)와 반쯤 벌리는 /e/(pen, bed)를 구별해 듣고 말합니다.",
    pronunciationId: "ae-vs-e",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:ae-vs-e", "listening"],
        audio: "Put the pan on the stove.", options: ["pan", "pen"], answers: ["pan"],
        feedback: fb("pan /pæn/은 입을 크게 벌리는 /æ/입니다.", "pan /æ/ — pen /e/", "요리 상황이라는 문맥도 힌트가 됩니다.", "Heat the pan.", "팬을 달구세요."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:ae-vs-e", "listening"],
        audio: "I need a new bed.", options: ["bad", "bed"], answers: ["bed"],
        feedback: fb("bed /bed/는 입을 반쯤만 벌리는 /e/입니다.", "bad /æ/ — bed /e/", "/æ/는 턱이 더 내려갑니다.", "This bed is very soft.", "이 침대 정말 푹신해."),
      },
      {
        id: `${U}-l3-e3`, type: "mcq", tags: ["pron:ae-vs-e"], prompt: "Which word has the /æ/ sound (big open mouth)?",
        options: [
          { text: "lemon", why: "lemon은 /e/입니다." },
          { text: "salad", why: "정답. SALad /ˈsæləd/." },
          { text: "bread", why: "bread는 /e/입니다." },
        ],
        answer: 1,
        feedback: fb("salad의 첫 a는 /æ/입니다. 둘째 a는 약한 /ə/.", "SALad /ˈsæləd/", "apple, carrot, jam도 /æ/입니다.", "I'll have a green salad.", "그린 샐러드로 할게요."),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:ae-vs-e"], prompt: "How do you make /æ/?",
        options: [
          { text: "Open your mouth wide and pull the corners back.", why: "정답. 턱을 크게 내리고 입꼬리를 옆으로 당깁니다." },
          { text: "Round your lips like 'oo'.", why: "그것은 /uː/ 같은 소리입니다." },
          { text: "Close your mouth almost completely.", why: "/æ/는 입을 크게 벌립니다." },
        ],
        answer: 0,
        feedback: fb("/æ/는 한국어 '애'보다 입을 훨씬 크게 벌립니다.", "/æ/: 크게, 옆으로 / /e/: 반쯤", "거울을 보며 아랫니가 보이는지 확인하세요.", "Add a little jam.", "잼을 조금 넣으세요."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:ae-vs-e", "speaking"],
        target: "Add a little jam to the pan.",
        feedback: fb("add, jam, pan의 /æ/는 입을 크게 벌리세요.", "ADD a LIttle JAM to the PAN", "add_a는 [애더]로 이어집니다.", "Put the apples in a bag.", "사과를 봉지에 넣어."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:ae-vs-e", "speaking"],
        target: "Ten men had bread and salad.",
        feedback: fb("ten, men, bread는 /e/, had, salad는 /æ/입니다.", "TEN MEN HAD BREAD and SALad", "/e/와 /æ/가 번갈아 나오니 턱 움직임에 집중하세요.", "The man said he was sad.", "그 남자는 슬프다고 말했다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 3, passAccuracy: 0.6,
    title: "Plan a party menu", titleKo: "말하기: 파티 메뉴 정하기",
    objective: "친구와 파티 음식을 계획하며 How much / How many로 양을 묻고, a lot of / a few / a little로 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:much-many"],
        target: "How many people are coming to the party?",
        feedback: fb("사람 수는 How many people로 묻습니다.", "How many people …?", "people은 이미 복수입니다(peoples ✗).", "How many guests are coming?", "손님이 몇 명 와?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:much-many"],
        target: "How many people are coming to the party?", promptKo: "올 사람 수를 숫자나 a lot of / a few로 말하세요.",
        requirements: [
          { pattern: "\\b(\\d+|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|a lot of|lots of|a few|about|around)\\b", label: "숫자 또는 a lot of / a few" },
        ],
        feedback: fb("숫자나 a lot of, a few로 인원을 말합니다.", "About ten people are coming.", "about = 대략.", "Only a few friends are coming.", "친구 몇 명만 와."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:much-many"],
        target: "How much food should we buy?", promptKo: "a lot of / a little / not much를 써서 사야 할 음식의 양을 말하세요.",
        requirements: [
          { pattern: "\\b(a lot of|lots of|a little|not much|not many|a few|too much|too many)\\b", label: "a lot of / a little / a few …" },
        ],
        feedback: fb("양을 말할 때 a lot of, a little, a few를 셀 수 있는지에 맞춰 고릅니다.", "We should buy a lot of …", "a few chips ✗ → a few packets of chips ✓.", "Let's buy a lot of fruit and a few cakes.", "과일 많이랑 케이크 몇 개 사자."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:bottle"],
        target: "What drinks do we need?", promptKo: "음료를 숫자 + 용기 + of로 말하세요. 예: three bottles of cola",
        requirements: [
          { pattern: "\\b(bottles?|cartons?|cans?|packets?|jars?|cups?|glasses?) of\\b", label: "용기 + of (bottles of …)" },
        ],
        feedback: fb("음료는 용기 단위로 셉니다.", "three bottles of cola, two cartons of juice", "단위가 여러 개면 단위에 -s.", "We need four bottles of water.", "물 네 병 필요해."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:a-few-a-little"],
        target: "Would you like some more cake?", promptKo: "Just a little / Just a few로 조금만 달라고 하거나, No, thanks로 거절하세요.",
        requirements: [
          { pattern: "\\b(just a little|a little|just a bit|a bit|no,? thanks|no,? thank you|yes,? please)\\b", label: "Just a little / No, thanks" },
        ],
        feedback: fb("음식 권유에는 Just a little, please. / No, thanks. I'm full.로 답합니다.", "Just a little, please.", "케이크는 셀 수 없는 덩어리로 보아 a little.", "Just a little, please. It's delicious.", "조금만 주세요. 맛있어요."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:much-many"],
        audio: "We don't need much rice, but we need a lot of vegetables.",
        answers: ["We don't need much rice, but we need a lot of vegetables", "We don't need much rice but we need a lot of vegetables", "We do not need much rice, but we need a lot of vegetables"],
        feedback: fb("부정문에는 much, 긍정문에는 a lot of가 자연스럽습니다.", "don't need much … / need a lot of …", "a lot of는 [얼라러브]처럼 이어 들립니다.", "We don't have much time, but we have a lot of ideas.", "시간은 별로 없지만 아이디어는 많아."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 2, passAccuracy: 0.6,
    title: "Cooking", titleKo: "요리 어휘",
    objective: "요리 동사(boil, fry, chop, mix, add)와 recipe를 요리법에 나오는 명령문과 함께 익힙니다.",
    vocabIds: ["boil", "fry", "chop", "mix", "add", "recipe"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "fill", tags: ["vocab:add"], sentence: "Add the sugar ___ the flour.",
        answers: ["to"], traps: { in: "'B에 A를 넣다'는 add A to B입니다.", on: "add A to B가 고정 표현입니다." },
        feedback: fb("'B에 A를 넣다'는 add A to B입니다.", "add A to B", "add는 /æ/: [애드].", "Add the milk to the eggs.", "우유를 계란에 넣으세요."),
      },
      {
        id: `${U}-l5-e2`, type: "mcq", tags: ["vocab:boil"], prompt: "You cook eggs in very hot water. You ___ them.",
        options: [
          { text: "fry", why: "fry는 기름에 굽거나 볶는 것입니다." },
          { text: "boil", why: "정답. 끓는 물에 삶는 것은 boil입니다." },
          { text: "chop", why: "chop은 칼로 써는 것입니다." },
        ],
        answer: 1,
        feedback: fb("끓는 물에 익히는 것은 boil, 기름에 익히는 것은 fry입니다.", "boiled eggs / fried eggs", "물이 끓고 있다: The water is boiling.", "Boil the pasta for eight minutes.", "파스타를 8분 동안 삶으세요."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:fry"], sentence: "I fryed some eggs for breakfast.",
        answers: ["I fried some eggs for breakfast", "I fried eggs for breakfast"],
        feedback: fb("자음 + y로 끝나는 동사는 y를 i로 바꾸고 -ed: fry → fried.", "fry → fried", "study → studied도 같은 규칙.", "She fried the chicken.", "그녀가 닭을 튀겼다."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:chop"], sentence: "___ the onions into small pieces.",
        answers: ["Chop", "Cut", "Slice"], traps: { Boil: "작은 조각으로 만드는 것은 칼질(chop)입니다.", Mix: "mix는 섞는 것입니다." },
        feedback: fb("작게 써는 것은 chop입니다.", "chop … into small pieces", "finely chopped = 잘게 다진.", "Chop the garlic finely.", "마늘을 잘게 다지세요."),
      },
      {
        id: `${U}-l5-e5`, type: "mcq", tags: ["vocab:recipe"], prompt: "How do you say 'recipe'?",
        options: [
          { text: "/rɪˈsaɪp/ (two syllables)", why: "끝의 e도 소리가 납니다." },
          { text: "/ˈresəpi/ (three syllables)", why: "정답. RE-ci-pe, 첫 음절 강세." },
          { text: "/ˈriːsaɪp/", why: "i는 /aɪ/가 아니라 약한 /ə/입니다." },
        ],
        answer: 1,
        feedback: fb("recipe는 세 음절 [레서피]이고 첫 음절에 강세가 있습니다.", "RE-ci-pe /ˈresəpi/", "철자에 속지 마세요.", "Do you have a recipe for bulgogi?", "불고기 레시피 있어?"),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:mix"], ko: "밀가루와 물을 큰 그릇에 섞으세요.",
        words: ["Mix", "the", "flour", "and", "the", "water", "in", "a", "big", "bowl"], answers: ["Mix the flour and the water in a big bowl"],
        feedback: fb("요리법은 동사원형으로 시작하는 명령문입니다.", "Mix A and B in …", "mix well = 잘 섞다.", "Mix everything together.", "모두 함께 섞으세요."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:boil"], source: "먼저 물을 끓이세요.",
        answers: ["First, boil the water", "First boil the water", "Boil the water first", "First, boil some water", "Boil some water first"],
        feedback: fb("요리법의 첫 단계는 First, + 명령문입니다.", "First, boil the water.", "순서 표현 First / Then / Finally를 함께 쓰세요.", "First, wash the rice.", "먼저 쌀을 씻으세요."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 3, passAccuracy: 0.7,
    title: "a few, a little, few, little", titleKo: "a few / a little / few / little",
    objective: "a few(셀 수 있음)와 a little(셀 수 없음)을 구별하고, a가 빠진 few / little의 '거의 없다'는 뜻을 이해합니다.",
    grammarTopicId: "a-few-a-little",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:a-few-a-little"], sentence: "Add a ___ salt and pepper.",
        answers: ["little", "bit of"], traps: { few: "salt는 셀 수 없는 명사라 a little입니다." },
        feedback: fb("셀 수 없는 명사의 '조금'은 a little입니다.", "a little + 셀 수 없는 명사", "a bit of도 같은 뜻입니다.", "Add a little oil.", "기름을 조금 넣으세요."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:a-few-a-little"], sentence: "I'll be ready in a ___ minutes.",
        answers: ["few"], traps: { little: "minutes는 셀 수 있는 복수라 a few입니다." },
        feedback: fb("셀 수 있는 복수 명사의 '몇 개'는 a few입니다.", "a few + 복수 명사", "in a few minutes = 몇 분 후에.", "I have a few questions.", "질문이 몇 개 있어요."),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:a-few-a-little"], prompt: "'Few people came to the party.' How did the party go?",
        options: [
          { text: "It was great. Many people came.", why: "few는 '거의 없다'는 뜻입니다." },
          { text: "It was disappointing. Almost nobody came.", why: "정답. a 없는 few는 부정적인 뜻입니다." },
          { text: "Some people came, and it was OK.", why: "그 뜻은 A few people came.입니다." },
        ],
        answer: 1,
        feedback: fb("a few는 '몇 명 있다(긍정)', few는 '거의 없다(부정)'입니다.", "a few = 조금 있음 / few = 거의 없음", "일상 대화에서는 not many를 더 자주 씁니다.", "A few people came, so it was fun.", "몇 명이 와서 재미있었어."),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:a-few-a-little"], sentence: "Can I have a few milk in my coffee?",
        answers: ["Can I have a little milk in my coffee?", "Can I have a little milk in my coffee", "Can I have a bit of milk in my coffee?"],
        feedback: fb("milk는 셀 수 없어서 a little입니다.", "a little milk", "a few는 셀 수 있는 복수에만.", "Can I have a little sugar?", "설탕 조금 주실래요?"),
      },
      {
        id: `${U}-l6-e5`, type: "mcq", tags: ["grammar:a-few-a-little"], prompt: "You have some money and you can buy a snack. What do you say?",
        options: [
          { text: "I have little money.", why: "'거의 없다'라서 간식을 살 수 있다는 상황과 맞지 않습니다." },
          { text: "I have a little money.", why: "정답. '조금 있다'는 긍정적인 뜻입니다." },
          { text: "I have a few money.", why: "money는 셀 수 없어서 a few를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("'조금 있어서 할 수 있다'는 a little입니다.", "I have a little money, so I can …", "little(a 없음)은 '거의 없다'입니다.", "We have a little time, so let's have coffee.", "시간이 조금 있으니 커피 마시자."),
      },
      {
        id: `${U}-l6-e6`, type: "transform", tags: ["grammar:a-few-a-little"], instruction: "Replace 'some' with 'a few' or 'a little'.", source: "Put some tomatoes and some oil in the pan.",
        answers: ["Put a few tomatoes and a little oil in the pan"],
        feedback: fb("tomatoes는 a few, oil은 a little입니다.", "a few tomatoes / a little oil", "한 문장에서 두 가지를 섞어 써 보세요.", "Buy a few apples and a little cheese.", "사과 몇 개와 치즈 조금 사."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:a-few-a-little"], source: "냉장고에 계란이 몇 개 있어.",
        answers: ["There are a few eggs in the fridge", "There are a few eggs in the refrigerator", "We have a few eggs in the fridge", "I have a few eggs in the fridge", "There're a few eggs in the fridge"],
        feedback: fb("'몇 개 있다'는 There are a few + 복수 명사입니다.", "There are a few eggs …", "a few 뒤 복수라 are.", "There's a little juice in the fridge.", "냉장고에 주스가 조금 있어."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 3, passAccuracy: 0.6,
    title: "Reading: a recipe", titleKo: "읽기: 김치전 레시피",
    objective: "김치전 요리법을 읽고 재료의 양, 요리 순서, 주의할 점을 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: RECIPE, question: "How many people is this recipe for?",
        options: [
          { text: "One", why: "1은 재료의 양(1 cup)에 나온 숫자입니다. 제목의 serves 2가 2인분이라는 뜻입니다." },
          { text: "Two", why: "정답: 'serves 2'" },
          { text: "Four", why: "4인분이라는 말은 없습니다. serves 뒤의 숫자가 몇 인분인지 알려 줍니다." },
        ],
        answer: 1,
        feedback: fb("요리법의 serves 2는 '2인분'이라는 뜻입니다.", "serves 2 = 2인분", "제목 옆 작은 정보도 확인하세요.", "This recipe serves four.", "이 요리법은 4인분입니다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:a-few-a-little"], passage: RECIPE, question: "Which ingredient do you need 'a few' of?",
        options: [
          { text: "Green onions", why: "정답: 'a few green onions'" },
          { text: "Kimchi juice", why: "kimchi juice는 셀 수 없어서 a little입니다." },
          { text: "Flour", why: "flour는 1 cup입니다." },
        ],
        answer: 0,
        feedback: fb("셀 수 있는 green onions에는 a few, 셀 수 없는 juice에는 a little이 쓰였습니다.", "a few green onions / a little kimchi juice", "재료 목록에서 a few / a little을 구별해 보세요.", "Add a few mushrooms.", "버섯 몇 개를 넣으세요."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:much-many"], passage: RECIPE, question: "Why shouldn't you add too much water?",
        options: [
          { text: "The pancakes will be soft.", why: "정답: 'Don't add too much water, or the pancakes will be soft.'" },
          { text: "The pancakes will be salty.", why: "짠맛은 소금·김치와 관련됩니다." },
          { text: "The pan will break.", why: "팬이 깨진다는 말은 없습니다. or the pancakes will be soft에서 or 뒤가 생기는 결과입니다." },
        ],
        answer: 0,
        feedback: fb("명령문 + or는 '그렇지 않으면'이라는 경고입니다.", "Don't add too much …, or …", "too much = 너무 많은(문제).", "Don't cook it too long, or it will be hard.", "너무 오래 익히면 딱딱해져."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: RECIPE, question: "How long do you fry each side?",
        options: [
          { text: "About one minute", why: "1분은 나오지 않습니다. for about three minutes on each side를 확인하세요." },
          { text: "About three minutes", why: "정답: 'fry it for about three minutes on each side.'" },
          { text: "About ten minutes", why: "10분은 나오지 않습니다. for about three minutes on each side를 확인하세요." },
        ],
        answer: 1,
        feedback: fb("for + 시간 = ~ 동안, on each side = 각 면마다.", "fry for about three minutes on each side", "each side 뒤는 단수.", "Grill the fish for five minutes on each side.", "생선을 각 면 5분씩 구우세요."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading", "grammar:much-many"], passage: RECIPE, question: "Why don't you need much salt?",
        options: [
          { text: "Because salt is bad for you.", why: "건강 이야기는 없습니다. because kimchi is already salty가 이유입니다." },
          { text: "Because kimchi is already salty.", why: "정답: 'because kimchi is already salty.'" },
          { text: "Because you add soy sauce first.", why: "간장은 먹을 때 곁들입니다." },
        ],
        answer: 1,
        feedback: fb("because 뒤가 이유입니다.", "You don't need much salt, because …", "부정문의 much가 자연스럽게 쓰였습니다.", "You don't need much sugar, because the fruit is sweet.", "과일이 달아서 설탕은 많이 필요 없어요."),
      },
      {
        id: `${U}-l7-e6`, type: "translate", direction: "en-ko", tags: ["reading", "vocab:mix"], source: "Mix the flour and the cold water in a big bowl.",
        answers: ["큰 그릇에 밀가루와 찬물을 섞으세요", "밀가루와 찬물을 큰 그릇에 섞으세요", "큰 볼에 밀가루와 찬물을 섞으세요", "밀가루와 차가운 물을 큰 그릇에 섞으세요", "큰 그릇에 밀가루와 차가운 물을 섞으세요"],
        feedback: fb("요리법의 명령문은 '~하세요'로 옮깁니다.", "Mix A and B in … = …에 A와 B를 섞으세요", "bowl = 그릇, 볼.", "Mix the eggs and sugar in a bowl.", "그릇에 계란과 설탕을 섞으세요."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 3, passAccuracy: 0.6,
    title: "Listening: at the supermarket", titleKo: "듣기: 마트에서",
    objective: "마트에서 장 보는 두 사람의 대화를 듣고 무엇을 얼마나 사는지 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:much-many"],
        audio: "How many eggs have we got at home?",
        answers: ["How many eggs have we got at home?", "How many eggs have we got at home", "How many eggs do we have at home?"],
        feedback: fb("have got = have(가지고 있다), 영국식 구어입니다.", "How many … have we got?", "How many eggs do we have?와 같은 뜻입니다.", "How much money have you got?", "돈 얼마 있어?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:a-few-a-little"],
        audio: "Only a few. Let's get a dozen.", options: ["They have a lot of eggs.", "They have some eggs, but not many.", "They have no eggs."], answers: ["They have some eggs, but not many."],
        feedback: fb("only a few = 몇 개밖에 없다.", "Only a few. → 조금 있지만 부족함", "a dozen = 12개.", "We only have a few apples left.", "사과가 몇 개밖에 안 남았어."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "vocab:carton"],
        audio: "And we need two cartons of milk and a jar of jam.", options: ["two bottles of milk and a packet of jam", "two cartons of milk and a jar of jam", "a carton of milk and two jars of jam"], answers: ["two cartons of milk and a jar of jam"],
        feedback: fb("숫자와 용기를 함께 들어야 정확히 살 수 있습니다.", "two cartons of milk / a jar of jam", "cartons, jar의 /ɑː/ 소리를 들어 보세요.", "a bottle of oil and a packet of rice", "기름 한 병과 쌀 한 봉지"),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "grammar:much-many"],
        audio: "Don't buy too much bread. We didn't eat it last time.",
        answers: ["Don't buy too much bread. We didn't eat it last time", "Don't buy too much bread We didn't eat it last time", "Do not buy too much bread. We did not eat it last time"],
        feedback: fb("too much = 너무 많이, 이유가 뒤에 나옵니다.", "Don't buy too much …", "bread /e/ 발음을 들어 보세요.", "Don't eat too much sugar.", "설탕을 너무 많이 먹지 마."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "grammar:much-many"],
        audio: "How much is all this? That's forty-two thousand won, please.", options: ["₩24,000", "₩42,000", "₩402,000"], answers: ["₩42,000"],
        feedback: fb("How much is …?는 가격을 묻는 질문입니다.", "How much is it? → It's …", "forty-two thousand = 42,000.", "How much are these apples?", "이 사과 얼마예요?"),
      },
      {
        id: `${U}-l8-e6`, type: "speak", mode: "respond", tags: ["speaking", "grammar:much-many"],
        target: "Is there anything else we need?", promptKo: "더 필요한 것을 a few / a little / a lot of / 용기 + of로 말하세요.",
        requirements: [
          { pattern: "\\b(a few|a little|a lot of|lots of|some|bottles? of|cartons? of|packets? of|jars? of|slices? of)\\b", label: "수량 표현" },
        ],
        feedback: fb("필요한 물건을 수량 표현과 함께 말하면 정확합니다.", "We need a few … and a little …", "셀 수 있는지 확인하고 표현을 고르세요.", "Yes, we need a few onions and a bottle of oil.", "응, 양파 몇 개랑 기름 한 병 필요해."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 3, passAccuracy: 0.5,
    title: "Writing: my recipe", titleKo: "쓰기: 나의 레시피",
    objective: "좋아하는 간단한 요리의 레시피를 재료(수량 표현)와 순서(명령문, First / Then / Finally)로 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "mcq", tags: ["writing", "grammar:much-many"], prompt: "Which ingredient line is correct?",
        options: [
          { text: "2 eggs, a little milk, some cheese", why: "정답. 셀 수 있는 것은 숫자, 셀 수 없는 것은 a little / some." },
          { text: "2 egg, a few milk, a cheese", why: "egg는 복수형, milk는 a little, cheese는 a를 쓰지 않습니다." },
          { text: "many egg, much milks", why: "복수형과 셀 수 없는 명사 규칙이 틀렸습니다." },
        ],
        answer: 0,
        feedback: fb("재료 목록은 숫자 + 복수형, a little / some + 셀 수 없는 명사로 씁니다.", "2 eggs, a little milk, some cheese", "셀 수 없는 명사에는 -s를 붙이지 않습니다.", "You need 3 tomatoes and a little olive oil.", "토마토 3개와 올리브유 조금이 필요합니다."),
      },
      {
        id: `${U}-l9-e2`, type: "correct", tags: ["writing", "vocab:add"], sentence: "Then add the cheese in the eggs.",
        answers: ["Then add the cheese to the eggs"],
        feedback: fb("'B에 A를 넣다'는 add A to B입니다.", "add A to B", "요리법에서 매우 자주 쓰는 틀입니다.", "Add the sauce to the noodles.", "소스를 면에 넣으세요."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:much-many", "grammar:a-few-a-little"],
        prompt: "Write a simple recipe (6–9 sentences) for a dish you like.",
        promptKo: "좋아하는 간단한 요리의 레시피를 6~9문장으로 쓰세요. 재료를 수량 표현(a few / a little / 숫자)으로 쓰고, 요리 동사 명령문과 순서 표현(First / Then / Finally)을 넣으세요.",
        minWords: 55,
        requirements: [
          { pattern: "\\b(a few|a little|a lot of|some|\\d+)\\b", label: "수량 표현" },
          { pattern: "\\b(boil|fry|chop|mix|add|cut|cook|put|heat|stir)\\b", label: "요리 동사" },
          { pattern: "\\b(first|then|after that|finally|next)\\b", label: "순서 표현" },
          { pattern: "\\b(much|many|too much|too many)\\b", label: "much / many" },
        ],
        sample: "Ramyeon with egg and cheese (serves 1). You need a packet of ramyeon, 500 ml of water, 1 egg, a slice of cheese and a few green onions. First, boil the water in a small pot. Then add the noodles and the soup powder. After that, chop the green onions and add them to the pot. Next, put in the egg, but don't stir too much. Cook it for about four minutes. Finally, put the cheese on top. You don't need much time, and it's delicious!",
        feedback: fb("재료(수량) → 순서(First / Then / Finally) → 요리 동사 명령문으로 쓰면 따라 하기 쉬운 레시피가 됩니다.", "You need … First, … Then … Finally, …", "시간(for four minutes)을 넣으면 더 정확합니다.", "Finally, serve it with a little kimchi.", "마지막으로 김치를 조금 곁들여 내세요."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 10 exam", titleKo: "10단원 시험",
    objective: "A2 10단원의 용기·요리 어휘, much / many / a lot of, a few / a little, /æ/ vs /e/, 듣기·읽기를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:much-many"], sentence: "How ___ water do you drink every day?",
        answers: ["much"], traps: { many: "water는 셀 수 없어서 much입니다." },
        feedback: fb("셀 수 없는 명사의 양은 How much로 묻습니다.", "How much + 셀 수 없는 명사", "How many glasses of water?로도 물을 수 있습니다.", "How much coffee do you drink?", "커피를 얼마나 마셔?"),
      },
      {
        id: `${U}-ex-e2`, type: "fill", tags: ["grammar:a-few-a-little"], sentence: "Wait a ___ minutes, please. The pasta is almost ready.",
        answers: ["few"], traps: { little: "minutes는 셀 수 있는 복수라 a few입니다." },
        feedback: fb("셀 수 있는 복수의 '몇'은 a few입니다.", "a few minutes", "Wait a minute.(잠깐만)도 자주 씁니다.", "It takes a few minutes.", "몇 분 걸려요."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:much-many"], sentence: "There are too much people in this restaurant.",
        answers: ["There are too many people in this restaurant"],
        feedback: fb("people은 셀 수 있는 복수라 too many입니다.", "too many people", "too much는 셀 수 없는 명사에.", "There's too much noise here.", "여기 너무 시끄러워."),
      },
      {
        id: `${U}-ex-e4`, type: "mcq", tags: ["vocab:jar"], prompt: "Which is correct?",
        options: [
          { text: "a jar of jam", why: "정답." },
          { text: "a slice of milk", why: "우유는 slice로 세지 않습니다." },
          { text: "a carton of bread", why: "빵은 a loaf / a slice / a packet으로 셉니다." },
        ],
        answer: 0,
        feedback: fb("음식마다 어울리는 용기·단위가 있습니다.", "a jar of jam / a carton of milk / a slice of bread", "짝을 통째로 외우세요.", "a bottle of oil, a packet of rice", "기름 한 병, 쌀 한 봉지"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["grammar:a-few-a-little"], prompt: "Which sentence is POSITIVE (there is enough)?",
        options: [
          { text: "We have little time.", why: "little은 '거의 없다'는 부정적인 뜻입니다." },
          { text: "We have a little time.", why: "정답. a little = 조금 있다." },
          { text: "We have few time.", why: "time은 셀 수 없어서 few를 쓰지 않고, few도 부정적입니다." },
        ],
        answer: 1,
        feedback: fb("a little / a few는 긍정, little / few는 부정입니다.", "a little time = 시간이 조금 있음", "a 한 글자로 뜻이 바뀝니다.", "There are a few seats left.", "자리가 몇 개 남았어요."),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:much-many"], instruction: "Make a question with 'How many'.", source: "We need six tomatoes.",
        answers: ["How many tomatoes do we need?", "How many tomatoes do we need"],
        feedback: fb("개수를 묻는 질문은 How many + 복수 명사 + do we need?입니다.", "How many … do we need?", "대답의 숫자 부분을 How many로 바꿉니다.", "How many cups do we need?", "컵이 몇 개 필요해?"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["listening", "pron:ae-vs-e"],
        audio: "Can you pass me the pan?", options: ["pan", "pen"], answers: ["pan"],
        feedback: fb("pan /pæn/은 입을 크게 벌리는 /æ/입니다.", "pan /æ/ — pen /e/", "문맥(부엌)도 힌트가 됩니다.", "Can you pass me the pen?", "펜 좀 건네줄래?"),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: RECIPE, question: "What do you serve the pancakes with?",
        options: [
          { text: "A little soy sauce", why: "정답: 'Serve the pancakes with a little soy sauce.'" },
          { text: "A lot of salt", why: "소금은 많이 필요 없다고 했습니다." },
          { text: "Kimchi juice", why: "김치 국물은 반죽에 넣습니다." },
        ],
        answer: 0,
        feedback: fb("serve A with B = A를 B와 곁들여 내다.", "Serve … with a little soy sauce.", "요리법의 마지막 문장은 보통 serve입니다.", "Serve with rice.", "밥과 함께 내세요."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["pron:ae-vs-e", "speaking"],
        target: "Add a little salad dressing and a few apples.",
        feedback: fb("add, salad, apples의 /æ/는 입을 크게, dressing의 /e/는 반쯤 벌리세요.", "ADD a little SALad DRESSing and a FEW APples", "a few_apples는 [어퓨애플즈]로 이어집니다.", "The man had a bad bag.", "그 남자는 나쁜 가방을 가지고 있었다."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:a-few-a-little", "vocab:chop"], source: "양파 몇 개를 썰고 기름을 조금 넣으세요.",
        answers: ["Chop a few onions and add a little oil", "Chop a few onions and add some oil", "Cut a few onions and add a little oil", "Slice a few onions and add a little oil", "Chop a few onions, and add a little oil"],
        feedback: fb("양파는 a few, 기름은 a little입니다.", "a few onions / a little oil", "명령문 두 개를 and로 연결합니다.", "Wash a few potatoes and add a little water.", "감자 몇 개를 씻고 물을 조금 넣으세요."),
      },
    ],
  },
];
