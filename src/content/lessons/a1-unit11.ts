import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u11";

const ROOM_AD =
  "ROOM FOR RENT — MAPO, SEOUL\nA bright room in a three-bedroom apartment, five minutes from Hapjeong Station.\nThe room has a bed, a desk and a big window. You share the kitchen, the living room and the bathroom with two students.\nThe kitchen has a new fridge and a washing machine. There's a balcony, but there isn't a dishwasher.\nRent: 550,000 won a month (internet included). No pets, please.\nWe clean the apartment together every Sunday, so please be tidy!";

export const a1Unit11: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Rooms and furniture", titleKo: "방과 가구",
    objective: "집의 방과 가구 이름(kitchen, bedroom, bathroom, sofa, fridge, window)을 익히고, 위치를 말하는 표현과 함께 씁니다.",
    vocabIds: ["kitchen", "bedroom", "bathroom", "sofa", "fridge", "window"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:fridge"], prompt: "Where do you keep milk and cheese?",
        options: [
          { text: "In the fridge", why: "정답." },
          { text: "In the window", why: "창문은 물건을 보관하는 곳이 아닙니다." },
          { text: "On the sofa", why: "소파는 앉는 곳입니다." },
        ],
        answer: 0,
        feedback: fb("냉장고 = fridge, '안에'는 in the fridge.", "in the fridge", "얼리는 곳은 freezer.", "Put the ice cream in the freezer.", "아이스크림은 냉동실에 넣어."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:bedroom"], sentence: "Our flat has two ___, so my sister and I share a room.",
        answers: ["bedrooms"], traps: { bedroom: "two 뒤에는 복수형이 필요합니다.", rooms: "자는 방의 수를 말하므로 bedrooms가 정확합니다." },
        feedback: fb("two + 복수 명사: two bedrooms.", "two bedrooms", "share a room = 방을 같이 쓰다.", "It's a three-bedroom house.", "방 세 개짜리 집이다."),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:sofa"], sentence: "The dog is sleeping in the sofa.",
        answers: ["The dog is sleeping on the sofa"],
        feedback: fb("소파 '위에' 있는 것은 on the sofa.", "on the sofa / in an armchair", "푹 파묻히는 안락의자는 in.", "Sit on the sofa.", "소파에 앉아."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:bathroom"], prompt: "At a friend's house, you politely ask:",
        options: [
          { text: "Where is toilet?", why: "단수 명사 앞에 관사가 필요하고 다소 직설적입니다." },
          { text: "Can I use your bathroom?", why: "정답. 남의 집에서 가장 자연스러운 표현." },
          { text: "I go bathroom.", why: "문법적으로 틀리고 무례하게 들립니다." },
        ],
        answer: 1,
        feedback: fb("남의 집에서는 Can I use your bathroom?이 정중합니다.", "Can I use your bathroom?", "공공장소에서는 Where are the toilets/restrooms?", "Excuse me, where's the restroom?", "실례지만 화장실이 어디예요?"),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:kitchen"], sentence: "Dad is making pancakes in the ___.",
        answers: ["kitchen"], traps: { chicken: "chicken은 닭입니다. 부엌은 kitchen.", bedroom: "요리하는 곳은 부엌입니다." },
        feedback: fb("요리하는 곳 = kitchen [키친].", "in the kitchen", "chicken [치킨]과 순서를 헷갈리지 마세요.", "The kitchen smells great!", "부엌에서 좋은 냄새가 나!"),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:window"], ko: "내 책상은 창문 옆에 있어.",
        words: ["My", "desk", "is", "next", "to", "the", "window"], answers: ["My desk is next to the window"],
        feedback: fb("위치: 주어 + be + 장소 전치사 + the + 명사.", "next to the window", "방 안의 창문은 서로 아는 것이니 the.", "The lamp is next to the bed.", "램프는 침대 옆에 있다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:bathroom"], source: "욕실은 부엌 옆에 있어요.",
        answers: ["The bathroom is next to the kitchen", "The bathroom's next to the kitchen"],
        feedback: fb("집 안의 방은 the + 방 이름.", "The bathroom is next to the kitchen.", "장소 전치사 next to를 활용하세요.", "The living room is opposite the kitchen.", "거실은 부엌 맞은편에 있다."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "a, an and the", titleKo: "관사 a·an·the",
    objective: "a와 an을 첫소리로 구별하고, 처음 말하는 것은 a/an, 다시 말하거나 서로 아는 것은 the를 씁니다.",
    grammarTopicId: "articles",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:articles"], prompt: "Choose the correct article: \"I live in ___ apartment.\"",
        options: [
          { text: "a", why: "apartment는 모음 소리로 시작합니다." },
          { text: "an", why: "정답." },
          { text: "(nothing)", why: "셀 수 있는 단수 명사에는 관사가 필요합니다." },
        ],
        answer: 1,
        feedback: fb("모음 소리 앞 → an.", "an apartment", "관사를 빼면 틀린 문장이 됩니다.", "She has an old car.", "그녀는 오래된 차가 있다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:articles"], sentence: "It takes ___ hour to clean the whole house.",
        answers: ["an"], traps: { a: "hour의 h는 소리 나지 않아 모음 소리로 시작합니다." },
        feedback: fb("철자가 아니라 소리: hour /aʊər/ → an hour.", "an hour / an honest man", "h가 묵음인 단어를 조심하세요.", "I waited for an hour.", "한 시간 기다렸다."),
      },
      {
        id: `${U}-l2-e3`, type: "fill", tags: ["grammar:articles"], sentence: "My brother is ___ university student.",
        answers: ["a"], traps: { an: "university는 /j/(유) 소리로 시작해 a를 씁니다." },
        feedback: fb("university /juː/는 자음 소리 → a.", "a university / a uniform", "u로 시작해도 '유' 소리면 a.", "He's a European.", "그는 유럽인이다."),
      },
      {
        id: `${U}-l2-e4`, type: "mcq", tags: ["grammar:articles"], prompt: "\"There's a lamp and a clock in my room. ___ clock is very old.\"",
        options: [
          { text: "A", why: "이미 말한 시계를 다시 가리키므로 the입니다." },
          { text: "The", why: "정답. 두 번째 언급." },
          { text: "An", why: "clock은 자음 소리이고, 두 번째 언급입니다." },
        ],
        answer: 1,
        feedback: fb("처음은 a, 다시 말할 때는 the.", "a clock → the clock", "듣는 사람이 '어느 것'인지 알면 the.", "I bought a book. The book is great.", "책을 샀어. 그 책 정말 좋아."),
      },
      {
        id: `${U}-l2-e5`, type: "correct", tags: ["grammar:articles"], sentence: "My father is engineer.",
        answers: ["My father is an engineer"],
        feedback: fb("직업 앞에는 a/an. engineer는 모음 소리 → an.", "be + a/an + 직업", "한국어로는 관사가 없어도 영어에서는 꼭 넣습니다.", "My aunt is a nurse.", "우리 이모는 간호사다."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:articles"], ko: "거실에 큰 소파가 있어.",
        words: ["There's", "a", "big", "sofa", "in", "the", "living", "room"], answers: ["There's a big sofa in the living room"],
        feedback: fb("처음 소개하는 소파 → a, 집 안의 거실 → the.", "a big sofa / the living room", "관사는 형용사보다 앞.", "There's a small table in the kitchen.", "부엌에 작은 탁자가 있다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:articles"], source: "불 좀 꺼 줄래?",
        answers: ["Can you turn off the light?", "Could you turn off the light?", "Can you switch off the light?", "Can you turn the light off?", "Could you turn the light off?", "Could you switch off the light?"],
        feedback: fb("방 안의 '그' 불은 서로 아는 것이므로 the light.", "turn off the light", "turn on / turn off는 짝으로 외우세요.", "Can you close the door?", "문 좀 닫아 줄래?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: the schwa /ə/", titleKo: "발음: 약모음 /ə/",
    objective: "강세 없는 음절과 관사·전치사의 약한 /ə/를 익혀 영어다운 리듬으로 말하고, 빠른 문장 속 a와 the를 알아듣습니다.",
    pronunciationId: "schwa",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "mcq", tags: ["pron:schwa"], prompt: "In 'banana', which syllable is stressed (not a schwa)?",
        options: [
          { text: "BA-na-na", why: "첫 음절은 약한 /ə/입니다." },
          { text: "ba-NA-na", why: "정답. 가운데만 강하고 나머지는 /ə/." },
          { text: "ba-na-NA", why: "마지막 음절도 약한 /ə/입니다." },
        ],
        answer: 1,
        feedback: fb("banana = /bəˈnænə/: 강세 음절 하나, 나머지는 /ə/.", "bə-NA-nə", "세 음절을 똑같이 [바나나]로 말하지 마세요.", "I'd like a ba-NA-na.", "바나나 하나 주세요."),
      },
      {
        id: `${U}-l3-e2`, type: "speak", mode: "repeat", tags: ["pron:schwa", "speaking"],
        target: "There's a sofa in the kitchen.",
        feedback: fb("a /ə/, sofa의 -fa /fə/, the /ðə/, kitchen의 -chen /tʃən/: 약한 모음 네 곳.", "There's ə SO-fə in ðə KI-tchən.", "내용어(SO, KI)만 강하게.", "There's a lemon on the table.", "탁자 위에 레몬이 있어."),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "type", tags: ["pron:schwa", "listening"],
        audio: "I need a cup of tea.", answers: ["I need a cup of tea", "I need a cup of tea."],
        feedback: fb("a cup of tea는 [어커버티]처럼 a와 of가 /ə/로 약해져 이어집니다.", "ə CUP əv TEA", "약한 단어도 받아쓰기에서는 꼭 써야 합니다.", "a glass of water", "물 한 잔"),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:schwa"], prompt: "Which word has a schwa in its FIRST syllable?",
        options: [
          { text: "about", why: "정답. ə-BOUT." },
          { text: "kitchen", why: "KI-tchən: 첫 음절에 강세." },
          { text: "lemon", why: "LEM-ən: 첫 음절에 강세." },
        ],
        answer: 0,
        feedback: fb("about은 뒤에 강세가 있어 첫 a가 /ə/로 약해집니다.", "ə-BOUT / ə-PART-mənt", "강세 없는 음절의 모음은 대부분 /ə/입니다.", "Tell me ə-BOUT your home.", "너희 집에 대해 말해 줘."),
      },
      {
        id: `${U}-l3-e5`, type: "listen", mode: "choose", tags: ["pron:schwa", "listening"],
        audio: "Put it in the fridge.", options: ["Put it in a fridge.", "Put it in the fridge."], answers: ["Put it in the fridge."],
        feedback: fb("the는 /ðə/로 약해도 혀끝을 이 사이에 두는 /ð/가 들립니다. a는 /ə/만 들립니다.", "the /ðə/ vs a /ə/", "약한 기능어일수록 자음을 단서로 들으세요.", "It's in the bag.", "가방 안에 있어."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:schwa", "speaking"],
        target: "My apartment is near the station.",
        feedback: fb("apartment는 ə-PART-mənt, the는 ðə, station은 STA-tiən /ʃən/.", "ə-PART-mənt · ðə · STA-shən", "강세 음절과 약한 음절의 길이 차이를 크게 하세요.", "My office is near the river.", "내 사무실은 강 근처에 있어."),
      },
      {
        id: `${U}-l3-e7`, type: "listen", mode: "type", tags: ["pron:schwa", "listening"],
        audio: "We have a camera and a computer.", answers: ["We have a camera and a computer", "We have a camera and a computer."],
        feedback: fb("camera /ˈkæmərə/, computer /kəmˈpjuːtər/: 약한 모음이 여러 개입니다. and도 [언]으로 약해집니다.", "CAM-ə-rə · kəm-PU-tər", "and는 문장 속에서 /ən/.", "a pen and a pencil", "펜 하나와 연필 하나"),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Speaking: give a home tour", titleKo: "말하기: 집 소개",
    objective: "친구에게 집을 소개하며 There is/are, 관사, 장소 전치사로 방과 가구의 위치를 설명합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:articles"],
        target: "This is the living room, and that's the kitchen.",
        feedback: fb("집 안을 안내할 때는 This is the … / That's the ….", "This is the … / That's the …", "the는 약하게 /ðə/.", "This is my bedroom.", "여기가 내 침실이야."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "grammar:there-is-are"],
        target: "How many rooms are there in your home?", promptKo: "집에 방이 몇 개 있는지 There are …로 말하고, 방 이름도 말하세요.",
        requirements: [
          { pattern: "\\bthere('s| is| are)\\b", label: "There is/are …" },
          { pattern: "\\b(bedroom|bathroom|kitchen|living room|rooms?)\\b", label: "방 이름" },
        ],
        feedback: fb("There are + 숫자 + 복수 명사: There are three rooms.", "There are two bedrooms and a bathroom.", "하나면 There's a …", "There's a kitchen and a small living room.", "부엌 하나와 작은 거실이 있어."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:articles"],
        target: "What's in your bedroom?", promptKo: "침실에 있는 가구 2가지 이상을 a/an과 함께 말하세요.",
        requirements: [
          { pattern: "\\b(a|an)\\s+(\\w+\\s+)?(bed|desk|chair|lamp|wardrobe|window|sofa|mirror|table|bookshelf|shelf|tv|computer|closet|plant|rug|clock)\\b", label: "a/an + 가구" },
          { pattern: "\\band\\b", label: "and로 2개 이상" },
        ],
        feedback: fb("처음 소개하는 가구는 a/an: There's a bed, a desk and a lamp.", "a bed, a desk and a big window", "목록의 마지막 앞에 and.", "There's a mirror and an armchair.", "거울 하나와 안락의자 하나가 있어."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:next-to"],
        target: "Where is your desk?", promptKo: "책상의 위치를 장소 전치사(next to, opposite, near, in front of 등) + the로 말하세요.",
        requirements: [
          { pattern: "\\b(next to|opposite|near|in front of|behind|between|under|by) the\\b", label: "장소 전치사 + the" },
        ],
        feedback: fb("방 안의 다른 물건은 서로 아는 것이니 the: next to the window.", "It's next to the window.", "It으로 책상을 받으면 반복을 피할 수 있습니다.", "It's opposite the door.", "문 맞은편에 있어."),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "grammar:like-ing"],
        target: "What's your favourite room, and why?", promptKo: "가장 좋아하는 방을 말하고 because로 이유를 덧붙이세요.",
        requirements: [
          { pattern: "\\b(favourite|favorite)\\b|\\bi (like|love)\\b", label: "favourite / I like …" },
          { pattern: "\\bbecause\\b", label: "because + 이유" },
        ],
        feedback: fb("My favourite room is the … because …", "My favourite room is the kitchen because …", "이유에 형용사(bright, quiet, cosy)를 넣어 보세요.", "I love my room because it's quiet.", "조용해서 내 방이 좋아."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:articles"],
        audio: "The bathroom is at the end of the hall, on the left.", options: ["The bathroom is at the end of the hall on the left.", "The bathroom is on the right of the kitchen.", "There isn't a bathroom."], answers: ["The bathroom is at the end of the hall on the left."],
        feedback: fb("at the end of the hall = 복도 끝에, on the left = 왼쪽에.", "at the end of … / on the left", "길 안내의 the는 거의 /ðə/로 약해집니다.", "It's the second door on the right.", "오른쪽 두 번째 문이에요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Housework", titleKo: "집안일",
    objective: "집안일을 말하는 표현(wash, tidy, vacuum, iron, do the dishes, laundry)과 do/make의 짝을 익힙니다.",
    vocabIds: ["wash", "tidy", "vacuum", "iron", "do-the-dishes", "laundry"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:do-the-dishes"], prompt: "Which is correct?",
        options: [
          { text: "I make the dishes after dinner.", why: "설거지는 do the dishes입니다." },
          { text: "I do the dishes after dinner.", why: "정답." },
          { text: "I clean the dishes after dinner.", why: "의미는 통하지만 고정 표현은 do/wash the dishes." },
        ],
        answer: 1,
        feedback: fb("집안일은 대부분 do: do the dishes, do the laundry, do the ironing.", "do the dishes", "make는 make the bed(침대 정리), make dinner에 씁니다.", "I do the laundry on Sundays.", "일요일에 빨래를 해."),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:tidy"], sentence: "Your room is so messy! Please ___ it before Grandma arrives.",
        answers: ["tidy", "clean"], traps: { wash: "방은 wash하지 않습니다. 정리는 tidy.", vacuum: "messy(지저분한, 어질러진)는 정리가 필요한 상태입니다." },
        feedback: fb("어질러진(messy) 방은 tidy(정리), 더러운(dirty) 방은 clean.", "tidy (up) your room", "messy ↔ tidy.", "Let's tidy up the living room.", "거실 좀 정리하자."),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:laundry"], sentence: "I have many laundries to do.",
        answers: ["I have a lot of laundry to do", "I have lots of laundry to do"],
        feedback: fb("laundry는 셀 수 없는 명사라 -s가 없고 many 대신 a lot of.", "a lot of laundry", "much laundry는 부정문·의문문에서 주로.", "There's a lot of laundry in the basket.", "빨래 바구니에 빨래가 많다."),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:iron"], prompt: "How do you pronounce 'iron'?",
        options: [
          { text: "/ˈaɪərn/ [아이언]", why: "정답. r은 소리 나지 않습니다." },
          { text: "/ˈaɪrɒn/ [아이론]", why: "철자대로 읽는 흔한 실수입니다." },
        ],
        answer: 0,
        feedback: fb("iron은 [아이언]처럼 발음합니다.", "iron /ˈaɪərn/", "Iron Man도 [아이언맨].", "I need to iron this shirt.", "이 셔츠를 다려야 해."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:vacuum"], sentence: "I ___ the floor every Saturday morning.",
        answers: ["vacuum", "clean", "sweep", "mop", "wash"], traps: { vacuums: "주어 I에는 -s가 붙지 않습니다." },
        feedback: fb("바닥 청소: vacuum(청소기), sweep(빗자루), mop(대걸레).", "vacuum the floor", "주어 I → 동사원형.", "He vacuums the carpet.", "그는 카펫을 청소기로 민다."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:wash"], ko: "저녁 먹기 전에 손 씻어.",
        words: ["Wash", "your", "hands", "before", "dinner"], answers: ["Wash your hands before dinner"],
        feedback: fb("명령문은 동사원형으로 시작. 식사 앞에는 관사가 없습니다.", "before dinner", "손은 복수 hands.", "Brush your teeth before bed.", "자기 전에 이 닦아."),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:do-the-dishes"], source: "나는 요리하고 남동생은 설거지를 해.",
        answers: ["I cook and my brother does the dishes", "I cook, and my brother does the dishes", "I cook and my brother washes the dishes", "I cook, and my brother washes the dishes", "I cook and my younger brother does the dishes", "I cook, and my younger brother does the dishes"],
        feedback: fb("my brother는 3인칭 단수 → does / washes.", "my brother does the dishes", "do → does, wash → washes.", "My dad does the ironing.", "아빠가 다림질을 하신다."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "No article", titleKo: "관사를 쓰지 않는 경우",
    objective: "일반적인 복수·불가산 명사, 식사·운동·언어, go home / go to bed 같은 표현에서 관사를 빼는 규칙을 익힙니다.",
    grammarTopicId: "articles",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "correct", tags: ["grammar:articles"], sentence: "I go to the bed at eleven.",
        answers: ["I go to bed at eleven", "I go to bed at 11"],
        feedback: fb("잠자러 가다 = go to bed (관사 없음).", "go to bed / go home / go to work", "장소의 본래 목적을 말할 때는 관사를 뺍니다.", "I go to work by bus.", "나는 버스로 출근한다."),
      },
      {
        id: `${U}-l6-e2`, type: "mcq", tags: ["grammar:articles"], prompt: "Talking about cats in general:",
        options: [
          { text: "I love the cats.", why: "특정 고양이들을 가리키는 말이 됩니다." },
          { text: "I love cats.", why: "정답. 일반적인 이야기 → 관사 없는 복수." },
          { text: "I love a cat.", why: "어떤 고양이 한 마리를 사랑한다는 어색한 뜻입니다." },
        ],
        answer: 1,
        feedback: fb("어떤 종류 전체를 말할 때는 관사 없는 복수.", "I love cats.", "the cats = 그 고양이들(특정).", "Dogs are loyal.", "개는 충성스럽다."),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:articles"], prompt: "\"We usually have ___ breakfast at seven.\"",
        options: [
          { text: "a", why: "식사 이름 앞에는 관사를 쓰지 않습니다. 형용사가 붙을 때만 a big breakfast." },
          { text: "the", why: "특정한 식사를 가리키는 게 아니라 습관입니다." },
          { text: "(no article)", why: "정답. have breakfast." },
        ],
        answer: 2,
        feedback: fb("have breakfast / lunch / dinner에는 관사가 없습니다.", "have breakfast", "형용사가 붙으면 a: have a big breakfast.", "Let's have lunch together.", "같이 점심 먹자."),
      },
      {
        id: `${U}-l6-e4`, type: "mcq", tags: ["grammar:articles"], prompt: "Which sentence is correct?",
        options: [
          { text: "She speaks the English very well.", why: "언어 이름 앞에는 관사가 없습니다." },
          { text: "She plays the tennis on Sundays.", why: "운동 이름 앞에는 관사가 없습니다." },
          { text: "She plays tennis and speaks English.", why: "정답." },
        ],
        answer: 2,
        feedback: fb("운동(play tennis)과 언어(speak English) 앞에는 관사가 없습니다.", "play tennis / speak English", "악기는 the: play the piano.", "He studies maths.", "그는 수학을 공부한다."),
      },
      {
        id: `${U}-l6-e5`, type: "correct", tags: ["grammar:articles"], sentence: "I'm tired. I want to go to the home.",
        answers: ["I'm tired. I want to go home", "I'm tired I want to go home", "I am tired. I want to go home"],
        feedback: fb("go home은 관사도 to도 없습니다.", "go home / at home", "be at home(집에 있다)은 at만 씁니다.", "I stayed at home all day.", "하루 종일 집에 있었다."),
      },
      {
        id: `${U}-l6-e6`, type: "mcq", tags: ["grammar:articles"], prompt: "\"___ water in this city is very clean.\" (talking about the water here)",
        options: [
          { text: "The", why: "정답. in this city로 범위가 정해진 특정한 물." },
          { text: "A", why: "water는 셀 수 없어 a를 쓰지 않습니다." },
          { text: "(nothing)", why: "in this city로 특정되었으므로 the가 필요합니다." },
        ],
        answer: 0,
        feedback: fb("일반적인 물은 관사 없이(Water is important), 범위가 정해지면 the.", "Water … / The water in …", "뒤에 꾸미는 말(in this city)이 있으면 특정이 됩니다.", "The coffee here is great.", "여기 커피 정말 맛있어."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:articles"], source: "나는 보통 집에서 저녁을 먹어.",
        answers: ["I usually have dinner at home", "I usually eat dinner at home"],
        feedback: fb("have dinner(관사 없음), at home(관사 없음).", "have dinner at home", "the home, a dinner로 쓰지 마세요.", "I usually have lunch at work.", "나는 보통 회사에서 점심을 먹어."),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a room for rent", titleKo: "읽기: 방 임대 광고",
    objective: "셰어하우스 방 임대 광고를 읽고 방의 시설, 공용 공간, 규칙, 월세를 파악합니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: ROOM_AD, question: "What is in the room for rent?",
        options: [
          { text: "A bed, a desk and a big window", why: "정답." },
          { text: "A fridge and a washing machine", why: "이것들은 부엌에 있습니다." },
          { text: "A sofa and a TV", why: "소파와 TV는 광고에 나오지 않습니다. The room has 뒤에 나열된 물건만 방에 있습니다." },
        ],
        answer: 0,
        feedback: fb("The room has a bed, a desk and a big window.", "has + a/an + 명사", "처음 소개하는 물건은 a/an.", "The room has a small balcony.", "그 방에는 작은 발코니가 있다."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:there-is-are"], passage: ROOM_AD, question: "Which is NOT in the apartment?",
        options: [
          { text: "A balcony", why: "There's a balcony라고 했습니다." },
          { text: "A dishwasher", why: "정답: there isn't a dishwasher." },
          { text: "A washing machine", why: "세탁기는 The kitchen has … a washing machine에 나옵니다. there isn't가 붙은 물건을 찾으세요." },
        ],
        answer: 1,
        feedback: fb("there isn't a … = ~이 없다.", "There's a balcony, but there isn't a dishwasher.", "but 뒤의 부정에 주목하세요.", "There isn't a lift.", "엘리베이터가 없다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading"], passage: ROOM_AD, question: "Who do you share the kitchen with?",
        options: [
          { text: "The owner's family", why: "집주인 가족은 나오지 않습니다. share … with 뒤에 함께 쓰는 사람이 나옵니다." },
          { text: "Two students", why: "정답." },
          { text: "Nobody", why: "share(같이 쓰다)라고 했습니다." },
        ],
        answer: 1,
        feedback: fb("share A with B = A를 B와 같이 쓰다.", "share … with two students", "with 뒤가 함께하는 사람입니다.", "I share a room with my sister.", "나는 언니와 방을 같이 쓴다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:tidy"], passage: ROOM_AD, question: "What do the housemates do every Sunday?",
        options: [
          { text: "They have a party.", why: "파티 이야기는 없습니다. every Sunday가 있는 문장의 동사는 clean입니다." },
          { text: "They clean the apartment together.", why: "정답." },
          { text: "They pay the rent.", why: "월세는 a month(매달)입니다." },
        ],
        answer: 1,
        feedback: fb("We clean the apartment together every Sunday.", "every Sunday (전치사 없음)", "so please be tidy = 그러니 깔끔하게 지내 주세요.", "We clean the house every weekend.", "우리는 주말마다 집을 청소한다."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading"], source: "Rent: 550,000 won a month (internet included). No pets, please.",
        answers: ["월세 55만 원 인터넷 포함 반려동물은 안 됩니다", "월세는 55만 원이고 인터넷 포함입니다 반려동물은 안 돼요", "집세 한 달 55만 원 인터넷 포함 애완동물 금지", "월세 55만 원 인터넷 포함 애완동물은 안 됩니다", "월세 55만 원 인터넷 포함 반려동물 금지"],
        feedback: fb("a month = 한 달에(월), included = 포함된, No pets = 반려동물 금지.", "… a month / … included / No …", "No + 명사는 금지 표지에 자주 씁니다.", "No smoking.", "금연."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: moving day", titleKo: "듣기: 이사하는 날",
    objective: "이삿날 가구를 어디에 둘지 이야기하는 대화를 듣고 물건과 위치, 관사를 정확히 알아듣습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:articles"],
        audio: "Where do you want the sofa?", answers: ["Where do you want the sofa?", "Where do you want the sofa"],
        feedback: fb("the sofa: 지금 옮기는 '그' 소파. the는 /ðə/로 약합니다.", "Where do you want the …?", "do you는 [두유] 또는 [쥬]로 들립니다.", "Where do you want the boxes?", "상자들 어디에 둘까요?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "vocab:window"],
        audio: "Put it under the window, opposite the TV.", options: ["Under the window, opposite the TV", "Next to the window, near the door", "In the bedroom"], answers: ["Under the window, opposite the TV"],
        feedback: fb("under the window = 창문 아래, opposite the TV = TV 맞은편.", "under / opposite", "장소 전치사 두 개가 연달아 나옵니다.", "Put the plant next to the door.", "화분은 문 옆에 둬."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:articles"],
        audio: "This box has some plates and a lamp in it. The lamp is for the bedroom.", options: ["The lamp goes in the bedroom.", "The plates go in the bedroom.", "There are two lamps."], answers: ["The lamp goes in the bedroom."],
        feedback: fb("a lamp(처음) → the lamp(다시)는 같은 램프입니다.", "a lamp → the lamp", "관사가 a에서 the로 바뀌면 같은 물건이라는 신호.", "I found a key. The key is old.", "열쇠를 찾았어. 그 열쇠는 오래됐어."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:fridge"],
        audio: "The fridge goes in the kitchen.", answers: ["The fridge goes in the kitchen", "The fridge goes in the kitchen."],
        feedback: fb("goes in = ~에 들어가다(놓이다). the가 두 번 약하게 나옵니다.", "The … goes in the …", "fridge의 /dʒ/ 끝소리를 들으세요.", "The bed goes in the big room.", "침대는 큰 방에 들어가."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "vocab:tidy"],
        audio: "It's a mess in here! Let's unpack tomorrow and tidy up then.", options: ["They will tidy up today.", "They will unpack and tidy up tomorrow.", "The room is already tidy."], answers: ["They will unpack and tidy up tomorrow."],
        feedback: fb("It's a mess = 엉망이다. unpack = 짐을 풀다, tidy up = 정리하다.", "a mess / unpack / tidy up", "tomorrow가 시간 단서.", "Let's tidy up later.", "나중에 정리하자."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:articles"],
        audio: "I'm so tired. I want to have dinner and go to bed.", options: ["The speaker wants to eat and sleep.", "The speaker wants to buy a bed.", "The speaker wants to cook for friends."], answers: ["The speaker wants to eat and sleep."],
        feedback: fb("have dinner, go to bed: 관사 없는 일상 표현.", "have dinner / go to bed", "a bed라고 하면 침대(물건) 자체가 됩니다.", "I just want to go home.", "그냥 집에 가고 싶어."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: my dream room", titleKo: "쓰기: 꿈의 방",
    objective: "꿈꾸는 방을 묘사하는 글을 쓰며 There is/are, a/an/the, 장소 전치사를 정확히 사용합니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:articles"], sentence: "In my dream room there is big bed and a armchair.",
        answers: ["In my dream room there is a big bed and an armchair", "In my dream room, there is a big bed and an armchair", "In my dream room there's a big bed and an armchair"],
        feedback: fb("실수 두 개: 단수 명사 앞 관사(a big bed), 모음 소리 앞 an(an armchair).", "a big bed / an armchair", "명사마다 관사를 확인하세요.", "There's a desk and an old lamp.", "책상 하나와 오래된 램프 하나가 있다."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "grammar:articles"], ko: "침대 위에는 큰 창문이 있어.",
        words: ["There's", "a", "big", "window", "above", "the", "bed"], answers: ["There's a big window above the bed"],
        feedback: fb("새로운 물건(a big window), 이미 말한 침대(the bed).", "There's a … above the …", "above = ~ 위에(떨어져서), on = ~ 위에(닿아서).", "There's a picture above the sofa.", "소파 위에 그림이 걸려 있다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:articles", "grammar:there-is-are"],
        prompt: "Describe your dream room (5–7 sentences).",
        promptKo: "꿈의 방을 5~7문장으로 묘사하세요. There is/are 2번 이상, a/an으로 처음 소개한 물건을 the로 다시 언급하기 1번 이상, 장소 전치사 2개 이상, 그 방에서 하고 싶은 일 1가지를 넣으세요.",
        minWords: 45,
        requirements: [
          { pattern: "\\bthere('s| is| are)\\b[\\s\\S]*\\bthere('s| is| are)\\b", label: "There is/are (2번)" },
          { pattern: "\\b(a|an) [a-z ]{0,20}?\\b(\\w+)\\b[\\s\\S]*\\bthe \\2\\b", label: "a/an → the (같은 물건 다시 언급)" },
          { pattern: "\\b(next to|opposite|near|in front of|behind|between|under|above|on|in)\\b[\\s\\S]*\\b(next to|opposite|near|in front of|behind|between|under|above)\\b", label: "장소 전치사 2개 이상" },
          { pattern: "\\b(i can|i want to|i'd like to|i would like to|i will|i'll|i'd)\\b", label: "그 방에서 하고 싶은 일" },
        ],
        sample: "My dream room is on the top floor of an old house by the sea. There's a huge window, and the window looks out over the beach. There's a soft bed opposite the window, so I can see the sea in the morning. Next to the bed there are shelves with hundreds of books. There's also an armchair in the corner, and the armchair is next to a small lamp. I want to read there every evening.",
        feedback: fb("방 묘사는 '전체 위치 → 큰 물건 → 작은 물건 → 하고 싶은 일' 순서가 좋습니다. 처음은 a/an, 다시 말할 때 the.", "There's a … The … is next to …", "단수 명사마다 관사가 있는지 마지막에 확인하세요.", "There's a desk. The desk is by the window.", "책상이 하나 있다. 책상은 창가에 있다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 11 exam", titleKo: "11단원 시험",
    objective: "방·가구·집안일 어휘, a/an/the, 관사를 쓰지 않는 경우, 약모음 /ə/를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:articles"], sentence: "She bought ___ umbrella because it was raining.",
        answers: ["an"], traps: { a: "umbrella는 모음 소리로 시작합니다.", the: "처음 말하는 우산이므로 a/an." },
        feedback: fb("모음 소리 앞 an, 처음 말하는 것이므로 부정관사.", "an umbrella", "u가 '어' 소리면 an, '유' 소리면 a.", "a uniform / an umbrella", "유니폼 / 우산"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:articles"], prompt: "Choose the correct sentence.",
        options: [
          { text: "I go to the work by the bus.", why: "go to work, by bus 모두 관사가 없습니다." },
          { text: "I go to work by bus.", why: "정답." },
          { text: "I go to a work by a bus.", why: "work(직장)와 by + 교통수단에는 관사를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("go to work, by bus/train/car: 관사 없음.", "go to work by bus", "on foot(걸어서)도 관사 없음.", "I go to school on foot.", "나는 걸어서 학교에 간다."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:do-the-dishes"], sentence: "Can you make the dishes tonight?",
        answers: ["Can you do the dishes tonight", "Can you wash the dishes tonight"],
        feedback: fb("설거지는 do/wash the dishes.", "do the dishes", "make the bed(침대 정리)와 구별하세요.", "I'll make the bed.", "내가 침대 정리할게."),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:schwa"],
        audio: "There's a lemon in the fridge.", options: ["There's a lemon in the fridge.", "There's lemon in a fridge.", "There are lemons in the fridge."], answers: ["There's a lemon in the fridge."],
        feedback: fb("a /ə/와 the /ðə/는 약하지만 문장의 필수 부분입니다.", "There's ə LEM-ən in ðə FRIDGE.", "약한 기능어를 놓치지 마세요.", "There's an apple on the table.", "탁자 위에 사과가 하나 있어."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:tidy"], prompt: "Your desk has papers and cups everywhere. It is…",
        options: [
          { text: "tidy", why: "tidy는 정돈된 상태입니다." },
          { text: "messy", why: "정답." },
          { text: "empty", why: "물건이 많으니 비어 있지 않습니다." },
        ],
        answer: 1,
        feedback: fb("messy(어질러진) ↔ tidy(정돈된).", "messy ↔ tidy", "dirty(더러운) ↔ clean(깨끗한)과 구별하세요.", "My brother's room is always messy.", "남동생 방은 늘 어질러져 있다."),
      },
      {
        id: `${U}-ex-e6`, type: "fill", tags: ["grammar:articles"], sentence: "I have a dog and a cat. ___ dog is called Max.",
        answers: ["The"], traps: { A: "이미 말한 개를 다시 가리키므로 The." },
        feedback: fb("두 번째 언급 → the.", "a dog → the dog", "이야기 흐름에서 관사가 바뀌는 지점을 찾으세요.", "I met a girl. The girl was from Spain.", "한 여자아이를 만났어. 그 아이는 스페인에서 왔어."),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: ROOM_AD, question: "Can you live there with your cat?",
        options: [
          { text: "Yes, pets are welcome.", why: "No pets라고 했습니다." },
          { text: "No, pets are not allowed.", why: "정답." },
          { text: "Only on Sundays.", why: "일요일은 청소하는 날입니다." },
        ],
        answer: 1,
        feedback: fb("No pets = 반려동물 불가.", "No pets, please.", "광고의 짧은 규칙 문구를 놓치지 마세요.", "No food in the library.", "도서관 내 음식 반입 금지."),
      },
      {
        id: `${U}-ex-e8`, type: "correct", tags: ["grammar:articles"], sentence: "My mother is doctor and my father is an teacher.",
        answers: ["My mother is a doctor and my father is a teacher", "My mother is a doctor, and my father is a teacher"],
        feedback: fb("직업 앞 a/an, teacher는 자음 소리 → a.", "a doctor / a teacher", "an은 모음 소리 앞에만.", "She's an architect.", "그녀는 건축가다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:schwa"],
        target: "There's a banana and a lemon on the table.",
        feedback: fb("bə-NA-nə, LEM-ən, a /ə/, the /ðə/: 약한 모음을 짧게.", "ə bə-NA-nə ən ə LEM-ən", "and도 /ən/으로 약해집니다.", "There's a camera in the bag.", "가방에 카메라가 있어."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:articles", "grammar:there-is-are"], source: "우리 집에는 작은 부엌이 있는데, 그 부엌은 아주 밝아.",
        answers: ["There's a small kitchen in my house, and the kitchen is very bright", "There is a small kitchen in my house, and the kitchen is very bright", "My house has a small kitchen, and the kitchen is very bright", "There's a small kitchen in my house and it's very bright", "My house has a small kitchen and it is very bright", "There is a small kitchen in my home, and the kitchen is very bright", "My home has a small kitchen, and it's very bright"],
        feedback: fb("처음 소개 → a small kitchen, 다시 언급 → the kitchen 또는 it.", "a … → the … / it", "두 번째에 a를 다시 쓰면 다른 부엌처럼 들립니다.", "I have a bike. The bike is red.", "자전거가 있어. 빨간색이야."),
      },
    ],
  },
];
