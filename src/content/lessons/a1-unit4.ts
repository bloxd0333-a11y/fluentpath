import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u4";

const MENU =
  "SUNNY CAFÉ — LUNCH MENU (11:30–3:00)\nSandwiches: Ham & cheese ₩6,500 · Egg & salad ₩6,000 · Chicken ₩7,000\nSoups (with a slice of bread): Tomato ₩5,500 · Vegetable ₩5,500\nDrinks: Coffee ₩3,500 · Tea ₩3,000 · Fresh orange juice ₩4,500 · Water: free\nToday's special: Spicy chicken noodles ₩8,000\nAll sandwiches come with a small bowl of fruit. Sorry, we don't have any vegetarian noodles today.";

export const a1Unit4: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Food and drinks", titleKo: "음식과 음료",
    objective: "기본 음식·음료 단어를 익히고, 셀 수 없는 음식(water, bread, cheese)을 a glass of, a slice of 같은 단위와 함께 씁니다.",
    vocabIds: ["water", "bread", "vegetable", "fruit", "meat", "cheese"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:water", "grammar:countable-uncountable"], prompt: "Choose the most natural request.",
        options: [
          { text: "Can I have a glass of water?", why: "정답. 셀 수 없는 water를 a glass of로 셉니다." },
          { text: "Can I have two waters?", why: "water는 일반적으로 셀 수 없어서 -s를 붙이지 않습니다." },
          { text: "Can I have water one?", why: "한국어식 어순(물 하나)입니다. 영어에서는 단위가 앞에 옵니다." },
        ],
        answer: 0,
        feedback: fb("물·우유·주스 같은 액체는 셀 수 없어 잔·병 같은 단위로 셉니다.", "a glass / bottle of water", "단위 + of + 음식 순서로 외우세요.", "Two bottles of water, please.", "물 두 병 주세요."),
      },
      {
        id: `${U}-l1-e2`, type: "correct", tags: ["vocab:bread", "grammar:countable-uncountable"], sentence: "I ate three breads this morning.",
        answers: ["I ate three slices of bread this morning", "I ate three pieces of bread this morning"],
        feedback: fb("bread는 셀 수 없는 명사라 three breads라고 하지 않고 slices/pieces of bread로 셉니다.", "a slice of bread", "식빵 한 장은 a slice, 빵 한 덩어리는 a loaf.", "I'd like a slice of toast.", "토스트 한 장 주세요."),
      },
      {
        id: `${U}-l1-e3`, type: "mcq", tags: ["vocab:fruit"], prompt: "Which one is a fruit?",
        options: [
          { text: "carrot", why: "당근은 채소(vegetable)입니다." },
          { text: "pear", why: "정답. 배는 과일입니다." },
          { text: "onion", why: "onion은 양파로 과일이 아니라 채소(vegetable)입니다." },
        ],
        answer: 1,
        feedback: fb("pear(배), apple(사과), grape(포도)는 fruit, carrot·onion·cabbage는 vegetable입니다.", "fruit vs vegetable", "pear와 pair(한 쌍)는 발음이 같습니다.", "I had a pear and some grapes.", "배 하나와 포도를 좀 먹었다."),
      },
      {
        id: `${U}-l1-e4`, type: "fill", tags: ["vocab:meat"], sentence: "My sister is a vegetarian. She doesn't eat ___.",
        answers: ["meat"], traps: { meet: "meet는 '만나다'입니다. 발음은 같지만 철자가 다릅니다.", meats: "고기 전체는 셀 수 없는 명사라 -s를 붙이지 않습니다." },
        feedback: fb("채식주의자(vegetarian)는 고기(meat)를 먹지 않습니다. meat와 meet는 발음이 같습니다.", "meat = 고기 / meet = 만나다", "같은 소리 단어는 문맥으로 철자를 고르세요.", "I don't eat red meat.", "나는 붉은 고기를 먹지 않는다."),
      },
      {
        id: `${U}-l1-e5`, type: "order", tags: ["vocab:cheese", "grammar:countable-uncountable"], ko: "샌드위치에 치즈 한 장 넣어 주세요.",
        words: ["Please", "put", "a", "slice", "of", "cheese", "in", "my", "sandwich"], answers: ["Please put a slice of cheese in my sandwich"],
        feedback: fb("cheese는 셀 수 없어 a slice of로 셉니다.", "a slice of cheese", "얇게 썬 것은 slice, 덩어리 한 조각은 piece.", "Can I have a piece of cake?", "케이크 한 조각 주실래요?"),
      },
      {
        id: `${U}-l1-e6`, type: "translate", direction: "ko-en", tags: ["vocab:vegetable"], source: "채소를 더 많이 먹어야 해.",
        answers: ["I should eat more vegetables", "You should eat more vegetables", "I need to eat more vegetables", "We should eat more vegetables"],
        feedback: fb("vegetable은 셀 수 있어 복수 vegetables로 씁니다. '~해야 한다'는 should / need to.", "eat more vegetables", "발음은 3음절: VEG-ta-bles.", "Kids should drink more milk.", "아이들은 우유를 더 마셔야 한다."),
      },
      {
        id: `${U}-l1-e7`, type: "listen", mode: "choose", tags: ["listening", "vocab:water"],
        audio: "A bottle of water and a bowl of rice, please.", options: ["물 한 잔, 밥 한 공기", "물 한 병, 밥 한 공기", "물 두 병, 쌀 한 봉지"], answers: ["물 한 병, 밥 한 공기"],
        feedback: fb("bottle = 병, bowl = 그릇(공기). 단위가 무엇인지가 핵심 정보입니다.", "a bottle of / a bowl of", "bottle /ˈbɑːtl/과 bowl /boʊl/의 소리 차이를 기억하세요.", "A cup of tea and a glass of juice, please.", "차 한 잔이랑 주스 한 잔 주세요."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "Countable and uncountable nouns", titleKo: "셀 수 있는·없는 명사",
    objective: "셀 수 있는 명사와 셀 수 없는 명사를 구별해 a/an·복수 -s·단위 표현을 바르게 쓰고, How many와 How much를 고릅니다.",
    grammarTopicId: "countable-uncountable",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:countable-uncountable"], prompt: "Which noun is uncountable?",
        options: [
          { text: "egg", why: "an egg, two eggs — 셀 수 있습니다." },
          { text: "rice", why: "정답. 쌀·밥은 알갱이 전체라 셀 수 없습니다." },
          { text: "sandwich", why: "a sandwich, two sandwiches — 셀 수 있습니다." },
        ],
        answer: 1,
        feedback: fb("쌀, 설탕, 소금처럼 작은 알갱이가 모인 것은 셀 수 없습니다.", "rice, sugar, salt = 셀 수 없음", "'나눠도 같은 이름인가?'를 기준으로 판단하세요.", "We need some sugar.", "설탕이 좀 필요해."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:countable-uncountable"], sentence: "How ___ eggs do we need?",
        answers: ["many"], traps: { much: "egg는 셀 수 있으므로 How many입니다." },
        feedback: fb("셀 수 있는 명사의 수는 How many, 셀 수 없는 명사의 양은 How much.", "How many + 복수 / How much + 셀 수 없음", "명사 끝에 -s가 있으면 How many일 가능성이 높습니다.", "How much flour do we need?", "밀가루가 얼마나 필요해?"),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:countable-uncountable"], sentence: "The milk are in the fridge.",
        answers: ["The milk is in the fridge"],
        feedback: fb("셀 수 없는 명사는 항상 단수 취급이라 is를 씁니다.", "셀 수 없는 명사 + is", "양이 많아도 단수입니다: A lot of milk is…", "The coffee is too hot.", "커피가 너무 뜨겁다."),
      },
      {
        id: `${U}-l2-e4`, type: "fill", tags: ["grammar:countable-uncountable"], sentence: "Could I have two ___ of coffee?",
        answers: ["cups"], traps: { cup: "two가 있으므로 단위에 -s가 필요합니다.", coffees: "단위를 쓸 때는 coffee가 아니라 단위(cups)에 -s를 붙입니다." },
        feedback: fb("여러 개일 때는 단위에만 -s를 붙입니다: two cups of coffee.", "숫자 + 단위s + of + 명사", "coffees라고 하지 않도록 -s를 단위로 옮기세요.", "three bottles of juice", "주스 세 병"),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:countable-uncountable"], prompt: "\"I love ___.\" (닭고기를 좋아한다는 뜻)",
        options: [
          { text: "chickens", why: "chickens는 살아 있는 닭 여러 마리입니다." },
          { text: "a chicken", why: "a chicken은 닭 한 마리입니다." },
          { text: "chicken", why: "정답. 음식으로서의 닭고기는 셀 수 없습니다." },
        ],
        answer: 2,
        feedback: fb("chicken은 동물일 때 셀 수 있고, 음식(고기)일 때는 셀 수 없습니다.", "chicken (음식) = 셀 수 없음", "음식 재료는 대부분 셀 수 없다고 기억하면 편합니다.", "We had fish for dinner.", "우리는 저녁으로 생선을 먹었다."),
      },
      {
        id: `${U}-l2-e6`, type: "translate", direction: "ko-en", tags: ["grammar:countable-uncountable"], source: "우유 한 잔이랑 바나나 두 개 주세요.",
        answers: ["A glass of milk and two bananas, please", "Can I have a glass of milk and two bananas, please?", "I'd like a glass of milk and two bananas, please", "Can I have a glass of milk and two bananas?"],
        feedback: fb("milk는 단위(a glass of)로, banana는 숫자 + 복수로 셉니다.", "a glass of milk / two bananas", "셀 수 있는지 먼저 판단하고 세는 방법을 고르세요.", "A cup of tea and three cookies, please.", "차 한 잔이랑 쿠키 세 개 주세요."),
      },
      {
        id: `${U}-l2-e7`, type: "order", tags: ["grammar:countable-uncountable"], ko: "설탕은 얼마나 넣어 드릴까요?",
        words: ["How", "much", "sugar", "do", "you", "want"], answers: ["How much sugar do you want"],
        feedback: fb("sugar는 셀 수 없어 How much를 씁니다.", "How much + 셀 수 없는 명사", "대답: Just a little, please. / No sugar, thanks.", "How much water do you drink a day?", "하루에 물을 얼마나 마셔?"),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: /ɪ/ and /iː/", titleKo: "발음: /ɪ/ 와 /iː/",
    objective: "느슨하고 짧은 /ɪ/(chips, milk)와 긴장되고 긴 /iː/(cheese, meal)를 구별해 듣고 말합니다.",
    pronunciationId: "short-long-i",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:i-ee", "listening"],
        audio: "cheese", options: ["chips", "cheese"], answers: ["cheese"],
        feedback: fb("cheese는 입꼬리를 당긴 긴 /iː/와 끝소리 /z/입니다. chips는 짧은 /ɪ/와 /ps/로 끝납니다.", "cheese /tʃiːz/ vs chips /tʃɪps/", "모음 길이와 끝 자음 두 가지를 함께 들으세요.", "Cheese and crackers, please.", "치즈랑 크래커 주세요."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:i-ee", "listening"],
        audio: "I live near the station.", options: ["live", "leave"], answers: ["live"],
        feedback: fb("live는 짧은 /ɪ/, leave는 긴 /iː/입니다. 'near the station(역 근처)'이라는 문맥도 live를 가리킵니다.", "live /lɪv/ vs leave /liːv/", "'I live in Seoul'을 '이-' 하고 길게 말하면 '서울을 떠난다'로 들립니다.", "When do you leave?", "언제 떠나?"),
      },
      {
        id: `${U}-l3-e3`, type: "listen", mode: "choose", tags: ["pron:i-ee", "listening"],
        audio: "Can you fill this cup?", options: ["fill", "feel"], answers: ["fill"],
        feedback: fb("fill(채우다)은 짧고 느슨한 /ɪ/, feel(느끼다)은 길고 긴장된 /iː/입니다.", "fill /fɪl/ vs feel /fiːl/", "컵을 '채우는' 상황이라는 문맥도 함께 확인하세요.", "I feel full.", "배불러."),
      },
      {
        id: `${U}-l3-e4`, type: "mcq", tags: ["pron:i-ee"], prompt: "Which word has the LONG /iː/ sound?",
        options: [
          { text: "milk", why: "milk는 짧은 /ɪ/입니다." },
          { text: "meal", why: "정답. meal /miːl/은 긴 /iː/." },
          { text: "dish", why: "dish는 짧은 /ɪ/입니다." },
        ],
        answer: 1,
        feedback: fb("철자 ea, ee는 대부분 긴 /iː/(meal, eat, cheese), 자음 사이의 i는 대부분 짧은 /ɪ/(milk, dish)입니다.", "ea / ee → /iː/ · i → /ɪ/", "철자 패턴은 예외가 있으니 소리로 최종 확인하세요(bread /e/).", "Let's eat a big meal.", "푸짐하게 먹자."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:i-ee", "speaking"],
        target: "Three cheese pizzas, please.",
        feedback: fb("three, cheese, pizza(/ˈpiːtsə/) 모두 긴 /iː/입니다. 입꼬리를 옆으로 당기고 길게 늘이세요.", "/iː/ three, cheese, pizza", "please도 /iː/입니다. 문장 전체가 /iː/ 연습입니다.", "Green tea, please.", "녹차 주세요."),
      },
      {
        id: `${U}-l3-e6`, type: "speak", mode: "repeat", tags: ["pron:i-ee", "speaking"],
        target: "This fish is a little bit big.",
        feedback: fb("this, fish, is, little, bit, big 모두 짧고 느슨한 /ɪ/입니다. 한국어 '이'처럼 힘주지 마세요.", "/ɪ/ = 짧고 느슨하게", "턱을 살짝 내리고 '이'와 '에' 사이 소리를 짧게 내 보세요.", "This milk is in the bin.", "이 우유는 쓰레기통에 있다."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Order at a café", titleKo: "말하기: 카페에서 주문",
    objective: "카페에서 I'd like… / Can I have…?로 주문하고, 사이즈·매장 이용 여부 같은 직원의 질문에 답합니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:countable-uncountable"],
        target: "I'd like a large latte, please.",
        feedback: fb("I'd like는 I want보다 공손한 주문 표현입니다. I'd의 d를 살짝 붙여 [아이드라잌]처럼 말하세요.", "I'd like + 음식 + please", "please를 끝에 붙이면 훨씬 부드러워집니다.", "I'd like a small green tea, please.", "녹차 작은 사이즈로 주세요."),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:some-any"],
        target: "Can I have some water, please?",
        feedback: fb("부탁하는 질문에서는 any가 아니라 some을 씁니다.", "Can I have some …?", "Can I have…?는 I'd like…와 함께 가장 많이 쓰는 주문 표현입니다.", "Can I have some napkins?", "냅킨 좀 주시겠어요?"),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking"],
        target: "Hi! What can I get for you?", promptKo: "음료 하나와 먹을 것 하나를 주문하세요. 예: I'd like an iced americano and a muffin, please.",
        requirements: [
          { pattern: "\\b(i'd like|i would like|can i have|could i have|i'll have)\\b", label: "주문 표현 (I'd like / Can I have)" },
          { pattern: "\\band\\b", label: "and로 두 가지 주문" },
        ],
        feedback: fb("주문은 'I'd like A and B, please.' 한 문장으로 충분합니다.", "I'd like A and B, please.", "'Give me…'는 명령처럼 들려 무례할 수 있습니다.", "I'll have a hot chocolate and a cookie, please.", "핫초코랑 쿠키 하나 주세요."),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking"],
        target: "For here or to go?", promptKo: "매장에서 먹을지(for here), 포장할지(to go) 답하세요.",
        requirements: [
          { pattern: "\\b(for here|to go|take away|takeaway)\\b", label: "For here / To go" },
        ],
        feedback: fb("'For here or to go?'는 매장 이용인지 포장인지 묻는 질문입니다. 짧게 'For here, please.' 또는 'To go, please.'라고 답합니다.", "For here / To go", "영국에서는 'Eat in or take away?'라고 묻습니다.", "To go, please. Can I have a lid?", "포장이요. 뚜껑 주시겠어요?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:spicy"],
        target: "Our special today is spicy noodles. Would you like to try it?", promptKo: "정중하게 거절하거나 덜 맵게 해 달라고 요청해 보세요.",
        requirements: [
          { pattern: "\\b(no, thank you|no thanks|less spicy|not too spicy|mild|yes, please)\\b", label: "정중한 답 (No, thank you / less spicy)" },
        ],
        feedback: fb("거절할 때는 'No, thank you.', 덜 맵게는 'Can you make it less spicy?'라고 말합니다.", "No, thank you. / less spicy", "No만 말하면 퉁명스럽게 들립니다. thank you를 꼭 붙이세요.", "Yes, please, but not too spicy.", "네, 그런데 너무 맵지 않게요."),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "That's eight thousand five hundred won. Would you like a receipt?", options: ["₩8,500", "₩5,800", "₩18,500"], answers: ["₩8,500"],
        feedback: fb("eight thousand five hundred = 8,500. 큰 숫자는 thousand(천), hundred(백) 단위로 끊어 들으세요.", "8,500 = eight thousand five hundred", "receipt(영수증)의 p는 발음하지 않습니다: /rɪˈsiːt/.", "That's twelve thousand won.", "만 이천 원입니다."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "At the restaurant", titleKo: "식당 표현",
    objective: "식당에서 메뉴 보기부터 계산까지 필요한 단어(menu, order, bill, waiter)와 맛 표현(delicious, spicy)을 익힙니다.",
    vocabIds: ["menu", "order", "bill", "waiter", "delicious", "spicy"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:bill"], prompt: "You finished eating. What do you say?",
        options: [
          { text: "Could we have the bill, please?", why: "정답. 계산서를 요청하는 표준 표현입니다." },
          { text: "How much is the menu?", why: "menu는 차림표라 가격을 묻는 대상이 아닙니다." },
          { text: "Give me the money.", why: "'돈 내놔'라는 뜻이 됩니다." },
        ],
        answer: 0,
        feedback: fb("식사 후 계산은 'Could we have the bill, please?' (미국은 check)", "the bill / the check", "손을 살짝 들고 'Excuse me'로 먼저 부르세요.", "Can we split the bill?", "나눠서 계산할 수 있을까요?"),
      },
      {
        id: `${U}-l5-e2`, type: "correct", tags: ["vocab:order"], sentence: "Are you ready to order for food?",
        answers: ["Are you ready to order", "Are you ready to order food"],
        feedback: fb("order는 목적어를 바로 받습니다. for가 필요 없습니다.", "order + 음식", "'ready to order'만으로 '주문하시겠어요?'가 됩니다.", "I ordered a pizza online.", "인터넷으로 피자를 주문했다."),
      },
      {
        id: `${U}-l5-e3`, type: "mcq", tags: ["vocab:menu"], prompt: "Which sentence uses 'menu' correctly?",
        options: [
          { text: "What menu will you eat?", why: "menu는 음식 하나가 아니라 차림표 전체입니다." },
          { text: "Is bibimbap on the menu?", why: "정답. on the menu = 메뉴판에 있는." },
          { text: "This menu is delicious.", why: "맛있는 것은 음식(dish, food)입니다." },
        ],
        answer: 1,
        feedback: fb("영어 menu는 차림표입니다. 음식 하나는 dish라고 합니다.", "on the menu / a dish", "'뭐 먹을래?'는 What do you want to eat? / What are you having?", "This dish is very popular.", "이 요리가 아주 인기 있어요."),
      },
      {
        id: `${U}-l5-e4`, type: "fill", tags: ["vocab:spicy"], sentence: "This kimchi stew is too ___. Can I have some water?",
        answers: ["spicy", "hot"], traps: { delicious: "too delicious는 어색하고, 물을 찾는 이유가 되지 않습니다.", sweet: "물을 찾는 상황에는 맵다는 말이 더 자연스럽습니다." },
        feedback: fb("too는 '지나치게(그래서 문제)'라는 뜻입니다. 매워서 물을 찾는 상황이므로 spicy.", "too spicy", "hot은 '뜨거운'과 헷갈릴 수 있어 spicy가 더 분명합니다.", "The soup is too salty.", "국이 너무 짜다."),
      },
      {
        id: `${U}-l5-e5`, type: "order", tags: ["vocab:delicious"], ko: "여기 음식 정말 맛있어요!",
        words: ["The", "food", "here", "is", "really", "delicious"], answers: ["The food here is really delicious"],
        feedback: fb("delicious는 이미 강한 형용사라 very보다 really와 잘 어울립니다.", "really / absolutely delicious", "음식을 칭찬하면 종업원이나 요리사가 아주 좋아합니다.", "Everything was delicious, thank you.", "모두 맛있었어요, 감사합니다."),
      },
      {
        id: `${U}-l5-e6`, type: "fill", tags: ["vocab:waiter"], sentence: "___ me! Could we see the menu?",
        answers: ["Excuse"], traps: { Waiter: "'Waiter!'라고 부르면 무례하게 들릴 수 있습니다.", Sorry: "Sorry는 사과할 때 씁니다. 주의를 끌 때는 Excuse me." },
        feedback: fb("종업원을 부를 때는 'Excuse me!'가 가장 공손합니다.", "Excuse me! = 저기요!", "한국어 '저기요/여기요'에 해당합니다.", "Excuse me, is this seat free?", "저기요, 이 자리 비었나요?"),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:spicy"], source: "이거 매워요?",
        answers: ["Is this spicy?", "Is it spicy?", "Is this spicy"],
        feedback: fb("음식이 매운지 물을 때는 'Is this spicy?'입니다.", "Is this spicy?", "대답: It's a little spicy. / It's not spicy at all.", "Is this dish sweet?", "이 요리 달아요?"),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "some and any", titleKo: "some과 any",
    objective: "긍정문·권유에는 some, 부정문·일반 질문에는 any를 쓰고, no와 not any의 같은 뜻을 이해합니다.",
    grammarTopicId: "some-any",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:some-any"], sentence: "We don't have ___ eggs. Let's buy some.",
        answers: ["any"], traps: { some: "부정문(don't have)에는 any를 씁니다.", no: "don't와 no를 함께 쓰면 이중 부정입니다." },
        feedback: fb("부정문에서 '하나도 없다'는 not … any입니다.", "don't have any", "같은 뜻: We have no eggs.", "There isn't any bread left.", "남은 빵이 하나도 없다."),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:some-any"], sentence: "Would you like ___ tea?",
        answers: ["some"], traps: { any: "권유하는 질문(Would you like…?)에는 some을 씁니다." },
        feedback: fb("권유·부탁의 질문은 상대가 '네'라고 할 것을 기대하므로 some을 씁니다.", "Would you like some …?", "가게 직원이 묻는 'Do you have any questions?'와 구별하세요.", "Would you like some more rice?", "밥 좀 더 드실래요?"),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:some-any"], prompt: "Choose the correct question.",
        options: [
          { text: "Are there some restaurants near here?", why: "있는지 없는지 확인하는 일반 질문에는 any를 씁니다." },
          { text: "Are there any restaurants near here?", why: "정답." },
          { text: "Are there any restaurant near here?", why: "any 뒤 셀 수 있는 명사는 복수형이어야 합니다." },
        ],
        answer: 1,
        feedback: fb("있는지 확인하는 일반 질문은 any + 복수/셀 수 없는 명사입니다.", "Are there any + 복수?", "any 뒤 명사의 수(복수)도 함께 확인하세요.", "Do you have any brothers?", "남자 형제 있어?"),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:some-any"], sentence: "I want some banana.",
        answers: ["I want some bananas", "I want a banana"],
        feedback: fb("some 뒤에 셀 수 있는 명사가 오면 복수형이어야 합니다. 하나라면 a banana.", "some + 복수 / a + 단수", "셀 수 있는 단수 명사 앞에는 a/an이 필요합니다.", "I bought some apples.", "사과를 좀 샀다."),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:some-any"], instruction: "부정문으로 바꾸세요 (not … any 사용).",
        source: "There is some milk in the fridge.", answers: ["There isn't any milk in the fridge", "There is not any milk in the fridge"],
        feedback: fb("긍정의 some은 부정문에서 any로 바뀝니다.", "some → not … any", "There's no milk도 같은 뜻입니다.", "There aren't any chairs in the room.", "방에 의자가 하나도 없다."),
      },
      {
        id: `${U}-l6-e6`, type: "correct", tags: ["grammar:some-any"], sentence: "We don't have no time.",
        answers: ["We don't have any time", "We have no time", "We do not have any time"],
        feedback: fb("no와 not을 함께 쓰면 이중 부정이 되어 표준 영어에서 틀립니다.", "not … any = no", "둘 중 하나만 쓰세요: don't have any / have no.", "I have no idea.", "전혀 모르겠어."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:some-any"], source: "냅킨 좀 주시겠어요?",
        answers: ["Can I have some napkins, please?", "Could I have some napkins, please?", "Can I have some napkins?", "Could I have some napkins?", "Can we have some napkins?"],
        feedback: fb("부탁하는 질문이므로 some을 씁니다. napkin은 셀 수 있어 복수 napkins.", "Can I have some + 복수?", "please를 붙이면 더 공손합니다.", "Could I have some ice?", "얼음 좀 주시겠어요?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a café menu", titleKo: "읽기: 카페 메뉴",
    objective: "실제 카페 메뉴판을 읽고 가격·포함 사항·영업시간 정보를 정확히 찾습니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: MENU, question: "How much is the chicken sandwich?",
        options: [
          { text: "₩6,000", why: "6,000원은 계란 샐러드 샌드위치입니다." },
          { text: "₩7,000", why: "정답: 'Chicken ₩7,000'." },
          { text: "₩8,000", why: "8,000원은 오늘의 특선(매운 닭고기 국수)입니다." },
        ],
        answer: 1,
        feedback: fb("메뉴판은 '음식 이름 + 가격' 형식입니다. 같은 chicken이 들어간 다른 메뉴와 헷갈리지 마세요.", "메뉴: 이름 + 가격", "가격을 물을 때: How much is the chicken sandwich?", "How much are the drinks?", "음료는 얼마예요?"),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "grammar:countable-uncountable"], passage: MENU, question: "What comes with the soups?",
        options: [
          { text: "A slice of bread", why: "정답: 'Soups (with a slice of bread)'." },
          { text: "A bowl of fruit", why: "과일은 샌드위치에 함께 나옵니다." },
          { text: "Free coffee", why: "무료인 것은 물입니다." },
        ],
        answer: 0,
        feedback: fb("with는 '~와 함께 나오는'이라는 뜻입니다. bread는 a slice of로 셉니다.", "come with = ~이 함께 나오다", "메뉴판의 괄호 안 정보도 꼼꼼히 읽으세요.", "The steak comes with salad.", "스테이크에는 샐러드가 함께 나온다."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:some-any"], passage: MENU, question: "What is NOT available today?",
        options: [
          { text: "Tomato soup", why: "토마토 수프는 메뉴에 있습니다." },
          { text: "Vegetarian noodles", why: "정답: 'we don't have any vegetarian noodles today.'" },
          { text: "Orange juice", why: "생오렌지주스는 메뉴에 있습니다." },
        ],
        answer: 1,
        feedback: fb("don't have any는 '하나도 없다'는 뜻입니다.", "don't have any = 없다", "available(이용 가능한)이라는 단어도 함께 익혀 두세요.", "Sorry, we don't have any tables free.", "죄송하지만 빈 테이블이 없습니다."),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading"], passage: MENU, question: "Can you order lunch at 4 p.m.?",
        options: [
          { text: "Yes, lunch is all day.", why: "메뉴판에 점심시간이 11:30–3:00으로 적혀 있습니다." },
          { text: "No, lunch finishes at 3:00.", why: "정답. 점심 메뉴는 3시까지입니다." },
          { text: "Only the drinks are for lunch.", why: "음료만 점심 메뉴라는 말은 없습니다. 메뉴 제목의 시간(11:30–3:00)을 보세요." },
        ],
        answer: 1,
        feedback: fb("메뉴판 맨 위의 (11:30–3:00)가 점심 메뉴 제공 시간입니다.", "11:30–3:00 = from 11:30 to 3:00", "시간 범위는 from … to … 또는 until로 말합니다.", "We're open from nine to six.", "9시부터 6시까지 영업합니다."),
      },
      {
        id: `${U}-l7-e5`, type: "read", tags: ["reading"], passage: MENU, question: "You order a ham and cheese sandwich and a tea. How much do you pay?",
        options: [
          { text: "₩9,500", why: "정답. 6,500 + 3,000 = 9,500원." },
          { text: "₩10,000", why: "샌드위치 6,500 + 차 3,000을 다시 계산해 보세요." },
          { text: "₩9,000", why: "샌드위치 가격은 6,500원입니다." },
        ],
        answer: 0,
        feedback: fb("₩6,500 + ₩3,000 = ₩9,500. 영어로는 nine thousand five hundred won.", "9,500 = nine thousand five hundred", "계산 결과를 영어로 소리 내어 말하는 연습도 해 보세요.", "That comes to fifteen thousand won.", "총 만 오천 원입니다."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: taking an order", titleKo: "듣기: 주문 받기",
    objective: "식당 직원과 손님의 대화를 듣고 주문 내용·수량·요청 사항을 정확히 파악합니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "vocab:order"],
        audio: "Are you ready to order?", answers: ["Are you ready to order?", "Are you ready to order"],
        feedback: fb("Are you는 [아유]로 이어지고, ready to는 [레디루]처럼 약하게 들립니다.", "Are you ready to order?", "식당에서 가장 먼저 듣게 되는 질문이니 소리 덩어리로 외워 두세요.", "Can I take your order?", "주문 받아도 될까요?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "grammar:countable-uncountable"],
        audio: "I'll have the chicken soup and two glasses of orange juice.", options: ["One soup, one juice", "One soup, two juices", "Two soups, two juices"], answers: ["One soup, two juices"],
        feedback: fb("the chicken soup(하나), two glasses of orange juice(두 잔).", "two glasses of …", "숫자는 단위 앞에 옵니다. two를 놓치지 마세요.", "I'll have three bottles of water.", "물 세 병 주세요."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:some-any"],
        audio: "Sorry, we don't have any fish today.", options: ["They have fish today.", "They have no fish today.", "Fish is cheap today."], answers: ["They have no fish today."],
        feedback: fb("don't have any = 하나도 없다. 부정어 don't를 잡는 것이 핵심입니다.", "don't have any = have no", "Sorry로 시작하면 대개 안 좋은 소식이 이어집니다.", "Sorry, we don't have any tables.", "죄송하지만 자리가 없어요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:spicy"],
        audio: "Can you make it less spicy?", answers: ["Can you make it less spicy?", "Can you make it less spicy"],
        feedback: fb("make it less spicy = 덜 맵게 하다. make it은 [메이킷]으로 이어서 들립니다.", "make it + 형용사 비교급", "맛 조절 요청: less salty, less sweet, no onions.", "Can you make it extra hot?", "아주 뜨겁게 해 주실래요?"),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening"],
        audio: "Would you like anything else? No, that's all, thanks.", options: ["The customer wants more food.", "The customer is finished ordering.", "The customer wants the bill."], answers: ["The customer is finished ordering."],
        feedback: fb("Would you like anything else?(더 필요한 것 있으세요?)에 That's all(그게 다예요)로 주문을 마칩니다.", "That's all, thanks.", "주문을 마칠 때 꼭 쓰는 표현입니다.", "Anything else? — Just the bill, please.", "더 필요하세요? — 계산서만 주세요."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "type", tags: ["listening", "grammar:some-any"],
        audio: "Could we have some more water?", answers: ["Could we have some more water?", "Could we have some more water"],
        feedback: fb("부탁 질문이라 some. some more는 '조금 더'입니다.", "some more + 명사", "Could we는 [쿠드위]처럼 이어집니다.", "Could I have some more bread?", "빵 좀 더 주실 수 있나요?"),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: my favourite meal", titleKo: "쓰기: 좋아하는 식사",
    objective: "좋아하는 식사를 재료와 맛을 넣어 5문장 정도로 소개하고, 셀 수 있는·없는 명사와 some을 정확히 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:countable-uncountable"], sentence: "I put some cheeses and two tomato in it.",
        answers: ["I put some cheese and two tomatoes in it"],
        feedback: fb("cheese는 셀 수 없어 -s 없이, tomato는 셀 수 있어 two tomatoes(-es)로 씁니다.", "cheese (셀 수 없음) / tomatoes", "-o로 끝나는 명사는 -es: potatoes, tomatoes.", "I added some salt and three potatoes.", "소금을 좀 넣고 감자 세 개를 넣었다."),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "vocab:delicious"], ko: "내가 제일 좋아하는 음식은 엄마가 만든 된장찌개다.",
        words: ["My", "favourite", "food", "is", "my", "mom's", "doenjang", "stew"], answers: ["My favourite food is my mom's doenjang stew"],
        feedback: fb("'~가 만든'은 소유격 mom's로 간단히 표현할 수 있습니다.", "my mom's + 음식", "한국 음식 이름은 로마자 + 설명(stew, soup, pancake)으로 쓰면 이해하기 쉽습니다.", "My favourite dish is my dad's kimchi fried rice.", "내가 제일 좋아하는 요리는 아빠가 만든 김치볶음밥이다."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:countable-uncountable", "grammar:some-any"],
        prompt: "Describe your favourite meal in about 5 sentences.",
        promptKo: "좋아하는 식사를 5문장 정도로 소개하세요. 무엇인지, 재료(some 사용), 맛, 언제·누구와 먹는지 넣으세요.",
        minWords: 35,
        requirements: [
          { pattern: "\\bfavou?rite\\b", label: "favourite (좋아하는)" },
          { pattern: "\\bsome\\b", label: "some + 재료" },
          { pattern: "\\b(delicious|spicy|sweet|salty|hot|fresh|tasty)\\b", label: "맛 형용사" },
          { pattern: "\\b(a (bowl|glass|cup|slice|piece|plate) of)\\b", label: "단위 표현 (a bowl of …)" },
        ],
        sample: "My favourite meal is my grandmother's bibimbap. She puts some rice, some vegetables, an egg, and some spicy red pepper paste in a big bowl. It is colourful and delicious. I usually eat it on Sundays with my family. I always have a bowl of soup with it.",
        feedback: fb("재료를 말할 때 셀 수 없는 것은 some + 명사, 셀 수 있는 것은 a/an 또는 복수로 씁니다.", "some rice / an egg / a bowl of soup", "다 쓰고 나서 명사마다 셀 수 있는지 점검하세요.", "I make it with some noodles and two eggs.", "국수 조금과 계란 두 개로 만든다."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 4 exam", titleKo: "4단원 시험",
    objective: "음식·식당 어휘, 셀 수 있는·없는 명사, some/any, /ɪ/·/iː/ 발음을 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:countable-uncountable"], sentence: "How ___ money do you have?",
        answers: ["much"], traps: { many: "money는 셀 수 없는 명사라 How much입니다." },
        feedback: fb("money는 셀 수 없는 명사입니다. 지폐·동전(bills, coins)은 셀 수 있습니다.", "How much money?", "돈 액수는 셀 수 있어 보여도 money 자체는 셀 수 없습니다.", "How many coins do you have?", "동전 몇 개 있어?"),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:some-any"], prompt: "\"Is there ___ coffee left?\" — \"Yes, there's ___ in the pot.\"",
        options: [
          { text: "any / some", why: "정답. 질문은 any, 긍정 대답은 some." },
          { text: "some / any", why: "의문문에 any, 긍정 대답에 some이 와야 하는데 순서가 반대입니다." },
          { text: "any / any", why: "긍정 대답에는 some을 씁니다." },
        ],
        answer: 0,
        feedback: fb("있는지 묻는 질문은 any, 있다고 답하는 긍정문은 some.", "Is there any …? — There's some.", "명사가 반복되면 some/any만 남기고 생략합니다.", "Do we have any eggs? — Yes, we have some.", "계란 있어? — 응, 좀 있어."),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["grammar:countable-uncountable"], sentence: "Can I have two piece of cake?",
        answers: ["Can I have two pieces of cake"],
        feedback: fb("숫자가 둘 이상이면 단위에 -s를 붙입니다.", "two pieces of cake", "cake 쪽이 아니라 piece 쪽에 -s.", "three slices of pizza", "피자 세 조각"),
      },
      {
        id: `${U}-ex-e4`, type: "fill", tags: ["vocab:bill"], sentence: "Excuse me, could we have the ___, please? We want to pay.",
        answers: ["bill", "check"], traps: { menu: "메뉴판이 아니라 계산서가 필요합니다.", money: "계산서를 요청하는 상황입니다." },
        feedback: fb("계산할 때는 the bill(영국) / the check(미국).", "the bill / the check", "'We want to pay'가 결정적 단서입니다.", "Can I pay by card?", "카드로 계산해도 되나요?"),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:menu"], prompt: "Which is correct?",
        options: [
          { text: "What menu do you want?", why: "menu는 차림표입니다. 음식을 물을 때는 What would you like?" },
          { text: "Could I see the menu?", why: "정답. 메뉴판을 보여 달라는 표현입니다." },
          { text: "This menu is spicy.", why: "매운 것은 음식(dish)입니다." },
        ],
        answer: 1,
        feedback: fb("menu는 차림표 전체, 음식 하나는 dish입니다.", "the menu / a dish", "'메뉴 뭐 먹을래?'는 What are you having?", "Could we see the dessert menu?", "디저트 메뉴 볼 수 있을까요?"),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:some-any"], instruction: "의문문으로 바꾸세요 (일반 질문).",
        source: "There are some apples in the bag.", answers: ["Are there any apples in the bag?"],
        feedback: fb("긍정문 some은 일반 의문문에서 any로 바뀝니다. There are → Are there.", "Are there any …?", "There is/are 의문문은 be동사를 앞으로 옮깁니다.", "Is there any milk in the fridge?", "냉장고에 우유 있어?"),
      },
      {
        id: `${U}-ex-e7`, type: "listen", mode: "choose", tags: ["pron:i-ee", "listening"],
        audio: "The sheep is on the hill.", options: ["ship", "sheep"], answers: ["sheep"],
        feedback: fb("sheep은 긴 /iː/, ship은 짧은 /ɪ/. '언덕 위'라는 문맥도 sheep을 가리킵니다.", "sheep /ʃiːp/ vs ship /ʃɪp/", "모음 길이와 문맥을 함께 활용하세요.", "The ship left the port.", "배가 항구를 떠났다."),
      },
      {
        id: `${U}-ex-e8`, type: "read", tags: ["reading"], passage: MENU, question: "What do you get with every sandwich?",
        options: [
          { text: "A small bowl of fruit", why: "정답: 'All sandwiches come with a small bowl of fruit.'" },
          { text: "A free drink", why: "무료인 것은 물뿐입니다." },
          { text: "A slice of bread", why: "빵은 수프와 함께 나옵니다." },
        ],
        answer: 0,
        feedback: fb("come with = 함께 나오다. All sandwiches(모든 샌드위치)에 해당합니다.", "come with + 음식", "All, every 같은 단어는 '예외 없이'라는 뜻입니다.", "Every meal comes with rice.", "모든 식사에 밥이 함께 나온다."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:i-ee"],
        target: "I'd like some cheese and a little milk, please.",
        feedback: fb("cheese·please는 긴 /iː/, little·milk는 짧은 /ɪ/. 한 문장에서 두 소리를 대비합니다.", "/iː/ cheese, please · /ɪ/ little, milk", "길이와 긴장 차이를 과장해서 연습한 뒤 자연스럽게 줄이세요.", "Please eat this fish.", "이 생선 드세요."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:some-any", "grammar:countable-uncountable"], source: "빵이 하나도 없어. 좀 사 올게.",
        answers: ["We don't have any bread. I'll buy some", "There isn't any bread. I'll buy some", "We have no bread. I'll buy some", "There's no bread. I'll buy some", "There is no bread. I'll buy some"],
        feedback: fb("부정문은 any(또는 no), 긍정문은 some. bread는 셀 수 없어 -s를 붙이지 않습니다.", "don't have any … / I'll buy some.", "some 뒤 명사가 반복되면 생략합니다.", "There isn't any milk. I'll get some.", "우유가 하나도 없네. 좀 사 올게."),
      },
    ],
  },
];
