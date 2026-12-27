import type { Lesson } from "../types";
import { fb } from "./helpers";

const U = "a1-u8";

const FLYER =
  "GREEN MARKET — WEEKEND SALE!\nSaturday and Sunday only, 9 a.m. to 6 p.m.\n• Apples: £2 for a bag of six (usually £3)\n• Fresh bread: £1.50 a loaf\n• Cotton T-shirts: £8 each, or two for £15. Sizes S, M and L. Colours: white, black and blue.\n• Children's shoes: half price!\nPay in cash or by card. Bring your own bag — plastic bags cost 10p.";

export const a1Unit8: Lesson[] = [
  {
    id: `${U}-l1`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Shops and products", titleKo: "가게와 물건",
    objective: "사고팔기와 가격을 말하는 기본 단어(shop, buy, sell, price, cheap, expensive)를 익히고 자주 쓰는 짝을 함께 외웁니다.",
    vocabIds: ["shop", "buy", "sell", "price", "cheap", "expensive"],
    exercises: [
      {
        id: `${U}-l1-e1`, type: "mcq", tags: ["vocab:shop"], prompt: "Which is correct?",
        options: [
          { text: "Let's go to shopping this afternoon.", why: "go shopping에는 to를 쓰지 않습니다." },
          { text: "Let's go shopping this afternoon.", why: "정답. go + -ing 활동." },
          { text: "Let's go shop this afternoon.", why: "go 뒤에 동사원형 shop을 바로 쓸 수 없습니다." },
        ],
        answer: 1,
        feedback: fb("'쇼핑하러 가다'는 go shopping입니다. go swimming, go hiking과 같은 모양입니다.", "go shopping", "가게 '에' 가는 것은 go to the shop.", "We went shopping at the mall.", "우리는 쇼핑몰에서 쇼핑을 했다."),
      },
      {
        id: `${U}-l1-e2`, type: "fill", tags: ["vocab:sell"], sentence: "Excuse me, do you ___ umbrellas?",
        answers: ["sell", "have"], traps: { buy: "가게가 물건을 '파는지' 묻는 것이니 sell입니다.", sells: "do you 뒤에는 원형입니다." },
        feedback: fb("가게에 물건이 있는지 물을 때: Do you sell …? / Do you have …?", "Do you sell + 복수 명사?", "물건 이름은 보통 복수로 묻습니다: umbrellas, batteries.", "Do you sell phone cases?", "휴대폰 케이스 파세요?"),
      },
      {
        id: `${U}-l1-e3`, type: "correct", tags: ["vocab:price"], sentence: "The price of this bag is very expensive.",
        answers: ["The price of this bag is very high", "This bag is very expensive"],
        feedback: fb("가격(price)은 high/low로, 물건은 expensive/cheap으로 말합니다.", "The price is high. / The bag is expensive.", "'가격이 비싸다'를 그대로 옮기지 마세요.", "The prices here are low.", "여기는 가격이 싸다."),
      },
      {
        id: `${U}-l1-e4`, type: "mcq", tags: ["vocab:buy"], prompt: "Choose the past form: \"Yesterday I ___ a new jacket.\"",
        options: [
          { text: "buyed", why: "buy는 불규칙동사입니다." },
          { text: "bought", why: "정답. buy – bought – bought." },
          { text: "brought", why: "brought는 bring(가져오다)의 과거형입니다." },
        ],
        answer: 1,
        feedback: fb("buy의 과거는 bought /bɔːt/, bring의 과거는 brought /brɔːt/. r 하나 차이입니다.", "buy → bought", "두 단어를 소리 내어 비교해 보세요.", "I bought it online.", "그거 온라인으로 샀어."),
      },
      {
        id: `${U}-l1-e5`, type: "fill", tags: ["vocab:expensive"], sentence: "I can't buy it. It's ___ expensive for me.",
        answers: ["too"], traps: { very: "'너무 비싸서 못 산다'는 too입니다. very는 문제가 있다는 뜻이 없습니다.", so: "for me와 함께 '감당할 수 없음'을 말할 때는 too가 자연스럽습니다." },
        feedback: fb("too + 형용사 = (원하는 것보다) 너무 ~해서 문제다.", "too expensive (for me)", "It's very expensive, but I'll buy it.처럼 very는 사도 됩니다.", "These shoes are too small.", "이 신발은 너무 작다."),
      },
      {
        id: `${U}-l1-e6`, type: "order", tags: ["vocab:cheap"], ko: "이 시장에서는 과일이 싸요.",
        words: ["Fruit", "is", "cheap", "at", "this", "market"], answers: ["Fruit is cheap at this market"],
        feedback: fb("fruit은 보통 셀 수 없는 명사로 써서 is를 씁니다.", "Fruit is cheap.", "시장 '에서'는 at the market.", "Vegetables are cheap here.", "여기는 채소가 싸다."),
      },
      {
        id: `${U}-l1-e7`, type: "translate", direction: "ko-en", tags: ["vocab:price"], source: "가격표가 어디 있어요?",
        answers: ["Where is the price tag?", "Where's the price tag?", "Where is the price?", "Where's the price?"],
        feedback: fb("가격표 = price tag. 장소를 물을 때 Where is …?", "Where's the price tag?", "가격을 바로 물으려면 How much is it?", "There's no price tag on this.", "여기엔 가격표가 없어요."),
      },
    ],
  },
  {
    id: `${U}-l2`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "this, that, these, those", titleKo: "지시어 this·that·these·those",
    objective: "거리(가까이/멀리)와 수(하나/여럿)에 맞게 this, that, these, those를 고르고, 뒤의 동사와 명사도 맞춥니다.",
    grammarTopicId: "demonstratives",
    exercises: [
      {
        id: `${U}-l2-e1`, type: "mcq", tags: ["grammar:demonstratives"], prompt: "You are holding two apples. \"___ apples are sweet.\"",
        options: [
          { text: "This", why: "사과가 두 개(복수)입니다." },
          { text: "These", why: "정답. 가까이 + 여럿." },
          { text: "Those", why: "손에 들고 있으니 가까이입니다." },
        ],
        answer: 1,
        feedback: fb("가까이 있는 여러 개는 these입니다.", "these + 복수 명사 + are", "거리 먼저, 수를 그다음에 정하세요.", "These cookies are delicious.", "이 쿠키들 정말 맛있다."),
      },
      {
        id: `${U}-l2-e2`, type: "fill", tags: ["grammar:demonstratives"], sentence: "Look at ___ bird on the roof over there!",
        answers: ["that"], traps: { this: "over there(저쪽)는 멀리 있다는 뜻입니다.", those: "bird는 한 마리입니다." },
        feedback: fb("멀리 있는 하나는 that입니다. over there가 거리 단서입니다.", "that + 단수 명사", "here는 this, there는 that과 어울립니다.", "Who is that man?", "저 남자는 누구야?"),
      },
      {
        id: `${U}-l2-e3`, type: "correct", tags: ["grammar:demonstratives"], sentence: "This shoes are too big.",
        answers: ["These shoes are too big"],
        feedback: fb("shoes는 복수라서 these를 씁니다.", "these shoes", "신발·바지·안경은 항상 복수 취급입니다.", "These glasses are new.", "이 안경은 새것이다."),
      },
      {
        id: `${U}-l2-e4`, type: "transform", tags: ["grammar:demonstratives"], instruction: "복수 문장으로 바꾸세요.",
        source: "That is my book.", answers: ["Those are my books"],
        feedback: fb("that → those, is → are, book → books. 세 군데를 함께 바꿉니다.", "That is → Those are", "하나를 바꾸면 나머지도 따라 바뀝니다.", "This is my pen. → These are my pens.", "이건 내 펜이야. → 이것들은 내 펜이야."),
      },
      {
        id: `${U}-l2-e5`, type: "mcq", tags: ["grammar:demonstratives"], prompt: "\"Is this your wallet?\" — \"Yes, ___.\"",
        options: [
          { text: "this is", why: "대답에서는 it으로 받습니다." },
          { text: "it is", why: "정답." },
          { text: "it's", why: "짧은 대답 끝에는 축약형 it's를 쓰지 않습니다." },
        ],
        answer: 1,
        feedback: fb("this/that으로 물으면 it으로, these/those로 물으면 they로 답합니다.", "Is this …? — Yes, it is.", "Yes, it's.는 틀린 짧은 대답입니다.", "Are these yours? — Yes, they are.", "이거 네 거야? — 응, 맞아."),
      },
      {
        id: `${U}-l2-e6`, type: "order", tags: ["grammar:demonstratives"], ko: "저 파란 신발 좀 볼 수 있을까요?",
        words: ["Can", "I", "see", "those", "blue", "shoes"], answers: ["Can I see those blue shoes"],
        feedback: fb("지시어는 형용사보다 앞에 옵니다: those blue shoes.", "지시어 + 형용사 + 명사", "blue those shoes ✗", "I love this red dress.", "이 빨간 원피스 정말 좋다."),
      },
      {
        id: `${U}-l2-e7`, type: "translate", direction: "ko-en", tags: ["grammar:demonstratives"], source: "이거 말고 저거로 할게요.",
        answers: ["Not this one, that one", "I'll take that one, not this one", "Not this one, I'll take that one", "I'd like that one, not this one", "That one, not this one"],
        feedback: fb("같은 종류에서 고를 때는 명사를 반복하지 않고 one을 씁니다.", "this one / that one", "I'll take … = ~로 할게요(살게요).", "I'll take this one.", "이걸로 할게요."),
      },
    ],
  },
  {
    id: `${U}-l3`, unitId: U, kind: "pronunciation", difficulty: 2, passAccuracy: 0.6,
    title: "Pronunciation: -teen vs -ty", titleKo: "발음: 13과 30",
    objective: "thirteen과 thirty처럼 헷갈리는 숫자를 강세 위치와 끝소리 /n/으로 구별해 듣고 말합니다.",
    pronunciationId: "teen-ty",
    exercises: [
      {
        id: `${U}-l3-e1`, type: "listen", mode: "choose", tags: ["pron:teen-ty", "listening"],
        audio: "thirteen", options: ["13", "30"], answers: ["13"],
        feedback: fb("thir-TEEN: 뒤가 길고 강하며 끝에 /n/ 콧소리가 있습니다.", "-teen = 뒤 강세 + /n/", "끝소리 [-인]이 들리면 -teen입니다.", "I'm thirteen.", "나는 열세 살이다."),
      },
      {
        id: `${U}-l3-e2`, type: "listen", mode: "choose", tags: ["pron:teen-ty", "listening"],
        audio: "fifty", options: ["15", "50"], answers: ["50"],
        feedback: fb("FIF-ty: 앞이 강하고 끝이 짧게 끝나며 /n/이 없습니다.", "-ty = 앞 강세, 짧은 끝", "-ty는 [-티] 또는 [-디]로 짧게 들립니다.", "It's fifty pounds.", "50파운드입니다."),
      },
      {
        id: `${U}-l3-e3`, type: "mcq", tags: ["pron:teen-ty"], prompt: "Where is the stress in 'eighteen' (said alone)?",
        options: [
          { text: "EIGH-teen", why: "-teen 숫자는 단독으로 말할 때 뒤에 강세가 옵니다." },
          { text: "eigh-TEEN", why: "정답." },
        ],
        answer: 1,
        feedback: fb("13~19는 단독으로 말할 때 -TEEN에 강세가 옵니다.", "eigh-TEEN / EIGH-ty", "eighteen은 t가 하나뿐입니다(eightteen ✗).", "She's eighteen years old.", "그녀는 열여덟 살이다."),
      },
      {
        id: `${U}-l3-e4`, type: "listen", mode: "choose", tags: ["pron:teen-ty", "listening"],
        audio: "The bus number is forty.", options: ["14", "40"], answers: ["40"],
        feedback: fb("FOR-ty, 앞 강세에 끝에 /n/이 없습니다.", "forty = 40", "철자는 fourty가 아니라 forty입니다.", "Take bus number forty.", "40번 버스를 타세요."),
      },
      {
        id: `${U}-l3-e5`, type: "speak", mode: "repeat", tags: ["pron:teen-ty", "speaking"],
        target: "Thirteen, not thirty.",
        feedback: fb("thir-TEEN은 뒤를 길게, THIR-ty는 앞을 세게. 대비해서 말하면 차이가 분명해집니다.", "thir-TEEN vs THIR-ty", "teen에서 입꼬리를 옆으로 당기고 /n/을 끝까지 내세요.", "Fourteen, not forty.", "40이 아니라 14요."),
      },
      {
        id: `${U}-l3-e6`, type: "listen", mode: "type", tags: ["pron:teen-ty", "listening"],
        audio: "It's sixteen dollars.", answers: ["It's sixteen dollars", "It's 16 dollars", "It's $16", "It is sixteen dollars", "It is 16 dollars"],
        feedback: fb("six-TEEN dollars: 끝의 /n/이 dollars 앞에서도 들립니다.", "sixteen = 16", "숫자는 글자나 아라비아 숫자 모두 됩니다.", "That's sixty dollars.", "그건 60달러예요."),
      },
      {
        id: `${U}-l3-e7`, type: "speak", mode: "repeat", tags: ["pron:teen-ty", "speaking"],
        target: "It costs fifteen pounds, not fifty.",
        feedback: fb("fif-TEEN과 FIF-ty의 강세를 반대로 두세요. not 뒤 숫자에 힘을 줍니다.", "fif-TEEN · FIF-ty", "가격을 확인할 때 이렇게 대비해서 말하면 오해가 없습니다.", "It's nineteen, not ninety.", "90이 아니라 19예요."),
      },
    ],
  },
  {
    id: `${U}-l4`, unitId: U, kind: "speaking", difficulty: 2, passAccuracy: 0.6,
    title: "Speaking: buy something", titleKo: "말하기: 물건 사기",
    objective: "가게에서 물건이 있는지 묻고, 가격을 확인하고, 사겠다고 말하는 대화를 영어로 해 봅니다.",
    exercises: [
      {
        id: `${U}-l4-e1`, type: "speak", mode: "repeat", tags: ["speaking", "grammar:demonstratives"],
        target: "Excuse me, how much is this?",
        feedback: fb("How much is는 [하우머치즈]처럼 이어서, this에 힘을 줍니다.", "How much is this?", "Excuse me로 시작하면 훨씬 정중합니다.", "How much are these?", "이것들은 얼마예요?"),
      },
      {
        id: `${U}-l4-e2`, type: "speak", mode: "respond", tags: ["speaking", "vocab:sell"],
        target: "Hello! Can I help you?", promptKo: "점원이 도와드릴까요? 하고 묻습니다. 찾는 물건이 있는지 Do you sell/have …?로 물어보세요.",
        requirements: [
          { pattern: "\\b(do you (sell|have)|i'm looking for|i am looking for)\\b", label: "Do you sell/have …? 또는 I'm looking for …" },
        ],
        feedback: fb("찾는 물건이 있으면 Do you have …? / I'm looking for …로 말합니다.", "Do you have …? / I'm looking for …", "그냥 둘러볼 때는 I'm just looking, thanks.", "I'm looking for a winter coat.", "겨울 코트를 찾고 있어요."),
      },
      {
        id: `${U}-l4-e3`, type: "speak", mode: "respond", tags: ["speaking", "grammar:how-much-many"],
        target: "We have these T-shirts and those caps.", promptKo: "티셔츠와 모자 중 하나의 가격을 How much is/are …?로 물어보세요.",
        requirements: [
          { pattern: "\\bhow much (is|are)\\b", label: "How much is/are …?" },
          { pattern: "\\b(this|that|these|those|the)\\b", label: "지시어 또는 the" },
        ],
        feedback: fb("하나면 How much is this?, 여럿이면 How much are these?", "How much is/are …?", "복수 물건(T-shirts, caps)에는 are.", "How much are those caps?", "저 모자들은 얼마예요?"),
      },
      {
        id: `${U}-l4-e4`, type: "speak", mode: "respond", tags: ["speaking", "vocab:try-on"],
        target: "These jeans are thirty dollars.", promptKo: "사기 전에 입어 봐도 되는지 물어보세요. (try on)",
        requirements: [
          { pattern: "\\b(can|could|may) i try (them|these|it|this|those)? ?on\\b|\\btry (them|these|it|this|those) on\\b", label: "Can I try … on?" },
        ],
        feedback: fb("대명사는 try와 on 사이: Can I try them on?", "Can I try them on?", "jeans는 복수라 them으로 받습니다.", "Can I try this jacket on?", "이 재킷 입어 봐도 돼요?"),
      },
      {
        id: `${U}-l4-e5`, type: "speak", mode: "respond", tags: ["speaking", "vocab:pay"],
        target: "That's twenty-five dollars, please.", promptKo: "사겠다고 말하고, 카드나 현금으로 내도 되는지 물어보세요.",
        requirements: [
          { pattern: "\\b(i'll take|i will take|i'd like|i would like)\\b", label: "I'll take it / I'd like …" },
          { pattern: "\\b(by card|in cash|with cash|by credit card|with (a|my) card)\\b", label: "by card / in cash" },
        ],
        feedback: fb("I'll take it.(이걸로 살게요)으로 결정을 말하고, 결제 방법을 by card / in cash로 묻습니다.", "I'll take it. Can I pay by card?", "with card ✗ → by card / with my card.", "I'll take them. Can I pay in cash?", "이걸로 살게요. 현금으로 내도 돼요?"),
      },
      {
        id: `${U}-l4-e6`, type: "listen", mode: "choose", tags: ["listening", "pron:teen-ty"],
        audio: "This scarf is fourteen ninety-nine.", options: ["$14.99", "$40.99", "$14.90"], answers: ["$14.99"],
        feedback: fb("가격은 '달러 숫자 + 센트 숫자'로 끊어 읽습니다: fourteen / ninety-nine.", "14.99 = fourteen ninety-nine", "four-TEEN의 /n/ 소리를 잡으세요.", "It's nine ninety-five.", "9달러 95센트예요."),
      },
    ],
  },
  {
    id: `${U}-l5`, unitId: U, kind: "vocabulary", difficulty: 1, passAccuracy: 0.6,
    title: "Colours and sizes", titleKo: "색깔과 사이즈",
    objective: "옷을 고를 때 쓰는 색깔·사이즈 표현과 try on, pay by card 같은 계산대 표현을 익힙니다.",
    vocabIds: ["colour", "size", "small", "large", "try-on", "pay"],
    exercises: [
      {
        id: `${U}-l5-e1`, type: "mcq", tags: ["vocab:colour"], prompt: "How do you ask about the colour?",
        options: [
          { text: "What colour is it?", why: "정답." },
          { text: "How colour is it?", why: "How 뒤에 colour를 바로 쓰지 않습니다." },
          { text: "What is it colour?", why: "what과 colour는 붙어 다닙니다. What colour를 먼저 쓰고 is it을 뒤에 둡니다." },
        ],
        answer: 0,
        feedback: fb("색을 물을 때는 What colour + be동사 + 주어?", "What colour is …?", "복수: What colour are your shoes?", "What colour is your bag?", "네 가방은 무슨 색이야?"),
      },
      {
        id: `${U}-l5-e2`, type: "fill", tags: ["vocab:size"], sentence: "This jacket is too small. Do you have it in a bigger ___?",
        answers: ["size"], traps: { colour: "작아서 바꾸려는 것이니 size입니다.", one: "in a bigger size가 고정 표현입니다." },
        feedback: fb("in a bigger/smaller size = 더 큰/작은 사이즈로", "Do you have it in a bigger size?", "색은 in another colour / in blue.", "Do you have this in black?", "이거 검은색 있어요?"),
      },
      {
        id: `${U}-l5-e3`, type: "correct", tags: ["vocab:try-on"], sentence: "Can I try on it?",
        answers: ["Can I try it on"],
        feedback: fb("it, them 같은 대명사는 try와 on 사이에 넣습니다.", "try it on", "명사는 양쪽 다 됩니다: try on the shoes / try the shoes on.", "Try them on!", "신어 봐!"),
      },
      {
        id: `${U}-l5-e4`, type: "mcq", tags: ["vocab:pay"], prompt: "Choose the correct sentence.",
        options: [
          { text: "Can I pay with card?", why: "card 앞에 관사나 소유격이 필요합니다(with my card) — 보통은 by card." },
          { text: "Can I pay by card?", why: "정답." },
          { text: "Can I pay by cash?", why: "현금은 in cash입니다." },
        ],
        answer: 1,
        feedback: fb("카드 결제는 by card, 현금 결제는 in cash입니다.", "by card / in cash", "pay for + 물건: pay for the shoes.", "I'll pay in cash.", "현금으로 낼게요."),
      },
      {
        id: `${U}-l5-e5`, type: "fill", tags: ["vocab:large"], sentence: "S, M, L: small, medium and ___.",
        answers: ["large"], traps: { big: "옷 사이즈 L은 large라고 합니다." },
        feedback: fb("옷 사이즈는 small – medium – large, 더 크면 extra large(XL).", "S / M / L / XL", "커피 사이즈도 small / medium / large.", "Can I have a large coffee?", "라지 커피 주세요."),
      },
      {
        id: `${U}-l5-e6`, type: "order", tags: ["vocab:colour", "vocab:size"], ko: "이 셔츠 미디엄 사이즈로 파란색 있어요?",
        words: ["Do", "you", "have", "this", "shirt", "in", "blue", "in", "a", "medium"], answers: ["Do you have this shirt in blue in a medium"],
        feedback: fb("'~색으로', '~사이즈로' 모두 in을 씁니다.", "in blue / in a medium", "물건 → 색 → 사이즈 순서가 자연스럽습니다.", "Do you have these in black?", "이거 검은색 있어요?"),
      },
      {
        id: `${U}-l5-e7`, type: "translate", direction: "ko-en", tags: ["vocab:small"], source: "이 신발은 저한테 너무 작아요.",
        answers: ["These shoes are too small for me", "The shoes are too small for me", "These shoes are too small"],
        feedback: fb("shoes는 복수 → these, are. '너무 작아서 문제'는 too small.", "These shoes are too small for me.", "for me를 붙이면 더 자연스럽습니다.", "This hat is too big for me.", "이 모자는 나한테 너무 커."),
      },
    ],
  },
  {
    id: `${U}-l6`, unitId: U, kind: "grammar", difficulty: 2, passAccuracy: 0.7,
    title: "How much / How many", titleKo: "가격과 수 묻기",
    objective: "셀 수 없는 것과 가격은 How much, 셀 수 있는 것의 개수는 How many로 묻고, 뒤에 오는 명사와 동사를 맞춥니다.",
    grammarTopicId: "countable-uncountable",
    exercises: [
      {
        id: `${U}-l6-e1`, type: "fill", tags: ["grammar:how-much-many"], sentence: "How ___ apples do you want?",
        answers: ["many"], traps: { much: "apples는 셀 수 있는 복수 명사입니다." },
        feedback: fb("셀 수 있는 명사(복수)의 수는 How many + 복수 명사.", "How many + 복수 명사", "apple → apples, 복수형을 확인하세요.", "How many eggs do we need?", "달걀이 몇 개 필요해?"),
      },
      {
        id: `${U}-l6-e2`, type: "fill", tags: ["grammar:how-much-many"], sentence: "How ___ milk do we have?",
        answers: ["much"], traps: { many: "milk는 셀 수 없는 명사입니다." },
        feedback: fb("셀 수 없는 명사(양)는 How much + 단수형.", "How much + 셀 수 없는 명사", "water, milk, rice, money는 How much.", "How much money do you have?", "돈 얼마 있어?"),
      },
      {
        id: `${U}-l6-e3`, type: "mcq", tags: ["grammar:how-much-many"], prompt: "Asking the price of two caps:",
        options: [
          { text: "How much is these caps?", why: "caps는 복수이므로 are." },
          { text: "How much are these caps?", why: "정답." },
          { text: "How many are these caps?", why: "가격은 How much. How many는 개수입니다." },
        ],
        answer: 1,
        feedback: fb("가격은 항상 How much. 동사는 물건의 수에 맞춰 is/are.", "How much is this? / How much are these?", "'How many'로 가격을 묻는 실수를 조심하세요.", "How much are the tickets?", "표는 얼마예요?"),
      },
      {
        id: `${U}-l6-e4`, type: "correct", tags: ["grammar:how-much-many"], sentence: "How many money do you need?",
        answers: ["How much money do you need"],
        feedback: fb("money는 셀 수 없는 명사라 How much입니다. dollars, coins는 셀 수 있어 How many.", "How much money / How many dollars", "돈 자체는 셀 수 없고, 화폐 단위는 셀 수 있습니다.", "How many coins are there?", "동전이 몇 개 있어?"),
      },
      {
        id: `${U}-l6-e5`, type: "transform", tags: ["grammar:how-much-many"], instruction: "밑줄 친 부분(three)을 묻는 질문을 만드세요.",
        source: "I bought three bananas.", answers: ["How many bananas did you buy", "How many bananas did you buy?"],
        feedback: fb("개수를 물으니 How many bananas, 과거라서 did you buy.", "How many + 명사 + did you + 동사원형?", "bought는 did를 만나면 buy로 돌아갑니다.", "How many books did you read?", "책 몇 권 읽었어?"),
      },
      {
        id: `${U}-l6-e6`, type: "mcq", tags: ["grammar:how-much-many"], prompt: "\"How much is it?\" — Which answer is natural?",
        options: [
          { text: "It's twelve dollars.", why: "정답." },
          { text: "It has twelve dollars.", why: "가격은 be동사로 말합니다." },
          { text: "Twelve dollars is it.", why: "값을 말할 때는 It's를 먼저 쓰고 금액을 뒤에 둡니다." },
        ],
        answer: 0,
        feedback: fb("가격 대답은 It's + 가격 또는 They're + 가격.", "It's … / They're …", "It costs twelve dollars.도 같은 뜻입니다.", "They're five dollars each.", "하나에 5달러예요."),
      },
      {
        id: `${U}-l6-e7`, type: "translate", direction: "ko-en", tags: ["grammar:how-much-many"], source: "이 오렌지들은 얼마예요?",
        answers: ["How much are these oranges?", "How much are these oranges", "How much do these oranges cost?"],
        feedback: fb("가격은 How much, oranges는 복수라 are, 가까이 있으니 these.", "How much are these oranges?", "개수 묻기 How many와 섞지 마세요.", "How much is this melon?", "이 멜론은 얼마예요?"),
      },
    ],
  },
  {
    id: `${U}-l7`, unitId: U, kind: "reading", difficulty: 2, passAccuracy: 0.6,
    title: "Reading: a sale flyer", titleKo: "읽기: 할인 전단",
    objective: "시장 할인 전단을 읽고 가격, 묶음 할인, 사이즈와 색깔, 결제 방법 같은 정보를 찾습니다.",
    exercises: [
      {
        id: `${U}-l7-e1`, type: "read", tags: ["reading"], passage: FLYER, question: "When is the sale?",
        options: [
          { text: "Every day", why: "Saturday and Sunday only라고 했습니다." },
          { text: "Only on the weekend", why: "정답: 'Saturday and Sunday only'." },
          { text: "Only on Saturday morning", why: "토·일 9시부터 6시까지입니다." },
        ],
        answer: 1,
        feedback: fb("only는 '~에만'이라는 제한을 나타냅니다.", "Saturday and Sunday only", "날짜와 시간 정보는 전단 맨 위에 있습니다.", "Open Monday to Friday only.", "월~금에만 영업."),
      },
      {
        id: `${U}-l7-e2`, type: "read", tags: ["reading", "vocab:price"], passage: FLYER, question: "How much is a bag of apples on the weekend?",
        options: [
          { text: "£3", why: "£3는 평소(usually) 가격입니다." },
          { text: "£2", why: "정답." },
          { text: "£6", why: "6은 봉지에 든 사과의 개수입니다." },
        ],
        answer: 1,
        feedback: fb("usually £3은 평소 가격, 앞의 £2가 할인 가격입니다.", "£2 for a bag of six", "숫자가 여러 개일 때 무엇을 가리키는지 확인하세요.", "Coffee: £2 (usually £3).", "커피 2파운드(평소 3파운드)."),
      },
      {
        id: `${U}-l7-e3`, type: "read", tags: ["reading", "grammar:how-much-many"], passage: FLYER, question: "You want two T-shirts. How much do you pay?",
        options: [
          { text: "£16", why: "각각 사면 16파운드지만 두 개 묶음 할인이 있습니다." },
          { text: "£15", why: "정답: 'two for £15'." },
          { text: "£8", why: "£8은 한 장 가격입니다." },
        ],
        answer: 1,
        feedback: fb("two for £15 = 두 개에 15파운드(묶음 할인).", "X for £Y = X개에 Y파운드", "each는 '하나당'입니다.", "Three for ten dollars!", "세 개에 10달러!"),
      },
      {
        id: `${U}-l7-e4`, type: "read", tags: ["reading", "vocab:colour"], passage: FLYER, question: "Which colour T-shirt is NOT on sale?",
        options: [
          { text: "Red", why: "정답. 색은 white, black, blue뿐입니다." },
          { text: "Blue", why: "blue는 목록에 있습니다." },
          { text: "White", why: "white는 목록에 있습니다." },
        ],
        answer: 0,
        feedback: fb("NOT 질문은 목록에 없는 것을 찾습니다.", "Colours: white, black and blue", "NOT, EXCEPT 같은 단어에 표시해 두세요.", "Sizes: S and M only.", "사이즈는 S와 M만 있어요."),
      },
      {
        id: `${U}-l7-e5`, type: "translate", direction: "en-ko", tags: ["reading"], source: "Bring your own bag — plastic bags cost 10p.",
        answers: ["가방을 가져오세요 비닐봉지는 10펜스입니다", "장바구니를 가져오세요 비닐봉지는 10펜스예요", "개인 가방을 가져오세요 비닐봉투는 10펜스입니다", "본인 가방을 가져오세요 비닐봉지는 10펜스입니다", "자기 가방을 가져오세요 비닐봉지는 10펜스예요"],
        feedback: fb("your own bag = 자기 가방(장바구니), cost = 값이 ~이다, p = pence(펜스).", "bring your own …", "own은 '자기 자신의'를 강조합니다.", "Bring your own cup.", "개인 컵을 가져오세요."),
      },
    ],
  },
  {
    id: `${U}-l8`, unitId: U, kind: "listening", difficulty: 2, passAccuracy: 0.6,
    title: "Listening: at the market", titleKo: "듣기: 시장에서",
    objective: "시장에서 오가는 짧은 대화를 듣고 가격과 수량, 지시어를 정확히 알아듣습니다.",
    exercises: [
      {
        id: `${U}-l8-e1`, type: "listen", mode: "type", tags: ["listening", "grammar:how-much-many"],
        audio: "How much are these tomatoes?", answers: ["How much are these tomatoes?", "How much are these tomatoes"],
        feedback: fb("How much are these는 [하우머치얼디즈]처럼 이어집니다.", "How much are these …?", "tomato의 복수는 tomatoes(-es).", "How much are those potatoes?", "저 감자들은 얼마예요?"),
      },
      {
        id: `${U}-l8-e2`, type: "listen", mode: "choose", tags: ["listening", "pron:teen-ty"],
        audio: "They're three pounds for a kilo.", options: ["£3 a kilo", "£13 a kilo", "£30 a kilo"], answers: ["£3 a kilo"],
        feedback: fb("three는 /θ/로 시작하는 한 음절, -teen/-ty가 붙지 않았습니다.", "three = 3", "for a kilo = 1킬로에.", "Five pounds a kilo.", "1킬로에 5파운드."),
      },
      {
        id: `${U}-l8-e3`, type: "listen", mode: "choose", tags: ["listening", "grammar:demonstratives"],
        audio: "Not those ones. These ones here, please.", options: ["The customer wants the ones near the seller.", "The customer wants the ones close to the customer.", "The customer doesn't want anything."], answers: ["The customer wants the ones close to the customer."],
        feedback: fb("these … here = 내 가까이 있는 것들. those = 멀리(상대 쪽) 있는 것들.", "these ones here / those ones", "here와 there가 거리 힌트입니다.", "That one over there, please.", "저쪽에 있는 거요."),
      },
      {
        id: `${U}-l8-e4`, type: "listen", mode: "type", tags: ["listening", "vocab:cheap"],
        audio: "Everything is cheaper after five o'clock.", answers: ["Everything is cheaper after five o'clock", "Everything is cheaper after 5 o'clock", "Everything's cheaper after five o'clock", "Everything is cheaper after 5:00"],
        feedback: fb("everything은 단수 취급(is). cheaper = 더 싼.", "Everything is cheaper …", "-er 비교급은 A2에서 자세히 배웁니다.", "Everything is half price today.", "오늘 전 품목 반값이에요."),
      },
      {
        id: `${U}-l8-e5`, type: "listen", mode: "choose", tags: ["listening", "pron:teen-ty"],
        audio: "That's nineteen fifty altogether.", options: ["£19.50", "£90.50", "£19.15"], answers: ["£19.50"],
        feedback: fb("nine-TEEN / FIF-ty. altogether = 모두 합해서.", "nineteen fifty = 19.50", "합계를 말할 때 altogether, in total을 씁니다.", "That's twelve pounds altogether.", "모두 12파운드입니다."),
      },
      {
        id: `${U}-l8-e6`, type: "listen", mode: "choose", tags: ["listening", "grammar:how-much-many"],
        audio: "How many lemons would you like? Just two, please.", options: ["The customer wants two lemons.", "The customer wants twelve lemons.", "Lemons are two pounds."], answers: ["The customer wants two lemons."],
        feedback: fb("How many lemons → Just two = 두 개만.", "How many …? — Just two.", "just = 딱, 겨우.", "How many would you like? — Six, please.", "몇 개 드릴까요? — 여섯 개요."),
      },
    ],
  },
  {
    id: `${U}-l9`, unitId: U, kind: "writing", difficulty: 2, passAccuracy: 0.5,
    title: "Writing: a shopping list", titleKo: "쓰기: 장보기 목록",
    objective: "가족에게 부탁하는 장보기 메모를 쓰며 수량(셀 수 있는/없는 명사), 가격 한도, 지시어를 정확히 씁니다.",
    exercises: [
      {
        id: `${U}-l9-e1`, type: "correct", tags: ["writing", "grammar:countable-uncountable"], sentence: "Please buy two breads and some milks.",
        answers: ["Please buy two loaves of bread and some milk", "Please buy two loaves of bread and some milk."],
        feedback: fb("bread와 milk는 셀 수 없는 명사라 -s를 붙이지 않습니다. 빵 덩어리는 a loaf / two loaves of bread.", "two loaves of bread / some milk", "셀 수 없는 명사는 단위(a bottle of, a loaf of)로 셉니다.", "a bottle of water", "물 한 병"),
      },
      {
        id: `${U}-l9-e2`, type: "order", tags: ["writing", "vocab:expensive"], ko: "너무 비싼 거 사지 마.",
        words: ["Don't", "buy", "anything", "too", "expensive"], answers: ["Don't buy anything too expensive"],
        feedback: fb("anything 같은 -thing 단어는 형용사가 뒤에 옵니다: anything expensive.", "anything + 형용사", "something new, nothing special도 같은 어순.", "Let's eat something hot.", "뜨거운 거 먹자."),
      },
      {
        id: `${U}-l9-e3`, type: "write", tags: ["writing", "grammar:how-much-many", "grammar:countable-uncountable"],
        prompt: "Write a shopping note for a family member (5–7 sentences).",
        promptKo: "가족에게 장보기를 부탁하는 메모를 5~7문장으로 쓰세요. 사야 할 물건 4개 이상(수량 포함), 셀 수 없는 명사 1개 이상(some/a bottle of 등), 가격 한도(under/not more than), 고맙다는 인사를 넣으세요.",
        minWords: 40,
        requirements: [
          { pattern: "\\b(two|three|four|five|six|\\d+)\\s+\\w+s\\b", label: "수량 + 복수 명사 (two apples)" },
          { pattern: "\\b(some|a bottle of|a carton of|a loaf of|a bag of|a kilo of)\\s+(milk|water|bread|rice|cheese|juice|coffee|tea|sugar|butter|flour|meat)\\b", label: "셀 수 없는 명사 (some milk 등)" },
          { pattern: "\\b(under|less than|not more than|no more than|up to)\\b", label: "가격 한도 (under £10 등)" },
          { pattern: "\\b(thanks|thank you)\\b", label: "고맙다는 인사" },
        ],
        sample: "Hi Dad, can you go to the market after work? Please buy six eggs, two onions and four bananas. We also need some milk and a loaf of bread. The cheese at Green Market is good, but don't pay more than five pounds. If they have cheap strawberries, get a box for dessert. The total should be under twenty pounds. Thank you!",
        feedback: fb("장보기 메모는 '수량 + 명사'를 정확히 쓰는 것이 핵심입니다. 셀 수 없는 명사는 some이나 단위(a bottle of)와 함께 씁니다.", "six eggs / some milk / a loaf of bread", "-s를 붙인 셀 수 없는 명사(milks, breads)가 없는지 확인하세요.", "Please get a bag of rice and three tomatoes.", "쌀 한 포대와 토마토 세 개 사다 줘."),
      },
    ],
  },
  {
    id: `${U}-exam`, unitId: U, kind: "exam", difficulty: 3, passAccuracy: 0.75,
    title: "Unit 8 exam", titleKo: "8단원 시험",
    objective: "쇼핑·색깔·사이즈 어휘, this/that/these/those, How much/How many, -teen/-ty 숫자를 종합 평가합니다. 75% 이상이면 통과합니다.",
    exercises: [
      {
        id: `${U}-ex-e1`, type: "fill", tags: ["grammar:demonstratives"], sentence: "___ are my new sunglasses. Do you like them?",
        answers: ["These", "Those"], traps: { This: "sunglasses는 복수입니다.", That: "sunglasses는 복수입니다." },
        feedback: fb("sunglasses는 항상 복수 → these/those + are.", "These are my sunglasses.", "glasses, jeans, shorts, scissors도 복수.", "Those are my jeans.", "저건 내 청바지야."),
      },
      {
        id: `${U}-ex-e2`, type: "mcq", tags: ["grammar:how-much-many"], prompt: "Choose the correct question.",
        options: [
          { text: "How many rice do you want?", why: "rice는 셀 수 없는 명사입니다." },
          { text: "How much rice do you want?", why: "정답." },
          { text: "How much rices do you want?", why: "rice에 -s를 붙이지 않습니다." },
        ],
        answer: 1,
        feedback: fb("셀 수 없는 명사 → How much + 단수.", "How much rice", "쌀알 하나하나는 세지 않습니다.", "How much sugar do you take?", "설탕 얼마나 넣어?"),
      },
      {
        id: `${U}-ex-e3`, type: "correct", tags: ["vocab:pay"], sentence: "Can I pay by cash?",
        answers: ["Can I pay in cash", "Can I pay with cash"],
        feedback: fb("현금은 in cash, 카드는 by card.", "pay in cash / pay by card", "전치사가 다르니 짝으로 외우세요.", "Can I pay by card?", "카드로 내도 돼요?"),
      },
      {
        id: `${U}-ex-e4`, type: "listen", mode: "choose", tags: ["listening", "pron:teen-ty"],
        audio: "The tickets are seventeen dollars each.", options: ["$17 each", "$70 each", "$7 each"], answers: ["$17 each"],
        feedback: fb("seven-TEEN: 뒤 강세와 /n/.", "seventeen = 17", "each = 하나당.", "They're seventy dollars.", "70달러예요."),
      },
      {
        id: `${U}-ex-e5`, type: "mcq", tags: ["vocab:try-on"], prompt: "In a clothes shop: \"These trousers look nice. Can I ___?\"",
        options: [
          { text: "try on them", why: "대명사는 try와 on 사이에 옵니다." },
          { text: "try them on", why: "정답." },
          { text: "wear them on", why: "wear on은 쓰지 않습니다. 입어 보기는 try on." },
        ],
        answer: 1,
        feedback: fb("try + 대명사 + on.", "Can I try them on?", "trousers는 복수 → them.", "Can I try it on?", "입어 봐도 돼요?"),
      },
      {
        id: `${U}-ex-e6`, type: "transform", tags: ["grammar:demonstratives"], instruction: "단수 문장으로 바꾸세요.",
        source: "These bags are expensive.", answers: ["This bag is expensive"],
        feedback: fb("these → this, are → is, bags → bag.", "This bag is …", "세 곳을 함께 바꾸세요.", "Those boxes are heavy. → That box is heavy.", "저 상자들은 무겁다. → 저 상자는 무겁다."),
      },
      {
        id: `${U}-ex-e7`, type: "read", tags: ["reading"], passage: FLYER, question: "How much are children's shoes?",
        options: [
          { text: "Half the normal price", why: "정답: 'half price'." },
          { text: "£1.50", why: "£1.50은 빵 한 덩어리 가격입니다." },
          { text: "10p", why: "10p는 비닐봉지 가격입니다." },
        ],
        answer: 0,
        feedback: fb("half price = 반값.", "half price", "가격이 숫자가 아니라 말로 나올 때도 있습니다.", "Everything is half price!", "전부 반값!"),
      },
      {
        id: `${U}-ex-e8`, type: "fill", tags: ["vocab:expensive"], sentence: "I like it, but it's ___ expensive. I can't buy it.",
        answers: ["too"], traps: { very: "살 수 없다는 문제를 말하니 too입니다." },
        feedback: fb("too + 형용사 = 너무 ~해서 안 된다.", "too expensive", "very는 단순히 정도가 크다는 뜻.", "It's too late.", "너무 늦었어."),
      },
      {
        id: `${U}-ex-e9`, type: "speak", mode: "repeat", tags: ["speaking", "pron:teen-ty"],
        target: "How much are those? They're fourteen dollars.",
        feedback: fb("those에서 /ð/(혀끝을 이 사이), four-TEEN에서 뒤 강세.", "How much are those? / four-TEEN", "dollars의 끝 /z/까지 발음하세요.", "These are forty dollars.", "이건 40달러예요."),
      },
      {
        id: `${U}-ex-e10`, type: "translate", direction: "ko-en", tags: ["grammar:how-much-many", "grammar:demonstratives"], source: "저 사과들은 얼마예요? 다섯 개 주세요.",
        answers: ["How much are those apples? Five, please", "How much are those apples? Can I have five, please?", "How much are those apples? I'd like five, please", "How much are those apples? Five please", "How much are those apples? Can I have five?", "How much are those apples? I'll take five"],
        feedback: fb("멀리 있는 여럿 → those, 가격 → How much are, 개수를 말할 때는 숫자 + please.", "How much are those …? / Five, please.", "Can I have …?로 정중하게 주문할 수 있습니다.", "How much is that melon? One, please.", "저 멜론 얼마예요? 하나 주세요."),
      },
    ],
  },
];
